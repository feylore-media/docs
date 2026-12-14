---
title: Reading, history, and journals
description: Track reading state, progress, occurrences, and private journal entries.
---

Reading state is user-specific and separate from metadata. Feylore supports
work-level reading status, distinct reading occurrences, progress positions,
and private journal entries.

## Progress and occurrences

Native reader progress and manually recorded positions can coexist. A reading
occurrence records the user's activity without changing the identity of the
underlying Work or its representations. Progress is preserved when a user has
multiple representations and does not imply that another user has read the
same item.

## Journals and annotations

Journal entries can stand alone or reference a reader locator. Bookmarks,
annotations, highlights, and media-overlay behavior remain separate from
application-level reading history. Reader typography changes preserve locators
through repagination where the reader can do so.

## Reader status

The EPUB reader uses the Readium ecosystem through Feylore's reader abstraction.
Media Overlays and TTS read-aloud are separate capabilities from standalone
audiobook playback. Publication content remains isolated from the application
and is treated as untrusted input.

Reader and Media Overlay browser acceptance remains part of the V1 validation
queue; this page describes the implemented boundaries, not a claim of complete
release acceptance.
