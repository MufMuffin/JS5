import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      default: "Піца",
    },
    image: {
      type: String,
      default: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80",
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);