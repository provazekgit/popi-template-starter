import { writeFile } from "node:fs/promises";
import { templateManifestSchema, templateViewDefinitions } from "../products/popinet/snapshot/template-manifest.mjs";

const variantIds = {
  "home.page": ["photo-led", "catalog-focus"],
  "service.archive": ["cards-wide", "grouped-price-list"],
  "service.single": ["facts-first"],
  "gallery.archive": ["mosaic", "albums"],
  "blog.archive": ["article-list"],
  "blog.single": ["intro-first"],
  "product.archive": ["product-list"],
  "product.single": ["details-first"],
  "reference.archive": ["reference-grid"],
  "reference.single": ["story-first"],
  "review.archive": ["review-list"],
  "review.single": ["quote-first"],
  "page.single": ["page-intro"],
  "contact.page": ["contact-stack"],
  "map.block": ["map-compact"],
  "form.page": ["form-card"],
  "header.part": ["compact-header"],
  "footer.part": ["compact-footer"],
};
const options = {
  "service-card-grid": { desktopColumns: 1, mobileColumns: 1 },
  "salon-price-list": { desktopColumns: 2, mobileColumns: 1 },
  "portfolio-gallery": { desktopColumns: 3, mobileColumns: 2 },
};
const fallbacks = {
  "chef-hero": { desktopImage: "homepage-gallery", serviceImage: "service-icon" },
  "service-card-grid": { serviceImage: "service-icon" },
  "salon-price-list": { serviceImage: "text-only" },
};
const views = Object.fromEntries(Object.entries(templateViewDefinitions).map(([view, definition]) => {
  const ids = variantIds[view];
  const variants = Object.fromEntries(definition.components.map((component, index) => {
    const variant = {
      component,
      bind: Object.fromEntries(Object.entries(definition.bindings).map(([slot, sources]) => [slot, sources[0]])),
    };
    if (definition.actions.length) variant.actions = definition.actions;
    if (options[component]) variant.options = options[component];
    if (fallbacks[component]) variant.fallbacks = fallbacks[component];
    return [ids[index], variant];
  }));
  return [view, { default: ids[0], variants }];
}));
const manifest = {
  formatVersion: "1.0",
  themeId: "ukazka-vsech-pohledu",
  themeVersion: "1.0.0",
  catalog: {
    name: { cs: "Ukázka všech pohledů", en: "All view examples" },
    description: { cs: "Fiktivní příklad komponent a vazeb POPInet.", en: "Fictional example of POPInet components and bindings." },
  },
  source: { designId: "ukazka-vsech-pohledu", handoffRevision: "r1" },
  renderer: { id: "popinet.sections", minVersion: "1.0.0" },
  parts: {
    navigation: {
      default: "navigation.main",
      variants: {
        "navigation.main": {
          component: "site-navigation",
          bind: { items: "navigation.project.items" },
          options: { palette: "gastro-wine", font: "inter", density: "comfortable", submenuDisplay: "overlay", icons: "semantic", primaryLink: "contact" },
        },
        "navigation.main.compact": {
          extends: "navigation.main",
          options: { palette: "gastro-wine-compact", font: "source-sans", density: "compact", submenuDisplay: "classic", icons: "project" },
        },
        "navigation.main.groups": {
          extends: "navigation.main",
          options: { submenuDisplay: "columns", primaryLink: "services" },
        },
      },
    },
  },
  placements: {
    "home.page": { navigation: "navigation.main" },
    "service.archive": { navigation: "navigation.main.groups" },
    "service.single": { navigation: "navigation.main.compact" },
  },
  views,
};
templateManifestSchema.parse(manifest);
await writeFile(new URL("../products/popinet/examples/all-views.json", import.meta.url), JSON.stringify(manifest, null, 2) + "\n");
