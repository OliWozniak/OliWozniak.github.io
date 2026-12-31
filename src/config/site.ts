// ─────────────────────────────────────────────────────────────────────────────
// WSZYSTKIE dane kontaktowe i firmowe w jednym miejscu.
// Zmieniasz tutaj → zmienia się na całej stronie (nagłówki, stopki, kontakt).
// [ROBOCZE] = wartość zastępcza, do podmiany przed startem strony.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  // Dopóki true: na górze każdej strony jest żółty pasek „Wersja robocza”,
  // a wyszukiwarki dostają informację, żeby strony nie indeksować.
  wersjaRobocza: false,

  // docelowy adres – ten sam co `site` w astro.config.mjs
  adresStrony: 'https://klaudiusz-wozniak.pl',

  osoba: {
    tytul: 'inż.',
    imieNazwisko: 'Klaudiusz Woźniak',
  },

  telefon: '+48 795 161 432',
  emailOgolny: 'kontakt@klaudiusz-wozniak.pl',

  // Profil taty na LinkedIn (stopka i sekcja kontaktu). Puste = link znika.
  linkedin: 'https://www.linkedin.com/in/klaudiusz-wo%C5%BAniak-a60a9764/',

  adres: {
    // Puste = na stronie widać samą miejscowość. Ulicę wpisz dopiero za zgodą taty
    // (repozytorium jest publiczne, razem z historią zmian).
    ulica: '',
    kodMiasto: 'Głogówek i okolice',
  },

  // Po rejestracji w CEIDG wpisz pełną nazwę i NIP. Dopóki są puste,
  // stopka i polityka prywatności pokazują samo imię i nazwisko.
  firma: {
    nazwa: '',
    nip: '',
  },

  // Dwie marki = dwie sekcje strony: /mediacje/ i /technika/
  marki: {
    mediacje: {
      nazwa: 'Mediacje',
      rola: 'Mediator',
      opis: 'Spory gospodarcze, techniczne i budowlane. Mediacje sądowe i pozasądowe.',
      email: 'mediacje@klaudiusz-wozniak.pl',
      obszar: 'Głogówek · Prudnik · Opole · Kędzierzyn-Koźle · także online',
      tytulStrony: 'Mediator inż. Klaudiusz Woźniak – mediacje gospodarcze, techniczne i budowlane',
      opisStrony:
        'Mediacje sądowe i pozasądowe na Opolszczyźnie i online. Spory gospodarcze, techniczne, budowlane, pracownicze i rodzinne.',
    },
    technika: {
      nazwa: 'Technika',
      rola: 'Energia · Automatyka · Ogrzewanie',
      opis: 'Instalacje OZE, zasilanie awaryjne, automatyka, ogrzewanie i monitoring.',
      email: 'technika@klaudiusz-wozniak.pl',
      obszar: 'Województwo opolskie i śląskie', // [ROBOCZE] do potwierdzenia
      tytulStrony: 'inż. Klaudiusz Woźniak – energia, automatyka i ogrzewanie',
      opisStrony:
        'Fotowoltaika, magazyny energii, agregaty i zasilanie awaryjne, automatyka, ogrzewanie i monitoring. Od projektu po serwis.',
    },
  },
} as const;

export type Marka = keyof typeof SITE.marki;

/** „ulica, miejscowość” albo sama miejscowość, gdy ulica jest pusta */
export const adresPelny = [SITE.adres.ulica, SITE.adres.kodMiasto].filter(Boolean).join(', ');

/** „+48 795 161 432” → „tel:+48795161432” (link do dzwonienia jednym kliknięciem) */
export const telHref = (telefon: string) => 'tel:' + telefon.replace(/[^\d+]/g, '');
