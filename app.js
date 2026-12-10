let currentDimension = "Pendidikan";

function getFilteredData() {
  if (typeof IPM_DATA === "undefined" || !Array.isArray(IPM_DATA)) return [];
  const jenisEl = document.getElementById("globalJenisFilter");
  const clusterEl = document.getElementById("globalClusterFilter");
  const jenisVal = jenisEl ? jenisEl.value : "ALL";
  const clusterVal = clusterEl ? clusterEl.value : "ALL";

  return IPM_DATA.filter(item => {
    const matchJenis = jenisVal === "ALL" || item.Jenis === jenisVal;
    const matchCluster = clusterVal === "ALL" || String(item.Cluster) === clusterVal;
    return matchJenis && matchCluster;
  });
}

function updateKPIs(data) {
  if (!data.length) return;
  const sorted = [...data].sort((a, b) => b.IPM - a.IPM);
  const mean = data.reduce((sum, d) => sum + d.IPM, 0) / data.length;
  const maxItem = sorted[0];
  const minItem = sorted[sorted.length - 1];
  const gap = maxItem.IPM - minItem.IPM;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("kpiMean", mean.toFixed(3).replace(".", ","));
  setText("kpiMax", maxItem.IPM.toFixed(3).replace(".", ","));
  setText("kpiMaxName", `${maxItem.Wilayah} (${maxItem.Kategori})`);
  setText("kpiMin", minItem.IPM.toFixed(3).replace(".", ","));
  setText("kpiMinName", `${minItem.Wilayah} (${minItem.Kategori})`);
  setText("kpiGap", gap.toFixed(3).replace(".", ","));
  setText("kpiCount", `Menampilkan ${data.length} dari 38 Wilayah`);
}

function renderWilayahTable(data) {
  const tbody = document.getElementById("wilayahTableBody");
  if (!tbody) return;

  const searchEl = document.getElementById("searchWilayah");
  const sortEl = document.getElementById("sortTableSelect");
  const query = searchEl ? searchEl.value.trim().toUpperCase() : "";
  const sortMode = sortEl ? sortEl.value : "ipm-desc";

  let rows = data.filter(d => d.Wilayah.includes(query));
  rows.sort((a, b) => {
    switch (sortMode) {
      case "ipm-asc": return a.IPM - b.IPM;
      case "pend-desc": return b.Pendidikan - a.Pendidikan;
      case "eko-desc": return b.Ekonomi - a.Ekonomi;
      case "kes-desc": return b.Kesehatan - a.Kesehatan;
      case "name-asc": return a.Wilayah.localeCompare(b.Wilayah);
      default: return b.IPM - a.IPM;
    }
  });

  tbody.innerHTML = rows.map((d, idx) => {
    const pillClass = d.Cluster === 2 ? "high" : d.Cluster === 3 ? "mid" : "low";
    return `
      <tr>
        <td class="mono">#${idx + 1}</td>
        <td><strong>${d.Wilayah}</strong></td>
        <td>${d.Jenis}</td>
        <td class="mono">${d.Kesehatan.toFixed(2)}</td>
        <td class="mono">${d.Pendidikan.toFixed(2)}</td>
        <td class="mono">${d.Ekonomi.toFixed(2)}</td>
        <td class="mono"><strong>${d.IPM.toFixed(4)}</strong></td>
        <td>${d.Kategori}</td>
        <td><span class="status-pill ${pillClass}">Cluster ${d.Cluster} (${d.Kelompok})</span></td>
      </tr>
    `;
  }).join("");
}

function refreshDashboard() {
  const filtered = getFilteredData();
  updateKPIs(filtered);
  if (typeof renderClusterBarChart === "function") renderClusterBarChart(filtered);
  if (typeof renderDimensiCompareChart === "function") renderDimensiCompareChart(filtered);
  if (typeof renderScatterDimChart === "function") renderScatterDimChart(filtered, currentDimension);
  if (typeof renderCorrelationBarChart === "function") renderCorrelationBarChart();
  if (typeof renderAllCitiesBarChart === "function") renderAllCitiesBarChart(filtered);
  renderWilayahTable(filtered);
}

document.addEventListener("DOMContentLoaded", async () => {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");

      if (btn.dataset.tab === "tab-eksplorasi" && typeof renderAllCitiesBarChart === "function") {
        renderAllCitiesBarChart(getFilteredData());
      }
    });
  });

  document.querySelectorAll(".dim-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".dim-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentDimension = btn.dataset.dim;
      if (typeof renderScatterDimChart === "function") {
        renderScatterDimChart(getFilteredData(), currentDimension);
      }
    });
  });

  ["globalJenisFilter", "globalClusterFilter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", refreshDashboard);
  });

  const searchEl = document.getElementById("searchWilayah");
  if (searchEl) searchEl.addEventListener("input", () => renderWilayahTable(getFilteredData()));

  const sortEl = document.getElementById("sortTableSelect");
  if (sortEl) sortEl.addEventListener("change", () => renderWilayahTable(getFilteredData()));

  if (typeof loadIpmDataFromCsv === "function") {
    await loadIpmDataFromCsv("./ipm_jatim_bersih.csv");
  }
  refreshDashboard();
});