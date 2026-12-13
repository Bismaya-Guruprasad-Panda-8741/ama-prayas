
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Scheme from "@/models/Scheme";
import Category from "@/models/Category";
import { getAuthenticatedUser } from "@/lib/auth";

function respond(message, code, status) {
  return NextResponse.json(
    {
      success: false,
      message,
      error: { code },
    },
    { status }
  );
}

async function authorizeAdmin() {
  const user = await getAuthenticatedUser();

  if (!user) {
    return { error: respond("Login required.", "UNAUTHORIZED", 401) };
  }

  if (user.role !== "admin") {
    return { error: respond("Admin access required.", "FORBIDDEN", 403) };
  }

  return { user };
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return respond("Invalid scheme ID.", "INVALID_ID", 400);
    }

    await connectDB();

    const scheme = await Scheme.findById(id)
      .populate("category", "name slug description")
      .lean();

    if (!scheme) {
      return respond("Scheme not found.", "NOT_FOUND", 404);
    }

    if (scheme.status !== "published") {
      const { error } = await authorizeAdmin();
      if (error) {
        return respond("Scheme not found.", "NOT_FOUND", 404);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Scheme details retrieved successfully.",
      data: { scheme },
    });
  } catch (error) {
    console.error("Get scheme error:", error);
    return respond("Internal server error.", "INTERNAL_ERROR", 500);
  }
}

export async function PUT(request, { params }) {
  try {
    const { user, error } = await authorizeAdmin();
    if (error) return error;

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return respond("Invalid scheme ID.", "INVALID_ID", 400);
    }

    await connectDB();

    let body;
    try {
      body = await request.json();
    } catch {
      return respond("Invalid JSON body.", "VALIDATION_ERROR", 400);
    }

    const scheme = await Scheme.findById(id);

    if (!scheme || scheme.status === "archived") {
      return respond("Scheme not found.", "NOT_FOUND", 404);
    }

    const contentFields = [
      "schemeCode",
      "name",
      "shortDescription",
      "description",
      "category",
      "governmentLevel",
      "department",
      "benefits",
      "eligibility",
      "documentsRequired",
      "applicationProcess",
      "officialLinks",
    ];

    const contentChanged = contentFields.some(
      (field) => body[field] !== undefined
    );

    const requestedVerification = body.verification?.isVerified;

    if (
      requestedVerification !== undefined &&
      typeof requestedVerification !== "boolean"
    ) {
      return respond(
        "Invalid verification value.",
        "VALIDATION_ERROR",
        400
      );
    }

    // Apply submitted content before handling verification.
    for (const field of contentFields) {
      if (body[field] !== undefined) {
        scheme[field] = body[field];
      }
    }

    // Any content edit invalidates previous verification.
    if (contentChanged) {
      scheme.verification.isVerified = false;
      scheme.verification.verifiedBy = null;
      scheme.verification.verifiedAt = null;
      scheme.verification.lastCheckedAt = null;

      // Preserve only explicitly submitted link verification flags.
      // If links were not submitted, invalidate all existing links.
      if (body.officialLinks === undefined) {
        scheme.officialLinks.forEach((link) => {
          link.isVerified = false;
        });
      }
    }

    // Explicit verification action.
    if (requestedVerification === true) {
      const notes = String(body.verification.notes || "").trim();

      const hasVerifiedOfficialLink = scheme.officialLinks.some(
        (link) =>
          link.isVerified === true &&
          typeof link.url === "string" &&
          /^https:\/\//i.test(link.url.trim())
      );

      if (notes.length < 10) {
        return respond(
          "Provide meaningful verification notes (at least 10 characters).",
          "VERIFICATION_REQUIRED",
          422
        );
      }

      if (!hasVerifiedOfficialLink) {
        return respond(
          "At least one HTTPS official link must be verified.",
          "OFFICIAL_SOURCE_REQUIRED",
          422
        );
      }

      if (contentChanged && body.officialLinks === undefined) {
        return respond(
          "Resubmit official links when verifying edited scheme content.",
          "OFFICIAL_SOURCE_REQUIRED",
          422
        );
      }

      scheme.verification.isVerified = true;
      scheme.verification.verifiedBy = user._id;
      scheme.verification.verifiedAt = new Date();
      scheme.verification.lastCheckedAt = new Date();
      scheme.verification.notes = notes;
    }

    // Explicitly revoke verification.
    if (requestedVerification === false) {
      scheme.verification.isVerified = false;
      scheme.verification.verifiedBy = null;
      scheme.verification.verifiedAt = null;
      scheme.verification.lastCheckedAt = null;

      scheme.officialLinks.forEach((link) => {
        link.isVerified = false;
      });
    }

    // Apply status only after verification checks.
    if (body.status !== undefined) {
      if (!["draft", "published", "archived"].includes(body.status)) {
        return respond(
          "Invalid scheme status.",
          "VALIDATION_ERROR",
          400
        );
      }

      if (body.status === "archived") {
        return respond(
          "Use the archive endpoint to archive a scheme.",
          "VALIDATION_ERROR",
          400
        );
      }

      scheme.status = body.status;
    }

    // Never publish an unverified scheme.
    if (
      scheme.status === "published" &&
      scheme.verification.isVerified !== true
    ) {
      return respond(
        "Scheme must be verified before publishing.",
        "VERIFICATION_REQUIRED",
        422
      );
    }

    // Validate category.
    if (!mongoose.Types.ObjectId.isValid(String(scheme.category))) {
      return respond("Invalid category.", "VALIDATION_ERROR", 400);
    }

    const category = await Category.findOne({
      _id: scheme.category,
      isActive: true,
    });

    if (!category) {
      return respond(
        "Category not found.",
        "VALIDATION_ERROR",
        422
      );
    }

    scheme.updatedBy = user._id;

    await scheme.save();

    return NextResponse.json({
      success: true,
      message: "Scheme updated successfully.",
      data: {
        scheme: {
          id: scheme._id,
          schemeCode: scheme.schemeCode,
          status: scheme.status,
          verification: {
            isVerified: scheme.verification.isVerified,
            verifiedAt: scheme.verification.verifiedAt,
          },
        },
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return respond(
        "Scheme code already exists.",
        "DUPLICATE_RESOURCE",
        409
      );
    }

    console.error("Update scheme error:", error);
    return respond(
      "Scheme update failed.",
      "VALIDATION_ERROR",
      422
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, error } = await authorizeAdmin();
    if (error) return error;

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return respond("Invalid scheme ID.", "INVALID_ID", 400);
    }

    await connectDB();

    const scheme = await Scheme.findById(id);

    if (!scheme || scheme.status === "archived") {
      return respond("Scheme not found.", "NOT_FOUND", 404);
    }

    scheme.status = "archived";
    scheme.updatedBy = user._id;

    await scheme.save();

    return NextResponse.json({
      success: true,
      message: "Scheme archived successfully.",
      data: {
        scheme: {
          id: scheme._id,
          status: scheme.status,
        },
      },
    });
  } catch (error) {
    console.error("Archive scheme error:", error);
    return respond(
      "Internal server error.",
      "INTERNAL_ERROR",
      500
    );
  }
}
