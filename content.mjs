/**
 * Localized website content for each supported language.
 * Keys must be valid BCP 47 language codes.
 * Keep wording factual: do NOT name or link paid intermediary sites.
 */
export const content = {
  hu: {
    code: "hu",
    label: "HU",
    nativeName: "Magyar",
    locale: "hu_HU",
    skipLink: "Ugrás a tartalomhoz",
    brandName: "Közműátírás Ingyen",
    brandNote: "Független tájékoztató · Nem állami oldal",
    langSwitcherLabel: "Nyelv választása",

    seo: {
      title: "Közműátírás ingyen (0 Ft) – Hivatalos e-bejelento.gov.hu",
      description:
        "Villany, gáz, víz és távhő átírása 0 Ft a hivatalos e-bejelento.gov.hu oldalon vagy a kormányablakban. Kerüld el a fizetős közvetítőket.",
    },

    hero: {
      badge: "100% ingyenes · Hivatalos állami ügyintézés",
      title: "A közművek átírása ingyenes — ne fizess érte közvetítőnek",
      lead: "Ingatlanvásárlás, eladás, öröklés vagy bérbeadás esetén a villany-, gáz-, víz- és távhőszerződések átírását teljesen díjmentesen, egyetlen helyen elintézheted a hivatalos állami e-bejelentő felületen vagy személyesen bármelyik kormányablakban.",
      primaryCta: "Hivatalos e-bejelento.gov.hu megnyitása",
      secondaryCta: "Hogyan működik?",
      urlHintPrefix: "Ellenőrizd a címet:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "Miért fizetnek mégis sokan feleslegesen?",
      intro:
        "A Google-keresésekben gyakran jelennek meg olyan magánkézben lévő, fizetős közvetítő weboldalak, amelyek hasonló nevet vagy elrendezést használnak, és pénzért vállalják az ügyintézést.",
      warnTitle: "Fontos: figyelj a fizetős közvetítő oldalakra",
      warnBody:
        "Egyes nem hivatalos oldalak több tízezer forintot is elkérnek ugyanazért az átírásért, amelyet az állam 2022 óta teljesen ingyen biztosít. Sokan csak a fizetés vagy a számla után veszik észre, hogy nem a hivatalos állami portálon jártak. Szándékosan nem nevezünk meg és nem linkelünk ilyen oldalakat — ezen a lapon csak a valódi, ingyenes forrásokat találod.",
      officialTitle: "Hivatalos állami út",
      officialPrice: "0 Ft",
      officialPoints: [
        "A webcím .gov.hu végződésű (e-bejelento.gov.hu) vagy személyes kormányablak.",
        "Soha nem kér bankkártyát vagy ügyintézési díjat.",
        "Villany, gáz, víz és távhő átírása egyetlen felületen.",
        "Közvetlen, biztonságos ügyintézés Ügyfélkapu+ vagy DÁP segítségével.",
      ],
      paidTitle: "Fizetős közvetítő oldalak",
      paidPrice: "Akár 10 000+ Ft",
      paidPoints: [
        "Nem .gov.hu végződésű magánoldalak (gyakran .hu vagy .com).",
        "Űrlapkitöltési vagy közvetítői díjat számítanak fel.",
        "Gyakran fizetett hirdetésként jelennek meg a kereső tetején.",
        "Nem állnak kapcsolatban az állammal vagy a hatóságokkal.",
      ],
    },

    officialLinks: {
      heading: "Hivatalos, ingyenes oldalak",
      intro:
        "Kizárólag ezeket a hivatalos csatornákat használd a közművek díjmentes átírásához.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online átírás (ajánlott)",
          body: "Az állami e-bejelentő felületen egyszerre indíthatod el a villany, gáz, víz és távhő felhasználóváltását Ügyfélkapu+ vagy DÁP belépéssel.",
          cta: "Ugrás az e-bejelentőre",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Személyesen kormányablakban",
          body: "Ha nincs online hozzáférésed vagy személyes segítséget szeretnél, bármelyik kormányablakban ingyenesen elintézheted az átírást.",
          cta: "Kormányablak keresése",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Hulladékszállítás",
          body: "A hulladékszállítás átírását jellemzően külön, a területileg illetékes szolgáltatónál / MOHU-nál kell bejelenteni — ez is díjmentes.",
          cta: "MOHU oldal megnyitása",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Így írd át a közműveket ingyen 3 lépésben",
      intro: "A bejelentést általában a birtokbaadástól számított 15 napon belül érdemes megtenni.",
      items: [
        {
          title: "Készítsd elő az iratokat",
          body: "Szükséged lesz a birtokbaadási jegyzőkönyvre (mérőállásokkal), korábbi számlákra vagy mérőazonosítókra, személyi okmányokra és az adásvételi, bérleti vagy öröklési iratra.",
        },
        {
          title: "Ellenőrizd a webcímet",
          body: "Győződj meg róla, hogy a böngésződ címsorában valóban az e-bejelento.gov.hu szerepel — ha bankkártyát kér az oldal, zárd be.",
        },
        {
          title: "Küldd be díjmentesen",
          body: "Jelentkezz be, válaszd a felhasználóváltást, add meg az adatokat és töltsd fel a dokumentumokat. A hulladékszállítást szükség esetén külön jelentsd be.",
        },
      ],
    },

    tips: {
      heading: "Honnan tudod, hogy a valódi oldalon jársz?",
      intro: "Négy gyors ellenőrzés, amivel elkerülheted a felesleges kiadást:",
      items: [
        {
          title: "Nézd a .gov.hu végződést",
          body: "Ne dőlj be olyan címeknek, amelyek csak az URL közepén vagy végén tartalmazzák az „e-bejelento” szót.",
        },
        {
          title: "Soha nincs fizetési lépés",
          body: "A hivatalos közműátírás 0 Ft. Ha árat, csomagot vagy fizetési gombot látsz, az nem az ingyenes állami felület.",
        },
        {
          title: "Figyeld a „Szponzorált” jelzést",
          body: "A Google-találatok legfelső sorai gyakran fizetett hirdetések — mindig görgess le a valódi .gov.hu linkig.",
        },
        {
          title: "Már fizettél egy közvetítőnek?",
          body: "Kérhetsz tájékoztatást vagy elállást a cégtől, ha pedig megtévesztőnek érezted az oldalt, a fogyasztóvédelemhez (NKFH) fordulhatsz.",
        },
      ],
      nkfhLinkText: "Fogyasztóvédelem: nkfh.gov.hu",
    },

    faq: {
      heading: "Gyakori kérdések",
      items: [
        {
          q: "Mennyibe kerül a közművek átírása Magyarországon?",
          a: "A lakossági villany-, gáz-, víz-, távhő- és hulladékszállítási szerződések átírása teljesen ingyenes, ha a hivatalos e-bejelento.gov.hu oldalon, a kormányablakban vagy közvetlenül a szolgáltatónál intézed.",
        },
        {
          q: "Illegálisak a fizetős közműátíró oldalak?",
          a: "A hatóságok tájékoztatása szerint önmagában nem tiltott, ha egy magáncég pénzért elintéz egy egyébként ingyenes ügyet. Viszont ha a megjelenésével vagy nevével azt a benyomást kelti, hogy hivatalos állami szerv, az megtévesztő kereskedelmi gyakorlatnak minősülhet — emiatt a kormányhivatal több vizsgálatot és bírságot is kiszabott.",
        },
        {
          q: "Mely közműveket lehet átírni az e-bejelento.gov.hu oldalon?",
          a: "Elsősorban a csatlakozott villany-, gáz-, víz- és távhőszolgáltatóknál intézhető a felhasználóváltás egyetlen felületen. A hulladékszállítást jellemzően külön, a helyi szolgáltatónál vagy a MOHU rendszerében kell bejelenteni (szintén ingyenesen).",
        },
        {
          q: "Mi a teendő, ha már véletlenül fizettem egy közvetítő oldalnak?",
          a: "Őrizd meg a számlát és a visszaigazolásokat, vedd fel a kapcsolatot a céggel (ellenőrizd az elállási vagy visszatérítési feltételeket), és ha úgy érzed, megtévesztettek a hivatalos látszattal, bejelentést tehetsz a Nemzeti Kereskedelmi és Fogyasztóvédelmi Hatóságnál (nkfh.gov.hu).",
        },
        {
          q: "Közvetlenül a szolgáltatónál (pl. MVM) is ingyenes az átírás?",
          a: "Igen. Ha az e-bejelento.gov.hu nem listázza az adott szolgáltatót, vagy inkább közvetlenül intéznéd (pl. MVM Next villany/gáz, helyi vízmű, távhő), a szolgáltatók saját online felületén, e-mailben vagy ügyfélszolgálatán is teljesen ingyenes a felhasználóváltás.",
        },
        {
          q: "Ez a weboldal hivatalos állami oldal?",
          a: "Nem. Ez egy független, magánszemély által készített tájékoztató oldal, amelynek egyetlen célja, hogy segítsen megtalálni a valódi, ingyenes állami felületeket.",
        },
      ],
    },

    support: {
      badge: "100% opcionális · Önkéntes támogatás",
      heading: "Segíts, hogy ez az oldal maradjon elöl a Google-ben",
      body: "Ez az útmutató teljesen ingyenes, és a közműátíráshoz soha semmit nem kell fizetned. Ha az oldal megspórolt neked egy felesleges költséget, egy kis önkéntes hozzájárulással segíthetsz fedezni a tárhelyet, a fejlesztést és a Google-hirdetéseket, hogy mások is minket találjanak meg a fizetős közvetítők helyett.",
      cta: "Oldal támogatása",
      cardHint: "A Revolut bankkártyát, Apple Payt és Google Payt is elfogad — Revolut-fiók nélkül is.",
      micro: "Teljesen önkéntes · Külső támogatási oldalra visz",
    },

    footer: {
      disclaimer:
        "Fontos: Ez egy független tájékoztató weboldal. Nem állunk kapcsolatban Magyarország Kormányával, a Pest Vármegyei Kormányhivatallal, az e-bejelentővel vagy bármely közműszolgáltatóval. A hivatalos ügyintézéshez mindig a fenti hivatalos oldalakat használd.",
      sourceLabel: "Háttércikk (Telex):",
      sourceText: "Felmérés a fizetős közműátíró oldalakról",
      updatedLabel: "Utoljára frissítve:",
      updatedDate: "2026. december 29.",
    },
  },

  en: {
    code: "en",
    label: "EN",
    nativeName: "English",
    locale: "en_US",
    skipLink: "Skip to content",
    brandName: "Free Utility Transfer HU",
    brandNote: "Independent guide · Not a government site",
    langSwitcherLabel: "Choose language",

    seo: {
      title: "Free Utility Transfer in Hungary – e-bejelento.gov.hu",
      description:
        "Transfer electricity, gas, water, and heating in Hungary for 0 HUF on the official e-bejelento.gov.hu portal or at a Kormányablak. Avoid paid sites.",
    },

    hero: {
      badge: "100% Free · Official Hungarian Process",
      title: "Transferring utilities in Hungary is free — don't pay a middleman",
      lead: "Whether you bought, sold, inherited, or rented a home in Hungary, you can transfer electricity, gas, water, and district heating contracts completely free in one place via the official e-bejelento.gov.hu portal or in person at any Kormányablak.",
      primaryCta: "Open official e-bejelento.gov.hu",
      secondaryCta: "How it works",
      urlHintPrefix: "Check the address:",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "Why are people paying unnecessary fees?",
      intro:
        "When people search Google for utility transfers in Hungary, private paid intermediary websites often show up near the top using similar names or layouts.",
      warnTitle: "Watch out for paid third-party websites",
      warnBody:
        "Some unofficial sites charge tens of thousands of forints to handle paperwork that the Hungarian state has offered for free since 2022. Many residents only realize after paying that they were not on the official government portal. We intentionally do not name or link to any paid intermediaries—only the real free options are listed below.",
      officialTitle: "Official government route",
      officialPrice: "0 HUF",
      officialPoints: [
        "Ends in .gov.hu (e-bejelento.gov.hu) or at an in-person Kormányablak.",
        "Never asks for a bank card or handling fee.",
        "Handles electricity, gas, water, and district heating in one place.",
        "Secure login using Ügyfélkapu+ or DÁP.",
      ],
      paidTitle: "Paid intermediary sites",
      paidPrice: "Often 10,000+ HUF",
      paidPoints: [
        "Private domains (usually .hu or .com, not .gov.hu).",
        "Charge a fee to fill out or forward your forms.",
        "Frequently appear as sponsored ads at the top of search results.",
        "Not affiliated with the Hungarian government or authorities.",
      ],
    },

    officialLinks: {
      heading: "Official free portals",
      intro: "Use only these official channels to transfer your residential utilities at no cost.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online transfer (recommended)",
          body: "Submit user changes for electricity, gas, water, and district heating together online using Ügyfélkapu+ or DÁP.",
          cta: "Go to e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "In person at a Kormányablak",
          body: "If you don't have online access or prefer in-person help, any Hungarian government window (Kormányablak) can process it for free.",
          cta: "Find a Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Waste collection",
          body: "Waste collection (hulladékszállítás) is usually reported separately to the local provider / MOHU—also completely free.",
          cta: "Visit MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "How to transfer utilities for free in 3 steps",
      intro: "You should normally submit the change within 15 days of handing over the property.",
      items: [
        {
          title: "Gather your documents",
          body: "Prepare the handover protocol (with meter readings), previous utility bills or meter IDs, your ID, and the sale, rental, or inheritance document.",
        },
        {
          title: "Verify the web address",
          body: "Confirm your browser shows e-bejelento.gov.hu. If a website asks for a credit card or service fee, close it.",
        },
        {
          title: "Submit for free",
          body: "Log in, choose 'Felhasználóváltás' (user change), enter your details and upload the documents. Report waste collection separately if needed.",
        },
      ],
    },

    tips: {
      heading: "How to verify you're on the real site",
      intro: "Four quick checks to avoid paying an unnecessary fee:",
      items: [
        {
          title: "Look for .gov.hu at the end",
          body: "Be careful of private domains that only include 'e-bejelento' inside the URL path.",
        },
        {
          title: "There is no checkout step",
          body: "The official transfer costs 0 HUF. If you see pricing tiers or a payment screen, it is not the free portal.",
        },
        {
          title: "Check for 'Sponsored' labels",
          body: "Top Google results are often paid ads—scroll down to the genuine .gov.hu address.",
        },
        {
          title: "Already paid a third-party site?",
          body: "Contact the company about withdrawal or a refund. If you felt misled, you can report it to consumer protection (NKFH).",
        },
      ],
      nkfhLinkText: "Consumer protection: nkfh.gov.hu",
    },

    faq: {
      heading: "Frequently asked questions",
      items: [
        {
          q: "How much does transferring utilities cost in Hungary?",
          a: "Transferring residential electricity, gas, water, district heating, and waste collection contracts is completely free through e-bejelento.gov.hu, a Kormányablak, or directly with the utility provider.",
        },
        {
          q: "Are paid intermediary websites illegal?",
          a: "According to Hungarian authorities, charging a fee to handle a service that is available for free is not illegal by itself. However, designing a site to look like an official government portal can count as a deceptive commercial practice, and authorities have investigated and fined misleading operators.",
        },
        {
          q: "Which utilities can be transferred on e-bejelento.gov.hu?",
          a: "Participating electricity, gas, water, and district heating providers can be updated together in one place. Waste collection is typically handled separately through the local provider or MOHU, also for free.",
        },
        {
          q: "What if I already paid a middleman site by mistake?",
          a: "Keep your invoice and confirmation emails, reach out to the company regarding their cancellation/refund terms, and if you believe the site misled you into thinking it was official, file a report with the National Authority for Trade and Consumer Protection (nkfh.gov.hu).",
        },
        {
          q: "Can I also transfer directly with my utility provider (e.g., MVM)?",
          a: "Yes. If a provider isn't available on e-bejelento.gov.hu or you prefer dealing directly with MVM Next (electricity/gas) or your local water/heating company, transferring via the provider's own portal, email, or office is also completely free.",
        },
        {
          q: "Is this website an official government website?",
          a: "No. This is an independent informational page created solely to help people find the real, free official portals.",
        },
      ],
    },

    support: {
      badge: "100% Optional · Voluntary Support",
      heading: "Help keep this free guide at the top of Google",
      body: "This guide is completely free, and you never need to pay anything to transfer your utilities. If this page saved you money and you'd like to help cover hosting, improvements, and search ads so others find this page instead of paid intermediaries, you can make a small voluntary contribution.",
      cta: "Support this website",
      cardHint: "Revolut also accepts cards, Apple Pay & Google Pay — no Revolut account needed.",
      micro: "Completely optional · Opens external support page",
    },

    footer: {
      disclaimer:
        "Disclaimer: This is an independent informational website. It is not affiliated with the Government of Hungary, the Pest County Government Office, e-bejelentő, or any utility provider. Always complete your official transfer on the official websites linked above.",
      sourceLabel: "Source article (Telex, Hungarian):",
      sourceText: "Report on paid utility transfer websites",
      updatedLabel: "Last updated:",
      updatedDate: "December 29, 2026",
    },
  },

  de: {
    code: "de",
    label: "DE",
    nativeName: "Deutsch",
    locale: "de_DE",
    skipLink: "Zum Inhalt springen",
    brandName: "Közműátírás Kostenlos",
    brandNote: "Unabhängiger Ratgeber · Keine Behördenseite",
    langSwitcherLabel: "Sprache wählen",

    seo: {
      title: "Versorger in Ungarn kostenlos ummelden – e-bejelento.gov.hu",
      description:
        "Strom, Gas, Wasser & Fernwärme in Ungarn für 0 HUF kostenlos ummelden auf e-bejelento.gov.hu oder im Kormányablak. Keine Gebühren zahlen.",
    },

    hero: {
      badge: "100 % kostenlos · Offizielles Verfahren",
      title: "Versorger in Ungarn umzumelden ist kostenlos — zahlen Sie keinen Vermittler",
      lead: "Bei Kauf, Verkauf, Erbschaft oder Miete einer Immobilie in Ungarn können Sie Strom, Gas, Wasser und Fernwärme völlig kostenlos an einer Stelle über das offizielle Portal e-bejelento.gov.hu oder persönlich in jedem Kormányablak ummelden.",
      primaryCta: "Offizielles e-bejelento.gov.hu öffnen",
      secondaryCta: "So funktioniert es",
      urlHintPrefix: "Adresse prüfen:",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "Warum zahlen viele Menschen trotzdem unnötige Gebühren?",
      intro:
        "Bei Google-Suchen erscheinen oft private, kostenpflichtige Vermittlungsseiten weit oben, die ähnliche Namen oder ein ähnliches Design verwenden.",
      warnTitle: "Vorsicht vor kostenpflichtigen Drittanbietern",
      warnBody:
        "Einige inoffizielle Websites verlangen Zehntausende Forint für Formalitäten, die der ungarische Staat seit 2022 kostenlos anbietet. Viele merken erst nach der Zahlung, dass sie nicht auf dem offiziellen Portal waren. Wir nennen und verlinken bewusst keine solchen Seiten — unten finden Sie nur die echten, kostenlosen Stellen.",
      officialTitle: "Offizieller staatlicher Weg",
      officialPrice: "0 HUF",
      officialPoints: [
        "Endet auf .gov.hu (e-bejelento.gov.hu) oder persönlich im Kormányablak.",
        "Verlangt niemals eine Bankkarte oder Bearbeitungsgebühr.",
        "Strom, Gas, Wasser und Fernwärme an einem Ort.",
        "Sichere Anmeldung mit Ügyfélkapu+ oder DÁP.",
      ],
      paidTitle: "Kostenpflichtige Vermittler",
      paidPrice: "Oft 10.000+ HUF",
      paidPoints: [
        "Private Domains (meist .hu oder .com, nicht .gov.hu).",
        "Verlangen Gebühren für das Ausfüllen oder Weiterleiten von Formularen.",
        "Erscheinen häufig als gesponserte Anzeige ganz oben.",
        "Nicht mit dem ungarischen Staat oder Behörden verbunden.",
      ],
    },

    officialLinks: {
      heading: "Offizielle kostenlose Portale",
      intro: "Nutzen Sie für die kostenlose Ummeldung ausschließlich diese offiziellen Stellen.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online-Ummeldung (empfohlen)",
          body: "Melden Sie Strom, Gas, Wasser und Fernwärme gemeinsam online mit Ügyfélkapu+ oder DÁP um.",
          cta: "Zu e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Persönlich im Kormányablak",
          body: "Ohne Online-Zugang oder für persönliche Hilfe können Sie die Ummeldung kostenlos in jedem Kormányablak (Bürgeramt) erledigen.",
          cta: "Kormányablak finden",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Müllabfuhr",
          body: "Die Müllabfuhr (hulladékszállítás) wird in der Regel separat beim lokalen Anbieter bzw. über MOHU gemeldet — ebenfalls kostenlos.",
          cta: "MOHU besuchen",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "So melden Sie Versorger in 3 Schritten kostenlos um",
      intro: "Die Meldung sollte in der Regel innerhalb von 15 Tagen nach der Übergabe erfolgen.",
      items: [
        {
          title: "Unterlagen bereitlegen",
          body: "Übergabeprotokoll (mit Zählerständen), frühere Rechnungen oder Zählernummern, Ausweis sowie Kauf-, Miet- oder Erbvertrag.",
        },
        {
          title: "Webadresse prüfen",
          body: "Achten Sie darauf, dass in der Adresszeile wirklich e-bejelento.gov.hu steht. Wird eine Kreditkarte verlangt, schließen Sie die Seite.",
        },
        {
          title: "Kostenlos absenden",
          body: "Einloggen, „Felhasználóváltás“ (Nutzerwechsel) wählen, Daten eingeben und Dokumente hochladen. Müllabfuhr ggf. separat melden.",
        },
      ],
    },

    tips: {
      heading: "Woran erkennen Sie die echte Seite?",
      intro: "Vier kurze Prüfungen, um unnötige Kosten zu vermeiden:",
      items: [
        {
          title: "Auf .gov.hu achten",
          body: "Seien Sie vorsichtig bei Domains, die „e-bejelento“ nur im hinteren Teil der URL enthalten.",
        },
        {
          title: "Kein Bezahlvorgang",
          body: "Die offizielle Ummeldung kostet 0 HUF. Sehen Sie Preise oder einen Bezahlbutton, ist es nicht das staatliche Portal.",
        },
        {
          title: "Auf „Gesponsert“ achten",
          body: "Die obersten Google-Treffer sind oft bezahlte Anzeigen — scrollen Sie bis zum echten .gov.hu-Link.",
        },
        {
          title: "Bereits bezahlt?",
          body: "Kontaktieren Sie den Anbieter wegen Widerruf oder Erstattung. Bei irreführender Darstellung hilft der Verbraucherschutz (NKFH).",
        },
      ],
      nkfhLinkText: "Verbraucherschutz: nkfh.gov.hu",
    },

    faq: {
      heading: "Häufig gestellte Fragen",
      items: [
        {
          q: "Was kostet das Ummelden der Versorger in Ungarn?",
          a: "Das Ummelden von Strom, Gas, Wasser, Fernwärme und Müllabfuhr für Privathaushalte ist über e-bejelento.gov.hu, ein Kormányablak oder direkt beim Anbieter völlig kostenlos.",
        },
        {
          q: "Sind kostenpflichtige Vermittlungsseiten illegal?",
          a: "Laut ungarischen Behörden ist es an sich nicht verboten, für die Erledigung einer kostenlosen Dienstleistung Geld zu verlangen. Wenn eine Seite jedoch den Eindruck einer offiziellen Behörde erweckt, kann das eine irreführende Geschäftspraktik sein — deshalb gab es bereits Prüfungen und Bußgelder.",
        },
        {
          q: "Welche Versorger kann ich über e-bejelento.gov.hu ummelden?",
          a: "Angeschlossene Strom-, Gas-, Wasser- und Fernwärmeanbieter lassen sich gemeinsam an einem Ort ummelden. Die Müllabfuhr wird meist separat beim örtlichen Entsorger oder über MOHU gemeldet (ebenfalls kostenlos).",
        },
        {
          q: "Was tun, wenn ich schon versehentlich bezahlt habe?",
          a: "Bewahren Sie Rechnung und Bestätigungen auf, kontaktieren Sie die Firma wegen Widerruf/Erstattung und melden Sie eine mögliche Täuschung der ungarischen Verbraucherschutzbehörde (nkfh.gov.hu).",
        },
        {
          q: "Kann ich auch direkt beim Anbieter (z. B. MVM) kostenlos ummelden?",
          a: "Ja. Falls ein Versorger nicht über e-bejelento.gov.hu verfügbar ist oder Sie lieber direkt bei MVM Next (Strom/Gas) oder dem lokalen Wasserwerk ummelden möchten, ist auch der direkte Weg beim Anbieter völlig kostenlos.",
        },
        {
          q: "Ist dies eine offizielle Regierungswebsite?",
          a: "Nein. Dies ist eine unabhängige Informationsseite, die ausschließlich dabei hilft, die echten, kostenlosen Behördenportale zu finden.",
        },
      ],
    },

    support: {
      badge: "100 % freiwillig · Optionale Unterstützung",
      heading: "Helfen Sie mit, diesen Ratgeber bei Google ganz oben zu halten",
      body: "Dieser Ratgeber ist komplett kostenlos — für die Ummeldung Ihrer Versorger müssen Sie niemals etwas bezahlen. Wenn Ihnen diese Seite Geld gespart hat, können Sie mit einem kleinen freiwilligen Beitrag Hosting, Verbesserungen und Suchanzeigen unterstützen, damit auch andere uns statt kostenpflichtiger Vermittler finden.",
      cta: "Website unterstützen",
      cardHint: "Revolut akzeptiert auch Karten, Apple Pay & Google Pay — kein Revolut-Konto nötig.",
      micro: "Völlig freiwillig · Öffnet externe Unterstützungsseite",
    },

    footer: {
      disclaimer:
        "Hinweis: Dies ist eine unabhängige Informationsseite ohne Verbindung zur ungarischen Regierung, dem Regierungsamt des Komitats Pest, e-bejelentő oder einem Energieversorger. Nutzen Sie für die eigentliche Ummeldung immer die oben verlinkten offiziellen Portale.",
      sourceLabel: "Quellenartikel (Telex, Ungarisch):",
      sourceText: "Bericht über kostenpflichtige Ummeldeseiten",
      updatedLabel: "Zuletzt aktualisiert:",
      updatedDate: "29. Dezember 2026",
    },
  },

  uk: {
    code: "uk",
    label: "UK",
    nativeName: "Українська",
    locale: "uk_UA",
    skipLink: "Перейти до змісту",
    brandName: "Комунальні безкоштовно HU",
    brandNote: "Незалежний гід · Не державний сайт",
    langSwitcherLabel: "Обрати мову",

    seo: {
      title: "Комунальні в Угорщині безкоштовно – e-bejelento.gov.hu",
      description:
        "Переоформлення світла, газу, води й опалення в Угорщині за 0 Ft на e-bejelento.gov.hu або у Kormányablak. Уникайте платних посередників.",
    },

    hero: {
      badge: "100% безкоштовно · Офіційна процедура",
      title: "Переоформлення комунальних в Угорщині безкоштовне — не платіть посередникам",
      lead: "Після купівлі, продажу, успадкування або оренди житла в Угорщині ви можете безкоштовно переоформити договори на електроенергію, газ, воду та опалення в одному місці — на офіційному порталі e-bejelento.gov.hu або особисто в будь-якому Kormányablak.",
      primaryCta: "Відкрити офіційний e-bejelento.gov.hu",
      secondaryCta: "Як це працює",
      urlHintPrefix: "Перевірте адресу:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "Чому багато людей усе одно платять зайве?",
      intro:
        "У пошуку Google часто з'являються приватні платні сайти-посередники зі схожими назвами або оформленням.",
      warnTitle: "Остерігайтеся платних сайтів-посередників",
      warnBody:
        "Деякі неофіційні сайти беруть десятки тисяч форинтів за оформлення, яке угорська держава надає безкоштовно ще з 2022 року. Багато людей розуміють, що потрапили не на державний сайт, лише після оплати. Ми свідомо не називаємо і не даємо посилань на такі сайти — нижче лише офіційні безкоштовні ресурси.",
      officialTitle: "Офіційний державний шлях",
      officialPrice: "0 Ft",
      officialPoints: [
        "Адреса закінчується на .gov.hu (e-bejelento.gov.hu) або особисто в Kormányablak.",
        "Ніколи не просить банківську картку чи комісію.",
        "Світло, газ, вода й опалення в одному місці.",
        "Безпечний вхід через Ügyfélkapu+ або DÁP.",
      ],
      paidTitle: "Платні сайти-посередники",
      paidPrice: "Часто 10 000+ Ft",
      paidPoints: [
        "Приватні домени (зазвичай .hu або .com, не .gov.hu).",
        "Беруть плату за заповнення або передачу документів.",
        "Часто показуються як реклама вгорі пошуку.",
        "Не пов'язані з державою чи органами влади.",
      ],
    },

    officialLinks: {
      heading: "Офіційні безкоштовні портали",
      intro: "Використовуйте лише ці офіційні канали для безкоштовного переоформлення.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Онлайн (рекомендовано)",
          body: "Подайте заявку на зміну користувача (світло, газ, вода, опалення) онлайн за допомогою Ügyfélkapu+ або DÁP.",
          cta: "Перейти на e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Особисто в Kormányablak",
          body: "Якщо немає онлайн-доступу або потрібна допомога, переоформлення безкоштовно зроблять у будь-якому Kormányablak.",
          cta: "Знайти Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Вивіз сміття",
          body: "Вивіз сміття (hulladékszállítás) зазвичай переоформлюється окремо у місцевого постачальника / MOHU — також безкоштовно.",
          cta: "Відкрити MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Як переоформити комунальні безкоштовно за 3 кроки",
      intro: "Зазвичай заявку потрібно подати протягом 15 днів після передачі житла.",
      items: [
        {
          title: "Підготуйте документи",
          body: "Акт приймання-передачі (з показниками лічильників), попередні рахунки або номери лічильників, документ, що посвідчує особу, та договір купівлі, оренди чи спадщини.",
        },
        {
          title: "Перевірте адресу сайту",
          body: "Переконайтеся, що в адресному рядку браузера саме e-bejelento.gov.hu. Якщо сайт просить картку — закрийте його.",
        },
        {
          title: "Надішліть безкоштовно",
          body: "Увійдіть, оберіть «Felhasználóváltás» (зміна користувача), введіть дані та завантажте документи. За потреби окремо повідомте про вивіз сміття.",
        },
      ],
    },

    tips: {
      heading: "Як переконатися, що сайт справжній?",
      intro: "Чотири швидкі перевірки, щоб не переплатити:",
      items: [
        {
          title: "Шукайте .gov.hu у кінці домену",
          body: "Обережно з сайтами, які додають слово «e-bejelento» лише всередині посилання.",
        },
        {
          title: "Немає кроку оплати",
          body: "Офіційне переоформлення коштує 0 Ft. Якщо бачите тарифи чи кнопку оплати — це не державний портал.",
        },
        {
          title: "Звертайте увагу на позначку «Реклама»",
          body: "Перші рядки Google часто є платною рекламою — прогорніть до справжнього посилання .gov.hu.",
        },
        {
          title: "Вже заплатили посереднику?",
          body: "Зверніться до компанії щодо відмови або повернення коштів, а в разі введення в оману — до служби захисту прав споживачів (NKFH).",
        },
      ],
      nkfhLinkText: "Захист прав споживачів: nkfh.gov.hu",
    },

    faq: {
      heading: "Поширені запитання",
      items: [
        {
          q: "Скільки коштує переоформлення комунальних в Угорщині?",
          a: "Переоформлення світла, газу, води, опалення та вивозу сміття для населення є повністю безкоштовним на e-bejelento.gov.hu, у Kormányablak або напряму в постачальника.",
        },
        {
          q: "Чи є платні сайти-посередники незаконними?",
          a: "За даними угорських органів, саме по собі стягнення плати за оформлення безкоштовної послуги не заборонене. Однак імітація офіційного державного порталу може вважатися оманливою практикою — через це вже проводили перевірки та накладали штрафи.",
        },
        {
          q: "Які послуги можна переоформити на e-bejelento.gov.hu?",
          a: "Договори на електроенергію, газ, воду та опалення у підключених постачальників. Вивіз сміття зазвичай переоформлюється окремо у місцевого оператора або через MOHU (також безкоштовно).",
        },
        {
          q: "Що робити, якщо я вже випадково заплатив посереднику?",
          a: "Збережіть рахунок і підтвердження, зв'яжіться з компанією щодо повернення коштів, а якщо вважаєте, що вас ввели в оману, подайте скаргу до NKFH (nkfh.gov.hu).",
        },
        {
          q: "Чи можна безкоштовно переоформити напряму в постачальника (напр. MVM)?",
          a: "Так. Якщо постачальника немає на e-bejelento.gov.hu або вам зручніше звернутися напряму до MVM Next (світло/газ) чи місцевого водоканалу, переоформлення через їхній сайт, e-mail або офіс також безкоштовне.",
        },
        {
          q: "Чи є цей сайт офіційним державним сайтом?",
          a: "Ні. Це незалежна інформаційна сторінка, створена лише для того, щоб допомогти знайти справжні безкоштовні державні портали.",
        },
      ],
    },

    support: {
      badge: "100% добровільно · Необов'язкова підтримка",
      heading: "Допоможіть цьому сайту залишатися першим у Google",
      body: "Цей гід повністю безкоштовний, і вам ніколи не потрібно нічого платити за переоформлення комунальних. Якщо сторінка допомогла вам заощадити, невеликий добровільний внесок допоможе оплатити хостинг, покращення сайту та пошукову рекламу, щоб інші знаходили нас замість платних посередників.",
      cta: "Підтримати сайт",
      cardHint: "Revolut також приймає картки, Apple Pay та Google Pay — акаунт Revolut не потрібен.",
      micro: "Повністю добровільно · Відкриває зовнішню сторінку підтримки",
    },

    footer: {
      disclaimer:
        "Примітка: це незалежний інформаційний сайт. Він не пов'язаний з урядом Угорщини, Урядовим управлінням медьє Пешт, e-bejelentő чи постачальниками комунальних послуг. Для офіційного переоформлення завжди використовуйте офіційні посилання вище.",
      sourceLabel: "Джерело (Telex, угорською):",
      sourceText: "Стаття про платні сайти переоформлення комунальних",
      updatedLabel: "Останнє оновлення:",
      updatedDate: "29 грудня 2026 р.",
    },
  },

  ro: {
    code: "ro",
    label: "RO",
    nativeName: "Română",
    locale: "ro_RO",
    skipLink: "Sari la conținut",
    brandName: "Utilități Gratuit HU",
    brandNote: "Ghid independent · Nu este site guvernamental",
    langSwitcherLabel: "Alege limba",

    seo: {
      title: "Utilități în Ungaria gratuit (0 Ft) – e-bejelento.gov.hu",
      description:
        "Schimbarea titularului pentru curent, gaz, apă și încălzire în Ungaria este 0 Ft pe e-bejelento.gov.hu sau la Kormányablak. Evită intermediarii.",
    },

    hero: {
      badge: "100% gratuit · Procedură oficială",
      title: "Transferul utilităților în Ungaria este gratuit — nu plăti intermediari",
      lead: "Dacă ai cumpărat, vândut, moștenit sau închiriat o locuință în Ungaria, poți schimba titularul contractelor de curent, gaz, apă și termoficare complet gratuit, într-un singur loc, pe portalul oficial e-bejelento.gov.hu sau personal la orice Kormányablak.",
      primaryCta: "Deschide portalul oficial e-bejelento.gov.hu",
      secondaryCta: "Cum funcționează",
      urlHintPrefix: "Verifică adresa:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "De ce plătesc mulți oameni taxe inutile?",
      intro:
        "În căutările Google apar adesea site-uri private intermediare contra cost, cu nume sau design asemănător.",
      warnTitle: "Atenție la site-urile intermediare contra cost",
      warnBody:
        "Unele site-uri neoficiale cer zeci de mii de forinți pentru acte pe care statul ungar le oferă gratuit încă din 2022. Mulți oameni își dau seama abia după plată că nu erau pe portalul oficial. Nu menționăm și nu includem linkuri către astfel de site-uri — mai jos găsești doar opțiunile oficiale gratuite.",
      officialTitle: "Calea oficială de stat",
      officialPrice: "0 Ft",
      officialPoints: [
        "Se termină în .gov.hu (e-bejelento.gov.hu) sau personal la Kormányablak.",
        "Nu cere niciodată card bancar sau taxă de procesare.",
        "Curent, gaz, apă și termoficare într-un singur loc.",
        "Autentificare sigură prin Ügyfélkapu+ sau DÁP.",
      ],
      paidTitle: "Site-uri intermediare contra cost",
      paidPrice: "Deseori 10.000+ Ft",
      paidPoints: [
        "Domenii private (de obicei .hu sau .com, nu .gov.hu).",
        "Percep taxe pentru completarea sau transmiterea formularelor.",
        "Apar frecvent ca reclame sponsorizate în partea de sus.",
        "Nu au legătură cu statul ungar sau autoritățile.",
      ],
    },

    officialLinks: {
      heading: "Portaluri oficiale gratuite",
      intro: "Folosește exclusiv aceste canale oficiale pentru transferul gratuit al utilităților.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online (recomandat)",
          body: "Trimite schimbarea titularului pentru curent, gaz, apă și termoficare într-un singur loc, cu Ügyfélkapu+ sau DÁP.",
          cta: "Mergi la e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Personal la Kormányablak",
          body: "Dacă nu ai acces online sau preferi ajutor față în față, poți face demersul gratuit la orice ghișeu Kormányablak.",
          cta: "Găsește un Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Salubritate",
          body: "Salubritatea (hulladékszállítás) se anunță de obicei separat la operatorul local / MOHU — de asemenea gratuit.",
          cta: "Vizitează MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Cum transferi utilitățile gratuit în 3 pași",
      intro: "De regulă, solicitarea trebuie trimisă în termen de 15 zile de la predarea locuinței.",
      items: [
        {
          title: "Pregătește documentele",
          body: "Procesul-verbal de predare-primire (cu indexurile contoarelor), facturi vechi sau codurile contoarelor, actul de identitate și contractul de vânzare, chirie sau moștenire.",
        },
        {
          title: "Verifică adresa web",
          body: "Asigură-te că în bara browserului apare e-bejelento.gov.hu. Dacă site-ul cere un card bancar, închide-l.",
        },
        {
          title: "Trimite gratuit",
          body: "Autentifică-te, alege „Felhasználóváltás” (schimbare utilizator), completează datele și încarcă actele. Anunță separat salubritatea dacă este necesar.",
        },
      ],
    },

    tips: {
      heading: "Cum știi că ești pe site-ul real?",
      intro: "Patru verificări rapide pentru a evita costuri inutile:",
      items: [
        {
          title: "Caută terminația .gov.hu",
          body: "Ai grijă la domenii private care includ „e-bejelento” doar în interiorul adresei URL.",
        },
        {
          title: "Nu există etapă de plată",
          body: "Transferul oficial costă 0 Ft. Dacă vezi prețuri sau un buton de plată, nu este portalul gratuit.",
        },
        {
          title: "Urmărește eticheta „Sponsorizat”",
          body: "Primele rezultate din Google sunt adesea reclame plătite — derulează până la linkul real .gov.hu.",
        },
        {
          title: "Ai plătit deja unui intermediar?",
          body: "Contactează firma pentru retragere sau rambursare, iar dacă te-ai simțit indus în eroare, sesizează protecția consumatorului (NKFH).",
        },
      ],
      nkfhLinkText: "Protecția consumatorului: nkfh.gov.hu",
    },

    faq: {
      heading: "Întrebări frecvente",
      items: [
        {
          q: "Cât costă transferul utilităților în Ungaria?",
          a: "Transferul contractelor rezidențiale de curent, gaz, apă, termoficare și salubritate este complet gratuit prin e-bejelento.gov.hu, la Kormányablak sau direct la furnizor.",
        },
        {
          q: "Sunt ilegale site-urile intermediare contra cost?",
          a: "Potrivit autorităților ungare, perceperea unei taxe pentru a intermedia un serviciu disponibil gratuit nu este ilegală în sine. Totuși, imitarea unui portal oficial poate constitui o practică comercială înșelătoare — motiv pentru care au existat investigații și amenzi.",
        },
        {
          q: "Ce utilități pot fi transferate pe e-bejelento.gov.hu?",
          a: "Furnizorii înrolați de curent, gaz, apă și termoficare pot fi actualizați împreună într-un singur loc. Salubritatea se anunță de obicei separat la operatorul local sau prin MOHU (tot gratuit).",
        },
        {
          q: "Ce fac dacă am plătit deja din greșeală unui intermediar?",
          a: "Păstrează factura și confirmările, contactează compania pentru condițiile de anulare/rambursare și, dacă consideri că ai fost indus în eroare, depune o sesizare la NKFH (nkfh.gov.hu).",
        },
        {
          q: "Pot face transferul gratuit și direct la furnizor (de ex. MVM)?",
          a: "Da. Dacă un furnizor nu apare pe e-bejelento.gov.hu sau preferi să tratezi direct cu MVM Next (curent/gaz) ori operatorul local de apă, transferul pe site-ul, prin e-mailul sau la biroul furnizorului este tot gratuit.",
        },
        {
          q: "Este acesta un site oficial al guvernului?",
          a: "Nu. Este o pagină informativă independentă, creată exclusiv pentru a te ajuta să găsești portalurile oficiale gratuite.",
        },
      ],
    },

    support: {
      badge: "100% opțional · Sprijin voluntar",
      heading: "Ajută acest ghid gratuit să rămână primul pe Google",
      body: "Acest ghid este complet gratuit și nu trebuie să plătești niciodată nimic pentru transferul utilităților. Dacă pagina ți-a economisit bani, o mică contribuție voluntară ajută la acoperirea găzduirii, îmbunătățirilor și reclamelor în căutări, astfel încât și alții să ne găsească pe noi în locul intermediarilor contra cost.",
      cta: "Susține acest site",
      cardHint: "Revolut acceptă și carduri, Apple Pay și Google Pay — fără cont Revolut.",
      micro: "Complet opțional · Deschide pagina externă de sprijin",
    },

    footer: {
      disclaimer:
        "Notă: Acesta este un site informativ independent, fără legătură cu Guvernul Ungariei, Oficiul Guvernamental al județului Pest, e-bejelentő sau vreun furnizor de utilități. Efectuează întotdeauna transferul oficial pe site-urile oficiale de mai sus.",
      sourceLabel: "Articol sursă (Telex, maghiară):",
      sourceText: "Reportaj despre site-urile contra cost de transfer al utilităților",
      updatedLabel: "Ultima actualizare:",
      updatedDate: "29 decembrie 2026",
    },
  },

  sk: {
    code: "sk",
    label: "SK",
    nativeName: "Slovenčina",
    locale: "sk_SK",
    skipLink: "Prejsť na obsah",
    brandName: "Prepis energií zadarmo HU",
    brandNote: "Nezávislý sprievodca · Nie je to štátna stránka",
    langSwitcherLabel: "Vybrať jazyk",

    seo: {
      title: "Prepis energií v Maďarsku zadarmo – e-bejelento.gov.hu",
      description:
        "Prepis elektriny, plynu, vody a tepla v Maďarsku za 0 Ft na oficiálnom portáli e-bejelento.gov.hu alebo na Kormányablak. Neplaťte sprostredkovateľom.",
    },

    hero: {
      badge: "100 % zadarmo · Oficiálny postup",
      title: "Prepis energií v Maďarsku je zadarmo — neplaťte sprostredkovateľovi",
      lead: "Pri kúpe, predaji, dedení alebo prenájme nehnuteľnosti v Maďarsku môžete prepísať zmluvy na elektrinu, plyn, vodu a diaľkové teplo úplne bezplatne na jednom mieste — cez oficiálny portál e-bejelento.gov.hu alebo osobne na ktoromkoľvek úrade Kormányablak.",
      primaryCta: "Otvoriť oficiálny e-bejelento.gov.hu",
      secondaryCta: "Ako to funguje",
      urlHintPrefix: "Skontrolujte adresu:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "Prečo veľa ľudí stále platí zbytočné poplatky?",
      intro:
        "Vo výsledkoch vyhľadávania Google sa často zobrazujú súkromné platené sprostredkovateľské stránky s podobným názvom alebo vzhľadom.",
      warnTitle: "Pozor na platené stránky tretích strán",
      warnBody:
        "Niektoré neoficiálne weby si účtujú desiatky tisíc forintov za vybavenie, ktoré maďarský štát poskytuje zadarmo už od roku 2022. Mnohí až po zaplatení zistia, že neboli na oficiálnom portáli. Takéto stránky zámerne nemenujeme ani na ne neodkazujeme — nižšie nájdete len skutočné bezplatné možnosti.",
      officialTitle: "Oficiálna štátna cesta",
      officialPrice: "0 Ft",
      officialPoints: [
        "Adresa končí na .gov.hu (e-bejelento.gov.hu) alebo osobne na Kormányablak.",
        "Nikdy nežiada platobnú kartu ani manipulačný poplatok.",
        "Elektrina, plyn, voda a diaľkové teplo na jednom mieste.",
        "Bezpečné prihlásenie cez Ügyfélkapu+ alebo DÁP.",
      ],
      paidTitle: "Platení sprostredkovatelia",
      paidPrice: "Často 10 000+ Ft",
      paidPoints: [
        "Súkromné domény (zvyčajne .hu alebo .com, nie .gov.hu).",
        "Účtujú si poplatok za vyplnenie alebo preposlanie formulárov.",
        "Často sa zobrazujú ako sponzorovaná reklama na vrchu vyhľadávania.",
        "Nie sú prepojení s maďarským štátom ani úradmi.",
      ],
    },

    officialLinks: {
      heading: "Oficiálne bezplatné portály",
      intro: "Na bezplatný prepis energií používajte iba tieto oficiálne kanály.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online prepis (odporúčané)",
          body: "Podajte zmenu odberateľa pre elektrinu, plyn, vodu a teplo spoločne online pomocou Ügyfélkapu+ alebo DÁP.",
          cta: "Prejsť na e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Osobne na Kormányablak",
          body: "Ak nemáte online prístup alebo preferujete osobnú pomoc, prepis zadarmo vybavíte na ktoromkoľvek úrade Kormányablak.",
          cta: "Nájsť Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Odvoz odpadu",
          body: "Odvoz odpadu (hulladékszállítás) sa zvyčajne nahlasuje osobitne miestnemu poskytovateľovi / MOHU — taktiež zadarmo.",
          cta: "Navštíviť MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Ako prepísať energie zadarmo v 3 krokoch",
      intro: "Zmenu je zvyčajne potrebné nahlásiť do 15 dní od odovzdania nehnuteľnosti.",
      items: [
        {
          title: "Pripravte si dokumenty",
          body: "Preberací protokol (so stavmi meračov), staršie faktúry alebo čísla meračov, doklad totožnosti a kúpnu, nájomnú alebo dedičskú zmluvu.",
        },
        {
          title: "Skontrolujte webovú adresu",
          body: "Uistite sa, že v riadku prehliadača je skutočne e-bejelento.gov.hu. Ak stránka žiada kartu, zatvorte ju.",
        },
        {
          title: "Odošlite bezplatne",
          body: "Prihláste sa, zvoľte „Felhasználóváltás“ (zmena užívateľa), zadajte údaje a nahrajte dokumenty. Odvoz odpadu v prípade potreby nahláste osobitne.",
        },
      ],
    },

    tips: {
      heading: "Ako zistíte, že ste na pravej stránke?",
      intro: "Štyri rýchle kontroly, aby ste predišli zbytočným poplatkom:",
      items: [
        {
          title: "Hľadajte koncovku .gov.hu",
          body: "Dajte si pozor na súkromné domény, ktoré obsahujú slovo „e-bejelento“ len vo vnútri URL adresy.",
        },
        {
          title: "Žiadny platobný krok",
          body: "Oficiálny prepis stojí 0 Ft. Ak vidíte ceny alebo tlačidlo na platbu, nejde o bezplatný štátny portál.",
        },
        {
          title: "Všímajte si označenie „Sponzorované“",
          body: "Prvé výsledky na Google sú často platené reklamy — posuňte sa nižšie na pravý odkaz .gov.hu.",
        },
        {
          title: "Už ste zaplatili sprostredkovateľovi?",
          body: "Kontaktujte firmu ohľadom odstúpenia alebo vrátenia peňazí. Ak ste mali pocit, že vás uviedli do omylu, obráťte sa na ochranu spotrebiteľa (NKFH).",
        },
      ],
      nkfhLinkText: "Ochrana spotrebiteľa: nkfh.gov.hu",
    },

    faq: {
      heading: "Často kladené otázky",
      items: [
        {
          q: "Koľko stojí prepis energií v Maďarsku?",
          a: "Prepis elektriny, plynu, vody, diaľkového tepla a odvozu odpadu pre domácnosti je úplne bezplatný cez e-bejelento.gov.hu, na Kormányablak alebo priamo u dodávateľa.",
        },
        {
          q: "Sú platené sprostredkovateľské stránky nelegálne?",
          a: "Podľa maďarských úradov nie je samo o sebe zakázané pýtať si poplatok za vybavenie bezplatnej služby. Ak však stránka vzbudzuje dojem, že ide o oficiálny štátny portál, môže ísť o klamlivú obchodnú praktiku — preto už prebehli kontroly a boli udelené pokuty.",
        },
        {
          q: "Ktoré energie možno prepísať na e-bejelento.gov.hu?",
          a: "Zapojených dodávateľov elektriny, plynu, vody a diaľkového tepla možno zmeniť naraz na jednom mieste. Odvoz odpadu sa zvyčajne rieši osobitne u miestneho prevádzkovateľa alebo cez MOHU (tiež zadarmo).",
        },
        {
          q: "Čo ak som už omylom zaplatil sprostredkovateľovi?",
          a: "Odložte si faktúru a potvrdenia, kontaktujte firmu ohľadom zrušenia/vrátenia peňazí a ak si myslíte, že vás uviedli do omylu, podajte podnet na NKFH (nkfh.gov.hu).",
        },
        {
          q: "Môžem prepis vybaviť zadarmo aj priamo u dodávateľa (napr. MVM)?",
          a: "Áno. Ak dodávateľ nie je na e-bejelento.gov.hu alebo preferujete priame vybavenie u MVM Next (elektrina/plyn) či miestnej vodárne, prepis priamo u dodávateľa je tiež úplne bezplatný.",
        },
        {
          q: "Je táto webstránka oficiálnou vládnou stránkou?",
          a: "Nie. Ide o nezávislú informačnú stránku vytvorenú výlučne s cieľom pomôcť ľuďom nájsť skutočné bezplatné oficiálne portály.",
        },
      ],
    },

    support: {
      badge: "100 % dobrovoľné · Voliteľná podpora",
      heading: "Pomôžte udržať túto stránku na vrchu Google",
      body: "Tento sprievodca je úplne zadarmo a za prepis energií nikdy nemusíte nič platiť. Ak vám stránka ušetrila peniaze, malý dobrovoľný príspevok pomôže pokryť hosting, vylepšenia a reklamu vo vyhľadávaní, aby ostatní našli nás namiesto platených sprostredkovateľov.",
      cta: "Podporiť túto stránku",
      cardHint: "Revolut prijíma aj karty, Apple Pay a Google Pay — bez potreby účtu Revolut.",
      micro: "Úplne dobrovoľné · Otvorí externú stránku podpory",
    },

    footer: {
      disclaimer:
        "Upozornenie: Toto je nezávislá informačná stránka bez prepojenia na vládu Maďarska, Vládny úrad Peštianskej župy, e-bejelentő ani žiadneho dodávateľa energií. Oficiálny prepis vždy vykonajte na oficiálnych stránkach uvedených vyššie.",
      sourceLabel: "Zdrojový článok (Telex, maďarsky):",
      sourceText: "Článok o platených stránkach na prepis energií",
      updatedLabel: "Naposledy aktualizované:",
      updatedDate: "29. decembra 2026",
    },
  },

  nl: {
    code: "nl",
    label: "NL",
    nativeName: "Nederlands",
    locale: "nl_NL",
    skipLink: "Naar de inhoud",
    brandName: "Nutsvoorzieningen Gratis HU",
    brandNote: "Onafhankelijke gids · Geen overheidssite",
    langSwitcherLabel: "Kies taal",

    seo: {
      title: "Nutsvoorzieningen Hongarije gratis – e-bejelento.gov.hu",
      description:
        "Elektriciteit, gas, water en warmte in Hongarije voor 0 HUF gratis overschrijven op e-bejelento.gov.hu of bij een Kormányablak. Betaal geen tussenpersoon.",
    },

    hero: {
      badge: "100% gratis · Officiële procedure",
      title: "Nutsvoorzieningen in Hongarije overschrijven is gratis — betaal geen tussenpersoon",
      lead: "Of u nu een woning in Hongarije hebt gekocht, verkocht, geërfd of gehuurd: u kunt elektriciteit, gas, water en stadsverwarming volledig gratis op één plek overschrijven via het officiële portaal e-bejelento.gov.hu of persoonlijk bij elk Kormányablak.",
      primaryCta: "Open officieel e-bejelento.gov.hu",
      secondaryCta: "Hoe het werkt",
      urlHintPrefix: "Controleer het adres:",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "Waarom betalen veel mensen toch onnodige kosten?",
      intro:
        "In Google-zoekresultaten verschijnen vaak commerciële, betaalde bemiddelingssites bovenaan met vergelijkbare namen of een vergelijkbare vormgeving.",
      warnTitle: "Let op betaalde websites van derden",
      warnBody:
        "Sommige onofficiële websites vragen tienduizenden forinten voor administratie die de Hongaarse overheid sinds 2022 gratis aanbiedt. Veel mensen merken pas na betaling dat ze niet op het officiële portaal zaten. Wij noemen en linken bewust geen van deze sites — hieronder staan alleen de echte, gratis opties.",
      officialTitle: "Officiële overheidsroute",
      officialPrice: "0 HUF",
      officialPoints: [
        "Eindigt op .gov.hu (e-bejelento.gov.hu) of persoonlijk bij een Kormányablak.",
        "Vraagt nooit om een bankpas of bemiddelingskosten.",
        "Elektriciteit, gas, water en stadsverwarming op één plek.",
        "Veilig inloggen met Ügyfélkapu+ of DÁP.",
      ],
      paidTitle: "Betaalde tussenpersonen",
      paidPrice: "Vaak 10.000+ HUF",
      paidPoints: [
        "Particuliere domeinen (meestal .hu of .com, niet .gov.hu).",
        "Rekenen kosten voor het invullen of doorsturen van formulieren.",
        "Staan vaak als gesponsorde advertentie bovenaan in Google.",
        "Niet verbonden aan de Hongaarse overheid of instanties.",
      ],
    },

    officialLinks: {
      heading: "Officiële gratis portalen",
      intro: "Gebruik uitsluitend deze officiële kanalen om uw nutsvoorzieningen gratis over te schrijven.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online overschrijven (aanbevolen)",
          body: "Meld de wijziging voor elektriciteit, gas, water en stadsverwarming samen online met Ügyfélkapu+ of DÁP.",
          cta: "Naar e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Persoonlijk bij een Kormányablak",
          body: "Hebt u geen online toegang of wilt u persoonlijke hulp? Elk Kormányablak (overheidsloket) regelt dit gratis.",
          cta: "Vind een Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Afvalinzameling",
          body: "Afvalinzameling (hulladékszállítás) wordt meestal apart gemeld bij de lokale dienst of MOHU — eveneens gratis.",
          cta: "Bezoek MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "In 3 stappen gratis nutsvoorzieningen overschrijven",
      intro: "Normaal gesproken moet u de wijziging binnen 15 dagen na de overdracht doorgeven.",
      items: [
        {
          title: "Verzamel uw documenten",
          body: "Overdrachtsprotocol (met meterstanden), eerdere rekeningen of meternummers, identiteitsbewijs en koop-, huur- of erfrechtcontract.",
        },
        {
          title: "Controleer het webadres",
          body: "Zorg dat er echt e-bejelento.gov.hu in de adresbalk staat. Vraagt een site om een betaalkaart, sluit deze dan direct.",
        },
        {
          title: "Verzend kosteloos",
          body: "Log in, kies 'Felhasználóváltás' (gebruikerswissel), vul uw gegevens in en upload de documenten. Meld afvalinzameling zo nodig apart.",
        },
      ],
    },

    tips: {
      heading: "Hoe weet u zeker dat u op de echte site zit?",
      intro: "Vier snelle controles om onnodige kosten te voorkomen:",
      items: [
        {
          title: "Let op .gov.hu aan het einde",
          body: "Pas op voor domeinen die 'e-bejelento' alleen verderop in de URL zetten.",
        },
        {
          title: "Geen betaalstap",
          body: "De officiële overschrijving kost 0 HUF. Ziet u prijzen of een betaalknop, dan is het niet het gratis portaal.",
        },
        {
          title: "Let op het label 'Gesponsord'",
          body: "De bovenste Google-resultaten zijn vaak betaalde advertenties — scroll naar de echte .gov.hu-link.",
        },
        {
          title: "Al betaald aan een tussenpersoon?",
          body: "Neem contact op met het bedrijf over herroeping of terugbetaling. Voelt u zich misleid, meld dit dan bij de consumentenautoriteit (NKFH).",
        },
      ],
      nkfhLinkText: "Consumentenbescherming: nkfh.gov.hu",
    },

    faq: {
      heading: "Veelgestelde vragen",
      items: [
        {
          q: "Wat kost het overschrijven van nutsvoorzieningen in Hongarije?",
          a: "Het overschrijven van elektriciteit, gas, water, stadsverwarming en afvalinzameling voor particulieren is volledig gratis via e-bejelento.gov.hu, een Kormányablak of direct bij de leverancier.",
        },
        {
          q: "Zijn betaalde bemiddelingssites illegaal?",
          a: "Volgens de Hongaarse autoriteiten is het op zichzelf niet verboden om geld te vragen voor het regelen van een gratis dienst. Maar als een site de indruk wekt officieel van de overheid te zijn, kan dat misleidend zijn — hiervoor zijn al onderzoeken en boetes opgelegd.",
        },
        {
          q: "Welke voorzieningen kan ik via e-bejelento.gov.hu overschrijven?",
          a: "Aangesloten leveranciers van elektriciteit, gas, water en stadsverwarming kunnen samen op één plek worden gewijzigd. Afvalinzameling gaat meestal apart via de lokale aanbieder of MOHU (ook gratis).",
        },
        {
          q: "Wat als ik al per ongeluk een tussenpersoon heb betaald?",
          a: "Bewaar uw factuur en bevestigingen, neem contact op met het bedrijf over annulering of terugbetaling en dien bij vermoedelijke misleiding een klacht in bij NKFH (nkfh.gov.hu).",
        },
        {
          q: "Kan ik ook rechtstreeks bij de leverancier (bijv. MVM) gratis overschrijven?",
          a: "Ja. Als een leverancier niet op e-bejelento.gov.hu staat of u liever rechtstreeks contact opneemt met MVM Next (stroom/gas) of het lokale waterbedrijf, is overschrijven daar ook helemaal gratis.",
        },
        {
          q: "Is dit een officiële overheidswebsite?",
          a: "Nee. Dit is een onafhankelijke informatiepagina, uitsluitend bedoeld om mensen naar de echte, gratis overheidsportalen te helpen.",
        },
      ],
    },

    support: {
      badge: "100% vrijwillig · Optionele steun",
      heading: "Help deze gratis gids bovenaan in Google te houden",
      body: "Deze gids is volledig gratis en u hoeft nooit iets te betalen om uw nutsvoorzieningen over te schrijven. Als deze pagina u geld heeft bespaard, helpt een kleine vrijwillige bijdrage om hosting, verbeteringen en zoekadvertenties te betalen, zodat anderen ons vinden in plaats van betaalde tussenpersonen.",
      cta: "Steun deze website",
      cardHint: "Revolut accepteert ook betaalkaarten, Apple Pay & Google Pay — geen Revolut-account nodig.",
      micro: "Volledig vrijwillig · Opent externe steunpagina",
    },

    footer: {
      disclaimer:
        "Disclaimer: Dit is een onafhankelijke informatieve website zonder banden met de Hongaarse overheid, het Regeringskantoor van het comitaat Pest, e-bejelentő of enige nutsleverancier. Regel uw overschrijving altijd via de officiële links hierboven.",
      sourceLabel: "Bronartikel (Telex, Hongaars):",
      sourceText: "Artikel over betaalde overschrijfsites",
      updatedLabel: "Laatst bijgewerkt:",
      updatedDate: "29 december 2026",
    },
  },

  sr: {
    code: "sr",
    label: "SR",
    nativeName: "Srpski",
    locale: "sr_RS",
    skipLink: "Pređi na sadržaj",
    brandName: "Komunalije besplatno HU",
    brandNote: "Nezavisni vodič · Nije državni sajt",
    langSwitcherLabel: "Izaberite jezik",

    seo: {
      title: "Prenos komunalija u Mađarskoj besplatno – e-bejelento.gov.hu",
      description:
        "Prenos struje, gasa, vode i grejanja u Mađarskoj za 0 Ft na zvaničnom portalu e-bejelento.gov.hu ili u Kormányablak-u. Izbegnite plaćene posrednike.",
    },

    hero: {
      badge: "100% besplatno · Zvanična procedura",
      title: "Prenos komunalija u Mađarskoj je besplatan — ne plaćajte posrednicima",
      lead: "Ako ste kupili, prodali, nasledili ili iznajmili nekretninu u Mađarskoj, ugovore za struju, gas, vodu i daljinsko grejanje možete preneti potpuno besplatno na jednom mestu — putem zvaničnog portala e-bejelento.gov.hu ili lično u bilo kom Kormányablak-u.",
      primaryCta: "Otvori zvanični e-bejelento.gov.hu",
      secondaryCta: "Kako funkcioniše",
      urlHintPrefix: "Proverite adresu:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "Zašto mnogi ljudi ipak plaćaju nepotrebne naknade?",
      intro:
        "U Google pretrazi se često pojavljuju privatni plaćeni posrednički sajtovi sa sličnim imenima ili dizajnom.",
      warnTitle: "Čuvajte se plaćenih posredničkih sajtova",
      warnBody:
        "Neki nezvanični sajtovi naplaćuju desetine hiljada forinti za proceduru koju mađarska država nudi besplatno još od 2022. godine. Mnogi tek nakon plaćanja shvate da nisu bili na zvaničnom portalu. Namerno ne navodimo i ne linkujemo takve sajtove — ispod su samo prave besplatne opcije.",
      officialTitle: "Zvanični državni put",
      officialPrice: "0 Ft",
      officialPoints: [
        "Završava se na .gov.hu (e-bejelento.gov.hu) ili lično u Kormányablak-u.",
        "Nikada ne traži platnu karticu niti proviziju.",
        "Struja, gas, voda i daljinsko grejanje na jednom mestu.",
        "Bezbedna prijava putem Ügyfélkapu+ ili DÁP-a.",
      ],
      paidTitle: "Plaćeni posrednički sajtovi",
      paidPrice: "Često 10.000+ Ft",
      paidPoints: [
        "Privatni domeni (uglavnom .hu ili .com, ne .gov.hu).",
        "Naplaćuju popunjavanje ili prosleđivanje obrazaca.",
        "Često se prikazuju kao sponzorisani oglasi na vrhu pretrage.",
        "Nisu povezani sa mađarskom državom niti institucijama.",
      ],
    },

    officialLinks: {
      heading: "Zvanični besplatni portali",
      intro: "Koristite isključivo ove zvanične kanale za besplatan prenos komunalija.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Onlajn prenos (preporučeno)",
          body: "Prijavite promenu korisnika za struju, gas, vodu i grejanje zajedno onlajn putem Ügyfélkapu+ ili DÁP-a.",
          cta: "Idi na e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Lično u Kormányablak-u",
          body: "Ako nemate onlajn pristup ili želite pomoć uživo, bilo koji Kormányablak to obavlja besplatno.",
          cta: "Pronađi Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Odvoz smeća",
          body: "Odvoz smeća (hulladékszállítás) se obično prijavljuje posebno lokalnom operateru / MOHU-u — takođe besplatno.",
          cta: "Poseti MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Kako preneti komunalije besplatno u 3 koraka",
      intro: "Promenu je obično potrebno prijaviti u roku od 15 dana od primopredaje nekretnine.",
      items: [
        {
          title: "Pripremite dokumenta",
          body: "Zapisnik o primopredaji (sa stanjima brojila), prethodne račune ili brojeve brojila, lični dokument i ugovor o kupovini, zakupu ili nasleđivanju.",
        },
        {
          title: "Proverite veb-adresu",
          body: "Uverite se da u adresnoj traci zaista piše e-bejelento.gov.hu. Ako sajt traži karticu, zatvorite ga.",
        },
        {
          title: "Pošaljite besplatno",
          body: "Prijavite se, izaberite „Felhasználóváltás“ (promena korisnika), unesite podatke i otpremite dokumenta. Po potrebi posebno prijavite odvoz smeća.",
        },
      ],
    },

    tips: {
      heading: "Kako da znate da ste na pravom sajtu?",
      intro: "Četiri brze provere da izbegnete nepotreban trošak:",
      items: [
        {
          title: "Tražite .gov.hu na kraju",
          body: "Pazite na privatne domene koji sadrže „e-bejelento“ samo unutar URL putanje.",
        },
        {
          title: "Nema koraka plaćanja",
          body: "Zvanični prenos košta 0 Ft. Ako vidite cene ili dugme za plaćanje, to nije besplatni portal.",
        },
        {
          title: "Obratite pažnju na oznaku „Sponzorisano“",
          body: "Prvi rezultati na Google-u su često plaćeni oglasi — pomerite se niže do pravog .gov.hu linka.",
        },
        {
          title: "Već ste platili posredniku?",
          body: "Kontaktirajte firmu radi odustanka ili povraćaja novca. Ako smatrate da ste dovedeni u zabludu, obratite se zaštiti potrošača (NKFH).",
        },
      ],
      nkfhLinkText: "Zaštita potrošača: nkfh.gov.hu",
    },

    faq: {
      heading: "Česta pitanja",
      items: [
        {
          q: "Koliko košta prenos komunalija u Mađarskoj?",
          a: "Prenos struje, gasa, vode, daljinskog grejanja i odvoza smeća za domaćinstva potpuno je besplatan preko e-bejelento.gov.hu, u Kormányablak-u ili direktno kod snabdevača.",
        },
        {
          q: "Da li su plaćeni posrednički sajtovi nelegalni?",
          a: "Prema mađarskim vlastima, samo naplaćivanje posredovanja za besplatnu uslugu nije zabranjeno. Međutim, ako sajt stvara utisak da je zvanični državni portal, to može biti obmanjujuća praksa — zbog čega su već sprovedene istrage i izrečene kazne.",
        },
        {
          q: "Koje komunalije mogu da se prenesu na e-bejelento.gov.hu?",
          a: "Uključeni snabdevači struje, gasa, vode i daljinskog grejanja mogu se promeniti na jednom mestu. Odvoz smeća se obično rešava posebno kod lokalnog operatera ili preko MOHU-a (takođe besplatno).",
        },
        {
          q: "Šta ako sam već slučajno platio posredniku?",
          a: "Sačuvajte račun i potvrde, kontaktirajte firmu radi otkazivanja ili povraćaja novca, a ako mislite da ste obmanuti, podnesite prijavu NKFH-u (nkfh.gov.hu).",
        },
        {
          q: "Mogu li besplatno preneti ugovore i direktno kod snabdevača (npr. MVM)?",
          a: "Da. Ako snabdevač nije na e-bejelento.gov.hu ili želite direktno preko MVM Next-a (struja/gas) ili lokalnog vodovoda, prenos direktno kod snabdevača je takođe potpuno besplatan.",
        },
        {
          q: "Da li je ovaj sajt zvanični državni sajt?",
          a: "Ne. Ovo je nezavisna informativna stranica napravljena isključivo da pomogne ljudima da pronađu prave, besplatne zvanične portale.",
        },
      ],
    },

    support: {
      badge: "100% opciono · Dobrovoljna podrška",
      heading: "Pomozite da ovaj vodič ostane prvi na Google-u",
      body: "Ovaj vodič je potpuno besplatan i nikada ne morate ništa da platite za prenos komunalija. Ako vam je stranica uštedela novac, mali dobrovoljni doprinos pomaže da se pokriju hosting, unapređenja i oglasi u pretrazi kako bi i drugi pronašli nas umesto plaćenih posrednika.",
      cta: "Podrži ovaj sajt",
      cardHint: "Revolut prihvata i kartice, Apple Pay i Google Pay — bez potrebe za Revolut nalogom.",
      micro: "Potpuno dobrovoljno · Otvara eksternu stranicu za podršku",
    },

    footer: {
      disclaimer:
        "Napomena: Ovo je nezavisna informativna stranica bez veze sa Vladom Mađarske, Vladinom kancelarijom županije Pešta, e-bejelentő-om ili bilo kojim snabdevačem. Zvanični prenos uvek obavite na gore navedenim zvaničnim sajtovima.",
      sourceLabel: "Izvorni članak (Telex, mađarski):",
      sourceText: "Izveštaj o plaćenim sajtovima za prenos komunalija",
      updatedLabel: "Poslednje ažuriranje:",
      updatedDate: "29. decembar 2026.",
    },
  },

  hr: {
    code: "hr",
    label: "HR",
    nativeName: "Hrvatski",
    locale: "hr_HR",
    skipLink: "Prijeđi na sadržaj",
    brandName: "Režije besplatno HU",
    brandNote: "Neovisni vodič · Nije državna stranica",
    langSwitcherLabel: "Odaberite jezik",

    seo: {
      title: "Prijenos režija u Mađarskoj besplatno – e-bejelento.gov.hu",
      description:
        "Prijenos struje, plina, vode i grijanja u Mađarskoj za 0 Ft na službenom portalu e-bejelento.gov.hu ili u Kormányablaku. Izbjegnite plaćene posrednike.",
    },

    hero: {
      badge: "100% besplatno · Službeni postupak",
      title: "Prijenos režija u Mađarskoj je besplatan — ne plaćajte posrednicima",
      lead: "Bilo da ste kupili, prodali, naslijedili ili unajmili nekretninu u Mađarskoj, ugovore za struju, plin, vodu i grijanje možete prenijeti potpuno besplatno na jednom mjestu — putem službenog portala e-bejelento.gov.hu ili osobno u bilo kojem Kormányablaku.",
      primaryCta: "Otvori službeni e-bejelento.gov.hu",
      secondaryCta: "Kako funkcionira",
      urlHintPrefix: "Provjerite adresu:",
      urlHintSuffix: "(0 Ft, .gov.hu)",
    },

    situation: {
      heading: "Zašto mnogi ljudi ipak plaćaju nepotrebne naknade?",
      intro:
        "U Google pretraživanju često se pojavljuju privatne plaćene posredničke stranice sa sličnim nazivima ili izgledom.",
      warnTitle: "Pazite na plaćene posredničke stranice",
      warnBody:
        "Neke neslužbene stranice naplaćuju desetke tisuća forinti za postupak koji mađarska država nudi besplatno još od 2022. godine. Mnogi tek nakon plaćanja shvate da nisu bili na službenom portalu. Namjerno ne navodimo i ne povezujemo takve stranice — ispod su samo prave besplatne opcije.",
      officialTitle: "Službeni državni put",
      officialPrice: "0 Ft",
      officialPoints: [
        "Završava na .gov.hu (e-bejelento.gov.hu) ili osobno u Kormányablaku.",
        "Nikada ne traži bankovnu karticu niti naknadu.",
        "Struja, plin, voda i grijanje na jednom mjestu.",
        "Sigurna prijava putem Ügyfélkapu+ ili DÁP-a.",
      ],
      paidTitle: "Plaćeni posrednici",
      paidPrice: "Često 10.000+ Ft",
      paidPoints: [
        "Privatne domene (obično .hu ili .com, ne .gov.hu).",
        "Naplaćuju ispunjavanje ili prosljeđivanje obrazaca.",
        "Često se prikazuju kao sponzorirani oglasi na vrhu pretrage.",
        "Nisu povezani s mađarskom državom niti tijelima vlasti.",
      ],
    },

    officialLinks: {
      heading: "Službeni besplatni portali",
      intro: "Koristite isključivo ove službene kanale za besplatan prijenos režija.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online prijenos (preporučeno)",
          body: "Prijavite promjenu korisnika za struju, plin, vodu i grijanje zajedno online pomoću Ügyfélkapu+ ili DÁP-a.",
          cta: "Idi na e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Osobno u Kormányablaku",
          body: "Ako nemate online pristup ili želite pomoć uživo, bilo koji Kormányablak to obavlja besplatno.",
          cta: "Pronađi Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Odvoz otpada",
          body: "Odvoz otpada (hulladékszállítás) obično se prijavljuje zasebno lokalnom pružatelju / MOHU-u — također besplatno.",
          cta: "Posjeti MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Kako prenijeti režije besplatno u 3 koraka",
      intro: "Promjenu je obično potrebno prijaviti u roku od 15 dana od primopredaje nekretnine.",
      items: [
        {
          title: "Pripremite dokumente",
          body: "Zapisnik o primopredaji (sa stanjima brojila), prijašnje račune ili brojeve brojila, osobni dokument i ugovor o kupnji, najmu ili nasljeđivanju.",
        },
        {
          title: "Provjerite web-adresu",
          body: "Provjerite piše li u adresnoj traci zaista e-bejelento.gov.hu. Ako stranica traži karticu, zatvorite je.",
        },
        {
          title: "Pošaljite besplatno",
          body: "Prijavite se, odaberite „Felhasználóváltás“ (promjena korisnika), unesite podatke i učitajte dokumente. Po potrebi zasebno prijavite odvoz otpada.",
        },
      ],
    },

    tips: {
      heading: "Kako znati da ste na pravoj stranici?",
      intro: "Četiri brze provjere za izbjegavanje nepotrebnih troškova:",
      items: [
        {
          title: "Tražite .gov.hu na kraju",
          body: "Pazite na privatne domene koje sadrže „e-bejelento“ samo unutar URL putanje.",
        },
        {
          title: "Nema koraka plaćanja",
          body: "Službeni prijenos stoji 0 Ft. Ako vidite cijene ili gumb za plaćanje, to nije besplatni portal.",
        },
        {
          title: "Pripazite na oznaku „Sponzorirano“",
          body: "Prvi rezultati na Googleu često su plaćeni oglasi — pomaknite se niže do pravog .gov.hu linka.",
        },
        {
          title: "Već ste platili posredniku?",
          body: "Kontaktirajte tvrtku radi odustajanja ili povrata novca. Ako smatrate da ste dovedeni u zabludu, javite se zaštiti potrošača (NKFH).",
        },
      ],
      nkfhLinkText: "Zaštita potrošača: nkfh.gov.hu",
    },

    faq: {
      heading: "Česta pitanja",
      items: [
        {
          q: "Koliko košta prijenos režija u Mađarskoj?",
          a: "Prijenos struje, plina, vode, grijanja i odvoza otpada za kućanstva potpuno je besplatan putem e-bejelento.gov.hu, u Kormányablaku ili izravno kod opskrbljivača.",
        },
        {
          q: "Jesu li plaćene posredničke stranice nezakonite?",
          a: "Prema mađarskim vlastima, samo naplaćivanje posredovanja za besplatnu uslugu nije zabranjeno. Međutim, ako stranica ostavlja dojam službenog državnog portala, to može biti zavaravajuća praksa — zbog čega su već provedene istrage i izrečene kazne.",
        },
        {
          q: "Koje režije se mogu prenijeti na e-bejelento.gov.hu?",
          a: "Uključeni opskrbljivači struje, plina, vode i toplinarstva mogu se promijeniti na jednom mjestu. Odvoz otpada obično se rješava zasebno kod lokalnog operatera ili putem MOHU-a (također besplatno).",
        },
        {
          q: "Što ako sam već slučajno platio posredniku?",
          a: "Sačuvajte račun i potvrde, kontaktirajte tvrtku radi otkazivanja ili povrata novca, a ako mislite da ste obmanuti, podnesite prijavu NKFH-u (nkfh.gov.hu).",
        },
        {
          q: "Mogu li besplatno prenijeti ugovore i izravno kod opskrbljivača (npr. MVM)?",
          a: "Da. Ako opskrbljivač nije dostupan na e-bejelento.gov.hu ili želite izravno putem MVM Nexta (struja/plin) ili lokalnog vodovoda, prijenos izravno kod opskrbljivača također je besplatan.",
        },
        {
          q: "Je li ovo službena državna stranica?",
          a: "Ne. Ovo je neovisna informativna stranica stvorena isključivo kako bi pomogla ljudima pronaći prave, besplatne službene portale.",
        },
      ],
    },

    support: {
      badge: "100% neobvezno · Dobrovoljna podrška",
      heading: "Pomozite da ovaj vodič ostane prvi na Googleu",
      body: "Ovaj je vodič potpuno besplatan i nikada ne morate ništa platiti za prijenos režija. Ako vam je stranica uštedjela novac, mali dobrovoljni doprinos pomaže pokriti hosting, poboljšanja i oglase u pretraživanju kako bi i drugi pronašli nas umjesto plaćenih posrednika.",
      cta: "Podrži ovu stranicu",
      cardHint: "Revolut prihvaća i kartice, Apple Pay i Google Pay — nije potreban Revolut račun.",
      micro: "Potpuno dobrovoljno · Otvara vanjsku stranicu za podršku",
    },

    footer: {
      disclaimer:
        "Napomena: Ovo je neovisna informativna stranica bez povezanosti s Vladom Mađarske, Uredom Vlade županije Pešta, e-bejelentőom ili bilo kojim opskrbljivačem. Službeni prijenos uvijek obavite na gore navedenim službenim stranicama.",
      sourceLabel: "Izvorni članak (Telex, mađarski):",
      sourceText: "Izvješće o plaćenim stranicama za prijenos režija",
      updatedLabel: "Posljednje ažuriranje:",
      updatedDate: "29. prosinca 2026.",
    },
  },

  pl: {
    code: "pl",
    label: "PL",
    nativeName: "Polski",
    locale: "pl_PL",
    skipLink: "Przejdź do treści",
    brandName: "Media za darmo HU",
    brandNote: "Niezależny poradnik · To nie strona rządowa",
    langSwitcherLabel: "Wybierz język",

    seo: {
      title: "Przepisanie mediów na Węgrzech za darmo – e-bejelento.gov.hu",
      description:
        "Przepisanie prądu, gazu, wody i ogrzewania na Węgrzech za 0 HUF na e-bejelento.gov.hu lub w Kormányablak. Unikaj płatnych pośredników.",
    },

    hero: {
      badge: "100% za darmo · Oficjalna procedura",
      title: "Przepisanie mediów na Węgrzech jest darmowe — nie płać pośrednikom",
      lead: "Niezależnie od tego, czy kupiłeś, sprzedałeś, odziedziczyłeś czy wynająłeś nieruchomość na Węgrzech, umowy na prąd, gaz, wodę i ogrzewanie możesz przepisać całkowicie bezpłatnie w jednym miejscu — przez oficjalny portal e-bejelento.gov.hu lub osobiście w dowolnym Kormányablak.",
      primaryCta: "Otwórz oficjalny e-bejelento.gov.hu",
      secondaryCta: "Jak to działa",
      urlHintPrefix: "Sprawdź adres:",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "Dlaczego wiele osób wciąż płaci niepotrzebne opłaty?",
      intro:
        "W wynikach Google często pojawiają się prywatne, płatne serwisy pośredniczące o podobnych nazwach lub wyglądzie.",
      warnTitle: "Uważaj na płatne strony pośredników",
      warnBody:
        "Niektóre nieoficjalne strony pobierają dziesiątki tysięcy forintów za formalności, które państwo węgierskie udostępnia bezpłatnie od 2022 roku. Wiele osób dopiero po zapłacie orientuje się, że nie było na oficjalnym portalu. Celowo nie podajemy nazw ani linków do takich stron — poniżej znajdziesz wyłącznie prawdziwe, darmowe opcje.",
      officialTitle: "Oficjalna droga państwowa",
      officialPrice: "0 HUF",
      officialPoints: [
        "Kończy się na .gov.hu (e-bejelento.gov.hu) lub osobiście w Kormányablak.",
        "Nigdy nie prosi o kartę płatniczą ani prowizję.",
        "Prąd, gaz, woda i ogrzewanie w jednym miejscu.",
        "Bezpieczne logowanie przez Ügyfélkapu+ lub DÁP.",
      ],
      paidTitle: "Płatni pośrednicy",
      paidPrice: "Często 10 000+ HUF",
      paidPoints: [
        "Prywatne domeny (zwykle .hu lub .com, nie .gov.hu).",
        "Pobierają opłatę za wypełnienie lub przekazanie formularzy.",
        "Często pojawiają się jako reklamy sponsorowane na górze wyników.",
        "Nie są powiązani z rządem Węgier ani urzędami.",
      ],
    },

    officialLinks: {
      heading: "Oficjalne bezpłatne portale",
      intro: "Korzystaj wyłącznie z tych oficjalnych kanałów, aby bezpłatnie przepisać media.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "Online (zalecane)",
          body: "Zgłoś zmianę odbiorcy prądu, gazu, wody i ogrzewania razem online za pomocą Ügyfélkapu+ lub DÁP.",
          cta: "Przejdź do e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "Osobiście w Kormányablak",
          body: "Jeśli nie masz dostępu online lub wolisz pomoc na miejscu, każdy urząd Kormányablak załatwi to bezpłatnie.",
          cta: "Znajdź Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Wywóz śmieci",
          body: "Wywóz odpadów (hulladékszállítás) zgłasza się zwykle osobno u lokalnego operatora / MOHU — również bezpłatnie.",
          cta: "Odwiedź MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Jak przepisać media za darmo w 3 krokach",
      intro: "Zmianę należy zwykle zgłosić w ciągu 15 dni od przekazania nieruchomości.",
      items: [
        {
          title: "Przygotuj dokumenty",
          body: "Protokół zdawczo-odbiorczy (ze stanami liczników), poprzednie rachunki lub numery liczników, dokument tożsamości oraz umowę kupna, najmu lub spadku.",
        },
        {
          title: "Sprawdź adres strony",
          body: "Upewnij się, że w pasku przeglądarki widnieje e-bejelento.gov.hu. Jeśli strona prosi o kartę płatniczą, zamknij ją.",
        },
        {
          title: "Wyślij bezpłatnie",
          body: "Zaloguj się, wybierz „Felhasználóváltás” (zmiana użytkownika), wpisz dane i załącz dokumenty. W razie potrzeby zgłoś osobno wywóz śmieci.",
        },
      ],
    },

    tips: {
      heading: "Jak sprawdzić, czy jesteś na właściwej stronie?",
      intro: "Cztery szybkie kroki, aby uniknąć zbędnych opłat:",
      items: [
        {
          title: "Szukaj końcówki .gov.hu",
          body: "Uważaj na prywatne domeny, które zawierają „e-bejelento” tylko w środku lub na końcu ścieżki URL.",
        },
        {
          title: "Brak etapu płatności",
          body: "Oficjalne przepisanie kosztuje 0 HUF. Jeśli widzisz cennik lub przycisk zapłaty, to nie jest darmowy portal.",
        },
        {
          title: "Zwracaj uwagę na oznaczenie „Sponsorowane”",
          body: "Pierwsze wyniki w Google to często płatne reklamy — przewiń niżej do prawdziwego linku .gov.hu.",
        },
        {
          title: "Już zapłaciłeś pośrednikowi?",
          body: "Skontaktuj się z firmą w sprawie odstąpienia od umowy lub zwrotu pieniędzy. Jeśli czujesz się wprowadzony w błąd, zgłoś to urzędowi ochrony konsumentów (NKFH).",
        },
      ],
      nkfhLinkText: "Ochrona konsumentów: nkfh.gov.hu",
    },

    faq: {
      heading: "Najczęstsze pytania",
      items: [
        {
          q: "Ile kosztuje przepisanie mediów na Węgrzech?",
          a: "Przepisanie prądu, gazu, wody, ogrzewania i wywozu śmieci dla gospodarstw domowych jest całkowicie bezpłatne przez e-bejelento.gov.hu, w Kormányablak lub bezpośrednio u dostawcy.",
        },
        {
          q: "Czy płatne strony pośredników są nielegalne?",
          a: "Według węgierskich władz samo pobieranie opłaty za załatwienie darmowej usługi nie jest zabronione. Jednak podszywanie się pod oficjalny portal państwowy może być uznane za praktykę wprowadzającą w błąd — prowadzono już w tej sprawie postępowania i nakładano kary.",
        },
        {
          q: "Jakie media można przepisać na e-bejelento.gov.hu?",
          a: "Uczestniczących dostawców prądu, gazu, wody i ogrzewania można zaktualizować w jednym miejscu. Wywóz śmieci zgłasza się zwykle osobno u lokalnego operatora lub przez MOHU (również bezpłatnie).",
        },
        {
          q: "Co zrobić, jeśli już przez pomyłkę zapłaciłem pośrednikowi?",
          a: "Zachowaj fakturę i potwierdzenia, skontaktuj się z firmą w sprawie anulowania/zwrotu, a jeśli uważasz, że wprowadzono Cię w błąd, złóż zgłoszenie do NKFH (nkfh.gov.hu).",
        },
        {
          q: "Czy mogę przepisać media za darmo bezpośrednio u dostawcy (np. MVM)?",
          a: "Tak. Jeśli dostawcy nie ma na e-bejelento.gov.hu lub wolisz załatwić to bezpośrednio w MVM Next (prąd/gaz) albo lokalnych wodociągach, przepisanie bezpośrednio u dostawcy też jest całkowicie darmowe.",
        },
        {
          q: "Czy to jest oficjalna strona rządowa?",
          a: "Nie. To niezależna strona informacyjna stworzona wyłącznie po to, aby pomóc znaleźć prawdziwe, bezpłatne portale rządowe.",
        },
      ],
    },

    support: {
      badge: "100% dobrowolne · Opcjonalne wsparcie",
      heading: "Pomóż utrzymać ten poradnik na szczycie Google",
      body: "Ten poradnik jest całkowicie darmowy — nigdy nie musisz niczego płacić za przepisanie mediów. Jeśli strona pomogła Ci zaoszczędzić pieniądze, drobne dobrowolne wsparcie pomoże pokryć hosting, rozwój i reklamy w wyszukiwarce, aby inni trafiali na nas zamiast na płatnych pośredników.",
      cta: "Wesprzyj tę stronę",
      cardHint: "Revolut obsługuje też karty, Apple Pay i Google Pay — bez konta Revolut.",
      micro: "Całkowicie dobrowolne · Otwiera zewnętrzną stronę wsparcia",
    },

    footer: {
      disclaimer:
        "Uwaga: To niezależna strona informacyjna niezwiązana z rządem Węgier, Urzędem Rządowym Komitatu Pest, e-bejelentő ani żadnym dostawcą mediów. Oficjalnego przepisania dokonuj wyłącznie na powyższych oficjalnych stronach.",
      sourceLabel: "Artykuł źródłowy (Telex, węgierski):",
      sourceText: "Raport o płatnych stronach do przepisywania mediów",
      updatedLabel: "Ostatnia aktualizacja:",
      updatedDate: "29 grudnia 2026",
    },
  },

  fr: {
    code: "fr",
    label: "FR",
    nativeName: "Français",
    locale: "fr_FR",
    skipLink: "Aller au contenu",
    brandName: "Contrats d'énergie gratuits HU",
    brandNote: "Guide indépendant · Pas un site officiel",
    langSwitcherLabel: "Choisir la langue",

    seo: {
      title: "Contrats d'énergie gratuits en Hongrie – e-bejelento.gov.hu",
      description:
        "Transférez électricité, gaz, eau et chauffage en Hongrie pour 0 HUF sur e-bejelento.gov.hu ou au Kormányablak. Évitez les intermédiaires payants.",
    },

    hero: {
      badge: "100 % gratuit · Démarche officielle",
      title: "Transférer ses contrats d'énergie en Hongrie est gratuit — ne payez pas d'intermédiaire",
      lead: "Que vous ayez acheté, vendu, hérité ou loué un logement en Hongrie, vous pouvez transférer gratuitement l'électricité, le gaz, l'eau et le chauffage urbain en un seul endroit sur le portail officiel e-bejelento.gov.hu ou en personne dans n'importe quel Kormányablak.",
      primaryCta: "Ouvrir l'officiel e-bejelento.gov.hu",
      secondaryCta: "Comment ça marche",
      urlHintPrefix: "Vérifiez l'adresse :",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "Pourquoi beaucoup de gens paient-ils des frais inutiles ?",
      intro:
        "Dans les résultats Google, des sites privés payants jouant le rôle d'intermédiaires apparaissent souvent en haut avec des noms ou une présentation similaires.",
      warnTitle: "Attention aux sites tiers payants",
      warnBody:
        "Certains sites non officiels facturent des dizaines de milliers de forints pour une démarche que l'État hongrois propose gratuitement depuis 2022. Beaucoup ne réalisent qu'après avoir payé qu'ils n'étaient pas sur le portail officiel. Nous ne citons ni ne lions volontairement aucun de ces sites — seules les vraies options gratuites figurent ci-dessous.",
      officialTitle: "Voie officielle publique",
      officialPrice: "0 HUF",
      officialPoints: [
        "Se termine par .gov.hu (e-bejelento.gov.hu) ou en personne au Kormányablak.",
        "Ne demande jamais de carte bancaire ni de frais de dossier.",
        "Électricité, gaz, eau et chauffage urbain au même endroit.",
        "Connexion sécurisée via Ügyfélkapu+ ou DÁP.",
      ],
      paidTitle: "Intermédiaires payants",
      paidPrice: "Souvent 10 000+ HUF",
      paidPoints: [
        "Domaines privés (généralement .hu ou .com, pas .gov.hu).",
        "Facturent le remplissage ou la transmission de formulaires.",
        "Apparaissent souvent comme annonces sponsorisées en haut de Google.",
        "Sans lien avec le gouvernement hongrois ni les autorités.",
      ],
    },

    officialLinks: {
      heading: "Portails officiels gratuits",
      intro: "Utilisez uniquement ces canaux officiels pour transférer gratuitement vos contrats.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "En ligne (recommandé)",
          body: "Déclarez ensemble le changement de titulaire pour l'électricité, le gaz, l'eau et le chauffage avec Ügyfélkapu+ ou DÁP.",
          cta: "Aller sur e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "En personne au Kormányablak",
          body: "Sans accès en ligne ou pour être accompagné, tout guichet Kormányablak effectue la démarche gratuitement.",
          cta: "Trouver un Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Collecte des déchets",
          body: "La collecte des déchets (hulladékszállítás) se déclare généralement à part auprès de l'opérateur local / MOHU — également gratuitement.",
          cta: "Visiter MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Transférer vos contrats gratuitement en 3 étapes",
      intro: "La déclaration doit généralement être faite dans les 15 jours suivant la remise des clés.",
      items: [
        {
          title: "Rassemblez vos documents",
          body: "État des lieux / procès-verbal de remise (avec relevés de compteurs), anciennes factures ou numéros de compteur, pièce d'identité et acte de vente, bail ou succession.",
        },
        {
          title: "Vérifiez l'adresse web",
          body: "Assurez-vous que votre navigateur affiche bien e-bejelento.gov.hu. Si un site demande une carte bancaire, fermez-le.",
        },
        {
          title: "Envoyez gratuitement",
          body: "Connectez-vous, choisissez « Felhasználóváltás » (changement d'utilisateur), saisissez les informations et téléversez les pièces. Déclarez les déchets séparément si besoin.",
        },
      ],
    },

    tips: {
      heading: "Comment être sûr d'être sur le bon site ?",
      intro: "Quatre vérifications rapides pour éviter des frais inutiles :",
      items: [
        {
          title: "Cherchez .gov.hu à la fin",
          body: "Méfiez-vous des domaines privés qui n'incluent « e-bejelento » qu'à l'intérieur de l'URL.",
        },
        {
          title: "Aucune étape de paiement",
          body: "Le transfert officiel coûte 0 HUF. Si vous voyez des tarifs ou un bouton de paiement, ce n'est pas le portail gratuit.",
        },
        {
          title: "Repérez la mention « Sponsorisé »",
          body: "Les premiers résultats Google sont souvent des publicités payantes — descendez jusqu'au vrai lien .gov.hu.",
        },
        {
          title: "Vous avez déjà payé un intermédiaire ?",
          body: "Contactez l'entreprise pour demander une rétractation ou un remboursement. Si vous vous estimez trompé, signalez-le à la protection des consommateurs (NKFH).",
        },
      ],
      nkfhLinkText: "Protection des consommateurs : nkfh.gov.hu",
    },

    faq: {
      heading: "Questions fréquentes",
      items: [
        {
          q: "Combien coûte le transfert des contrats d'énergie en Hongrie ?",
          a: "Le transfert de l'électricité, du gaz, de l'eau, du chauffage urbain et des déchets pour les particuliers est totalement gratuit via e-bejelento.gov.hu, un Kormányablak ou directement chez le fournisseur.",
        },
        {
          q: "Les sites intermédiaires payants sont-ils illégaux ?",
          a: "Selon les autorités hongroises, facturer une prestation d'aide pour une démarche gratuite n'est pas illégal en soi. En revanche, imiter un portail officiel peut constituer une pratique commerciale trompeuse — des enquêtes et amendes ont déjà été prononcées.",
        },
        {
          q: "Quels services peut-on transférer sur e-bejelento.gov.hu ?",
          a: "Les fournisseurs partenaires d'électricité, de gaz, d'eau et de chauffage urbain peuvent être mis à jour au même endroit. Les déchets se déclarent généralement à part auprès de l'opérateur local ou de MOHU (gratuitement aussi).",
        },
        {
          q: "Que faire si j'ai déjà payé un intermédiaire par erreur ?",
          a: "Conservez la facture et les confirmations, contactez l'entreprise au sujet de l'annulation ou du remboursement, et en cas de tromperie présumée, signalez-le à la NKFH (nkfh.gov.hu).",
        },
        {
          q: "Puis-je aussi faire le transfert gratuitement directement chez le fournisseur (ex. MVM) ?",
          a: "Oui. Si un fournisseur n'est pas sur e-bejelento.gov.hu ou si vous préférez contacter directement MVM Next (électricité/gaz) ou la compagnie d'eau locale, la démarche directe est également gratuite.",
        },
        {
          q: "Ce site est-il un site officiel du gouvernement ?",
          a: "Non. C'est une page d'information indépendante créée uniquement pour aider à trouver les vrais portails officiels gratuits.",
        },
      ],
    },

    support: {
      badge: "100 % facultatif · Soutien volontaire",
      heading: "Aidez ce guide gratuit à rester en tête sur Google",
      body: "Ce guide est entièrement gratuit et vous n'avez jamais rien à payer pour transférer vos contrats. Si cette page vous a fait économiser de l'argent, une petite contribution volontaire aide à couvrir l'hébergement, les améliorations et la publicité de recherche afin que d'autres nous trouvent plutôt que des intermédiaires payants.",
      cta: "Soutenir ce site",
      cardHint: "Revolut accepte aussi cartes bancaires, Apple Pay et Google Pay — sans compte Revolut.",
      micro: "Entièrement facultatif · Ouvre une page de soutien externe",
    },

    footer: {
      disclaimer:
        "Avertissement : Ce site est une page d'information indépendante sans lien avec le gouvernement hongrois, le bureau gouvernemental du comitat de Pest, e-bejelentő ou un fournisseur d'énergie. Effectuez toujours vos démarches sur les sites officiels ci-dessus.",
      sourceLabel: "Article source (Telex, hongrois) :",
      sourceText: "Enquête sur les sites payants de transfert de contrats",
      updatedLabel: "Dernière mise à jour :",
      updatedDate: "29 décembre 2026",
    },
  },

  es: {
    code: "es",
    label: "ES",
    nativeName: "Español",
    locale: "es_ES",
    skipLink: "Ir al contenido",
    brandName: "Suministros Gratis HU",
    brandNote: "Guía independiente · No es un sitio oficial",
    langSwitcherLabel: "Elegir idioma",

    seo: {
      title: "Suministros en Hungría gratis (0 HUF) – e-bejelento.gov.hu",
      description:
        "Cambia el titular de luz, gas, agua y calefacción en Hungría por 0 HUF en e-bejelento.gov.hu o en un Kormányablak. Evita intermediarios de pago.",
    },

    hero: {
      badge: "100 % gratis · Trámite oficial",
      title: "Cambiar los suministros en Hungría es gratis — no pagues a intermediarios",
      lead: "Si has comprado, vendido, heredado o alquilado una vivienda en Hungría, puedes cambiar el titular de luz, gas, agua y calefacción completamente gratis en un solo lugar: el portal oficial e-bejelento.gov.hu o en persona en cualquier Kormányablak.",
      primaryCta: "Abrir el oficial e-bejelento.gov.hu",
      secondaryCta: "Cómo funciona",
      urlHintPrefix: "Comprueba la dirección:",
      urlHintSuffix: "(0 HUF, .gov.hu)",
    },

    situation: {
      heading: "¿Por qué mucha gente sigue pagando comisiones innecesarias?",
      intro:
        "En Google suelen aparecer sitios privados de intermediación de pago en los primeros puestos con nombres o diseños parecidos.",
      warnTitle: "Cuidado con los sitios web de pago de terceros",
      warnBody:
        "Algunas páginas no oficiales cobran decenas de miles de florines por un trámite que el Estado húngaro ofrece gratis desde 2022. Muchas personas solo se dan cuenta después de pagar de que no estaban en el portal oficial. No nombramos ni enlazamos ningún sitio de este tipo — abajo solo encontrarás las opciones oficiales gratuitas.",
      officialTitle: "Vía oficial estatal",
      officialPrice: "0 HUF",
      officialPoints: [
        "Termina en .gov.hu (e-bejelento.gov.hu) o en persona en un Kormányablak.",
        "Nunca pide tarjeta bancaria ni gastos de gestión.",
        "Luz, gas, agua y calefacción en un solo lugar.",
        "Acceso seguro con Ügyfélkapu+ o DÁP.",
      ],
      paidTitle: "Intermediarios de pago",
      paidPrice: "A menudo 10.000+ HUF",
      paidPoints: [
        "Dominios privados (normalmente .hu o .com, no .gov.hu).",
        "Cobran por rellenar o reenviar formularios.",
        "Suelen aparecer como anuncios patrocinados arriba del todo.",
        "No están vinculados al gobierno húngaro ni a las autoridades.",
      ],
    },

    officialLinks: {
      heading: "Portales oficiales gratuitos",
      intro: "Utiliza únicamente estos canales oficiales para cambiar tus suministros sin coste.",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "En línea (recomendado)",
          body: "Solicita el cambio de titular de luz, gas, agua y calefacción a la vez con Ügyfélkapu+ o DÁP.",
          cta: "Ir a e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "En persona en un Kormányablak",
          body: "Si no tienes acceso en línea o prefieres ayuda presencial, cualquier oficina Kormányablak lo gestiona gratis.",
          cta: "Buscar un Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "Recogida de residuos",
          body: "La recogida de basura (hulladékszállítás) suele comunicarse aparte al proveedor local / MOHU — también gratis.",
          cta: "Visitar MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "Cómo cambiar los suministros gratis en 3 pasos",
      intro: "Por lo general, el cambio debe comunicarse dentro de los 15 días posteriores a la entrega de la vivienda.",
      items: [
        {
          title: "Prepara tus documentos",
          body: "Acta de entrega (con lecturas de contadores), facturas anteriores o números de contador, documento de identidad y contrato de compraventa, alquiler o herencia.",
        },
        {
          title: "Verifica la dirección web",
          body: "Confirma que tu navegador muestra e-bejelento.gov.hu. Si una página pide tarjeta bancaria, ciérrala.",
        },
        {
          title: "Envíalo gratis",
          body: "Inicia sesión, elige «Felhasználóváltás» (cambio de usuario), introduce los datos y sube los documentos. Notifica la basura aparte si hace falta.",
        },
      ],
    },

    tips: {
      heading: "¿Cómo saber que estás en el sitio real?",
      intro: "Cuatro comprobaciones rápidas para evitar pagos innecesarios:",
      items: [
        {
          title: "Busca .gov.hu al final",
          body: "Desconfía de dominios privados que solo incluyen «e-bejelento» dentro de la ruta URL.",
        },
        {
          title: "No hay paso de pago",
          body: "El trámite oficial cuesta 0 HUF. Si ves tarifas o un botón de pago, no es el portal gratuito.",
        },
        {
          title: "Fíjate en la etiqueta «Patrocinado»",
          body: "Los primeros resultados de Google suelen ser anuncios de pago — baja hasta el enlace real .gov.hu.",
        },
        {
          title: "¿Ya pagaste a un intermediario?",
          body: "Contacta con la empresa para pedir desistimiento o reembolso. Si te sentiste engañado, puedes denunciarlo ante protección al consumidor (NKFH).",
        },
      ],
      nkfhLinkText: "Protección al consumidor: nkfh.gov.hu",
    },

    faq: {
      heading: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cuánto cuesta cambiar el titular de los suministros en Hungría?",
          a: "Cambiar luz, gas, agua, calefacción y recogida de residuos para viviendas es completamente gratis mediante e-bejelento.gov.hu, un Kormányablak o directamente con el proveedor.",
        },
        {
          q: "¿Son ilegales las webs intermediarias de pago?",
          a: "Según las autoridades húngaras, cobrar por gestionar un trámite gratuito no es ilegal en sí mismo. Sin embargo, imitar un portal oficial puede ser una práctica comercial engañosa — por ello ya ha habido investigaciones y multas.",
        },
        {
          q: "¿Qué suministros se pueden cambiar en e-bejelento.gov.hu?",
          a: "Los proveedores adheridos de luz, gas, agua y calefacción pueden actualizarse en un solo lugar. La recogida de residuos suele gestionarse aparte con el operador local o MOHU (también gratis).",
        },
        {
          q: "¿Qué hago si ya pagué a un intermediario por error?",
          a: "Guarda la factura y las confirmaciones, escribe a la empresa sobre cancelación o reembolso y, si crees que te engañaron, presenta una reclamación ante NKFH (nkfh.gov.hu).",
        },
        {
          q: "¿También es gratis hacerlo directamente con el proveedor (p. ej. MVM)?",
          a: "Sí. Si un proveedor no figura en e-bejelento.gov.hu o prefieres gestionarlo directamente con MVM Next (luz/gas) o la empresa local de agua, el cambio directo con el proveedor también es gratis.",
        },
        {
          q: "¿Es esta una página oficial del gobierno?",
          a: "No. Es una página informativa independiente creada únicamente para ayudar a encontrar los verdaderos portales oficiales gratuitos.",
        },
      ],
    },

    support: {
      badge: "100 % opcional · Apoyo voluntario",
      heading: "Ayuda a mantener esta guía gratuita arriba en Google",
      body: "Esta guía es completamente gratis y nunca tienes que pagar nada por cambiar tus suministros. Si esta página te ahorró dinero, una pequeña aportación voluntaria ayuda a cubrir el alojamiento, mejoras y anuncios de búsqueda para que otros nos encuentren en lugar de a intermediarios de pago.",
      cta: "Apoyar este sitio",
      cardHint: "Revolut también acepta tarjetas, Apple Pay y Google Pay — sin necesidad de cuenta Revolut.",
      micro: "Totalmente voluntario · Abre una página externa de apoyo",
    },

    footer: {
      disclaimer:
        "Aviso: Este es un sitio informativo independiente sin relación con el Gobierno de Hungría, la Oficina Gubernamental del condado de Pest, e-bejelentő ni ningún proveedor. Realiza siempre el trámite oficial en los enlaces oficiales de arriba.",
      sourceLabel: "Artículo fuente (Telex, húngaro):",
      sourceText: "Informe sobre webs de pago de cambio de suministros",
      updatedLabel: "Última actualización:",
      updatedDate: "29 de diciembre de 2026",
    },
  },

  zh: {
    code: "zh",
    label: "ZH",
    nativeName: "中文",
    locale: "zh_CN",
    skipLink: "跳转到正文",
    brandName: "匈牙利免费水电过户",
    brandNote: "独立指南 · 非政府网站",
    langSwitcherLabel: "选择语言",

    seo: {
      title: "匈牙利水电气免费过户（0 福林）– e-bejelento.gov.hu",
      description:
        "在匈牙利通过官方平台 e-bejelento.gov.hu 或 Kormányablak 窗口免费办理电、燃气、水和供暖过户（0 福林），远离收费中介网站。",
    },

    hero: {
      badge: "100% 免费 · 官方办理渠道",
      title: "匈牙利水电气过户完全免费 — 不要花钱找中介",
      lead: "无论您在匈牙利买房、卖房、继承还是租房，都可以通过官方平台 e-bejelento.gov.hu 或亲自前往任意 Kormányablak 政府窗口，一站式免费办理电、燃气、水和集中供暖合同过户。",
      primaryCta: "打开官方 e-bejelento.gov.hu",
      secondaryCta: "如何办理",
      urlHintPrefix: "请核对网址：",
      urlHintSuffix: "（0 福林，.gov.hu）",
    },

    situation: {
      heading: "为什么很多人仍然花冤枉钱？",
      intro:
        "在 Google 搜索中，一些私营收费中介网站经常靠前显示，并使用相似的名称或页面设计。",
      warnTitle: "警惕收费第三方网站",
      warnBody:
        "部分非官方网站会收取数万福林的代办费，而匈牙利政府自 2022 年起就已提供完全免费的官方服务。许多人直到付款后才发现自己打开的不是政府官网。我们刻意不提及也不链接任何收费中介网站——下方仅列出真正的免费官方渠道。",
      officialTitle: "官方免费渠道",
      officialPrice: "0 福林",
      officialPoints: [
        "网址以 .gov.hu 结尾（e-bejelento.gov.hu），或亲自前往 Kormányablak。",
        "绝不会要求提供银行卡或支付手续费。",
        "在一个平台同时办理电、燃气、水和集中供暖过户。",
        "使用 Ügyfélkapu+ 或 DÁP 安全登录。",
      ],
      paidTitle: "收费中介网站",
      paidPrice: "常为 10,000+ 福林",
      paidPoints: [
        "私人域名（通常为 .hu 或 .com，而非 .gov.hu）。",
        "收取填表或转交材料的代办费用。",
        "常以赞助广告形式出现在搜索结果顶部。",
        "与匈牙利政府或官方机构无任何关联。",
      ],
    },

    officialLinks: {
      heading: "官方免费入口",
      intro: "请仅通过以下官方渠道免费办理住宅水电气过户。",
      cards: [
        {
          featured: true,
          domain: "e-bejelento.gov.hu",
          title: "在线办理（推荐）",
          body: "使用 Ügyfélkapu+ 或 DÁP 登录，在线一站式提交电、燃气、水和集中供暖的用户变更申请。",
          cta: "前往 e-bejelentő",
          linkKey: "eBejelento",
        },
        {
          featured: false,
          domain: "kormanyablak.hu",
          title: "前往 Kormányablak 窗口",
          body: "如果没有线上账号或需要现场协助，可在匈牙利任意 Kormányablak 政府窗口免费办理。",
          cta: "查找 Kormányablak",
          linkKey: "kormanyablak",
        },
        {
          featured: false,
          domain: "mohu.hu",
          title: "垃圾清运",
          body: "垃圾清运（hulladékszállítás）通常需单独向当地服务商或 MOHU 申报——同样免费。",
          cta: "访问 MOHU",
          linkKey: "mohu",
        },
      ],
    },

    steps: {
      heading: "3 步免费完成水电气过户",
      intro: "通常应在房屋交接后 15 天内提交变更申请。",
      items: [
        {
          title: "准备材料",
          body: "房屋交接单（含水电气表读数）、过往账单或表号、身份证件，以及买卖、租赁或继承合同。",
        },
        {
          title: "核对网址",
          body: "确认浏览器地址栏显示的是 e-bejelento.gov.hu。如果网站要求填写银行卡，请立即关闭。",
        },
        {
          title: "免费提交",
          body: "登录后选择“Felhasználóváltás”（用户变更），填写信息并上传材料。如有需要，请单独申报垃圾清运。",
        },
      ],
    },

    tips: {
      heading: "如何确认打开的是真官网？",
      intro: "四项快速检查，避免多余开销：",
      items: [
        {
          title: "认准 .gov.hu 结尾",
          body: "警惕仅在网址中间或路径中包含“e-bejelento”的私人域名。",
        },
        {
          title: "没有任何付款步骤",
          body: "官方过户费用为 0 福林。如果看到价格套餐或付款按钮，就不是免费官方平台。",
        },
        {
          title: "留意“赞助商/广告”标签",
          body: "Google 顶部结果往往是付费广告，请向下滚动找到真正的 .gov.hu 链接。",
        },
        {
          title: "已经误付给中介？",
          body: "请联系该公司申请撤回或退款；如认为页面存在误导，可向消费者保护机构（NKFH）投诉。",
        },
      ],
      nkfhLinkText: "消费者保护：nkfh.gov.hu",
    },

    faq: {
      heading: "常见问题",
      items: [
        {
          q: "在匈牙利办理水电气过户需要多少钱？",
          a: "通过 e-bejelento.gov.hu、Kormányablak 窗口或直接联系供应商办理居民电、燃气、水、集中供暖及垃圾清运过户均完全免费。",
        },
        {
          q: "收费中介网站合法吗？",
          a: "根据匈牙利官方说明，私营公司为免费服务提供收费代办本身并不违法；但如果通过页面设计让人误以为是官方政府网站，则可能构成误导性商业行为，相关部门已对此开展调查并处以罚款。",
        },
        {
          q: "e-bejelento.gov.hu 可以办理哪些过户？",
          a: "已接入系统的电力、燃气、水和集中供暖供应商均可在此一站式变更。垃圾清运通常需单独向当地运营商或 MOHU 申报（同样免费）。",
        },
        {
          q: "如果已经不小心向中介付款了怎么办？",
          a: "请保留发票和确认邮件，联系该公司了解取消或退款条款；如认为对方通过仿冒官网误导了您，可向国家贸易与消费者保护局（nkfh.gov.hu）举报。",
        },
        {
          q: "直接联系供应商（如 MVM）办理过户也免费吗？",
          a: "是的。如果某供应商未接入 e-bejelento.gov.hu，或您更希望直接联系 MVM Next（电/燃气）及当地水务/供暖公司，通过其官网、邮件或营业厅直接办理过户同样完全免费。",
        },
        {
          q: "本网站是政府官方网站吗？",
          a: "不是。这是一个独立的信息指南网站，唯一目的是帮助大家找到真正免费的官方办理平台。",
        },
      ],
    },

    support: {
      badge: "100% 自愿 · 可选支持",
      heading: "帮助本免费指南保持在 Google 搜索前列",
      body: "本指南完全免费，您办理水电气过户也无需支付任何费用。如果本页帮您省下了一笔钱，欢迎通过小额自愿捐助支持网站托管、内容改进与搜索广告，让更多人找到这里而非收费中介。",
      cta: "支持本网站",
      cardHint: "Revolut 也支持银行卡、Apple Pay 和 Google Pay，无需注册 Revolut 账号。",
      micro: "完全自愿 · 将打开外部支持页面",
    },

    footer: {
      disclaimer:
        "免责声明：本网站为独立信息网站，与匈牙利政府、佩斯州政府办公室、e-bejelentő 或任何公用事业供应商无任何关联。请务必通过上方官方链接完成正式过户。",
      sourceLabel: "参考报道（Telex，匈牙利语）：",
      sourceText: "关于收费水电气过户网站的报道",
      updatedLabel: "最后更新：",
      updatedDate: "2026年12月29日",
    },
  },
};
