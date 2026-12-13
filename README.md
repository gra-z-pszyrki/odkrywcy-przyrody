# Odkrywcy Przyrody

Robimy w czwórkę grę o lesie dla dzieci z podstawówki. Chcemy, żeby dzieci same szukały zwierząt na polanie. Na przykład za dnia na dębie można wypatrzyć dzięcioła, a kiedy przełączy się planszę na noc, na gałęzi siedzi sowa.

Na razie można wejść do lasu, poklikać w różne miejsca i poczytać ciekawostki. Warto też zajrzeć pod kamień w prawym dolnym rogu.

W menu są już opisy trzech minigier. Najpierw zajmiemy się sprzątaniem polany i segregowaniem śmieci. Później chcemy dodać dopasowywanie liści do drzew i labirynt, w którym trzeba będzie pomóc kretowi wrócić do domu.

## Jak odpalić grę u siebie?

Potrzebujesz [Node.js w wersji LTS](https://nodejs.org/en/download). Otwórz terminal w folderze z plikiem `package.json` i wpisz po kolei

```sh
npm ci
npm run dev
```

Otwórz [localhost:3000](http://localhost:3000). Przy kolejnym uruchomieniu wystarczy `npm run dev`. Serwer wyłączysz przez `Ctrl+C`.

Jeśli PowerShell blokuje skrypty, użyj `npm.cmd ci` i `npm.cmd run dev`.

## Gdzie co jest?

Grafiki trzymamy w `public/grafiki`, a ciekawostki i położenie obiektów w `src/data/las.js`. Jeśli chcesz np. przesunąć wiewiórkę w lewo, znajdź ją w tym pliku i zmniejsz wartość `x`. Pozycje i rozmiary podajemy w procentach, żeby zwierzęta trafiały w te same miejsca na różnych ekranach.

Menu jest w `src/app/page.js`. W folderze `src/components` są dwa główne pliki. `PlanszaLasu.js` odpowiada za to, co się dzieje po kliknięciu na polanie, a `Ksiazka.js` wyświetla ciekawostki i pozwala przewracać strony.
