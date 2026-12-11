
import mongoose from "mongoose";

const localizedSchema = new mongoose.Schema(
  {
    en: { type: String, trim: true, default: "" },
    or: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const schemeSchema = new mongoose.Schema(
  {
    schemeCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    name: {
      type: localizedSchema,
      required: true,
      validate: {
        validator: (value) => value.en || value.or,
        message: "Scheme name must exist in at least one language.",
      },
    },

    shortDescription: {
      type: localizedSchema,
      required: true,
    },

    description: {
      type: localizedSchema,
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    governmentLevel: {
      type: String,
      enum: ["central", "state"],
      required: true,
    },

    department: {
      type: localizedSchema,
      default: undefined,
    },

    benefits: [
      {
        title: {
          type: localizedSchema,
          required: true,
        },
        description: {
          type: localizedSchema,
          required: true,
        },
      },
    ],

    eligibility: {
      logic: {
        type: String,
        enum: ["AND", "OR"],
        default: "AND",
        required: true,
      },

      rules: [
        {
          field: {
            type: String,
            enum: [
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
            ],
            required: true,
          },

          operator: {
            type: String,
            enum: [
              "equals",
              "notEquals",
              "greaterThan",
              "greaterThanOrEqual",
              "lessThan",
              "lessThanOrEqual",
              "in",
              "notIn",
              "includes",
              "exists",
            ],
            required: true,
          },

          value: {
            type: mongoose.Schema.Types.Mixed,
          },

          required: {
            type: Boolean,
            default: true,
          },

          description: {
            type: localizedSchema,
          },
        },
      ],

      additionalNotes: {
        type: localizedSchema,
        default: undefined,
      },
    },

    documentsRequired: [
      {
        name: {
          type: localizedSchema,
          required: true,
        },

        description: {
          type: localizedSchema,
          required: true,
        },

        isMandatory: {
          type: Boolean,
          default: true,
        },
      },
    ],

    applicationProcess: [
      {
        stepNumber: {
          type: Number,
          required: true,
          min: 1,
        },

        title: {
          type: localizedSchema,
          required: true,
        },

        description: {
          type: localizedSchema,
          required: true,
        },
      },
    ],

    officialLinks: [
      {
        title: {
          type: String,
          required: true,
          trim: true,
        },

        url: {
          type: String,
          required: true,
          trim: true,
          validate: {
            validator: (value) => {
              try {
                const parsedUrl = new URL(value);
                return ["http:", "https:"].includes(parsedUrl.protocol);
              } catch {
                return false;
              }
            },
            message: "Please provide a valid HTTP or HTTPS URL.",
          },
        },

        type: {
          type: String,
          enum: [
            "official_website",
            "application",
            "guidelines",
            "notification",
            "other",
          ],
          default: "other",
        },

        isVerified: {
          type: Boolean,
          default: false,
        },
      },
    ],

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      required: true,
    },

    verification: {
      isVerified: {
        type: Boolean,
        default: false,
      },

      verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },

      verifiedAt: {
        type: Date,
        default: null,
      },

      lastCheckedAt: {
        type: Date,
        default: null,
      },

      notes: {
        type: String,
        trim: true,
        default: "",
      },
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Database indexes
schemeSchema.index({ category: 1 });
schemeSchema.index({ governmentLevel: 1 });
schemeSchema.index({ status: 1 });
schemeSchema.index({ updatedAt: -1 });

const Scheme =
  mongoose.models.Scheme ||
  mongoose.model("Scheme", schemeSchema);

export default Scheme;
