import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getAuthenticatedUser } from "@/lib/auth";

// GET: Retrieve all categories (Admin only).
export async function GET() {
  try {
    // Verify authentication.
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

    // Verify Admin role.
    if (user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Only administrators can view all categories.",
          error: { code: "FORBIDDEN" },
        },
        { status: 403 }
      );
    }

    await connectDB();

    // Retrieve both active and inactive categories.
    const categories = await Category.find({})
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
      isActive: category.isActive,
    }));

    return NextResponse.json({
      success: true,
      message: "All categories retrieved successfully.",
      data: {
        categories: formattedCategories,
      },
    });
  } catch (error) {
    console.error("Get admin categories API error:", error);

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
