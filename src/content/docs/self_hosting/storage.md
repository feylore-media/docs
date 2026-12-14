---
title: Storage and files
description: Configure storage locations while keeping files, works, and metadata separate.
---

Storage locations are implementation resources, not the identity of a library
item. Feylore can work with application-managed and externally managed or
read-only locations without requiring a user's existing organization to be
renamed.

## Managed libraries

For a managed location, Feylore can stage an import, apply your naming and
folder policy, verify the destination, and publish the item to the library.
Keep the original when you want a safety copy or when another representation
may be useful later.

## Watched folders

Point a watched folder at an existing drop location. Feylore waits for files to
be stable, groups related parts such as album tracks or multipart audiobooks,
and then applies the selected preset. Repeated filesystem events are
deduplicated. A watched folder can be read-only when another application owns
the organization.

## File management

Files can be replaced, removed, or reprocessed independently of metadata and
other representations. Feylore checks configured roots, protects against path
escape, and never exposes raw storage directories as public URLs. A file being
unavailable is reported as a content problem; it does not erase the work or
your personal state.

A file may be replaced or removed without deleting unrelated metadata,
representations, or user state. The application resolves paths against
configured roots, protects against traversal and link escape, and serves files
through authorization-aware endpoints rather than direct directory exposure.

Scanning, importing, metadata enrichment, indexing, conversion, artwork, and
filesystem operations run through observable background work where appropriate.
Storage and backup acceptance remains platform- and workload-dependent; do not
interpret a successful local scan as a complete backup or restore test.
