---
title: Administration
description: Configure users, permissions, storage, metadata, fonts, jobs, and instance defaults.
---

Administration is separate from personal settings. The backend remains
authoritative for roles, permissions, storage access, and administrative
actions; hiding a navigation item is not an authorization boundary.

Implemented administration areas include account and role management,
instance appearance and branding, storage locations, metadata provider and
dataset controls, font registry management, task and job operations, audit
visibility, module configuration, and release information checks.

Administrators should treat storage roots, uploads, archives, provider URLs,
and credentials as untrusted boundaries. Feylore uses configured roots,
authorization-aware file endpoints, bounded processing, and centralized
outbound requests. It does not expose raw filesystem paths or silently
reorganize externally managed collections.

Large-library, platform-specific filesystem, complete accessibility, and full
release acceptance remain separate validation work. See the application
documentation coverage report before describing an administrative capability as
fully accepted.
