---
title: Normalization
description: Metadata normalization and representation preferences in Feylore.
---

Normalization keeps metadata tidy without taking control away from you. Values
from files and providers are matched to a common vocabulary, while the original
source and your edits remain available.

## Language representation

Choose how language metadata is stored and displayed.

Simple: English, Japanese, French

Locale: `en`, `ja`, `fr` — or `en-GB`, `en-US` when region is available.

This is a display choice. Feylore normalizes provider values first, so changing
the preference does not require editing every item in the library.

## Genres

Define your genre hierarchy and map provider aliases to canonical genre terms.
For example, `space opera` and `space-operas` can be presented consistently
under Science Fiction while the provider values remain part of the item's
history.

## Tags

Define tag vocabulary and aliases. Tags may remain flat or use hierarchy as
needed. Tags are useful for local concepts such as `to lend`, `comfort read`,
or `campaign prep` that providers cannot know about.

## Custom Metadata Fields

Define optional metadata extensions scoped by media module and entity type.
Custom fields are separate from canonical metadata and provider fields. A field
such as `edition notes` can belong to books without appearing on movies or
tracks.

## Conversion and fallback

Normalization is not the same as conversion. If a preferred target format cannot
be produced, the original representation can remain available. A provider
failure or incomplete value should result in a reviewable gap, not an unusable
library item.
