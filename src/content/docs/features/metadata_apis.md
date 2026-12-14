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

## Setup Instructions for Metadata APIs

