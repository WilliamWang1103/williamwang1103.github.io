/* ==========================================================================
   登录 / 数据访问层（Supabase 云端 + 本地降级）
   - 配置 Supabase（supabase-config.js 里填了 key）→ 走云端 REST API，不依赖第三方 JS；
   - 未配置 / 云端连不上 → 自动降级为 localStorage 本地模式；
   - 对外暴露 window.Auth。
   ========================================================================== */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var SUPABASE_URL = (cfg.supabaseUrl || '').trim().replace(/\/+$/, '');
  var ANON_KEY = (cfg.supabaseAnonKey || '').trim();
  var ADMIN_EMAIL = (cfg.adminEmail || '').trim().toLowerCase();

  var MODE = (SUPABASE_URL && ANON_KEY) ? 'supabase' : 'local';

  var K_SESSION = 'music_site_session_v1';
  var K_LOCAL_SESSION = 'music_site_local_session_v1';
  var K_USERS = 'music_site_users_v1';
  var K_MSGS = 'music_site_guestbook_v1';
  var K_CONTENT = 'music_site_content_v1';

  var session = null;
  var currentUser = null;
  var listeners = [];

  function storeGet(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function storeSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function storeDel(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function now() { return Date.now(); }

  function hashPwd(s) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, ch;
    for (i = 0; i < s.length; i++) {
      ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }

  function normalizeUser(raw) {
    if (!raw) return null;
    var email = (raw.email || '').toLowerCase();
    var meta = raw.user_metadata || {};
    var name = meta.name || raw.name || (email ? email.split('@')[0] : '访客');
    var role = (ADMIN_EMAIL && email === ADMIN_EMAIL) ? 'admin' : 'visitor';
    return { id: raw.id || email, email: email, name: name, role: role };
  }

  function setCurrentUser(u) {
    currentUser = u;
    listeners.forEach(function (cb) { try { cb(u); } catch (e) {} });
  }

  function api(path, opts) {
    opts = opts || {};
    var headers = { 'apikey': ANON_KEY, 'Content-Type': 'application/json' };
    if (opts.token) headers['Authorization'] = 'Bearer ' + opts.token;
    if (opts.prefer) headers['Prefer'] = opts.prefer;
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 12000);
    return fetch(SUPABASE_URL + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: ctrl.signal
    }).then(function (res) { clearTimeout(timer); return res; });
  }

  function authErrorMessage(res, data) {
    var msg = (data && (data.msg || data.error_description || data.message)) || '';
    if (msg) {
      if (/invalid login credentials/i.test(msg)) return '邮箱或密码错误';
      if (/already registered|user already exists/i.test(msg)) return '该邮箱已注册，请直接登录';
      if (/password should be at least/i.test(msg)) return '密码至少需要 6 位';
      if (/not confirmed/i.test(msg)) return '邮箱尚未验证，请先到邮箱里点确认链接';
      if (/rate limit|too many/i.test(msg)) return '操作太频繁，请稍后再试';
      return msg;
    }
    return '请求失败（' + res.status + '）';
  }

  function saveSession(data) {
    session = {
      token: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: now() + ((data.expires_in || 3600) * 1000),
      user: data.user
    };
    storeSet(K_SESSION, session);
    setCurrentUser(normalizeUser(data.user));
  }

  function clearSession() {
    session = null;
    storeDel(K_SESSION);
    setCurrentUser(null);
  }

  function refreshSession() {
    if (!session || !session.refreshToken) return Promise.reject(new Error('会话已过期，请重新登录'));
    return api('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', body: { refresh_token: session.refreshToken }
    }).then(function (res) {
      if (!res.ok) { clearSession(); throw new Error('会话已过期，请重新登录'); }
      return res.json();
    }).then(function (data) {
      session.token = data.access_token;
      session.refreshToken = data.refresh_token;
      session.expiresAt = now() + ((data.expires_in || 3600) * 1000);
      if (data.user) session.user = data.user;
      storeSet(K_SESSION, session);
      setCurrentUser(normalizeUser(data.user));
      return session.token;
    });
  }

  function ensureToken() {
    if (!session) return Promise.reject(new Error('请先登录'));
    if (session.expiresAt > now() + 5000) return Promise.resolve(session.token);
    return refreshSession().then(function () { return session.token; });
  }

  /* ---------------- 云端：登录 / 注册 / 登出 ---------------- */
  function cloudSignIn(email, password) {
    return api('/auth/v1/token?grant_type=password', {
      method: 'POST', body: { email: email, password: password }
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(authErrorMessage(res, data));
        saveSession(data);
        return currentUser;
      });
    });
  }

  function cloudSignUp(email, password, name) {
    return api('/auth/v1/signup', {
      method: 'POST', body: { email: email, password: password, data: { name: name } }
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok) throw new Error(authErrorMessage(res, data));
        if (data.access_token) { saveSession(data); return { user: currentUser }; }
        return { needsConfirmation: true };
      });
    });
  }

  function cloudSignOut() {
    var p = Promise.resolve();
    if (session && session.token) {
      p = api('/auth/v1/logout', { method: 'POST', token: session.token }).catch(function () {});
    }
    return p.then(function () { clearSession(); });
  }

  function cloudRestore() {
    var s = storeGet(K_SESSION);
    if (!s) return Promise.resolve(null);
    session = s;
    var p = Promise.resolve();
    if (session.expiresAt <= now() + 5000) p = refreshSession().catch(function () { clearSession(); });
    return p.then(function () {
      if (!session) return null;
      return api('/auth/v1/user', { method: 'GET', token: session.token }).then(function (res) {
        if (!res.ok) { clearSession(); return null; }
        return res.json().then(function (u) {
          session.user = u;
          storeSet(K_SESSION, session);
          setCurrentUser(normalizeUser(u));
          return currentUser;
        });
      }).catch(function () { return null; });
    });
  }

  /* ---------------- 云端：网页内容 ---------------- */
  function cloudGetOverrides() {
    return api('/rest/v1/site_content?select=field,value', { method: 'GET' }).then(function (res) {
      if (!res.ok) throw new Error('load failed');
      return res.json();
    }).then(function (rows) {
      var map = {};
      (rows || []).forEach(function (r) { map[r.field] = r.value; });
      return map;
    });
  }

  function cloudSaveOverride(field, value) {
    return ensureToken().then(function (token) {
      return api('/rest/v1/site_content', {
        method: 'POST', token: token, prefer: 'resolution=merge-duplicates',
        body: { field: field, value: value, updated_at: new Date().toISOString() }
      }).then(function (res) {
        if (!res.ok) throw new Error('保存失败（' + res.status + '）');
      });
    });
  }

  function cloudRemoveOverride(field) {
    return ensureToken().then(function (token) {
      return api('/rest/v1/site_content?field=eq.' + encodeURIComponent(field), {
        method: 'DELETE', token: token
      }).then(function (res) {
        if (!res.ok) throw new Error('删除失败（' + res.status + '）');
      });
    });
  }

  /* ---------------- 云端：留言 ---------------- */
  function cloudGetMessages() {
    return api('/rest/v1/guestbook?select=id,name,message,created_at&order=created_at.desc', { method: 'GET' })
      .then(function (res) {
        if (!res.ok) throw new Error('load failed');
        return res.json();
      }).then(function (rows) {
        return (rows || []).map(function (r) {
          return { id: r.id, name: r.name, message: r.message, time: new Date(r.created_at).getTime() };
        });
      });
  }

  function cloudAddMessage(name, message) {
    return ensureToken().then(function (token) {
      return api('/rest/v1/guestbook', {
        method: 'POST', token: token, prefer: 'return=representation',
        body: { user_id: session.user.id, name: name, message: message }
      }).then(function (res) {
        if (!res.ok) throw new Error('发布失败（' + res.status + '）');
      });
    });
  }

  function cloudDeleteMessage(id) {
    return ensureToken().then(function (token) {
      return api('/rest/v1/guestbook?id=eq.' + encodeURIComponent(id), {
        method: 'DELETE', token: token
      }).then(function (res) {
        if (!res.ok) throw new Error('删除失败（' + res.status + '）');
      });
    });
  }

  /* ---------------- 本地模式 ---------------- */
  function localUsers() { return storeGet(K_USERS) || []; }
  function localSaveUsers(list) { storeSet(K_USERS, list); }

  function localSignUp(email, password, name) {
    email = email.toLowerCase();
    var users = localUsers();
    if (users.some(function (u) { return u.email === email; })) {
      return Promise.reject(new Error('该邮箱已注册，请直接登录'));
    }
    var isFirst = users.length === 0;
    var role = (ADMIN_EMAIL && email === ADMIN_EMAIL) ? 'admin' : (isFirst ? 'admin' : 'visitor');
    var user = { id: 'u' + now(), email: email, name: name || email.split('@')[0], passwordHash: hashPwd(password), role: role };
    users.push(user);
    localSaveUsers(users);
    storeSet(K_LOCAL_SESSION, user.id);
    setCurrentUser({ id: user.id, email: user.email, name: user.name, role: user.role });
    return Promise.resolve({ user: currentUser });
  }

  function localSignIn(email, password) {
    email = email.toLowerCase();
    var users = localUsers();
    var u = null;
    for (var i = 0; i < users.length; i++) { if (users[i].email === email) { u = users[i]; break; } }
    if (!u || u.passwordHash !== hashPwd(password)) return Promise.reject(new Error('邮箱或密码错误'));
    storeSet(K_LOCAL_SESSION, u.id);
    setCurrentUser({ id: u.id, email: u.email, name: u.name, role: u.role });
    return Promise.resolve(currentUser);
  }

  function localSignOut() {
    storeDel(K_LOCAL_SESSION);
    setCurrentUser(null);
    return Promise.resolve();
  }

  function localRestore() {
    var uid = storeGet(K_LOCAL_SESSION);
    if (uid) {
      var users = localUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].id === uid) {
          setCurrentUser({ id: users[i].id, email: users[i].email, name: users[i].name, role: users[i].role });
          break;
        }
      }
    }
    return Promise.resolve(currentUser);
  }

  function localGetOverrides() { return Promise.resolve(storeGet(K_CONTENT) || {}); }
  function localSaveOverride(field, value) {
    var map = storeGet(K_CONTENT) || {};
    map[field] = value;
    storeSet(K_CONTENT, map);
    return Promise.resolve();
  }
  function localRemoveOverride(field) {
    var map = storeGet(K_CONTENT) || {};
    delete map[field];
    storeSet(K_CONTENT, map);
    return Promise.resolve();
  }

  function localGetMessages() {
    var list = storeGet(K_MSGS) || [];
    return Promise.resolve(list.map(function (m) {
      return { id: m.id, name: m.name, message: m.message || m.msg, time: m.time || Date.now() };
    }));
  }
  function localAddMessage(name, message) {
    var list = storeGet(K_MSGS) || [];
    list.push({ id: now() + '' + Math.random().toString(16).slice(2, 6), name: name, message: message, time: now() });
    storeSet(K_MSGS, list);
    return Promise.resolve();
  }
  function localDeleteMessage(id) {
    var list = (storeGet(K_MSGS) || []).filter(function (m) { return m.id !== id; });
    storeSet(K_MSGS, list);
    return Promise.resolve();
  }

  /* ---------------- 统一出口 ---------------- */
  function friendly(p) {
    return p.catch(function (e) {
      if (e && (e.name === 'AbortError' || /fetch|network|failed|load failed/i.test(e.message))) {
        throw new Error('网络连接失败或超时，请稍后重试');
      }
      throw e;
    });
  }

  var api_ = {
    mode: MODE,
    configured: MODE === 'supabase',

    init: function () { return MODE === 'supabase' ? cloudRestore() : localRestore(); },

    onAuthChange: function (cb) {
      listeners.push(cb);
      return function () { listeners = listeners.filter(function (f) { return f !== cb; }); };
    },
    getUser: function () { return currentUser; },
    isAdmin: function () { return !!(currentUser && currentUser.role === 'admin'); },

    signIn: function (e, p) { return friendly(MODE === 'supabase' ? cloudSignIn(e, p) : localSignIn(e, p)); },
    signUp: function (e, p, n) { return friendly(MODE === 'supabase' ? cloudSignUp(e, p, n) : localSignUp(e, p, n)); },
    signOut: function () { return MODE === 'supabase' ? cloudSignOut() : localSignOut(); },

    getOverrides: function () {
      return MODE === 'supabase'
        ? cloudGetOverrides().catch(function () { return storeGet(K_CONTENT) || {}; })
        : localGetOverrides();
    },
    saveOverride: function (f, v) { return friendly(MODE === 'supabase' ? cloudSaveOverride(f, v) : localSaveOverride(f, v)); },
    removeOverride: function (f) { return friendly(MODE === 'supabase' ? cloudRemoveOverride(f) : localRemoveOverride(f)); },

    getMessages: function () {
      return MODE === 'supabase'
        ? cloudGetMessages().catch(function () { return localGetMessages(); })
        : localGetMessages();
    },
    addMessage: function (n, m) { return friendly(MODE === 'supabase' ? cloudAddMessage(n, m) : localAddMessage(n, m)); },
    deleteMessage: function (id) { return friendly(MODE === 'supabase' ? cloudDeleteMessage(id) : localDeleteMessage(id)); }
  };

  window.Auth = api_;
})();
