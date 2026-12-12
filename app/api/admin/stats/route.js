
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getAuthenticatedUser } from "@/lib/auth";

import Scheme from "@/models/Scheme";
import Category from "@/models/Category";
import User from "@/models/User";

export async function GET() {
  try {
    // Verify the logged-in user.
    const user = await getAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required.",
          error: {
            code: "UNAUTHORIZED",
            details: [],
          },
        },
        { status: 401 }
      );
    }

    // Only Admin users can access dashboard statistics.
    if (user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to access admin statistics.",
          error: {
            code: "FORBIDDEN",
            details: [],
          },
        },
        { status: 403 }
      );
    }

    await connectDB();

    // Retrieve all dashboard statistics in parallel.
    const [
      totalSchemes,
      publishedSchemes,
      draftSchemes,
      archivedSchemes,
      totalCategories,
      totalCitizens,
    ] = await Promise.all([
      Scheme.countDocuments({}),
      Scheme.countDocuments({ status: "published" }),
      Scheme.countDocuments({ status: "draft" }),
      Scheme.countDocuments({ status: "archived" }),
      Category.countDocuments({}),
      User.countDocuments({ role: "citizen" }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Admin statistics retrieved successfully.",
      data: {
        totalSchemes,
        publishedSchemes,
        draftSchemes,
        archivedSchemes,
        totalCategories,
        totalCitizens,
      },
    });
  } catch (error) {
    console.error("Admin statistics API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve admin statistics.",
        error: {
          code: "INTERNAL_SERVER_ERROR",
          details: [],
        },
      },
      { status: 500 }
    );
  }
}
