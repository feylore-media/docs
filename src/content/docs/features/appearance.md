---
title: Appearance and themes
description: Configure Feylore's appearance, typography, motion, and personal visual preferences.
sidebar:
  order: 1
---

Feylore separates appearance mode from theme identity. This keeps dark, light,
and system color preferences independent from the semantic theme contract.

## Production appearance

The production registry currently includes the **Feylore** theme. It is a
dark-first editorial palette with independently designed light and dark
appearances; light mode is not a simple color inversion.

![Feylore dark appearance](/docs/screenshots/appearance/login-dark.png)

![Feylore light appearance](/docs/screenshots/appearance/login-light.png)

The appearance preference can be set to:

- **Dark** — use the dark Feylore palette.
- **Light** — use the light Feylore palette.
- **System** — follow the device color-scheme preference.

The preference is account-specific and is saved on the server. Feylore also
keeps an account-scoped browser cache for responsive startup; browser storage is
best effort and never replaces an acknowledged server value.

## What can be customized

The supported appearance contract covers:

- semantic colors for surfaces, text, borders, accents, status, and icons;
- display and interface typography through the application font settings;
- compact or comfortable density where a surface exposes that preference;
- registered motion presets and decorative motion policy;
- supported radii, elevation, and component appearance values;
- the Home dashboard layout and widget visibility.

Application behavior, permissions, navigation, data access, and accessibility
requirements are not theme-controlled.

### Typography

Feylore ships self-hosted built-in font families and can expose administrator
or permitted user uploads through the font registry. Application typography
uses the semantic display and UI roles; monospace, icon, and specialized reader
typography remain separate. Users can select an available application font or
reset to the inherited default. Reader font preferences are independent from
application typography and publication-embedded fonts remain separate.

### Motion and accessibility

Decorative motion is bounded and optional. The most restrictive applicable
policy wins across instance settings, the user's preference, and the operating
system's reduced-motion preference. Decorative effects are suppressed on mobile
where appropriate and do not carry essential progress or loading meaning.

The application preserves keyboard focus, semantic controls, non-color status
cues, readable contrast, and responsive layouts across supported appearances.
The visual audit is not a substitute for a full assistive-technology audit;
that remains a tracked validation gap.

## Home dashboard

Home uses an account-owned widget layout. In edit mode, users can:

- choose supported widgets;
- move widgets with their drag handles;
- resize widgets within each widget's supported bounds;
- change the available density control;
- save or cancel an edit session;
- reset the layout to the application default.

The layout is persisted through the server-backed user preference contract.
Feylore keeps a validated, account-scoped local cache for startup and migration,
but the server remains authoritative. Incompatible stored layouts are preserved
and reported rather than silently overwritten. Widgets that have no content are
hidden outside edit mode.

The layout is responsive across wide desktop, desktop, tablet, mobile, and
narrow-mobile column configurations. The persisted format belongs to Feylore;
React Grid Layout is an implementation detail and is not the public layout
contract.

## Branding

Administrators can configure the instance logo and favicon through Appearance.
The application serves them through controlled instance endpoints. The public
site uses the same Feylore logo and favicon assets as the application.

## Development-only and planned themes

The registry includes **Monochrome** and **Blossom** fixtures only in development
builds. They support component and motion testing and are not production theme
choices.

The following are planned rather than production functionality:

- approximately ten built-in theme identities;
- administrator-managed theme installation and removal;
- plugin-provided theme distribution;
- a visual theme editor, theme marketplace, arbitrary user CSS, and executable
  theme packages.

Future themes must use the declarative, versioned contract. They cannot execute
JavaScript, inject unrestricted CSS, make automatic external font requests, or
override component behavior and permissions.

