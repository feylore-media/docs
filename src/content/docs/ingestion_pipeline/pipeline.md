---
title: Ingestion pipeline
description: The ten-stage pipeline for importing and preparing media in Feylore.
---

Feylore uses a 10 step pipeline for incoming media. All of it is configured via presets in the admin panel. Use as much of it or as little of it as you need. 

Each step is built as a plugin. A registered plugin can declare an action before or after, or replace the step entirely. 

| # | Stage | Inputs | Outputs / exit condition |
|---|---|---|---|
| 01 | Discovery & intake | Incoming source | Durable item/group, source and provisional policy |
| 02 | Validation & classification | Stable input | Validated format, module, final route |
| 03 | Extraction | Validated media | Embedded metadata, identifiers, technical/artwork artifacts |
| 04 | Identification & matching | Extracted evidence | Candidate canonical identity and duplicate decision |
| 05 | Metadata enrichment | Identity and candidates | Reconciled metadata, provenance, completeness decision |
| 06 | Conversion & normalization | Source representation | Validated target representation or preserved original |
| 07 | Enhancement | Usable representation and companions | Validated derivatives or deferred work |
| 08 | Organization | Identity, policy, representation | Destination and naming plan |
| 09 | Storage & verification | Transfer plan and artifacts | Verified durable media or permitted external reference |
| 10 | Library publication & reporting | Verified representation and metadata | Canonical registration, indexing events, outcome and summary |

The example used during planning was a simple epub converted to a 3.3 epub file, metadata corrected by a general consensus of parsers, and then a media overlay/read aloud file generated, and then correctly renamed and filed in your storage mount.

Potental Realized Problems
* This will likely destroy API calls on larger inputs and get the domain banned
* Worker nodes could help, but they are still on the host specs typically
* Every media types doesn't need this entire pipeline. A 'perfect' file should fly through this
* Arr support. A mount should be declared to be watched and we do zero file touching
* Time Consuming: 1000% Logically grouping files is priority and delivering them based on admin defined presets. For a million files, this could deliver batches for a week or two. (in theory, hopefully not in pratice that long)

Future Plans
Content Editing: TOC Stripping, TOC Generation, Chapter Merging, Margin Editing
VPN Spliting for API calls
Additional worker nodes
Marking all incoming as read/unread/etc
