// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // [ROBOCZE] Docelowy adres strony – podmień po zakupie domeny
  // (ten sam adres jest w src/config/site.ts → adresStrony).
  // Nie ustawiamy `base`, bo strona będzie pod własną domeną.
  site: 'https://domena.pl',
});
