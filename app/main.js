// main.js — wires up NusaStats: the map, province panel, search, sortable
// table, topic tabs, province comparison, theme toggle and region filter.
// Everything runs from local files; nothing here fetches over the network.

import { NATIONAL, GDP_SERIES, SECTORS, CITIES, ISLAND_POP, PROVINCES, REGIONS, provinceById, density } from "./data.js";
import { buildMap, highlightRegion, markSelected } from "./map.js";
import { barChart, compareBars } from "./charts.js";

const $ = (sel) => document.querySelector(sel);
const fmt = (n) => n.toLocaleString("id-ID");
let selectedId = "jabar";
let regionFilter = "Semua";
let tableSort = { key: "pop", dir: -1 };
let tableQuery = "";

// ---------- headline figures ----------
function renderKpis() {
  const kpis = [
    { value: `${NATIONAL.population} jt`, label: "Penduduk (2024)", src: "BPS, 2024" },
    { value: `US$ ${fmt(NATIONAL.gdpUsdBillion)} M`, label: "PDB (2024)", src: "Bank Dunia, 2024" },
    { value: `US$ ${fmt(NATIONAL.gdpPerCapitaUsd)}`, label: "PDB per kapita (2024)", src: "Bank Dunia, 2024" },
    { value: `${NATIONAL.provinces}`, label: "Provinsi", src: "BPS, 2024" },
    { value: `${NATIONAL.lifeExpectancy} thn`, label: "Harapan hidup (2024)", src: "BPS, 2024" },
    { value: `${NATIONAL.poverty}%`, label: "Kemiskinan (Sep 2024)", src: "BPS, 2024" },
  ];
  $("#kpis").innerHTML = kpis.map((k) => `
    <article class="kpi"><div class="kpi-value">${k.value}</div>
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-src">Sumber: ${k.src}</div></article>`).join("");
}

// ---------- map + province panel ----------
function renderRegionButtons() {
  const wrap = $("#region-filter");
  wrap.innerHTML = "";
  for (const r of ["Semua", ...REGIONS]) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (r === regionFilter ? " active" : "");
    b.textContent = r;
    b.setAttribute("aria-pressed", String(r === regionFilter));
    b.addEventListener("click", () => {
      regionFilter = r;
      renderRegionButtons();
      highlightRegion($("#map"), r);
      renderProvinceList();
    });
    wrap.appendChild(b);
  }
}

function renderProvinceList() {
  const q = $("#prov-search").value.trim().toLowerCase();
  const list = PROVINCES.filter((p) =>
    (regionFilter === "Semua" || p.region === regionFilter) &&
    (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const ul = $("#prov-list");
  ul.innerHTML = "";
  if (list.length === 0) {
    ul.innerHTML = `<li class="empty">Tidak ada provinsi yang cocok dengan “${$("#prov-search").value.trim()}”.</li>`;
    return;
  }
  for (const p of list) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "prov-item" + (p.id === selectedId ? " active" : "");
    b.innerHTML = `<span class="prov-dot" style="background:${dotColor(p.region)}"></span>
      <span class="prov-name">${p.name}</span>
      <span class="prov-meta">${p.pop} jt · ${p.region}</span>`;
    b.addEventListener("click", () => selectProvince(p.id));
    li.appendChild(b);
    ul.appendChild(li);
  }
  $("#prov-count").textContent = `${list.length} dari 38 provinsi`;
}

function dotColor(region) {
  return { "Sumatera": "#0f766e", "Jawa": "#b45309", "Kalimantan": "#15803d", "Sulawesi": "#7c3aed", "Maluku": "#db2777", "Papua": "#0369a1", "Bali & Nusa Tenggara": "#ca8a04" }[region] || "#64748b";
}

function selectProvince(id) {
  selectedId = id;
  markSelected($("#map"), id);
  renderProvinceList();
  renderPanel(provinceById(id));
  history.replaceState(null, "", `#/provinsi/${id}`);
}

function renderPanel(p) {
  if (!p) return;
  $("#panel").innerHTML = `
    <h3>${p.name}</h3>
    <p class="panel-sub">${p.region} · Ibu kota: ${p.capital}</p>
    <dl class="panel-stats">
      <div><dt>Penduduk (2024)</dt><dd>${p.pop} juta</dd></div>
      <div><dt>Luas wilayah</dt><dd>${fmt(p.area)} km²</dd></div>
      <div><dt>Kepadatan</dt><dd>${fmt(density(p))} jiwa/km²</dd></div>
      <div><dt>PDRB (2024)</dt><dd>Rp ${fmt(p.grdp)} triliun</dd></div>
      <div><dt>IPM (2024)</dt><dd>${p.hdi.toFixed(1)}</dd></div>
      <div><dt>Pangsa penduduk nasional</dt><dd>${(p.pop / NATIONAL.population * 100).toFixed(1)}%</dd></div>
    </dl>
    <p class="panel-note">Angka provinsi: perkiraan dari publikasi BPS 2024, dibulatkan.
    Bandingkan dengan provinsi lain di bawah.</p>
    <button type="button" class="btn" id="panel-compare">Bandingkan ${p.name}</button>`;
  $("#panel-compare").addEventListener("click", () => {
    $("#cmp-a").value = p.id;
    renderCompare();
    document.querySelector("#bandingkan").scrollIntoView({ behavior: "smooth" });
  });
}

// ---------- sortable province table ----------
function renderTable() {
  const rows = PROVINCES.filter((p) =>
    !tableQuery || p.name.toLowerCase().includes(tableQuery) || p.capital.toLowerCase().includes(tableQuery))
    .slice().sort((a, b) => {
      const k = tableSort.key;
      const val = (p) => k === "density" ? density(p) : p[k];
      const av = val(a), bv = val(b);
      if (typeof av === "string") return tableSort.dir * av.localeCompare(bv, "id");
      return tableSort.dir * (av - bv);
    });
  const tb = $("#prov-table tbody");
  tb.innerHTML = rows.map((p, i) => `<tr>
    <td>${i + 1}</td><td><a href="#/provinsi/${p.id}" data-prov="${p.id}">${p.name}</a></td>
    <td>${p.region}</td><td>${p.capital}</td>
    <td class="num">${p.pop.toFixed(2)}</td><td class="num">${fmt(p.area)}</td>
    <td class="num">${fmt(density(p))}</td><td class="num">Rp ${fmt(p.grdp)} T</td>
    <td class="num">${p.hdi.toFixed(1)}</td></tr>`).join("");
  $("#table-count").textContent = `${rows.length} provinsi ditampilkan`;
  tb.querySelectorAll("a[data-prov]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); selectProvince(a.dataset.prov); document.querySelector("#peta").scrollIntoView({ behavior: "smooth" }); }));
  document.querySelectorAll("#prov-table th[data-sort]").forEach((th) => {
    const k = th.dataset.sort;
    th.setAttribute("aria-sort", tableSort.key === k ? (tableSort.dir === 1 ? "ascending" : "descending") : "none");
    th.classList.toggle("sorted", tableSort.key === k);
  });
}

// ---------- topic tabs ----------
function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    document.querySelector(`#tab-${tab.dataset.tab}`).classList.add("active");
  }));
}

// ---------- comparison ----------
function fillCompareSelects() {
  for (const sel of [$("#cmp-a"), $("#cmp-b")]) {
    sel.innerHTML = PROVINCES.map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
  }
  $("#cmp-a").value = "jabar";
  $("#cmp-b").value = "jatim";
}

function renderCompare() {
  const a = provinceById($("#cmp-a").value);
  const b = provinceById($("#cmp-b").value);
  if (!a || !b) return;
  $("#cmp-result").innerHTML = `
    <h3>${a.name} <span class="vs">vs</span> ${b.name}</h3>
    <table class="cmp-table"><thead><tr><th>Indikator (2024)</th><th>${a.name}</th><th>${b.name}</th><th>Selisih</th></tr></thead><tbody>
    <tr><td>Penduduk</td><td>${a.pop} jt</td><td>${b.pop} jt</td><td>${(a.pop - b.pop).toFixed(2)} jt</td></tr>
    <tr><td>Luas wilayah</td><td>${fmt(a.area)} km²</td><td>${fmt(b.area)} km²</td><td>${fmt(a.area - b.area)} km²</td></tr>
    <tr><td>Kepadatan</td><td>${fmt(density(a))} /km²</td><td>${fmt(density(b))} /km²</td><td>${fmt(density(a) - density(b))} /km²</td></tr>
    <tr><td>PDRB</td><td>Rp ${fmt(a.grdp)} T</td><td>Rp ${fmt(b.grdp)} T</td><td>Rp ${fmt(a.grdp - b.grdp)} T</td></tr>
    <tr><td>IPM</td><td>${a.hdi.toFixed(1)}</td><td>${b.hdi.toFixed(1)}</td><td>${(a.hdi - b.hdi).toFixed(1)}</td></tr>
    </tbody></table>
    <p class="src">Sumber: BPS 2024 (perkiraan, dibulatkan).</p>`;
  compareBars($("#cmp-pop"), a, b, "pop", (v) => `${v} jt`);
  compareBars($("#cmp-grdp"), a, b, "grdp", (v) => `Rp ${fmt(v)} T`);
  $("#cmp-pop-label").textContent = "Penduduk (juta jiwa)";
  $("#cmp-grdp-label").textContent = "PDRB (Rp triliun)";
}

// ---------- charts ----------
function renderCharts() {
  barChart($("#chart-gdp"), GDP_SERIES.map((d) => ({ name: String(d.year), value: d.value })), {
    valueLabel: (v) => `US$ ${fmt(v)} M`,
  });
  barChart($("#chart-sectors"), SECTORS.map((s) => ({ name: s.name, value: s.share })), {
    valueLabel: (v) => `${v}%`,
  });
  barChart($("#chart-islands"), ISLAND_POP.map((s) => ({ name: s.name, value: s.pop })), {
    valueLabel: (v) => `${v} jt (${ISLAND_POP.find((x) => x.pop === v)?.share ?? ""}%)`,
  });
  $("#cities-list").innerHTML = CITIES.map((c, i) => `
    <li><span class="city-rank">${i + 1}</span><span class="city-name">${c.name}</span>
    <span class="city-prov">${c.province}</span><span class="city-pop">${c.pop} jt</span></li>`).join("");
}

// ---------- theme ----------
function initTheme() {
  const btn = $("#theme-toggle");
  const saved = localStorage.getItem("nusastats-theme");
  if (saved === "dark") document.documentElement.dataset.theme = "dark";
  btn.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("nusastats-theme", dark ? "dark" : "light");
    btn.textContent = dark ? "☀️ Mode terang" : "🌙 Mode gelap";
    btn.setAttribute("aria-pressed", String(dark));
  });
  if (document.documentElement.dataset.theme === "dark") btn.textContent = "☀️ Mode terang";
}

// ---------- screenshot hooks (query params, used only for captures) ----------
function applyShotParams() {
  const q = new URLSearchParams(location.search);
  const shot = q.get("shot");
  if (!shot) return;
  if (shot === "province") {
    const p = provinceById(q.get("prov") || "jabar");
    if (p) selectProvince(p.id);
    document.querySelector("#peta").scrollIntoView();
  } else if (shot === "compare") {
    $("#cmp-a").value = q.get("a") || "jabar";
    $("#cmp-b").value = q.get("b") || "jatim";
    renderCompare();
    document.querySelector("#bandingkan").scrollIntoView();
  } else if (shot === "table") {
    document.querySelector("#tabel").scrollIntoView();
  }
}

// ---------- boot ----------
renderKpis();
renderRegionButtons();
buildMap($("#map"), selectProvince, selectedId);
renderProvinceList();
renderPanel(provinceById(selectedId));
renderTable();
renderCharts();
fillCompareSelects();
renderCompare();
initTabs();
initTheme();

$("#prov-search").addEventListener("input", renderProvinceList);
$("#table-search").addEventListener("input", (e) => { tableQuery = e.target.value.trim().toLowerCase(); renderTable(); });
document.querySelectorAll("#prov-table th[data-sort]").forEach((th) =>
  th.addEventListener("click", () => {
    const k = th.dataset.sort;
    if (tableSort.key === k) tableSort.dir *= -1;
    else tableSort = { key: k, dir: k === "name" || k === "capital" || k === "region" ? 1 : -1 };
    renderTable();
  }));
$("#cmp-a").addEventListener("change", renderCompare);
$("#cmp-b").addEventListener("change", renderCompare);
$("#cmp-swap").addEventListener("click", () => {
  const a = $("#cmp-a").value;
  $("#cmp-a").value = $("#cmp-b").value;
  $("#cmp-b").value = a;
  renderCompare();
});

window.addEventListener("hashchange", () => {
  const m = location.hash.match(/#\/provinsi\/([\w-]+)/);
  if (m && provinceById(m[1])) selectProvince(m[1]);
});
const initial = location.hash.match(/#\/provinsi\/([\w-]+)/);
if (initial && provinceById(initial[1])) selectProvince(initial[1]);

applyShotParams();
window.__shotReady = true;
