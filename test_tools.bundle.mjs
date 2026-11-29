// src/lib/date.ts
function parseISODate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const d = /* @__PURE__ */ new Date(s + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  if (toISODate(d) !== s) return null;
  return d;
}
function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}
function addDays(d, n) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}
function diffDays(a, b) {
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((ub - ua) / 864e5);
}
function clampSiklus(n) {
  if (Number.isNaN(n)) return 28;
  return Math.min(45, Math.max(21, Math.round(n)));
}
function hitungHPL(hpht, siklus = 28) {
  const s = clampSiklus(siklus);
  const koreksi = s - 28;
  return addDays(addMonths(startOfDay(hpht), 9), 7 + koreksi);
}
function startOfDay(d) {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}
function hitungPembuahan(hpht, siklus = 28) {
  const s = clampSiklus(siklus);
  return addDays(hpht, s - 14);
}
function rentangLahirNormal(hpht, siklus = 28) {
  const offset = clampSiklus(siklus) - 28;
  return { awal: addDays(hpht, 259 + offset), akhir: addDays(hpht, 293 + offset) };
}
function hitungUsia(hpht, today = /* @__PURE__ */ new Date()) {
  const t0 = new Date(hpht);
  t0.setHours(0, 0, 0, 0);
  const t1 = new Date(today);
  t1.setHours(0, 0, 0, 0);
  const total = Math.max(0, diffDays(t0, t1));
  const minggu = Math.floor(total / 7);
  const hari = total % 7;
  const trimester = minggu < 13 ? 1 : minggu < 28 ? 2 : 3;
  const progress = Math.min(100, Math.round(total / 280 * 100));
  return { minggu, hari, totalHari: total, trimester, progress };
}
function hitungIMT(beratKg, tinggiCm) {
  const m = tinggiCm / 100;
  if (m <= 0) return 0;
  return beratKg / (m * m);
}
function kategoriIMT(n) {
  if (n <= 0) return "Belum dihitung";
  if (n < 18.5) return "Berat kurang";
  if (n < 25) return "Normal";
  if (n < 30) return "Berat lebih";
  return "Obesitas";
}
function targetKenaikanBB(imt) {
  if (imt < 18.5) return { min: 12.5, max: 18, laju: "0,4 sampai 0,6 kg per minggu" };
  if (imt < 25) return { min: 11.5, max: 16, laju: "0,35 sampai 0,5 kg per minggu" };
  if (imt < 30) return { min: 7, max: 11.5, laju: "0,2 sampai 0,3 kg per minggu" };
  return { min: 5, max: 9, laju: "0,15 sampai 0,25 kg per minggu" };
}
function beratIdealRange(tinggiCm) {
  const m = tinggiCm / 100;
  return { min: Math.round(18.5 * m * m * 10) / 10, max: Math.round(24.9 * m * m * 10) / 10 };
}
function addMonths(d, n) {
  const c = new Date(d);
  const day = c.getDate();
  c.setMonth(c.getMonth() + n);
  if (c.getDate() < day) c.setDate(0);
  return c;
}
function umurBulan(tglLahir, today = /* @__PURE__ */ new Date()) {
  const a = new Date(tglLahir);
  a.setHours(0, 0, 0, 0);
  const b = new Date(today);
  b.setHours(0, 0, 0, 0);
  let bulan = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if (b.getDate() < a.getDate()) bulan -= 1;
  return Math.max(0, bulan);
}

// src/lib/cycle.ts
var MIN_CYCLE = 21;
var MAX_CYCLE = 45;
var MIN_PERIOD = 2;
var MAX_PERIOD = 10;
var LUTEAL_DAYS = 14;
function clampCycle(n) {
  if (!Number.isFinite(n)) return 28;
  return Math.min(MAX_CYCLE, Math.max(MIN_CYCLE, Math.round(n)));
}
function clampPeriod(n) {
  if (!Number.isFinite(n)) return 5;
  return Math.min(MAX_PERIOD, Math.max(MIN_PERIOD, Math.round(n)));
}
function cycleWindow(start, cycleLength, index = 0) {
  const len = clampCycle(cycleLength);
  const periodStart = addDays(start, len * index);
  const nextStart = addDays(periodStart, len);
  const ovulation = addDays(nextStart, -LUTEAL_DAYS);
  return {
    start: periodStart,
    cycleEnd: addDays(periodStart, len - 1),
    ovulation,
    fertileStart: addDays(ovulation, -5),
    fertileEnd: addDays(ovulation, 1),
    index
  };
}
function cycleStatus(lastPeriod, cycleLength, periodLength, today = /* @__PURE__ */ new Date()) {
  const len = clampCycle(cycleLength);
  const plen = clampPeriod(periodLength);
  const daysSince = Math.max(0, diffDays(lastPeriod, today));
  const cyclesPassed = Math.floor(daysSince / len);
  const currentStart = addDays(lastPeriod, cyclesPassed * len);
  const cycleDay = diffDays(currentStart, today) + 1;
  const nextStart = addDays(currentStart, len);
  const ovulation = addDays(nextStart, -LUTEAL_DAYS);
  const fertileStart = addDays(ovulation, -5);
  const fertileEnd = addDays(ovulation, 1);
  const ovulationDay = diffDays(currentStart, ovulation) + 1;
  let phase = "luteal";
  if (cycleDay <= plen) phase = "menstrual";
  else if (cycleDay < ovulationDay - 1) phase = "follicular";
  else if (cycleDay <= ovulationDay + 1) phase = "ovulation";
  const upcoming = cycleDay > ovulationDay + 1 ? cycleWindow(lastPeriod, len, cyclesPassed + 1) : cycleWindow(lastPeriod, len, cyclesPassed);
  return {
    currentStart,
    nextStart,
    cycleDay,
    cycleLength: len,
    periodLength: plen,
    ovulation,
    fertileStart,
    fertileEnd,
    phase,
    daysToNextPeriod: Math.max(0, diffDays(today, nextStart)),
    upcomingOvulation: upcoming.ovulation,
    upcomingFertileStart: upcoming.fertileStart,
    upcomingFertileEnd: upcoming.fertileEnd
  };
}

// src/lib/nifas.ts
var NIFAS_DAYS = 42;
var LOCHIA_PHASES = [
  { key: "rubra", startDay: 1, endDay: 3, color: "bg-raspberrysolid" },
  { key: "sanguinolenta", startDay: 4, endDay: 7, color: "bg-rose" },
  { key: "serosa", startDay: 8, endDay: 14, color: "bg-blush" },
  { key: "alba", startDay: 15, endDay: 42, color: "bg-blush/50" },
  { key: "selesai", startDay: 43, endDay: 999, color: "bg-sagepale" }
];
function nifasDay(birth, today = /* @__PURE__ */ new Date()) {
  return diffDays(birth, today) + 1;
}
function lochiaPhase(day) {
  return LOCHIA_PHASES.find((p) => day >= p.startDay && day <= p.endDay) ?? LOCHIA_PHASES[LOCHIA_PHASES.length - 1];
}
function nifasVisits(birth, today = /* @__PURE__ */ new Date()) {
  const defs = [
    { key: "KF1", startDay: 1, endDay: 2 },
    { key: "KF2", startDay: 3, endDay: 7 },
    { key: "KF3", startDay: 8, endDay: 28 },
    { key: "KF4", startDay: 29, endDay: 42 }
  ];
  const day = nifasDay(birth, today);
  return defs.map((d) => {
    const start = addDays(birth, d.startDay - 1);
    const end = addDays(birth, d.endDay - 1);
    const status = day > d.endDay ? "done" : day >= d.startDay ? "now" : "next";
    return { ...d, start, end, status };
  });
}
function nifasEnd(birth) {
  return addDays(birth, NIFAS_DAYS - 1);
}
function nifasProgress(day) {
  return Math.min(100, Math.max(0, Math.round(day / NIFAS_DAYS * 100)));
}

// test_tools.mjs
var iso = (d) => toISODate(d);
var pass = 0;
var fail = 0;
function eq(label, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++;
  else {
    fail++;
    console.log("FAIL", label, "got", got, "want", want);
  }
}
eq("parse ok", iso(parseISODate("2023-03-10")), "2023-03-10");
eq("parse invalid 2023-02-30", parseISODate("2023-02-30"), null);
eq("parse invalid 2023-02-29 (non leap)", parseISODate("2023-02-29"), null);
eq("parse leap 2024-02-29", iso(parseISODate("2024-02-29")), "2024-02-29");
eq("parse invalid 2023-13-01", parseISODate("2023-13-01"), null);
eq("parse invalid 2023-00-10", parseISODate("2023-00-10"), null);
eq("parse invalid 2023-01-00", parseISODate("2023-01-00"), null);
eq("parse invalid format", parseISODate("2023-1-5"), null);
eq("parse invalid text", parseISODate("hello"), null);
eq("parse invalid 2023-04-31", parseISODate("2023-04-31"), null);
eq("diffDays same day", diffDays(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), /* @__PURE__ */ new Date("2023-03-10T23:59:59")), 0);
eq("diffDays +1", diffDays(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), /* @__PURE__ */ new Date("2023-03-11T15:30:00")), 1);
eq("diffDays -1", diffDays(/* @__PURE__ */ new Date("2023-03-11T00:00:00"), /* @__PURE__ */ new Date("2023-03-10T00:00:00")), -1);
eq("diffDays +28", diffDays(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), /* @__PURE__ */ new Date("2023-04-07T12:00:00")), 28);
eq("diffDays month", diffDays(/* @__PURE__ */ new Date("2023-01-31T00:00:00"), /* @__PURE__ */ new Date("2023-03-01T00:00:00")), 29);
eq("diffDays leap", diffDays(/* @__PURE__ */ new Date("2024-02-28T00:00:00"), /* @__PURE__ */ new Date("2024-03-01T00:00:00")), 2);
eq("diffDays round not floor", diffDays(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), /* @__PURE__ */ new Date("2023-03-11T01:00:00")), 1);
eq("HPL 2023-03-10", iso(hitungHPL(parseISODate("2023-03-10"))), "2023-12-17");
eq("HPL 2026-03-10", iso(hitungHPL(parseISODate("2026-03-10"))), "2026-12-17");
eq("HPL 2023-01-28", iso(hitungHPL(parseISODate("2023-01-28"))), "2023-11-04");
eq("HPL 2023-01-31", iso(hitungHPL(parseISODate("2023-01-31"))), "2023-11-07");
eq("HPL 2023-02-28", iso(hitungHPL(parseISODate("2023-02-28"))), "2023-12-05");
eq("HPL 2024-02-29 leap", iso(hitungHPL(parseISODate("2024-02-29"))), "2024-12-05");
eq("HPL 2023-05-31", iso(hitungHPL(parseISODate("2023-05-31"))), "2024-03-07");
eq("HPL 2023-12-31", iso(hitungHPL(parseISODate("2023-12-31"))), "2024-10-07");
eq("HPL cycle30 (+2)", iso(hitungHPL(parseISODate("2023-03-10"), 30)), "2023-12-19");
eq("HPL cycle26 (-2)", iso(hitungHPL(parseISODate("2023-03-10"), 26)), "2023-12-15");
eq("HPL cycle28 default", iso(hitungHPL(parseISODate("2023-03-10"), 28)), iso(hitungHPL(parseISODate("2023-03-10"))));
eq("HPL +280 check", diffDays(parseISODate("2023-03-10"), hitungHPL(parseISODate("2023-03-10"))), 283);
eq("pembuahan 28", iso(hitungPembuahan(parseISODate("2023-03-10"))), "2023-03-24");
eq("pembuahan 30", iso(hitungPembuahan(parseISODate("2023-03-10"), 30)), "2023-03-26");
{
  const r = rentangLahirNormal(parseISODate("2023-03-10"));
  eq("rentang awal", iso(r.awal), "2023-11-24");
  eq("rentang akhir", iso(r.akhir), "2023-12-28");
}
{
  const u = hitungUsia(parseISODate("2023-03-10"), parseISODate("2023-03-10"));
  eq("usia day0", [u.totalHari, u.minggu, u.hari, u.trimester, u.progress], [0, 0, 0, 1, 0]);
}
{
  const u = hitungUsia(parseISODate("2023-03-10"), parseISODate("2023-03-17"));
  eq("usia week1", [u.totalHari, u.minggu, u.hari], [7, 1, 0]);
}
{
  const u = hitungUsia(parseISODate("2023-03-10"), parseISODate("2023-06-15"));
  eq("usia trimester2", u.trimester, 2);
}
{
  const u = hitungUsia(parseISODate("2023-03-10"), parseISODate("2023-03-09"));
  eq("usia clamp0", [u.totalHari, u.minggu], [0, 0]);
}
{
  const u = hitungUsia(parseISODate("2023-03-10"), parseISODate("2023-11-16"));
  eq("usia 40w", [u.minggu, u.hari, u.progress], [40, 0, 100]);
}
eq("IMT 65kg/170cm", Math.round(hitungIMT(65, 170) * 1e3) / 1e3, Math.round(65 / 1.7 ** 2 * 1e3) / 1e3);
eq("IMT category normal", kategoriIMT(22), "Normal");
eq("IMT 18.49 underweight", kategoriIMT(18.49), "Berat kurang");
eq("IMT 18.5 normal boundary", kategoriIMT(18.5), "Normal");
eq("IMT 24.9 normal", kategoriIMT(24.9), "Normal");
eq("IMT 25 overweight", kategoriIMT(25), "Berat lebih");
eq("IMT 29.9 overweight", kategoriIMT(29.9), "Berat lebih");
eq("IMT 30 obese", kategoriIMT(30), "Obesitas");
{
  const ideal = beratIdealRange(170);
  eq("ideal 170", [ideal.min, ideal.max], [53.5, 71.7]);
}
eq("target underweight", targetKenaikanBB(17).min, 12.5);
eq("target normal", targetKenaikanBB(22).min, 11.5);
eq("target overweight", targetKenaikanBB(27).min, 7);
eq("target obese", targetKenaikanBB(32).min, 5);
eq("clampSiklus", [clampSiklus(10), clampSiklus(99), clampSiklus(28), clampSiklus(NaN)], [21, 45, 28, 28]);
eq("addMonths Jan31 +1", iso(addMonths(/* @__PURE__ */ new Date("2023-01-31T00:00:00"), 1)), "2023-02-28");
eq("addMonths Jan31 +1 leap", iso(addMonths(/* @__PURE__ */ new Date("2024-01-31T00:00:00"), 1)), "2024-02-29");
eq("addMonths May31 -3", iso(addMonths(/* @__PURE__ */ new Date("2024-05-31T00:00:00"), -3)), "2024-02-29");
eq("addMonths Feb29 +1", iso(addMonths(/* @__PURE__ */ new Date("2024-02-29T00:00:00"), 1)), "2024-03-29");
eq("addMonths +9", iso(addMonths(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 9)), "2023-12-10");
eq("umurBulan 12mo", umurBulan(/* @__PURE__ */ new Date("2023-01-15T00:00:00"), /* @__PURE__ */ new Date("2024-01-15T00:00:00")), 12);
eq("umurBulan not yet", umurBulan(/* @__PURE__ */ new Date("2023-01-31T00:00:00"), /* @__PURE__ */ new Date("2024-01-30T00:00:00")), 11);
eq("umurBulan same day", umurBulan(/* @__PURE__ */ new Date("2023-01-15T00:00:00"), /* @__PURE__ */ new Date("2023-01-15T00:00:00")), 0);
{
  const s = cycleStatus(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 28, 5, /* @__PURE__ */ new Date("2023-03-10T00:00:00"));
  eq("cycle day1", s.cycleDay, 1);
  eq("cycle phase menstrual", s.phase, "menstrual");
  eq("next period", iso(s.nextStart), "2023-04-07");
  eq("ovulation", iso(s.ovulation), "2023-03-24");
  eq("fertile window", [iso(s.fertileStart), iso(s.fertileEnd)], ["2023-03-19", "2023-03-25"]);
  eq("daysToNextPeriod", s.daysToNextPeriod, 28);
}
{
  const s = cycleStatus(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 28, 5, /* @__PURE__ */ new Date("2023-03-24T00:00:00"));
  eq("ovulation day phase", s.phase, "ovulation");
  eq("ovulation date day14", iso(s.ovulation), "2023-03-24");
  eq("cycleDay14", s.cycleDay, 14);
  eq("daysToNextPeriod at ovulation", s.daysToNextPeriod, 14);
}
{
  const s = cycleStatus(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 28, 5, /* @__PURE__ */ new Date("2023-04-06T15:30:00"));
  eq("daysToNextPeriod day before (with time)", s.daysToNextPeriod, 1);
}
{
  const s = cycleStatus(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 28, 5, /* @__PURE__ */ new Date("2023-04-07T00:00:00"));
  eq("next period day", s.cycleDay, 1);
  eq("next start advanced", iso(s.nextStart), "2023-05-05");
  eq("daysToNextPeriod on next period", s.daysToNextPeriod, 28);
}
{
  const w = cycleWindow(/* @__PURE__ */ new Date("2023-03-10T00:00:00"), 28, 1);
  eq("cycleWindow index1 start", iso(w.start), "2023-04-07");
  eq("cycleWindow index1 ovulation", iso(w.ovulation), "2023-04-21");
}
eq("clampCycle", [clampCycle(10), clampCycle(99), clampCycle(28)], [21, 45, 28]);
{
  const birth = /* @__PURE__ */ new Date("2023-03-10T00:00:00");
  eq("nifasDay day1", nifasDay(birth, /* @__PURE__ */ new Date("2023-03-10T00:00:00")), 1);
  eq("nifasDay day2", nifasDay(birth, /* @__PURE__ */ new Date("2023-03-11T00:00:00")), 2);
  eq("nifasDay day42", nifasDay(birth, /* @__PURE__ */ new Date("2023-04-20T00:00:00")), 42);
  eq("nifasEnd", iso(nifasEnd(birth)), "2023-04-20");
  eq("nifasProgress", [nifasProgress(0), nifasProgress(21), nifasProgress(42), nifasProgress(99)], [0, 50, 100, 100]);
  eq("lochia rubra", lochiaPhase(1).key, "rubra");
  eq("lochia sanguinolenta", lochiaPhase(5).key, "sanguinolenta");
  eq("lochia serosa", lochiaPhase(10).key, "serosa");
  eq("lochia alba", lochiaPhase(20).key, "alba");
  eq("lochia selesai", lochiaPhase(50).key, "selesai");
  eq("NIFAS_DAYS", NIFAS_DAYS, 42);
  const visits = nifasVisits(birth, /* @__PURE__ */ new Date("2023-03-10T00:00:00"));
  eq("KF schedule days", visits.map((v) => [v.key, v.startDay, v.endDay]), [["KF1", 1, 2], ["KF2", 3, 7], ["KF3", 8, 28], ["KF4", 29, 42]]);
  eq("KF1 dates", [iso(visits[0].start), iso(visits[0].end)], ["2023-03-10", "2023-03-11"]);
  eq("KF4 dates", [iso(visits[3].start), iso(visits[3].end)], ["2023-04-07", "2023-04-20"]);
}
{
  const lahir = parseISODate("2023-01-15");
  const target = addMonths(lahir, 2);
  eq("imun target 2mo", iso(target), "2023-03-15");
  const selisih = diffDays(target, /* @__PURE__ */ new Date("2023-03-15T00:00:00"));
  eq("imun selisih 0", selisih, 0);
}
console.log(`
${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
