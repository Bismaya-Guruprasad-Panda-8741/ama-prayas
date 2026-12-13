
const SUPPORTED_FIELDS = [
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

const SUPPORTED_OPERATORS = [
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
];

const DISCLAIMER = {
  en: "This is an indicative eligibility result, not official government approval.",
  or: "ଏହା କେବଳ ସମ୍ଭାବ୍ୟ ଯୋଗ୍ୟତାର ସୂଚନା, ସରକାରୀ ଅନୁମୋଦନ ନୁହେଁ।",
};

function hasValue(value) {
  return value !== undefined && value !== null && value !== "";
}

function valuesEqual(first, second) {
  if (typeof first === "string" && typeof second === "string") {
    return first.trim().toLowerCase() === second.trim().toLowerCase();
  }

  return first === second;
}

function evaluateOperator(actual, operator, expected) {
  switch (operator) {
    case "equals":
      return valuesEqual(actual, expected);

    case "notEquals":
      return !valuesEqual(actual, expected);

    case "greaterThan":
      return typeof actual === "number" &&
        typeof expected === "number" &&
        actual > expected;

    case "greaterThanOrEqual":
      return typeof actual === "number" &&
        typeof expected === "number" &&
        actual >= expected;

    case "lessThan":
      return typeof actual === "number" &&
        typeof expected === "number" &&
        actual < expected;

    case "lessThanOrEqual":
      return typeof actual === "number" &&
        typeof expected === "number" &&
        actual <= expected;

    case "in":
      return Array.isArray(expected) &&
        expected.some((item) => valuesEqual(actual, item));

    case "notIn":
      return Array.isArray(expected) &&
        !expected.some((item) => valuesEqual(actual, item));

    case "includes":
      if (Array.isArray(actual)) {
        return actual.some((item) => valuesEqual(item, expected));
      }

      if (typeof actual === "string" && typeof expected === "string") {
        return actual.toLowerCase().includes(expected.toLowerCase());
      }

      return false;

    case "exists":
      return hasValue(actual);

    default:
      throw new Error(`Unsupported eligibility operator: ${operator}`);
  }
}

function getRuleMessage(rule, language, result) {
  const description = rule.description?.[language] ||
    rule.description?.en;

  if (description) return description;

  if (result === "matched") {
    return `${rule.field} requirement matched.`;
  }

  if (result === "missing") {
    return `${rule.field} information is required.`;
  }

  return `${rule.field} requirement not matched.`;
}

function validateRule(rule) {
  if (!SUPPORTED_FIELDS.includes(rule.field)) {
    throw new Error(`Unsupported eligibility field: ${rule.field}`);
  }

  if (!SUPPORTED_OPERATORS.includes(rule.operator)) {
    throw new Error(`Unsupported eligibility operator: ${rule.operator}`);
  }

  if (["in", "notIn"].includes(rule.operator) && !Array.isArray(rule.value)) {
    throw new Error(`Operator ${rule.operator} requires an array value.`);
  }

  if (
    ["greaterThan", "greaterThanOrEqual", "lessThan", "lessThanOrEqual"].includes(
      rule.operator
    ) &&
    (typeof rule.value !== "number" || !Number.isFinite(rule.value))
  ) {
    throw new Error(`Operator ${rule.operator} requires a numeric value.`);
  }

  if (rule.operator !== "exists" && rule.value === undefined) {
    throw new Error(`Missing expected value for ${rule.field}.`);
  }
}

function evaluateRule(rule, profile, language) {
  validateRule(rule);

  const actual = profile[rule.field];
  const required = rule.required !== false;

  if (!hasValue(actual)) {
    return {
      result: "missing",
      required,
      field: rule.field,
      message: getRuleMessage(rule, language, "missing"),
    };
  }

  const matched = evaluateOperator(actual, rule.operator, rule.value);

  return {
    result: matched ? "matched" : "unmatched",
    required,
    field: rule.field,
    message: getRuleMessage(
      rule,
      language,
      matched ? "matched" : "unmatched"
    ),
  };
}

export function evaluateSchemeEligibility(scheme, profile, language = "en") {
  const rules = scheme.eligibility?.rules || [];
  const logic = scheme.eligibility?.logic || "AND";

  if (!["AND", "OR"].includes(logic)) {
    throw new Error(`Unsupported eligibility logic: ${logic}`);
  }

  if (rules.length === 0) {
    return {
      eligibilityStatus: "needs_more_information",
      matchedRules: [],
      unmatchedRules: [],
      missingInformation: [
        "Eligibility conditions have not been configured for this scheme.",
      ],
    };
  }

  const evaluations = rules.map((rule) =>
    evaluateRule(rule, profile, language)
  );

  const requiredRules = evaluations.filter((rule) => rule.required);

  const matchedRules = evaluations
    .filter((rule) => rule.result === "matched")
    .map(({ field, message }) => ({ field, message }));

  const unmatchedRules = evaluations
    .filter((rule) => rule.result === "unmatched")
    .map(({ field, message }) => ({ field, message }));

  const missingInformation = evaluations
    .filter((rule) => rule.result === "missing" && rule.required)
    .map(({ field, message }) => ({ field, message }));

  let eligibilityStatus;

  if (requiredRules.length === 0) {
    eligibilityStatus = "needs_more_information";
    missingInformation.push({
      field: "eligibility",
      message: "No required eligibility conditions are configured.",
    });
  } else if (logic === "AND") {
    if (requiredRules.some((rule) => rule.result === "unmatched")) {
      eligibilityStatus = "not_eligible";
    } else if (requiredRules.some((rule) => rule.result === "missing")) {
      eligibilityStatus = "needs_more_information";
    } else {
      eligibilityStatus = "eligible";
    }
  } else {
    if (requiredRules.some((rule) => rule.result === "matched")) {
      eligibilityStatus = "eligible";
    } else if (requiredRules.some((rule) => rule.result === "missing")) {
      eligibilityStatus = "needs_more_information";
    } else {
      eligibilityStatus = "not_eligible";
    }
  }

  return {
    eligibilityStatus,
    matchedRules,
    unmatchedRules,
    missingInformation,
  };
}

export function formatEligibilityResult(scheme, profile, language = "en") {
  const evaluation = evaluateSchemeEligibility(scheme, profile, language);

  return {
    schemeId: scheme._id.toString(),
    schemeCode: scheme.schemeCode,
    name: scheme.name,
    eligibilityStatus: evaluation.eligibilityStatus,
    matchedRules: evaluation.matchedRules,
    unmatchedRules: evaluation.unmatchedRules,
    missingInformation: evaluation.missingInformation,
    disclaimer: DISCLAIMER[language] || DISCLAIMER.en,
  };
}
