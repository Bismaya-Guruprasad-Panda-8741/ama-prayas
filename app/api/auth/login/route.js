
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import {
  createSessionToken,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(request) {
  try {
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

    const { email, password, role } = body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    if (role !== undefined && !["citizen", "admin"].includes(role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid account role.",
          error: { code: "INVALID_ROLE" },
        },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
          error: { code: "INVALID_CREDENTIALS" },
        },
        { status: 401 }
      );
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
          error: { code: "INVALID_CREDENTIALS" },
        },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "This account is inactive.",
          error: { code: "ACCOUNT_INACTIVE" },
        },
        { status: 403 }
      );
    }

    if (role && user.role !== role) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to access this portal.",
          error: { code: "ROLE_MISMATCH" },
        },
        { status: 403 }
      );
    }

    const token = await createSessionToken(user);
    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      message: "Login successful.",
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
    console.error("Login API error:", error);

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
