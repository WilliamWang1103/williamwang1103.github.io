/* ============================================================
   默认内容（课表 + 论文节点）
   ============================================================ */
const DEFAULT_CONTENT = {
  profile: {
    name: "王向辉",
    title: "副教授 · 音乐理论教师",
    affiliation: "内蒙古民族大学音乐学院",
    photo: "",
    meta1: "和声学 · 视唱练耳 · 音乐分析",
    meta2: "JavaScript · Web Audio · AI",
    meta3: "内蒙古 · 通辽"
  },
  hero: {
    kicker: "音乐理论 · 内蒙古民族大学音乐学院",
    titleLine1: "形而上者谓之道，",
    titleLine2: "形而下者谓之器。",
    quoteSource: "——《周易·系辞上》",
    subtitle: "副教授，讲授和声学、视唱练耳、音乐史与音乐作品分析。目前练耳 App 已上线；视唱、和声学、基本乐理、中国基本乐理等工具，正在陆续打磨。全部基于 Web Audio，浏览器打开即用。"
  },
  tools: [
    { status: "live", badge: "已上线", title: "练耳 App",
      desc: "单音 / 音程 / 和弦 / 节奏 / 旋律听辨 · AI 学习分析 · 错题与数据管理 · MIDI 支持。",
      url: "https://williamwang1103.github.io/eartraining-dark2026/" },
    { status: "soon", badge: "开发中", title: "视唱 App", desc: "浏览器麦克风 + 实时音高检测，视唱练习与音准反馈。", url: "" },
    { status: "live", badge: "已上线", title: "和声学 App",
      desc: "正三和弦 / 属七和弦 / 副三和弦的构建与连接 · 四部写作、和声分析训练。",
      url: "https://williamwang1103.github.io/harmony-practice/" },
    { status: "soon", badge: "规划中", title: "基本乐理 App", desc: "音名、时值、调号、音阶与常用记号的自测与速查。", url: "" },
    { status: "soon", badge: "规划中", title: "中国基本乐理 App", desc: "五声、律吕、传统记谱与民族调式入门。", url: "" },
    { status: "soon", badge: "规划中", title: "音乐史 App", desc: "考研必考 · 中西音乐史脉络梳理、考点速记与作品听辨自测。", url: "" },
    { status: "soon", badge: "规划中", title: "曲式分析 App", desc: "考研必考 · 曲式结构辨析、典型谱例分析与段落划分训练。", url: "" }
  ],
  cv: {
    study: [
      { time: "2018–2019", title: "美国 UNCG 音乐视觉表演艺术学院", desc: "作曲系 · 国家公派访学" },
      { time: "2004–2007", title: "吉林艺术学院音乐学院", desc: "音乐学 · 硕士" },
      { time: "1998–2003", title: "内蒙古民族大学音乐学院", desc: "音乐教育 · 学士" }
    ],
    work: [
      { time: "2007–至今", title: "内蒙古民族大学音乐学院 · 副教授", desc: "视唱练耳、和声学、和声分析、配器、中外音乐史、电脑制谱 · 本科与研究生课程" },
      { time: "2019–2023", title: "音乐教育系主任 · 音乐理论与音乐教育教研室主任", desc: "" },
      { time: "2018", title: "UNCG 访学 · 中美交流演出对接", desc: "协同组织中国人民对外友好协会与内蒙古民族艺术剧院赴美 8 场演出" }
    ]
  },
  news: [
    { date: "2026.11", title: "练耳 App AI 学习分析模块已可用", tag: "App" },
    { date: "2026.10", title: "和声学课堂谱例集 · 秋季学期更新", tag: "教学" },
    { date: "2026.09", title: "笔记：听觉训练中的“结构感”", tag: "笔记" }
  ],
  calendar: {
    term: {
      name: "2026-2027 学年 秋季学期",
      startDate: "2026-08-31",
      totalWeeks: 20
    },
    periods: [
      { no: 1,  start: "07:50", end: "08:35" },
      { no: 2,  start: "08:45", end: "09:30" },
      { no: 3,  start: "09:50", end: "10:35" },
      { no: 4,  start: "10:45", end: "11:30" },
      { no: 5,  start: "14:30", end: "15:15" },
      { no: 6,  start: "15:25", end: "16:10" },
      { no: 7,  start: "16:30", end: "17:15" },
      { no: 8,  start: "17:25", end: "18:10" },
      { no: 9,  start: "19:00", end: "19:45" },
      { no: 10, start: "19:55", end: "20:40" }
    ],
    weeklySchedule: [
      // --- 和声学 1 ---
      { id: "s1", course: "和声学1", className: "25音乐表演(38人)", location: "逸夫303", day: 1, startPeriod: 1, endPeriod: 2, weeks: "1-4,7-9单周,10-16,17,18", color: "orange" },
      { id: "s2", course: "和声学1", className: "25音乐表演(38人)", location: "逸夫303", day: 3, startPeriod: 5, endPeriod: 6, weeks: "9", color: "orange" },
      
      // --- 视唱练耳 1 (卓越) ---
      { id: "s3", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫303", day: 2, startPeriod: 1, endPeriod: 2, weeks: "7", color: "blue" },
      { id: "s4", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫302", day: 2, startPeriod: 1, endPeriod: 2, weeks: "9-10", color: "blue" },
      { id: "s5", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫302", day: 4, startPeriod: 1, endPeriod: 2, weeks: "6,7,9,10,12,17", color: "blue" },
      { id: "s6", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫425", day: 1, startPeriod: 3, endPeriod: 4, weeks: "9", color: "blue" },
      { id: "s7", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫302", day: 3, startPeriod: 5, endPeriod: 6, weeks: "13", color: "blue" },
      { id: "s8", course: "视唱练耳1(卓越)", className: "26音乐(卓越)(20人)", location: "逸夫302", day: 3, startPeriod: 7, endPeriod: 8, weeks: "9", color: "blue" },
      
      // --- 视唱练耳 3 (26音乐学3) ---
      { id: "s9", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫302", day: 3, startPeriod: 1, endPeriod: 2, weeks: "7-9单周,10-16,18", color: "green" },
      { id: "s10", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫302", day: 6, startPeriod: 1, endPeriod: 2, weeks: "6", color: "green" },
      { id: "s11", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫303", day: 6, startPeriod: 3, endPeriod: 4, weeks: "9", color: "green" },
      { id: "s12", course: "视唱练耳3", className: "26音乐学3(31人)", location: "逸夫402", day: 5, startPeriod: 5, endPeriod: 6, weeks: "3,6,7,9,11,12,13,14,15,16,17", color: "green" },
      { id: "s13", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫302", day: 6, startPeriod: 5, endPeriod: 6, weeks: "9", color: "green" },
      { id: "s14", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫402", day: 3, startPeriod: 5, endPeriod: 6, weeks: "12", color: "green" },
      { id: "s15", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫302", day: 7, startPeriod: 5, endPeriod: 6, weeks: "9", color: "green" },
      { id: "s16", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫402", day: 4, startPeriod: 7, endPeriod: 8, weeks: "14", color: "green" },
      { id: "s17", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫303", day: 5, startPeriod: 7, endPeriod: 8, weeks: "6,7,9,11,12,13,14,15,16", color: "green" },
      { id: "s18", course: "视唱练耳3", className: "26音乐学3(24人)", location: "逸夫303", day: 6, startPeriod: 7, endPeriod: 8, weeks: "9", color: "green" },

      // --- 视唱练耳 1 (23人) ---
      { id: "s19", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫302", day: 3, startPeriod: 1, endPeriod: 2, weeks: "7-9单周,10-16", color: "blue" },
      { id: "s20", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫302", day: 6, startPeriod: 1, endPeriod: 2, weeks: "6", color: "blue" },
      { id: "s21", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫303", day: 6, startPeriod: 3, endPeriod: 4, weeks: "9", color: "blue" },
      { id: "s22", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫402", day: 3, startPeriod: 5, endPeriod: 6, weeks: "12", color: "blue" },
      { id: "s23", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫303", day: 6, startPeriod: 5, endPeriod: 6, weeks: "9", color: "blue" },
      { id: "s24", course: "视唱练耳1", className: "26音乐学3(23人)", location: "逸夫303", day: 5, startPeriod: 7, endPeriod: 8, weeks: "6,7,9,11,12,13,14,15,16", color: "blue" },
      
      // --- AI+音乐制作 ---
      { id: "s25", course: "AI+音乐制作与民族音乐欣赏", className: "39人", location: "逸夫328", day: 7, startPeriod: 1, endPeriod: 4, weeks: "7-12", color: "purple" }
    ],
    /* 按时间节点录入的论文事件 */
    events: [
      { id: "e1", title: "毕业论文：选导师截止", date: "2026-10-16", kind: "thesis" },
      { id: "e2", title: "学年论文：分配导师截止", date: "2026-10-20", kind: "thesis" },
      { id: "e3", title: "毕业论文：选题、开题截止", date: "2026-11-30", kind: "thesis" },
      { id: "e4", title: "学年论文：终稿、评阅、完成", date: "2027-01-05", kind: "thesis" },
      { id: "e5", title: "毕业论文：1稿截止", date: "2027-01-15", kind: "thesis" },
      { id: "e6", title: "毕业论文：2-N稿截止", date: "2027-03-30", kind: "thesis" },
      { id: "e7", title: "毕业论文：终稿、答辩", date: "2027-04-15", kind: "thesis" },
      { id: "e8", title: "毕业论文：教师评阅、优秀论文、完成", date: "2027-04-30", kind: "thesis" }
    ],
    /* 论文指导：分组 → 起止 → 节点 → 学生 */
    thesis: [
      {
        group: "毕业设计",
        start: "2026-10-16",
        end: "2027-04-30",
        milestones: [
          { label: "选题开题", date: "2026-11-30" },
          { label: "一稿", date: "2027-01-15" },
          { label: "二稿", date: "2027-03-30" },
          { label: "答辩", date: "2027-04-15" }
        ],
        students: [
          { name: "于长平", id: "239140141056" },
          { name: "高心怡", id: "239140141065" },
          { name: "森敦", id: "239140142022" }
        ]
      },
      {
        group: "学年论文",
        start: "2026-10-20",
        end: "2027-01-05",
        milestones: [
          { label: "分配导师", date: "2026-10-20" },
          { label: "终稿评阅", date: "2027-01-05" }
        ],
        students: [
          { name: "李婷", id: "249140141091" },
          { name: "武天宇", id: "249140141008" },
          { name: "包文婷", id: "249140141030" }
        ]
      }
    ]
  },
  guestbook: { repo: "WilliamWang1103/williamwang1103.github.io", label: "💬 guestbook" },
  footer: {
    copyright: "© 2026 王向辉 · 内蒙古民族大学音乐学院",
    tech: "GitHub Pages · Web Audio · 手写代码"
  }
};

/* 本机草稿优先于线上 content.js：编辑改完立刻落 localStorage，刷新不丢 */
/* v4：内容已固化为导出的 content.js（含照片/资讯/事件），忽略更早的旧草稿 */
const DRAFT_KEY = 'music_site_content_v4';
function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    return o && o.content ? o : null;
  } catch (e) { return null; }
}
const DRAFT = readDraft();

const SITE_CONTENT = DRAFT
  ? DRAFT.content
  : (typeof window.SITE_CONTENT !== "undefined")
    ? window.SITE_CONTENT
    : JSON.parse(JSON.stringify(DEFAULT_CONTENT));

/* 旧草稿缺新字段时用默认值补齐（只补对象里缺失的键，不动数组） */
function fillMissing(target, def) {
  Object.keys(def).forEach(k => {
    if (!(k in target) || target[k] == null) {
      target[k] = JSON.parse(JSON.stringify(def[k]));
    } else if (
      def[k] && typeof def[k] === 'object' && !Array.isArray(def[k]) &&
      target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])
    ) {
      fillMissing(target[k], def[k]);
    }
  });
  return target;
}
fillMissing(SITE_CONTENT, DEFAULT_CONTENT);

/* ============================================================
   工具函数
   ============================================================ */
function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function setPath(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (!(k in cur)) cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}
function fmtDate(d) { return (d.getMonth() + 1) + '.' + d.getDate(); }
function parseLocalDate(s) {
  if (!s) return null;
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function escapeHtml(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}
function getBlock(startTime) {
  const h = parseInt((startTime || "00:00").split(':')[0], 10);
  if (h < 12) return "morning";
  if (h < 18) return "afternoon";
  return "evening";
}
function getBlockLabel(block) {
  return { morning: "上午", afternoon: "下午", evening: "晚上" }[block] || "";
}

/* 周次解析引擎：支持 "1-4,7-9单周,10-16" 格式 */
function parseWeeks(str) {
  if (!str || !str.trim()) return []; 
  str = String(str).trim();
  const result = new Set();
  const parts = str.split(/[,，]/);
  for (let part of parts) {
    part = part.trim();
    if (!part) continue;
    if (part.includes('单周') || part.includes('双周')) {
      const isOdd = part.includes('单周');
      const range = part.replace('单周', '').replace('双周', '');
      if (range.includes('-')) {
        let [a, b] = range.split('-').map(Number);
        if (a > b) [a, b] = [b, a];
        for (let i = a; i <= b; i++) {
          if (isOdd && i % 2 !== 0) result.add(i);
          if (!isOdd && i % 2 === 0) result.add(i);
        }
      } else {
        const n = Number(range);
        if (n) {
          if (isOdd && n % 2 !== 0) result.add(n);
          if (!isOdd && n % 2 === 0) result.add(n);
        }
      }
    } else if (part.includes('-')) {
      let [a, b] = part.split('-').map(Number);
      if (a > b) [a, b] = [b, a];
      for (let i = a; i <= b; i++) result.add(i);
    } else {
      const n = Number(part);
      if (n) result.add(n);
    }
  }
  return Array.from(result).sort((a, b) => a - b);
}

/* ============================================================
   渲染
   ============================================================ */
function renderAll() {
  document.querySelectorAll('[data-bind]').forEach(el => {
    const v = getPath(SITE_CONTENT, el.dataset.bind);
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll('[data-bind-img]').forEach(el => {
    const v = getPath(SITE_CONTENT, el.dataset.bindImg);
    if (v && v.trim()) {
      el.src = v;
      el.style.display = 'block';
      const ph = el.parentElement.querySelector('.photo-placeholder');
      if (ph) ph.remove();
    } else {
      el.style.display = 'none';
      if (!el.parentElement.querySelector('.photo-placeholder')) {
        const ph = document.createElement('div');
        ph.className = 'photo-placeholder';
        ph.textContent = (SITE_CONTENT.profile.name || '·').slice(0, 1);
        el.parentElement.insertBefore(ph, el.nextSibling);
      }
    }
  });

  const tg = document.getElementById('toolGrid');
  tg.innerHTML = '';
  SITE_CONTENT.tools.forEach((t, i) => {
    const isLive = t.status === 'live';
    const card = document.createElement(isLive ? 'a' : 'div');
    card.className = 'tool-card ' + t.status;
    if (isLive) { card.href = t.url || '#'; card.target = '_blank'; card.rel = 'noopener'; }
    card.innerHTML = `
      <span class="badge" data-bind="tools.${i}.badge">${t.badge || ''}</span>
      <h3 data-bind="tools.${i}.title">${t.title || ''}</h3>
      <p data-bind="tools.${i}.desc">${t.desc || ''}</p>
      <span class="go">${isLive ? '进入练习 →' : '即将上线'}</span>
    `;
    tg.appendChild(card);
  });

  const renderCV = (arr, id, prefix) => {
    const box = document.getElementById(id);
    box.innerHTML = '';
    arr.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'tl-item';
      el.innerHTML = `
        <time data-bind="${prefix}.${i}.time">${item.time || ''}</time>
        <b data-bind="${prefix}.${i}.title">${item.title || ''}</b>
        ${item.desc ? `<p data-bind="${prefix}.${i}.desc">${item.desc}</p>` : ''}
      `;
      box.appendChild(el);
    });
  };
  renderCV(SITE_CONTENT.cv.study, 'cvStudy', 'cv.study');
  renderCV(SITE_CONTENT.cv.work, 'cvWork', 'cv.work');

  const nf = document.getElementById('newsFeed');
  nf.innerHTML = '';
  SITE_CONTENT.news.forEach((n, i) => {
    const el = document.createElement('div');
    el.className = 'feed-item';
    el.innerHTML = `
      <div class="feed-date" data-bind="news.${i}.date">${n.date || ''}</div>
      <div class="feed-title" data-bind="news.${i}.title">${n.title || ''}</div>
      <div class="feed-tag" data-bind="news.${i}.tag">${n.tag || ''}</div>
    `;
    nf.appendChild(el);
  });

  bindTermSettings();
  renderThesis();
  renderWeekSchedule();
  initUtterances();

  if (document.body.classList.contains('edit-mode')) bindEditables();
}

/* ============================================================
   教学日历
   ============================================================ */
let viewingWeek = null;
let calMode = 'week';          // 'week' | 'month'
let viewingMonth = null;       // { year, month }，month 为 0-11

function getCurrentMonth() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}
function getViewingMonth() {
  return viewingMonth || getCurrentMonth();
}
function shiftMonth(year, month, delta) {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}
function daySerial(y, m, d) {
  return Math.floor(Date.UTC(y, m, d) / 86400000);
}
function dateSerial(dt) {
  return daySerial(dt.getFullYear(), dt.getMonth(), dt.getDate());
}
function weekNoForDate(term, dt) {
  const start = parseLocalDate(term.startDate);
  if (!start) return null;
  const diff = dateSerial(dt) - dateSerial(start);
  if (diff < 0) return null;
  const w = Math.floor(diff / 7) + 1;
  if (w < 1 || w > (term.totalWeeks || 1)) return null;
  return w;
}

function getCurrentWeek(term) {
  const start = parseLocalDate(term.startDate);
  if (!start) return 1;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today - start) / 86400000);
  const w = Math.floor(diff / 7) + 1;
  return Math.max(1, Math.min(term.totalWeeks || 1, w));
}
function getViewingWeek(term) {
  return viewingWeek != null ? viewingWeek : getCurrentWeek(term);
}
function getWeekRange(term, weekNo) {
  const start = parseLocalDate(term.startDate);
  const ws = new Date(start);
  ws.setDate(ws.getDate() + (weekNo - 1) * 7);
  const we = new Date(ws);
  we.setDate(we.getDate() + 6);
  return { start: ws, end: we };
}

function renderWeekSchedule() {
  const wsGridEl = document.getElementById('wsGrid');
  const monthGridEl = document.getElementById('monthGrid');
  const weekMeta = document.getElementById('termWeekMeta');
  const monthMeta = document.getElementById('termMonthMeta');
  const calNav = document.getElementById('calNav');
  if (calNav) calNav.dataset.mode = calMode;

  if (calMode === 'month') {
    if (wsGridEl) wsGridEl.hidden = true;
    if (monthGridEl) monthGridEl.hidden = false;
    if (weekMeta) weekMeta.hidden = true;
    if (monthMeta) monthMeta.hidden = false;
    renderMonthSchedule();
    const termM = SITE_CONTENT.calendar.term;
    const weekNoM = getViewingWeek(termM);
    renderWeekEvents(weekNoM, getWeekRange(termM, weekNoM));
    renderCalStats();
    return;
  }

  if (wsGridEl) wsGridEl.hidden = false;
  if (monthGridEl) monthGridEl.hidden = true;
  if (weekMeta) weekMeta.hidden = false;
  if (monthMeta) monthMeta.hidden = true;

  const term = SITE_CONTENT.calendar.term;
  const periods = SITE_CONTENT.calendar.periods;
  const schedule = SITE_CONTENT.calendar.weeklySchedule;
  const weekNo = getViewingWeek(term);
  const range = getWeekRange(term, weekNo);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const inRange = today >= range.start && today <= range.end;
  const todayIdx = inRange ? (today.getDay() + 6) % 7 : -1;

  document.getElementById('curWeekLabel').textContent = weekNo;
  document.getElementById('weekRange').textContent = fmtDate(range.start) + ' – ' + fmtDate(range.end);

  const grid = document.getElementById('wsGrid');
  grid.innerHTML = '';
  grid.style.gridTemplateRows = 'auto repeat(' + periods.length + ', minmax(58px, auto))';

  const corner = document.createElement('div');
  corner.className = 'ws-cell head';
  corner.textContent = '节次';
  grid.appendChild(corner);

  const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  dayNames.forEach((d, i) => {
    const el = document.createElement('div');
    el.className = 'ws-cell head' + (i === todayIdx ? ' today' : '');
    const dt = new Date(range.start);
    dt.setDate(dt.getDate() + i);
    el.innerHTML = d + '<small>' + fmtDate(dt) + '</small>';
    grid.appendChild(el);
  });

  periods.forEach((p, i) => {
    const block = getBlock(p.start);
    const prevBlock = i > 0 ? getBlock(periods[i - 1].start) : '';
    const isBlockFirst = i === 0 || prevBlock !== block;
    const isGroupEnd = (p.no % 2 === 0) || i === periods.length - 1;

    const label = document.createElement('div');
    label.className = 'ws-cell period-label' + (isGroupEnd ? ' period-group-end' : '');
    label.dataset.block = block;
    let html = '<div class="blk"></div>';
    if (isBlockFirst) html += `<span class="blk-name">${getBlockLabel(block)}</span>`;
    html += `<b>${p.no}</b><small>${p.start}</small>`;
    label.innerHTML = html;
    grid.appendChild(label);

    for (let d = 1; d <= 7; d++) {
      const cell = document.createElement('div');
      cell.className = 'ws-cell';
      cell.dataset.day = d;
      cell.dataset.period = p.no;
      grid.appendChild(cell);
    }
  });

  const thisWeekCourses = schedule.filter(c => parseWeeks(c.weeks).includes(weekNo));
  
  const groups = {};
  thisWeekCourses.forEach(c => {
    const key = c.day + '-' + c.startPeriod + '-' + c.endPeriod;
    if (!groups[key]) groups[key] = [];
    groups[key].push(c);
  });

  Object.values(groups).forEach(group => {
    const len = group.length;
    group.forEach((c, index) => {
      const startRow = periods.findIndex(p => p.no === c.startPeriod);
      const endRow = periods.findIndex(p => p.no === c.endPeriod);
      if (startRow < 0 || endRow < 0) return;
      
      const card = document.createElement('div');
      card.className = 'ws-course' + (c.color ? ' c-' + c.color : '');
      card.style.gridColumn = (c.day + 1) + ' / ' + (c.day + 2);
      card.style.gridRow = (startRow + 2) + ' / ' + (endRow + 3);
      card.dataset.courseId = c.id;
      
      if (len > 1) {
        card.style.width = `calc(${100 / len}% - 6px)`;
        if (index === 0) card.style.justifySelf = 'start';
        else if (index === len - 1) card.style.justifySelf = 'end';
        else card.style.justifySelf = 'center';
      }

      card.innerHTML = '<b>' + c.course + '</b>'
        + (c.location ? '<span class="loc">' + c.location + '</span>' : '')
        + (c.className ? '<span>' + c.className + '</span>' : '');
      grid.appendChild(card);
    });
  });

  if (editOn) {
    grid.querySelectorAll('.ws-cell:not(.head):not(.period-label)').forEach(cell => {
      cell.addEventListener('click', e => {
        if (e.target.closest('.ws-course')) return;
        openCourseEditor(null, {
          day: Number(cell.dataset.day),
          startPeriod: Number(cell.dataset.period),
          endPeriod: Number(cell.dataset.period)
        });
      });
    });
    grid.querySelectorAll('.ws-course').forEach(card => {
      card.addEventListener('click', e => {
        e.stopPropagation();
        const c = schedule.find(x => x.id === card.dataset.courseId);
        if (c) openCourseEditor(c);
      });
    });
  }

  renderWeekEvents(weekNo, range);
  renderCalStats();
}

function renderWeekEvents(weekNo, range) {
  const list = document.getElementById('weekEventsList');
  list.innerHTML = '';
  const all = SITE_CONTENT.calendar.events || [];
  const startT = range.start.getTime();
  const endT = range.end.getTime();

  const matched = all.filter(ev => {
    if (ev.week != null && ev.day != null) return ev.week === weekNo;
    if (ev.date) {
      const d = parseLocalDate(ev.date);
      if (!d) return false;
      const t = d.getTime();
      return t >= startT && t <= endT;
    }
    return false;
  });

  if (matched.length === 0) {
    list.innerHTML = '<div class="we-empty">本周暂无事件</div>';
    return;
  }

  matched.sort((a, b) => {
    const da = a.date ? parseLocalDate(a.date) : new Date(startT + (a.day - 1) * 86400000);
    const db = b.date ? parseLocalDate(b.date) : new Date(startT + (b.day - 1) * 86400000);
    return da - db;
  });

  const weekCn = ['日', '一', '二', '三', '四', '五', '六'];
  matched.forEach(ev => {
    let label = '';
    if (ev.date) {
      const d = parseLocalDate(ev.date);
      label = (d.getMonth() + 1) + '.' + d.getDate() + ' ' + weekCn[d.getDay()];
    } else if (ev.day) {
      const d = new Date(startT + (ev.day - 1) * 86400000);
      label = (d.getMonth() + 1) + '.' + d.getDate() + ' ' + weekCn[d.getDay()];
    }
    const item = document.createElement('div');
    item.className = 'we-item';
    item.innerHTML = `
      <span class="we-date">${label}${ev.time ? ' · ' + ev.time : ''}</span>
      <span class="we-title">${ev.title}</span>
      <span class="we-kind ${ev.kind || 'other'}">${
        ({ exam: '考试', homework: '作业', presentation: '展示', thesis: '论文', other: '其他' })[ev.kind] || '其他'
      }</span>
    `;
    if (editOn) item.addEventListener('click', () => openEventEditor(ev));
    list.appendChild(item);
  });
}

/* ============================================================
   月历总览：最左列为教学周，每格列出当天课程
   ============================================================ */
function renderMonthSchedule() {
  const term = SITE_CONTENT.calendar.term;
  const schedule = SITE_CONTENT.calendar.weeklySchedule || [];
  const { year, month } = getViewingMonth();
  const grid = document.getElementById('monthGrid');
  if (!grid) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todaySerial = dateSerial(today);
  const curWeekNo = getCurrentWeek(term);

  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startOffset = (first.getDay() + 6) % 7;
  const endOffset = (last.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - startOffset);
  const gridEnd = new Date(year, month, last.getDate() + (6 - endOffset));

  const weeks = [];
  for (let d = new Date(gridStart); d <= gridEnd; d.setDate(d.getDate() + 7)) {
    weeks.push(new Date(d));
  }

  const validWeeks = weeks.map(w => weekNoForDate(term, w)).filter(w => w != null);
  const labelEl = document.getElementById('monthLabel');
  const metaEl = document.getElementById('monthMetaText');
  if (labelEl) labelEl.textContent = year + '年' + (month + 1) + '月';
  if (metaEl) {
    metaEl.textContent = validWeeks.length
      ? '覆盖教学周 第' + Math.min.apply(null, validWeeks) + '–' + Math.max.apply(null, validWeeks) + '周'
      : '不在本学期教学周内';
  }

  grid.innerHTML = '';

  const corner = document.createElement('div');
  corner.className = 'mg-cell mg-corner';
  corner.textContent = '教学周';
  grid.appendChild(corner);

  const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  dayNames.forEach(name => {
    const el = document.createElement('div');
    el.className = 'mg-cell mg-head';
    el.textContent = name;
    grid.appendChild(el);
  });

  weeks.forEach(mon => {
    const weekNo = weekNoForDate(term, mon);
    const wCell = document.createElement('div');
    wCell.className = 'mg-cell mg-week' + (weekNo === curWeekNo ? ' current' : '');
    wCell.textContent = weekNo ? '第' + weekNo + '周' : '—';
    grid.appendChild(wCell);

    for (let i = 0; i < 7; i++) {
      const dt = new Date(mon);
      dt.setDate(mon.getDate() + i);
      const inMonth = dt.getFullYear() === year && dt.getMonth() === month;
      const cell = document.createElement('div');
      cell.className = 'mg-cell mg-day'
        + (inMonth ? '' : ' outside')
        + (dateSerial(dt) === todaySerial ? ' today' : '');

      let html = '<div class="mg-daynum">' + dt.getDate() + '</div>';

      if (inMonth) {
        const wNo = weekNoForDate(term, dt);
        let courses = [];
        if (wNo) {
          const weekday = ((dt.getDay() + 6) % 7) + 1;
          courses = schedule
            .filter(c => Number(c.day) === weekday && parseWeeks(c.weeks).includes(wNo))
            .sort((a, b) => (a.startPeriod - b.startPeriod) || String(a.course || '').localeCompare(String(b.course || '')));
        }
        if (courses.length) {
          html += '<div class="mg-courses">';
          courses.forEach(c => {
            const pLabel = c.startPeriod === c.endPeriod
              ? ('第' + c.startPeriod + '节')
              : ('第' + c.startPeriod + '–' + c.endPeriod + '节');
            const meta = [c.location, c.className].filter(Boolean).map(escapeHtml).join(' · ');
            html += '<div class="mg-course' + (c.color ? ' c-' + escapeHtml(c.color) : '') + '">'
              + '<b>' + escapeHtml(pLabel + ' ' + (c.course || '')) + '</b>'
              + (meta ? '<span>' + meta + '</span>' : '')
              + '</div>';
          });
          html += '</div>';
        }
      }

      cell.innerHTML = html;
      grid.appendChild(cell);
    }
  });
}

/* ============================================================
   概览：课程完成率环 / 本周课时 / 下一节课
   ============================================================ */
function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}
function periodMinutes(t) {
  const [h, m] = String(t || '00:00').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}
function todayWeekday() { return (new Date().getDay() + 6) % 7 + 1; }

function renderCalStats() {
  const box = document.getElementById('calStats');
  if (!box) return;
  const cal = SITE_CONTENT.calendar;
  const term = cal.term;
  const periods = cal.periods || [];
  const weekNo = getViewingWeek(term);
  const isCurrentWeek = weekNo === getCurrentWeek(term);
  const courses = (cal.weeklySchedule || []).filter(c => parseWeeks(c.weeks).includes(weekNo));

  let total = 0, done = 0;
  const wd = todayWeekday(), nm = nowMinutes();
  courses.forEach(c => {
    const n = Math.max(1, (c.endPeriod || c.startPeriod) - c.startPeriod + 1);
    total += n;
    if (!isCurrentWeek) return;
    if (c.day < wd) done += n;
    else if (c.day === wd) {
      const p = periods.find(x => x.no === c.endPeriod);
      if (p && periodMinutes(p.end) <= nm) done += n;
    }
  });
  const pct = total ? Math.round((done / total) * 100) : 0;

  const R = 30, C = 2 * Math.PI * R;
  const offset = C * (1 - pct / 100);

  /* 下一节课：从今天此刻往后找，找不到就顺延到下一周 */
  let next = null, nextWhen = '';
  const scan = (weekOffset) => {
    const wk = weekNo + weekOffset;
    if (wk < 1 || wk > (term.totalWeeks || 999)) return;
    const list = (cal.weeklySchedule || [])
      .filter(c => parseWeeks(c.weeks).includes(wk))
      .sort((a, b) => (a.day - b.day) || (a.startPeriod - b.startPeriod));
    for (const c of list) {
      if (weekOffset > 0) { next = c; nextWhen = '下周'; return; }
      const p = periods.find(x => x.no === c.startPeriod);
      if (!p) continue;
      const sm = periodMinutes(p.start);
      if (c.day > wd || (c.day === wd && sm > nm)) {
        next = c; nextWhen = c.day === wd ? '今天' : ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日'][c.day];
        return;
      }
    }
  };
  scan(0);
  if (!next) scan(1);

  let nextHtml = '<div class="stat-card next-card"><span class="sc-k">下一节课</span><b class="sc-empty">本周已无课</b><span class="sc-sub">可查看其他周次</span></div>';
  if (next) {
    const p = periods.find(x => x.no === next.startPeriod);
    const span = next.endPeriod - next.startPeriod + 1;
    nextHtml = `<div class="stat-card next-card">
      <span class="sc-k">下一节课 · ${nextWhen}</span>
      <b>${next.course}</b>
      <span class="sc-sub">${nextWhen === '今天' ? '第' + next.startPeriod + '–' + next.endPeriod + '节' : (nextWhen.includes('周') ? nextWhen + ' 第' + next.startPeriod + '–' + next.endPeriod + '节' : '第' + next.startPeriod + '–' + next.endPeriod + '节')}${p ? ' · ' + p.start : ''}${next.location ? ' · ' + next.location : ''}${span > 1 ? '' : ''}</span>
    </div>`;
  }

  box.innerHTML = `
    <div class="stat-card ring-card">
      <div class="ring-wrap">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle class="ring-bg" cx="40" cy="40" r="${R}"/>
          <circle class="ring-fg" cx="40" cy="40" r="${R}" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${offset.toFixed(1)}"/>
        </svg>
        <div class="ring-label"><b>${pct}%</b><span>完成率</span></div>
      </div>
      <span class="sc-k">本周课程</span>
      <span class="sc-sub">${isCurrentWeek ? done + ' / ' + total + ' 课时' : '非本周 · ' + total + ' 课时'}</span>
    </div>
    <div class="stat-card">
      <span class="sc-k">第 ${weekNo} 周</span>
      <b>${courses.length} 门 / ${total} 课时</b>
      <span class="sc-sub">${isCurrentWeek ? '按当前时刻统计' : '查看中的周次'}</span>
    </div>
    ${nextHtml}
  `;
}

/* ============================================================
   论文进度
   ============================================================ */
function fmtShortDate(s) {
  const d = parseLocalDate(s);
  return d ? (String(d.getFullYear()).slice(2) + '.' + (d.getMonth() + 1) + '.' + d.getDate()) : '';
}
function renderThesis() {
  const box = document.getElementById('thesisList');
  if (!box) return;
  const groups = SITE_CONTENT.calendar.thesis || [];
  box.innerHTML = '';
  if (!groups.length) {
    box.innerHTML = '<div class="we-empty">暂无论文组</div>';
    return;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  groups.forEach((g, gi) => {
    const st = parseLocalDate(g.start), en = parseLocalDate(g.end);
    let pct = 0, leftTxt = '';
    if (st && en) {
      const span = en - st;
      const passed = today - st;
      pct = span > 0 ? Math.round(Math.min(100, Math.max(0, passed / span * 100))) : 100;
      const days = Math.round((en - today) / 86400000);
      leftTxt = days > 0 ? '剩 ' + days + ' 天' : (days === 0 ? '今日截止' : '已到期');
    }
    const miles = (g.milestones || []).map(m => {
      const d = parseLocalDate(m.date);
      const done = d && d <= today;
      return `<span class="tg-mile${done ? ' passed' : ''}">${m.label} ${fmtShortDate(m.date)}</span>`;
    }).join('');

    const rows = (g.students || []).map((s, si) => `
      <div class="student-row">
        <span class="s-name" data-bind="calendar.thesis.${gi}.students.${si}.name">${s.name || ''}</span>
        <span class="s-id" data-bind="calendar.thesis.${gi}.students.${si}.id">${s.id || ''}</span>
      </div>`).join('');

    const el = document.createElement('div');
    el.className = 'thesis-group';
    el.innerHTML = `
      <h5><b data-bind="calendar.thesis.${gi}.group">${g.group}</b><span>${fmtShortDate(g.start)} – ${fmtShortDate(g.end)}</span></h5>
      <div class="tg-bar"><i style="width:${pct}%"></i></div>
      <div class="tg-meta"><span>已进行 ${pct}%</span><span>${leftTxt}</span></div>
      <div class="tg-miles">${miles}</div>
      ${rows}
    `;
    box.appendChild(el);
  });
}

/* ============================================================
   课堂计时器
   ============================================================ */
const timer = { total: 0, left: 0, id: null };
const timerDisplay = document.getElementById('timerDisplay');
const timerHint = document.getElementById('timerHint');
const timerStartBtn = document.getElementById('timerStart');

function fmtClock(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}
function paintTimer() {
  timerDisplay.textContent = fmtClock(timer.left);
  const running = !!timer.id;
  timerStartBtn.textContent = running ? '暂停' : (timer.left > 0 && timer.left < timer.total ? '继续' : '开始');
  document.body.classList.toggle('timer-running', running);
}
function beep() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    [0, 0.28].forEach(offset => {
      const o = ctx.createOscillator(), gain = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 880;
      o.connect(gain); gain.connect(ctx.destination);
      const t0 = ctx.currentTime + offset;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
      o.start(t0); o.stop(t0 + 0.26);
    });
    setTimeout(() => ctx.close(), 1200);
  } catch (e) {}
}
function stopTimer() {
  if (timer.id) clearInterval(timer.id);
  timer.id = null;
  paintTimer();
}
function startTimer() {
  if (timer.id) { stopTimer(); timerHint.textContent = '已暂停'; return; }
  if (timer.left <= 0) { timerHint.textContent = '先选一个时长'; return; }
  timer.id = setInterval(() => {
    timer.left -= 1;
    if (timer.left <= 0) {
      timer.left = 0;
      stopTimer();
      timerHint.textContent = '时间到';
      beep();
      return;
    }
    paintTimer();
  }, 1000);
  paintTimer();
  timerHint.textContent = '计时中';
}
document.getElementById('timerPresets').addEventListener('click', e => {
  const btn = e.target.closest('button[data-min]');
  if (!btn) return;
  stopTimer();
  timer.total = Number(btn.dataset.min) * 60;
  timer.left = timer.total;
  document.querySelectorAll('#timerPresets button').forEach(b => b.classList.toggle('on', b === btn));
  timerHint.textContent = btn.dataset.min + ' 分钟';
  paintTimer();
});
timerStartBtn.addEventListener('click', startTimer);
document.getElementById('timerReset').addEventListener('click', () => {
  stopTimer();
  timer.left = timer.total;
  timerHint.textContent = timer.total ? '已重置' : '选一个时长，按开始';
  paintTimer();
});
setInterval(() => {
  const el = document.getElementById('timerNow');
  if (!el) return;
  const d = new Date();
  el.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}, 15000);

document.getElementById('prevWeek').addEventListener('click', () => {
  const term = SITE_CONTENT.calendar.term;
  calMode = 'week';
  viewingWeek = Math.max(1, getViewingWeek(term) - 1);
  renderWeekSchedule();
});
document.getElementById('nextWeek').addEventListener('click', () => {
  const term = SITE_CONTENT.calendar.term;
  calMode = 'week';
  viewingWeek = Math.min(term.totalWeeks, getViewingWeek(term) + 1);
  renderWeekSchedule();
});
document.getElementById('thisWeek').addEventListener('click', () => {
  calMode = 'week';
  viewingWeek = null;
  renderWeekSchedule();
});

document.getElementById('prevMonth').addEventListener('click', () => {
  const cur = getViewingMonth();
  calMode = 'month';
  viewingMonth = shiftMonth(cur.year, cur.month, -1);
  renderWeekSchedule();
});
document.getElementById('nextMonth').addEventListener('click', () => {
  const cur = getViewingMonth();
  calMode = 'month';
  viewingMonth = shiftMonth(cur.year, cur.month, 1);
  renderWeekSchedule();
});
document.getElementById('thisMonth').addEventListener('click', () => {
  calMode = 'month';
  viewingMonth = null;
  renderWeekSchedule();
});

function bindTermSettings() {
  const nameEl = document.getElementById('settingName');
  const startEl = document.getElementById('settingStart');
  const weeksEl = document.getElementById('settingWeeks');
  const term = SITE_CONTENT.calendar.term;

  nameEl.value = term.name || '';
  startEl.value = term.startDate || '';
  weeksEl.value = term.totalWeeks || 1;

  nameEl.oninput = () => {
    term.name = nameEl.value;
    document.querySelectorAll('[data-bind="calendar.term.name"]').forEach(el => el.textContent = nameEl.value);
  };
  startEl.oninput = () => {
    term.startDate = startEl.value;
    viewingWeek = null;
    renderWeekSchedule();
  };
  weeksEl.oninput = () => {
    term.totalWeeks = Math.max(1, Number(weeksEl.value) || 1);
    viewingWeek = null;
    renderWeekSchedule();
  };
}

/* ============================================================
   编辑器
   ============================================================ */
let calEditorFns = { save: null, del: null };

function showCalEditor(title, bodyHtml, saveFn, delFn) {
  document.getElementById('calEditorTitle').textContent = title;
  document.getElementById('calEditorBody').innerHTML = bodyHtml;
  document.getElementById('calEditorDelete').hidden = !delFn;
  calEditorFns.save = saveFn;
  calEditorFns.del = delFn;
  document.getElementById('calEditor').hidden = false;
}
function closeCalEditor() {
  document.getElementById('calEditor').hidden = true;
  calEditorFns = { save: null, del: null };
}
document.getElementById('calEditorCancel').addEventListener('click', closeCalEditor);
document.getElementById('calEditorSave').addEventListener('click', () => { if (calEditorFns.save) calEditorFns.save(); });
document.getElementById('calEditorDelete').addEventListener('click', () => { if (calEditorFns.del) calEditorFns.del(); });

function openCourseEditor(course, defaults) {
  const isNew = !course;
  const data = course || {
    id: 'c' + Date.now(),
    day: (defaults && defaults.day) || 1,
    startPeriod: (defaults && defaults.startPeriod) || 1,
    endPeriod: (defaults && defaults.endPeriod) || 1,
    course: '', location: '', className: '', color: '', weeks: ''
  };
  const periods = SITE_CONTENT.calendar.periods;

  const groups = [];
  for (let i = 0; i < periods.length; i += 2) {
    const a = periods[i];
    const b = periods[i + 1] || periods[i];
    const blkLabel = getBlockLabel(getBlock(a.start));
    const groupNo = Math.floor(i / 2) + 1;
    groups.push({
      start: a.no, end: b.no,
      label: blkLabel + groupNo + ' · 第' + a.no + (a.no === b.no ? '' : '–' + b.no) + '节'
    });
  }
  const quickBtns = groups.map(g =>
    `<button type="button" class="q-btn" data-start="${g.start}" data-end="${g.end}">${g.label}</button>`
  ).join('');

  const body = `
    <label>课程名 <input id="edCourse" value="${data.course || ''}" placeholder="如：视唱练耳"></label>
    <label>地点 <input id="edLocation" value="${data.location || ''}" placeholder="如：逸夫302"></label>
    <label>班级 <input id="edClass" value="${data.className || ''}" placeholder="如：25音乐表演"></label>
    <label>上课周次 <input id="edWeeks" value="${data.weeks || ''}" placeholder="如：1-16 或 1-4,7-9单周,10-16"></label>
    <div style="font-size:10px;color:var(--muted);margin-top:-8px;margin-bottom:12px;">
      支持逗号分隔、单周/双周。例如：6-7-9-11周单周 写为 6,7,9,11；10-16周 写为 10-16。
    </div>
    <label>快速选择整节大课</label>
    <div class="quick-blocks" id="quickBlocks">${quickBtns}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
      <label>星期
        <select id="edDay">
          ${['周一','周二','周三','周四','周五','周六','周日'].map((n,i) => `<option value="${i+1}" ${data.day === i+1 ? 'selected' : ''}>${n}</option>`).join('')}
        </select>
      </label>
      <label>开始节
        <select id="edStart">
          ${periods.map(p => `<option value="${p.no}" ${data.startPeriod === p.no ? 'selected' : ''}>第${p.no}节 ${p.start}</option>`).join('')}
        </select>
      </label>
      <label>结束节
        <select id="edEnd">
          ${periods.map(p => `<option value="${p.no}" ${data.endPeriod === p.no ? 'selected' : ''}>第${p.no}节 ${p.end}</option>`).join('')}
        </select>
      </label>
    </div>
    <label>颜色
      <select id="edColor">
        <option value="">默认</option>
        <option value="blue" ${data.color === 'blue' ? 'selected' : ''}>蓝</option>
        <option value="green" ${data.color === 'green' ? 'selected' : ''}>绿</option>
        <option value="pink" ${data.color === 'pink' ? 'selected' : ''}>粉</option>
        <option value="orange" ${data.color === 'orange' ? 'selected' : ''}>橙</option>
        <option value="purple" ${data.color === 'purple' ? 'selected' : ''}>紫</option>
      </select>
    </label>
  `;

  const delFn = isNew ? null : () => {
    if (!confirm('删除这门课？')) return;
    SITE_CONTENT.calendar.weeklySchedule = SITE_CONTENT.calendar.weeklySchedule.filter(x => x.id !== data.id);
    touch();
    closeCalEditor();
    renderWeekSchedule();
  };
  const saveFn = () => {
    data.course = document.getElementById('edCourse').value.trim();
    data.location = document.getElementById('edLocation').value.trim();
    data.className = document.getElementById('edClass').value.trim();
    data.weeks = document.getElementById('edWeeks').value.trim();
    data.day = Number(document.getElementById('edDay').value);
    data.startPeriod = Number(document.getElementById('edStart').value);
    data.endPeriod = Number(document.getElementById('edEnd').value);
    data.color = document.getElementById('edColor').value;
    if (data.endPeriod < data.startPeriod) data.endPeriod = data.startPeriod;
    if (!data.course) { alert('请填写课程名'); return; }
    if (isNew) SITE_CONTENT.calendar.weeklySchedule.push(data);
    touch();
    closeCalEditor();
    renderWeekSchedule();
  };
  showCalEditor(isNew ? '添加课程' : '编辑课程', body, saveFn, delFn);

  document.querySelectorAll('#quickBlocks .q-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('edStart').value = btn.dataset.start;
      document.getElementById('edEnd').value = btn.dataset.end;
    });
  });
}

function openEventEditor(event) {
  const isNew = !event;
  const data = event || {
    id: 'e' + Date.now(),
    title: '', date: '', week: null, day: null, time: '', kind: 'other'
  };
  const body = `
    <label>标题 <input id="evTitle" value="${data.title || ''}" placeholder="如：音程测验"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <label>类型
        <select id="evKind">
          <option value="exam" ${data.kind === 'exam' ? 'selected' : ''}>考试</option>
          <option value="homework" ${data.kind === 'homework' ? 'selected' : ''}>作业</option>
          <option value="presentation" ${data.kind === 'presentation' ? 'selected' : ''}>展示</option>
          <option value="thesis" ${data.kind === 'thesis' ? 'selected' : ''}>论文</option>
          <option value="other" ${data.kind === 'other' ? 'selected' : ''}>其他</option>
        </select>
      </label>
      <label>时间 <input id="evTime" value="${data.time || ''}" placeholder="如 10:00"></label>
    </div>
    <label>按日期 <input type="date" id="evDate" value="${data.date || ''}"></label>
    <div style="font-size:11px;color:var(--muted);margin:-4px 0 10px;">或按周次 + 星期几</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <label>周次 <input type="number" id="evWeek" value="${data.week || ''}" min="1" max="${SITE_CONTENT.calendar.term.totalWeeks}"></label>
      <label>星期
        <select id="evDay">
          <option value="">不指定</option>
          ${['周一','周二','周三','周四','周五','周六','周日'].map((n,i) => `<option value="${i+1}" ${data.day === i+1 ? 'selected' : ''}>${n}</option>`).join('')}
        </select>
      </label>
    </div>
  `;
  const delFn = isNew ? null : () => {
    if (!confirm('删除这个事件？')) return;
    SITE_CONTENT.calendar.events = SITE_CONTENT.calendar.events.filter(x => x.id !== data.id);
    touch();
    closeCalEditor();
    renderWeekSchedule();
  };
  const saveFn = () => {
    data.title = document.getElementById('evTitle').value.trim();
    data.kind = document.getElementById('evKind').value;
    data.time = document.getElementById('evTime').value.trim();
    data.date = document.getElementById('evDate').value;
    const wk = document.getElementById('evWeek').value;
    data.week = wk ? Number(wk) : null;
    const dy = document.getElementById('evDay').value;
    data.day = dy ? Number(dy) : null;
    if (!data.title) { alert('请填写标题'); return; }
    if (!data.date && !(data.week && data.day)) {
      alert('请填写日期，或同时填写周次 + 星期'); return;
    }
    if (data.date) { data.week = null; data.day = null; }
    if (!SITE_CONTENT.calendar.events) SITE_CONTENT.calendar.events = [];
    if (isNew) SITE_CONTENT.calendar.events.push(data);
    touch();
    closeCalEditor();
    renderWeekSchedule();
  };
  showCalEditor(isNew ? '添加事件' : '编辑事件', body, saveFn, delFn);
}

function openPeriodsEditor() {
  const periods = SITE_CONTENT.calendar.periods;
  const render = () => {
    let currentBlock = '';
    let rows = '';
    periods.forEach((p, i) => {
      const block = getBlock(p.start);
      if (block !== currentBlock) {
        currentBlock = block;
        rows += `<div class="period-block-label">${getBlockLabel(block)}</div>`;
      }
      rows += `
        <div class="period-row" data-idx="${i}">
          <span>第${p.no}节</span>
          <input type="time" value="${p.start}" data-field="start">
          <input type="time" value="${p.end}" data-field="end">
          <button title="删除本节" data-act="del">×</button>
        </div>
      `;
    });
    document.getElementById('calEditorBody').innerHTML = `
      <div id="periodsList">${rows}</div>
      <button id="addPeriodBtn" style="padding:7px 14px;border:1px solid var(--line);background:transparent;color:var(--muted);font-size:11px;border-radius:999px;cursor:pointer;">+ 末尾添加一节</button>
    `;
    document.getElementById('periodsList').querySelectorAll('.period-row').forEach(row => {
      const idx = Number(row.dataset.idx);
      row.querySelectorAll('input').forEach(inp => {
        inp.addEventListener('input', () => { periods[idx][inp.dataset.field] = inp.value; });
      });
      row.querySelector('[data-act="del"]').addEventListener('click', () => {
        if (periods.length <= 1) { alert('至少保留一节'); return; }
        if (!confirm(`删除第 ${periods[idx].no} 节？会同步调整已排课程的节次号。`)) return;
        deletePeriod(idx);
        touch();
        render();
      });
    });
    document.getElementById('addPeriodBtn').addEventListener('click', () => {
      const last = periods[periods.length - 1];
      periods.push({
        no: periods.length + 1,
        start: last ? last.end : "08:00",
        end: last ? last.end : "08:45"
      });
      touch();
      render();
    });
  };
  render();
  showCalEditor('节次设置', '', () => {
    closeCalEditor();
    renderWeekSchedule();
  }, null);
}

function deletePeriod(idx) {
  const N = SITE_CONTENT.calendar.periods[idx].no;
  const newSchedule = [];
  SITE_CONTENT.calendar.weeklySchedule.forEach(c => {
    let s = c.startPeriod, e = c.endPeriod;
    if (s > N) s--;
    if (e >= N) e--;
    if (s > e) return;
    newSchedule.push({ ...c, startPeriod: s, endPeriod: e });
  });
  SITE_CONTENT.calendar.weeklySchedule = newSchedule;
  SITE_CONTENT.calendar.periods.splice(idx, 1);
  SITE_CONTENT.calendar.periods.forEach((p, i) => p.no = i + 1);
}

document.getElementById('openPeriodsBtn').addEventListener('click', openPeriodsEditor);
document.getElementById('addEventBtn').addEventListener('click', () => openEventEditor(null));

function openNewsEditor(item) {
  const isNew = !item;
  const data = item || { date: '', title: '', tag: '' };
  const body = `
    <label>日期 <input id="newsDate" value="${escapeHtml(data.date || '')}" placeholder="如：2026.12"></label>
    <label>标题 <input id="newsTitle" value="${escapeHtml(data.title || '')}" placeholder="如：视唱练耳课堂谱例更新"></label>
    <label>标签 <input id="newsTag" value="${escapeHtml(data.tag || '')}" placeholder="如：App / 教学 / 笔记"></label>
  `;
  const delFn = isNew ? null : () => {
    if (!confirm('删除这条资讯？')) return;
    SITE_CONTENT.news = SITE_CONTENT.news.filter(x => x !== data);
    touch();
    closeCalEditor();
    renderAll();
  };
  const saveFn = () => {
    data.date = document.getElementById('newsDate').value.trim();
    data.title = document.getElementById('newsTitle').value.trim();
    data.tag = document.getElementById('newsTag').value.trim();
    if (!data.title) { alert('请填写标题'); return; }
    if (isNew) {
      if (!SITE_CONTENT.news) SITE_CONTENT.news = [];
      SITE_CONTENT.news.unshift(data);
    }
    touch();
    closeCalEditor();
    renderAll();
  };
  showCalEditor(isNew ? '添加资讯' : '编辑资讯', body, saveFn, delFn);
}
document.getElementById('addNewsBtn').addEventListener('click', () => openNewsEditor(null));

/* ============================================================
   Utterances
   ============================================================ */
let utterancesLoaded = false;
function initUtterances() {
  if (utterancesLoaded) return;
  const { repo, label } = SITE_CONTENT.guestbook;
  if (!repo) return;
  const box = document.getElementById('comments');
  box.innerHTML = '';
  const s = document.createElement('script');
  s.src = "https://utteranc.es/client.js";
  s.setAttribute("repo", repo);
  s.setAttribute("issue-term", "pathname");
  s.setAttribute("label", label || "guestbook");
  s.setAttribute("theme", "github-dark");
  s.setAttribute("crossorigin", "anonymous");
  s.async = true;
  box.appendChild(s);
  utterancesLoaded = true;
}

/* ============================================================
   编辑模式
   ============================================================ */
let editOn = false;

function bindEditables() {
  document.querySelectorAll('[data-bind]').forEach(el => {
    el.contentEditable = 'true';
    el.spellcheck = false;
    if (el._boundEdit) return;
    el._boundEdit = true;
    el.addEventListener('input', () => {
      setPath(SITE_CONTENT, el.dataset.bind, el.textContent.trim());
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.blur(); }
    });
  });
  document.querySelectorAll('.photo-edit').forEach(el => el.hidden = false);
}
function unbindEditables() {
  document.querySelectorAll('[data-bind]').forEach(el => el.contentEditable = 'false');
  document.querySelectorAll('.photo-edit').forEach(el => el.hidden = true);
}

function enterEdit() {
  if (editOn) return;
  editOn = true;
  document.body.classList.add('edit-mode');
  document.getElementById('termSettings').hidden = false;
  document.getElementById('addEventBtn').hidden = false;
  document.getElementById('addNewsBtn').hidden = false;
  bindEditables();
  renderWeekSchedule();
}
function exitEdit() {
  if (!editOn) return;
  editOn = false;
  document.body.classList.remove('edit-mode');
  document.getElementById('termSettings').hidden = true;
  document.getElementById('addEventBtn').hidden = true;
  document.getElementById('addNewsBtn').hidden = true;
  unbindEditables();
  renderWeekSchedule();
}

document.getElementById('editToggle').addEventListener('click', () => {
  editOn ? exitEdit() : enterEdit();
});
document.getElementById('btnExitEdit').addEventListener('click', exitEdit);
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
    e.preventDefault();
    editOn ? exitEdit() : enterEdit();
  }
  if (e.key === 'Escape') {
    if (!document.getElementById('calEditor').hidden) { closeCalEditor(); return; }
    if (editOn) exitEdit();
  }
});

const photoInput = document.getElementById('photoInput');
const portraitImg = document.getElementById('portraitImg');
photoInput.addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const dataURL = ev.target.result;
    SITE_CONTENT.profile.photo = dataURL;
    portraitImg.src = dataURL;
    portraitImg.style.display = 'block';
    const ph = portraitImg.parentElement.querySelector('.photo-placeholder');
    if (ph) ph.remove();
    touch();
  };
  reader.readAsDataURL(file);
});
portraitImg.addEventListener('click', () => { if (editOn) photoInput.click(); });

/* ============================================================
   导出
   ============================================================ */
document.getElementById('btnExport').addEventListener('click', () => {
  document.querySelectorAll('[data-bind]').forEach(el => {
    setPath(SITE_CONTENT, el.dataset.bind, el.textContent.trim());
  });
  const jsText = '/* 由首页编辑模式导出 · 替换仓库根目录 content.js 即可 */\nwindow.SITE_CONTENT = '
    + JSON.stringify(SITE_CONTENT, null, 2) + ';\n';
  document.getElementById('exportText').value = jsText;
  document.getElementById('exportModal').classList.add('show');
});
document.getElementById('btnCopy').addEventListener('click', () => {
  const ta = document.getElementById('exportText');
  ta.select();
  navigator.clipboard.writeText(ta.value).then(() => {
    const btn = document.getElementById('btnCopy');
    const old = btn.textContent;
    btn.textContent = '已复制 ✓';
    setTimeout(() => btn.textContent = old, 1500);
  });
});
document.getElementById('btnDownload').addEventListener('click', () => {
  const blob = new Blob([document.getElementById('exportText').value], { type: 'text/javascript;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'content.js';
  a.click();
  URL.revokeObjectURL(a.href);
});

/* ============================================================
   保存（localStorage 草稿）—— 刷新不丢
   ============================================================ */
let saveTimer = null;
let dirty = false;
const saveStateEl = document.getElementById('saveState');

function setSaveState(kind, at) {
  if (!saveStateEl) return;
  if (kind === 'dirty') {
    saveStateEl.hidden = false;
    saveStateEl.className = 'save-state dirty';
    saveStateEl.textContent = '● 未保存';
    return;
  }
  if (kind === 'error') {
    saveStateEl.hidden = false;
    saveStateEl.className = 'save-state error';
    saveStateEl.textContent = '⚠ 存储被拒绝';
    return;
  }
  saveStateEl.hidden = false;
  saveStateEl.className = 'save-state';
  const d = at ? new Date(at) : new Date();
  saveStateEl.textContent = '✓ 已保存 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function saveDraft() {
  try {
    const at = Date.now();
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: at, content: SITE_CONTENT }));
    dirty = false;
    setSaveState('saved', at);
    updateDraftInfo();
    return true;
  } catch (e) {
    setSaveState('error');
    return false;
  }
}

function touch() {
  dirty = true;
  setSaveState('dirty');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveDraft, 600);
}

/* 编辑模式下任何输入都算改动；按钮类操作单独调用 touch() */
document.addEventListener('input', e => {
  if (editOn && e.target.closest('#calEditor') === null) touch();
});
window.addEventListener('pagehide', () => { if (dirty) saveDraft(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && dirty) saveDraft(); });

if (DRAFT && DRAFT.savedAt) setSaveState('saved', DRAFT.savedAt);

document.getElementById('btnSave').addEventListener('click', () => {
  document.querySelectorAll('[data-bind]').forEach(el => {
    setPath(SITE_CONTENT, el.dataset.bind, el.textContent.trim());
  });
  clearTimeout(saveTimer);
  if (saveDraft()) {
    const b = document.getElementById('btnSave');
    const old = b.textContent;
    b.textContent = '已保存 ✓';
    setTimeout(() => b.textContent = old, 1200);
  } else {
    alert('浏览器拒绝了本地存储（可能开了无痕模式）。请用普通窗口打开，或用「导出 content.js」备份。');
  }
});

/* ============================================================
   导入 / 备份
   ============================================================ */
const importModal = document.getElementById('importModal');

function deepMerge(target, src) {
  Object.keys(src).forEach(k => {
    const v = src[k];
    if (Array.isArray(v)) target[k] = v;
    else if (v && typeof v === 'object') {
      if (!target[k] || typeof target[k] !== 'object' || Array.isArray(target[k])) target[k] = {};
      deepMerge(target[k], v);
    } else target[k] = v;
  });
  return target;
}

function applyImport(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('不是有效的 JSON 对象');
  let payload = obj;
  if (obj.content && typeof obj.content === 'object') payload = obj.content; // 支持备份文件
  const hasCal = payload.calendar && typeof payload.calendar === 'object';
  const hasOther = ['profile', 'tools', 'cv', 'news', 'guestbook', 'footer'].some(k => k in payload);
  if (!hasCal && !hasOther) throw new Error('没找到 calendar / profile 等字段，格式不对');

  /* 课时表整表替换前先确认，避免只导入一部分把原来的课覆盖掉 */
  const incoming = payload.calendar && Array.isArray(payload.calendar.weeklySchedule) ? payload.calendar.weeklySchedule : null;
  const current = (SITE_CONTENT.calendar.weeklySchedule || []).length;
  if (incoming && current > 0 && incoming.length < current) {
    if (!confirm('导入的课时表只有 ' + incoming.length + ' 门课，当前有 ' + current + ' 门。\n导入会整表替换（不是追加）。继续？')) {
      throw new Error('已取消');
    }
  }

  deepMerge(SITE_CONTENT, payload);
  fillMissing(SITE_CONTENT, DEFAULT_CONTENT);
  saveDraft();
  renderAll();
  if (editOn) bindEditables();
  return payload.calendar && payload.calendar.weeklySchedule
    ? payload.calendar.weeklySchedule.length + ' 门课'
    : '内容已合并';
}

function openImport() {
  importModal.hidden = false;
  updateDraftInfo();
}
function closeImport() { importModal.hidden = true; }

document.getElementById('btnImport').addEventListener('click', openImport);
document.getElementById('importClose').addEventListener('click', closeImport);
importModal.addEventListener('click', e => { if (e.target === importModal) closeImport(); });

importModal.querySelectorAll('.import-tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    importModal.querySelectorAll('.import-tabs button').forEach(b => b.classList.toggle('active', b === btn));
    importModal.querySelectorAll('.import-pane').forEach(p => {
      p.hidden = p.dataset.pane !== btn.dataset.tab;
    });
  });
});

document.getElementById('doImportJson').addEventListener('click', () => {
  const raw = document.getElementById('importJson').value.trim();
  if (!raw) { alert('先粘贴 JSON'); return; }
  try {
    const obj = JSON.parse(raw);
    const msg = applyImport(obj);
    alert('导入成功：' + msg + '。已保存到本机，可直接在课时表里手动调整。');
    closeImport();
  } catch (e) {
    alert('导入失败：' + e.message);
  }
});

document.getElementById('importFile').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    let txt = String(ev.target.result || '');
    txt = txt.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
    const m = txt.match(/=\s*([\s\S]*?);?\s*$/);
    if (m) txt = m[1];
    try {
      const obj = JSON.parse(txt);
      const msg = applyImport(obj);
      alert('导入成功：' + msg + '。已保存到本机。');
      closeImport();
    } catch (err) {
      document.getElementById('importJson').value = txt;
      alert('文件不是纯 JSON，已填入文本框，可手动检查后点「解析并导入」。');
    }
  };
  r.readAsText(f, 'utf-8');
});

document.getElementById('importImage').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    const img = document.getElementById('importPreview');
    img.src = ev.target.result;
    img.hidden = false;
  };
  r.readAsDataURL(f);
});

document.getElementById('copyPrompt').addEventListener('click', () => {
  const schema = `请把这张课表图片转成 JSON，只输出 JSON，不要解释。字段规范：
day 用 1-7 表示周一至周日；startPeriod / endPeriod 是节次号（第1节=1，连堂写 1 到 2）；
"weeks" 用项目现有语法："1-16" 表示 1 到 16 周连续，"1-4,7-9单周,10-16" 表示分段与单周；
color 只能取 blue / green / pink / orange / purple 之一。
格式：
{"calendar":{"weeklySchedule":[{"id":"c1","course":"课程名","className":"班级与人数","location":"教室","day":1,"startPeriod":1,"endPeriod":2,"weeks":"1-16","color":"orange"}]}}
同一门课不同星期或不同节次请拆成多条；id 从 c1 递增。`;
  navigator.clipboard.writeText(schema).then(() => {
    const b = document.getElementById('copyPrompt');
    const old = b.textContent;
    b.textContent = '已复制 ✓';
    setTimeout(() => b.textContent = old, 1500);
  });
});

function downloadText(name, text, type) {
  const blob = new Blob([text], { type: type || 'application/json;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

document.getElementById('dlBackup').addEventListener('click', () => {
  const d = new Date();
  const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  downloadText('site-content-' + stamp + '.json', JSON.stringify({ savedAt: Date.now(), content: SITE_CONTENT }, null, 2));
});

document.getElementById('dlContent').addEventListener('click', () => {
  downloadText('content.js', '/* 由首页编辑模式导出 · 替换仓库根目录 content.js 即可 */\nwindow.SITE_CONTENT = '
    + JSON.stringify(SITE_CONTENT, null, 2) + ';\n', 'text/javascript;charset=utf-8');
});

function updateDraftInfo() {
  const el = document.getElementById('draftInfo');
  if (!el) return;
  const d = readDraft();
  if (!d || !d.savedAt) { el.textContent = '本地草稿：暂无（当前用的是默认 / content.js 内容）'; return; }
  const t = new Date(d.savedAt);
  el.textContent = '本地草稿：' + t.toLocaleString('zh-CN', { hour12: false })
    + ' · ' + ((d.content.calendar && d.content.calendar.weeklySchedule ? d.content.calendar.weeklySchedule.length : 0)) + ' 门课';
}

document.getElementById('clearDraft').addEventListener('click', () => {
  if (!confirm('清除本机草稿？页面会回到默认内容（或 content.js 的内容），此操作不可撤销。')) return;
  try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  location.reload();
});

/* ============================================================
   明暗主题（纸感 / 深色）
   ============================================================ */
const THEME_KEY = 'music_site_theme';
const themeToggleBtn = document.getElementById('themeToggle');

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'paper';
}
function syncThemeUI() {
  const t = currentTheme();
  themeToggleBtn.textContent = t === 'paper' ? '☾' : '☀';
  themeToggleBtn.title = t === 'paper' ? '切换为深色' : '切换为纸感浅色';
  themeToggleBtn.setAttribute('aria-label', themeToggleBtn.title);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'paper' ? '#f4ecdd' : '#0b0d10');
}
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'paper');
  try { localStorage.setItem(THEME_KEY, t === 'dark' ? 'dark' : 'paper'); } catch (e) {}
  syncThemeUI();
}
themeToggleBtn.addEventListener('click', () => {
  applyTheme(currentTheme() === 'paper' ? 'dark' : 'paper');
});
syncThemeUI();

renderAll();
