
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Scheme from "@/models/Scheme";
import Category from "@/models/Category";

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim();
    const category = searchParams.get("category")?.trim();
    const governmentLevel = searchParams.get("governmentLevel")?.trim();
    const language = searchParams.get("language") || "en";

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10)
    );

    if (!["en", "or"].includes(language)) {
      return NextResponse.json(
        {
          success: false,
          message: "Language must be en or or.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    if (
      governmentLevel &&
      !["central", "state"].includes(governmentLevel)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Government level must be central or state.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    const filter = {
      status: "published",
    };

    // Search localized scheme names and descriptions.
    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(safeSearch, "i");

      filter.$or = [
        { [`name.${language}`]: searchRegex },
        { [`shortDescription.${language}`]: searchRegex },
        { [`description.${language}`]: searchRegex },
        { schemeCode: searchRegex },
      ];
    }

    if (governmentLevel) {
      filter.governmentLevel = governmentLevel;
    }

    // Category can be supplied as a MongoDB ID or category slug.
    if (category) {
      let categoryDocument;

      if (mongoose.Types.ObjectId.isValid(category)) {
        categoryDocument = await Category.findOne({
          _id: category,
          isActive: true,
        }).select("_id");
      } else {
        categoryDocument = await Category.findOne({
          slug: category.toLowerCase(),
          isActive: true,
        }).select("_id");
      }

      if (!categoryDocument) {
        return NextResponse.json({
          success: true,
          message: "Schemes retrieved successfully.",
          data: {
            schemes: [],
            pagination: {
              page,
              limit,
              total: 0,
              totalPages: 0,
            },
          },
        });
      }

      filter.category = categoryDocument._id;
    }

    const skip = (page - 1) * limit;

    const [schemes, total] = await Promise.all([
      Scheme.find(filter)
        .populate("category", "name slug")
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Scheme.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      message: "Schemes retrieved successfully.",
      data: {
        schemes,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get schemes API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred.",
        error: { code: "INTERNAL_SERVER_ERROR" },
      },
      { status: 500 }
    );
  }
}
