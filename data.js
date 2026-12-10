// data.js — Membaca ./ipm_jatim_bersih.csv dari folder yang sama (dengan fallback aman bila dibuka via file://)

const FALLBACK_IPM_DATA = [
  { Wilayah: "PACITAN", Kesehatan: 0.80, Pendidikan: 0.60, Ekonomi: 0.66, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6817, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "PONOROGO", Kesehatan: 0.81, Pendidikan: 0.63, Ekonomi: 0.69, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7061, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "TRENGGALEK", Kesehatan: 0.83, Pendidikan: 0.59, Ekonomi: 0.69, Cluster: 3, Jenis: "Kabupaten", IPM: 0.6965, Kategori: "Sedang", Kelompok: "Menengah" },
  { Wilayah: "TULUNGAGUNG", Kesehatan: 0.83, Pendidikan: 0.65, Ekonomi: 0.72, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7296, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "BLITAR", Kesehatan: 0.82, Pendidikan: 0.59, Ekonomi: 0.72, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7036, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "KEDIRI", Kesehatan: 0.81, Pendidikan: 0.63, Ekonomi: 0.73, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7195, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "MALANG", Kesehatan: 0.81, Pendidikan: 0.61, Ekonomi: 0.70, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7019, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "LUMAJANG", Kesehatan: 0.77, Pendidikan: 0.54, Ekonomi: 0.67, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6531, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "JEMBER", Kesehatan: 0.76, Pendidikan: 0.59, Ekonomi: 0.68, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6731, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "BANYUWANGI", Kesehatan: 0.78, Pendidikan: 0.59, Ekonomi: 0.76, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7046, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "BONDOWOSO", Kesehatan: 0.72, Pendidikan: 0.57, Ekonomi: 0.72, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6661, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "SITUBONDO", Kesehatan: 0.76, Pendidikan: 0.58, Ekonomi: 0.70, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6757, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "PROBOLINGGO", Kesehatan: 0.73, Pendidikan: 0.55, Ekonomi: 0.73, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6643, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "PASURUAN", Kesehatan: 0.77, Pendidikan: 0.59, Ekonomi: 0.71, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6858, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "SIDOARJO", Kesehatan: 0.83, Pendidikan: 0.76, Ekonomi: 0.81, Cluster: 2, Jenis: "Kabupaten", IPM: 0.7995, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "MOJOKERTO", Kesehatan: 0.81, Pendidikan: 0.64, Ekonomi: 0.78, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7395, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "JOMBANG", Kesehatan: 0.81, Pendidikan: 0.65, Ekonomi: 0.74, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7304, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "NGANJUK", Kesehatan: 0.79, Pendidikan: 0.61, Ekonomi: 0.76, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7155, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "MADIUN", Kesehatan: 0.79, Pendidikan: 0.63, Ekonomi: 0.75, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7200, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "MAGETAN", Kesehatan: 0.81, Pendidikan: 0.66, Ekonomi: 0.75, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7374, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "NGAWI", Kesehatan: 0.80, Pendidikan: 0.59, Ekonomi: 0.74, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7042, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "BOJONEGORO", Kesehatan: 0.79, Pendidikan: 0.59, Ekonomi: 0.71, Cluster: 3, Jenis: "Kabupaten", IPM: 0.6917, Kategori: "Sedang", Kelompok: "Menengah" },
  { Wilayah: "TUBAN", Kesehatan: 0.79, Pendidikan: 0.57, Ekonomi: 0.71, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6838, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "LAMONGAN", Kesehatan: 0.81, Pendidikan: 0.64, Ekonomi: 0.74, Cluster: 3, Jenis: "Kabupaten", IPM: 0.7266, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "GRESIK", Kesehatan: 0.81, Pendidikan: 0.69, Ekonomi: 0.79, Cluster: 2, Jenis: "Kabupaten", IPM: 0.7615, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "BANGKALAN", Kesehatan: 0.77, Pendidikan: 0.52, Ekonomi: 0.66, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6417, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "SAMPANG", Kesehatan: 0.74, Pendidikan: 0.51, Ekonomi: 0.66, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6292, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "PAMEKASAN", Kesehatan: 0.73, Pendidikan: 0.60, Ekonomi: 0.66, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6612, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "SUMENEP", Kesehatan: 0.79, Pendidikan: 0.56, Ekonomi: 0.67, Cluster: 1, Jenis: "Kabupaten", IPM: 0.6668, Kategori: "Sedang", Kelompok: "Rendah" },
  { Wilayah: "KOTA KEDIRI", Kesehatan: 0.83, Pendidikan: 0.75, Ekonomi: 0.76, Cluster: 2, Jenis: "Kota", IPM: 0.7792, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA BLITAR", Kesehatan: 0.83, Pendidikan: 0.73, Ekonomi: 0.80, Cluster: 2, Jenis: "Kota", IPM: 0.7855, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA MALANG", Kesehatan: 0.82, Pendidikan: 0.77, Ekonomi: 0.86, Cluster: 2, Jenis: "Kota", IPM: 0.8158, Kategori: "Sangat Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA PROBOLINGGO", Kesehatan: 0.77, Pendidikan: 0.67, Ekonomi: 0.76, Cluster: 3, Jenis: "Kota", IPM: 0.7319, Kategori: "Tinggi", Kelompok: "Menengah" },
  { Wilayah: "KOTA PASURUAN", Kesehatan: 0.79, Pendidikan: 0.68, Ekonomi: 0.79, Cluster: 2, Jenis: "Kota", IPM: 0.7515, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA MOJOKERTO", Kesehatan: 0.82, Pendidikan: 0.73, Ekonomi: 0.79, Cluster: 2, Jenis: "Kota", IPM: 0.7791, Kategori: "Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA MADIUN", Kesehatan: 0.81, Pendidikan: 0.77, Ekonomi: 0.85, Cluster: 2, Jenis: "Kota", IPM: 0.8093, Kategori: "Sangat Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA SURABAYA", Kesehatan: 0.83, Pendidikan: 0.76, Ekonomi: 0.88, Cluster: 2, Jenis: "Kota", IPM: 0.8218, Kategori: "Sangat Tinggi", Kelompok: "Tinggi" },
  { Wilayah: "KOTA BATU", Kesehatan: 0.81, Pendidikan: 0.69, Ekonomi: 0.78, Cluster: 2, Jenis: "Kota", IPM: 0.7582, Kategori: "Tinggi", Kelompok: "Tinggi" }
];

let IPM_DATA = [...FALLBACK_IPM_DATA];

function parseCsvText(csvText) {
  const lines = csvText.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map(h => h.trim());
  return lines.slice(1).map(line => {
    const cols = line.split(",").map(c => c.trim());
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = cols[idx];
    });

    const clusterNum = Number(row.Cluster);
    const ipmVal = row.IPM !== undefined && row.IPM !== ""
      ? Number(row.IPM)
      : Math.cbrt(Number(row.Kesehatan) * Number(row.Pendidikan) * Number(row.Ekonomi));

    return {
      Wilayah: row.Wilayah,
      Kesehatan: Number(row.Kesehatan),
      Pendidikan: Number(row.Pendidikan),
      Ekonomi: Number(row.Ekonomi),
      Cluster: clusterNum,
      Jenis: row.Jenis || (String(row.Wilayah).startsWith("KOTA") ? "Kota" : "Kabupaten"),
      IPM: ipmVal,
      Kategori: row.Kategori || "",
      Kelompok: row.Kelompok || ({ 1: "Rendah", 2: "Tinggi", 3: "Menengah" }[clusterNum] || "")
    };
  });
}

async function loadIpmDataFromCsv(csvPath = "./ipm_jatim_bersih.csv") {
  try {
    const res = await fetch(csvPath, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const parsed = parseCsvText(text);
    if (parsed.length > 0) {
      IPM_DATA = parsed;
    }
  } catch (err) {
    // Jika dibuka langsung via file:// tanpa server lokal, tetap gunakan FALLBACK_IPM_DATA
    console.info("Membaca data dari cache internal (mode file://):", err.message);
  }
  return IPM_DATA;
}