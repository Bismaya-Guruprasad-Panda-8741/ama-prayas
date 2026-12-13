# AMA-PRAYAS Scheme Dataset — Documentation

**Research check date:** 2026-12-12  
**Records:** 2 (one MMCPY umbrella catalogue record and one e-Medhabruti component record).  
**Publication:** Both records are `draft`; both have `verification.isVerified: false`.

## 1. Scope and limitations

The uploaded project references describe the Scheme data shape, but the supplied files did not include Member 1's research workbook/`scheme-research.md` or the repository's actual `models/Scheme.js`. The scheme names explicitly supplied in the task context were MMCPY and e-Medhabruti. They are represented as an umbrella catalogue record and its named component.

The Higher Education Department identifies MMCPY as an umbrella scheme and lists e-Medhabruti, VFMB and GSSY as components [S1]. The umbrella record is not a separate award category. This is not a claim that these two records are a complete Odisha/India scheme catalogue.

## 2. Data dictionary and schema mapping

The JSON follows field names and nested structures described in the uploaded `DATABASE-SCHEMA-updated.md` and `API-CONTRACT.md`.

| Field | Shape | Mapping note |
|---|---|---|
| `schemeCode` | String | Internal unique identifier, not government-issued. |
| `name`, `shortDescription`, `description`, `department` | Bilingual `{en, or}` | English supplied; Odia blank pending verified translation. |
| `category` | ObjectId reference | `null` in staging; resolve to an existing Category `_id` before import. |
| `governmentLevel` | `central` or `state` | `state`. |
| `benefits` | Array of bilingual `{title, description}` | General assistance only; no unverified amount. |
| `eligibility` | `{logic, rules, additionalNotes}` | `rules` empty because current thresholds not verified. |
| `documentsRequired` | Array | Empty because a current complete document list was not verified. |
| `applicationProcess` | Array of `{stepNumber, title, description}` | Only portal and institution-validation steps supported by current official notices. |
| `officialLinks` | Array of `{title, url, type, isVerified}` | Official Government of Odisha links. `isVerified` means official source provenance, not complete scheme verification. |
| `status` | `draft`, `published`, `archived` | `draft` for both. |
| `verification` | `{isVerified, verifiedBy, verifiedAt, lastCheckedAt, notes}` | `isVerified:false`; verifier and verified date remain null. |
| `createdBy` | User ObjectId | Omitted; backend must set from authenticated Admin session. |
| `updatedBy` | User ObjectId | Omitted; backend sets during updates. |

### Eligibility-engine compatibility

The shared database document lists fields including `age`, `annualIncome`, `gender`, `category`, `occupation`, `isStudent`, `district`, `state`, `isFarmer`, `landHolding`, `disabilityStatus`, `maritalStatus`; operators include `equals`, `notEquals`, comparisons, `in`, `notIn`, `includes`, `exists`.

No current rule is populated. Empty rules must mean **not evaluated / needs more information**, never automatic eligible or not eligible. Do not add a fabricated `exists` rule to force a result.

## 3. Research findings

### MMCPY
- DHE identifies MMCPY as an umbrella scholarship scheme [S1].
- Listed components include e-Medhabruti (UG Merit, PG Merit, Technical & Professional), VFMB and GSSY [S1].
- DHE published a reopening notice for MMCPY 2025-26 applications/validation in 2026 [S5].
- A 2025-26 DHE validation notice refers to fresh and renewal e-Medhabruti, VFMB and GSSY applications [S7].
- This confirms programme structure and 2025-26 activity, not current component-specific thresholds, amounts or complete document lists.

### e-Medhabruti
- State Scholarship Portal registration guidance identifies UG Merit, PG Merit and Technical & Professional categories for 2025-26; it says Aadhaar is mandatory and asks students to ensure Aadhaar-bank NPCI mapping for DBT [S3].
- Portal eligibility page says criteria vary by scheme and eligible schemes are suggested based on applicant inputs [S4].
- 2025-26 DHE validation notice confirms fresh and renewal application validation [S7].
- DHE guidelines index lists e-Medhabruti detailed guidelines for AY 2022-23, 2021-22 and 2020-21; no current 2025-26 or 2026-27 detailed e-Medhabruti guideline was visible in the index result reviewed [S2].
- Current marks thresholds, income ceiling, amounts, course exclusions and documents are not asserted.

### Historical AY 2022-23 criteria — not current

The official AY 2022-23 guideline described Odisha residency, parental income ceiling of ₹6 lakh per annum, minimum 60% in the relevant previous qualifying examination, applying in the year of joining, course groupings, exclusions and historical award rates [S6]. These are historical only and have **not** been loaded into current eligibility rules or current benefit amounts. Do not apply them to 2025-26 or 2026-27 without current official confirmation.

## 4. Verification methodology
1. Prioritized official Government of Odisha Higher Education Department and Odisha State Scholarship Portal sources.
2. Checked department landing page, guideline index, 2025-26 reopening notice, 2025-26 validation notice, portal registration guidance and portal eligibility page.
3. Separated 2025-26 process evidence from AY 2022-23 historical rules.
4. Recorded research check date as 2026-12-12.
5. Did not invent source URLs, ObjectIds, Odia translations, eligibility thresholds, award amounts or document requirements.
6. Kept both records draft and not verified.

## 5. Official sources

| ID | Official source | URL | Checked |
|---|---|---|---|
| S1 | DHE — Home / Schemes and Scholarship | https://dhe.odisha.gov.in/en | 2026-12-12 |
| S2 | DHE — Guidelines index | https://dhe.odisha.gov.in/en/dhe-schemes-scholarship/guidelines | 2026-12-12 |
| S3 | State Scholarship Portal — Registration guideline | https://scholarship.odisha.gov.in/website/registration-guideline | 2026-12-12 |
| S4 | State Scholarship Portal — Check eligibility | https://scholarship.odisha.gov.in/website/check-eligibility | 2026-12-12 |
| S5 | DHE — MMCPY 2025-26 reopening notice | https://dhe.odisha.gov.in/en/node/204895 | 2026-12-12 |
| S6 | DHE — e-Medhabruti AY 2022-23 guideline (historical only) | https://dhe.odisha.gov.in/sites/default/files/2024-10/Guideline%20for%20scholarship%20under%20e-medhabruti%20for%20the%20AY%202022-23_0.pdf | 2026-12-12 |
| S7 | DHE — 2025-26 validation notice | https://dhe.odisha.gov.in/sites/default/files/2025-11/60563%20dtd%2006.11.2025.pdf | 2026-12-12 |

## 6. Import and integration instructions
1. Do not modify database schema or `Scheme.js` to fit this dataset.
2. Obtain actual repository `models/Scheme.js` and run its validators. It was not among the uploaded files; exact Mongoose-validator compatibility is not certified.
3. Resolve `category: null` to an existing Category `_id`.
4. Omit `createdBy` from client import payload. API contract requires backend to set it from authenticated Admin session.
5. Keep both records `draft` and `verification.isVerified:false`.
6. Do not publish until current eligibility, amounts, documents, current guidelines and Odia translations are verified.
7. Send each object separately through Admin `POST /api/schemes` only after reference resolution and actual model validation. JSON is a staging array, not a direct MongoDB dump.

## 7. Unresolved items
- Current MMCPY Higher Education guideline attachment: listed by DHE but not readable in this research interface.
- Current e-Medhabruti AY 2025-26/2026-27 detailed eligibility schedule: not found in readable official material checked.
- Current award amounts, duration, course lists and exclusions: not asserted.
- Current scheme-specific document list: not verified.
- Verified Odia translations: not supplied or invented.
- Category ObjectId: resolve from live Category collection.
- Admin creator ObjectId: assign server-side.
- Actual `models/Scheme.js` validators: source not uploaded; validation pending.

## 8. Scope exclusions — explicitly disclosed
DHE lists VFMB and GSSY as other MMCPY components [S1]. They are not individual records here because supplied task scope named MMCPY and e-Medhabruti and no separate current research packet for VFMB/GSSY was provided. They are pending research, not silently excluded.

No Member 1 scheme-research file or complete scheme list was uploaded. This dataset cannot claim to cover every Odisha or central scheme.
