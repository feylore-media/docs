---
title: Normalization design follow-up
description: Product questions for a future expansion of metadata normalization.
---

This page records design questions, not additional promised functionality. The
current normalization behavior is described in [Normalization](/docs/features/nornalization/).

## Personal preferences and instance defaults

Decide which choices belong to an administrator's shared vocabulary and which
belong to an individual account. An instance might standardize `Science
Fiction`, while a user may prefer to see `Sci-Fi` in their own views.

The follow-up should define precedence, privacy, import/export behavior, and
what happens when a personal preference is removed. It should not silently
rewrite canonical metadata.

## Genre and mood consolidation

Genres describe catalog classification; moods describe how a work feels to a
reader or listener. The product decision should determine whether moods are a
separate vocabulary, a tag family, or a view-only grouping. Provider values and
user-added terms should remain distinguishable.

## Custom category hierarchies

Some collections need categories such as `History / Europe / Medieval` or
`Campaign / Setting / NPCs`. Define whether categories are shared, personal, or
module-specific, and how moving a parent affects existing items.

## Conditional combinations

Users may want rules such as “show books tagged fantasy and published before
2000” or “show films with a mood of quiet and a runtime under two hours.” The
follow-up should define the supported operators, unknown-value behavior, and
whether the same rules can power shelves and goals.

## Preserve provider metadata

Whatever design is chosen, original provider values, aliases, and timestamps
must remain available for review. Consolidation should improve browsing without
destroying the evidence that produced the result.
