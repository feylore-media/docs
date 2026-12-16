---
title: Datasets
description: Configure Feylore's metadata local dataset asset dumps and mirrors.
---
# Datasets & Mirrors

The Datasets & Mirrors page allows administrators to download, import, maintain, and update locally stored metadata catalogs from supported metadata providers.

Rather than relying entirely on external API requests, Feylore can maintain local copies of supported datasets for metadata discovery and enrichment. This is particularly useful for large libraries, bulk ingestion, installations with limited internet connectivity, and providers with restrictive API rate limits.

Local datasets can help reduce external network requests, improve metadata lookup performance, and reduce dependency on the availability of third-party services.

## Dataset management

Each supported dataset provider has its own configuration, version information, licensing information, update policy, and resource limits.

Administrators can view:

- The currently active dataset version.
- The latest available dataset version.
- When the provider was last checked for updates.
- The available archive size, when known.
- Available and total storage capacity on the dataset volume.
- The last successful dataset activation.
- Dataset licensing information and provider documentation.

Datasets are managed independently, allowing administrators to maintain only the catalogs relevant to their installation.

## Mirrors and local imports

Administrators can configure an HTTPS mirror directory as the source for dataset downloads. Mirrors provide flexibility for installations that use alternative distribution sources or locally managed infrastructure.

Datasets can also be imported from local archives, allowing administrators to use previously downloaded catalogs without downloading them again through Feylore.

## Dataset updates

Administrators can check for available dataset versions, initiate imports, and configure the dataset's update policy.

Version checks and imports are performed as background tasks and can be monitored through the Tasks & Jobs administration page.

Dataset updates are designed to preserve the previous active version if an import fails. A failed update should not interrupt access to an existing, functional metadata catalog.

## Resource management

Metadata datasets can be significantly larger than their compressed download archives. Downloading, extracting, and indexing a catalog may require substantial storage and processing resources.

Feylore provides per-dataset resource limits to help administrators control this overhead.

| Setting | Purpose |
|---|---|
| Update policy | Controls how dataset updates are managed. |
| Maximum download size | Limits the size of the downloaded archive. |
| Maximum expanded size | Limits the size of extracted dataset contents. |
| Maximum index size | Limits the storage allocated to the dataset index. |
| Maximum indexed records | Limits the number of records included in the local index. |
| Minimum free disk space | Defines the minimum available storage required for dataset operations. |
| Retain downloaded archive | Controls whether the original archive is preserved after processing. |

Administrators should account for the storage required by the active dataset, incoming archives, extracted contents, and newly generated indexes when configuring these limits.

## When to use local datasets

Local metadata datasets are particularly beneficial for:

- Initial ingestion of large media libraries.
- Bulk metadata enrichment and refresh operations.
- Installations with limited or unreliable internet connectivity.
- Reducing third-party API usage and rate-limit exposure.
- Maintaining locally accessible metadata catalogs.
- Self-hosted environments where administrators prefer greater control over external dependencies.

Local datasets are optional. Smaller installations may prefer to rely on external metadata providers without maintaining large catalogs locally.

## Licensing and data ownership

Each dataset remains subject to its originating provider's licensing and usage requirements. Administrators should review the associated licensing information and documentation before downloading, importing, mirroring, or redistributing a dataset.

Dataset imports concern metadata catalogs, not media files or ownership of the works represented within those catalogs.