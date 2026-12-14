---
title: Feature showcase
description: An overview of Feylore's implemented library, media, organization, and personal features.
---

Feylore is a personal library for people who do not want every kind of media
flattened into the same experience. Books, audiobooks, music, movies,
television, and tabletop material share trustworthy infrastructure while
retaining domain-specific workflows.

## A library that respects the collection

- **Works and representations** keep bibliographic identity, metadata, files,
  and library membership separate. A PDF, EPUB, CBZ, or audiobook can coexist
  without one becoming an artificial primary item.
- **Metadata with provenance** distinguishes provider data, embedded metadata,
  imports, and user edits. Refreshing metadata does not overwrite personal
  ratings, favorites, progress, or history.
- **One personal surface** brings media, shelves, activity, goals, and discovery
  together without making the filesystem the user's library model.

## Media experiences

| Domain | What is available | Learn more |
| --- | --- | --- |
| Books | Bibliographic works, digital representations, reading state, journals, bookmarks, annotations, physical copies, and an EPUB reader foundation. | [Books](/docs/features/books/), [Reading](/docs/features/reading/) |
| Audiobooks | Separate audiobook works, narrators, listening progress, playback, and audiobook-specific metadata. | [Audiobooks](/docs/features/audiobooks/), [Playback](/docs/features/playback/) |
| Music | Artists, albums, tracks, genres, playlists, artwork, playback state, and favorites. | [Music](/docs/features/music/) |
| Movies | Movie works, collections, people, progress, and playback-oriented library browsing. | [Movies](/docs/features/movies/) |
| Television | Shows, seasons, episodes, episode progress, and TV-specific browsing. | [TV](/docs/features/tv/) |
| TTRPG | Specialized publications and ingestion context; PDF remains a format rather than a domain. | [Library domains](/docs/features/library/) |

## Import and organization

The ten-stage ingestion pipeline can be configured through reusable presets:
discovery, validation, extraction, matching, metadata enrichment, conversion,
enhancement, organization, library registration, and publication. Long-running
work is observable through jobs and reports, and provider failure does not make
local content inaccessible.

- [Ingestion pipeline](/docs/ingestion_pipeline/pipeline/)
- [Ingestion presets](/docs/ingestion_pipeline/presets/)
- [Metadata APIs](/docs/features/metadata_apis/)
- [Metadata parsers](/docs/features/metadata_parsers/)
- [Shelves](/docs/features/shelves/)
- [Home dashboard](/docs/features/home/)

## Personal library and community

Feylore keeps personal state separate from catalog metadata: ratings, favorites,
reading/listening/watching progress, history, journals, goals, achievements,
and statistics are user-scoped. Shelves organize content with visibility and
collaboration boundaries. Clubs provide shared reading and discussion contexts
where enabled.

- [Reading, history, and journals](/docs/features/reading/)
- [Goals and achievements](/docs/features/goals/)
- [Clubs](/docs/features/clubs/)
- [Shelves](/docs/features/shelves/)

## Calm, adaptable presentation

The production Feylore theme supports dark, light, and system appearances,
account-specific preferences, self-hosted typography, reduced motion, and a
responsive Home dashboard with movable and resizable widgets.

- [Appearance and themes](/docs/features/appearance/)
- [Home dashboard](/docs/features/home/)

## Self-hosting and control

Administrators control users, roles, permissions, storage locations, metadata
providers, fonts, branding, jobs, and instance defaults. Files are served
through authorization-aware application boundaries, and read-only or externally
managed storage can remain outside Feylore's ownership model.

- [Administration](/docs/self_hosting/administration/)
- [Installation](/docs/self_hosting/installation/)
- [Storage and files](/docs/self_hosting/storage/)
- [Reverse proxy](/docs/self_hosting/reverse_proxy/)

## Status guide

Pages use these terms deliberately:

- **Available** — supported by current application behavior and documented from
  implementation evidence.
- **Experimental** — implemented or exposed for controlled evaluation, with
  important acceptance limits.
- **In development** — active implementation work exists but the public
  workflow is incomplete.
- **Planned** — a product or architecture proposal, not a promise of current
  functionality.

The [documentation coverage report](/docs/guides/documentation-coverage/) tracks
where detailed migration and screenshot work remains.
