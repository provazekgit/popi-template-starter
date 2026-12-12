# Předloha odevzdání designu

| Položka | Vyplnit |
| --- | --- |
| Název a stabilní ID | Název; `kratke-id` |
| Cílový produkt a profil | Produkt, renderer a revize profilu |
| Revize předání | `r1`, při schválené následné změně `r2` |
| Zdroj návrhu | Nástroj, odkaz, verze nebo datum snímku |
| Katalog | Název a stručný popis česky a anglicky |
| Rozsah a cílové publikum | Hlavní úkol návštěvníka, typ webu |
| Kontaktní osoba | Uveď jen v soukromém předání |
| Převzetí | Stav, revize, výsledek kontroly |

Pro úvod, výpis a detail služeb v POPInet použij [zkrácené předání](popinet-sluzby.md).

## Vizuál a chování

Sepiš barevné role, písmo a původ fontu, měřítko mezer,
layout desktop/mobil, pořadí částí, přechod menu a klávesnicové stavy.
U každého odlišného detailu nebo archivu popiš jeho účel.
Layout a text při 390 px a 1280 px ověř v běžném i krajním stavu.
Přilož náhledy nebo odkaz na označenou revizi. Výchozí varianta musí být jasná.

## Soubory a kontrola

- [ ] Vyplněné [vazby pohledů a komponent](bindings.csv), včetně přechodu na detail.
- [ ] Úvod, výpis a detail odpovídají dohodnutému rozsahu.
- [ ] Značka, hlavička, navigace a patička mají výchozí chování.
- [ ] Dlouhý text, prázdný výpis, chybějící fotografie a neplatné pole mají návrh.
- [ ] U mapy a formuláře jsou vidět potřebné stavy, pokud jsou v rozsahu.
- [ ] Náhledy jsou dostupné příjemci a [práva](RIGHTS.md) jsou doložená.
- [ ] Navržené rozšíření mimo profil je označené k posouzení.

Vlož export povolených podkladů do `source/` a snímky do `previews/`,
nebo uveď odkazy. V CSV je `missing_state` slovní popis pro návrháře,
`fallback` volitelný identifikátor schválené náhrady pro manifest. Akci
lze v CSV uvést i na řádku bez obsahového pole. Manifest je volitelný pro návrháře.
