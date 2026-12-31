# Strona: mediacje i technika

Statyczna strona w [Astro](https://docs.astro.build), wersja robocza.

```
domena.pl/            ← „rozdroże”: dwa wejścia
domena.pl/mediacje/   ← strona mediatora
domena.pl/technika/   ← energia, automatyka, ogrzewanie
```

Jak kupić domenę, pocztę i podpiąć stronę pod GitHuba: [PORADNIK-domena-poczta-github.md](PORADNIK-domena-poczta-github.md).

---

## Jak podejrzeć stronę lokalnie

### Wymagania (raz)

- **Node.js w wersji 22.23.4 lub nowszej** i npm. Sprawdzisz poleceniem `node -v`.
  Na Arch Linux: `sudo pacman -S nodejs npm`.
- Polecana wtyczka do VS Code: **Astro** (`astro-build.astro-vscode`). VS Code sam ją zaproponuje po otwarciu folderu.

### Pierwsze uruchomienie

```bash
cd strona
npm install        # pobiera zależności do node_modules/ (tylko raz albo po zmianie package.json)
npm run dev        # uruchamia podgląd
```

Otwórz w przeglądarce adres, który pojawi się w terminalu, zwykle **http://localhost:4321**.

- Zmiany w plikach są widoczne **od razu po zapisaniu**, bez odświeżania.
- Zatrzymanie podglądu: **Ctrl+C** w terminalu.
- Telefon w tej samej sieci Wi-Fi: `npm run dev -- --host` i adres „Network” z terminala.

### Podgląd wersji „jak na serwerze”

```bash
npm run build      # buduje gotową stronę do folderu dist/
npm run preview    # serwuje dist/ pod http://localhost:4321
```

Jeśli `npm run build` przechodzi bez błędów, to na GitHubie też się zbuduje.

> Astro domyślnie wysyła anonimowe statystyki użycia narzędzia. Wyłączysz je poleceniem `npx astro telemetry disable`.

---

## Gdzie co jest

| Chcę zmienić… | Plik |
|---|---|
| **telefon, e-maile, adres, NIP, nazwę firmy** | `src/config/site.ts`, jedno miejsce dla całej strony |
| **teksty mediacji** | `src/content/mediacje/*.md` (jeden plik = jedna sekcja) |
| **teksty techniki** | `src/content/technika/*.md` |
| stronę główną (rozdroże) | `src/pages/index.astro` |
| politykę prywatności | `src/pages/polityka-prywatnosci.astro` |
| **kolory, odstępy, wygląd** | `src/styles/global.css` (kolory marek są na górze pliku) |
| wygląd poszczególnych układów sekcji | `src/components/Sekcja.astro` |
| nagłówek, stopkę, logo | `src/components/Naglowek.astro`, `Stopka.astro`, `Logo.astro` (pliki logo: `src/assets/logo/`) |
| docelowy adres strony | `astro.config.mjs` (`site`) **i** `src/config/site.ts` (`adresStrony`) |
| ikonki w karcie przeglądarki | `public/favicon*.svg` |
| obrazki podglądu linku (WhatsApp, Facebook, LinkedIn) | `public/podglad-*.png`, 1200×630. To gotowe pliki: po zmianie logo, domeny lub oferty trzeba je przygotować od nowa |
| tytuł i opis strony w Google i w podglądzie linku | `src/config/site.ts` (`tytulStrony`, `opisStrony`), strona główna: `src/pages/index.astro` |
| mapę strony dla wyszukiwarek | powstaje sama przy budowaniu (`astro.config.mjs`, `integrations`), adres podaje `public/robots.txt` |
| automatyczną publikację | `.github/workflows/deploy.yml` (zwykle nie trzeba ruszać) |

---

## Jak edytować treści

Każdy plik `.md` w `src/content/mediacje/` lub `src/content/technika/` to **jedna sekcja strony**. Plik ma dwie części:

```markdown
---
tytul: Jak wygląda mediacja        ← nagłówek sekcji
kolejnosc: 40                      ← miejsce na stronie (rosnąco)
uklad: kroki                       ← wygląd sekcji (lista niżej)
menu: Przebieg                     ← nazwa w menu (pomiń = sekcji nie ma w menu)
elementy:                          ← dla układów karty / kroki / faq
  - tytul: Kontakt
    opis: Telefon lub e-mail – krótko opisują Państwo sytuację.
  - tytul: Spotkanie wstępne
    opis: Wyjaśniam zasady mediacji i ustalamy dogodny termin.
---

Tu zwykły tekst (Markdown): **pogrubienie**, *kursywa*, listy z myślnikami, [linki](https://…).
```

**Pola:**

| Pole | Wymagane | Opis |
|---|---|---|
| `tytul` | tak | nagłówek sekcji. W układzie `start` to duży tytuł strony. |
| `kolejnosc` | tak | liczba, sekcje idą rosnąco. Numeruj co 10, żeby łatwo coś wstawić. |
| `uklad` | tak | `start`, `tekst`, `pas`, `karty`, `ikony`, `kolumny`, `zestawienie`, `kroki`, `faq` albo `kontakt` |
| `menu` | nie | jeśli jest, sekcja pojawia się w menu pod tą nazwą |
| `kotwica` | nie | końcówka adresu (`#koszty`). Domyślnie powstaje z nazwy pliku bez numeru. |
| `ukryj` | nie | `true` chowa sekcję (szkic, np. realizacje bez zdjęć) |
| `zdjecie` | nie | zdjęcie obok tekstu (układ `tekst`) albo w tle (układ `pas`): `plik` (np. `../../assets/zdjecia/nazwa.jpg`), `alt` (co widać, wymagane) i opcjonalny `podpis`. Przykład: `src/content/mediacje/35-pas-zdjecie.md` |
| `elementy` | nie | lista `tytul` + `opis`. W FAQ: `tytul` = pytanie, `opis` = odpowiedź. |

**Układy:**

| `uklad` | Co pokazuje |
|---|---|
| `start` | ciemny baner na górze: sygnet (tylko technika), tytuł, tekst, przyciski „Zadzwoń” i „Napisz” |
| `tekst` | sam tekst z pliku |
| `pas` | ciemny pas ze zdjęciem w tle i jednym zdaniem z `tytul`, do rozbicia tekstu |
| `karty` | tekst (opcjonalnie) i siatka kart z `elementy` |
| `ikony` | nagłówek z lewej, z prawej lista z `elementy`. Każdy element może mieć `ikona`: `slonce`, `zasilanie`, `sterowanie`, `ogrzewanie`, `monitoring` |
| `kolumny` | sam tekst z `elementy` w dwóch kolumnach, bez ramek |
| `zestawienie` | wiersze „nazwa, opis” z `elementy` na ciemnym tle |
| `kroki` | ponumerowane kroki z `elementy` na osi (na telefonie pionowej) |
| `faq` | rozwijane pytania z `elementy` |
| `kontakt` | duży telefon, e-mail, obszar i adres z `site.ts`, plus tekst z pliku |

**Nowa sekcja:** skopiuj podobny plik, zmień nazwę (np. `55-referencje.md`) i ustaw `kolejnosc`.

**Literówka w polu?** `npm run dev` lub `npm run build` pokaże błąd z nazwą pliku i pola. Wcięcia w części między `---` mają znaczenie: elementy listy zaczynają się od `  - `, a kolejne pole elementu jest wcięte tak samo jak `tytul`.

Tekst w nawiasach `[ROBOCZE: …]` to miejsca do uzupełnienia. Znajdziesz je wszystkie poleceniem:

```bash
grep -rn "ROBOCZE" src astro.config.mjs
```

---

## Publikacja

Po skonfigurowaniu GitHuba (poradnik, punkt 6) wystarczy:

```bash
git add -A
git commit -m "Opis zmiany"
git push
```

Albo w VS Code: panel **Source Control** → opis → **Commit** → **Sync Changes**. Po 1–2 minutach zmiana jest na stronie. Postęp zobaczysz w repozytorium na GitHubie w zakładce **Actions**.

---

## Przed startem strony (checklista)

- [ ] Wszystkie `[ROBOCZE]` uzupełnione (`grep -rn "ROBOCZE" src astro.config.mjs`)
- [ ] Prawdziwa domena w `astro.config.mjs` i `src/config/site.ts`
- [ ] `wersjaRobocza: false` w `src/config/site.ts` (znika żółty pasek, wyszukiwarki mogą indeksować)
- [ ] Polityka prywatności przejrzana
- [ ] Prawdziwe zdjęcie do „O mnie” i realizacje do techniki (wtedy `ukryj: false`)
- [x] Mapa strony dla wyszukiwarek i podgląd linku
- [ ] Po wyłączeniu wersji roboczej: Google Search Console (weryfikacja domeny rekordem TXT w OVH, potem zgłoszenie `https://klaudiusz-wozniak.pl/sitemap-index.xml`)

## Struktura

```
strona/
├── astro.config.mjs          konfiguracja Astro (adres strony)
├── package.json              zależności i polecenia npm
├── .github/workflows/        automatyczna publikacja na GitHub Pages
├── public/                   pliki kopiowane bez zmian (favikony, obrazki podglądu, robots.txt)
└── src/
    ├── config/site.ts        DANE KONTAKTOWE I FIRMOWE
    ├── content/              TEKSTY (mediacje/, technika/)
    ├── content.config.ts     opis pól w plikach .md
    ├── components/           klocki: nagłówek, stopka, sekcja, logo
    ├── layouts/Baza.astro    szkielet HTML każdej strony
    ├── pages/                adresy: /, /mediacje/, /technika/, /polityka-prywatnosci/
    └── styles/global.css     wygląd i kolory
```
