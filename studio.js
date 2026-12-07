"use strict";

const catalog = {
  voile: { group: "curtains", name: "Rèm voan trắng", image: "voile.webp", shape: "0.73", size: 36, x: 3, y: 40, opacity: 93 },
  sageCurtain: { group: "curtains", name: "Rèm xanh sage", image: "sage-curtain.webp", shape: "0.47", size: 34, x: 97, y: 38, opacity: 96 },
  lavender: { group: "plants", name: "Hoa lavender", image: "lavender.webp", shape: "0.86", size: 21, x: 14, y: 70, opacity: 90 },
  cosmos: { group: "plants", name: "Hoa cánh bướm", image: "cosmos.webp", shape: "0.93", size: 23, x: 85, y: 68, opacity: 94 },
  sandVase: { group: "vases", name: "Lọ gốm cát", image: "sand-vase.webp", shape: "0.83", size: 15, x: 14, y: 77, opacity: 100 },
  blueVase: { group: "vases", name: "Lọ gốm xanh", image: "blue-vase.webp", shape: "0.89", size: 15, x: 86, y: 77, opacity: 100 },
  amberVase: { group: "vases", name: "Lọ thủy tinh hổ phách", image: "amber-vase.webp", shape: "0.81", size: 12, x: 86, y: 80, opacity: 100 },
  stone: { group: "objects", name: "Bục đá travertine", image: "stone.webp", shape: "1.41", size: 23, x: 14, y: 88, opacity: 97 },
  whiteWindow: { group: "windows", name: "Cửa sổ gỗ trắng", image: "white-window.webp", shape: "0.88", size: 38, x: 82, y: 30, opacity: 100 },
  archedWindow: { group: "windows", name: "Cửa sổ vòm", image: "arched-window.webp", shape: "0.83", size: 35, x: 84, y: 28, opacity: 100 },
  frame: { group: "objects", name: "Khung tranh gỗ", image: "frame.webp", shape: "1.32", size: 23, x: 24, y: 28, opacity: 100 },
  rattan: { group: "objects", name: "Đĩa mây treo tường", image: "rattan.webp", shape: "1.00", size: 20, x: 76, y: 25, opacity: 100 },
  olive: { group: "plants", name: "Cành olive", image: "olive.webp", shape: "1.52", size: 47, x: 12, y: 44, opacity: 83 },
  window: { group: "windows", name: "Nắng cửa sổ", shape: "1.25", size: 67, x: 79, y: 17, opacity: 84 },
  vase: { group: "vases", name: "Bình cỏ lau", image: "vase.webp", shape: "0.67", size: 18, x: 82, y: 67, opacity: 85 },
  fern: { group: "plants", name: "Lá dương xỉ", image: "fern.webp", shape: "1", size: 29, x: 10, y: 75, opacity: 86 },
  flowers: { group: "plants", name: "Hoa trắng", image: "flowers.webp", shape: "0.9", size: 22, x: 84, y: 70, opacity: 89 },
  curtain: { group: "curtains", name: "Rèm linen", image: "curtain.webp", shape: "0.66", size: 34, x: 97, y: 40, opacity: 80 },
  mist: { group: "effects", name: "Sương nhẹ", style: "mist-art", shape: "2.7", size: 115, x: 48, y: 87, opacity: 72 },
};
const presets = {
  sun: { name: "Nắng chiều", wall: "#fff0d9", brightness: 105, items: ["window", "olive"] },
  soft: { name: "Kem dịu", wall: "#f4eee6", brightness: 108, items: ["vase"] },
  green: { name: "Xanh olive", wall: "#d1dbc0", brightness: 91, items: ["window", "vase"] },
  japandi: { name: "Gỗ sáng", wall: "#ffffff", brightness: 100, items: ["voile", "sandVase", "frame"], image: "japandi.webp" },
  cafe: { name: "Café đất nung", wall: "#ffffff", brightness: 100, items: ["window", "amberVase", "lavender"], image: "cafe.webp" },
  gallery: { name: "Gallery xanh", wall: "#ffffff", brightness: 100, items: ["sageCurtain", "frame", "blueVase"], image: "gallery.webp" },
  lake: { name: "Hồ sớm", wall: "#ffffff", brightness: 100, items: [], image: "lake.webp", landscape: true },
  dunes: { name: "Đồi cát", wall: "#ffffff", brightness: 100, items: [], image: "dunes.webp", landscape: true },
  forest: { name: "Rừng sương", wall: "#ffffff", brightness: 100, items: [], image: "forest.webp", landscape: true },
};
const combinations = [
  { preset: "sun", items: ["window", "fern"] },
  { preset: "sun", items: ["window", "olive", "flowers"] },
  { preset: "soft", items: ["olive", "vase"] },
  { preset: "soft", items: ["window", "flowers"] },
  { preset: "green", items: ["fern", "curtain"] },
  { preset: "green", items: ["window", "olive", "vase"] },
  { preset: "lake", items: ["mist", "fern"] },
  { preset: "lake", items: ["mist", "flowers"] },
  { preset: "dunes", items: ["olive", "curtain"] },
  { preset: "dunes", items: ["window", "vase"] },
  { preset: "forest", items: ["mist", "fern"] },
  { preset: "forest", items: ["mist", "flowers", "olive"] },
  { preset: "sun", items: ["whiteWindow", "voile", "blueVase"] },
  { preset: "soft", items: ["frame", "cosmos", "sandVase"] },
  { preset: "green", items: ["archedWindow", "voile", "amberVase"] },
  { preset: "lake", items: ["whiteWindow", "sageCurtain", "lavender"] },
  { preset: "dunes", items: ["rattan", "voile", "stone"] },
  { preset: "forest", items: ["archedWindow", "mist", "fern"] },
  { preset: "japandi", items: ["whiteWindow", "rattan", "stone"] },
  { preset: "cafe", items: ["archedWindow", "cosmos", "sandVase"] },
  { preset: "gallery", items: ["frame", "voile", "blueVase"] },
];

const byId = (id) => document.getElementById(id);
const stage = byId("stage");
const stageWrap = byId("stage-wrap");
const supportedRatios = ["16/9", "4/3", "9/16"];
const storageKey = "decor-studio.scene.v1";
const layerRanges = { size: "%", opacity: "%", rotation: "°" };
const flipControls = { "flip-horizontal": "flipX", "flip-vertical": "flipY" };
let sequence = 0;
let selected = null;
let drag = null;
let toastTimer;

function makeLayer(kind) {
  const { x, y, size, opacity } = catalog[kind];
  return { id: ++sequence, kind, x, y, size, opacity, rotation: 0, flipX: false, flipY: false };
}

function makeScene(preset, ratio = supportedRatios[0], items = presets[preset].items) {
  const { wall, brightness } = presets[preset];
  return { preset, ratio, wall, brightness, layers: items.map(makeLayer) };
}

function restoreScene() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && Object.hasOwn(presets, stored.preset) && supportedRatios.includes(stored.ratio)
      && /^#[a-f0-9]{6}$/i.test(stored.wall) && Number.isFinite(stored.brightness)
      && Array.isArray(stored.layers) && stored.layers.every((layer) => layer
        && Object.hasOwn(catalog, layer.kind)
        && ["x", "y", "size", "opacity"].every((field) => Number.isFinite(layer[field])))) {
      stored.layers = stored.layers.map((layer) => ({
        ...layer,
        id: ++sequence,
        rotation: Number.isFinite(layer.rotation) ? layer.rotation : 0,
        flipX: layer.flipX === true,
        flipY: layer.flipY === true,
      }));
      return stored;
    }
  } catch {
    // The editor can still run when browser storage is disabled.
  }
  return makeScene("sun");
}

let scene = restoreScene();

function art(kind) {
  const { image, style = "window-art" } = catalog[kind];
  if (image) {
    const img = document.createElement("img");
    img.src = "assets/" + image;
    img.alt = "";
    img.draggable = false;
    return img;
  }
  const effect = document.createElement("span");
  effect.className = style;
  effect.setAttribute("aria-hidden", "true");
  return effect;
}

function button(className, label, onClick) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  element.textContent = label;
  if (onClick) element.addEventListener("click", onClick);
  return element;
}

function mountLibrary() {
  for (const [key, preset] of Object.entries(presets)) {
    const item = button("preset", preset.name, () => {
      scene = makeScene(key, scene.ratio);
      selected = null;
      render();
    });
    item.dataset.preset = key;
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.setProperty("--swatch", preset.wall);
    item.prepend(swatch);
    if (preset.image) swatch.style.setProperty("--backdrop", 'url("assets/' + preset.image + '")');
    byId(preset.landscape ? "landscapes" : "presets").append(item);
  }
  const filter = byId("asset-filter");
  const assets = byId("assets");
  const assetEntries = Object.entries(catalog);
  filter.options[0].textContent = "Tất cả · " + assetEntries.length + " món";
  for (const [kind, { name, group }] of assetEntries) {
    const item = button("asset", name, () => {
      const layer = makeLayer(kind);
      scene.layers.push(layer);
      selected = layer.id;
      render();
    });
    const thumbnail = document.createElement("span");
    thumbnail.className = "asset-art";
    thumbnail.append(art(kind));
    item.prepend(thumbnail);
    item.dataset.group = group;
    assets.append(item);
  }
  function filterAssets() {
    for (const item of assets.children) {
      item.hidden = filter.value !== "all" && item.dataset.group !== filter.value;
    }
    assets.scrollTop = 0;
  }
  filter.addEventListener("change", filterAssets);
  filterAssets();
}

function sceneSettings() {
  const backdrop = presets[scene.preset].image ?? "wall.webp";
  stage.style.setProperty("--backdrop", 'url("assets/' + backdrop + '")');
  stage.style.setProperty("--wall", scene.wall);
  byId("wall-color").previousElementSibling.textContent = presets[scene.preset].image ? "Tông màu nền" : "Màu tường";
  stage.style.setProperty("--brightness", scene.brightness / 100);
  stage.style.setProperty("--ratio", scene.ratio);
  stage.dataset.narrow = scene.ratio === "9/16";
  byId("scene-title").textContent = presets[scene.preset].name;
  byId("wall-color").value = scene.wall;
  byId("ratio").value = scene.ratio;
  byId("brightness").value = scene.brightness;
  byId("brightness-value").textContent = scene.brightness + "%";
}

function position(element, layer) {
  element.style.left = layer.x + "%";
  element.style.top = layer.y + "%";
  element.style.width = layer.size + "%";
  element.style.opacity = layer.opacity / 100;
  element.style.setProperty("--rotation", layer.rotation + "deg");
  element.style.setProperty("--flip-x", layer.flipX ? -1 : 1);
  element.style.setProperty("--flip-y", layer.flipY ? -1 : 1);
}

function selectedLayer() {
  return scene.layers.find((layer) => layer.id === selected);
}

function syncSelection() {
  const layer = selectedLayer();
  for (const item of document.querySelectorAll("[data-layer]")) {
    item.setAttribute("aria-pressed", Number(item.dataset.layer) === selected);
  }
  byId("selection").hidden = !layer;
  if (!layer) return;
  byId("selection-name").textContent = catalog[layer.kind].name;
  for (const [property, unit] of Object.entries(layerRanges)) {
    byId(property).value = layer[property];
    byId(property + "-value").textContent = layer[property] + unit;
  }
  for (const [id, property] of Object.entries(flipControls)) {
    byId(id).setAttribute("aria-pressed", layer[property]);
  }
}

function selectLayer(id) {
  selected = id;
  syncSelection();
}

function clampPosition(value) {
  return Math.max(0, Math.min(100, value));
}

function wireObject(element, layer) {
  element.addEventListener("pointerdown", (event) => {
    if (stageWrap.classList.contains("presenting") || event.button !== 0 || drag) return;
    const { width, height } = stage.getBoundingClientRect();
    drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, left: layer.x, top: layer.y, width, height };
    element.setPointerCapture(event.pointerId);
    selectLayer(layer.id);
  });
  element.addEventListener("pointermove", (event) => {
    if (drag?.pointer !== event.pointerId || !element.hasPointerCapture(event.pointerId)) return;
    layer.x = clampPosition(drag.left + 100 * (event.clientX - drag.x) / drag.width);
    layer.y = clampPosition(drag.top + 100 * (event.clientY - drag.y) / drag.height);
    position(element, layer);
  });
  element.addEventListener("lostpointercapture", () => { drag = null; });
  element.addEventListener("keydown", (event) => {
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? 5 : 1;
    layer.x = clampPosition(layer.x + direction[0] * step);
    layer.y = clampPosition(layer.y + direction[1] * step);
    selectLayer(layer.id);
    position(element, layer);
  });
}

function render() {
  sceneSettings();
  document.querySelectorAll("[data-preset]").forEach((item) => {
    item.setAttribute("aria-pressed", item.dataset.preset === scene.preset);
  });
  byId("objects").replaceChildren();
  byId("layers").replaceChildren();
  for (const layer of scene.layers) {
    const { name, shape } = catalog[layer.kind];
    const element = button("object", "", () => selectLayer(layer.id));
    element.dataset.layer = layer.id;
    element.setAttribute("aria-label", name + " trên phông");
    element.style.setProperty("--shape", shape);
    element.append(art(layer.kind));
    position(element, layer);
    wireObject(element, layer);
    byId("objects").append(element);
    const layerButton = button("layer", name, () => selectLayer(layer.id));
    layerButton.dataset.layer = layer.id;
    byId("layers").prepend(layerButton);
  }
  if (!scene.layers.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Chưa có đồ decor.";
    byId("layers").append(empty);
  }
  syncSelection();
}

for (const [id, property] of [["wall-color", "wall"], ["ratio", "ratio"], ["brightness", "brightness"]]) {
  byId(id).addEventListener("input", ({ target }) => {
    scene[property] = target.type === "range" ? target.valueAsNumber : target.value;
    sceneSettings();
  });
}
function updateLayer(layer) {
  position(byId("objects").querySelector('[data-layer="' + layer.id + '"]'), layer);
  syncSelection();
}

for (const property of Object.keys(layerRanges)) {
  byId(property).addEventListener("input", ({ target }) => {
    const layer = selectedLayer();
    if (!layer) return;
    layer[property] = target.valueAsNumber;
    updateLayer(layer);
  });
}
for (const [id, property] of Object.entries(flipControls)) {
  byId(id).addEventListener("click", () => {
    const layer = selectedLayer();
    if (!layer) return;
    layer[property] = !layer[property];
    updateLayer(layer);
  });
}
byId("remove").addEventListener("click", () => {
  scene.layers = scene.layers.filter((layer) => layer.id !== selected);
  selected = null;
  render();
  byId("assets").querySelector("button:not([hidden])").focus();
});

function notify(message) {
  byId("status").textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { byId("status").textContent = ""; }, 2400);
}

byId("shuffle").addEventListener("click", () => {
  const choices = combinations.filter(({ preset }) => preset !== scene.preset);
  const { preset, items } = choices[Math.floor(Math.random() * choices.length)];
  scene = makeScene(preset, scene.ratio, items);
  selected = null;
  render();
  notify("Đã phối cảnh " + presets[preset].name);
});

byId("save").addEventListener("click", () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(scene));
    notify("Đã lưu cảnh trên trình duyệt");
  } catch {
    notify("Trình duyệt không cho phép lưu cảnh");
  }
});

let nativeFullscreen = false;
function endPresentation() {
  stageWrap.classList.remove("presenting");
  byId("objects").inert = false;
  byId("shoot").focus();
}
byId("shoot").addEventListener("click", async () => {
  stageWrap.classList.add("presenting");
  byId("objects").inert = true;
  byId("shoot").blur();
  byId("status").textContent = "";
  try {
    if (stageWrap.requestFullscreen) {
      await stageWrap.requestFullscreen();
      nativeFullscreen = document.fullscreenElement === stageWrap;
    }
  } catch {
    // A viewport-filling preview also works when fullscreen is unavailable.
  }
});
document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement === stageWrap) nativeFullscreen = true;
  if (nativeFullscreen && !document.fullscreenElement) {
    nativeFullscreen = false;
    endPresentation();
  }
});
function closePresentation() {
  if (document.fullscreenElement === stageWrap) {
    document.exitFullscreen().catch(endPresentation);
  } else {
    endPresentation();
  }
}
stageWrap.addEventListener("click", () => {
  if (stageWrap.classList.contains("presenting")) closePresentation();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && stageWrap.classList.contains("presenting") && !nativeFullscreen) closePresentation();
});

mountLibrary();
render();
