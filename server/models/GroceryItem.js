const mongoose = require("mongoose");

const groceryItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    itemName: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      default: 0
    },

    unit: {
      type: String,
      required: true
    },

    minimumThreshold: {
      type: Number,
      default: 1
    },

    expiryDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "GroceryItem",
  groceryItemSchema
);