(function () {
  'use strict';

  var API = window.CampusAPI;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var I = {
    home: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    grid: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    apps: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.4"/><circle cx="12" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="6" cy="12" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="18" cy="12" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="12" cy="18" r="2.4"/><circle cx="18" cy="18" r="2.4"/></svg>',
    user: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    book: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/></svg>',
    schedule: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/><rect x="6.5" y="12.5" width="4.8" height="4.8" rx="1.2"/><path d="M14 13.5h3.5M14 16.8h2.5"/></svg>',
    vpn: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2.6 4.8 5.6v5.6c0 4.4 3 7.9 7.2 9.2 4.2-1.3 7.2-4.8 7.2-9.2V5.6z"/><circle cx="12" cy="10.2" r="2.3"/><path d="M12 12.5v3.3"/></svg>',
    db: '<svg aria-hidden="true" viewBox="0 0 24 24"><ellipse cx="12" cy="6.6" rx="8" ry="3.1"/><path d="M4 6.6v10.8c0 1.7 3.6 3.1 8 3.1s8-1.4 8-3.1V6.6"/><path d="M4 12c0 1.7 3.6 3.1 8 3.1s8-1.4 8-3.1"/></svg>',
    cards: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3.6" width="18" height="16.8" rx="2.4"/><path d="M3 9h18M10 9v11.4"/></svg>',
    link: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10.2 13.8a4.2 4.2 0 0 0 6 0l2.5-2.5a4.2 4.2 0 0 0-6-6l-1.2 1.2"/><path d="M13.8 10.2a4.2 4.2 0 0 0-6 0l-2.5 2.5a4.2 4.2 0 0 0 6 6l1.2-1.2"/></svg>',
    jwgl: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3.6 2.6 8.2 12 12.8l9.4-4.6z"/><path d="M6.2 10.4V15c0 1.7 2.6 3 5.8 3s5.8-1.3 5.8-3v-4.6"/><path d="M21.4 8.2v5.2"/></svg>',
    switchbox: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.2" y="11.6" width="17.6" height="7.2" rx="2.2"/><circle cx="7.4" cy="15.2" r="0.95" fill="currentColor" stroke="none"/><circle cx="11" cy="15.2" r="0.95" fill="currentColor" stroke="none"/><path d="M17.4 11.6V4.2M17.4 4.2 15.2 6.4M17.4 4.2l2.2 2.2"/></svg>',
    exam: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    bolt: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    ac: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 8.5h11a3 3 0 1 0-3-3"/><path d="M3 14h14a3 3 0 1 1-3 3"/><path d="M3 19.5h7.5"/></svg>',
    wifi: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2.5 8.5a15 15 0 0 1 19 0"/><path d="M5.5 12a10.5 10.5 0 0 1 13 0"/><path d="M8.5 15.4a6 6 0 0 1 7 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"/></svg>',
    card: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></svg>',
    cal: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 9.5h18"/></svg>',
    door: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><circle cx="13" cy="12" r="1" fill="currentColor" stroke="none"/></svg>',
    award: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5"/></svg>',
    map: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5z"/><path d="M9 4v13M15 6.5v13"/></svg>',
    pin: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    lock: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    id: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M5.8 16.5c.8-1.6 1.9-2.4 3.2-2.4s2.4.8 3.2 2.4M15 10h3M15 13.5h3"/></svg>',
    key: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="8" cy="14" r="4"/><path d="M11 11 20 2M17 5l2 2M14.5 7.5l2 2"/></svg>',
    shield: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    refresh: '<svg aria-hidden="true" viewBox="0 0 24 24"><g transform="rotate(45 12 12)"><path d="M19.5 12.2a7.5 7.5 0 1 1-7.5-7.5"/><path d="M16.4 4.7 10.9 1.5 10.9 7.9z" fill="currentColor" stroke="none"/></g></svg>',
    sun: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
    moon: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.2 14.5A8.2 8.2 0 0 1 9.5 3.8a8.2 8.2 0 1 0 10.7 10.7z"/></svg>',
    chevron: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    back: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg>',
    info: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/></svg>',
    logout: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H15"/><path d="M10 8l-4 4 4 4M6 12h9"/></svg>',
    venue: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2.5 6.5A2 2 0 0 1 4.5 4.5h15a2 2 0 0 1 2 2v3.3a2.2 2.2 0 0 0 0 4.4v3.3a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-3.3a2.2 2.2 0 0 0 0-4.4z"/><path d="M9.2 12.2l2.1 2.1 4-4.4"/></svg>',
    bus: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 11h16M7.5 18v2M16.5 18v2M8.5 14.5h.01M15.5 14.5h.01M9 4V2.5h6V4"/></svg>'
  };

  var MODULES = [
    { k: 'schedule', t: '我的课表', ic: I.schedule, c: 'bg-blue' },
    { k: 'exams', t: '考试安排', ic: I.exam, c: 'bg-red' },
    { k: 'venue', t: '场馆预约', ic: I.venue, c: 'bg-orange' },
    { k: 'shuttle', t: '班车预约', ic: I.bus, c: 'bg-purple' },
    { k: 'electricity', t: '宿舍电费', ic: I.bolt, c: 'bg-amber' },
    { k: 'net', t: '校园网认证', ic: I.wifi, c: 'bg-teal' },
    { k: 'network', t: '校园网信息', ic: I.switchbox, c: 'bg-cyan' },
    { k: 'card', t: '校园卡', ic: I.card, c: 'bg-green' },
    { k: 'rooms', t: '空教室', ic: I.door, c: 'bg-indigo' }
  ];
  function moduleOf(k) { for (var i = 0; i < MODULES.length; i++) if (MODULES[i].k === k) return MODULES[i]; return null; }
  function isGrad() { return !!(API.getStudentType && API.getStudentType() === 'graduate'); }
  function moduleAllowed(k) {
    if (!isGrad()) return true;
    return k !== 'exams' && k !== 'rooms';
  }

  var TITLES = {
    exams: '考试安排', electricity: '宿舍电费', network: '校园网信息',
    card: '校园卡', cardpay: '付款码', cardfound: '捡获卡招领', rooms: '空教室查询', calendar: '校历',
    jwgl: '教务系统', net: '校园网', eval: '期末评教', venue: '场馆预约', shuttle: '班车预约'
  };

  function bjDateOffset(days) {
    var d = new Date(Date.now() + 8 * 3600 * 1000 + (days || 0) * 86400000);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate());
  }

  var S = {
    route: 'home',
    tab: 'home',
    schedView: 'week',
    week: 1,
    rooms: { ninghe: false, weeks: [], days: [], sections: [],
             lh: '', lhnh: '', cdlb: '', cdmc: '', qszws: '', jszws: '',
             result: null, err: '', loading: false },
    venue: {
      tab: 'book', date: bjDateOffset(0), sport: 'badminton',
      campuses: [], campusId: '', places: [], selected: null,
      loading: false, err: '',
      archived: false, orders: [], ordersLoading: false, ordersErr: ''
    },
    shuttle: {
      tab: 'book', date: bjDateOffset(0), routeId: '',
      routes: [], trips: [], settings: null,
      uncertain: {}, submittingId: '', loading: false, err: '', _init: false,
      archived: false, orders: [], orderPage: 1, ordersHasMore: false,
      ordersLoading: false, ordersErr: '', timetableIdx: 0, timetableZoom: false
    },
    cardPay: {
      mode: 'pay', list: [], selectedIdx: 0, codes: [], expires: 60, left: 60,
      showNum: false, loading: false, err: '', timer: null, ws: null, wsCode: ''
    },
    cardOps: {
      cards: [], loading: false, err: '', account: '', kb: null, pinChars: [], kbErr: '', busy: false
    },
    cardFound: {
      keyword: '', list: [], total: 0, page: 1, loading: false, err: '', _init: false
    },
    cardRechargeAmt: '50'
  };

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }
  function openSheet(html) {
    var sh = $('#sheet'), panel = $('#sheet-panel');
    if (!sh || !panel) return;
    panel.innerHTML = '<div class="sheet-handle"></div>' + html;
    panel.scrollTop = 0;
    if (!sh.open) {
      if (sh.showModal) sh.showModal();
      else sh.setAttribute('open', '');
    }
  }
  function closeSheet() {
    var sh = $('#sheet');
    if (!sh || !sh.open) return;
    if (sh.close) sh.close();
    else sh.removeAttribute('open');
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loading(text) { return '<div class="loading-row"><span class="spinner"></span>' + (text || '加载中…') + '</div>'; }
  function empty(ico, text) { return '<div class="empty-state"><div class="es-ico">' + ico + '</div>' + text + '</div>'; }
  function fmtDate(d) { return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function weekdayName(n) { return ['周一', '周二', '周三', '周四', '周五', '周六', '周日'][n - 1]; }
  function weeksText(weeks) {
    weeks = (weeks && weeks.toSorted)
      ? weeks.toSorted(function (a, b) { return a - b; })
      : Array.from(weeks || []).sort(function (a, b) { return a - b; });
    if (!weeks.length) return '—';
    var parts = [], s = weeks[0], p = weeks[0];
    for (var i = 1; i <= weeks.length; i++) {
      if (i < weeks.length && weeks[i] === p + 1) { p = weeks[i]; continue; }
      parts.push(s === p ? String(s) : (s + '-' + p));
      if (i < weeks.length) { s = p = weeks[i]; }
    }
    return (parts.length === 1 && parts[0].indexOf('-') < 0) ? ('第 ' + parts[0] + ' 周') : (parts.join(',') + ' 周');
  }

  function soft(fn) {
    try { return Promise.resolve(fn()).catch(function () { return null; }); }
    catch (e) { return Promise.resolve(null); }
  }
  function num(v, digits) {
    if (v == null || v === '') return '—';
    var n = typeof v === 'number' ? v : Number(v);
    if (!isFinite(n)) return '—';
    return n.toFixed(digits == null ? 2 : digits);
  }
  function failCard(e) {
    var msg = (e && e.message) ? e.message : String(e);
    var hasCreds = API.hasCreds && API.hasCreds();
    var hint;
    if (/未登录|非 JSON|HTTP 30[123]|401|403/.test(msg)) {
      hint = hasCreds
        ? '会话已过期，已尝试自动重连通道。若仍失败，请点「重试」'
        : '会话失效或未登录，请重新登录后再试';
    } else if (/timeout|Timeout|failed to connect|Unable to resolve|unexpected end of stream|network/i.test(msg)) {
      hint = '网络不可达，已自动尝试切换通道（校内直连 ↔ WebVPN）';
    } else if (/接口未配置/.test(msg)) {
      hint = msg;
    } else {
      hint = msg;
    }
    var authBtns = hasCreds
      ? '<button type="button" class="btn-ghost btn-compact" data-act="wvconnect">连接 WebVPN</button>'
      : '<button type="button" class="btn-ghost btn-compact" data-act="gologin">去登录</button>';
    return '<div class="card flat" style="text-align:center;padding:26px 16px">' +
      '<div style="font-size:13px;color:var(--text-2);margin-bottom:6px">数据加载失败</div>' +
      '<div style="font-size:12px;color:var(--muted);line-height:1.6">' + esc(hint) + '</div>' +
      '<div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
        '<button type="button" class="btn-ghost neutral btn-compact" data-act="retry">重试</button>' +
        authBtns +
      '</div>' +
    '</div>';
  }


  function channelSheet() {
    var cur = API.CONFIG.CHANNEL;
    var opts = [
      { k: 'auto', t: '自动（默认）', s: '默认走 WebVPN：后台静默登录，失败自动回退校内直连' },
      { k: 'direct', t: '仅校内直连', s: '不登录 WebVPN，只用校园网内网地址' },
      { k: 'webvpn', t: '仅 WebVPN', s: '强制经 webvpn.cauc.edu.cn 访问' }
    ];
    return '<div style="font-size:16px;font-weight:700;margin-bottom:4px">网络通道</div>' +
      '<div class="long-press-tip" style="margin-bottom:12px">当前：' + API.channelLabel() +
      (API.canBypassCors() ? ' · 具备 Native HTTP' : ' · 浏览器环境（受 CORS 限制）') + '</div>' +
      opts.map(function (o) {
        return '<div class="list-item" role="button" tabindex="0" data-act="setchannel:' + o.k + '">' +
          '<div class="li-ico ' + (cur === o.k ? 'bg-blue' : 'bg-cyan') + '">' + I.link + '</div>' +
          '<div class="li-main"><div class="li-t">' + o.t + (cur === o.k ? ' ✓' : '') + '</div><div class="li-s">' + o.s + '</div></div>' +
          (cur === o.k ? '' : '<span class="chev">' + I.chevron + '</span>') + '</div>';
      }).join('');
  }

  function loginModeSheet() {
    var mode = API.getLoginMode();
    var opts = [
      { k: 'auto', t: '无感登录', s: '自动识别验证码；连续失败 ' + API.CONFIG.AUTO_FALLBACK_AFTER + ' 次后自动切到网页登录' + (API.hasSolver() ? '' : '（当前未内置识别引擎，会直接走网页登录）') },
      { k: 'webview', t: '网页登录', s: '在应用内打开登录页手填验证码，最稳妥' }
    ];
    return '<div style="font-size:16px;font-weight:700;margin-bottom:4px">登录方式</div>' +
      '<div class="long-press-tip" style="margin-bottom:12px">当前：' + (mode === 'auto' ? '无感登录' : '网页登录') +
      ' · 已连续失败 ' + API.getLoginFails() + ' 次</div>' +
      opts.map(function (o) {
        return '<div class="list-item" role="button" tabindex="0" data-act="loginmode:' + o.k + '">' +
          '<div class="li-ico ' + (mode === o.k ? 'bg-blue' : 'bg-indigo') + '">' + I.lock + '</div>' +
          '<div class="li-main"><div class="li-t">' + o.t + (mode === o.k ? ' ✓' : '') + '</div><div class="li-s">' + o.s + '</div></div>' +
          (mode === o.k ? '' : '<span class="chev">' + I.chevron + '</span>') +
        '</div>';
      }).join('');
  }

  var token = function () { return localStorage.getItem('cauc_token'); };
  function savedSid() { return localStorage.getItem('cauc_sid') || ''; }

  function renderLogin() {
    var mode = API.getLoginMode();
    var fallback = API.isFallback();
    var eff = API.effectiveLoginMode();
    var fails = API.getLoginFails();
    var hasSolver = API.hasSolver();

    var seg = '<div class="seg" style="margin-bottom:14px">' +
      '<button type="button" class="' + (!isGrad() ? 'on' : '') + '" data-act="stutype:undergraduate">本科生</button>' +
      '<button type="button" class="' + (isGrad() ? 'on' : '') + '" data-act="stutype:graduate">研究生</button>' +
    '</div>';

    var body;
    if (false) {
      if (API.hasNativeLogin()) {
        var items = ['webvpn', 'jwgl', 'network', 'ecard'].map(function (k) {
          var su = API.CONFIG.LOGIN_SYSTEMS[k];
          var on = API.isLogged(k);
          return '<div class="list-item" role="button" tabindex="0" data-act="native-login:' + k + '">' +
            '<div class="li-ico ' + (on ? 'bg-green' : 'bg-indigo') + '">' + I.lock + '</div>' +
            '<div class="li-main"><div class="li-t">' + esc(su.title) + (on ? ' ✓ 已登录' : '') + '</div>' +
            '<div class="li-s">' + esc(su.desc) + '</div></div>' +
            '<span class="chev">' + I.chevron + '</span></div>';
        }).join('');
        body =
          '<div class="banner' + (fallback ? ' warn' : '') + '"><div>' +
            (fallback
              ? '无感登录连续失败 <b>' + fails + '</b> 次，已自动切换到<b>网页登录</b>。'
              : '点下面任意一项，在应用内打开登录页（验证码手填）。') +
            '会话保存在本机，之后全部无感。' +
          '</div></div>' +
          '<div style="margin:0 0 12px">' + items + '</div>' +
          '<button class="btn-primary" data-act="login-done">我已登录，进入应用</button>' +
          (fallback ? '<button class="btn-ghost" data-act="loginreset">重置失败计数，回到无感登录</button>' : '');
      } else {
        body =
          '<div class="banner' + (fallback ? ' warn' : '') + '"><div>' +
            (fallback
              ? '无感登录连续失败 <b>' + fails + '</b> 次，已自动切换到<b>网页登录</b>。'
              : '在下方页面完成登录（含验证码）。') +
          '</div></div>' +
          '<div style="border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#fff">' +
            '<iframe id="login-frame" src="' + API.CONFIG.LOGIN_URLS.webvpn + '" ' +
              'style="width:100%;height:400px;border:0" referrerpolicy="no-referrer"></iframe>' +
          '</div>' +
          '<div class="long-press-tip" style="margin-top:8px;text-align:center">网页预览环境无法使用应用内登录页，请打包成 APK 使用</div>' +
          '<button class="btn-ghost" data-act="openlogin">在新窗口打开登录页</button>' +
          '<button class="btn-primary" data-act="login-done">我已完成登录，继续</button>' +
          (fallback ? '<button class="btn-ghost" data-act="loginreset">重置失败计数，回到无感登录</button>' : '');
      }
    } else {
      body =
        '<form id="login-form">' +
        '<div class="field">' +
          '<label for="in-sid">学号 / 账号</label>' +
          '<div class="inp-wrap">' + I.id + '<input id="in-sid" type="text" inputmode="numeric" enterkeyhint="next" placeholder="请输入学号" value="' + esc(savedSid()) + '" autocomplete="username"/></div>' +
        '</div>' +
        '<div class="field">' +
          '<label for="in-pwd">密码</label>' +
          '<div class="inp-wrap">' + I.key + '<input id="in-pwd" type="password" enterkeyhint="go" placeholder="请输入统一身份认证密码" autocomplete="current-password" value="' + esc((API.getCreds && API.getCreds().pwd) || '') + '"/>' +
            '<button type="button" class="pwd-toggle" id="toggle-pwd" aria-pressed="false" aria-label="显示密码">' +
              '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<button type="submit" class="btn-primary" id="btn-login">登 录</button>' +
        '</form>' +
        '<div class="login-secure">' + I.shield +
          '<div>密码仅用于<b>统一身份认证</b>与<b>校园网认证</b>，只存本会话、不落盘；校内/校外通道自动切换。</div>' +
        '</div>' +
        '<div class="login-note">登录后：校内自动一键认证校园网；校外自动切 WebVPN。账密只在本机保存，之后<b>不再重复询问</b>。</div>' +
        (token() ? '<div class="login-note" style="color:var(--warn,#b26a00)">为了校外自动登录，请再输入一次密码（只需这一次）。</div>' : '');
    }

    $('#app').innerHTML =
      '<div class="login-wrap">' +
        '<div class="login-head">' +
          '<div class="lg"><svg viewBox="0 0 64 64" width="34" height="34"><path d="M32 6 L54 20 V44 L32 58 L10 44 V20 Z" fill="none" stroke="#0B3D91" stroke-width="3" stroke-linejoin="round"/><path d="M32 22 L42 28 V40 L32 46 L22 40 V28 Z" fill="#0B3D91" opacity=".92"/></svg></div>' +
          '<h2>航大校园</h2>' +
          '<p>中国民航大学 · 校园助手</p>' +
        '</div>' +
        '<div class="login-card">' + seg + body +
          '<button type="button" class="btn-ghost" id="btn-demo">先看看演示（免登录）</button>' +
        '</div>' +
      '</div>';

    var form = $('#login-form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); doLogin(); });
    var tgl = $('#toggle-pwd');
    if (tgl) tgl.addEventListener('click', function () {
      var pw = $('#in-pwd');
      if (!pw) return;
      var show = pw.type === 'password';
      pw.type = show ? 'text' : 'password';
      tgl.setAttribute('aria-pressed', show ? 'true' : 'false');
      tgl.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
    });
    $('#btn-demo').onclick = function () {
      API.setMode('mock');
      localStorage.setItem('cauc_mode', 'mock');
      localStorage.setItem('cauc_token', 'demo-token');
      localStorage.setItem('cauc_sid', '23010086');
      enterApp();
    };
    var sEl = $('#in-sid');
    if (sEl) sEl.addEventListener('input', function () {
      var v = sEl.value.replace(/\D/g, '');
      if (v !== sEl.value) sEl.value = v;
    });
    if (sEl) sEl.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') { e.preventDefault(); var pw = $('#in-pwd'); if (pw) pw.focus(); }
    });
    var p = $('#in-pwd');
    if (p) p.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.isComposing || e.keyCode === 229)) e.preventDefault();
    });
  }

  function doLogin() {
    var sid = $('#in-sid').value.trim();
    var pwd = $('#in-pwd').value;
    var btn = $('#btn-login');
    if (!sid || !pwd) { toast('请输入学号与统一身份认证密码'); return; }

    btn.disabled = true; btn.textContent = '登录中…';
    API.login(sid, pwd).then(function (res) {
      localStorage.setItem('cauc_token', res.token);
      localStorage.setItem('cauc_sid', sid);
      API.clearLoginFails();
      $('#in-pwd').value = '';
      if (API.saveCreds) API.saveCreds(sid, pwd);
      (res.notes || []).forEach(function (n, i) { setTimeout(function () { toast(n); }, 400 * (i + 1)); });
      enterApp();
    }).catch(function (e) {
      var n = API.noteLoginFail();
      toast(e.message || '登录失败');
      if (API.isFallback()) {
        setTimeout(function () {
          toast('连续失败 ' + n + ' 次，已切换到网页登录');
          renderLogin();
        }, 900);
      } else {
        btn.disabled = false; btn.textContent = '登 录';
      }
    });
  }

  function enterApp() {
    $('#app').classList.remove('hidden');
    S.week = API.currentWeek();
    S.route = 'home'; S.tab = 'home';
    NAV.stack = ['home'];
    HOME.todayCount = null; HOME.todaySummary = ''; HOME.nextText = '';
    HOME.elec = null; HOME.elecUnit = null; HOME._elecAt = 0;
    HOME.netText = ''; HOME.netOk = false; HOME.netWarn = false;
    if (!API.isMock()) {
      (API.probeAndApply ? API.probeAndApply(true) : API.detect()).then(function () {
        var el = document.getElementById('h-status');
        if (el) el.innerHTML = homeStatusBar();
      }).catch(function () {});
      setTimeout(function () {
        if (API.wvVerifyNow) API.wvVerifyNow().catch(function () {});
      }, 0);
      setTimeout(function () {
        if (API.warmup) API.warmup().catch(function () {});
      }, 300);
    }
    renderShell();
  }

  function renderShell() {
    var isSub = ['home', 'schedule', 'services', 'mine'].indexOf(S.route) < 0;
    var title = isSub ? (TITLES[S.route] || '详情') : ({ home: '航大校园', schedule: '我的课表', services: '校园服务', mine: '个人中心' })[S.route];
    syncShellBar(title, isSub, '');
    $('#app').innerHTML =
      '<div class="content" id="content"></div>' +
      (isSub ? '' :
        '<div class="tabbar">' +
          tabBtn('home', I.home, '首页') + tabBtn('schedule', I.schedule, '课表') +
          tabBtn('services', I.grid, '服务') + tabBtn('mine', I.user, '我的') +
        '</div>');
    renderContent();
  }

  function syncShellBar(title, showBack, right) {
    try {
      var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
      if (LW && LW.setShellBar) {
        LW.setShellBar({ title: title, showBack: !!showBack, right: right || '' });
      }
    } catch (e) {}
  }

  window.__caucNativeAct = function (act) {
    try {
      var d = document.createElement('button');
      d.setAttribute('data-act', act);
      d.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(d);
      d.click();
      setTimeout(function () { try { d.remove(); } catch (e) {} }, 0);
    } catch (e) {}
  };
  function tabBtn(k, ic, label) { return '<button class="tab' + (S.tab === k ? ' active' : '') + '" data-act="tab:' + k + '">' + ic + '<span>' + label + '</span></button>'; }

  var NAV = { stack: ['home'] };
  function pushNav(route) {
    if (NAV.stack[NAV.stack.length - 1] !== route) NAV.stack.push(route);
    if (NAV.stack.length > 20) NAV.stack.splice(0, NAV.stack.length - 20);
  }
  function snapWeek() {
    var cw = API.currentWeek();
    if (S.week === cw) return false;
    S.week = cw;
    return true;
  }

  function go(route, opts) {
    pushNav(route);
    S.route = route;
    if (['home', 'schedule', 'services', 'mine'].indexOf(route) >= 0) S.tab = route;
    if (opts && opts.week) S.week = opts.week;
    else if (route === 'schedule') snapWeek();
    if (opts && opts.schedView) S.schedView = opts.schedView;
    var c = $('#content'); if (c) c.style.animation = 'none';
    renderShell(); window.scrollTo(0, 0);
  }

  function renderContent() {
    var c = $('#content'); if (!c) return;
    if (S.route !== 'cardpay') cardPayStop();
    c.innerHTML = loading();
    var map = {
      home: viewHome, schedule: viewSchedule, services: viewServices, mine: viewMine,
      exams: viewExams, electricity: viewElectricity, network: viewNetwork,
      card: viewCard, cardpay: viewCardPay, cardfound: viewCardFound, rooms: viewRooms, calendar: viewCalendar,
      jwgl: viewJwgl, net: viewNet, eval: viewEval, venue: viewVenue, shuttle: viewShuttle
    };
    try {
      (map[S.route] || viewHome)(c, renderContent._force);
    renderContent._force = false;
    } catch (e) {
      c.innerHTML = failCard(e);
    }
  }


  var HOME = { todayCount: null, todaySummary: '', nextText: '', elec: null, _elecAt: 0, netText: '', netOk: false, netWarn: false };

  var HOME_QUICK_EXCLUDE = { venue: true };
  function quickConf() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('cauc_home_quick') || 'null'); } catch (e) {}
    var list = [];
    if (Array.isArray(saved)) {
      saved.forEach(function (it) {
        if (!it || !it.k || HOME_QUICK_EXCLUDE[it.k]) return;
        for (var j = 0; j < list.length; j++) if (list[j].k === it.k) return;
        if (moduleOf(it.k)) list.push({ k: it.k, on: it.on !== false });
      });
    }
    MODULES.forEach(function (m) {
      if (HOME_QUICK_EXCLUDE[m.k]) return;
      for (var i = 0; i < list.length; i++) if (list[i].k === m.k) return;
      list.push({ k: m.k, on: true });
    });
    return list;
  }
  function quickSave(list) {
    try { localStorage.setItem('cauc_home_quick', JSON.stringify(list)); } catch (e) {}
  }

  var HOME_CARD_DEFS = [
    { k: 'status', t: '系统状态' },
    { k: 'hero',   t: '周次统计' },
    { k: 'net',    t: '校园网信息' },
    { k: 'quick',  t: '常用服务' },
    { k: 'course', t: '今日课程' },
    { k: 'exam',   t: '近期考试' }
  ];
  function homeCardConf() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('cauc_home_cards') || 'null'); } catch (e) {}
    var list = [];
    if (Array.isArray(saved)) {
      saved.forEach(function (it) {
        if (!it || !it.k) return;
        for (var j = 0; j < list.length; j++) if (list[j].k === it.k) return;
        for (var i = 0; i < HOME_CARD_DEFS.length; i++) {
          if (HOME_CARD_DEFS[i].k === it.k) { list.push({ k: it.k, on: it.on !== false }); return; }
        }
      });
    }
    HOME_CARD_DEFS.forEach(function (d) {
      for (var i = 0; i < list.length; i++) if (list[i].k === d.k) return;
      list.push({ k: d.k, on: true });
    });
    return list;
  }
  function homeCardSave(list) {
    try { localStorage.setItem('cauc_home_cards', JSON.stringify(list)); } catch (e) {}
  }

  function homeQuickCard() {
    var items = quickConf().filter(function (x) { return x.on && moduleAllowed(x.k); })
                           .map(function (x) { return moduleOf(x.k); })
                           .filter(Boolean);
    var grid = items.length
      ? '<div class="quick-grid">' +
          items.map(function (m) {
            return '<button class="quick" data-act="go:' + m.k + '"><span class="q-ico ' + m.c + '">' + m.ic + '</span><span class="q-label">' + m.t + '</span></button>';
          }).join('') +
        '</div>'
      : '<div class="today-empty"><div class="big">' + I.cards + '</div>常用服务已全部隐藏，点击右上角「编辑」恢复</div>';
    return '<div class="card"><div class="section-title">常用服务 <button type="button" class="more" data-act="homecards">编辑 ›</button></div>' + grid + '</div>';
  }
  var ELEC_METER = '照明';
  var ELEC_PAYTYPE = '1';

  function fillBlock(id, promise, render, errRender) {
    Promise.resolve(promise).then(function (r) {
      var el = document.getElementById(id);
      if (!el) return;
      var html = render(r);
      if (html != null) el.innerHTML = html;
    }).catch(function (e) {
      var el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = errRender ? errRender(e) : blockErr(e);
    });
  }

  function blockErr(e) {
    var msg = (e && e.message) ? e.message : String(e);
    var short = msg.length > 70 ? msg.slice(0, 70) + '…' : msg;
    return '<div class="card flat" style="padding:14px 16px">' +
      '<div style="font-size:12.5px;color:var(--muted);line-height:1.6">' + esc(short) + '</div>' +
      '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' +
        '<button type="button" class="btn-ghost neutral btn-compact sm" data-act="retry">重试</button>' +
        '<button type="button" class="btn-ghost btn-compact sm" data-act="testjwgl">探测教务系统</button>' +
      '</div>' +
    '</div>';
  }

  function heroHtml(stu, today) {
    stu = stu || {};
    var badge = HOME.nextText || '查看课表';
    var netTxt = HOME.netText || '查看';
    var netCls = HOME.netOk ? ' ok' : (HOME.netWarn ? ' warn' : '');
    return '<div class="hero">' +
      '<div class="hero-meta">' +
        '<span class="hero-week">第 ' + S.week + ' 周 · ' + esc(API.CONFIG.SEMESTER) + '</span>' +
        '<button type="button" class="hero-badge" id="h-next-course" data-act="go:schedule">' + esc(badge) + '</button>' +
      '</div>' +
      '<button type="button" class="hero-focus" data-act="go:schedule">' +
        '<div class="hf-main">' +
          '<span class="hf-num" id="h-stat-course">—</span>' +
          '<span class="hf-unit">节 · 今日课程</span>' +
        '</div>' +
        '<span class="hf-sub" id="h-stat-course-sub">' + esc(HOME.todaySummary || '点击查看周课表') + '</span>' +
      '</button>' +
      '<div class="hero-tiles">' +
        '<button type="button" class="hero-tile" data-act="go:electricity">' +
          '<span class="ht-k">照明电费</span>' +
          '<span class="ht-v" id="h-stat-elec">—</span>' +
        '</button>' +
        '<button type="button" class="hero-tile" data-act="go:network">' +
          '<span class="ht-k">校园网</span>' +
          '<span class="ht-v' + netCls + '" id="h-stat-net">' + esc(netTxt) + '</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  }

  function updateHomeCourseMeta(todays) {
    HOME.todayCount = todays.length;
    if (!todays.length) {
      HOME.nextText = '今日无课';
      HOME.todaySummary = '点击查看周课表';
      return;
    }
    HOME.todaySummary = todays.map(function (x) { return x.name; }).slice(0, 2).join(' · ') + (todays.length > 2 ? ' 等' : '');
    var bj = new Date(Date.now() + 8 * 3600 * 1000);
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var nowHm = p2(bj.getUTCHours()) + ':' + p2(bj.getUTCMinutes());
    var next = null;
    for (var i = 0; i < todays.length; i++) {
      var c = todays[i];
      var sEnd = API.SECTIONS[c.end - 1] || {};
      var endHm = String(sEnd.e || sEnd.t || '').slice(0, 5);
      if (!endHm || endHm >= nowHm) { next = c; break; }
    }
    if (!next) {
      HOME.nextText = '今日已结课';
      return;
    }
    var t0 = String((API.SECTIONS[next.start - 1] || {}).t || '').slice(0, 5);
    var parts = ['下节'];
    if (t0) parts.push(t0);
    if (next.room) parts.push(next.room);
    else if (next.name) parts.push(next.name);
    HOME.nextText = parts.join(' ');
  }

  function paintHeroStats() {
    var a = document.getElementById('h-stat-course');
    if (a) a.textContent = (HOME.todayCount == null) ? '—' : String(HOME.todayCount);
    var sub = document.getElementById('h-stat-course-sub');
    if (sub && HOME.todaySummary) sub.textContent = HOME.todaySummary;
    var nx = document.getElementById('h-next-course');
    if (nx && HOME.nextText) nx.textContent = HOME.nextText;
    var b = document.getElementById('h-stat-elec');
    if (b) b.textContent = (HOME.elec == null) ? '—' : (num(HOME.elec, 1) + ' ' + (HOME.elecUnit || '度'));
    var netEl = document.getElementById('h-stat-net');
    if (netEl && HOME.netText) {
      netEl.textContent = HOME.netText;
      netEl.className = 'ht-v' + (HOME.netOk ? ' ok' : (HOME.netWarn ? ' warn' : ''));
    }
  }

  function homeStatusBar() {
    var mock = API.isMock();
    var probe = (API.probeLabel ? API.probeLabel() : '尚未探测');
    var chLabel = API.channelLabel ? API.channelLabel() : '';
    var ok = probe.indexOf('已登录，通道就绪') >= 0 || probe.indexOf('可达（校内') >= 0;
    var cls = mock ? 'warn' : (ok ? 'ok' : 'err');
    var probeShort = esc(probe).replace(/^教务系统：/, '').replace(/，通道就绪$/, '');
    var oneLine = mock
      ? '<b>演示数据</b>（点「我的 → 数据源」切回真实）'
      : '<b>学校真实系统</b> · ' + probeShort;
    return '<div class="status-pill ' + cls + '" data-sig="' + esc(probe + '|' + chLabel) + '">' +
      '<div class="sp-left">' +
        '<span class="sp-dot" aria-hidden="true"></span>' +
        '<span class="sp-txt">' + oneLine + '</span>' +
      '</div>' +
      '<button type="button" class="sp-btn" data-act="testjwgl">重测</button>' +
    '</div>';
  }

  function loadHomeExams() {
    if (isGrad()) {
      var hx = document.getElementById('h-exam');
      if (hx) hx.replaceChildren();
      return;
    }
    fillBlock('h-exam', API.getExams(), function (exams) {
      exams = exams || [];
      var upcoming = exams.filter(function (e) { return e && !/已结束/.test(e.status || ''); });
      var doneCount = exams.length - upcoming.length;
      var moreLabel = (upcoming.length && doneCount > 0) ? ('全部 ' + exams.length + ' 场 ›') : '全部 ›';
      var body;
      if (upcoming.length) {
        body = upcoming.slice(0, 2).map(function (e) { return examMini(e); }).join('');
      } else if (doneCount > 0) {
        body = '<div class="exam-mini-empty" role="button" tabindex="0" data-act="go:exams">' +
          '<span>近期考试已全部结束（' + doneCount + ' 场）</span>' +
          '<span class="eme-link">回看记录 ›</span>' +
        '</div>';
      } else {
        body = empty(I.exam, '本学期暂无考试安排');
      }
      return '<div class="card"><div class="section-title">即将到来的考试 <button type="button" class="more" data-act="go:exams">' + moreLabel + '</button></div>' +
        body + '</div>';
    }, function (e) {
      return '<div class="card"><div class="section-title">即将到来的考试</div>' + blockErr(e) + '</div>';
    });
  }

  function loadHomeTodayCount() {
    var today = API.dayOfWeek(new Date());
    Promise.resolve(API.getWeekCourses(S.week)).then(function (courses) {
      courses = courses || [];
      var todays = courses.filter(function (x) { return x.day === today; })
                          .sort(function (a, b) { return a.start - b.start; });
      updateHomeCourseMeta(todays);
      setTimeout(paintHeroStats, 0);
    }).catch(function () {});
  }

  function loadHomeCourses() {
    if (!document.getElementById('h-course')) {
      if (document.getElementById('h-stat-course')) loadHomeTodayCount();
      return;
    }
    var today = API.dayOfWeek(new Date());
    fillBlock('h-course', API.getWeekCourses(S.week), function (courses) {
      courses = courses || [];
      var todays = courses.filter(function (x) { return x.day === today; })
                          .sort(function (a, b) { return a.start - b.start; });
      updateHomeCourseMeta(todays);
      setTimeout(paintHeroStats, 0);
      if (!courses.length) return '';
      return '<div class="card"><div class="section-title">今日课程 <span class="more">' +
        fmtDate(new Date()) + ' ' + weekdayName(today) + '</span></div>' +
        (todays.length ? todays.map(function (x) { return courseRowHtml(x); }).join('') :
          '<div class="today-empty"><div class="big">' + I.schedule + '</div>今日暂无课程</div>') +
        '</div>';
    }, function (e) {
      return '<div class="card"><div class="section-title">今日课程 <span class="more">' +
        fmtDate(new Date()) + ' ' + weekdayName(today) + '</span></div>' + blockErr(e) + '</div>';
    });
  }

  function viewHome(c) {
    snapWeek();
    var today = API.dayOfWeek(new Date());
    var conf = homeCardConf();
    var on = {};
    conf.forEach(function (x) { on[x.k] = x.on; });

    if (!conf.some(function (x) { return x.on; })) {
      c.innerHTML =
        '<div class="card flat" style="text-align:center;padding:30px 16px">' +
          '<div class="today-empty" style="padding:4px 0"><div class="big">' + I.cards + '</div>首页的所有卡片都已隐藏</div>' +
          '<button type="button" class="btn-ghost btn-compact" data-act="homecards">去设置</button>' +
        '</div>';
      return;
    }

    var chunk = {
      status: function () { return '<div id="h-status">' + homeStatusBar() + '</div>'; },
      hero: function () { return '<div id="h-hero">' + heroHtml(null, today) + '</div>'; },
      net: function () { return '<div id="h-net">' + loading('正在读取网络信息…') + '</div>'; },
      quick: function () { return homeQuickCard(); },
      course: function () { return '<div id="h-course"></div>'; },
      exam: function () { return isGrad() ? '' : '<div id="h-exam"></div>'; }
    };
    var html = '';
    conf.forEach(function (x) { if (x.on && chunk[x.k]) html += chunk[x.k](); });
    c.innerHTML = html;

    if (on.status && API.probeAndApply) {
      API.probeAndApply().then(function () {
        var el = document.getElementById('h-status');
        if (el) el.innerHTML = homeStatusBar();
      }).catch(function () {});
    }

    if (on.net) {
      fillBlock('h-net', API.getNetOverview(false), function (n) {
        setTimeout(function () { patchNetCard(n); }, 0);
        return netMiniCard(n);
      }, function (e) {
        return '<div class="card"><div class="section-title">校园网信息</div>' +
          '<div class="long-press-tip" style="padding:4px 0 8px">暂时读不到网络信息：' +
          esc(String((e && e.message) || e)).slice(0, 80) + '</div>' +
          '<button type="button" class="btn-ghost btn-compact sm" data-act="netrefresh">重试</button></div>';
      });

      refreshHomeDevices(false);
    }

    if (on.course || on.hero) loadHomeCourses();

    if (on.hero) {
      var elecTtl = (API.getCacheTtlMin ? API.getCacheTtlMin('elec', 5) : 5) * 60 * 1000;
      if (HOME.elec != null && HOME._elecAt && (Date.now() - HOME._elecAt) < elecTtl) {
        paintHeroStats();
      } else {
        Promise.resolve(API.getElectricity ? API.getElectricity() : null).then(function (r) {
          var v = (r && r.light && r.light.remain != null) ? Number(r.light.remain) : null;
          if (v != null) {
            HOME.elec = v;
            HOME.elecUnit = (r.light && r.light.unit) || '度';
            HOME._elecAt = Date.now();
            setTimeout(paintHeroStats, 0);
          }
        }).catch(function () {});
      }
      if (!on.net && API.netStatus) {
        Promise.resolve(API.netStatus()).then(syncHeroNet).catch(function () {});
      }
    }

    if (on.exam) loadHomeExams();
  }

  function homeCardsSheet() {
    var list = homeCardConf();
    function titleOf(k) {
      for (var i = 0; i < HOME_CARD_DEFS.length; i++) if (HOME_CARD_DEFS[i].k === k) return HOME_CARD_DEFS[i].t;
      return k;
    }
    var rows = list.map(function (it, idx) {
      return '<div class="list-item">' +
        '<div class="li-main"><div class="li-t">' + esc(titleOf(it.k)) + '</div></div>' +
        '<button class="card-arr' + (idx === 0 ? ' dim' : '') + '" data-act="homecard:up:' + it.k + '" aria-label="上移">↑</button>' +
        '<button class="card-arr' + (idx === list.length - 1 ? ' dim' : '') + '" data-act="homecard:down:' + it.k + '" aria-label="下移">↓</button>' +
        '<button type="button" role="switch" aria-checked="' + (it.on ? 'true' : 'false') + '" aria-label="切换' + esc(titleOf(it.k)) + '" class="home-switch' + (it.on ? ' on' : '') + '" data-act="homecard:toggle:' + it.k + '"></button>' +
      '</div>';
    }).join('');
    var qlist = quickConf();
    var qrows = qlist.map(function (it, idx) {
      var m = moduleOf(it.k) || {};
      return '<div class="list-item">' +
        '<div class="li-main"><div class="li-t">' + esc(m.t || it.k) + '</div></div>' +
        '<button class="card-arr' + (idx === 0 ? ' dim' : '') + '" data-act="homequick:up:' + it.k + '" aria-label="上移">↑</button>' +
        '<button class="card-arr' + (idx === qlist.length - 1 ? ' dim' : '') + '" data-act="homequick:down:' + it.k + '" aria-label="下移">↓</button>' +
        '<button type="button" role="switch" aria-checked="' + (it.on ? 'true' : 'false') + '" aria-label="切换' + esc(m.t || it.k) + '" class="home-switch' + (it.on ? ' on' : '') + '" data-act="homequick:toggle:' + it.k + '"></button>' +
      '</div>';
    }).join('');
    return '<div style="font-size:16px;font-weight:700;margin-bottom:4px">自定义首页卡片</div>' +
      '<div class="long-press-tip" style="margin-bottom:12px">开关控制显示与隐藏，箭头调整排列顺序，修改即时生效</div>' +
      '<div class="card flat" style="padding:4px 16px">' + rows + '</div>' +
      '<div style="font-size:16px;font-weight:700;margin:18px 0 4px">常用服务入口</div>' +
      '<div class="long-press-tip" style="margin-bottom:12px">控制首页常用服务显示的图标与排列顺序</div>' +
      '<div class="card flat" style="padding:4px 16px">' + qrows + '</div>' +
      '<button type="button" class="btn-ghost" style="margin-top:16px" data-act="homecard:reset">恢复默认</button>';
  }

  var CACHE_TTL_DEFS = [
    { k: 'kb',      t: '课表',           def: 1440, s: '课表本地内存缓存' },
    { k: 'profile', t: '个人信息',       def: 43200, s: '学籍基本信息；切换账号后建议临时设为实时刷新' },
    { k: 'devices', t: '校园网在线设备', def: 3,  s: '短时缓存，点击刷新按钮时始终实时获取' },
    { k: 'exams',   t: '考试安排',       def: 1440, s: '考试时间与地点缓存' },
    { k: 'elec',    t: '宿舍电费',       def: 5,  s: '余量信息缓存；充值后可点击刷新立即更新' },
    { k: 'ip',      t: '公网 IP',        def: 10, s: '仅在充值下单时用于校准设备地址' }
  ];
  var TTL_UNITS = [
    { k: 'sec', t: '秒', s: 1 },
    { k: 'min', t: '分钟', s: 60 },
    { k: 'hour', t: '小时', s: 3600 },
    { k: 'day', t: '天', s: 86400 },
    { k: 'week', t: '周', s: 604800 },
    { k: 'month', t: '月', s: 2592000 },
    { k: 'year', t: '年', s: 31536000 }
  ];
  function ttlSecToNumUnit(sec) {
    if (!sec) return { n: 0, u: 'min' };
    for (var i = TTL_UNITS.length - 1; i >= 0; i--) {
      if (sec % TTL_UNITS[i].s === 0) return { n: sec / TTL_UNITS[i].s, u: TTL_UNITS[i].k };
    }
    return { n: sec, u: 'sec' };
  }
  function ttlSecText(sec) {
    if (!sec) return '实时';
    var r = ttlSecToNumUnit(sec), ut = '秒';
    for (var i = 0; i < TTL_UNITS.length; i++) { if (TTL_UNITS[i].k === r.u) ut = TTL_UNITS[i].t; }
    if (r.u === 'month') return r.n + ' 个月';
    return r.n + ' ' + ut;
  }
  function ttlApply(key) {
    var ne = $('#ttl-num-' + key), ue = $('#ttl-u-' + key);
    if (!ne || !ue) return null;
    var n = parseFloat(ne.value);
    if (isNaN(n) || n < 0) n = 0;
    if (n > 9999) n = 9999;
    var sec = 0;
    for (var i = 0; i < TTL_UNITS.length; i++) { if (TTL_UNITS[i].k === ue.value) sec = Math.round(n * TTL_UNITS[i].s); }
    var conf = {};
    try { conf = JSON.parse(localStorage.getItem('cauc_cache_ttl') || '{}'); } catch (e) {}
    conf[key] = sec;
    try { localStorage.setItem('cauc_cache_ttl', JSON.stringify(conf)); } catch (e) {}
    var cur = $('#ttl-cur-' + key);
    if (cur) cur.textContent = ttlSecText(sec);
    return sec;
  }
  function cacheTtlSheet() {
    var cur = {};
    try { cur = JSON.parse(localStorage.getItem('cauc_cache_ttl') || '{}'); } catch (e) {}
    var blocks = CACHE_TTL_DEFS.map(function (d) {
      var effSec = (cur[d.k] == null) ? d.def * 60 : Number(cur[d.k]) || 0;
      var r = ttlSecToNumUnit(effSec);
      return '<div style="margin:14px 0 6px">' +
          '<div style="font-size:14px;font-weight:600">' + esc(d.t) +
            '<span id="ttl-cur-' + d.k + '" style="font-weight:400;font-size:12px;color:var(--muted)"> · 当前 ' + ttlSecText(effSec) + '（默认 ' + ttlSecText(d.def * 60) + '）</span></div>' +
          '<div class="long-press-tip">' + esc(d.s) + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;align-items:center">' +
          '<input id="ttl-num-' + d.k + '" class="txt-in" type="number" inputmode="decimal" min="0" step="any" value="' + r.n + '" style="flex:1;min-width:0"/>' +
          '<select id="ttl-u-' + d.k + '" class="txt-in" style="flex:1;min-width:0">' +
            TTL_UNITS.map(function (u) { return '<option value="' + u.k + '"' + (r.u === u.k ? ' selected' : '') + '>' + u.t + '</option>'; }).join('') +
          '</select>' +
        '</div>';
    }).join('');
    return '<div style="font-size:16px;font-weight:700;margin-bottom:4px">缓存时长</div>' +
      '<div class="long-press-tip" style="margin-bottom:4px">按分类设置缓存有效期（0 表示实时获取），修改后即时生效</div>' +
      blocks +
      '<button type="button" class="btn-ghost" style="margin-top:16px" data-act="ttlreset">恢复默认</button>';
  }

  function courseRowHtml(x) {
    return '<div class="course-row" role="button" tabindex="0" data-act="courseslot:' + x.id + '">' +
      '<div class="cr-time"><div class="s">' + x.start + '-' + x.end + '</div><div class="e">' + (API.SECTIONS[x.start - 1] || {}).t + '</div></div>' +
      '<div class="cr-bar" style="background:' + x.hex + '"></div>' +
      '<div class="cr-main"><div class="cr-name">' + esc(x.name) + '</div>' +
      '<div class="cr-info"><span>' + esc(x.teacher) + '</span><span>' + esc(x.room) + '</span><span>' + esc(weeksText(x.weeks)) + '</span></div></div>' +
      '</div>';
  }
  function examMini(e) {
    var wk = examWeekday(e);
    var cd = e.status === '未开始' ? examCountdown(e) : '';
    var label = cd || e.status || '';
    var live = /进行中/.test(e.status || '');
    var urgent = /今天|明天/.test(label);
    var bCls = live ? 'live' : (urgent ? 'urgent' : 'soon');
    var dotSty = e.hex ? (' style="background:' + esc(e.hex) + '"') : '';
    var seatTx = String(e.seat == null ? '' : e.seat).trim();
    if (seatTx && seatTx.indexOf('座') < 0 && seatTx.indexOf('号') < 0) seatTx = seatTx + '号座';
    var dateShort = (e.date && e.date.length >= 10) ? e.date.slice(5) : (e.date || '');
    var metaParts = [];
    if (dateShort) metaParts.push(esc(dateShort) + (wk ? ' ' + esc(wk) : ''));
    if (e.time) metaParts.push(esc(e.time));
    if (e.room) metaParts.push(esc(e.room));
    return '<div class="exam-mini" role="button" tabindex="0" data-act="go:exams">' +
      '<div class="em-top">' +
        '<div class="em-title"><span class="ex-dot"' + dotSty + '></span><span class="em-name">' + esc(e.course) + '</span></div>' +
        (label ? '<span class="ex-badge ' + bCls + '">' + esc(label) + '</span>' : '') +
      '</div>' +
      '<div class="em-meta">' +
        '<span class="em-info">' + metaParts.join(' · ') + '</span>' +
        (seatTx ? '<span class="em-seat">' + esc(seatTx) + '</span>' : '') +
      '</div>' +
    '</div>';
  }

  function viewSchedule(c) {
    Promise.all([S.schedView === 'week' ? API.getWeekCourses(S.week) : API.getAllCourses()]).then(function (r) {
      var head =
        '<div class="seg">' +
          '<button class="' + (S.schedView === 'week' ? 'on' : '') + '" data-act="schedview:week">周课表</button>' +
          '<button class="' + (S.schedView === 'all' ? 'on' : '') + '" data-act="schedview:all">总课表</button>' +
        '</div>';
      if (S.route !== 'schedule') return;
      c.innerHTML = head + (S.schedView === 'week' ? weekTable(r[0]) : allTable(r[0]));
    }).catch(function (e) {
      if (S.route !== 'schedule') return;
      if (e && e.code === 'GRAD_CAPTCHA' && e.imageBase64) openSheet(gradCaptchaSheet(e.imageBase64));
      c.innerHTML = failCard(e);
    });
  }

  function weekTable(courses) {
    var mon = API.weekStartDate(S.week), today = API.dayOfWeek(new Date()), curW = API.currentWeek();
    var head = '<div class="sched-head"><div class="sh-d"></div>';
    for (var d = 1; d <= 7; d++) {
      var dd = new Date(mon); dd.setDate(dd.getDate() + (d - 1));
      head += '<div class="sh-d' + (d === today && S.week === curW ? ' today' : '') + '">' + weekdayName(d).replace('周', '') + '<span class="dd">' + (dd.getMonth() + 1) + '/' + dd.getDate() + '</span></div>';
    }
    head += '</div>';

    var body = '<div class="sched-body"><div class="sched-col">';
    for (var s = 1; s <= 10; s++) {
      var sec = API.SECTIONS[s - 1] || {};
      body += '<div class="slot-num">' + String(sec.t || '').slice(0, 5) + '<b>' + s + '</b></div>';
    }
    body += '</div>';

    for (var d2 = 1; d2 <= 7; d2++) {
      var isToday = (d2 === today && S.week === curW);
      body += '<div class="sched-day" style="position:relative">';
      for (var s2 = 1; s2 <= 10; s2++) body += '<div class="slot-cell' + (isToday ? ' today' : '') + '"></div>';
      var bySlot = {}, slotOrder = [];
      courses.filter(function (x) { return x.day === d2; }).forEach(function (x) {
        var k = x.start + '-' + x.end;
        if (!bySlot[k]) { bySlot[k] = []; slotOrder.push(k); }
        bySlot[k].push(x);
      });
      slotOrder.forEach(function (k) {
        var arr = bySlot[k], n = arr.length;
        arr.forEach(function (x, i) {
          var top = (x.start - 1) * 52 + 2, h = (x.end - x.start + 1) * 52 - 4;
          var cIdx = (x.color != null && !isNaN(Number(x.color))) ? (Math.abs(Number(x.color)) % 8) : 0;
          var sty = 'top:' + top + 'px;height:' + h + 'px';
          if (n > 1) sty += ';left:calc(' + (i * 100 / n) + '% + 2.5px);width:calc(' + (100 / n) + '% - 5px);right:auto';
          body += '<div class="course-block cb-' + cIdx + '" role="button" tabindex="0" data-act="courseslot:' + x.id + '" style="' + sty + '">' +
            '<div class="cb-name">' + esc(x.name) + '</div>' +
            '<div class="cb-room">' + esc(x.room) + '</div>' +
          '</div>';
        });
      });
      body += '</div>';
    }
    body += '</div>';

    var sw =
      '<div class="week-switch">' +
        '<button class="ws-btn" aria-label="上一周" data-act="week:-1"' + (S.week <= 1 ? ' disabled' : '') + '><svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transform:rotate(180deg)"><path d="M9 6l6 6-6 6"/></svg></button>' +
        '<div class="ws-center"><div class="w1">第 ' + S.week + ' 周</div><div class="w2">' +
          (function () { var e = new Date(mon); e.setDate(e.getDate() + 6); return fmtDate(mon) + ' - ' + fmtDate(e); })() +
          ' · 共 ' + API.CONFIG.TOTAL_WEEKS + ' 周</div></div>' +
        '<button class="ws-btn" aria-label="下一周" data-act="week:1"' + (S.week >= API.CONFIG.TOTAL_WEEKS ? ' disabled' : '') + '><svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M9 6l6 6-6 6"/></svg></button>' +
      '</div>';

    return sw + '<div class="sched-wrap">' + head + body + '</div>' +
      '<div class="long-press-tip" style="text-align:center;margin-top:12px">点击课程查看详情 · 左右滑动或点箭头切换周次</div>';
  }

  function mergeSlots(rows) {
    var map = {}, list = [];
    (rows || []).forEach(function (s) {
      var k = s.day + '-' + s.start + '-' + s.end;
      if (!map[k]) { map[k] = { day: s.day, start: s.start, end: s.end, room: s.room || '', weeks: [] }; list.push(map[k]); }
      var t = map[k];
      (s.weeks || []).forEach(function (w) { if (t.weeks.indexOf(w) < 0) t.weeks.push(w); });
      if (!t.room && s.room) t.room = s.room;
    });
    list.forEach(function (t) { t.weeks.sort(function (a, b) { return a - b; }); });
    list.sort(function (a, b) { return (a.day - b.day) || (a.start - b.start); });
    return list;
  }

  function allTable(courses) {
    if (!courses.length) return empty(I.schedule, '暂无课程');
    var byCourse = [], idx = {};
    courses.forEach(function (c) {
      var k = c.groupKey || c.id;
      if (!idx[k]) { idx[k] = { head: c, rows: [] }; byCourse.push(idx[k]); }
      idx[k].rows.push(c);
    });
    var groups = { '必修': [], '选修': [], '实践': [] };
    byCourse.forEach(function (g) { (groups[g.head.type] || groups['必修']).push(g); });
    var html = '<div class="card">';
    ['必修', '选修', '实践'].forEach(function (k) {
      if (!groups[k].length) return;
      html += '<div class="section-title">' + k + '课 <span class="more">' + groups[k].length + ' 门</span></div>';
      groups[k].forEach(function (g) {
        var x = g.head;
        var slots = mergeSlots(g.rows);
        var rooms = [];
        slots.forEach(function (t) { if (t.room && rooms.indexOf(t.room) < 0) rooms.push(t.room); });
        html += '<div class="all-course" role="button" tabindex="0" data-act="course:' + x.id + '">' +
          '<div class="ac-bar" style="background:' + x.hex + '"></div>' +
          '<div class="ac-main"><div class="ac-name">' + esc(x.name) + '</div>' +
          '<div class="ac-tags">' +
            '<span class="tag">' + num(x.credits, 1) + ' 学分</span>' +
            slots.map(function (t) {
              return '<span class="tag grey">' + weekdayName(t.day) + ' ' + t.start + '-' + t.end + '节 · ' + esc(weeksText(t.weeks)) + '</span>';
            }).join('') +
            (rooms.length ? '<span class="tag grey">' + esc(rooms.join(' / ')) + '</span>' : '') +
            '<span class="tag grey">' + esc(x.teacher) + '</span>' +
          '</div></div>' +
          '<span class="chev">' + I.chevron + '</span>' +
        '</div>';
      });
    });
    html += '</div>';
    var total = byCourse.reduce(function (a, g) { return a + (Number(g.head.credits) || 0); }, 0);
    html += '<div class="card flat" style="text-align:center;color:var(--text-2);font-size:13px">本学期共 <b>' + byCourse.length + '</b> 门课程，合计 <b>' + num(total, 1) + '</b> 学分</div>';
    html += '<div style="text-align:center;margin-top:12px">' +
      '<button type="button" class="btn-ghost btn-compact" data-act="kbpdf">下载课表 PDF</button></div>';
    return html;
  }

  var EVAL_URL = 'https://www.cauc.edu.cn/jxpj/inspection_mobile/result_endingClassList.html?type=XSJKPJ';

  function jxpjLoginThenOpen(title, extra) {
    var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
    var c = (API.getCreds && API.getCreds()) || {};
    function openIt(autoFill) {
      var o = {
        url: EVAL_URL, title: title, browse: true, mapCampus: false,
        user: c.sid || '', pwd: c.pwd || '', auto: !!autoFill
      };
      if (extra) for (var k in extra) if (extra.hasOwnProperty(k)) o[k] = extra[k];
      if (LW && LW.open) {
        LW.open(o).catch(function (e) { toast('无法打开：' + ((e && e.message) || e)); });
      } else { window.open(EVAL_URL, '_blank'); }
    }
    if (!c.sid || !c.pwd) { openIt(false); return; }
    toast('正在登录评教系统…');
    API.jxpjLogin(c.sid, c.pwd).then(function (r) {
      if (r && r.ok) { toast('评教系统已登录'); openIt(false); return; }
      if (r && r.needCaptcha) toast('需要输入验证码，请在页面中完成登录');
      else if (r && r.message) toast(r.message);
      openIt(true);
    }).catch(function () { openIt(true); });
  }

  function showCourse(id, compact) {
    Promise.all([API.getAllCourses()]).then(function (r) {
      var all = r[0] || [];
      var x = all.filter(function (c) { return c.id === id; })[0]; if (!x) return;

      if (compact) {
        var t0 = (API.SECTIONS[x.start - 1] || {}).t || '';
        openSheet(
          '<div style="font-size:17px;font-weight:700;margin-bottom:14px">' + esc(x.name) + '</div>' +
          '<div class="kv"><span class="k">上课时间</span><span class="v">' +
            weekdayName(x.day) + ' 第 ' + x.start + '-' + x.end + ' 节' + (t0 ? ' · ' + esc(t0) : '') +
          '</span></div>' +
          '<div class="kv"><span class="k">上课地址</span><span class="v">' + esc(x.room || '—') + '</span></div>' +
          '<div class="kv"><span class="k">授课教师</span><span class="v">' + esc(x.teacher || '—') + '</span></div>' +
          '<div class="kv"><span class="k">学分</span><span class="v">' +
            (x.credits ? x.credits : '—') + '</span></div>' +
          '<button class="btn-primary" style="margin-top:18px" data-act="closesheet">知道了</button>'
        );
        return;
      }

      var key = x.groupKey || x.id;
      var mine = all.filter(function (c) { return (c.groupKey || c.id) === key; });
      var slots = mergeSlots(mine);
      var slotRows = slots.map(function (t) {
        var isCur = (t.day === x.day && t.start === x.start && t.end === x.end);
        var t1 = (API.SECTIONS[t.start - 1] || {}).t || '';
        return '<div class="kv"' + (isCur ? ' style="font-weight:600"' : '') + '>' +
          '<span class="k">' + weekdayName(t.day) + ' 第 ' + t.start + '-' + t.end + ' 节' + (isCur ? '（本节）' : '') + '</span>' +
          '<span class="v">' + esc(weeksText(t.weeks)) +
            (t1 ? '<br><span style="color:var(--muted);font-size:12px">' + esc(t1) + '</span>' : '') +
            (t.room ? '<br><span style="color:var(--muted);font-size:12px">' + esc(t.room) + '</span>' : '') +
          '</span></div>';
      }).join('');
      openSheet(
        '<div style="display:flex;gap:12px;align-items:center;margin-bottom:16px">' +
          '<div style="width:6px;height:44px;border-radius:6px;background:' + x.hex + '"></div>' +
          '<div><div style="font-size:18px;font-weight:700">' + esc(x.name) + '</div>' +
          '<div class="long-press-tip">' + esc(x.type) + ' · ' + num(x.credits, 1) + ' 学分</div></div>' +
        '</div>' +
        '<div class="kv"><span class="k">授课教师</span><span class="v">' + esc(x.teacher) + '</span></div>' +
        (slots.length > 1 ? '<div class="long-press-tip" style="margin:4px 0 2px">上课时间（共 ' + slots.length + ' 段）</div>' : '') +
        slotRows +
        '<button class="btn-primary" style="margin-top:18px" data-act="closesheet">知道了</button>'
      );
    }).catch(function (e) {
      toast('课程详情加载失败：' + String((e && e.message) || e).slice(0, 60));
    });
  }

  function serviceRow(item) {
    return '<div class="list-item" role="button" tabindex="0" data-act="' + esc(item.act) + '">' +
      '<div class="li-ico ' + item.c + '">' + item.ic + '</div>' +
      '<div class="li-main"><div class="li-t">' + esc(item.t) + '</div>' +
        (item.sub ? '<div class="li-s">' + esc(item.sub) + '</div>' : '') + '</div>' +
      '<span class="chev">' + I.chevron + '</span>' +
    '</div>';
  }

  function serviceGroupCard(title, items) {
    var list = items.filter(Boolean);
    if (!list.length) return '';
    return '<div class="card menu-card"><div class="section-title">' + esc(title) + '</div>' +
      list.map(serviceRow).join('') +
    '</div>';
  }

  function viewServices(c) {
    if (evalOn()) evalSetLoop(true);
    var grad = isGrad();
    function modItem(k, sub) {
      var m = moduleOf(k);
      if (!m || !moduleAllowed(k)) return null;
      return { act: 'go:' + m.k, t: m.t, ic: m.ic, c: m.c, sub: sub };
    }
    var academic = [
      modItem('schedule', '周课表与总课表 · 每日节次与教室'),
      modItem('exams', '考试时间、地点与座位号查询'),
      modItem('rooms', '东丽 / 宁河校区实时空闲教室'),
      grad ? null : { act: 'go:eval', t: '期末评教', ic: I.book, c: 'bg-pink', sub: '探测 / 自动填答 · 外网直连无需 WebVPN' },
      grad ? null : { act: 'go:jwgl', t: '教务系统', ic: I.jwgl, c: 'bg-slate', sub: '免登入口 · 成绩 / 修读计划 / 选课' }
    ];
    var life = [
      modItem('shuttle', '东丽 / 宁河校际通勤班次查询与预约'),
      modItem('venue', '羽毛球 / 乒乓球 / 游泳馆等场馆预订')
    ];
    var campus = [
      modItem('card', '付款码 / 充值 / 挂失解挂 / 捡获卡'),
      modItem('electricity', '宿舍电量余量与在线充值'),
      modItem('net', '校内校园网一键认证联网'),
      modItem('network', '在线设备管理 / 网费充值 / 上网记录')
    ];
    c.innerHTML =
      serviceGroupCard('学习与教务', academic) +
      serviceGroupCard('生活与出行', life) +
      serviceGroupCard('校园卡与水电网', campus);
  }


  function profileSkeleton() {
    return '<div class="card"><div class="profile-head">' +
      '<div class="p-ava">…</div>' +
      '<div><div class="p-name">正在读取学生信息…</div><div class="p-sub">' + esc(savedSid()) + '</div></div>' +
      '</div></div>';
  }

  function profileUnavailable(detail) {
    var msg = detail ? String(detail).slice(0, 80) : '学生信息暂未取到（WebVPN 会话建立中，稍候自动重试）';
    return '<div class="card" style="padding:16px">' +
      '<div class="profile-head"><div class="p-ava">?</div>' +
      '<div><div class="p-name">学生信息未取到</div><div class="p-sub">' + esc(savedSid()) + '</div></div></div>' +
      '<div class="long-press-tip" style="margin-top:10px">' + esc(msg) + '</div>' +
      '<button type="button" class="btn-ghost btn-compact" style="margin-top:10px" data-act="testjwgl">探测教务系统</button>' +
    '</div>';
  }

  function profileCard(stu) {
    return '<div class="card">' +
      '<div class="profile-head"><div class="p-ava">' + esc(String(stu.name).slice(0, 1)) + '</div>' +
      '<div><div class="p-name">' + esc(stu.name) + '</div>' +
      '<div class="p-sub">' + esc(stu.sid) + (stu.grade ? ' · ' + esc(stu.grade) : '') + '</div></div></div>' +
      (stu.college ? '<div class="kv"><span class="k">学院</span><span class="v">' + esc(stu.college) + '</span></div>' : '') +
      (stu.major ? '<div class="kv"><span class="k">专业</span><span class="v">' + esc(stu.major) + '</span></div>' : '') +
      (stu.className ? '<div class="kv"><span class="k">班级</span><span class="v">' + esc(stu.className) + '</span></div>' : '') +
      (stu.tutor ? '<div class="kv"><span class="k">导师</span><span class="v">' + esc(stu.tutor) + '</span></div>' : '') +
      (stu.dorm ? '<div class="kv"><span class="k">宿舍</span><span class="v">' + esc(stu.dorm) + '</span></div>' : '') +
      (stu.campus ? '<div class="kv"><span class="k">校区</span><span class="v">' + esc(stu.campus) + '</span></div>' : '') +
    '</div>';
  }

  function mineRow(item) {
    var clickable = !!item.act;
    return '<div class="list-item"' + (clickable ? ' role="button" tabindex="0" data-act="' + esc(item.act) + '"' : '') + '>' +
      '<div class="li-ico ' + item.c + '">' + item.ic + '</div>' +
      '<div class="li-main"><div class="li-t"' + (item.danger ? ' style="color:var(--danger)"' : '') + '>' + esc(item.t) + '</div>' +
        (item.sub ? '<div class="li-s">' + esc(item.sub) + '</div>' : '') + '</div>' +
      (clickable && !item.noChev ? '<span class="chev">' + I.chevron + '</span>' : '') +
    '</div>';
  }

  function mineGroupCard(title, items) {
    return '<div class="card menu-card">' +
      (title ? '<div class="section-title">' + esc(title) + '</div>' : '') +
      items.map(mineRow).join('') +
    '</div>';
  }

  function viewMine(c) {
    var darkPref = localStorage.getItem('cauc_dark');
    var isDarkNow = darkPref === '1' || (darkPref == null && caucCachedSysDark());
    var darkText = darkPref === '1' ? '已开启' : darkPref === '0' ? '已关闭' : '跟随系统';
    var loginSub = (API.getLoginMode() === 'auto' ? '无感登录' : '网页登录') +
      (API.isFallback() ? '（已自动回落到网页登录）' : '') + ' · 点击切换';
    var credSub = (API.hasCreds && API.hasCreds()) ? ('已记住（' + savedSid() + '）· 点击清除') : '未保存';

    var menu =
      mineGroupCard('账号与安全', [
        { act: 'stutype-sheet', t: '学生身份', ic: I.user, c: 'bg-purple', sub: '当前：' + (isGrad() ? '研究生' : '本科生') + ' · 点击切换' },
        { act: 'loginmode-sheet', t: '登录方式', ic: I.key, c: 'bg-indigo', sub: '当前：' + loginSub },
        { act: 'clearcreds', t: '已保存账密', ic: I.lock, c: 'bg-amber', sub: credSub },
        { t: '账号安全', ic: I.shield, c: 'bg-green', sub: '密码由硬件密钥库 AES-GCM 加密保存' }
      ]) +
      mineGroupCard('网络与数据源', [
        { act: 'openwebvpn', t: 'WebVPN', ic: I.vpn, c: 'bg-blue', sub: '校园网门户 · 已登录状态可直达校内资源' },
        { act: 'channel', t: '网络通道', ic: I.link, c: 'bg-cyan', sub: '当前：' + API.channelLabel() + (API.canBypassCors() ? ' · 原生HTTP' : ' · 浏览器') },
        { act: 'togglemode', t: '数据源', ic: I.db, c: 'bg-lime', sub: '当前：' + (API.isMock() ? '演示数据（点击切回真实系统）' : '学校真实系统（点击切换为演示）') }
      ]) +
      mineGroupCard('界面与缓存', [
        { act: 'homecards', t: '首页卡片设置', ic: I.cards, c: 'bg-violet', sub: '显示 / 隐藏与排序' },
        { act: 'darkmode', t: '深色模式', ic: isDarkNow ? I.moon : I.sun, c: 'bg-amber', sub: '当前：' + darkText + ' · 点击切换（开→关→跟随系统）' },
        { act: 'cachettl', t: '缓存时长', ic: I.refresh, c: 'bg-teal', sub: '课表 / 设备 / 考试 / 电费 · 分数据源自定义' }
      ]) +
      mineGroupCard('关于与开源', [
        { act: 'opengithub', t: '公开开源仓库', ic: I.link, c: 'bg-indigo', sub: 'GitHub · DE3PDARKFANTASY/cauc-campus-assistant' }
      ]) +
      '<div class="card" style="padding:4px 15px">' +
        mineRow({ act: 'logout', t: '退出登录', ic: I.logout, c: 'bg-red', danger: true, noChev: true }) +
      '</div>' +
      '<div style="text-align:center;color:var(--muted);font-size:11.5px;padding:8px 0 20px">航大校园 v1.1.0 · 无广告版<br/>数据来源：' +
        (API.isMock() ? '演示数据' : '学校系统') + '</div>';

    c.innerHTML = '<div id="m-profile">' + profileSkeleton() + '</div>' + menu;

    if (API.hasCreds && API.hasCreds()) {
      fillBlock('m-profile', API.getStudent(), function (stu) {
        return (stu && stu.name) ? profileCard(stu) : profileUnavailable();
      }, function (e) {
        if (e && e.code === 'GRAD_CAPTCHA' && e.imageBase64) {
          openSheet(gradCaptchaSheet(e.imageBase64));
        }
        return profileUnavailable(e && e.message);
      });
    } else {
      var el = document.getElementById('m-profile');
      if (el) el.innerHTML = profileUnavailable('尚未登录');
    }
  }

  function examWeekday(e) {
    var m = /(\d+)/.exec(String(e.weekday || ''));
    if (m) return weekdayName(Math.min(7, Math.max(1, +m[1])));
    var t = Date.parse(String(e.date || '').replace(/-/g, '/'));
    if (isNaN(t)) return '';
    var gd = new Date(t).getDay();
    return weekdayName(gd === 0 ? 7 : gd);
  }

  function examCountdown(e) {
    var t = Date.parse(String(e.date || '').replace(/-/g, '/'));
    if (isNaN(t)) return '';
    var d0 = new Date(t); d0.setHours(0, 0, 0, 0);
    var n0 = new Date(); n0.setHours(0, 0, 0, 0);
    var diff = Math.round((d0 - n0) / 86400000);
    if (diff > 1) return '还剩' + diff + '天';
    if (diff === 1) return '明天开考';
    if (diff === 0) return '今天开考';
    return '';
  }

  function examCardHtml(e) {
    var seatTx = String(e.seat == null ? '' : e.seat).trim();
    if (seatTx && seatTx.indexOf('座') < 0 && seatTx.indexOf('号') < 0) seatTx = '座位 ' + seatTx + ' 号';
    var wk = examWeekday(e);
    var done = /已结束/.test(e.status || '');
    var live = /进行中/.test(e.status || '');
    var cd = e.status === '未开始' ? examCountdown(e) : '';
    var label = done ? '已结束' : (cd || e.status || '');
    var urgent = !done && /今天|明天/.test(label);
    var bCls = done ? 'done' : (live ? 'live' : (urgent ? 'urgent' : 'soon'));
    var dotSty = (!done && e.hex) ? (' style="background:' + esc(e.hex) + '"') : '';
    return '<div class="exam-card' + (done ? ' done' : '') + '">' +
      '<div class="ex-row">' +
        '<div class="ex-title"><span class="ex-dot"' + dotSty + '></span><div class="ex-name">' + esc(e.course) + '</div></div>' +
        '<span class="ex-badge ' + bCls + '">' + esc(label) + '</span>' +
      '</div>' +
      '<div class="ex-time-row">' +
        (e.date ? '<span class="ex-time-item">' + I.cal + esc(e.date) + (wk ? '（' + esc(wk) + '）' : '') + '</span>' : '') +
        (e.time ? '<span class="ex-time-item">' + esc(e.time) + '</span>' : '') +
      '</div>' +
      ((e.room || seatTx)
        ? '<div class="ex-chip-row">' +
            '<span class="ex-room">' + (e.room ? (I.pin + '<span>' + esc(e.room) + '</span>') : '') + '</span>' +
            (seatTx ? '<span class="ex-seat-pill">' + esc(seatTx) + '</span>' : '') +
          '</div>'
        : '') +
    '</div>';
  }

  function viewExams(c, force) {
    API.getExams(!!force).then(function (list) {
      if (S.route !== 'exams') return;
      if (!list.length) { c.innerHTML = empty(I.exam, '本学期暂无考试安排'); return; }
      var todo = [], done = [];
      list.forEach(function (e) {
        if (/已结束/.test((e && e.status) || '')) done.push(e);
        else todo.push(e);
      });
      var tip = (!todo.length && done.length)
        ? '本学期考试已全部结束（共 ' + done.length + ' 场），以下为历史记录。'
        : '考试信息以教务处公布为准，请提前 20 分钟携带有效证件到场。';
      var html = '<div class="banner"><div>' + tip + '</div></div>';
      if (todo.length) {
        html += todo.map(examCardHtml).join('');
      }
      if (done.length) {
        html += '<div class="section-title" style="margin-top:' + (todo.length ? '14px' : '4px') + '">已结束 <span class="more">' + done.length + ' 场</span></div>' +
          done.map(examCardHtml).join('');
      }
      c.innerHTML = html;
    }).catch(function (e) {
      if (S.route !== 'exams') return;
      c.innerHTML = failCard(e);
    });
  }

  var ES = { campus: '东丽', area: null, building: null, floor: null, room: null, areas: null, buildings: null, floors: null, rooms: null, err: '' };

  function viewElectricity(c) {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('cauc_elec_room') || 'null'); } catch (e) {}
    var base = '';
    if (saved && saved.room) {
      base = String(typeof saved.room === 'string' ? saved.room
        : ((saved.room && (saved.room.roomid || saved.room.room)) || '')).replace(/(空调|照明)$/, '');
    }

    if (!API.isMock() && !saved) {
      c.innerHTML = '<div id="elec-main"></div>';
      var main0 = $('#elec-main');
      if (!ES.areas && !ES.err) {
        main0.innerHTML = loading('正在读取宿舍区域…');
        esLoad(1).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                       function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
      } else { renderElecSetup(main0); }
      return;
    }

    var campusName = (saved && saved.area && (saved.area.areaname || saved.area.area)) || '';
    var buildName = (saved && saved.building && saved.building.building) || '';
    var isNinghe = /宁河/.test((saved && saved.area && (saved.area.areaname || saved.area.area)) || '');
    var isMock = API.isMock();

    var meterCards = isNinghe
      ? '<div class="card"><div class="section-title">当前剩余电费</div>' +
          '<div class="meter">' +
            '<div class="m-box m-light" style="flex:1"><div class="mt">' +
              I.bolt + ' 电费余额</div>' +
              '<div class="mv" id="elec-light-remain">—</div><div class="mu">元</div></div>' +
          '</div></div>' +
        '<div class="card"><div class="section-title">用电明细</div>' +
          '<div class="kv"><span class="k">剩余金额</span><span class="v" id="elec-light-remain2">—</span></div>' +
        '</div>'
      : '<div class="card"><div class="section-title">当前剩余电量</div>' +
          '<div class="meter">' +
            '<div class="m-box m-light"><div class="mt">' +
              I.bolt + ' 照明剩余</div>' +
              '<div class="mv" id="elec-light-remain">—</div><div class="mu">度</div></div>' +
            '<div class="m-box m-ac"><div class="mt">' +
              I.ac + ' 空调剩余</div>' +
              '<div class="mv" id="elec-ac-remain">—</div><div class="mu">度</div></div>' +
          '</div></div>' +
        '<div class="card"><div class="section-title">用电明细 <span class="more" id="elec-fresh"></span></div>' +
          '<div class="kv"><span class="k">照明 · 剩余(收费电量)</span><span class="v" id="elec-light-remain2">—</span></div>' +
          '<div class="kv"><span class="k">照明 · 免费额度</span><span class="v" id="elec-light-free">—</span></div>' +
          '<div class="kv"><span class="k">照明 · 累计用电</span><span class="v" id="elec-light-total">—</span></div>' +
          '<div class="kv"><span class="k">空调 · 剩余(收费电量)</span><span class="v" id="elec-ac-remain2">—</span></div>' +
          '<div class="kv"><span class="k">空调 · 累计用电</span><span class="v" id="elec-ac-total">—</span></div>' +
        '</div>';

    var meterPills = isNinghe ? '' :
      '<div class="pill-row" style="margin-bottom:8px">' +
        '<button class="pill' + (ELEC_METER === '照明' ? ' on' : '') + '" data-act="elec-meter-light">' + I.bolt + ' 照明</button>' +
        '<button class="pill' + (ELEC_METER === '空调' ? ' on' : '') + '" data-act="elec-meter-ac">' + I.ac + ' 空调</button>' +
      '</div>';

    c.innerHTML =
      '<div class="banner"><div id="elec-banner">当前宿舍：' +
        esc(campusName) + ' ' + esc(buildName) + ' ' + esc(base) +
        ' · ' + (isNinghe ? '单表按金额计费' : '照明与空调分开计量') + '（' + (isMock ? '演示数据' : '一卡通实时数据') + '）</div></div>' +
      meterCards +
      '<div class="card"><div class="section-title">电费充值</div>' +
        meterPills +
        '<div class="pill-row" style="margin-bottom:10px">' +
          '<button class="pill' + (ELEC_PAYTYPE === '1' ? ' on' : '') + '" data-act="elec-pay-1">一卡通余额</button>' +
          '<button class="pill' + (ELEC_PAYTYPE === '5' ? ' on' : '') + '" data-act="elec-pay-5">支付宝</button>' +
          '<button class="pill' + (ELEC_PAYTYPE === '8' ? ' on' : '') + '" data-act="elec-pay-8">工行聚合</button>' +
        '</div>' +
        '<div class="pay-row">' +
          '<input id="elec-amt" class="txt-in" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="金额（元）" aria-label="充值金额（元）">' +
          '<button class="btn-primary btn-compact" data-act="elec-recharge"><span class="btn-label">充值</span></button>' +
        '</div>' +
        '<div class="long-press-tip elec-pay-hint" style="margin-top:8px">' +
          (ELEC_PAYTYPE === '1' ? '从一卡通余额直接扣款、实时到账。' : '下单后跳转收银台，在页面内完成支付。') +
          (isNinghe ? '' : '照明与空调分开计量，请分别充值。') + '</div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:0">' +
        '<button class="btn-ghost" data-act="elecrefresh">刷新电量</button>' +
        '<button class="btn-ghost neutral" data-act="elec-reset">更换宿舍房间</button>' +
      '</div>' +
      '<div id="elec-err" class="long-press-tip" style="text-align:center;margin-top:8px"></div>';

    var setTxt = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    API.getElectricity().then(function (e) {
      var unit = (e.light && e.light.unit) || '度';
      setTxt('elec-light-remain', e.light.remain);
      if (!isNinghe) {
        setTxt('elec-ac-remain', e.ac.remain);
        setTxt('elec-light-remain2', e.light.remain + ' 度');
        setTxt('elec-light-free', (e.light.free != null ? e.light.free : 0) + ' 度');
        setTxt('elec-light-total', (e.light.total != null ? e.light.total : 0) + ' 度');
        setTxt('elec-ac-remain2', e.ac.remain + ' 度');
        setTxt('elec-ac-total', (e.ac.total != null ? e.ac.total : 0) + ' 度');
      } else {
        setTxt('elec-light-remain2', e.light.remain + ' 元');
      }
      setTxt('elec-fresh', '刚刚更新');
    }).catch(function (err) {
      setTxt('elec-light-remain', '—');
      setTxt('elec-ac-remain', '—');
      var box = document.getElementById('elec-err');
      if (box) {
        box.innerHTML = esc(String((err && err.message) || err)) +
          ' <span style="text-decoration:underline" data-act="elecrefresh">点击重试</span>';
      }
    });
  }


  function renderElecSetup(c) {
    var pillRow = function (list, sel, key, act, displayKey) {
      if (!list) return loading();
      if (!list.length) return '<div class="long-press-tip">暂无数据</div>';
      return list.map(function (x) {
        var v = x[key] || x[key + 'id'] || '';
        var txt = displayKey ? (x[displayKey] || v) : v;
        return '<button class="pill' + (sel === v ? ' on' : '') + '" data-act="' + act + ':' + esc(v) + '">' + esc(txt) + '</button>';
      }).join('');
    };

    var isNingheCampus = ES.campus === '宁河';
    var hasAnyArea = isNingheCampus || !!(ES.areas && ES.areas.length);

    var html =
      '<div class="card"><div class="section-title">校区</div><div class="pill-row">' +
        '<button class="pill' + (!isNingheCampus ? ' on' : '') + '" data-act="escampus:东丽">东丽校区</button>' +
        '<button class="pill' + (isNingheCampus ? ' on' : '') + '" data-act="escampus:宁河">宁河校区</button>' +
      '</div></div>';

    if (!isNingheCampus && hasAnyArea) {
      html += '<div class="card"><div class="section-title">公寓</div><div class="pill-row">' +
        pillRow(ES.areas, ES.area && ES.area.area, 'area', 'es:area', 'areaname') + '</div></div>';
    }
    if (isNingheCampus || ES.area) {
      html += '<div class="card"><div class="section-title">楼栋</div><div class="pill-row">' +
        pillRow(ES.buildings, ES.building && ES.building.buildingid, 'buildingid', 'es:building', 'building') + '</div></div>';
    }
    if (ES.building) html += '<div class="card"><div class="section-title">楼层</div><div class="pill-row">' +
      pillRow(ES.floors, ES.floor && ES.floor.floorid, 'floorid', 'es:floor', 'floor') + '</div></div>';
    if (ES.floor) html += '<div class="card"><div class="section-title">房间</div><div class="pill-row">' +
      pillRow(ES.rooms, ES.room && ES.room.roomid, 'roomid', 'es:room', 'room') + '</div></div>';

    if (ES.err && !isNingheCampus && !hasAnyArea) {
      html += '<div class="banner warn" style="margin-top:12px">' +
        '<div>宿舍区域查询失败</div>' +
        '<button type="button" class="btn-ghost neutral btn-compact sm" data-act="es-retry">重试</button></div>';
    } else {
      html += '<div class="banner" style="margin-top:12px;margin-bottom:0">' +
        '<div>选好宿舍后将自动记住，下次进入无需重新选择。</div></div>';
    }

    c.innerHTML = html;
  }

  function esLoad(levelNo) {
    var p;
    if (levelNo === 1) p = API.elecArea().then(function (l) { ES.areas = l; });
    else if (levelNo === 2) p = API.elecBuilding(ES.area).then(function (l) { ES.buildings = l; });
    else if (levelNo === 3) p = API.elecFloor(ES.area, ES.building).then(function (l) { ES.floors = l; });
    else if (levelNo === 4) p = API.elecRoom(ES.area, ES.building, ES.floor).then(function (l) { ES.rooms = l; });
    else p = Promise.resolve();
    ES.err = '';
    return p.catch(function (e) { ES.err = e.message || String(e); });
  }


  function netStateLabel(n) {
    if (n.channel === 'webvpn') return '校外 · WebVPN 通道';
    if (n.online === null || n.online === undefined) return '认证状态检测中…';
    if (n.online) return '校园网已认证';
    if (n.netIn || n.campusIp) return '校园网未认证 · 内网可达，认证后才能上外网';
    return '当前不在校园网';
  }

  function netPageHtml(n) {
    var on = n.online;
    return '<div class="card">' +
      '<div class="section-title">本机网络<button type="button" class="net-refresh-pill" data-act="netrefresh">刷新</button></div>' +
      '<div class="kv"><span class="k">本机 IP</span><span class="v mono">' +
        (n.ip ? esc(n.ip) + (n.prefix ? '/' + n.prefix : '') : '—') + '</span></div>' +
      '<div class="kv"><span class="k">本机校园网 IP</span><span class="v mono" style="font-weight:700">' +
        (n.campusIp ? esc(n.campusIp) : '—') + '</span></div>' +
      '<div class="kv"><span class="k">接入通道</span><span class="v">' +
        esc(n.channelLabel || '未就绪') + (on ? '' : ' · 外网受限') + '</span></div>' +
    '</div>';
  }

  function renderNetPage(fresh) {
    var box = $('#net-box');
    if (!box) return Promise.resolve();
    return Promise.resolve(API.getNetOverview(fresh)).then(function (n) {
      n = n || {};
      box.innerHTML = netPageHtml(n);
      Promise.all([
        (n.whenOnline ? n.whenOnline : Promise.resolve({ online: n.online, netIn: n.netIn })),
        (n.whenCampusIp ? n.whenCampusIp : Promise.resolve(n.campusIp))
      ]).then(function (r) {
        var s = r[0];
        if (s && typeof s === 'object') {
          n.online = !!s.online;
          n.netIn = !!s.netIn;
          if (s.ip) n.campusIp = s.ip;
        } else {
          n.online = !!s;
        }
        n.campusIp = r[1] || n.campusIp;
        var b2 = $('#net-box');
        var html2 = netPageHtml(n);
        if (b2 && b2.innerHTML !== html2) b2.innerHTML = html2;
      }).catch(function () {});
    }).catch(function (e) {
      box.innerHTML = failCard(e);
    });
  }

  function viewNetwork(c) {
    c.innerHTML =
      '<div id="self-flow"></div>' +
      '<div id="self-box"></div>' +
      '<div id="self-logcard"></div>' +
      '<div id="net-box">' + loading('正在读取网络信息…') + '</div>' +
      '<div id="netfee-box"></div>' +
      '<div class="banner" style="margin-bottom:0"><div>' +
        '账号认证与切换请前往「校园网认证」；在线设备与上网记录来自用户自助服务系统，与校园网认证共用同一账号密码。' +
      '</div></div>';
    renderNetPage(false);
    renderSelfFlow();
    selfRender();
    renderLogCard();
    renderNetFee($('#netfee-box'));
  }


  function openCashier(cashier) {
    var url = String((cashier && cashier.url) || '').trim();
    var fields = (cashier && cashier.fields) || {};
    if (!url && String(fields.package || fields.packageValue || '').indexOf('WXPay') >= 0) {
      toast('微信支付已停用，请选择其他支付方式（一卡通余额 / 支付宝 / 工行聚合）');
      return;
    }
    if (!url) { toast('该渠道未返回收银台地址'); return; }
    var names = Object.keys(fields);
    var LW = (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView) || null;
    if (LW && LW.openPost) {
      LW.openPost({ url: url, fields: fields, title: '支付' }).catch(function () {});
      return;
    }
    var f = document.createElement('form');
    f.action = url; f.method = 'POST';
    names.forEach(function (k) {
      var i = document.createElement('input');
      i.type = 'hidden'; i.name = k; i.value = fields[k];
      f.appendChild(i);
    });
    document.body.appendChild(f);
    f.submit();
  }

  var NET_PAYTYPE = '1';
  function renderSelfFlow() {
    var box = document.getElementById('self-flow');
    if (!box) return;
    if (API.isMock()) { box.replaceChildren(); return; }
    box.innerHTML = loading('正在读取本月免费流量…');
    API.selfFlow().then(function (f) {
      var b = document.getElementById('self-flow');
      if (!b) return;
      if (!f) { b.replaceChildren(); return; }
      b.innerHTML =
        '<div class="card"><div class="section-title">本月免费流量</div>' +
          '<div class="kv"><span class="k">剩余流量</span><span class="v">' +
            (f.left / 1000).toFixed(2) + ' GB</span></div>' +
          '<div class="kv"><span class="k">已用流量</span><span class="v">' +
            (f.used / 1000).toFixed(2) + ' GB</span></div>' +
        '</div>';
    }).catch(function () {
      var b = document.getElementById('self-flow');
      if (b) b.replaceChildren();
    });
  }
  function renderNetFee(box) {
    if (!box || !API.netInfo) return;
    if (API.isMock()) {
      box.innerHTML = '<div class="card"><div class="section-title">校园网费</div>' +
        '<div class="long-press-tip">演示模式下不查询学校网费系统（可在「我的 → 数据源」切回真实）。</div></div>';
      return;
    }
    box.innerHTML =
      '<div class="card"><div class="section-title">校园网费 <span class="more" id="netfee-acc">新中新</span></div>' +
        '<div class="long-press-tip" id="netfee-status" style="margin-bottom:10px">正在读取账户信息…</div>' +
        '<div class="pill-row" style="margin-bottom:10px">' +
          '<button class="pill' + (NET_PAYTYPE === '1' ? ' on' : '') + '" data-act="net-pay-1">一卡通余额</button>' +
          '<button class="pill' + (NET_PAYTYPE === '5' ? ' on' : '') + '" data-act="net-pay-5">支付宝</button>' +
          '<button class="pill' + (NET_PAYTYPE === '8' ? ' on' : '') + '" data-act="net-pay-8">工行聚合</button>' +
        '</div>' +
        '<div class="pay-row">' +
          '<input id="net-amt" class="txt-in" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="金额（元）" aria-label="网费充值金额（元）">' +
          '<button class="btn-primary btn-compact" data-act="net-recharge"><span class="btn-label">充值</span></button>' +
        '</div>' +
        '<div class="long-press-tip" style="margin-top:8px">' +
          (NET_PAYTYPE === '1' ? '从一卡通余额直接扣款、实时到账。' : '下单后跳转收银台，在页面内完成支付。') +
        '</div>' +
      '</div>';
    API.netInfo().then(function (r) {
      var s1 = document.getElementById('netfee-status');
      if (s1) s1.textContent = r.status || '';
      var a1 = document.getElementById('netfee-acc');
      if (a1) a1.textContent = '新中新 · ' + (r.netacc || '');
    }).catch(function (e) {
      var s1 = document.getElementById('netfee-status');
      if (s1) s1.textContent = String((e && e.message) || e);
    });
  }

  function refreshHomeDevices(force) {
    if (!API.selfDevices) return;
    if (S.route !== 'home') return;
    if (!force) {
      if (refreshHomeDevices._at && (Date.now() - refreshHomeDevices._at) < 2000) return;
      refreshHomeDevices._at = Date.now();
      var onNet = false;
      try {
        homeCardConf().forEach(function (x) { if (x.k === 'net' && x.on) onNet = true; });
      } catch (e) {}
      if (!onNet) return;
    }
    try { if (force && API.invalidateSelfDevices) API.invalidateSelfDevices(); } catch (e) {}
    var tries = 0, attempts = 0;
    var tick = function () {
      var el = document.querySelector('#h-net .js-net-dev');
      if (!el) { if (tries++ < 120) setTimeout(tick, 500); return; }
      var go = function () {
        if (API.selfCaptchaCooling && API.selfCaptchaCooling()) {
          var eStop = document.querySelector('#h-net .js-net-dev');
          if (eStop) eStop.innerHTML =
            '<div class="long-press-tip" style="padding:6px 0 2px">' +
            '学校系统暂时要求验证码（约 10 分钟冷却）。' +
            '到「校园网信息」页点「打开学校登录页登录」登一次即可恢复。</div>';
          return;
        }
        var devWd = setTimeout(function () {
          var ew = document.querySelector('#h-net .js-net-dev');
          if (ew && /正在读取设备信息/.test(ew.textContent || '')) {
            var s = ew.querySelector('span');
            if (s) s.textContent = '（校外通道较慢，仍在读取，请稍候…）';
          }
        }, 20000);
        var devWd2 = setTimeout(function () {
          var ew = document.querySelector('#h-net .js-net-dev');
          if (ew && /正在读取设备信息/.test(ew.textContent || '')) {
            ew.innerHTML =
              '<div class="long-press-tip" style="padding:6px 0 2px">' +
              '这次没读到在线设备（校外通道较慢或自助服务系统不可用）。' +
              '可点上方「刷新」重试，回到校内会快很多。</div>';
          }
        }, 60000);
        API.selfDevices().then(function (res) {
          clearTimeout(devWd); clearTimeout(devWd2);
          var e = document.querySelector('#h-net .js-net-dev');
          if (!e) return;
          if (res && res.ok) {
            e.innerHTML = netDevicesHtml(res, 2);
            e.setAttribute('data-filled', '1');
            return;
          }
          if (attempts++ < 6) {
            e.innerHTML = '<div class="net-dev-note">正在读取在线设备…（第 ' + attempts + ' 次）</div>';
            setTimeout(go, 6000);
          } else {
            e.innerHTML = '<div class="net-dev-note">在线设备暂未拉到，点右上「详情 ›」查看</div>';
          }
        }).catch(function () {
          if (attempts++ < 6) setTimeout(go, 6000);
        });
      };
      go();
    };
    setTimeout(tick, 0);
  }

  function syncHeroNet(n) {
    if (!n) return;
    HOME.netOk = !!n.online;
    HOME.netWarn = !!(!n.online && n.netIn);
    HOME.netText = n.online ? '已认证' : (n.netIn ? '未认证' : '离线');
    paintHeroStats();
  }

  function netMiniCard(n) {
    n = n || {};
    var on = n.online;
    syncHeroNet(n);
    return '<div class="card">' +
      '<div class="section-title">校园网信息 <button type="button" class="more" data-act="go:network">详情 ›</button></div>' +
      '<div class="net-strip">' +
        '<div class="net-strip-left">' +
          '<span class="net-dot js-net-dot' + (on ? '' : ' off') + '"></span>' +
          '<span class="net-strip-state js-net-state">' + esc(netStateLabel(n)) + '</span>' +
          '<span class="net-strip-ip js-campus-ip">' + (n.campusIp ? esc(n.campusIp) : '—') + '</span>' +
        '</div>' +
        '<button type="button" class="net-refresh-pill" data-act="netrefresh">刷新</button>' +
      '</div>' +
      '<div class="js-net-dev">' +
        netDevicesHtml((API.selfDevicesCached && API.selfDevicesCached()) || null, 2) +
      '</div>' +
    '</div>';
  }

  function devRow(d) {
    var mins = Math.round((d.useTime || 0) / 60);
    var dur = mins >= 60 ? (Math.floor(mins / 60) + '小时' + (mins % 60) + '分') : (mins + '分钟');
    return '<div class="net-dev-chip">' +
      '<span class="nd-main"><b class="nd-name">' + (d.hostName ? esc(d.hostName) : '未知设备') + '</b>' +
        '<span class="nd-dur"> · ' + esc(dur) + '</span></span>' +
      '<span class="nd-ip">' + esc(d.ip || '—') + '</span>' +
    '</div>';
  }

  function netDevicesHtml(res, limit) {
    if (res === null || res === undefined) {
      var slow = (API.channel && API.channel() === 'webvpn')
        ? '<span style="opacity:.8">（校外同步较慢，请稍候）</span>' : '';
      return '<div class="net-dev-note">正在读取设备信息…' + slow + '</div>';
    }
    var devs = res.devices || [];
    var cap = limit || 2;
    if (!res.ok) {
      var msg = res.needCaptcha
        ? '需点「去登录」完成一次验证码后查看设备'
        : '未登录自助服务，暂不显示设备 IP';
      var body = devs.length ? ('<div class="net-dev-list">' + devs.slice(0, cap).map(devRow).join('') + '</div>') : '';
      return '<div class="net-dev-note-row"><span>' + msg + '</span>' +
        '<button type="button" class="net-mini-login" data-act="go:network">去登录</button></div>' + body;
    }
    if (!devs.length) {
      return '<div class="net-dev-note">当前没有在线设备</div>';
    }
    var extra = devs.length - cap;
    return '<div class="net-dev-list">' + devs.slice(0, cap).map(devRow).join('') +
      (extra > 0 ? '<div class="net-dev-more" data-act="go:network">另有 ' + extra + ' 台设备，查看详情 ›</div>' : '') +
    '</div>';
  }

  function patchNetCard(n) {
    if (!n) return;
    function set(sel, txt) {
      var el = document.querySelector('#h-net ' + sel);
      if (el) el.textContent = txt;
    }
    if (n.whenCampusIp) {
      n.whenCampusIp.then(function (ip) { set('.js-campus-ip', ip || '—'); }).catch(function () {});
    }
    if (n.whenOnline) {
      n.whenOnline.then(function (s) {
        if (s && typeof s === 'object') {
          n.online = !!s.online;
          n.netIn = !!s.netIn;
          if (s.ip) n.campusIp = s.ip;
        } else {
          n.online = !!s;
        }
        var d = document.querySelector('#h-net .js-net-dot');
        if (d) d.className = 'net-dot js-net-dot' + (n.online ? '' : ' off');
        set('.js-net-state', netStateLabel(n));
        syncHeroNet(n);
      }).catch(function () {});
    }
  }




  function selfLoginCard(prep) {
    prep = prep || {};
    var c = (API.getCreds && API.getCreds()) || {};
    return '<div class="card">' +
      '<div class="section-title">校园网设备 <span class="more">自助服务</span></div>' +
      '<div class="long-press-tip">读取学校用户自助服务系统中的在线设备信息。</div>' +
      (prep.msg ? '<div class="long-press-tip" style="color:var(--danger);margin-top:8px">' +
        esc(prep.msg) + '</div>' : '') +
      '<div class="btn-row">' +
        '<button type="button" class="btn-ghost" data-act="selfrefresh">重试自动登录</button>' +
        '<button type="button" class="btn-primary" data-act="selfopen">打开登录页</button>' +
      '</div>' +
      '<div class="long-press-tip" style="margin-top:10px;text-align:center">' +
        '账号 ' + esc(c.sid || '') + ' 正常情况下将自动登录。</div>' +
    '</div>';
  }

  var selfLastDevices = [];

  function selfDevicesCard(res) {
    var devs = res.devices || [];
    selfLastDevices = devs;
    var html = '<div class="card"><div class="section-title">校园网在线设备' +
      '<button type="button" class="net-refresh-pill" data-act="selfrefresh">刷新</button></div>' +
      (devs.length ? devs.map(function (d, i) {
        var mins = Math.round((d.useTime || 0) / 60);
        var dur = mins >= 60 ? (Math.floor(mins / 60) + ' 小时 ' + (mins % 60) + ' 分') : (mins + ' 分钟');
        return '<div class="kv"><span class="k">' +
            (d.hostName ? esc(d.hostName) : '未知设备') +
            (d.terminalType ? ' · ' + esc(d.terminalType) : '') +
            '<br><span style="color:var(--muted);font-size:12px">' +
              esc(d.mac || '') + (d.loginTime ? ' · 上线 ' + esc(d.loginTime) : '') +
              ' · 已用 ' + esc(dur) + '</span></span>' +
          '<span class="v mono" style="font-size:14px">' + esc(d.ip || '—') +
            (d.sessionId ? '<br><button type="button" class="kickbtn" data-act="selfkick:' + i + '">下线</button>' : '') +
          '</span></div>';
      }).join('') : '<div class="long-press-tip" style="padding:6px 0 2px">学校系统里当前没有在线设备。</div>') +
      '</div>';
    return html;
  }

  var _logRange = null;
  function _fmtDay(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function _logRangeDefault(days) {
    var to = new Date(), from = new Date(Date.now() - ((days || 7) - 1) * 86400000);
    return { from: _fmtDay(from), to: _fmtDay(to) };
  }
  function _logEntry(x) {
    var a = x.loginAt ? new Date(x.loginAt) : null, b = x.logoutAt ? new Date(x.logoutAt) : null;
    function hm(d) {
      return d ? (('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + ' ' +
        ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2)) : '';
    }
    var mins = Number(x.minutes) || 0;
    var dur = mins >= 60 ? (Math.floor(mins / 60) + '小时' + (mins % 60) + '分') : (mins + ' 分钟');
    var mb = Number(x.flow) || 0;
    var flow = mb >= 1024 ? (mb / 1024).toFixed(2) + ' GB' : (mb.toFixed(1) + ' MB');
    return '<div class="kv"><span class="k">' + esc(hm(a) || '—') + ' → ' + esc(hm(b) || '在线') +
      '<br><span style="color:var(--muted);font-size:12px">时长 ' + esc(dur) + ' · 流量 ' + esc(flow) +
      '</span></span><span class="v mono" style="font-size:13px">' + esc(x.ip || '—') + '</span></div>';
  }
  function renderLogCard() {
    var box = $('#self-logcard');
    if (!box || !API.selfOnlineLog) return;
    if (!_logRange) _logRange = _logRangeDefault(7);
    var r = _logRange;
    box.innerHTML = '<div class="card"><div class="section-title">上网记录 ' +
        '<span class="more" id="log-total"></span></div>' +
      '<div style="display:flex;gap:8px;align-items:center;margin:2px 0 10px">' +
        '<input type="date" id="log-from" class="shuttle-date-in" aria-label="开始日期" value="' + r.from + '">' +
        '<span style="color:var(--muted)">~</span>' +
        '<input type="date" id="log-to" class="shuttle-date-in" aria-label="结束日期" value="' + r.to + '">' +
      '</div>' +
      '<div class="pill-row" style="align-items:center;margin-bottom:8px">' +
        '<button type="button" class="pill" data-act="logquick:1">今天</button>' +
        '<button type="button" class="pill" data-act="logquick:7">近 7 天</button>' +
        '<button type="button" class="pill" data-act="logquick:30">近 30 天</button>' +
        '<button type="button" class="btn-primary btn-compact sm" style="margin-left:auto" data-act="logquery">查询</button>' +
      '</div>' +
      '<div id="log-list"><div class="long-press-tip" style="padding:6px 0 2px">' +
        '选择日期范围后点击「查询」加载上网记录</div></div>' +
      '</div>';
  }
  function loadOnlineLog() {
    var el = $('#log-list');
    if (!el || !API.selfOnlineLog) return;
    if (!_logRange) _logRange = _logRangeDefault(7);
    el.innerHTML = '<div class="long-press-tip" style="padding:6px 0 2px">正在查询上网记录…</div>';
    API.selfOnlineLog(_logRange.from, _logRange.to, 20, 0).then(function (res) {
      var box = $('#log-list');
      if (!box) return;
      var rows = (res && res.rows) || [];
      var totalEl = $('#log-total');
      if (totalEl) totalEl.textContent = (res && res.total ? res.total : rows.length) + ' 条';
      var sid = savedSid();
      if (rows.length && rows[0].userName && sid && rows[0].userName !== sid) {
        box.innerHTML = failCard(new Error('返回的数据身份不符（' + rows[0].userName + ' ≠ ' + sid +
          '），已停止展示。'));
        return;
      }
      if (!rows.length) {
        box.innerHTML = '<div class="long-press-tip" style="padding:6px 0 2px">' +
          esc((res && res.raw) || '该日期范围内没有上网记录。') + '</div>';
        return;
      }
      box.innerHTML = rows.map(_logEntry).join('') +
        (res.total > rows.length ? '<div class="long-press-tip" style="margin-top:8px">共 ' +
          res.total + ' 条，已显示最近 ' + rows.length + ' 条</div>' : '');
    }).catch(function (e) {
      var box = $('#log-list');
      if (box) box.innerHTML = failCard(new Error('查询失败：' + ((e && e.message) || e), { cause: e }));
    });
  }

  var NEED_LOGIN_MSG = '学校系统本次要求验证码 —— 用官方登录页登一次即可（平时不需要验证码）。';

  function selfOpenLogin() {
    var base = API.selfBase ? API.selfBase() : 'https://www.cauc.edu.cn';
    var url = base + '/Self/login/?302=LI';
    var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
    if (!LW || !LW.open) { window.open(url, '_blank'); return; }
    var c = (API.getCreds && API.getCreds()) || {};
    var openIt = function () {
    var mc = (url.indexOf('webvpn') >= 0);
    if (API.syncMapCampus) { try { mc = API.syncMapCampus() || mc; } catch (e) {} }
    toast('已打开学校登录页（App 内置浏览器）');
    LW.open({
      url: url, fallbackUrl: url, title: '校园网自助服务',
      domains: [], browse: true, mapCampus: mc,
      user: c.sid || '', pwd: c.pwd || '', auto: false
    }).then(function (r) {
      try { if (r && r.ok && API.selfResetCaptcha) API.selfResetCaptcha(); } catch (e) {}
      var after = function () {
        try { if (S.route === 'network') selfRender(); } catch (e) {}
      };
      if (r && r.ok && API.selfSyncSession) {
        toast('已登录，正在同步会话…');
        API.selfSyncSession().then(function (n) {
          try {
            if (API.invalidateSelfDevices) API.invalidateSelfDevices();
            if (API.selfResetCaptcha) API.selfResetCaptcha();
          } catch (e) {}
          if (n) toast('会话已同步，正在刷新设备…');
          after();
        }, after);
      } else {
        after();
      }
    }).catch(function (e) { toast('打开失败：' + ((e && e.message) || e)); });
    };
    if (API.wvSessionEnsure) {
      API.wvSessionEnsure('https://https-www-cauc-edu-cn-443.webvpn.cauc.edu.cn/')
        .then(function (s) {
          if (s && s.ok === false && s.reason === 'no-cred') { toast('未保存账号密码，请先登录'); return; }
          if (s && s.via === 'silent-login') toast('会话已刷新，正在打开…');
          openIt();
        }).catch(function () { openIt(); });
    } else { openIt(); }
  }

  var _selfSig = '';
  function devSig(res) {
    var devs = (res && res.devices) || [];
    return 'dev:' + devs.map(function (d) {
      return [d.hostName || '', d.mac || '', d.ip || '', d.loginTime || ''].join('#');
    }).join('|');
  }
  function selfSetHtml(box, html, sig) {
    if (!box) return false;
    if (sig != null && sig === _selfSig) return false;
    if (sig != null) _selfSig = sig;
    box.innerHTML = html;
    return true;
  }

  function selfRender(force) {
    var box = $('#self-box');
    if (!box) return;
    if (!force) {
      var now = Date.now();
      if (selfRender._at && (now - selfRender._at) < 1200) return;
      selfRender._at = now;
    }
    var snap = (API.selfDevicesCached && API.selfDevicesCached()) || null;
    if (snap) {
      var sig0 = 'snap:' + JSON.stringify(snap);
      selfSetHtml(box, selfDevicesCard(snap), sig0);
      API.selfDevicesForce().then(function (res) {
        var el = $('#self-box');
        if (el && res && res.ok) {
          selfSetHtml(el, selfDevicesCard(res), devSig(res));
        } else if (el && res && res.needCaptcha) {
          selfSetHtml(el, selfLoginCard(res), 'cap:' + JSON.stringify(res));
        }
      }).catch(function () {});
      return;
    }

    selfSetHtml(box, '<div class="card">' +
      '<div class="section-title">校园网在线设备 <span class="more">自助服务</span></div>' +
      '<div class="long-press-tip" style="padding:6px 0 2px">正在读取在线设备…</div></div>');

    function fill(el, html) {
      if (!el) return;
      selfSetHtml(el, html, 'html:' + html.length + ':' + html.slice(0, 120));
    }
    function devices() {
      return API.selfOnline().then(function (d) {
        var res = { ok: true, devices: d };
        selfSetHtml($('#self-box'), selfDevicesCard(res), devSig(res));
      });
    }
    function form(p) { fill($('#self-box'), selfLoginCard(p || {})); }

    API.selfAlive(true).then(function (ok) {
      if (ok) return devices();
      return API.ensureWebvpn().catch(function () { return false; })
        .then(function () {
          if (API.selfCaptchaCooling && API.selfCaptchaCooling()) {
            return { needCaptcha: true, ok: false };
          }
          return API.selfPrepare();
        })
        .then(function (p) {
          if (p && p.loggedIn) return devices();
          if (p && p.ok === false && p.error) return form({ msg: p.error });
          var c = (API.getCreds && API.getCreds()) || {};
          if (!c.sid || !c.pwd) return form(p);
          return API.selfLogin(c.sid, c.pwd, '').then(function (r) {
            if (r && r.ok) return devices();
            if (r && r.code === 'captcha') return form({ msg: NEED_LOGIN_MSG });
            return form({ msg: (r && r.msg) || '' });
          });
        });
    }).catch(function (e) {
      form({ msg: String((e && e.message) || e) });
    });
  }

  function fmtExpire(s) {
    s = String(s || '');
    return s.length === 8 ? s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6) : s;
  }

  function renderXzxBalance(box) {
    if (!box || !API.getEcardBalance) return;
    Promise.all([
      API.getEcardBalance(),
      API.getElecBalance ? API.getElecBalance() : Promise.resolve({ balance: 0 })
    ]).then(function (r) {
      var card = r[0] || {}, elec = r[1] || {};
      box.innerHTML =
        '<div class="card">' +
          '<div class="section-title">实时余额 <span class="more">新中新 · 自动登录</span></div>' +
          '<div class="meter">' +
            '<div class="m-box" style="background:linear-gradient(135deg,#2a72de,#0b3d91)">' +
              '<div class="mt">饭卡余额</div><div class="mv">￥' + num(card.balance) + '</div></div>' +
            '<div class="m-box" style="background:linear-gradient(135deg,#f7a52b,#e08600)">' +
              '<div class="mt">电费余额</div><div class="mv">￥' + num(elec.balance) + '</div></div>' +
          '</div>' +
          '<div class="cb-id" style="padding-top:2px">' +
            esc([card.name, card.cardType, card.status].filter(Boolean).join(' · ')) +
            (card.account ? ' · 卡号 ' + esc(card.account) : '') +
          '</div>' +
        '</div>';
    }).catch(function (e) {
      box.innerHTML = '<div class="card"><div class="section-title">实时余额</div>' +
        '<div class="long-press-tip">' + esc(String((e && e.message) || e)) + '</div></div>';
    });
  }

  var _evalTimer = null;
  function evalProbeOnce() {
    var el = document.getElementById('eval-state');
    if (el) el.textContent = '探测中…';
    API.jxpjProbe().then(function (r) {
      var el2 = document.getElementById('eval-state');
      if (!el2) return;
      if (!r.loggedIn) el2.textContent = '未登录 · 点击下方按钮自动登录';
      else if (r.tasks) el2.textContent = '检测到可评任务';
      else el2.textContent = '已登录 · 暂无可评任务';
    }).catch(function (e) {
      var el3 = document.getElementById('eval-state');
      if (el3) el3.textContent = '探测失败：' + String((e && e.message) || e).slice(0, 60);
    });
  }
  function evalSetLoop(on) {
    if (_evalTimer) { clearInterval(_evalTimer); _evalTimer = null; }
    if (on) {
      evalProbeOnce();
      _evalTimer = setInterval(evalProbeOnce, 10 * 60 * 1000);
    }
  }
  function evalOn() { try { return localStorage.getItem('cauc_eval_probe') === '1'; } catch (e) { return false; } }

  function viewEval(c) {
    var on = evalOn();
    c.innerHTML =
      '<div class="card">' +
        '<div class="section-title">期末评教 <span class="more" id="eval-state">' + (on ? '探测中…' : '外网直连') + '</span></div>' +
        '<div class="long-press-tip">无需连接 WebVPN，自动使用统一身份认证账号登录评教系统。</div>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn-ghost" data-act="evalopen">手动评教</button>' +
          '<button type="button" class="btn-primary" data-act="evalauto">一键自动评教</button>' +
        '</div>' +
        '<div class="long-press-tip" style="margin-top:8px">自动评教按「B 多于 A」策略随机填答并逐门提交。</div>' +
      '</div>' +
      '<div class="card" style="padding:4px 16px">' +
        '<div class="list-item" style="border-bottom:none">' +
          '<div class="li-main">' +
            '<div class="li-t">定时探测待评课程</div>' +
            '<div class="li-s">开启后每 10 分钟检查一次可评任务（高峰期探测会略慢）</div>' +
          '</div>' +
          '<button type="button" role="switch" aria-checked="' + (on ? 'true' : 'false') + '" aria-label="切换定时探测待评课程" class="home-switch' + (on ? ' on' : '') + '" data-act="evaltoggle"></button>' +
        '</div>' +
      '</div>';
    if (on) evalProbeOnce(); else evalSetLoop(false);
  }

  function viewCard(c) {
    var flowBox = c;
    API.getCard().then(function (k) {
      var stats = k.stats;
      var stTxt = String(k.status || '正常');
      var stCls = /挂失|冻结|停|异常|注销/.test(stTxt) ? 'err' : (/正常|启用/.test(stTxt) ? 'ok' : 'brand');
      var cardIdMeta = ['校园卡', k.cardNo ? esc(k.cardNo) : ''].filter(Boolean).join(' · ');
      var subParts = [];
      if (k.type) subParts.push(esc(k.type));
      if (k.expire) subParts.push('有效期至 ' + esc(fmtExpire(k.expire)));
      var offlineNote = k.balance == null
        ? '<div class="card-hero-sub">该余额来自校内一卡通系统，校外不可达</div>' : '';
      var tilesHtml = stats
        ? '<div class="hero-tiles">' +
            '<div class="hero-tile static"><span class="ht-k">本月支出</span><span class="ht-v">￥' + num(stats.expenses) + '</span></div>' +
            '<div class="hero-tile static"><span class="ht-k">本月收入</span><span class="ht-v ok">￥' + num(stats.income) + '</span></div>' +
          '</div>'
        : '';

      var html =
        '<div class="hero card-hero">' +
          '<div class="hero-meta">' +
            '<span class="hero-week mono">' + cardIdMeta + '</span>' +
            '<span class="shuttle-state-pill ' + stCls + '">' + esc(stTxt) + '</span>' +
          '</div>' +
          '<div class="hero-focus static' + (stats ? '' : ' last') + '">' +
            '<div class="hf-main">' +
              '<span class="hf-unit">￥</span>' +
              '<span class="hf-num">' + num(k.balance) + '</span>' +
            '</div>' +
            '<span class="hf-sub">' + (subParts.length ? subParts.join(' · ') : '当前余额') + '</span>' +
          '</div>' +
          offlineNote +
          tilesHtml +
        '</div>';

      html += '<div class="card"><div class="section-title">卡片服务</div>' +
        '<div class="btn-row" style="margin-top:4px">' +
          '<button type="button" class="btn-primary" data-act="go:cardpay">付款码 / 认证码</button>' +
          '<button type="button" class="btn-ghost" data-act="card-recharge-sheet">校园卡充值</button>' +
        '</div>' +
        '<div class="btn-row" style="margin-top:8px">' +
          '<button type="button" class="btn-ghost danger" data-act="card-ops-sheet">挂失 / 解挂</button>' +
          '<button type="button" class="btn-ghost neutral" data-act="go:cardfound">捡获卡招领</button>' +
        '</div>' +
        '<div class="long-press-tip" style="margin-top:8px">付款码每 60 秒自动更新；校园卡充值下单后在官方收银台完成支付；挂失解挂与捡获卡招领均可在本页直接办理。</div>' +
      '</div>';

      var tx = k.transactions || [];
      html += '<div class="card"><div class="section-title">近期交易 <span class="more">' + tx.length + ' 条</span></div>' +
        (tx.length
          ? tx.map(function (t) {
              return '<div class="tx"><div><div class="tx-t">' + esc(t.title) + '</div><div class="tx-d">' + esc(t.date) + '</div></div>' +
                '<div class="tx-a ' + (t.inflow ? 'in' : 'out') + '">' + (t.inflow ? '+' : '') + num(t.amount) + '</div></div>';
            }).join('')
          : empty(I.card, '暂无交易记录')) +
        '</div>';

      if (flowBox) flowBox.innerHTML = html;
    }).catch(function (e) {
      if (flowBox) {
        flowBox.innerHTML = '<div class="card"><div class="section-title">校园卡</div>' +
          '<div class="long-press-tip">' + esc(String((e && e.message) || e)) +
          '<br/>流水来自校内一卡通系统，校外不可达。</div></div>';
      }
    });
  }

  function cardPayStop() {
    var p = S.cardPay;
    if (p.timer) { clearInterval(p.timer); p.timer = null; }
    if (p.ws) { try { p.ws.close(); } catch (e) {} p.ws = null; }
    p.wsCode = '';
  }

  function cardPaySyncWs(code) {
    var p = S.cardPay;
    if (!code || p.mode !== 'pay' || typeof WebSocket === 'undefined' || API.isMock()) return;
    if (p.ws && p.ws.readyState === 1) {
      if (p.wsCode !== code) {
        p.wsCode = code;
        try {
          p.ws.send(JSON.stringify({ appCode: 'mobile_service_platform', module: 'qrcode_ykt', userId: code }));
        } catch (e) {}
      }
      return;
    }
    if (p.ws && p.ws.readyState === 0) return;
    try {
      var ws = new WebSocket('wss://ec.cauc.edu.cn/websocket/mobile_service_platform/qrcode_ykt/payCode');
      p.ws = ws;
      ws.onopen = function () {
        if (S.route !== 'cardpay' || S.cardPay.ws !== ws) return;
        var cur = S.cardPay.codes[0] || code;
        S.cardPay.wsCode = cur;
        try {
          ws.send(JSON.stringify({ appCode: 'mobile_service_platform', module: 'qrcode_ykt', userId: cur }));
        } catch (e) {}
      };
      ws.onmessage = function (ev) {
        if (S.route !== 'cardpay') return;
        try {
          var res = JSON.parse(ev.data || '{}');
          if (res && res.code === 200) {
            toast('支付完成');
            cardPayLoadBatch(true);
          }
        } catch (e) {}
      };
      ws.onerror = function () {};
      ws.onclose = function () { if (S.cardPay.ws === ws) S.cardPay.ws = null; };
    } catch (e) {}
  }

  function maskPayCode(code) {
    var s = String(code || '');
    if (s.length <= 8) return s;
    return s.slice(0, 4) + ' **** ' + s.slice(-4);
  }

  function renderCardPayScreen() {
    var box = $('#cardpay-stage');
    if (!box || S.route !== 'cardpay') return;
    var p = S.cardPay;
    var isAuth = p.mode === 'auth';
    var accs = p.list || [];
    var curAcc = accs[p.selectedIdx] || accs[0] || null;
    var accPills = (!isAuth && accs.length > 1)
      ? '<div class="pill-row" style="margin-bottom:10px">' + accs.map(function (a, i) {
          var name = a.payName || a.name || a.cardname || ('付款账户 ' + (i + 1));
          return '<button type="button" class="pill' + (i === p.selectedIdx ? ' on' : '') +
            '" data-act="cardpay-acc:' + i + '">' + esc(name) + '</button>';
        }).join('') + '</div>'
      : '';

    var body = '';
    if (p.loading && !p.codes.length) {
      body = '<div class="paycode-panel">' + loading('正在获取动态码…') + '</div>';
    } else if (p.err) {
      body = '<div class="paycode-panel">' +
        '<div class="empty-state" style="padding:20px 10px"><div class="es-ico">' + I.card + '</div>' +
        '<div style="color:#111827;font-weight:600;margin-bottom:6px">' + esc(p.err) + '</div>' +
        '<div class="btn-row" style="margin-top:12px">' +
          '<button type="button" class="btn-ghost" data-act="cardpay-refresh">重新获取</button>' +
          (/挂失/.test(p.err) ? '<button type="button" class="btn-primary" data-act="card-ops-sheet">前往解挂</button>' : '') +
        '</div></div></div>';
    } else if (p.codes.length) {
      var code = String(p.codes[0] || '');
      var bar = barcodeSvg(code);
      var qr = qrSvg(code, isAuth ? '校园认证二维码' : '校园付款二维码');
      body = '<div class="paycode-panel">' +
        (bar ? '<div class="paycode-bar" data-act="cardpay-num">' + bar + '</div>' : '') +
        '<div class="paycode-num" data-act="cardpay-num">' +
          esc(p.showNum ? code : (maskPayCode(code) + ' · 点击查看数字')) +
        '</div>' +
        '<div class="paycode-qr">' + qr + '</div>' +
        '<div class="paycode-foot">' +
          '<span><b id="paycode-left">' + String(p.left) + '</b> 秒后自动刷新</span>' +
          '<button type="button" class="net-refresh-pill" data-act="cardpay-refresh">刷新</button>' +
        '</div>' +
      '</div>';
      cardPaySyncWs(code);
    } else {
      body = '<div class="paycode-panel"><div class="empty-state">暂无可用动态码</div></div>';
    }

    var tip = isAuth
      ? '认证码用于校内门禁或终端核验身份，勿向他人展示或转发。'
      : '请将条形码或二维码对准消费机扫码口，数字仅用于当面付款。';
    box.innerHTML = accPills + body + '<div class="banner"><div>' + esc(tip) + '</div></div>';
  }

  function cardPayLoadBatch(force) {
    var p = S.cardPay;
    if (!force && p.codes.length > 1) {
      p.codes.shift();
      p.left = p.expires || 60;
      renderCardPayScreen();
      return;
    }
    var cur = (p.list && (p.list[p.selectedIdx] || p.list[0])) || {};
    if (cur.lostflag === 1 || cur.lostflag === '1' || cur.status === 0) {
      p.loading = false;
      p.codes = [];
      p.err = '当前校园卡已挂失，请先解挂后再使用';
      renderCardPayScreen();
      return;
    }
    p.loading = true;
    p.err = '';
    renderCardPayScreen();
    API.getPayCodeBatch({
      account: cur.account || '',
      payacc: p.mode === 'auth' ? '###' : (cur.payacc || '###'),
      paytype: p.mode === 'auth' ? '1' : String(cur.paytype || '1'),
      codeType: p.mode === 'auth' ? 'authCode' : ''
    }).then(function (r) {
      if (S.route !== 'cardpay') return;
      p.loading = false;
      p.expires = Math.max(10, Number((r && r.expires) || 60));
      p.codes = (r && Array.isArray(r.barcode)) ? r.barcode.slice() : [];
      p.left = p.expires;
      if (!p.codes.length) p.err = '未获取到可用动态码';
      renderCardPayScreen();
    }).catch(function (e) {
      if (S.route !== 'cardpay') return;
      p.loading = false;
      p.codes = [];
      p.err = String((e && e.message) || e || '获取失败');
      renderCardPayScreen();
    });
  }

  function cardPayStartTimer() {
    var p = S.cardPay;
    if (p.timer) clearInterval(p.timer);
    p.timer = setInterval(function () {
      if (S.route !== 'cardpay') { cardPayStop(); return; }
      if (p.loading || !p.codes.length) return;
      p.left = Math.max(0, (p.left || 0) - 1);
      if (p.left <= 0) {
        cardPayLoadBatch(false);
      } else {
        var el = document.getElementById('paycode-left');
        if (el) el.textContent = String(p.left);
      }
    }, 1000);
  }

  function viewCardPay(c) {
    var p = S.cardPay;
    c.innerHTML =
      '<div class="seg" role="tablist">' +
        '<button type="button" class="' + (p.mode === 'pay' ? 'on' : '') + '" data-act="cardpay-mode:pay">付款码</button>' +
        '<button type="button" class="' + (p.mode === 'auth' ? 'on' : '') + '" data-act="cardpay-mode:auth">认证码</button>' +
      '</div>' +
      '<div id="cardpay-stage">' + loading('正在初始化付款信息…') + '</div>';
    cardPayStartTimer();
    if (p.list && p.list.length && p.codes && p.codes.length) {
      renderCardPayScreen();
      return;
    }
    p.loading = true; p.err = '';
    API.getPayInfo().then(function (list) {
      if (S.route !== 'cardpay') return;
      p.list = Array.isArray(list) ? list : [];
      if (p.selectedIdx >= p.list.length) p.selectedIdx = 0;
      if (!p.list.length) {
        p.loading = false;
        p.err = '暂未获取到校园卡付款账户，请确认已绑定校园卡';
        renderCardPayScreen();
        return;
      }
      cardPayLoadBatch(true);
    }).catch(function (e) {
      if (S.route !== 'cardpay') return;
      p.loading = false;
      p.err = String((e && e.message) || e);
      renderCardPayScreen();
    });
  }

  function cardRechargeSheet() {
    var amts = ['20', '50', '100', '200'];
    var cur = String(S.cardRechargeAmt || '50');
    return '<div class="section-title">校园卡充值</div>' +
      '<div class="long-press-tip">选择或输入充值金额（单位：元），确认后将打开学校收银台完成付款。</div>' +
      '<div class="amt-grid">' + amts.map(function (a) {
        return '<button type="button" class="amt-chip' + (cur === a ? ' on' : '') +
          '" data-act="cardrecharge-pick:' + a + '">' + a + ' 元</button>';
      }).join('') + '</div>' +
      '<div class="pay-row">' +
        '<input id="card-rec-amt" class="txt-in" type="number" inputmode="decimal" min="0.01" max="9999" step="0.01" ' +
          'value="' + esc(cur) + '" placeholder="输入金额（元）" aria-label="校园卡充值金额（元）"/>' +
        '<button type="button" class="btn-primary btn-compact" data-act="cardrecharge-do"><span class="btn-label">前往支付</span></button>' +
      '</div>';
  }

  function renderCardOpsSheet() {
    var o = S.cardOps;
    if (o.loading) {
      openSheet('<div class="section-title">挂失与解挂</div>' + loading('正在读取校园卡状态…'));
      return;
    }
    if (o.err) {
      openSheet(
        '<div class="section-title">挂失与解挂</div>' +
        '<div class="banner warn"><div>' + esc(o.err) + '</div></div>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn-ghost neutral" data-act="closesheet">关闭</button>' +
          '<button type="button" class="btn-primary" data-act="card-ops-sheet">重试</button>' +
        '</div>'
      );
      return;
    }
    var list = o.cards || [];
    var rows = list.length
      ? list.map(function (cd) {
          var lost = Number(cd.lostflag) === 1;
          return '<div class="list-item" style="cursor:default">' +
            '<div class="li-main">' +
              '<div class="li-t">' + esc(cd.cardname || '校园卡') + ' · ' + esc(cd.account || '') + '</div>' +
              '<div class="li-s">学号 ' + esc(cd.sno || '') + '</div>' +
            '</div>' +
            '<span class="shuttle-state-pill ' + (lost ? 'err' : 'ok') + '" style="margin-right:8px">' + (lost ? '已挂失' : '正常') + '</span>' +
            (lost
              ? '<button type="button" class="btn-primary btn-compact sm" data-act="cardops-unlost-start:' + esc(cd.account || '') + '">解挂</button>'
              : '<button type="button" class="btn-ghost danger btn-compact sm" data-act="cardops-lost-confirm:' + esc(cd.account || '') + '">挂失</button>') +
          '</div>';
        }).join('')
      : '<div class="empty-state">暂未查到校园卡记录</div>';
    openSheet(
      '<div class="section-title">挂失与解挂</div>' +
      rows +
      '<div class="long-press-tip" style="margin-top:10px">挂失后卡片将暂停消费，随时可点击「解挂」输入 6 位查询密码恢复。</div>' +
      '<button type="button" class="btn-ghost neutral" data-act="closesheet">关闭</button>'
    );
  }

  function renderCardKeyboardSheet() {
    var o = S.cardOps;
    var kb = o.kb || {};
    var imgs = Array.isArray(kb.numberKeyboardImage) ? kb.numberKeyboardImage : [];
    var dots = [];
    for (var i = 0; i < 6; i++) {
      var filled = i < o.pinChars.length;
      dots.push('<div class="pin-dot' + (filled ? ' filled' : '') + '">' + (filled ? '•' : '') + '</div>');
    }
    var keysHtml = '';
    if (!imgs.length) {
      keysHtml = loading('正在加载安全数字键盘…');
    } else {
      var cells = [];
      for (var k = 0; k < Math.min(9, imgs.length); k++) {
        cells.push('<button type="button" class="kb-key" data-act="kb-digit:' + k + '" aria-label="数字键">' +
          '<img src="data:image/png;base64,' + esc(imgs[k]) + '" alt=""/></button>');
      }
      cells.push('<button type="button" class="kb-key kb-fn" data-act="card-ops-sheet">返回</button>');
      if (imgs[9]) {
        cells.push('<button type="button" class="kb-key" data-act="kb-digit:9" aria-label="数字键">' +
          '<img src="data:image/png;base64,' + esc(imgs[9]) + '" alt=""/></button>');
      } else {
        cells.push('<div></div>');
      }
      cells.push('<button type="button" class="kb-key kb-fn" data-act="kb-del">退格</button>');
      keysHtml = '<div class="kb-grid">' + cells.join('') + '</div>';
    }
    openSheet(
      '<div class="section-title">输入一卡通查询密码</div>' +
      '<div class="long-press-tip">请输入 6 位校园卡查询密码以解挂卡片 ' + esc(o.account || '') + '。</div>' +
      (o.kbErr ? '<div class="banner warn" style="margin-top:8px"><div>' + esc(o.kbErr) + '</div></div>' : '') +
      '<div class="pin-dots">' + dots.join('') + '</div>' +
      (o.busy ? loading('正在提交解挂…') : keysHtml) +
      '<button type="button" class="btn-ghost neutral" style="margin-top:12px" data-act="closesheet">取消</button>'
    );
  }

  function cardFoundLoad(append) {
    var f = S.cardFound;
    var nextPage = append ? (f.page + 1) : 1;
    f.loading = true;
    f.err = '';
    if (!append) { f.list = []; f.page = 1; }
    if (S.route === 'cardfound') renderCardFoundList();
    API.getFoundCards({ keyword: f.keyword, pageIndex: nextPage, pageSize: 20 }).then(function (res) {
      f.loading = false;
      f.page = nextPage;
      f.total = Number((res && res.total) || 0);
      var rows = (res && Array.isArray(res.list)) ? res.list : [];
      f.list = append ? f.list.concat(rows) : rows;
      f._init = true;
      if (S.route === 'cardfound') renderCardFoundList();
    }).catch(function (e) {
      f.loading = false;
      f.err = String((e && e.message) || e || '查询捡获卡失败');
      if (S.route === 'cardfound') renderCardFoundList();
    });
  }

  function renderCardFoundList() {
    var f = S.cardFound;
    var cntEl = $('#shk-count');
    if (cntEl) cntEl.textContent = '共 ' + String(f.total || 0) + ' 条';
    var box = $('#shk-list-box');
    if (!box) return;
    if (f.loading && !f.list.length) {
      box.innerHTML = '<div class="card">' + loading('正在查询捡获卡记录…') + '</div>';
      return;
    }
    if (f.err && !f.list.length) {
      box.innerHTML = '<div class="card"><div class="banner warn"><div>' + esc(f.err) + '</div></div>' +
        '<button type="button" class="btn-ghost" data-act="shk-search">重新查询</button></div>';
      return;
    }
    if (!f.list.length) {
      box.innerHTML = '<div class="card">' + empty(I.card, '暂无匹配的捡获卡记录') + '</div>';
      return;
    }
    var rows = f.list.map(function (it, idx) {
      var who = [it.name || '未记名', it.sno].filter(Boolean).join(' · ');
      return '<div class="list-item" style="cursor:default">' +
        '<div class="li-main">' +
          '<div class="li-t">' + esc(who) + '</div>' +
          '<div class="li-s">存放地点：' + esc(it.addr || '见领取说明') +
            (it.time ? '<br/>发布时间：' + esc(it.time) : '') + '</div>' +
        '</div>' +
        '<button type="button" class="btn-ghost btn-compact sm" data-act="shk-claim:' + idx + '">去领卡</button>' +
      '</div>';
    }).join('');
    var moreHtml = (f.list.length < f.total)
      ? '<button type="button" class="btn-ghost" style="margin-top:10px" data-act="shk-more"' +
          (f.loading ? ' disabled' : '') + '>' + (f.loading ? '加载中…' : '加载更多') + '</button>'
      : '';
    box.innerHTML = '<div class="card">' + rows + moreHtml + '</div>';
  }

  function viewCardFound(c) {
    var f = S.cardFound;
    c.innerHTML =
      '<div class="card">' +
        '<div class="section-title">捡获卡查询 <span class="more" id="shk-count">共 ' + String(f.total || 0) + ' 条</span></div>' +
        '<div class="pay-row">' +
          '<input id="shk-search-in" class="txt-in" type="search" value="' + esc(f.keyword || '') + '" ' +
            'placeholder="输入姓名或学工号搜索" aria-label="输入姓名或学工号搜索"/>' +
          '<button type="button" class="btn-primary btn-compact" data-act="shk-search">搜索</button>' +
        '</div>' +
        '<div class="long-press-tip" style="margin-top:8px">支持按失主姓名或学工号检索招领记录；数据来自校园一卡通招领系统。</div>' +
      '</div>' +
      '<div id="shk-list-box"></div>';
    if (!f._init && !f.loading) {
      cardFoundLoad(false);
    } else {
      renderCardFoundList();
    }
  }

  function roomBuildList(r) {
    if (!r.ninghe) return API.ROOM_BUILDS;
    var nh = (API.roomBuildsNinghe && API.roomBuildsNinghe()) || [];
    return [{ v: '', t: '全部楼号' }].concat(nh.map(function (n) { return { v: n, t: n }; }));
  }
  function lhVal(r) { return r.ninghe ? (r.lhnh || '') : (r.lh || ''); }

  function viewRooms(c) {
    var r = S.rooms;
    if (!r._restored) {
      r._restored = true;
      try {
        var saved = JSON.parse(localStorage.getItem('cauc_rooms_v2') || 'null');
        if (saved) {
          r.ninghe = !!saved.ninghe; r.weeks = saved.weeks || []; r.days = saved.days || [];
          r.sections = saved.sections || []; r.lh = saved.lh || ''; r.lhnh = saved.lhnh || '';
          r.cdlb = saved.cdlb || '';
          r.cdmc = saved.cdmc || ''; r.qszws = saved.qszws || ''; r.jszws = saved.jszws || '';
        }
      } catch (e) {}
    }
    var WEEKS = 20;

    function multiRow(key, items, label, cols) {
      var sel = r[key] || [];
      var cls = cols ? 'pill-row pill-grid' : 'pill-row';
      var sty = cols ? ' style="grid-template-columns:repeat(' + cols + ',1fr)"' : '';
      return '<div class="card"><div class="section-title">' + label +
        '<div class="section-actions">' +
          '<button type="button" class="net-refresh-pill neutral" data-act="roomall:' + key + ':1">全选</button>' +
          '<button type="button" class="net-refresh-pill neutral" data-act="roomall:' + key + ':0">清空</button>' +
        '</div></div>' +
        '<div class="' + cls + '"' + sty + '>' + items.map(function (x) {
          var v = x.v, on = sel.indexOf(v) >= 0;
          return '<button class="pill' + (on ? ' on' : '') + '" data-act="roompick:' + key + ':' + v + '">' + x.t + '</button>';
        }).join('') + '</div></div>';
    }

    var weekItems = []; for (var wi = 1; wi <= WEEKS; wi++) {
      weekItems.push({ v: wi, t: wi === API.currentWeek() ? '本周' : ('' + wi) });
    }
    var dayItems = [1, 2, 3, 4, 5, 6, 7].map(function (d) {
      return { v: d, t: ['一', '二', '三', '四', '五', '六', '日'][d - 1] };
    });
    var jcItems = []; for (var ji = 1; ji <= 12; ji++) { jcItems.push({ v: ji, t: '第' + ji + '节' }); }

    var resHtml;
    if (r.loading) resHtml = loading('正在查询空教室…');
    else if (r.err) resHtml = failCard(new Error(r.err));
    else if (r.result) {
      var rooms = r.result.rooms || [];
      resHtml = '<div class="card"><div class="section-title">空闲教室 <span class="more">' +
        rooms.length + (r.result.total > rooms.length ? ' / ' + r.result.total : '') + ' 间</span></div>' +
        (rooms.length
          ? '<div class="room-grid">' + rooms.map(function (x) {
              var nm = x.name || x.room || '';
              return '<div class="room"><div class="r-n">' + esc(nm) + '</div>' +
                '<div class="r-s">' + (x.seats ? x.seats + ' 座' : '') +
                (x.floor ? ' · ' + x.floor + ' 层' : '') + '</div></div>';
            }).join('') + '</div>' +
            '<div class="long-press-tip" style="margin-top:12px">按' +
              (r.weeks.length === 1 ? '第' + r.weeks[0] + '周' : r.weeks.length + '个周次') + ' · ' +
              r.days.map(function (d) { return weekdayName(d); }).join('/') + ' · ' +
              (r.sections.length === 1 ? '第' + r.sections[0] + '节' : r.sections.length + '个节次') +
              (API.isMock() ? ' · 演示数据' : ' · 实时') + '</div></div>'
          : '<div class="long-press-tip" style="padding:6px 0 2px">该时段没有空闲教室，换个时段试试。</div></div>');
    } else {
      resHtml = '<div class="card"><div class="long-press-tip" style="padding:6px 0 2px">' +
        '选好 <b>周次、星期、节次</b>（必选，可多选）后点「查询」。<br/>' +
        '楼号 / 类别 / 名称 / 座位数都不选 = 不筛选。</div></div>';
    }

    c.innerHTML =
      '<div class="card"><div class="section-title">校区</div><div class="pill-row">' +
        '<button class="pill' + (!r.ninghe ? ' on' : '') + '" data-act="roomcampus:0">东丽校区</button>' +
        '<button class="pill' + (r.ninghe ? ' on' : '') + '" data-act="roomcampus:1">宁河校区</button>' +
      '</div></div>' +
      multiRow('weeks', weekItems, '周次', 5) +
      multiRow('days', dayItems, '星期', 4) +
      multiRow('sections', jcItems, '节次', 4) +
      '<div class="card"><div class="section-title">筛选（可不选）</div>' +
        '<div class="pill-row" style="margin-bottom:8px">' +
          '<select id="room-lh" aria-label="教学楼" class="txt-in" style="flex:1;min-width:0;width:100%">' +
            roomBuildList(r).map(function (b) { return '<option value="' + esc(b.v) + '"' + (lhVal(r) === b.v ? ' selected' : '') + '>' + esc(b.t) + '</option>'; }).join('') +
          '</select>' +
          '<select id="room-cdlb" aria-label="场地类别" class="txt-in" style="flex:1;min-width:0;width:100%">' +
            API.ROOM_TYPES.map(function (b) { return '<option value="' + b.v + '"' + (r.cdlb === b.v ? ' selected' : '') + '>' + esc(b.t) + '</option>'; }).join('') +
          '</select></div>' +
        '<input id="room-cdmc" aria-label="场地名称或编号" class="txt-in" type="text" placeholder="按场地名称/编号搜索（可不填）" value="' + esc(r.cdmc) + '" style="width:100%;margin-bottom:8px"/>' +
        '<div style="display:flex;gap:8px;align-items:center">' +
          '<input id="room-qszws" aria-label="最小座位数" class="txt-in" type="number" inputmode="numeric" placeholder="座位数≥" value="' + esc(r.qszws) + '" style="flex:1;min-width:0;width:100%"/>' +
          '<span style="color:var(--muted);flex:0 0 auto">~</span>' +
          '<input id="room-jszws" aria-label="最大座位数" class="txt-in" type="number" inputmode="numeric" placeholder="座位数≤" value="' + esc(r.jszws) + '" style="flex:1;min-width:0;width:100%"/>' +
        '</div></div>' +
      '<button class="btn-primary" data-act="roomquery">查询空教室</button>' +
      '<div id="rooms-result" style="margin-top:14px">' + resHtml + '</div>';
  }

  function roomsReadInputs() {
    var r = S.rooms;
    var g = function (id) { var el = $('#' + id); return el ? el.value : ''; };
    if (r.ninghe) r.lhnh = g('room-lh'); else r.lh = g('room-lh');
    r.cdlb = g('room-cdlb');
    r.cdmc = g('room-cdmc'); r.qszws = g('room-qszws'); r.jszws = g('room-jszws');
  }

  function roomsQuery() {
    var r = S.rooms;
    roomsReadInputs();
    if (!r.weeks.length || !r.days.length || !r.sections.length) {
      toast('周次、星期、节次至少各选一个'); return;
    }
    try { localStorage.setItem('cauc_rooms_v2', JSON.stringify({
      ninghe: r.ninghe, weeks: r.weeks, days: r.days, sections: r.sections,
      lh: r.lh, lhnh: r.lhnh, cdlb: r.cdlb, cdmc: r.cdmc, qszws: r.qszws, jszws: r.jszws
    })); } catch (e) {}
    r.loading = true; r.err = ''; r.result = null;
    var el = $('#rooms-result');
    if (el) el.innerHTML = loading('正在查询空教室…');
    API.getEmptyRooms({ ninghe: r.ninghe, weeks: r.weeks, days: r.days, sections: r.sections,
                        lh: r.ninghe ? '' : r.lh, bldg: r.ninghe ? r.lhnh : '',
                        cdlb: r.cdlb, cdmc: r.cdmc, qszws: r.qszws, jszws: r.jszws })
      .then(function (res) {
        r.loading = false; r.result = res;
        var el2 = $('#rooms-result');
        if (!el2 || S.route !== 'rooms') return;
        if (r.ninghe) {
          var sel = $('#room-lh');
          if (sel) {
            var cur = sel.value;
            sel.innerHTML = roomBuildList(r).map(function (b) {
              return '<option value="' + esc(b.v) + '"' + (cur === b.v ? ' selected' : '') + '>' + esc(b.t) + '</option>';
            }).join('');
          }
        }
        var rooms = res.rooms || [];
        el2.innerHTML = '<div class="card"><div class="section-title">空闲教室 <span class="more">' +
          rooms.length + (res.total > rooms.length ? ' / ' + res.total : '') + ' 间</span></div>' +
          (rooms.length
            ? '<div class="room-grid">' + rooms.map(function (x) {
                var nm = x.name || x.room || '';
                return '<div class="room"><div class="r-n">' + esc(nm) + '</div>' +
                  '<div class="r-s">' + (x.seats ? x.seats + ' 座' : '') +
                  (x.floor ? ' · ' + x.floor + ' 层' : '') +
                  (x.type ? ' · ' + esc(x.type) : '') + '</div></div>';
              }).join('') + '</div>' +
              '<div class="long-press-tip" style="margin-top:12px">共 ' + res.total + ' 间空闲' +
              (API.isMock() ? '（演示数据）' : '') + '</div></div>'
            : '<div class="long-press-tip" style="padding:6px 0 2px">该时段没有空闲教室，换个时段试试。</div></div>');
      })
      .catch(function (e) {
        r.loading = false; r.err = (e && e.message) || String(e);
        var el2 = $('#rooms-result'); if (el2) el2.innerHTML = failCard(e);
      });
  }

  function viewCalendar(c) {
    API.getCalendar().then(function (list) {
      if (S.route !== 'calendar') return;
      c.innerHTML = '<div class="card"><div class="section-title">' + esc(API.CONFIG.SEMESTER) + ' 校历</div>' +
        '<div class="timeline">' + list.map(function (x) {
          return '<div class="tl-item' + (x.done ? ' done' : '') + '"><div class="tl-d">' + esc(x.date) + '</div>' +
            '<div class="tl-t">' + esc(x.title) + '</div><div class="tl-s">' + esc(x.sub) + '</div></div>';
        }).join('') + '</div></div>';
    }).catch(function (e) {
      if (S.route !== 'calendar') return;
      c.innerHTML = failCard(e);
    });
  }

  function viewNet(c) {
    c.innerHTML = loading('正在检测校园网…');
    Promise.all([
      API.netStatus().catch(function () { return { online: false, status: 0 }; })
    ]).then(function (r) {
      if (S.route !== 'net') return;
      var st = r[0];
      var sid = savedSid();
      var hasPwd = API.hasSessionPwd && API.hasSessionPwd();
      var heroTxt = st.online ? '已在线'
        : (st.netIn ? '校园网内 · 未认证' : '未认证');
      var heroSub = st.online ? '外网可达'
        : (st.netIn ? '内网可达；认证后才能上外网' : '外网被门户拦截 / 不在校园网');
      var netPill = st.online
        ? '<span class="ex-badge live" style="display:inline-flex;align-items:center;gap:5px"><span class="sp-dot" style="width:6px;height:6px;border-radius:50%;background:currentColor"></span>校园网已认证</span>'
        : (st.netIn
            ? '<span class="ex-badge" style="background:var(--pill-warn-bg);color:var(--pill-warn-fg)">内网 · 未认证</span>'
            : '<span class="ex-badge done">离线 / 未认证</span>');
      var h =
        '<div class="hero" style="text-align:center">' +
          '<div style="margin-bottom:6px">' + netPill + '</div>' +
          '<div style="font-size:28px;font-weight:800;margin:4px 0 4px">' + heroTxt + '</div>' +
          '<div class="h-meta">' + (esc(sid) || '未登录') + ' · ' + heroSub + '</div>' +
        '</div>' +
        '<div class="card">' +
          '<div class="btn-row" style="margin-top:0">' +
            '<button type="button" class="btn-ghost danger" data-act="netlogout">注销校园网</button>' +
            '<button type="button" class="btn-primary" data-act="netlogin">' + (st.online ? '重新认证' : '一键登录') + '</button>' +
          '</div>' +
          (hasPwd ? '' : '<div class="long-press-tip" style="margin-top:8px">本次会话未保存密码。请先退出并重新用「学号 + 统一身份认证密码」登录一次，之后即可一键认证。</div>') +
        '</div>' +
        '<div class="card"><div class="section-title">网络连通性测试<button type="button" class="net-refresh-pill" data-act="nettest">重新测试</button></div>' +
          '<div id="net-test-result" class="long-press-tip">点击右上角「重新测试」开始</div>' +
        '</div>' +
        '<div class="banner" style="margin-bottom:0"><div>' +
          '校园网使用 Dr.COM 门户认证，账号为学号，密码与统一身份认证一致；认证后 IPv6 免流量通道通常随之可用。' +
        '</div></div>';
      c.innerHTML = h;
    }).catch(function (e) {
      if (S.route !== 'net') return;
      c.innerHTML = failCard(e);
    });
  }

  function runNetTest() {
    var box = $('#net-test-result'); if (!box) return;
    box.innerHTML = '测试中…';
    API.netTest().then(function (list) {
      box.innerHTML = list.map(function (t) {
        return '<div class="kv"><span class="k">' + esc(t.name) + (t.v6 ? ' · IPv6' : ' · IPv4') + '</span>' +
          '<span class="v" style="color:' + (t.ok ? 'var(--ok)' : 'var(--danger)') + '">' +
          (t.ok ? '可达 ' + t.ms + 'ms' : '不可达') + '</span></div>';
      }).join('');
    }).catch(function (e) { box.textContent = '测试失败：' + (e.message || e); });
  }

  function doWebvpnLogin() {
    var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
    if (!LW || !LW.open) { toast('当前环境不支持'); return; }
    if (!(API.hasCreds && API.hasCreds())) { toast('请先登录账号'); return; }
    localStorage.removeItem('cauc_wv_ask_at');
    localStorage.removeItem('cauc_wv_ok_at');
    localStorage.removeItem('cauc_wv_off');
    var c = API.getCreds();
    toast('正在打开 WebVPN…');
    LW.open({
      url: 'https://webvpn.cauc.edu.cn/',
      title: 'WebVPN 自动登录',
      domains: ['webvpn.cauc.edu.cn'],
      user: c.sid,
      pwd: c.pwd,
      auto: true
    }).then(function (r) {
      if (r && r.ok) {
        localStorage.setItem('cauc_wv_ok_at', String(Date.now()));
        localStorage.removeItem('cauc_wv_off');
        localStorage.removeItem('cauc_wv_fail_at');
        toast('WebVPN 已登录');
        renderContent();
      } else {
        toast('未检测到登录状态，可返回重试或手动登录');
      }
    }).catch(function (e) { toast('打开失败：' + ((e && e.message) || e)); });
  }

  function doTestJwgl() {
    toast('正在重新连接 WebVPN…');
    API.reloginWebvpn().then(function (r) {
      if (r && r.ok) {
        toast(r.verified ? 'WebVPN 已重连'
                         : (r.reason || '已发起登录，稍后自动确认'));
        API.probeAndApply(true).catch(function () {});
      } else {
        toast('重连失败：' + ((r && r.reason) || '未知原因'));
      }
      if (S.route === 'home') {
        var el = document.getElementById('h-status');
        if (el) el.innerHTML = homeStatusBar();
      }
    }).catch(function (e) {
      toast('重连失败：' + ((e && e.message) || e));
    });
  }

  function doNetLogin() {
    var sid = savedSid();
    if (!sid) { toast('请先登录账号'); return; }
    if (!API.hasSessionPwd || !API.hasSessionPwd()) {
      toast('未保存可用密码，请重新登录');
      return;
    }
    toast('正在认证…');
    API.netLogin().then(function (r) {
      toast(r.msg || '认证成功');
      renderContent();
    }).catch(function (e) { toast('认证失败：' + (e.message || e)); });
  }
  function doNetLogout() {
    API.netLogout().then(function (r) {
      toast(r.msg || (r.ok ? '已注销' : '注销返回异常'));
      renderContent();
    }).catch(function (e) { toast('注销失败：' + (e.message || e)); });
  }

  var JWGL_HOSTS = {
    campus: 'http://jwgl.cauc.edu.cn',
    webvpn: 'https://http-jwgl-cauc-edu-cn-80.webvpn.cauc.edu.cn'
  };
  var JWGL_PAGES = [
    { t: '学业情况（GPA·修读进度·成绩）', u: 'xsxy/xsxyqk_cxXsxyqkIndex.html?echarts=1&gnmkdm=N105515&layout=default', d: '一站式：平均绩点 / 学分要求与获得 / 全部课程成绩' },
    { t: '教务门户（全部功能）', u: 'xtgl/index_initMenu.html', d: '成绩 / 课表 / 考试 / 选课 / 学籍 / 教材等全部功能' }
  ];
  function openJwgl(pageUrl) {
    var sid = savedSid();
    if (!sid) { toast('请先在「我的」中登录'); return; }
    var host = (API.webvpnBlocked && API.webvpnBlocked())
      ? JWGL_HOSTS.campus
      : (API.jwglBase ? API.jwglBase() : JWGL_HOSTS.campus);
    var q = 'mhsso/ltappiotlogin?loginName=' + encodeURIComponent(sid) +
            '&url=' + encodeURIComponent(pageUrl);
    var url = (API.jwglEntryUrl && !API.webvpnBlocked())
      ? API.jwglEntryUrl(pageUrl)
      : host + '/' + q;
    var fallbackUrl = JWGL_HOSTS.campus + '/' + q;
    var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;

    function doOpen() {
      if (!LW || !LW.open) { window.open(url, '_blank'); return; }
      LW.open({
        url: url,
        fallbackUrl: fallbackUrl,
        title: '教务系统',
        domains: [],
        browse: true,
        mapCampus: (url.indexOf('webvpn.cauc.edu.cn') >= 0)
      }).then(function (r) {
        if (r && r.webvpnLoginBounce) {
          if (API.wvSessionInvalidate) API.wvSessionInvalidate('jwgl-bounce');
          var now = Date.now();
          if (now - (openJwgl._lastBounce || 0) > 30000) {
            openJwgl._lastBounce = now;
            toast('登录状态已过期，正在重新登录…');
            var refreshP = (API.jwglRefreshSession
              ? API.jwglRefreshSession().catch(function () { return null; })
              : Promise.resolve(null));
            refreshP.then(function () {
              if (host.indexOf('webvpn') < 0) {
                toast('会话已刷新，正在重新打开…');
                setTimeout(doOpen, 500);
                return null;
              }
              return API.wvSessionEnsure(host, true);
            }).then(function (rr) {
              if (rr === null || rr === undefined) return;
              if (rr && rr.ok) {
                toast('已重新登录，正在打开…');
                setTimeout(doOpen, 600);
              } else {
                var why = String((rr && rr.reason) || '');
                toast(/not-allowed/i.test(why)
                  ? '账号可能已在其他设备登录，请前往「我的」重新登录'
                  : '自动登录未成功，请前往「我的」重新登录');
              }
            }).catch(function () { toast('登录恢复失败，请前往「我的」重新登录'); });
          } else {
            toast('正在刷新登录状态，请稍候重试');
          }
          return;
        }
        if (r && r.webvpnRejected && API.markWebvpnBlocked) {
          API.markWebvpnBlocked();
          if (API.probeAndApply) API.probeAndApply(true);
        }
        if (S.route === 'jwgl') renderContent();
      }).catch(function (e) {
        toast('打开失败：' + ((e && e.message) || e));
      });
    }

    if (API.wvSessionEnsure) {
      API.wvSessionEnsure(host).then(function (s) {
        if (s && s.ok === false && s.reason === 'no-cred') {
          toast('未保存账号密码，请前往「我的」重新登录');
        } else if (s && s.ok === false && API.wvSessionInvalidate) {
          API.wvSessionInvalidate('ensure-failed:' + s.reason);
        }
      }).catch(function () {});
    }
    doOpen();
  }
  function viewJwgl(c) {
    var sid = savedSid();
    var h = '<div class="card"><div class="section-title">免登说明</div>' +
      '<div class="long-press-tip">利用教务与校园 App 的集成通道，点击下方任一入口即可' +
      '<b>免密码、免验证码</b>直接进入登录态页面（在 App 内置页面中打开）。会话有效期约 20-30 分钟，过期后重新点击即可。</div>' +
      '<div class="kv"><span class="k">学号</span><span class="v">' + esc(sid || '未登录') + '</span></div>' +
      '<div class="kv"><span class="k">实际通道</span>' +
        '<span class="v">' + esc(API.channelLabel()) + ' · ' + esc(API.probeLabel()) + '</span></div>' +
      '<div class="kv" style="border:none"><span class="k">地址</span>' +
        '<span class="v" style="font-size:11.5px;word-break:break-all">' + esc(API.jwglBase ? API.jwglBase() : '') + '</span></div>' +
      '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">' +
        ((API.webvpnOff && API.webvpnOff())
          ? '<button type="button" class="btn-ghost btn-compact" data-act="wvconnect">连接 WebVPN（默认通道）</button>'
          : '<button type="button" class="btn-ghost neutral btn-compact" data-act="wvdisconnect">断开 WebVPN（复原校内地址）</button>') +
        '<button type="button" class="btn-ghost btn-compact" data-act="wvrelogin">手动登录 WebVPN</button>' +
      '</div>' +
      '</div>';
    h += '<div class="card"><div class="section-title">功能入口</div>';
    JWGL_PAGES.forEach(function (p) {
      h += '<div class="list-item" role="button" tabindex="0" data-act="jwglopen" data-url="' + esc(p.u) + '">' +
        '<div class="li-main"><div class="li-t">' + esc(p.t) + '</div>' +
        '<div class="li-s">' + esc(p.d) + '</div></div>' +
        '<span class="chev">' + I.chevron + '</span></div>';
    });
    h += '</div>';
    c.innerHTML = h;
  }

  function gradCaptchaSheet(imgB64) {
    var src = String(imgB64 || '').indexOf('data:') === 0 ? imgB64 : ('data:image/png;base64,' + imgB64);
    return '<div class="section-title">研究生系统验证码</div>' +
      '<div class="long-press-tip" style="margin-bottom:10px">学校研究生系统本次要求输入图形验证码：</div>' +
      '<div style="text-align:center;margin-bottom:10px"><img src="' + esc(src) + '" alt="研究生系统验证码" style="max-width:220px;height:auto;border-radius:8px;border:1px solid var(--line)"/></div>' +
      '<input id="grad-captcha-in" class="txt-in" type="text" autocomplete="off" aria-label="研究生验证码" placeholder="请输入图中验证码" style="width:100%;margin-bottom:4px" autofocus/>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn-ghost neutral" data-act="closesheet">取消</button>' +
        '<button type="button" class="btn-primary" data-act="gradverify-do">提交验证</button>' +
      '</div>';
  }

  function stuTypeSheet() {
    var cur = isGrad() ? 'graduate' : 'undergraduate';
    var opts = [
      { k: 'undergraduate', t: '本科生', s: '正方教务（课表 / 考试 / 空教室 / 评教）' },
      { k: 'graduate', t: '研究生', s: '研究生管理系统（资料 / 导师 / 课表）' }
    ];
    return '<div style="font-size:16px;font-weight:700;margin-bottom:4px">切换学生身份</div>' +
      '<div class="long-press-tip" style="margin-bottom:12px">切换后教务课表与个人资料将按对应系统读取。</div>' +
      opts.map(function (o) {
        return '<div class="list-item" role="button" tabindex="0" data-act="stutype:' + o.k + '">' +
          '<div class="li-ico ' + (cur === o.k ? 'bg-blue' : 'bg-indigo') + '">' + I.user + '</div>' +
          '<div class="li-main"><div class="li-t">' + o.t + (cur === o.k ? ' ✓' : '') + '</div><div class="li-s">' + o.s + '</div></div>' +
          (cur === o.k ? '' : '<span class="chev">' + I.chevron + '</span>') +
        '</div>';
      }).join('');
  }

  function qrSvg(text, label) {
    var bytes = [];
    if (typeof window !== 'undefined' && window.TextEncoder) {
      var u8 = new window.TextEncoder().encode(String(text || ''));
      for (var i = 0; i < u8.length; i++) bytes.push(u8[i]);
    } else {
      var enc = unescape(encodeURIComponent(String(text || '')));
      for (var j = 0; j < enc.length; j++) bytes.push(enc.charCodeAt(j) & 255);
    }
    var VERS = [
      { v: 1, sz: 21, dc: 16, ec: 10, blk: 1, al: [] },
      { v: 2, sz: 25, dc: 28, ec: 16, blk: 1, al: [6, 18] },
      { v: 3, sz: 29, dc: 44, ec: 26, blk: 1, al: [6, 22] },
      { v: 4, sz: 33, dc: 64, ec: 18, blk: 2, al: [6, 26] },
      { v: 5, sz: 37, dc: 86, ec: 24, blk: 2, al: [6, 30] },
      { v: 6, sz: 41, dc: 108, ec: 16, blk: 4, al: [6, 34] },
      { v: 7, sz: 45, dc: 124, ec: 18, blk: 4, al: [6, 22, 38] }
    ];
    var cfg = null;
    for (var vi = 0; vi < VERS.length; vi++) {
      if (bytes.length + 2 <= VERS[vi].dc) { cfg = VERS[vi]; break; }
    }
    if (!cfg) return '<div class="long-press-tip">' + esc(text) + '</div>';
    var EXP = [], LOG = [];
    var x = 1;
    for (var g = 0; g < 255; g++) { EXP[g] = x; LOG[x] = g; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (var g2 = 255; g2 < 512; g2++) EXP[g2] = EXP[g2 - 255];
    var mul = function (a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; };
    var rsGen = function (deg) {
      var p = [1];
      for (var k = 0; k < deg; k++) {
        var np = [];
        for (var ii = 0; ii <= p.length; ii++) np[ii] = 0;
        for (var jj = 0; jj < p.length; jj++) {
          np[jj] ^= p[jj];
          np[jj + 1] ^= mul(p[jj], EXP[k]);
        }
        p = np;
      }
      return p;
    };
    var rsDiv = function (data, ecLen) {
      var gen = rsGen(ecLen);
      var rem = data.slice();
      for (var k = 0; k < ecLen; k++) rem.push(0);
      for (var i0 = 0; i0 < data.length; i0++) {
        var c = rem[i0];
        if (c !== 0) for (var j0 = 1; j0 < gen.length; j0++) rem[i0 + j0] ^= mul(gen[j0], c);
      }
      return rem.slice(data.length);
    };
    var bits = [];
    var pushBits = function (val, len) { for (var b = len - 1; b >= 0; b--) bits.push((val >> b) & 1); };
    pushBits(4, 4);
    pushBits(bytes.length, 8);
    for (var bi = 0; bi < bytes.length; bi++) pushBits(bytes[bi], 8);
    var totalBits = cfg.dc * 8;
    pushBits(0, Math.min(4, totalBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    var pads = [0xec, 0x11], pi = 0;
    while (bits.length < totalBits) { pushBits(pads[pi % 2], 8); pi++; }
    var cw = [];
    for (var ci = 0; ci < cfg.dc; ci++) {
      var v = 0;
      for (var k2 = 0; k2 < 8; k2++) v = (v << 1) | bits[ci * 8 + k2];
      cw.push(v);
    }
    var blkSize = cfg.dc / cfg.blk;
    var dBlks = [], eBlks = [];
    for (var b0 = 0; b0 < cfg.blk; b0++) {
      var sub = cw.slice(b0 * blkSize, (b0 + 1) * blkSize);
      dBlks.push(sub);
      eBlks.push(rsDiv(sub, cfg.ec));
    }
    var stream = [];
    for (var r0 = 0; r0 < blkSize; r0++) for (var b1 = 0; b1 < cfg.blk; b1++) stream.push(dBlks[b1][r0]);
    for (var r1 = 0; r1 < cfg.ec; r1++) for (var b2 = 0; b2 < cfg.blk; b2++) stream.push(eBlks[b2][r1]);
    var N = cfg.sz, fn = [], mod = [];
    for (var rr = 0; rr < N; rr++) { fn[rr] = []; mod[rr] = []; for (var cc = 0; cc < N; cc++) { fn[rr][cc] = false; mod[rr][cc] = false; } }
    var setFn = function (r, c, dark) { if (r >= 0 && r < N && c >= 0 && c < N) { fn[r][c] = true; mod[r][c] = !!dark; } };
    var drawFinder = function (r0, c0) {
      for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
        var inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        var dark = inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFn(r0 + dr, c0 + dc, dark);
      }
    };
    drawFinder(0, 0); drawFinder(0, N - 7); drawFinder(N - 7, 0);
    for (var ar = 0; ar < cfg.al.length; ar++) for (var ac = 0; ac < cfg.al.length; ac++) {
      var cr = cfg.al[ar], cc2 = cfg.al[ac];
      if (fn[cr][cc2]) continue;
      for (var dr2 = -2; dr2 <= 2; dr2++) for (var dc2 = -2; dc2 <= 2; dc2++) {
        setFn(cr + dr2, cc2 + dc2, Math.max(Math.abs(dr2), Math.abs(dc2)) !== 1);
      }
    }
    for (var ti = 8; ti < N - 8; ti++) { setFn(6, ti, ti % 2 === 0); setFn(ti, 6, ti % 2 === 0); }
    setFn(N - 8, 8, true);
    for (var fi = 0; fi < 9; fi++) {
      if (fi !== 6) { fn[8][fi] = true; fn[fi][8] = true; }
      if (fi < 8) { fn[8][N - 1 - fi] = true; if (fi < 7) fn[N - 1 - fi][8] = true; }
    }
    var sBits = [];
    for (var si = 0; si < stream.length; si++) for (var sb = 7; sb >= 0; sb--) sBits.push((stream[si] >> sb) & 1);
    var dataMap = [];
    for (var r2 = 0; r2 < N; r2++) { dataMap[r2] = []; for (var c2 = 0; c2 < N; c2++) dataMap[r2][c2] = mod[r2][c2]; }
    var bi2 = 0, up = true;
    for (var col = N - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (var step = 0; step < N; step++) {
        var r3 = up ? (N - 1 - step) : step;
        for (var dx = 0; dx < 2; dx++) {
          var c3 = col - dx;
          if (!fn[r3][c3]) {
            dataMap[r3][c3] = bi2 < sBits.length ? !!sBits[bi2] : false;
            bi2++;
          }
        }
      }
      up = !up;
    }
    var maskFn = function (m, r, c) {
      if (m === 0) return (r + c) % 2 === 0;
      if (m === 1) return r % 2 === 0;
      if (m === 2) return c % 3 === 0;
      if (m === 3) return (r + c) % 3 === 0;
      if (m === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      if (m === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
      if (m === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    };
    var fmtBits = function (maskId) {
      var d = maskId & 7;
      var rem = d << 10;
      for (var k = 4; k >= 0; k--) if ((rem >> (k + 10)) & 1) rem ^= (0x537 << k);
      return ((d << 10) | rem) ^ 0x5412;
    };
    var bestPen = 1e9, bestGrid = null;
    for (var mk = 0; mk < 8; mk++) {
      var g3 = [];
      for (var r4 = 0; r4 < N; r4++) {
        g3[r4] = [];
        for (var c4 = 0; c4 < N; c4++) g3[r4][c4] = fn[r4][c4] ? dataMap[r4][c4] : (dataMap[r4][c4] !== maskFn(mk, r4, c4));
      }
      var fb = fmtBits(mk);
      for (var k3 = 0; k3 < 15; k3++) {
        var bit = !!((fb >> k3) & 1);
        if (k3 < 6) g3[k3][8] = bit; else if (k3 < 8) g3[k3 + 1][8] = bit; else g3[N - 15 + k3][8] = bit;
        if (k3 < 8) g3[8][N - 1 - k3] = bit; else if (k3 < 9) g3[8][15 - k3] = bit; else g3[8][14 - k3] = bit;
      }
      var pen = 0, darkCnt = 0;
      for (var rr2 = 0; rr2 < N; rr2++) {
        var runH = 1, runV = 1;
        for (var cc3 = 0; cc3 < N; cc3++) {
          if (g3[rr2][cc3]) darkCnt++;
          if (cc3 > 0) {
            if (g3[rr2][cc3] === g3[rr2][cc3 - 1]) runH++; else { if (runH >= 5) pen += runH - 2; runH = 1; }
            if (g3[cc3][rr2] === g3[cc3 - 1][rr2]) runV++; else { if (runV >= 5) pen += runV - 2; runV = 1; }
          }
          if (rr2 < N - 1 && cc3 < N - 1 && g3[rr2][cc3] === g3[rr2][cc3 + 1] &&
              g3[rr2][cc3] === g3[rr2 + 1][cc3] && g3[rr2][cc3] === g3[rr2 + 1][cc3 + 1]) pen += 3;
        }
        if (runH >= 5) pen += runH - 2;
        if (runV >= 5) pen += runV - 2;
      }
      pen += Math.abs(Math.floor(darkCnt * 100 / (N * N)) - 50) * 2;
      if (pen < bestPen) { bestPen = pen; bestGrid = g3; }
    }
    var paths = [];
    for (var pr = 0; pr < N; pr++) for (var pc = 0; pc < N; pc++) {
      if (bestGrid[pr][pc]) paths.push('M' + (pc + 4) + ',' + (pr + 4) + 'h1v1h-1z');
    }
    var vb = N + 8;
    return '<svg viewBox="0 0 ' + vb + ' ' + vb + '" role="img" aria-label="' + esc(label || '场馆入场二维码') + '">' +
      '<rect width="' + vb + '" height="' + vb + '" fill="#fff"/>' +
      '<path d="' + paths.join('') + '" fill="#000"/>' +
    '</svg>';
  }

  function barcodeSvg(text) {
    var s = String(text || '');
    if (!s) return '';
    var P = [
      '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
      '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
      '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
      '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
      '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
      '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
      '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
      '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
      '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
      '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
      '114131','311141','411131','211412','211214','211232','2331112'
    ];
    var syms = [];
    var isDigits = /^\d+$/.test(s) && s.length >= 4;
    if (isDigits) {
      syms.push(105);
      var idx = 0;
      while (idx + 1 < s.length) {
        syms.push(parseInt(s.slice(idx, idx + 2), 10));
        idx += 2;
      }
      if (idx < s.length) {
        syms.push(100);
        syms.push(s.charCodeAt(idx) - 32);
      }
    } else {
      syms.push(104);
      for (var k = 0; k < s.length; k++) {
        var code = s.charCodeAt(k);
        if (code < 32 || code > 127) return '';
        syms.push(code - 32);
      }
    }
    var sum = syms[0];
    for (var m = 1; m < syms.length; m++) sum += syms[m] * m;
    syms.push(sum % 103);
    syms.push(106);
    var x = 10;
    var rects = [];
    for (var si = 0; si < syms.length; si++) {
      var pat = P[syms[si]];
      for (var pi = 0; pi < pat.length; pi++) {
        var w = parseInt(pat[pi], 10);
        if (pi % 2 === 0) rects.push('M' + x + ',4h' + w + 'v64h-' + w + 'z');
        x += w;
      }
    }
    var totalW = x + 10;
    return '<svg viewBox="0 0 ' + totalW + ' 72" preserveAspectRatio="none" role="img" aria-label="校园付款条形码">' +
      '<rect width="' + totalW + '" height="72" fill="#fff"/>' +
      '<path d="' + rects.join('') + '" fill="#111827"/>' +
    '</svg>';
  }

  function venueLoadPlaces() {
    var v = S.venue;
    var campus = null;
    for (var i = 0; i < v.campuses.length; i++) if (v.campuses[i].id === v.campusId) { campus = v.campuses[i]; break; }
    if (!campus) return;
    v.loading = true; v.err = ''; v.selected = null;
    renderContent();
    API.venueAvailability(campus, v.sport, v.date).then(function (places) {
      v.places = places || [];
      v.loading = false;
      if (S.route === 'venue') renderContent();
    }).catch(function (e) {
      v.loading = false;
      v.err = String((e && e.message) || e);
      if (S.route === 'venue') renderContent();
    });
  }

  function venueLoadOrders() {
    var v = S.venue;
    v.ordersLoading = true; v.ordersErr = '';
    renderContent();
    API.venueOrders(1, v.archived).then(function (res) {
      v.orders = (res && res.orders) || [];
      v.ordersLoading = false;
      if (S.route === 'venue') renderContent();
    }).catch(function (e) {
      v.ordersLoading = false;
      v.ordersErr = String((e && e.message) || e);
      if (S.route === 'venue') renderContent();
    });
  }

  function viewVenue(c) {
    var v = S.venue;
    var seg = '<div class="seg" style="margin-bottom:12px">' +
      '<button type="button" class="' + (v.tab === 'book' ? 'on' : '') + '" data-act="venuetab:book">场地预约</button>' +
      '<button type="button" class="' + (v.tab === 'orders' ? 'on' : '') + '" data-act="venuetab:orders">我的预约</button>' +
    '</div>';
    if (v.tab === 'orders') {
      var archSeg = '<div class="pill-row" style="margin-bottom:12px">' +
        '<button type="button" class="pill' + (!v.archived ? ' on' : '') + '" data-act="venueorderarch:0">当前预约</button>' +
        '<button type="button" class="pill' + (v.archived ? ' on' : '') + '" data-act="venueorderarch:1">历史预约</button>' +
      '</div>';
      var listHtml;
      if (v.ordersLoading) listHtml = loading('正在读取预约记录…');
      else if (v.ordersErr) listHtml = failCard(new Error(v.ordersErr));
      else if (!v.orders.length) listHtml = empty(I.venue, v.archived ? '暂无历史预约记录' : '暂无进行中的场馆预约');
      else {
        listHtml = '<div class="card">' + v.orders.map(function (o, idx) {
          return '<div class="list-item" role="button" tabindex="0" data-act="venueorder:' + idx + '">' +
            '<div class="li-ico bg-orange">' + I.venue + '</div>' +
            '<div class="li-main"><div class="li-t">' + esc(o.venue) + '</div>' +
            '<div class="li-s">' + esc(o.date) + ' · ' + esc(o.status) + (o.code ? ' · 单号 ' + esc(o.code) : '') + '</div></div>' +
            '<span class="chev">' + I.chevron + '</span></div>';
        }).join('') + '</div>';
      }
      c.innerHTML = seg + archSeg + listHtml;
      if (!v.ordersLoading && !v.ordersErr && !v.orders.length && !v._ordersFetched) {
        v._ordersFetched = true;
        venueLoadOrders();
      }
      return;
    }

    if (!v.campuses.length && !v.loading && !v.err) {
      v.loading = true;
      c.innerHTML = seg + loading('正在读取场馆与校区…');
      API.venueCampuses().then(function (list) {
        v.campuses = list || [];
        v.loading = false;
        if (v.campuses.length) {
          var fit = v.campuses.filter(function (cp) { return cp.categories && cp.categories[v.sport]; });
          v.campusId = (fit[0] || v.campuses[0]).id;
          venueLoadPlaces();
        } else if (S.route === 'venue') {
          renderContent();
        }
      }).catch(function (e) {
        v.loading = false;
        v.err = String((e && e.message) || e);
        if (S.route === 'venue') renderContent();
      });
      return;
    }

    var days = [
      { d: bjDateOffset(0), t: '今天' },
      { d: bjDateOffset(1), t: '明天' },
      { d: bjDateOffset(2), t: '后天' }
    ];
    var campList = v.campuses.filter(function (cp) { return cp.categories && cp.categories[v.sport]; });
    var ctrl = '<div class="card">' +
      '<div class="section-title">运动项目</div>' +
      '<div class="pill-row" style="margin-bottom:10px">' +
        '<button type="button" class="pill' + (v.sport === 'badminton' ? ' on' : '') + '" data-act="venuesport:badminton">羽毛球</button>' +
        '<button type="button" class="pill' + (v.sport === 'gym' ? ' on' : '') + '" data-act="venuesport:gym">健身房</button>' +
      '</div>' +
      '<div class="section-title">日期</div>' +
      '<div class="pill-row" style="margin-bottom:10px">' +
        days.map(function (it) {
          return '<button type="button" class="pill' + (v.date === it.d ? ' on' : '') + '" data-act="venuedate:' + it.d + '">' + it.t + ' ' + it.d.slice(5) + '</button>';
        }).join('') +
      '</div>' +
      (campList.length ? ('<div class="section-title">校区</div><div class="pill-row">' +
        campList.map(function (cp) {
          return '<button type="button" class="pill' + (v.campusId === cp.id ? ' on' : '') + '" data-act="venuecampus:' + esc(cp.id) + '">' + esc(cp.name) + '</button>';
        }).join('') + '</div>') : '') +
    '</div>';

    var body;
    if (v.loading) body = loading('正在读取场地余量…');
    else if (v.err) body = failCard(new Error(v.err));
    else if (!v.places.length) body = empty(I.venue, '当前日期暂无可查看场馆');
    else {
      body = v.places.map(function (pl, pi) {
        if (pl.error) {
          return '<div class="card"><div class="section-title">' + esc(pl.name) + '</div><div class="long-press-tip">暂未拉取到场地时段，请切换日期或稍后重试</div></div>';
        }
        var courtsHtml = (pl.courts || []).map(function (ct, ci) {
          var slotsHtml = (ct.slots || []).map(function (sl, si) {
            var isOn = v.selected && v.selected.pi === pi && v.selected.ci === ci && v.selected.si === si;
            var remTxt = (sl.bookable && sl.remaining != null) ? ('余' + sl.remaining) : sl.state;
            return '<button type="button" class="venue-slot' + (isOn ? ' on' : (!sl.bookable ? ' off' : '')) + '"' +
              (sl.bookable ? '' : ' disabled') + ' data-act="venueslot:' + pi + ':' + ci + ':' + si + '">' +
              '<span class="vs-t">' + esc(sl.start + '-' + sl.end) + '</span>' +
              '<span class="vs-s">' + esc(remTxt) + '</span></button>';
          }).join('');
          return '<div style="margin-top:10px"><div style="font-size:13.5px;font-weight:600">' + esc(ct.name) + '</div>' +
            (slotsHtml ? '<div class="venue-slots">' + slotsHtml + '</div>' : '<div class="long-press-tip">无可用时段</div>') +
          '</div>';
        }).join('');
        return '<div class="card"><div class="section-title">' + esc(pl.name) + '<span class="more">' + esc(pl.address || '') + '</span></div>' + courtsHtml + '</div>';
      }).join('');
    }

    var phoneSaved = '';
    try { phoneSaved = localStorage.getItem('cauc_venue_phone') || ''; } catch (e) {}
    var bookBox = v.selected ? (function () {
      var p = v.places[v.selected.pi], ct = p && p.courts[v.selected.ci], sl = ct && ct.slots[v.selected.si];
      if (!p || !ct || !sl) return '';
      return '<div class="card">' +
        '<div class="section-title">确认预约</div>' +
        '<div class="long-press-tip" style="margin-bottom:10px">' +
          esc(p.name + ' · ' + ct.name + ' · ' + v.date + ' ' + sl.start + '-' + sl.end) +
        '</div>' +
        '<input id="venue-phone" class="txt-in" type="tel" inputmode="numeric" aria-label="联系电话" placeholder="请输入 11 位联系电话" value="' + esc(phoneSaved) + '" style="width:100%;margin-bottom:10px"/>' +
        '<button type="button" class="btn-primary" data-act="venuebook">立即预约</button>' +
      '</div>';
    })() : '';

    c.innerHTML = seg + ctrl + bookBox + body;
  }

  function shuttleStepDate(ymd, delta) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || ''));
    if (!m) return bjDateOffset(delta || 0);
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]) + (delta || 0) * 86400000;
    var d = new Date(t);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate());
  }

  function shuttleHm(ms) {
    if (!(ms >= 0)) return '';
    var d = new Date(ms + 8 * 3600000);
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(d.getUTCHours()) + ':' + p(d.getUTCMinutes());
  }

  function shuttleAvailInfo(trip) {
    var st = API.shuttleAvailability(trip, Date.now());
    if (st === 'available' && S.shuttle.uncertain && S.shuttle.uncertain[trip.id]) {
      return { code: 'uncertain', label: '请核对预约', cls: 'warn', canBook: false };
    }
    var map = {
      available: { label: '立即预约', cls: 'btn', canBook: true },
      booked: { label: '已预约', cls: 'ok', canBook: false },
      dispatched: { label: '已排车', cls: 'brand', canBook: false },
      full: { label: '已满座', cls: 'warn', canBook: false },
      departed: { label: '已发车', cls: '', canBook: false },
      closed: { label: '预约已截止', cls: '', canBook: false },
      not_open: { label: (trip.opens >= 0 ? shuttleHm(trip.opens) + ' 开放预约' : '未到预约时间'), cls: '', canBook: false },
      paid: { label: '付费班次，请前往航大通办理', cls: 'warn', canBook: false },
      unavailable: { label: '暂不可预约', cls: '', canBook: false }
    };
    var info = map[st] || map.unavailable;
    return { code: st, label: info.label, cls: info.cls, canBook: info.canBook };
  }

  function shuttleRenderIfActive() {
    if (S.route === 'shuttle') renderContent();
  }

  function shuttleLoadTripsOnly() {
    var sh = S.shuttle;
    var reqDate = sh.date;
    var route = null;
    for (var i = 0; i < sh.routes.length; i++) {
      if (String(sh.routes[i].id) === String(sh.routeId)) { route = sh.routes[i]; break; }
    }
    if (!route) {
      sh.trips = [];
      sh.loading = false;
      shuttleRenderIfActive();
      return;
    }
    sh.loading = true;
    sh.err = '';
    shuttleRenderIfActive();
    var cutoff = sh.settings ? sh.settings.cutoffMinutes : 0;
    API.shuttleTrips(route, reqDate, cutoff).then(function (list) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'book' || S.shuttle.date !== reqDate || String(S.shuttle.routeId) !== String(route.id)) return;
      var arr = Array.isArray(list) ? list : [];
      if (!arr.length && !S.shuttle._manualRoute && S.shuttle.routes.length > 1) {
        var others = S.shuttle.routes.filter(function (r) { return String(r.id) !== String(route.id); });
        Promise.all(others.map(function (r) {
          return API.shuttleTrips(r, reqDate, cutoff).then(function (ts) { return { route: r, trips: ts || [] }; }).catch(function () { return { route: r, trips: [] }; });
        })).then(function (resList) {
          if (S.route !== 'shuttle' || S.shuttle.tab !== 'book' || S.shuttle.date !== reqDate) return;
          for (var k = 0; k < resList.length; k++) {
            if (resList[k].trips.length) {
              S.shuttle.routeId = String(resList[k].route.id);
              S.shuttle.trips = resList[k].trips;
              S.shuttle.loading = false;
              S.shuttle.err = '';
              shuttleRenderIfActive();
              return;
            }
          }
          S.shuttle.trips = arr;
          S.shuttle.loading = false;
          S.shuttle.err = '';
          shuttleRenderIfActive();
        });
        return;
      }
      S.shuttle.trips = arr;
      S.shuttle.loading = false;
      S.shuttle.err = '';
      shuttleRenderIfActive();
    }).catch(function (e) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'book') return;
      S.shuttle.loading = false;
      S.shuttle.err = (e && e.message) || '班次加载失败';
      shuttleRenderIfActive();
    });
  }

  function shuttleLoadBooking(forceSettings) {
    var sh = S.shuttle;
    var reqDate = sh.date;
    sh._init = true;
    sh.loading = true;
    sh.err = '';
    shuttleRenderIfActive();
    var cfgP = (forceSettings || !sh.settings)
      ? API.shuttleSettings().catch(function () { return sh.settings || { cutoffMinutes: 0, notice: '', timetableImages: [] }; })
      : Promise.resolve(sh.settings);
    Promise.all([cfgP, API.shuttleRoutes(reqDate)]).then(function (pair) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'book' || S.shuttle.date !== reqDate) return;
      S.shuttle.settings = pair[0];
      S.shuttle.routes = Array.isArray(pair[1]) ? pair[1] : [];
      if (S.shuttle.routes.length) {
        var keep = S.shuttle.routes.some(function (r) { return String(r.id) === String(S.shuttle.routeId); });
        if (!keep) S.shuttle.routeId = String(S.shuttle.routes[0].id);
        shuttleLoadTripsOnly();
      } else {
        S.shuttle.trips = [];
        S.shuttle.loading = false;
        shuttleRenderIfActive();
      }
    }).catch(function (e) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'book') return;
      S.shuttle.loading = false;
      S.shuttle.err = (e && e.message) || '班车服务加载失败';
      shuttleRenderIfActive();
    });
  }

  function shuttleLoadOrders(append) {
    var sh = S.shuttle;
    if (sh.ordersLoading) return;
    var nextPage = append ? (sh.orderPage + 1) : 1;
    sh._ordersInit = true;
    sh.ordersLoading = true;
    sh.ordersErr = '';
    shuttleRenderIfActive();
    API.shuttleOrders(nextPage).then(function (res) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'orders') return;
      var incoming = (res && Array.isArray(res.orders)) ? res.orders : [];
      S.shuttle.orderPage = nextPage;
      S.shuttle.orders = append ? S.shuttle.orders.concat(incoming) : incoming;
      S.shuttle.ordersHasMore = !!(res && res.hasMore);
      S.shuttle.ordersLoading = false;
      S.shuttle.ordersErr = '';
      shuttleRenderIfActive();
    }).catch(function (e) {
      if (S.route !== 'shuttle' || S.shuttle.tab !== 'orders') return;
      S.shuttle.ordersLoading = false;
      S.shuttle.ordersErr = (e && e.message) || '预约记录加载失败';
      shuttleRenderIfActive();
    });
  }

  function shuttleOpenTimetable(idx) {
    var imgs = (S.shuttle.settings && S.shuttle.settings.timetableImages) || [];
    if (!imgs.length) { toast('暂无通勤班车时刻表图片'); return; }
    var i = Math.max(0, Math.min(idx || 0, imgs.length - 1));
    S.shuttle.timetableIdx = i;
    var nav = imgs.length > 1
      ? '<div class="seg" style="margin-bottom:8px">' +
          imgs.map(function (_, k) {
            return '<button type="button" class="' + (k === i ? 'on' : '') + '" data-act="shuttlettnav:' + k + '">第 ' + (k + 1) + ' 张</button>';
          }).join('') +
        '</div>'
      : '';
    openSheet(
      '<div class="section-title">通勤班车运行时刻表 <span class="more">' + (i + 1) + ' / ' + imgs.length + '</span></div>' +
      nav +
      '<div id="shuttle-tt-box" class="shuttle-tt-stage">' + loading('正在加载时刻表…') + '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn-ghost" data-act="shuttlettzoom">' + (S.shuttle.timetableZoom ? '还原大小' : '放大查看') + '</button>' +
        '<button type="button" class="btn-primary" data-act="closesheet">关闭</button>' +
      '</div>'
    );
    API.shuttleTimetableImage(imgs[i]).then(function (dataUrl) {
      var box = $('#shuttle-tt-box');
      if (!box) return;
      box.innerHTML = '<img class="shuttle-tt-img' + (S.shuttle.timetableZoom ? ' zoomed' : '') + '" src="' + esc(dataUrl) + '" alt="通勤班车运行时刻表"/>';
    }).catch(function (e) {
      var box = $('#shuttle-tt-box');
      if (box) box.innerHTML = '<div style="padding:18px;font-size:13px;color:var(--muted)">时刻表加载失败：' + esc((e && e.message) || '请稍后重试') + '</div>';
    });
  }

  function viewShuttle(c) {
    var sh = S.shuttle;
    var seg = '<div class="seg" style="margin-bottom:12px">' +
      '<button type="button" class="' + (sh.tab === 'book' ? 'on' : '') + '" data-act="shuttletab:book">班次预约</button>' +
      '<button type="button" class="' + (sh.tab === 'orders' ? 'on' : '') + '" data-act="shuttletab:orders">我的预约</button>' +
    '</div>';

    if (sh.tab === 'book') {
      if (!sh._init && !sh.loading) { shuttleLoadBooking(true); }
      var hasTt = !!(sh.settings && sh.settings.timetableImages && sh.settings.timetableImages.length);
      var ctrl = '<div class="card">' +
        '<div class="section-title">乘车日期<div class="section-actions">' +
          (hasTt ? '<button type="button" class="net-refresh-pill neutral" data-act="shuttletimetable">时刻表</button>' : '') +
          '<button type="button" class="net-refresh-pill" data-act="shuttlerefresh">刷新</button>' +
        '</div></div>' +
        '<div class="shuttle-datebar">' +
          '<button type="button" class="btn-ghost neutral btn-compact" data-act="shuttledate:prev">前一天</button>' +
          '<input id="shuttle-date-in" class="shuttle-date-in" type="date" aria-label="乘车日期" value="' + esc(sh.date) + '"/>' +
          '<button type="button" class="btn-ghost neutral btn-compact" data-act="shuttledate:next">后一天</button>' +
        '</div>' +
        '<div class="pill-row" style="margin-top:10px">' +
          '<button type="button" class="pill ' + (sh.date === bjDateOffset(0) ? 'on' : '') + '" data-act="shuttledate:' + esc(bjDateOffset(0)) + '">今天 ' + esc(bjDateOffset(0).slice(5)) + '</button>' +
          '<button type="button" class="pill ' + (sh.date === bjDateOffset(1) ? 'on' : '') + '" data-act="shuttledate:' + esc(bjDateOffset(1)) + '">明天 ' + esc(bjDateOffset(1).slice(5)) + '</button>' +
        '</div>';

      if (sh.routes && sh.routes.length) {
        ctrl += '<div class="shuttle-subhead">' +
          '<div class="section-title" style="margin-bottom:8px">乘车路线</div>' +
          '<div class="pill-row">' +
            sh.routes.map(function (r) {
              return '<button type="button" class="pill ' + (String(r.id) === String(sh.routeId) ? 'on' : '') + '" data-act="shuttleroute:' + esc(String(r.id)) + '">' + esc(r.name) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      }
      ctrl += '</div>';

      var noticeHtml = (sh.settings && sh.settings.notice)
        ? '<div class="banner"><div>' + esc(sh.settings.notice) + '</div></div>'
        : '';

      var body = '';
      if (sh.loading) {
        body = loading('正在加载班车班次…');
      } else if (sh.err) {
        body = '<div class="card"><div class="long-press-tip" style="color:var(--danger)">加载失败：' + esc(sh.err) + '</div>' +
          '<button type="button" class="btn-primary" style="margin-top:10px" data-act="shuttlerefresh">重新加载</button></div>';
      } else if (!sh.routes || !sh.routes.length) {
        body = empty(I.bus, '该日期暂无可查询班车路线');
      } else if (!sh.trips || !sh.trips.length) {
        body = empty(I.bus, '当前路线该日期暂无班次');
      } else {
        body = sh.trips.map(function (tr, idx) {
          var info = shuttleAvailInfo(tr);
          var busy = sh.submittingId === tr.id;
          var rightHtml = info.canBook
            ? '<button type="button" class="btn-primary btn-compact sm" ' + (busy ? 'disabled' : '') + ' data-act="shuttlebookopen:' + idx + '">' + (busy ? '提交中…' : esc(info.label)) + '</button>'
            : '<span class="shuttle-state-pill ' + esc(info.cls) + '">' + esc(info.label) + '</span>';
          var seatTxt = '剩余 ' + tr.seats + ' 座';
          var routeTxt = (tr.from && tr.to) ? (tr.from + ' → ' + tr.to) : '校际通勤班车';
          return '<div class="shuttle-trip">' +
            '<div class="shuttle-trip-l">' +
              '<div class="shuttle-time"><span class="shuttle-hm">' + esc(tr.depHm || tr.departureText || '--:--') + '</span>' +
                (tr.arrHm ? '<span class="shuttle-arr">预计 ' + esc(tr.arrHm) + ' 到达</span>' : '') +
              '</div>' +
              '<div class="shuttle-route-txt">' + esc(routeTxt) + '</div>' +
              '<div class="shuttle-meta">' + esc(seatTxt) + '</div>' +
            '</div>' +
            '<div class="shuttle-trip-r">' + rightHtml + '</div>' +
          '</div>';
        }).join('');
      }
      c.innerHTML = seg + ctrl + noticeHtml + body;
      return;
    }

    if (!sh._ordersInit && !sh.ordersLoading) { shuttleLoadOrders(false); }
    var filtered = sh.orders.filter(function (o) { return sh.archived ? !!o.historical : !o.historical; });
    var orderCtrl = '<div class="card">' +
      '<div class="section-title">预约记录<button type="button" class="net-refresh-pill" data-act="shuttleordersrefresh">刷新</button></div>' +
      '<div class="pill-row">' +
        '<button type="button" class="pill ' + (!sh.archived ? 'on' : '') + '" data-act="shuttleorderarch:0">当前有效</button>' +
        '<button type="button" class="pill ' + (sh.archived ? 'on' : '') + '" data-act="shuttleorderarch:1">历史记录</button>' +
      '</div>' +
    '</div>';

    var orderBody = '';
    if (sh.ordersLoading && !sh.orders.length) {
      orderBody = loading('正在加载班车预约记录…');
    } else if (sh.ordersErr && !sh.orders.length) {
      orderBody = '<div class="card"><div class="long-press-tip" style="color:var(--danger)">加载失败：' + esc(sh.ordersErr) + '</div>' +
        '<button type="button" class="btn-primary" style="margin-top:10px" data-act="shuttleordersrefresh">重新加载</button></div>';
    } else if (!filtered.length) {
      orderBody = empty(I.bus, sh.archived ? '暂无历史班车预约' : '暂无当前有效的班车预约');
    } else {
      orderBody = filtered.map(function (o) {
        var realIdx = sh.orders.indexOf(o);
        var cls = o.historical ? '' : (o.dispatched ? 'brand' : 'ok');
        return '<div class="card">' +
          '<div class="section-title">' + esc(o.route || '校际班车') +
            '<span class="shuttle-state-pill ' + cls + '">' + esc(o.status || '未知状态') + '</span>' +
          '</div>' +
          (o.departure ? '<div class="kv"><span class="k">发车时间</span><span class="v">' + esc(o.departure) + '</span></div>' : '') +
          (o.timeSpan ? '<div class="kv"><span class="k">运行区间</span><span class="v">' + esc(o.timeSpan) + '</span></div>' : '') +
          (o.boarding ? '<div class="kv"><span class="k">检票窗口</span><span class="v">' + esc(o.boarding) + '</span></div>' : '') +
          (o.createdAt ? '<div class="kv"><span class="k">预约时间</span><span class="v">' + esc(o.createdAt) + '</span></div>' : '') +
          (o.canCancel
            ? '<div class="shuttle-order-foot"><button type="button" class="btn-ghost danger btn-compact sm" data-act="shuttlecancelopen:' + realIdx + '">取消预约</button></div>'
            : '') +
        '</div>';
      }).join('');
      if (sh.ordersHasMore) {
        orderBody += '<button type="button" class="btn-ghost" style="margin-top:0;margin-bottom:12px" ' +
          (sh.ordersLoading ? 'disabled' : '') + ' data-act="shuttleordermore">' +
          (sh.ordersLoading ? '正在加载更多…' : '加载更多记录') + '</button>';
      }
    }
    c.innerHTML = seg + orderCtrl + orderBody;
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var parts = act.split(':');
    var arg = parts[1];
    switch (parts[0]) {
      case 'tab': go(parts[1]); break;
      case 'go': go(parts[1]); break;
      case 'jwglmode': {
        var cur = localStorage.getItem('cauc_jwgl_mode') || 'campus';
        localStorage.setItem('cauc_jwgl_mode', cur === 'campus' ? 'webvpn' : 'campus');
        renderContent();
        break;
      }
      case 'jwglopen': openJwgl(el.getAttribute('data-url')); break;
      case 'cardpay-mode': {
        var nm = parts[1] === 'auth' ? 'auth' : 'pay';
        if (S.cardPay.mode === nm) break;
        if (nm === 'auth' && S.cardPay.ws) { try { S.cardPay.ws.close(); } catch (e) {} S.cardPay.ws = null; }
        S.cardPay.mode = nm;
        S.cardPay.codes = [];
        S.cardPay.err = '';
        S.cardPay.showNum = false;
        renderContent();
        break;
      }
      case 'cardpay-acc': {
        var ai = parseInt(parts[1] || '0', 10);
        if (!isNaN(ai) && ai !== S.cardPay.selectedIdx) {
          S.cardPay.selectedIdx = ai;
          S.cardPay.codes = [];
          S.cardPay.err = '';
          cardPayLoadBatch(true);
        }
        break;
      }
      case 'cardpay-refresh': {
        cardPayLoadBatch(true);
        break;
      }
      case 'cardpay-num': {
        S.cardPay.showNum = !S.cardPay.showNum;
        renderCardPayScreen();
        break;
      }
      case 'card-recharge-sheet': {
        openSheet(cardRechargeSheet());
        break;
      }
      case 'cardrecharge-pick': {
        S.cardRechargeAmt = parts[1] || '50';
        var chips = document.querySelectorAll('.amt-chip');
        for (var ci = 0; ci < chips.length; ci++) {
          chips[ci].classList.toggle('on', chips[ci].getAttribute('data-act') === 'cardrecharge-pick:' + S.cardRechargeAmt);
        }
        var inEl = $('#card-rec-amt');
        if (inEl) inEl.value = S.cardRechargeAmt;
        break;
      }
      case 'cardrecharge-do': {
        var cAmt = parseFloat(($('#card-rec-amt') || {}).value || '0');
        if (!(cAmt > 0 && cAmt <= 9999)) { toast('请输入有效充值金额'); break; }
        var crBtn = document.querySelector('[data-act="cardrecharge-do"]');
        if (crBtn) { crBtn.disabled = true; crBtn.classList.add('btn-loading'); }
        API.cardRechargeOrder(cAmt).then(function (r) {
          if (crBtn) { crBtn.disabled = false; crBtn.classList.remove('btn-loading'); }
          closeSheet();
          if (r && r.cashier) {
            openCashier(r.cashier);
            return;
          }
          toast((r && r.msg) || '下单成功');
        }).catch(function (e) {
          if (crBtn) { crBtn.disabled = false; crBtn.classList.remove('btn-loading'); }
          toast('充值失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'card-ops-sheet': {
        S.cardOps.loading = true;
        S.cardOps.err = '';
        S.cardOps.kbErr = '';
        S.cardOps.pinChars = [];
        renderCardOpsSheet();
        API.getCampusCards().then(function (list) {
          S.cardOps.loading = false;
          S.cardOps.cards = Array.isArray(list) ? list : [];
          renderCardOpsSheet();
        }).catch(function (e) {
          S.cardOps.loading = false;
          S.cardOps.err = String((e && e.message) || e || '读取校园卡失败');
          renderCardOpsSheet();
        });
        break;
      }
      case 'cardops-lost-confirm': {
        var lostAcc = parts[1] || '';
        S.cardOps.account = lostAcc;
        openSheet(
          '<div class="section-title">确认挂失校园卡</div>' +
          '<div class="long-press-tip" style="margin:4px 0 0">挂失校园卡 ' + esc(lostAcc) + ' 后将立即暂停消费，可随时使用 6 位查询密码解挂。</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-ghost neutral" autofocus data-act="card-ops-sheet">返回</button>' +
            '<button type="button" class="btn-ghost danger" data-act="cardops-lost-do:' + esc(lostAcc) + '">确认挂失</button>' +
          '</div>'
        );
        break;
      }
      case 'cardops-lost-do': {
        var doAcc = parts[1] || S.cardOps.account || '';
        toast('正在挂失…');
        API.cardLost(doAcc).then(function (r) {
          toast((r && r.msg) || '挂失成功');
          closeSheet();
          if (S.route === 'card') renderContent();
          else if (S.route === 'cardpay') { S.cardPay.list = []; S.cardPay.codes = []; renderContent(); }
        }).catch(function (e) {
          toast('挂失失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'cardops-unlost-start': {
        S.cardOps.account = parts[1] || '';
        S.cardOps.kb = null;
        S.cardOps.pinChars = [];
        S.cardOps.kbErr = '';
        S.cardOps.busy = false;
        renderCardKeyboardSheet();
        API.cardKeyboard().then(function (kb) {
          S.cardOps.kb = kb;
          renderCardKeyboardSheet();
        }).catch(function (e) {
          S.cardOps.kbErr = '安全键盘加载失败：' + ((e && e.message) || e);
          renderCardKeyboardSheet();
        });
        break;
      }
      case 'kb-digit': {
        var kdIdx = parseInt(parts[1] || '-1', 10);
        var oKb = S.cardOps;
        if (oKb.busy || !oKb.kb || !oKb.kb.numberKeyboard || kdIdx < 0 || kdIdx >= oKb.kb.numberKeyboard.length) break;
        if (oKb.pinChars.length >= 6) break;
        oKb.pinChars.push(String(oKb.kb.numberKeyboard[kdIdx]));
        oKb.kbErr = '';
        if (oKb.pinChars.length < 6) {
          renderCardKeyboardSheet();
          break;
        }
        oKb.busy = true;
        renderCardKeyboardSheet();
        var mappedPwd = oKb.pinChars.join('');
        var kbUuid = oKb.kb.uuid;
        var unAcc = oKb.account;
        API.cardUnlost(mappedPwd, kbUuid, unAcc).then(function (r) {
          oKb.busy = false;
          oKb.pinChars = [];
          closeSheet();
          toast((r && r.msg) || '解挂成功');
          if (S.route === 'card') renderContent();
          else if (S.route === 'cardpay') { S.cardPay.list = []; S.cardPay.codes = []; renderContent(); }
        }).catch(function (e) {
          oKb.busy = false;
          oKb.pinChars = [];
          oKb.kbErr = String((e && e.message) || e || '解挂失败，请重试');
          oKb.kb = null;
          renderCardKeyboardSheet();
          API.cardKeyboard().then(function (kb2) {
            S.cardOps.kb = kb2;
            renderCardKeyboardSheet();
          }).catch(function () {});
        });
        break;
      }
      case 'kb-del': {
        if (S.cardOps.busy || !S.cardOps.pinChars.length) break;
        S.cardOps.pinChars.pop();
        renderCardKeyboardSheet();
        break;
      }
      case 'cardops': {
        toast('正在打开卡片操作页…');
        API.cardOpsUrl().then(function (u) {
          var LWc = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
          if (LWc && LWc.open) return LWc.open({ url: u, title: '挂失 / 解挂', browse: true });
          window.open(u, '_blank');
        }).catch(function (e) { toast('打开失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'cardlost': {
        if (!confirm('确认挂失校园卡？挂失后卡片将暂停消费（可解挂恢复）。')) break;
        toast('正在挂失…');
        API.cardLost().then(function (r) {
          toast((r && r.msg) || '挂失成功');
        }).catch(function (e) { toast('挂失失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'cardunlost': {
        openSheet(
          '<div class="section-title">解挂校园卡</div>' +
          '<div class="long-press-tip" style="margin:2px 0 12px">请输入一卡通查询密码（通常为 6 位数字），仅本次使用、不作保存。</div>' +
          '<input id="unlost-pwd" class="txt-in" type="password" autocomplete="off" aria-label="一卡通查询密码" autofocus ' +
            'placeholder="一卡通查询密码" style="width:100%;margin-bottom:4px"/>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-ghost neutral" data-act="closesheet">取消</button>' +
            '<button type="button" class="btn-primary" data-act="cardunlost-do">确认解挂</button>' +
          '</div>'
        );
        break;
      }
      case 'cardunlost-do': {
        var pwEl = $('#unlost-pwd');
        var pw = (pwEl && pwEl.value) || '';
        if (!pw) { toast('请输入一卡通查询密码'); break; }
        closeSheet();
        toast('正在解挂…');
        API.cardUnlost(pw).then(function (r) {
          toast((r && r.msg) || '解挂成功');
        }).catch(function (e) { toast('解挂失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'shk-search': {
        var inShk = $('#shk-search-in');
        S.cardFound.keyword = inShk ? String(inShk.value || '').trim() : S.cardFound.keyword;
        cardFoundLoad(false);
        break;
      }
      case 'shk-more': {
        if (!S.cardFound.loading) cardFoundLoad(true);
        break;
      }
      case 'shk-claim': {
        var ci2 = parseInt(parts[1] || '-1', 10);
        var item = S.cardFound.list[ci2];
        if (!item) break;
        openSheet(
          '<div class="section-title">领取捡获校园卡</div>' +
          '<div class="kv"><span class="k">失主</span><span class="v">' + esc(item.name || '—') + '</span></div>' +
          (item.sno ? '<div class="kv"><span class="k">学工号</span><span class="v mono">' + esc(item.sno) + '</span></div>' : '') +
          '<div class="kv"><span class="k">存放地点</span><span class="v">' + esc(item.addr || '—') + '</span></div>' +
          (item.time ? '<div class="kv"><span class="k">发布时间</span><span class="v">' + esc(item.time) + '</span></div>' : '') +
          (item.tel ? '<div class="kv"><span class="k">联系电话</span><span class="v mono">' + esc(item.tel) + '</span></div>' : '') +
          '<div class="long-press-tip" style="margin:10px 0 0">请前往「' + esc(item.addr || '指定服务台') + '」核验身份后领取。</div>' +
          '<button type="button" class="btn-primary" autofocus data-act="closesheet">知道了</button>'
        );
        break;
      }
      case 'cardfound': {
        go('cardfound');
        break;
      }
      case 'kbpdf': {
        toast('正在生成课表 PDF…');
        API.getKbPdfInfo().then(function (info) {
          var LWd = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
          if (!LWd || !LWd.downloadToDownloads) { toast('当前环境不支持下载'); return; }
          return LWd.downloadToDownloads({ url: info.url, fields: info.fields, filename: info.filename })
            .then(function (r) { toast('已保存到 ' + r.path); })
            .catch(function (e) { toast('下载失败：' + ((e && e.message) || e)); });
        }).catch(function (e) { toast('生成失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'togglemode': {
        var toMock = !API.isMock();
        API.setMode(toMock ? 'mock' : 'real');
        localStorage.setItem('cauc_mode', toMock ? 'mock' : 'real');
        if (toMock) { localStorage.setItem('cauc_token', 'demo-token'); toast('已切到演示数据'); renderContent(); }
        else {
          if (localStorage.getItem('cauc_token') === 'demo-token') localStorage.removeItem('cauc_token');
          var cc = API.getCreds && API.getCreds();
          toast('已切回真实系统');
          if (cc && cc.sid && cc.pwd) {
            API.login(cc.sid, cc.pwd).then(function (res) {
              localStorage.setItem('cauc_token', res.token); enterApp();
            }).catch(function () { renderLogin(); });
          } else { renderLogin(); }
        }
        break;
      }
      case 'wvlogin': {
        toast('正在打开 WebVPN 登录页…');
        API.ensureWebvpn().then(function (ok) {
          toast(ok ? 'WebVPN 已登录' : '未完成登录');
          renderContent();
        }).catch(function (e) { toast('打开失败：' + (e.message || e)); });
        break;
      }
      case 'clearcreds': {
        if (window.confirm('清除本机保存的账号密码？清除后需要重新输入一次。')) {
          API.clearCreds();
          toast('已清除');
          renderContent();
        }
        break;
      }
      case 'netlogin': doNetLogin(); break;
      case 'netlogout': doNetLogout(); break;
      case 'evalopen':
        jxpjLoginThenOpen('期末评教', null);
        break;
      case 'evalauto': {
        if (!confirm('自动评教将按「B 多于 A」随机填答并逐份提交，确认开始？')) break;
        jxpjLoginThenOpen('自动评教中（请勿操作页面）', { autoEval: true });
        break;
      }
      case 'evaltoggle': {
        var on = evalOn();
        localStorage.setItem('cauc_eval_probe', on ? '0' : '1');
        evalSetLoop(!on);
        toast(!on ? '已开启自动探测（每10分钟）' : '已关闭自动探测');
        if (S.route === 'services' || S.route === 'eval') renderContent();
        break;
      }
      case 'nettest': runNetTest(); break;
      case 'testjwgl': doTestJwgl(); break;
      case 'selfopen': selfOpenLogin(); break;
      case 'selfrefresh':
        try { if (API.selfResetCaptcha) API.selfResetCaptcha(); } catch (e) {}
        API.selfDevicesForce().then(function (res) {
          var el = $('#self-box');
          if (el && res) el.innerHTML = selfDevicesCard(res);
        }).catch(function () { selfRender(); });
        break;
      case 'logquery': {
        var f = (($('#log-from') || {}).value || '').trim();
        var tt = (($('#log-to') || {}).value || '').trim();
        if (!f || !tt) { toast('请选择起止日期'); break; }
        if (f > tt) { toast('开始日期不能晚于结束日期'); break; }
        _logRange = { from: f, to: tt };
        loadOnlineLog();
        break;
      }
      case 'logquick': {
        var days = parseInt(parts[1], 10) || 7;
        _logRange = _logRangeDefault(days);
        var a1 = $('#log-from'), a2 = $('#log-to');
        if (a1) a1.value = _logRange.from;
        if (a2) a2.value = _logRange.to;
        loadOnlineLog();
        break;
      }
      case 'selfkick': {
        var ki = parseInt(parts[1], 10);
        var dv = selfLastDevices[ki] || (API.selfDevicesCached() || { devices: [] }).devices[ki];
        if (!dv || !dv.sessionId) { toast('该设备无会话信息，无法下线'); break; }
        if (!confirm('确认将 ' + (dv.hostName || dv.ip || '该设备') + ' 强制下线？')) break;
        toast('正在下线…');
        API.selfKick(dv.sessionId).then(function () {
          toast('已下线');
          var el = $('#self-box');
          if (el) el.innerHTML = loading('正在刷新设备列表…');
          return API.selfDevicesForce();
        }).then(function (res) {
          var el = $('#self-box');
          if (el && res) el.innerHTML = selfDevicesCard(res);
        }).catch(function (e) { toast((e && e.message) || '下线失败'); });
        break;
      }
      case 'selflogout': {
        API.selfLogout().then(function () { toast('已退出自助服务'); selfRender(); });
        break;
      }
      case 'netrefresh': {
        try { if (API.invalidateSelfDevices) API.invalidateSelfDevices(); } catch (e) {}
        var netBox = $('#h-net');
        if (netBox) {
          netBox.innerHTML = loading('正在刷新网络信息…');
          API.getNetOverview(true).then(function (n) {
            netBox.innerHTML = netMiniCard(n);
            patchNetCard(n);
            refreshHomeDevices(true);
          }).catch(function () { netBox.replaceChildren(); });
          toast('正在刷新网络信息…');
        } else {
          toast('正在刷新网络信息…');
          renderNetPage(true);
        }
        break;
      }
      case 'openwebvpn': {
        toast('正在打开 WebVPN 门户…');
        var openPortal = function () {
          var LWv = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
          var portalUrl = 'https://webvpn.cauc.edu.cn/site-nav/';
          if (LWv && LWv.open) {
            LWv.open({ url: portalUrl, fallbackUrl: 'https://webvpn.cauc.edu.cn/',
                       title: 'WebVPN 门户', domains: [], browse: true })
              .then(function () { if (S.route === 'mine') renderContent(); })
              .catch(function (e) { toast('打开失败：' + ((e && e.message) || e)); });
          } else {
            window.open(portalUrl, '_blank');
          }
        };
        (API.wvHttpLogin ? API.wvHttpLogin().catch(function () { return null; })
                         : Promise.resolve(null))
          .then(function () { setTimeout(openPortal, 200); });
        break;
      }
      case 'opengithub': {
        var repoUrl = 'https://github.com/DE3PDARKFANTASY/cauc-campus-assistant';
        var CapBrowser = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
        if (CapBrowser && CapBrowser.open) {
          CapBrowser.open({ url: repoUrl }).catch(function () { window.open(repoUrl, '_blank', 'noopener'); });
        } else {
          window.open(repoUrl, '_blank', 'noopener');
        }
        break;
      }
      case 'webvpnlogin': {
        if (API.webvpnOff && API.webvpnOff()) {
          toast('正在连接 WebVPN…');
          API.connectWebvpn().then(function (ch) {
            toast(ch === 'webvpn' ? 'WebVPN 已连接' : 'WebVPN 不可用，已切换为校内直连');
            renderContent();
          }).catch(function (e) { toast('连接失败：' + ((e && e.message) || e)); });
        } else {
          toast('当前通道：' + API.channelLabel());
          renderContent();
        }
        break;
      }
      case 'wvconnect': {
        toast('正在连接 WebVPN…');
        API.connectWebvpn().then(function (ch) {
          toast(ch === 'webvpn' ? 'WebVPN 已连接' : 'WebVPN 不可用，已切换为校内直连');
          renderContent();
        }).catch(function (e) { toast('连接失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'wvrelogin': doWebvpnLogin(); break;
      case 'wvdisconnect': {
        toast('正在断开 WebVPN…');
        API.disconnectWebvpn().then(function () {
          toast('已断开 · 当前通道：' + API.channelLabel());
          if (S.route === 'jwgl' || S.route === 'home' || S.route === 'mine') renderContent();
        }).catch(function (e) { toast('断开失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'back': handleBack(); break;
      case 'schedview': S.schedView = parts[1]; renderContent(); break;
      case 'week': S.week += parseInt(parts[1], 10); renderContent(); break;
      case 'courseslot': showCourse(act.split(':').slice(1).join(':'), true); break;
      case 'course': showCourse(act.split(':').slice(1).join(':'), false); break;
      case 'roomcampus':
        roomsReadInputs();
        S.rooms.ninghe = parts[1] === '1';
        S.rooms.result = null; S.rooms.err = '';
        renderContent(); break;
      case 'roompick': {
        roomsReadInputs();
        var rk = parts[1], rv = (rk === 'lh' || rk === 'cdlb') ? parts[2] : parseInt(parts[2], 10);
        var arr = S.rooms[rk] || [], ix = arr.indexOf(rv);
        if (ix >= 0) arr.splice(ix, 1); else arr.push(rv);
        S.rooms[rk] = arr;
        renderContent(); break;
      }
      case 'roomall': {
        roomsReadInputs();
        var ak = parts[1], on = parts[2] === '1', n = ak === 'weeks' ? 20 : ak === 'days' ? 7 : 12;
        S.rooms[ak] = on ? Array.from({ length: n }, function (_, i) { return i + 1; }) : [];
        renderContent(); break;
      }
      case 'roomquery':
        roomsQuery(); break;
      case 'retry':
        if (S.route === 'schedule' && API.invalidateCourses) API.invalidateCourses();
        renderContent();
        break;
      case 'gologin':
        API.setLoginMode('webview');
        localStorage.removeItem('cauc_token');
        S.route = 'home'; S.tab = 'home';
        $('#app').replaceChildren();
        renderLogin();
        break;
      case 'channel': openSheet(channelSheet()); break;
      case 'homecards': openSheet(homeCardsSheet()); break;
      case 'homecard': {
        var op = parts[1], ck = parts[2];
        var hc = homeCardConf();
        if (op === 'reset') {
          localStorage.removeItem('cauc_home_cards');
          localStorage.removeItem('cauc_home_quick');
          hc = homeCardConf();
        } else {
          var hi = -1;
          for (var hx = 0; hx < hc.length; hx++) if (hc[hx].k === ck) hi = hx;
          if (hi < 0) break;
          if (op === 'toggle') hc[hi].on = !hc[hi].on;
          else if (op === 'up' && hi > 0) { var hu = hc[hi - 1]; hc[hi - 1] = hc[hi]; hc[hi] = hu; }
          else if (op === 'down' && hi < hc.length - 1) { var hd = hc[hi + 1]; hc[hi + 1] = hc[hi]; hc[hi] = hd; }
          else break;
          homeCardSave(hc);
        }
        openSheet(homeCardsSheet());
        if (S.route === 'home') renderContent();
        break;
      }
      case 'homequick': {
        var qop = parts[1], qk = parts[2];
        var qc = quickConf();
        if (qop === 'reset') {
          localStorage.removeItem('cauc_home_quick');
          qc = quickConf();
        } else {
          var qi = -1;
          for (var qx = 0; qx < qc.length; qx++) if (qc[qx].k === qk) qi = qx;
          if (qi < 0) break;
          if (qop === 'toggle') qc[qi].on = !qc[qi].on;
          else if (qop === 'up' && qi > 0) { var qu = qc[qi - 1]; qc[qi - 1] = qc[qi]; qc[qi] = qu; }
          else if (qop === 'down' && qi < qc.length - 1) { var qd = qc[qi + 1]; qc[qi + 1] = qc[qi]; qc[qi] = qd; }
          else break;
          quickSave(qc);
        }
        openSheet(homeCardsSheet());
        if (S.route === 'home') renderContent();
        break;
      }
      case 'cachettl': openSheet(cacheTtlSheet()); break;
      case 'darkmode': {
        var cur = localStorage.getItem('cauc_dark');
        var nxt = cur == null ? '1' : (cur === '1' ? '0' : null);
        if (nxt == null) localStorage.removeItem('cauc_dark');
        else localStorage.setItem('cauc_dark', nxt);
        applyDark();
        toast(nxt == null ? '深色模式：跟随系统' : (nxt === '1' ? '深色模式：开' : '深色模式：关'));
        renderContent();
        break;
      }
      case 'ttlreset': {
        localStorage.removeItem('cauc_cache_ttl');
        toast('已恢复默认');
        openSheet(cacheTtlSheet());
        break;
      }
      case 'escampus': {
        var nc = parts[1];
        if (ES.campus === nc) break;
        ES.campus = nc;
        ES.area = null; ES.building = null; ES.floor = null; ES.room = null;
        ES.areas = null; ES.buildings = null; ES.floors = null; ES.rooms = null;
        try { localStorage.setItem('cauc_campus_pref', nc === '宁河' ? '宁河校区' : '东丽校区'); } catch (e) {}
        ES.err = '';
        renderContent();
        if (nc === '东丽') {
          esLoad(1).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                         function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
        } else {
          ES.area = { area: '1', areaname: '宁河校区' };
          esLoad(2).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                         function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
        }
        break;
      }
      case 'es': {
        var lv = parts[1];
        var val = act.split(':').slice(2).join(':');
        var find = function (list, key) {
          list = list || [];
          for (var i = 0; i < list.length; i++) {
            var x = list[i];
            if (String(x[key] || '') === val || String(x[key + 'id'] || '') === val) return x;
          }
          return null;
        };
        if (lv === 'area') {
          if (val === '宁河校区') {
            ES.area = { area: '1', areaname: '宁河校区', ninghe: true };
          } else {
            ES.area = find(ES.areas, 'area');
          }
          ES.building = ES.floor = ES.room = null;
          ES.buildings = ES.floors = ES.rooms = null;
          renderContent();
          esLoad(2).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                          function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
        } else if (lv === 'building') {
          ES.building = find(ES.buildings, 'buildingid');
          ES.floor = ES.room = null;
          ES.floors = ES.rooms = null;
          renderContent();
          esLoad(3).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                          function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
        } else if (lv === 'floor') {
          ES.floor = find(ES.floors, 'floorid');
          ES.room = null;
          ES.rooms = null;
          renderContent();
          esLoad(4).then(function () { var m = $('#elec-main'); if (m) renderElecSetup(m); },
                          function () { var m = $('#elec-main'); if (m) renderElecSetup(m); });
        } else if (lv === 'room') {
          ES.room = find(ES.rooms, 'roomid');
          if (!ES.room) ES.room = { roomid: val, room: val };
          API.setElecRoom(ES.area, ES.building, ES.floor, ES.room).then(function () {
            toast('已选择 ' + (ES.room.room || val));
            renderContent();
          });
        }
        break;
      }
      case 'es-retry': {
        ES.err = '';
        var mR = $('#elec-main') || $('#content');
        if (mR) renderElecSetup(mR);
        esLoad(1).then(function () {
          var m2 = $('#elec-main');
          if (m2) renderElecSetup(m2);
        });
        break;
      }
      case 'elecrefresh': {
        var tip = document.getElementById('elec-err');
        if (tip) tip.textContent = '正在刷新…';
        var setv = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
        API.getElectricity(true).then(function (e) {
          if (e && e.light && e.light.remain != null) {
            HOME.elec = Number(e.light.remain);
            HOME.elecUnit = (e.light && e.light.unit) || '度';
            HOME._elecAt = Date.now();
          }
          var unit = (e.light && e.light.unit) || '度';
          setv('elec-light-remain', e.light.remain);
          setv('elec-light-remain2', e.light.remain + ' ' + unit);
          if (!e.ninghe) {
            setv('elec-ac-remain', e.ac.remain);
            setv('elec-light-free', (e.light.free != null ? e.light.free : 0) + ' 度');
            setv('elec-light-total', (e.light.total != null ? e.light.total : 0) + ' 度');
            setv('elec-ac-remain2', e.ac.remain + ' 度');
            setv('elec-ac-total', (e.ac.total != null ? e.ac.total : 0) + ' 度');
          }
          var f = document.getElementById('elec-fresh'); if (f) f.textContent = '刚刚更新';
          if (tip) tip.textContent = '';
        }).catch(function (err) {
          if (tip) tip.textContent = String((err && err.message) || err);
        });
        break;
      }
      case 'elec-meter-light':
      case 'elec-meter-ac': {
        ELEC_METER = (act === 'elec-meter-ac') ? '空调' : '照明';
        var pills = document.querySelectorAll('[data-act^="elec-meter-"]');
        for (var pi = 0; pi < pills.length; pi++) {
          pills[pi].classList.toggle('on',
            pills[pi].getAttribute('data-act') === 'elec-meter-' + (ELEC_METER === '照明' ? 'light' : 'ac'));
        }
        break;
      }
      case 'net-pay-1':
      case 'net-pay-5':
      case 'net-pay-8': {
        NET_PAYTYPE = act.replace('net-pay-', '');
        var npp = document.querySelectorAll('[data-act^="net-pay-"]');
        for (var ni = 0; ni < npp.length; ni++) {
          npp[ni].classList.toggle('on', npp[ni].getAttribute('data-act') === 'net-pay-' + NET_PAYTYPE);
        }
        break;
      }
      case 'netfeerefresh':
        renderContent();
        break;
      case 'net-recharge': {
        var nAmt = parseFloat(($('#net-amt') || {}).value || '0');
        if (!(nAmt > 0)) { toast('请输入充值金额'); break; }
        var nlabel = { '1': '一卡通余额', '5': '支付宝', '8': '工行聚合' }[NET_PAYTYPE] || NET_PAYTYPE;
        if (!confirm('确认使用【' + nlabel + '】为校园网费充值 ' + nAmt.toFixed(2) + ' 元？')) break;
        var nbtnRestore = function () {
          var b = document.querySelector('[data-act="net-recharge"]');
          if (b) { b.disabled = false; b.classList.remove('btn-loading'); }
        };
        var nbtn = document.querySelector('[data-act="net-recharge"]');
        if (nbtn) { nbtn.disabled = true; nbtn.classList.add('btn-loading'); }
        API.netRecharge(nAmt, NET_PAYTYPE).then(function (r) {
          nbtnRestore();
          if (r && r.cashier) {
            openCashier(r.cashier);
            return;
          }
          toast((r && r.msg) || '充值成功');
          setTimeout(function () { if (S.route === 'network') renderContent(); }, 1500);
        }).catch(function (e) {
          nbtnRestore();
          toast('充值失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'elec-pay-1':
      case 'elec-pay-5':
      case 'elec-pay-8': {
        ELEC_PAYTYPE = act.replace('elec-pay-', '');
        var pp = document.querySelectorAll('[data-act^="elec-pay-"]');
        for (var qi = 0; qi < pp.length; qi++) {
          pp[qi].classList.toggle('on', pp[qi].getAttribute('data-act') === 'elec-pay-' + ELEC_PAYTYPE);
        }
        var hint = document.querySelector('.elec-pay-hint');
        if (hint) {
          var sr = (API.savedElecRoom && API.savedElecRoom()) || null;
          var nh = /宁河/.test((sr && sr.area && (sr.area.areaname || sr.area.area)) || '');
          hint.textContent = (ELEC_PAYTYPE === '1'
            ? '从一卡通余额直接扣款，实时到账。'
            : '下单后跳转收银台，在页面内完成支付。') + (nh ? '' : '照明与空调分开计量，请分别充值。');
        }
        break;
      }
      case 'elec-recharge': {
        var savedRoom = API.savedElecRoom && API.savedElecRoom();
        var amt = parseFloat(($('#elec-amt') || {}).value || '0');
        if (!savedRoom || !savedRoom.room) { toast('请先选择宿舍房间'); break; }
        if (!(amt > 0)) { toast('请输入充值金额'); break; }
        var isNhRe = /宁河/.test((savedRoom.area && (savedRoom.area.areaname || savedRoom.area.area)) || '');
        var roomLabel = String(typeof savedRoom.room === 'string' ? savedRoom.room :
          ((savedRoom.room && (savedRoom.room.room || savedRoom.room.roomid)) || ''))
          .replace(/(空调|照明)$/, '');
        var base = String(typeof savedRoom.room === 'string' ? savedRoom.room :
          ((savedRoom.room && (savedRoom.room.roomid || savedRoom.room.room)) || ''))
          .replace(/(空调|照明)$/, '');
        var meter = isNhRe ? '' : ELEC_METER;
        var payLabel = { '1': '一卡通余额', '4': '微信', '5': '支付宝', '8': '工行聚合' }[ELEC_PAYTYPE] || ELEC_PAYTYPE;
        if (!confirm('确认使用【' + payLabel + '】充值 ' + amt.toFixed(2) + ' 元到【' + roomLabel + meter + '】？')) break;
        var btnRestore = function () {
          var b = document.querySelector('[data-act="elec-recharge"]');
          if (b) { b.disabled = false; b.classList.remove('btn-loading'); }
        };
        var btn = document.querySelector('[data-act="elec-recharge"]');
        if (btn) { btn.disabled = true; btn.classList.add('btn-loading'); }
        API.elecRecharge(savedRoom.area, savedRoom.building, savedRoom.floor,
                         isNhRe ? savedRoom.room : base, meter, amt, ELEC_PAYTYPE).then(function (r) {
          btnRestore();
          if (r && r.cashier) {
            openCashier(r.cashier);
            return;
          }
          toast((r && r.msg) || '充值成功');
          setTimeout(function () { if (S.route === 'electricity') renderContent(); }, 1500);
        }).catch(function (e) {
          btnRestore();
          toast('充值失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'elec-reset':
        localStorage.removeItem('cauc_elec_room');
        ES.area = ES.building = ES.floor = ES.room = null;
        ES.areas = ES.buildings = ES.floors = ES.rooms = null;
        ES.err = '';
        renderContent();
        break;
      case 'loginmode':
        API.setLoginMode(parts[1]);
        if (parts[1] === 'auto') API.clearLoginFails();
        if (token()) {
          toast(parts[1] === 'auto' ? '已切到无感登录' : '已切到网页登录');
          openSheet(loginModeSheet());
          renderContent();
        } else {
          renderLogin();
        }
        break;
      case 'openlogin':
        window.open(API.CONFIG.LOGIN_URLS.webvpn, '_blank');
        break;
      case 'native-login': {
        var lk = parts[1];
        var lsu = API.CONFIG.LOGIN_SYSTEMS[lk];
        if (!lsu) break;
        toast('正在打开：' + lsu.title);
        API.openNativeLogin(lk).then(function (r) {
          if (r && r.ok) {
            toast('已登录：' + lsu.title);
          } else {
            toast('未检测到登录状态，可重试或点击「我已登录」');
          }
          renderLogin();
        }).catch(function (e) {
          toast(String((e && e.message) || e));
        });
        break;
      }
      case 'login-done':
        localStorage.setItem('cauc_token', 'session');
        API.clearLoginFails();
        enterApp();
        break;
      case 'loginreset':
        API.clearLoginFails();
        API.setLoginMode('auto');
        renderLogin();
        toast('已重置失败计数，回到无感登录');
        break;
      case 'loginmode-sheet': openSheet(loginModeSheet()); break;
      case 'setchannel':
        closeSheet();
        API.setChannel(parts[1]).then(function () {
          toast('通道：' + API.channelLabel());
          renderContent();
        });
        break;
      case 'closesheet': closeSheet(); break;
      case 'stutype': {
        var nextType = parts[1] === 'graduate' ? 'graduate' : 'undergraduate';
        if (API.setStudentType) API.setStudentType(nextType);
        closeSheet();
        if ($('#login-form')) renderLogin();
        else { toast('已切换为' + (nextType === 'graduate' ? '研究生' : '本科生')); renderContent(); }
        break;
      }
      case 'stutype-sheet': openSheet(stuTypeSheet()); break;
      case 'gradverify-do': {
        var gc = (($('#grad-captcha-in') || {}).value || '').trim();
        if (!gc) { toast('请输入验证码'); break; }
        closeSheet();
        toast('正在验证研究生系统…');
        API.gradVerify(gc).then(function () {
          toast('研究生系统验证成功');
          renderContent();
        }).catch(function (e) {
          if (e && e.code === 'GRAD_CAPTCHA' && e.imageBase64) openSheet(gradCaptchaSheet(e.imageBase64));
          else toast('验证失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'venuetab':
        S.venue.tab = parts[1] === 'orders' ? 'orders' : 'book';
        if (S.venue.tab === 'orders') { S.venue._ordersFetched = true; venueLoadOrders(); }
        else renderContent();
        break;
      case 'venuedate':
        S.venue.date = parts[1] || bjDateOffset(0);
        venueLoadPlaces();
        break;
      case 'venuesport':
        S.venue.sport = parts[1] === 'gym' ? 'gym' : 'badminton';
        if (S.venue.campuses.length) {
          var cpFit = S.venue.campuses.filter(function (cp) { return cp.categories && cp.categories[S.venue.sport]; });
          if (cpFit.length && !cpFit.some(function (cp) { return cp.id === S.venue.campusId; })) {
            S.venue.campusId = cpFit[0].id;
          }
        }
        venueLoadPlaces();
        break;
      case 'venuecampus':
        S.venue.campusId = parts[1] || '';
        venueLoadPlaces();
        break;
      case 'venueslot':
        S.venue.selected = { pi: Number(parts[1]), ci: Number(parts[2]), si: Number(parts[3]) };
        renderContent();
        break;
      case 'venuebook': {
        var ph = (($('#venue-phone') || {}).value || '').trim();
        if (!/^1\d{10}$/.test(ph)) { toast('请输入 11 位有效手机号'); break; }
        try { localStorage.setItem('cauc_venue_phone', ph); } catch (e) {}
        var sel = S.venue.selected;
        var vp = sel && S.venue.places[sel.pi];
        var vct = vp && vp.courts[sel.ci];
        var vsl = vct && vct.slots[sel.si];
        if (!vp || !vct || !vsl) { toast('请先选择可用时段'); break; }
        toast('正在提交预约…');
        API.venueBook({
          venueId: vp.id, venue: vp.name, courtId: vct.id, court: vct.name,
          date: S.venue.date, start: vsl.start, end: vsl.end, deadline: vp.deadline
        }, ph).then(function (r) {
          if (r && r.status === 'success') {
            toast(r.message || '预约成功');
            S.venue.selected = null;
            S.venue.tab = 'orders';
            S.venue._ordersFetched = true;
            venueLoadOrders();
          } else {
            toast((r && r.message) || '预约未成功');
            venueLoadPlaces();
          }
        }).catch(function (e) { toast('预约失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'venueorderarch':
        S.venue.archived = parts[1] === '1';
        S.venue._ordersFetched = true;
        venueLoadOrders();
        break;
      case 'venueorder': {
        var ord = S.venue.orders[Number(parts[1])];
        if (!ord) break;
        openSheet(loading('正在读取预约详情…'));
        API.venueOrderDetail(ord).then(function (d) {
          var slotsHtml = (d.slots || []).map(function (s) {
            return '<div class="kv"><span class="k">' + esc(s.court) + '</span><span class="v">' + esc(s.date + ' ' + s.time) + '</span></div>';
          }).join('');
          openSheet(
            '<div class="section-title">' + esc(d.order.venue) + '<span class="more">' + esc(d.order.status) + '</span></div>' +
            '<div class="kv"><span class="k">单号</span><span class="v">' + esc(d.order.code || '—') + '</span></div>' +
            slotsHtml +
            (d.cancelUntil ? '<div class="long-press-tip" style="margin:8px 0">最晚取消时间：' + esc(d.cancelUntil) + '</div>' : '') +
            (d.canShowQr ? '<button type="button" class="btn-primary" style="margin-top:10px" data-act="venueqr:' + esc(d.order.id) + '">出示入场二维码</button>' : '') +
            (d.canCancel
              ? '<div class="btn-row"><button type="button" class="btn-ghost neutral" data-act="closesheet">关闭</button>' +
                '<button type="button" class="btn-ghost danger" data-act="venuecancel:' + esc(d.order.id) + '">取消预约</button></div>'
              : '<button type="button" class="btn-ghost neutral" style="margin-top:8px" data-act="closesheet">关闭</button>')
          );
        }).catch(function (e) { openSheet(failCard(e)); });
        break;
      }
      case 'venueqr': {
        var oid = parts[1] || '';
        openSheet(loading('正在生成入场二维码…'));
        API.venueCheckInCodes(oid).then(function (codes) {
          if (!codes || !codes.length) {
            openSheet('<div class="empty-state">暂无可用的有效入场码</div><button type="button" class="btn-ghost" data-act="closesheet">关闭</button>');
            return;
          }
          openSheet(
            '<div class="section-title">场馆入场码</div>' +
            codes.map(function (cd) {
              return '<div style="text-align:center;margin-bottom:14px">' +
                '<div style="font-weight:600;margin-bottom:4px">' + esc(cd.court + ' · ' + cd.date + ' ' + cd.start + '-' + cd.end) + '</div>' +
                '<div class="qr-box">' + qrSvg(cd.code) + '</div>' +
                '<div class="long-press-tip">码值：' + esc(cd.code) + '</div>' +
              '</div>';
            }).join('') +
            '<button type="button" class="btn-ghost" style="width:100%" data-act="closesheet">关闭</button>'
          );
        }).catch(function (e) { openSheet(failCard(e)); });
        break;
      }
      case 'shuttletab': {
        S.shuttle.tab = arg || 'book';
        renderContent();
        break;
      }
      case 'shuttledate': {
        var nextD = arg === 'prev' ? shuttleStepDate(S.shuttle.date, -1)
          : (arg === 'next' ? shuttleStepDate(S.shuttle.date, 1) : (arg || S.shuttle.date));
        if (nextD && nextD !== S.shuttle.date) {
          S.shuttle.date = nextD;
          S.shuttle._manualRoute = false;
          shuttleLoadBooking(false);
        }
        break;
      }
      case 'shuttleroute': {
        if (arg && String(S.shuttle.routeId) !== String(arg)) {
          S.shuttle.routeId = String(arg);
          S.shuttle._manualRoute = true;
          shuttleLoadTripsOnly();
        }
        break;
      }
      case 'shuttlerefresh': {
        shuttleLoadBooking(true);
        break;
      }
      case 'shuttletimetable': {
        shuttleOpenTimetable(S.shuttle.timetableIdx || 0);
        break;
      }
      case 'shuttlettnav': {
        shuttleOpenTimetable(parseInt(arg || '0', 10) || 0);
        break;
      }
      case 'shuttlettzoom': {
        S.shuttle.timetableZoom = !S.shuttle.timetableZoom;
        var img = $('#shuttle-tt-box .shuttle-tt-img');
        if (img) img.classList.toggle('zoomed', S.shuttle.timetableZoom);
        el.textContent = S.shuttle.timetableZoom ? '还原大小' : '放大查看';
        break;
      }
      case 'shuttlebookopen': {
        var idx = parseInt(arg || '-1', 10);
        var tr = S.shuttle.trips[idx];
        if (!tr) break;
        openSheet(
          '<div class="section-title">确认预约班车</div>' +
          '<div class="kv"><span class="k">路线</span><span class="v">' + esc((tr.from || '') + ' → ' + (tr.to || '')) + '</span></div>' +
          '<div class="kv"><span class="k">发车时间</span><span class="v">' + esc(tr.departureText || tr.depHm) + '</span></div>' +
          '<div class="kv"><span class="k">剩余座位</span><span class="v">' + esc(String(tr.seats)) + ' 座</span></div>' +
          '<div class="banner" style="margin-top:10px;margin-bottom:0">' +
            '<div id="shuttle-book-notice">正在加载乘车须知…</div></div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-ghost neutral" data-act="closesheet">取消</button>' +
            '<button type="button" class="btn-primary" data-act="shuttlebook-do:' + idx + '">确认预约</button>' +
          '</div>'
        );
        API.shuttleNotice().then(function (txt) {
          var box = $('#shuttle-book-notice');
          if (!box) return;
          box.textContent = txt || '请提前到指定候车点候车。';
        }).catch(function () {
          var box = $('#shuttle-book-notice');
          if (box) box.textContent = '请提前到指定候车点候车。';
        });
        break;
      }
      case 'shuttlebook-do': {
        var bIdx = parseInt(arg || '-1', 10);
        var bTrip = S.shuttle.trips[bIdx];
        if (!bTrip) { closeSheet(); break; }
        closeSheet();
        S.shuttle.submittingId = bTrip.id;
        shuttleRenderIfActive();
        API.shuttleBook(bTrip).then(function (res) {
          S.shuttle.submittingId = '';
          if (res && res.status === 'success') {
            toast(res.message || '预约成功');
            delete S.shuttle.uncertain[bTrip.id];
            S.shuttle._ordersInit = false;
            shuttleLoadTripsOnly();
          } else if (res && res.status === 'uncertain') {
            S.shuttle.uncertain[bTrip.id] = 1;
            toast(res.message || '请前往「我的预约」核对结果');
            S.shuttle._ordersInit = false;
            shuttleRenderIfActive();
          } else {
            toast('预约失败：' + ((res && res.message) || '请稍后重试'));
            shuttleRenderIfActive();
          }
        }).catch(function (e) {
          S.shuttle.submittingId = '';
          toast('预约失败：' + ((e && e.message) || e));
          shuttleRenderIfActive();
        });
        break;
      }
      case 'shuttleorderarch': {
        S.shuttle.archived = (arg === '1');
        renderContent();
        break;
      }
      case 'shuttleordersrefresh': {
        shuttleLoadOrders(false);
        break;
      }
      case 'shuttleordermore': {
        if (S.shuttle.ordersHasMore && !S.shuttle.ordersLoading) shuttleLoadOrders(true);
        break;
      }
      case 'shuttlecancelopen': {
        var cIdx = parseInt(arg || '-1', 10);
        var ord = S.shuttle.orders[cIdx];
        if (!ord || !ord.canCancel) break;
        openSheet(
          '<div class="section-title">确认取消班车预约</div>' +
          '<div class="kv"><span class="k">路线</span><span class="v">' + esc(ord.route || '校际班车') + '</span></div>' +
          '<div class="kv"><span class="k">发车时间</span><span class="v">' + esc(ord.departure || '') + '</span></div>' +
          '<div class="long-press-tip" style="margin:8px 0 0">取消后座位将释放，若仍需乘车请重新预约。</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn-ghost neutral" autofocus data-act="closesheet">保留预约</button>' +
            '<button type="button" class="btn-ghost danger" data-act="shuttlecancel-do:' + cIdx + '">确认取消</button>' +
          '</div>'
        );
        break;
      }
      case 'shuttlecancel-do': {
        var oIdx = parseInt(arg || '-1', 10);
        var target = S.shuttle.orders[oIdx];
        closeSheet();
        if (!target) break;
        toast('正在取消预约…');
        API.shuttleCancel(target).then(function (res) {
          if (res && res.status === 'success') {
            toast(res.message || '班车预约已取消');
            S.shuttle._init = false;
            shuttleLoadOrders(false);
          } else if (res && res.status === 'uncertain') {
            toast(res.message || '取消结果待确认，请刷新核对');
            shuttleLoadOrders(false);
          } else {
            toast('取消失败：' + ((res && res.message) || '请稍后重试'));
          }
        }).catch(function (e) {
          toast('取消失败：' + ((e && e.message) || e));
        });
        break;
      }
      case 'venuecancel': {
        var coid = parts[1] || '';
        var targetOrd = null;
        for (var oi = 0; oi < S.venue.orders.length; oi++) {
          if (S.venue.orders[oi].id === coid) { targetOrd = S.venue.orders[oi]; break; }
        }
        if (!targetOrd) break;
        toast('正在取消预约…');
        API.venueCancel(targetOrd).then(function (r) {
          closeSheet();
          toast((r && r.message) || '已处理取消请求');
          venueLoadOrders();
        }).catch(function (e) { toast('取消失败：' + ((e && e.message) || e)); });
        break;
      }
      case 'logout':
        API.logout().then(function () {
          localStorage.removeItem('cauc_token');
          S.route = 'home'; S.tab = 'home';
          S.shuttle = {
            tab: 'book', date: bjDateOffset(0), routeId: '',
            routes: [], trips: [], settings: null,
            uncertain: {}, submittingId: '', loading: false, err: '', _init: false,
            archived: false, orders: [], orderPage: 1, ordersHasMore: false,
            ordersLoading: false, ordersErr: '', timetableIdx: 0, timetableZoom: false
          };
          S.venue.orders = []; S.venue.selected = null; S.venue._ordersFetched = false; S.venue.places = []; S.venue.campuses = [];
          S.cardPay = { mode: 'pay', list: [], selectedIdx: 0, codes: [], expires: 60, left: 60, showNum: false, loading: false, err: '', timer: null, ws: null, wsCode: '' };
          S.cardOps = { cards: [], loading: false, err: '', account: '', kb: null, pinChars: [], kbErr: '', busy: false };
          S.cardFound = { keyword: '', list: [], total: 0, page: 1, loading: false, err: '', _init: false };
          $('#app').replaceChildren();
          renderLogin();
          toast('已退出登录');
        });
        break;
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'shk-search-in') {
      ev.preventDefault();
      var sb = document.querySelector('[data-act="shk-search"]');
      if (sb) sb.click();
      return;
    }
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var el = ev.target && ev.target.closest && ev.target.closest('[data-act][role="button"]');
    if (!el || el.tagName === 'BUTTON' || el.tagName === 'A') return;
    ev.preventDefault();
    el.click();
  });
  (function initSheetLightDismiss() {
    var sh = $('#sheet');
    if (!sh) return;
    if ('HTMLDialogElement' in window && 'closedBy' in HTMLDialogElement.prototype) return;
    var outside = false;
    var hitOutside = function (e) {
      var r = sh.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    sh.addEventListener('pointerdown', function (e) { outside = e.target === sh && hitOutside(e); });
    sh.addEventListener('pointerup', function (e) {
      if (outside && e.target === sh && hitOutside(e)) closeSheet();
      outside = false;
    });
  })();

  document.addEventListener('input', function (e) {
    var id = (e.target && e.target.id) || '';
    if (id.indexOf('ttl-num-') === 0) ttlApply(id.slice(8));
  });
  document.addEventListener('change', function (e) {
    var id = (e.target && e.target.id) || '';
    if (id.indexOf('ttl-num-') === 0) { ttlApply(id.slice(8)); toast('已保存'); }
    else if (id.indexOf('ttl-u-') === 0) { ttlApply(id.slice(6)); toast('已保存'); }
    else if (id === 'shuttle-date-in' && e.target.value && e.target.value !== S.shuttle.date) {
      S.shuttle.date = e.target.value;
      S.shuttle._manualRoute = false;
      shuttleLoadBooking(false);
    }
  });

  var tx0 = null;
  document.addEventListener('touchstart', function (e) { if (S.route === 'schedule' && S.schedView === 'week') tx0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (tx0 == null) return;
    var dx = e.changedTouches[0].clientX - tx0; tx0 = null;
    if (Math.abs(dx) < 55) return;
    if (dx < 0 && S.week < API.CONFIG.TOTAL_WEEKS) { S.week++; renderContent(); }
    else if (dx > 0 && S.week > 1) { S.week--; renderContent(); }
  }, { passive: true });

  var LOGIN_PENDING = false;
  var BOOT_SHELL = '<div style="min-height:100vh;display:flex;align-items:center;' +
    'justify-content:center;color:#8994a8;font-size:14px">正在启动…' +
    '<span style="margin-left:6px;opacity:.8"></span></div>';
  function showBootShell() {
    var a = $('#app');
    if (!a) return;
    a.classList.remove('hidden');
    if (!a.innerHTML) a.innerHTML = BOOT_SHELL;
  }


  function caucSetDark(on, scheme) {
    try {
      if (on) document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
      var m = document.querySelector('meta[name="color-scheme"]');
      if (m) m.content = scheme || (on ? 'dark' : 'light');
    } catch (e) {}
  }
  function caucCachedSysDark() {
    try { return localStorage.getItem('cauc_sys_dark') === '1'; } catch (e) { return false; }
  }
  function caucPushDarkToNative(dark) {
    try {
      var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
      if (LW && LW.setDarkMode) LW.setDarkMode({ dark: !!dark });
    } catch (e) {}
  }
  function applyDark(cb, sysOverride) {
    var p = null;
    try { p = localStorage.getItem('cauc_dark'); } catch (e) {}
    if (p === '1') { caucSetDark(true, 'dark'); caucPushDarkToNative(true); if (cb) cb(); return; }
    if (p === '0') { caucSetDark(false, 'light'); caucPushDarkToNative(false); if (cb) cb(); return; }
    if (typeof sysOverride === 'boolean') {
      try { localStorage.setItem('cauc_sys_dark', sysOverride ? '1' : '0'); } catch (e) {}
      caucSetDark(sysOverride, sysOverride ? 'dark' : 'light dark');
      caucPushDarkToNative(sysOverride);
      if (cb) cb();
      return;
    }
    var cached = caucCachedSysDark();
    caucSetDark(cached, cached ? 'dark' : 'light dark');
    var LW = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
    if (LW && LW.isSystemDark) {
      LW.isSystemDark().then(function (r) {
        var d = !!(r && r.dark);
        try { localStorage.setItem('cauc_sys_dark', d ? '1' : '0'); } catch (e) {}
        caucSetDark(d, d ? 'dark' : 'light dark');
        caucPushDarkToNative(d);
        if (cb) cb();
      }).catch(function () { if (cb) cb(); });
    } else { if (cb) cb(); }
  }
  applyDark();

  window.addEventListener('cauc:native-theme', function () {
    console.log('[CaucDiag] 系统主题变化 → 重算深色模式');
    applyDark();
  });
  try {
    var caucMq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (caucMq) {
      var caucMqOn = function () { applyDark(); };
      if (caucMq.addEventListener) caucMq.addEventListener('change', caucMqOn);
      else if (caucMq.addListener) caucMq.addListener(caucMqOn);
    }
  } catch (e) {}
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) applyDark();
  });

  function boot() {
    showBootShell();
    var wdWaited = 0;
    (function watchdog() {
      setTimeout(function () {
        var a = $('#app');
        if (!a || a.innerHTML !== BOOT_SHELL) return;
        if (LOGIN_PENDING && wdWaited < 60000) {
          wdWaited += 10000;
          var sp = a.querySelector('span');
          if (sp) sp.textContent = '（正在自动登录，校外约需 30 秒…）';
          watchdog();
          return;
        }
        if (token() && API.hasCreds && API.hasCreds()) enterApp();
        else renderLogin();
      }, 10000);
    })();
    try {
      localStorage.removeItem('cauc_wv_ask_at');
      localStorage.removeItem('cauc_wv_fail_at');
      console.log('[CaucDiag] wv_ok=' + localStorage.getItem('cauc_wv_ok_at') +
        ' wv_off=' + localStorage.getItem('cauc_wv_off') +
        ' wv_fail=' + localStorage.getItem('cauc_wv_fail_at') +
        ' channel=' + (API.CONFIG ? API.CONFIG.CHANNEL : '?'));
    } catch (e) {}
    if (API.hasNativeLogin && API.hasNativeLogin()) {
      API.nativeRestoreCookies().then(function (n) {
        if (n > 0) console.log('[cookie] 已恢复 ' + n + ' 条会话 Cookie');
      }).catch(function () {});
    }

    try { API.setMode(localStorage.getItem('cauc_mode') === 'mock' ? 'mock' : 'real'); } catch (e) {}

    var LWboot = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LoginWebView;
    var bootPrep = (LWboot && LWboot.bootstrapState)
      ? LWboot.bootstrapState().then(function (b) {
          if (b && typeof b.sysDark === 'boolean') applyDark(null, b.sysDark);
          return API.initSecurity ? API.initSecurity(b) : null;
        }).catch(function () { return API.initSecurity ? API.initSecurity() : null; })
      : (API.initSecurity ? API.initSecurity() : Promise.resolve(null));

    bootPrep.then(function () {
      if (API.hasCreds && API.hasCreds()) {
        if (token()) { enterApp(); }
        else {
          var c0 = API.getCreds();
          LOGIN_PENDING = true;
          API.login(c0.sid, c0.pwd).then(function (res) {
            LOGIN_PENDING = false;
            localStorage.setItem('cauc_token', res.token);
            enterApp();
          }).catch(function (e) {
            LOGIN_PENDING = false;
            var m = String((e && e.message) || e);
            if (/密码|账号|不正确/.test(m)) { renderLogin(); return; }
            localStorage.setItem('cauc_token', 'real-offline-' + Date.now());
            enterApp();
            console.log('[CaucDiag] 启动校验失败（网络类）→ 用本地会话进入，后台重试：' + m.slice(0, 60));
            if (API.warmup) setTimeout(function () { API.warmup().catch(function () {}); }, 800);
          });
        }
      } else {
        $('#app').classList.remove('hidden');
        renderLogin();
      }
    });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        rs.forEach(function (r) { r.unregister(); });
      }).catch(function () {});
    }
    if (window.caches && caches.keys) {
      caches.keys().then(function (ks) {
        ks.forEach(function (k) { caches.delete(k); });
      }).catch(function () {});
    }
  }
  var _lastBackAt = 0;
  function handleBack() {
    var sh = $('#sheet');
    if (sh && sh.open) { closeSheet(); return; }
    if (NAV.stack.length > 1) {
      NAV.stack.pop();
      var r = NAV.stack[NAV.stack.length - 1];
      S.route = r;
      if (['home', 'schedule', 'services', 'mine'].indexOf(r) >= 0) S.tab = r;
      renderShell(); window.scrollTo(0, 0);
      return;
    }
    if (S.route !== 'home') { NAV.stack = ['home']; go('home'); return; }
    var now = Date.now();
    if (now - _lastBackAt < 2000) {
      var CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (CapApp && CapApp.exitApp) CapApp.exitApp();
    } else {
      _lastBackAt = now;
      toast('再按一次返回退出应用');
    }
  }
  (function initBackKey() {
    var CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (CapApp && CapApp.addListener) CapApp.addListener('backButton', function () { handleBack(); });
    window.addEventListener('cauc:back', handleBack);
    window.addEventListener('cauc:webvpn-ok', function () {
      console.log('[CaucDiag] WebVPN 已登录');
      try { if (API.selfPrewarm) API.selfPrewarm(); } catch (e) {}
      setTimeout(function () { refreshHomeDevices(true); }, 300);
      if (S.route === 'home') {
        var el = document.getElementById('h-status');
        if (el) el.innerHTML = homeStatusBar();
      }
      if (S.route === 'network') selfRender();
      if (S.route === 'schedule') renderContent();
    });
    window.addEventListener('cauc:kb-updated', function () {
      if (S.route === 'schedule') renderContent();
      if (S.route === 'home') loadHomeCourses();
    });
    window.addEventListener('cauc:channel-ready', function () {
      try { API.prewarmAll(); } catch (e) {}
      try { if (API.ecardPrewarm) setTimeout(function () { API.ecardPrewarm(); }, 600); } catch (e) {}
      setTimeout(function () { refreshHomeDevices(false); }, 200);
      try {
        var host = document.getElementById('h-status');
        var cur = host && host.querySelector('.banner');
        if (cur) {
          var want = homeStatusBar();
          var sig = (want.match(/data-sig="([^"]*)"/) || [])[1] || '';
          if (cur.getAttribute('data-sig') !== sig) cur.outerHTML = want;
        }
      } catch (e) {}
    });
    window.addEventListener('cauc:prewarm-done', function () {
      if (S.route === 'home') {
        try { loadHomeCourses(); } catch (e) {}
        try { refreshHomeDevices(false); } catch (e) {}
        try { loadHomeExams(); } catch (e) {}
      }
    });
    window.addEventListener('cauc:channel-changed', function () {
      try { if (API.invalidateCourses) API.invalidateCourses(); } catch (e) {}
      console.log('[CaucDiag] 通道已切换');
      if (S.route === 'home' || S.route === 'mine' || S.route === 'jwgl') renderContent();
    });
  })();

  (function initForegroundReprobe() {
    if (!API.reprobeForeground) return;
    var lastAt = 0;
    var awaySince = 0;
    var markAway = function () { if (!awaySince) awaySince = Date.now(); };
    var reprobe = function () {
      var now = Date.now();
      if (now - lastAt < 2000) return;
      lastAt = now;
      var away = awaySince ? (now - awaySince) : 0;
      awaySince = 0;
      console.log('[CaucDiag] 回到前台（离开 ' + Math.round(away / 1000) + 's）→ 重新探测');
      if (snapWeek() && S.route === 'schedule') renderContent();
      API.reprobeForeground(away).catch(function () {});
    };
    var CapApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (CapApp && CapApp.addListener) {
      try {
        CapApp.addListener('appStateChange', function (st) {
          if (st && st.isActive) reprobe(); else markAway();
        });
      } catch (e) {}
      try { CapApp.addListener('pause', markAway); } catch (e) {}
      try { CapApp.addListener('resume', function () { reprobe(); }); } catch (e) {}
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) reprobe(); else markAway();
    });
    window.addEventListener('focus', reprobe);
    window.addEventListener('blur', markAway);

    setInterval(function () {
      if (document.hidden) return;
      try { if (API.wvVerifyNow) API.wvVerifyNow().catch(function () {}); } catch (e) {}
    }, 10 * 60 * 1000);
  })();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
