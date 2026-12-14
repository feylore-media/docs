---
title: Administration
description: Configure users, permissions, storage, metadata, fonts, jobs, and instance defaults.
---

Administration is separate from personal settings. The backend remains
authoritative for roles, permissions, storage access, and administrative
actions; hiding a navigation item is not an authorization boundary.

Administration areas include account and role management, instance appearance
and branding, storage locations, metadata provider and dataset controls, font
registry management, task and job operations, audit visibility, module
configuration, and release information checks.

An administrator can set enabled media modules, defaults for new accounts,
upload limits, metadata policies, font upload permissions, storage behavior,
and instance-wide appearance preferences. Personal settings remain separate:
users can choose their own appearance, fonts, reading preferences, privacy, and
Home layout within the limits of the instance.

## Jobs and maintenance

Scanning, importing, metadata refresh, indexing, conversion, artwork, and
other long-running work appear as observable jobs. Administrators can inspect
progress, retry recoverable failures, and review reports without treating a
partially completed batch as a mystery.

Administrators should treat storage roots, uploads, archives, provider URLs,
and credentials as untrusted boundaries. Feylore uses configured roots,
authorization-aware file endpoints, bounded processing, and centralized
outbound requests. It does not expose raw filesystem paths or silently
reorganize externally managed collections.

Large-library, platform-specific filesystem, complete accessibility, and full
release acceptance remain separate validation work. See the application
documentation coverage report before describing an administrative capability as
fully accepted.
