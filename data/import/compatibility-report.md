# AMA-PRAYAS Dataset Compatibility Report

**Report date:** 2026-12-12  
**Result:** Four deliverables generated. This is a conservative staging dataset, **not approved for direct production import or publication**.

## 1. Counts

| Metric | Result |
|---|---:|
| CSV data rows | 2 |
| JSON records | 2 |
| MMCPY umbrella catalogue records | 1 |
| e-Medhabruti component records | 1 |
| Draft records | 2 |
| `verification.isVerified:false` | 2 |
| Active eligibility rules | 0 |
| Fabricated Category/User ObjectIds | 0 |
| Invented Odia translations | 0 |
| AY 2022-23 rules reused as current | 0 |

## 2. Validation results
- JSON syntax parsed successfully; root is an array of two Scheme-shaped objects.
- CSV has two data rows and consistent headers.
- Nested CSV structures parse as JSON.
- Both records use `governmentLevel: "state"`, `status: "draft"` and `verification.isVerified: false`.
- No fabricated ObjectId strings are present.
- `category` is unresolved (`null`) and `createdBy` is omitted for backend assignment.
- Eligibility rules are empty; no unsupported field/operator is used.
- Odia fields are empty pending verified translation.
- Current-year amounts, thresholds and document lists are not fabricated.

## 3. Record inventory

| schemeCode | Record type | Status | Verification |
|---|---|---|---|
| `OD-HE-MMCPY` | Umbrella catalogue record, not an independent award category | draft | false |
| `OD-HE-EMEDHABRUTI` | e-Medhabruti component | draft | false |

## 4. Critical validator limitation

The task requires validation against actual `models/Scheme.js`. That source file was not among the uploaded files or accessible project files in this workspace. The uploaded `DATABASE-SCHEMA-updated.md` and `API-CONTRACT.md` were used to validate expected field names and documented nested shapes, but they cannot substitute for the actual Mongoose model.

Therefore JSON syntax and documented schema shape passed; exact Mongoose validators, nested enums, required constraints and defaults are **not certified**. Do not call this direct-insert-ready. Do not change the existing model to fit the data.

## 5. Reference resolution and import

| Field | Staging value | Required action |
|---|---|---|
| `category` | `null` | Resolve to an existing Category `_id`. |
| `createdBy` | omitted | Backend assigns authenticated Admin's User `_id`. |
| `updatedBy` | omitted | Backend assigns on update. |
| `verification.verifiedBy` | `null` | Keep null until authorized verification. |
| `verification.verifiedAt` | `null` | Keep null until actual verification. |

Member 4 should run validation-only checks against real `Scheme.js` after category resolution. Member 5 should keep creation Admin-only, assign `createdBy` server-side and prevent drafts from public APIs.

## 6. Eligibility safety
No current detailed eligibility schedule was verified. Empty rules must not be interpreted as a match or rejection. Backend should return `needs_more_information` / not evaluated until current official rules are entered. Never silently skip unsupported rules.

## 7. Publication gate
Neither record may be published until current guidelines, eligibility, amounts/duration, course exclusions, document checklist, source traceability, category mapping and verified Odia translations are complete and an authorized Admin records verification.

## 8. Explicit scope exclusions
The DHE umbrella page also lists VFMB and GSSY [S1]. They are disclosed as pending separate research and are not individual records here because the supplied scope named MMCPY and e-Medhabruti and no separate current research packet for VFMB/GSSY was provided. No Member 1 research workbook or complete scheme list was uploaded; this report does not claim a complete Odisha/India scheme catalogue.

## 9. Source register (checked 2026-12-12)
- [S1 — DHE scheme landing page](https://dhe.odisha.gov.in/en)
- [S2 — DHE guidelines index](https://dhe.odisha.gov.in/en/dhe-schemes-scholarship/guidelines)
- [S3 — State Scholarship Portal registration guidance](https://scholarship.odisha.gov.in/website/registration-guideline)
- [S4 — State Scholarship Portal eligibility checker](https://scholarship.odisha.gov.in/website/check-eligibility)
- [S5 — MMCPY 2025-26 reopening notice](https://dhe.odisha.gov.in/en/node/204895)
- [S6 — e-Medhabruti AY 2022-23 guideline, historical only](https://dhe.odisha.gov.in/sites/default/files/2024-10/Guideline%20for%20scholarship%20under%20e-medhabruti%20for%20the%20AY%202022-23_0.pdf)
- [S7 — 2025-26 validation notice](https://dhe.odisha.gov.in/sites/default/files/2025-11/60563%20dtd%2006.11.2025.pdf)

## 10. Team handoff

### Member 4 — Database
- Inspect actual `models/Scheme.js` and run real Mongoose validation.
- Resolve category references from existing Category documents.
- Ensure `createdBy` is assigned by backend from authenticated Admin.
- Preserve draft and unverified status.

### Member 5 — Backend
- Keep scheme creation Admin-only.
- Validate Category ObjectIds.
- Do not accept client-supplied `createdBy`.
- Keep draft records private from public APIs.
- Return `needs_more_information` for unconfigured eligibility rules.
