---
title: Channels
description: Channels features and functionality in Feylore.
---

Documentation coming soon.

┌──────────────────────────────────────────────────────────────┐
│  CHANNEL NAME                         ♥ Follow   •••          │
│  @allie · "Fantasy, animation, and things I leave on at 2am" │
├───────────────────────────────────────────────┬──────────────┤
│                                               │              │
│                                               │  LIVE CHAT   │
│                VIDEO PLAYER                   │              │
│                                               │  Sally: 👀   │
│                                               │  Eve: lol    │
│                                               │              │
├───────────────────────────────────────────────┴──────────────┤
│ NOW                                                           │
│ The Princess Bride                                1:22 left   │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                                               │
│  1:45 AM          3:23 AM          4:10 AM          4:32 AM   │
│ ┌───────────────┬───────────────┬──────────────┬────────────┐ │
│ │ Princess      │ Gravity Falls │ Music Videos │ Adventure  │ │
│ │ Bride         │ S01E04        │ Shuffle      │ Time       │ │
│ └───────────────┴───────────────┴──────────────┴────────────┘ │
├──────────────────────────────────────────────────────────────┤
│ ABOUT                                                         │
│ Allie's comfort channel · 37 followers                        │
└──────────────────────────────────────────────────────────────┘


These should be highly personally customizable by the creating user. Themes, widgets, backgrounds, logos
I think these need to be creatively structured so the feed can be public web even if host isn't. (pending admin choices)

An always-on Channel should be logically live, not actually playing/transcoding 24/7. With two users and nobody watching, the cost should be close to a few database rows and occasional schedule calculations.

When nobody is watching, Feylore only needs to know something like:
Channel epoch + programming schedule + current time → what should be playing now + offset