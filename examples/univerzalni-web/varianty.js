const page = document.documentElement;
const archiveLayouts = document.querySelectorAll("[data-archive-layout]");
const galleryViews = document.querySelectorAll("[data-gallery-mode]");
const mosaicOptions = document.querySelector("[data-mosaic-options]");

function updatePreview(control) {
  const { previewOption } = control.dataset;
  if (previewOption === "gallery") {
    galleryViews.forEach((view) => { view.hidden = view.dataset.galleryMode !== control.value; });
    mosaicOptions.hidden = control.value !== "mosaic";
  } else if (previewOption === "archive" || previewOption === "mobile") {
    const attribute = previewOption === "archive" ? "archiveLayout" : "mobileLayout";
    archiveLayouts.forEach((layout) => { layout.dataset[attribute] = control.value; });
  } else {
    page.dataset[previewOption] = control.value;
  }
}

for (const control of document.querySelectorAll("select[data-preview-option]")) {
  updatePreview(control);
  control.addEventListener("change", () => updatePreview(control));
}
