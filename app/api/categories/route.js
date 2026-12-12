
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getAuthenticatedUser } from "@/lib/auth";

// GET: Retrieve active categories (Public API).
export async function GET() {
  try {
    await connectDB();

    const categories = await Category.find({ isActive: true })
      .select("name slug description")
      .sort({ "name.en": 1 })
      .lean();

    const formattedCategories = categories.map((category) => ({
      id: category._id.toString(),
      name: category.name,
      slug: category.slug,
      description: category.description || {
        en: "",
        or: "",
      },
    }));

    return NextResponse.json({
      success: true,
      message: "Categories retrieved successfully.",
      data: {
        categories: formattedCategories,
      },
    });
  } catch (error) {
    console.error("Get categories API error:", error);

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

// POST: Create a category (Admin only).
export async function POST(request) {
  try {
    // Verify admin authentication.
    const user = await getAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required. Please log in.",
          error: { code: "UNAUTHORIZED" },
        },
        { status: 401 }
      );
    }

    if (user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Only administrators can create categories.",
          error: { code: "FORBIDDEN" },
        },
        { status: 403 }
      );
    }

    // Parse request body.
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON request.",
          error: { code: "INVALID_JSON" },
        },
        { status: 400 }
      );
    }

    const { name, slug, description } = body || {};

    // Validate bilingual category names.
    if (
      !name ||
      typeof name !== "object" ||
      Array.isArray(name) ||
      typeof name.en !== "string" ||
      !name.en.trim() ||
      typeof name.or !== "string" ||
      !name.or.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Category name is required in English and Odia.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    // Validate category slug.
    if (
      typeof slug !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Slug must contain lowercase letters, numbers and hyphens only.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    // Validate optional bilingual description.
    if (
      description !== undefined &&
      (
        !description ||
        typeof description !== "object" ||
        Array.isArray(description) ||
        (description.en !== undefined &&
          typeof description.en !== "string") ||
        (description.or !== undefined &&
          typeof description.or !== "string")
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Description must contain valid English and Odia text.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    await connectDB();

    const normalizedSlug = slug.trim().toLowerCase();

    // Check whether the slug already exists.
    const existingCategory = await Category.findOne({
      slug: normalizedSlug,
    });

    if (existingCategory) {
      return NextResponse.json(
        {
          success: false,
          message: "A category with this slug already exists.",
          error: { code: "DUPLICATE_SLUG" },
        },
        { status: 409 }
      );
    }

    // Create the category.
    const category = await Category.create({
      name: {
        en: name.en.trim(),
        or: name.or.trim(),
      },
      slug: normalizedSlug,
      description: {
        en: description?.en?.trim() || "",
        or: description?.or?.trim() || "",
      },
      isActive: true,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Category created successfully.",
        data: {
          category: {
            id: category._id.toString(),
            slug: category.slug,
          },
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create category API error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "A category with this slug already exists.",
          error: { code: "DUPLICATE_SLUG" },
        },
        { status: 409 }
      );
    }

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
