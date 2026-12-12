
import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";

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
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          district: user.district,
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
