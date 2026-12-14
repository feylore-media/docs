---
title: Home dashboard
description: Personalize Feylore Home with account-owned widgets and layouts.
---

Home is a personal dashboard rather than a generic administration screen. Its
layout belongs to the signed-in account and is synchronized through the
application's user-preference service.

## Widgets

The current widget registry includes Continue reading, Continue listening,
Continue watching, Recently added, Recently finished, Favorites, Shelves,
Shortcuts, Recent activity, Upcoming, and Statistics summary. Availability can
depend on the enabled media modules and supported surface.

## Editing a layout

Choose **Edit layout** to move and resize widgets. Save commits the validated
layout; cancel abandons the current edit session; **Reset to default** removes
the personal arrangement and restores the application default.

Layouts are responsive and use supported size bounds. Empty widgets are not
shown in ordinary viewing mode. A server value takes precedence over the local
startup cache, and account switching clears the prior account's in-memory and
cached layout state.

The layout contract is versioned. If an older or incompatible value is found,
Feylore retains it for recovery diagnostics and uses a safe default until the
user explicitly saves or resets the layout.

