/* ==========================================================================
   音乐艺术感首页 · 交互脚本
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 浮动音符背景 ---------- */
  var canvas = document.getElementById('notes-canvas');
  var ctx = canvas && canvas.getContext('2d');
  var notes = [];
  var symbols = ['♪', '♫', '♬', '♩', '♭', '♯', '𝄞', '♮'];

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function spawn(count) {
    if (!canvas || !ctx) return;
    for (var i = 0; i < count; i++) {
      notes.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 40,
        s: 14 + Math.random() * 26,
        sp: 0.25 + Math.random() * 0.7,
        sway: 0.4 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        o: 0.06 + Math.random() * 0.22,
        sym: symbols[Math.floor(Math.random() * symbols.length)]
      });
    }
  }
  spawn(26);

  function draw() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      n.y -= n.sp;
      n.phase += 0.012;
      var x = n.x + Math.sin(n.phase) * 22 * n.sway;
      ctx.save();
      ctx.globalAlpha = n.o;
      ctx.fillStyle = '#e6c66a';
      ctx.font = n.s + 'px "Noto Serif SC", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.sym, x, n.y);
      ctx.restore();
      if (n.y < -60) { notes.splice(i, 1); i--; }
    }
    if (notes.length < 40 && Math.random() < 0.02) spawn(1);
    requestAnimationFrame(draw);
  }
  if (!reduceMotion) draw();

  /* ---------- 2. 导航滚动状态 ---------- */
  var nav = document.getElementById('topnav');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    highlightNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 高亮当前区块 */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  function highlightNav() {
    var pos = window.scrollY + 120;
    var currentId = null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= pos) currentId = sections[i].id;
    }
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
    });
  }

  /* ---------- 3. 移动端菜单 ---------- */
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
    });
    links.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.classList.remove('open');
      }
    });
  }

  /* ---------- 4. 滚动显现 ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 5. 减少动效偏好 ---------- */
  if (reduceMotion) document.documentElement.classList.add('no-motion');

  /* ---------- 6. 留言板 → 已迁移至下方「9. 登录 / 留言 / 编辑」 ---------- */

  /* ---------- 7. 音乐盒（点击播放轻柔旋律） ---------- */
  var playBtn = document.getElementById('music-toggle');
  var playing = false;
  var audioCtx = null;
  var melodyTimer = null;
  var melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 659.25];
  var labelEl = playBtn && playBtn.querySelector('span');

  function tone(freq, t, dur) {
    if (!audioCtx) return;
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o.type = 'triangle';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function step(i) {
    if (!audioCtx) return;
    var now = audioCtx.currentTime + 0.02;
    tone(melody[i % melody.length], now, 0.9);
  }
  function startMusic() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    var i = 0;
    step(0);
    melodyTimer = setInterval(function () { step(++i); }, 520);
  }
  function stopMusic() {
    if (melodyTimer) { clearInterval(melodyTimer); melodyTimer = null; }
  }
  if (playBtn) playBtn.addEventListener('click', function () {
    playing = !playing;
    if (playing) {
      startMusic();
      playBtn.classList.add('playing');
      if (labelEl) labelEl.textContent = '暂停音乐';
    } else {
      stopMusic();
      playBtn.classList.remove('playing');
      if (labelEl) labelEl.textContent = '播放音乐';
    }
  });

  /* ---------- 8. 页脚年份 ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- 8.5 练耳 App 链接（绝对网址占位，改 supabase-config.js 的 appUrl 即可） ---------- */
  var appUrl = (window.SITE_CONFIG && window.SITE_CONFIG.appUrl) || 'https://YOUR-APP-DOMAIN.example';
  document.querySelectorAll('a[data-app-link]').forEach(function (a) { a.href = appUrl; });

  /* ==========================================================
     9. 登录 / 权限 / 云端留言 / 管理员编辑
     ========================================================== */
  var Auth = window.Auth;
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2200);
  }

  // —— 登录弹窗 ——
  var authModal = document.getElementById('auth-modal');
  var authForm = document.getElementById('auth-form');
  var authEmail = document.getElementById('auth-email');
  var authPassword = document.getElementById('auth-password');
  var authName = document.getElementById('auth-name');
  var authNameField = document.getElementById('auth-name-field');
  var authTitle = document.getElementById('auth-title');
  var authSub = document.getElementById('auth-sub');
  var authMsg = document.getElementById('auth-msg');
  var authTip = document.getElementById('auth-tip');
  var authSwitch = document.getElementById('auth-switch');
  var authSwitchText = document.getElementById('auth-switch-text');
  var authSubmit = document.getElementById('auth-submit');
  var authClose = document.getElementById('auth-close');
  var authMode = 'signin';

  function setAuthMsg(msg) { if (authMsg) authMsg.textContent = msg || ''; }
  function openAuth(mode) {
    authMode = mode || 'signin';
    setAuthMsg('');
    var isSignup = authMode === 'signup';
    if (authTitle) authTitle.textContent = isSignup ? '创建账号' : '欢迎回来';
    if (authSub) authSub.textContent = isSignup ? '注册后即可留言互动' : '登录后即可留言互动';
    if (authSubmit) authSubmit.textContent = isSignup ? '注 册' : '登 录';
    if (authSwitchText) authSwitchText.textContent = isSignup ? '已有账号？' : '还没有账号？';
    if (authSwitch) authSwitch.textContent = isSignup ? '直接登录' : '立即注册';
    if (authNameField) authNameField.hidden = !isSignup;
    if (authTip) {
      authTip.textContent = Auth.configured ? '云端账号 · 数据将同步到 Supabase' : '本地模式 · 未连接云端（数据仅存本机）';
    }
    if (authModal) authModal.hidden = false;
    if (authEmail) authEmail.focus();
  }
  function closeAuth() { if (authModal) authModal.hidden = true; }

  if (authClose) authClose.addEventListener('click', closeAuth);
  if (authModal) authModal.addEventListener('click', function (e) { if (e.target === authModal) closeAuth(); });
  if (authSwitch) authSwitch.addEventListener('click', function (e) { e.preventDefault(); openAuth(authMode === 'signup' ? 'signin' : 'signup'); });

  if (authForm) authForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = (authEmail && authEmail.value || '').trim();
    var password = (authPassword && authPassword.value || '');
    var name = (authName && authName.value || '').trim();
    if (!email) { setAuthMsg('请输入邮箱'); return; }
    if (password.length < 6) { setAuthMsg('密码至少需要 6 位'); return; }
    var btn = authSubmit;
    if (btn) { btn.disabled = true; btn.textContent = '处理中…'; }
    setAuthMsg('');
    var p = authMode === 'signup' ? Auth.signUp(email, password, name) : Auth.signIn(email, password);
    p.then(function (r) {
      if (r && r.needsConfirmation) {
        closeAuth();
        toast('注册成功，请先到邮箱里点确认链接后再登录');
        return;
      }
      closeAuth();
      toast(authMode === 'signup' ? '注册成功，欢迎！' : '登录成功，欢迎回来！');
    }).catch(function (err) {
      setAuthMsg(err && err.message ? err.message : '操作失败，请稍后重试');
    }).then(function () {
      if (btn) { btn.disabled = false; }
    });
  });

  // —— 导航登录区 ——
  var navAuth = document.getElementById('nav-auth');
  function renderAuthUI() {
    if (!navAuth) return;
    var u = Auth.getUser();
    if (u) {
      var isAdmin = Auth.isAdmin();
      navAuth.innerHTML =
        '<button class="user-chip" id="user-chip" type="button">' +
          '<span class="user-avatar">' + escapeHtml((u.name || '访').charAt(0)) + '</span>' +
          '<span class="user-meta"><strong>' + escapeHtml(u.name) + '</strong><small>' + (isAdmin ? '超级管理员' : '访客') + '</small></span>' +
          '<i class="fas fa-chevron-down chev"></i>' +
        '</button>' +
        '<div class="user-menu" id="user-menu">' +
          '<button id="logout-btn" type="button"><i class="fas fa-sign-out-alt"></i> 退出登录</button>' +
        '</div>';
      var chip = document.getElementById('user-chip');
      var menu = document.getElementById('user-menu');
      chip.addEventListener('click', function (e) { e.stopPropagation(); menu.classList.toggle('open'); });
      document.getElementById('logout-btn').addEventListener('click', function () { menu.classList.remove('open'); Auth.signOut(); });
    } else {
      navAuth.innerHTML = '<button class="nav-login" id="nav-login" type="button"><i class="fas fa-user"></i> 登录</button>';
      document.getElementById('nav-login').addEventListener('click', function () { openAuth('signin'); });
    }
    updateGuestbookUI();
  }
  document.addEventListener('click', function (e) {
    var menu = document.getElementById('user-menu');
    if (menu && menu.classList.contains('open') && !e.target.closest('.nav-auth')) menu.classList.remove('open');
  });

  // —— 留言板 ——
  var gbForm = document.getElementById('gb-form');
  var gbList = document.getElementById('gb-list');
  var gbName = document.getElementById('gb-name');
  var gbMsg = document.getElementById('gb-msg');
  var gbEmpty = document.getElementById('gb-empty');
  var gbCount = document.getElementById('gb-count');
  var gbHint = document.getElementById('gb-hint');
  var gbSubmit = document.getElementById('gb-submit');
  var gbPrompt = document.getElementById('gb-login-prompt');
  var gbLoginLink = document.getElementById('gb-login-link');

  function updateGuestbookUI() {
    var u = Auth.getUser();
    if (gbPrompt) gbPrompt.classList.toggle('show', !u);
    if (gbSubmit) gbSubmit.disabled = !u;
    if (u && gbName && !gbName.value) gbName.value = u.name || '';
    if (gbHint) gbHint.innerHTML = '<i class="fas fa-circle-info"></i> ' +
      (Auth.configured ? '留言将公开发布，所有访客可见' : '本地模式 · 留言仅存本机浏览器');
  }
  function renderGuestbook() {
    Auth.getMessages().then(function (data) {
      if (!gbList) return;
      gbList.innerHTML = '';
      var list = data || [];
      if (gbCount) gbCount.textContent = list.length;
      if (!list.length) { if (gbEmpty) gbEmpty.style.display = 'block'; return; }
      if (gbEmpty) gbEmpty.style.display = 'none';
      var isAdmin = Auth.isAdmin();
      list.forEach(function (m) {
        var el = document.createElement('div');
        el.className = 'gb-item';
        el.innerHTML =
          '<div class="gb-avatar">' + escapeHtml((m.name || '匿').trim().charAt(0)) + '</div>' +
          '<div class="gb-body">' +
            '<div class="gb-meta"><strong>' + escapeHtml(m.name || '匿名') + '</strong><span>' + escapeHtml(fmtTime(m.time)) + '</span></div>' +
            '<p class="gb-text">' + escapeHtml(m.message) + '</p>' +
          '</div>' +
          (isAdmin ? '<button class="gb-del" data-id="' + m.id + '" title="删除">×</button>' : '');
        gbList.appendChild(el);
      });
    });
  }
  if (gbForm) gbForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = Auth.getUser();
    if (!u) { openAuth('signin'); return; }
    var msg = (gbMsg && gbMsg.value || '').trim();
    if (!msg) { toast('请先写点什么再提交哦～'); return; }
    var name = (gbName && gbName.value || '').trim() || (u.name || '匿名');
    if (gbSubmit) gbSubmit.disabled = true;
    Auth.addMessage(name, msg).then(function () {
      if (gbMsg) gbMsg.value = '';
      renderGuestbook();
      toast('留言已发布');
    }).catch(function (err) {
      toast(err && err.message ? err.message : '发布失败，请稍后重试');
    }).then(function () { if (gbSubmit) gbSubmit.disabled = false; });
  });
  if (gbLoginLink) gbLoginLink.addEventListener('click', function () { openAuth('signin'); });
  if (gbList) gbList.addEventListener('click', function (e) {
    var btn = e.target.closest('.gb-del');
    if (!btn) return;
    if (!window.confirm('确定删除这条留言吗？')) return;
    var id = btn.getAttribute('data-id');
    Auth.deleteMessage(id).then(function () { renderGuestbook(); toast('已删除'); })
      .catch(function (err) { toast(err && err.message ? err.message : '删除失败'); });
  });

  // —— 管理员：内容编辑 ——
  var defaults = {};
  document.querySelectorAll('[data-field]').forEach(function (el) {
    defaults[el.getAttribute('data-field')] = el.textContent.replace(/\s+/g, ' ').trim();
  });
  function applyOverrides() {
    Auth.getOverrides().then(function (map) {
      Object.keys(map || {}).forEach(function (field) {
        var el = document.querySelector('[data-field="' + field + '"]');
        if (el && map[field] != null) el.textContent = map[field];
      });
    });
  }

  var editing = false;
  var editFab = null;
  var editModal = null;
  var editInput = null;
  var editFieldLabel = null;
  var currentField = null;

  function buildEditUI() {
    editFab = document.createElement('button');
    editFab.type = 'button';
    editFab.className = 'edit-fab';
    editFab.innerHTML = '<i class="fas fa-pen"></i><span>编辑内容</span>';
    document.body.appendChild(editFab);
    editFab.addEventListener('click', function () { toggleEditMode(); });

    editModal = document.createElement('div');
    editModal.className = 'edit-modal';
    editModal.hidden = true;
    editModal.innerHTML =
      '<div class="edit-card">' +
        '<h4 id="edit-field-label">编辑内容</h4>' +
        '<textarea class="gb-input" id="edit-input" rows="5"></textarea>' +
        '<div class="edit-actions">' +
          '<button type="button" class="btn btn-ghost" id="edit-reset">恢复默认</button>' +
          '<button type="button" class="btn btn-gold" id="edit-save">保存</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(editModal);
    editFieldLabel = document.getElementById('edit-field-label');
    editInput = document.getElementById('edit-input');
    document.getElementById('edit-save').addEventListener('click', saveEdit);
    document.getElementById('edit-reset').addEventListener('click', resetEdit);
    editModal.addEventListener('click', function (e) { if (e.target === editModal) closeEditor(); });
  }
  function setEditing(on) {
    editing = on;
    document.querySelectorAll('[data-field]').forEach(function (el) {
      el.classList.toggle('editable', on);
    });
    if (editFab) { editFab.classList.toggle('active', on); editFab.querySelector('span').textContent = on ? '完成编辑' : '编辑内容'; }
    if (!on) closeEditor();
  }
  function toggleEditMode() { setEditing(!editing); }
  function openEditor(el) {
    currentField = el.getAttribute('data-field');
    if (editFieldLabel) editFieldLabel.textContent = '编辑 · ' + currentField;
    if (editInput) editInput.value = el.textContent;
    if (editModal) editModal.hidden = false;
    if (editInput) editInput.focus();
  }
  function closeEditor() {
    currentField = null;
    if (editModal) editModal.hidden = true;
  }
  function saveEdit() {
    if (!currentField) return;
    var value = (editInput && editInput.value || '').trim();
    var el = document.querySelector('[data-field="' + currentField + '"]');
    Auth.saveOverride(currentField, value).then(function () {
      if (el) el.textContent = value;
      closeEditor();
      toast('已保存');
    }).catch(function (err) { toast(err && err.message ? err.message : '保存失败'); });
  }
  function resetEdit() {
    if (!currentField) return;
    var el = document.querySelector('[data-field="' + currentField + '"]');
    Auth.removeOverride(currentField).then(function () {
      if (el) el.textContent = defaults[currentField] || '';
      closeEditor();
      toast('已恢复默认');
    }).catch(function (err) { toast(err && err.message ? err.message : '操作失败'); });
  }
  document.addEventListener('click', function (e) {
    if (!editing) return;
    var el = e.target.closest('[data-field]');
    if (el) { e.preventDefault(); openEditor(el); }
  });

  // —— 启动 ——
  function updateEditUI() {
    if (Auth.isAdmin()) {
      if (!editFab) buildEditUI();
      editFab.style.display = '';
    } else {
      setEditing(false);
      if (editFab) editFab.style.display = 'none';
    }
  }

  Auth.onAuthChange(function () {
    renderAuthUI();
    updateEditUI();
    renderGuestbook();
  });

  Auth.init().then(function () {
    renderAuthUI();
    updateEditUI();
    applyOverrides();
    renderGuestbook();
  });
})();
