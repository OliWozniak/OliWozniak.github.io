// ─────────────────────────────────────────────────────────────────────────────
// WSZYSTKIE dane kontaktowe i firmowe w jednym miejscu.
// Zmieniasz tutaj → zmienia się na całej stronie (nagłówki, stopki, kontakt).
// [ROBOCZE] = wartość zastępcza, do podmiany przed startem strony.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  // Dopóki true: na górze każdej strony jest żółty pasek „Wersja robocza”,
  // a wyszukiwarki dostają informację, żeby strony nie indeksować.
  wersjaRobocza: true,

  // [ROBOCZE] docelowy adres – ten sam co `site` w astro.config.mjs
  adresStrony: 'https://domena.pl',

  osoba: {
    tytul: 'inż.',
    imieNazwisko: 'Klaudiusz Woźniak',
  },

  telefon: '+48 795 161 432',
  emailOgolny: 'kontakt@domena.pl', // [ROBOCZE]

  adres: {
    ulica: '',
    kodMiasto: 'Głogówek i okolice',
  },

  firma: {
    nazwa: '[ROBOCZE] pełna nazwa firmy z CEIDG',
    nip: '[ROBOCZE] NIP',
  },

  // Dwie marki = dwie sekcje strony: /mediacje/ i /technika/
  marki: {
    mediacje: {
      nazwa: 'Mediacje',
      rola: 'Mediator',
      opis: 'Spory gospodarcze, techniczne i budowlane. Mediacje sądowe i pozasądowe.',
      email: 'mediacje@domena.pl', // [ROBOCZE]
      obszar: 'Głogówek · Prudnik · Opole · Kędzierzyn-Koźle · także online',
      tytulStrony: 'Mediator inż. Klaudiusz Woźniak – mediacje gospodarcze, techniczne i budowlane',
      opisStrony:
        'Mediacje sądowe i pozasądowe na Opolszczyźnie i online. Spory gospodarcze, techniczne, budowlane, pracownicze i rodzinne.',
    },
    technika: {
      nazwa: 'Technika',
      rola: 'Automatyka · Energetyka · OZE',
      opis: 'Instalacje OZE, zasilanie awaryjne, automatyka, sterowanie i monitoring.',
      email: 'technika@domena.pl', // [ROBOCZE]
      obszar: 'Województwo opolskie i śląskie', // [ROBOCZE] do potwierdzenia
      tytulStrony: 'inż. Klaudiusz Woźniak – automatyka, energetyka i OZE',
      opisStrony:
        'Fotowoltaika, magazyny energii, agregaty i zasilanie awaryjne, automatyka, sterowanie i monitoring. Od projektu po serwis.',
    },
  },
} as const;

export type Marka = keyof typeof SITE.marki;

/** „+48 795 161 432” → „tel:+48795161432” (link do dzwonienia jednym kliknięciem) */
export const telHref = (telefon: string) => 'tel:' + telefon.replace(/[^\d+]/g, '');
