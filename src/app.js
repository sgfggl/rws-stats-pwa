import { MODULES_META, STORYLINES, EIGHT_GOLDEN_RULES } from './data/modulesMeta.js';
import { ALL_CHAPTERS, CHAPTER_MAP } from './data/allChapters.js';
import { CONCEPTS } from './data/concepts.js';
import { CHAPTER_VISUALS } from './data/chapterVisuals.js';
import { CHART_ANATOMY } from './data/chartAnatomy.js';
import { renderSandboxHTML, initSandboxes } from './components/sandboxes.js';
import { loadSuiteState, saveSuiteState, generatePaperSuite, exportSuiteMarkdown } from './components/suiteBuilder.js';
import { runGlobalSearch } from './components/searchEngine.js';

const COMPLETED_KEY = 'rws_completed_chapters_v3';
const THEME_KEY = 'rws_theme_v1';

const state = {
  view: 'home', // 'home' | 'chapter' | 'anatomy' | 'builder' | 'sandboxes'
  chapterId: 'ch1',
  readMode: 'intuition', // 'intuition' | 'quickref'
  anatomyId: CHART_ANATOMY[0].id,
  activeHotspotIdx: 0,
  sidebarOpen: false,
  collapsedModules: {},
  searchOpen: false,
  searchQuery: '',
  activeConceptId: null,
  returnStack: null,
  completed: loadCompleted(),
  suiteState: loadSuiteState(),
  theme: localStorage.getItem(THEME_KEY) || 'light',
  deferredInstallPrompt: null
};

function loadCompleted() {
  try { return JSON.parse(localStorage.getItem(COMPLETED_KEY) || '{}'); } catch (_) { return {}; }
}
function saveCompleted() {
  try { localStorage.setItem(COMPLETED_KEY, JSON.stringify(state.completed)); } catch (_) {}
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function formatRichText(raw) {
  let html = escapeHtml(raw);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/`([^`]+)`/g, '<code class="mini-tag">$1</code>');
  html = html.replace(/\[\[([a-z0-9_]+)\]\]/g, (_, cid) => {
    const c = CONCEPTS[cid];
    if (!c) return cid;
    return `<button type="button" class="concept-pill" data-concept="${cid}" title="点击查看30秒速览或跳转原章节">${escapeHtml(c.term)}</button>`;
  });
  return html;
}

function showToast(msg) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function openChapter(chId, opts = {}) {
  if (!CHAPTER_MAP[chId]) return;
  if (opts.recordReturn && state.view === 'chapter' && state.chapterId !== chId) {
    const prev = CHAPTER_MAP[state.chapterId];
    state.returnStack = {
      chapterId: prev.id,
      title: `第 ${prev.num} 章：${prev.title.replace(/【.*?】/, '').slice(0, 16)}…`,
      scrollY: window.scrollY
    };
  }
  const ch = CHAPTER_MAP[chId];
  state.view = 'chapter';
  state.chapterId = chId;
  state.sidebarOpen = false;
  state.activeConceptId = null;
  state.searchOpen = false;
  if (state.collapsedModules[ch.moduleId]) {
    state.collapsedModules[ch.moduleId] = false;
  }
  updateTopbar();
  syncSidebarState(!!opts.ensureSidebarVisible);
  renderMain();
  renderOverlays();
  window.scrollTo({ top: opts.restoreScrollY || 0, behavior: 'smooth' });
}

function switchView(viewName) {
  state.view = viewName;
  state.sidebarOpen = false;
  updateTopbar();
  syncSidebarState(false);
  renderMain();
  renderOverlays();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// 持久化外壳挂载（左侧目录 DOM 永不销毁重建，彻底解决滚动位置跳回模块一！）
// =========================================================================
function mountShell() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="topbar-slot"></div>
    <div class="shell">
      <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
      <aside class="sidebar" id="sidebar-slot"></aside>
      <main class="main" id="main-slot"></main>
    </div>
    <nav class="mobile-bottom-nav" id="mobile-nav-slot"></nav>
    <div id="overlay-slot"></div>
  `;
  document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
    state.sidebarOpen = false;
    syncSidebarState(false);
  });
  buildSidebarOnce();
  updateTopbar();
  syncSidebarState(false);
  renderMain();
  renderOverlays();
}

function buildSidebarOnce() {
  const aside = document.getElementById('sidebar-slot');
  aside.innerHTML = `
    <div class="sidebar-progress">
      <div class="progress-top"><span>学习与实战进度</span><span id="sb-prog-text">0 / ${ALL_CHAPTERS.length} 章 (0%)</span></div>
      <div class="progress-bar"><div class="progress-fill" id="sb-prog-fill" style="width:0%"></div></div>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap;">
      <button class="choice-pill" data-sb-nav="anatomy" style="flex:1;">图表解剖镜</button>
      <button class="choice-pill" data-sb-nav="builder" style="flex:1;">配图向导</button>
    </div>
    ${MODULES_META.map(m => `
      <div class="mod-group" data-mod-group="${m.id}">
        <button type="button" class="mod-head-btn" data-toggle-mod="${m.id}">
          <span>${m.num} · ${m.title.slice(0, 11)}</span>
          <span class="mod-arrow">▾</span>
        </button>
        <div class="mod-ch-list">
          ${m.chapters.map(cid => {
            const ch = CHAPTER_MAP[cid];
            return `
              <button type="button" class="ch-link" data-sb-ch="${cid}">
                <span class="ch-num">${ch.num}</span>
                <span>${escapeHtml(ch.title.replace(/【.*?】/, ''))}</span>
              </button>`;
          }).join('')}
        </div>
      </div>
    `).join('')}
  `;

  // 左侧目录内部事件仅绑定一次，绝不丢失 scrollTop！
  aside.querySelectorAll('[data-sb-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      // 从左侧点击时 ensureSidebarVisible: false，左侧滚动条 100% 原地纹丝不动！
      openChapter(btn.dataset.sbCh, { ensureSidebarVisible: false });
    });
  });
  aside.querySelectorAll('[data-sb-nav]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.sbNav));
  });
  aside.querySelectorAll('[data-toggle-mod]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mid = btn.dataset.toggleMod;
      state.collapsedModules[mid] = !state.collapsedModules[mid];
      syncSidebarState(false);
    });
  });
}

function syncSidebarState(ensureVisible = false) {
  const aside = document.getElementById('sidebar-slot');
  if (!aside) return;
  aside.classList.toggle('open', state.sidebarOpen);
  document.getElementById('sidebar-backdrop')?.classList.toggle('open', state.sidebarOpen);

  const doneCount = Object.values(state.completed).filter(Boolean).length;
  const pct = Math.round((doneCount / ALL_CHAPTERS.length) * 100);
  const progText = document.getElementById('sb-prog-text');
  const progFill = document.getElementById('sb-prog-fill');
  if (progText) progText.textContent = `${doneCount} / ${ALL_CHAPTERS.length} 章 (${pct}%)`;
  if (progFill) progFill.style.width = `${pct}%`;

  aside.querySelectorAll('[data-sb-nav]').forEach(btn => {
    btn.classList.toggle('active', state.view === btn.dataset.sbNav);
  });
  aside.querySelectorAll('[data-mod-group]').forEach(grp => {
    const mid = grp.dataset.modGroup;
    const isCol = !!state.collapsedModules[mid];
    grp.classList.toggle('collapsed', isCol);
    const arrow = grp.querySelector('.mod-arrow');
    if (arrow) arrow.textContent = isCol ? '▸' : '▾';
  });

  let activeBtn = null;
  aside.querySelectorAll('[data-sb-ch]').forEach(btn => {
    const cid = btn.dataset.sbCh;
    const ch = CHAPTER_MAP[cid];
    const isActive = state.view === 'chapter' && state.chapterId === cid;
    const isDone = !!state.completed[cid];
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('done', isDone);
    const numEl = btn.querySelector('.ch-num');
    if (numEl) numEl.textContent = isDone ? '✓' : String(ch.num);
    if (isActive) activeBtn = btn;
  });

  // 仅当由外部搜索/概念深跳触发时，才把目标章温和滚动至侧栏可见区域
  if (ensureVisible && activeBtn) {
    activeBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function updateTopbar() {
  const slot = document.getElementById('topbar-slot');
  if (!slot) return;
  const doneCount = Object.values(state.completed).filter(Boolean).length;
  slot.innerHTML = `
    <header class="topbar">
      <div class="topbar-left">
        <button class="menu-btn" id="btn-menu" aria-label="菜单">☰</button>
        <div class="brand" id="btn-home">
          <img src="./assets/icon.svg" alt="RWS" />
          <span>RWS 临床统计实战</span>
          <span class="brand-sub">40章 · V3</span>
        </div>
        <nav class="topbar-nav">
          <button class="nav-tab ${state.view === 'home' ? 'active' : ''}" data-nav="home">总览地图</button>
          <button class="nav-tab ${state.view === 'chapter' ? 'active' : ''}" data-nav="chapter">系统精讲 (${doneCount}/${ALL_CHAPTERS.length})</button>
          <button class="nav-tab ${state.view === 'anatomy' ? 'active' : ''}" data-nav="anatomy">15类图表解剖镜</button>
          <button class="nav-tab ${state.view === 'builder' ? 'active' : ''}" data-nav="builder">论文配图向导</button>
          <button class="nav-tab ${state.view === 'sandboxes' ? 'active' : ''}" data-nav="sandboxes">交互实验室</button>
        </nav>
      </div>
      <div class="topbar-right">
        <button class="search-trigger" id="btn-search" aria-label="全局搜索">
          <span class="search-label-full">🔍 搜索方法 / 基础检验 / R包</span>
          <span class="search-label-short" style="display:none;">🔍</span>
          <span class="kbd">⌘K</span>
        </button>
        ${state.deferredInstallPrompt ? `<button class="btn-primary" id="btn-install" style="padding:6px 10px;font-size:12px;">安装</button>` : ''}
        <button class="icon-btn" id="btn-theme" title="切换深色/浅色主题">${state.theme === 'dark' ? '☀️' : '🌙'}</button>
      </div>
    </header>`;

  const mbSlot = document.getElementById('mobile-nav-slot');
  if (mbSlot) {
    mbSlot.innerHTML = `
      <button class="mb-tab ${state.view === 'home' ? 'active' : ''}" data-mb-nav="home"><span class="mb-ico">🏠</span><span>总览</span></button>
      <button class="mb-tab ${state.view === 'chapter' ? 'active' : ''}" data-mb-nav="chapter"><span class="mb-ico">📖</span><span>精讲</span></button>
      <button class="mb-tab ${state.view === 'anatomy' ? 'active' : ''}" data-mb-nav="anatomy"><span class="mb-ico">🔬</span><span>解剖镜</span></button>
      <button class="mb-tab ${state.view === 'builder' ? 'active' : ''}" data-mb-nav="builder"><span class="mb-ico">🧭</span><span>配图</span></button>
      <button class="mb-tab ${state.view === 'sandboxes' ? 'active' : ''}" data-mb-nav="sandboxes"><span class="mb-ico">🧪</span><span>实验室</span></button>
    `;
    mbSlot.querySelectorAll('[data-mb-nav]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.mbNav));
    });
  }

  slot.querySelector('#btn-menu')?.addEventListener('click', () => {
    state.sidebarOpen = !state.sidebarOpen;
    syncSidebarState(false);
  });
  slot.querySelector('#btn-home')?.addEventListener('click', () => switchView('home'));
  slot.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.nav));
  });
  slot.querySelector('#btn-search')?.addEventListener('click', openSearchModal);
  slot.querySelector('#btn-theme')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    updateTopbar();
  });
  slot.querySelector('#btn-install')?.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    updateTopbar();
  });
}

function renderHome() {
  return `
    <section class="hero-card">
      <span class="hero-badge">V3 全景版 · 零基础医学统计底座 × RWS 顶刊因果与预测实战</span>
      <h1>真实世界临床研究（RWS）统计学学习与 SCI 发文指南</h1>
      <p>从<strong>正态分布、SD vs SE、t 检验、方差分析、秩和检验、卡方、全套回归与 KM 手算推演</strong>一路打通至<strong>样本量估算、PSM/IPTW/OW、目标试验模拟、时依混杂 MSM、因果中介、竞争风险、JMbayes2 动态联合预测与贝叶斯统计</strong>——全部 40 章均内嵌专属示范例图、规范三线表与可复制 R 代码抽屉。</p>
      <div class="hero-actions">
        <button class="btn-primary" data-open-ch="ch1">从第 1 章零基础启程 →</button>
        <button class="btn-ghost" data-nav="sandboxes">🧪 样本量估算 &amp; 7合1 交互实验室</button>
        <button class="btn-ghost" data-nav="builder">🧭 论文配图与检验向导</button>
        <button class="btn-ghost" data-nav="anatomy">🔬 15 类顶刊图表解剖镜</button>
      </div>
    </section>

    <h2 class="section-title">🏥 贯穿全书 40 章的双临床案例故事线</h2>
    <div class="grid-2">
      ${[STORYLINES.primary, STORYLINES.secondary].map(s => `
        <div class="card story-card">
          <h3>${escapeHtml(s.name)}</h3>
          <div class="story-dataset">${escapeHtml(s.dataset)}</div>
          <p>${escapeHtml(s.summary)}</p>
          <div class="tag-row">${s.keyVars.map(v => `<span class="mini-tag">${escapeHtml(v)}</span>`).join('')}</div>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title">🧭 真实世界临床统计建模八大决策铁律</h2>
    <div class="grid-4">
      ${EIGHT_GOLDEN_RULES.map(r => `
        <div class="card rule-card">
          <div class="rule-num">RULE ${r.num}</div>
          <h4>${escapeHtml(r.title)}</h4>
          <p>${escapeHtml(r.desc)}</p>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title">📚 9 大模块 · 40 章进阶与速查地图（零基础顺读 / 高阶一键直达）</h2>
    <div class="grid-2">
      ${MODULES_META.map(m => `
        <div class="card mod-card" data-open-ch="${m.chapters[0]}">
          <div class="mod-card-top">
            <span class="mod-pill">${m.num} · ${m.chapters.length} 章</span>
            <span style="font-size:12px;color:var(--text-soft);">${m.level}</span>
          </div>
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.summary)}</p>
        </div>
      `).join('')}
    </div>`;
}

function renderInlineVisualBlock(chId) {
  const vis = CHAPTER_VISUALS[chId];
  if (!vis) return '';
  return `
    <section class="inline-visual-box">
      <h3 class="pillar-title"><span class="pillar-tag">维度 2 · 图文实例</span> 本章专属直观例图 + 规范临床三线例表</h3>
      <div class="inline-fig-wrap">
        <div class="inline-fig-cap">📊 ${escapeHtml(vis.figTitle)}</div>
        ${vis.svg}
      </div>
      <div class="pub-table-wrap">
        <div class="pub-table-cap">📋 ${escapeHtml(vis.tableTitle)}</div>
        <table class="pub-table">
          <thead><tr>${vis.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${vis.rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="reading-guide-box"><strong>📖 Results 手把手带读：</strong>${escapeHtml(vis.readingGuide)}</div>
    </section>`;
}

function renderChapter() {
  const ch = CHAPTER_MAP[state.chapterId];
  const mod = MODULES_META.find(m => m.id === ch.moduleId);
  const idx = ALL_CHAPTERS.findIndex(c => c.id === ch.id);
  const prevCh = idx > 0 ? ALL_CHAPTERS[idx - 1] : null;
  const nextCh = idx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[idx + 1] : null;
  const isDone = !!state.completed[ch.id];
  const isQuick = state.readMode === 'quickref';

  return `
    <article class="chapter-view">
      <div class="ch-header">
        <div class="ch-meta-row">
          <div class="ch-badges">
            <span class="badge-mod">${mod.num} · 第 ${ch.num} 章</span>
            <span class="badge-lvl">${ch.level}</span>
          </div>
          <div class="mode-switch" role="tablist">
            <button class="mode-btn ${!isQuick ? 'active' : ''}" data-mode="intuition">🎓 StatQuest 深度精讲</button>
            <button class="mode-btn ${isQuick ? 'active' : ''}" data-mode="quickref">⚡ 发文实战速查</button>
          </div>
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
        <p class="ch-subtitle">${escapeHtml(ch.subtitle)}</p>
        ${ch.prerequisites && ch.prerequisites.length ? `
          <div class="prereq-bar">
            <span>前置关联概念（点击速览或跳转原章）：</span>
            ${ch.prerequisites.map(cid => {
              const c = CONCEPTS[cid];
              return c ? `<button type="button" class="concept-pill" data-concept="${cid}">${escapeHtml(c.term)}</button>` : '';
            }).join('')}
          </div>` : ''}
      </div>

      <div class="bam-box">💡 ${formatRichText(ch.intuition.bam)}</div>

      <div class="story-banner">
        <div><span class="story-label">🏥 主线 ICU 队列实战：</span>${escapeHtml(ch.storyline.primary)}</div>
        ${ch.storyline.secondary ? `<div><span class="story-label">🌿 辅线慢病队列对照：</span>${escapeHtml(ch.storyline.secondary)}</div>` : ''}
      </div>

      ${!isQuick ? `
        <section class="pillar-block">
          <h3 class="pillar-title"><span class="pillar-tag">维度 1 · 为什么这么干</span> 底层原理与临床直觉深度拆解</h3>
          <div class="prose-sec">
            ${ch.intuition.sections.map(s => `
              <h4>${escapeHtml(s.heading)}</h4>
              <p>${formatRichText(s.body)}</p>
            `).join('')}
          </div>
        </section>` : ''}

      ${renderInlineVisualBlock(ch.id)}

      ${ch.sandboxId ? renderSandboxHTML(ch.sandboxId) : ''}

      <section class="pillar-block">
        <h3 class="pillar-title"><span class="pillar-tag">维度 3</span> 必做前置假设与配套诊断检验（含 Plan B）</h3>
        ${ch.companionTests.map(t => `
          <div class="test-item">
            <div class="test-name">🔬 ${escapeHtml(t.name)}</div>
            <div class="test-grid">
              <div><strong>达标阈值 / 判定标准</strong>${formatRichText(t.threshold)}</div>
              <div><strong>检验目的</strong>${formatRichText(t.purpose)}</div>
              <div><strong>不满足时的 Plan B</strong>${formatRichText(t.planB)}</div>
            </div>
          </div>
        `).join('')}
      </section>

      <section class="pillar-block">
        <h3 class="pillar-title"><span class="pillar-tag">维度 4</span> SCI 发文全套主/附图表矩阵</h3>
        <div class="suite-split">
          <div class="suite-col">
            <h4>📄 正文主图与主表 (Main Text)</h4>
            <ul>${ch.paperSuite.main.map(i => `<li>${formatRichText(i)}</li>`).join('')}</ul>
          </div>
          <div class="suite-col">
            <h4>📎 补充材料附图与附表 (Supplementary)</h4>
            <ul>${ch.paperSuite.supplementary.map(i => `<li>${formatRichText(i)}</li>`).join('')}</ul>
          </div>
        </div>
      </section>

      <section class="pillar-block">
        <h3 class="pillar-title"><span class="pillar-tag">维度 5</span> 规范图表必备元素清单 &amp; 审稿人拒稿红线</h3>
        ${ch.chartChecklist.map(c => `
          <div class="check-row">
            <div class="check-ok">✅ 必备规范：${formatRichText(c.item)}</div>
            <div class="check-flag">🚨 审稿红线：${formatRichText(c.redFlag)}</div>
          </div>
        `).join('')}
      </section>

      <section class="pillar-block">
        <h3 class="pillar-title"><span class="pillar-tag">维度 6</span> 配套敏感性分析与稳健性检验组合</h3>
        ${ch.sensitivity.map(s => `
          <div class="sens-item">
            <strong>🛡️ ${escapeHtml(s.name)}</strong>
            <span>${formatRichText(s.detail)}</span>
          </div>
        `).join('')}
      </section>

      <section class="r-drawer" id="r-drawer">
        <button type="button" class="r-drawer-head" id="r-drawer-toggle">
          <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
            <span>📦 维度 7 · R 语言临床标准代码抽屉：${escapeHtml(ch.rCode.title)}</span>
            <span class="r-pkgs">${ch.rCode.packages.map(p => `<span class="r-pkg">${escapeHtml(p)}</span>`).join('')}</span>
          </div>
          <span id="r-drawer-arrow">展开代码 ▾</span>
        </button>
        <div class="r-drawer-body">
          <button type="button" class="r-copy-btn" id="r-copy-btn">📋 复制代码</button>
          <pre><code>${escapeHtml(ch.rCode.code)}</code></pre>
        </div>
      </section>

      <div class="ch-footer">
        <div>${prevCh ? `<button class="btn-ghost" data-open-ch="${prevCh.id}">← 上一章：第 ${prevCh.num} 章</button>` : ''}</div>
        <button class="btn-primary" id="btn-toggle-done" style="${isDone ? 'background:var(--emerald);' : ''}">
          ${isDone ? '✓ 已掌握本章（点击取消）' : '○ 标记本章已掌握'}
        </button>
        <div>${nextCh ? `<button class="btn-ghost" data-open-ch="${nextCh.id}">下一章：第 ${nextCh.num} 章 →</button>` : ''}</div>
      </div>
    </article>`;
}

function renderAnatomyView() {
  const item = CHART_ANATOMY.find(c => c.id === state.anatomyId) || CHART_ANATOMY[0];
  const hotspots = item.hotspots || [];
  const activeHs = hotspots[state.activeHotspotIdx] || hotspots[0];
  return `
    <section>
      <div class="ch-header">
        <span class="badge-mod">模块九 · 交互式图鉴</span>
        <h1 style="margin-top:8px;">🔬 15 类 SCI 顶刊核心统计图表解剖镜</h1>
        <p class="ch-subtitle">点击左侧任意图表查看必备规范元素、标准英文 Figure Legend 与审稿人拒稿雷区；带编号锚点的示范图可直接点击圆点逐项解剖。</p>
      </div>
      <div class="anatomy-layout">
        <div class="anatomy-list">
          ${CHART_ANATOMY.map(c => `
            <button class="anatomy-btn ${c.id === item.id ? 'active' : ''}" data-anatomy="${c.id}">
              ${c.num}. ${escapeHtml(c.title)}
            </button>
          `).join('')}
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <div>
              <h2 style="margin:0;font-size:18px;">${item.num}. ${escapeHtml(item.title)}</h2>
              <div style="font-size:12.5px;color:var(--primary);font-weight:600;margin-top:2px;">推荐位置：${escapeHtml(item.placement)}</div>
            </div>
            <button class="btn-ghost" data-open-ch="${item.chapterId}">精读对应章节 →</button>
          </div>
          ${item.svg ? `
            <div class="anatomy-stage">
              ${item.svg}
              ${hotspots.map((h, i) => `
                <button class="hotspot-pin ${i === state.activeHotspotIdx ? 'active' : ''}"
                        style="left:${h.x}%;top:${h.y}%;" data-hotspot="${i}">${i + 1}</button>
              `).join('')}
            </div>
            ${activeHs ? `<div class="hotspot-callout"><strong>锚点 ${state.activeHotspotIdx + 1} · ${escapeHtml(activeHs.label)}：</strong>${escapeHtml(activeHs.desc)}</div>` : ''}
          ` : `<div class="bam-box" style="font-weight:500;">📌 该图表对应的内嵌 SVG 示范图与三线例表已直接内置在对应章节正文中，可点击右上角“精读对应章节”查看！</div>`}
          <div class="suite-split" style="margin-bottom:12px;">
            <div class="suite-col">
              <h4>✅ 必备元素自查清单</h4>
              <ul>${item.mustHaves.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
            </div>
            <div class="suite-col" style="background:var(--rose-soft);border-color:rgba(190,18,60,0.2);">
              <h4 style="color:var(--rose);">🚨 审稿人一票否决雷区</h4>
              <ul style="color:var(--rose);">${item.redFlags.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="legend-box">
            <strong style="font-style:normal;color:var(--text);">标准英文 Figure Legend / Table Title 示范：</strong><br/>
            ${escapeHtml(item.legend)}
          </div>
        </div>
      </div>
    </section>`;
}

function renderBuilderView() {
  const s = state.suiteState;
  const suite = generatePaperSuite(s);
  const allItems = [...suite.tests, ...suite.mainFigs, ...suite.suppFigs, ...suite.sens];
  const checkedCnt = allItems.filter(it => s.checked[it.id]).length;
  const studyOpts = [
    { id: 'causal', label: '暴露/干预-结局因果关联' },
    { id: 'prediction', label: '临床预测模型 / ML' },
    { id: 'trajectory', label: '纵向动态轨迹 / 亚表型' },
    { id: 'mechanism', label: '因果中介 / 相加相乘交互' }
  ];
  const outcomeOpts = [
    { id: 'survival', label: '生存时间 (KM/Cox)' },
    { id: 'binary', label: '二分类结局 (Logistic/RR)' },
    { id: 'competing', label: '竞争风险 (拔管/复发 vs 死亡)' },
    { id: 'longitudinal', label: '纵向重复测量 (LMM/GEE)' }
  ];
  const methodOpts = [
    { id: 'ps', label: 'PSM / IPTW / 重叠加权' },
    { id: 'tte_msm', label: 'Target Trial / 时依混杂 MSM' },
    { id: 'rcs', label: 'RCS / GAM 非线性拐点' },
    { id: 'subgroup', label: '亚组森林图 / 相加交互' },
    { id: 'ml_shap', label: '机器学习 + SHAP' },
    { id: 'bayes', label: '贝叶斯先验与 CrI' },
    { id: 'multicenter', label: '多中心医院聚类校正' }
  ];
  const renderGroup = (title, items) => `
    <div class="pillar-block">
      <h3 class="pillar-title">${title} (${items.filter(i => s.checked[i.id]).length}/${items.length})</h3>
      ${items.map(it => `
        <label class="todo-item ${s.checked[it.id] ? 'checked' : ''}">
          <input type="checkbox" data-suite-check="${it.id}" ${s.checked[it.id] ? 'checked' : ''} />
          <span>${escapeHtml(it.text)}</span>
        </label>
      `).join('')}
    </div>`;

  return `
    <section>
      <div class="ch-header">
        <span class="badge-mod">发文防拒稿工作台</span>
        <h1 style="margin-top:8px;">🧭 我的论文“配套检验与全套图表”配齐向导</h1>
        <p class="ch-subtitle">勾选你的研究类型、结局类型与拟用方法，自动生成专属投稿自查打卡清单（本地离线保存进度，支持一键导出 Markdown）。</p>
      </div>
      <div class="card builder-controls">
        <div><strong style="font-size:13px;">1. 核心研究类型（单选）</strong>
          <div class="pill-group">${studyOpts.map(o => `<button class="choice-pill ${s.studyType === o.id ? 'active' : ''}" data-suite-study="${o.id}">${o.label}</button>`).join('')}</div>
        </div>
        <div><strong style="font-size:13px;">2. 主要临床结局类型（单选）</strong>
          <div class="pill-group">${outcomeOpts.map(o => `<button class="choice-pill ${s.outcomeType === o.id ? 'active' : ''}" data-suite-outcome="${o.id}">${o.label}</button>`).join('')}</div>
        </div>
        <div><strong style="font-size:13px;">3. 拟使用的进阶统计方法（可多选）</strong>
          <div class="pill-group">${methodOpts.map(o => `<button class="choice-pill ${s.methods.includes(o.id) ? 'active' : ''}" data-suite-method="${o.id}">${o.label}</button>`).join('')}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <strong>当前投稿证据链完成度：${checkedCnt} / ${allItems.length} 项 (${Math.round((checkedCnt / allItems.length) * 100)}%)</strong>
        <div style="display:flex;gap:8px;">
          <button class="btn-primary" id="btn-export-suite">📋 复制 Markdown 清单</button>
          <button class="btn-ghost" id="btn-reset-suite">重置打勾</button>
        </div>
      </div>
      ${renderGroup('🔬 一、必做前置假设与配套诊断检验', suite.tests)}
      ${renderGroup('📄 二、正文主图与主表清单 (Main Text)', suite.mainFigs)}
      ${renderGroup('📎 三、补充材料附图与附表清单 (Supplementary)', suite.suppFigs)}
      ${renderGroup('🛡️ 四、推荐敏感性与稳健性检验组合拳', suite.sens)}
    </section>`;
}

function renderSandboxesHub() {
  const ids = ['sample_size', 'pvalue_ci', 'psm_caliper', 'cox_ph', 'rcs_knots', 'bayes_prior', 'evalue_calc'];
  return `
    <section>
      <div class="ch-header">
        <span class="badge-mod">StatQuest 视觉直觉实验 · 7 合 1</span>
        <h1 style="margin-top:8px;">🧪 交互式临床统计实验室（含 PASS 对标级样本量估算器）</h1>
        <p class="ch-subtitle">动手拖动参数实时观察样本量效能曲线、P 值与 MCID 冲突、PSM 卡尺权衡、PH 违背、RCS 过拟合、贝叶斯先验更新与 E-value 计算。</p>
      </div>
      ${ids.map(id => renderSandboxHTML(id)).join('')}
    </section>`;
}

function renderMain() {
  const main = document.getElementById('main-slot');
  if (!main) return;
  if (state.view === 'home') main.innerHTML = renderHome();
  else if (state.view === 'chapter') main.innerHTML = renderChapter();
  else if (state.view === 'anatomy') main.innerHTML = renderAnatomyView();
  else if (state.view === 'builder') main.innerHTML = renderBuilderView();
  else if (state.view === 'sandboxes') main.innerHTML = renderSandboxesHub();

  bindMainEvents(main);
  initSandboxes(main);
}

function bindMainEvents(root) {
  root.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.nav));
  });
  root.querySelectorAll('[data-open-ch]').forEach(btn => {
    btn.addEventListener('click', () => openChapter(btn.dataset.openCh, { ensureSidebarVisible: true }));
  });
  root.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.readMode = btn.dataset.mode;
      renderMain();
    });
  });
  root.querySelectorAll('[data-concept]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeConceptId = btn.dataset.concept;
      renderOverlays();
    });
  });

  root.querySelector('#r-drawer-toggle')?.addEventListener('click', () => {
    const drawer = root.querySelector('#r-drawer');
    const isOpen = drawer.classList.toggle('open');
    root.querySelector('#r-drawer-arrow').textContent = isOpen ? '收起代码 ▴' : '展开代码 ▾';
  });
  root.querySelector('#r-copy-btn')?.addEventListener('click', async () => {
    const ch = CHAPTER_MAP[state.chapterId];
    try {
      await navigator.clipboard.writeText(ch.rCode.code);
      showToast('✅ R 语言模板代码已复制到剪贴板');
    } catch (_) {
      showToast('⚠️ 浏览器限制自动复制，请手动选中复制');
    }
  });
  root.querySelector('#btn-toggle-done')?.addEventListener('click', () => {
    state.completed[state.chapterId] = !state.completed[state.chapterId];
    saveCompleted();
    updateTopbar();
    syncSidebarState(false);
    renderMain();
  });

  // Anatomy (preserve both vertical scrollTop & mobile horizontal scrollLeft!)
  root.querySelectorAll('[data-anatomy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const listEl = root.querySelector('.anatomy-list');
      const savedTop = listEl ? listEl.scrollTop : 0;
      const savedLeft = listEl ? listEl.scrollLeft : 0;
      state.anatomyId = btn.dataset.anatomy;
      state.activeHotspotIdx = 0;
      renderMain();
      const newListEl = document.querySelector('#main-slot .anatomy-list');
      if (newListEl) { newListEl.scrollTop = savedTop; newListEl.scrollLeft = savedLeft; }
    });
  });
  root.querySelectorAll('[data-hotspot]').forEach(btn => {
    btn.addEventListener('click', () => {
      const listEl = root.querySelector('.anatomy-list');
      const savedTop = listEl ? listEl.scrollTop : 0;
      const savedLeft = listEl ? listEl.scrollLeft : 0;
      state.activeHotspotIdx = Number(btn.dataset.hotspot);
      renderMain();
      const newListEl = document.querySelector('#main-slot .anatomy-list');
      if (newListEl) { newListEl.scrollTop = savedTop; newListEl.scrollLeft = savedLeft; }
    });
  });

  // Builder
  root.querySelectorAll('[data-suite-study]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.suiteState.studyType = btn.dataset.suiteStudy;
      saveSuiteState(state.suiteState);
      renderMain();
    });
  });
  root.querySelectorAll('[data-suite-outcome]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.suiteState.outcomeType = btn.dataset.suiteOutcome;
      saveSuiteState(state.suiteState);
      renderMain();
    });
  });
  root.querySelectorAll('[data-suite-method]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.suiteMethod;
      const idx = state.suiteState.methods.indexOf(m);
      if (idx >= 0) state.suiteState.methods.splice(idx, 1);
      else state.suiteState.methods.push(m);
      saveSuiteState(state.suiteState);
      renderMain();
    });
  });
  root.querySelectorAll('[data-suite-check]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.suiteState.checked[cb.dataset.suiteCheck] = cb.checked;
      saveSuiteState(state.suiteState);
      renderMain();
    });
  });
  root.querySelector('#btn-export-suite')?.addEventListener('click', async () => {
    const md = exportSuiteMarkdown(state.suiteState, generatePaperSuite(state.suiteState));
    try { await navigator.clipboard.writeText(md); showToast('✅ 专属投稿检验与图表清单 (Markdown) 已复制！'); }
    catch (_) { showToast('⚠️ 无法访问剪贴板'); }
  });
  root.querySelector('#btn-reset-suite')?.addEventListener('click', () => {
    state.suiteState.checked = {};
    saveSuiteState(state.suiteState);
    renderMain();
  });
}

// =========================================================================
// 独立弹窗与悬浮返回层（绝不影响侧栏和主页面）
// =========================================================================
function renderSearchResultsHTML(query) {
  const res = runGlobalSearch(query);
  const empty = !res.chapters.length && !res.concepts.length && !res.charts.length;
  return `
    ${empty ? `<p style="padding:20px;text-align:center;color:var(--text-soft);">未找到匹配内容，试试搜索：正态分布、t检验、ANOVA、卡方、秩和、Cox、RERI、SMOTE、brms、JMbayes2</p>` : ''}
    ${res.chapters.length ? `
      <div class="search-group-title">📖 课程章节 (${res.chapters.length})</div>
      ${res.chapters.map(ch => `
        <button class="search-row" data-open-ch="${ch.id}">
          <strong>第 ${ch.num} 章 · ${escapeHtml(ch.title)}</strong>
          <span>${escapeHtml(ch.subtitle)}</span>
        </button>
      `).join('')}
    ` : ''}
    ${res.concepts.length ? `
      <div class="search-group-title">💡 核心概念速查 (${res.concepts.length})</div>
      ${res.concepts.map(c => `
        <button class="search-row" data-concept="${c.id}">
          <strong>${escapeHtml(c.term)} (${escapeHtml(c.en)})</strong>
          <span>${escapeHtml(c.summary)}</span>
        </button>
      `).join('')}
    ` : ''}
    ${res.charts.length ? `
      <div class="search-group-title">🔬 15 类图表解剖 (${res.charts.length})</div>
      ${res.charts.map(ca => `
        <button class="search-row" data-open-anatomy="${ca.id}">
          <strong>${ca.num}. ${escapeHtml(ca.title)}</strong>
          <span>${escapeHtml(ca.placement)}</span>
        </button>
      `).join('')}
    ` : ''}`;
}

function openSearchModal() {
  state.searchOpen = true;
  renderOverlays();
  setTimeout(() => document.getElementById('global-search-input')?.focus(), 20);
}

function renderOverlays() {
  const slot = document.getElementById('overlay-slot');
  if (!slot) return;

  const returnHTML = (state.returnStack && state.view === 'chapter') ? `
    <div class="return-bar">
      <span>已跨章节跳转查看前序内容</span>
      <button id="btn-return-prev">← 返回 ${escapeHtml(state.returnStack.title)}</button>
      <button class="dismiss-x" id="btn-dismiss-return" title="关闭">✕</button>
    </div>` : '';

  const c = state.activeConceptId ? CONCEPTS[state.activeConceptId] : null;
  const targetCh = c ? CHAPTER_MAP[c.chapterId] : null;
  const conceptHTML = c ? `
    <div class="modal-backdrop" id="concept-backdrop">
      <div class="modal-card" style="max-width:540px;">
        <div class="concept-modal-body">
          <span class="badge-mod">30 秒核心概念速览</span>
          <h3 style="margin-top:8px;">${escapeHtml(c.term)}</h3>
          <div class="concept-en">${escapeHtml(c.en)}</div>
          <p style="font-size:14px;margin:0 0 10px;"><strong>定义与机制：</strong>${escapeHtml(c.summary)}</p>
          <div class="bam-box" style="margin-bottom:10px;font-size:13.5px;">💡 StatQuest 直觉：${escapeHtml(c.intuition)}</div>
          <div class="check-flag">🚨 审稿红线：${escapeHtml(c.redFlag)}</div>
        </div>
        <div class="concept-modal-actions">
          <button class="btn-ghost" id="btn-close-concept">关闭</button>
          ${targetCh ? `<button class="btn-primary" id="btn-jump-concept" data-target-ch="${targetCh.id}">精读原章节（第 ${targetCh.num} 章）→</button>` : ''}
        </div>
      </div>
    </div>` : '';

  const searchHTML = state.searchOpen ? `
    <div class="modal-backdrop" id="search-backdrop">
      <div class="modal-card">
        <div class="search-input-wrap">
          <span>🔍</span>
          <input class="search-input" id="global-search-input" type="text"
                 placeholder="搜基础检验(正态/t检验/方差/卡方/秩和)、高阶方法(MSM/RERI/brms)或R包..."
                 value="${escapeHtml(state.searchQuery)}" />
          <button class="btn-ghost" id="btn-close-search" style="padding:4px 9px;font-size:12px;">ESC</button>
        </div>
        <div class="search-results" id="global-search-results">
          ${renderSearchResultsHTML(state.searchQuery)}
        </div>
      </div>
    </div>` : '';

  slot.innerHTML = returnHTML + conceptHTML + searchHTML;

  slot.querySelector('#btn-return-prev')?.addEventListener('click', () => {
    const prev = state.returnStack;
    state.returnStack = null;
    if (prev) openChapter(prev.chapterId, { restoreScrollY: prev.scrollY, ensureSidebarVisible: true });
  });
  slot.querySelector('#btn-dismiss-return')?.addEventListener('click', () => {
    state.returnStack = null;
    renderOverlays();
  });
  slot.querySelector('#btn-close-concept')?.addEventListener('click', () => {
    state.activeConceptId = null;
    renderOverlays();
  });
  slot.querySelector('#concept-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'concept-backdrop') { state.activeConceptId = null; renderOverlays(); }
  });
  slot.querySelector('#btn-jump-concept')?.addEventListener('click', (e) => {
    openChapter(e.currentTarget.dataset.targetCh, { recordReturn: true, ensureSidebarVisible: true });
  });

  const bindSearchClicks = (container) => {
    container.querySelectorAll('[data-open-ch]').forEach(btn => {
      btn.addEventListener('click', () => openChapter(btn.dataset.openCh, { ensureSidebarVisible: true }));
    });
    container.querySelectorAll('[data-concept]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.searchOpen = false;
        state.activeConceptId = btn.dataset.concept;
        renderOverlays();
      });
    });
    container.querySelectorAll('[data-open-anatomy]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.anatomyId = btn.dataset.openAnatomy;
        state.activeHotspotIdx = 0;
        state.searchOpen = false;
        switchView('anatomy');
      });
    });
  };
  slot.querySelector('#btn-close-search')?.addEventListener('click', () => {
    state.searchOpen = false;
    renderOverlays();
  });
  slot.querySelector('#search-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'search-backdrop') { state.searchOpen = false; renderOverlays(); }
  });
  const searchInput = slot.querySelector('#global-search-input');
  const searchResults = slot.querySelector('#global-search-results');
  if (searchInput && searchResults) {
    bindSearchClicks(searchResults);
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      searchResults.innerHTML = renderSearchResultsHTML(state.searchQuery);
      bindSearchClicks(searchResults);
    });
  }
}

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (state.searchOpen) { state.searchOpen = false; renderOverlays(); }
    else openSearchModal();
  } else if (e.key === 'Escape') {
    if (state.searchOpen || state.activeConceptId) {
      state.searchOpen = false;
      state.activeConceptId = null;
      renderOverlays();
    }
  }
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  updateTopbar();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

mountShell();
