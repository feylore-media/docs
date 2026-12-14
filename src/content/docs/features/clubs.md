---
title: Clubs
description: Clubs features and functionality in Feylore.
---


Clubs provide shared contexts around library works. Depending on the club
configuration, members can select works, check in, discuss topics, share
quotes, follow a schedule, and participate in sessions. Club visibility and
membership are separate from the privacy of a user's personal reading history.

Federation is not required for local Clubs. Federated Clubs remain a planned
boundary with explicit instance and user opt-in; credentials and personal
information stay on the home instance.
## Planned
## Considering
Exporitng an open standard of media questions. Books to start

schemaVersion: 1

work:
  title: "Example Book"
  identifiers:
    isbn13: "..."

edition:
  identifiers:
    isbn13: "..."
  language: "en"

readingMap:
  units:
    - type: chapter
      start: 1
      end: 15
    - type: chapter
      start: 16
      end: 31
    - type: chapter
      start: 32
      end: 47

  suggestedSchedules:
    - checkins: 3
      durationDays: 30
      boundaries: [15, 31, 47]
