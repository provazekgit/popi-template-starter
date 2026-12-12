# Studio služeb · vyplněné předání

| Údaj | Příklad |
| --- | --- |
| ID a revize | `studio-sluzeb` · `r1` |
| Produkt | POPInet · `popinet.sections@1.0.0` |
| Cíl | Vybrat službu, zjistit cenu a přejít k poptávce nebo rezervaci. |
| Předání | [Vazby](bindings.csv), [data](fixtures.json), [manifest](manifest.json), [práva](RIGHTS.md) |
| Vizuál | V rozbaleném ZIPu otevři `preview.html` v prohlížeči a zúž okno pro mobil. |

| Pohled | Výchozí varianta | Chování |
| --- | --- | --- |
| Úvod | `studio-home` | Přehled nabídky. Bez úvodní fotografie použije dostupnou fotku z galerie, jinak pozadí bez fotky. |
| Výpis služeb | `studio-list` | Jeden sloupec, existující služby projektu. Bez fotografie je dostupná ikona služby. |
| Detail služby | `studio-detail` | Název a klíčové údaje nahoře. Rezervaci poskytuje POPInet podle možností služby. |

Ukázkové hodnoty jsou oddělené od manifestu. Jména, ceny, texty a
kontakty v souboru `fixtures.json` jsou fiktivní. HTML je offline
vizuální ukázka, která nic neodesílá. Obsahuje i další části pro
inspiraci. Jejich režimy jsou popsány v [ukázce všech pohledů](../../products/popinet/examples/README.md).

Technické předání uvádí výchozí varianty v tabulce výše a všechny
použité vazby, akce a náhrady v CSV. Výpis má jeden sloupec na mobilu
i desktopu. Odkaz na detail sestavuje POPInet z existující služby.
Odkaz z detailu vede na offline ukázku rezervace. V manifestu
detailu je registrovaná akce `booking.currentService` pro rezervaci.
Při převodu se řiď manifestem a schválenými akcemi produktu.

[Zkušební zadání pro jiného návrháře](../../docs/pilotni-zadani-sluzby.md)
lze použít samostatně bez vyplněného příkladu.
