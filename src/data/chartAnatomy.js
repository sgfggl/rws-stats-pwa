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
    svg: `<svg viewBox="0 0 640 210" class="anatomy-svg">
      <rect width="640" height="210" fill="#ffffff" rx="8"/>
      <rect x="195" y="14" width="250" height="34" rx="6" fill="#0d5c63"/><text x="320" y="36" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">初筛脓毒症合并 AKI 住院记录 (N = 7,250)</text>
      <line x1="320" y1="48" x2="320" y2="128" stroke="#334155" stroke-width="1.8"/>
      <line x1="320" y1="86" x2="402" y2="86" stroke="#be123c" stroke-width="1.8"/>
      <rect x="402" y="54" width="224" height="66" rx="6" fill="#ffe4e6" stroke="#be123c"/>
      <text x="412" y="72" font-size="10.5" font-weight="700" fill="#be123c">排除 (n = 2,450，精确互斥)：</text>
      <text x="412" y="87" font-size="9.5" fill="#334155">• 重复入 ICU 记录 (n = 1,120)</text>
      <text x="412" y="100" font-size="9.5" fill="#334155">• 年龄 &lt; 18 岁或妊娠 (n = 310)</text>
      <text x="412" y="113" font-size="9.5" fill="#334155">• ICU 停留 &lt; 24h 或缺结局 (n = 1,020)</text>
      <rect x="200" y="128" width="240" height="30" rx="6" fill="#e6f4f4" stroke="#0d5c63"/><text x="320" y="148" font-size="11.5" font-weight="700" fill="#0d5c63" text-anchor="middle">最终纳入分析队列 (N = 4,800)</text>
      <path d="M260,158 V170 H170 V176 M380,158 V170 H470 V176" fill="none" stroke="#334155" stroke-width="1.5"/>
      <rect x="75" y="176" width="190" height="24" rx="5" fill="#0d5c63"/><text x="170" y="192" font-size="10.5" fill="#fff" text-anchor="middle">Early Target (n = 2,400)</text>
      <rect x="375" y="176" width="190" height="24" rx="5" fill="#475569"/><text x="470" y="192" font-size="10.5" fill="#fff" text-anchor="middle">Usual Care (n = 2,400)</text>
    </svg>`,
    hotspots: [
      { x: 50, y: 15, label: '1. 初筛总人群', desc: '明确写出数据库版本与初始检索总记录数，作为减法起点。' },
      { x: 80, y: 41, label: '2. 逐条精确排除项', desc: '每条排除原因单独列明人数且相加等于总排除数（1120+310+1020=2450）。' },
      { x: 50, y: 69, label: '3. 闭合分组人数', desc: '最终入组 4800 = 2400 + 2400，数学加减 100% 闭合无出入。' }
    ]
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
    svg: `<svg viewBox="0 0 640 215" class="anatomy-svg">
      <rect width="640" height="215" fill="#ffffff" rx="8"/>
      <line x1="16" y1="22" x2="624" y2="22" stroke="#0f172a" stroke-width="2"/>
      <g font-size="11" font-weight="700" fill="#0f172a">
        <text x="20" y="40">Baseline Variable</text><text x="210" y="40">Usual Care</text><text x="305" y="40">Early Target</text>
        <text x="405" y="40" fill="#d97706">Before SMD</text><text x="495" y="40" fill="#0d5c63">IPTW SMD</text><text x="572" y="40">Missing</text>
      </g>
      <line x1="16" y1="48" x2="624" y2="48" stroke="#0f172a" stroke-width="1.2"/>
      <g font-size="11" fill="#334155">
        <text x="20" y="72" font-weight="600">Age (yr), Mean ± SD</text><text x="210" y="72">63.9 ± 13.6</text><text x="305" y="72">64.5 ± 14.0</text><text x="418" y="72">0.043</text><text x="505" y="72" fill="#0d5c63" font-weight="700">0.004</text><text x="578" y="72">0.0%</text>
        <text x="20" y="100" font-weight="600">Male, n (%)</text><text x="210" y="100">1,380 (57.5)</text><text x="305" y="100">1,404 (58.5)</text><text x="418" y="100">0.020</text><text x="505" y="100" fill="#0d5c63" font-weight="700">0.002</text><text x="578" y="100">0.0%</text>
        <text x="20" y="128" font-weight="600">SOFA, Median [IQR]</text><text x="210" y="128">7 [5–10]</text><text x="305" y="128">9 [7–12]</text><text x="418" y="128" fill="#be123c" font-weight="700">0.420*</text><text x="505" y="128" fill="#0d5c63" font-weight="700">0.018</text><text x="578" y="128">0.4%</text>
        <text x="20" y="156" font-weight="600">Lactate, Median [IQR]</text><text x="210" y="156">3.1 [1.9–5.2]</text><text x="305" y="156">3.8 [2.4–6.4]</text><text x="418" y="156" fill="#be123c" font-weight="700">0.285*</text><text x="505" y="156" fill="#0d5c63" font-weight="700">0.012</text><text x="578" y="156">6.2%</text>
      </g>
      <line x1="16" y1="172" x2="624" y2="172" stroke="#0f172a" stroke-width="2"/>
      <text x="20" y="194" font-size="10" fill="#64748b">Footnote: Values are mean ± SD, median [IQR], or n (%). |SMD| &lt; 0.10 indicates adequate covariate balance after IPTW.</text>
    </svg>`,
    hotspots: [
      { x: 22, y: 58, label: '1. 正态与偏态分明', desc: '年龄报 Mean±SD，偏态 SOFA 与乳酸报 Median [IQR]，绝不混用。' },
      { x: 81, y: 60, label: '2. 双联 SMD 列', desc: '直观对比加权前（0.420 失衡）与加权后（0.018 均衡），替代易被样本量误导的 P 值。' },
      { x: 92, y: 72, label: '3. 缺失率透明披露', desc: '明确列出各变量缺失比例，并在表注注明 MICE 多重插补策略。' }
    ]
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
    svg: `<svg viewBox="0 0 640 205" class="anatomy-svg">
      <rect width="640" height="205" fill="#ffffff" rx="8"/>
      <line x1="14" y1="20" x2="626" y2="20" stroke="#0f172a" stroke-width="2"/>
      <g font-size="10.5" font-weight="700" fill="#0f172a">
        <text x="18" y="38">Exposure</text><text x="145" y="38">Events/N (%)</text><text x="255" y="38">Crude Model</text>
        <text x="368" y="38">Model 1 (+Demo)</text><text x="492" y="38" fill="#0d5c63">Model 3 (Full Adj.)</text>
      </g>
      <line x1="14" y1="46" x2="626" y2="46" stroke="#0f172a" stroke-width="1.2"/>
      <g font-size="10.5" fill="#334155">
        <text x="18" y="70" font-weight="600">Usual Care</text><text x="145" y="70">648/2400 (27.0)</text><text x="255" y="70">1.00 (Ref)</text><text x="368" y="70">1.00 (Ref)</text><text x="492" y="70">1.00 (Ref)</text>
        <text x="18" y="96" font-weight="700" fill="#0d5c63">Early Target (RR)</text><text x="145" y="96">504/2400 (21.0)</text><text x="255" y="96">0.78 (0.70–0.86)</text><text x="368" y="96">0.79 (0.71–0.88)</text><text x="492" y="96" font-weight="700" fill="#0d5c63">0.79 (0.71–0.88)*</text>
        <text x="18" y="128" font-weight="600">Lactate Q1 → Q4</text><text x="145" y="128">12.4% → 41.2%</text><text x="255" y="128">P trend &lt; 0.001</text><text x="368" y="128">P trend &lt; 0.001</text><text x="492" y="128" font-weight="700" fill="#d97706">P for trend &lt; 0.001</text>
      </g>
      <line x1="14" y1="150" x2="626" y2="150" stroke="#0f172a" stroke-width="2"/>
      <text x="18" y="172" font-size="10" fill="#64748b">Model 1 adjusted for age and sex; Model 3 additionally adjusted for CKD, SOFA, baseline lactate, and ICU center.</text>
      <text x="18" y="188" font-size="10" fill="#0d5c63">*Modified Poisson regression with robust variance used due to high outcome incidence (24.0%).</text>
    </svg>`,
    hotspots: [
      { x: 84, y: 46, label: '1. 层级递进防黑箱', desc: '从 Crude → Model 1 → Model 3 逐层展示混杂控制后的稳健收敛轨迹。' },
      { x: 84, y: 63, label: '2. P for trend 趋势检验', desc: '连续暴露切分四分位时，以各组中位数入模算 P for trend。' }
    ]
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
    svg: `<svg viewBox="0 0 640 205" class="anatomy-svg">
      <rect width="640" height="205" fill="#ffffff" rx="8"/>
      <line x1="56" y1="104" x2="590" y2="104" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Treated (top) -->
      <path d="M80,104 C160,100 250,28 365,30 C455,32 510,88 570,104 Z" fill="rgba(13,92,99,0.28)" stroke="#0d5c63" stroke-width="2.2"/>
      <path d="M120,104 C200,98 280,44 355,46 C430,48 480,92 525,104 Z" fill="rgba(13,92,99,0.45)"/>
      <!-- Control (bottom mirror) -->
      <path d="M70,104 C135,112 205,178 305,176 C415,174 480,118 545,104 Z" fill="rgba(217,119,6,0.25)" stroke="#d97706" stroke-width="2.2"/>
      <path d="M120,104 C200,110 280,164 355,162 C430,160 480,116 525,104 Z" fill="rgba(217,119,6,0.42)"/>
      <text x="580" y="42" font-size="11" fill="#0d5c63" text-anchor="end" font-weight="700">干预组 PS 分布（深色 = 匹配/重叠区）</text>
      <text x="580" y="172" font-size="11" fill="#b45309" text-anchor="end" font-weight="700">对照组 PS 镜像分布（共同支撑域充分 ✓）</text>
      <text x="320" y="196" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">Propensity Score (0.0 → 1.0)</text>
    </svg>`,
    hotspots: [
      { x: 52, y: 50, label: '共同支撑域 (Common Support)', desc: '上下两组深色阴影大面积重合，证明满足 Positivity 阳性假定，匹配与加权可信。' }
    ]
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
    svg: `<svg viewBox="0 0 640 195" class="anatomy-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <text x="320" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Hierarchical Win Ratio = 1.28 (95% CI 1.15–1.42, P &lt; 0.001)</text>
      <g font-size="11" fill="#334155">
        <text x="16" y="60" font-weight="700">1. 28天死亡</text>
        <rect x="128" y="44" width="146" height="22" fill="#0d5c63"/><text x="201" y="59" fill="#fff" text-anchor="middle" font-size="10.5">胜 22.4%</text>
        <rect x="274" y="44" width="110" height="22" fill="#d97706"/><text x="329" y="59" fill="#fff" text-anchor="middle" font-size="10.5">负 16.8%</text>
        <rect x="384" y="44" width="230" height="22" fill="#e2e8f0"/><text x="499" y="59" fill="#475569" text-anchor="middle" font-size="10">平局 60.8% → 下一层</text>
        <text x="16" y="100" font-weight="700">2. 持续 RRT</text>
        <rect x="128" y="84" width="116" height="22" fill="#0d5c63"/><text x="186" y="99" fill="#fff" text-anchor="middle" font-size="10.5">胜 17.5%</text>
        <rect x="244" y="84" width="90" height="22" fill="#d97706"/><text x="289" y="99" fill="#fff" text-anchor="middle" font-size="10.5">负 13.8%</text>
        <rect x="334" y="84" width="150" height="22" fill="#e2e8f0"/><text x="409" y="99" fill="#475569" text-anchor="middle" font-size="10">平局 29.5% → 第3层</text>
        <text x="16" y="140" font-weight="700">3. ICU 时长</text>
        <rect x="128" y="124" width="94" height="22" fill="#0d5c63"/><text x="175" y="139" fill="#fff" text-anchor="middle" font-size="10.5">胜 14.1%</text>
        <rect x="222" y="124" width="76" height="22" fill="#d97706"/><text x="260" y="139" fill="#fff" text-anchor="middle" font-size="10.5">负 11.6%</text>
        <rect x="298" y="124" width="40" height="22" fill="#e2e8f0"/><text x="318" y="139" fill="#475569" text-anchor="middle" font-size="9.5">3.8%</text>
      </g>
      <text x="320" y="176" font-size="11.5" font-weight="700" fill="#0d5c63" text-anchor="middle">总胜 54.0% vs 总负 42.2% ｜ Net Benefit = +11.8% ｜ WR = 1.28</text>
    </svg>`,
    hotspots: [
      { x: 31, y: 28, label: '1. 最高优先级（死亡）', desc: '先比死亡率：硬终点一票定胜负，且清晰展示死亡层面的净胜贡献。' },
      { x: 50, y: 88, label: '2. 汇总 WR 与净获益', desc: '必须同时报告总 Win Ratio 与 Net Benefit (+11.8%)。' }
    ]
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
    svg: `<svg viewBox="0 0 640 195" class="anatomy-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <text x="165" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. 反事实因果中介路径图 (Bootstrap 1000)</text>
      <rect x="18" y="110" width="96" height="30" rx="6" fill="#0d5c63"/><text x="66" y="129" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">早期干预(t1)</text>
      <rect x="118" y="40" width="104" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="170" y="59" font-size="10.5" fill="#b45309" text-anchor="middle" font-weight="700">IL-6 降幅(t2)</text>
      <rect x="224" y="110" width="96" height="30" rx="6" fill="#be123c"/><text x="272" y="129" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">28天死亡(t3)</text>
      <path d="M66,110 L132,70" stroke="#0d5c63" stroke-width="2"/><path d="M208,70 L272,110" stroke="#d97706" stroke-width="2"/>
      <path d="M114,125 L224,125" stroke="#334155" stroke-width="2"/>
      <text x="170" y="98" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle">NIE 间接效应: 34.2%</text>
      <text x="170" y="152" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">NDE 直接效应: 65.8%</text>
      <text x="485" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. 审稿必查：未测量混杂 ρ 敏感性曲线</text>
      <line x1="365" y1="102" x2="605" y2="102" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="485" y1="36" x2="485" y2="164" stroke="#cbd5e1"/>
      <path d="M380,48 Q485,116 595,152" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
      <circle cx="445" cy="102" r="5" fill="#be123c"/>
      <text x="445" y="88" font-size="10" fill="#be123c" font-weight="700" text-anchor="middle">归零临界 ρ = -0.28</text>
      <text x="485" y="182" font-size="10" fill="#475569" text-anchor="middle">残差相关系数 ρ (-0.8 → +0.8)</text>
    </svg>`,
    hotspots: [
      { x: 26, y: 28, label: '1. 严格时间先后 t1→t2→t3', desc: '暴露必须早于中介、中介早于结局，否则横断面因果倒置。' },
      { x: 70, y: 52, label: '2. 误差相关 ρ 归零临界点', desc: '定量证明需要多强的中介-结局未测量混杂才能把间接效应拉回 0。' }
    ]
  },
  {
    id: 'shap_suite',
    num: 13,
    title: 'SHAP 可解释性经典四联组图 (含蜂群图 Beeswarm)',
    chapterId: 'ch34',
    placement: 'Main Figure (机器学习预测模型必放主图)',
    legend: 'Figure 3. SHAP interpretability plots: (A) beeswarm summary plot showing feature value direction (blue=low, crimson=high) and impact on mortality prediction, and (B) dependence plot highlighting the lactate risk inflection threshold where SHAP crosses zero.',
    mustHaves: ['A: 全局平均 |SHAP| 重要性排序', 'B: 经典 SHAP 蜂群图（蓝→红渐变色阶标明特征值高低，横轴为 SHAP 正负推力）', 'C: 关键连续指标 SHAP 依赖图（标出 SHAP = 0 风险陡增临床阈值）', 'D: 典型高危与低危单例患者个体瀑布图（含 E[f(x)] 与 f(x)）'],
    redFlags: ['把 SHAP 特征正负贡献误解读为“改变该特征可因果降低死亡率”', '蜂群图漏掉右侧 High/Low 颜色渐变标尺'],
    svg: `<svg viewBox="0 0 640 235" class="anatomy-svg">
      <defs>
        <linearGradient id="shapGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#2563eb"/><stop offset="50%" stop-color="#9333ea"/><stop offset="100%" stop-color="#e11d48"/>
        </linearGradient>
      </defs>
      <rect width="640" height="235" fill="#ffffff" rx="8"/>
      <!-- Panel A: Classic SHAP Beeswarm Summary Plot -->
      <text x="175" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. 经典 SHAP 蜂群图 (Beeswarm Summary)</text>
      <line x1="185" y1="32" x2="185" y2="195" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/>
      <line x1="90" y1="195" x2="310" y2="195" stroke="#334155"/>
      <g font-size="10.5" fill="#334155" text-anchor="end" font-weight="600">
        <text x="84" y="56">Peak Lactate</text><text x="84" y="92">SOFA Score</text><text x="84" y="128">Age (yr)</text><text x="84" y="164">Albumin</text>
      </g>
      <!-- Beeswarm dots: Row 1 Lactate (low=blue left, high=red right) -->
      <g>
        <circle cx="132" cy="52" r="3.2" fill="#2563eb"/><circle cx="145" cy="56" r="3.2" fill="#2563eb"/><circle cx="158" cy="50" r="3.2" fill="#3b82f6"/>
        <circle cx="170" cy="55" r="3.2" fill="#6366f1"/><circle cx="195" cy="53" r="3.2" fill="#9333ea"/><circle cx="218" cy="49" r="3.2" fill="#c026d3"/>
        <circle cx="240" cy="56" r="3.2" fill="#db2777"/><circle cx="262" cy="51" r="3.2" fill="#e11d48"/><circle cx="285" cy="54" r="3.2" fill="#be123c"/>
        <circle cx="298" cy="52" r="3.2" fill="#be123c"/>
        <!-- Row 2 SOFA -->
        <circle cx="138" cy="88" r="3.2" fill="#2563eb"/><circle cx="152" cy="92" r="3.2" fill="#3b82f6"/><circle cx="168" cy="87" r="3.2" fill="#6366f1"/>
        <circle cx="204" cy="91" r="3.2" fill="#9333ea"/><circle cx="228" cy="88" r="3.2" fill="#db2777"/><circle cx="252" cy="92" r="3.2" fill="#e11d48"/><circle cx="274" cy="89" r="3.2" fill="#be123c"/>
        <!-- Row 3 Age -->
        <circle cx="150" cy="124" r="3.2" fill="#2563eb"/><circle cx="166" cy="128" r="3.2" fill="#6366f1"/><circle cx="196" cy="125" r="3.2" fill="#9333ea"/>
        <circle cx="218" cy="127" r="3.2" fill="#db2777"/><circle cx="242" cy="124" r="3.2" fill="#e11d48"/>
        <!-- Row 4 Albumin (protective: high=red on LEFT, low=blue on RIGHT!) -->
        <circle cx="128" cy="160" r="3.2" fill="#be123c"/><circle cx="146" cy="164" r="3.2" fill="#e11d48"/><circle cx="164" cy="159" r="3.2" fill="#db2777"/>
        <circle cx="202" cy="162" r="3.2" fill="#6366f1"/><circle cx="226" cy="160" r="3.2" fill="#3b82f6"/><circle cx="248" cy="164" r="3.2" fill="#2563eb"/>
      </g>
      <!-- Colorbar -->
      <rect x="318" y="42" width="8" height="136" rx="4" fill="url(#shapGrad)"/>
      <text x="330" y="50" font-size="9" fill="#be123c" font-weight="700">High</text>
      <text x="330" y="176" font-size="9" fill="#2563eb" font-weight="700">Low</text>
      <text x="195" y="214" font-size="10" fill="#475569" text-anchor="middle">SHAP value (← 降低风险 ｜ 推高死亡风险 →)</text>

      <!-- Panel B: SHAP Dependence Plot -->
      <text x="498" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. SHAP 依赖图 (找风险翻转阈值!)</text>
      <line x1="382" y1="34" x2="382" y2="195" stroke="#334155"/><line x1="382" y1="195" x2="615" y2="195" stroke="#334155"/>
      <line x1="382" y1="128" x2="615" y2="128" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <line x1="468" y1="34" x2="468" y2="195" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
      <path d="M392,162 Q435,152 468,128 Q525,84 602,48" fill="none" stroke="#be123c" stroke-width="2.4"/>
      <g fill="#0d5c63" opacity="0.65">
        <circle cx="402" cy="160" r="3"/><circle cx="425" cy="154" r="3"/><circle cx="448" cy="142" r="3"/><circle cx="468" cy="128" r="4" fill="#d97706"/>
        <circle cx="496" cy="105" r="3" fill="#be123c"/><circle cx="535" cy="78" r="3" fill="#be123c"/><circle cx="578" cy="56" r="3" fill="#be123c"/>
      </g>
      <text x="474" y="48" font-size="9.5" fill="#b45309" font-weight="700">SHAP=0 拐点: 乳酸 ≈ 3.8 mmol/L</text>
      <text x="498" y="214" font-size="10" fill="#475569" text-anchor="middle">Peak Serum Lactate (mmol/L)</text>
    </svg>`,
    hotspots: [
      { x: 42, y: 23, label: '1. 蜂群图色阶与方向', desc: '红色高乳酸全堆在右侧（强烈推高死亡），而底部白蛋白红色高值在左侧（保护作用），一目了然！' },
      { x: 51, y: 45, label: '2. High/Low 渐变色条', desc: '蜂群图必备标尺：明确告诉读者蓝点代表特征低值、红点代表特征高值。' },
      { x: 74, y: 54, label: '3. SHAP = 0 临床拐点', desc: '依赖图精准标出 SHAP 跨过 0 的临界点（如血乳酸 ≈ 3.8 mmol/L），直接转化床旁预警线！' }
    ]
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
    svg: `<svg viewBox="0 0 640 195" class="anatomy-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <line x1="410" y1="18" x2="410" y2="170" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="335" y1="18" x2="335" y2="170" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="415" y="30" font-size="10" font-weight="700" fill="#0f172a">OR = 1.0</text>
      <text x="330" y="30" font-size="10" font-weight="700" fill="#d97706" text-anchor="end">MCID 0.85</text>
      <path d="M180,70 C250,70 295,30 335,30 C375,30 420,70 480,70 Z" fill="rgba(71,85,105,0.28)" stroke="#475569" stroke-width="2"/>
      <text x="20" y="66" font-size="11" font-weight="700" fill="#475569">怀疑性先验</text><text x="498" y="66" font-size="10.5" fill="#475569">P(OR&lt;1) = 94.1%</text>
      <path d="M150,118 C220,118 265,76 308,76 C350,76 395,118 455,118 Z" fill="rgba(13,92,99,0.28)" stroke="#0d5c63" stroke-width="2.2"/>
      <text x="20" y="114" font-size="11" font-weight="700" fill="#0d5c63">中立弱先验 ✓</text><text x="498" y="114" font-size="10.5" fill="#0d5c63" font-weight="700">P(OR&lt;1) = 97.8%</text>
      <path d="M135,164 C205,164 250,122 292,122 C335,122 380,164 438,164 Z" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="2"/>
      <text x="20" y="160" font-size="11" font-weight="700" fill="#b45309">乐观信息先验</text><text x="498" y="160" font-size="10.5" fill="#b45309">P(OR&lt;1) = 99.2%</text>
    </svg>`,
    hotspots: [
      { x: 48, y: 55, label: '1. 三先验稳健对比', desc: '怀疑性、中立与乐观三先验并排展示，杜绝审稿人质疑先验主观性。' },
      { x: 64, y: 18, label: '2. 临床获益概率线', desc: 'OR=1.0 与 MCID 0.85 左侧阴影面积直接对应获益后验概率百分比。' }
    ]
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
    svg: `<svg viewBox="0 0 640 195" class="anatomy-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <line x1="318" y1="22" x2="318" y2="162" stroke="#be123c" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="318" y="16" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">界标时刻 t = Day 4</text>
      <line x1="48" y1="154" x2="318" y2="154" stroke="#334155"/>
      <path d="M68,114 Q190,104 314,56" fill="none" stroke="#d97706" stroke-width="2.6"/>
      <g fill="#be123c"><circle cx="74" cy="118" r="4"/><circle cx="154" cy="110" r="4"/><circle cx="234" cy="88" r="4"/><circle cx="312" cy="58" r="4.5"/></g>
      <text x="180" y="42" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">左侧：连续乳酸轨迹与上升斜率</text>
      <line x1="318" y1="154" x2="600" y2="154" stroke="#334155"/>
      <path d="M318,44 Q440,68 585,112 L585,146 Q440,104 318,44 Z" fill="rgba(190,18,60,0.16)"/>
      <path d="M318,44 Q440,86 585,129" fill="none" stroke="#be123c" stroke-width="2.8"/>
      <text x="462" y="42" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">右侧：实时刷新未来生存概率 (95% CrI)</text>
      <text x="320" y="180" font-size="10.5" fill="#475569" text-anchor="middle">左侧新化验点每日更新 → 右侧个体化预测带实时刷新！</text>
    </svg>`,
    hotspots: [
      { x: 50, y: 45, label: '1. 界标分割线 t', desc: '明确分隔“已观测历史轨迹”与“未来预测视窗 Δt”，严防未来信息泄露。' },
      { x: 76, y: 52, label: '2. 动态 95% 可信带', desc: '预测曲线与阴影带随每日新化验斜率变化实时刷新，展示个体不确定度。' }
    ]
  }
];
