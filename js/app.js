/* ==========================================================================
   RoozNama (روزنما) — Main UI Controller & Views
   ========================================================================== */
(function (global) {
  'use strict';

  const J = global.Jalali;
  const Store = global.Store;
  const Charts = global.Charts;
  const Notif = global.Notif;

  const ICONS = {
    today: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-6"/></svg>`,
    focus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.2.6.75 1 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`
  };

  // UI Navigation State
  let ui = {
    tab: 'daily',
    selectedDate: J.getTodayKey(),
    selectedWeekStart: J.getWeekStartKey(J.getTodayKey()),
    detailDate: J.getTodayKey(),
    dailyFilter: 'all',
    searchQuery: '',
    // Focus timer state
    pomoMinutes: 25,
    pomoRemaining: 25 * 60,
    pomoRunning: false,
    pomoMode: 'work', // 'work' | 'break'
    pomoTaskId: '',
    pomoInterval: null,
    // Breathing state
    breathActive: false,
    breathInterval: null,
    breathPhase: 0,
    // Install prompt
    deferredInstallPrompt: null
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  function applyTheme() {
    const theme = Store.getState().settings.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0E1117' : '#4338CA');
    const wrap = document.getElementById('themeIconWrap');
    if (wrap) wrap.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
  }

  function spawnConfetti() {
    const layer = document.getElementById('confettiLayer');
    if (!layer) return;
    const colors = ['#4338CA', '#0D9488', '#F59E0B', '#EC4899', '#10B981', '#8B5CF6'];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = `${15 + Math.random() * 70}%`;
      p.style.top = `${15 + Math.random() * 25}%`;
      p.style.background = colors[i % colors.length];
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      p.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function updateChrome() {
    const today = J.getTodayKey();
    const todayJalali = J.getJalali(today);
    const titles = {
      daily: ui.selectedDate === today ? 'کارهای امروز' : `کارهای ${J.getJalali(ui.selectedDate).shortLabel}`,
      weekly: 'کارهای هفتگی',
      planner: 'برنامه هفتگی',
      'day-detail': `زمان‌بندی ${J.WEEKDAYS_FA[J.getPersianWeekdayIndex(ui.detailDate)]}`,
      progress: 'نمودار پیشرفت',
      focus: 'تمرکز و یادآورها'
    };
    const topTitle = document.getElementById('topbarTitle');
    const topDate = document.getElementById('topbarDate');
    if (topTitle) topTitle.textContent = titles[ui.tab] || 'روزنما';
    if (topDate) {
      topDate.textContent = ui.tab === 'day-detail'
        ? J.getJalali(ui.detailDate).fullLabel
        : todayJalali.fullLabel;
    }

    // Active nav states
    const activeTabForNav = ui.tab === 'day-detail' ? 'planner' : ui.tab;
    document.querySelectorAll('.nav-item, .bnav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeTabForNav);
    });

    // Badges
    const dPending = Store.getTasksForDate(today).filter((t) => !t.completed).length;
    const wPending = Store.getWeeklyTasks(J.getWeekStartKey(today)).filter((t) => !t.completed).length;
    const sd = document.getElementById('sideDailyBadge');
    const sw = document.getElementById('sideWeeklyBadge');
    if (sd) sd.textContent = dPending ? J.toPersianDigits(dPending) : '';
    if (sw) sw.textContent = wPending ? J.toPersianDigits(wPending) : '';

    const streak = Store.getStreak();
    const sv = document.getElementById('sideStreakVal');
    if (sv) sv.textContent = `${J.toPersianDigits(streak)} روز`;

    // Notification permission dot
    const dot = document.getElementById('notifStatusDot');
    if (dot) {
      const perm = Notif.getPermission();
      dot.className = `notif-dot ${perm === 'granted' ? 'granted' : perm === 'denied' ? 'denied' : ''}`;
    }

    // Visible section
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const currentView = document.getElementById(`view-${ui.tab}`);
    if (currentView) currentView.classList.add('active');
  }

  function navigate(tab, updateHash = true) {
    ui.tab = tab;
    if (updateHash) {
      history.replaceState(null, '', `#${tab}`);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDayDetail(dateKey) {
    ui.detailDate = dateKey;
    ui.selectedWeekStart = J.getWeekStartKey(dateKey);
    ui.tab = 'day-detail';
    history.replaceState(null, '', `#day:${dateKey}`);
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // =========================================================================
  // Reusable Task Card Renderer
  // =========================================================================
  function renderTaskItem(task, opts = {}) {
    const cat = Store.CATEGORIES[task.category] || Store.CATEGORIES.work;
    const en = Store.ENERGY_LEVELS[task.energy] || Store.ENERGY_LEVELS.medium;
    const prio = Store.PRIORITIES[task.priority] || Store.PRIORITIES.medium;
    const showAssignDay = Boolean(opts.showAssignDay);
    const hasTime = task.startTime || task.endTime;

    return `
      <div class="task-item ${task.completed ? 'completed' : ''} ${task.isMIT ? 'mit' : ''} priority-${task.priority}" data-task-id="${task.id}">
        <button class="task-check" data-action="toggle" data-id="${task.id}" aria-label="علامت زدن انجام شد">
          ${ICONS.check}
        </button>
        <div class="task-body" data-action="edit" data-id="${task.id}">
          <div class="task-title">${esc(task.title)}</div>
          ${task.notes ? `<div class="task-notes">${esc(task.notes)}</div>` : ''}
          <div class="task-meta">
            ${task.isMIT ? `<span class="pill pill-amber">⭐ کلیدی</span>` : ''}
            <span class="pill ${cat.pill}">${cat.emoji} ${cat.label}</span>
            ${hasTime ? `<span class="pill pill-primary" style="direction:ltr">${J.toPersianDigits(task.startTime || '--:--')}${task.endTime ? ` - ${J.toPersianDigits(task.endTime)}` : ''}</span>` : ''}
            ${task.reminderTime ? `<span class="pill pill-violet">⏰ ${J.toPersianDigits(task.reminderTime)}</span>` : ''}
            ${task.isTwoMin ? `<span class="pill pill-teal">⚡ ۲ دقیقه‌ای</span>` : ''}
            ${task.priority === 'high' && !task.isMIT ? `<span class="pill ${prio.pill}">${prio.label}</span>` : ''}
            <span class="pill pill-muted">${en.emoji} ${en.short}</span>
          </div>
        </div>
        <div class="task-actions">
          ${showAssignDay ? `<button class="task-act-btn" data-action="assign-day" data-id="${task.id}" title="انتقال به یک روز هفته" style="color:var(--primary)">${ICONS.calendar}</button>` : ''}
          ${!task.completed && task.scope === 'day' ? `<button class="task-act-btn" data-action="focus-task" data-id="${task.id}" title="شروع تایمر تمرکز برای این کار" style="color:var(--teal)">${ICONS.play}</button>` : ''}
          <button class="task-act-btn ${task.isMIT ? 'starred' : ''}" data-action="toggle-mit" data-id="${task.id}" title="انتخاب به عنوان کار کلیدی (MIT)">
            ${task.isMIT ? ICONS.starFill : ICONS.star}
          </button>
          <button class="task-act-btn" data-action="delete" data-id="${task.id}" title="حذف کار">
            ${ICONS.trash}
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // View 1: Daily To-Do List (کارهای روزانه)
  // =========================================================================
  function renderDailyView() {
    const el = document.getElementById('view-daily');
    const today = J.getTodayKey();
    const sel = ui.selectedDate;
    const isToday = sel === today;
    const selJalali = J.getJalali(sel);
    const stats = Store.getDailyStats(sel);
    const weekDates = J.getWeekDates(sel);
    const allTasks = Store.getTasksForDate(sel);
    const unfinishedYesterday = isToday ? Store.getUnfinishedYesterday(today) : [];
    const tomorrowKey = J.addDays(today, 1);
    const tomorrowEmpty = Store.getTasksForDate(tomorrowKey).length === 0;
    const nowHour = new Date().getHours();
    const userName = Store.getState().settings.userName;

    const greetText = nowHour < 12 ? 'صبح بخیر' : nowHour < 17 ? 'ظهر بخیر' : nowHour < 21 ? 'عصر بخیر' : 'شب بخیر';
    const subMsg = stats.total === 0
      ? 'یک روز تازه و آرام — ۳ کار کلیدی امروزت را بنویس.'
      : stats.pct === 100
        ? 'تمام کارهای امروز انجام شد! به خودت افتخار کن 🎉'
        : `${J.toPersianDigits(stats.done)} از ${J.toPersianDigits(stats.total)} کار انجام شده است.`;

    // Filtering
    let filtered = allTasks.slice();
    if (ui.dailyFilter === 'mit') filtered = filtered.filter((t) => t.isMIT);
    else if (ui.dailyFilter === 'pending') filtered = filtered.filter((t) => !t.completed);
    else if (ui.dailyFilter === 'done') filtered = filtered.filter((t) => t.completed);
    else if (ui.dailyFilter === 'twomin') filtered = filtered.filter((t) => t.isTwoMin);
    else if (ui.dailyFilter === 'high-energy') filtered = filtered.filter((t) => t.energy === 'high');

    const q = ui.searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter((t) => t.title.toLowerCase().includes(q) || (t.notes || '').toLowerCase().includes(q));
    }

    const mitTasks = ui.dailyFilter === 'all' && !q ? filtered.filter((t) => t.isMIT && !t.completed) : [];
    const otherTasks = ui.dailyFilter === 'all' && !q ? filtered.filter((t) => !(t.isMIT && !t.completed)) : filtered;

    const refl = Store.getState().reflections[sel];
    const moodObj = refl && refl.mood ? Store.MOODS.find((m) => m.val === refl.mood) : null;

    el.innerHTML = `
      <div class="stack">
        <!-- Hero Progress Banner -->
        <div class="hero-card">
          <div class="hero-top">
            <div>
              <h2 class="hero-greeting">${isToday ? `${greetText}${userName ? `، ${esc(userName)}` : ''} 👋` : selJalali.fullLabel}</h2>
              <p class="hero-sub">${subMsg}</p>
            </div>
            <div class="hero-ring">
              ${Charts.renderRingSVG({ percent: stats.pct, size: 68, stroke: 7 })}
            </div>
          </div>
          <div class="hero-stats">
            <span class="hero-chip">⭐ کلیدی: ${J.toPersianDigits(stats.mitDone)}/${J.toPersianDigits(stats.mitTotal)}</span>
            <span class="hero-chip">🎯 تمرکز: ${J.toPersianDigits(stats.focusMin)} دقیقه</span>
            <span class="hero-chip">🔥 استریک: ${J.toPersianDigits(Store.getStreak())} روز</span>
            <button class="hero-chip" data-open-day="${sel}" style="cursor:pointer;border:1px solid rgba(255,255,255,0.35)">
              🕒 زمان‌بندی ساعتی این روز
            </button>
          </div>
        </div>

        <!-- Quick 7-Day Jalali Strip -->
        <div class="day-strip">
          ${weekDates.map((d) => {
            const list = Store.getTasksForDate(d.dateKey);
            const active = d.dateKey === sel;
            const isT = d.dateKey === today;
            return `
              <button class="day-pill ${active ? 'active' : ''} ${isT ? 'today' : ''}" data-select-date="${d.dateKey}">
                <span class="dp-name">${d.weekdayShort}</span>
                <span class="dp-num">${J.toPersianDigits(d.jd)}</span>
                <span class="dp-dots">
                  ${list.slice(0, 3).map((t) => `<span class="dp-dot ${t.completed ? 'done' : ''}"></span>`).join('')}
                </span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Rollover Banner (Unfinished from Yesterday) -->
        ${unfinishedYesterday.length > 0 ? `
          <div class="info-banner">
            <div class="text-sm">
              <strong>${J.toPersianDigits(unfinishedYesterday.length)} کار از دیروز باقی مانده است.</strong>
              <span class="muted"> بدون احساس گناه منتقلشان کن به امروز یا رهایشان کن.</span>
            </div>
            <button class="btn btn-amber btn-sm" id="btnRollover">انتقال همه به امروز</button>
          </div>
        ` : ''}

        <!-- Evening Nudge to Plan Tomorrow -->
        ${isToday && nowHour >= 20 && tomorrowEmpty ? `
          <div class="info-banner indigo">
            <div class="text-sm">
              <strong>🌙 برنامه فردا هنوز تنظیم نشده!</strong>
              <span class="muted"> ۳ دقیقه برنامه‌ریزی امشب = صبح آرام‌تر فردا.</span>
            </div>
            <button class="btn btn-primary btn-sm" data-open-day="${tomorrowKey}">تنظیم برنامه فردا</button>
          </div>
        ` : ''}

        <!-- Quick Add Form -->
        <form class="quick-add" id="dailyQuickAddForm">
          <input type="text" id="dailyQuickInput" placeholder="افزودن کار جدید برای ${isToday ? 'امروز' : selJalali.shortLabel}... (مثلاً: تماس با مدیر)" autocomplete="off" />
          <button type="button" class="icon-btn" id="btnDailyDetailedAdd" title="افزودن با ساعت و یادآور" style="width:36px;height:36px;border-radius:10px">
            ${ICONS.clock}
          </button>
          <button type="submit" class="btn btn-primary btn-sm">افزودن</button>
        </form>

        <!-- Filter Chips -->
        <div class="chips-scroll">
          ${[
            ['all', 'همه'],
            ['mit', '⭐ ۳ کار کلیدی'],
            ['pending', 'باقی‌مانده'],
            ['twomin', '⚡ ۲ دقیقه‌ای'],
            ['high-energy', 'پرانرژی'],
            ['done', 'انجام‌شده']
          ].map(([k, lbl]) => `
            <button class="chip-btn ${ui.dailyFilter === k ? 'active' : ''}" data-daily-filter="${k}">${lbl}</button>
          `).join('')}
        </div>

        <!-- MIT Highlight Box -->
        ${mitTasks.length > 0 ? `
          <div class="mit-box">
            <div class="section-header" style="margin-bottom:10px">
              <h3 class="section-title" style="color:var(--amber)">⭐ مهم‌ترین کارهای روز (MIT)</h3>
              <span class="section-sub">قانون ۳ اولویت اصلی</span>
            </div>
            <div class="task-list">
              ${mitTasks.map((t) => renderTaskItem(t)).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Tasks List -->
        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div class="empty-emoji">🌱</div>
            <h3 class="empty-title">فهرست ${isToday ? 'امروز' : selJalali.shortLabel} خالی است</h3>
            <p class="empty-sub">یک قدم کوچک بنویس یا از تب «کارهای هفتگی» یکی از کارها را به این روز منتقل کن.</p>
            <button class="btn btn-soft btn-sm" id="btnEmptyAddDaily">افزودن اولین کار</button>
          </div>
        ` : `
          ${otherTasks.length > 0 ? `
            <div>
              ${mitTasks.length > 0 ? `<div class="section-header" style="margin-bottom:8px"><h3 class="section-title">سایر کارها</h3><span class="section-sub">${J.toPersianDigits(otherTasks.length)} مورد</span></div>` : ''}
              <div class="task-list">
                ${otherTasks.map((t) => renderTaskItem(t)).join('')}
              </div>
            </div>
          ` : ''}
        `}

        <!-- Evening Reflection Mini Card (Psychology Feature) -->
        <div class="card card-compact row" style="justify-content:space-between;flex-wrap:wrap">
          <div>
            <div style="font-weight:700;font-size:0.92rem">
              ${moodObj ? `${moodObj.emoji} بازنگری امروز ثبت شد` : '🌙 بازنگری شبانه و خلق‌وخو'}
            </div>
            <div class="text-xs muted">
              ${refl && refl.win ? `دستاورد: «${esc(refl.win)}»` : 'یک دقیقه نوشتن دستاورد و شکرگزاری، بار ذهنی قبل از خواب را کم می‌کند.'}
            </div>
          </div>
          <button class="btn btn-outline btn-sm" id="btnOpenReflection">${moodObj ? 'ویرایش' : 'ثبت بازنگری'}</button>
        </div>
      </div>
    `;

    // Listeners
    el.querySelector('#dailyQuickAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = el.querySelector('#dailyQuickInput');
      const val = inp.value.trim();
      if (!val) return;
      Store.addTask({ title: val, scope: 'day', dateKey: sel });
      inp.value = '';
    });

    el.querySelector('#btnDailyDetailedAdd').addEventListener('click', () => {
      openTaskModal({ scope: 'day', dateKey: sel });
    });

    const emptyBtn = el.querySelector('#btnEmptyAddDaily');
    if (emptyBtn) emptyBtn.addEventListener('click', () => openTaskModal({ scope: 'day', dateKey: sel }));

    const rollBtn = el.querySelector('#btnRollover');
    if (rollBtn) {
      rollBtn.addEventListener('click', () => {
        const count = Store.rolloverYesterday(today);
        Notif.showToast('منتقل شد', `${J.toPersianDigits(count)} کار به فهرست امروز اضافه شد.`, 'success');
      });
    }

    el.querySelector('#btnOpenReflection').addEventListener('click', () => openReflectionModal(sel));

    el.querySelectorAll('[data-select-date]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.selectedDate = b.dataset.selectDate;
        ui.selectedWeekStart = J.getWeekStartKey(ui.selectedDate);
        render();
      });
    });

    el.querySelectorAll('[data-daily-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.dailyFilter = b.dataset.dailyFilter;
        renderDailyView();
      });
    });

    el.querySelectorAll('[data-open-day]').forEach((b) => {
      b.addEventListener('click', () => openDayDetail(b.dataset.openDay));
    });

    bindTaskActions(el);
  }

  // =========================================================================
  // View 2: Weekly To-Do List (کارهای هفتگی)
  // =========================================================================
  function renderWeeklyView() {
    const el = document.getElementById('view-weekly');
    const ws = ui.selectedWeekStart;
    const rangeLabel = J.formatWeekRange(ws);
    const jy = J.getJalali(ws).jy;
    const tasks = Store.getWeeklyTasks(ws);
    const done = tasks.filter((t) => t.completed).length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

    el.innerHTML = `
      <div class="stack">
        ${renderWeekNavigator(ws, rangeLabel, jy)}

        <div class="card card-compact">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div>
              <div style="font-weight:800;font-size:0.98rem">فهرست کلی کارهای هفته</div>
              <div class="text-xs muted">هر کار را هر زمان که خواستی با یک لمس به یک روز مشخص (شنبه تا جمعه) منتقل کن.</div>
            </div>
            <span class="pill pill-primary">${J.toPersianDigits(done)}/${J.toPersianDigits(tasks.length)} (${J.toPersianDigits(pct)}٪)</span>
          </div>
          <div class="day-progress-bar">
            <div class="day-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>

        <form class="quick-add" id="weeklyQuickAddForm">
          <input type="text" id="weeklyQuickInput" placeholder="یک کار یا هدف برای این هفته بنویس..." autocomplete="off" />
          <button type="button" class="icon-btn" id="btnWeeklyDetailedAdd" title="افزودن با جزئیات" style="width:36px;height:36px;border-radius:10px">
            ${ICONS.edit}
          </button>
          <button type="submit" class="btn btn-primary btn-sm">افزودن</button>
        </form>

        ${tasks.length === 0 ? `
          <div class="empty-state">
            <div class="empty-emoji">📝</div>
            <h3 class="empty-title">فهرست کارهای این هفته خالی است</h3>
            <p class="empty-sub">ایده‌ها و کارهایی را که این هفته می‌خواهی انجام دهی اینجا جمع کن و سپس روزشان را تعیین کن.</p>
          </div>
        ` : `
          <div class="task-list">
            ${tasks.map((t) => renderTaskItem(t, { showAssignDay: true })).join('')}
          </div>
        `}
      </div>
    `;

    bindWeekNavigator(el);
    el.querySelector('#weeklyQuickAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = el.querySelector('#weeklyQuickInput');
      if (!inp.value.trim()) return;
      Store.addTask({ title: inp.value.trim(), scope: 'weekly', weekKey: ws });
      inp.value = '';
    });
    el.querySelector('#btnWeeklyDetailedAdd').addEventListener('click', () => {
      openTaskModal({ scope: 'weekly', weekKey: ws });
    });
    bindTaskActions(el);
  }

  function renderWeekNavigator(ws, rangeLabel, jy) {
    const isCurrent = ws === J.getWeekStartKey(J.getTodayKey());
    return `
      <div class="week-nav">
        <button class="btn btn-outline btn-sm" data-week-shift="-7" title="هفته قبل">
          ${ICONS.arrowRight} <span>قبل</span>
        </button>
        <div class="week-nav-center">
          <div class="week-range-label">${rangeLabel}</div>
          <div class="week-year-label">
            سال ${J.toPersianDigits(jy)} • شنبه تا جمعه
            ${!isCurrent ? ` • <button class="text-xs" style="color:var(--primary);font-weight:700" data-week-today="1">بازگشت به هفته جاری</button>` : ''}
          </div>
        </div>
        <button class="btn btn-outline btn-sm" data-week-shift="7" title="هفته بعد">
          <span>بعد</span> ${ICONS.arrowLeft}
        </button>
      </div>
    `;
  }

  function bindWeekNavigator(root) {
    root.querySelectorAll('[data-week-shift]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.selectedWeekStart = J.addDays(ui.selectedWeekStart, Number(b.dataset.weekShift));
        render();
      });
    });
    const bt = root.querySelector('[data-week-today]');
    if (bt) {
      bt.addEventListener('click', () => {
        ui.selectedWeekStart = J.getWeekStartKey(J.getTodayKey());
        render();
      });
    }
  }

  // =========================================================================
  // View 3: Weekly Planner (شنبه تا جمعه — Shamsi Overview)
  // =========================================================================
  function renderPlannerView() {
    const el = document.getElementById('view-planner');
    const ws = ui.selectedWeekStart;
    const today = J.getTodayKey();
    const tomorrow = J.addDays(today, 1);
    const days = J.getWeekDates(ws);
    const weeklyStats = Store.getWeeklyStats(ws);

    el.innerHTML = `
      <div class="stack">
        ${renderWeekNavigator(ws, J.formatWeekRange(ws), J.getJalali(ws).jy)}

        <div class="info-banner teal">
          <div class="text-sm">
            <strong>راهنمای برنامه‌ریزی دو مرحله‌ای:</strong>
            ابتدا نام کارهای هر روز را سریع اضافه کن؛ سپس روی <strong>نام هر روز</strong> کلیک کن تا وارد صفحه زمان‌بندی ساعتی (از ساعت ... تا ساعت ...) شوی.
          </div>
          <span class="pill pill-teal">پیشرفت هفته: ${J.toPersianDigits(weeklyStats.pct)}٪</span>
        </div>

        <div class="week-grid">
          ${days.map((d) => {
            const list = Store.getTasksForDate(d.dateKey);
            const done = list.filter((t) => t.completed).length;
            const pct = list.length ? Math.round((done / list.length) * 100) : 0;
            const isT = d.dateKey === today;
            const isTm = d.dateKey === tomorrow;
            const isFri = d.weekdayIndex === 6;

            return `
              <article class="day-card ${isT ? 'is-today' : ''} ${isTm ? 'is-tomorrow' : ''} ${isFri ? 'is-friday' : ''}">
                <div class="day-card-head" data-open-day="${d.dateKey}">
                  <div>
                    <div class="day-card-name">
                      ${d.weekdayName}
                      ${isT ? `<span class="pill pill-teal">امروز</span>` : isTm ? `<span class="pill pill-primary">فردا</span>` : isFri ? `<span class="pill pill-violet">پایان هفته</span>` : ''}
                    </div>
                    <div class="day-card-date">${d.shortLabel} ${J.toPersianDigits(d.jy)}</div>
                  </div>
                  <button type="button" class="btn btn-soft btn-xs" data-open-day="${d.dateKey}">
                    زمان‌بندی ←
                  </button>
                </div>

                <div class="day-progress-bar">
                  <div class="day-progress-fill" style="width:${pct}%"></div>
                </div>

                <div class="day-mini-list">
                  ${list.length === 0
                    ? `<div class="muted text-xs" style="padding:8px 2px">هنوز کاری ثبت نشده است.</div>`
                    : list.slice(0, 5).map((t) => `
                        <div class="day-mini-task ${t.completed ? 'done' : ''}" data-open-day="${d.dateKey}" style="cursor:pointer">
                          <span class="day-mini-dot ${t.completed ? 'done' : t.isMIT ? 'mit' : ''}"></span>
                          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</span>
                          ${t.startTime ? `<span class="day-mini-time">${J.toPersianDigits(t.startTime)}${t.endTime ? `–${J.toPersianDigits(t.endTime)}` : ''}</span>` : ''}
                        </div>
                      `).join('')
                  }
                  ${list.length > 5 ? `<div class="text-xs muted" style="padding-right:4px">+ ${J.toPersianDigits(list.length - 5)} کار دیگر...</div>` : ''}
                </div>

                <form class="day-inline-add" data-day-add-form="${d.dateKey}">
                  <input type="text" placeholder="+ افزودن کار برای ${d.weekdayName}..." autocomplete="off" />
                  <button type="submit" class="btn btn-primary btn-xs">ثبت</button>
                </form>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindWeekNavigator(el);
    el.querySelectorAll('[data-open-day]').forEach((node) => {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        openDayDetail(node.dataset.openDay);
      });
    });

    el.querySelectorAll('[data-day-add-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = form.querySelector('input');
        const val = inp.value.trim();
        if (!val) return;
        Store.addTask({ title: val, scope: 'day', dateKey: form.dataset.dayAddForm });
        inp.value = '';
      });
    });
  }

  // =========================================================================
  // View 3b: Dedicated Day Schedule / Time-Blocking Page
  // =========================================================================
  function detectConflicts(tasks) {
    const timed = tasks
      .map((t) => ({
        id: t.id,
        s: J.timeToMinutes(t.startTime),
        e: J.timeToMinutes(t.endTime) ?? (J.timeToMinutes(t.startTime) !== null ? J.timeToMinutes(t.startTime) + 45 : null)
      }))
      .filter((x) => x.s !== null && x.e !== null && x.e > x.s);
    const conflicts = new Set();
    for (let i = 0; i < timed.length; i++) {
      for (let j = i + 1; j < timed.length; j++) {
        if (timed[i].s < timed[j].e && timed[j].s < timed[i].e) {
          conflicts.add(timed[i].id);
          conflicts.add(timed[j].id);
        }
      }
    }
    return conflicts;
  }

  function renderDayDetailView() {
    const el = document.getElementById('view-day-detail');
    const dateKey = ui.detailDate;
    const jDate = J.getJalali(dateKey);
    const tasks = Store.getTasksForDate(dateKey);
    const conflicts = detectConflicts(tasks);
    const prevKey = J.addDays(dateKey, -1);
    const nextKey = J.addDays(dateKey, 1);
    const isToday = dateKey === J.getTodayKey();
    const stats = Store.getDailyStats(dateKey);

    // Build visual timeline (05:00 to 24:00 => 19 hours * 60px = 1140px)
    const startHour = 5;
    let hoursHtml = '';
    for (let h = startHour; h <= 23; h++) {
      const top = (h - startHour) * 60;
      hoursHtml += `
        <div class="timeline-hour" style="top:${top}px">
          <span class="timeline-hour-label">${J.toPersianDigits(J.pad2(h))}:۰۰</span>
        </div>
      `;
    }

    let nowLineHtml = '';
    if (isToday) {
      const nowMin = J.timeToMinutes(J.getNowHHMM());
      if (nowMin >= startHour * 60 && nowMin <= 24 * 60) {
        nowLineHtml = `<div class="timeline-now-line" style="top:${nowMin - startHour * 60}px"></div>`;
      }
    }

    const blocksHtml = tasks
      .filter((t) => J.timeToMinutes(t.startTime) !== null)
      .map((t) => {
        const s = Math.max(startHour * 60, J.timeToMinutes(t.startTime));
        let e = J.timeToMinutes(t.endTime);
        if (e === null || e <= s) e = Math.min(24 * 60, s + 45);
        const top = s - startHour * 60;
        const height = Math.max(30, Math.min(24 * 60 - s, e - s));
        const isCompact = height <= 44;
        const hasConflict = conflicts.has(t.id);
        return `
          <div class="time-block ${isCompact ? 'compact' : ''} ${t.completed ? 'done' : ''} ${t.isMIT ? 'mit' : ''} ${hasConflict ? 'conflict' : ''}"
               style="top:${top}px;height:${height}px"
               data-action="edit" data-id="${t.id}">
            <div class="tb-title">${t.completed ? '✓ ' : ''}${hasConflict ? '⚠️ ' : ''}${esc(t.title)}</div>
            <div class="tb-time">${J.toPersianDigits(t.startTime)} – ${J.toPersianDigits(t.endTime || '')}</div>
          </div>
        `;
      }).join('');

    el.innerHTML = `
      <div class="stack">
        <div class="day-detail-header">
          <div class="row">
            <button class="btn btn-outline btn-sm" id="btnBackToPlanner">${ICONS.arrowRight} برنامه هفتگی</button>
            <button class="icon-btn" data-open-day="${prevKey}" title="روز قبل" style="width:36px;height:36px">${ICONS.arrowRight}</button>
            <button class="icon-btn" data-open-day="${nextKey}" title="روز بعد" style="width:36px;height:36px">${ICONS.arrowLeft}</button>
          </div>
          <div class="row-wrap">
            <span class="pill ${tasks.length ? 'pill-green' : 'pill-amber'}">
              ${tasks.length ? `✓ ${J.toPersianDigits(stats.done)}/${J.toPersianDigits(stats.total)} انجام‌شده` : 'هنوز خالی است'}
            </span>
            ${tasks.length ? `<span class="pill pill-primary">🕒 ${J.toPersianDigits(tasks.filter((t) => J.timeToMinutes(t.startTime) !== null).length)}/${J.toPersianDigits(stats.total)} زمان‌بندی‌شده</span>` : ''}
            <button class="btn btn-teal btn-sm" id="btnExportDayICS">${ICONS.download} خروجی تقویم گوشی</button>
          </div>
        </div>

        ${conflicts.size > 0 ? `
          <div class="info-banner" style="background:var(--coral-soft);border-color:rgba(225,29,72,0.3)">
            <div class="text-sm"><strong>⚠️ تداخل زمانی شناسایی شد!</strong> دو یا چند کار در این روز همپوشانی زمانی دارند؛ لطفاً ساعت‌ها را تنظیم کن.</div>
          </div>
        ` : ''}

        <div class="day-detail-grid">
          <!-- Column 1: Inline Time Slot Assignment for Every Task -->
          <div class="card stack">
            <div class="section-header" style="margin-bottom:2px">
              <h3 class="section-title">🕒 تعیین بازه زمانی کارهای ${jDate.shortLabel}</h3>
              <span class="section-sub">${J.toPersianDigits(tasks.length)} کار</span>
            </div>

            <form class="quick-add" id="dayDetailQuickAdd">
              <input type="text" id="dayDetailQuickInput" placeholder="افزودن کار جدید به این روز..." autocomplete="off" />
              <button type="submit" class="btn btn-primary btn-sm">افزودن</button>
            </form>

            ${tasks.length === 0 ? `
              <div class="empty-state">
                <div class="empty-emoji">🗓️</div>
                <h3 class="empty-title">برای این روز هنوز کاری ثبت نشده</h3>
                <p class="empty-sub">نام کارهایت را بالا بنویس تا برایشان ساعت شروع، پایان و یادآور تعیین کنی.</p>
              </div>
            ` : tasks.map((t) => `
              <div class="slot-editor" data-slot-id="${t.id}">
                <div class="slot-editor-title">
                  <div class="row" style="gap:8px;min-width:0">
                    <button class="task-check" data-action="toggle" data-id="${t.id}" style="width:22px;height:22px;${t.completed ? 'background:var(--teal);border-color:var(--teal);color:#fff' : ''}">
                      ${ICONS.check}
                    </button>
                    <span style="${t.completed ? 'text-decoration:line-through;color:var(--text-muted)' : ''}">${t.isMIT ? '⭐ ' : ''}${esc(t.title)}</span>
                  </div>
                  <div class="row" style="gap:2px;flex-shrink:0">
                    <button class="task-act-btn" data-action="edit" data-id="${t.id}" title="ویرایش کامل">${ICONS.edit}</button>
                    <button class="task-act-btn" data-action="delete" data-id="${t.id}" title="حذف">${ICONS.trash}</button>
                  </div>
                </div>
                <div class="slot-time-row">
                  <div>
                    <label class="field-label">از ساعت</label>
                    <input type="time" class="field-input slot-start" value="${t.startTime || ''}" />
                  </div>
                  <div>
                    <label class="field-label">تا ساعت</label>
                    <input type="time" class="field-input slot-end" value="${t.endTime || ''}" />
                  </div>
                  <button type="button" class="btn btn-primary btn-sm" data-save-slot="${t.id}" style="height:41px">ذخیره</button>
                </div>
                <div class="row-wrap" style="justify-content:space-between">
                  <div class="row" style="gap:6px">
                    <label class="text-xs muted" style="white-space:nowrap">⏰ یادآور:</label>
                    <input type="time" class="slot-rem" value="${t.reminderTime || ''}" style="padding:4px 8px;font-size:0.8rem" />
                  </div>
                  <div class="row" style="gap:4px">
                    <button type="button" class="btn btn-outline btn-xs" data-preset="09:00-10:30" data-id="${t.id}">صبح ۹–۱۰:۳۰</button>
                    <button type="button" class="btn btn-outline btn-xs" data-preset="14:00-15:00" data-id="${t.id}">بعدازظهر</button>
                    <button type="button" class="btn btn-outline btn-xs" data-preset="20:00-21:00" data-id="${t.id}">شب ۲۰–۲۱</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Column 2: Visual Hourly Timeline -->
          <div class="timeline-wrap">
            <div class="section-header" style="margin-bottom:12px">
              <h3 class="section-title">جدول زمانی روز (${J.WEEKDAYS_FA[J.getPersianWeekdayIndex(dateKey)]})</h3>
              <span class="section-sub">۰۵:۰۰ تا ۲۴:۰۰</span>
            </div>
            <div class="timeline-grid">
              ${hoursHtml}
              ${nowLineHtml}
              ${blocksHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelector('#btnBackToPlanner').addEventListener('click', () => navigate('planner'));
    el.querySelector('#btnExportDayICS').addEventListener('click', () => Notif.exportDayToICS(dateKey));

    el.querySelectorAll('[data-open-day]').forEach((b) => {
      b.addEventListener('click', () => openDayDetail(b.dataset.openDay));
    });

    el.querySelector('#dayDetailQuickAdd').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = el.querySelector('#dayDetailQuickInput');
      if (!inp.value.trim()) return;
      Store.addTask({ title: inp.value.trim(), scope: 'day', dateKey });
      inp.value = '';
    });

    el.querySelectorAll('[data-save-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saveSlot;
        const box = el.querySelector(`[data-slot-id="${id}"]`);
        const startTime = box.querySelector('.slot-start').value;
        const endTime = box.querySelector('.slot-end').value;
        const reminderTime = box.querySelector('.slot-rem').value;
        if (startTime && endTime && J.timeToMinutes(endTime) <= J.timeToMinutes(startTime)) {
          Notif.showToast('بازه زمانی نامعتبر', 'ساعت پایان باید بعد از ساعت شروع باشد.', 'reminder');
          return;
        }
        Store.updateTask(id, { startTime, endTime, reminderTime });
        Notif.showToast('زمان ذخیره شد', reminderTime ? `یادآور در ساعت ${J.toPersianDigits(reminderTime)} فعال است.` : 'بازه زمانی در جدول ثبت شد.', 'success');
      });
    });

    el.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [s, e] = btn.dataset.preset.split('-');
        const id = btn.dataset.id;
        Store.updateTask(id, { startTime: s, endTime: e });
      });
    });

    bindTaskActions(el);
  }

  // =========================================================================
  // View 4: Progress & Analytics (نمودار پیشرفت)
  // =========================================================================
  function renderProgressView() {
    const el = document.getElementById('view-progress');
    const today = J.getTodayKey();
    const ws = ui.selectedWeekStart;
    const todayStats = Store.getDailyStats(today);
    const weeklyStats = Store.getWeeklyStats(ws);
    const streak = Store.getStreak();
    const insight = Store.getPsychInsight(todayStats, weeklyStats);

    el.innerHTML = `
      <div class="stack">
        ${renderWeekNavigator(ws, J.formatWeekRange(ws), J.getJalali(ws).jy)}

        <!-- Top KPI Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-label">پیشرفت امروز</span>
            <span class="stat-val" style="color:var(--teal)">${J.toPersianDigits(todayStats.pct)}٪</span>
            <span class="stat-sub">${J.toPersianDigits(todayStats.done)} از ${J.toPersianDigits(todayStats.total)} کار</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">پیشرفت این هفته</span>
            <span class="stat-val" style="color:var(--primary)">${J.toPersianDigits(weeklyStats.pct)}٪</span>
            <span class="stat-sub">${J.toPersianDigits(weeklyStats.done)} از ${J.toPersianDigits(weeklyStats.total)} کار</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">تمرکز عمیق هفته</span>
            <span class="stat-val" style="color:var(--violet)">${J.toPersianDigits(weeklyStats.focusMin)}<small style="font-size:0.8rem"> دق</small></span>
            <span class="stat-sub">ثبت‌شده با تایمر</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">استریک پیاپی</span>
            <span class="stat-val" style="color:var(--amber)">🔥 ${J.toPersianDigits(streak)}</span>
            <span class="stat-sub">روز فعال متوالی</span>
          </div>
        </div>

        <!-- Daily Ring + Weekly Bar Chart -->
        <div class="charts-grid">
          <div class="card">
            <div class="section-header">
              <h3 class="section-title">پیشرفت امروز</h3>
              <span class="pill pill-teal">${J.getJalali(today).shortLabel}</span>
            </div>
            <div class="donut-wrap">
              ${Charts.renderRingSVG({
                percent: todayStats.pct,
                size: 164,
                stroke: 14,
                trackColor: 'var(--bg-subtle)',
                fillColor: 'var(--teal)',
                textColor: 'var(--text)',
                subColor: 'var(--text-secondary)',
                subText: `${J.toPersianDigits(todayStats.done)} از ${J.toPersianDigits(todayStats.total)} کار`
              })}
            </div>
            <div class="row-wrap" style="justify-content:center;margin-top:8px">
              <span class="pill pill-amber">⭐ کلیدی: ${J.toPersianDigits(todayStats.mitDone)}/${J.toPersianDigits(todayStats.mitTotal)}</span>
              <span class="pill pill-muted">🎯 ${J.toPersianDigits(todayStats.focusMin)} دقیقه تمرکز</span>
            </div>
          </div>

          <div class="card">
            <div class="section-header">
              <h3 class="section-title">نمودار کارهای هفتگی (شنبه تا جمعه)</h3>
              <span class="section-sub">کلیک روی ستون = باز کردن روز</span>
            </div>
            ${Charts.renderWeeklyBarChart(weeklyStats.dailySeries, today)}
          </div>
        </div>

        <!-- Category Breakdown + Weekly Focus -->
        <div class="charts-grid">
          <div class="card">
            <div class="section-header">
              <h3 class="section-title">تفکیک بر اساس حوزه زندگی</h3>
            </div>
            ${Charts.renderCategoryBars(weeklyStats.categories)}
          </div>

          <div class="card">
            <div class="section-header">
              <h3 class="section-title">دقایق تمرکز عمیق در هفته</h3>
            </div>
            ${Charts.renderFocusBars(weeklyStats.dailySeries, today)}
            <div style="margin-top:14px">
              <div class="section-title" style="font-size:0.88rem;margin-bottom:8px">روند خلق‌وخوی هفته</div>
              <div class="mood-strip">
                ${weeklyStats.dailySeries.map((d) => {
                  const m = Store.MOODS.find((x) => x.val === d.mood);
                  return `
                    <div class="mood-cell">
                      <span class="mood-emoji">${m ? m.emoji : '·'}</span>
                      <span class="mood-day">${d.weekdayShort}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Dynamic Psychological Insight -->
        <div class="card" style="background:linear-gradient(135deg,var(--primary-soft),var(--teal-soft));border-color:var(--primary-border)">
          <div class="row" style="align-items:flex-start;gap:12px">
            <span style="font-size:1.7rem">🧠</span>
            <div>
              <div style="font-weight:800;font-size:0.98rem;margin-bottom:3px">${insight.title}</div>
              <div class="text-sm" style="color:var(--text-secondary)">${insight.text}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    bindWeekNavigator(el);
    el.querySelectorAll('[data-open-day]').forEach((g) => {
      g.addEventListener('click', () => openDayDetail(g.dataset.openDay));
    });
  }

  // =========================================================================
  // View 5: Focus Timer (Pomodoro), Breathing & Smart Reminders Center
  // =========================================================================
  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${J.toPersianDigits(J.pad2(m))}:${J.toPersianDigits(J.pad2(s))}`;
  }

  function renderFocusView() {
    const el = document.getElementById('view-focus');
    const state = Store.getState();
    const s = state.settings;
    const today = J.getTodayKey();
    const todayTasks = Store.getTasksForDate(today).filter((t) => !t.completed);
    const totalSec = ui.pomoMode === 'work' ? ui.pomoMinutes * 60 : 5 * 60;
    const pct = totalSec ? Math.round(((totalSec - ui.pomoRemaining) / totalSec) * 100) : 0;
    const perm = Notif.getPermission();

    const permLabel =
      perm === 'granted' ? { cls: 'pill-green', txt: 'فعال و آماده' } :
      perm === 'denied' ? { cls: 'pill-coral', txt: 'مسدود در مرورگر' } :
      perm === 'unsupported' ? { cls: 'pill-muted', txt: 'پشتیبانی نمی‌شود' } :
      { cls: 'pill-amber', txt: 'نیازمند اجازه شما' };

    const upcomingReminders = state.tasks
      .filter((t) => !t.completed && t.scope === 'day' && t.reminderTime && t.dateKey >= today)
      .sort((a, b) => (a.dateKey + a.reminderTime).localeCompare(b.dateKey + b.reminderTime))
      .slice(0, 6);

    el.innerHTML = `
      <div class="stack">
        <div class="focus-grid">
          <!-- Pomodoro Timer -->
          <div class="card timer-card">
            <div class="row-wrap" style="justify-content:center">
              <button class="chip-btn ${ui.pomoMinutes === 25 && ui.pomoMode === 'work' ? 'active' : ''}" data-pomo-preset="25">۲۵ دقیقه</button>
              <button class="chip-btn ${ui.pomoMinutes === 50 && ui.pomoMode === 'work' ? 'active' : ''}" data-pomo-preset="50">۵۰ دقیقه</button>
              <button class="chip-btn ${ui.pomoMinutes === 15 && ui.pomoMode === 'work' ? 'active' : ''}" data-pomo-preset="15">۱۵ دقیقه</button>
              <button class="chip-btn ${ui.pomoMode === 'break' ? 'active' : ''}" data-pomo-break="1">استراحت ۵د</button>
            </div>

            <div class="timer-ring-wrap">
              ${Charts.renderRingSVG({
                percent: pct,
                size: 204,
                stroke: 12,
                trackColor: 'var(--bg-subtle)',
                fillColor: ui.pomoMode === 'work' ? 'var(--primary)' : 'var(--teal)',
                centerText: '',
                subText: ''
              })}
              <div class="timer-time" id="pomoTimeDisplay">${formatMMSS(ui.pomoRemaining)}</div>
              <div class="timer-mode-lbl">${ui.pomoMode === 'work' ? 'جلسه تمرکز عمیق' : 'استراحت کوتاه'}</div>
            </div>

            <div style="width:100%;max-width:320px">
              <select id="pomoTaskSelect" class="field-input">
                <option value="">تمرکز آزاد (بدون اتصال به کار مشخص)</option>
                ${todayTasks.map((t) => `<option value="${t.id}" ${ui.pomoTaskId === t.id ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}
              </select>
            </div>

            <div class="row">
              <button class="btn btn-primary" id="btnPomoToggle" style="min-width:128px">
                ${ui.pomoRunning ? 'توقف موقت' : 'شروع تمرکز'}
              </button>
              <button class="btn btn-outline" id="btnPomoReset">شروع مجدد</button>
            </div>
          </div>

          <!-- Box Breathing Reset (Psychology) -->
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;text-align:center;gap:12px">
            <div>
              <h3 class="section-title" style="justify-content:center">🌬️ تنفس آرام ۴-۴-۴-۴</h3>
              <p class="text-xs muted" style="margin:6px 0 0">تکنیک علمی کاهش استرس و بازگردانی تمرکز مغز بین کارها</p>
            </div>
            <div style="padding:18px 0">
              <div class="breath-circle" id="breathCircle">${ui.breathActive ? 'دم...' : 'آماده'}</div>
            </div>
            <div>
              <div class="text-sm" id="breathCue" style="font-weight:700;margin-bottom:10px;min-height:22px">
                ${ui.breathActive ? 'آرام نفس بکش' : '۴ ثانیه دم • ۴ ثانیه نگه‌داشتن • ۴ ثانیه بازدم • ۴ ثانیه مکث'}
              </div>
              <button class="btn ${ui.breathActive ? 'btn-danger' : 'btn-teal'} btn-sm" id="btnBreathToggle">
                ${ui.breathActive ? 'پایان تمرین تنفس' : 'شروع تمرین تنفس'}
              </button>
            </div>
          </div>
        </div>

        <!-- Smart Reminders Control Panel -->
        <div class="card stack">
          <div class="section-header" style="margin-bottom:2px;flex-wrap:wrap">
            <div>
              <h3 class="section-title">🔔 یادآورهای هوشمند روزانه</h3>
              <div class="text-xs muted">پیام صبحگاهی ۷:۰۰ صبح، بررسی شبانه ۱۱:۰۰ شب و یادآورهای اختصاصی هر کار</div>
            </div>
            <span class="pill ${permLabel.cls}">${permLabel.txt}</span>
          </div>

          ${perm !== 'granted' ? `
            <div class="info-banner indigo">
              <div class="text-sm">برای دریافت اعلان‌های گوشی و مرورگر، دکمه فعال‌سازی را بزن.</div>
              <button class="btn btn-primary btn-sm" id="btnReqNotif">فعال‌سازی اعلان‌ها</button>
            </div>
          ` : ''}

          <div class="toggle-row">
            <div>
              <div style="font-weight:700;font-size:0.9rem">🌅 پیام صبحگاهی کارهای امروز</div>
              <div class="text-xs muted">هر روز یادآوری می‌کند چه کارهایی در پیش داری</div>
            </div>
            <div class="row">
              <input type="time" id="inpMorningTime" value="${s.morningTime || '07:00'}" style="padding:5px 8px;font-size:0.85rem" />
              <label class="switch">
                <input type="checkbox" id="chkMorning" ${s.morningEnabled ? 'checked' : ''} />
                <span class="switch-slider"></span>
              </label>
            </div>
          </div>

          <div class="toggle-row">
            <div>
              <div style="font-weight:700;font-size:0.9rem">🌙 بررسی شبانه برنامه فردا</div>
              <div class="text-xs muted">اگر برنامه فردا تنظیم نشده باشد، یادآوری می‌کند بچینی</div>
            </div>
            <div class="row">
              <input type="time" id="inpEveningTime" value="${s.eveningTime || '23:00'}" style="padding:5px 8px;font-size:0.85rem" />
              <label class="switch">
                <input type="checkbox" id="chkEvening" ${s.eveningEnabled ? 'checked' : ''} />
                <span class="switch-slider"></span>
              </label>
            </div>
          </div>

          <div class="row-wrap">
            <button class="btn btn-amber btn-sm" id="btnTestMorning">تست پیام ۷ صبح</button>
            <button class="btn btn-soft btn-sm" id="btnTestEvening">تست پیام ۱۱ شب</button>
            <button class="btn btn-outline btn-sm" id="btnTestTask">تست یادآور کار</button>
            <button class="btn btn-teal btn-sm" id="btnExportTodayICS">${ICONS.download} افزودن امروز به تقویم گوشی</button>
          </div>

          <div class="info-banner teal">
            <div class="text-xs">
              <strong>نکته مهم موبایل:</strong> وقتی برنامه روی گوشی باز یا در پس‌زمینه باشد اعلان‌ها خودکار ارسال می‌شوند. برای زنگ یادآور صددرصد سیستمی حتی وقتی مرورگر کاملاً بسته است، از دکمه <strong>«افزودن به تقویم گوشی (.ics)»</strong> استفاده کن.
            </div>
          </div>

          ${upcomingReminders.length > 0 ? `
            <div>
              <div style="font-weight:700;font-size:0.88rem;margin-bottom:8px">یادآورهای پیش‌رو</div>
              <div class="task-list">
                ${upcomingReminders.map((t) => `
                  <div class="day-mini-task" style="justify-content:space-between;padding:10px 12px">
                    <span><strong>⏰ ${J.toPersianDigits(t.reminderTime)}</strong> — ${esc(t.title)}</span>
                    <span class="text-xs muted">${t.dateKey === today ? 'امروز' : J.getJalali(t.dateKey).shortLabel}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // Pomodoro bindings
    el.querySelectorAll('[data-pomo-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        stopPomoTimer();
        ui.pomoMode = 'work';
        ui.pomoMinutes = Number(b.dataset.pomoPreset);
        ui.pomoRemaining = ui.pomoMinutes * 60;
        renderFocusView();
      });
    });

    el.querySelector('[data-pomo-break]').addEventListener('click', () => {
      stopPomoTimer();
      ui.pomoMode = 'break';
      ui.pomoRemaining = 5 * 60;
      renderFocusView();
    });

    el.querySelector('#pomoTaskSelect').addEventListener('change', (e) => {
      ui.pomoTaskId = e.target.value;
    });

    el.querySelector('#btnPomoToggle').addEventListener('click', () => {
      if (ui.pomoRunning) {
        stopPomoTimer();
      } else {
        startPomoTimer();
      }
      renderFocusView();
    });

    el.querySelector('#btnPomoReset').addEventListener('click', () => {
      stopPomoTimer();
      ui.pomoRemaining = (ui.pomoMode === 'work' ? ui.pomoMinutes : 5) * 60;
      renderFocusView();
    });

    // Breathing binding
    el.querySelector('#btnBreathToggle').addEventListener('click', () => {
      toggleBreathing();
      renderFocusView();
    });

    // Reminder settings bindings
    const reqBtn = el.querySelector('#btnReqNotif');
    if (reqBtn) {
      reqBtn.addEventListener('click', async () => {
        const res = await Notif.requestPermission();
        if (res === 'granted') {
          Notif.showToast('اعلان‌ها فعال شد! 🎉', 'از این پس یادآورهای روزنما روی گوشی شما نمایش داده می‌شوند.', 'success');
        } else if (res === 'denied') {
          Notif.showToast('اجازه رد شد', 'می‌توانید از تنظیمات مرورگر اجازه اعلان را فعال کنید.', 'reminder');
        }
        updateChrome();
        renderFocusView();
      });
    }

    el.querySelector('#chkMorning').addEventListener('change', (e) => Store.updateSettings({ morningEnabled: e.target.checked }, false));
    el.querySelector('#inpMorningTime').addEventListener('change', (e) => Store.updateSettings({ morningTime: e.target.value, lastMorningDate: '' }, false));
    el.querySelector('#chkEvening').addEventListener('change', (e) => Store.updateSettings({ eveningEnabled: e.target.checked }, false));
    el.querySelector('#inpEveningTime').addEventListener('change', (e) => Store.updateSettings({ eveningTime: e.target.value, lastEveningDate: '' }, false));

    el.querySelector('#btnTestMorning').addEventListener('click', () => Notif.triggerMorningTest());
    el.querySelector('#btnTestEvening').addEventListener('click', () => Notif.triggerEveningTest());
    el.querySelector('#btnTestTask').addEventListener('click', () => Notif.triggerTaskReminderTest());
    el.querySelector('#btnExportTodayICS').addEventListener('click', () => Notif.exportDayToICS(today));
  }

  function startPomoTimer() {
    if (ui.pomoInterval) clearInterval(ui.pomoInterval);
    ui.pomoRunning = true;
    ui.pomoInterval = setInterval(() => {
      if (ui.pomoRemaining > 0) {
        ui.pomoRemaining -= 1;
        const disp = document.getElementById('pomoTimeDisplay');
        if (disp) disp.textContent = formatMMSS(ui.pomoRemaining);
        const totalSec = ui.pomoMode === 'work' ? ui.pomoMinutes * 60 : 5 * 60;
        const ringWrap = document.querySelector('.timer-ring-wrap');
        if (ringWrap && totalSec > 0) {
          const arc = ringWrap.querySelectorAll('circle')[1];
          if (arc) {
            const c = parseFloat(arc.getAttribute('stroke-dasharray')) || 0;
            const p = (totalSec - ui.pomoRemaining) / totalSec;
            arc.setAttribute('stroke-dashoffset', (c - p * c).toFixed(2));
          }
        }
      } else {
        stopPomoTimer();
        if (ui.pomoMode === 'work') {
          Store.addFocusSession(ui.pomoMinutes, ui.pomoTaskId);
          spawnConfetti();
          Notif.fireNotification(
            'آفرین! جلسه تمرکز تمام شد 🎉',
            `${J.toPersianDigits(ui.pomoMinutes)} دقیقه کار عمیق ثبت شد. حالا ۵ دقیقه استراحت کن.`,
            'success',
            '#focus'
          );
          ui.pomoMode = 'break';
          ui.pomoRemaining = 5 * 60;
        } else {
          Notif.fireNotification('استراحت تمام شد', 'آماده یک جلسه تمرکز تازه هستی؟', 'reminder', '#focus');
          ui.pomoMode = 'work';
          ui.pomoRemaining = ui.pomoMinutes * 60;
        }
        if (ui.tab === 'focus') renderFocusView();
      }
    }, 1000);
  }

  function stopPomoTimer() {
    ui.pomoRunning = false;
    if (ui.pomoInterval) {
      clearInterval(ui.pomoInterval);
      ui.pomoInterval = null;
    }
  }

  function toggleBreathing() {
    if (ui.breathActive) {
      ui.breathActive = false;
      if (ui.breathInterval) clearInterval(ui.breathInterval);
      ui.breathInterval = null;
      return;
    }
    ui.breathActive = true;
    ui.breathPhase = 0;
    const cues = [
      { cls: 'inhale', txt: 'دم آرام...', label: 'دم' },
      { cls: 'hold', txt: 'نفس را نگه دار...', label: 'مکث' },
      { cls: 'exhale', txt: 'بازدم آرام...', label: 'بازدم' },
      { cls: 'exhale', txt: 'آرامش و مکث...', label: 'مکث' }
    ];
    const apply = () => {
      const c = document.getElementById('breathCircle');
      const cueEl = document.getElementById('breathCue');
      const cur = cues[ui.breathPhase % 4];
      if (c) {
        c.className = `breath-circle ${cur.cls}`;
        c.textContent = cur.label;
      }
      if (cueEl) cueEl.textContent = cur.txt;
      ui.breathPhase++;
    };
    setTimeout(apply, 60);
    ui.breathInterval = setInterval(apply, 4000);
  }

  // =========================================================================
  // Shared Task Action Handlers
  // =========================================================================
  function bindTaskActions(root) {
    root.querySelectorAll('[data-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = el.dataset.action;
        const id = el.dataset.id;
        const task = Store.getState().tasks.find((t) => t.id === id);
        if (!task) return;

        if (action === 'toggle') {
          const nextDone = !task.completed;
          Store.updateTask(id, { completed: nextDone });
          if (nextDone) {
            Notif.playChime('success');
            if (task.isMIT) {
              spawnConfetti();
              Notif.showToast('یک کار کلیدی انجام شد! ⭐', `آفرین! «${task.title}» تکمیل شد.`, 'success');
            } else if (task.scope === 'day') {
              const st = Store.getDailyStats(task.dateKey);
              if (st.total > 0 && st.pct === 100) {
                spawnConfetti();
                Notif.showToast('۱۰۰٪ کارهای روز تکمیل شد! 🎉', 'فوق‌العاده بودی. الان با آرامش استراحت کن.', 'success');
              }
            }
          }
        } else if (action === 'toggle-mit') {
          Store.updateTask(id, { isMIT: !task.isMIT });
        } else if (action === 'delete') {
          Store.deleteTask(id);
          Notif.showToast('حذف شد', `«${task.title}» حذف شد.`, 'reminder');
        } else if (action === 'edit') {
          openTaskModal(task, true);
        } else if (action === 'assign-day') {
          openAssignDayModal(task);
        } else if (action === 'focus-task') {
          ui.pomoTaskId = task.id;
          ui.pomoMode = 'work';
          ui.pomoRemaining = ui.pomoMinutes * 60;
          navigate('focus');
        }
      });
    });
  }

  // =========================================================================
  // Modals (Task Editor, Assign Day, Reflection, Notification Center, Settings)
  // =========================================================================
  function showModal(title, bodyHtml) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalBackdrop').hidden = false;
  }

  function closeModal() {
    document.getElementById('modalBackdrop').hidden = true;
  }

  function openTaskModal(data = {}, isEdit = false) {
    const scope = data.scope || (ui.tab === 'weekly' ? 'weekly' : 'day');
    const dateKey = data.dateKey || (ui.tab === 'day-detail' ? ui.detailDate : ui.selectedDate);

    showModal(isEdit ? 'ویرایش کار' : 'افزودن کار جدید', `
      <form id="taskModalForm">
        <div class="form-group">
          <label class="field-label">عنوان کار *</label>
          <input type="text" id="tmTitle" class="field-input" value="${esc(data.title || '')}" placeholder="مثلاً: مطالعه فصل ۳ کتاب" required />
        </div>
        <div class="form-group">
          <label class="field-label">توضیحات (اختیاری)</label>
          <textarea id="tmNotes" class="field-input" rows="2" placeholder="جزئیات یا گام اول برای شروع...">${esc(data.notes || '')}</textarea>
        </div>

        <div class="form-grid form-group">
          <div>
            <label class="field-label">نوع فهرست</label>
            <select id="tmScope" class="field-input">
              <option value="day" ${scope === 'day' ? 'selected' : ''}>روزانه / تاریخ مشخص</option>
              <option value="weekly" ${scope === 'weekly' ? 'selected' : ''}>فهرست هفتگی (بدون روز)</option>
            </select>
          </div>
          <div id="tmDateWrap" style="${scope === 'weekly' ? 'display:none' : ''}">
            <label class="field-label">تاریخ (تقویم شمسی)</label>
            <input type="date" id="tmDate" class="field-input" value="${dateKey}" />
            <div class="text-xs muted" id="tmJalaliHint" style="margin-top:3px">${J.getJalali(dateKey).fullLabel}</div>
          </div>
        </div>

        <div class="form-grid form-group" id="tmTimeWrap" style="${scope === 'weekly' ? 'display:none' : ''}">
          <div>
            <label class="field-label">از ساعت</label>
            <input type="time" id="tmStart" class="field-input" value="${data.startTime || ''}" />
          </div>
          <div>
            <label class="field-label">تا ساعت</label>
            <input type="time" id="tmEnd" class="field-input" value="${data.endTime || ''}" />
          </div>
        </div>

        <div class="form-grid form-group">
          <div id="tmRemWrap" style="${scope === 'weekly' ? 'display:none' : ''}">
            <label class="field-label">⏰ ساعت یادآور</label>
            <input type="time" id="tmReminder" class="field-input" value="${data.reminderTime || ''}" />
          </div>
          <div>
            <label class="field-label">دسته‌بندی</label>
            <select id="tmCat" class="field-input">
              ${Object.entries(Store.CATEGORIES).map(([k, v]) => `<option value="${k}" ${(data.category || 'work') === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="form-grid form-group">
          <div>
            <label class="field-label">اولویت</label>
            <select id="tmPrio" class="field-input">
              ${Object.entries(Store.PRIORITIES).map(([k, v]) => `<option value="${k}" ${(data.priority || 'medium') === k ? 'selected' : ''}>${v.label}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="field-label">انرژی موردنیاز</label>
            <select id="tmEnergy" class="field-input">
              ${Object.entries(Store.ENERGY_LEVELS).map(([k, v]) => `<option value="${k}" ${(data.energy || 'medium') === k ? 'selected' : ''}>${v.emoji} ${v.label}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="toggle-row">
          <span class="text-sm" style="font-weight:600">⭐ جزء ۳ کار کلیدی روز (MIT)</span>
          <label class="switch"><input type="checkbox" id="tmMIT" ${data.isMIT ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        <div class="toggle-row">
          <span class="text-sm" style="font-weight:600">⚡ کار سریع ۲ دقیقه‌ای (شروع آسان)</span>
          <label class="switch"><input type="checkbox" id="tmTwoMin" ${data.isTwoMin ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>

        <div class="row" style="margin-top:14px">
          <button type="submit" class="btn btn-primary" style="flex:1">${isEdit ? 'ذخیره تغییرات' : 'افزودن کار'}</button>
          ${isEdit ? `<button type="button" class="btn btn-danger" id="tmDeleteBtn">حذف</button>` : ''}
        </div>
      </form>
    `);

    const scopeSel = document.getElementById('tmScope');
    const toggleScope = () => {
      const isW = scopeSel.value === 'weekly';
      document.getElementById('tmDateWrap').style.display = isW ? 'none' : '';
      document.getElementById('tmTimeWrap').style.display = isW ? 'none' : '';
      document.getElementById('tmRemWrap').style.display = isW ? 'none' : '';
    };
    scopeSel.addEventListener('change', toggleScope);

    document.getElementById('tmDate').addEventListener('change', (e) => {
      if (e.target.value) {
        document.getElementById('tmJalaliHint').textContent = J.getJalali(e.target.value).fullLabel;
      }
    });

    const delBtn = document.getElementById('tmDeleteBtn');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        Store.deleteTask(data.id);
        closeModal();
      });
    }

    document.getElementById('taskModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('tmTitle').value.trim(),
        notes: document.getElementById('tmNotes').value.trim(),
        scope: scopeSel.value,
        dateKey: document.getElementById('tmDate').value || dateKey,
        weekKey: ui.selectedWeekStart,
        startTime: document.getElementById('tmStart').value,
        endTime: document.getElementById('tmEnd').value,
        reminderTime: document.getElementById('tmReminder').value,
        category: document.getElementById('tmCat').value,
        priority: document.getElementById('tmPrio').value,
        energy: document.getElementById('tmEnergy').value,
        isMIT: document.getElementById('tmMIT').checked,
        isTwoMin: document.getElementById('tmTwoMin').checked
      };
      if (!payload.title) return;
      if (payload.startTime && payload.endTime && J.timeToMinutes(payload.endTime) <= J.timeToMinutes(payload.startTime)) {
        Notif.showToast('بازه زمانی نامعتبر', 'ساعت پایان باید بعد از ساعت شروع باشد.', 'reminder');
        return;
      }
      if (isEdit) Store.updateTask(data.id, payload);
      else Store.addTask(payload);
      closeModal();
    });
  }

  function openAssignDayModal(task) {
    const days = J.getWeekDates(ui.selectedWeekStart);
    showModal('انتقال به یک روز هفته', `
      <p class="text-sm muted" style="margin-top:0">«${esc(task.title)}» را برای کدام روز برنامه‌ریزی می‌کنی؟</p>
      <div class="stack" style="gap:8px">
        ${days.map((d) => `
          <button class="btn btn-outline" style="justify-content:space-between;width:100%" data-assign-target="${d.dateKey}">
            <span><strong>${d.weekdayName}</strong> — ${d.shortLabel}</span>
            <span class="text-xs muted">${J.toPersianDigits(Store.getTasksForDate(d.dateKey).length)} کار</span>
          </button>
        `).join('')}
      </div>
    `);
    document.querySelectorAll('[data-assign-target]').forEach((b) => {
      b.addEventListener('click', () => {
        Store.assignWeeklyToDay(task.id, b.dataset.assignTarget);
        closeModal();
        Notif.showToast('منتقل شد', `این کار به ${J.getJalali(b.dataset.assignTarget).fullLabel} اضافه شد.`, 'success');
      });
    });
  }

  function openReflectionModal(dateKey) {
    const prev = Store.getState().reflections[dateKey] || {};
    let selectedMood = prev.mood || 3;
    showModal(`بازنگری ${J.getJalali(dateKey).shortLabel}`, `
      <form id="reflForm">
        <div class="form-group">
          <label class="field-label">امروزت چه حسی داشت؟</label>
          <div class="mood-picker">
            ${Store.MOODS.map((m) => `
              <button type="button" class="mood-opt ${m.val === selectedMood ? 'active' : ''}" data-mood="${m.val}">
                <span>${m.emoji}</span>
                <span>${m.label}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="field-label">🏆 بهترین دستاورد یا قدم مثبت امروز</label>
          <input type="text" id="rfWin" class="field-input" value="${esc(prev.win || '')}" placeholder="حتی یک کار کوچک..." />
        </div>
        <div class="form-group">
          <label class="field-label">🙏 یک چیز که بابت آن شکرگزار هستی</label>
          <input type="text" id="rfGrat" class="field-input" value="${esc(prev.gratitude || '')}" placeholder="..." />
        </div>
        <div class="form-group">
          <label class="field-label">💡 درسی برای فردای بهتر</label>
          <input type="text" id="rfLesson" class="field-input" value="${esc(prev.lesson || '')}" placeholder="..." />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">ذخیره بازنگری</button>
      </form>
    `);

    document.querySelectorAll('[data-mood]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedMood = Number(b.dataset.mood);
        document.querySelectorAll('[data-mood]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
      });
    });

    document.getElementById('reflForm').addEventListener('submit', (e) => {
      e.preventDefault();
      Store.saveReflection(dateKey, {
        mood: selectedMood,
        win: document.getElementById('rfWin').value.trim(),
        gratitude: document.getElementById('rfGrat').value.trim(),
        lesson: document.getElementById('rfLesson').value.trim()
      });
      closeModal();
      Notif.showToast('ثبت شد', 'ذهنت برای فردایی آرام‌تر آماده شد ✨', 'success');
    });
  }

  function openNotifCenterModal() {
    const logs = Store.getState().notificationsLog;
    showModal('مرکز یادآورها و اعلان‌ها', `
      <div class="stack">
        <div class="row-wrap">
          <button class="btn btn-amber btn-sm" id="ncTestM">تست ۷ صبح</button>
          <button class="btn btn-soft btn-sm" id="ncTestE">تست ۱۱ شب</button>
          <button class="btn btn-outline btn-sm" id="ncGoSettings">تنظیمات ساعت</button>
        </div>
        ${logs.length === 0 ? `<div class="muted text-sm" style="text-align:center;padding:24px 0">هنوز پیامی ثبت نشده است.</div>` : `
          <div class="task-list">
            ${logs.map((l) => `
              <div class="slot-editor" style="padding:10px 12px">
                <div class="row" style="justify-content:space-between">
                  <strong style="font-size:0.86rem">${l.type === 'morning' ? '🌅' : l.type === 'evening' ? '🌙' : l.type === 'success' ? '✨' : '⏰'} ${esc(l.title)}</strong>
                  <span class="text-xs muted" style="direction:ltr">${J.toPersianDigits(new Date(l.timestamp).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }))}</span>
                </div>
                <div class="text-xs muted">${esc(l.body)}</div>
              </div>
            `).join('')}
          </div>
          <button class="btn btn-outline btn-sm" id="ncClear">پاک کردن تاریخچه پیام‌ها</button>
        `}
      </div>
    `);
    document.getElementById('ncTestM').addEventListener('click', () => Notif.triggerMorningTest());
    document.getElementById('ncTestE').addEventListener('click', () => Notif.triggerEveningTest());
    document.getElementById('ncGoSettings').addEventListener('click', () => { closeModal(); navigate('focus'); });
    const clr = document.getElementById('ncClear');
    if (clr) clr.addEventListener('click', () => { Store.clearNotificationsLog(); openNotifCenterModal(); });
  }

  function openSettingsModal() {
    const s = Store.getState().settings;
    showModal('تنظیمات، نصب و پشتیبان‌گیری', `
      <div class="stack">
        <div class="form-group" style="margin:0">
          <label class="field-label">نام شما (برای پیام صبحگاهی شخصی‌سازی‌شده)</label>
          <input type="text" id="setName" class="field-input" value="${esc(s.userName || '')}" placeholder="مثلاً: علی، سارا..." />
        </div>

        <div class="toggle-row">
          <span class="text-sm" style="font-weight:600">🌓 پوسته تاریک (Dark Mode)</span>
          <label class="switch"><input type="checkbox" id="setDark" ${s.theme === 'dark' ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>

        <div class="toggle-row">
          <span class="text-sm" style="font-weight:600">🔔 صدای ملایم یادآور</span>
          <label class="switch"><input type="checkbox" id="setSound" ${s.soundEnabled ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>

        <div class="slot-editor">
          <strong class="text-sm">📲 راهنمای نصب روی گوشی (PWA)</strong>
          <div class="text-xs muted">
            <strong>اندروید (Chrome):</strong> منوی سه نقطه ← «Add to Home screen / نصب برنامه».<br/>
            <strong>آیفون (Safari):</strong> دکمه Share ← «Add to Home Screen».
          </div>
          ${ui.deferredInstallPrompt ? `<button class="btn btn-primary btn-sm" id="btnInstallNow">نصب مستقیم روی گوشی</button>` : ''}
        </div>

        <div class="row-wrap">
          <button class="btn btn-soft btn-sm" id="btnExportJson">${ICONS.download} دانلود پشتیبان (JSON)</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer">
            بازیابی فایل پشتیبان
            <input type="file" id="inpImportJson" accept=".json" hidden />
          </label>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:12px">
          <button class="btn btn-danger btn-sm" id="btnResetData" style="width:100%">پاک کردن تمام کارها و داده‌های نمونه</button>
        </div>
      </div>
    `);

    document.getElementById('setName').addEventListener('change', (e) => {
      Store.updateSettings({ userName: e.target.value.trim() });
    });
    document.getElementById('setDark').addEventListener('change', (e) => {
      Store.updateSettings({ theme: e.target.checked ? 'dark' : 'light' });
      applyTheme();
    });
    document.getElementById('setSound').addEventListener('change', (e) => {
      Store.updateSettings({ soundEnabled: e.target.checked }, false);
    });

    const instBtn = document.getElementById('btnInstallNow');
    if (instBtn && ui.deferredInstallPrompt) {
      instBtn.addEventListener('click', async () => {
        ui.deferredInstallPrompt.prompt();
        await ui.deferredInstallPrompt.userChoice;
        ui.deferredInstallPrompt = null;
        closeModal();
      });
    }

    document.getElementById('btnExportJson').addEventListener('click', () => {
      const blob = new Blob([Store.exportBackup()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rooznama-backup-${J.getTodayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      Notif.showToast('پشتیبان ساخته شد', 'فایل پشتیبان با موفقیت ذخیره شد.', 'success');
    });

    document.getElementById('inpImportJson').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importBackup(String(reader.result));
          closeModal();
          Notif.showToast('بازیابی موفق', 'تمام داده‌ها و برنامه‌های شما بازگردانده شد.', 'success');
        } catch (err) {
          Notif.showToast('خطا در بازیابی', err.message, 'reminder');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btnResetData').addEventListener('click', () => {
      if (confirm('آیا مطمئنی که می‌خواهی تمام کارها و داده‌های فعلی را پاک کنی؟')) {
        Store.clearAllData(true);
        closeModal();
        Notif.showToast('پاک‌سازی انجام شد', 'برنامه آماده ثبت برنامه‌های تازه شماست.', 'success');
      }
    });
  }

  // =========================================================================
  // Master Render & Initialization
  // =========================================================================
  function render() {
    updateChrome();
    if (ui.tab === 'daily') renderDailyView();
    else if (ui.tab === 'weekly') renderWeeklyView();
    else if (ui.tab === 'planner') renderPlannerView();
    else if (ui.tab === 'day-detail') renderDayDetailView();
    else if (ui.tab === 'progress') renderProgressView();
    else if (ui.tab === 'focus') renderFocusView();
  }

  function applyHashRoute() {
    const h = (location.hash || '').replace('#', '');
    if (h.startsWith('day:')) {
      const dk = h.slice(4);
      if (/^\d{4}-\d{2}-\d{2}$/.test(dk)) {
        ui.detailDate = dk;
        ui.selectedWeekStart = J.getWeekStartKey(dk);
        ui.tab = 'day-detail';
        return;
      }
    }
    if (['daily', 'weekly', 'planner', 'progress', 'focus'].includes(h)) {
      ui.tab = h;
    }
  }

  function init() {
    hydrateIcons();
    applyTheme();
    applyHashRoute();
    render();

    // Re-render automatically whenever store changes
    Store.subscribe(() => render());

    // Navigation buttons (sidebar & mobile bottom nav)
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.tab));
    });

    // Header actions
    document.getElementById('btnThemeToggle').addEventListener('click', () => {
      const cur = Store.getState().settings.theme;
      Store.updateSettings({ theme: cur === 'dark' ? 'light' : 'dark' }, false);
      applyTheme();
    });
    document.getElementById('btnNotifCenter').addEventListener('click', openNotifCenterModal);
    document.getElementById('btnSettings').addEventListener('click', openSettingsModal);
    document.getElementById('btnQuickAdd').addEventListener('click', () => {
      if (ui.tab === 'weekly') openTaskModal({ scope: 'weekly', weekKey: ui.selectedWeekStart });
      else if (ui.tab === 'day-detail') openTaskModal({ scope: 'day', dateKey: ui.detailDate });
      else openTaskModal({ scope: 'day', dateKey: ui.selectedDate });
    });

    // Modal closing
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // PWA Service Worker & Install Prompt
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'NAVIGATE' && event.data.hash) {
          location.hash = event.data.hash;
          applyHashRoute();
          render();
        }
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      ui.deferredInstallPrompt = e;
      const sideInst = document.getElementById('btnSideInstall');
      if (sideInst) {
        sideInst.style.display = 'flex';
        sideInst.onclick = async () => {
          ui.deferredInstallPrompt.prompt();
          await ui.deferredInstallPrompt.userChoice;
          ui.deferredInstallPrompt = null;
          sideInst.style.display = 'none';
        };
      }
    });

    // Start Notification Scheduler (7:00 AM daily, 11:00 PM tomorrow check, task reminders)
    Notif.startScheduler();
  }

  global.App = { navigate, openDayDetail, render };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
