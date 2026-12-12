
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Scheme from "@/models/Scheme";
import { getAuthenticatedUser } from "@/lib/auth";

export async function GET(request, { params }) {
  try {
    // Get the scheme ID from the URL.
    const { id } = await params;

    // Validate MongoDB ObjectId.
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid scheme ID.",
          error: { code: "INVALID_ID" },
        },
        { status: 400 }
      );
    }

    // Connect to MongoDB.
    await connectDB();

    // Find the scheme and populate its category.
    const scheme = await Scheme.findById(id)
      .populate("category", "name slug description")
      .lean();

    // Return 404 if the scheme does not exist.
    if (!scheme) {
      return NextResponse.json(
        {
          success: false,
          message: "Scheme not found.",
          error: { code: "SCHEME_NOT_FOUND" },
        },
        { status: 404 }
      );
    }

    // Archived schemes are never accessible.
    if (scheme.status === "archived") {
      return NextResponse.json(
        {
          success: false,
          message: "Scheme not found.",
          error: { code: "SCHEME_NOT_FOUND" },
        },
        { status: 404 }
      );
    }

    // Only published schemes are publicly accessible.
    // Draft schemes are accessible only to admins.
    if (scheme.status !== "published") {
      const user = await getAuthenticatedUser();

      if (
        scheme.status !== "draft" ||
        !user ||
        user.role !== "admin"
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Scheme not found.",
            error: { code: "SCHEME_NOT_FOUND" },
          },
          { status: 404 }
        );
      }
    }

    // Return scheme details.
    return NextResponse.json({
      success: true,
      message: "Scheme details retrieved successfully.",
      data: {
        scheme,
      },
    });
  } catch (error) {
    console.error("Get scheme details API error:", error);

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
