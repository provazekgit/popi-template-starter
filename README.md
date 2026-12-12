# POPI Template Starter

Veřejný startovací balíček pro návrháře, vývojáře a AI agenty. První
produktový profil je **POPInet**. Společný formát předání je určený i pro
další produkty POPI, které si doplní vlastní profil a validátor.

**[Stáhnout ZIP](https://github.com/provazekgit/popi-template-starter/releases/latest/download/popi-template-starter.zip)** ·
[Historie vydání](https://github.com/provazekgit/popi-template-starter/releases) ·
[English overview](docs/english.md)

| Potřebuji | Otevřu |
| --- | --- |
| Navrhnout vzhled a odevzdat podklady | [Návod pro návrhové nástroje](docs/navrhove-nastroje.md) a [předlohu předání](handoff/README.md) nebo [zkrácené předání pro služby](handoff/popinet-sluzby.md) |
| Najít podporované pohledy, komponenty a varianty | [Profil POPInet](products/popinet/README.md) a [katalog pohledů](products/popinet/components.md) |
| Navrhnout celý web v různých oborech | [Univerzální web s fiktivními daty a oborovými příklady](examples/univerzalni-web/README.md) |
| Projít vyplněný příklad | [Studio služeb](examples/studio-sluzeb/README.md) a offline náhled `preview.html` v ZIPu |
| Převést design do manifestu | [Manifest Studio služeb](examples/studio-sluzeb/manifest.json), [přehled příkladů](products/popinet/examples/README.md) a kontrolu níže |

1. Stáhni ZIP nebo si vytvoř kopii repozitáře. Předlohu `handoff/`
   zkopíruj do vlastního prostoru a vyplň ji.
2. Dodej revizi návrhu, snímky desktopu a mobilu, seznam pohledů,
   editovatelných míst, akcí a náhrad. U médií a písem uveď původ a
   povolené použití.
3. Odevzdej vyplněnou předlohu a ZIP nebo odkaz na revizi schváleným
   soukromým kanálem k zakázce. GitHub a manifest jsou volitelné pro
   čistě návrhářské předání.

### Kontrola manifestu POPInet

~~~sh
npm ci
npm run validate -- products/popinet/examples/all-views.json
npm run validate -- examples/studio-sluzeb/manifest.json
npm test
~~~

Kontrola ověřuje shodu se snímkem schématu. Převod, oprávnění, aktuální
projektový obsah a chování náhledu ověřuje cílový produkt. Kompatibilní
balíček prochází schválením v produktovém Gitu. Chráněný katalogový
náhled POPInet je ověřený na stagingu. Obecné nasazení z katalogu
jedním klikem je navazující etapa.

## Příspěvky

Veřejná Issues a pull requesty slouží k opravám návodu a k fiktivním
příkladům. Zacházení s reálnými zakázkami popisuje
[postup spolupráce](CONTRIBUTING.md). Interní knihovna návrhů má vlastní
přístupová pravidla.
