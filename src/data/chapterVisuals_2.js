// 第 21–40 章专属正文内嵌 SVG 教学/发表示范图 + 规范临床三线例表 + Results 逐字带读
export const VISUALS_21_40 = {
  ch21: {
    figTitle: '例图 21：IPTW 权重爆炸 vs 重叠加权 (Overlap Weighting) 聚焦临床均势人群直觉图',
    svg: `<svg viewBox="0 0 640 200" class="inline-fig-svg">
      <rect width="640" height="200" fill="#ffffff" rx="8"/>
      <line x1="65" y1="32" x2="65" y2="162" stroke="#334155"/><line x1="65" y1="162" x2="590" y2="162" stroke="#334155"/>
      <path d="M85,42 Q155,132 330,148 Q505,132 575,42" fill="none" stroke="#be123c" stroke-width="2.4" stroke-dasharray="5 3"/>
      <path d="M85,158 Q210,142 330,68 Q450,142 575,158" fill="rgba(13,92,99,0.22)" stroke="#0d5c63" stroke-width="2.6"/>
      <text x="92" y="26" font-size="10.5" fill="#be123c" font-weight="700">虚线 · 普通 IPTW：极端 PS 权重冲破天际!</text>
      <text x="330" y="56" font-size="11" fill="#0d5c63" font-weight="700" text-anchor="middle">实线 · 重叠加权 (OW)：PS ≈ 0.5 临床均势人群权重最高 ✓</text>
      <text x="330" y="184" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">倾向性评分 Propensity Score (0.0 → 0.5 临床均势区 → 1.0)</text>
    </svg>`,
    tableTitle: '例表 21：多倾向性评分方法与双重稳健估计一致性对比主表',
    headers: ['混杂控制策略', '目标估计量', '分析样本量 / ESS', '校正 HR (95% CI)', '最大残余 |SMD|'],
    rows: [
      ['多因素 Cox 回归', '条件效应', 'N = 4,800', '0.78 (0.70–0.88)', '—'],
      ['1:1 PSM 匹配 (卡尺 0.2)', 'ATT (处理组)', 'N = 3,440', '0.79 (0.69–0.90)', '0.032 ✓'],
      ['稳定 IPTW (1%/99% 截断)', 'ATE (全人群)', 'ESS = 4,180', '0.77 (0.68–0.87)', '0.041 ✓'],
      ['重叠加权 OW (双重稳健)', 'ATO (临床均势)', 'ESS = 3,920', '0.76 (0.67–0.86)', '0.000 (精确零!)']
    ],
    readingGuide: '四种方法给出高度一致的 HR (0.76–0.79)，而重叠加权 OW 实现所有协变量 SMD = 0.000 且无任何极端权重干扰！'
  },
  ch22: {
    figTitle: '例图 22：不死时间偏倚时间错位（假神药）vs Target Trial 克隆-删失-加权对齐 Time Zero',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <text x="20" y="28" font-size="11.5" font-weight="700" fill="#be123c">❌ 传统错误分组（制造不死时间偏倚）：</text>
      <rect x="40" y="40" width="160" height="24" fill="#ffe4e6" stroke="#be123c" stroke-dasharray="4 2"/>
      <text x="120" y="56" font-size="10" font-weight="700" fill="#be123c" text-anchor="middle">0–36h 不死时间(白送存活!)</text>
      <rect x="200" y="40" width="380" height="24" fill="#0d5c63"/><text x="390" y="56" font-size="10.5" fill="#fff" text-anchor="middle">36h 才用上药，却从 0h 归入干预组 → 虚假压低死亡率!</text>
      <text x="20" y="100" font-size="11.5" font-weight="700" fill="#0d5c63">✅ Target Trial 克隆-删失-加权 (CCW) 严格对齐 0h：</text>
      <rect x="40" y="112" width="240" height="22" fill="#0d5c63"/><text x="160" y="127" font-size="10" fill="#fff" text-anchor="middle">克隆臂 A：48h 内启动干预（满48h未用则删失+IPCW）</text>
      <rect x="40" y="142" width="160" height="22" fill="#475569"/><text x="120" y="157" font-size="10" fill="#fff" text-anchor="middle">克隆臂 B：48h 内不启动</text>
      <rect x="200" y="142" width="190" height="22" fill="#e2e8f0" stroke="#64748b" stroke-dasharray="3 3"/><text x="295" y="157" font-size="10" fill="#475569" text-anchor="middle">36h 实际用药 → 此时删失 + IPCW</text>
    </svg>`,
    tableTitle: '例表 22：顶刊必放 Target Trial 7 要素逐项对照标准表（节选核心 5 项）',
    headers: ['方案要素', '理想目标随机试验 (Target RCT)', '本研究观察性模拟 (Emulated Trial)'],
    rows: [
      ['1. 纳排标准', '成人 ICU 脓毒症合并早期 AKI', '同左：从电子病历精确按首次确诊入组'],
      ['2. 治疗策略', '入组 48h 内启动目标干预 vs 48h 内不启动', '同左：设立 48h 宽限期（Grace Period）'],
      ['3. Time Zero', '随机分组时刻（0h）', '确诊满足纳排标准 0h，采用克隆-删失-加权对齐'],
      ['4. 因果对比', '按方案效应（Per-Protocol Effect）', '克隆-删失 + IPCW 加权估计 28 天累积死亡风险差'],
      ['5. 区间估计', '常规标准误', '按原始患者 ID 聚类非参数 Bootstrap 500 次求 95% CI']
    ],
    readingGuide: '只要研究的是“入组后一定时间窗内启动的干预”，正文直接放这张 Target Trial 7 要素表，审稿人瞬间认可你的因果方法学水准！'
  },
  ch23: {
    figTitle: '例图 23：纵向治疗-混杂反馈环 DAG 图 & MSM 逐日连乘权重“剪断反馈箭头”原理',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <rect x="35" y="34" width="110" height="28" rx="5" fill="#fef3c7" stroke="#d97706"/><text x="90" y="52" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">Day 1 乳酸 L₁</text>
      <rect x="35" y="114" width="110" height="28" rx="5" fill="#0d5c63"/><text x="90" y="132" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">Day 1 给药 A₁</text>
      <rect x="235" y="34" width="115" height="28" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="1.8"/><text x="292" y="52" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">Day 2 乳酸 L₂ (反馈!)</text>
      <rect x="235" y="114" width="115" height="28" rx="5" fill="#0d5c63"/><text x="292" y="132" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">Day 2 给药 A₂</text>
      <rect x="460" y="74" width="130" height="32" rx="6" fill="#be123c"/><text x="525" y="94" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">结局: 28 天死亡 Y</text>
      <g stroke="#334155" stroke-width="1.8" fill="none">
        <path d="M90,62 L90,112"/><path d="M145,120 L234,54" stroke="#0d5c63"/>
        <path d="M292,62 L292,112" stroke="#be123c" stroke-dasharray="4 3"/>
        <path d="M350,48 L460,82"/><path d="M350,126 L460,96"/>
      </g>
      <text x="300" y="92" font-size="10.5" font-weight="700" fill="#be123c">✂️ MSM 权重剪断此箭头!</text>
      <text x="320" y="172" font-size="10.5" fill="#475569" text-anchor="middle">A₁ 改变 L₂，L₂ 又决定 A₂ 且影响 Y → 唯独 MSM 逐日加权剪断 L₂→A₂ 同时保住 A₁→L₂→Y 完整疗效！</text>
    </svg>`,
    tableTitle: '例表 23：纵向时依混杂 MSM（不同权重截断）与参数 G-formula 动态策略对比表',
    headers: ['模型与干预策略', '累积权重均值 (Max)', '28 天死亡效应量 / 风险差 (95% CI)', '方法学解读'],
    rows: [
      ['普通时依 Cox (错调 L₂)', '—', 'HR = 0.94 (0.83–1.07)', '⚠️ 过度调整中介，低估真实疗效！'],
      ['MSM (99% 截断稳定权重 ✓)', '1.01 (Max 6.4)', 'OR = 0.76 (0.66–0.88)', '✅ 无偏估计持续给药边际效应'],
      ['MSM (95% 截断敏感性)', '0.99 (Max 3.2)', 'OR = 0.77 (0.67–0.89)', '✅ 截断后结论高度稳健'],
      ['参数 G-formula：乳酸>3 动态给药', '蒙特卡洛模拟', 'RD = -4.9% (-7.1% to -2.7%)', '✅ 最贴合床旁动态触发方案']
    ],
    readingGuide: '对比第一行与第二行立见高下：普通时依 Cox 强行调整受前序用药影响的 L₂ 把疗效生生稀释成无意义（0.94），而 MSM 还原出真实获益（0.76）！'
  },
  ch24: {
    figTitle: '例图 24：DID 政策前后平行趋势事件研究图 (Event-Study) & ITS 反事实延伸虚线图',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. DID 事件研究图（政策前平行 ≈ 0）</text>
      <line x1="30" y1="88" x2="290" y2="88" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="158" y1="30" x2="158" y2="155" stroke="#be123c" stroke-width="1.6" stroke-dasharray="4 3"/>
      <g stroke="#0d5c63" stroke-width="2">
        <line x1="60" y1="74" x2="60" y2="104"/><circle cx="60" cy="89" r="3.5" fill="#0d5c63"/>
        <line x1="100" y1="70" x2="100" y2="102"/><circle cx="100" cy="86" r="3.5" fill="#0d5c63"/>
        <circle cx="140" cy="88" r="3.5" fill="#475569"/>
        <line x1="190" y1="98" x2="190" y2="128"/><circle cx="190" cy="113" r="3.5" fill="#d97706"/>
        <line x1="230" y1="108" x2="230" y2="142"/><circle cx="230" cy="125" r="3.5" fill="#d97706"/>
        <line x1="270" y1="115" x2="270" y2="150"/><circle cx="270" cy="132" r="3.5" fill="#d97706"/>
      </g>
      <text x="158" y="170" font-size="10" fill="#be123c" text-anchor="middle" font-weight="700">政策落地 t=0 (左侧平行 ✓)</text>
      <text x="480" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. ITS 分段回归与反事实延伸虚线</text>
      <line x1="350" y1="152" x2="605" y2="152" stroke="#334155"/><line x1="475" y1="30" x2="475" y2="152" stroke="#be123c" stroke-dasharray="4 3"/>
      <line x1="360" y1="62" x2="475" y2="68" stroke="#475569" stroke-width="2.5"/>
      <line x1="475" y1="68" x2="595" y2="74" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="475" y1="92" x2="595" y2="126" stroke="#0d5c63" stroke-width="2.8"/>
      <text x="592" y="66" font-size="9.5" fill="#64748b" text-anchor="end">反事实虚线 (无政策)</text>
      <text x="592" y="138" font-size="10" fill="#0d5c63" text-anchor="end" font-weight="700">实际水平跃降 + 斜率加速下降!</text>
    </svg>`,
    tableTitle: '例表 24：准实验三剑客（IV 2SLS / DID / ITS）核心诊断与效应汇报表',
    headers: ['准实验设计', '核心前提与诊断检验', '效应估计值 (95% CI)', 'P 值'],
    rows: [
      ['工具变量 IV (医生处方偏好)', '第一阶段 F = 148.2 (>10 ✓); Hausman P = 0.04', '2SLS RD = -5.2% (-8.6% to -1.8%)', '0.003'],
      ['双重差分 DID (新指南上线)', '政策前平行趋势联合检验 P = 0.72 ✓', 'DID = -3.8% (-5.4% to -2.2%)', '< 0.001'],
      ['间断时间序列 ITS (GLS AR1)', 'Durbin-Watson = 1.96 (自相关已校正 ✓)', '即时降 -2.4%; 月斜率再降 -0.21%/月', '< 0.001']
    ],
    readingGuide: 'DID 图左侧所有 95% CI 全部跨过 0 水平线证明政策前平行趋势完美成立；右侧脱离 0 向下偏移直证新指南生效！'
  },
  ch25: {
    figTitle: '例图 25：相加交互超额风险分解图——直观看见“1 + 1 > 2”的 RERI 生物学协同块',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <line x1="70" y1="152" x2="590" y2="152" stroke="#334155"/><line x1="70" y1="24" x2="70" y2="152" stroke="#334155"/>
      <!-- Ref 1.0 -->
      <rect x="105" y="124" width="70" height="28" fill="#94a3b8"/><text x="140" y="118" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">OR = 1.00</text>
      <!-- Shock only 2.10 -->
      <rect x="225" y="124" width="70" height="28" fill="#94a3b8"/><rect x="225" y="93" width="70" height="31" fill="#0d5c63"/>
      <text x="260" y="87" font-size="11" font-weight="700" text-anchor="middle" fill="#0d5c63">OR = 2.10</text>
      <!-- High Lac only 1.98 -->
      <rect x="345" y="124" width="70" height="28" fill="#94a3b8"/><rect x="345" y="97" width="70" height="27" fill="#d97706"/>
      <text x="380" y="91" font-size="11" font-weight="700" text-anchor="middle" fill="#d97706">OR = 1.98</text>
      <!-- Both 4.50 = 1.0 + 1.10 + 0.98 + RERI 1.42 -->
      <rect x="470" y="124" width="80" height="28" fill="#94a3b8"/>
      <rect x="470" y="93" width="80" height="31" fill="#0d5c63"/>
      <rect x="470" y="66" width="80" height="27" fill="#d97706"/>
      <rect x="470" y="26" width="80" height="40" fill="#be123c"/>
      <text x="510" y="50" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle">RERI = +1.42!</text>
      <text x="510" y="20" font-size="11" font-weight="700" text-anchor="middle" fill="#be123c">OR = 4.50</text>
      <g font-size="10.5" fill="#334155" text-anchor="middle">
        <text x="140" y="168">无休克+低乳酸</text><text x="260" y="168">仅休克</text><text x="380" y="168">仅高乳酸</text><text x="510" y="168" font-weight="700" fill="#be123c">休克+高乳酸共存</text>
      </g>
    </svg>`,
    tableTitle: '例表 25：符合 Knol & VanderWeele / STROBE 规范的 2×2 联合暴露与相乘+相加交互标准表',
    headers: ['联合暴露组合', '死亡/总数 (%)', '校正 OR (95% CI)', '相乘与相加交互指标 (95% CI)'],
    rows: [
      ['无休克 + 低乳酸 (≤4)', '180 / 1,620 (11.1%)', '1.00 (Ref)', '相乘交互 Ratio = 1.08 (0.85–1.37), P = 0.52'],
      ['有休克 + 低乳酸 (≤4)', '226 / 1,080 (20.9%)', '2.10 (1.68–2.62)', '相加交互 RERI = +1.42 (0.64–2.20), P < 0.001*'],
      ['无休克 + 高乳酸 (>4)', '232 / 1,080 (21.5%)', '1.98 (1.58–2.48)', '归因比 AP = 31.6% (17.2%–46.0%)'],
      ['有休克 + 高乳酸 (>4)', '514 / 1,020 (50.4%)', '4.50 (3.68–5.51)', '协同指数 SI = 1.68 (1.28–2.21) → 强正向协同!']
    ],
    readingGuide: '神级临床洞见：相乘交互 P = 0.52 并不显著，但相加交互 RERI = +1.42 (P < 0.001) 与 AP = 31.6% 证实两者存在显著生物学协同致死！只看相乘项就会错失重大发现！'
  },
  ch26: {
    figTitle: '例图 26：反事实因果中介路径分解图（TE/NDE/NIE/PM）与误差相关 ρ 归零敏感性曲线',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <text x="165" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. 因果中介路径分解 (Bootstrap 1000次)</text>
      <rect x="20" y="106" width="96" height="30" rx="6" fill="#0d5c63"/><text x="68" y="125" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">早期干预(t1)</text>
      <rect x="118" y="38" width="104" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="170" y="57" font-size="10.5" fill="#b45309" text-anchor="middle" font-weight="700">IL-6 降幅(t2)</text>
      <rect x="224" y="106" width="96" height="30" rx="6" fill="#be123c"/><text x="272" y="125" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">28天死亡(t3)</text>
      <path d="M68,106 L130,68" stroke="#0d5c63" stroke-width="2"/><path d="M210,68 L272,106" stroke="#d97706" stroke-width="2"/>
      <path d="M116,121 L222,121" stroke="#334155" stroke-width="2"/>
      <text x="170" y="96" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle">NIE 间接效应: 占 34.2%</text>
      <text x="170" y="142" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">NDE 直接效应: 占 65.8%</text>
      <text x="485" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. 中介未测量混杂 ρ 敏感性曲线</text>
      <line x1="365" y1="98" x2="605" y2="98" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="485" y1="34" x2="485" y2="160" stroke="#cbd5e1"/>
      <path d="M380,46 Q485,112 595,148" fill="none" stroke="#0d5c63" stroke-width="2.5"/>
      <circle cx="445" cy="98" r="5" fill="#be123c"/>
      <text x="445" y="84" font-size="10" fill="#be123c" font-weight="700" text-anchor="middle">归零临界 ρ = -0.28</text>
      <text x="485" y="174" font-size="10" fill="#475569" text-anchor="middle">残差相关系数 ρ (-0.8 → +0.8)</text>
    </svg>`,
    tableTitle: '例表 26：反事实因果中介两向分解与 VanderWeele 四向分解标准结果表',
    headers: ['效应成分', '校正 OR / 绝对风险差 (Bootstrap 95% CI)', '占总效应比例', '机制含义'],
    rows: [
      ['总效应 (TE)', 'OR = 0.73 (0.63–0.85), P < 0.001', '100.0%', '早期干预的总体保护效应'],
      ['自然直接效应 (NDE)', 'OR = 0.81 (0.71–0.92), P = 0.002', '65.8%', '不依赖 IL-6 下降的直接血流动力学获益'],
      ['自然间接效应 (NIE)', 'OR = 0.90 (0.85–0.95), P < 0.001', '34.2%', '通过减轻第 3 天炎症风暴介导的保护效应'],
      ['ρ 敏感性临界值', '|ρ| = 0.28 (中介 E-value = 1.46)', '—', '需中等以上未测量混杂才可推翻间接效应']
    ],
    readingGuide: '正文放左图路径分解表、附件放右图 ρ 归零敏感性曲线——完美回应审稿人对“中介变量本身未随机化”的全部质疑！'
  },
  ch27: {
    figTitle: '例图 27：竞争风险 CIF 双曲线（拔管 + 竞争死亡）vs 传统 1-KM 严重高估偏差对比',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <line x1="68" y1="22" x2="68" y2="152" stroke="#334155"/><line x1="68" y1="152" x2="585" y2="152" stroke="#334155"/>
      <path d="M68,150 Q240,76 565,32" fill="none" stroke="#be123c" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M68,150 Q240,94 565,58" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <path d="M68,150 Q240,128 565,112" fill="none" stroke="#475569" stroke-width="2.4"/>
      <text x="562" y="28" font-size="10.5" fill="#be123c" text-anchor="end" font-weight="700">❌ 传统 1-KM 虚高拔管率 (79%)</text>
      <text x="562" y="54" font-size="10.5" fill="#0d5c63" text-anchor="end" font-weight="700">✅ 真实拔管 CIF 曲线 (66%, Gray P&lt;0.001)</text>
      <text x="562" y="106" font-size="10.5" fill="#475569" text-anchor="end" font-weight="700">竞争事件：ICU 死亡 CIF 曲线 (24%)</text>
      <text x="325" y="174" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">入 ICU 随访天数 (0 → 28 天)</text>
    </svg>`,
    tableTitle: '例表 27：Fine-Gray sHR 与 Cause-Specific csHR 双报告标准主表',
    headers: ['结局事件', 'Fine-Gray 子分布风险 sHR (95% CI)', 'Cause-Specific 原因别风险 csHR (95% CI)', '临床解读互补性'],
    rows: [
      ['目标事件：成功脱机拔管', '1.24 (1.14–1.35), P < 0.001', '1.16 (1.06–1.27), P = 0.001', '两者均 >1：既直接加快拔管，又因降低死亡提升累积拔管率'],
      ['竞争事件：ICU 内死亡', '0.78 (0.70–0.88), P < 0.001', '0.79 (0.70–0.89), P < 0.001', '干预显著降低竞争死亡风险']
    ],
    readingGuide: '传统 1-KM 把 28 天拔管率高估了整整 13 个百分点（79% vs 66%）！使用 CIF + sHR/csHR 双报告才能精准呈现重症临床真相。'
  },
  ch28: {
    figTitle: '例图 28：顶刊级 U 型限制性立方样条（RCS）图（叠加底层直方图、拐点竖线与双 P 值）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <g fill="#e2e8f0">
        <rect x="105" y="138" width="28" height="22"/><rect x="140" y="120" width="28" height="40"/>
        <rect x="175" y="96" width="28" height="64"/><rect x="210" y="74" width="28" height="86"/>
        <rect x="245" y="68" width="28" height="92"/><rect x="280" y="88" width="28" height="72"/>
        <rect x="315" y="110" width="28" height="50"/><rect x="350" y="132" width="28" height="28"/>
        <rect x="385" y="146" width="28" height="14"/>
      </g>
      <line x1="70" y1="22" x2="70" y2="160" stroke="#334155"/><line x1="70" y1="160" x2="580" y2="160" stroke="#334155"/>
      <line x1="70" y1="112" x2="580" y2="112" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="258" y1="22" x2="258" y2="160" stroke="#0d5c63" stroke-dasharray="4 3"/>
      <path d="M90,62 Q175,104 258,106 Q390,94 555,28 L555,66 Q390,118 258,120 Q175,122 90,98 Z" fill="rgba(13,92,99,0.18)"/>
      <path d="M90,80 Q175,113 258,113 Q390,106 555,47" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <text x="264" y="36" font-size="10.5" fill="#0d5c63" font-weight="700">安全谷底拐点 = +500 mL (HR = 1.0)</text>
      <text x="415" y="134" font-size="10.5" font-weight="700" fill="#0f172a">P-overall &lt; 0.001 ｜ P-non-linear = 0.003</text>
      <text x="325" y="178" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">入 ICU 首个 24 小时液体平衡量 (mL)</text>
    </svg>`,
    tableTitle: '例表 28：24h 液体平衡总线性模型 vs 两分段阈值效应（拐点 +500 mL）与似然比检验表',
    headers: ['模型类型', '每增加 1,000 mL 校正 HR (95% CI)', 'P 值', '似然比检验 (LRT)'],
    rows: [
      ['单一线性 Cox 模型', '1.08 (1.03–1.13)', '0.002', '掩盖了负平衡高危真相'],
      ['分段 1：液体平衡 < +500 mL', '0.84 (0.75–0.94)（越干风险越高！）', '0.002', '—'],
      ['分段 2：液体平衡 ≥ +500 mL', '1.26 (1.19–1.34)（越湿风险飙升！）', '< 0.001', 'LRT P < 0.001（显著优于直线 ✓）']
    ],
    readingGuide: '图与表完美印证：以 +500 mL 为安全拐点，左侧过干（< +500）与右侧过湿（≥ +500）斜率截然相反，LRT P < 0.001 一锤定音！'
  },
  ch29: {
    figTitle: '例图 29：LMM 连续 7 天 SOFA 校正边际均值动态折线图（附底部每日有效在组人数 n）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <line x1="68" y1="22" x2="68" y2="138" stroke="#334155"/><line x1="68" y1="138" x2="585" y2="138" stroke="#334155"/>
      <polyline points="95,48 175,54 255,64 335,72 415,78 495,82 565,86" fill="none" stroke="#d97706" stroke-width="2.6"/>
      <polyline points="95,48 175,64 255,84 335,98 415,108 495,116 565,122" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <text x="565" y="76" font-size="10.5" fill="#d97706" text-anchor="end" font-weight="700">常规组 SOFA</text>
      <text x="565" y="112" font-size="10.5" fill="#0d5c63" text-anchor="end" font-weight="700">早期干预组 (下降更快!)</text>
      <text x="330" y="34" font-size="11" font-weight="700" fill="#0d5c63" text-anchor="middle">P for Group × Time &lt; 0.001 (AR1 协方差最优)</text>
      <g font-size="10" fill="#475569" text-anchor="middle">
        <text x="95" y="154">Day 1</text><text x="175" y="154">Day 2</text><text x="255" y="154">Day 3</text><text x="335" y="154">Day 4</text><text x="415" y="154">Day 5</text><text x="495" y="154">Day 6</text><text x="565" y="154">Day 7</text>
        <text x="95" y="172">n=4800</text><text x="175" y="172">4610</text><text x="255" y="172">4280</text><text x="335" y="172">3850</text><text x="415" y="172">3420</text><text x="495" y="172">2980</text><text x="565" y="172">2540</text>
      </g>
    </svg>`,
    tableTitle: '例表 29：LMM 协方差结构 AIC 优选与逐日两组校正边际均值差（Holm 校正）表',
    headers: ['时间点 / 协方差结构', '常规组边际均值', '早期干预组边际均值', '组间差值 (95% CI)', 'Holm 校正 P'],
    rows: [
      ['Day 1 (基线起点)', '8.6', '8.6', '0.0 (-0.2 to +0.2)', '0.94'],
      ['Day 3', '7.8', '6.6', '-1.2 (-1.5 to -0.9)', '< 0.001'],
      ['Day 7', '6.4', '4.7', '-1.7 (-2.1 to -1.3)', '< 0.001'],
      ['协方差优选：AR(1) vs CS', 'AR(1) AIC = 89,120 ✓', 'CS AIC = 91,450', 'ICC = 0.62', 'Group×Time P < 0.001']
    ],
    readingGuide: '底部逐日标注有效在组人数 n，让审稿人一眼看出你诚实透明地呈现了随时间推移的出院/死亡样本缩减！'
  },
  ch30: {
    figTitle: '例图 30：GBTM / LCGM 无监督挖掘的 3 类血乳酸动态演变亚表型轨迹主图',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <line x1="68" y1="22" x2="68" y2="150" stroke="#334155"/><line x1="68" y1="150" x2="585" y2="150" stroke="#334155"/>
      <path d="M90,94 Q240,126 565,138" fill="none" stroke="#0d5c63" stroke-width="3"/>
      <path d="M90,82 Q280,84 565,88" fill="none" stroke="#d97706" stroke-width="3"/>
      <path d="M90,76 Q290,56 565,34" fill="none" stroke="#be123c" stroke-width="3"/>
      <text x="562" y="28" font-size="10.5" fill="#be123c" text-anchor="end" font-weight="700">Class 3: 延迟恶化型 15.0% (死亡 HR 3.42)</text>
      <text x="562" y="82" font-size="10.5" fill="#b45309" text-anchor="end" font-weight="700">Class 2: 持续稳定型 31.0% (死亡 HR 1.78)</text>
      <text x="562" y="132" font-size="10.5" fill="#0d5c63" text-anchor="end" font-weight="700">Class 1: 快速缓解型 54.0% (Ref 1.00)</text>
      <text x="325" y="172" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">入 ICU 天数 (Day 1 → Day 7)</text>
    </svg>`,
    tableTitle: '例表 30：审稿必放附表——1 至 5 类潜类别轨迹模型定类拟合指标全对照表',
    headers: ['类别数 G', 'BIC (越小越优)', 'Entropy (>0.70)', '各组最小 AvePP (>0.70)', '最小类别占比 (≥5%)', '综合定类判定'],
    rows: [
      ['1 类', '64,820', '1.00', '1.00', '100%', '基准模型'],
      ['2 类', '61,210', '0.86', '0.92', '28.4%', '拟合偏粗'],
      ['3 类 ✓', '59,480', '0.84 ✓', '0.88 ✓', '15.0% ✓', '✅ 最优（兼顾拟合、熵与临床意义）'],
      ['4 类', '59,390', '0.73', '0.76', '3.1% (✗ <5%)', '❌ 出现过拟合碎裂小类，舍弃']
    ],
    readingGuide: '虽然 4 类 BIC 微降 90 点，但出现仅占 3.1% 的碎裂小类且 Entropy 明显跌落，据此果断定 3 类，逻辑严密无可挑剔！'
  },
  ch31: {
    figTitle: '例图 31：JMbayes2 个体动态联合预测刷新图（左：截至第 4 天乳酸轨迹 ｜ 右：实时刷新的生存预测带）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <line x1="318" y1="22" x2="318" y2="160" stroke="#be123c" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="318" y="16" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">当前界标时刻 t = Day 4</text>
      <!-- Left: Longitudinal -->
      <line x1="50" y1="152" x2="318" y2="152" stroke="#334155"/>
      <path d="M70,112 Q190,104 314,56" fill="none" stroke="#d97706" stroke-width="2.6"/>
      <g fill="#be123c"><circle cx="75" cy="116" r="4"/><circle cx="155" cy="108" r="4"/><circle cx="235" cy="86" r="4"/><circle cx="312" cy="58" r="4.5"/></g>
      <text x="180" y="42" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">实测乳酸陡峭上扬 (高 Slope!)</text>
      <!-- Right: Dynamic Survival -->
      <line x1="318" y1="152" x2="600" y2="152" stroke="#334155"/>
      <path d="M318,44 Q440,68 585,112 L585,146 Q440,104 318,44 Z" fill="rgba(190,18,60,0.16)"/>
      <path d="M318,44 Q440,86 585,129" fill="none" stroke="#be123c" stroke-width="2.8"/>
      <text x="462" y="42" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">未来 7–28 天存活概率骤降 (95% CrI)</text>
      <text x="320" y="176" font-size="10.5" fill="#475569" text-anchor="middle">左侧实测化验点每日更新 → 右侧个体化死亡风险预测带实时刷新！</text>
    </svg>`,
    tableTitle: '例表 31：静态基线 Cox vs Landmarking vs JMbayes2 联合模型动态预测性能（tvAUC & tvBrier）',
    headers: ['预测模型与关联形态', 'Day 2 预测未来 7 天 tvAUC', 'Day 4 预测未来 7 天 tvAUC', '动态预测误差 tvBrier (越小越优)'],
    rows: [
      ['静态基线 Cox（仅 Day 1 数据）', '0.76 (0.73–0.79)', '0.71 (0.67–0.75)', '0.168'],
      ['Landmarking 动态 Cox', '0.81 (0.78–0.84)', '0.82 (0.79–0.85)', '0.149'],
      ['JMbayes2 (当前值 + 斜率 Slope ✓)', '0.84 (0.81–0.87)', '0.87 (0.84–0.90)', '0.128 (最优 ✓)']
    ],
    readingGuide: '随着住院天数推进，仅靠第 1 天基线的静态评分迅速老化（AUC 跌至 0.71），而 JMbayes2 纳入动态斜率后 tvAUC 攀升至 0.87！'
  },
  ch32: {
    figTitle: '例图 32：警示对比——原始真实分布校准贴合 45° 线 vs 盲目 SMOTE 过采样导致校准崩盘！',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <line x1="75" y1="24" x2="75" y2="152" stroke="#334155"/><line x1="75" y1="152" x2="295" y2="152" stroke="#334155"/>
      <line x1="75" y1="152" x2="290" y2="28" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <path d="M75,150 Q180,92 288,30" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
      <text x="185" y="172" font-size="10.5" fill="#0d5c63" text-anchor="middle" font-weight="700">A. 原始分布建模：校准完美 ✓</text>
      <line x1="365" y1="24" x2="365" y2="152" stroke="#334155"/><line x1="365" y1="152" x2="585" y2="152" stroke="#334155"/>
      <line x1="365" y1="152" x2="580" y2="28" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <path d="M365,150 Q485,144 580,96" fill="none" stroke="#be123c" stroke-width="2.8"/>
      <text x="520" y="76" font-size="10" fill="#be123c" text-anchor="middle" font-weight="700">预测概率全线虚高!</text>
      <text x="475" y="172" font-size="10.5" fill="#be123c" text-anchor="middle" font-weight="700">B. 盲目 SMOTE 50:50：校准彻底崩盘 ✗</text>
    </svg>`,
    tableTitle: '例表 32：Riley 四准则样本量核算与 SMOTE 校准崩盘及重校准实测对比表',
    headers: ['建模策略（阳性率 5% 罕见并发症）', '外部验证 AUC', '校准截距 (理想0)', '校准斜率 (理想1)', 'Brier Score'],
    rows: [
      ['原始真实分布建模 ✓', '0.832', '-0.03 ✓', '0.96 ✓', '0.041 (最优)'],
      ['盲目 SMOTE 过采样 (未重校准 ✗)', '0.831 (AUC没涨!)', '-2.48 (严重高估!)', '0.68', '0.184 (崩盘!)'],
      ['SMOTE + Logistic 截距重校准', '0.831', '-0.05 ✓', '0.93', '0.043']
    ],
    readingGuide: '用实测数字一眼破除迷信：SMOTE 没让 AUC 涨 0.001，却把 Brier Score 搞崩了 4 倍多！临床预测模型默认在原始真实分布上建即可！'
  },
  ch33: {
    figTitle: '例图 33：严格嵌套交叉验证（Nested CV）防数据泄露流水线架构图',
    svg: `<svg viewBox="0 0 640 165" class="inline-fig-svg">
      <rect width="640" height="165" fill="#ffffff" rx="8"/>
      <rect x="20" y="54" width="110" height="44" rx="6" fill="#0d5c63"/><text x="75" y="80" font-size="11" fill="#fff" text-anchor="middle" font-weight="700">全部多中心数据</text>
      <path d="M130,76 L165,42 M130,76 L165,112" stroke="#334155" stroke-width="1.8"/>
      <rect x="165" y="20" width="295" height="50" rx="6" fill="#e6f4f4" stroke="#0d5c63" stroke-width="1.6"/>
      <text x="312" y="40" font-size="11" font-weight="700" fill="#0d5c63" text-anchor="middle">开发集 (8 家医院)：10 折 CV 内部独立执行</text>
      <text x="312" y="58" font-size="10" fill="#334155" text-anchor="middle">插补 + 标准化 + LASSO 筛选 + 超参数寻优（零泄露!）</text>
      <rect x="165" y="92" width="295" height="42" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="312" y="117" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">完全隔离的时空外部验证集 (另 4 家医院)</text>
      <path d="M460,45 L495,76 M460,113 L495,76" stroke="#334155" stroke-width="1.8"/>
      <rect x="495" y="50" width="125" height="52" rx="6" fill="#0f172a"/><text x="557" y="72" font-size="10.5" fill="#2dd4bf" text-anchor="middle" font-weight="700">公平盲测大比拼</text><text x="557" y="89" font-size="10" fill="#fff" text-anchor="middle">AUC / 校准 / DCA</text>
    </svg>`,
    tableTitle: '例表 33：7 大算法在开发集（10 折 CV）与外部验证集（4 家中心）全景性能对比总表',
    headers: ['模型算法', '开发集 CV AUC', '外部验证 AUC (95% CI)', '外部 PR-AUC', '外部校准斜率 / Brier'],
    rows: [
      ['Logistic 回归 (TRIPOD 基准)', '0.818', '0.812 (0.786–0.838)', '0.624', '0.98 / 0.141'],
      ['XGBoost (调优后 ✓)', '0.854', '0.844 (0.820–0.868)', '0.682', '0.97 / 0.132'],
      ['随机森林 (RF)', '0.848', '0.832 (0.807–0.857)', '0.658', '0.91 / 0.138'],
      ['传统 SOFA 评分 (临床对照)', '0.731', '0.724 (0.695–0.753)', '0.495', '— (DeLong P < 0.001)']
    ],
    readingGuide: '开发集与外部验证集 AUC 差值仅 0.010（绝无过拟合！），且显著优于传统 SOFA 评分 0.12 个点！'
  },
  ch34: {
    figTitle: '例图 34：SHAP 经典蜂群图 (Beeswarm) + 单例高危患者个体瀑布归因双联图',
    svg: `<svg viewBox="0 0 640 220" class="inline-fig-svg">
      <defs>
        <linearGradient id="ch34ShapGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#2563eb"/><stop offset="50%" stop-color="#9333ea"/><stop offset="100%" stop-color="#e11d48"/>
        </linearGradient>
      </defs>
      <rect width="640" height="220" fill="#ffffff" rx="8"/>
      <!-- Left: Classic SHAP Beeswarm -->
      <text x="165" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. SHAP 经典蜂群图 (全局重要度+方向)</text>
      <line x1="175" y1="32" x2="175" y2="184" stroke="#64748b" stroke-dasharray="3 3"/>
      <line x1="88" y1="184" x2="290" y2="184" stroke="#334155"/>
      <g font-size="10" fill="#334155" text-anchor="end" font-weight="600">
        <text x="82" y="54">血乳酸峰值</text><text x="82" y="90">SOFA 评分</text><text x="82" y="126">年龄</text><text x="82" y="162">白蛋白(保护)</text>
      </g>
      <g>
        <circle cx="122" cy="50" r="3.2" fill="#2563eb"/><circle cx="138" cy="54" r="3.2" fill="#3b82f6"/><circle cx="158" cy="49" r="3.2" fill="#6366f1"/>
        <circle cx="192" cy="52" r="3.2" fill="#9333ea"/><circle cx="218" cy="49" r="3.2" fill="#db2777"/><circle cx="245" cy="53" r="3.2" fill="#e11d48"/><circle cx="272" cy="50" r="3.2" fill="#be123c"/>
        <circle cx="132" cy="86" r="3.2" fill="#2563eb"/><circle cx="152" cy="90" r="3.2" fill="#6366f1"/><circle cx="202" cy="87" r="3.2" fill="#c026d3"/>
        <circle cx="232" cy="90" r="3.2" fill="#e11d48"/><circle cx="256" cy="86" r="3.2" fill="#be123c"/>
        <circle cx="144" cy="122" r="3.2" fill="#2563eb"/><circle cx="164" cy="126" r="3.2" fill="#6366f1"/><circle cx="198" cy="123" r="3.2" fill="#db2777"/><circle cx="226" cy="122" r="3.2" fill="#e11d48"/>
        <circle cx="122" cy="158" r="3.2" fill="#be123c"/><circle cx="144" cy="162" r="3.2" fill="#e11d48"/><circle cx="204" cy="158" r="3.2" fill="#3b82f6"/><circle cx="232" cy="162" r="3.2" fill="#2563eb"/>
      </g>
      <rect x="296" y="40" width="8" height="130" rx="4" fill="url(#ch34ShapGrad)"/>
      <text x="308" y="48" font-size="9" fill="#be123c" font-weight="700">High</text>
      <text x="308" y="168" font-size="9" fill="#2563eb" font-weight="700">Low</text>
      <text x="188" y="204" font-size="9.5" fill="#475569" text-anchor="middle">SHAP value (← 降低 ｜ 推高死亡风险 →)</text>

      <!-- Right: Individual Patient Waterfall -->
      <text x="492" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. 单例高危患者瀑布图 (24% → 74%)</text>
      <line x1="432" y1="34" x2="432" y2="184" stroke="#64748b" stroke-dasharray="3 3"/>
      <g font-size="10" fill="#334155">
        <text x="352" y="56">乳酸=7.8</text><rect x="432" y="44" width="86" height="16" rx="3" fill="#be123c"/><text x="524" y="56" fill="#be123c" font-weight="700">+26%</text>
        <text x="352" y="90">SOFA=13</text><rect x="518" y="78" width="64" height="16" rx="3" fill="#be123c"/><text x="586" y="90" fill="#be123c" font-weight="700">+19%</text>
        <text x="352" y="124">年龄=76</text><rect x="582" y="112" width="32" height="16" rx="3" fill="#d97706"/>
        <text x="352" y="158">白蛋白=36</text><rect x="596" y="146" width="18" height="16" rx="3" fill="#0d5c63"/><text x="590" y="158" fill="#0d5c63" text-anchor="end" font-weight="700">-5%</text>
      </g>
      <text x="432" y="204" font-size="9.5" fill="#475569" text-anchor="middle">基线 E[f(x)]=24%</text>
      <text x="582" y="204" font-size="10" fill="#be123c" text-anchor="middle" font-weight="700">个体预测 f(x)=74%</text>
    </svg>`,
    tableTitle: '例表 34：外部验证集不同概率阈值诊断性能与增量价值（NRI / IDI）标准表',
    headers: ['风险分层 / 增量指标', '敏感度', '特异度', 'PPV / NPV', '临床决策价值'],
    rows: [
      ['高危预警切点 (P ≥ 30%)', '76.4%', '78.2%', '52.6% / 91.2%', 'DCA 净获益 +0.118（显著高于 SOFA）'],
      ['极高危强化切点 (P ≥ 50%)', '48.2%', '93.6%', '70.5% / 85.1%', '精准锁定极高危 ICU 强化干预人群'],
      ['对比 SOFA 增量指标', 'NRI = +0.28 (0.19–0.37)', 'IDI = +0.11 (0.08–0.14)', 'DeLong P < 0.001', '显著改善风险重分类能力 ✓']
    ],
    readingGuide: '把 ROC、校准曲线、DCA 与这张个体 SHAP 瀑布图配在一起，临床医生不仅信服模型准，更能一眼看懂床旁每个高危病人的风险来源！'
  },
  ch35: {
    figTitle: '例图 35：贝叶斯三先验后验山脊对比图（怀疑 / 中立 / 乐观先验下的获益概率阴影面积）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <line x1="410" y1="20" x2="410" y2="162" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="335" y1="20" x2="335" y2="162" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="415" y="32" font-size="10" font-weight="700" fill="#0f172a">OR = 1.0 (无效)</text>
      <text x="330" y="32" font-size="10" font-weight="700" fill="#d97706" text-anchor="end">MCID 0.85</text>
      <!-- Skeptical -->
      <path d="M180,68 C250,68 295,28 335,28 C375,28 420,68 480,68 Z" fill="rgba(71,85,105,0.28)" stroke="#475569" stroke-width="2"/>
      <text x="20" y="64" font-size="11" font-weight="700" fill="#475569">怀疑性先验</text>
      <text x="500" y="64" font-size="10.5" fill="#475569">P(OR&lt;1) = 94.1%</text>
      <!-- Neutral -->
      <path d="M150,114 C220,114 265,72 308,72 C350,72 395,114 455,114 Z" fill="rgba(13,92,99,0.28)" stroke="#0d5c63" stroke-width="2.2"/>
      <text x="20" y="110" font-size="11" font-weight="700" fill="#0d5c63">中立弱先验 ✓</text>
      <text x="500" y="110" font-size="10.5" fill="#0d5c63" font-weight="700">P(OR&lt;1) = 97.8%</text>
      <!-- Enthusiastic -->
      <path d="M135,158 C205,158 250,118 292,118 C335,118 380,158 438,158 Z" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="2"/>
      <text x="20" y="154" font-size="11" font-weight="700" fill="#b45309">乐观信息先验</text>
      <text x="500" y="154" font-size="10.5" fill="#b45309">P(OR&lt;1) = 99.2%</text>
    </svg>`,
    tableTitle: '例表 35：贝叶斯三先验后验推断与 MCMC 收敛诊断（R̂ / ESS）标准主表',
    headers: ['先验设定 (log-OR 尺度)', '后验中位 OR (95% CrI)', 'P(OR < 1.0)', 'P(OR < 0.85 MCID)', 'MCMC R̂ / ESS'],
    rows: [
      ['中立弱先验 Normal(0, 1.0) ✓', '0.74 (0.63–0.86)', '97.8%', '86.2%', '1.000 / 8,420 ✓'],
      ['怀疑性先验 Normal(0, 0.35)', '0.78 (0.67–0.91)', '94.1%', '74.5%', '1.000 / 9,110 ✓'],
      ['乐观先验 Normal(-0.25, 0.35)', '0.72 (0.62–0.84)', '99.2%', '91.8%', '1.000 / 8,850 ✓']
    ],
    readingGuide: '即使在最苛刻的怀疑性先验拷打下，干预降低死亡率的后验概率仍高达 94.1%，且全部 R̂ = 1.000 完美收敛！'
  },
  ch36: {
    figTitle: '例图 36：12 家 ICU 中心随机截距效应排序毛毛虫森林图 (Caterpillar Plot, MOR = 1.38)',
    svg: `<svg viewBox="0 0 640 180" class="inline-fig-svg">
      <rect width="640" height="180" fill="#ffffff" rx="8"/>
      <line x1="65" y1="92" x2="600" y2="92" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="60" y="96" font-size="10" text-anchor="end" fill="#0f172a" font-weight="700">OR=1.0</text>
      <g stroke="#0d5c63" stroke-width="2">
        <line x1="100" y1="112" x2="100" y2="148"/><circle cx="100" cy="130" r="4" fill="#0d5c63"/>
        <line x1="145" y1="104" x2="145" y2="138"/><circle cx="145" cy="121" r="4" fill="#0d5c63"/>
        <line x1="190" y1="94" x2="190" y2="128"/><circle cx="190" cy="111" r="4" fill="#0d5c63"/>
        <line x1="235" y1="86" x2="235" y2="120"/><circle cx="235" cy="103" r="4" fill="#475569"/>
        <line x1="280" y1="80" x2="280" y2="112"/><circle cx="280" cy="96" r="4" fill="#475569"/>
        <line x1="325" y1="76" x2="325" y2="108"/><circle cx="325" cy="92" r="4" fill="#475569"/>
        <line x1="370" y1="72" x2="370" y2="104"/><circle cx="370" cy="88" r="4" fill="#475569"/>
        <line x1="415" y1="66" x2="415" y2="98"/><circle cx="415" cy="82" r="4" fill="#475569"/>
        <line x1="460" y1="56" x2="460" y2="90"/><circle cx="460" cy="73" r="4" fill="#d97706"/>
        <line x1="505" y1="46" x2="505" y2="82"/><circle cx="505" cy="64" r="4" fill="#d97706"/>
        <line x1="555" y1="32" x2="555" y2="72"/><circle cx="555" cy="52" r="4" fill="#be123c"/>
      </g>
      <text x="330" y="22" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">12 家 ICU 中心调整后基线死亡风险排序 (中心方差 LRT P &lt; 0.001, MOR = 1.38)</text>
      <text x="330" y="168" font-size="10.5" fill="#475569" text-anchor="middle">ICU 中心按风险从低到高排序（Center 1 → Center 12）</text>
    </svg>`,
    tableTitle: '例表 36：多中心聚集效应控制四法对比表（含 ICC / MOR 与留一中心验证）',
    headers: ['多中心校正策略', '主暴露校正效应 (95% CI)', '中心离散度指标', '结论稳定性'],
    rows: [
      ['忽略中心聚集 (普通 Cox)', 'HR = 0.78 (0.71–0.86)', '未估计（标准误偏窄）', '基线对照'],
      ['Shared Frailty 脆弱 Cox ✓', 'HR = 0.77 (0.69–0.87)', 'MOR = 1.38, LRT P < 0.001', '✅ 控制中心随机截距后稳健'],
      ['医院聚类稳健标准误', 'HR = 0.78 (0.68–0.89)', '12 个聚类三明治方差', '✅ 稳健显著'],
      ['留一中心验证（剔除最大中心）', 'HR = 0.76–0.80', '全 12 次迭代均 P < 0.01', '✅ 非单一中心主导']
    ],
    readingGuide: 'MOR = 1.38 说明各医院基线水平确有显著差异，但无论换哪种多中心校正方法，主暴露 HR 均稳稳停在 0.76–0.80！'
  },
  ch37: {
    figTitle: '例图 37：一图封死审稿人——主分析 + 8 维敏感性分析全景一致性汇总森林图',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <line x1="420" y1="20" x2="420" y2="170" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="342" y1="20" x2="342" y2="170" stroke="#0d5c63" stroke-dasharray="4 3"/>
      <g font-size="10.5" fill="#334155">
        <text x="16" y="40" font-weight="700" fill="#0d5c63">主分析 (MICE + Cox, N=4800)</text><line x1="308" y1="36" x2="376" y2="36" stroke="#0d5c63" stroke-width="2.5"/><polygon points="342,31 348,36 342,41 336,36" fill="#0d5c63"/><text x="485" y="40" font-weight="700">0.78 (0.70–0.88)</text>
        <text x="16" y="64">1. 完整病例未插补 (N=3920)</text><line x1="302" y1="60" x2="380" y2="60" stroke="#334155" stroke-width="2"/><rect x="337" y="57" width="7" height="7" fill="#0d5c63"/><text x="485" y="64">0.77 (0.68–0.88)</text>
        <text x="16" y="88">2. 重叠加权 OW (ATO)</text><line x1="298" y1="84" x2="372" y2="84" stroke="#334155" stroke-width="2"/><rect x="331" y="81" width="7" height="7" fill="#0d5c63"/><text x="485" y="88">0.76 (0.67–0.86)</text>
        <text x="16" y="112">3. 72h Landmark 防反向因果</text><line x1="312" y1="108" x2="390" y2="108" stroke="#334155" stroke-width="2"/><rect x="347" y="105" width="7" height="7" fill="#0d5c63"/><text x="485" y="112">0.80 (0.70–0.91)</text>
        <text x="16" y="136">4. 排除 DNR 放弃治疗者</text><line x1="304" y1="132" x2="378" y2="132" stroke="#334155" stroke-width="2"/><rect x="338" y="129" width="7" height="7" fill="#0d5c63"/><text x="485" y="136">0.77 (0.69–0.87)</text>
        <text x="16" y="160">5. 12 中心 Frailty + 入院年份</text><line x1="302" y1="156" x2="376" y2="156" stroke="#334155" stroke-width="2"/><rect x="336" y="153" width="7" height="7" fill="#0d5c63"/><text x="485" y="160">0.77 (0.68–0.87)</text>
      </g>
      <text x="420" y="185" font-size="10" font-weight="700" text-anchor="middle" fill="#0f172a">HR = 1.0</text>
    </svg>`,
    tableTitle: '例表 37：八大维度敏感性与稳健性检验快速组合核对表',
    headers: ['敏感性维度', '核心操作', '对抗的审稿质疑'],
    rows: [
      ['1. 缺失 / 2. 未测量混杂', 'Complete-case + E-value (1.88 / 1.53) + 阴性对照', '插补假定与未记录混杂'],
      ['3. 模型加权 / 4. 窗口定义', 'PSM / IPTW / OW / 修正泊松 RR + 48h 窗 / 90d 终点', '模型依赖与人为挑窗口'],
      ['5. 反向因果 / 6. 竞争风险', '48h/72h Landmark + Fine-Gray / MAKE30 复合终点', '不死时间偏倚与死亡竞争'],
      ['7. 人群边界 / 8. 中心年代', '排除 DNR/外院转入 + 中心 Frailty + 入院年份', '边缘人群与医疗水平变迁']
    ],
    readingGuide: '用这张汇总森林图当论文的 Figure 4，审稿人扫一眼所有菱形方块齐刷刷排在 1.0 左侧，瞬间建立极强信心！'
  },
  ch38: {
    figTitle: '例图 38：顶刊 RWS 论文“正文主线 + 补充材料防御装甲”完整证据链架构图',
    svg: `<svg viewBox="0 0 640 165" class="inline-fig-svg">
      <rect width="640" height="165" fill="#ffffff" rx="8"/>
      <rect x="20" y="20" width="285" height="126" rx="8" fill="#e6f4f4" stroke="#0d5c63" stroke-width="1.8"/>
      <text x="162" y="42" font-size="12" font-weight="700" fill="#0d5c63" text-anchor="middle">📄 正文 Main Text (限 5–6 个主图表)</text>
      <text x="34" y="66" font-size="10.5" fill="#0f172a">• Fig 1: STROBE 纳排流程图 / 时间轴</text>
      <text x="34" y="86" font-size="10.5" fill="#0f172a">• Table 1: 双联基线表 (含 SMD 与缺失)</text>
      <text x="34" y="106" font-size="10.5" fill="#0f172a">• Table 2: 层级递进多模型/多方法主表</text>
      <text x="34" y="126" font-size="10.5" fill="#0f172a">• Fig 2–4: KM/CIF + 森林/RCS + 敏感汇总</text>
      <rect x="335" y="20" width="285" height="126" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="477" y="42" font-size="12" font-weight="700" fill="#b45309" text-anchor="middle">📎 补充材料 Supplementary (防御装甲)</text>
      <text x="349" y="66" font-size="10.5" fill="#334155">• Supp S1: STROBE/TRIPOD+AI / TTE 7要素</text>
      <text x="349" y="86" font-size="10.5" fill="#334155">• Supp S2: DAG + 缺失模式与插补密度图</text>
      <text x="349" y="106" font-size="10.5" fill="#334155">• Supp S3: Love Plot + PS重叠 + Schoenfeld</text>
      <text x="349" y="126" font-size="10.5" fill="#334155">• Supp S4: VIF + E-value图 + 全套敏感附表</text>
    </svg>`,
    tableTitle: '例表 38：四大主流 RWS 论文主文与附件图表排布对照总表',
    headers: ['论文类型', '正文核心主图主表 (Main)', '审稿必查附件包 (Supplementary)'],
    rows: [
      ['套装 A：因果关联 (PSM/IPTW/TTE/MSM)', 'Flowchart + 双联 Table 1 + 层级 Table 2 + KM/RCS/森林图', 'Target Trial 7要素 + DAG + Love Plot + Schoenfeld + E-value'],
      ['套装 B：预测模型 / ML / 动态联合', '划分流图 + 多算法表 + ROC/校准/DCA + SHAP/Nomogram', 'LASSO 双图 + Riley/超参数表 + 亚群公平性校准 + TRIPOD+AI'],
      ['套装 C：纵向动态轨迹 / 亚表型', '动态轨迹主图 + 表型 Table 1 + 特征热图 + 远期预后 KM/Cox', '1–6 类 BIC/AvePP/Entropy 定类总表 + 外部复现轨迹图'],
      ['套装 D：中介 / 交互 / 贝叶斯', '中介路径图/三先验山脊图 + 四向分解表/Knol 2×2 相加交互表', '误差相关 ρ 敏感性图 / MCMC Trace + PPC + R̂ 收敛表']
    ],
    readingGuide: '写论文前先定好这套主附蓝图，正文简洁锋利讲清核心故事，附件把所有审稿人可能要的诊断证明一次性铺满！'
  },
  ch39: {
    figTitle: '例图 39：制图美学 Before/After——审稿拒稿反例（纯柱状误差棒+红绿配色）vs 顶刊规范正例',
    svg: `<svg viewBox="0 0 640 170" class="inline-fig-svg">
      <rect width="640" height="170" fill="#ffffff" rx="8"/>
      <rect x="20" y="16" width="280" height="138" rx="8" fill="#ffe4e6" stroke="#be123c"/>
      <text x="160" y="38" font-size="11.5" font-weight="700" fill="#be123c" text-anchor="middle">❌ 常见拒稿反例</text>
      <text x="34" y="64" font-size="10.5" fill="#334155">• 用纯柱状图掩盖偏态连续数据分布</text>
      <text x="34" y="84" font-size="10.5" fill="#334155">• 用线性刻度画 OR/HR 森林图</text>
      <text x="34" y="104" font-size="10.5" fill="#334155">• 红配绿（色盲无法分辨）且无 Risk Table</text>
      <text x="34" y="124" font-size="10.5" fill="#334155">• 图注仅一句话，无检验方法与协变量说明</text>
      <rect x="340" y="16" width="280" height="138" rx="8" fill="#d1fae5" stroke="#047857"/>
      <text x="480" y="38" font-size="11.5" font-weight="700" fill="#047857" text-anchor="middle">✅ 顶刊规范正例</text>
      <text x="354" y="64" font-size="10.5" fill="#0f172a">• 抖动散点 + 箱线/云雨图展现完整分布</text>
      <text x="354" y="84" font-size="10.5" fill="#0f172a">• 对数轴森林图 + P for interaction 独立列</text>
      <text x="354" y="104" font-size="10.5" fill="#0f172a">• 深青/琥珀色盲安全配色 + 实/虚线双编码</text>
      <text x="354" y="124" font-size="10.5" fill="#0f172a">• 自洽英文四句式 Figure Legend + 300 DPI</text>
    </svg>`,
    tableTitle: '例表 39：高频临床统计图表核心规范一键自查表（联动顶部 15 类解剖镜）',
    headers: ['高频图表', '绝对必备元素', '最常见退稿红线'],
    rows: [
      ['亚组森林图', '对数坐标轴 + 分组事件数 + OR/HR 95%CI + P for interaction', '线性轴或漏掉 P for interaction'],
      ['KM / CIF 曲线', '底部对齐 Number at risk + 删失记号 + 校正 HR/Gray P', '缺风险表或高死亡非致死结局用 1-KM'],
      ['RCS 剂量曲线', '底层分布直方图 + 参考点竖线 + P-overall & P-non-linear', '无底层样本分布或漏印非线性 P 值'],
      ['校准 + DCA', 'Loess 曲线 + Intercept/Slope/Brier + Treat All/None 基准', '只报 HL 检验或 DCA 纵轴严重压缩']
    ],
    readingGuide: '点击顶部导航栏【15类图表解剖镜】可逐张点击 SVG 锚点查看全部 15 类图表的详细解剖与英文图注示范！'
  },
  ch40: {
    figTitle: '例图 40：SCI 顶刊 Methods Statistical Analysis 六段式黄金写作流水线',
    svg: `<svg viewBox="0 0 640 140" class="inline-fig-svg">
      <rect width="640" height="140" fill="#ffffff" rx="8"/>
      <g font-size="10.5" font-weight="700" text-anchor="middle">
        <rect x="14" y="40" width="92" height="54" rx="6" fill="#0d5c63"/><text x="60" y="64" fill="#fff">1.基线描述</text><text x="60" y="80" fill="#99f6e4" font-size="9">SD/IQR/SMD</text>
        <rect x="118" y="40" width="92" height="54" rx="6" fill="#0d5c63"/><text x="164" y="64" fill="#fff">2.缺失处理</text><text x="164" y="80" fill="#99f6e4" font-size="9">MICE+Rubin</text>
        <rect x="222" y="40" width="92" height="54" rx="6" fill="#0d5c63"/><text x="268" y="64" fill="#fff">3.主模型诊断</text><text x="268" y="80" fill="#99f6e4" font-size="9">DAG/PH/VIF</text>
        <rect x="326" y="40" width="92" height="54" rx="6" fill="#d97706"/><text x="372" y="64" fill="#fff">4.因果控制</text><text x="372" y="80" fill="#fef3c7" font-size="9">PSM/IPTW/OW</text>
        <rect x="430" y="40" width="92" height="54" rx="6" fill="#d97706"/><text x="476" y="64" fill="#fff">5.亚组/敏感</text><text x="476" y="80" fill="#fef3c7" font-size="9">P_int/E-value</text>
        <rect x="534" y="40" width="92" height="54" rx="6" fill="#0f172a"/><text x="580" y="64" fill="#fff">6.软件与α</text><text x="580" y="80" fill="#2dd4bf" font-size="9">R版本/探索声明</text>
      </g>
    </svg>`,
    tableTitle: '例表 40：高频统计审稿刁难意见与顶刊优雅回复策略速查表',
    headers: ['审稿人经典质疑', '直接回应动作（补表/补图）', '核心英文回复关键词'],
    rows: [
      ['“观察性研究可能存在未测量混杂”', '补算点估计与 CI 边界 E-value + 阴性对照结局', 'quantified via E-value; negative control outcome'],
      ['“早期死亡可能导致不死时间偏倚”', '补做 48h/72h Landmark 与 tmerge 时依 Cox 附表', 'landmark analysis excluding early events; time-dependent Cox'],
      ['“高发生率结局用 OR 夸大了风险”', '补跑 Zou 修正泊松回归 RR 与调整后绝对风险差 RD', 'modified Poisson regression with robust variance; adjusted RD'],
      ['“次要终点多重比较可能假阳性”', '明确标注探索性发现，或补充 BH-FDR 校正 q 值', 'considered exploratory without multiplicity adjustment']
    ],
    readingGuide: '按这六段式写完 Methods、用这份回复表准备好审稿弹药，你的真实世界临床研究论文从设计到发表已形成无死角闭环！'
  }
};
