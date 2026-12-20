// 15 类核心临床研究 SCI 顶刊图表“必备元素解剖图鉴（Chart Anatomy Inspector）”
export const CHART_ANATOMY = [
  {
    id: 'forest_plot',
    num: 1,
    title: '亚组分析与多模型森林图 (Forest Plot)',
    chapterId: 'ch25',
    placement: 'Main Figure (正文核心主图)',
    legend: 'Figure 3. Subgroup analyses of the association between early targeted intervention and 28-day mortality. Hazard ratios (HRs) and 95% CIs were estimated from multivariable Cox models adjusted for all baseline covariates except the stratifying variable. P for interaction was tested using likelihood ratio tests.',
    mustHaves: [
      '各亚组名称、暴露组与对照组精确事件数/总人数 (%)',
      '比值类指标（OR/HR/RR）横轴必须采用对数刻度（Log Scale），保证 0.5 与 2.0 距 1.0 视觉对称',
      '点估计方块 + 95% CI 误差棒及右侧精确数值文本列',
      '独立列出 P for interaction（交互作用检验 P 值，绝不可漏！）',
      '垂直无效参考线（1.0）+ 总体主效应参考虚线 + 底部双向 Favors 指示箭头'
    ],
    redFlags: [
      '用线性坐标轴画 OR/HR，导致保护侧 [0,1] 被压缩成一条缝',
      '漏掉 P for interaction，仅凭某一亚组 P < 0.05 宣称该亚群特有疗效'
    ],
    svg: `<svg viewBox="0 0 680 286" class="anatomy-svg">
      <rect width="680" height="286" fill="#ffffff" rx="8"/>
      <text x="14" y="26" font-size="12" font-weight="700" fill="#0f172a">Subgroup</text>
      <text x="126" y="26" font-size="12" font-weight="700" fill="#0f172a">Events / N (%)</text>
      <text x="352" y="26" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Adjusted HR [Log Scale]</text>
      <text x="480" y="26" font-size="12" font-weight="700" fill="#0f172a">HR (95% CI)</text>
      <text x="598" y="26" font-size="12" font-weight="700" fill="#0d5c63">P for int.</text>
      <line x1="12" y1="36" x2="668" y2="36" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Null line 1.0 & overall dashed line -->
      <line x1="366" y1="42" x2="366" y2="232" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="330" y1="42" x2="330" y2="232" stroke="#0d5c63" stroke-width="1.2" stroke-dasharray="4 4"/>
      <!-- Rows -->
      <g font-size="11.5" fill="#334155">
        <text x="14" y="64" font-weight="700">Overall Cohort</text><text x="126" y="64">1152 / 4800 (24.0)</text>
        <line x1="311" y1="60" x2="348" y2="60" stroke="#0d5c63" stroke-width="2.5"/><polygon points="330,54 337,60 330,66 323,60" fill="#0d5c63"/>
        <text x="480" y="64" font-weight="700">0.78 (0.70–0.88)</text><text x="610" y="64">—</text>

        <text x="14" y="96">Age ≥ 65 yr</text><text x="126" y="96">690 / 2520 (27.4)</text>
        <line x1="302" y1="92" x2="350" y2="92" stroke="#0f172a" stroke-width="2"/><rect x="322" y="88" width="8" height="8" fill="#0d5c63"/>
        <text x="480" y="96">0.76 (0.66–0.89)</text><text x="606" y="112" font-weight="700" fill="#0d5c63">0.642</text>

        <text x="14" y="124">Age &lt; 65 yr</text><text x="126" y="124">462 / 2280 (20.3)</text>
        <line x1="308" y1="120" x2="360" y2="120" stroke="#0f172a" stroke-width="2"/><rect x="330" y="116" width="8" height="8" fill="#0d5c63"/>
        <text x="480" y="124">0.81 (0.68–0.96)</text>

        <text x="14" y="160">Septic Shock: Yes</text><text x="126" y="160">740 / 2100 (35.2)</text>
        <line x1="284" y1="156" x2="332" y2="156" stroke="#d97706" stroke-width="2.2"/><rect x="304" y="152" width="8" height="8" fill="#d97706"/>
        <text x="480" y="160">0.68 (0.58–0.79)</text><text x="606" y="176" font-weight="700" fill="#d97706">0.018*</text>

        <text x="14" y="188">Septic Shock: No</text><text x="126" y="188">412 / 2700 (15.3)</text>
        <line x1="328" y1="184" x2="382" y2="184" stroke="#475569" stroke-width="2"/><rect x="351" y="180" width="8" height="8" fill="#475569"/>
        <text x="480" y="188">0.91 (0.76–1.09)</text>
      </g>
      <!-- Log axis -->
      <line x1="265" y1="232" x2="455" y2="232" stroke="#64748b" stroke-width="1.2"/>
      <text x="276" y="248" font-size="10.5" fill="#475569">0.5</text>
      <text x="360" y="248" font-size="10.5" font-weight="700" fill="#0f172a">1.0</text>
      <text x="436" y="248" font-size="10.5" fill="#475569">2.0</text>
      <text x="358" y="268" font-size="10.5" fill="#0d5c63" font-weight="600" text-anchor="end">← Favors Intervention</text>
      <text x="374" y="268" font-size="10.5" fill="#64748b" text-anchor="start">Favors Control →</text>
    </svg>`,
    hotspots: [
      { x: 24, y: 14, label: '1. 事件数与样本量', desc: '每个亚组必须展示 Events/Total (%)，便于审稿人核查各亚组 EPV 是否充足。' },
      { x: 54, y: 80, label: '2. 对数坐标轴与 1.0 线', desc: 'HR/OR 必须采用 Log Scale，保证 0.5 到 1.0 与 1.0 到 2.0 距离完全相等，并配 Favors 方向标注。' },
      { x: 96, y: 61, label: '3. P for interaction', desc: '判定亚组异质性的唯一合法指标（如休克亚组 P_int = 0.018），绝不能靠单组 P 值下结论！' }
    ]
  },
  {
    id: 'km_cif',
    num: 2,
    title: 'Kaplan-Meier 生存曲线与竞争风险 CIF 曲线',
    chapterId: 'ch14',
    placement: 'Main Figure (正文核心主图)',
    legend: 'Figure 2. Kaplan-Meier survival curves for 28-day mortality stratified by early targeted intervention. Shaded areas indicate 95% CIs; tick marks represent censored observations. Adjusted HR (0.78, 95% CI 0.70–0.88) was derived from multivariable Cox regression.',
    mustHaves: [
      '清晰阶梯函数线 + 删失刻度记号 (+) + 95% CI 阴影带',
      '底部与 X 轴刻度严格对齐的 Number at risk（风险人数表）',
      '图内同时标注 Log-rank P（竞争风险用 Gray\'s test P）及校正 HR/sHR (95% CI)',
      '若截断 Y 轴（如从 60% 起画），必须画折断记号并在图注声明',
      '竞争风险 CIF 图须同框展示目标事件与竞争死亡事件两条曲线'
    ],
    redFlags: [
      '缺少底部 Number at risk 风险人数表，读者无法判断后期删失严重程度',
      '研究拔管/复发且死亡率 > 5% 时误用 1-KM 代替竞争风险 CIF'
    ],
    svg: `<svg viewBox="0 0 640 280" class="anatomy-svg">
      <rect width="640" height="280" fill="#ffffff" rx="8"/>
      <line x1="74" y1="24" x2="74" y2="188" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="74" y1="188" x2="590" y2="188" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Y labels -->
      <g font-size="10.5" fill="#475569" text-anchor="end">
        <text x="66" y="34">1.00</text><text x="66" y="110">0.75</text><text x="66" y="188">0.50</text>
      </g>
      <!-- Curves -->
      <path d="M74,30 H155 V46 H245 V62 H345 V74 H455 V84 H580 V90" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
      <path d="M74,30 H155 V56 H245 V82 H345 V102 H455 V118 H580 V132" fill="none" stroke="#d97706" stroke-width="2.6"/>
      <!-- Censor ticks -->
      <g stroke="#0d5c63" stroke-width="1.5"><line x1="295" y1="58" x2="295" y2="66"/><line x1="510" y1="80" x2="510" y2="88"/></g>
      <g stroke="#d97706" stroke-width="1.5"><line x1="390" y1="98" x2="390" y2="106"/><line x1="535" y1="114" x2="535" y2="122"/></g>
      <!-- Legend & stats -->
      <rect x="378" y="32" width="198" height="58" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="390" y="50" font-size="11" font-weight="700" fill="#0f172a">Log-rank P &lt; 0.001</text>
      <text x="390" y="66" font-size="11" fill="#0d5c63">Adj. HR = 0.78 (0.70–0.88)</text>
      <text x="390" y="81" font-size="10" fill="#64748b">PH Schoenfeld P = 0.42</text>
      <!-- Risk Table -->
      <text x="16" y="220" font-size="10.5" font-weight="700" fill="#0f172a">No. at risk</text>
      <text x="16" y="240" font-size="10.5" fill="#0d5c63" font-weight="600">Early Target</text>
      <text x="16" y="258" font-size="10.5" fill="#d97706" font-weight="600">Usual Care</text>
      <g font-size="10.5" fill="#334155" text-anchor="middle">
        <text x="90" y="204">0d</text><text x="215" y="204">7d</text><text x="340" y="204">14d</text><text x="465" y="204">21d</text><text x="575" y="204">28d</text>
        <text x="90" y="240">2400</text><text x="215" y="240">2120</text><text x="340" y="240">1985</text><text x="465" y="240">1910</text><text x="575" y="240">1896</text>
        <text x="90" y="258">2400</text><text x="215" y="258">1980</text><text x="340" y="258">1820</text><text x="465" y="258">1768</text><text x="575" y="258">1756</text>
      </g>
    </svg>`,
    hotspots: [
      { x: 75, y: 22, label: '1. 统计量 + PH 校验', desc: '同时印出 Log-rank P 与多因素校正 HR (95% CI)，附带 Schoenfeld PH 检验结果更显专业。' },
      { x: 46, y: 24, label: '2. 删失标记 (+)', desc: '在曲线上保留删失竖线/十字记号，透明展示随访失访或截尾分布。' },
      { x: 48, y: 87, label: '3. 对齐的风险人数表', desc: '顶刊强制标配：与上方时间轴刻度精确对齐，展示各时间点仍在随访队列中的人数。' }
    ]
  },
  {
    id: 'love_plot',
    num: 3,
    title: 'Love Plot 倾向性评分均衡性诊断图',
    chapterId: 'ch20',
    placement: 'Supplementary Figure (PSM / IPTW 必放附件图)',
    legend: 'Supplementary Figure S2. Covariate balance before and after propensity score matching/weighting assessed by absolute standardized mean differences (|SMD|). Dashed vertical line indicates the 0.10 balance threshold.',
    mustHaves: [
      '纵轴包含所有纳入 PS 模型的基线混杂变量，按匹配/加权前 |SMD| 从大到小排序',
      '匹配/加权前（空心圆/浅色）与后（实心圆/深色）双点清晰对比',
      '绘制垂直阈值虚线 |SMD| = 0.10（可选加 |SMD| = 0.05 严格参考线）',
      '明确图例区分 Unadjusted vs Matched/IPTW/Overlap Weighted'
    ],
    redFlags: [
      '遗漏了高 SMD 未均衡的敏感变量只画“好看”的变量',
      '仅用匹配后 P > 0.05 替代 Love Plot 与 SMD'
    ],
    svg: `<svg viewBox="0 0 640 250" class="anatomy-svg">
      <rect width="640" height="250" fill="#ffffff" rx="8"/>
      <line x1="150" y1="26" x2="150" y2="202" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="150" y1="202" x2="590" y2="202" stroke="#1e293b" stroke-width="1.3"/>
      <!-- 0.10 threshold -->
      <line x1="250" y1="26" x2="250" y2="202" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>
      <text x="254" y="40" font-size="10.5" font-weight="700" fill="#dc2626">|SMD| = 0.10</text>
      <!-- Variables -->
      <g font-size="11.5" fill="#334155" text-anchor="end">
        <text x="140" y="68">SOFA Score (Day 1)</text>
        <text x="140" y="102">Peak Lactate</text>
        <text x="140" y="136">Septic Shock</text>
        <text x="140" y="170">Age (years)</text>
      </g>
      <!-- Unadjusted (amber hollow) vs Weighted (teal solid) -->
      <g stroke="#94a3b8" stroke-dasharray="2 2">
        <line x1="172" y1="64" x2="520" y2="64"/><line x1="168" y1="98" x2="450" y2="98"/>
        <line x1="162" y1="132" x2="395" y2="132"/><line x1="158" y1="166" x2="292" y2="166"/>
      </g>
      <g fill="#ffffff" stroke="#d97706" stroke-width="2.2">
        <circle cx="520" cy="64" r="6"/><circle cx="450" cy="98" r="6"/><circle cx="395" cy="132" r="6"/><circle cx="292" cy="166" r="6"/>
      </g>
      <g fill="#0d5c63">
        <circle cx="172" cy="64" r="6"/><circle cx="168" cy="98" r="6"/><circle cx="162" cy="132" r="6"/><circle cx="158" cy="166" r="6"/>
      </g>
      <text x="150" y="220" font-size="10.5" fill="#475569">0.00</text>
      <text x="242" y="220" font-size="10.5" fill="#dc2626" font-weight="700">0.10</text>
      <text x="350" y="220" font-size="10.5" fill="#475569">0.20</text>
      <text x="450" y="220" font-size="10.5" fill="#475569">0.30</text>
      <text x="550" y="220" font-size="10.5" fill="#475569">0.40</text>
      <text x="370" y="240" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">Absolute Standardized Mean Difference (|SMD|)</text>
    </svg>`,
    hotspots: [
      { x: 40, y: 20, label: '1. 0.10 均衡红线', desc: '垂直虚线标出 |SMD| = 0.10 阈值，匹配/加权后的所有实心点均应落在该红线左侧。' },
      { x: 75, y: 38, label: '2. 匹配前后双点对比', desc: '空心点为原始队列严重失衡的混杂，实心点为加权/匹配后回归均衡的状态。' }
    ]
  },
  {
    id: 'rcs_plot',
    num: 4,
    title: 'RCS / GAM 非线性剂量-反应曲线图',
    chapterId: 'ch28',
    placement: 'Main Figure (连续暴露核心主图)',
    legend: 'Figure 3. Restricted cubic spline (4 knots at 5th, 35th, 65th, and 95th percentiles) modeling the association between 24h fluid balance and 28-day mortality. Solid line and shaded band represent adjusted HR and 95% CI; histogram shows population distribution.',
    mustHaves: [
      '点估计实线 + 95% CI 半透明置信带',
      'HR/OR = 1.0 水平参考虚线 + 临床参考点/拐点精确值垂直虚线',
      '底层或双 Y 轴叠加人群样本分布直方图或核密度背景（防误读尾部宽置信带！）',
      '图内清晰印出 P for overall 与 P for non-linearity 双 P 值',
      '图注写明节点数(3/4/5 knots)、百分位位置及全部调整协变量'
    ],
    redFlags: [
      '没有底层分布直方图，审稿人看不出曲线两端上翘区到底有几个人',
      '漏印 P for non-linearity 或未标明 HR = 1.0 对应的参考 X 值'
    ],
    svg: `<svg viewBox="0 0 640 260" class="anatomy-svg">
      <rect width="640" height="260" fill="#ffffff" rx="8"/>
      <!-- Background population histogram -->
      <g fill="#e2e8f0">
        <rect x="95" y="182" width="32" height="28"/><rect x="132" y="160" width="32" height="50"/>
        <rect x="169" y="128" width="32" height="82"/><rect x="206" y="96" width="32" height="114"/>
        <rect x="243" y="88" width="32" height="122"/><rect x="280" y="110" width="32" height="100"/>
        <rect x="317" y="138" width="32" height="72"/><rect x="354" y="162" width="32" height="48"/>
        <rect x="391" y="178" width="32" height="32"/><rect x="428" y="190" width="32" height="20"/>
        <rect x="465" y="198" width="32" height="12"/>
      </g>
      <line x1="72" y1="24" x2="72" y2="210" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="72" y1="210" x2="575" y2="210" stroke="#1e293b" stroke-width="1.5"/>
      <!-- HR=1.0 & Ref line -->
      <line x1="72" y1="145" x2="575" y2="145" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>
      <line x1="258" y1="24" x2="258" y2="210" stroke="#0d5c63" stroke-width="1.2" stroke-dasharray="4 4"/>
      <text x="264" y="42" font-size="10.5" fill="#0d5c63" font-weight="700">Ref / Inflection: +500 mL</text>
      <!-- CI ribbon + U-shaped RCS curve -->
      <path d="M95,78 Q175,134 258,138 Q390,115 540,36 L540,86 Q390,148 258,152 Q175,156 95,126 Z" fill="rgba(13,92,99,0.18)"/>
      <path d="M95,102 Q175,145 258,145 Q390,132 540,61" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <!-- Dual P box -->
      <rect x="380" y="152" width="184" height="46" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
      <text x="392" y="171" font-size="11" font-weight="700" fill="#0f172a">P for overall &lt; 0.001</text>
      <text x="392" y="188" font-size="11" font-weight="700" fill="#d97706">P for non-linear = 0.003</text>
      <text x="320" y="240" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">24-Hour Fluid Balance (mL)</text>
    </svg>`,
    hotspots: [
      { x: 42, y: 18, label: '1. 参考点/拐点竖线', desc: '明确标出 HR = 1.0 对应的参考暴露值（如 +500 mL 最低风险谷底）。' },
      { x: 38, y: 65, label: '2. 底层样本分布直方图', desc: '顶刊加分标配：让读者一眼看清数据集中区与两端稀疏区，合理解释尾部宽置信带。' },
      { x: 74, y: 68, label: '3. 双 P 值框', desc: '必须同时给出 P for overall 与 P for non-linearity 精确数值。' }
    ]
  },
  {
    id: 'calibration_dca',
    num: 5,
    title: '柔性校准曲线 (Calibration) 与决策曲线 (DCA)',
    chapterId: 'ch34',
    placement: 'Main Figure (预测模型必放双联主图)',
    legend: 'Figure 2. Flexible Loess calibration plot (left) with calibration-in-the-large (intercept), slope, and Brier score, and Decision Curve Analysis (right) demonstrating higher net benefit across clinically relevant threshold probabilities (10%–65%) compared with SOFA score.',
    mustHaves: [
      '校准图：45° 理想对角参考线 + Loess 柔性平滑实线(及95%CI) + 底部预测概率分布刺图(Rug)',
      '校准图内必须印出三量化指标：Intercept(≈0)、Slope(≈1)、Brier Score',
      'DCA 图：必须有 Treat All 斜线、Treat None 零水平线、新模型与传统评分(SOFA)对比曲线',
      'DCA 纵轴下限合理截断在 -0.05 左右，避免曲线被压扁失真'
    ],
    redFlags: [
      '仅用大样本极易假阳性的 Hosmer-Lemeshow P 值代替柔性校准曲线',
      '预测模型全文只放 ROC 曲线，完全没有校准曲线和 DCA'
    ],
    svg: `<svg viewBox="0 0 640 250" class="anatomy-svg">
      <rect width="640" height="250" fill="#ffffff" rx="8"/>
      <!-- Left: Calibration -->
      <text x="160" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. Flexible Calibration Curve</text>
      <line x1="56" y1="36" x2="56" y2="200" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="56" y1="200" x2="270" y2="200" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="56" y1="200" x2="266" y2="38" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 4"/>
      <path d="M56,198 Q145,128 264,42" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
      <!-- Rug -->
      <g stroke="#64748b" stroke-width="1"><line x1="72" y1="194" x2="72" y2="200"/><line x1="88" y1="194" x2="88" y2="200"/><line x1="104" y1="194" x2="104" y2="200"/><line x1="128" y1="194" x2="128" y2="200"/><line x1="162" y1="194" x2="162" y2="200"/><line x1="210" y1="194" x2="210" y2="200"/></g>
      <text x="68" y="60" font-size="10.5" fill="#0d5c63" font-weight="700">Intercept = -0.02</text>
      <text x="68" y="75" font-size="10.5" fill="#0d5c63" font-weight="700">Slope = 0.97</text>
      <text x="68" y="90" font-size="10.5" fill="#334155">Brier = 0.132</text>
      <!-- Right: DCA -->
      <text x="475" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. Decision Curve Analysis (DCA)</text>
      <line x1="355" y1="36" x2="355" y2="200" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="355" y1="200" x2="605" y2="200" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="355" y1="175" x2="605" y2="175" stroke="#475569" stroke-width="1.3"/> <!-- Treat None -->
      <path d="M355,62 Q415,120 465,198" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/> <!-- Treat All -->
      <path d="M355,62 Q435,88 535,155 Q570,173 600,175" fill="none" stroke="#0d5c63" stroke-width="2.6"/> <!-- New Model -->
      <path d="M355,62 Q425,112 505,168 Q545,175 600,175" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="6 3"/> <!-- SOFA -->
      <text x="512" y="102" font-size="10.5" fill="#0d5c63" font-weight="700">— XGBoost Model</text>
      <text x="512" y="118" font-size="10.5" fill="#d97706">-- SOFA Score</text>
      <text x="512" y="168" font-size="10" fill="#475569">Treat None (0)</text>
    </svg>`,
    hotspots: [
      { x: 19, y: 31, label: '1. 校准三指标', desc: '必须标注 Intercept(理想0)、Slope(理想1) 与 Brier Score，比 HL 检验可靠百倍。' },
      { x: 74, y: 45, label: '2. DCA 净获益优势区', desc: '深青色新模型曲线显著高于 Treat All、Treat None 与橙色 SOFA，证明存在临床净获益区间。' }
    ]
  },
  {
    id: 'schoenfeld',
    num: 6,
    title: 'Scaled Schoenfeld 残差 PH 假定诊断图',
    chapterId: 'ch15',
    placement: 'Supplementary Figure (Cox 回归必放附件图)',
    legend: 'Supplementary Figure S3. Scaled Schoenfeld residuals plotted against follow-up time for early targeted intervention (P = 0.42; Global PH test P = 0.36), confirming no violation of the proportional hazards assumption.',
    mustHaves: [
      '散点 + 平滑拟合曲线 + 95% 置信带 + 水平零参考虚线',
      '图内标注该变量的 Schoenfeld 检验 P 值及模型 GLOBAL P 值',
      '曲线应基本保持水平无明显单调倾斜'
    ],
    redFlags: ['发 Cox 论文既不做 PH 假定检验也不放 Schoenfeld 残差诊断附件'],
    svg: `<svg viewBox="0 0 640 220" class="anatomy-svg">
      <rect width="640" height="220" fill="#ffffff" rx="8"/>
      <line x1="72" y1="24" x2="72" y2="180" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="72" y1="180" x2="590" y2="180" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="72" y1="102" x2="590" y2="102" stroke="#94a3b8" stroke-dasharray="5 4"/>
      <path d="M90,82 Q240,76 380,86 T570,80 L570,124 Q380,128 240,122 T90,126 Z" fill="rgba(13,92,99,0.14)"/>
      <path d="M90,104 Q240,99 380,107 T570,102" fill="none" stroke="#0d5c63" stroke-width="2.4"/>
      <g fill="#475569" opacity="0.55">
        <circle cx="110" cy="88" r="3"/><circle cx="145" cy="118" r="3"/><circle cx="190" cy="96" r="3"/><circle cx="240" cy="112" r="3"/>
        <circle cx="295" cy="85" r="3"/><circle cx="350" cy="120" r="3"/><circle cx="410" cy="98" r="3"/><circle cx="475" cy="115" r="3"/><circle cx="535" cy="94" r="3"/>
      </g>
      <text x="410" y="42" font-size="11.5" font-weight="700" fill="#0d5c63">Schoenfeld Individual P = 0.42</text>
      <text x="410" y="59" font-size="11" fill="#475569">Global PH Test P = 0.36 (Pass ✓)</text>
      <text x="330" y="206" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">Follow-up Time (Days)</text>
    </svg>`,
    hotspots: [
      { x: 50, y: 47, label: '水平平滑拟合线', desc: '平滑线近似水平且 95% CI 带全程包住水平零线，证实 HR 随时间恒定。' }
    ]
  },
  {
    id: 'strobe_flow',
    num: 7,
    title: 'STROBE / RECORD 患者纳排流程图 (Flowchart)',
    chapterId: 'ch18',
    placement: 'Main Figure 1 (几乎所有 RWS 论文第一张图)',
    legend: 'Figure 1. Study flowchart of patient screening, exclusions, and final analytical cohort selection.',
    mustHaves: ['初筛总人数', '每条排除标准单独列出精确人数 n（并声明是否互斥）', '最终入组总人数与各暴露/对照分组精确人数', '数学加减 100% 严格闭合'],
    redFlags: ['排除项相加不等于总排除人数', '把“数据缺失排除”笼统一笔带过不列具体哪个核心变量缺失'],
    svg: null
  },
  {
    id: 'table1_dual',
    num: 8,
    title: '双联/加权基线特征表 (Table 1)',
    chapterId: 'ch18',
    placement: 'Main Table 1 (正文第一张表)',
    legend: 'Table 1. Baseline characteristics of the Sepsis-AKI cohort before and after propensity score weighting.',
    mustHaves: ['总人群列 + 暴露/对照组列', '正态报 Mean±SD、偏态报 Median [IQR]、分类报 n (%)', 'PSM/IPTW 研究必须展示匹配/加权前后双联 SMD 列', '明确列出缺失值例数(%)或表注说明插补法；NHANES 必须加权'],
    redFlags: ['对右偏指标报 Mean ± SD 且 SD > Mean', 'PSM 匹配后只报 P > 0.05 不报 SMD'],
    svg: null
  },
  {
    id: 'table2_seq',
    num: 9,
    title: '层级递进多因素回归主表 (Sequential Table 2)',
    chapterId: 'ch11',
    placement: 'Main Table 2 (主效应核心表)',
    legend: 'Table 2. Multivariable associations of early targeted intervention with 28-day mortality across sequentially adjusted models.',
    mustHaves: ['事件数/总人数 (%) 与人时发病密度', 'Crude → Model 1 → Model 2 → Model 3 层级递进列', '每列同时含效应量 (OR/RR/HR)、95% CI 与精确 P 值', '分位数分组必含 P for trend 列；表注明示各模型精确校正协变量'],
    redFlags: ['只放一个黑箱最终模型 OR', '把所有混杂协变量系数当作独立因果效应解读（Table 2 谬误）'],
    svg: null
  },
  {
    id: 'ps_overlap',
    num: 10,
    title: '倾向性评分镜像直方图 / 核密度重叠图',
    chapterId: 'ch20',
    placement: 'Supplementary Figure (PSM / IPTW 必放附件图)',
    legend: 'Supplementary Figure S1. Mirrored propensity score distribution before and after IPTW/matching demonstrating adequate common support.',
    mustHaves: ['上/下镜像展示干预组与对照组 PS 分布（0 至 1）', '阴影/深色区分匹配或加权前后重叠区域', 'IPTW 配套给出稳定权重分布箱线图与有效样本量 ESS'],
    redFlags: ['两组 PS 完全分离无重叠区仍强行外推 IPTW'],
    svg: null
  },
  {
    id: 'win_ratio_plot',
    num: 11,
    title: 'Win Ratio 分层胜负贡献瀑布图',
    chapterId: 'ch15',
    placement: 'Main Figure (分层复合终点核心主图)',
    legend: 'Figure 3. Hierarchical composite endpoint analysis using the Win Ratio (WR = 1.28, 95% CI 1.15–1.42, P < 0.001), ordered by death > persistent RRT > ICU length of stay.',
    mustHaves: ['按临床严重度从高到低依次列出各层级结局', '分别展示每层级的干预组胜率(%)、对照组胜率(%)与平局率(%)', '汇总总 Win Ratio、95% CI、P 值与 Net Benefit (Win Difference)'],
    redFlags: ['只报总 WR 数值却不拆分各层级贡献，掩盖“死亡无差异仅靠住院天数赢”的真相'],
    svg: null
  },
  {
    id: 'interaction_mediation',
    num: 12,
    title: '相加/相乘交互 2×2 表与因果中介 ρ 敏感性图',
    chapterId: 'ch26',
    placement: 'Main Table / Figure + Supp Figure',
    legend: 'Figure 4. Counterfactual causal mediation path diagram showing natural direct effect (NDE), natural indirect effect (NIE), proportion mediated (34.2%), and sensitivity analysis across unmeasured confounding correlation ρ.',
    mustHaves: ['交互主表：2×2 联合暴露 OR/HR + 相乘交互 P + 相加交互 RERI/AP/SI (95% CI)', '中介主图：严格按时间轴画暴露→中介→结局，标注 TE/NDE/NIE/PM 与 Bootstrap 次数', '中介必放附件图：误差相关系数 ρ 敏感性曲线与归零临界值'],
    redFlags: ['横断面同时间测得指标硬做中介分析', '只用 Sobel 检验不做 Bootstrap 与 ρ 未测量混杂敏感性'],
    svg: null
  },
  {
    id: 'shap_suite',
    num: 13,
    title: 'SHAP 可解释性四联组图 (ML 必放)',
    chapterId: 'ch34',
    placement: 'Main Figure (机器学习预测模型必放主图)',
    legend: 'Figure 3. SHAP interpretability plots: (A) mean |SHAP| feature importance, (B) beeswarm summary plot, (C) dependence plot showing risk inflection for peak lactate, and (D) individual waterfall explanation.',
    mustHaves: ['A: 全局平均 |SHAP| 重要性条形图', 'B: 蜂群图（清晰标出色阶 High/Low 特征值与正负风险推力方向）', 'C: 关键连续指标 SHAP 依赖图（标出 SHAP = 0 风险翻转阈值）', 'D: 典型高危与低危患者个体瀑布图（含基线期望值 E[f(x)] 与最终预测值 f(x)）'],
    redFlags: ['把 SHAP 特征正负贡献误解读为“改变该指标可因果降低死亡率”'],
    svg: null
  },
  {
    id: 'bayes_ridgeline',
    num: 14,
    title: '贝叶斯三先验后验山脊对比图与 MCMC 诊断图',
    chapterId: 'ch35',
    placement: 'Main Figure + Supp Figure',
    legend: 'Figure 3. Posterior probability distributions of the odds ratio under neutral, skeptical, and enthusiastic priors. Shaded regions denote posterior probability of any benefit P(OR < 1.0) and clinically important benefit P(OR < 0.85).',
    mustHaves: ['主图并排叠放 Skeptical / Neutral / Enthusiastic 三条后验密度山脊', '填充阴影标出 P(OR < 1.0) 与 P(MCID) 精确百分比及 95% CrI', '附件必放：MCMC 多链迹线图、R̂ < 1.01、Bulk/Tail ESS 及 PPC 后验预测检验图'],
    redFlags: ['仅用单一平坦先验且无 MCMC 收敛与 PPC 证明'],
    svg: null
  },
  {
    id: 'jmbayes_dynamic',
    num: 15,
    title: 'JMbayes2 纵向-生存个体动态预测刷新图',
    chapterId: 'ch31',
    placement: 'Main Figure (动态预测模型亮点主图)',
    legend: 'Figure 4. Dynamic individualized survival prediction for a representative ICU patient updated sequentially from Day 1 to Day 5 using Bayesian joint modeling (JMbayes2).',
    mustHaves: ['左半屏：截至界标时刻 t 的真实连续监测散点 + 平滑去噪生理轨迹', '右半屏：垂直界标线右侧的实时动态生存/竞争风险概率曲线 + 95% 可信带', '配套展示不同界标点 t 的时依 tvAUC(t, Δt) 与动态 Brier Score 对比图'],
    redFlags: ['未清晰标注界标时刻 t 与预测视窗 Δt，或评估时泄露了 t 之后的未来化验值'],
    svg: null
  }
];
