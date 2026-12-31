/*!
 * Nhung nói tiếng Trung — Content Protection L1 (No Watermark) + Live Presentation Sync (v8.17)
 * - Clean slides (watermark removed), keeps anti-copy / anti-right-click / anti-drag / anti-print / nodownload media
 * - Live Sync via Supabase Realtime Broadcast & Presence:
 *   * Slides, lessons, Pinyin/Vi toggles
 *   * Audio clicks (MP3 tracks play/pause/seek + zh-TW TTS speakZh / speakText)
 *   * Real-time Pen Drawing (#drawCanvas & #penCanvas), color, eraser, Undo, Clear & late-join replay
 * - 100% Google Meet Safe: never touches microphone, camera, or WebRTC.
 */
(function () {
  'use strict';
  if (window.__NHUNG_PROTECT_L1_V817__) return;
  window.__NHUNG_PROTECT_L1_V817__ = true;

  var ADMIN_SESSION_KEY = 'nhung_admin_session_v1';
  var SHARED_ADMIN_KEY = 'nhung_admin_supabase_session';
  var STUDENT_EMAIL_KEY = 'nhung_student_email_v1';
  var STUDENT_APPROVED_KEY = 'nhung_student_approved_v1';

  var SYNC_STATE_KEY = 'nhung_live_sync_session_v1';
  var SYNC_PENDING_KEY = 'nhung_live_sync_pending_v1';
  var SYNC_LAST_ROOM_KEY = 'nhung_live_sync_last_room_v1';

  function safeRead(storage, key) {
    try { return storage.getItem(key) || ''; } catch (e) { return ''; }
  }
  function safeWrite(storage, key, val) {
    try { storage.setItem(key, val); } catch (e) {}
  }
  function safeDel(storage, key) {
    try { storage.removeItem(key); } catch (e) {}
  }

  function isTeacherAdmin() {
    try {
      var s1 = safeRead(window.sessionStorage, ADMIN_SESSION_KEY);
      if (s1 && s1.indexOf('{') === 0) {
        var o1 = JSON.parse(s1);
        if (o1 && (o1.email || o1.access_token || o1.user)) return true;
      }
      var s2 = safeRead(window.localStorage, SHARED_ADMIN_KEY);
      if (s2 && s2.indexOf('{') === 0) {
        var o2 = JSON.parse(s2);
        if (o2 && (o2.email || o2.access_token || o2.user)) return true;
      }
    } catch (e) {}
    return false;
  }

  function getStudentIdentity() {
    var em = safeRead(window.localStorage, STUDENT_EMAIL_KEY).trim();
    if (em && em.indexOf('@') > 0) return em;
    var ap = safeRead(window.localStorage, STUDENT_APPROVED_KEY).trim();
    if (ap && ap !== 'gate_off' && ap.indexOf('@') > 0) return ap;
    return '';
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (el.isContentEditable) return true;
    return !!(el.closest && el.closest('input, textarea, select, [contenteditable="true"]'));
  }

  /* =========================================================================
   * PART 1: CONTENT PROTECTION LEVEL 1 (CLEAN — NO WATERMARK)
   * ========================================================================= */
  function injectStyle() {
    if (document.getElementById('nhung-l1-style')) return;
    var st = document.createElement('style');
    st.id = 'nhung-l1-style';
    st.textContent = [
      'body.nhung-l1-active { -webkit-user-select:none; -moz-user-select:none; -ms-user-select:none; user-select:none; -webkit-touch-callout:none; }',
      'body.nhung-l1-active input, body.nhung-l1-active textarea, body.nhung-l1-active select, body.nhung-l1-active [contenteditable="true"] { -webkit-user-select:text !important; -moz-user-select:text !important; user-select:text !important; -webkit-touch-callout:default !important; }',
      'body.nhung-l1-active img, body.nhung-l1-active video { -webkit-user-drag:none; }',
      '@media print { body * { display:none !important; visibility:hidden !important; } body::before { content:"Tài liệu bản quyền Nhung nói tiếng Trung — Không hỗ trợ in ấn hoặc xuất PDF."; display:block !important; visibility:visible !important; padding:64px 24px; font-family:system-ui,-apple-system,sans-serif; font-size:20px; font-weight:700; color:#9f1239; text-align:center; } }',
      /* Remote Pen Overlay Canvas (Viewer only, never blocks clicks) */
      '#nhung-remote-draw { position:fixed; pointer-events:none !important; z-index:2147483625; display:none; }',
      /* Live Sync Floating Pill, Audio Unlock Pill & Modal */
      '#nhung-sync-pill { position:fixed; right:14px; bottom:56px; z-index:2147483642; display:inline-flex; align-items:center; gap:6px; padding:7px 13px; border-radius:999px; border:1.5px solid #fbcfe8; background:rgba(255,255,255,0.95); color:#9d174d; font-family:system-ui,-apple-system,sans-serif; font-size:12.5px; font-weight:800; box-shadow:0 6px 20px rgba(157,23,77,0.16); cursor:pointer; backdrop-filter:blur(8px); transition:transform .15s ease, box-shadow .15s ease; }',
      '#nhung-sync-pill:hover { transform:translateY(-1px); box-shadow:0 8px 24px rgba(157,23,77,0.22); }',
      '#nhung-sync-pill.is-host { background:linear-gradient(135deg,#db2777,#e11d48); color:#fff; border-color:#f43f5e; }',
      '#nhung-sync-pill.is-viewer { background:linear-gradient(135deg,#0d9488,#059669); color:#fff; border-color:#10b981; }',
      '#nhung-sync-pill .dot { width:8px; height:8px; border-radius:50%; background:#f43f5e; display:inline-block; }',
      '#nhung-sync-pill.is-host .dot { background:#fde047; animation:nhungPulse 1.2s infinite; }',
      '#nhung-sync-pill.is-viewer .dot { background:#bbf7d0; animation:nhungPulse 1.4s infinite; }',
      '@keyframes nhungPulse { 0%,100%{opacity:1;transform:scale(1);} 50%{opacity:.78;transform:scale(1.04);} }',
      '#nhung-sync-backdrop { position:fixed; inset:0; z-index:2147483645; background:rgba(15,23,42,0.42); backdrop-filter:blur(4px); display:none; align-items:center; justify-content:center; padding:16px; }',
      '#nhung-sync-backdrop.open { display:flex; }',
      '#nhung-sync-modal { width:100%; max-width:440px; background:#fff; border-radius:22px; border:2px solid #fbcfe8; box-shadow:0 20px 50px rgba(15,23,42,0.22); padding:20px 22px; font-family:system-ui,-apple-system,sans-serif; color:#1e293b; position:relative; }',
      '#nhung-sync-modal h3 { margin:0 0 4px; font-size:18px; color:#831843; display:flex; align-items:center; gap:8px; }',
      '#nhung-sync-modal .sub { margin:0 0 14px; font-size:13px; color:#64748b; line-height:1.45; }',
      '#nhung-sync-modal .close-x { position:absolute; top:14px; right:14px; border:none; background:#f1f5f9; color:#475569; width:30px; height:30px; border-radius:50%; font-size:16px; font-weight:700; cursor:pointer; }',
      '#nhung-sync-modal .tabs { display:flex; gap:8px; margin-bottom:14px; }',
      '#nhung-sync-modal .tab-btn { flex:1; border:1.5px solid #e2e8f0; background:#f8fafc; color:#475569; border-radius:12px; padding:9px 10px; font-weight:800; font-size:13px; cursor:pointer; }',
      '#nhung-sync-modal .tab-btn.active { border-color:#db2777; background:#fdf2f8; color:#be185d; }',
      '#nhung-sync-modal label { display:block; font-size:12.5px; font-weight:700; color:#334155; margin-bottom:6px; }',
      '#nhung-sync-modal input[type="text"] { width:100%; box-sizing:border-box; padding:10px 12px; border-radius:12px; border:1.5px solid #cbd5e1; font-size:15px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase; color:#0f172a; margin-bottom:12px; }',
      '#nhung-sync-modal .act-row { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; }',
      '#nhung-sync-modal .btn { flex:1; min-width:120px; border:none; border-radius:12px; padding:10px 14px; font-size:13.5px; font-weight:800; cursor:pointer; }',
      '#nhung-sync-modal .btn-pink { background:linear-gradient(135deg,#db2777,#e11d48); color:#fff; }',
      '#nhung-sync-modal .btn-teal { background:linear-gradient(135deg,#0d9488,#059669); color:#fff; }',
      '#nhung-sync-modal .btn-soft { background:#f1f5f9; color:#334155; }',
      '#nhung-sync-modal .btn-red { background:#fee2e2; color:#b91c1c; }',
      '#nhung-sync-modal .status-box { margin-top:12px; padding:10px 12px; border-radius:12px; background:#f8fafc; border:1px dashed #cbd5e1; font-size:12.5px; line-height:1.5; color:#334155; }',
      '#nhung-sync-toast { position:fixed; left:50%; bottom:64px; transform:translateX(-50%); z-index:2147483646; background:rgba(15,23,42,0.9); color:#fff; padding:8px 16px; border-radius:999px; font-family:system-ui,-apple-system,sans-serif; font-size:13px; font-weight:700; display:none; pointer-events:none; box-shadow:0 8px 24px rgba(0,0,0,0.22); max-width:88vw; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }',
      '@media (max-width:640px) { #nhung-sync-pill { right:10px; bottom:52px; padding:6px 10px; font-size:11.5px; }  }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function hardenMediaNode(node) {
    if (!node || node.nodeType !== 1) return;
    var tag = (node.tagName || '').toUpperCase();
    if (tag === 'VIDEO' || tag === 'AUDIO') {
      var cur = node.getAttribute('controlsList') || '';
      if (cur.indexOf('nodownload') === -1) node.setAttribute('controlsList', (cur ? cur + ' ' : '') + 'nodownload');
      if (tag === 'VIDEO') { node.setAttribute('disablePictureInPicture', ''); node.setAttribute('playsinline', ''); }
    }
    if (node.querySelectorAll) {
      var list = node.querySelectorAll('video, audio');
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        var c = m.getAttribute('controlsList') || '';
        if (c.indexOf('nodownload') === -1) m.setAttribute('controlsList', (c ? c + ' ' : '') + 'nodownload');
        if (m.tagName === 'VIDEO') m.setAttribute('disablePictureInPicture', '');
      }
    }
  }

  function attachGuards() {
    document.addEventListener('contextmenu', function (e) {
      if (isTeacherAdmin() && (!e.target || !e.target.closest || !e.target.closest('video, audio'))) return;
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    }, true);
    document.addEventListener('dragstart', function (e) {
      if (isEditableTarget(e.target)) return;
      var tag = (e.target && e.target.tagName || '').toUpperCase();
      if (tag === 'IMG' || tag === 'VIDEO' || tag === 'AUDIO' || tag === 'SVG') e.preventDefault();
    }, true);
    document.addEventListener('copy', function (e) {
      if (isTeacherAdmin() || isEditableTarget(e.target)) return;
      e.preventDefault();
    }, true);
    document.addEventListener('cut', function (e) {
      if (isTeacherAdmin() || isEditableTarget(e.target)) return;
      e.preventDefault();
    }, true);
    document.addEventListener('keydown', function (e) {
      var key = (e.key || '').toLowerCase();
      var mod = e.ctrlKey || e.metaKey;
      if (mod && (key === 's' || key === 'p')) {
        if (!isTeacherAdmin()) { e.preventDefault(); e.stopPropagation(); }
        return;
      }
      if (isTeacherAdmin()) return;
      if (mod && key === 'u') { e.preventDefault(); return; }
      if (e.key === 'F12' || (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))) e.preventDefault();
    }, true);
  }

  /* =========================================================================
   * PART 2: LIVE PRESENTATION SYNC (SLIDES + AUDIO + PEN DRAWING)
   * ========================================================================= */
  var syncRole = ''; // '' | 'host' | 'viewer'
  var syncRoom = '';
  var syncPaused = false;
  var syncViewers = 0;
  var sbClient = null;
  var sbChannel = null;
  var lastBroadcastSig = '';
  var applyingRemote = false;
  var applyingRemoteAudio = false;
  var applyingRemoteUi = false;
  var suppressLocalSpeech = false;
  var activeHostStrokeModal = null; // { word, ch } for late-join sync
  var lastAudioLockToastTs = 0;

  function notifyStudentAudioLocked() {
    var now = Date.now();
    if (now - lastAudioLockToastTs < 2400) return;
    lastAudioLockToastTs = now;
    showSyncToast('🔇 Âm thanh đang do giáo viên điều khiển để tránh chõi tiếng!');
  }

  function isStudentAudioLocked() {
    return syncRole === 'viewer' && !applyingRemoteAudio && !applyingRemoteDom;
  }
  var modalTab = 'host';

  // Forced ALWAYS-ON classroom audio (no manual on/off toggle)
  var viewerAudioUnlocked = true;
  var pendingAudioPayload = null;

  // Pen drawing state
  var hostPenColor = '#e11d48';
  var hostPenWidth = 3.2;
  var hostIsEraser = false;
  var hostStrokesBySlide = {}; // slideIndex -> [ { id, color, width, erase, pts: [[nx,ny],...] } ]
  var viewerStrokesBySlide = {}; // slideIndex -> [ ... ]
  var activeHostStroke = null;
  var hostChunkQueue = [];
  var hostChunkTimer = null;

  function markViewerAudioUnlocked() {
    viewerAudioUnlocked = true;
    if (pendingAudioPayload && syncRole === 'viewer' && !syncPaused) {
      var p = pendingAudioPayload;
      pendingAudioPayload = null;
      applyRemoteAudio(p);
    }
  }

  function showAudioUnlockButton(payload) {
    // No manual toggle button: silently queue for instant replay on first tap if browser blocked autoplay
    pendingAudioPayload = payload;
  }

  function normalizeRelPage(rel) {
    if (!rel) return 'index.html';
    var clean = String(rel).replace(/^\.?\/+/, '');
    if (!clean || clean.slice(-1) === '/' || clean.toLowerCase().indexOf('.html') === -1) return 'index.html';
    return clean;
  }

  function getAppRelPage() {
    var path = (window.location && window.location.pathname) || '';
    var idx = path.lastIndexOf('/app/');
    if (idx >= 0) {
      return normalizeRelPage(path.slice(idx + 5));
    }
    var segs = path.split('/').filter(Boolean);
    if (segs.length >= 2 && segs[segs.length - 2] === 'b2') {
      return normalizeRelPage('b2/' + segs[segs.length - 1]);
    }
    var last = segs[segs.length - 1] || '';
    return normalizeRelPage(last);
  }

  function getAppBasePrefix() {
    var rel = getAppRelPage();
    return rel.indexOf('/') >= 0 ? '../' : './';
  }

  function getCurrentSlideIndex() {
    var el = document.getElementById('slideCounter') || document.getElementById('slide-counter');
    if (el && el.textContent) {
      var m = el.textContent.match(/(\d+)\s*\//);
      if (m) return Math.max(0, parseInt(m[1], 10) - 1);
    }
    return 0;
  }

  function getCurrentView() {
    var hs = document.getElementById('homeShell');
    var as = document.getElementById('appShell');
    if (hs && as) {
      if (as.classList.contains('show')) return 'lesson';
      return 'home';
    }
    return 'page';
  }

  function getCurrentLessonId() {
    try {
      if (getCurrentView() === 'home') return '';
      if (window.__NHUNG_CURRENT_LESSON_ID__) return String(window.__NHUNG_CURRENT_LESSON_ID__);
      var h = (window.location && window.location.hash) || '';
      var m = h.match(/#lesson=([^&]+)/);
      if (m && m[1]) return decodeURIComponent(m[1]);
      if (window.LESSON && window.LESSON.id) return String(window.LESSON.id);
    } catch (e) {}
    return '';
  }

  function getOpenBooksList() {
    var out = [];
    try {
      var nodes = document.querySelectorAll('.book-section.is-open[data-book-id]');
      for (var i = 0; i < nodes.length; i++) {
        var bid = nodes[i].getAttribute('data-book-id');
        if (bid) out.push(bid);
      }
    } catch (e) {}
    return out;
  }

  function resolveInternalRelPage(href) {
    if (!href) return '';
    try {
      var u = new URL(href, window.location.href);
      if (u.origin !== window.location.origin) return '';
      var path = u.pathname || '';
      var idx = path.lastIndexOf('/app/');
      if (idx >= 0) return normalizeRelPage(path.slice(idx + 5));
      var segs = path.split('/').filter(Boolean);
      if (segs.length >= 2 && segs[segs.length - 2] === 'b2') return normalizeRelPage('b2/' + segs[segs.length - 1]);
      return normalizeRelPage(segs[segs.length - 1] || '');
    } catch (e) {
      return '';
    }
  }

  function capturePresentationState() {
    var b = document.body;
    var hidePy = !!(b && (b.classList.contains('hide-pinyin') || b.classList.contains('hide-py')));
    var hideVi = !!(b && b.classList.contains('hide-vi'));
    var view = getCurrentView();
    return {
      page: getAppRelPage(),
      view: view,
      lessonId: getCurrentLessonId(),
      slideIndex: view === 'home' ? 0 : getCurrentSlideIndex(),
      openBooks: view === 'home' ? getOpenBooksList() : null,
      hidePy: hidePy,
      hideVi: hideVi,
      ts: Date.now()
    };
  }

  function showSyncToast(msg) {
    var t = document.getElementById('nhung-sync-toast');
    if (!t) return;
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function () { t.style.display = 'none'; }, 2800);
  }

  function loadSupabaseConfig() {
    if (window.SUPABASE_CFG && window.SUPABASE_CFG.supabaseUrl && window.SUPABASE_CFG.supabaseAnonKey) {
      return Promise.resolve({
        url: window.SUPABASE_CFG.supabaseUrl,
        key: window.SUPABASE_CFG.supabaseAnonKey
      });
    }
    var cfgUrl = getAppBasePrefix() + 'content/supabase-config.json?v=' + Date.now();
    return fetch(cfgUrl).then(function (r) {
      if (!r.ok) throw new Error('Không tìm thấy supabase-config.json');
      return r.json();
    }).then(function (cfg) {
      var u = (cfg.supabaseUrl || '').trim().replace(/\/+$/, '');
      var k = (cfg.supabaseAnonKey || cfg.publishableKey || cfg.anonKey || '').trim();
      if (!u || !k) throw new Error('Thiếu cấu hình Supabase');
      return { url: u, key: k };
    });
  }

  function loadSupabaseLib() {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      return Promise.resolve(window.supabase);
    }
    return new Promise(function (resolve, reject) {
      var existing = document.getElementById('nhung-sb-cdn');
      if (existing) {
        existing.addEventListener('load', function () { resolve(window.supabase); });
        existing.addEventListener('error', function () { reject(new Error('Không tải được thư viện Supabase Realtime')); });
        return;
      }
      var sc = document.createElement('script');
      sc.id = 'nhung-sb-cdn';
      sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
      sc.async = true;
      sc.onload = function () {
        if (window.supabase && typeof window.supabase.createClient === 'function') resolve(window.supabase);
        else reject(new Error('Supabase SDK không khả dụng'));
      };
      sc.onerror = function () { reject(new Error('Không tải được Supabase Realtime từ mạng')); };
      (document.head || document.documentElement).appendChild(sc);
    });
  }

  /* ---- PART 2A: REMOTE PEN DRAWING OVERLAY (VIEWER) & CAPTURE (HOST) ---- */
  function getTargetDrawCanvas() {
    return document.getElementById('drawCanvas') || document.getElementById('penCanvas') || null;
  }

  function ensureRemoteCanvas() {
    if (!document.body) return null;
    var c = document.getElementById('nhung-remote-draw');
    if (!c) {
      c = document.createElement('canvas');
      c.id = 'nhung-remote-draw';
      document.body.appendChild(c);
    }
    return c;
  }

  function layoutRemoteCanvas() {
    var c = ensureRemoteCanvas();
    if (!c) return null;
    var target = getTargetDrawCanvas();
    var left = 0, top = 0, width = window.innerWidth || 1200, height = window.innerHeight || 700;
    if (target && target.getBoundingClientRect) {
      var r = target.getBoundingClientRect();
      if (r && r.width > 80 && r.height > 80) {
        left = r.left; top = r.top; width = r.width; height = r.height;
      }
    }
    c.style.left = left + 'px';
    c.style.top = top + 'px';
    c.style.width = width + 'px';
    c.style.height = height + 'px';
    var dpr = window.devicePixelRatio || 1;
    var pw = Math.max(1, Math.round(width * dpr));
    var ph = Math.max(1, Math.round(height * dpr));
    if (c.width !== pw || c.height !== ph) {
      c.width = pw;
      c.height = ph;
    }
    return { canvas: c, width: width, height: height, dpr: dpr };
  }

  function renderViewerStrokes(slideIdx) {
    var idx = (typeof slideIdx === 'number') ? slideIdx : getCurrentSlideIndex();
    var strokes = viewerStrokesBySlide[idx] || [];
    var c = ensureRemoteCanvas();
    if (!c) return;
    if (syncRole !== 'viewer' || syncPaused || strokes.length === 0) {
      c.style.display = 'none';
      return;
    }
    c.style.display = 'block';
    var info = layoutRemoteCanvas();
    if (!info) return;
    var ctx = info.canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    if (ctx.setTransform) ctx.setTransform(info.dpr, 0, 0, info.dpr, 0, 0);
    ctx.clearRect(0, 0, info.width, info.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (var i = 0; i < strokes.length; i++) {
      var s = strokes[i];
      if (!s || !s.pts || s.pts.length === 0) continue;
      ctx.save();
      if (s.erase) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = (s.width || 18);
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = s.color || '#e11d48';
        ctx.lineWidth = s.width || 3.2;
      }
      ctx.beginPath();
      var p0 = s.pts[0];
      ctx.moveTo(p0[0] * info.width, p0[1] * info.height);
      if (s.pts.length === 1) {
        ctx.lineTo(p0[0] * info.width + 0.5, p0[1] * info.height + 0.5);
      } else {
        for (var j = 1; j < s.pts.length; j++) {
          ctx.lineTo(s.pts[j][0] * info.width, s.pts[j][1] * info.height);
        }
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function applyRemoteDraw(payload) {
    if (!payload || syncRole !== 'viewer' || syncPaused) return;
    var idx = (typeof payload.slideIndex === 'number') ? payload.slideIndex : getCurrentSlideIndex();
    if (!viewerStrokesBySlide[idx]) viewerStrokesBySlide[idx] = [];
    var list = viewerStrokesBySlide[idx];

    if (payload.kind === 'clear') {
      viewerStrokesBySlide[idx] = [];
      renderViewerStrokes(idx);
      return;
    }
    if (payload.kind === 'undo') {
      list.pop();
      renderViewerStrokes(idx);
      return;
    }
    if (payload.kind === 'full_strokes') {
      viewerStrokesBySlide[idx] = Array.isArray(payload.strokes) ? payload.strokes : [];
      renderViewerStrokes(idx);
      return;
    }
    if (payload.kind === 'stroke_chunk' && payload.strokeId && Array.isArray(payload.pts)) {
      var existing = null;
      for (var i = list.length - 1; i >= 0; i--) {
        if (list[i].id === payload.strokeId) { existing = list[i]; break; }
      }
      if (!existing) {
        existing = {
          id: payload.strokeId,
          color: payload.color || '#e11d48',
          width: payload.width || 3.2,
          erase: !!payload.erase,
          pts: []
        };
        list.push(existing);
      }
      for (var k = 0; k < payload.pts.length; k++) {
        existing.pts.push(payload.pts[k]);
      }
      if (idx === getCurrentSlideIndex()) renderViewerStrokes(idx);
    }
  }

  function sendDrawBroadcast(payload) {
    if (syncRole !== 'host' || !sbChannel) return;
    sbChannel.send({ type: 'broadcast', event: 'sync_draw', payload: payload });
  }

  function flushHostDrawQueue() {
    if (hostChunkTimer) { clearTimeout(hostChunkTimer); hostChunkTimer = null; }
    if (!activeHostStroke || hostChunkQueue.length === 0) return;
    var ptsToSend = hostChunkQueue.slice();
    hostChunkQueue = [];
    sendDrawBroadcast({
      kind: 'stroke_chunk',
      slideIndex: activeHostStroke.slideIndex,
      strokeId: activeHostStroke.id,
      color: activeHostStroke.color,
      width: activeHostStroke.width,
      erase: activeHostStroke.erase,
      pts: ptsToSend
    });
  }

  function broadcastFullStrokesForCurrentSlide() {
    if (syncRole !== 'host' || !sbChannel) return;
    var idx = getCurrentSlideIndex();
    var list = hostStrokesBySlide[idx] || [];
    if (list.length > 0) {
      sendDrawBroadcast({ kind: 'full_strokes', slideIndex: idx, strokes: list });
    }
  }

  function detectActivePenStyle() {
    try {
      var actDot = document.querySelector('.pen-dot.active, .c-dot.active, [data-color].active');
      if (actDot) {
        var bg = (actDot.style && actDot.style.background) || (actDot.style && actDot.style.backgroundColor) || actDot.getAttribute('data-color');
        if (bg) hostPenColor = bg;
      }
      var erBtn = document.getElementById('btn-eraser') || document.getElementById('btnEraser');
      if (erBtn && erBtn.classList) {
        hostIsEraser = erBtn.classList.contains('active') || erBtn.classList.contains('on');
      }
    } catch (e) {}
  }

  function hookHostDrawing() {
    // Wrap color/eraser/undo/clear helpers
    if (typeof window.setPenColor === 'function' && !window.setPenColor.__nhungSyncWrapped) {
      var origCol = window.setPenColor;
      var wCol = function (c) {
        if (typeof c === 'string' && c) { hostPenColor = c; hostIsEraser = false; }
        return origCol.apply(this, arguments);
      };
      wCol.__nhungSyncWrapped = true;
      window.setPenColor = wCol;
    }
    if (typeof window.toggleEraser === 'function' && !window.toggleEraser.__nhungSyncWrapped) {
      var origEr = window.toggleEraser;
      var wEr = function () {
        var r = origEr.apply(this, arguments);
        hostIsEraser = !hostIsEraser;
        detectActivePenStyle();
        return r;
      };
      wEr.__nhungSyncWrapped = true;
      window.toggleEraser = wEr;
    }
    if (typeof window.undoStroke === 'function' && !window.undoStroke.__nhungSyncWrapped) {
      var origUndo = window.undoStroke;
      var wUndo = function () {
        var r = origUndo.apply(this, arguments);
        var idx = getCurrentSlideIndex();
        if (hostStrokesBySlide[idx]) hostStrokesBySlide[idx].pop();
        sendDrawBroadcast({ kind: 'undo', slideIndex: idx });
        return r;
      };
      wUndo.__nhungSyncWrapped = true;
      window.undoStroke = wUndo;
    }
    ['clearCanvas', 'clearPen'].forEach(function (fnName) {
      if (typeof window[fnName] === 'function' && !window[fnName].__nhungSyncWrapped) {
        var origClr = window[fnName];
        var wClr = function () {
          var r = origClr.apply(this, arguments);
          var idx = getCurrentSlideIndex();
          hostStrokesBySlide[idx] = [];
          sendDrawBroadcast({ kind: 'clear', slideIndex: idx });
          return r;
        };
        wClr.__nhungSyncWrapped = true;
        window[fnName] = wClr;
      }
    });

    // Capture live strokes directly on #drawCanvas / #penCanvas
    function getNormPt(canvas, clientX, clientY) {
      var r = canvas.getBoundingClientRect();
      if (!r || r.width < 10 || r.height < 10) return null;
      return [
        Math.round(((clientX - r.left) / r.width) * 10000) / 10000,
        Math.round(((clientY - r.top) / r.height) * 10000) / 10000
      ];
    }

    function isCanvasDrawEvent(e) {
      if (syncRole !== 'host' || !sbChannel) return null;
      var t = e.target;
      if (!t || (t.id !== 'drawCanvas' && t.id !== 'penCanvas')) return null;
      return t;
    }

    function startStroke(canvas, clientX, clientY) {
      detectActivePenStyle();
      var pt = getNormPt(canvas, clientX, clientY);
      if (!pt) return;
      var idx = getCurrentSlideIndex();
      var s = {
        id: 's' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        slideIndex: idx,
        color: hostPenColor,
        width: hostIsEraser ? 22 : hostPenWidth,
        erase: hostIsEraser,
        pts: [pt]
      };
      if (!hostStrokesBySlide[idx]) hostStrokesBySlide[idx] = [];
      hostStrokesBySlide[idx].push(s);
      activeHostStroke = s;
      hostChunkQueue = [pt];
      if (!hostChunkTimer) hostChunkTimer = setTimeout(flushHostDrawQueue, 50);
    }

    function moveStroke(canvas, clientX, clientY) {
      if (!activeHostStroke) return;
      var pt = getNormPt(canvas, clientX, clientY);
      if (!pt) return;
      var last = activeHostStroke.pts[activeHostStroke.pts.length - 1];
      if (last && Math.abs(last[0] - pt[0]) < 0.0012 && Math.abs(last[1] - pt[1]) < 0.0012) return;
      activeHostStroke.pts.push(pt);
      hostChunkQueue.push(pt);
      if (!hostChunkTimer) hostChunkTimer = setTimeout(flushHostDrawQueue, 55);
    }

    function endStroke() {
      if (!activeHostStroke) return;
      flushHostDrawQueue();
      activeHostStroke = null;
    }

    document.addEventListener('pointerdown', function (e) {
      var c = isCanvasDrawEvent(e);
      if (c) startStroke(c, e.clientX, e.clientY);
    }, true);
    document.addEventListener('pointermove', function (e) {
      if (!activeHostStroke) return;
      var c = getTargetDrawCanvas();
      if (c) moveStroke(c, e.clientX, e.clientY);
    }, true);
    document.addEventListener('pointerup', endStroke, true);
    document.addEventListener('pointercancel', endStroke, true);

    // Fallback for legacy mouse/touch listeners if pointer events aren't active
    document.addEventListener('mousedown', function (e) {
      if (activeHostStroke) return;
      var c = isCanvasDrawEvent(e);
      if (c) startStroke(c, e.clientX, e.clientY);
    }, true);
    document.addEventListener('mousemove', function (e) {
      if (!activeHostStroke) return;
      var c = getTargetDrawCanvas();
      if (c) moveStroke(c, e.clientX, e.clientY);
    }, true);
    document.addEventListener('mouseup', endStroke, true);
  }

  /* ---- PART 2B: LIVE AUDIO SYNC (MP3 TRACKS + zh-TW TTS) ---- */
  var lastViewerAudioKey = '';
  var lastViewerAudioTs = 0;
  var lastHostAudioSendTs = 0;

  function shouldSkipViewerAudio(kind, key) {
    if (syncRole !== 'viewer') return false;
    var sig = kind + ':' + String(key || '').trim();
    var now = Date.now();
    if (sig && sig === lastViewerAudioKey && (now - lastViewerAudioTs) < 1200) {
      return true;
    }
    lastViewerAudioKey = sig;
    lastViewerAudioTs = now;
    return false;
  }

  function stopPriorViewerStreams() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
    try {
      if (viewerRawAudioEl && !viewerRawAudioEl.paused) viewerRawAudioEl.pause();
    } catch (e) {}
  }

  function sendAudioBroadcast(payload) {
    if (syncRole !== 'host' || !sbChannel || applyingRemoteAudio) return;
    lastHostAudioSendTs = Date.now();
    sbChannel.send({ type: 'broadcast', event: 'sync_audio', payload: payload });
  }

  function applyRemoteAudio(payload) {
    if (!payload || syncRole !== 'viewer' || syncPaused) return;
    applyingRemoteAudio = true;
    try {
      if (payload.kind === 'tts' && payload.text) {
        if (shouldSkipViewerAudio('tts', payload.text)) return;
        stopPriorViewerStreams();
        var label = String(payload.text).slice(0, 26);
        showSyncToast('🔊 GV đang phát: ' + label);
        if (typeof window.speakZh === 'function') {
          window.speakZh(payload.text);
        } else if (typeof window.speakText === 'function') {
          window.speakText(payload.text, payload.rate || 0.92);
        } else if (typeof window.speak === 'function') {
          window.speak(payload.text, label);
        } else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(payload.text);
          u.lang = payload.lang || 'zh-TW';
          u.rate = payload.rate || 0.92;
          window.speechSynthesis.speak(u);
        }
        return;
      }

      if (payload.kind === 'raw_audio' && payload.relSrc) {
        if (shouldSkipViewerAudio('raw', payload.relSrc)) return;
        stopPriorViewerStreams();
        try {
          if (!viewerRawAudioEl) viewerRawAudioEl = new Audio();
          viewerRawAudioEl.pause();
          viewerRawAudioEl.src = getAppBasePrefix() + payload.relSrc;
          viewerRawAudioEl.playbackRate = payload.rate || 1;
          var rp = viewerRawAudioEl.play();
          if (rp && typeof rp.catch === 'function') {
            rp.catch(function () { pendingAudioPayload = payload; });
          }
        } catch (e) {}
        return;
      }

      if (payload.kind === 'track' && payload.code) {
        var ga = document.getElementById('globalAudio');
        if (payload.paused) {
          if (ga && !ga.paused) ga.pause();
          showSyncToast('⏸ GV đã tạm dừng file nghe ' + payload.code);
          return;
        }
        if (!viewerAudioUnlocked) {
          showAudioUnlockButton(payload);
          showSyncToast('🎧 GV đang phát file nghe ' + payload.code + ' — Bấm "Bật âm thanh"');
          return;
        }
        if (typeof window.playTrack === 'function') {
          // Only trigger playTrack if not already playing this exact code
          var needPlay = !ga || ga.paused || (ga.src && ga.src.indexOf(payload.code) === -1);
          if (needPlay) {
            try {
              var maybeP = window.playTrack(payload.code);
              if (maybeP && typeof maybeP.catch === 'function') {
                maybeP.catch(function () { showAudioUnlockButton(payload); });
              }
            } catch (e) {}
          }
          setTimeout(function () {
            var a2 = document.getElementById('globalAudio');
            if (a2) {
              if (typeof payload.playbackRate === 'number' && payload.playbackRate > 0) a2.playbackRate = payload.playbackRate;
              if (typeof payload.currentTime === 'number' && Math.abs((a2.currentTime || 0) - payload.currentTime) > 1.2) {
                try { a2.currentTime = payload.currentTime; } catch (e) {}
              }
              if (a2.paused) {
                var p = a2.play && a2.play();
                if (p && typeof p.catch === 'function') p.catch(function () { showAudioUnlockButton(payload); });
              }
            }
          }, 120);
          showSyncToast('🎧 GV đang phát file nghe ' + payload.code);
        }
        return;
      }

      if (payload.kind === 'seek' && typeof payload.val !== 'undefined') {
        if (typeof window.seekAudio === 'function') {
          window.seekAudio(payload.val);
        } else {
          var a3 = document.getElementById('globalAudio');
          if (a3 && typeof payload.currentTime === 'number') {
            try { a3.currentTime = payload.currentTime; } catch (e) {}
          }
        }
        return;
      }

      if (payload.kind === 'video') {
        var vids = document.querySelectorAll('video');
        var v = vids[payload.index || 0];
        if (!v) return;
        if (typeof payload.currentTime === 'number' && Math.abs((v.currentTime || 0) - payload.currentTime) > 0.8) {
          try { v.currentTime = payload.currentTime; } catch (e) {}
        }
        if (payload.paused) {
          if (!v.paused) v.pause();
        } else {
          if (!viewerAudioUnlocked) {
            showAudioUnlockButton(payload);
            showSyncToast('🎬 GV đang phát video — Bấm "Bật âm thanh" để xem cùng');
            return;
          }
          var vp = v.play && v.play();
          if (vp && typeof vp.catch === 'function') vp.catch(function () { showAudioUnlockButton(payload); });
        }
      }
    } finally {
      setTimeout(function () { applyingRemoteAudio = false; }, 160);
    }
  }

  function hookHostAudio() {
    // 1. TTS wrappers: speakZh (Book 2/Radicals/Pronunciation/Writing), speakText (Book 1), speak (Số đếm), speakDialogueLine, playAllDialogue
    if (typeof window.speakZh === 'function' && !window.speakZh.__nhungSyncWrapped) {
      var origZh = window.speakZh;
      var wZh = function (text) {
        if (suppressLocalSpeech) return;
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        if (syncRole === 'viewer' && applyingRemoteDom && !applyingRemoteAudio && text && shouldSkipViewerAudio('tts', text)) return;
        if (syncRole === 'host' && !applyingRemoteAudio && text) {
          var tzh = String(text).trim();
          var nowZh = Date.now();
          if (tzh && (tzh !== lastTtsBroadcastSig || (nowZh - lastTtsBroadcastTs) > 400)) {
            lastTtsBroadcastSig = tzh;
            lastTtsBroadcastTs = nowZh;
            sendAudioBroadcast({ kind: 'tts', text: tzh, rate: 0.92, ts: nowZh });
          }
        }
        return origZh.apply(this, arguments);
      };
      wZh.__nhungSyncWrapped = true;
      window.speakZh = wZh;
    }
    if (typeof window.speakText === 'function' && !window.speakText.__nhungSyncWrapped) {
      var origTxt = window.speakText;
      var wTxt = function (text, rate) {
        if (suppressLocalSpeech) return;
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        if (syncRole === 'viewer' && applyingRemoteDom && !applyingRemoteAudio && text && shouldSkipViewerAudio('tts', text)) return;
        if (syncRole === 'host' && !applyingRemoteAudio && text) {
          var ttx = String(text).trim();
          var nowTx = Date.now();
          if (ttx && (ttx !== lastTtsBroadcastSig || (nowTx - lastTtsBroadcastTs) > 400)) {
            lastTtsBroadcastSig = ttx;
            lastTtsBroadcastTs = nowTx;
            sendAudioBroadcast({ kind: 'tts', text: ttx, rate: rate || 0.92, ts: nowTx });
          }
        }
        return origTxt.apply(this, arguments);
      };
      wTxt.__nhungSyncWrapped = true;
      window.speakText = wTxt;
    }
    if (typeof window.speak === 'function' && !window.speak.__nhungSyncWrapped) {
      var origSpk = window.speak;
      var wSpk = function (text) {
        if (suppressLocalSpeech) return;
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        if (syncRole === 'viewer' && applyingRemoteDom && !applyingRemoteAudio && text && shouldSkipViewerAudio('tts', text)) return;
        if (syncRole === 'host' && !applyingRemoteAudio && text) {
          var tsp = String(text).trim();
          var nowSp = Date.now();
          if (tsp && (tsp !== lastTtsBroadcastSig || (nowSp - lastTtsBroadcastTs) > 400)) {
            lastTtsBroadcastSig = tsp;
            lastTtsBroadcastTs = nowSp;
            sendAudioBroadcast({ kind: 'tts', text: tsp, rate: 0.92, ts: nowSp });
          }
        }
        return origSpk.apply(this, arguments);
      };
      wSpk.__nhungSyncWrapped = true;
      window.speak = wSpk;
    }
    if (typeof window.speakDialogueLine === 'function' && !window.speakDialogueLine.__nhungSyncWrapped) {
      var origDl = window.speakDialogueLine;
      var wDl = function () {
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        return origDl.apply(this, arguments);
      };
      wDl.__nhungSyncWrapped = true;
      window.speakDialogueLine = wDl;
    }
    if (typeof window.playAllDialogue === 'function' && !window.playAllDialogue.__nhungSyncWrapped) {
      var origAll = window.playAllDialogue;
      var wAll = function () {
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        return origAll.apply(this, arguments);
      };
      wAll.__nhungSyncWrapped = true;
      window.playAllDialogue = wAll;
    }

    // 2. MP3 track wrappers: playTrack(code), seekAudio(val), skipAudio(sec)
    if (typeof window.playTrack === 'function' && !window.playTrack.__nhungSyncWrapped) {
      var origTrk = window.playTrack;
      var wTrk = function (code) {
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        var r = origTrk.apply(this, arguments);
        if (syncRole === 'host') {
          setTimeout(function () {
            var ga = document.getElementById('globalAudio');
            sendAudioBroadcast({
              kind: 'track',
              code: String(code || ''),
              paused: ga ? !!ga.paused : false,
              currentTime: ga ? (ga.currentTime || 0) : 0,
              playbackRate: ga ? (ga.playbackRate || 1) : 1,
              ts: Date.now()
            });
          }, 45);
        }
        return r;
      };
      wTrk.__nhungSyncWrapped = true;
      window.playTrack = wTrk;
    }
    if (typeof window.seekAudio === 'function' && !window.seekAudio.__nhungSyncWrapped) {
      var origSeek = window.seekAudio;
      var wSeek = function (val) {
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        var r = origSeek.apply(this, arguments);
        if (syncRole === 'host') {
          var ga = document.getElementById('globalAudio');
          sendAudioBroadcast({
            kind: 'seek',
            val: val,
            currentTime: ga ? (ga.currentTime || 0) : 0,
            ts: Date.now()
          });
        }
        return r;
      };
      wSeek.__nhungSyncWrapped = true;
      window.seekAudio = wSeek;
    }
    if (typeof window.skipAudio === 'function' && !window.skipAudio.__nhungSyncWrapped) {
      var origSkip = window.skipAudio;
      var wSkip = function () {
        if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
        return origSkip.apply(this, arguments);
      };
      wSkip.__nhungSyncWrapped = true;
      window.skipAudio = wSkip;
    }

    // 3. Student DOM & native <audio>/<video> local play guard (allows browsing/scrolling freely, blocks audio clash)
    document.addEventListener('click', function (e) {
      if (!isStudentAudioLocked()) return;
      var t = e.target && e.target.closest ? e.target.closest('button, a, [onclick], kw, audio') : null;
      if (!t) return;
      // Never block our own sync pill, audio unlock pill, or modal
      if (t.id === 'nhung-sync-pill' || t.id === 'nhung-audio-unlock' || (t.closest && t.closest('#nhung-sync-backdrop'))) return;
      var oc = (t.getAttribute && t.getAttribute('onclick')) || '';
      var isAudioTrigger = (
        t.tagName === 'KW' ||
        t.tagName === 'AUDIO' ||
        /speakZh|speakText|speakDialogueLine|playAllDialogue|playTrack|seekAudio|skipAudio|speechSynthesis|\bspeak\s*\(/i.test(oc) ||
        (t.classList && (t.classList.contains('ab-play') || t.classList.contains('audio-play-btn') || t.classList.contains('ab-skip')))
      );
      if (isAudioTrigger) {
        e.preventDefault();
        e.stopPropagation();
        notifyStudentAudioLocked();
      }
    }, true);

    document.addEventListener('play', function (e) {
      var m = e.target;
      if (!m || (m.tagName !== 'AUDIO' && m.tagName !== 'VIDEO')) return;
      if (isStudentAudioLocked()) {
        try { m.pause(); } catch (err) {}
        notifyStudentAudioLocked();
        return;
      }
      if (syncRole === 'host' && m.tagName === 'VIDEO') {
        var vids = Array.prototype.slice.call(document.querySelectorAll('video'));
        sendAudioBroadcast({ kind: 'video', index: Math.max(0, vids.indexOf(m)), paused: false, currentTime: m.currentTime || 0, ts: Date.now() });
      }
    }, true);
    document.addEventListener('pause', function (e) {
      var m = e.target;
      if (syncRole === 'host' && m && m.tagName === 'VIDEO') {
        var vids = Array.prototype.slice.call(document.querySelectorAll('video'));
        sendAudioBroadcast({ kind: 'video', index: Math.max(0, vids.indexOf(m)), paused: true, currentTime: m.currentTime || 0, ts: Date.now() });
      }
    }, true);
    document.addEventListener('seeked', function (e) {
      var m = e.target;
      if (syncRole === 'host' && m && m.tagName === 'VIDEO') {
        var vids = Array.prototype.slice.call(document.querySelectorAll('video'));
        sendAudioBroadcast({ kind: 'video', index: Math.max(0, vids.indexOf(m)), paused: !!m.paused, currentTime: m.currentTime || 0, ts: Date.now() });
      }
    }, true);
  }

  /* ---- PART 2B-PLUS: LIVE POPUP (NÉT ĐỘNG) & QUIZ / EXERCISE SYNC ---- */
  function sendUiBroadcast(payload) {
    if (syncRole !== 'host' || !sbChannel || applyingRemoteUi) return;
    markSemanticSync();
    sbChannel.send({ type: 'broadcast', event: 'sync_ui', payload: payload });
  }

  function applyRevealAnswerOnViewer(slideIdx) {
    // Mirrors Book 1 revealCurrentExerciseAnswer() on student screen (bypasses isAdminActive check safely)
    try {
      var L = window.LESSON;
      if (!L || !Array.isArray(L.slides)) return;
      var s = L.slides[typeof slideIdx === 'number' ? slideIdx : getCurrentSlideIndex()];
      if (!s) return;
      if (s.type === 'mcq' && Array.isArray(s.options)) {
        for (var i = 0; i < s.options.length; i++) {
          var b = document.getElementById('mcq-opt-' + i);
          if (b) {
            b.classList.remove('correct', 'wrong');
            if (i === s.answer) b.classList.add('correct');
          }
        }
        var fb = document.getElementById('mcqFeedback');
        if (fb && s.options[s.answer]) {
          fb.className = 'feedback-box show ok';
          fb.innerHTML = '👑 Đáp án đúng: <strong>' + String.fromCharCode(65 + s.answer) + '. ' + s.options[s.answer].zh + '</strong> — ' + (s.explain || '');
        }
      } else if (s.type === 'fill' && Array.isArray(s.items)) {
        for (var j = 0; j < s.items.length; j++) {
          var it = s.items[j];
          var slot = document.getElementById('fill-slot-' + j);
          if (slot) slot.textContent = it.answer;
          var ffb = document.getElementById('fill-fb-' + j);
          if (ffb) {
            ffb.className = 'feedback-box show ok';
            ffb.innerHTML = '👑 Đáp án: <strong>' + it.answer + '</strong>';
          }
        }
      } else if (s.type === 'match' && Array.isArray(s.pairs)) {
        for (var k = 0; k < s.pairs.length; k++) {
          var ml = document.getElementById('ml-' + k);
          var mr = document.getElementById('mr-' + k);
          if (ml) ml.classList.add('matched');
          if (mr) mr.classList.add('matched');
        }
        var sc = document.getElementById('matchScore');
        if (sc) sc.textContent = '👑 Đáp án: ' + s.pairs.map(function (p) { return p.zh + ' = ' + p.vi; }).join(' • ');
      } else if (s.type === 'order') {
        var ofb = document.getElementById('orderFeedback');
        if (ofb) {
          ofb.className = 'feedback-box show ok';
          ofb.innerHTML = '👑 Đáp án đúng: <strong>' + (s.answer || (Array.isArray(s.tokens) ? s.tokens.join('') : '')) + '</strong>';
        }
      }
    } catch (e) {}
  }

  function applyRemoteUi(payload) {
    if (!payload || syncRole !== 'viewer' || syncPaused) return;
    applyingRemoteUi = true;
    suppressLocalSpeech = true;
    try {
      // 1. Nét Động Nhanh Popup (Book 1 & Book 2)
      if (payload.kind === 'stroke_open' && payload.word) {
        if (typeof window.openQuickStroke === 'function') {
          window.openQuickStroke(payload.word);
          showSyncToast('✍️ GV mở Nét Động: ' + payload.word);
        }
        return;
      }
      if (payload.kind === 'stroke_char' && payload.ch) {
        var tabs = document.querySelectorAll('#quickStrokeTabs .char-tab');
        var matchedBtn = null;
        for (var i = 0; i < tabs.length; i++) {
          if (tabs[i].textContent && tabs[i].textContent.trim() === payload.ch) { matchedBtn = tabs[i]; break; }
        }
        if (typeof window.loadQuickChar === 'function') {
          window.loadQuickChar(payload.ch, matchedBtn);
        }
        return;
      }
      if (payload.kind === 'stroke_animate') {
        if (typeof window.quickReplay === 'function') window.quickReplay();
        else if (window.quickWriter && typeof window.quickWriter.animateCharacter === 'function') window.quickWriter.animateCharacter();
        return;
      }
      if (payload.kind === 'stroke_close') {
        if (typeof window.closeQuickStroke === 'function') window.closeQuickStroke();
        else if (typeof window.closeModal === 'function') window.closeModal('quickStrokeModal');
        else {
          var qm = document.getElementById('quickStrokeModal');
          if (qm) qm.classList.remove('show', 'open');
        }
        return;
      }

      // 2. Book 1 Quizzes & Exercises (MCQ, Reveal Answer, Fill, Match, Order)
      if (payload.kind === 'mcq' && typeof payload.idx === 'number') {
        if (typeof window.checkMcq === 'function') window.checkMcq(payload.idx);
        return;
      }
      if (payload.kind === 'reveal_answer') {
        applyRevealAnswerOnViewer(payload.slideIndex);
        showSyncToast('👑 Giáo viên đã mở đáp án!');
        return;
      }
      if (payload.kind === 'fill' && typeof payload.itemIdx === 'number') {
        if (typeof window.checkFill === 'function') window.checkFill(payload.itemIdx, payload.choice);
        return;
      }
      if (payload.kind === 'match' && payload.side && typeof payload.idx === 'number') {
        if (typeof window.pickMatch === 'function') window.pickMatch(payload.side, payload.idx);
        return;
      }
      if (payload.kind === 'order') {
        var oArgs = Array.isArray(payload.args) ? payload.args : (typeof payload.arg !== 'undefined' ? [payload.arg] : []);
        if (payload.action === 'add' && typeof window.addOrderTok === 'function') window.addOrderTok.apply(window, oArgs);
        else if (payload.action === 'remove' && typeof window.removeOrderTok === 'function') window.removeOrderTok.apply(window, oArgs);
        else if (payload.action === 'reset' && typeof window.resetOrder === 'function') window.resetOrder.apply(window, oArgs);
        else if (payload.action === 'check' && typeof window.checkOrder === 'function') window.checkOrder.apply(window, oArgs);
        return;
      }
      if (payload.kind === 'tf' && typeof window.checkTf === 'function') {
        window.checkTf(payload.val);
        return;
      }

      // 3. Book 2 & Review Quizzes, Drills & Reading Q&A
      if (payload.kind === 'b2_quiz' && typeof payload.gi === 'number') {
        if (typeof window.pickQuiz === 'function') window.pickQuiz(payload.gi, payload.oi, payload.ans);
        return;
      }
      if (payload.kind === 'b2_drill' && payload.key) {
        if (typeof window.revealDrill === 'function') window.revealDrill(payload.key);
        return;
      }
      if (payload.kind === 'b2_qa' && payload.id) {
        if (typeof window.toggleQA === 'function') window.toggleQA(payload.id);
        return;
      }
    } finally {
      setTimeout(function () {
        applyingRemoteUi = false;
        suppressLocalSpeech = false;
      }, 140);
    }
  }

  function hookHostPopupsAndQuizzes() {
    // 1. Nét Động Nhanh Popup (Book 1 & Book 2)
    if (typeof window.openQuickStroke === 'function' && !window.openQuickStroke.__nhungUiWrapped) {
      var origOqs = window.openQuickStroke;
      var wOqs = function (word) {
        var r = origOqs.apply(this, arguments);
        if (syncRole === 'host' && word) {
          activeHostStrokeModal = { word: String(word), ch: '' };
          sendUiBroadcast({ kind: 'stroke_open', word: String(word), ts: Date.now() });
        }
        return r;
      };
      wOqs.__nhungUiWrapped = true;
      window.openQuickStroke = wOqs;
    }
    if (typeof window.loadQuickChar === 'function' && !window.loadQuickChar.__nhungUiWrapped) {
      var origLqc = window.loadQuickChar;
      var wLqc = function (ch) {
        var r = origLqc.apply(this, arguments);
        if (syncRole === 'host' && ch) {
          if (activeHostStrokeModal) activeHostStrokeModal.ch = String(ch);
          sendUiBroadcast({ kind: 'stroke_char', ch: String(ch), ts: Date.now() });
        }
        return r;
      };
      wLqc.__nhungUiWrapped = true;
      window.loadQuickChar = wLqc;
    }
    if (typeof window.quickReplay === 'function' && !window.quickReplay.__nhungUiWrapped) {
      var origQr = window.quickReplay;
      var wQr = function () {
        var r = origQr.apply(this, arguments);
        if (syncRole === 'host') sendUiBroadcast({ kind: 'stroke_animate', ts: Date.now() });
        return r;
      };
      wQr.__nhungUiWrapped = true;
      window.quickReplay = wQr;
    }
    if (typeof window.closeQuickStroke === 'function' && !window.closeQuickStroke.__nhungUiWrapped) {
      var origCqs = window.closeQuickStroke;
      var wCqs = function () {
        var r = origCqs.apply(this, arguments);
        if (syncRole === 'host') {
          activeHostStrokeModal = null;
          sendUiBroadcast({ kind: 'stroke_close', ts: Date.now() });
        }
        return r;
      };
      wCqs.__nhungUiWrapped = true;
      window.closeQuickStroke = wCqs;
    }
    if (typeof window.closeModal === 'function' && !window.closeModal.__nhungUiWrapped) {
      var origCm = window.closeModal;
      var wCm = function (id) {
        var r = origCm.apply(this, arguments);
        if (syncRole === 'host' && (!id || id === 'quickStrokeModal')) {
          activeHostStrokeModal = null;
          sendUiBroadcast({ kind: 'stroke_close', ts: Date.now() });
        }
        return r;
      };
      wCm.__nhungUiWrapped = true;
      window.closeModal = wCm;
    }
    // Catch Book 1's inline onclick="if(quickWriter)quickWriter.animateCharacter()"
    document.addEventListener('click', function (e) {
      if (syncRole !== 'host') return;
      var btn = e.target && e.target.closest ? e.target.closest('#quickStrokeModal button') : null;
      if (!btn) return;
      var oc = btn.getAttribute('onclick') || '';
      if (oc.indexOf('animateCharacter') >= 0) {
        sendUiBroadcast({ kind: 'stroke_animate', ts: Date.now() });
      }
    }, true);

    // 2. Book 1 Quizzes & Exercises
    if (typeof window.checkMcq === 'function' && !window.checkMcq.__nhungUiWrapped) {
      var origMcq = window.checkMcq;
      var wMcq = function (idx) {
        var r = origMcq.apply(this, arguments);
        if (syncRole === 'host' && typeof idx === 'number') {
          sendUiBroadcast({ kind: 'mcq', idx: idx, slideIndex: getCurrentSlideIndex(), ts: Date.now() });
        }
        return r;
      };
      wMcq.__nhungUiWrapped = true;
      window.checkMcq = wMcq;
    }
    if (typeof window.revealCurrentExerciseAnswer === 'function' && !window.revealCurrentExerciseAnswer.__nhungUiWrapped) {
      var origRev = window.revealCurrentExerciseAnswer;
      var wRev = function () {
        var r = origRev.apply(this, arguments);
        if (syncRole === 'host') {
          sendUiBroadcast({ kind: 'reveal_answer', slideIndex: getCurrentSlideIndex(), ts: Date.now() });
        }
        return r;
      };
      wRev.__nhungUiWrapped = true;
      window.revealCurrentExerciseAnswer = wRev;
    }
    if (typeof window.checkFill === 'function' && !window.checkFill.__nhungUiWrapped) {
      var origFill = window.checkFill;
      var wFill = function (itemIdx, choice) {
        var r = origFill.apply(this, arguments);
        if (syncRole === 'host') {
          sendUiBroadcast({ kind: 'fill', itemIdx: itemIdx, choice: choice, ts: Date.now() });
        }
        return r;
      };
      wFill.__nhungUiWrapped = true;
      window.checkFill = wFill;
    }
    if (typeof window.pickMatch === 'function' && !window.pickMatch.__nhungUiWrapped) {
      var origMatch = window.pickMatch;
      var wMatch = function (side, idx) {
        var r = origMatch.apply(this, arguments);
        if (syncRole === 'host') {
          sendUiBroadcast({ kind: 'match', side: side, idx: idx, ts: Date.now() });
        }
        return r;
      };
      wMatch.__nhungUiWrapped = true;
      window.pickMatch = wMatch;
    }
    [
      ['addOrderTok', 'add'],
      ['removeOrderTok', 'remove'],
      ['resetOrder', 'reset'],
      ['checkOrder', 'check']
    ].forEach(function (pair) {
      var fn = pair[0], act = pair[1];
      if (typeof window[fn] === 'function' && !window[fn].__nhungUiWrapped) {
        var origOrd = window[fn];
        var wOrd = function () {
          var callArgs = Array.prototype.slice.call(arguments);
          var r = origOrd.apply(this, callArgs);
          if (syncRole === 'host' && !applyingRemoteUi) {
            sendUiBroadcast({ kind: 'order', action: act, args: callArgs, ts: Date.now() });
          }
          return r;
        };
        wOrd.__nhungUiWrapped = true;
        window[fn] = wOrd;
      }
    });
    if (typeof window.checkTf === 'function' && !window.checkTf.__nhungUiWrapped) {
      var origTf = window.checkTf;
      var wTf = function (val) {
        var r = origTf.apply(this, arguments);
        if (syncRole === 'host' && !applyingRemoteUi) sendUiBroadcast({ kind: 'tf', val: val, ts: Date.now() });
        return r;
      };
      wTf.__nhungUiWrapped = true;
      window.checkTf = wTf;
    }

    // 3. Book 2 & Review Quizzes, Drills & Q&A
    if (typeof window.pickQuiz === 'function' && !window.pickQuiz.__nhungUiWrapped) {
      var origPq = window.pickQuiz;
      var wPq = function (gi, oi, ans) {
        var r = origPq.apply(this, arguments);
        if (syncRole === 'host') sendUiBroadcast({ kind: 'b2_quiz', gi: gi, oi: oi, ans: ans, ts: Date.now() });
        return r;
      };
      wPq.__nhungUiWrapped = true;
      window.pickQuiz = wPq;
    }
    if (typeof window.revealDrill === 'function' && !window.revealDrill.__nhungUiWrapped) {
      var origRd = window.revealDrill;
      var wRd = function (key) {
        var r = origRd.apply(this, arguments);
        if (syncRole === 'host') sendUiBroadcast({ kind: 'b2_drill', key: key, ts: Date.now() });
        return r;
      };
      wRd.__nhungUiWrapped = true;
      window.revealDrill = wRd;
    }
    if (typeof window.toggleQA === 'function' && !window.toggleQA.__nhungUiWrapped) {
      var origQa = window.toggleQA;
      var wQa = function (id) {
        var r = origQa.apply(this, arguments);
        if (syncRole === 'host') sendUiBroadcast({ kind: 'b2_qa', id: id, ts: Date.now() });
        return r;
      };
      wQa.__nhungUiWrapped = true;
      window.toggleQA = wQa;
    }
  }


  /* ---- PART 2D: UNIVERSAL CO-BROWSING MIRROR (CLICKS + TABS + POPUPS + INPUTS + UNIVERSAL AUDIO) ---- */
  var applyingRemoteDom = false;
  var lastSemanticSyncTs = 0;
  var lastTtsBroadcastSig = '';
  var lastTtsBroadcastTs = 0;
  var lastRawAudioSig = '';
  var lastRawAudioTs = 0;
  var viewerRawAudioEl = null;

  function markSemanticSync() {
    lastSemanticSyncTs = Date.now();
  }

  function isOwnSyncElement(el) {
    if (!el || !el.closest) return false;
    return !!(
      el.id === 'nhung-sync-pill' ||
      el.id === 'nhung-sync-toast' ||
      el.id === 'nhung-sync-backdrop' ||
      el.closest('#nhung-sync-backdrop, #nhung-sync-pill, #nhung-sync-toast')
    );
  }

  function buildCssPath(el) {
    if (!el || el.nodeType !== 1) return '';
    var parts = [];
    var cur = el;
    var guard = 0;
    while (cur && cur.nodeType === 1 && cur !== document.body && cur !== document.documentElement && guard++ < 16) {
      if (cur.id && /^[A-Za-z][A-Za-z0-9_\-:]*$/.test(cur.id)) {
        parts.unshift('#' + cur.id);
        break;
      }
      var tag = cur.tagName.toLowerCase();
      var idx = 1;
      var sib = cur.previousElementSibling;
      while (sib) {
        if (sib.tagName === cur.tagName) idx++;
        sib = sib.previousElementSibling;
      }
      parts.unshift(tag + ':nth-of-type(' + idx + ')');
      cur = cur.parentElement;
    }
    return parts.join(' > ');
  }

  function buildDomSig(el) {
    if (!el || el.nodeType !== 1) return null;
    return {
      page: getAppRelPage(),
      view: getCurrentView(),
      slideIndex: getCurrentSlideIndex(),
      id: el.id || '',
      cssPath: buildCssPath(el),
      tag: (el.tagName || '').toUpperCase(),
      text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48),
      onclick: (el.getAttribute && el.getAttribute('onclick') || '').trim().slice(0, 120)
    };
  }

  function resolveDomSig(sig) {
    if (!sig) return null;
    try {
      // 1. Direct ID match
      if (sig.id) {
        var byId = document.getElementById(sig.id);
        if (byId) return byId;
      }
      // 2. Exact CSS path match (verify tag + text if available)
      if (sig.cssPath) {
        var byCss = document.querySelector(sig.cssPath);
        if (byCss && (!sig.tag || byCss.tagName === sig.tag)) {
          if (!sig.text || (byCss.textContent || '').replace(/\s+/g, ' ').trim().indexOf(sig.text.slice(0, 16)) >= 0) {
            return byCss;
          }
        }
      }
      // 3. Exact onclick match inside active slide or document
      var scope = document.querySelector('.slide.active') || document;
      if (sig.onclick) {
        var withOc = scope.querySelectorAll('[onclick]');
        for (var i = 0; i < withOc.length; i++) {
          if ((withOc[i].getAttribute('onclick') || '').trim().slice(0, 120) === sig.onclick) {
            return withOc[i];
          }
        }
        if (scope !== document) {
          var allOc = document.querySelectorAll('[onclick]');
          for (var j = 0; j < allOc.length; j++) {
            if ((allOc[j].getAttribute('onclick') || '').trim().slice(0, 120) === sig.onclick) {
              return allOc[j];
            }
          }
        }
      }
      // 4. Fallback: tag + exact trimmed text inside active slide / document
      if (sig.tag && sig.text) {
        var cands = scope.querySelectorAll(sig.tag.toLowerCase());
        for (var k = 0; k < cands.length; k++) {
          if ((cands[k].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48) === sig.text) {
            return cands[k];
          }
        }
      }
      // 5. Relaxed CSS path fallback (e.g. if text changed dynamically)
      if (sig.cssPath) {
        var relaxed = document.querySelector(sig.cssPath);
        if (relaxed) return relaxed;
      }
    } catch (e) {}
    return null;
  }

  function applyRemoteDom(payload) {
    if (!payload || syncRole !== 'viewer' || syncPaused) return;
    if (payload.page && payload.page !== getAppRelPage()) return;

    var target = resolveDomSig(payload);
    if (!target) return;

    applyingRemoteDom = true;
    applyingRemoteAudio = true;
    if ((Date.now() - lastViewerAudioTs) < 1000) {
      suppressLocalSpeech = true;
    }
    try {
      if (payload.kind === 'dom_input') {
        if (target.type === 'checkbox' || target.type === 'radio') {
          target.checked = !!payload.checked;
        } else if (typeof payload.value !== 'undefined') {
          target.value = payload.value;
        }
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        target.click();
        if (typeof target.scrollIntoView === 'function' && target.getBoundingClientRect) {
          var r = target.getBoundingClientRect();
          if (r && (r.top < 0 || r.bottom > (window.innerHeight || 900))) {
            try { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
          }
        }
      }
    } catch (e) {}
    setTimeout(function () {
      applyingRemoteDom = false;
      applyingRemoteAudio = false;
      suppressLocalSpeech = false;
    }, 240);
  }

  function hookUniversalCoBrowsing() {
    var INTERACTIVE_SEL = [
      'button', '[onclick]', '[role="button"]', '[role="tab"]',
      '.tab', '.tab-btn', '.nav-tab', '.mode-btn', '.pill-btn',
      '.word-chip', '.chip', '.tok', '.token', '.order-chip', '.tile', '.bank-btn',
      '.tf-btn', '.opt-btn', '.choice-btn', '.quiz-opt', '.ans-btn',
      '.init-btn', '.final-btn', '.tone-btn', '.snd-btn', '.card', '.v-card', '.rad-card',
      'kw', 'summary', 'label'
    ].join(',');

    // 1. Capture ALL interactive clicks on Host (compute DOM signature BEFORE click mutates DOM!)
    document.addEventListener('click', function (e) {
      if (syncRole !== 'host' || !sbChannel || applyingRemoteDom) return;
      var raw = e.target;
      if (!raw || isOwnSyncElement(raw)) return;
      if (raw.id === 'drawCanvas' || raw.id === 'penCanvas') return;
      if (raw.closest && raw.closest('a[href]')) return; // internal navigation handled by slide_state

      var el = raw.closest ? raw.closest(INTERACTIVE_SEL) : raw;
      if (!el || isOwnSyncElement(el)) return;
      if (el.id === 'btn-prev' || el.id === 'btn-next' || el.id === 'prevBtn' || el.id === 'nextBtn') return;
      if (el.closest && el.closest('.book-pill, #homeShell .lesson-card')) return; // handled by slide_state

      var sig = buildDomSig(el);
      if (!sig) return;
      var clickTs = Date.now();

      // Identify pure-audio buttons (no visual state other than audio) so we never send BOTH sync_audio and sync_dom
      var elOc = (el.getAttribute && el.getAttribute('onclick')) || '';
      var isPureAudioBtn = (
        el.tagName === 'KW' ||
        /^(?:event\.stopPropagation\(\);?\s*)?(?:speakZh|speakText|speak|playTrack|playAllDialogue|speakLab)\s*\(/i.test(elOc.trim()) ||
        (el.classList && (el.classList.contains('ab-play') || el.classList.contains('audio-play-btn') || el.classList.contains('ab-skip')))
      );

      // Defer 25ms so dedicated semantic hooks (stroke/mcq/fill/match/order/b2_quiz/drill/audio/goSlide) can mark themselves first
      setTimeout(function () {
        if (syncRole !== 'host' || !sbChannel) return;
        if (lastSemanticSyncTs >= clickTs - 5) return;
        if (isPureAudioBtn && lastHostAudioSendTs >= clickTs - 5) return;
        sig.kind = 'dom_click';
        sig.ts = Date.now();
        sbChannel.send({ type: 'broadcast', event: 'sync_dom', payload: sig });
      }, 25);
    }, true);

    // 2. Capture interactive input / select / range changes (calculators, converters, filters)
    var inputTimer = null;
    function handleHostInput(e) {
      if (syncRole !== 'host' || !sbChannel || applyingRemoteDom) return;
      var el = e.target;
      if (!el || isOwnSyncElement(el)) return;
      var tag = (el.tagName || '').toUpperCase();
      if (tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') return;
      var tp = (el.type || '').toLowerCase();
      if (tp === 'password' || tp === 'email') return;
      if (el.id === 'nhung-room-input' || el.id === 'boardText') return;

      var sig = buildDomSig(el);
      if (!sig) return;
      sig.kind = 'dom_input';
      sig.value = el.value;
      sig.checked = !!el.checked;
      sig.ts = Date.now();

      clearTimeout(inputTimer);
      inputTimer = setTimeout(function () {
        if (syncRole === 'host' && sbChannel) {
          sbChannel.send({ type: 'broadcast', event: 'sync_dom', payload: sig });
        }
      }, 90);
    }
    document.addEventListener('input', handleHostInput, true);
    document.addEventListener('change', handleHostInput, true);
  }

  function hookUniversalAudioPrototypes() {
    // 1. Prototype-level TTS hook (wraps SpeechSynthesis.prototype.speak + instance fallback — catches Số đếm, Phát âm, Bộ thủ, Hán tự, etc.)
    try {
      var ssProto = window.SpeechSynthesis && window.SpeechSynthesis.prototype;
      var targetObj = (ssProto && typeof ssProto.speak === 'function') ? ssProto : window.speechSynthesis;
      if (targetObj && typeof targetObj.speak === 'function' && !targetObj.speak.__nhungProtoWrapped) {
        var origSpeak = targetObj.speak;
        var wrappedSpeak = function (utter) {
          if (suppressLocalSpeech) return;
          if (isStudentAudioLocked()) { notifyStudentAudioLocked(); return; }
          if (syncRole === 'host' && sbChannel && !applyingRemoteAudio && utter && utter.text) {
            var txt = String(utter.text).trim();
            var now = Date.now();
            if (txt && (txt !== lastTtsBroadcastSig || (now - lastTtsBroadcastTs) > 400)) {
              lastTtsBroadcastSig = txt;
              lastTtsBroadcastTs = now;
              sendAudioBroadcast({
                kind: 'tts',
                text: txt,
                lang: utter.lang || 'zh-TW',
                rate: utter.rate || 0.92,
                ts: now
              });
            }
          }
          return origSpeak.call(this || window.speechSynthesis, utter);
        };
        wrappedSpeak.__nhungProtoWrapped = true;
        try {
          targetObj.speak = wrappedSpeak;
        } catch (e1) {
          if (window.speechSynthesis) window.speechSynthesis.speak = wrappedSpeak;
        }
      }
    } catch (e) {}

    // 2. Prototype-level HTMLAudioElement.play hook (catches new Audio('...').play() in Phát âm, Bộ thủ, Số đếm...)
    try {
      if (window.HTMLAudioElement && HTMLAudioElement.prototype && typeof HTMLAudioElement.prototype.play === 'function' && !HTMLAudioElement.prototype.play.__nhungProtoWrapped) {
        var origPlay = HTMLAudioElement.prototype.play;
        var wrappedPlay = function () {
          if (isStudentAudioLocked()) {
            notifyStudentAudioLocked();
            return Promise.resolve();
          }
          if (syncRole === 'host' && sbChannel && !applyingRemoteAudio && this.id !== 'globalAudio') {
            try {
              var src = this.currentSrc || this.src || '';
              if (src && src.indexOf('data:') !== 0 && src.indexOf('blob:') !== 0) {
                var u = new URL(src, window.location.href);
                if (u.origin === window.location.origin) {
                  var p = u.pathname || '';
                  var idx = p.lastIndexOf('/app/');
                  var relSrc = idx >= 0 ? p.slice(idx + 5) : p.replace(/^\/+/, '');
                  var now = Date.now();
                  if (relSrc && (relSrc !== lastRawAudioSig || (now - lastRawAudioTs) > 300)) {
                    lastRawAudioSig = relSrc;
                    lastRawAudioTs = now;
                    sendAudioBroadcast({
                      kind: 'raw_audio',
                      relSrc: relSrc,
                      rate: this.playbackRate || 1,
                      ts: now
                    });
                  }
                }
              }
            } catch (e) {}
          }
          return origPlay.apply(this, arguments);
        };
        wrappedPlay.__nhungProtoWrapped = true;
        HTMLAudioElement.prototype.play = wrappedPlay;
      }
    } catch (e) {}
  }


  /* ---- PART 2C: FULL-WEBSITE STATE SYNC (HOME + LESSONS + PAGES + SCROLL) ---- */
  function syncOpenBooksOnViewer(openBooks) {
    if (!Array.isArray(openBooks)) return;
    try {
      var set = {};
      for (var i = 0; i < openBooks.length; i++) set[openBooks[i]] = true;
      var secs = document.querySelectorAll('.book-section[data-book-id]');
      for (var j = 0; j < secs.length; j++) {
        var bid = secs[j].getAttribute('data-book-id');
        var shouldOpen = !!set[bid];
        secs[j].classList.toggle('is-open', shouldOpen);
        var btn = secs[j].querySelector('.book-pill');
        if (btn) btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      }
    } catch (e) {}
  }

  var pendingLessonSwitchId = '';

  function applyRemoteState(st) {
    if (!st || syncRole !== 'viewer' || syncPaused) return;
    var curPage = getAppRelPage();
    if (st.page && st.page !== curPage) {
      safeWrite(window.sessionStorage, SYNC_PENDING_KEY, JSON.stringify(st));
      var targetUrl = getAppBasePrefix() + st.page + '?room=' + encodeURIComponent(syncRoom);
      showSyncToast('📡 Đang chuyển theo giáo viên sang ' + st.page + '...');
      window.location.href = targetUrl;
      return;
    }

    applyingRemote = true;
    var finishSync = function (slideIdx) {
      if (typeof window.goSlide === 'function' && typeof slideIdx === 'number' && slideIdx !== getCurrentSlideIndex()) {
        window.goSlide(slideIdx);
      }
      syncToggles(st.hidePy, st.hideVi);
      renderViewerStrokes(typeof slideIdx === 'number' ? slideIdx : getCurrentSlideIndex());
      setTimeout(function () { applyingRemote = false; }, 140);
    };

    try {
      var curView = getCurrentView();

      // Case A: Teacher returned to Home Menu on index.html
      if (st.view === 'home') {
        if (curView !== 'home') {
          try {
            if (typeof window.backToHome === 'function') window.backToHome();
          } catch (e) {}
          // Direct DOM safety net in case backToHome threw or was wrapped
          var asEl = document.getElementById('appShell');
          var hsEl = document.getElementById('homeShell');
          if (asEl) asEl.classList.remove('show');
          if (hsEl) hsEl.classList.add('show');
          window.__NHUNG_CURRENT_LESSON_ID__ = '';
          // Close any open popups/overlays on viewer
          ['strokeModal', 'ovModal', 'vocabModal', 'kw-pop'].forEach(function (mid) {
            var mEl = document.getElementById(mid);
            if (mEl) { mEl.classList.remove('show', 'open'); mEl.style.display = ''; }
          });
          var rc = document.getElementById('nhung-remote-draw');
          if (rc) rc.style.display = 'none';
          showSyncToast('🏠 Giáo viên đã quay về Trang chủ');
        }
        syncOpenBooksOnViewer(st.openBooks);
        setTimeout(function () { applyingRemote = false; }, 120);
        return;
      }

      // Case B: Teacher opened or switched to a different SPA Lesson inside index.html (e.g. Unit 1 -> Unit 2)
      var curLesson = getCurrentLessonId();
      var needSwitchLesson = !!(st.lessonId && (st.lessonId !== curLesson || curView === 'home'));
      if (needSwitchLesson && pendingLessonSwitchId !== st.lessonId) {
        var opener = typeof window.__nhungSyncOpenLesson === 'function'
          ? window.__nhungSyncOpenLesson
          : (typeof window.openLessonById === 'function' ? window.openLessonById : null);
        if (opener) {
          pendingLessonSwitchId = st.lessonId;
          showSyncToast('📚 Đang chuyển theo giáo viên sang bài mới...');
          Promise.resolve(opener(st.lessonId)).then(function () {
            pendingLessonSwitchId = '';
            setTimeout(function () { finishSync(st.slideIndex); }, 60);
          }).catch(function () {
            pendingLessonSwitchId = '';
            applyingRemote = false;
          });
          return;
        }
      }

      // Case C: Same page & same lesson -> sync slide, toggles, strokes
      finishSync(st.slideIndex);
    } catch (e) {
      applyingRemote = false;
    }
  }

  function applyRemoteScroll(payload) {
    if (!payload || syncRole !== 'viewer' || syncPaused) return;
    if (payload.page && payload.page !== getAppRelPage()) return;
    var view = getCurrentView();
    if (view === 'lesson') return; // slide view handles its own layout
    try {
      var maxScroll = Math.max(0, (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0));
      if (maxScroll > 40 && typeof payload.ratio === 'number') {
        var targetY = Math.round(Math.max(0, Math.min(1, payload.ratio)) * maxScroll);
        if (Math.abs((window.scrollY || 0) - targetY) > 24) {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }
    } catch (e) {}
  }

  function syncToggles(hidePy, hideVi) {
    var b = document.body;
    if (!b) return;
    if (typeof hidePy === 'boolean') {
      var curHidePy = b.classList.contains('hide-pinyin') || b.classList.contains('hide-py');
      if (curHidePy !== hidePy) {
        if (typeof window.togglePinyin === 'function') window.togglePinyin();
        else if (typeof window.togglePy === 'function') window.togglePy();
        else { b.classList.toggle('hide-pinyin', hidePy); b.classList.toggle('hide-py', hidePy); }
      }
    }
    if (typeof hideVi === 'boolean') {
      var curHideVi = b.classList.contains('hide-vi');
      if (curHideVi !== hideVi) {
        if (typeof window.toggleVi === 'function') window.toggleVi();
        else b.classList.toggle('hide-vi', hideVi);
      }
    }
  }

  var lastHeartbeatTs = 0;

  function broadcastCurrentState(force) {
    if (syncRole !== 'host' || !sbChannel || applyingRemote) return;
    var st = capturePresentationState();
    var obSig = Array.isArray(st.openBooks) ? st.openBooks.join(',') : '';
    var sig = [st.page, st.view, st.lessonId, st.slideIndex, obSig, st.hidePy ? 1 : 0, st.hideVi ? 1 : 0].join('|');
    var now = Date.now();
    var heartbeatDue = (now - lastHeartbeatTs) >= 2500;
    if (!force && sig === lastBroadcastSig && !heartbeatDue) return;
    var changed = (sig !== lastBroadcastSig);
    lastBroadcastSig = sig;
    lastHeartbeatTs = now;
    sbChannel.send({ type: 'broadcast', event: 'slide_state', payload: st });
    if ((force || changed) && st.view !== 'home') broadcastFullStrokesForCurrentSlide();
  }

  function disconnectSync() {
    if (sbChannel && sbClient) {
      try { sbClient.removeChannel(sbChannel); } catch (e) {}
    }
    sbChannel = null;
    syncRole = '';
    syncRoom = '';
    syncPaused = false;
    syncViewers = 0;
    lastBroadcastSig = '';
    safeDel(window.sessionStorage, SYNC_STATE_KEY);
    safeDel(window.sessionStorage, SYNC_PENDING_KEY);
    var rc = document.getElementById('nhung-remote-draw');
    if (rc) rc.style.display = 'none';
    var au = document.getElementById('nhung-audio-unlock');
    if (au) au.style.display = 'none';
    updateSyncUI();
    showSyncToast('Đã tắt đồng bộ trình chiếu.');
  }

  function connectRoom(role, rawCode) {
    var code = String(rawCode || 'NHUNG1').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 16);
    if (!code) code = 'NHUNG1';
    safeWrite(window.localStorage, SYNC_LAST_ROOM_KEY, code);

    var statusEl = document.getElementById('nhung-sync-status');
    if (statusEl) statusEl.textContent = '⏳ Đang kết nối phòng ' + code + '...';

    Promise.all([loadSupabaseConfig(), loadSupabaseLib()]).then(function (res) {
      var cfg = res[0];
      var sb = res[1];
      if (!sbClient) {
        sbClient = sb.createClient(cfg.url, cfg.key, {
          auth: { persistSession: false, autoRefreshToken: false }
        });
      }
      if (sbChannel) {
        try { sbClient.removeChannel(sbChannel); } catch (e) {}
      }
      syncRole = role;
      syncRoom = code;
      syncPaused = false;
      safeWrite(window.sessionStorage, SYNC_STATE_KEY, JSON.stringify({ role: role, room: code }));

      var clientKey = (role === 'host' ? 'host-' : 'stu-') + Math.random().toString(36).slice(2, 8);
      sbChannel = sbClient.channel('nhung-live-' + code, {
        config: { broadcast: { self: false }, presence: { key: clientKey } }
      });

      sbChannel.on('broadcast', { event: 'slide_state' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteState(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'sync_audio' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteAudio(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'sync_draw' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteDraw(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'sync_ui' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteUi(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'sync_scroll' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteScroll(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'sync_dom' }, function (msg) {
        if (syncRole === 'viewer' && msg && msg.payload) applyRemoteDom(msg.payload);
      });

      sbChannel.on('broadcast', { event: 'viewer_hello' }, function () {
        if (syncRole === 'host') {
          broadcastCurrentState(true);
          if (activeHostStrokeModal && activeHostStrokeModal.word) {
            setTimeout(function () {
              sendUiBroadcast({ kind: 'stroke_open', word: activeHostStrokeModal.word, ts: Date.now() });
              if (activeHostStrokeModal.ch) {
                setTimeout(function () {
                  sendUiBroadcast({ kind: 'stroke_char', ch: activeHostStrokeModal.ch, ts: Date.now() });
                }, 180);
              }
            }, 220);
          }
        }
      });

      sbChannel.on('presence', { event: 'sync' }, function () {
        try {
          var pState = sbChannel.presenceState() || {};
          var keys = Object.keys(pState);
          var viewers = 0;
          for (var i = 0; i < keys.length; i++) {
            var arr = pState[keys[i]] || [];
            for (var j = 0; j < arr.length; j++) {
              if (arr[j] && arr[j].role === 'viewer') viewers++;
            }
          }
          syncViewers = viewers;
          updateSyncUI();
        } catch (e) {}
      });

      sbChannel.subscribe(function (status) {
        if (status === 'SUBSCRIBED') {
          sbChannel.track({ role: role, email: getStudentIdentity() || role, at: Date.now() });
          if (role === 'host') {
            broadcastCurrentState(true);
            showSyncToast('🔴 Đang phát trực tiếp (Slide + Âm thanh + Bút vẽ) · Phòng ' + code);
          } else {
            sbChannel.send({ type: 'broadcast', event: 'viewer_hello', payload: { ts: Date.now() } });
            showSyncToast('🟢 Đã vào phòng ' + code + ' — Đang theo giáo viên');
          }
          updateSyncUI();
        }
      });
    }).catch(function (err) {
      if (statusEl) statusEl.textContent = '⚠️ Lỗi kết nối: ' + (err && err.message ? err.message : 'Không kết nối được Supabase Realtime.');
      showSyncToast('⚠️ Không kết nối được Supabase Realtime');
    });
  }

  function buildInviteLink() {
    var code = syncRoom || (document.getElementById('nhung-room-input') && document.getElementById('nhung-room-input').value) || 'NHUNG1';
    code = String(code).trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '') || 'NHUNG1';
    var url = new URL(window.location.href);
    url.searchParams.set('room', code);
    return url.toString();
  }

  function copyInviteLink() {
    var link = buildInviteLink();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () {
        showSyncToast('📋 Đã copy link mời phòng! Dán vào khung chat Meet nhé.');
      }).catch(function () {
        window.prompt('Copy link mời học viên:', link);
      });
    } else {
      window.prompt('Copy link mời học viên:', link);
    }
  }

  function updateSyncUI() {
    var pill = document.getElementById('nhung-sync-pill');
    if (pill) {
      pill.classList.remove('is-host', 'is-viewer');
      if (syncRole === 'host') {
        pill.classList.add('is-host');
        pill.innerHTML = '<span class="dot"></span> 📡 Phát: ' + syncRoom + ' · 👥 ' + syncViewers;
      } else if (syncRole === 'viewer') {
        pill.classList.add('is-viewer');
        pill.innerHTML = '<span class="dot"></span> ' + (syncPaused ? '⏸ Tạm dừng · ' : '📡 Theo GV · ') + syncRoom;
      } else {
        pill.innerHTML = '📡 Đồng bộ';
      }
    }
    var statusEl = document.getElementById('nhung-sync-status');
    var actionsHost = document.getElementById('nhung-host-actions');
    var actionsViewer = document.getElementById('nhung-viewer-actions');
    if (statusEl) {
      if (syncRole === 'host') {
        statusEl.innerHTML = '🔴 <b>Đang phát trực tiếp</b> phòng <b>' + syncRoom + '</b> · <b>' + syncViewers + '</b> học viên đang xem.<br>Đồng bộ <b>toàn trang web</b>: <b>Chuyển bài / Trang chủ / Slide, Âm thanh (khóa học viên tránh chõi), Bút vẽ, Popup Nét Động &amp; Trắc nghiệm</b>.';
      } else if (syncRole === 'viewer') {
        statusEl.innerHTML = (syncPaused ? '⏸ <b>Đã tạm dừng theo dõi</b>' : '🟢 <b>Đang đồng bộ theo giáo viên</b>') + ' tại phòng <b>' + syncRoom + '</b>.<br>Học viên có thể lướt xem tự do; âm thanh do giáo viên điều khiển (tránh chõi). Tự đồng bộ Popup Nét Động, Trắc nghiệm & Bút vẽ.';
      } else {
        statusEl.textContent = 'Chưa bật đồng bộ. Giáo viên chọn "Bắt đầu phát", học viên nhập mã phòng hoặc bấm link mời trong Google Meet.';
      }
    }
    if (actionsHost) actionsHost.style.display = modalTab === 'host' ? 'block' : 'none';
    if (actionsViewer) actionsViewer.style.display = modalTab === 'viewer' ? 'block' : 'none';
    var btnPause = document.getElementById('nhung-btn-pause');
    if (btnPause) {
      btnPause.textContent = syncPaused ? '▶️ Tiếp tục theo GV' : '⏸ Tạm dừng để tự xem';
      btnPause.style.display = syncRole === 'viewer' ? 'inline-block' : 'none';
    }
    var btnForce = document.getElementById('nhung-btn-force');
    if (btnForce) btnForce.style.display = syncRole === 'host' ? 'inline-block' : 'none';
    var btnStopH = document.getElementById('nhung-btn-stop-host');
    if (btnStopH) btnStopH.style.display = syncRole === 'host' ? 'inline-block' : 'none';
    var btnStopV = document.getElementById('nhung-btn-stop-viewer');
    if (btnStopV) btnStopV.style.display = syncRole === 'viewer' ? 'inline-block' : 'none';
  }

  function buildSyncUI() {
    if (!document.body || document.getElementById('nhung-sync-pill')) return;
    modalTab = isTeacherAdmin() ? 'host' : 'viewer';

    var pill = document.createElement('button');
    pill.id = 'nhung-sync-pill';
    pill.type = 'button';
    pill.title = 'Đồng bộ trình chiếu trực tiếp (Slide + Âm thanh + Bút vẽ)';
    pill.innerHTML = '📡 Đồng bộ';
    pill.addEventListener('click', function () {
      markViewerAudioUnlocked();
      var bd = document.getElementById('nhung-sync-backdrop');
      if (bd) bd.classList.add('open');
      updateSyncUI();
    });
    document.body.appendChild(pill);

    // Classroom audio is forced ALWAYS ON (no toggle button)

    var toast = document.createElement('div');
    toast.id = 'nhung-sync-toast';
    document.body.appendChild(toast);

    var savedCode = safeRead(window.localStorage, SYNC_LAST_ROOM_KEY) || 'NHUNG1';
    var bd = document.createElement('div');
    bd.id = 'nhung-sync-backdrop';
    bd.innerHTML =
      '<div id="nhung-sync-modal" role="dialog" aria-modal="true">' +
      '  <button class="close-x" id="nhung-sync-close" title="Đóng">✕</button>' +
      '  <h3>📡 Đồng bộ Trình chiếu <span style="font-size:11px;background:#fce7f3;color:#be185d;padding:2px 8px;border-radius:999px;font-weight:800">v8.17</span></h3>' +
      '  <p class="sub">Đồng bộ <b>kiểu Co-Browsing toàn web</b> (nét căng trên mọi điện thoại): <b>Slide · Tab · Sắp xếp câu · Đúng/Sai · Popup · Bút vẽ · Âm thanh luôn bật</b>. <b>An toàn 100% với mic Google Meet.</b></p>' +
      '  <div class="tabs">' +
      '    <button type="button" class="tab-btn" id="nhung-tab-host">👩‍🏫 Giáo viên (Phát)</button>' +
      '    <button type="button" class="tab-btn" id="nhung-tab-viewer">👩‍🎓 Học viên (Xem)</button>' +
      '  </div>' +
      '  <label for="nhung-room-input">Mã phòng học (VD: NHUNG1, K12, LOPTOI):</label>' +
      '  <input type="text" id="nhung-room-input" maxlength="16" value="' + savedCode + '" placeholder="NHUNG1" />' +
      '  <div id="nhung-host-actions">' +
      '    <div class="act-row">' +
      '      <button type="button" class="btn btn-pink" id="nhung-btn-start-host">📡 Bắt đầu phát</button>' +
      '      <button type="button" class="btn btn-soft" id="nhung-btn-copy-link">📋 Copy link mời</button>' +
      '    </div>' +
      '    <div class="act-row">' +
      '      <button type="button" class="btn btn-soft" id="nhung-btn-force" style="display:none">🔄 Ép đồng bộ ngay</button>' +
      '      <button type="button" class="btn btn-red" id="nhung-btn-stop-host" style="display:none">⏹ Dừng phát</button>' +
      '    </div>' +
      '  </div>' +
      '  <div id="nhung-viewer-actions" style="display:none">' +
      '    <div class="act-row">' +
      '      <button type="button" class="btn btn-teal" id="nhung-btn-join-viewer">🟢 Vào phòng học</button>' +
      '      <button type="button" class="btn btn-soft" id="nhung-btn-pause" style="display:none">⏸ Tạm dừng</button>' +
      '      <button type="button" class="btn btn-red" id="nhung-btn-stop-viewer" style="display:none">Rời phòng</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="status-box" id="nhung-sync-status"></div>' +
      '</div>';
    document.body.appendChild(bd);

    bd.addEventListener('click', function (e) { if (e.target === bd) bd.classList.remove('open'); });
    document.getElementById('nhung-sync-close').addEventListener('click', function () { bd.classList.remove('open'); });

    var tHost = document.getElementById('nhung-tab-host');
    var tViewer = document.getElementById('nhung-tab-viewer');
    function selectTab(t) {
      modalTab = t;
      tHost.classList.toggle('active', t === 'host');
      tViewer.classList.toggle('active', t === 'viewer');
      updateSyncUI();
    }
    tHost.addEventListener('click', function () { selectTab('host'); });
    tViewer.addEventListener('click', function () { selectTab('viewer'); });
    selectTab(modalTab);

    document.getElementById('nhung-btn-start-host').addEventListener('click', function () {
      connectRoom('host', document.getElementById('nhung-room-input').value);
    });
    document.getElementById('nhung-btn-copy-link').addEventListener('click', copyInviteLink);
    document.getElementById('nhung-btn-force').addEventListener('click', function () {
      broadcastCurrentState(true);
      showSyncToast('🔄 Đã gửi lệnh đồng bộ slide + nét vẽ tới cả lớp!');
    });
    document.getElementById('nhung-btn-stop-host').addEventListener('click', disconnectSync);

    document.getElementById('nhung-btn-join-viewer').addEventListener('click', function () {
      markViewerAudioUnlocked();
      connectRoom('viewer', document.getElementById('nhung-room-input').value);
    });
    document.getElementById('nhung-btn-pause').addEventListener('click', function () {
      syncPaused = !syncPaused;
      updateSyncUI();
      if (syncPaused) {
        var rc = document.getElementById('nhung-remote-draw');
        if (rc) rc.style.display = 'none';
      } else if (sbChannel) {
        sbChannel.send({ type: 'broadcast', event: 'viewer_hello', payload: { ts: Date.now() } });
      }
    });
    document.getElementById('nhung-btn-stop-viewer').addEventListener('click', disconnectSync);
  }

  function hookHostNavigation() {
    if (typeof window.goSlide === 'function' && !window.goSlide.__nhungSyncWrapped) {
      var origGo = window.goSlide;
      var wrapped = function () {
        var r = origGo.apply(this, arguments);
        if (syncRole === 'host') setTimeout(function () { broadcastCurrentState(false); }, 35);
        else if (syncRole === 'viewer') setTimeout(function () { renderViewerStrokes(getCurrentSlideIndex()); }, 40);
        return r;
      };
      wrapped.__nhungSyncWrapped = true;
      window.goSlide = wrapped;
    }

    // Hook Home <-> Lesson switching & Book accordions on app/index.html
    ['openLesson', 'openLessonById', 'backToHome', 'toggleBookSection', 'setAllBookSections'].forEach(function (fnName) {
      if (typeof window[fnName] === 'function' && !window[fnName].__nhungNavWrapped) {
        var origFn = window[fnName];
        var wFn = function () {
          var self = this;
          var args = arguments;
          // If Host clicks a Book 2 / externalUrl lesson from openLessonById, flush broadcast BEFORE page unload
          if (syncRole === 'host' && sbChannel && fnName === 'openLessonById' && args[0] && typeof window.findLessonMeta === 'function') {
            try {
              var meta = window.findLessonMeta(args[0]);
              if (meta && meta.externalUrl) {
                var targetPage = resolveInternalRelPage(meta.externalUrl);
                if (targetPage && targetPage !== getAppRelPage()) {
                  sbChannel.send({
                    type: 'broadcast',
                    event: 'slide_state',
                    payload: { page: targetPage, view: targetPage === 'index.html' ? 'home' : 'page', lessonId: '', slideIndex: 0, ts: Date.now() }
                  });
                  setTimeout(function () { origFn.apply(self, args); }, 180);
                  return;
                }
              }
            } catch (e) {}
          }
          var r = origFn.apply(self, args);
          if (syncRole === 'host') {
            if (r && typeof r.then === 'function') {
              r.then(function () { setTimeout(function () { broadcastCurrentState(true); }, 40); });
            } else {
              setTimeout(function () { broadcastCurrentState(true); }, 40);
            }
          }
          return r;
        };
        wFn.__nhungNavWrapped = true;
        window[fnName] = wFn;
      }
    });

    // Observe #appShell & #homeShell class changes directly so Home <-> Lesson ALWAYS broadcasts immediately
    if (typeof MutationObserver !== 'undefined') {
      var asNode = document.getElementById('appShell');
      var hsNode = document.getElementById('homeShell');
      if (asNode || hsNode) {
        var viewObs = new MutationObserver(function () {
          if (syncRole === 'host' && !applyingRemote) {
            setTimeout(function () { broadcastCurrentState(true); }, 25);
          }
        });
        if (asNode) viewObs.observe(asNode, { attributes: true, attributeFilter: ['class'] });
        if (hsNode) viewObs.observe(hsNode, { attributes: true, attributeFilter: ['class'] });
      }
    }

    // Pre-navigation broadcast when Host clicks any internal <a> link (e.g. "← Trang chủ" from Book 2 or standalone pages)
    document.addEventListener('click', function (e) {
      if (syncRole !== 'host' || !sbChannel) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.indexOf('#') === 0 || href.indexOf('javascript:') === 0) return;
      var targetPage = resolveInternalRelPage(href);
      if (targetPage && targetPage !== getAppRelPage()) {
        e.preventDefault();
        sbChannel.send({
          type: 'broadcast',
          event: 'slide_state',
          payload: { page: targetPage, view: targetPage === 'index.html' ? 'home' : 'page', lessonId: '', slideIndex: 0, ts: Date.now() }
        });
        var dest = a.href;
        setTimeout(function () { window.location.href = dest; }, 180);
      }
    }, true);

    // Smooth scroll sync on Home menu & non-slide pages (radicals, pronunciation, wordplay, etc.)
    var scrollTimer = null;
    window.addEventListener('scroll', function () {
      if (syncRole !== 'host' || !sbChannel) return;
      if (getCurrentView() === 'lesson') return;
      if (scrollTimer) return;
      scrollTimer = setTimeout(function () {
        scrollTimer = null;
        var maxScroll = Math.max(1, (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0));
        var ratio = Math.round(Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll)) * 1000) / 1000;
        sbChannel.send({ type: 'broadcast', event: 'sync_scroll', payload: { page: getAppRelPage(), ratio: ratio, ts: Date.now() } });
      }, 220);
    }, { passive: true });

    window.setInterval(function () {
      if (syncRole === 'host') broadcastCurrentState(false);
    }, 500);
  }

  function autoRestoreSyncSession() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var urlRoom = (params.get('room') || '').trim().toUpperCase();
      var savedRaw = safeRead(window.sessionStorage, SYNC_STATE_KEY);
      var saved = savedRaw ? JSON.parse(savedRaw) : null;

      if (saved && saved.role === 'host' && saved.room) {
        connectRoom('host', saved.room);
      } else if (urlRoom) {
        connectRoom('viewer', urlRoom);
      } else if (saved && saved.role === 'viewer' && saved.room) {
        connectRoom('viewer', saved.room);
      }

      var pendingRaw = safeRead(window.sessionStorage, SYNC_PENDING_KEY);
      if (pendingRaw) {
        safeDel(window.sessionStorage, SYNC_PENDING_KEY);
        var pending = JSON.parse(pendingRaw);
        setTimeout(function () { applyRemoteState(pending); }, 450);
      }
    } catch (e) {}
  }

  function startObserver() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    var obs = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) hardenMediaNode(m.addedNodes[j]);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    injectStyle();
    if (document.body) {
      if (!isTeacherAdmin()) document.body.classList.add('nhung-l1-active');
      hardenMediaNode(document.body);
      buildSyncUI();
      startObserver();
    }
    attachGuards();
    hookHostNavigation();
    hookHostAudio();
    hookHostDrawing();
    hookHostPopupsAndQuizzes();
    hookUniversalCoBrowsing();
    hookUniversalAudioPrototypes();
    autoRestoreSyncSession();

    // Unlock viewer audio on first user interaction anywhere on page
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      document.addEventListener(ev, markViewerAudioUnlocked, { once: true, capture: true });
    });

    window.addEventListener('resize', function () {
      if (syncRole === 'viewer') renderViewerStrokes(getCurrentSlideIndex());
    });

    window.addEventListener('storage', function () {
      if (document.body) {
        if (isTeacherAdmin()) document.body.classList.remove('nhung-l1-active');
        else document.body.classList.add('nhung-l1-active');
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
