
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {
  try {
    // 1. Read the request body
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

    const {
      fullName,
      email,
      phone,
      password,
      preferredLanguage,
      district,
    } = body || {};

    // 2. Validate required fields
    if (
      typeof fullName !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name, email and password are required.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || cleanName.length > 100) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid full name.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 128) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must contain between 8 and 128 characters.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    const language = preferredLanguage || "en";

    if (!["en", "or"].includes(language)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid preferred language.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    if (
      (phone !== undefined && typeof phone !== "string") ||
      (district !== undefined && typeof district !== "string")
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid phone or district value.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Check whether the email already exists
    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email already exists.",
          error: { code: "DUPLICATE_EMAIL" },
        },
        { status: 409 }
      );
    }

    // 5. Hash the password
    const passwordHash = await bcrypt.hash(password, 12);

    // 6. Create the Citizen account
    const user = await User.create({
      fullName: cleanName,
      email: cleanEmail,
      phone: phone?.trim() || undefined,
      passwordHash,
      role: "citizen",
      isActive: true,
      preferredLanguage: language,
      district: district?.trim() || undefined,
    });

    // 7. Return safe user information
    return NextResponse.json(
      {
        success: true,
        message: "Citizen account created successfully.",
        data: {
          user: {
            id: user._id.toString(),
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            preferredLanguage: user.preferredLanguage,
          },
        },
      },
      { status: 201 }
    );
  } catch (error) {
    // Handle duplicate email index errors
    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email already exists.",
          error: { code: "DUPLICATE_EMAIL" },
        },
        { status: 409 }
      );
    }

    // Keep internal error details out of the API response
    console.error("Registration API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Registration failed. Please try again.",
        error: { code: "INTERNAL_SERVER_ERROR" },
      },
      { status: 500 }
    );
  }
}
