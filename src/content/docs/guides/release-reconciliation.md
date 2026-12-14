---
title: V1 release reconciliation
description: Editorial checklist for reconciling intended V1 documentation with the released application.
sidebar:
  label: V1 reconciliation
---

This checklist is kept separate from ordinary user-facing feature pages. V1
documentation describes the intended completed product; release reconciliation
checks that the released application, screenshots, and wording agree.

## Before release

- [ ] Confirm every feature showcase link resolves to a public page.
- [ ] Compare media formats and module availability with the release
  configuration.
- [ ] Review provider names, setup steps, and attribution requirements.
- [ ] Verify reading, playback, downloads, physical ownership, Orders, and
  Universes against the release build.
- [ ] Capture the manifest's desktop and mobile screenshots from the released
  image.
- [ ] Check dark, light, and system appearance plus reduced motion.
- [ ] Remove credentials, private fixture data, internal IDs, and regression
  baseline images from published assets.
- [ ] Validate installation, reverse proxy, storage, backup, and upgrade
  instructions against the release artifacts.
- [ ] Publish generated OpenAPI pages only when the application release emits a
  validated public specification.
- [ ] Decide the scope of personal normalization preferences, instance defaults,
  mood vocabulary, custom hierarchies, and conditional categories before
  documenting them as product settings.

## When sources disagree

Use the latest approved V1 decision first, then the released implementation,
then older planning notes. Record unresolved differences here or in the
release notes; do not turn an internal disagreement into a confident user
promise.

## Current reconciliation notes

- The public pages describe the intended completed V1 experience, while the
  screenshot workflow remains the source of truth for release-specific visual
  examples.
- Application-side OpenAPI contract migration remains a separate workstream.
- The existing planning pages in the documentation repository are intentionally
  retained and should be labeled by context when they describe post-V1 ideas.
