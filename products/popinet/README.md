# Profil POPInet · manifest 1.0

| Údaj | Hodnota |
| --- | --- |
| Formát | `1.0` |
| Renderer tohoto profilu | `popinet.sections`, verze `1.0.0` |
| Základ snímku | POPInet `7dcb3fe8a1cafb1256f2da3f4ff4335e869402d4` |
| Přehled | [Pohledy, komponenty a návrhové stavy](components.md) |
| Katalog | `catalog.name` a `catalog.description` v `cs` a `en` |
| Příklady | [Studio služeb](../../examples/studio-sluzeb/README.md) a [všechny pohledy](examples/README.md) |

Snímek v `snapshot/template-manifest.mjs` obsahuje produktové validační
schéma s doplněným exportem přehledu pohledů pro testy starteru.
Při převodu ověř aktuální kompatibilitu v cílovém buildu POPInet.

Každý balíček identifikuje `themeId`, `themeVersion`, `source.designId`,
`source.handoffRevision` a renderer. `views.home.page` je povinný.
Pohled vybírá `default`, sadu `variants`, registrované `bind` a podle
komponenty `actions`, `options` a `fallbacks`. `native` je rezervovaný
výchozí vzhled. `parts.navigation` a `placements` spravují navigační
varianty a jejich přiřazení podle pohledu.
