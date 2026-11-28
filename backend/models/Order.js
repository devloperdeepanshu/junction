
import mongoose from "mongoose";
import crypto from "node:crypto";

const orderedItemSchema = new mongoose.Schema(
  {
  

    itemId: {
      type: String,
      required: true
    },

    name: {
      type: String,
      required: true
    },

    variant: {
      type: String,
      default: ""
    },

    unitPrice: {
      type: Number,
      required: true,
      min: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    lineTotal: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      index: true
    },

    trackingToken: {
      type: String,
      unique: true,
      select: false
    },

    brandId: {
      type: String,
      required: true,
      enum: ["chaap-junction", "dosa-junction"],
      index: true
    },

    customer: {
      name: {
        type: String,
        required: true,
        trim: true
      },

      phone: {
        type: String,
        required: true,
        trim: true
      }
    },

    orderType: {
      type: String,
      enum: ["dine-in", "delivery"],
      required: true
    },

    tableNumber: {
      type: String,
      default: null
    },

    deliveryAddress: {
      type: String,
      default: null
    },

    items: {
      type: [orderedItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "An order must contain at least one item."
      }
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    },

    deliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "razorpay"],
      required: true
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      index: true
    },

paymentCollectedAt: {
  type: Date,
  default: null,
  index: true
},


    payment: {
      razorpayOrderId: {
        type: String,
        default: null
      },

      razorpayPaymentId: {
        type: String,
        default: null
      },

      razorpaySignature: {
        type: String,
        default: null,
        select: false
      }
    },

    orderStatus: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "preparing",
        "ready",
        "out-for-delivery",
        "delivered",
        "completed",
        "cancelled"
      ],
      default: "pending",
      index: true
    },

    statusHistory: [
      {
        status: {
          type: String,
          required: true
        },

        note: {
          type: String,
          default: ""
        },

        changedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],

    rejectionReason: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

orderSchema.pre("validate", function () {
  if (!this.orderNumber) {
    this.orderNumber = `CJ${Date.now()}${crypto.randomInt(1000, 10000)}`;
  }

  if (!this.trackingToken) {
    this.trackingToken = crypto.randomBytes(32).toString("hex");
  }
});

orderSchema.index({ createdAt: -1 });
orderSchema.index({ brandId: 1, createdAt: -1 });

const Order = mongoose.model("Order", orderSchema);

export default Order;
