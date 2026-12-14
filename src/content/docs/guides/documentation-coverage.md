---
title: Documentation coverage
description: Current public documentation coverage for implemented Feylore functionality.
sidebar:
  label: Coverage report
---

This report is a maintenance checklist, not a product scope document. Status is
based on implementation evidence and acceptance notes in the Feylore
repository. A planning page alone does not count as implementation evidence.

## Fully covered or substantially covered

| Area | Public documentation | Notes |
| --- | --- | --- |
| Appearance modes, theme contract, fonts, motion | [Appearance and themes](/docs/features/appearance/) | Production Feylore theme documented; development fixtures and planned Themes 1.0 separated. |
| Home layouts and widgets | [Home dashboard](/docs/features/home/) | Server persistence, responsive layout, reset and account isolation documented. |
| Feature overview | [Feature showcase](/docs/features/features/) | Implemented domain and cross-domain capabilities summarized with links to details. |
| Library identity and media boundaries | [Library domains](/docs/features/library/) | Works, representations, files, metadata, and user state boundaries documented. |
| Reading and journals | [Reading, history, and journals](/docs/features/reading/) | Implemented boundaries documented; browser acceptance remains partial. |
| Playback and downloads | [Playback and downloads](/docs/features/playback/) | User-state and file/download invariants documented; offline UX remains partial. |
| Administration and storage | [Administration](/docs/self_hosting/administration/), [storage](/docs/self_hosting/storage/) | Core boundaries documented; full deployment and platform acceptance remains partial. |
| Organization and ownership | [Shelves, Universes, and Orders](/docs/features/organization/), [physical media](/docs/features/physical-media/) | User-facing organization and physical-copy workflows documented. |
| Social and buddy reads | [Social features and buddy reads](/docs/features/social/) | Clubs, schedules, sharing boundaries, and V1 limits documented. |
| Ingestion stages | [Ingestion pipeline](/docs/ingestion_pipeline/pipeline/) | Stage pages and preset entry point exist; detailed operational examples remain partial. |
| Self-hosting foundations | [Installation](/docs/self_hosting/installation/), [reverse proxy](/docs/self_hosting/reverse_proxy/) | Existing pages are structurally present; deployment examples remain incomplete. |
| OpenAPI documentation foundation | [API documentation](/docs/api/) | Plugin and release synchronization are ready; application contract migration is separate. |

## Partially covered

| Area | Current public location | Remaining work |
| --- | --- | --- |
| Books and audiobooks | [Books](/docs/features/books/), [Audiobooks](/docs/features/audiobooks/) | Core domain boundaries are migrated; detailed reader/playback workflow and browser evidence remain partial. |
| Music, movies, and TV | [Music](/docs/features/music/), [Movies](/docs/features/movies/), [TV](/docs/features/tv/) | Domain behavior is summarized; full playback, progress, and permission walkthroughs remain. |
| Metadata and normalization | [Metadata APIs](/docs/features/metadata_apis/), [parsers](/docs/features/metadata_parsers/), [normalization](/docs/features/nornalization/) | Core provenance and failure behavior migrated; provider-specific setup and current inventory need verification. |
| Shelves, ratings, people, clubs, goals, challenges | Existing feature pages | Core behavior is summarized; each page still needs a verified workflow and screenshots where useful. |
| Administration and deployment | [Administration](/docs/self_hosting/administration/), self-hosting pages | Core boundaries migrated; storage, jobs, permissions, backup, and Compose walkthroughs remain. |

## Implemented areas without complete public documentation

The next migration pass should cover privacy, notifications, task and job
operations, user preference ownership, and deeper media-specific walkthroughs.
Physical ownership, Orders and Universes, social features, reading, playback,
administration, and storage now have public task-oriented pages.

## Screenshot and validation gaps

The site currently includes real dark/light desktop and mobile login captures.
Home, library browsing, reader, playback, administration, and interaction-state
captures still need isolated, non-sensitive screenshots. Browser and assistive
technology validation should be repeated for light/dark, responsive, reduced
motion, and widget-heavy states before those pages are described as fully
verified.

## Reconciliation queue

- Keep public pages explicit about available, experimental, in-development, and
  planned behavior.
- Recheck feature placeholders against source routes and acceptance evidence
  before replacing them with claims.
- Treat application-side OpenAPI contract migration as a separate V1 workstream;
  do not hand-author endpoint schemas in this repository.
- Update this report whenever a verified feature page is added or an
  implementation status changes.

