# CappyTripKit – wycieczka bez papierologii

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyTripKit na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappytripkit/)

**Aplikacja: https://app.cappysoft.pl/CappyTripKit/**

Narzędzie dla nauczyciela. Zbiera w jednym miejscu zgody, wpłaty, koszty i dokumenty wycieczki, a na telefonie pomaga policzyć uczniów.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Wyjazd:** data, zbiórka, plan, opiekunowie, telefony i lista rzeczy z trzech gotowych szablonów.
- **Osoby:** kto jedzie, zgody, wpłaty i ulgi. Filtry pokazują, kto nie oddał zgody lub nie zapłacił.
- **Koszty:** cena dla ucznia z dopłatą, zapasem i zaokrągleniem, cena przy mniejszej liczbie osób oraz rozliczenie co do grosza po powrocie.
- **Druki:** informacja dla rodziców ze zgodą do odcięcia, lista osób, plan, karta dla opiekuna i tekst do e-dziennika.
- **W drodze:** lista obecności z dużymi polami. Stan zostaje po zamknięciu przeglądarki.

## Dane

Wszystko zostaje na urządzeniu nauczyciela. Na telefon wycieczkę przenosi się plikiem, najlepiej z hasłem. Uwagi o uczniach są drukowane tylko na karcie dla opiekuna.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyTripKit/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
