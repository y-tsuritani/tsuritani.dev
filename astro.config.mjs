// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tsuritani.dev',
  i18n: {
    locales: ['ja', 'en'],
    defaultLocale: 'ja',
    routing: {
      // 日本語は `/`、英語は `/en/` に置く
      prefixDefaultLocale: false,
    },
  },
});
