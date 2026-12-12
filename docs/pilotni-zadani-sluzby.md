# Zkušební zadání pro návrháře

## Zadání k předání

Navrhni web fiktivního Studia služeb pro malé týmy. Návštěvník přijde
na úvod, najde konzultaci v seznamu a na detailu zjistí cenu a délku.
Jeho další krok je rezervace vybrané služby. Použij Figma, Claude Design
nebo vlastní nástroj. Podklady můžeš odevzdat bez GitHubu.

Pracuj s [fiktivními daty Studia služeb](../examples/studio-sluzeb/fixtures.json).
Připrav úvod, výpis a detail. V detailu použij také případ bez ceny.
Na výpisu ukaž prázdný filtr a kartu bez fotografie. Na mobilu přilož stav
otevřené navigace. Vyplň [zkrácené předání](../handoff/popinet-sluzby.md)
a uveď původ podkladů. Odkazy na návrh nebo statické náhledy stačí.

## Kontrola po odevzdání

Předávající dostane pouze zadání, předlohu a fiktivní data. Příjemce
použije [profil POPInet](../products/popinet/README.md) k převodu
na manifest. U každé nepřeveditelné volby zaznamená dotaz k předání.

1. Z úvodu musí být zřejmý zdroj služeb a chování při prázdném výběru.
2. Z výpisu musí být jasné rozložení, vazba na publikovaný obsah,
   náhrada fotografie a přechod na správný detail.
3. Detail musí mít zdroj názvu, ceny a délky, prázdný stav a cíl rezervace.
4. Výsledný manifest projde `npm run validate -- <manifest.json>`.
   Pokud se balíček ověřuje v produktu, použij chráněný náhled na stagingu
   a porovnej jej s odevzdanými obrazovkami.

Pro zpětnou vazbu stačí zaznamenat tři údaje. Co bylo potřeba vysvětlit,
co v předloze chybělo a co po převodu vypadalo jinak.
