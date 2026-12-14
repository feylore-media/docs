---
title: Metadata Parsers
description: Metadata parser architecture and provider-specific parsing in Feylore.
---

Parsers extract embedded metadata, identifiers, technical properties, and
artwork evidence from incoming media. Parser output is not automatically the
canonical identity: it feeds validation, matching, enrichment, and provenance
reconciliation.

Feylore keeps parser/provider boundaries explicit so a malformed or unavailable
external source does not prevent a local file from remaining usable. The
provider examples below are implementation-dependent and should be checked
against the enabled instance configuration.

## Metadata Parsers
The goal for this was for each one to be basically individual plugins for easy editing. I think media consumption and regional differences made a strong case for seperation. Feylore is bundled with a global core. Some published as default are likely easier on API calls as well or take no end user setup. It might take some configuration to best suit your needs.

## Movies
Bundled: TMDB
Extra:

## TV
Bundled: 	TMDB · TVmaze
Extra:

## Books
Bundled: 	Google Books · Hardcover · Goodreads · StoryGraph · Amazon Kindle · Apple Books · Open Library · WorldCat · Library of Congress · ISBNdb · Babelio · Wikipedia
Extra:

## Comics
Bundled: 	Ranobedb, 	Douban, Lubimyczytac, ComicVine, 	Kitsu · MyAnimeList · AniList · MangaDex · MangaBaka, 	Bedetheque · AppBubble / ORB
Extra:

## TTRPG
Bundled:	DriveThruRPG · RPGGeek / BoardGameGeek
Extra:

## Audiobooks
Bundled: Audible, Audnexus
Extra:

## Podcasts
Bundled: 	Podcast Index

## Music
Bundled: 	MusicBrainz · Cover Art Archive · Discogs

## People
People parsers are different as they are grasping different information. Aiming for social or event information
Bundled: Wikipedia, IMDB, Eventbrite, Bluesky
Extra:


### Datasets
Querying third party sites for information can be consuming in mass based on the site. Datasets give the option to pull a bulk asset dump where available. This can drastically 
