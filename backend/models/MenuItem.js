
import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: false }
);

const menuItemSchema = new mongoose.Schema(
  {
    itemId: {
      type: String,
      required: true,
      trim: true
    },

    brandId: {
      type: String,
      required: true,
      enum: ["chaap-junction", "dosa-junction"],
      index: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: "",
      trim: true
    },

    price: {
      type: Number,
      min: 0,
      default: null
    },

    variants: {
      type: [variantSchema],
      default: []
    },

    tags: {
      type: [String],
      default: []
    },

    isBestseller: {
      type: Boolean,
      default: false
    },

    isAvailable: {
      type: Boolean,
      default: true
    },

    sortOrder: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Same item ID cannot repeat within the same restaurant
menuItemSchema.index(
  { brandId: 1, itemId: 1 },
  { unique: true }
);

menuItemSchema.index({ brandId: 1, category: 1 });

const MenuItem = mongoose.model("MenuItem", menuItemSchema);

export default MenuItem;
