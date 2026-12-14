---
title: Ingestion presets
description: Configure reusable ingestion pipeline behavior in Feylore.
---

---
title: Ingestion presets
description: Choose what Feylore does when media arrives in your library.
---

A preset is a reusable recipe for importing media. Create one for a carefully
curated ebook collection, another for music, and a lighter one for a watched
folder where files are already organized.

## What a preset can control

- which file types and media modules it accepts;
- whether metadata comes from embedded values, local data, or online providers;
- duplicate matching and what happens when a match is uncertain;
- conversion, normalization, artwork, chapters, and EPUB Media Overlays;
- naming and destination rules;
- whether the original is retained;
- what happens when an optional step fails;
- notifications and review requirements.

## A few useful recipes

**Standard EPUB** extracts metadata, checks the publication, finds a matching
book, optionally normalizes to EPUB 3.3, and places the result in Books.

**Existing library** reads an already organized folder in place. It enriches
metadata and indexes files without renaming or moving them.

**Bulk import** prefers embedded and cached metadata, limits remote requests,
and leaves optional artwork or enhancement for later.

## Preview before importing

Use a dry run to see the selected preset, expected destination, matches,
collisions, optional work, and files that need review. A preview does not move,
rename, publish, or delete media.

Presets can be copied and exported without credentials. A preset cannot grant
more access than the storage location or the administrator's permissions allow.
