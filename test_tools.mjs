import {
  parseISODate, toISODate, addDays, diffDays, hitungHPL, hitungPembuahan,
  rentangLahirNormal, hitungUsia, hitungIMT, kategoriIMT, targetKenaikanBB,
  beratIdealRange, addMonths, umurBulan, clampSiklus,
} from './src/lib/date.ts';
import { cycleStatus, cycleWindow, clampCycle } from './src/lib/cycle.ts';
import { nifasDay, nifasVisits, nifasEnd, lochiaPhase, nifasProgress, NIFAS_DAYS } from './src/lib/nifas.ts';

const iso = (d) => toISODate(d);
let pass = 0, fail = 0;
function eq(label, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass++; else { fail++; console.log('FAIL', label, 'got', got, 'want', want); }
}

// --- parseISODate ---
eq('parse ok', iso(parseISODate('2023-03-10')), '2023-03-10');
eq('parse invalid 2023-02-30', parseISODate('2023-02-30'), null);
eq('parse invalid 2023-02-29 (non leap)', parseISODate('2023-02-29'), null);
eq('parse leap 2024-02-29', iso(parseISODate('2024-02-29')), '2024-02-29');
eq('parse invalid 2023-13-01', parseISODate('2023-13-01'), null);
eq('parse invalid 2023-00-10', parseISODate('2023-00-10'), null);
eq('parse invalid 2023-01-00', parseISODate('2023-01-00'), null);
eq('parse invalid format', parseISODate('2023-1-5'), null);
eq('parse invalid text', parseISODate('hello'), null);
eq('parse invalid 2023-04-31', parseISODate('2023-04-31'), null);

// --- diffDays: no time-of-day / DST issues ---
eq('diffDays same day', diffDays(new Date('2023-03-10T00:00:00'), new Date('2023-03-10T23:59:59')), 0);
eq('diffDays +1', diffDays(new Date('2023-03-10T00:00:00'), new Date('2023-03-11T15:30:00')), 1);
eq('diffDays -1', diffDays(new Date('2023-03-11T00:00:00'), new Date('2023-03-10T00:00:00')), -1);
eq('diffDays +28', diffDays(new Date('2023-03-10T00:00:00'), new Date('2023-04-07T12:00:00')), 28);
eq('diffDays month', diffDays(new Date('2023-01-31T00:00:00'), new Date('2023-03-01T00:00:00')), 29);
eq('diffDays leap', diffDays(new Date('2024-02-28T00:00:00'), new Date('2024-03-01T00:00:00')), 2);
eq('diffDays round not floor', diffDays(new Date('2023-03-10T00:00:00'), new Date('2023-03-11T01:00:00')), 1);

// --- Naegele HPL: HPHT +1y -3mo +7d (+ siklus-28) ---
eq('HPL 2023-03-10', iso(hitungHPL(parseISODate('2023-03-10'))), '2023-12-17');
eq('HPL 2026-03-10', iso(hitungHPL(parseISODate('2026-03-10'))), '2026-12-17'); // matches kalender-kehamilan FAQ
eq('HPL 2023-01-28', iso(hitungHPL(parseISODate('2023-01-28'))), '2023-11-04');
eq('HPL 2023-01-31', iso(hitungHPL(parseISODate('2023-01-31'))), '2023-11-07');
eq('HPL 2023-02-28', iso(hitungHPL(parseISODate('2023-02-28'))), '2023-12-05');
eq('HPL 2024-02-29 leap', iso(hitungHPL(parseISODate('2024-02-29'))), '2024-12-05');
eq('HPL 2023-05-31', iso(hitungHPL(parseISODate('2023-05-31'))), '2024-03-07');
eq('HPL 2023-12-31', iso(hitungHPL(parseISODate('2023-12-31'))), '2024-10-07');
eq('HPL cycle30 (+2)', iso(hitungHPL(parseISODate('2023-03-10'), 30)), '2023-12-19');
eq('HPL cycle26 (-2)', iso(hitungHPL(parseISODate('2023-03-10'), 26)), '2023-12-15');
eq('HPL cycle28 default', iso(hitungHPL(parseISODate('2023-03-10'), 28)), iso(hitungHPL(parseISODate('2023-03-10'))));
// HPL ~ +280 days for cycle 28
eq('HPL +280 check', diffDays(parseISODate('2023-03-10'), hitungHPL(parseISODate('2023-03-10'))), 283); // 2023-03-10 +9mo +7d

// --- conception ovulation ---
eq('pembuahan 28', iso(hitungPembuahan(parseISODate('2023-03-10'))), '2023-03-24');
eq('pembuahan 30', iso(hitungPembuahan(parseISODate('2023-03-10'), 30)), '2023-03-26');

// --- rentang lahir normal 259..293 (+offset) ---
{
  const r = rentangLahirNormal(parseISODate('2023-03-10'));
  eq('rentang awal', iso(r.awal), '2023-11-24');
  eq('rentang akhir', iso(r.akhir), '2023-12-28');
}

// --- hitungUsia ---
{
  const u = hitungUsia(parseISODate('2023-03-10'), parseISODate('2023-03-10'));
  eq('usia day0', [u.totalHari, u.minggu, u.hari, u.trimester, u.progress], [0, 0, 0, 1, 0]);
}
{
  const u = hitungUsia(parseISODate('2023-03-10'), parseISODate('2023-03-17'));
  eq('usia week1', [u.totalHari, u.minggu, u.hari], [7, 1, 0]);
}
{
  const u = hitungUsia(parseISODate('2023-03-10'), parseISODate('2023-06-15')); // ~13w1d
  eq('usia trimester2', u.trimester, 2);
}
{
  const u = hitungUsia(parseISODate('2023-03-10'), parseISODate('2023-03-09')); // before LMP clamps 0
  eq('usia clamp0', [u.totalHari, u.minggu], [0, 0]);
}
{
  const u = hitungUsia(parseISODate('2023-03-10'), parseISODate('2023-11-16')); // +280
  eq('usia 40w', [u.minggu, u.hari, u.progress], [40, 0, 100]);
}

// --- BMI / IMT ---
eq('IMT 65kg/170cm', Math.round(hitungIMT(65, 170) * 1000) / 1000, Math.round(65 / 1.7 ** 2 * 1000) / 1000);
eq('IMT category normal', kategoriIMT(22), 'Normal');
eq('IMT 18.49 underweight', kategoriIMT(18.49), 'Berat kurang');
eq('IMT 18.5 normal boundary', kategoriIMT(18.5), 'Normal');
eq('IMT 24.9 normal', kategoriIMT(24.9), 'Normal');
eq('IMT 25 overweight', kategoriIMT(25), 'Berat lebih');
eq('IMT 29.9 overweight', kategoriIMT(29.9), 'Berat lebih');
eq('IMT 30 obese', kategoriIMT(30), 'Obesitas');
{
  const ideal = beratIdealRange(170);
  eq('ideal 170', [ideal.min, ideal.max], [53.5, 71.7]);
}
eq('target underweight', targetKenaikanBB(17).min, 12.5);
eq('target normal', targetKenaikanBB(22).min, 11.5);
eq('target overweight', targetKenaikanBB(27).min, 7);
eq('target obese', targetKenaikanBB(32).min, 5);

// --- clampSiklus ---
eq('clampSiklus', [clampSiklus(10), clampSiklus(99), clampSiklus(28), clampSiklus(NaN)], [21, 45, 28, 28]);

// --- addMonths safe end-of-month ---
eq('addMonths Jan31 +1', iso(addMonths(new Date('2023-01-31T00:00:00'), 1)), '2023-02-28');
eq('addMonths Jan31 +1 leap', iso(addMonths(new Date('2024-01-31T00:00:00'), 1)), '2024-02-29');
eq('addMonths May31 -3', iso(addMonths(new Date('2024-05-31T00:00:00'), -3)), '2024-02-29');
eq('addMonths Feb29 +1', iso(addMonths(new Date('2024-02-29T00:00:00'), 1)), '2024-03-29');
eq('addMonths +9', iso(addMonths(new Date('2023-03-10T00:00:00'), 9)), '2023-12-10');

// --- umurBulan ---
eq('umurBulan 12mo', umurBulan(new Date('2023-01-15T00:00:00'), new Date('2024-01-15T00:00:00')), 12);
eq('umurBulan not yet', umurBulan(new Date('2023-01-31T00:00:00'), new Date('2024-01-30T00:00:00')), 11);
eq('umurBulan same day', umurBulan(new Date('2023-01-15T00:00:00'), new Date('2023-01-15T00:00:00')), 0);

// --- cycle status ---
{
  const s = cycleStatus(new Date('2023-03-10T00:00:00'), 28, 5, new Date('2023-03-10T00:00:00'));
  eq('cycle day1', s.cycleDay, 1);
  eq('cycle phase menstrual', s.phase, 'menstrual');
  eq('next period', iso(s.nextStart), '2023-04-07');
  eq('ovulation', iso(s.ovulation), '2023-03-24');
  eq('fertile window', [iso(s.fertileStart), iso(s.fertileEnd)], ['2023-03-19', '2023-03-25']);
  eq('daysToNextPeriod', s.daysToNextPeriod, 28);
}
{
  const s = cycleStatus(new Date('2023-03-10T00:00:00'), 28, 5, new Date('2023-03-24T00:00:00'));
  eq('ovulation day phase', s.phase, 'ovulation');
  eq('ovulation date day14', iso(s.ovulation), '2023-03-24');
  eq('cycleDay14', s.cycleDay, 14);
  eq('daysToNextPeriod at ovulation', s.daysToNextPeriod, 14);
}
{
  // daysToNextPeriod correctness regardless of time-of-day
  const s = cycleStatus(new Date('2023-03-10T00:00:00'), 28, 5, new Date('2023-04-06T15:30:00'));
  eq('daysToNextPeriod day before (with time)', s.daysToNextPeriod, 1);
}
{
  const s = cycleStatus(new Date('2023-03-10T00:00:00'), 28, 5, new Date('2023-04-07T00:00:00'));
  eq('next period day', s.cycleDay, 1);
  eq('next start advanced', iso(s.nextStart), '2023-05-05');
  eq('daysToNextPeriod on next period', s.daysToNextPeriod, 28);
}
{
  const w = cycleWindow(new Date('2023-03-10T00:00:00'), 28, 1);
  eq('cycleWindow index1 start', iso(w.start), '2023-04-07');
  eq('cycleWindow index1 ovulation', iso(w.ovulation), '2023-04-21');
}
eq('clampCycle', [clampCycle(10), clampCycle(99), clampCycle(28)], [21, 45, 28]);

// --- nifas ---
{
  const birth = new Date('2023-03-10T00:00:00');
  eq('nifasDay day1', nifasDay(birth, new Date('2023-03-10T00:00:00')), 1);
  eq('nifasDay day2', nifasDay(birth, new Date('2023-03-11T00:00:00')), 2);
  eq('nifasDay day42', nifasDay(birth, new Date('2023-04-20T00:00:00')), 42);
  eq('nifasEnd', iso(nifasEnd(birth)), '2023-04-20'); // birth + 41 = day 42
  eq('nifasProgress', [nifasProgress(0), nifasProgress(21), nifasProgress(42), nifasProgress(99)], [0, 50, 100, 100]);
  eq('lochia rubra', lochiaPhase(1).key, 'rubra');
  eq('lochia sanguinolenta', lochiaPhase(5).key, 'sanguinolenta');
  eq('lochia serosa', lochiaPhase(10).key, 'serosa');
  eq('lochia alba', lochiaPhase(20).key, 'alba');
  eq('lochia selesai', lochiaPhase(50).key, 'selesai');
  eq('NIFAS_DAYS', NIFAS_DAYS, 42);
  const visits = nifasVisits(birth, new Date('2023-03-10T00:00:00'));
  eq('KF schedule days', visits.map(v => [v.key, v.startDay, v.endDay]), [['KF1',1,2],['KF2',3,7],['KF3',8,28],['KF4',29,42]]);
  eq('KF1 dates', [iso(visits[0].start), iso(visits[0].end)], ['2023-03-10', '2023-03-11']);
  eq('KF4 dates', [iso(visits[3].start), iso(visits[3].end)], ['2023-04-07', '2023-04-20']);
}

// --- immunization addMonths + diffDays (schedule) ---
{
  const lahir = parseISODate('2023-01-15');
  const target = addMonths(lahir, 2); // 2 months
  eq('imun target 2mo', iso(target), '2023-03-15');
  const selisih = diffDays(target, new Date('2023-03-15T00:00:00'));
  eq('imun selisih 0', selisih, 0);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

