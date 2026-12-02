
import Order from "../models/Order.js";
import { calculateVerifiedItems } from "../utils/menuPricing.js";
import { sendOrderStatusSms } from "../services/smsService.js";

function normalizePhone(phone) {
  return String(phone || "").replace(/\s+/g, "");
}

function validPhone(phone) {
  return /^\+?[0-9]{10,15}$/.test(phone);
}

// CREATE NEW ORDER
async function createOrder(req, res) {
  try {
    const {
      brandId,
      customer,
      orderType,
      tableNumber,
      deliveryAddress,
      items,
      paymentMethod
    } = req.body;

    if (!["chaap-junction", "dosa-junction"].includes(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant."
      });
    }

    if (!customer || typeof customer !== "object") {
      return res.status(400).json({
        success: false,
        message: "Customer details are required."
      });
    }

    const customerName = String(customer.name || "").trim();
    const customerPhone = normalizePhone(customer.phone);

    if (customerName.length < 2 || customerName.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid customer name."
      });
    }

    if (!validPhone(customerPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number."
      });
    }

    if (!["dine-in", "delivery"].includes(orderType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order type."
      });
    }

    if (!["cash", "razorpay"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method."
      });
    }

    if (
      orderType === "dine-in" &&
      !String(tableNumber || "").trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Table number is required."
      });
    }

    if (
      orderType === "delivery" &&
      (
        typeof deliveryAddress !== "string" ||
        deliveryAddress.trim().length < 10 ||
        deliveryAddress.trim().length > 500
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid delivery address."
      });
    }

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Invalid order items."
      });
    }

    const verified = calculateVerifiedItems(brandId, items);

    const deliveryFee = 0;
    const totalAmount = verified.subtotal + deliveryFee;

    const order = await Order.create({
      brandId,

      customer: {
        name: customerName,
        phone: customerPhone
      },

      orderType,

      tableNumber:
        orderType === "dine-in"
          ? String(tableNumber).trim()
          : null,

      deliveryAddress:
        orderType === "delivery"
          ? deliveryAddress.trim()
          : null,

      items: verified.items,

      subtotal: verified.subtotal,
      deliveryFee,
      totalAmount,

      paymentMethod,
      paymentStatus: "pending",

      orderStatus: "pending",

      statusHistory: [
        {
          status: "pending",
          note: "Order placed"
        }
      ]
    });

    // Notify authenticated owner dashboard subscribers.
    const io = req.app.get("io");

    if (io) {
      io.to("owner-orders").emit("new-order", {
        orderId: order._id,
        orderNumber: order.orderNumber,
        brandId: order.brandId,
        totalAmount: order.totalAmount,
        orderType: order.orderType,
        tableNumber: order.tableNumber,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt
      });
    }

    // Send Zomato-style Order Received SMS asynchronously without blocking order response.
    void sendOrderStatusSms(order, "received");

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order: {
        orderId: order._id,
        orderNumber: order.orderNumber,
        trackingToken: order.trackingToken,
        brandId: order.brandId,
        orderType: order.orderType,
        items: order.items,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt
      }
    });

  } catch (error) {
    if (
      error.message.startsWith("Invalid menu item") ||
      error.message.startsWith("Invalid variant") ||
      error.message.startsWith("This item does not") ||
      error.message.startsWith("Invalid restaurant") ||
      error.message.includes("currently unavailable")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    console.error("Create order error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to place order."
    });
  }
}

// GET CUSTOMER ORDER HISTORY BY PHONE
async function getCustomerOrders(req, res) {
  try {
    const phone = normalizePhone(req.body.phone);

    if (!validPhone(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number."
      });
    }

    const orders = await Order.find({
      "customer.phone": phone
    })
      .select(
        "orderNumber brandId orderType items subtotal deliveryFee totalAmount paymentMethod paymentStatus orderStatus statusHistory rejectionReason createdAt updatedAt"
      )
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const activeStatuses = [
      "pending",
      "accepted",
      "preparing",
      "ready",
      "out-for-delivery"
    ];

    const currentOrders = orders.filter((order) =>
      activeStatuses.includes(order.orderStatus)
    );

    const pastOrders = orders.filter(
      (order) => !activeStatuses.includes(order.orderStatus)
    );

    return res.json({
      success: true,
      currentOrders,
      pastOrders
    });

  } catch (error) {
    console.error("Get customer orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch customer orders."
    });
  }
}

export { createOrder, getCustomerOrders };
