---
title: Storage and files
description: Configure storage locations while keeping files, works, and metadata separate.
---

Storage locations are implementation resources, not the identity of a library
item. Feylore can work with application-managed and externally managed or
read-only locations without requiring a user's existing organization to be
renamed.

A file may be replaced or removed without deleting unrelated metadata,
representations, or user state. The application resolves paths against
configured roots, protects against traversal and link escape, and serves files
through authorization-aware endpoints rather than direct directory exposure.

Scanning, importing, metadata enrichment, indexing, conversion, artwork, and
filesystem operations run through observable background work where appropriate.
Storage and backup acceptance remains platform- and workload-dependent; do not
interpret a successful local scan as a complete backup or restore test.
