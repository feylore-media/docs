---
title: Ingestion pipeline
description: The ten-stage pipeline for importing and preparing media in Feylore.
---

Feylore uses a ten-stage pipeline for incoming media. You choose how much of it
to use through [presets](/docs/ingestion_pipeline/presets/). A well-formed file
can move quickly through the stages, while an uncertain match or unsafe archive
can pause for review.

Each stage has optional operations. For example, you can enrich metadata
without converting a file, or defer artwork until after the item is visible in
your library.

## The ten stages

| # | Stage | Inputs | Outputs / exit condition |
|---|---|---|---|
| 01 | Discovery & intake | Incoming source | Durable item/group, source and provisional policy |
| 02 | Validation & classification | Stable input | Validated format, module, final route |
| 03 | Extraction | Validated media | Embedded metadata, identifiers, technical/artwork artifacts |
| 04 | Identification & matching | Extracted evidence | Candidate canonical identity and duplicate decision |
| 05 | Metadata enrichment | Identity and candidates | Reconciled metadata, provenance, completeness decision |
| 06 | Conversion & normalization | Source representation | Validated target representation or preserved original |
| 07 | Enhancement | Usable representation and companions | Validated derivatives or deferred work |
| 08 | Organization | Identity, policy, representation | Destination and naming plan |
| 09 | Storage & verification | Transfer plan and artifacts | Verified durable media or permitted external reference |
| 10 | Library publication & reporting | Verified representation and metadata | Canonical registration, indexing events, outcome and summary |

For example, an EPUB can be checked, matched to a book, enriched from local
metadata and a provider, normalized when needed, enhanced with chapters or
Media Overlays, and then stored using your naming policy. If enhancement is
slow, the book can still be published first.

## Watched folders and external libraries

Watched folders wait for a copy to finish before processing it. Repeated events
do not create duplicate imports. A read-only or externally managed location can
be indexed in place; Feylore does not silently rename or reorganize it.

## Review and recovery

Every import reports successes, skips, deferred work, retries, and items that
need attention. Large batches are processed in smaller pieces, so usable media
can appear before the entire collection finishes. A provider outage or optional
enhancement failure does not make an existing local file unusable.
