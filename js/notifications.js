/* ==========================================================================
   RoozNama Notification & Reminder Engine
   - Daily 07:00 Morning Briefing (customizable)
   - Daily 23:00 Evening Check for Tomorrow's Plan (customizable)
   - Exact Per-Task Reminders
   - Web Audio API gentle chime
   - .ICS Calendar export with native OS VALARM alerts
   ========================================================================== */
(function (global) {
  'use strict';

  let schedulerTimer = null;
  let audioCtx = null;

  function playChime(type = 'reminder') {
    if (!global.Store.getState().settings.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

      const notes =
        type === 'morning' ? [523.25, 659.25, 783.99] :
        type === 'evening' ? [440, 523.25, 659.25] :
        type === 'success' ? [587.33, 880] :
        [659.25, 880];

      const now = audioCtx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.6);
      });
    } catch (_) {
      // Audio blocked by browser autoplay policy — ignore gracefully
    }
  }

  function getPermission() {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission; // 'default' | 'granted' | 'denied'
  }

  async function requestPermission() {
    if (!('Notification' in window)) return 'unsupported';
    try {
      const res = await Notification.requestPermission();
      return res;
    } catch (_) {
      return getPermission();
    }
  }

  function showToast(title, body, type = 'reminder', actionLabel = '', onAction = null) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'morning' ? '🌅' : type === 'evening' ? '🌙' : type === 'success' ? '✨' : '⏰';
    el.innerHTML = `
      <span style="font-size:1.35rem;line-height:1">${icon}</span>
      <div style="flex:1;min-width:0">
        <div class="toast-title">${escapeHtml(title)}</div>
        <div class="toast-msg">${escapeHtml(body)}</div>
        ${actionLabel ? `<button class="btn btn-soft btn-xs toast-action" style="margin-top:8px">${escapeHtml(actionLabel)}</button>` : ''}
      </div>
      <button class="task-act-btn toast-close" aria-label="بستن">✕</button>
    `;
    el.querySelector('.toast-close').addEventListener('click', () => el.remove());
    const actBtn = el.querySelector('.toast-action');
    if (actBtn && onAction) {
      actBtn.addEventListener('click', () => {
        onAction();
        el.remove();
      });
    }
    stack.appendChild(el);
    setTimeout(() => {
      if (el.isConnected) {
        el.style.transition = 'opacity 0.25s, transform 0.25s';
        el.style.opacity = '0';
        el.style.transform = 'translateY(-10px)';
        setTimeout(() => el.remove(), 260);
      }
    }, 8500);
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function fireNotification(title, body, type = 'reminder', hash = '#daily', actionLabel = '', onAction = null) {
    global.Store.logNotification(type, title, body, true);
    playChime(type);
    showToast(title, body, type, actionLabel, onAction);

    if (getPermission() === 'granted') {
      try {
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
          const reg = await navigator.serviceWorker.ready;
          await reg.showNotification(title, {
            body,
            icon: 'icons/icon-192.png',
            badge: 'icons/icon-192.png',
            dir: 'rtl',
            lang: 'fa',
            tag: `rooznama-${type}-${Date.now()}`,
            renotify: true,
            vibrate: [140, 60, 140],
            data: { hash }
          });
          return;
        }
        const n = new Notification(title, {
          body,
          icon: 'icons/icon-192.png',
          dir: 'rtl',
          lang: 'fa'
        });
        n.onclick = () => {
          window.focus();
          if (onAction) onAction();
          n.close();
        };
      } catch (_) {
        // Fallback toast already shown
      }
    }
  }

  function buildMorningMessage(todayKey) {
    const J = global.Jalali;
    const tasks = global.Store.getTasksForDate(todayKey).filter((t) => !t.completed);
    const name = global.Store.getState().settings.userName;
    const greet = name ? `صبح بخیر ${name}!` : 'صبح بخیر!';
    if (tasks.length === 0) {
      return {
        title: `${greet} امروزت هنوز خالی است`,
        body: 'چند دقیقه وقت بگذار و ۳ کار کلیدی امروزت را بنویس تا با آرامش و تمرکز پیش بروی.'
      };
    }
    const preview = tasks.slice(0, 3).map((t) => `• ${t.title}${t.startTime ? ` (${J.toPersianDigits(t.startTime)})` : ''}`).join('  ');
    const more = tasks.length > 3 ? ` و ${J.toPersianDigits(tasks.length - 3)} کار دیگر` : '';
    return {
      title: `${greet} امروز ${J.toPersianDigits(tasks.length)} کار در پیش داری`,
      body: `${preview}${more}`
    };
  }

  function buildEveningMessage(todayKey) {
    const J = global.Jalali;
    const tomorrowKey = J.addDays(todayKey, 1);
    const tomorrowJalali = J.getJalali(tomorrowKey);
    const tomorrowTasks = global.Store.getTasksForDate(tomorrowKey);
    if (tomorrowTasks.length === 0) {
      return {
        needsPlan: true,
        tomorrowKey,
        title: 'وقت چیدن برنامه فرداست 🌙',
        body: `هنوز برای ${tomorrowJalali.fullLabel} برنامه‌ای تنظیم نکرده‌ای! همین الان ۳ دقیقه وقت بگذار تا فردا با آرامش بیدار شوی.`
      };
    }
    return {
      needsPlan: false,
      tomorrowKey,
      title: 'آفرین، فردایت برنامه‌ریزی شده 🌟',
      body: `${J.toPersianDigits(tomorrowTasks.length)} کار برای فردا آماده است. امشب با خیال راحت استراحت کن.`
    };
  }

  function triggerMorningTest() {
    const msg = buildMorningMessage(global.Jalali.getTodayKey());
    fireNotification(msg.title, msg.body, 'morning', '#daily', 'مشاهده کارهای امروز', () => {
      if (global.App && global.App.navigate) global.App.navigate('daily');
    });
  }

  function triggerEveningTest() {
    const msg = buildEveningMessage(global.Jalali.getTodayKey());
    fireNotification(
      msg.title,
      msg.body,
      'evening',
      `#day:${msg.tomorrowKey}`,
      msg.needsPlan ? 'تنظیم برنامه فردا' : 'مشاهده فردا',
      () => {
        if (global.App && global.App.openDayDetail) global.App.openDayDetail(msg.tomorrowKey);
      }
    );
  }

  function triggerTaskReminderTest() {
    fireNotification(
      '⏰ یادآور آزمایشی کار',
      'اعلان‌ها و صدای یادآور «روزنما» به درستی کار می‌کنند!',
      'reminder',
      '#daily'
    );
  }

  function checkSchedule() {
    const J = global.Jalali;
    const Store = global.Store;
    const state = Store.getState();
    const s = state.settings;
    const todayKey = J.getTodayKey();
    const nowHHMM = J.getNowHHMM();
    const nowMin = J.timeToMinutes(nowHHMM);

    // 1. Morning Briefing (default 07:00) — exact minute or catch-up later same morning
    if (s.morningEnabled && s.lastMorningDate !== todayKey) {
      const mMin = J.timeToMinutes(s.morningTime || '07:00');
      if (mMin !== null && nowMin >= mMin && nowMin <= mMin + 240) {
        Store.updateSettings({ lastMorningDate: todayKey }, false);
        const msg = buildMorningMessage(todayKey);
        fireNotification(msg.title, msg.body, 'morning', '#daily', 'مشاهده امروز', () => {
          if (global.App) global.App.navigate('daily');
        });
      }
    }

    // 2. Evening Plan Check (default 23:00) — reminds if tomorrow is NOT planned
    if (s.eveningEnabled && s.lastEveningDate !== todayKey) {
      const eMin = J.timeToMinutes(s.eveningTime || '23:00');
      if (eMin !== null && nowMin >= eMin && nowMin <= eMin + 59) {
        const msg = buildEveningMessage(todayKey);
        Store.updateSettings({ lastEveningDate: todayKey }, false);
        if (msg.needsPlan) {
          fireNotification(msg.title, msg.body, 'evening', `#day:${msg.tomorrowKey}`, 'برنامه‌ریزی فردا', () => {
            if (global.App) global.App.openDayDetail(msg.tomorrowKey);
          });
        }
      }
    }

    // 3. Per-Task Reminders
    state.tasks.forEach((task) => {
      if (task.completed || task.scope !== 'day' || task.dateKey !== todayKey) return;
      if (!task.reminderTime || task.reminderSentDate === todayKey) return;
      const rMin = J.timeToMinutes(task.reminderTime);
      if (rMin !== null && nowMin >= rMin && nowMin <= rMin + 10) {
        Store.updateTask(task.id, { reminderSentDate: todayKey });
        const timeInfo = task.startTime ? ` (بازه ${J.toPersianDigits(task.startTime)}${task.endTime ? ` تا ${J.toPersianDigits(task.endTime)}` : ''})` : '';
        fireNotification(
          `یادآور: ${task.title}`,
          `${task.notes || 'زمان انجام این کار فرا رسیده است.'}${timeInfo}`,
          'reminder',
          `#day:${todayKey}`,
          'مشاهده در برنامه',
          () => {
            if (global.App) global.App.openDayDetail(todayKey);
          }
        );
      }
    });
  }

  function startScheduler() {
    if (schedulerTimer) clearInterval(schedulerTimer);
    // Run shortly after boot & every 15 seconds
    setTimeout(checkSchedule, 2000);
    schedulerTimer = setInterval(checkSchedule, 15000);
  }

  // Export tasks for a day (or week) to native .ICS calendar with VALARM
  function formatIcsDateTime(dateKey, hhmm) {
    const cleanDate = dateKey.replace(/-/g, '');
    const [h, m] = (hhmm || '09:00').split(':');
    return `${cleanDate}T${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}00`;
  }

  function exportDayToICS(dateKey) {
    const tasks = global.Store.getTasksForDate(dateKey).filter((t) => t.startTime || t.reminderTime);
    if (!tasks.length) {
      showToast('کاری برای خروجی تقویم نیست', 'ابتدا برای حداقل یک کار این روز ساعت شروع یا یادآور تعیین کن.', 'reminder');
      return false;
    }
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//RoozNama//Persian Planner//FA',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];
    tasks.forEach((t) => {
      const start = t.startTime || t.reminderTime;
      let end = t.endTime;
      if (!end) {
        const sm = global.Jalali.timeToMinutes(start) + 30;
        const eh = Math.min(23, Math.floor(sm / 60));
        const em = sm % 60;
        end = `${global.Jalali.pad2(eh)}:${global.Jalali.pad2(em)}`;
      }
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${t.id}@rooznama.local`);
      lines.push(`DTSTART:${formatIcsDateTime(dateKey, start)}`);
      lines.push(`DTEND:${formatIcsDateTime(dateKey, end)}`);
      lines.push(`SUMMARY:${t.title.replace(/[\r\n,]/g, ' ')}`);
      if (t.notes) lines.push(`DESCRIPTION:${t.notes.replace(/[\r\n]/g, '\\n')}`);
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push(`DESCRIPTION:یادآور: ${t.title.replace(/[\r\n,]/g, ' ')}`);
      lines.push('TRIGGER:-PT0M');
      lines.push('END:VALARM');
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rooznama-${dateKey}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('فایل تقویم ساخته شد', 'با باز کردن فایل .ics، یادآورها روی گوشی شما (حتی وقتی اپ بسته است) فعال می‌شوند.', 'success');
    return true;
  }

  global.Notif = {
    playChime,
    getPermission,
    requestPermission,
    showToast,
    fireNotification,
    triggerMorningTest,
    triggerEveningTest,
    triggerTaskReminderTest,
    checkSchedule,
    startScheduler,
    exportDayToICS
  };
})(window);
