/* ==========================================================================
   Jalali (Shamsi / Solar Hijri) Calendar Utilities — Accurate Conversion
   Weeks always run Saturday (0) through Friday (6).
   ========================================================================== */
(function (global) {
  'use strict';

  const MONTHS_FA = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];

  // JS getDay(): 0=Sun,1=Mon,2=Tue,3=Wed,4=Thu,5=Fri,6=Sat
  // Persian week index: 0=شنبه(Sat),1=یکشنبه(Sun),...,6=جمعه(Fri)
  const WEEKDAYS_FA = [
    'شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'
  ];
  const WEEKDAYS_SHORT_FA = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

  const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function toPersianDigits(input) {
    if (input === null || input === undefined) return '';
    return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
  }

  function toEnglishDigits(input) {
    if (input === null || input === undefined) return '';
    return String(input).replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)));
  }

  function div(a, b) {
    return ~~(a / b);
  }

  // Standard jalaali-js algorithm (accurate across modern Iranian calendar)
  function gregorianToJalali(gy, gm, gd) {
    const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    const gy2 = gm > 2 ? gy + 1 : gy;
    let days = 355666 + 365 * gy + div(gy2 + 3, 4) - div(gy2 + 99, 100) + div(gy2 + 399, 400) + gd + g_d_m[gm - 1];
    let jy = -1595 + 33 * div(days, 12053);
    days %= 12053;
    jy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
      jy += div(days - 1, 365);
      days = (days - 1) % 365;
    }
    const jm = days < 186 ? 1 + div(days, 31) : 7 + div(days - 186, 30);
    const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    return { jy, jm, jd };
  }

  function jalaliToGregorian(jy, jm, jd) {
    jy += 1595;
    let days = -355668 + 365 * jy + div(jy, 33) * 8 + div((jy % 33) + 3, 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
    let gy = 400 * div(days, 146097);
    days %= 146097;
    if (days > 36524) {
      gy += 100 * div(--days, 36524);
      days %= 36524;
      if (days >= 365) days++;
    }
    gy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
      gy += div(days - 1, 365);
      days = (days - 1) % 365;
    }
    let gd = days + 1;
    const sal_a = [0, 31, (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm = 0;
    for (; gm < 13 && gd > sal_a[gm]; gm++) gd -= sal_a[gm];
    return { gy, gm, gd };
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toDateKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function fromDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0);
  }

  function addDays(dateKey, delta) {
    const d = fromDateKey(dateKey);
    d.setDate(d.getDate() + delta);
    return toDateKey(d);
  }

  function getTodayKey() {
    return toDateKey(new Date());
  }

  function getPersianWeekdayIndex(dateKey) {
    const jsDay = fromDateKey(dateKey).getDay(); // 0=Sun..6=Sat
    return (jsDay + 1) % 7; // 0=Sat..6=Fri
  }

  function getWeekStartKey(dateKey) {
    const idx = getPersianWeekdayIndex(dateKey);
    return addDays(dateKey, -idx);
  }

  function getWeekDates(refDateKey) {
    const start = getWeekStartKey(refDateKey);
    const out = [];
    for (let i = 0; i < 7; i++) {
      const key = addDays(start, i);
      const j = getJalali(key);
      out.push({
        dateKey: key,
        weekdayIndex: i,
        weekdayName: WEEKDAYS_FA[i],
        weekdayShort: WEEKDAYS_SHORT_FA[i],
        ...j
      });
    }
    return out;
  }

  function getJalali(dateKey) {
    const d = fromDateKey(dateKey);
    const { jy, jm, jd } = gregorianToJalali(d.getFullYear(), d.getMonth() + 1, d.getDate());
    return {
      jy,
      jm,
      jd,
      monthName: MONTHS_FA[jm - 1],
      shortLabel: `${toPersianDigits(jd)} ${MONTHS_FA[jm - 1]}`,
      fullLabel: `${WEEKDAYS_FA[getPersianWeekdayIndex(dateKey)]}، ${toPersianDigits(jd)} ${MONTHS_FA[jm - 1]} ${toPersianDigits(jy)}`,
      numeric: `${toPersianDigits(jy)}/${toPersianDigits(pad2(jm))}/${toPersianDigits(pad2(jd))}`
    };
  }

  function formatWeekRange(weekStartKey) {
    const first = getJalali(weekStartKey);
    const last = getJalali(addDays(weekStartKey, 6));
    if (first.jm === last.jm && first.jy === last.jy) {
      return `${toPersianDigits(first.jd)} تا ${toPersianDigits(last.jd)} ${first.monthName}`;
    }
    if (first.jy === last.jy) {
      return `${toPersianDigits(first.jd)} ${first.monthName} تا ${toPersianDigits(last.jd)} ${last.monthName}`;
    }
    return `${first.shortLabel} ${toPersianDigits(first.jy)} تا ${last.shortLabel} ${toPersianDigits(last.jy)}`;
  }

  function formatTimePersian(hhmm) {
    if (!hhmm) return '';
    return toPersianDigits(hhmm);
  }

  function timeToMinutes(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return null;
    const [h, m] = hhmm.split(':').map(Number);
    if (isNaN(h) || isNaN(m)) return null;
    return h * 60 + m;
  }

  function getNowHHMM() {
    const now = new Date();
    return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  }

  global.Jalali = {
    MONTHS_FA,
    WEEKDAYS_FA,
    WEEKDAYS_SHORT_FA,
    toPersianDigits,
    toEnglishDigits,
    gregorianToJalali,
    jalaliToGregorian,
    toDateKey,
    fromDateKey,
    addDays,
    getTodayKey,
    getPersianWeekdayIndex,
    getWeekStartKey,
    getWeekDates,
    getJalali,
    formatWeekRange,
    formatTimePersian,
    timeToMinutes,
    getNowHHMM,
    pad2
  };
})(window);
