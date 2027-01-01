/* ==========================================================================
   RoozNama SVG Charts — Crisp, offline-ready, animated & RTL-friendly
   ========================================================================== */
(function (global) {
  'use strict';

  function renderRingSVG(opts) {
    const {
      percent = 0,
      size = 68,
      stroke = 7,
      trackColor = 'rgba(255,255,255,0.22)',
      fillColor = '#FFFFFF',
      textColor = '#FFFFFF',
      subColor = 'rgba(255,255,255,0.85)',
      centerText = null,
      subText = null
    } = opts;
    const p = Math.max(0, Math.min(100, percent));
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (p / 100) * c;
    const label = centerText !== null ? centerText : `${global.Jalali.toPersianDigits(p)}٪`;
    const fontSize = size >= 110 ? size * 0.23 : size * 0.24;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${fillColor}" stroke-width="${stroke}"
          stroke-linecap="round"
          stroke-dasharray="${c.toFixed(2)}"
          stroke-dashoffset="${offset.toFixed(2)}"
          transform="rotate(-90 ${size / 2} ${size / 2})"
          style="transition: stroke-dashoffset 0.55s cubic-bezier(.22,1,.36,1);" />
        <text x="50%" y="${subText ? '46%' : '52%'}" text-anchor="middle" dominant-baseline="central"
          fill="${textColor}" font-weight="800" font-size="${fontSize}px" font-family="inherit">${label}</text>
        ${subText ? `<text x="50%" y="66%" text-anchor="middle" dominant-baseline="central"
          fill="${subColor}" font-weight="600" font-size="${Math.max(10, size * 0.11)}px" font-family="inherit">${subText}</text>` : ''}
      </svg>
    `;
  }

  function renderWeeklyBarChart(dailySeries, todayKey) {
    const J = global.Jalali;
    const maxVal = Math.max(3, ...dailySeries.map((d) => d.total));
    const w = 460;
    const h = 215;
    const padTop = 26;
    const padBottom = 42;
    const padSide = 14;
    const chartH = h - padTop - padBottom;
    const step = (w - padSide * 2) / 7;

    let bars = '';
    // Draw horizontal guide lines
    for (let i = 0; i <= 3; i++) {
      const y = padTop + (chartH / 3) * i;
      bars += `<line x1="${padSide}" y1="${y}" x2="${w - padSide}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 4" stroke-width="1"/>`;
    }

    dailySeries.forEach((d, idx) => {
      // RTL order: Saturday on the right (idx 0) -> Friday on the left (idx 6)
      const cx = w - padSide - step * idx - step / 2;
      const bw = 26;
      const totalH = (d.total / maxVal) * chartH;
      const doneH = (d.done / maxVal) * chartH;
      const yTotal = padTop + chartH - totalH;
      const yDone = padTop + chartH - doneH;
      const isToday = d.dateKey === todayKey;

      bars += `
        <g class="chart-bar-group" data-open-day="${d.dateKey}" style="cursor:pointer">
          <title>${d.weekdayName} ${d.shortLabel}: ${d.done} از ${d.total} کار انجام‌شده (${d.pct}%)</title>
          <rect x="${cx - bw / 2}" y="${padTop}" width="${bw}" height="${chartH}" rx="8" fill="transparent"/>
          ${d.total > 0 ? `<rect x="${cx - bw / 2}" y="${yTotal}" width="${bw}" height="${Math.max(6, totalH)}" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" stroke-width="1"/>` : `<rect x="${cx - bw / 2}" y="${padTop + chartH - 4}" width="${bw}" height="4" rx="2" fill="var(--border)"/>`}
          ${d.done > 0 ? `<rect x="${cx - bw / 2}" y="${yDone}" width="${bw}" height="${Math.max(6, doneH)}" rx="7" fill="${isToday ? 'var(--teal)' : 'var(--primary)'}"/>` : ''}
          ${d.total > 0 ? `<text x="${cx}" y="${Math.max(13, yTotal - 7)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${isToday ? 'var(--teal)' : 'var(--text-secondary)'}">${J.toPersianDigits(d.pct)}٪</text>` : ''}
          <text x="${cx}" y="${h - 22}" text-anchor="middle" font-size="11.5" font-weight="${isToday ? '800' : '600'}" fill="${isToday ? 'var(--teal)' : 'var(--text)'}">${d.weekdayShort}</text>
          <text x="${cx}" y="${h - 7}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${J.toPersianDigits(d.jd)}</text>
        </g>
      `;
    });

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;overflow:visible">
        ${bars}
      </svg>
      <div class="row-wrap" style="justify-content:center;margin-top:6px;font-size:0.75rem;color:var(--text-secondary)">
        <span class="row" style="gap:5px"><span style="width:10px;height:10px;border-radius:3px;background:var(--primary);display:inline-block"></span>انجام‌شده</span>
        <span class="row" style="gap:5px"><span style="width:10px;height:10px;border-radius:3px;background:var(--teal);display:inline-block"></span>امروز</span>
        <span class="row" style="gap:5px"><span style="width:10px;height:10px;border-radius:3px;background:var(--bg-subtle);border:1px solid var(--border);display:inline-block"></span>برنامه‌ریزی‌شده</span>
      </div>
    `;
  }

  function renderFocusBars(dailySeries, todayKey) {
    const J = global.Jalali;
    const maxMin = Math.max(30, ...dailySeries.map((d) => d.focusMin));
    const w = 460;
    const h = 150;
    const padTop = 22;
    const padBottom = 30;
    const padSide = 14;
    const chartH = h - padTop - padBottom;
    const step = (w - padSide * 2) / 7;

    let bars = '';
    dailySeries.forEach((d, idx) => {
      const cx = w - padSide - step * idx - step / 2;
      const bw = 20;
      const bh = (d.focusMin / maxMin) * chartH;
      const y = padTop + chartH - bh;
      const isToday = d.dateKey === todayKey;

      bars += `
        <g>
          ${d.focusMin > 0
            ? `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${Math.max(5, bh)}" rx="6" fill="${isToday ? 'var(--amber)' : 'var(--violet)'}" opacity="0.88"/>
               <text x="${cx}" y="${Math.max(12, y - 6)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-secondary)">${J.toPersianDigits(d.focusMin)}د</text>`
            : `<rect x="${cx - bw / 2}" y="${padTop + chartH - 3}" width="${bw}" height="3" rx="2" fill="var(--border)"/>`}
          <text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="11" font-weight="${isToday ? '800' : '600'}" fill="${isToday ? 'var(--amber)' : 'var(--text-muted)'}">${d.weekdayShort}</text>
        </g>
      `;
    });

    return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block">${bars}</svg>`;
  }

  function renderCategoryBars(categories) {
    const J = global.Jalali;
    if (!categories.length) {
      return `<div class="muted text-sm" style="text-align:center;padding:18px 0">هنوز کاری برای تحلیل دسته‌بندی‌ها ثبت نشده است.</div>`;
    }
    return categories.map((c) => {
      const pct = c.total ? Math.round((c.done / c.total) * 100) : 0;
      return `
        <div class="cat-bar-row">
          <div class="cat-bar-top">
            <span>${c.emoji} ${c.label}</span>
            <span class="muted">${J.toPersianDigits(c.done)} / ${J.toPersianDigits(c.total)} (${J.toPersianDigits(pct)}٪)</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width:${pct}%;background:${c.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  global.Charts = {
    renderRingSVG,
    renderWeeklyBarChart,
    renderFocusBars,
    renderCategoryBars
  };
})(window);
