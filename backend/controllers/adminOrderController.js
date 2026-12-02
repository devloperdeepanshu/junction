
import mongoose from "mongoose";
import ExcelJS from "exceljs";
import Order from "../models/Order.js";
import { sendOrderStatusSms } from "../services/smsService.js";

// India timezone: IST is UTC+05:30.
function getIndiaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function getDateRange(dateString) {
  const date = dateString || getIndiaToday();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Invalid date. Use YYYY-MM-DD.");
  }

  const start = new Date(`${date}T00:00:00+05:30`);

  if (
    Number.isNaN(start.getTime()) ||
    getDateStringFromDate(start) !== date
  ) {
    throw new Error("Invalid calendar date.");
  }

  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  return { date, start, end };
}

function getDateStringFromDate(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function formatDateTime(date) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

// --------------------------------------------------
// GET ORDERS
// view=active  -> last 24 hours
// view=history -> older than 24 hours
// view=all     -> all orders
// --------------------------------------------------

async function getOrders(req, res) {
  try {
    const {
      status,
      brandId,
      page = 1,
      view = "active"
    } = req.query;

    const filter = {};

    if (status) {
      filter.orderStatus = status;
    }

    if (brandId) {
      if (!["chaap-junction", "dosa-junction"].includes(brandId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid restaurant."
        });
      }

      filter.brandId = brandId;
    }

    if (!["active", "history", "all"].includes(view)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order view."
      });
    }

    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);

    if (view === "active") {
      filter.createdAt = { $gte: cutoff };
    } else if (view === "history") {
      filter.createdAt = { $lt: cutoff };
    }

    const pageNumber = Math.max(1, Number(page) || 1);
    const limit = 30;

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * limit)
        .limit(limit)
        .lean(),

      Order.countDocuments(filter)
    ]);

    return res.json({
      success: true,
      orders,
      pagination: {
        page: pageNumber,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("Get orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch orders."
    });
  }
}

// --------------------------------------------------
// UPDATE ORDER STATUS
// --------------------------------------------------

const allowedTransitions = {
  pending: ["accepted", "rejected", "cancelled"],
  accepted: ["preparing", "cancelled"],
  preparing: ["ready", "cancelled"],
  ready: ["out-for-delivery", "completed"],
  "out-for-delivery": ["delivered"],
  delivered: ["completed"],
  rejected: [],
  completed: [],
  cancelled: []
};

async function updateOrderStatus(req, res) {
  try {
    const { status, note, rejectionReason } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID."
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    if (!allowedTransitions[order.orderStatus]?.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot change ${order.orderStatus} to ${status}.`
      });
    }

    if (
      ["completed", "delivered"].includes(status) &&
      order.paymentStatus !== "paid"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment must be collected before completing the order."
      });
    }

    order.orderStatus = status;

    if (status === "rejected") {
      order.rejectionReason = String(
        rejectionReason || note || ""
      ).trim();
    }

    order.statusHistory.push({
      status,
      note: String(note || "").trim()
    });

    await order.save();

    const io = req.app.get("io");

    io?.to(`order:${order._id}`).emit("order-status-updated", {
      orderNumber: order.orderNumber,
      orderStatus: order.orderStatus,
      updatedAt: new Date()
    });

    // Notify customer via SMS on key status transitions (e.g. out-for-delivery, delivered).
    void sendOrderStatusSms(order, order.orderStatus);

    return res.json({
      success: true,
      message: "Order status updated.",
      order
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update order."
    });
  }
}

// --------------------------------------------------
// MARK CASH PAYMENT AS COLLECTED
// --------------------------------------------------

async function markCashCollected(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID."
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    if (order.paymentMethod !== "cash") {
      return res.status(400).json({
        success: false,
        message: "This order is not a cash payment."
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Payment has already been collected."
      });
    }

    if (["cancelled", "rejected"].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Payment cannot be collected for this order."
      });
    }

    order.paymentStatus = "paid";
    order.paymentCollectedAt = new Date();

    order.statusHistory.push({
      status: order.orderStatus,
      note: "Cash payment collected by owner."
    });

    await order.save();

    req.app.get("io")?.to("owner-orders").emit("cash-collected", {
      orderId: order._id,
      orderNumber: order.orderNumber,
      amount: order.totalAmount,
      paymentCollectedAt: order.paymentCollectedAt
    });

    return res.json({
      success: true,
      message: "Cash payment marked as collected.",
      order
    });
  } catch (error) {
    console.error("Cash collection error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update cash collection."
    });
  }
}

// --------------------------------------------------
// DAILY REPORT DATA
// --------------------------------------------------

async function buildDailyReport(dateString) {
  const { date, start, end } = getDateRange(dateString);

  // Orders placed on the selected date.
  const dailyOrders = await Order.find({
    createdAt: { $gte: start, $lt: end }
  })
    .sort({ createdAt: -1 })
    .lean();

  // Rejected and cancelled orders are not counted as sales.
  const validSalesOrders = dailyOrders.filter(
    (order) => !["rejected", "cancelled"].includes(order.orderStatus)
  );

  // Actual payments received on the selected date.
  const collections = await Order.find({
    paymentStatus: "paid",
    paymentCollectedAt: { $gte: start, $lt: end }
  })
    .sort({ paymentCollectedAt: -1 })
    .lean();

  const totalSales = validSalesOrders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  const cashCollected = collections
    .filter((order) => order.paymentMethod === "cash")
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  const onlineCollected = collections
    .filter((order) => order.paymentMethod === "razorpay")
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  const itemMap = new Map();

  for (const order of validSalesOrders) {
    for (const item of order.items || []) {
      const key = `${order.brandId}__${item.itemId}__${item.variant || ""}`;

      if (!itemMap.has(key)) {
        itemMap.set(key, {
          brandId: order.brandId,
          itemId: item.itemId,
          name: item.name,
          variant: item.variant || "",
          quantitySold: 0,
          totalAmount: 0
        });
      }

      const entry = itemMap.get(key);

      entry.quantitySold += Number(item.quantity || 0);
      entry.totalAmount += Number(item.lineTotal || 0);
    }
  }

  const itemSales = Array.from(itemMap.values()).sort(
    (a, b) => b.quantitySold - a.quantitySold
  );

  return {
    date,
    summary: {
      totalOrders: dailyOrders.length,
      salesOrders: validSalesOrders.length,
      cancelledOrders: dailyOrders.filter(
        (order) => order.orderStatus === "cancelled"
      ).length,
      rejectedOrders: dailyOrders.filter(
        (order) => order.orderStatus === "rejected"
      ).length,
      totalSales,
      cashCollected,
      onlineCollected,
      totalCollected: cashCollected + onlineCollected,
      pendingPayment: validSalesOrders
        .filter((order) => order.paymentStatus !== "paid")
        .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0)
    },
    itemSales,
    orders: dailyOrders,
    collections
  };
}

// --------------------------------------------------
// DAILY REPORT API
// GET /api/admin/orders/reports/daily?date=2026-11-28
// --------------------------------------------------

async function getDailyReport(req, res) {
  try {
    const report = await buildDailyReport(req.query.date);

    return res.json({
      success: true,
      report
    });
  } catch (error) {
    console.error("Daily report error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to generate daily report."
    });
  }
}

// --------------------------------------------------
// DAILY EXCEL DOWNLOAD
// GET /api/admin/orders/reports/daily/excel?date=2026-11-28
// --------------------------------------------------

async function downloadDailyExcel(req, res) {
  try {
    const report = await buildDailyReport(req.query.date);

    const workbook = new ExcelJS.Workbook();

    workbook.creator = "Restaurant Admin";
    workbook.created = new Date();

    // Summary sheet
    const summarySheet = workbook.addWorksheet("Daily Summary");

    summarySheet.addRows([
      ["Daily Restaurant Report"],
      ["Date", report.date],
      [],
      ["Metric", "Amount / Count"],
      ["Total Orders", report.summary.totalOrders],
      ["Sales Orders", report.summary.salesOrders],
      ["Cancelled Orders", report.summary.cancelledOrders],
      ["Rejected Orders", report.summary.rejectedOrders],
      ["Total Sales", report.summary.totalSales],
      ["Cash Collected", report.summary.cashCollected],
      ["Online Collected", report.summary.onlineCollected],
      ["Total Collected", report.summary.totalCollected],
      ["Pending Payment", report.summary.pendingPayment]
    ]);

    summarySheet.getColumn(1).width = 25;
    summarySheet.getColumn(2).width = 22;
    summarySheet.getRow(1).font = { bold: true, size: 16 };
    summarySheet.getRow(4).font = { bold: true };

    // Item-wise sales sheet
    const itemSheet = workbook.addWorksheet("Item Sales");

    itemSheet.columns = [
      { header: "Restaurant", key: "brandId", width: 20 },
      { header: "Item ID", key: "itemId", width: 15 },
      { header: "Item Name", key: "name", width: 30 },
      { header: "Variant", key: "variant", width: 15 },
      { header: "Quantity Sold", key: "quantitySold", width: 18 },
      { header: "Total Amount", key: "totalAmount", width: 18 }
    ];

    itemSheet.addRows(report.itemSales);
    itemSheet.getRow(1).font = { bold: true };

    // All orders placed on selected date
    const orderSheet = workbook.addWorksheet("Orders");

    orderSheet.columns = [
      { header: "Order Number", key: "orderNumber", width: 22 },
      { header: "Restaurant", key: "brandId", width: 20 },
      { header: "Customer", key: "customer", width: 24 },
      { header: "Phone", key: "phone", width: 18 },
      { header: "Order Type", key: "orderType", width: 16 },
      { header: "Items", key: "items", width: 45 },
      { header: "Total Amount", key: "totalAmount", width: 18 },
      { header: "Payment Method", key: "paymentMethod", width: 18 },
      { header: "Payment Status", key: "paymentStatus", width: 18 },
      { header: "Order Status", key: "orderStatus", width: 20 },
      { header: "Created At (IST)", key: "createdAt", width: 24 }
    ];

    orderSheet.addRows(
      report.orders.map((order) => ({
        orderNumber: order.orderNumber,
        brandId: order.brandId,
        customer: order.customer?.name || "",
        phone: order.customer?.phone || "",
        orderType: order.orderType,
        items: (order.items || [])
          .map((item) =>
            `${item.name} (${item.variant || "Regular"}) x ${item.quantity}`
          )
          .join(", "),
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        createdAt: formatDateTime(order.createdAt)
      }))
    );

    orderSheet.getRow(1).font = { bold: true };

    // Actual collection transactions
    const collectionSheet = workbook.addWorksheet("Collections");

    collectionSheet.columns = [
      { header: "Order Number", key: "orderNumber", width: 22 },
      { header: "Restaurant", key: "brandId", width: 20 },
      { header: "Customer", key: "customer", width: 24 },
      { header: "Payment Method", key: "paymentMethod", width: 18 },
      { header: "Amount Collected", key: "totalAmount", width: 20 },
      { header: "Collected At (IST)", key: "paymentCollectedAt", width: 24 }
    ];

    collectionSheet.addRows(
      report.collections.map((order) => ({
        orderNumber: order.orderNumber,
        brandId: order.brandId,
        customer: order.customer?.name || "",
        paymentMethod: order.paymentMethod,
        totalAmount: order.totalAmount,
        paymentCollectedAt: formatDateTime(order.paymentCollectedAt)
      }))
    );

    collectionSheet.getRow(1).font = { bold: true };

    const fileName = `restaurant-report-${report.date}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${fileName}"`
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Excel report error:", error);

    if (!res.headersSent) {
      return res.status(400).json({
        success: false,
        message: error.message || "Unable to generate Excel report."
      });
    }
  }
}

export {
  getOrders,
  updateOrderStatus,
  markCashCollected,
  getDailyReport,
  downloadDailyExcel
};
