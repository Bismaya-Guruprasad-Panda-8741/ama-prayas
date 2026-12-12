
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getAuthenticatedUser } from "@/lib/auth";

export async function PATCH(request, { params }) {
  try {
    // 1. Verify authentication.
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

    // 2. Verify Admin role.
    if (user.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Only administrators can update categories.",
          error: { code: "FORBIDDEN" },
        },
        { status: 403 }
      );
    }

    // 3. Get and validate category ID.
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid category ID.",
          error: { code: "INVALID_ID" },
        },
        { status: 400 }
      );
    }

    // 4. Parse request body.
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

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request body.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    const allowedFields = [
      "name",
      "slug",
      "description",
      "isActive",
    ];

    if (
      Object.keys(body).length === 0 ||
      Object.keys(body).some(
        (field) => !allowedFields.includes(field)
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Provide valid category fields to update.",
          error: { code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }

    // 5. Connect to database and find category.
    await connectDB();

    const category = await Category.findById(id);

    if (!category) {
      return NextResponse.json(
        {
          success: false,
          message: "Category not found.",
          error: { code: "CATEGORY_NOT_FOUND" },
        },
        { status: 404 }
      );
    }

    const updates = {};

    // 6. Validate and prepare bilingual name.
    if (body.name !== undefined) {
      if (
        !body.name ||
        typeof body.name !== "object" ||
        Array.isArray(body.name) ||
        typeof body.name.en !== "string" ||
        !body.name.en.trim() ||
        typeof body.name.or !== "string" ||
        !body.name.or.trim()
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

      updates.name = {
        en: body.name.en.trim(),
        or: body.name.or.trim(),
      };
    }

    // 7. Validate slug.
    if (body.slug !== undefined) {
      if (
        typeof body.slug !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug.trim())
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

      const normalizedSlug = body.slug.trim().toLowerCase();

      const duplicate = await Category.findOne({
        slug: normalizedSlug,
        _id: { $ne: id },
      });

      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            message: "A category with this slug already exists.",
            error: { code: "DUPLICATE_SLUG" },
          },
          { status: 409 }
        );
      }

      updates.slug = normalizedSlug;
    }

    // 8. Validate bilingual description.
    if (body.description !== undefined) {
      if (
        !body.description ||
        typeof body.description !== "object" ||
        Array.isArray(body.description) ||
        (body.description.en !== undefined &&
          typeof body.description.en !== "string") ||
        (body.description.or !== undefined &&
          typeof body.description.or !== "string")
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

      updates.description = {
        en: body.description.en?.trim() ?? category.description?.en ?? "",
        or: body.description.or?.trim() ?? category.description?.or ?? "",
      };
    }

    // 9. Validate activation status.
    if (body.isActive !== undefined) {
      if (typeof body.isActive !== "boolean") {
        return NextResponse.json(
          {
            success: false,
            message: "isActive must be true or false.",
            error: { code: "VALIDATION_ERROR" },
          },
          { status: 400 }
        );
      }

      updates.isActive = body.isActive;
    }

    // 10. Save changes.
    Object.assign(category, updates);
    await category.save();

    return NextResponse.json({
      success: true,
      message: "Category updated successfully.",
      data: {
        category: {
          id: category._id.toString(),
          name: category.name,
          slug: category.slug,
          description: category.description,
          isActive: category.isActive,
        },
      },
    });
  } catch (error) {
    console.error("Update category API error:", error);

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
