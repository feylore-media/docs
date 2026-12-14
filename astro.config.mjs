// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi';
import { existsSync, readdirSync } from 'node:fs';

const openApiSchema = 'src/content/docs/api/specs/latest.json';
const openApiEnabled = existsSync(openApiSchema);
const openApiVersions = openApiEnabled
  ? readdirSync('src/content/docs/api/specs', { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((version) => existsSync(`src/content/docs/api/specs/${version}/openapi.json`))
  : [];
const openApiConfigs = [
  ...(openApiEnabled
    ? [
        {
          base: 'api/latest',
          schema: openApiSchema,
          sidebar: { label: 'API (latest)', collapsed: true },
          snippets: { operation: false },
        },
      ]
    : []),
  ...openApiVersions.map((version) => ({
    base: `api/${version}`,
    schema: `src/content/docs/api/specs/${version}/openapi.json`,
    sidebar: { label: `API (${version})`, collapsed: true },
    snippets: { operation: false },
  })),
];

export default defineConfig({
  site: 'https://feylore-media.github.io',
  base: '/docs',

  integrations: [
    starlight({
      title: 'Feylore Docs',
      description: 'Official Feylore documentation and API reference',
      logo: {
        src: './src/assets/branding/feylore-logo.png',
        alt: 'Feylore',
      },
      favicon: '/docs/branding/favicon.svg',

      sidebar: [
        {
          label: 'Start here',
          items: [{ slug: '' }],
        },
        {
          label: 'Features',
          items: [{ autogenerate: { directory: 'features' } }],
        },
        {
          label: 'Ingestion pipeline',
          items: [{ autogenerate: { directory: 'ingestion_pipeline' } }],
        },
        {
          label: 'Self-hosting',
          items: [{ autogenerate: { directory: 'self_hosting' } }],
        },
        {
          label: 'Guides and references',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        ...(openApiEnabled ? openAPISidebarGroups : []),
      ],

      plugins: openApiConfigs.length ? [starlightOpenAPI(openApiConfigs)] : [],

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/feylore-media/feylore',
        },
      ],

      editLink: {
        baseUrl: 'https://github.com/feylore-media/docs/edit/main/',
      },

      lastUpdated: true,
    }),
  ],
});
