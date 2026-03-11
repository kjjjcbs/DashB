// ============================================================
// DATOS MOCK — reemplazar con fetch() a backend/JSON real
// ============================================================

export const predictionData = {
  timestamp: new Date().toISOString(),
  willRain: true,
  probability: 0.82,           // 0–1
  intensity: "Moderada",       // "Ligera" | "Moderada" | "Intensa" | "Torrencial"
  intensityMmH: 4.3,           // mm/h esperados
  ci_lower: 2.1,               // límite inferior bootstrap 90%
  ci_upper: 7.8,               // límite superior bootstrap 90%
  ci_level: 0.90,
  horizon: 60,                 // minutos
  modelVersion: "RainSense v2.1 · Bootstrap n=500",
  nStations: 5,
};

export const stationsData = [
  {
    id: "EST-01",
    name: "Centro Histórico",
    lat: -0.2201,
    lon: -78.5123,
    status: "active",
    lastReading: 3.2,          // mm/h última hora
    trend: "up",               // "up" | "down" | "stable"
    probability: 0.85,
    recentHours: [0.0, 0.4, 1.2, 3.2],   // últimas 4 lecturas horarias
  },
  {
    id: "EST-02",
    name: "El Panecillo",
    lat: -0.2312,
    lon: -78.5198,
    status: "active",
    lastReading: 5.1,
    trend: "up",
    probability: 0.91,
    recentHours: [0.2, 1.1, 2.8, 5.1],
  },
  {
    id: "EST-03",
    name: "La Carolina",
    lat: -0.1892,
    lon: -78.4876,
    status: "active",
    lastReading: 1.7,
    trend: "stable",
    probability: 0.68,
    recentHours: [0.0, 0.0, 0.9, 1.7],
  },
  {
    id: "EST-04",
    name: "Cumbayá",
    lat: -0.2034,
    lon: -78.4312,
    status: "active",
    lastReading: 0.3,
    trend: "down",
    probability: 0.41,
    recentHours: [1.4, 0.9, 0.5, 0.3],
  },
  {
    id: "EST-05",
    name: "Cotocollao",
    lat: -0.1541,
    lon: -78.5021,
    status: "warning",         // baja señal
    lastReading: 2.9,
    trend: "up",
    probability: 0.77,
    recentHours: [0.0, 0.6, 1.8, 2.9],
  },
];

// Serie temporal de las últimas 3 horas (datos combinados multiestación)
export const timeSeriesData = [
  { time: "-180 min", avg: 0.0, q10: 0.0, q90: 0.0 },
  { time: "-150 min", avg: 0.1, q10: 0.0, q90: 0.2 },
  { time: "-120 min", avg: 0.2, q10: 0.0, q90: 0.5 },
  { time: "-90 min",  avg: 0.5, q10: 0.1, q90: 1.1 },
  { time: "-60 min",  avg: 1.4, q10: 0.7, q90: 2.3 },
  { time: "-30 min",  avg: 2.8, q10: 1.5, q90: 4.2 },
  { time: "Ahora",    avg: 3.8, q10: 2.1, q90: 5.6 },
  { time: "+30 min",  avg: 4.3, q10: 2.1, q90: 7.8, forecast: true },
  { time: "+60 min",  avg: 3.5, q10: 1.4, q90: 6.9, forecast: true },
];

// Distribución bootstrap para el histograma
export const bootstrapDistribution = [
  { bin: "0–1",   count: 8 },
  { bin: "1–2",   count: 22 },
  { bin: "2–3",   count: 55 },
  { bin: "3–4",   count: 89 },
  { bin: "4–5",   count: 112 },
  { bin: "5–6",   count: 98 },
  { bin: "6–7",   count: 67 },
  { bin: "7–8",   count: 33 },
  { bin: "8–9",   count: 12 },
  { bin: "9–10",  count: 4 },
];

export const alertLevels = {
  current: "medio",   // "bajo" | "medio" | "alto"
  thresholds: {
    bajo: { max: 2, label: "Lluvia ligera prevista", color: "sky" },
    medio: { max: 5, label: "Lluvia moderada prevista", color: "amber" },
    alto: { max: Infinity, label: "Lluvia intensa prevista", color: "red" },
  },
  messages: [
    { level: "medio", text: "Probabilidad alta de lluvia en la próxima hora." },
    { level: "medio", text: "Se recomienda llevar paraguas si sale al exterior." },
    { level: "bajo",  text: "Estación EST-04 (Cumbayá) muestra tendencia decreciente." },
  ],
};
