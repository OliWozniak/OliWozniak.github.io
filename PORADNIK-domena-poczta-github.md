# Poradnik: domena i poczta w OVH, strona na GitHubie

Instrukcja dla laika, krok po kroku. Ceny i nazwy przycisków są z grudnia 2026. OVH czasem zmienia wygląd panelu, więc jeśli coś się nie zgadza, szukaj podobnie nazwanej opcji albo zajrzyj do linków na końcu.

---

## 0. Jak to wszystko działa (jeden rysunek)

```
  ODWIEDZAJĄCY wpisuje domena.pl
          │
          ▼
  DNS w OVH (książka adresowa domeny):
     „domena.pl → serwery GitHuba”        (rekordy A i CNAME)
     „poczta dla domena.pl → serwery OVH” (rekordy MX)
          │                                   │
          ▼                                   ▼
  GitHub Pages (pokazuje stronę)       Skrzynka Zimbra w OVH (poczta)
          ▲
          │ automatycznie buduje stronę po każdej zmianie (GitHub Actions)
          │
  Repozytorium na GitHubie (kod i teksty strony)
          ▲
          │ git push (albo edycja w przeglądarce)
          │
  TY w VS Code
```

Za co płacimy, a co jest za darmo:
- **Domena** (nazwa `domena.pl`) jest płatna co roku, w OVH.
- **Poczta** (`kontakt@domena.pl`) kosztuje grosze, w OVH.
- **Hosting strony** jest darmowy (GitHub Pages).
- **DNS** jest darmowy, dostajesz go w OVH razem z domeną.

### Słowniczek

| Pojęcie | Co to znaczy |
|---|---|
| **Domena** | nazwa strony, np. `wozniak-xyz.pl`. Wykupuje się ją na rok i odnawia. |
| **Abonent domeny** | prawny właściciel domeny. **Ma nim być tata** (albo jego firma), nie Ty. |
| **DNS / strefa DNS** | „książka adresowa” domeny: mówi, gdzie jest strona, a gdzie poczta |
| **Rekord A** | „domena.pl = ten adres IP” (wskazuje serwer strony) |
| **Rekord CNAME** | „www.domena.pl = to samo co inna nazwa” (alias) |
| **Rekord MX** | „poczta dla domena.pl idzie na ten serwer” |
| **Rekord TXT** | notatka tekstowa w DNS. Służy do weryfikacji i zabezpieczeń poczty (SPF, DKIM, DMARC). |
| **Repozytorium (repo)** | folder z kodem strony na GitHubie, z pełną historią zmian |
| **GitHub Actions** | automat na GitHubie: po każdej zmianie buduje stronę i ją publikuje |
| **GitHub Pages** | darmowy hosting stron statycznych na GitHubie |
| **Propagacja DNS** | czas, po którym zmiany w DNS widzi cały internet. Zwykle minuty, maksymalnie 48 h. |

---

## 1. Koszty (orientacyjnie, brutto)

| Pozycja | Pierwszy rok | Kolejne lata |
|---|---|---|
| Domena `.pl` w OVH | promocja, zwykle kilka–kilkanaście zł | **ok. 72,56 zł/rok** (58,99 zł netto) |
| Poczta Zimbra Starter (1 skrzynka, 15 GB) | **0 zł**, jeśli OVH da darmową skrzynkę do nowej domeny | ok. 1,59 zł/mies., czyli ok. 19 zł/rok |
| GitHub i GitHub Pages | 0 zł | 0 zł |
| **Razem** | **kilkanaście–kilkadziesiąt zł** | **ok. 73–92 zł/rok** |

> **Patrz na cenę odnowienia, nie na promocję.** Promocja dotyczy tylko pierwszego roku.
> Jeśli tata ma już JDG z NIP-em, kupujcie **na firmę**. Wtedy jest faktura VAT i koszt można odliczyć.

---

## 2. Wybór nazwy domeny

- **Bez polskich znaków:** `wozniak`, nie `woźniak`. Domeny z ogonkami sprawiają kłopoty w mailach i przy dyktowaniu.
- **Krótka i łatwa do podyktowania przez telefon.** Myślnik jest OK, dwa myślniki to już za dużo.
- Proponowana: **imię i nazwisko** albo **nazwisko i słowo neutralne**. Pasuje do obu działalności, a kolejne sekcje dojdą jako katalogi: `/mediacje/`, `/technika/`.
- Dostępność sprawdzisz w wyszukiwarce domen na stronie OVH (punkt 3).

---

## 3. Zakup domeny w OVH

### 3.1 Konto OVH na tatę

1. Wejdź na **ovhcloud.com/pl** i kliknij **Zaloguj się → Utwórz konto**.
2. **Dane taty** (imię, nazwisko, adres). Jeśli ma już JDG, wybierz typ konta **firma** i podaj NIP.
3. Adres e-mail do konta: na razie jego obecny (gmail). Później można go zmienić.
4. Po założeniu konta **włącz weryfikację dwuetapową (2FA)**: Panel klienta → ikona konta w prawym górnym rogu → bezpieczeństwo. Najlepiej z aplikacją na telefonie taty.
5. Hasło zapiszcie w menedżerze haseł (np. Bitwarden), a nie na kartce.

> Dlaczego konto ma być taty? Abonent to prawny właściciel domeny. Jeśli zarejestrujesz ją na siebie, to formalnie będzie Twoja, a nie firmy taty. Przeniesienie później to osobna, formalna procedura.

### 3.2 Zamówienie

1. Na stronie OVH: **Domeny**, wpisz nazwę i sprawdź dostępność.
2. Dodaj `.pl` do koszyka. Okres: **1 rok**.
3. W koszyku OVH zaproponuje dodatki:
   - **Hosting WWW: pomiń** (stronę trzyma GitHub).
   - **DNS Anycast: pomiń** (niepotrzebny).
   - **E-mail:** jeśli jest opcja darmowej skrzynki do domeny (Zimbra), **zaznacz ją**. Jeśli nie ma, pocztę dokupisz osobno w kroku 5.
   - **DNSSEC:** jeśli jest bezpłatny, możesz włączyć (dodatkowe zabezpieczenie DNS).
4. Zapłać i potwierdź. Domena zwykle działa po kilku minutach do kilku godzin.

### 3.3 Zaraz po zakupie (ważne)

W Panelu klienta: **Web Cloud → Nazwy domen → [Twoja domena]**:
- **Włącz automatyczne odnawianie** i podepnij kartę albo inną metodę płatności. Wygaśnięcie domeny oznacza, że nie działa ani strona, ani poczta, a w najgorszym razie ktoś przejmie nazwę.
- Sprawdź, czy **abonent = tata**.

---

## 4. Dostęp dla Ciebie (bez znajomości hasła taty)

OVH ma **kontakty usługi**: abonent (właściciel), administrator, technik i księgowy.

1. Załóż **swoje własne konto OVH** (Twoje dane) i zapisz swój identyfikator konta (NIC handle).
2. Tata loguje się na swoje konto: **Zarządzanie kontaktami** (w menu konta), wybiera domenę i zmienia **kontakt techniczny** na Twój identyfikator.
3. Obaj potwierdzacie zmianę (przychodzi mail). Zmiana działa po kilku minutach.
4. Od teraz możesz z własnego konta edytować DNS i pocztę, a własność zostaje przy tacie.

> Prostsza, ale gorsza alternatywa: logujesz się na konto taty, a kod 2FA przychodzi na jego telefon. Działa, ale przy każdej zmianie musisz do niego dzwonić.

---

## 5. Poczta `kontakt@domena.pl`

### 5.1 Utworzenie skrzynki

1. **Web Cloud → Zimbra Mail** (albo „E-mail”). Jeśli skrzynka nie przyszła z domeną, zamów **Zimbra Starter**.
2. Utwórz konto. Propozycja: **jedna skrzynka** `kontakt@domena.pl` albo `klaudiusz@domena.pl`.
3. Jeśli panel na to pozwala, dodaj **aliasy** (inne adresy trafiające do tej samej skrzynki): `mediacje@domena.pl` i `technika@domena.pl`. Na wizytówkach mediacji i techniki mogą być różne adresy, a tata czyta wszystko w jednym miejscu.

### 5.2 Czytanie poczty

- W przeglądarce: webmail Zimbra (link jest w panelu OVH).
- Na telefonie: dodaj konto w aplikacji pocztowej (np. Gmail albo poczta systemowa) jako **IMAP**. Dane serwerów (IMAP, SMTP, porty) znajdziesz w panelu przy skrzynce albo w dokumentacji Zimbry w OVH.

### 5.3 Zabezpieczenia, żeby maile nie trafiały do spamu

Gdy domena i poczta są w OVH, większość ustawia się sama. Sprawdź w **Web Cloud → Strefy DNS → [domena]**:

| Rekord | Co sprawdzić | Co zrobić |
|---|---|---|
| **MX** | wskazują na serwery OVH | nic, OVH ustawia je sam |
| **SPF** (TXT) | jest rekord zaczynający się od `v=spf1 include:mx.ovh.com` | jeśli go nie ma, dodaj według dokumentacji OVH |
| **DKIM** | podpis cyfrowy maili | **Web Cloud → Zimbra Mail → zakładka Domena → przycisk DKIM → Włącz** |
| **DMARC** (TXT) | zasada „co zrobić z podrobionymi mailami” | dodaj ręcznie, patrz niżej |

**Rekord DMARC:** dodaj rekord typu **TXT**.
- Subdomena: `_dmarc`
- Wartość: `v=DMARC1; p=none; rua=mailto:kontakt@domena.pl`

Po miesiącu bez problemów zmień `p=none` na `p=quarantine`.

**Test:** wejdź na **mail-tester.com**, wyślij maila z nowej skrzynki na podany tam adres i sprawdź wynik. Cel to 9–10/10.

---

## 6. GitHub: jak strona trafia do internetu

### 6.1 Jak to wygląda na co dzień

1. Zmieniasz tekst w pliku (np. `mediacje.md`) w VS Code.
2. Robisz **commit** i **push** (w VS Code: panel *Source Control* → opis zmiany → *Commit* → *Sync/Push*).
3. GitHub Actions sam buduje stronę (ok. 1–2 minuty) i ją publikuje.
4. Odświeżasz `domena.pl` i zmiana jest widoczna.

Nie potrzebujesz FTP ani logowania na żaden serwer. **Jeśli budowanie się nie uda (czerwony krzyżyk w zakładce Actions), w sieci zostaje poprzednia działająca wersja.** Niczego nie zepsujesz na żywo.

Drobną zmianę zrobisz nawet z telefonu: github.com → repozytorium → plik → ikona ołówka → *Commit changes*.

### 6.2 Zakładanie (raz)

1. **Konto GitHub** (Twoje). Włącz **2FA**.
2. **Repozytorium:** np. `strona-wozniak`, **publiczne**. GitHub Pages za darmo działa tylko z publicznymi repozytoriami.
   > Kod i teksty strony są wtedy widoczne dla każdego. To normalne, bo to te same treści co na stronie. **Nigdy nie wrzucaj tam prywatnych rzeczy**: skanów certyfikatów, folderu `Prototypy`, haseł, notatek rodzinnych. Dlatego repozytorium strony to **tylko folder `strona/`**, a nie cały folder rodzinny. Pozostałe foldery (`research/`, `wizytówka/`, `Prototypy/`) mają własne lokalne repozytoria i nie trafiają na GitHuba.
3. **Projekt Astro jest gotowy** w tym folderze, razem z plikiem `.github/workflows/deploy.yml`. To instrukcja dla GitHub Actions: „zbuduj stronę i opublikuj na Pages”, zgodna z dokumentacją Astro z grudnia 2026. Jak uruchomić podgląd lokalnie: [README.md](README.md).
   Wysłanie repozytorium na GitHuba (raz): na github.com utwórz **puste** repozytorium (bez README), a potem w folderze `strona/`:
   ```bash
   git remote add origin https://github.com/TWÓJLOGIN/NAZWA-REPO.git
   git push -u origin main
   ```
4. W repozytorium na GitHubie: **Settings → Pages → Source: GitHub Actions**.

### 6.3 Weryfikacja domeny na GitHubie (zabezpieczenie)

Weryfikacja chroni przed sytuacją, w której ktoś obcy podepnie Twoją domenę pod swoją stronę.

1. GitHub: kliknij **swój awatar → Settings → Pages → Add a domain**, wpisz `domena.pl`.
2. GitHub pokaże rekord **TXT** do dodania, np. nazwa `_github-pages-challenge-TWÓJLOGIN` i wartość w postaci długiego ciągu znaków.
3. W OVH: **Web Cloud → Strefy DNS → [domena] → Dodaj rekord → TXT**. Wpisz subdomenę i wartość dokładnie tak, jak podał GitHub.
4. Wróć na GitHub i kliknij **Verify**. Jeśli od razu nie przejdzie, odczekaj kilkanaście minut.

---

## 7. Podpięcie domeny do strony (DNS w OVH)

**Web Cloud → Strefy DNS → [domena]**

**Krok A: usuń stare wpisy strony.** OVH mógł ustawić domyślne rekordy **A** (i **AAAA**) dla domeny głównej (puste pole subdomeny) oraz dla `www`, wskazujące na swoją stronę parkingową. Usuń je.

> ⚠️ **Nie ruszaj** rekordów **MX** ani **TXT** z `v=spf1`, DKIM i DMARC ani rekordów związanych z pocztą (np. `autoconfig`, `autodiscover`). Inaczej przestanie działać poczta.

**Krok B: dodaj rekordy GitHub Pages:**

| Typ | Subdomena | Wartość (cel) |
|---|---|---|
| A | *(puste)* | `185.199.108.153` |
| A | *(puste)* | `185.199.109.153` |
| A | *(puste)* | `185.199.110.153` |
| A | *(puste)* | `185.199.111.153` |
| CNAME | `www` | `TWÓJLOGIN.github.io.` |

Opcjonalnie dodaj adresy IPv6: cztery rekordy **AAAA** z wartościami `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` i `2606:50c0:8003::153`.

> W trybie tekstowym strefy DNS cel CNAME musi kończyć się **kropką** (`login.github.io.`). W formularzu OVH zwykle dodaje ją sam.

**Krok C: na GitHubie:** repozytorium → **Settings → Pages → Custom domain** → wpisz `domena.pl` → **Save**. GitHub sprawdzi DNS. Wersja z `www` będzie automatycznie przekierowywać na adres bez `www`.

**Krok D:** gdy GitHub wystawi certyfikat (od kilkunastu minut do kilku godzin), zaznacz **Enforce HTTPS**.

**Sprawdzenie z terminala:**
```bash
dig domena.pl +short        # powinny wyjść 4 adresy 185.199.10x.153
dig www.domena.pl +short    # powinno wyjść login.github.io i te same adresy
dig domena.pl MX +short     # powinny wyjść serwery OVH (poczta)
```

---

## 8. Zasady i checklista

- [ ] Abonent domeny = tata lub jego firma
- [ ] Automatyczne odnawianie domeny włączone, karta podpięta
- [ ] 2FA na koncie OVH taty, Twoim koncie OVH i na GitHubie
- [ ] Ty jako kontakt techniczny domeny
- [ ] Poczta: SPF jest, DKIM włączony, DMARC dodany, mail-tester ≥ 9/10
- [ ] Domena zweryfikowana na GitHubie (rekord TXT)
- [ ] Włączone „Enforce HTTPS”
- [ ] W repozytorium tylko kod i teksty strony, nic prywatnego
- [ ] Hasła w menedżerze haseł, a tata wie, gdzie są jego

**Czego nie robić:**
- **Nie przenoś DNS-ów do innej firmy** (np. Cloudflare), dopóki nie wiesz, jak przenieść rekordy poczty, bo inaczej poczta przestanie działać.
- **Nie używaj opcji „przekierowanie” w OVH** do wskazania strony. Używaj rekordów A i CNAME.
- **Nie kupuj hostingu WWW w OVH**, jeśli strona stoi na GitHubie. To byłyby wyrzucone pieniądze.

---

## 9. Co jeśli…

| Objaw | Co sprawdzić |
|---|---|
| Strona nie działa godzinę po zmianie DNS | propagacja trwa do 48 h. Sprawdź `dig` z punktu 7. Czy zostały stare rekordy A z OVH? |
| GitHub: „DNS check unsuccessful” | literówka w rekordach. W strefie nie może być **jednocześnie** CNAME i TXT dla `www`. |
| Przeglądarka ostrzega przed niebezpieczną stroną | certyfikat jeszcze się wystawia. Odczekaj i włącz „Enforce HTTPS”. |
| Maile od taty lądują w spamie | DKIM i DMARC, test na mail-tester.com |
| Poczta przestała działać po zmianie DNS | usunięty lub zmieniony rekord MX. Przywróć rekordy MX OVH (dokumentacja w źródłach). |
| Czerwony krzyżyk w zakładce Actions | kliknij w niego i przeczytaj błąd. Stara wersja strony dalej działa. |

---

## 10. Na przyszłość

- **Regulamin GitHub Pages** zabrania używania go do stron, których głównym celem jest sprzedaż (sklep, płatności) albo SaaS. Strona-wizytówka firmy się mieści. Gdyby kiedyś doszedł sklep albo system rezerwacji, przenosimy stronę (np. na Cloudflare Pages).
- **Druga domena** (np. krótka nazwa dla mediacji): kupujesz w OVH tak samo i ustawiamy przekierowanie na `domena.pl/mediacje/`.
- **Wygodna edycja bez kodu:** jeśli edycja plików Markdown okaże się uciążliwa, można dołożyć darmowy panel edycji działający na repozytorium (np. Pages CMS). Na start nie jest potrzebny.

---

## Źródła

- [OVHcloud: modyfikacja strefy DNS](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-edit)
- [OVHcloud: rekord A](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-a-record-creation) · [rekord CNAME](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-cname-record-creation) · [rekord MX](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-mx)
- [OVHcloud: DKIM](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-dkim) · [DMARC](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/dns-zone-dmarc)
- [OVHcloud: zarządzanie kontaktami usług](https://docs.ovhcloud.com/pl/guides/account-and-service-management/account-information/managing-contacts)
- [OVHcloud: zmiana abonenta domeny](https://docs.ovhcloud.com/pl/guides/web-cloud/domains/trade-domain)
- [OVHcloud: poczta Zimbra](https://www.ovhcloud.com/pl/emails/)
- [Hostgrade: porównanie cen odnowienia domen .pl](https://hostgrade.pl/baza-wiedzy/koszty-odnowienia-domen-porownanie/)
- [GitHub: własna domena dla GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub: limity i zasady GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Astro: wdrożenie na GitHub Pages](https://docs.astro.build/en/guides/deploy/github)
