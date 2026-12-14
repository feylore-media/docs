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
| Ingestion stages | [Ingestion pipeline](/docs/ingestion_pipeline/pipeline/) | Stage pages and preset entry point exist; detailed operational examples remain partial. |
| Self-hosting foundations | [Installation](/docs/self_hosting/installation/), [reverse proxy](/docs/self_hosting/reverse_proxy/) | Existing pages are structurally present; deployment examples remain incomplete. |
| OpenAPI documentation foundation | [API documentation](/docs/api/) | Plugin and release synchronization are ready; application contract migration is separate. |

## Partially covered

| Area | Current public location | Remaining work |
| --- | --- | --- |
| Books and audiobooks | [Books](/docs/features/books/), [Audiobooks](/docs/features/audiobooks/) | Replace placeholders with verified workflows, reader/playback behavior, progress, and representation rules. |
| Music, movies, and TV | [Music](/docs/features/music/), [Movies](/docs/features/movies/), [TV](/docs/features/tv/) | Document implemented browsing, playback, progress, and domain-specific permissions. |
| Metadata and normalization | [Metadata APIs](/docs/features/metadata_apis/), [parsers](/docs/features/metadata_parsers/), [normalization](/docs/features/nornalization/) | Reconcile planning notes with current providers, provenance, overrides, and failure behavior. |
| Shelves, ratings, people, clubs, goals, challenges | Existing feature pages | Existing pages contain planning fragments or placeholders; verify each against routes and tests. |
| Administration and deployment | Self-hosting pages | Migrate verified administration, storage, jobs, permissions, backup, and Compose guidance. |

## Implemented areas without complete public documentation

The next migration pass should cover physical ownership, Orders and Universes,
reading history and journals, playback and downloads, privacy, notifications,
administration, storage policies, task and job operations, and user preference
ownership. These are represented in the application repository's architecture,
domain, and acceptance documents but are not yet consolidated into public
task-oriented guides.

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

