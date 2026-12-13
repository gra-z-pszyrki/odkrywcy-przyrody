// Cała treść gry jest tutaj. Żeby dodać grafikę, wrzuć plik do public/grafiki/
// i wpisz ścieżkę w polu `grafika`, np. grafika: "/grafiki/dab.svg".

export const NAZWA_GRY = "Odkrywcy Przyrody";

export const GRAFIKI = {
  menu: "/grafiki/las.svg",
  tlaLasu: {
    dzien: "/grafiki/las.svg",
    noc: "/grafiki/las-noca.svg",
  },
};

export const GRY = {
  smieci: {
    tytul: "Segregacja śmieci",
    opis: "Przeciągnij myszką każdy odpad do właściwego kosza. Gdy skończysz, śmieci znikną z lasu.",
  },
  liscie: {
    tytul: "Drzewa i liście",
    opis: "Dopasuj każdy liść do drzewa, z którego spadł.",
  },
  kret: {
    tytul: "Tunele kreta",
    opis: "Użyj strzałek i pomóż kretowi znaleźć drogę przez podziemne korytarze.",
  },
};

// x, y, szer, wys to procenty rozmiaru planszy (x, y = lewy górny róg).
// pora: "dzien" lub "noc" - bez tego pola obiekt widać zawsze.
export const OBIEKTY = [
  {
    id: "dab",
    nazwa: "Stary dąb",
    grafika: "/grafiki/drzewo.svg",
    x: 7, y: 12, szer: 25, wys: 70,
    gra: "liscie",
    ciekawostki: [
      "Dąb może żyć ponad 500 lat. Niektóre pamiętają czasy królów i rycerzy!",
      "Owoce dębu to żołędzie. Chętnie jedzą je dziki, wiewiórki i sójki.",
      "Sójka zakopuje żołędzie na zimę i o części z nich zapomina. Wyrastają z nich nowe dęby.",
    ],
  },
  {
    id: "smieci",
    nazwa: "Porzucone śmieci",
    grafika: "/grafiki/smieci.svg",
    x: 40, y: 75, szer: 17, wys: 18,
    gra: "smieci",
    ciekawostki: [
      "Plastikowa butelka może rozkładać się w lesie nawet kilkaset lat.",
      "Żółty pojemnik jest na plastik i metal, niebieski na papier, zielony na szkło, a brązowy na resztki jedzenia i roślin.",
      "Szkło można przetapiać na nowe butelki bez końca.",
    ],
  },
  {
    id: "kretowisko",
    nazwa: "Kretowisko",
    grafika: "/grafiki/nora.svg",
    x: 67, y: 75, szer: 16, wys: 15,
    gra: "kret",
    ciekawostki: [
      "Przednie łapy kreta działają jak dwie małe łopaty.",
      "Kret bardzo słabo widzi. W ciemnych tunelach pomagają mu węch i dotyk.",
      "Ulubiony przysmak kreta to dżdżownice.",
    ],
  },
  {
    id: "kamien",
    nazwa: "Kamień",
    grafika: "/grafiki/kamien.svg",
    x: 84, y: 80, szer: 11, wys: 13,
    // To, co pojawia się po podniesieniu kamienia.
    podSpodem: "Dżdżownica!",
    grafikaPodSpodem: "/grafiki/dzdzownica.svg",
    ciekawostki: [
      "Pod kamieniem mieszka dżdżownica. Lubi, gdy jest ciemno i wilgotno.",
      "Dżdżownica nie ma płuc. Oddycha przez skórę!",
      "Drążąc korytarze, dżdżownice spulchniają ziemię i pomagają roślinom rosnąć.",
    ],
  },
  {
    id: "muchomor",
    nazwa: "Muchomor",
    grafika: "/grafiki/muchomor.svg",
    x: 29, y: 71, szer: 8, wys: 14,
    ciekawostki: [
      "Muchomor czerwony jest trujący. Poznasz go po czerwonym kapeluszu w białe kropki.",
      "Nigdy nie jedz grzyba, którego nie sprawdził dorosły znający się na grzybach.",
      "To, co widzisz, to tylko część grzyba. Reszta, czyli grzybnia, rośnie pod ziemią.",
    ],
  },
  {
    id: "wiewiorka",
    nazwa: "Wiewiórka",
    grafika: "/grafiki/wiewiorka.svg",
    x: 74, y: 54, szer: 9, wys: 16,
    pora: "dzien",
    ciekawostki: [
      "Puszysty ogon pomaga wiewiórce utrzymać równowagę podczas skoków.",
      "Jesienią wiewiórka chowa orzechy i żołędzie, żeby mieć co jeść zimą.",
    ],
  },
  {
    id: "dzieciol",
    nazwa: "Dzięcioł",
    grafika: "/grafiki/dzieciol.svg",
    x: 13, y: 53, szer: 7, wys: 14,
    pora: "dzien",
    ciekawostki: [
      "Dzięcioł stuka dziobem w drzewo, żeby znaleźć owady ukryte pod korą.",
      "Ma bardzo długi, lepki język, którym wyciąga owady ze szczelin.",
    ],
  },
  {
    id: "sowa",
    nazwa: "Sowa",
    grafika: "/grafiki/sowa.svg",
    x: 20, y: 40, szer: 8, wys: 16,
    pora: "noc",
    ciekawostki: [
      "Sowa potrafi obrócić głowę prawie dookoła, ale nie całkiem.",
      "Dzięki miękkim piórom lata niemal bezszelestnie.",
    ],
  },
  {
    id: "jez",
    nazwa: "Jeż",
    grafika: "/grafiki/jez.svg",
    x: 53, y: 62, szer: 10, wys: 13,
    pora: "noc",
    ciekawostki: [
      "Jeż ma na grzbiecie kilka tysięcy kolców.",
      "Jeżom nie wolno dawać mleka, bo boli je po nim brzuch. Lepiej postawić miseczkę wody.",
    ],
  },
];
