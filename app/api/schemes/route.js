
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Scheme from "@/models/Scheme";
import Category from "@/models/Category";
import { getAuthenticatedUser } from "@/lib/auth";

function errorResponse(message, code, status, details = []) {
  return NextResponse.json(
    {
      success: false,
      message,
      error: { code, details },
    },
    { status }
  );
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const user = await getAuthenticatedUser();
    const isAdmin = user?.role === "admin";

    await connectDB();

    const search = searchParams.get("search")?.trim();
    const category = searchParams.get("category")?.trim();
    const governmentLevel = searchParams.get("governmentLevel")?.trim();
    const language = searchParams.get("language") || "en";

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit")) || 10));

    if (!["en", "or"].includes(language)) {
      return errorResponse("Language must be en or or.", "VALIDATION_ERROR", 400);
    }

    if (governmentLevel && !["central", "state"].includes(governmentLevel)) {
      return errorResponse("Invalid government level.", "VALIDATION_ERROR", 400);
    }

    const filter = {};

    if (isAdmin) {
      const status = searchParams.get("status") || "all";

      if (!["draft", "published", "archived", "all"].includes(status)) {
        return errorResponse("Invalid scheme status.", "VALIDATION_ERROR", 400);
      }

      if (status !== "all") filter.status = status;
    } else {
      filter.status = "published";
    }

    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(safeSearch, "i");

      filter.$or = [
        { [`name.${language}`]: regex },
        { [`shortDescription.${language}`]: regex },
        { [`description.${language}`]: regex },
        { schemeCode: regex },
      ];
    }

    if (governmentLevel) filter.governmentLevel = governmentLevel;

    if (category) {
      const categoryFilter = mongoose.Types.ObjectId.isValid(category)
        ? { _id: category, isActive: true }
        : { slug: category.toLowerCase(), isActive: true };

      const categoryDocument = await Category.findOne(categoryFilter).select("_id");

      if (!categoryDocument) {
        return NextResponse.json({
          success: true,
          message: "Schemes retrieved successfully.",
          data: {
            schemes: [],
            pagination: { page, limit, total: 0, totalPages: 0 },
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
    return errorResponse("An internal server error occurred.", "INTERNAL_ERROR", 500);
  }
}

export async function POST(request) {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return errorResponse("Login required.", "UNAUTHORIZED", 401);
    }

    if (user.role !== "admin") {
      return errorResponse("Admin access required.", "FORBIDDEN", 403);
    }

    await connectDB();

    let body;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid JSON body.", "VALIDATION_ERROR", 400);
    }

    const {
      schemeCode,
      name,
      shortDescription,
      description,
      category,
      governmentLevel,
      department,
      benefits,
      eligibility,
      documentsRequired,
      applicationProcess,
      officialLinks,
      verification,
    } = body || {};

    const requiredLocalized = (value) =>
      value &&
      typeof value === "object" &&
      (typeof value.en === "string" || typeof value.or === "string");

    if (
      !schemeCode ||
      !requiredLocalized(name) ||
      !requiredLocalized(shortDescription) ||
      !requiredLocalized(description) ||
      !category ||
      !mongoose.Types.ObjectId.isValid(category) ||
      !["central", "state"].includes(governmentLevel)
    ) {
      return errorResponse(
        "Please provide valid scheme code, localized details, category and government level.",
        "VALIDATION_ERROR",
        400
      );
    }

    const categoryExists = await Category.findOne({
      _id: category,
      isActive: true,
    }).select("_id");

    if (!categoryExists) {
      return errorResponse("Selected category does not exist or is inactive.", "VALIDATION_ERROR", 422);
    }

    const normalizedCode = String(schemeCode).trim().toUpperCase();

    const duplicate = await Scheme.findOne({ schemeCode: normalizedCode }).select("_id");

    if (duplicate) {
      return errorResponse("A scheme with this code already exists.", "DUPLICATE_RESOURCE", 409);
    }

    const scheme = await Scheme.create({
      schemeCode: normalizedCode,
      name,
      shortDescription,
      description,
      category,
      governmentLevel,
      department,
      benefits: Array.isArray(benefits) ? benefits : [],
      eligibility: {
        logic: eligibility?.logic === "OR" ? "OR" : "AND",
        rules: Array.isArray(eligibility?.rules) ? eligibility.rules : [],
        ...(eligibility?.additionalNotes
          ? { additionalNotes: eligibility.additionalNotes }
          : {}),
      },
      documentsRequired: Array.isArray(documentsRequired) ? documentsRequired : [],
      applicationProcess: Array.isArray(applicationProcess) ? applicationProcess : [],
      officialLinks: Array.isArray(officialLinks)
        ? officialLinks.map(({ title, url, type }) => ({ title, url, type }))
        : [],
      status: "draft",
      verification: {
        isVerified: false,
        notes: typeof verification?.notes === "string" ? verification.notes : "",
      },
      createdBy: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Scheme created successfully as draft.",
        data: {
          scheme: {
            id: scheme._id,
            schemeCode: scheme.schemeCode,
            status: scheme.status,
          },
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error.code === 11000) {
      return errorResponse("Scheme code already exists.", "DUPLICATE_RESOURCE", 409);
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return errorResponse(
        "Scheme validation failed.",
        "VALIDATION_ERROR",
        422,
        Object.values(error.errors || {}).map((item) => item.message)
      );
    }

    console.error("Create scheme API error:", error);
    return errorResponse("An internal server error occurred.", "INTERNAL_ERROR", 500);
  }
}
