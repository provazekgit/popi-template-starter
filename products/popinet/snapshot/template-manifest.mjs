import { z } from "zod";

const id = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/).max(64);
const version = z.string().regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);

const views = {
  "home.page": {
    components: ["chef-hero", "salon-home"],
    requiredBindings: ["title"],
    bindings: {
      title: ["profile.publicName"],
      intro: ["profile.bio", "home.hero.description"],
      desktopImage: ["home.hero.imageDesktop"],
      mobileImage: ["home.hero.imageMobile"],
      services: ["service.collection.home", "service.collection.public"],
      serviceImage: ["service.image"],
      process: ["contentPage.assigned.process", "salon.process.published"],
    },
    actions: ["contact.page", "services.archive", "booking.availableServices"],
  },
  "service.archive": {
    components: ["service-card-grid", "salon-price-list"],
    requiredBindings: ["items"],
    bindings: {
      items: ["service.collection.public"],
      serviceImage: ["service.image"],
      grouping: ["service.category"],
      duration: ["service.durationMin"],
      price: ["service.price"],
      currency: ["service.currency"],
    },
    actions: ["booking.availableServices"],
  },
  "service.single": {
    components: ["service-detail"],
    requiredBindings: ["title"],
    bindings: {
      title: ["service.name"],
      summary: ["service.description"],
      body: ["service.detailedDescription"],
      price: ["service.price"],
      currency: ["service.currency"],
      duration: ["service.durationMin"],
    },
    actions: ["booking.currentService"],
  },
  "gallery.archive": {
    components: ["portfolio-gallery", "portfolio-albums"],
    requiredBindings: ["items"],
    bindings: { items: ["gallery.collection.public"] },
    actions: [],
  },
  "blog.archive": { components: ["blog-card-grid"], requiredBindings: ["items"], bindings: { items: ["post.collection.public"] }, actions: [] },
  "blog.single": { components: ["blog-detail"], requiredBindings: ["title"], bindings: { title: ["post.title"] }, actions: [] },
  "product.archive": { components: ["product-card-grid"], requiredBindings: ["items"], bindings: { items: ["product.collection.public"] }, actions: [] },
  "product.single": { components: ["product-detail"], requiredBindings: ["title"], bindings: { title: ["product.title"] }, actions: [] },
  "reference.archive": { components: ["reference-grid"], requiredBindings: ["items"], bindings: { items: ["reference.collection.public"] }, actions: [] },
  "reference.single": { components: ["reference-detail"], requiredBindings: ["title"], bindings: { title: ["reference.title"] }, actions: [] },
  "review.archive": { components: ["review-grid"], requiredBindings: ["items"], bindings: { items: ["review.collection.public"] }, actions: [] },
  "review.single": { components: ["review-detail"], requiredBindings: ["quote"], bindings: { quote: ["review.text"] }, actions: [] },
  "page.single": { components: ["page-detail"], requiredBindings: ["title"], bindings: { title: ["page.title"] }, actions: [] },
  "contact.page": { components: ["contact-page"], requiredBindings: ["provider"], bindings: { provider: ["profile.publicName"] }, actions: [] },
  "map.block": { components: ["contact-map"], requiredBindings: ["map"], bindings: { map: ["contact.map"] }, actions: [] },
  "form.page": { components: ["public-form"], requiredBindings: ["context"], bindings: { context: ["form.context"] }, actions: [] },
  "header.part": { components: ["site-header"], requiredBindings: ["navigation"], bindings: { navigation: ["site.navigation"] }, actions: [] },
  "footer.part": { components: ["site-footer"], requiredBindings: ["footer"], bindings: { footer: ["site.footer"] }, actions: [] },
};

function viewSchema({ components, bindings, actions, requiredBindings }) {
  if (!components.length) return z.strictObject({ default: z.literal("native") });

  const variant = z.strictObject({
    component: z.enum(components),
    bind: z.strictObject(Object.fromEntries(
      Object.entries(bindings).map(([field, sources]) => [field, z.enum(sources).optional()]),
    )).optional(),
    actions: z.array(actions.length ? z.enum(actions) : z.never()).max(actions.length).optional(),
    fallbacks: z.strictObject({
      desktopImage: z.enum(["homepage-gallery", "salon-library-photo"]).optional(),
      serviceImage: z.enum(["service-icon", "text-only"]).optional(),
    }).optional(),
    options: z.strictObject({
      desktopColumns: z.int().min(1).max(4).optional(),
      mobileColumns: z.int().min(1).max(2).optional(),
    }).optional(),
  }).superRefine(({ component, bind, fallbacks, options }, ctx) => {
    for (const field of requiredBindings) {
      if (!Object.hasOwn(bind ?? {}, field)) {
        ctx.addIssue({ code: "custom", path: ["bind", field], message: "Chybí povinná vazba na obsah." });
      }
    }
    if (options && !["portfolio-gallery", "salon-price-list", "service-card-grid"].includes(component)) {
      ctx.addIssue({ code: "custom", path: ["options"], message: "Tato komponenta nepodporuje rozložení sloupců." });
    }
    const approvedFallbacks = {
      "chef-hero": { desktopImage: "homepage-gallery", serviceImage: "service-icon" },
      "salon-home": { desktopImage: "salon-library-photo", serviceImage: "text-only" },
      "service-card-grid": { serviceImage: "service-icon" },
      "salon-price-list": { serviceImage: "text-only" },
    }[component];
    for (const [slot, fallback] of Object.entries(fallbacks ?? {})) {
      if (approvedFallbacks?.[slot] !== fallback || !Object.hasOwn(bind ?? {}, slot)) {
        ctx.addIssue({ code: "custom", path: ["fallbacks", slot], message: "Náhrada musí být schválená pro tuto komponentu a vazbu." });
      }
    }
  });

  return z.strictObject({
    default: id,
    variants: z.record(id, variant).optional(),
  }).superRefine(({ default: selected, variants }, ctx) => {
    if (selected !== "native" && !Object.hasOwn(variants ?? {}, selected)) {
      ctx.addIssue({ code: "custom", path: ["default"], message: "Výchozí varianta musí být deklarovaná nebo native." });
    }
    if (Object.hasOwn(variants ?? {}, "native")) {
      ctx.addIssue({ code: "custom", path: ["variants", "native"], message: "ID native je vyhrazené pro nativní zobrazení." });
    }
  });
}

const navigationId = z.string().regex(/^navigation(?:\.[a-z][a-z0-9-]*)+$/).max(64);
const navigationPart = z.strictObject({
  default: z.union([z.literal("native"), navigationId]),
  variants: z.record(navigationId, z.strictObject({
    extends: navigationId.optional(),
    component: z.literal("site-navigation").optional(),
    bind: z.strictObject({ items: z.literal("navigation.project.items") }).optional(),
    options: z.strictObject({
      palette: z.enum(["gastro-wine", "gastro-wine-compact", "salon-rose", "salon-rose-compact"]).optional(),
      font: z.enum(["inter", "source-sans", "manrope", "nunito"]).optional(),
      density: z.enum(["comfortable", "compact"]).optional(),
      submenuDisplay: z.enum(["classic", "overlay", "columns"]).optional(),
      icons: z.enum(["project", "semantic"]).optional(),
      primaryLink: z.enum(["contact", "services", "none"]).optional(),
    }).optional(),
  })),
}).superRefine(({ default: selected, variants }, ctx) => {
  if (selected !== "native" && !Object.hasOwn(variants, selected)) {
    ctx.addIssue({ code: "custom", path: ["default"], message: "Výchozí navigace musí být deklarovaná nebo native." });
  }
  for (const [key, variant] of Object.entries(variants)) {
    if (!variant.extends && (!variant.component || !variant.bind)) {
      ctx.addIssue({ code: "custom", path: ["variants", key], message: "Kořen navigace vyžaduje komponentu a vazbu na položky projektu." });
    }
    const visited = new Set([key]);
    let parent = variant.extends;
    while (parent) {
      if (visited.has(parent) || !Object.hasOwn(variants, parent)) {
        ctx.addIssue({ code: "custom", path: ["variants", key, "extends"], message: "Rodič navigace musí existovat a dědění nesmí tvořit cyklus." });
        break;
      }
      visited.add(parent);
      parent = variants[parent].extends;
    }
  }
});

export const templateManifestSchema = z.strictObject({
  formatVersion: z.literal("1.0"),
  themeId: id,
  themeVersion: version,
  catalog: z.strictObject({
    name: z.strictObject({ cs: z.string().trim().min(1).max(80), en: z.string().trim().min(1).max(80) }),
    description: z.strictObject({ cs: z.string().trim().min(1).max(220), en: z.string().trim().min(1).max(220) }),
  }).optional(),
  source: z.strictObject({
    designId: id,
    handoffRevision: z.string().regex(/^r[1-9]\d*$/),
  }),
  renderer: z.strictObject({
    id: z.literal("popinet.sections"),
    minVersion: version,
  }),
  parts: z.strictObject({ navigation: navigationPart.optional() }).optional(),
  placements: z.partialRecord(z.enum(Object.keys(views).filter((key) => !key.endsWith(".part") && !key.endsWith(".block"))), z.strictObject({
    navigation: navigationId,
  })).optional(),
  views: z.strictObject(Object.fromEntries(
    Object.entries(views).map(([view, definition]) => [
      view, view === "home.page" ? viewSchema(definition) : viewSchema(definition).optional(),
    ]),
  )),
}).superRefine(({ parts, placements }, ctx) => {
  for (const [view, placement] of Object.entries(placements ?? {})) {
    if (!Object.hasOwn(parts?.navigation?.variants ?? {}, placement.navigation)) {
      ctx.addIssue({ code: "custom", path: ["placements", view, "navigation"], message: "Umístění musí odkazovat na deklarovanou variantu navigace." });
    }
  }
});

export { views as templateViewDefinitions };
