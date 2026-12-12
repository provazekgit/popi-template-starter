import { mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("../examples/univerzalni-web/", import.meta.url);
const data = JSON.parse(await readFile(new URL("obsah.json", source), "utf8"));
const profiles = JSON.parse(await readFile(new URL("obory.json", source), "utf8"));
const directory = new URL("web/", source);
await mkdir(directory, { recursive: true });

const safe = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const money = (value) => value === null ? "Cena na dotaz" : Intl.NumberFormat("cs-CZ").format(value) + " Kč";
const link = (href, label, button = false) => '<a href="' + safe(href) + '"' +
  (button ? ' class="button"' : "") + ">" + safe(label) + "</a>";
const visual = (name) => name ? '<div aria-hidden="true" class="sample ' + safe(name) + '"></div>' : "";
const description = (entry) => entry.quote ?? entry.summary;
const section = (view, title, content) => '<section class="section" data-view="' + safe(view) + '"><h1>' +
  safe(title) + "</h1>" + content + "</section>";

const groups = [
  { path: "sluzby", kind: "service", title: "Služby", entries: data.services },
  { path: "blog", kind: "blog", title: "Články", entries: data.articles },
  { path: "produkty", kind: "product", title: "Produkty", entries: data.products },
  { path: "reference", kind: "reference", title: "Reference", entries: data.references },
  { path: "recenze", kind: "review", title: "Recenze", entries: data.reviews },
  { path: "stranky", kind: "page", title: "Vlastní stránky", entries: data.pages },
];
const gridChoices = [["1", "1 sloupec"], ["2", "2 sloupce"], ["3", "3 sloupce"], ["4", "4 sloupce"]];
function choose(label, target, values) {
  return `<label class="preview-control">${safe(label)}<select data-preview-option="${target}">${values.map(([id, title]) =>
    `<option value="${id}">${safe(title)}</option>`).join("")}</select></label>`;
}
const archiveLinks = '<div><strong>Články a nabídka</strong>' +
  groups.slice(1, 3).map(({ path, title }) => link(path + ".html", title)).join("") + '</div>' +
  '<div><strong>O projektu</strong>' + groups.slice(3).map(({ path, title }) => link(path + ".html", title)).join("") +
  link("galerie.html", "Galerie") + '</div>';
const pages = new Map();

function add(path, title, content) {
  pages.set(path, '<!doctype html>\n<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="robots" content="noindex"><title>' + safe(title) + ' · Zelená dílna</title>' +
    '<link rel="stylesheet" href="../../studio-sluzeb/preview.css"><link rel="stylesheet" href="../web.css"><script defer src="../varianty.js"></script></head><body>' +
    '<a class="skip" href="#obsah">Přejít na obsah</a><header class="masthead" data-view="header.part">' +
    '<a class="brand" href="index.html">' + safe(data.profile.name) + '</a><nav aria-label="Hlavní navigace" data-view="navigation.part">' +
    link("sluzby.html", "Služby") + link("varianty.html", "Varianty") + '<details><summary>Další obsah</summary><div class="menu">' +
    archiveLinks + '</div></details>' + link("obory.html", "Obory") +
    link("kontakt.html", "Kontakt") + '</nav></header><main id="obsah">' + content + '</main>' +
    '<footer data-view="footer.part"><div><strong>' + safe(data.profile.name) + '</strong><p>Fiktivní offline předloha</p></div>' +
    link("kontakt.html", "Kontakt a formuláře") + '</footer></body></html>\n');
}

function info(entry) {
  const values = [];
  if ("price" in entry) values.push(money(entry.price));
  if (entry.duration) values.push(entry.duration + " min");
  if (entry.rating) values.push(entry.rating + " z 5");
  return values.length ? '<p class="meta">' + safe(values.join(" · ")) + "</p>" : "";
}

function cards({ path, entries }, withImages = true, adjustable = false) {
  return '<div class="' + (withImages ? "cards" : "stack") + '"' + (adjustable ? ' data-archive-layout="2"' : '') + '>' + entries.map((entry) =>
    '<article class="card">' + (withImages ? visual(entry.visual) : "") +
    "<h2>" + link(path + "-" + entry.id + ".html", entry.title) + "</h2><p>" + safe(description(entry)) +
    "</p>" + info(entry) + "</article>").join("") + "</div>";
}

for (const group of groups) {
  const { path, kind, title, entries } = group;
  const isService = kind === "service";
  const columns = isService ? [["2", "2 sloupce"], ...gridChoices.filter(([id]) => id !== "2")] : [["2", "Karty ve dvou sloupcích"], ["1", "Seznam v jednom sloupci"]];
  const compare = kind === "page" ? "" : '<div class="variant-options">' + choose("Rozložení výpisu", "archive", columns) +
    '<p>' + (isService ? "Rozsah sloupců v registrovaném rozložení služeb." : "Vizuální srovnání seznamu a mřížky nad stejným obsahem.") + '</p></div>';
  add(path + ".html", title, section(kind === "page" ? "example.page-index" : kind + ".archive", title,
    (isService ? '<p>' + link("cenik.html", "Kompaktní ceník") + ' · ' + link("sluzby-prazdne.html", "Prázdný filtr") + "</p>" : "") +
    compare + cards(group, true, kind !== "page")));
  for (const entry of entries) {
    const body = entry.quote ? "<blockquote>" + safe(entry.quote) + "</blockquote><p>" + safe(entry.author) + "</p>" :
      "<p>" + safe(entry.summary) + "</p><p>" + safe(entry.body) + "</p>";
    const action = isService || kind === "product" ? link("poptavka-" + path + "-" + entry.id + ".html", "Poptat tuto položku", true) : "";
    const booking = isService && entry.booking ? link("rezervace-" + entry.id + ".html", "Rezervovat tuto službu") : "";
    add(path + "-" + entry.id + ".html", entry.title,
      section(kind + ".single", entry.title, '<p>' + link(path + ".html", "Zpět na výpis") + '</p><div class="detail"><article>' +
        info(entry) + body + (entry.album ? "<p>" + link("album-" + entry.album + ".html", "Související album") + "</p>" : "") +
        (action || booking ? '<p class="actions">' + action + booking + "</p>" : "") + "</article>" + visual(entry.visual) + "</div>"));
    if (action) form("poptavka-" + path + "-" + entry.id + ".html", "Poptávka", isService ? "Služba" : "Produkt", entry.title);
    if (booking) form("rezervace-" + entry.id + ".html", "Rezervace", "Služba", entry.title);
  }
}
add("cenik.html", "Kompaktní ceník", section("service.archive", "Kompaktní ceník",
  "<p>" + link("sluzby.html", "Zobrazit karty") + "</p>" + cards(groups[0], false)));
add("sluzby-prazdne.html", "Prázdný výpis", section("service.archive", "Služby",
  '<p role="status">V této kategorii není žádná služba.</p>' + link("sluzby.html", "Zrušit filtr", true)));

const albums = '<div class="cards" data-gallery-mode="albums">' + data.albums.map((album) =>
  '<article class="card">' + visual(album.images[0]?.visual) + "<h2>" + link("album-" + album.id + ".html", album.title) +
  "</h2><p>" + safe(album.summary) + "</p></article>").join("") + "</div>";
const mosaic = '<div class="cards mosaic" data-gallery-mode="mosaic" data-archive-layout="2" hidden>' + data.albums.flatMap((album) =>
  album.images.map((item) => '<figure class="card">' + visual(item.visual) + '<figcaption>' + safe(item.title) +
    "</figcaption></figure>")).join("") + "</div>";
add("galerie.html", "Galerie", section("gallery.archive", "Galerie", '<div class="variant-options">' +
  choose("Podoba galerie", "gallery", [["albums", "Samostatná alba"], ["mosaic", "Mozaika fotografií"]]) +
  '<div data-mosaic-options hidden>' + choose("Sloupce na desktopu", "archive", [["2", "2 sloupce"], ...gridChoices.filter(([id]) => id !== "2")]) +
  choose("Sloupce na mobilu", "mobile", [["1", "1 sloupec"], ["2", "2 sloupce"]]) + '</div></div>' + albums + mosaic));
for (const album of data.albums) {
  add("album-" + album.id + ".html", album.title, section("example.album", album.title,
    "<p>" + link("galerie.html", "Zpět do galerie") + "</p>" + (album.images.length ?
      '<div class="cards">' + album.images.map((image) => '<figure class="card">' + visual(image.visual) +
        "<figcaption>" + safe(image.title) + "</figcaption></figure>").join("") + "</div>" : '<p role="status">Album zatím neobsahuje žádné fotografie.</p>')));
}

function form(path, title, label, value, generic = false) {
  const context = label ? '<p><label for="polozka">' + safe(label) + '</label><input id="polozka" readonly value="' +
    safe(value) + '"></p>' : "";
  const select = generic ? '<label for="sluzba">Služba (volitelně)</label><select id="sluzba"><option>Bez výběru</option>' +
    data.services.map((entry) => "<option>" + safe(entry.title) + "</option>").join("") + "</select>" : "";
  const time = title === "Rezervace" ? '<p>Termíny zobrazuje rezervační systém. Offline ukázka dostupnost nezjišťuje.</p>' : "";
  add(path, title, section("form.page", title, '<div class="variant-options">' +
    choose("Rozložení formuláře", "form", [["normal", "Standardní"], ["compact", "Kompaktní panel"]]) +
    '</div><div class="card fields"><p>Vizuální ukázka. Údaje zůstávají v této stránce.</p>' +
    context + select + time + '<label for="email">E-mail</label><input id="email" type="email">' +
    '<label for="zprava">Zpráva</label><textarea id="zprava" rows="4"></textarea><p><button disabled>' + safe(title === "Rezervace" ? "Potvrdit termín" : "Odeslat") +
    '</button></p><details class="example"><summary>Chyba při vyplnění</summary><p>Zadejte platnou e-mailovou adresu.</p></details>' +
    '<details class="example"><summary>Potvrzení ve veřejném formuláři</summary><p>Děkujeme. Požadavek byl přijat.</p></details></div>'));
}
form("zprava.html", "Zpráva");
form("poptavka.html", "Poptávka", undefined, undefined, true);
add("kontakt.html", "Kontakt", section("contact.page", "Kontakt",
  '<div class="detail"><div><p>' + safe(data.profile.city) + " · " + safe(data.profile.hours) + "</p><p>" +
  safe(data.profile.email) + '</p><p class="actions">' + link("zprava.html", "Napsat zprávu", true) + link("poptavka.html", "Poslat poptávku") +
  '</p></div><aside class="callout" data-view="map.block"><h2>Mapa</h2><p>Před zobrazením externí mapy zvolte souhlas.</p>' +
  '<details><summary>Alternativa bez nakonfigurované mapy</summary><p>Mapa ještě nebyla přidána. Kontaktní údaje jsou k dispozici výše.</p></details></aside></div>'));
add("obory.html", "Ukázky napříč obory", section("example.industries", "Stejné pohledy pro různé obory",
  '<div class="cards">' + profiles.map((profile) => '<article class="card"><p class="eyebrow">' + safe(profile.sector) +
    "</p><h2>" + safe(profile.name) + "</h2><p>" + safe(profile.intro) + "</p><dl>" +
    [["Služba", profile.service], ["Podmínky", profile.terms], ["Hlavní akce", profile.action], ["Článek", profile.article],
      ["Stránka", profile.page], ["Reference", profile.reference], ["Recenze", profile.review], ["Album", profile.album],
      ["Produkt", profile.product ?? "Skrýt produktovou nabídku"]].map(([label, value]) => "<dt>" + label + "</dt><dd>" + safe(value) + "</dd>").join("") +
    "</dl></article>").join("") + "</div>"));
add("index.html", data.profile.name, '<section class="hero" data-view="home.page"><div><p class="eyebrow">Kurzy a pomůcky</p>' +
  "<h1>" + safe(data.profile.name) + '</h1><p class="lead">' + safe(data.profile.intro) + "</p>" +
  link("sluzby.html", "Prohlédnout služby", true) + '</div><div class="cover" aria-hidden="true"><span></span><span></span><span></span></div></section>' +
  '<section class="section"><h2>Vybrané služby</h2>' + cards(groups[0]) + "</section>");

add("varianty.html", "Katalog variant", section("example.variants", "Katalog variant",
  '<p>Porovnejte rozložení nad stejnými ukázkovými údaji. Nastavení mění jen aktuální náhled.</p>' +
  '<h2>Archivy a detaily</h2><p class="actions">' + groups.map(({path, title}) => link(path + ".html", title)).join("") +
  link("galerie.html", "Galerie") + '</p>' +
  '<h2>Navigace, hlavička a patička</h2><div class="variant-options">' +
  choose("Poloha hlavičky", "position", [["static", "Běžná"], ["sticky", "Připnutá"]]) +
  choose("Podmenu Další obsah", "menu", [["classic", "Klasické"], ["overlay", "Panel přes obsah"], ["columns", "Vícesloupcové"]]) +
  choose("Hustota společných částí", "density", [["normal", "Standardní"], ["compact", "Kompaktní"]]) +
  '</div><p>Otevřete menu Další obsah nahoře. Připnutou hlavičku ověříte při posunu stránky.</p>' +
  '<h2>Tlačítka a sekce editoru</h2><div class="card"><p class="actions">' + link("poptavka.html", "Hlavní výzva · Poslat poptávku", true) +
  '<a class="button secondary" href="kontakt.html">Vedlejší výzva · Kontakt</a>' + link("sluzby.html", "Textový odkaz · Služby") +
  '<button disabled>Vypnutá akce</button></p><details class="example"><summary>Ukázka sdílené sekce</summary><p>První návštěva začíná krátkou domluvou. Stejná sekce se může objevit na službě, stránce, článku i produktu.</p>' +
  link("zprava.html", "Vložený kontaktní formulář") + '</details></div>' +
  '<h2>Formuláře</h2><p class="actions">' + link("zprava.html", "Kontaktní zpráva") + link("poptavka.html", "Obecná poptávka") +
  link("poptavka-sluzby-balkon.html", "Poptávka ze služby") + link("poptavka-produkty-zapisnik.html", "Poptávka z produktu") +
  link("rezervace-balkon.html", "Rezervace služby") + '</p>' +
  '<h2>Mockup na mobilu</h2><p>Vizuální kontrola úvodní stránky při zúžené šířce. Odkazy v rámečku fungují.</p>' +
  '<iframe class="phone-preview" title="Mobilní mockup úvodu Zelené dílny" src="index.html" loading="lazy"></iframe>'));
for (const [path, content] of pages) await writeFile(new URL(path, directory), content);
