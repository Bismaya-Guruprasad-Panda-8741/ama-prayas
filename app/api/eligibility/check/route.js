
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Scheme from "@/models/Scheme";
import Category from "@/models/Category";
import { formatEligibilityResult } from "@/lib/eligibility-engine";

const PROFILE_FIELDS = [
    "age",
    "annualIncome",
    "gender",
    "category",
    "occupation",
    "isStudent",
    "district",
    "state",
    "isFarmer",
    "landHolding",
    "disabilityStatus",
    "maritalStatus",
];

function errorResponse(message, code, status = 400, details = []) {
    return NextResponse.json(
        {
            success: false,
            message,
            error: { code, details },
        },
        { status }
    );
}

function validateProfile(profile) {
    if (
        !profile ||
        typeof profile !== "object" ||
        Array.isArray(profile)
    ) {
        return "Profile must be a valid object.";
    }

    for (const field of ["age", "annualIncome", "landHolding"]) {
        if (
            profile[field] !== undefined &&
            profile[field] !== null &&
            (typeof profile[field] !== "number" ||
                !Number.isFinite(profile[field]) ||
                profile[field] < 0)
        ) {
            return `${field} must be a valid non-negative number.`;
        }
    }

    for (const field of ["isStudent", "isFarmer"]) {
        if (
            profile[field] !== undefined &&
            typeof profile[field] !== "boolean"
        ) {
            return `${field} must be true or false.`;
        }
    }

    for (const field of PROFILE_FIELDS) {
        if (
            profile[field] !== undefined &&
            profile[field] !== null &&
            !["age", "annualIncome", "landHolding", "isStudent", "isFarmer"].includes(field) &&
            typeof profile[field] !== "string"
        ) {
            return `${field} must be a string.`;
        }
    }

    return null;
}

export async function POST(request) {
    try {
        const body = await request.json();

        const {
            profile,
            filters = {},
            language = "en",
        } = body || {};

        // Validate profile
        const profileError = validateProfile(profile);

        if (profileError) {
            return errorResponse(
                profileError,
                "VALIDATION_ERROR"
            );
        }

        // Validate language
        if (!["en", "or"].includes(language)) {
            return errorResponse(
                "Language must be en or or.",
                "VALIDATION_ERROR"
            );
        }

        // Validate filters
        if (
            !filters ||
            typeof filters !== "object" ||
            Array.isArray(filters)
        ) {
            return errorResponse(
                "Filters must be a valid object.",
                "VALIDATION_ERROR"
            );
        }

        const allowedFilters = ["category", "governmentLevel"];

        for (const key of Object.keys(filters)) {
            if (!allowedFilters.includes(key)) {
                return errorResponse(
                    `Unsupported filter: ${key}`,
                    "VALIDATION_ERROR"
                );
            }
        }

        await connectDB();

        const query = {
            status: "published",
        };

        // Government level filter
        if (filters.governmentLevel) {
            if (!["central", "state"].includes(filters.governmentLevel)) {
                return errorResponse(
                    "Government level must be central or state.",
                    "VALIDATION_ERROR"
                );
            }

            query.governmentLevel = filters.governmentLevel;
        }

        // Category filter: supports ObjectId or category slug
        if (filters.category) {
            let categoryId;

            if (mongoose.Types.ObjectId.isValid(filters.category)) {
                categoryId = filters.category;
            } else {
                const category = await Category.findOne({
                    slug: filters.category,
                    isActive: true,
                }).select("_id");

                if (!category) {
                    return errorResponse(
                        "Selected category was not found.",
                        "VALIDATION_ERROR"
                    );
                }

                categoryId = category._id;
            }

            query.category = categoryId;
        }

        await connectDB();

        const schemes = await Scheme.find(query).lean();

        const results = schemes.map((scheme) =>
            formatEligibilityResult(scheme, profile, language)
        );

        const summary = {
            totalChecked: results.length,
            potentiallyEligible: results.filter(
                (item) => item.eligibilityStatus === "eligible"
            ).length,
            notEligible: results.filter(
                (item) => item.eligibilityStatus === "not_eligible"
            ).length,
            needsMoreInformation: results.filter(
                (item) => item.eligibilityStatus === "needs_more_information"
            ).length,
        };

        return NextResponse.json({
            success: true,
            message: "Eligibility check completed.",
            data: {
                summary,
                results,
            },
        });
    } catch (error) {
        console.error("Eligibility API error:", error);

        if (error instanceof SyntaxError) {
            return errorResponse(
                "Invalid JSON request body.",
                "VALIDATION_ERROR"
            );
        }

        if (
            error.message?.includes("Unsupported eligibility") ||
            error.message?.includes("requires an array") ||
            error.message?.includes("requires a numeric value") ||
            error.message?.includes("Missing expected value")
        ) {
            return errorResponse(
                "A scheme contains invalid eligibility rules. Please contact the administrator.",
                "ELIGIBILITY_ERROR",
                422
            );
        }

        return errorResponse(
            "Unable to complete eligibility check. Please try again.",
            "INTERNAL_ERROR",
            500
        );
    }
}
