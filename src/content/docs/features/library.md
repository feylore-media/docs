---
title: Library domains
description: How Feylore organizes distinct media domains in one personal library.
---

Feylore is a library first. A library item is reached through library
membership; files and filesystem paths are storage resources, not the user's
primary identity for a work.

The implemented application has separate domain surfaces for books,
audiobooks, music, movies, television, TTRPG publications, and related
activity. Each domain keeps its own behavior while sharing infrastructure for
users, permissions, files, metadata, artwork, search, downloads, ratings,
favorites, collections, and jobs.

Books and audiobooks remain distinct works. A book may have multiple digital
representations, and deleting one representation does not delete unrelated
representations or the conceptual work. A PDF is a file format, not a separate
generic PDF domain; its library context determines whether it is a book, TTRPG
publication, or another supported work.

Metadata and ownership are separate. Provider data, embedded metadata, imports,
and user edits retain their own roles, and automated refreshes must not replace
user state such as ratings, favorites, progress, or history.

Detailed domain pages are being migrated from the implementation repository;
see the documentation coverage report for their current status.

