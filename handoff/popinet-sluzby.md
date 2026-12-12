# POPInet · zkrácené předání pro web služeb

Zkopíruj tento soubor a doplň odkazy na návrh. Výchozí volby níže stačí pro
první koncept. Jiné pohledy přidej podle [obecné předlohy](README.md).
Odevzdat lze samotný vyplněný soubor, náhledy a [původ podkladů](RIGHTS.md).

| Údaj | Vyplnit |
| --- | --- |
| Název a krátké ID | Název, `kratke-id` |
| Revize a odkaz na zdroj | `r1`, odkaz na konkrétní verzi návrhu |
| Cílová skupina a první krok návštěvníka | Doplň |
| Katalog | Název a popis v češtině a angličtině |
| Náhledy | Odkazy nebo soubory pro desktop a mobil |
| Práva | Odkaz na vyplněný přehled |

## Pohledy a jejich části

| Pohled | Výchozí volba | Co ukázat a rozhodnout |
| --- | --- | --- |
| Úvod · `home.page` | Fotografický úvod `chef-hero` | Text z názvu a popisu projektu. Vyber **služby označené pro úvod** nebo **všechny publikované služby**. Ukaž verzi bez fotografie a bez služeb. |
| Výpis · `service.archive` | Karty `service-card-grid` v jednom sloupci | Každá položka vede na detail vlastní služby. Ukaž stav bez fotografie a prázdný výsledek filtru. Uveď počet sloupců na desktopu a mobilu, pokud měníš předvolbu. |
| Detail · `service.single` | Klíčové údaje nahoře `service-detail` | Název, stručný a podrobný popis, cena, měna a délka služby. Ukaž, co se schová bez ceny nebo fotky. **Rezervovat** směřuje na právě prohlíženou službu, pokud to projekt umožní. |
| Hlavička, navigace a patička | Běžný vzhled projektu | Použij jeho značku a odkazy. Doplň snímek otevřeného mobilního menu. Pokud navrhuješ vlastní variantu, uveď její rozsah a vazbu na [profil POPInet](../products/popinet/components.md). |

U každého pohledu připiš změny proti předvolbě. Cenám, textům a fotkám
vyznač místa v návrhu, aby je správce mohl měnit ze stávajících editorů.

## Před převodem

- Uveď jednu výchozí variantu pro každý pohled v rozsahu.
- Pojmenuj hlavní akci a její cíl. Odkaz k detailu služby sestavuje produkt.
- Ukaž dlouhý český název, službu bez ceny nebo fotky a prázdný výpis.
- Ověř mobilní menu a dostupnost snímků pro příjemce.
- Rozšíření mimo profil označ k posouzení týmem POPInet.

Vývojář při převodu doplní schválené identifikátory a ověří manifest.
[Vyplněný příklad Studio služeb](../examples/studio-sluzeb/README.md)
ukazuje stejný rozsah včetně kontrolovatelné tabulky vazeb.
