
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import {
  getAuthenticatedUser,
  clearSessionCookie,
} from "@/lib/auth";

export async function POST() {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      await clearSessionCookie();

      return NextResponse.json(
        {
          success: false,
          message: "You are not logged in.",
          error: { code: "UNAUTHORIZED" },
        },
        { status: 401 }
      );
    }

    await connectDB();

    // Incrementing sessionVersion invalidates the existing JWT.
    await User.updateOne(
      { _id: user._id },
      { $inc: { sessionVersion: 1 } }
    );

    // Remove the session cookie from the browser.
    await clearSessionCookie();

    return NextResponse.json({
      success: true,
      message: "Logout successful.",
      data: {},
    });
  } catch (error) {
    console.error("Logout API error:", error);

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
