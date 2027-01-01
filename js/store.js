/* ==========================================================================
   RoozNama State Store — LocalStorage persistence, analytics & backup
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'rooznama_state_v1';

  const CATEGORIES = {
    work: { label: 'کار و پروژه', emoji: '💼', color: '#4338CA', pill: 'pill-primary' },
    study: { label: 'آموزش و مطالعه', emoji: '📚', color: '#0284C7', pill: 'pill-sky' },
    health: { label: 'سلامت و ورزش', emoji: '🌿', color: '#0D9488', pill: 'pill-teal' },
    personal: { label: 'شخصی و خانه', emoji: '🏡', color: '#D97706', pill: 'pill-amber' },
    finance: { label: 'مالی', emoji: '💰', color: '#16A34A', pill: 'pill-green' },
    growth: { label: 'رشد فردی', emoji: '✨', color: '#7C3AED', pill: 'pill-violet' }
  };

  const PRIORITIES = {
    high: { label: 'فوری / مهم', color: '#E11D48', pill: 'pill-coral' },
    medium: { label: 'متوسط', color: '#D97706', pill: 'pill-amber' },
    low: { label: 'عادی', color: '#64748B', pill: 'pill-muted' }
  };

  const ENERGY_LEVELS = {
    high: { label: 'انرژی بالا', emoji: '⚡', short: 'پرانرژی' },
    medium: { label: 'متعادل', emoji: '🌤️', short: 'متعادل' },
    low: { label: 'سبک', emoji: '🌙', short: 'سبک' }
  };

  const MOODS = [
    { val: 1, emoji: '😔', label: 'خسته' },
    { val: 2, emoji: '😐', label: 'عادی' },
    { val: 3, emoji: '🙂', label: 'خوب' },
    { val: 4, emoji: '😊', label: 'پرانرژی' },
    { val: 5, emoji: '🤩', label: 'عالی' }
  ];

  function uid(prefix = 't') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function defaultSettings() {
    return {
      userName: '',
      theme: 'light',
      morningEnabled: true,
      morningTime: '07:00',
      eveningEnabled: true,
      eveningTime: '23:00',
      soundEnabled: true,
      lastMorningDate: '',
      lastEveningDate: '',
      sampleLoaded: true
    };
  }

  function createSeedState() {
    const J = global.Jalali;
    const today = J.getTodayKey();
    const weekStart = J.getWeekStartKey(today);
    const yesterday = J.addDays(today, -1);

    const tasks = [
      {
        id: uid(), title: 'مرور اولویت‌های امروز و انتخاب ۳ کار کلیدی',
        notes: 'با آرامش ذهن روزت را شروع کن.', scope: 'day',
        dateKey: today, weekKey: weekStart, completed: true, completedAt: new Date().toISOString(),
        priority: 'high', isMIT: true, energy: 'high', isTwoMin: true,
        category: 'growth', startTime: '07:30', endTime: '08:00',
        reminderTime: '07:30', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'کار عمیق روی پروژه اصلی (بدون حواس‌پرتی)',
        notes: 'گوشی روی حالت پرواز یا سکوت', scope: 'day',
        dateKey: today, weekKey: weekStart, completed: false, completedAt: null,
        priority: 'high', isMIT: true, energy: 'high', isTwoMin: false,
        category: 'work', startTime: '09:30', endTime: '11:30',
        reminderTime: '09:25', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: '۳۰ دقیقه پیاده‌روی یا ورزش سبک',
        notes: 'برای تجدید تمرکز و کاهش استرس', scope: 'day',
        dateKey: today, weekKey: weekStart, completed: false, completedAt: null,
        priority: 'medium', isMIT: true, energy: 'medium', isTwoMin: false,
        category: 'health', startTime: '17:30', endTime: '18:00',
        reminderTime: '17:20', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'پاسخ به پیام‌های مهم و ایمیل‌ها',
        notes: '', scope: 'day',
        dateKey: today, weekKey: weekStart, completed: false, completedAt: null,
        priority: 'low', isMIT: false, energy: 'low', isTwoMin: true,
        category: 'work', startTime: '13:30', endTime: '14:00',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'مطالعه ۲۰ صفحه کتاب تخصصی',
        notes: 'یادداشت نکات کلیدی', scope: 'day',
        dateKey: today, weekKey: weekStart, completed: false, completedAt: null,
        priority: 'medium', isMIT: false, energy: 'medium', isTwoMin: false,
        category: 'study', startTime: '21:00', endTime: '21:45',
        reminderTime: '20:55', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      // Sample completed tasks on yesterday & earlier this week for lively charts
      {
        id: uid(), title: 'جمع‌بندی کارهای عقب‌افتاده',
        notes: '', scope: 'day',
        dateKey: yesterday, weekKey: J.getWeekStartKey(yesterday), completed: true, completedAt: new Date().toISOString(),
        priority: 'high', isMIT: true, energy: 'high', isTwoMin: false,
        category: 'work', startTime: '10:00', endTime: '11:30',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'خرید اقلام ضروری منزل',
        notes: '', scope: 'day',
        dateKey: yesterday, weekKey: J.getWeekStartKey(yesterday), completed: true, completedAt: new Date().toISOString(),
        priority: 'medium', isMIT: false, energy: 'low', isTwoMin: false,
        category: 'personal', startTime: '18:00', endTime: '19:00',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      // Weekly To-Do backlog items
      {
        id: uid(), title: 'بررسی بودجه و هزینه‌های این ماه',
        notes: 'دسته‌بندی مخارج ثابت و متغیر', scope: 'weekly',
        dateKey: '', weekKey: weekStart, completed: false, completedAt: null,
        priority: 'medium', isMIT: false, energy: 'medium', isTwoMin: false,
        category: 'finance', startTime: '', endTime: '',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'مرتب‌سازی فایل‌ها و پشتیبان‌گیری',
        notes: '', scope: 'weekly',
        dateKey: '', weekKey: weekStart, completed: false, completedAt: null,
        priority: 'low', isMIT: false, energy: 'low', isTwoMin: false,
        category: 'personal', startTime: '', endTime: '',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      },
      {
        id: uid(), title: 'تکمیل بخش اول دوره آموزشی',
        notes: '۳ جلسه مانده', scope: 'weekly',
        dateKey: '', weekKey: weekStart, completed: false, completedAt: null,
        priority: 'high', isMIT: false, energy: 'high', isTwoMin: false,
        category: 'study', startTime: '', endTime: '',
        reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
      }
    ];

    // Add a couple of completed items on earlier days of current week (if any exist)
    const weekDates = J.getWeekDates(today);
    for (const d of weekDates) {
      if (d.dateKey < yesterday) {
        tasks.push({
          id: uid(), title: `برنامه و اجرای روتین ${d.weekdayName}`,
          notes: '', scope: 'day',
          dateKey: d.dateKey, weekKey: weekStart, completed: true, completedAt: new Date().toISOString(),
          priority: 'medium', isMIT: false, energy: 'medium', isTwoMin: false,
          category: 'growth', startTime: '08:00', endTime: '09:00',
          reminderTime: '', reminderSentDate: '', createdAt: new Date().toISOString()
        });
      }
    }

    const reflections = {};
    reflections[yesterday] = {
      mood: 4,
      win: 'پایان دادن به کار مهم بدون استرس',
      gratitude: 'فرصت استراحت و تمرکز',
      lesson: 'شروع کار سخت در صبح بازده بیشتری دارد'
    };

    const focusSessions = [
      { id: uid('f'), dateKey: today, taskId: '', minutes: 25, completedAt: new Date().toISOString() },
      { id: uid('f'), dateKey: yesterday, taskId: '', minutes: 50, completedAt: new Date().toISOString() }
    ];

    return {
      version: 1,
      tasks,
      reflections,
      focusSessions,
      settings: defaultSettings(),
      notificationsLog: [
        {
          id: uid('n'),
          type: 'morning',
          title: 'خوش آمدی به روزنما! 🌅',
          body: 'برای دریافت یادآوری ساعت ۷ صبح و ۱۱ شب، از بخش یادآورها اجازه اعلان‌ها را فعال کن.',
          timestamp: new Date().toISOString()
        }
      ]
    };
  }

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw);
      return {
        version: 1,
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
        reflections: parsed.reflections || {},
        focusSessions: Array.isArray(parsed.focusSessions) ? parsed.focusSessions : [],
        settings: { ...defaultSettings(), ...(parsed.settings || {}) },
        notificationsLog: Array.isArray(parsed.notificationsLog) ? parsed.notificationsLog : []
      };
    } catch (e) {
      return createSeedState();
    }
  }

  function save(notify = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Storage save failed', e);
    }
    if (notify) {
      listeners.forEach((fn) => fn(state));
    }
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getState() {
    return state;
  }

  function addTask(data) {
    const J = global.Jalali;
    const today = J.getTodayKey();
    const dateKey = data.scope === 'weekly' ? '' : (data.dateKey || today);
    const weekKey = data.weekKey || J.getWeekStartKey(dateKey || today);
    const task = {
      id: uid(),
      title: (data.title || '').trim(),
      notes: (data.notes || '').trim(),
      scope: data.scope === 'weekly' ? 'weekly' : 'day',
      dateKey,
      weekKey,
      completed: Boolean(data.completed),
      completedAt: data.completed ? new Date().toISOString() : null,
      priority: data.priority || 'medium',
      isMIT: Boolean(data.isMIT),
      energy: data.energy || 'medium',
      isTwoMin: Boolean(data.isTwoMin),
      category: data.category || 'work',
      startTime: data.startTime || '',
      endTime: data.endTime || '',
      reminderTime: data.reminderTime || '',
      reminderSentDate: '',
      createdAt: new Date().toISOString()
    };
    if (!task.title) return null;
    state.tasks.unshift(task);
    save();
    return task;
  }

  function updateTask(id, patch) {
    const idx = state.tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    const prev = state.tasks[idx];
    const next = { ...prev, ...patch };
    if (patch.dateKey && next.scope === 'day') {
      next.weekKey = global.Jalali.getWeekStartKey(patch.dateKey);
    }
    if (patch.reminderTime !== undefined && patch.reminderTime !== prev.reminderTime) {
      next.reminderSentDate = '';
    }
    if (patch.completed !== undefined && patch.completed !== prev.completed) {
      next.completedAt = patch.completed ? new Date().toISOString() : null;
    }
    state.tasks[idx] = next;
    save();
    return next;
  }

  function deleteTask(id) {
    state.tasks = state.tasks.filter((t) => t.id !== id);
    save();
  }

  function assignWeeklyToDay(id, dateKey) {
    return updateTask(id, {
      scope: 'day',
      dateKey,
      weekKey: global.Jalali.getWeekStartKey(dateKey)
    });
  }

  function getTasksForDate(dateKey) {
    return state.tasks
      .filter((t) => t.scope === 'day' && t.dateKey === dateKey)
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.isMIT !== b.isMIT) return a.isMIT ? -1 : 1;
        const aTime = a.startTime || '99:99';
        const bTime = b.startTime || '99:99';
        if (aTime !== bTime) return aTime.localeCompare(bTime);
        const prioOrder = { high: 0, medium: 1, low: 2 };
        return (prioOrder[a.priority] ?? 1) - (prioOrder[b.priority] ?? 1);
      });
  }

  function getWeeklyTasks(weekStartKey) {
    return state.tasks
      .filter((t) => t.scope === 'weekly' && t.weekKey === weekStartKey)
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        const prioOrder = { high: 0, medium: 1, low: 2 };
        return (prioOrder[a.priority] ?? 1) - (prioOrder[b.priority] ?? 1);
      });
  }

  function getUnfinishedYesterday(todayKey) {
    const yKey = global.Jalali.addDays(todayKey, -1);
    return state.tasks.filter((t) => t.scope === 'day' && t.dateKey === yKey && !t.completed);
  }

  function rolloverYesterday(todayKey) {
    const yTasks = getUnfinishedYesterday(todayKey);
    const weekKey = global.Jalali.getWeekStartKey(todayKey);
    yTasks.forEach((t) => {
      t.dateKey = todayKey;
      t.weekKey = weekKey;
      t.reminderSentDate = '';
    });
    if (yTasks.length) save();
    return yTasks.length;
  }

  function saveReflection(dateKey, data) {
    state.reflections[dateKey] = {
      ...(state.reflections[dateKey] || {}),
      ...data,
      updatedAt: new Date().toISOString()
    };
    save();
  }

  function addFocusSession(minutes, taskId = '', dateKey = '') {
    const key = dateKey || global.Jalali.getTodayKey();
    const session = {
      id: uid('f'),
      dateKey: key,
      taskId,
      minutes,
      completedAt: new Date().toISOString()
    };
    state.focusSessions.unshift(session);
    save();
    return session;
  }

  function updateSettings(patch, notify = true) {
    state.settings = { ...state.settings, ...patch };
    save(notify);
  }

  function logNotification(type, title, body, notify = true) {
    state.notificationsLog.unshift({
      id: uid('n'),
      type,
      title,
      body,
      timestamp: new Date().toISOString()
    });
    if (state.notificationsLog.length > 40) {
      state.notificationsLog = state.notificationsLog.slice(0, 40);
    }
    save(notify);
  }

  function clearNotificationsLog() {
    state.notificationsLog = [];
    save();
  }

  function getDailyStats(dateKey) {
    const list = getTasksForDate(dateKey);
    const total = list.length;
    const done = list.filter((t) => t.completed).length;
    const mitTotal = list.filter((t) => t.isMIT).length;
    const mitDone = list.filter((t) => t.isMIT && t.completed).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const focusMin = state.focusSessions
      .filter((s) => s.dateKey === dateKey)
      .reduce((acc, s) => acc + (s.minutes || 0), 0);
    return { total, done, pending: total - done, mitTotal, mitDone, pct, focusMin };
  }

  function getWeeklyStats(weekStartKey) {
    const J = global.Jalali;
    const days = J.getWeekDates(weekStartKey);
    let total = 0;
    let done = 0;
    let focusMin = 0;
    const catMap = {};
    Object.keys(CATEGORIES).forEach((k) => { catMap[k] = { total: 0, done: 0 }; });

    const dailySeries = days.map((d) => {
      const list = getTasksForDate(d.dateKey);
      const dt = list.length;
      const dd = list.filter((t) => t.completed).length;
      const fm = state.focusSessions
        .filter((s) => s.dateKey === d.dateKey)
        .reduce((acc, s) => acc + (s.minutes || 0), 0);
      total += dt;
      done += dd;
      focusMin += fm;
      list.forEach((t) => {
        const c = catMap[t.category] ? t.category : 'work';
        catMap[c].total += 1;
        if (t.completed) catMap[c].done += 1;
      });
      return {
        ...d,
        total: dt,
        done: dd,
        pct: dt ? Math.round((dd / dt) * 100) : 0,
        focusMin: fm,
        mood: state.reflections[d.dateKey]?.mood || 0
      };
    });

    const weeklyBacklog = getWeeklyTasks(weekStartKey);
    const categories = Object.keys(CATEGORIES)
      .map((k) => ({ key: k, ...CATEGORIES[k], ...catMap[k] }))
      .filter((c) => c.total > 0)
      .sort((a, b) => b.total - a.total);

    return {
      weekStartKey,
      total,
      done,
      pct: total ? Math.round((done / total) * 100) : 0,
      focusMin,
      backlogTotal: weeklyBacklog.length,
      backlogDone: weeklyBacklog.filter((t) => t.completed).length,
      dailySeries,
      categories
    };
  }

  function getStreak() {
    const J = global.Jalali;
    const today = J.getTodayKey();
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const key = J.addDays(today, -i);
      const list = getTasksForDate(key);
      const hasDone = list.some((t) => t.completed);
      const hasPlan = list.length > 0;
      if (hasDone || (i === 0 && hasPlan)) {
        if (hasDone) streak++;
        else if (i === 0) continue;
      } else {
        break;
      }
    }
    return streak;
  }

  function getPsychInsight(todayStats, weeklyStats) {
    if (todayStats.total === 0) {
      return {
        title: 'شروع آرام و شفاف',
        text: 'طبق پژوهش‌های روان‌شناسی بهره‌وری، نوشتن فقط ۳ کار کلیدی برای امروز اضطراب تصمیم‌گیری را تا حد زیادی کاهش می‌دهد.'
      };
    }
    if (todayStats.pct === 100) {
      return {
        title: 'موفقیت کامل امروز! 🎉',
        text: 'مغز با دیدن تیک کامل کارهای برنامه‌ریزی‌شده دوپامین سالم ترشح می‌کند. الان وقت استراحت واقعی و قدردانی از خودت است.'
      };
    }
    if (todayStats.mitTotal > 0 && todayStats.mitDone === todayStats.mitTotal) {
      return {
        title: '۳ کار کلیدی انجام شد',
        text: 'مهم‌ترین بخش روزت را با موفقیت به پایان رساندی! بقیه کارها با فشار روانی کمتر و رضایت بیشتر پیش می‌روند.'
      };
    }
    if (todayStats.total > 8) {
      return {
        title: 'مراقب اضافه‌بار ذهنی باش',
        text: 'امروز بیش از ۸ کار ثبت کرده‌ای. برای حفظ کیفیت و آرامش، کارهای غیرضروری را به فهرست هفتگی منتقل کن و روی ۳ اولویت اصلی تمرکز کن.'
      };
    }
    if (weeklyStats.pct >= 70) {
      return {
        title: 'ریتم فوق‌العاده هفتگی',
        text: `این هفته ${global.Jalali.toPersianDigits(weeklyStats.pct)}٪ از برنامه را اجرا کرده‌ای. ثبات در قدم‌های کوچک همیشه از کمال‌گرایی برنده است.`
      };
    }
    return {
      title: 'قانون ۲ دقیقه برای شروع',
      text: 'اگر برای شروع یکی از کارها مقاومت احساس می‌کنی، فقط به خودت بگو ۲ دقیقه روی آن کار می‌کنم. سخت‌ترین بخش هر کار، لحظه شروع است.'
    };
  }

  function clearAllData(keepSettings = true) {
    const oldSettings = state.settings;
    state = {
      version: 1,
      tasks: [],
      reflections: {},
      focusSessions: [],
      settings: keepSettings ? { ...oldSettings, sampleLoaded: false } : defaultSettings(),
      notificationsLog: []
    };
    save();
  }

  function exportBackup() {
    return JSON.stringify(state, null, 2);
  }

  function importBackup(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || !Array.isArray(parsed.tasks)) {
      throw new Error('فرمت فایل پشتیبان معتبر نیست.');
    }
    state = {
      version: 1,
      tasks: parsed.tasks,
      reflections: parsed.reflections || {},
      focusSessions: Array.isArray(parsed.focusSessions) ? parsed.focusSessions : [],
      settings: { ...defaultSettings(), ...(parsed.settings || {}) },
      notificationsLog: Array.isArray(parsed.notificationsLog) ? parsed.notificationsLog : []
    };
    save();
  }

  global.Store = {
    CATEGORIES,
    PRIORITIES,
    ENERGY_LEVELS,
    MOODS,
    subscribe,
    getState,
    addTask,
    updateTask,
    deleteTask,
    assignWeeklyToDay,
    getTasksForDate,
    getWeeklyTasks,
    getUnfinishedYesterday,
    rolloverYesterday,
    saveReflection,
    addFocusSession,
    updateSettings,
    logNotification,
    clearNotificationsLog,
    getDailyStats,
    getWeeklyStats,
    getStreak,
    getPsychInsight,
    clearAllData,
    exportBackup,
    importBackup
  };
})(window);
