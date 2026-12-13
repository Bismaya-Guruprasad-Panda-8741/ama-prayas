
import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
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

    return NextResponse.json({
      success: true,
      message: "User details retrieved successfully.",
      data: {
        user: {
          id: user._id.toString(),
          fullName: user.fullName,
          email: user.email,
          phone: user.phone || "",
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          district: user.district || "",
          isActive: user.isActive,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    console.error("Get current user API error:", error);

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

export async function PATCH(request) {
  try {
    const authenticatedUser = await getAuthenticatedUser();

    if (!authenticatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required. Please log in.",
          error: { code: "UNAUTHORIZED" },
        },
        { status: 401 }
      );
    }

    if (authenticatedUser.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Only administrators can update this profile.",
          error: { code: "FORBIDDEN" },
        },
        { status: 403 }
      );
    }

    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      Object.keys(body).length === 0 ||
      Object.keys(body).some(
        (key) => !["fullName", "phone"].includes(key)
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Only fullName and phone can be updated.",
          error: { code: "INVALID_FIELDS" },
        },
        { status: 400 }
      );
    }

    const updates = {};

    if (Object.hasOwn(body, "fullName")) {
      if (
        typeof body.fullName !== "string" ||
        body.fullName.trim().length < 2 ||
        body.fullName.trim().length > 100
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Name must contain between 2 and 100 characters.",
            error: { code: "VALIDATION_ERROR" },
          },
          { status: 400 }
        );
      }

      updates.fullName = body.fullName.trim();
    }

    if (Object.hasOwn(body, "phone")) {
      if (
        typeof body.phone !== "string" ||
        body.phone.trim().length > 20 ||
        (body.phone.trim() !== "" &&
          !/^[0-9+\-\s()]{7,20}$/.test(body.phone.trim()))
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Please provide a valid phone number.",
            error: { code: "VALIDATION_ERROR" },
          },
          { status: 400 }
        );
      }

      updates.phone = body.phone.trim();
    }

    await connectDB();

    const updatedUser = await User.findByIdAndUpdate(
      authenticatedUser._id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    ).select("-passwordHash");

    if (!updatedUser || !updatedUser.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "User account not found or inactive.",
          error: { code: "USER_NOT_FOUND" },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        user: {
          id: updatedUser._id.toString(),
          fullName: updatedUser.fullName,
          email: updatedUser.email,
          phone: updatedUser.phone || "",
          role: updatedUser.role,
          preferredLanguage: updatedUser.preferredLanguage,
          district: updatedUser.district || "",
          isActive: updatedUser.isActive,
          createdAt: updatedUser.createdAt,
        },
      },
    });
  } catch (error) {
    console.error("Update profile API error:", error);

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
