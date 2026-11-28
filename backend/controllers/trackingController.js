
import Order from "../models/Order.js";

async function trackOrder(req, res) {
  try {
    const { orderNumber, trackingToken } = req.body;

    if (
      typeof orderNumber !== "string" ||
      typeof trackingToken !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Order number and tracking token are required."
      });
    }

    const order = await Order.findOne({
      orderNumber: orderNumber.trim(),
      trackingToken
    }).select("+trackingToken");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found. Check your tracking details."
      });
    }

    res.json({
      success: true,
      order: {
        orderNumber: order.orderNumber,
        brandId: order.brandId,
        orderType: order.orderType,
        items: order.items,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        statusHistory: order.statusHistory,
        rejectionReason: order.rejectionReason,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Unable to track order."
    });
  }
}

export { trackOrder };
