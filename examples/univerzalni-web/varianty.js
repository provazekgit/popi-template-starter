const page = document.documentElement;
const controls = document.querySelectorAll("select[data-preview-option]");
const preview = document.querySelector("[data-site-preview]");

if (preview) {
  const updatePreview = () => {
    const values = new Map(Array.from(controls, (control) => [control.dataset.previewOption, control.value]));
    const view = values.get("view");
    const relevant = new Set(["view", "device", "position", "menu", "density"]);
    if (["sluzby.html", "blog.html", "produkty.html", "reference.html", "recenze.html"].includes(view) ||
      (view === "galerie.html" && values.get("gallery") === "mosaic")) relevant.add("archive");
    if (view === "galerie.html") {
      relevant.add("gallery");
      if (values.get("gallery") === "mosaic") relevant.add("mobile");
    }
    if (view === "sluzby-balkon.html") relevant.add("detail");
    if (["zprava.html", "poptavka.html", "rezervace-balkon.html"].includes(view)) relevant.add("form");
    const query = new URLSearchParams();
    for (const control of controls) {
      const key = control.dataset.previewOption;
      control.closest("label").hidden = !relevant.has(key);
      if (relevant.has(key) && key !== "view" && key !== "device") query.set(key, control.value);
    }
    const href = view + "?" + query;
    preview.dataset.device = values.get("device");
    if (preview.getAttribute("src") !== href) preview.setAttribute("src", href);
    document.querySelector("[data-open-preview]").setAttribute("href", href);
  };
  controls.forEach((control) => control.addEventListener("change", updatePreview));
  updatePreview();
} else {
  const options = new URLSearchParams(location.search);
  const supported = {
    gallery: ["albums", "mosaic"], archive: ["1", "2", "3", "4"], mobile: ["1", "2"],
    position: ["static", "sticky"], menu: ["classic", "overlay", "columns"],
    density: ["normal", "compact"], detail: ["standard", "facts"], form: ["normal", "compact"],
  };
  for (const [key, choices] of Object.entries(supported)) {
    const value = options.get(key);
    if (!choices.includes(value)) continue;
    if (key === "gallery") {
      document.querySelectorAll("[data-gallery-mode]").forEach((view) => { view.hidden = view.dataset.galleryMode !== value; });
    } else if (key === "archive" || key === "mobile") {
      const attribute = key === "archive" ? "archiveLayout" : "mobileLayout";
      document.querySelectorAll("[data-archive-layout]").forEach((layout) => { layout.dataset[attribute] = value; });
    } else {
      page.dataset[key] = value;
    }
  }
}
