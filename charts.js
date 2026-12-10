// chart.js — Visualisasi Interaktif Native DOM + Hover Tooltip (Tanpa Ketergantungan CDN)
const chartInstances = {};

function renderClusterBarChart(filteredData) {
  const container = document.getElementById("clusterBarChart");
  if (!container) return;

  if (!filteredData || filteredData.length === 0) {
    container.innerHTML = `<p style="color:#64748b;font-size:13px;">Tidak ada data untuk filter terpilih.</p>`;
    return;
  }

  // Warna kuat untuk Kota & warna muda/pastel untuk Kabupaten per cluster
  const clusters = [
    {
      id: 2,
      label: "Cluster 2 — Tinggi",
      kotaColor: "#047857",
      kabColor: "#6ee7b7"
    },
    {
      id: 3,
      label: "Cluster 3 — Menengah",
      kotaColor: "#1d4ed8",
      kabColor: "#93c5fd"
    },
    {
      id: 1,
      label: "Cluster 1 — Rendah",
      kotaColor: "#be123c",
      kabColor: "#fda4af"
    }
  ];

  const maxTotal = Math.max(1, ...clusters.map(c => filteredData.filter(d => d.Cluster === c.id).length));

  const legendHtml = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:11.5px; color:#475569; margin-bottom:2px; padding:0 4px;">
      <span>Legenda Jenis Wilayah:</span>
      <span style="display:flex; align-items:center; gap:12px; font-weight:600;">
        <span><i style="display:inline-block;width:11px;height:11px;border-radius:3px;background:#334155;margin-right:5px;vertical-align:-1px;"></i>Kota (Warna Terang/Tegas)</span>
        <span><i style="display:inline-block;width:11px;height:11px;border-radius:3px;background:#cbd5e1;margin-right:5px;vertical-align:-1px;"></i>Kabupaten (Warna Muda)</span>
      </span>
    </div>
  `;

  const rowsHtml = clusters.map(c => {
    const items = filteredData.filter(d => d.Cluster === c.id);
    const kota = items.filter(d => d.Jenis === "Kota").length;
    const kab = items.filter(d => d.Jenis === "Kabupaten").length;
    const total = items.length;

    const kotaPct = total > 0 ? (kota / maxTotal) * 100 : 0;
    const kabPct = total > 0 ? (kab / maxTotal) * 100 : 0;

    return `
      <div class="bar-row" title="${c.label}: Total ${total} wilayah (Kota: ${kota}, Kabupaten: ${kab})">
        <div class="bar-meta">
          <span>${c.label}</span>
          <span class="mono">${total} Wilayah (Kota: <strong>${kota}</strong> • Kab: <strong>${kab}</strong>)</span>
        </div>
        <div class="bar-track" style="height:16px; gap:2px; background:#e2e8f0;">
          <div class="bar-fill" style="width:${kotaPct}%; background:${c.kotaColor}; border-radius:999px 0 0 999px;" title="Kota: ${kota}"></div>
          <div class="bar-fill" style="width:${kabPct}%; background:${c.kabColor}; border-radius:0 999px 999px 0;" title="Kabupaten: ${kab}"></div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = legendHtml + rowsHtml;
}

function renderDimensiCompareChart(filteredData) {
  const container = document.getElementById("dimensiCompareChart");
  if (!container) return;

  if (!filteredData || filteredData.length === 0) {
    container.innerHTML = `<p style="color:#64748b;font-size:13px;">Tidak ada data untuk filter terpilih.</p>`;
    return;
  }

  const avg = (arr, key) => arr.length ? arr.reduce((s, x) => s + x[key], 0) / arr.length : 0;
  const kota = filteredData.filter(d => d.Jenis === "Kota");
  const kab = filteredData.filter(d => d.Jenis === "Kabupaten");

  const dims = [
    { key: "Pendidikan", label: "Indeks Pendidikan" },
    { key: "Ekonomi", label: "Indeks Ekonomi" },
    { key: "Kesehatan", label: "Indeks Kesehatan" },
    { key: "IPM", label: "Skor IPM Gabungan" }
  ];

  container.innerHTML = dims.map(dim => {
    const kVal = avg(kota, dim.key);
    const bVal = avg(kab, dim.key);
    const gap = (kVal - bVal).toFixed(3);

    return `
      <div class="bar-row" title="${dim.label} — Kota: ${kVal.toFixed(3)}, Kabupaten: ${bVal.toFixed(3)} (Selisih: +${gap})">
        <div class="bar-meta">
          <span>${dim.label}</span>
          <span class="mono">Kota: ${kVal.toFixed(3)} • Kab: ${bVal.toFixed(3)} (Gap: +${gap})</span>
        </div>
        <div class="bar-track" style="height:10px; margin-bottom:4px;">
          <div class="bar-fill blue" style="width:${Math.min(100, kVal * 100)}%"></div>
        </div>
        <div class="bar-track" style="height:10px;">
          <div class="bar-fill amber" style="width:${Math.min(100, bVal * 100)}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderScatterDimChart(filteredData, dimension = "Pendidikan") {
  const wrap = document.getElementById("scatterDimChart");
  const info = document.getElementById("scatterTooltipInfo");
  if (!wrap) return;

  if (!filteredData || filteredData.length === 0) {
    wrap.innerHTML = "";
    if (info) info.textContent = "Tidak ada data wilayah untuk filter terpilih.";
    return;
  }

  const xVals = filteredData.map(d => d[dimension]);
  const yVals = filteredData.map(d => d.IPM);
  const xMin = Math.min(...xVals) - 0.02;
  const xMax = Math.max(...xVals) + 0.02;
  const yMin = Math.min(...yVals) - 0.015;
  const yMax = Math.max(...yVals) + 0.015;

  const legendHtml = `
    <div style="position:absolute; top:12px; left:14px; display:flex; gap:14px; flex-wrap:wrap; font-size:12px; font-weight:600; color:#334155; background:rgba(255,255,255,0.92); padding:6px 10px; border-radius:8px; border:1px solid #e2e8f0; z-index:5;">
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#059669;margin-right:5px;"></i>Cluster 2 (Tinggi)</span>
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#2563eb;margin-right:5px;"></i>Cluster 3 (Menengah)</span>
      <span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#e11d48;margin-right:5px;"></i>Cluster 1 (Rendah)</span>
    </div>
    <div style="position:absolute; bottom:8px; right:14px; font-size:11px; color:#64748b; font-weight:600;">Sumbu X: Indeks ${dimension} →</div>
    <div style="position:absolute; top:48px; left:14px; font-size:11px; color:#64748b; font-weight:600;">↑ Sumbu Y: Skor IPM</div>
  `;

  const dotsHtml = filteredData.map(d => {
    const leftPct = ((d[dimension] - xMin) / (xMax - xMin || 1)) * 84 + 8;
    const bottomPct = ((d.IPM - yMin) / (yMax - yMin || 1)) * 72 + 12;
    const dotColor = d.Cluster === 2 ? "#059669" : d.Cluster === 3 ? "#2563eb" : "#e11d48";
    const labelText = `${d.Wilayah} (${d.Jenis}) — ${dimension}: ${d[dimension].toFixed(2)}, IPM: ${d.IPM.toFixed(4)}, Cluster ${d.Cluster} (${d.Kelompok})`;

    return `<span class="scatter-dot" style="left:${leftPct}%; bottom:${bottomPct}%; background:${dotColor};" data-info="${labelText}" title="${labelText}"></span>`;
  }).join("");

  wrap.innerHTML = legendHtml + dotsHtml;

  wrap.querySelectorAll(".scatter-dot").forEach(dot => {
    dot.addEventListener("mouseenter", () => {
      if (info) info.textContent = "📍 " + dot.dataset.info;
    });
  });
}

function renderCorrelationBarChart() {
  const container = document.getElementById("correlationBarChart");
  if (!container) return;

  const statsCor = [
    {
      name: "Indeks Pendidikan",
      badge: "Sangat Kuat (#1)",
      badgeCls: "high",
      r: 0.977,
      rho: 0.958,
      pText: "p < 0,001"
    },
    {
      name: "Indeks Ekonomi",
      badge: "Sangat Kuat (#2)",
      badgeCls: "mid",
      r: 0.926,
      rho: 0.911,
      pText: "p < 0,001"
    },
    {
      name: "Indeks Kesehatan",
      badge: "Kuat (#3)",
      badgeCls: "low",
      r: 0.729,
      rho: 0.759,
      pText: "p < 0,001"
    }
  ];

  const legendHtml = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:11.5px; color:#475569; margin-bottom:2px; padding:0 4px;">
      <span>Metrik Korelasi terhadap Skor IPM:</span>
      <span style="display:flex; align-items:center; gap:12px; font-weight:600;">
        <span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#2563eb;margin-right:5px;"></i>Pearson (r)</span>
        <span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#10b981;margin-right:5px;"></i>Spearman (ρ)</span>
      </span>
    </div>
  `;

  const rowsHtml = statsCor.map(item => `
    <div class="bar-row" style="gap:8px; padding:12px 14px;" title="${item.name}: Pearson r = ${item.r.toFixed(3)}, Spearman ρ = ${item.rho.toFixed(3)} (${item.pText})">
      <div class="bar-meta" style="align-items:center;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>${item.name}</strong>
          <span class="status-pill ${item.badgeCls}">${item.badge}</span>
        </div>
        <span class="mono" style="font-size:11.5px; color:#334155;">${item.pText}</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:5px;">
        <div style="display:grid; grid-template-columns:82px 1fr 52px; align-items:center; gap:8px; font-size:11.5px;">
          <span style="color:#475569; font-weight:600;">Pearson (r)</span>
          <div class="bar-track" style="height:9px;">
            <div class="bar-fill blue" style="width:${(item.r * 100).toFixed(1)}%"></div>
          </div>
          <span class="mono" style="text-align:right; font-weight:700; color:#1d4ed8;">${item.r.toFixed(3)}</span>
        </div>

        <div style="display:grid; grid-template-columns:82px 1fr 52px; align-items:center; gap:8px; font-size:11.5px;">
          <span style="color:#475569; font-weight:600;">Spearman (ρ)</span>
          <div class="bar-track" style="height:9px;">
            <div class="bar-fill emerald" style="width:${(item.rho * 100).toFixed(1)}%"></div>
          </div>
          <span class="mono" style="text-align:right; font-weight:700; color:#047857;">${item.rho.toFixed(3)}</span>
        </div>
      </div>
    </div>
  `).join("");

  container.innerHTML = legendHtml + rowsHtml;
}

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

// 5. Horizontal Bar Chart Peringkat 38 Wilayah (Halaman Eksplorasi)
function renderAllCitiesBarChart(filteredData) {
  destroyChart("allCitiesBarChart");
  const ctx = document.getElementById("allCitiesBarChart");
  if (!ctx || typeof Chart === "undefined") return;

  const sorted = [...filteredData].sort((a, b) => b.IPM - a.IPM);
  const colors = sorted.map(d => d.Cluster === 2 ? "#059669" : d.Cluster === 3 ? "#2563eb" : "#e11d48");

  // Sesuaikan tinggi wadah dinamis jika data difilter agar bar tetap proporsional
  if (ctx.parentElement) {
    ctx.parentElement.style.height = Math.max(220, sorted.length * 22 + 50) + "px";
  }

  chartInstances["allCitiesBarChart"] = new Chart(ctx, {
    type: "bar",
    data: {
      labels: sorted.map(d => d.Wilayah),
      datasets: [
        {
          label: "Skor IPM 2024",
          data: sorted.map(d => d.IPM),
          backgroundColor: colors,
          borderRadius: 4
        }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { min: 0.55, max: 0.85, grid: { color: "#f1f5f9" } },
        y: { ticks: { font: { size: 11 } }, grid: { display: false } }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            afterLabel: (ctx) => {
              const d = sorted[ctx.dataIndex];
              return [
                `Cluster ${d.Cluster} (${d.Kelompok}) • Kategori: ${d.Kategori}`,
                `Kesehatan: ${d.Kesehatan.toFixed(2)} | Pendidikan: ${d.Pendidikan.toFixed(2)} | Ekonomi: ${d.Ekonomi.toFixed(2)}`
              ];
            }
          }
        }
      }
    }
  });
}