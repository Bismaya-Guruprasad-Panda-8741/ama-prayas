
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      en: {
        type: String,
        required: true,
        trim: true,
      },
      or: {
        type: String,
        required: true,
        trim: true,
      },
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      en: {
        type: String,
        trim: true,
      },
      or: {
        type: String,
        trim: true,
      },
    },

    isActive: {
      type: Boolean,
      default: true,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.index({ isActive: 1 });

const Category =
  mongoose.models.Category ||
  mongoose.model("Category", categorySchema);

export default Category;
