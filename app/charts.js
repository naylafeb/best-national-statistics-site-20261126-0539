// charts.js — renders the site's charts as plain HTML/CSS bars.
// No canvas library, no images: every bar is a div whose width is set
// from the data, so the charts work offline and print cleanly.

export function barChart(el, rows, { valueLabel, max = null, color = "var(--accent)" } = {}) {
  const peak = max || Math.max(...rows.map((r) => r.value));
  el.innerHTML = "";
  for (const row of rows) {
    const wrap = document.createElement("div");
    wrap.className = "bar-row";
    const name = document.createElement("span");
    name.className = "bar-name";
    name.textContent = row.name;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${Math.max(2, (row.value / peak) * 100).toFixed(1)}%`;
    fill.style.background = row.color || color;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "bar-value";
    val.textContent = valueLabel ? valueLabel(row.value) : String(row.value);
    wrap.append(name, track, val);
    el.appendChild(wrap);
  }
}

// Horizontal comparison bars for two provinces on one metric.
export function compareBars(el, a, b, metric, format) {
  const peak = Math.max(a[metric], b[metric], 1);
  el.innerHTML = "";
  for (const [prov, cls] of [[a, "cmp-a"], [b, "cmp-b"]]) {
    const row = document.createElement("div");
    row.className = "bar-row";
    const name = document.createElement("span");
    name.className = "bar-name";
    name.textContent = prov.name;
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = `bar-fill ${cls}`;
    fill.style.width = `${Math.max(2, (prov[metric] / peak) * 100).toFixed(1)}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "bar-value";
    val.textContent = format(prov[metric]);
    row.append(name, track, val);
    el.appendChild(row);
  }
}
