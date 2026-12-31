// Definicja „kolekcji” treści. Każdy plik .md w src/content/mediacje/
// i src/content/technika/ to JEDNA SEKCJA strony danej marki.
// Opis pól i przykłady: README.md → „Jak edytować treści”.
// Jeśli w pliku .md będzie błąd (np. literówka w nazwie pola),
// `npm run dev` / `npm run build` pokaże dokładnie, w którym pliku.

import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sekcja = ({ image }: SchemaContext) => z.object({
  /** Nagłówek sekcji (w sekcji „start” – duży tytuł strony) */
  tytul: z.string(),
  /** Kolejność na stronie – rosnąco (10, 20, 30… zostawia miejsce na wstawki) */
  kolejnosc: z.number(),
  /** Wygląd sekcji */
  uklad: z.enum(['start', 'tekst', 'pas', 'karty', 'ikony', 'kolumny', 'zestawienie', 'kroki', 'faq', 'kontakt']),
  /** Jeśli podane – sekcja pojawia się w menu pod tą nazwą */
  menu: z.string().optional(),
  /** Końcówka adresu, np. „koszty” → domena.pl/mediacje/#koszty (domyślnie z nazwy pliku) */
  kotwica: z.string().optional(),
  /** true = sekcja schowana (szkic, jeszcze niegotowa) */
  ukryj: z.boolean().default(false),
  /** Zdjęcie: obok tekstu (układ „tekst”) albo w tle (układ „pas”). Pliki: src/assets/zdjecia/ */
  zdjecie: z
    .object({
      plik: image(),
      /** Co widać na zdjęciu – dla niewidomych i wyszukiwarek (wymagane) */
      alt: z.string(),
      /** Podpis pod zdjęciem (opcjonalny) */
      podpis: z.string().optional(),
    })
    .optional(),
  /** Elementy dla układów „karty”, „ikony”, „kolumny”, „zestawienie”, „kroki”, „faq” (w FAQ: tytul = pytanie, opis = odpowiedź) */
  elementy: z
    .array(
      z.object({
        tytul: z.string(),
        opis: z.string(),
        /** Tylko dla układu „ikony” (rysunki: src/components/Ikona.astro) */
        ikona: z.enum(['slonce', 'zasilanie', 'sterowanie', 'ogrzewanie', 'monitoring']).optional(),
      }),
    )
    .default([]),
});

export const collections = {
  mediacje: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/mediacje' }),
    schema: sekcja,
  }),
  technika: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/technika' }),
    schema: sekcja,
  }),
};
