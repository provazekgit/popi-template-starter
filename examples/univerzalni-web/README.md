# Univerzální ukázka · Ateliér Zelená dílna

Použij `obsah.json` jako stejná fiktivní data pro všechny návrhové nástroje.
Po rozbalení ZIPu otevři **`web/varianty.html`** pro porovnání nebo
**`web/index.html`** pro čistý pohled návštěvníka. Ukázka běží offline,
bez účtu, datového importu nebo instalace závislostí.

| Co si prohlédnout | Kde |
| --- | --- |
| Přepínatelné varianty a mobilní mockup | [Katalog variant](web/varianty.html) |
| Úvod, kontakt, hlavička, navigace a patička | [Úvod](web/index.html), [Kontakt](web/kontakt.html) |
| Karty a kompaktní ceník, detail s cenou i bez ceny | [Služby](web/sluzby.html), [Ceník](web/cenik.html) |
| Archivy a samostatné detaily | [Články](web/blog.html), [Produkty](web/produkty.html), [Reference](web/reference.html), [Recenze](web/recenze.html) |
| Vlastní stránky, galerie a alba | [Přehled stránek](web/stranky.html), [Galerie](web/galerie.html) |
| Poptávka, zpráva a rezervace | [Formuláře z kontaktu](web/kontakt.html), poptávka nebo rezervace z detailu položky |
| Prázdný archiv, neznámá cena, dlouhý titulek, chybějící foto | [Prázdný výpis](web/sluzby-prazdne.html), druhá služba a druhý článek |

## Oborové příklady

[Ukázky napříč obory](web/obory.html) používají stejnou skladbu obsahu pro
řemeslníka, sportovní centrum, masérské studio a malou firmu. Strojově
čitelné podklady jsou v [obory.json](obory.json). Slouží jako náměty pro
alternativní návrhy. Plně proklikový web používá data Ateliéru Zelená dílna.

Řemeslník má jako hlavní krok poptávku a může vypustit produkty. Sportovní
centrum pracuje s rezervací lekce a kapacitou z rezervačního systému.
Masérské studio používá výběr termínu a může ukázat dárkový poukaz.
Malá firma může propojit katalog s obchodní poptávkou.

## Jak příklad použít jako předlohu

1. Vyber pohledy, které potřebuješ. Při návrhu vždy drž dvojici výpis
   a detail stejné položky. Mezi variantami použij stejná data.
2. Pro Figma označ obrazovky podle [mapy pohledů](pohledy.md).
   Pro Claude Design, Stitch nebo ChatGPT přilož stejné JSON a
   [zadání pro nástroj](../../docs/prompt.md).
3. Zapiš výchozí varianty, obsahové vazby, akce a stavy do
   [předlohy předání](../../handoff/README.md).
4. Potřebuješ-li technickou referenci pro POPInet, použij
   [příklad manifestu všech pohledů](../../products/popinet/examples/all-views.json).
   JSON s fiktivními daty slouží návrhářům a k tvorbě náhledu.

Popisy, ceny a ilustrace jsou vytvořené pro veřejnou ukázku.
Offline formuláře nic neodesílají, termíny a mapové rozhraní jsou
vizuální příklady. Přehled vlastních stránek a obrazovka alba slouží
jako návrh navigace. V současném manifestu se archiv stránek ani
samostatný detail galerie neregistrují jako nový pohled.

## Udržování ukázky

Změň `obsah.json` a spusť z kořene starteru
`node scripts/build-universal-preview.mjs`. Vygenerované stránky jsou
součástí ZIPu. GitHub zobrazuje soubory HTML jako zdroj, offline
náhled se otevře až v prohlížeči z rozbaleného adresáře.
