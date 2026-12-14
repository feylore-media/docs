---
title: Documentation screenshots
description: How release-driven screenshots are captured and synchronized.
---

Documentation screenshots are generated from a declarative manifest in the
application repository. The runner uses Playwright, synthetic credentials, a
disposable application instance, reduced motion, stable identifiers, and
explicit desktop/mobile viewports.

## Local capture

From the application repository, provide an isolated running instance and run:

```bash
FEYLORE_DOCS_SCREENSHOT_BASE_URL=http://127.0.0.1:3000 \
FEYLORE_DOCS_SCREENSHOT_EMAIL=docs-screenshot@example.invalid \
FEYLORE_DOCS_SCREENSHOT_PASSWORD=isolated-documentation-password \
FEYLORE_DOCS_SCREENSHOT_GROUP=appearance \
pnpm docs:screenshots
```

Use `FEYLORE_DOCS_SCREENSHOT_ID` for one capture,
`FEYLORE_DOCS_SCREENSHOT_THEME` to filter a theme, or
`FEYLORE_DOCS_SCREENSHOT_ALL=true` for the complete manifest. Output is kept
outside regression baselines and includes a source version/commit manifest.

## Release workflow

The documentation repository's **Documentation screenshots** workflow runs on a
`feylore-release` repository dispatch or manual release-tag dispatch. It checks
out the released application revision, starts a disposable Compose/PostgreSQL
instance, creates a synthetic administrator, restarts with demo data, captures
the manifest, and commits only changed release assets. If capture fails, the
previously published assets are not replaced.

The application repository's release workflow sends the dispatch using the
`DOCS_REPOSITORY_TOKEN` secret. That token should be a narrowly scoped token
which can dispatch the docs workflow; it does not need application repository
write access. The docs workflow's `GITHUB_TOKEN` needs contents write access to
publish generated assets. No real credentials, user media, or production
instances belong in this process.

The workflow is intentionally absent from ordinary pull requests. Browser
installation and a disposable database add release/manual overhead only.

