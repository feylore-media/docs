# Feylore — Fonts 1.0

This document records the Gate 1 evaluation decisions for the Fonts 1.0 feature and
describes the architecture for font management in Feylore.

---

## 1. Gate 1 Evaluation — Font Parser / Security

### 1.1 Decision Summary

| Concern | Decision |
|---|---|
| Metadata extraction | **fontkit 3** (`fontkit/core`, ESM-compatible) in `worker_threads` with `resourceLimits` |
| Structural pre-validation | **Custom layer** — allowlist, magic-byte signatures, table-count bounds, table-offset bounds, decompressed-size cap |
| Browser OTS | **Relied upon by browsers** — no server-side OTS WASM for V1 (see §1.4 limitation) |
| WOFF2 deep transform | **fontkit reconstructs** — Feylore stores original bytes |

### 1.2 Metadata Extraction — fontkit 3

fontkit 3 provides a TypeScript-first, ESM-compatible font parser for SFNT-based
fonts (TrueType, OpenType, WOFF, WOFF2).  Node.js v26 is fully supported.

Extraction runs inside a `worker_threads` Worker with `resourceLimits` set to cap
CPU time and heap usage.  A single extraction timeout guards against slow/corrupt
fonts.  fontkit is **not** used in the structural pre-validation layer; that layer
operates on raw bytes only, before any higher-level parser touches the data.

Information extracted: family name, subfamily, full name, PostScript name, version,
weight/style axes, variable font axes (if present), glyph count, units-per-em,
OS/2 metrics.  Results are stored in `font_files.metadata` as JSONB.

Extraction is a background job and does not block font upload acceptance.  A font
is usable as soon as structural validation passes and the file is stored.

### 1.3 Structural Pre-Validation (Security Layer)

The structural layer operates on raw bytes **before fontkit** and is responsible for:

1. **Format detection** — magic bytes only; no extension trust.  Accepted formats:
   - `wOF2` (WOFF2): bytes 0–3 = `0x77 0x4F 0x46 0x32`
   - `wOFF` (WOFF): bytes 0–3 = `0x77 0x4F 0x46 0x46`
   - TrueType sfnt: bytes 0–3 = `0x00 0x01 0x00 0x00` or `true`
   - OpenType CFF sfnt: bytes 0–3 = `OTTO`
2. **Collection rejection** — `ttcf` magic bytes cause immediate rejection.  Font
   collections introduce additional complexity and are excluded from V1.
3. **Input size cap** — enforced from policy (`maxFileBytes`), checked before any
   parsing.
4. **Table directory bounds** — for SFNT and WOFF: table count capped at 64;
   every table offset and length verified to lie within the declared file bounds.
5. **WOFF2 decompressed size cap** — WOFF2 header declares `totalSfntSize`; reject
   if this exceeds 32 MiB to prevent decompression bombs.  Actual decompression is
   left to fontkit.
6. **Required table presence** — SFNT fonts: `cmap`, `head`, `hhea`, `hmtx`,
   `maxp`, `name`, `OS/2` tables must be declared.  Check is on table directory
   entries only; contents are not read in this layer.

This layer does **not** decompress WOFF2 data, parse WOFF2 transform blocks, or
invoke any higher-level font API.  It is intentionally minimal and fast.

### 1.4 OTS (OpenType Sanitizer) — Not Used in V1

OTS is a C/C++ library used by browsers to sanitize OpenType fonts before rendering.
A WASM build exists but adds significant bundle complexity and binary size, and
maintenance of a WASM build is not justified for V1.

**Limitation**: Feylore's server-side structural validation is less thorough than
browser OTS.  Malformed fonts that pass structural pre-validation may be rejected
by browsers when served.  This is an acceptable V1 limitation because:

- Browsers enforce OTS during rendering, providing the final safety net.
- Feylore does not execute font data server-side in a way that OTS would protect.
- The structural layer catches file-bomb and gross structural violations.

OTS WASM is listed as a Gate 2 candidate if post-V1 requirements emerge.

### 1.5 WOFF2 Transform Accounting

WOFF2 compresses glyph data using a custom transform that packs `glyf`, `loca`,
and `hmtx` table data.  fontkit reconstructs the original table bytes during
parsing.  Feylore stores the **original WOFF2 bytes** as uploaded, not any
decompressed form.  Metadata extracted by fontkit accurately reflects the font
regardless of storage format.

### 1.6 Metadata Extraction vs. Security Validation

These are separate concerns with separate code paths:

```
Upload buffer
  → [structural.ts]  format detect, table bounds, size caps    ← security layer
  → store original bytes to file storage
  → enqueue extraction job
  → [worker: fontkit]  parse metadata, axes, names              ← metadata layer
  → store metadata to font_files.metadata
```

The security layer must complete (and pass) before the file is stored.
Metadata extraction failure does not make the font unusable; it results in a
background retry with partial metadata.

---

## 2. Schema Overview

See `src/server/db/schema.ts` for the authoritative Drizzle definitions.

| Table | Purpose |
|---|---|
| `font_families` | A named font family (built-in or uploaded) |
| `font_files` | A single font binary; checksum-deduplicated |
| `font_faces` | One face within a family (weight/style/stretch) |
| `font_contributions` | Tracks which user/batch introduced a face |
| `user_reader_preferences` | Per-user reader typography preferences |
| `user_work_reader_preferences` | Per-user, per-work reader overrides |

Application font family is stored in `user_preferences.settings_json.applicationFontFamilyId` (UUID, nullable).

---

## 3. Permissions

| Permission | String | Granted to |
|---|---|---|
| `FONTS_MANAGE` | `fonts.manage` | admin |
| `FONTS_UPLOAD` | `fonts.upload` | admin, curator, member |

`kid` role does not receive either font permission.

---

## 4. Built-in Fonts

Built-in fonts ship with the application binary and are declared in
`assets/fonts/manifest.json`.  They are not stored in `font_files` via the file
storage system; instead, `font_files.builtinAssetKey` holds a path relative to the
assets root, and `font_files.fileId` is null.  The `serveBuiltin` method in
`FontRegistryService` resolves the asset key to a local path.

V1 built-in font families are determined by design; the manifest is populated as
part of the Themes 1.0 work that follows this foundation.

---

## 5. Font Policy

Font policy is stored in `system_settings` under key `fonts.policy.v1`.  Fields:

| Field | Type | Default |
|---|---|---|
| `userUploadsEnabled` | boolean | false |
| `maxFileBytes` | number | 10 MiB |
| `maxFilesPerUpload` | number | 20 |
| `perUserBytes` | number | 50 MiB |
| `instanceBytes` | number | 500 MiB |
| `defaultApplicationFontFamilyId` | uuid \| null | null |

---

## 6. Gate 2 — Licensing (TBD Checklist)

Gate 2 covers license verification for the nine planned built-in font families.
Each family requires a check against the following:

- [ ] License type (OFL, Apache 2.0, proprietary)
- [ ] Attribution requirements
- [ ] Embedding / server-side serving permitted
- [ ] Redistribution in application binary permitted
- [ ] Self-hosting explicitly permitted (no CDN-only restriction)
- [ ] Source repository and version pinned
- [ ] `assets/fonts/LICENSES/` entry present

Gate 2 is a prerequisite for including any built-in font in a release image.

---

## 7. Deferred Items

| Item | Reason deferred |
|---|---|
| OTS WASM integration | Binary size, build complexity; browsers provide equivalent protection |
| `@font-face` subsetting | V2: reduces transfer size for large families |
| Variable font axis UI | V2: requires design for axis sliders |
| Font discovery / browsing endpoint | V2: search and browse user-uploaded families |
| fontkit metadata extraction job | Implemented as TODO stub in service; wired in Fonts 1.1 |
| Nine built-in family Gate 2 licensing | Completed before first release image |
| Themes 1.0 integration | Separate work item following this foundation |
