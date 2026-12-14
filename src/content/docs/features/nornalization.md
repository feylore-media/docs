---
title: Normalization
description: Metadata normalization and representation preferences in Feylore.
---

Normalization converts provider and embedded values into stable application
representations while preserving the source evidence. It is distinct from a
user-facing display preference: for example, language data can be normalized to
canonical values and displayed as a simple language name or a locale.

Normalization and conversion do not make a file unusable when a preferred
target cannot be produced; the original representation can remain available.

## Language representation
Choose how language metadata is stored and displayed. This is a representation preference — provider values are normalized to canonical language data first.

Simple: English, Japanese, French
Locale: en, ja, fr — or en-GB, en-US when region is available

## Genres

Define your genre hierarchy and map provider aliases to canonical genre terms.

## Tags

Define tag vocabulary and aliases. Tags may remain flat or use hierarchy as needed.

## Custom Metadata Fields

Define optional metadata extensions scoped by media module and entity type. Custom fields are separate from canonical metadata and provider fields.
