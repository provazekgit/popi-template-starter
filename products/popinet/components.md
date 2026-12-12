# Pohledy, komponenty a návrhové stavy POPInet

[Úplný příklad manifestu](examples/all-views.json) obsahuje každou
komponentu níže a její minimální vazby. Podrobné klíče, povolené zdroje a
parametry ověř ve [snímku schématu](snapshot/template-manifest.mjs).
Příklady v této tabulce patří k profilu `popinet.sections@1.0.0`.

| Pohled | Registrované komponenty | Co převzít a co navrhnout |
| --- | --- | --- |
| `home.page` | `chef-hero`, `salon-home` | Jméno a popis projektu, desktop a mobil, nabídka služeb a hlavní akce. Ukaž stav bez fotografie a bez vybraných služeb. Salonová varianta může obsahovat oborové popisky. |
| `service.archive` | `service-card-grid`, `salon-price-list` | Publikované služby, karty nebo seskupený ceník. Ukaž kategorie, prázdný filtr, službu bez obrázku a bez ceny. |
| `service.single` | `service-detail` | Název, stručný a podrobný popis, cena, měna a délka. Ukaž dostupnou a nedostupnou rezervaci podle konfigurace projektu. |
| `blog.archive` | `blog-card-grid` | Články, prázdný archiv, dlouhý titulek a článek bez fotografie. |
| `blog.single` | `blog-detail` | Titulek, perex, tělo a dostupná média. |
| `product.archive` | `product-card-grid` | Lokální produkty POPInet, karty bez ceny či fotografie, prázdný katalog. |
| `product.single` | `product-detail` | Název produktu, editovatelný popis a cenu podle produktového zdroje. |
| `reference.archive` | `reference-grid` | Publikované reference s prázdným stavem. |
| `reference.single` | `reference-detail` | Příběh, titul a volitelná galerie. |
| `review.archive` | `review-grid` | Seznam recenzí a jeho stav bez položek. |
| `review.single` | `review-detail` | Citace, dostupný autor a hodnocení. |
| `gallery.archive` | `portfolio-gallery`, `portfolio-albums` | Mozaika nebo alba. Ukaž chybějící fotku, prázdné album a odlišné poměry stran. |
| `page.single` | `page-detail` | Titulek a obsah vlastní stránky včetně bloků. |
| `contact.page` | `contact-page` | Jméno, dostupné kontakty a provozní informace. |
| `map.block` | `contact-map` | Stav s mapou, před souhlasem a bez konfigurace. Návrhový export používá místní zástupný obrázek nebo text. |
| `form.page` | `public-form` | Poptávka, kontakt a rezervace podle konfigurace. Ukaž klidový, validační, úspěšný a nedostupný stav. Předvýběr vychází z kontextu projektu. |
| `header.part` | `site-header` | Značka, hlavička a návaznost na navigaci. Ukaž logo i variantu s názvem projektu. |
| `footer.part` | `site-footer` | Odkazy a kontakty projektu, kompaktní zobrazení a patička bez volitelných údajů. |
| `parts.navigation` | `site-navigation` | Odkazy, skupiny, nadpisy a ikony spravuje projekt. Ukaž desktopový dropdown, panel přes obsah, sloupce a mobilní uspořádání. |

## Přiřazení a hranice vizuálu

- `parts.navigation.variants` může řídit paletu, font, hustotu, ikony,
  hlavní akci a rozložení podmenu. Děděná varianta používá `extends`.
  `placements` vybere variantu pro podporovaný pohled. Fixní URL a
  soukromá ID položek patří do projektu.
- Podmenu a vlastní výjimky stránky nebo služby se spravují projektově.
  Přichycení, viditelnost a otevírání odkazu v nové kartě popiš v návrhu
  a při převodu ověř ve správě navigace.
- Všechny pohledy s výjimkou úvodu mohou být v manifestu vynechány.
  Ověř kompatibilní nativní chování, když šablona pohled neurčuje.
- Vnořená galerie, tlačítko, formulář, sdílená sekce a shortcode jsou
  možnosti editoru obsahu. Zaznamenej jejich umístění a kontext
  v předání. Vlastní JavaScript, libovolný HTML blok nebo nový typ
  komponenty vyžadují posouzení v cílovém produktu.
- Nabídky, úhrady, poukazy a rezervace vlastní produkt. Design uvádí
  vstupní akci a zobrazovaný stav produktu.
