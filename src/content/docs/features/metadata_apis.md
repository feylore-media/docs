---
title: Metadata APIs
description: Metadata features and functionality in Feylore.
---

Metadata providers are adapters behind Feylore's metadata service. Provider
responses are evidence, not ownership: Feylore reconciles candidates with local
works, preserves provenance, and respects user overrides.

Provider calls are bounded and asynchronous where appropriate. A provider
failure must not make locally stored content inaccessible. Administrators
configure provider credentials and policies separately from ordinary library
use.

## How metadata comes together

When you add a file, review the suggested match before accepting it. A later
refresh can fill missing fields, but it should not erase your corrections,
ratings, favorites, progress, or history. If a provider is unavailable, local
content remains usable.

## Provider families

Provider availability depends on the installed release and enabled modules.
Typical families include book catalogs, movie and television databases,
MusicBrainz and Cover Art Archive for music, podcast indexes, audiobook
catalogs, and tabletop publication sources. The provider list is modular so
regional or personal choices do not dictate the whole library.

## Setup instructions

1. Open **Administration → Metadata**.
2. Enable a provider for the media module it supports.
3. Add credentials only when that provider requires them.
4. Test the connection, then choose whether it may enrich new imports or
   refresh existing items.
5. Review candidates and provenance when a match is ambiguous.

Provider requests are bounded and can run as background work. Respect each
service's terms, quotas, and attribution requirements when enabling it.

