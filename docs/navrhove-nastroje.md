# Jak připravit návrh pro POPI

Každý nástroj odevzdá stejnou [předlohu předání](../handoff/README.md).
Před začátkem vyber produkt, jeho [pohledy a komponenty](../products/popinet/components.md)
a dohodnutý rozsah. Zkopíruj si [zadání pro asistenta](prompt.md).
Značku a obsah ber z podkladů, ke kterým má příjemce přístup.
Pro veřejnou ukázku použij fiktivní údaje.

## Figma

1. Označ frame ID pohledů jako `service.archive` a `service.single`.
   Ke každému připiš variantu a stabilní názvy editovatelných míst.
2. Použij Auto Layout, sémantické barevné role a komponenty pro běžný,
   aktivní, vypnutý a klávesnicový stav. U menu navrhni otevřený i zavřený
   stav a dlouhý český popisek.
3. Předej odkaz na konkrétní frame a revizi, PNG/PDF pro mobil a desktop
   a povolené assety. Pokud máš Dev Mode, ukaž v něm proměnné a stav
   připravenosti pro vývoj. Odkaz a export postačí i pro jiný tarif.

[Figma · Dev Mode](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma) ·
[Figma · proměnné](https://help.figma.com/hc/en-us/articles/27882809912471-Variables-in-Dev-Mode)

## Claude Design

1. V Claude vyber Design nebo založ návrhový artefakt, pokud ho máš
   dostupný. Přilož zadání, produktový přehled a povolené podklady.
2. Generuj pohledy postupně od úvodu po detail. U každého doplň
   mobilní podobu, klávesnicové stavy a případ bez obsahu.
3. Odevzdej odkaz na revizi a vizuální export, například ZIP, PDF
   nebo samostatné HTML podle voleb dostupných ve tvém prostředí.
   HTML slouží při převodu jako vizuální podklad. Tabulku vazeb předej zvlášť.

[Claude · Design a export](https://support.claude.com/en/articles/14604416-get-started-with-claude-design)

## Google Stitch a Gemini

1. Ve Stitch vytvoř samostatné obrazovky pro hlavní průchod a aktuální
   ID pohledů zapiš do jejich názvů. Pokud používáš `DESIGN.md`, popiš
   v něm typografii, barevné role, rytmus a varianty.
2. Gemini může připravit textové podklady, kontrolní seznam a anotace.
   Ověř vygenerovaná ID podle registru.
3. Předej obrazovky, referenční výstup a vlastní tabulku vazeb.
   `DESIGN.md` doplňuje předlohu POPI.

[Google · Stitch](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/) ·
[Google · DESIGN.md](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)

## OpenAI ChatGPT a Codex

1. Použij ChatGPT pro brief a varianty. V dostupném Canvas připrav
   textové zadání, tabulku nebo jednoduchý statický vizuální podklad.
   Vytvoř běžný a prázdný stav a označ pohledy registrovaným ID.
2. Codex může založit soubory v kopii starteru, převést schválené
   anotace do manifestu a spustit kontrolu. Použij [AGENTS.md](../AGENTS.md).
3. Zkontroluj výsledek ve skutečném náhledu. Odevzdej Markdown/CSV,
   snímky a povolené podklady. Vygenerovaný obrázek uveď v přehledu práv.

[OpenAI · Canvas](https://openai.com/index/introducing-canvas/) ·
[OpenAI · Codex](https://openai.com/codex/)

## Další nástroje

Penpot, Adobe, v0 nebo ručně kreslené wireframy použij podle svého
postupu. Rozhoduje shoda předání, dostupné obrazovky, srozumitelné vazby
a práva. Formuláře, platby, mapu a rezervace napojuje
produktový tým prostřednictvím registrovaných akcí a komponent.
