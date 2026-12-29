// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Docelowy adres strony
  // (ten sam adres jest w src/config/site.ts → adresStrony).
  // Nie ustawiamy `base`, bo strona będzie pod własną domeną.
  site: 'https://klaudiusz-wozniak.pl',
});
