// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://feylore-media.github.io',
  base: '/docs',

  integrations: [
    starlight({
      title: 'Feylore Docs',
      description: 'Official Feylore documentation and API reference',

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
      ],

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
