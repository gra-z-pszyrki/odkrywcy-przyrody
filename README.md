# Odkrywcy Przyrody

Gra przeglądarkowa dla uczniów szkoły podstawowej. Na planszy lasu będzie można odkrywać ciekawostki przyrodnicze i uruchamiać zadania.

## Uruchomienie na komputerze

1. Zainstaluj [Node.js w wersji LTS](https://nodejs.org/en/download).
2. Otwórz terminal w katalogu `odkrywcy-przyrody`, obok pliku `package.json`.
3. Uruchom poniższe polecenia. Pierwsze instaluje zależności, drugie włącza lokalny serwer.

   ```sh
   npm ci
   npm run dev
   ```

4. Otwórz [localhost:3000](http://localhost:3000) w przeglądarce. Aby zatrzymać serwer, wciśnij `Ctrl+C` w terminalu.

W PowerShellu, jeśli uruchamianie `npm` jest zablokowane przez ustawienia skryptów, wpisz `npm.cmd ci` i `npm.cmd run dev`.

## Grudzień 2026

Menu i robocza plansza lasu korzystają z ilustracji SVG. Strony segregacji śmieci, drzew i liści oraz tuneli kreta zapowiadają zadania. Na styczeń przewidziano działający ekran główny z klikaniem obiektów i ciekawostkami, a na luty rozpoczęcie segregacji śmieci.

## Grafiki i plansza

- Pliki ilustracji umieść w `public/grafiki/`.
- W `src/data/las.js` wpisz ich ścieżki od `/grafiki/`, np. `/grafiki/drzewo.svg`. W `GRAFIKI` są pola na ilustrację menu i oba tła lasu. Każdy element w `OBIEKTY` ma własne pole `grafika`.
- Plansza ma proporcje 16:9. Pola `x` i `y` określają położenie lewego górnego rogu elementu, a `szer` i `wys` jego rozmiar. Wszystkie wartości są procentami rozmiaru planszy.

## Współpraca na GitHubie

1. W [GitHub Desktop](https://desktop.github.com/) otwórz lokalny katalog przez **File → Add local repository**. Jeśli dopiero pobierasz projekt, wybierz **File → Clone repository** i podaj adres [repozytorium zespołu](https://github.com/gra-z-pszyrki/odkrywcy-przyrody).
2. Zsynchronizuj `main` przez **Fetch origin**, a jeśli pojawi się **Pull origin**, kliknij też ten przycisk. Przed rozpoczęciem dalszych zmian utwórz własną gałąź przez **Current branch → New branch**.
3. W **Changes** wpisz krótki opis zmian i kliknij **Commit to …**. Kliknij **Publish branch**, aby wysłać nową gałąź na GitHuba. Przy kolejnych commitach użyj **Push origin**.
4. Kliknij **Create Pull Request** i wybierz `main` jako gałąź docelową. Zespół może wtedy przejrzeć zmiany i je połączyć.

[Instrukcja pracy z gałęziami i zmianami](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop)
