---
title: Playback and downloads
description: User-scoped playback state, media access, and download boundaries.
---

Playback state is personal state. Reading, listening, and watching progress are
kept separate from external ratings and catalog metadata.

The shared player supports play and pause, seeking, a current item, queueing,
resume, progress persistence, and playback history. Audio and video can use
different controls where their needs differ. A book's reader position is not
the same thing as an audiobook position.

Feylore's media model permits multiple representations and files for one
conceptual work. Removing a downloaded copy or a source representation must not
delete unrelated source content or metadata. File access is authorization-aware
and supports media-appropriate range delivery.

Downloads are associated with a user and, where needed, a device. You can see
local availability, remove a downloaded copy without removing the source, and
sync supported progress when you reconnect. Offline reading and playback use
the same authorization and cache boundaries as online access.

See [Books](/docs/features/books/), [Audiobooks](/docs/features/audiobooks/),
[Music](/docs/features/music/), [Movies](/docs/features/movies/), and
[TV](/docs/features/tv/) for domain-specific status.
