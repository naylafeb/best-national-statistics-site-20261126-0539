// map.js — builds the interactive SVG map of Indonesia from data.js.
// Pure inline SVG: no libraries, no network. Each province path is
// clickable and keyboard-focusable; hovering highlights it and shows its
// name; clicking selects it and opens the detail panel.

import { PROVINCES, REGION_COLORS } from "./data.js";

const SVG_NS = "http://www.w3.org/2000/svg";

export function buildMap(svg, onSelect, selectedId) {
  svg.setAttribute("viewBox", "0 0 1000 470");
  svg.setAttribute("role", "group");
  svg.setAttribute("aria-label", "Peta interaktif 38 provinsi Indonesia");
  svg.innerHTML = "";

  // Soft ocean background with a graticule hint.
  const ocean = document.createElementNS(SVG_NS, "rect");
  ocean.setAttribute("x", "0");
  ocean.setAttribute("y", "0");
  ocean.setAttribute("width", "1000");
  ocean.setAttribute("height", "470");
  ocean.setAttribute("class", "map-ocean");
  svg.appendChild(ocean);

  const compass = document.createElementNS(SVG_NS, "text");
  compass.setAttribute("x", "968");
  compass.setAttribute("y", "30");
  compass.setAttribute("class", "map-compass");
  compass.textContent = "N ↑";
  svg.appendChild(compass);

  for (const p of PROVINCES) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", p.path);
    path.setAttribute("class", "province");
    path.setAttribute("data-id", p.id);
    path.setAttribute("data-region", p.region);
    path.setAttribute("fill", REGION_COLORS[p.region] || "#64748b");
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", `${p.name}, ${p.region} — populasi ${p.pop} juta`);
    if (p.id === selectedId) path.classList.add("selected");
    path.addEventListener("click", () => onSelect(p.id));
    path.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(p.id); }
    });
    path.addEventListener("mouseenter", () => showTip(p));
    path.addEventListener("mouseleave", hideTip);
    svg.appendChild(path);
  }

  // Name labels for the major provinces (small ones stay in the list).
  for (const p of PROVINCES) {
    if (!p.label) continue;
    const t = document.createElementNS(SVG_NS, "text");
    t.setAttribute("x", p.label[0]);
    t.setAttribute("y", p.label[1]);
    t.setAttribute("class", "map-label");
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("pointer-events", "none");
    t.textContent = shortName(p.name);
    svg.appendChild(t);
  }

  // Island-group captions, placed in the sea so the map reads at a glance.
  const captions = [
    ["SUMATERA", 110, 305],
    ["JAWA", 350, 395],
    ["KALIMANTAN", 430, 36],
    ["SULAWESI", 610, 330],
    ["PAPUA", 905, 330],
    ["MALUKU", 745, 190],
  ];
  for (const [text, x, y] of captions) {
    const t = document.createElementNS(SVG_NS, "text");
    t.setAttribute("x", x);
    t.setAttribute("y", y);
    t.setAttribute("class", "map-caption");
    t.setAttribute("text-anchor", "middle");
    t.textContent = text;
    svg.appendChild(t);
  }
}

function shortName(name) {
  return name
    .replace("Sumatera Utara", "Sumut")
    .replace("Sumatera Barat", "Sumbar")
    .replace("Sumatera Selatan", "Sumsel")
    .replace("Kalimantan Barat", "Kalbar")
    .replace("Kalimantan Tengah", "Kalteng")
    .replace("Kalimantan Selatan", "Kalsel")
    .replace("Kalimantan Timur", "Kaltim")
    .replace("Kalimantan Utara", "Kaltara")
    .replace("Sulawesi Utara", "Sulut")
    .replace("Sulawesi Tengah", "Sulteng")
    .replace("Sulawesi Selatan", "Sulsel")
    .replace("Sulawesi Tenggara", "Sultra")
    .replace("Jawa Barat", "Jabar")
    .replace("Jawa Tengah", "Jateng")
    .replace("Jawa Timur", "Jatim")
    .replace("Papua Pegunungan", "P. Pegunungan")
    .replace("Papua Selatan", "P. Selatan")
    .replace("Papua Barat", "P. Barat")
    .replace("Maluku Utara", "Malut")
    .replace("Nusa Tenggara Timur", "NTT")
    .replace("Kep. Bangka Belitung", "Babel")
    .replace("DKI Jakarta", "Jakarta")
    .replace("DI Yogyakarta", "Yogyakarta");
}

export function highlightRegion(svg, region) {
  for (const path of svg.querySelectorAll(".province")) {
    const match = region === "Semua" || path.dataset.region === region;
    path.classList.toggle("dimmed", !match);
  }
}

export function markSelected(svg, id) {
  for (const path of svg.querySelectorAll(".province")) {
    path.classList.toggle("selected", path.dataset.id === id);
  }
}

let tipEl = null;
function showTip(p) {
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.className = "map-tip";
    tipEl.id = "map-tip";
    document.body.appendChild(tipEl);
  }
  tipEl.textContent = `${p.name} — ${p.pop} jt jiwa · ${p.capital}`;
  tipEl.style.display = "block";
  tipEl.style.left = "50%";
  tipEl.style.top = "8px";
}
function hideTip() {
  if (tipEl) tipEl.style.display = "none";
}
