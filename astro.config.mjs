import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.restpedacinhodoceu.com.br',
  build: { format: 'file' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
});
