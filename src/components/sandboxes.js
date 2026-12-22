// V3 7 合 1 StatQuest 交互实验室（重磅新增：PASS 对标级 6 场景临床样本量与效能/MDE 动态估算器！）

export function renderSandboxHTML(sandboxId) {
  switch (sandboxId) {
    case 'sample_size':
      return `
        <div class="sandbox-card" data-sandbox="sample_size">
          <div class="sandbox-header">
            <span class="sandbox-badge">PASS 对标 · 样本量实验室</span>
            <h4>临床研究全场景样本量、把握度曲线（Power Curve）与 MDE 估算器</h4>
          </div>
          <p class="sandbox-desc">切换 6 大临床科研设计，实时核算净样本量、10%–20% 失访上浮人数、动态效能曲线，并一键生成标书/SCI 论文 Methods 标准段落！</p>
          <div class="sandbox-btn-group">
            <button type="button" class="sb-toggle active" data-ss-mode="prop">① 两率比较 (队列/RCT)</button>
            <button type="button" class="sb-toggle" data-ss-mode="mean">② 两均数比较 (t 检验)</button>
            <button type="button" class="sb-toggle" data-ss-mode="noninf">③ RCT 非劣效试验</button>
            <button type="button" class="sb-toggle" data-ss-mode="surv">④ 生存分析 (Cox/Log-rank)</button>
            <button type="button" class="sb-toggle" data-ss-mode="survey">⑤ 患病率流调 (含 DEFF)</button>
            <button type="button" class="sb-toggle" data-ss-mode="mde">⑥ 既有数据库 MDE 反推</button>
          </div>
          <div class="sandbox-calc-grid" id="ss-inputs"></div>
          <div class="sandbox-output" id="sb-ss-out"></div>
        </div>`;
    case 'pvalue_ci':
      return `
        <div class="sandbox-card" data-sandbox="pvalue_ci">
          <div class="sandbox-header">
            <span class="sandbox-badge">StatQuest 交互沙盒</span>
            <h4>样本量 N、效应量与 95% CI / MCID 动态实验室</h4>
          </div>
          <p class="sandbox-desc">拖动滑块观察：为什么超大样本下毫无临床意义的微小差异也能算出 P &lt; 0.001？</p>
          <div class="sandbox-controls">
            <label>每组样本量 n = <strong id="sb-n-val">400</strong>
              <input type="range" id="sb-n" min="40" max="5000" step="20" value="400" />
            </label>
            <label>真实死亡率绝对降幅 ARR = <strong id="sb-arr-val">4.0%</strong>
              <input type="range" id="sb-arr" min="0.5" max="10" step="0.5" value="4.0" />
            </label>
            <label>预设 MCID 阈值 = <strong id="sb-mcid-val">2.0%</strong> (低负担1-2% / 高创伤3-5%)
              <input type="range" id="sb-mcid" min="1.0" max="6.0" step="0.5" value="2.0" />
            </label>
          </div>
          <div class="sandbox-output" id="sb-pvalue-out"></div>
        </div>`;
    case 'psm_caliper':
      return `
        <div class="sandbox-card" data-sandbox="psm_caliper">
          <div class="sandbox-header">
            <span class="sandbox-badge">StatQuest 交互沙盒</span>
            <h4>PSM 卡尺值（Caliper）权衡模拟器：均衡性 |SMD| vs 样本保留率</h4>
          </div>
          <p class="sandbox-desc">拖动卡尺（SD of logit PS），实时观察基线 SOFA 的 |SMD| 能否落入 0.10 红线以内，以及损失了多少匹配对！</p>
          <div class="sandbox-controls">
            <label>匹配卡尺 Caliper = <strong id="sb-cal-val">0.20</strong> SD
              <input type="range" id="sb-cal" min="0.02" max="0.60" step="0.02" value="0.20" />
            </label>
          </div>
          <div class="sandbox-output" id="sb-psm-out"></div>
        </div>`;
    case 'cox_ph':
      return `
        <div class="sandbox-card" data-sandbox="cox_ph">
          <div class="sandbox-header">
            <span class="sandbox-badge">StatQuest 交互沙盒</span>
            <h4>Cox 等比例风险（PH 假定）违背与 Schoenfeld 残差模拟器</h4>
          </div>
          <p class="sandbox-desc">切换“恒定比例风险”与“曲线交叉/早期高危后期获益”，直观体会为什么 PH 违背时必须改用分段 Cox 或 RMST！</p>
          <div class="sandbox-btn-group">
            <button type="button" class="sb-toggle active" data-ph-mode="prop">场景 A：满足 PH 假定（全程稳定获益）</button>
            <button type="button" class="sb-toggle" data-ph-mode="cross">场景 B：违背 PH 假定（前期高危、后期获益交叉）</button>
          </div>
          <div class="sandbox-output" id="sb-ph-out"></div>
        </div>`;
    case 'rcs_knots':
      return `
        <div class="sandbox-card" data-sandbox="rcs_knots">
          <div class="sandbox-header">
            <span class="sandbox-badge">StatQuest 交互沙盒</span>
            <h4>RCS 节点数（Knots）与过拟合震荡实验室</h4>
          </div>
          <p class="sandbox-desc">切换节点数 3 / 4 / 5 / 7，观察 24h 液体平衡 U 型曲线平滑度、尾部 95% CI 膨胀与 AIC 变化！</p>
          <div class="sandbox-btn-group">
            <button type="button" class="sb-toggle" data-knots="3">3 Knots (欠拟合风险)</button>
            <button type="button" class="sb-toggle active" data-knots="4">4 Knots (AIC 最优 ✓)</button>
            <button type="button" class="sb-toggle" data-knots="5">5 Knots (略显波浪)</button>
            <button type="button" class="sb-toggle" data-knots="7">7 Knots (过拟合震荡!)</button>
          </div>
          <div class="sandbox-output" id="sb-rcs-out"></div>
        </div>`;
    case 'bayes_prior':
      return `
        <div class="sandbox-card" data-sandbox="bayes_prior">
          <div class="sandbox-header">
            <span class="sandbox-badge">StatQuest 交互沙盒</span>
            <h4>贝叶斯三先验更新模拟器（Prior × Data → Posterior 获益概率）</h4>
          </div>
          <p class="sandbox-desc">切换怀疑性 / 中立 / 乐观先验，并拖动样本量，实时查看后验 OR、95% CrI 与临床获益概率 P(OR &lt; 1.0)！</p>
          <div class="sandbox-btn-group">
            <button type="button" class="sb-toggle" data-prior="skeptical">怀疑性先验 N(0, 0.30)</button>
            <button type="button" class="sb-toggle active" data-prior="neutral">中立弱先验 N(0, 1.00)</button>
            <button type="button" class="sb-toggle" data-prior="enthusiastic">乐观先验 N(-0.25, 0.35)</button>
          </div>
          <div class="sandbox-controls" style="margin-top:10px;">
            <label>当前研究事件信息量（样本量 N）= <strong id="sb-bn-val">1200</strong>
              <input type="range" id="sb-bn" min="150" max="4800" step="150" value="1200" />
            </label>
          </div>
          <div class="sandbox-output" id="sb-bayes-out"></div>
        </div>`;
    case 'evalue_calc':
      return `
        <div class="sandbox-card" data-sandbox="evalue_calc">
          <div class="sandbox-header">
            <span class="sandbox-badge">科研实战计算器</span>
            <h4>E-value 未测量混杂定量计算器（VanderWeele &amp; Ding 公式）</h4>
          </div>
          <p class="sandbox-desc">输入你论文中的校正 HR / RR / OR 点估计值及 95% CI，一键生成精准 E-value 与审稿人回复参考话术！</p>
          <div class="sandbox-calc-grid">
            <label>指标类型
              <select id="ev-type">
                <option value="rr">RR / HR（或罕见结局 OR）</option>
                <option value="or_common">常见结局 OR (&gt;15% 自动开方转换)</option>
              </select>
            </label>
            <label>点估计值 (Est)
              <input type="number" id="ev-est" step="0.01" min="0.05" max="20" value="0.78" />
            </label>
            <label>95% CI 下限 (Low)
              <input type="number" id="ev-lo" step="0.01" min="0.05" max="20" value="0.70" />
            </label>
            <label>95% CI 上限 (High)
              <input type="number" id="ev-hi" step="0.01" min="0.05" max="20" value="0.88" />
            </label>
          </div>
          <div class="sandbox-output" id="sb-evalue-out"></div>
        </div>`;
    default:
      return '';
  }
}

export function initSandboxes(rootEl) {
  initSampleSizeLab(rootEl);

  // 1. P-value & CI
  const nSlider = rootEl.querySelector('#sb-n');
  const arrSlider = rootEl.querySelector('#sb-arr');
  const mcidSlider = rootEl.querySelector('#sb-mcid');
  if (nSlider && arrSlider && mcidSlider) {
    const update = () => {
      const n = Number(nSlider.value);
      const arr = Number(arrSlider.value) / 100;
      const mcidPct = Number(mcidSlider.value);
      const p0 = 0.27;
      const p1 = Math.max(0.02, p0 - arr);
      const se = Math.sqrt((p0 * (1 - p0) + p1 * (1 - p1)) / n);
      const z = arr / se;
      const pval = 2 * (1 - normalCDF(Math.abs(z)));
      const ciLo = (arr - 1.96 * se) * 100;
      const ciHi = (arr + 1.96 * se) * 100;
      rootEl.querySelector('#sb-n-val').textContent = n;
      rootEl.querySelector('#sb-arr-val').textContent = (arr * 100).toFixed(1) + '%';
      rootEl.querySelector('#sb-mcid-val').textContent = mcidPct.toFixed(1) + '%';

      const pStr = pval < 0.001 ? 'P < 0.001' : 'P = ' + pval.toFixed(3);
      const sigStat = pval < 0.05;
      const sigClin = arr * 100 >= mcidPct;
      let verdict = '';
      if (sigStat && sigClin) verdict = `✅ 兼具统计学显著性与临床意义（超过当前预设 MCID ${mcidPct.toFixed(1)}%）`;
      else if (sigStat && !sigClin) verdict = `⚠️ 统计显著但未达当前预设 MCID ${mcidPct.toFixed(1)}%（若为高创伤/高成本干预，大样本陷阱警示！）`;
      else if (!sigStat && sigClin) verdict = `⚠️ 效应幅度超过 MCID ${mcidPct.toFixed(1)}% 有临床潜力，但样本量不足导致 95% CI 过宽跨越 0！`;
      else verdict = `❌ 既无统计显著性，也未达到当前预设临床最小重要差异 (${mcidPct.toFixed(1)}%)。`;

      const mapX = v => Math.max(20, Math.min(460, 120 + v * 28));
      rootEl.querySelector('#sb-pvalue-out').innerHTML = `
        <div class="sb-metrics">
          <div><span>绝对风险降幅 ARR</span><strong>${(arr * 100).toFixed(1)}%</strong></div>
          <div><span>95% 置信区间</span><strong>${ciLo.toFixed(1)}% 至 ${ciHi.toFixed(1)}%</strong></div>
          <div><span>双侧检验 P 值</span><strong class="${sigStat ? 'txt-teal' : 'txt-amber'}">${pStr}</strong></div>
        </div>
        <svg viewBox="0 0 480 86" class="sb-svg">
          <line x1="20" y1="54" x2="460" y2="54" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="${mapX(0)}" y1="14" x2="${mapX(0)}" y2="62" stroke="#1e293b" stroke-width="1.5"/>
          <line x1="${mapX(mcidPct)}" y1="14" x2="${mapX(mcidPct)}" y2="62" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="${mapX(0)}" y="76" font-size="10" text-anchor="middle" fill="#334155">无效 0%</text>
          <text x="${mapX(mcidPct)}" y="76" font-size="10" text-anchor="middle" fill="#d97706" font-weight="700">MCID ${mcidPct.toFixed(1)}%</text>
          <line x1="${mapX(ciLo)}" y1="36" x2="${mapX(ciHi)}" y2="36" stroke="#0d5c63" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${mapX(arr * 100)}" cy="36" r="6" fill="#0d5c63"/>
        </svg>
        <div class="sb-verdict">${verdict}</div>`;
    };
    nSlider.addEventListener('input', update);
    arrSlider.addEventListener('input', update);
    mcidSlider.addEventListener('input', update);
    update();
  }

  // 2. PSM Caliper
  const calSlider = rootEl.querySelector('#sb-cal');
  if (calSlider) {
    const update = () => {
      const cal = Number(calSlider.value);
      rootEl.querySelector('#sb-cal-val').textContent = cal.toFixed(2);
      const smd = Math.min(0.38, 0.012 + Math.pow(cal, 1.35) * 0.42);
      const retained = Math.round(2400 * (1 - Math.exp(-cal * 7.5)) * 0.94);
      const pct = Math.round((retained / 2400) * 100);
      const pass = smd < 0.10;
      const barW = Math.min(340, smd * 850);
      rootEl.querySelector('#sb-psm-out').innerHTML = `
        <div class="sb-metrics">
          <div><span>匹配后基线 SOFA |SMD|</span><strong class="${pass ? 'txt-teal' : 'txt-rose'}">${smd.toFixed(3)} ${pass ? '(均衡 ✓)' : '(失衡 ✗)'}</strong></div>
          <div><span>成功匹配对数</span><strong>${retained} 对 (${pct}% 保留)</strong></div>
          <div><span>临床建议</span><strong>${cal <= 0.06 ? '过紧：丢样本过多' : cal <= 0.24 ? '黄金区间 (0.1–0.2 SD)' : '偏松：残留混杂风险'}</strong></div>
        </div>
        <svg viewBox="0 0 480 68" class="sb-svg">
          <rect x="90" y="20" width="350" height="18" rx="4" fill="#f1f5f9"/>
          <rect x="90" y="20" width="${barW}" height="18" rx="4" fill="${pass ? '#0d5c63' : '#e11d48'}"/>
          <line x1="${90 + 0.10 * 850}" y1="10" x2="${90 + 0.10 * 850}" y2="48" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="82" y="33" font-size="11" text-anchor="end" fill="#334155">SOFA |SMD|</text>
          <text x="${90 + 0.10 * 850}" y="60" font-size="10" text-anchor="middle" fill="#dc2626" font-weight="700">红线 0.10</text>
        </svg>`;
    };
    calSlider.addEventListener('input', update);
    update();
  }

  // 3. Cox PH
  const phBtns = rootEl.querySelectorAll('[data-ph-mode]');
  if (phBtns.length) {
    const renderPH = (mode) => {
      const isProp = mode === 'prop';
      rootEl.querySelector('#sb-ph-out').innerHTML = `
        <div class="sb-dual-svg">
          <div>
            <div class="sb-mini-title">KM 生存曲线形态</div>
            <svg viewBox="0 0 240 120" class="sb-svg">
              <line x1="24" y1="12" x2="24" y2="104" stroke="#334155"/><line x1="24" y1="104" x2="225" y2="104" stroke="#334155"/>
              ${isProp
                ? `<path d="M24,18 L220,46" fill="none" stroke="#0d5c63" stroke-width="2.5"/><path d="M24,18 L220,76" fill="none" stroke="#d97706" stroke-width="2.5"/>`
                : `<path d="M24,18 Q85,68 130,66 T220,44" fill="none" stroke="#0d5c63" stroke-width="2.5"/><path d="M24,18 Q95,40 130,66 T220,92" fill="none" stroke="#d97706" stroke-width="2.5"/>`}
            </svg>
          </div>
          <div>
            <div class="sb-mini-title">Scaled Schoenfeld 残差趋势</div>
            <svg viewBox="0 0 240 120" class="sb-svg">
              <line x1="24" y1="12" x2="24" y2="104" stroke="#334155"/><line x1="24" y1="104" x2="225" y2="104" stroke="#334155"/>
              <line x1="24" y1="58" x2="225" y2="58" stroke="#94a3b8" stroke-dasharray="4 3"/>
              ${isProp
                ? `<path d="M30,58 Q125,54 218,59" fill="none" stroke="#0d5c63" stroke-width="2.5"/><text x="125" y="28" font-size="11" font-weight="700" fill="#0d5c63" text-anchor="middle">PH 检验 P = 0.42 ✓</text>`
                : `<path d="M30,26 Q125,58 218,92" fill="none" stroke="#e11d48" stroke-width="2.5"/><text x="125" y="28" font-size="11" font-weight="700" fill="#e11d48" text-anchor="middle">PH 检验 P = 0.002 ✗</text>`}
            </svg>
          </div>
        </div>
        <div class="sb-verdict">${isProp
          ? '✅ 满足 PH 假定：残差拟合线水平，单一校正 HR = 0.78 准确反映全程获益。'
          : '🚨 严重违背 PH 假定：残差斜率剧烈倾斜！切勿硬报单一 HR，请立即切换【0–7天 / 8–28天分段 Cox】或【RMST 限制性平均生存时间】！'}</div>`;
    };
    phBtns.forEach(btn => btn.addEventListener('click', () => {
      phBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPH(btn.dataset.phMode);
    }));
    renderPH('prop');
  }

  // 4. RCS Knots
  const rcsBtns = rootEl.querySelectorAll('[data-knots]');
  if (rcsBtns.length) {
    const configs = {
      '3': { aic: '4218.6', path: 'M30,72 Q220,104 450,42', note: '⚠️ 节点偏少：U 型左侧负平衡风险上扬刻画略显僵硬。' },
      '4': { aic: '4204.2 (最小 ✓)', path: 'M30,52 Q155,102 225,98 Q340,90 450,28', note: '✅ AIC 最小且形态平滑：精准捕捉谷底拐点 +500 mL，推荐主模型！' },
      '5': { aic: '4206.1', path: 'M30,50 Q120,94 195,99 Q265,94 345,84 Q405,62 450,24', note: 'ℹ️ 与 4 节点形态高度一致，适合作为附件敏感性对照图。' },
      '7': { aic: '4215.8', path: 'M30,38 Q85,96 145,82 Q205,106 270,84 Q335,96 395,52 T450,18', note: '🚨 过拟合警报：节点过多出现违背生理常识的局部波浪震荡，AIC 反升！' }
    };
    const renderRCS = (k) => {
      const c = configs[k];
      rootEl.querySelector('#sb-rcs-out').innerHTML = `
        <div class="sb-metrics">
          <div><span>当前节点数</span><strong>${k} Knots</strong></div>
          <div><span>模型 AIC</span><strong class="${k === '4' ? 'txt-teal' : ''}">${c.aic}</strong></div>
          <div><span>非线性 P 值</span><strong>P &lt; 0.001</strong></div>
        </div>
        <svg viewBox="0 0 480 120" class="sb-svg">
          <line x1="24" y1="98" x2="460" y2="98" stroke="#94a3b8" stroke-dasharray="4 3"/>
          <path d="${c.path}" fill="none" stroke="${k === '7' ? '#e11d48' : '#0d5c63'}" stroke-width="2.8"/>
          <text x="456" y="92" font-size="10" text-anchor="end" fill="#64748b">HR = 1.0</text>
        </svg>
        <div class="sb-verdict">${c.note}</div>`;
    };
    rcsBtns.forEach(btn => btn.addEventListener('click', () => {
      rcsBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRCS(btn.dataset.knots);
    }));
    renderRCS('4');
  }

  // 5. Bayesian Prior Updater
  const bBtns = rootEl.querySelectorAll('[data-prior]');
  const bnSlider = rootEl.querySelector('#sb-bn');
  if (bBtns.length && bnSlider) {
    let activePrior = 'neutral';
    const priors = {
      skeptical: { mu: 0.0, sd: 0.30, label: '怀疑性先验 N(0, 0.30)' },
      neutral: { mu: 0.0, sd: 1.00, label: '中立弱先验 N(0, 1.00)' },
      enthusiastic: { mu: -0.25, sd: 0.35, label: '乐观先验 N(-0.25, 0.35)' }
    };
    const updateBayes = () => {
      const N = Number(bnSlider.value);
      rootEl.querySelector('#sb-bn-val').textContent = N;
      const pr = priors[activePrior];
      const dataMu = -0.25;
      const dataSd = 4.2 / Math.sqrt(N);
      const postPrec = 1 / (pr.sd * pr.sd) + 1 / (dataSd * dataSd);
      const postVar = 1 / postPrec;
      const postSd = Math.sqrt(postVar);
      const postMu = postVar * (pr.mu / (pr.sd * pr.sd) + dataMu / (dataSd * dataSd));

      const orMed = Math.exp(postMu);
      const criLo = Math.exp(postMu - 1.96 * postSd);
      const criHi = Math.exp(postMu + 1.96 * postSd);
      const pBen = normalCDF((0 - postMu) / postSd) * 100;
      const pMcid = normalCDF((Math.log(0.85) - postMu) / postSd) * 100;

      rootEl.querySelector('#sb-bayes-out').innerHTML = `
        <div class="sb-metrics">
          <div><span>后验中位 OR (95% CrI)</span><strong>${orMed.toFixed(2)} (${criLo.toFixed(2)}–${criHi.toFixed(2)})</strong></div>
          <div><span>任意获益概率 P(OR &lt; 1.0)</span><strong class="txt-teal">${pBen.toFixed(1)}%</strong></div>
          <div><span>临床重要获益 P(OR &lt; 0.85)</span><strong class="txt-amber">${pMcid.toFixed(1)}%</strong></div>
        </div>
        <div class="sb-verdict">在 <strong>${pr.label}</strong> 与 N = ${N} 真实数据融合下：干预降低死亡率的后验概率为 <strong>${pBen.toFixed(1)}%</strong>。把 N 拖到 4800，即使最严苛的怀疑性先验也会被大样本数据强力说服！</div>`;
    };
    bBtns.forEach(btn => btn.addEventListener('click', () => {
      bBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activePrior = btn.dataset.prior;
      updateBayes();
    }));
    bnSlider.addEventListener('input', updateBayes);
    updateBayes();
  }

  // 6. E-value Calculator
  const evType = rootEl.querySelector('#ev-type');
  const evEst = rootEl.querySelector('#ev-est');
  const evLo = rootEl.querySelector('#ev-lo');
  const evHi = rootEl.querySelector('#ev-hi');
  if (evType && evEst && evLo && evHi) {
    const calcE = (rr) => (rr <= 1 ? 1.0 : rr + Math.sqrt(rr * (rr - 1)));
    const updateEV = () => {
      const type = evType.value;
      const est = parseFloat(evEst.value) || 1;
      const lo = parseFloat(evLo.value) || 1;
      const hi = parseFloat(evHi.value) || 1;
      const toRR = (val) => (type === 'or_common' ? Math.sqrt(val) : val);
      const rEst = toRR(est), rLo = toRR(lo), rHi = toRR(hi);
      let evPoint = 1.0, evCI = 1.0;
      if (rEst >= 1) { evPoint = calcE(rEst); evCI = rLo <= 1 ? 1.0 : calcE(rLo); }
      else { evPoint = calcE(1 / rEst); evCI = rHi >= 1 ? 1.0 : calcE(1 / rHi); }
      rootEl.querySelector('#sb-evalue-out').innerHTML = `
        <div class="sb-metrics">
          <div><span>点估计值 E-value</span><strong class="txt-teal">${evPoint.toFixed(2)}</strong></div>
          <div><span>95% CI 临界 E-value</span><strong class="${evCI > 1.3 ? 'txt-teal' : 'txt-amber'}">${evCI.toFixed(2)}</strong></div>
          <div><span>未测量混杂稳健评级</span><strong>${evCI >= 1.8 ? '高度稳健 ✓' : evCI > 1.25 ? '中等稳健' : '较脆弱（需谨慎讨论）'}</strong></div>
        </div>
        <div class="sb-verdict"><strong>顶刊标准英文解读参考：</strong>The E-value for the point estimate was <strong>${evPoint.toFixed(2)}</strong> (and <strong>${evCI.toFixed(2)}</strong> for the confidence interval limit closest to the null), meaning an unmeasured confounder would need to be associated with both exposure and outcome by a risk ratio of at least ${evPoint.toFixed(2)}-fold each to fully explain away the observed association.</div>`;
    };
    [evType, evEst, evLo, evHi].forEach(el => el.addEventListener('input', updateEV));
    updateEV();
  }
}

// PASS 对标级 6 场景临床样本量与效能/MDE 估算器实现
function initSampleSizeLab(rootEl) {
  const btns = rootEl.querySelectorAll('[data-ss-mode]');
  const inputsEl = rootEl.querySelector('#ss-inputs');
  const outEl = rootEl.querySelector('#sb-ss-out');
  if (!btns.length || !inputsEl || !outEl) return;

  let mode = 'prop';
  const zAlpha = (a, oneSided = false) => invNorm(1 - (oneSided ? a : a / 2));

  const renderInputs = () => {
    if (mode === 'prop') {
      inputsEl.innerHTML = `
        <label>对照组事件率 p₀ (%)<input type="number" id="ss-p0" value="27" min="1" max="95" step="1"/></label>
        <label>干预组事件率 p₁ (%)<input type="number" id="ss-p1" value="21" min="1" max="95" step="1"/></label>
        <label>把握度 Power<select id="ss-pow"><option value="0.80">80%</option><option value="0.90" selected>90%</option></select></label>
        <label>对照:暴露 配比 k<input type="number" id="ss-k" value="1" min="0.5" max="4" step="0.5"/></label>`;
    } else if (mode === 'mean') {
      inputsEl.innerHTML = `
        <label>预期均数差 |μ₁-μ₂|<input type="number" id="ss-md" value="1.5" min="0.1" step="0.1"/></label>
        <label>合并标准差 SD (σ)<input type="number" id="ss-sd" value="3.8" min="0.1" step="0.1"/></label>
        <label>把握度 Power<select id="ss-pow"><option value="0.80" selected>80%</option><option value="0.90">90%</option></select></label>
        <label>组间配比 k<input type="number" id="ss-k" value="1" min="0.5" max="4" step="0.5"/></label>`;
    } else if (mode === 'noninf') {
      inputsEl.innerHTML = `
        <label>预期有效率 p (%)<input type="number" id="ss-p0" value="75" min="10" max="95" step="1"/></label>
        <label>非劣效界值 Δ (%)<input type="number" id="ss-delta" value="8" min="1" max="25" step="1"/></label>
        <label>把握度 Power<select id="ss-pow"><option value="0.80" selected>80%</option><option value="0.90">90%</option></select></label>
        <label>单侧显著水准 α<input type="number" id="ss-a" value="0.025" step="0.005" min="0.01" max="0.05"/></label>`;
    } else if (mode === 'surv') {
      inputsEl.innerHTML = `
        <label>预期风险比 HR<input type="number" id="ss-hr" value="0.78" min="0.3" max="0.95" step="0.02"/></label>
        <label>总体终点事件率 (%)<input type="number" id="ss-evr" value="24" min="5" max="85" step="1"/></label>
        <label>暴露组占比 (%)<input type="number" id="ss-prop" value="50" min="10" max="80" step="5"/></label>
        <label>把握度 Power<select id="ss-pow"><option value="0.80">80%</option><option value="0.90" selected>90%</option></select></label>`;
    } else if (mode === 'survey') {
      inputsEl.innerHTML = `
        <label>预期患病率 p (%)<input type="number" id="ss-p0" value="24" min="1" max="90" step="1"/></label>
        <label>允许误差 d (%)<input type="number" id="ss-d" value="2.5" min="0.5" max="10" step="0.5"/></label>
        <label>复杂抽样设计效应 DEFF<input type="number" id="ss-deff" value="1.5" min="1.0" max="3.0" step="0.1"/></label>
        <label>置信度<select id="ss-a"><option value="0.05" selected>95% (α=0.05)</option><option value="0.01">99% (α=0.01)</option></select></label>`;
    } else if (mode === 'mde') {
      inputsEl.innerHTML = `
        <label>现有数据库总样本量 N<input type="number" id="ss-N" value="4800" min="100" max="50000" step="100"/></label>
        <label>对照组事件率 p₀ (%)<input type="number" id="ss-p0" value="27" min="2" max="80" step="1"/></label>
        <label>暴露组占比 (%)<input type="number" id="ss-prop" value="50" min="10" max="80" step="5"/></label>
        <label>目标把握度 Power<select id="ss-pow"><option value="0.80" selected>80%</option><option value="0.90">90%</option></select></label>`;
    }
    inputsEl.querySelectorAll('input, select').forEach(el => el.addEventListener('input', compute));
    compute();
  };

  const buildPowerSvg = (nTarget, calcPowerFn) => {
    const maxN = Math.max(40, Math.round(nTarget * 1.5));
    const pts = [];
    for (let i = 1; i <= 24; i++) {
      const n = (maxN * i) / 24;
      const pw = Math.min(0.995, Math.max(0.05, calcPowerFn(n)));
      const x = 42 + (i / 24) * 410;
      const y = 108 - pw * 92;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const tx = 42 + (nTarget / maxN) * 410;
    const y80 = 108 - 0.80 * 92;
    const y90 = 108 - 0.90 * 92;
    return `
      <svg viewBox="0 0 480 126" class="sb-svg" style="margin-top:8px;">
        <line x1="42" y1="14" x2="42" y2="108" stroke="#64748b"/>
        <line x1="42" y1="108" x2="456" y2="108" stroke="#64748b"/>
        <line x1="42" y1="${y80}" x2="456" y2="${y80}" stroke="#d97706" stroke-dasharray="4 3"/>
        <line x1="42" y1="${y90}" x2="456" y2="${y90}" stroke="#0d5c63" stroke-dasharray="4 3"/>
        <text x="38" y="${y80 + 3}" font-size="9.5" text-anchor="end" fill="#d97706">80%</text>
        <text x="38" y="${y90 + 3}" font-size="9.5" text-anchor="end" fill="#0d5c63">90%</text>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
        <line x1="${tx}" y1="16" x2="${tx}" y2="108" stroke="#0d5c63" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="${Math.min(410, tx + 6)}" y="28" font-size="10.5" font-weight="700" fill="#0d5c63">达标净总样本 N = ${nTarget}</text>
        <text x="250" y="122" font-size="10" text-anchor="middle" fill="#475569">总样本量 N（Power Curve 动态效能曲线）</text>
      </svg>`;
  };

  const compute = () => {
    const za = zAlpha(0.05, false);
    if (mode === 'prop') {
      const p0 = (parseFloat(inputsEl.querySelector('#ss-p0').value) || 27) / 100;
      const p1 = (parseFloat(inputsEl.querySelector('#ss-p1').value) || 21) / 100;
      const pow = parseFloat(inputsEl.querySelector('#ss-pow').value) || 0.90;
      const k = parseFloat(inputsEl.querySelector('#ss-k').value) || 1;
      const zb = invNorm(pow);
      const diff = Math.max(0.005, Math.abs(p0 - p1));
      const pbar = (p1 + k * p0) / (1 + k);
      const n1 = Math.ceil(Math.pow(za * Math.sqrt(pbar * (1 - pbar) * (1 + 1 / k)) + zb * Math.sqrt(p1 * (1 - p1) + p0 * (1 - p0) / k), 2) / (diff * diff));
      const n0 = Math.ceil(n1 * k);
      const N = n1 + n0;
      const svg = buildPowerSvg(N, (nTot) => {
        const curN1 = nTot / (1 + k);
        const se = Math.sqrt((p1 * (1 - p1) + p0 * (1 - p0) / k) / curN1);
        return normalCDF(diff / se - za);
      });
      const textEn = `Assuming an outcome incidence of ${(p0 * 100).toFixed(1)}% in the control group and ${(p1 * 100).toFixed(1)}% in the intervention group (two-sided α = 0.05, power = ${Math.round(pow * 100)}%, allocation ratio 1:${k}), a minimum total sample size of ${N} patients (${n1} vs ${n0}) is required; accounting for a 15% dropout/missing rate, ${Math.ceil(N / 0.85)} patients should be enrolled.`;
      renderResult(`总净样本量 N = ${N}`, `干预组 ${n1} ｜ 对照组 ${n0}`, `失访 15% 上浮：${Math.ceil(N / 0.85)} 例`, svg, textEn);
    } else if (mode === 'mean') {
      const md = Math.max(0.05, parseFloat(inputsEl.querySelector('#ss-md').value) || 1.5);
      const sd = Math.max(0.1, parseFloat(inputsEl.querySelector('#ss-sd').value) || 3.8);
      const pow = parseFloat(inputsEl.querySelector('#ss-pow').value) || 0.80;
      const k = parseFloat(inputsEl.querySelector('#ss-k').value) || 1;
      const zb = invNorm(pow);
      const n1 = Math.ceil((1 + 1 / k) * Math.pow((za + zb) * sd / md, 2));
      const n0 = Math.ceil(n1 * k);
      const N = n1 + n0;
      const svg = buildPowerSvg(N, (nTot) => {
        const curN1 = nTot / (1 + k);
        const se = sd * Math.sqrt((1 + 1 / k) / curN1);
        return normalCDF(md / se - za);
      });
      const textEn = `To detect a mean difference of ${md} (SD = ${sd}) with two-sided α = 0.05 and ${Math.round(pow * 100)}% power (ratio 1:${k}), ${N} patients (${n1} vs ${n0}) are needed (${Math.ceil(N / 0.85)} allowing for 15% attrition).`;
      renderResult(`总净样本量 N = ${N}`, `两组分别为 ${n1} / ${n0} 例`, `失访 15% 上浮：${Math.ceil(N / 0.85)} 例`, svg, textEn);
    } else if (mode === 'noninf') {
      const p = (parseFloat(inputsEl.querySelector('#ss-p0').value) || 75) / 100;
      const delta = Math.max(0.01, (parseFloat(inputsEl.querySelector('#ss-delta').value) || 8) / 100);
      const pow = parseFloat(inputsEl.querySelector('#ss-pow').value) || 0.80;
      const a = parseFloat(inputsEl.querySelector('#ss-a').value) || 0.025;
      const z1a = zAlpha(a, true), zb = invNorm(pow);
      const nEach = Math.ceil(2 * p * (1 - p) * Math.pow(z1a + zb, 2) / (delta * delta));
      const N = nEach * 2;
      const svg = buildPowerSvg(N, (nTot) => {
        const se = Math.sqrt(4 * p * (1 - p) / nTot);
        return normalCDF(delta / se - z1a);
      });
      const textEn = `With a non-inferiority margin of ${(delta * 100).toFixed(1)}%, expected success rate of ${(p * 100).toFixed(1)}%, one-sided α = ${a}, and ${Math.round(pow * 100)}% power, ${N} patients (${nEach} per arm) are required (${Math.ceil(N / 0.85)} with 15% dropout).`;
      renderResult(`非劣效总净样本 N = ${N}`, `每组 ${nEach} 例 (单侧 α=${a})`, `失访 15% 上浮：${Math.ceil(N / 0.85)} 例`, svg, textEn);
    } else if (mode === 'surv') {
      const hr = Math.min(0.98, Math.max(0.15, parseFloat(inputsEl.querySelector('#ss-hr').value) || 0.78));
      const evr = Math.max(0.02, (parseFloat(inputsEl.querySelector('#ss-evr').value) || 24) / 100);
      const prop = Math.min(0.9, Math.max(0.1, (parseFloat(inputsEl.querySelector('#ss-prop').value) || 50) / 100));
      const pow = parseFloat(inputsEl.querySelector('#ss-pow').value) || 0.90;
      const zb = invNorm(pow);
      const events = Math.ceil(Math.pow(za + zb, 2) / (prop * (1 - prop) * Math.pow(Math.log(hr), 2)));
      const N = Math.ceil(events / evr);
      const svg = buildPowerSvg(N, (nTot) => {
        const ev = nTot * evr;
        return normalCDF(Math.sqrt(ev * prop * (1 - prop)) * Math.abs(Math.log(hr)) - za);
      });
      const textEn = `Using Schoenfeld's formula for Cox regression (HR = ${hr}, two-sided α = 0.05, power = ${Math.round(pow * 100)}%, exposure proportion ${(prop * 100).toFixed(0)}%), ${events} primary outcome events are required. Given an anticipated event rate of ${(evr * 100).toFixed(0)}%, at least ${N} patients (${Math.ceil(N / 0.9)} allowing 10% censoring) are required.`;
      renderResult(`所需终点事件数 = ${events} 例`, `换算净总样本 N = ${N}`, `失访 10% 上浮：${Math.ceil(N / 0.90)} 例`, svg, textEn);
    } else if (mode === 'survey') {
      const p = (parseFloat(inputsEl.querySelector('#ss-p0').value) || 24) / 100;
      const d = Math.max(0.003, (parseFloat(inputsEl.querySelector('#ss-d').value) || 2.5) / 100);
      const deff = Math.max(1.0, parseFloat(inputsEl.querySelector('#ss-deff').value) || 1.5);
      const a = parseFloat(inputsEl.querySelector('#ss-a').value) || 0.05;
      const z = zAlpha(a, false);
      const nSimple = Math.ceil((z * z * p * (1 - p)) / (d * d));
      const N = Math.ceil(nSimple * deff);
      const textEn = `Assuming a prevalence of ${(p * 100).toFixed(1)}%, margin of error ±${(d * 100).toFixed(1)}%, and complex sampling design effect (DEFF = ${deff}), the required effective sample size is ${N} (${Math.ceil(N / 0.85)} accounting for 15% non-response).`;
      renderResult(`复杂抽样净样本 N = ${N}`, `简单随机基数 ${nSimple} × DEFF ${deff}`, `无应答 15% 上浮：${Math.ceil(N / 0.85)} 例`, '', textEn);
    } else if (mode === 'mde') {
      const N = Math.max(50, parseFloat(inputsEl.querySelector('#ss-N').value) || 4800);
      const p0 = (parseFloat(inputsEl.querySelector('#ss-p0').value) || 27) / 100;
      const prop = Math.min(0.9, Math.max(0.1, (parseFloat(inputsEl.querySelector('#ss-prop').value) || 50) / 100));
      const pow = parseFloat(inputsEl.querySelector('#ss-pow').value) || 0.80;
      const zb = invNorm(pow);
      const n1 = N * prop, n0 = N * (1 - prop);
      const se0 = Math.sqrt(p0 * (1 - p0) * (1 / n1 + 1 / n0));
      const mdeArr = (za + zb) * se0;
      const p1Min = Math.max(0.01, p0 - mdeArr);
      const mdeRR = p1Min / p0;
      const textEn = `Because this retrospective cohort included all ${N} eligible patients (control event rate ${(p0 * 100).toFixed(1)}%), we calculated the minimum detectable effect (MDE) rather than post-hoc power: this sample provides ${Math.round(pow * 100)}% power (two-sided α = 0.05) to detect an absolute risk reduction as small as ${(mdeArr * 100).toFixed(1)}% (relative risk ≤ ${mdeRR.toFixed(2)}).`;
      renderResult(`最小可检测风险降幅 ${(mdeArr * 100).toFixed(1)}%`, `可稳定检出 RR ≤ ${mdeRR.toFixed(2)}`, `绝对优于无意义的 Post-hoc Power`, '', textEn);
    }
  };

  const renderResult = (m1, m2, m3, svg, textEn) => {
    outEl.innerHTML = `
      <div class="sb-metrics">
        <div><span>核心估算结果</span><strong class="txt-teal">${m1}</strong></div>
        <div><span>分组/参数构成</span><strong>${m2}</strong></div>
        <div><span>实际落地建议</span><strong class="txt-amber">${m3}</strong></div>
      </div>
      ${svg}
      <div class="sb-verdict"><strong>📄 可直接改写进 SCI 论文 Methods 的标准英文句式：</strong><br/><span style="font-family:ui-monospace,monospace;font-size:12px;">${textEn}</span></div>`;
  };

  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.ssMode;
    renderInputs();
  }));
  renderInputs();
}

function normalCDF(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp(-x * x / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - p : p;
}

// Rational approximation for inverse standard normal CDF (Abramowitz & Stegun)
function invNorm(p) {
  const q = p < 0.5 ? p : 1 - p;
  const t = Math.sqrt(-2 * Math.log(q));
  const z = t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
  return p < 0.5 ? -z : z;
}
