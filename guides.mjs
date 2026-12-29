/**
 * Dedicated Hungarian topic-cluster guides for high-intent searches
 * (villany átírás, gáz átírás, víz átírás, szemétszállítás/MOHU, dokumentumok).
 * Never name or link paid intermediary sites.
 */
export const huGuides = [
  {
    slug: "villany-atiras",
    navTitle: "Villany átírás",
    shortDesc: "Áram / villanyóra átírása 0 Ft-ért az e-bejelentőn vagy az MVM Next felületén.",
    seo: {
      title: "Villany átírás ingyen (0 Ft) – MVM Next és e-bejelentő",
      description:
        "Villanyóra átírása 0 Ft ingatlanvásárlás, bérbeadás vagy öröklés esetén az e-bejelento.gov.hu oldalon vagy az MVM Next-nél. 15 napos határidő és dokumentumok.",
    },
    badge: "0 Ft · Áram / villanyóra átírás",
    h1: "Villany átírás ingyen (0 Ft) — hivatalos útmutató",
    lead: "A lakossági áramszerződés (villanyóra) átírása teljesen ingyenes. Elintézheted online az állami e-bejelento.gov.hu portálon, közvetlenül az MVM Next-nél, vagy személyesen bármelyik kormányablakban.",
    primaryLinkKey: "eBejelento",
    primaryCta: "Villany átírása az e-bejelento.gov.hu-n",
    secondaryLinkKey: "mvmNext",
    secondaryCta: "MVM Next hivatalos oldal",
    detailsHeading: "Mire figyelj a villanyóra átírásánál?",
    details: [
      {
        title: "Határidő: 15 nap",
        body: "A birtokbaadástól számított 15 napon belül érdemes bejelenteni a felhasználóváltást, hogy a végszámla és az új szerződés pontos óraállással készüljön el.",
      },
      {
        title: "Fotózd le a villanyórát",
        body: "Készíts éles, dátumozott fotót a mérőről úgy, hogy a gyári szám és az aktuális óraállás (nappali és vezérelt / „éjszakai” mérő esetén mindkettő) jól látszódjon.",
      },
      {
        title: "Közvetlenül az MVM-nél is 0 Ft",
        body: "Ha az e-bejelentőben valamilyen azonosító hiányzik vagy elakad, az MVM Next online ügyfélszolgálatán vagy e-mailben (ugyfelszolgalat@mvm.hu) benyújtott átadás-átvételi nyilatkozattal is díjmentesen intézhető.",
      },
      {
        title: "Ne fizess közvetítőnek",
        body: "Sem az e-bejelento.gov.hu, sem az MVM Next, sem a kormányablak nem kér bankkártyát vagy ügyintézési díjat a villanyóra átírásáért.",
      },
    ],
    stepsHeading: "Villany átírás 3 ingyenes lépésben",
    steps: [
      {
        title: "Írjátok alá az átadás-átvételi jegyzőkönyvet",
        body: "Rögzítsétek a birtokbaadás dátumát, a villanyóra gyári számát, a mérőállást, és írja alá az átadó (régi felhasználó) és az átvevő (új felhasználó) is.",
      },
      {
        title: "Készítsd elő az adatokat",
        body: "Legyen nálad egy korábbi villanyszámla (felhasználási hely / POD azonosító), személyi okmány és a jogcímet igazoló irat (adásvételi, tulajdoni lap, bérleti szerződés vagy hagyatéki végzés).",
      },
      {
        title: "Küldd be ingyen online vagy személyesen",
        body: "Indítsd el a felhasználóváltást az e-bejelento.gov.hu-n Ügyfélkapu+ / DÁP belépéssel, vagy közvetlenül az MVM Next felületén. A visszaigazolás után a Díjnet fiókban (dijnet.hu) is érdemes beállítani az új számlákat.",
      },
    ],
    faqs: [
      {
        q: "Mennyibe kerül a villanyóra átírása?",
        a: "A lakossági villanyóra átírása 0 Ft az e-bejelento.gov.hu oldalon, az MVM Next-nél és a kormányablakban is.",
      },
      {
        q: "Kell-e az előző tulajdonos aláírása a villany átírásához?",
        a: "Alapesetben az átadó és az átvevő közösen írja alá az átadás-átvételi nyilatkozatot. Ha az előző felhasználó nem elérhető (pl. öröklés vagy különleges élethelyzet), a tulajdonjogot igazoló iratokkal (pl. tulajdoni lap, hagyatéki végzés) közvetlenül a szolgáltatónál vagy az e-bejelentőn is elindítható az eljárás.",
      },
      {
        q: "Albérletnél is át lehet írni a villanyt ingyen?",
        a: "Igen, bérleti szerződéssel és a tulajdonos hozzájáruló nyilatkozatával a bérlő nevére történő átírás is teljesen díjmentes.",
      },
    ],
  },

  {
    slug: "gaz-atiras",
    navTitle: "Gáz átírás",
    shortDesc: "Gázóra és gázszerződés átírása 0 Ft-ért az e-bejelentőn vagy az MVM Next-nél.",
    seo: {
      title: "Gáz átírás ingyen (0 Ft) – MVM Next és e-bejelentő",
      description:
        "Gázóra átírása teljesen ingyenes (0 Ft) az e-bejelento.gov.hu oldalon, az MVM Next-nél vagy a kormányablakban. Lépések, mérőállás és 15 napos határidő.",
    },
    badge: "0 Ft · Földgáz / gázóra átírás",
    h1: "Gáz átírás ingyen (0 Ft) — hivatalos útmutató",
    lead: "A földgáz-szolgáltatás (gázóra) felhasználóváltása Magyarországon 0 Ft. Egyetlen helyen elintézheted a hivatalos e-bejelento.gov.hu portálon, közvetlenül az MVM Next-nél, vagy személyesen a kormányablakban.",
    primaryLinkKey: "eBejelento",
    primaryCta: "Gáz átírása az e-bejelento.gov.hu-n",
    secondaryLinkKey: "mvmNext",
    secondaryCta: "MVM Next hivatalos oldal",
    detailsHeading: "Mire figyelj a gázóra átírásánál?",
    details: [
      {
        title: "Mérőállás fotóval a birtokbaadáskor",
        body: "A gázóráról (a fekete egész számokról és a gyári számról) mindig készíts fotót a kulcsátadáskor, és írjátok bele a birtokbaadási jegyzőkönyvbe.",
      },
      {
        title: "Kell a korábbi számla azonosítója",
        body: "A felhasználási hely azonosító (POD) és a mérő gyári száma szerepel az előző gázszámlán — ezzel percek alatt kitölthető a bejelentés.",
      },
      {
        title: "15 napos bejelentési határidő",
        body: "A tulajdonos- vagy bérlőváltást a birtokbaadástól számított 15 napon belül érdemes beküldeni az e-bejelentőn vagy az MVM Next felületén.",
      },
      {
        title: "Átalány vagy diktálás beállítása",
        body: "Az új szerződés létrejötte után az MVM Next ügyfélszolgálatán és a Díjneten (dijnet.hu) kényelmesen beállíthatod a havi diktálást vagy az e-számlát.",
      },
    ],
    stepsHeading: "Gáz átírás 3 ingyenes lépésben",
    steps: [
      {
        title: "Rögzítsétek a gázóra állását",
        body: "Írjátok be a birtokbaadási jegyzőkönyvbe a gázóra gyári számát és pontos állását, mindkét fél aláírásával és fotóval igazolva.",
      },
      {
        title: "Készítsd elő az iratokat",
        body: "Előző gázszámla (vagy azonosítók), személyi igazolvány / lakcímkártya, valamint adásvételi, bérleti vagy öröklési dokumentum.",
      },
      {
        title: "Küldd be 0 Ft-ért",
        body: "Lépj be az e-bejelento.gov.hu oldalra Ügyfélkapu+ vagy DÁP segítségével (vagy küldd be közvetlenül az MVM Next online felületén / e-mailben). Soha ne fizess érte közvetítő oldalnak.",
      },
    ],
    faqs: [
      {
        q: "Mennyibe kerül a gázóra átírása?",
        a: "A lakossági gázóra átírása 0 Ft az e-bejelento.gov.hu oldalon, az MVM Next-nél és a kormányablakban is.",
      },
      {
        q: "Elég egyetlen bejelentés a villanyhoz és a gázhoz?",
        a: "Igen, az e-bejelento.gov.hu portálon egyszerre választhatod ki a villany-, gáz-, víz- és távhőszolgáltatókat, így egyetlen beküldéssel elindulhat az összes átírás.",
      },
      {
        q: "Mi van, ha a gázóra jelenleg le van zárva vagy ki van kötve?",
        a: "Visszakapcsolás vagy új mérő felszerelése külön műszaki ügyintézést igényelhet a területi gázelosztónál — a sima felhasználóváltás (átírás) azonban díjmentes.",
      },
    ],
  },

  {
    slug: "viz-atiras",
    navTitle: "Víz átírás",
    shortDesc: "Víz- és csatornadíj (Vízművek) átírása 0 Ft-ért online vagy személyesen.",
    seo: {
      title: "Víz átírás ingyen (0 Ft) – Vízművek és e-bejelentő",
      description:
        "Vízóra és csatornaszolgáltatás átírása 0 Ft az e-bejelento.gov.hu oldalon vagy közvetlenül a helyi Vízműveknél (pl. Fővárosi Vízművek). Mellékvízmérő tippek.",
    },
    badge: "0 Ft · Víz- és csatornaszolgáltatás",
    h1: "Víz átírás ingyen (0 Ft) — hivatalos útmutató",
    lead: "A lakossági víz- és csatornaszolgáltatás átírása teljesen ingyenes. A csatlakozott vízműveknél elintézheted az e-bejelento.gov.hu oldalon, közvetlenül a területi vízműnél (Budapesten a Fővárosi Vízműveknél), vagy a kormányablakban.",
    primaryLinkKey: "eBejelento",
    primaryCta: "Víz átírása az e-bejelento.gov.hu-n",
    secondaryLinkKey: "vizmuvek",
    secondaryCta: "Fővárosi Vízművek (vizmuvek.hu)",
    detailsHeading: "Mire figyelj a vízóra átírásánál?",
    details: [
      {
        title: "Főmérő vs. társasházi mellékvízmérő",
        body: "Társasházi lakásnál nézd meg, hogy közvetlenül a Vízművekkel van-e mellékvízmérő-szerződés (ekkor náluk / e-bejelentőn kell átírni), vagy a közös képviselet felé történik az elszámolás.",
      },
      {
        title: "Hideg- és melegvíz-óra külön is lehet",
        body: "Minden egyes vízóra gyári számát és óraállását (a fekete egész számjegyeket) fotózd le és rögzítsd a birtokbaadási jegyzőkönyvben.",
      },
      {
        title: "Ellenőrizd a hitelesítés lejáratát",
        body: "Vásárláskor érdemes ránézni a mellékvízmérők hitelesítési évére (általában 8 év), mert lejárt óránál a szolgáltató csak új hitelesítés/csere után köt új mellékszolgáltatási szerződést.",
      },
      {
        title: "15 napos határidő, 0 Ft díj",
        body: "A felhasználóváltást 15 napon belül kell bejelenteni; sem az e-bejelento.gov.hu, sem a vízművek (pl. Fővárosi Vízművek, DMRV, DRV) nem kér ügyintézési díjat az átírásért.",
      },
    ],
    stepsHeading: "Víz átírás 3 ingyenes lépésben",
    steps: [
      {
        title: "Fotózd le az összes vízórát",
        body: "Rögzítsd a birtokbaadási jegyzőkönyvben minden vízmérő gyári számát és állását, az átadó és az átvevő aláírásával.",
      },
      {
        title: "Ellenőrizd a területi szolgáltatót",
        body: "Az előző vízszámláról olvasd le a pontos szolgáltatót (pl. Fővárosi Vízművek, DMRV, DRV, ÉRV stb.) és a felhasználási hely / ügyfélazonosítót.",
      },
      {
        title: "Add be ingyenesen online",
        body: "Küldd be a kérelmet az e-bejelento.gov.hu portálon, vagy ha ott nem találod a helyi vízművet, közvetlenül a vízmű saját online ügyfélszolgálatán.",
      },
    ],
    faqs: [
      {
        q: "Mennyibe kerül a vízóra átírása?",
        a: "A víz- és csatornaszolgáltatás átírása 0 Ft az e-bejelento.gov.hu oldalon, a vízművek saját felületén és a kormányablakban is.",
      },
      {
        q: "Mi van, ha a csatornadíjat külön cég számlázza?",
        a: "Sok településen a víz és a csatorna egy számlán szerepel (vagy a vízmű továbbítja az adatot), de ha külön csatornaszolgáltatód van (pl. FCSM), érdemes ellenőrizni a korábbi számlákon, hogy külön bejelentés szükséges-e — az is ingyenes.",
      },
      {
        q: "Közös képviselőnek is szólni kell társasházban?",
        a: "Igen, a közös költség és az esetleges házközponti víz/fűtés elszámolás miatt a közös képviselő felé is jelezd a tulajdonosváltást.",
      },
    ],
  },

  {
    slug: "hulladekszallitas-atiras",
    navTitle: "Szemétszállítás (MOHU)",
    shortDesc: "Hulladékszállítás átírása 0 Ft-ért a MOHU / területi szolgáltató rendszerében.",
    seo: {
      title: "Szemétszállítás (MOHU) átírás ingyen (0 Ft) – Útmutató",
      description:
        "A hulladékszállítás (szemétszállítás) átírása is ingyenes (0 Ft) a MOHU vagy a területi közszolgáltató rendszerében. Ne fizess közvetítő oldalnak.",
    },
    badge: "0 Ft · Hulladékszállítás / MOHU",
    h1: "Szemétszállítás (MOHU) átírása ingyen (0 Ft)",
    lead: "A hulladékszállítás felhasználóváltása szintén teljesen díjmentes. Mivel ezt sok esetben nem az e-bejelentőn, hanem külön a MOHU vagy a területi szolgáltató felületén kell bejelenteni, gyakran elfelejtődik — pedig saját kezűleg 0 Ft.",
    primaryLinkKey: "mohu",
    primaryCta: "MOHU hivatalos oldal megnyitása",
    secondaryLinkKey: "eBejelento",
    secondaryCta: "Többi közmű: e-bejelento.gov.hu",
    detailsHeading: "Fontos tudnivalók a szemétszállítás átírásáról",
    details: [
      {
        title: "Általában külön kell bejelenteni",
        body: "Míg a villany, gáz, víz és távhő legtöbbször együtt intézhető az e-bejelento.gov.hu-n, a hulladékszállítást jellemzően közvetlenül a MOHU vagy a helyi alvállalkozó/területi szolgáltató ügyfélszolgálatán kell rögzíteni.",
      },
      {
        title: "Teljesen ingyenes (0 Ft)",
        body: "A tulajdonos- vagy használóváltás bejelentéséért sem a MOHU, sem a területi szolgáltató nem kér díjat — felesleges fizetős közvetítő oldalnak fizetni érte.",
      },
      {
        title: "Társasház vs. családi ház",
        body: "Társasházaknál gyakran maga a társasház a szerződő fél (a közös költség része a szemétdíj). Családi háznál viszont a tulajdonos/használó nevére szól a szerződés.",
      },
      {
        title: "Határidő: 15 nap",
        body: "A változást a birtokbaadástól számított 15 napon belül érdemes bejelenteni az adásvételi szerződéssel / tulajdoni lappal vagy bérleti szerződéssel.",
      },
    ],
    stepsHeading: "Szemétszállítás átírás 3 ingyenes lépésben",
    steps: [
      {
        title: "Nézd meg a korábbi szemétdíjszámlát",
        body: "Ellenőrizd, ki állította ki a legutóbbi számlát (MOHU / területi szolgáltató), és keresd ki a vevő- vagy szerződésazonosítót.",
      },
      {
        title: "Készítsd elő a jogcímet igazoló iratot",
        body: "Általában az adásvételi szerződés / birtokbaadási jegyzőkönyv (vagy tulajdoni lap, bérleti szerződés, hagyatéki végzés) és személyi adatok kellenek.",
      },
      {
        title: "Küldd be díjmentesen a szolgáltatónak",
        body: "Lépj a mohu.hu oldalra (vagy a helyi hulladékszolgáltató ügyfélszolgálatára), és add le az adatváltozás / felhasználóváltás bejelentést 0 Ft-ért.",
      },
    ],
    faqs: [
      {
        q: "Át lehet írni a szemétszállítást az e-bejelento.gov.hu oldalon?",
        a: "Ha a helyi hulladékkezelő csatlakozott a rendszerhez, megjelenhet az e-bejelentőben is, de a legtöbb esetben külön, közvetlenül a MOHU / területi szolgáltató felületén kell bejelenteni — mindkét út ingyenes.",
      },
      {
        q: "Mennyibe kerül a MOHU-nál a névátírás?",
        a: "0 Ft. Az ügyintézés teljesen díjmentes.",
      },
      {
        q: "Társasházi lakásnál is be kell jelenteni a szemétszállítást?",
        a: "Ha a szemétdíjat a társasház fizeti a közös költségből, külön MOHU-átírásra nincs szükség; csak akkor, ha a lakásra külön, egyéni számla érkezik.",
      },
    ],
  },

  {
    slug: "szukseges-dokumentumok",
    navTitle: "Szükséges dokumentumok",
    shortDesc: "Teljes lista: milyen papírok kellenek a közműátíráshoz adásvétel, bérlet vagy öröklés esetén?",
    seo: {
      title: "Közműátírás szükséges dokumentumok és határidő (2026)",
      description:
        "Milyen iratok kellenek az ingyenes közműátíráshoz adásvétel, bérbeadás vagy öröklés esetén? Birtokbaadási jegyzőkönyv, óraállások, 15 napos határidő.",
    },
    badge: "Ellenőrzőlista · 15 napos határidő",
    h1: "Közműátírás szükséges dokumentumok — teljes ellenőrzőlista",
    lead: "Mielőtt elindítod az ingyenes átírást az e-bejelento.gov.hu oldalon vagy a kormányablakban, gyűjtsd össze az alábbi iratokat — így 10–15 perc alatt, 0 Ft-ból végezhetsz az összes közművel.",
    primaryLinkKey: "eBejelento",
    primaryCta: "Indítás az e-bejelento.gov.hu-n",
    secondaryLinkKey: "kormanyablak",
    secondaryCta: "Kormányablak keresése",
    detailsHeading: "Milyen dokumentumokra lesz szükséged?",
    details: [
      {
        title: "1. Birtokbaadási / átadás-átvételi jegyzőkönyv",
        body: "Tartalmazza a pontos dátumot, az összes mérőóra (villany, gáz, víz, távhő) gyári számát és óraállását, mindkét fél aláírását — plusz készíts fotót minden óráról!",
      },
      {
        title: "2. Korábbi közműszámlák vagy azonosítók",
        body: "A régi számlákon szerepel a felhasználási hely azonosító (POD), a szerződés- és ügyfélszám, amivel gyorsan beazonosítható az ingatlan.",
      },
      {
        title: "3. Személyes okmányok és belépés",
        body: "Személyi igazolvány / jogosítvány / útlevél és lakcímkártya; online ügyintézéshez Ügyfélkapu+ vagy DÁP hozzáférés.",
      },
      {
        title: "4. Jogcímet igazoló irat (helyzettől függően)",
        body: "Adásvételnél: adásvételi szerződés vagy tulajdoni lap. Bérletnél: bérleti szerződés + tulajdonosi hozzájáruló nyilatkozat. Öröklésnél: jogerős hagyatéki végzés / halotti anyakönyvi kivonat.",
      },
    ],
    stepsHeading: "Határidő és teendők sorrendben",
    steps: [
      {
        title: "Birtokbaadáskor (0. nap)",
        body: "Fotózzátok le az összes órát (gyári szám + állás), és írjátok alá közösen a birtokbaadási jegyzőkönyvet. Kérd el az eladótól az utolsó számlák fotóját is.",
      },
      {
        title: "15 napon belül",
        body: "Add be ingyenesen a felhasználóváltást az e-bejelento.gov.hu oldalon (vagy személyesen a kormányablakban), és külön jelentsd be a szemétszállítást (MOHU), ha szükséges.",
      },
      {
        title: "Visszaigazolás után",
        body: "Ha megérkeztek az új ügyfélazonosítók, regisztráld a számlákat a Díjneten (dijnet.hu) vagy a szolgáltatók alkalmazásában, és az előző tulajdonos törölje a régi ingatlant a saját fiókjából.",
      },
    ],
    faqs: [
      {
        q: "Mennyi a közműátírás határideje?",
        a: "A legtöbb közüzemi szolgáltatónál a birtokbaadástól számított 15 napon belül kell bejelenteni a felhasználóváltást.",
      },
      {
        q: "Mi történik, ha lekésem a 15 napos határidőt?",
        a: "A bejelentést utólag is be kell nyújtani (továbbra is ingyenes az átírás), de a késedelem miatt a régi tulajdonos nevére érkezhetnek még számlák, illetve a szolgáltatók üzletszabályzata késedelmi/kötbér feltételeket tartalmazhat — ezért érdemes mielőbb pótolni.",
      },
      {
        q: "Elég telefonnal lefotózni a dokumentumokat az e-bejelentőhöz?",
        a: "Igen, az e-bejelento.gov.hu elfogadja a jól olvasható, éles fotókat vagy PDF szkenneket.",
      },
    ],
  },
];
