// 第 1–20 章专属正文内嵌 SVG 教学/发表示范图 + 规范临床三线例表 + Results 逐字带读
export const VISUALS_1_20 = {
  ch1: {
    figTitle: '例图 1：对称正态分布（年龄）vs 右偏态分布（血乳酸）中“均数被极值拉偏”直观对比',
    svg: `<svg viewBox="0 0 640 200" class="inline-fig-svg">
      <rect width="640" height="200" fill="#ffffff" rx="8"/>
      <text x="155" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. 对称正态分布（年龄：均数 ≈ 中位数）</text>
      <path d="M30,165 C75,165 105,40 155,40 C205,40 235,165 280,165" fill="rgba(13,92,99,0.16)" stroke="#0d5c63" stroke-width="2.5"/>
      <line x1="155" y1="36" x2="155" y2="165" stroke="#0d5c63" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="155" y="184" font-size="10.5" fill="#0d5c63" text-anchor="middle" font-weight="700">Mean 64.2 ≈ Median 64.0</text>
      <text x="480" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 严重右偏分布（血乳酸：均数被极值拉右！）</text>
      <path d="M335,165 C355,160 368,38 395,42 C430,48 475,148 610,163" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="2.5"/>
      <line x1="406" y1="45" x2="406" y2="165" stroke="#0d5c63" stroke-width="2"/>
      <line x1="446" y1="86" x2="446" y2="165" stroke="#be123c" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="398" y="184" font-size="10.5" fill="#0d5c63" text-anchor="end" font-weight="700">Median 3.4 ✓</text>
      <text x="452" y="184" font-size="10.5" fill="#be123c" font-weight="700">Mean 4.8 (被极值拉偏!)</text>
    </svg>`,
    tableTitle: '例表 1：五大临床变量类型与顶刊规范描述/图表匹配总表',
    headers: ['变量类型', 'ICU 主线实例', '集中 + 离散规范描述', '推荐核心图表'],
    rows: [
      ['连续（近似正态）', '年龄、平均动脉压 MAP', 'Mean ± SD（如 64.2 ± 13.8）', '直方图 / 云雨图 / 箱线散点图'],
      ['连续（明显偏态）', '血乳酸、IL-6、住院天数', 'Median [IQR]（如 3.4 [2.1–5.8]）', '小提琴散点图 / 对数轴箱线图'],
      ['二分类变量', '28 天全因死亡（0/1）', 'n / N (%)（如 1152/4800, 24.0%）', '簇状百分比柱状图 / 森林图'],
      ['有序等级变量', 'KDIGO AKI 1/2/3 期', '各等级 n (%) + 趋势检验', '水平堆叠条形图（Grotta 图）'],
      ['生存时间（含删失）', '28 天生存时间 + 状态', '中位生存 / 28天生存率 + Reverse KM', 'Kaplan-Meier / CIF 曲线']
    ],
    readingGuide: '看到血乳酸 Mean=4.8、SD=4.2 时，先别急着填进 Table 1——因为右偏极值把均数大幅拉右，必须改报 Median 3.4 (IQR, 2.1–5.8) mmol/L。'
  },
  ch2: {
    figTitle: '例图 2：标准正态曲线（68.3% / 95% / 99% 面积法则）与 Q-Q 图正态 vs 右偏形态对照',
    svg: `<svg viewBox="0 0 640 205" class="inline-fig-svg">
      <rect width="640" height="205" fill="#ffffff" rx="8"/>
      <text x="195" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. 标准正态分布 Z 面积法则</text>
      <path d="M25,160 C85,160 120,38 195,38 C270,38 305,160 365,160" fill="rgba(13,92,99,0.12)" stroke="#0d5c63" stroke-width="2.4"/>
      <path d="M98,160 L98,108 C128,55 158,38 195,38 C232,38 262,55 292,108 L292,160 Z" fill="rgba(13,92,99,0.22)"/>
      <line x1="195" y1="36" x2="195" y2="160" stroke="#0f172a" stroke-dasharray="3 3"/>
      <line x1="98" y1="108" x2="98" y2="160" stroke="#d97706" stroke-width="1.6"/>
      <line x1="292" y1="108" x2="292" y2="160" stroke="#d97706" stroke-width="1.6"/>
      <text x="195" y="102" font-size="11.5" font-weight="700" fill="#0d5c63" text-anchor="middle">95% 区域 (±1.96σ)</text>
      <text x="98" y="176" font-size="10" fill="#d97706" text-anchor="middle">-1.96</text>
      <text x="195" y="176" font-size="10" fill="#0f172a" text-anchor="middle">Z = 0 (μ)</text>
      <text x="292" y="176" font-size="10" fill="#d97706" text-anchor="middle">+1.96</text>
      <text x="515" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. Q-Q 图：正态(直) vs 右偏(上翘)</text>
      <line x1="415" y1="160" x2="610" y2="160" stroke="#334155"/><line x1="415" y1="36" x2="415" y2="160" stroke="#334155"/>
      <line x1="422" y1="154" x2="600" y2="42" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <path d="M425,152 L460,130 L500,104 L545,76 L595,45" fill="none" stroke="#0d5c63" stroke-width="2.4"/>
      <path d="M425,142 Q515,138 595,40" fill="none" stroke="#be123c" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="515" y="180" font-size="10" fill="#0d5c63" text-anchor="middle">青实线: 年龄正态 ✓  |  红虚线: 乳酸右偏 ✗</text>
    </svg>`,
    tableTitle: '例表 2：大样本队列（N=4,800）正态性综合判定与 95% 参考范围制定示范表',
    headers: ['临床指标', '偏度 Skewness', 'Shapiro-Wilk P (N=4800)', 'Q-Q 图形态', '最终判定 & 95% 参考范围方法'],
    rows: [
      ['年龄 (岁)', '-0.18', '< 0.001（大样本过敏感！）', '紧贴 45° 直线', '近似正态 → Mean ± 1.96 SD'],
      ['血红蛋白 (g/L)', '-0.24', '0.002', '基本贴合直线', '近似正态 → Mean ± 1.96 SD'],
      ['血乳酸峰值 (mmol/L)', '+2.85', '< 0.001', '显著向上弯曲 U 形', '严重右偏 → 百分位数 P2.5–P97.5 (单侧 P95)'],
      ['log₂(血乳酸)', '+0.21', '0.084', '转为贴合直线', '服从对数正态 → 建模可取 log₂ 转换']
    ],
    readingGuide: '看到大样本下年龄 Shapiro-Wilk P<0.001 千万别慌：偏度仅 -0.18 且 Q-Q 图几乎贴合直线，在临床统计中完全按近似正态处理。'
  },
  ch3: {
    figTitle: '例图 3：个体分布（宽 SD）vs 样本均数抽样分布（窄 SE）& 95% CI 覆盖真值直觉图',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <text x="165" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. 个体分布(SD=13.8) vs 均数分布(SE=0.8)</text>
      <path d="M22,160 C65,160 105,92 165,92 C225,92 265,160 308,160" fill="rgba(148,163,184,0.28)" stroke="#64748b" stroke-width="2"/>
      <path d="M128,160 C145,160 152,36 165,36 C178,36 185,160 202,160" fill="rgba(13,92,99,0.25)" stroke="#0d5c63" stroke-width="2.5"/>
      <text x="72" y="114" font-size="10" fill="#475569">个体分布 (SD大)</text>
      <text x="235" y="60" font-size="10" fill="#0d5c63" font-weight="700">均数抽样分布 (SE极窄)</text>
      <text x="485" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 多次抽样 95% CI 捕捉总体真值 μ</text>
      <line x1="485" y1="32" x2="485" y2="170" stroke="#0d5c63" stroke-width="1.8" stroke-dasharray="4 3"/>
      <g stroke="#334155" stroke-width="2">
        <line x1="445" y1="50" x2="515" y2="50"/><circle cx="480" cy="50" r="3" fill="#0d5c63"/>
        <line x1="462" y1="74" x2="532" y2="74"/><circle cx="497" cy="74" r="3" fill="#0d5c63"/>
        <line x1="430" y1="98" x2="500" y2="98"/><circle cx="465" cy="98" r="3" fill="#0d5c63"/>
        <line x1="502" y1="122" x2="572" y2="122" stroke="#be123c"/><circle cx="537" cy="122" r="3" fill="#be123c"/>
        <line x1="454" y1="146" x2="524" y2="146"/><circle cx="489" cy="146" r="3" fill="#0d5c63"/>
      </g>
      <text x="580" y="126" font-size="10" fill="#be123c" font-weight="700">5%漏捕</text>
      <text x="485" y="184" font-size="10" fill="#0d5c63" text-anchor="middle" font-weight="700">真实总体均数 μ</text>
    </svg>`,
    tableTitle: '例表 3：SD（标准差）与 SE（标准误）临床论文规范使用对照表',
    headers: ['场景', '正确指标', '示范写法', '常见退稿错误写法'],
    rows: [
      ['Table 1 描述人群年龄分布', 'SD（个体变异）', '64.2 ± 13.8 岁', '64.2 ± 0.2 岁（误用 SE 显假整齐！）'],
      ['汇报均数差估计精度', '95% CI（由 SE 计算）', 'MD = 5.4 (95% CI, 4.1–6.7)', '只写 MD = 5.4，不给 95% CI'],
      ['柱状/折线图画误差棒', '须注明 SD 或 95% CI', 'Bars indicate mean ± 95% CI', '画误差棒但图注只字未提是 SD 还是 SE']
    ],
    readingGuide: '看到审稿人批注“Please replace SE with SD in Table 1”就瞬间懂了：Table 1 要展现患者群体有多多样化，必须报 SD！'
  },
  ch4: {
    figTitle: '例图 4：假设检验 H₀ 与 H₁ 双分布下的 I 类错误 (α)、II 类错误 (β) 与把握度 (Power = 1-β)',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <line x1="30" y1="162" x2="610" y2="162" stroke="#334155" stroke-width="1.3"/>
      <path d="M40,162 C110,162 155,34 225,34 C295,34 340,162 410,162" fill="rgba(148,163,184,0.18)" stroke="#475569" stroke-width="2.2"/>
      <path d="M210,162 C280,162 325,34 395,34 C465,34 510,162 580,162" fill="rgba(13,92,99,0.18)" stroke="#0d5c63" stroke-width="2.4"/>
      <line x1="322" y1="24" x2="322" y2="162" stroke="#be123c" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="225" y="26" font-size="11.5" font-weight="700" fill="#475569" text-anchor="middle">H₀（无疗效分布）</text>
      <text x="395" y="26" font-size="11.5" font-weight="700" fill="#0d5c63" text-anchor="middle">H₁（真疗效分布）</text>
      <text x="322" y="178" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">拒绝临界线 (α=0.05)</text>
      <text x="292" y="138" font-size="11" font-weight="700" fill="#d97706" text-anchor="end">β (假阴性)</text>
      <text x="348" y="148" font-size="11" font-weight="700" fill="#be123c">α (假阳性)</text>
      <text x="415" y="96" font-size="12" font-weight="700" fill="#0d5c63" text-anchor="middle">Power = 1 - β (抓出真疗效!)</text>
    </svg>`,
    tableTitle: '例表 4：假设检验真值 × 统计决策 2×2 矩阵与多重比较校正实例',
    headers: ['真实客观情况', '统计结论：拒绝 H₀ (P < 0.05)', '统计结论：不拒绝 H₀ (P ≥ 0.05)'],
    rows: [
      ['H₀ 为真（药物其实无效）', '🚨 I 类错误（假阳性，概率 α = 0.05）', '✅ 正确接受无差异（概率 1 - α = 95%）'],
      ['H₁ 为真（药物确实有效）', '✅ 正确发现疗效（把握度 Power = 1 - β ≥ 80%）', '⚠️ II 类错误（假阴性漏诊，概率 β ≤ 20%）']
    ],
    readingGuide: '把拒绝临界线往右移能压低假阳性 α，但必然把左侧黄色假阴性 β 挤大——唯独扩大样本量让两座钟形山峰变瘦分开，才能同时压缩 α 和 β！'
  },
  ch5: {
    figTitle: '例图 5：独立样本 Welch t 检验（两组分布）vs 配对 t 检验（患者治疗前后连线去噪）',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. 两独立组 Welch t (第 3 天 MAP)</text>
      <rect x="70" y="72" width="54" height="58" rx="4" fill="rgba(71,85,105,0.22)" stroke="#475569" stroke-width="2"/>
      <line x1="70" y1="102" x2="124" y2="102" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="180" y="48" width="54" height="52" rx="4" fill="rgba(13,92,99,0.22)" stroke="#0d5c63" stroke-width="2"/>
      <line x1="180" y1="74" x2="234" y2="74" stroke="#0d5c63" stroke-width="2.5"/>
      <path d="M97,42 V34 H207 V42" fill="none" stroke="#0f172a"/>
      <text x="152" y="31" font-size="10.5" font-weight="700" fill="#0d5c63" text-anchor="middle">MD = +5.4 mmHg, P &lt; 0.001</text>
      <text x="97" y="152" font-size="10.5" text-anchor="middle" fill="#475569">常规组</text>
      <text x="207" y="152" font-size="10.5" text-anchor="middle" fill="#0d5c63">早期干预组</text>
      <text x="480" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 配对 t 检验：同患者前后连线消除个体差异</text>
      <g stroke="#0d5c63" stroke-width="1.6" opacity="0.75">
        <line x1="400" y1="138" x2="555" y2="105"/><line x1="400" y1="120" x2="555" y2="86"/>
        <line x1="400" y1="96" x2="555" y2="62"/><line x1="400" y1="148" x2="555" y2="118"/>
        <line x1="400" y1="82" x2="555" y2="54"/>
      </g>
      <g fill="#475569"><circle cx="400" cy="138" r="4"/><circle cx="400" cy="120" r="4"/><circle cx="400" cy="96" r="4"/><circle cx="400" cy="148" r="4"/><circle cx="400" cy="82" r="4"/></g>
      <g fill="#0d5c63"><circle cx="555" cy="105" r="4"/><circle cx="555" cy="86" r="4"/><circle cx="555" cy="62" r="4"/><circle cx="555" cy="118" r="4"/><circle cx="555" cy="54" r="4"/></g>
      <text x="400" y="170" font-size="10.5" text-anchor="middle" fill="#475569">Day 1 MAP</text>
      <text x="555" y="170" font-size="10.5" text-anchor="middle" fill="#0d5c63">Day 3 MAP (全员同向上升!)</text>
    </svg>`,
    tableTitle: '例表 5：两组连续变量 Welch t 检验与配对 t 检验顶刊标准汇报三线表',
    headers: ['比较指标', '对照组 / 基线', '干预组 / 治疗后', '均数差 MD (95% CI)', '检验法与精确 P 值'],
    rows: [
      ['第 3 天 MAP (mmHg)', '72.4 ± 11.2', '77.8 ± 10.4', '+5.4 (4.1 to 6.7)', 'Welch t = 8.12, P < 0.001'],
      ['同患者 Day 3 vs Day 1 MAP', '65.2 ± 9.8', '77.8 ± 10.4', '+12.6 (11.9 to 13.3)', 'Paired t = 35.4, P < 0.001']
    ],
    readingGuide: '论文 Results 标准写法：“Compared with usual care, early targeted intervention was associated with a higher Day 3 MAP (77.8 ± 10.4 vs 72.4 ± 11.2 mmHg; mean difference, 5.4 mmHg; 95% CI, 4.1–6.7; P < 0.001).”'
  },
  ch6: {
    figTitle: '例图 6：ANOVA 方差分析 F 值直觉——“组间差异远大于组内散度”才显著',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <text x="165" y="20" font-size="12" font-weight="700" fill="#0d5c63" text-anchor="middle">A. F 值很大 (组间远、组内紧 → P &lt; 0.001)</text>
      <path d="M40,155 C55,155 62,55 82,55 C102,55 109,155 124,155" fill="rgba(13,92,99,0.2)" stroke="#0d5c63" stroke-width="2"/>
      <path d="M124,155 C139,155 146,55 166,55 C186,55 193,155 208,155" fill="rgba(217,119,6,0.2)" stroke="#d97706" stroke-width="2"/>
      <path d="M208,155 C223,155 230,55 250,55 C270,55 277,155 292,155" fill="rgba(190,18,60,0.2)" stroke="#be123c" stroke-width="2"/>
      <text x="82" y="172" font-size="10" text-anchor="middle" fill="#0d5c63">AKI 1期</text>
      <text x="166" y="172" font-size="10" text-anchor="middle" fill="#d97706">AKI 2期</text>
      <text x="250" y="172" font-size="10" text-anchor="middle" fill="#be123c">AKI 3期</text>
      <text x="485" y="20" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">B. F 值很小 (组内太散全混一起 → P = 0.41)</text>
      <path d="M350,155 C395,155 415,80 465,80 C515,80 535,155 580,155" fill="rgba(13,92,99,0.12)" stroke="#0d5c63" stroke-width="2"/>
      <path d="M370,155 C415,155 435,80 485,80 C535,80 555,155 600,155" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="2"/>
      <path d="M390,155 C435,155 455,80 505,80 C555,80 575,155 620,155" fill="rgba(190,18,60,0.12)" stroke="#be123c" stroke-width="2"/>
      <text x="485" y="174" font-size="10.5" text-anchor="middle" fill="#64748b">组间均方 ≈ 组内误差，F ≈ 1.0</text>
    </svg>`,
    tableTitle: '例表 6：AKI 1/2/3 期血清白蛋白单因素 ANOVA 变异分解与 Tukey 事后两两比较表',
    headers: ['变异来源 / 事后对比', '离差平方和 SS / 均数差 MD', '自由度 df / 95% CI', 'F 值 / 校正 P 值'],
    rows: [
      ['组间变异 (AKI 分期)', 'SS = 3,420.5 (MS = 1,710.3)', 'df = 2', 'F = 48.2, P < 0.001'],
      ['组内误差 (个体变异)', 'SS = 170,182.0 (MS = 35.5)', 'df = 4,797', '—'],
      ['Tukey 事后：AKI 2期 vs 1期', 'MD = -1.8 g/L', '95% CI: -2.4 to -1.2', 'P_adj < 0.001'],
      ['Tukey 事后：AKI 3期 vs 1期', 'MD = -3.9 g/L', '95% CI: -4.6 to -3.2', 'P_adj < 0.001']
    ],
    readingGuide: '先看全局 ANOVA F = 48.2 (P < 0.001) 确认三组不全相等，再报告经 Tukey HSD 校正后的两两均数差与 95% CI。'
  },
  ch7: {
    figTitle: '例图 7：为什么秩和检验抗离群值？1 个极值拉崩 t 检验 vs 秩次排名纹丝不动',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <text x="320" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">原始血乳酸数值 (1 个 22.0 mmol/L 极端值拖垮均数) → 转为排队名次 (秩次 Rank)</text>
      <line x1="40" y1="86" x2="600" y2="86" stroke="#cbd5e1" stroke-width="2"/>
      <g fill="#0d5c63"><circle cx="90" cy="76" r="6"/><circle cx="115" cy="76" r="6"/><circle cx="145" cy="76" r="6"/><circle cx="170" cy="76" r="6"/></g>
      <g fill="#d97706"><circle cx="195" cy="96" r="6"/><circle cx="235" cy="96" r="6"/><circle cx="275" cy="96" r="6"/><circle cx="575" cy="96" r="8" stroke="#be123c" stroke-width="2"/></g>
      <text x="575" y="122" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">极端值 22.0!</text>
      <text x="135" y="56" font-size="10.5" fill="#0d5c63" font-weight="700">干预组 (Rank 1,2,3,4)</text>
      <text x="245" y="122" font-size="10.5" fill="#d97706" font-weight="700">对照组 (Rank 5,6,7,8 → 极值仅仅是第 8 名!)</text>
      <rect x="75" y="138" width="490" height="34" rx="6" fill="#f1f5f9"/>
      <text x="320" y="160" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">t 检验被极值撑爆方差误判 P = 0.28 ✗  ｜  Mann-Whitney U 稳健检出 P = 0.004 ✓</text>
    </svg>`,
    tableTitle: '例表 7：偏态血乳酸非参数检验规范三线表（含 Hodges-Lehmann 差值 95% CI）',
    headers: ['分组', '样本量 n', '血乳酸 Median [IQR] (mmol/L)', 'Hodges-Lehmann 位置差 (95% CI)', '检验统计量与 P 值'],
    rows: [
      ['常规对照组', '2,400', '3.8 [2.4–6.2]', 'Ref (0.0)', 'Mann-Whitney U'],
      ['早期干预组', '2,400', '3.1 [1.9–5.1]', '-0.7 (-0.9 to -0.5)', 'P < 0.001'],
      ['AKI 1 / 2 / 3 期三组', '1820 / 1640 / 1340', '2.5 [1.7–3.9] vs 3.5 [2.3–5.4] vs 5.2 [3.3–8.4]', 'Dunn 事后两两均 P_adj < 0.001', 'Kruskal-Wallis H = 412.6, P < 0.001']
    ],
    readingGuide: '不要只写“Kruskal-Wallis P < 0.001”——加上各组 Median [IQR] 与 Hodges-Lehmann 位置差 (95% CI) 才符合顶刊效应量报告规范！'
  },
  ch8: {
    figTitle: '例图 8：AKI 1→2→3 期死亡率单调递增趋势图（Cochran-Armitage 趋势卡方 P < 0.001）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <line x1="80" y1="24" x2="80" y2="152" stroke="#334155" stroke-width="1.3"/>
      <line x1="80" y1="152" x2="580" y2="152" stroke="#334155" stroke-width="1.3"/>
      <rect x="145" y="114" width="76" height="38" rx="4" fill="#94a3b8"/><text x="183" y="106" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">14.2%</text>
      <rect x="295" y="84" width="76" height="68" rx="4" fill="#0d5c63"/><text x="333" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0d5c63">25.6%</text>
      <rect x="445" y="46" width="76" height="106" rx="4" fill="#be123c"/><text x="483" y="38" font-size="11.5" font-weight="700" text-anchor="middle" fill="#be123c">39.8%</text>
      <path d="M183,108 L333,78 L483,40" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>
      <text x="183" y="170" font-size="11" text-anchor="middle" fill="#334155">AKI Stage 1</text>
      <text x="333" y="170" font-size="11" text-anchor="middle" fill="#334155">AKI Stage 2</text>
      <text x="483" y="170" font-size="11" text-anchor="middle" fill="#334155">AKI Stage 3</text>
      <text x="195" y="42" font-size="11.5" font-weight="700" fill="#d97706">P for trend &lt; 0.001 ↗</text>
    </svg>`,
    tableTitle: '例表 8：2×2 四格表实测频数 O vs 期望频数 E 拆解与配对 McNemar 对照表',
    headers: ['暴露分组', '28 天死亡 O (期望 E)', '28 天存活 O (期望 E)', '合计 N', '死亡率 & 效应量 (95% CI)'],
    rows: [
      ['早期干预组', '504 (576.0)', '1,896 (1,824.0)', '2,400', '21.0% ｜ RD = -5.8% (-8.2% to -3.4%)'],
      ['常规对照组', '648 (576.0)', '1,752 (1,824.0)', '2,400', '27.0% ｜ RR = 0.78 (0.70–0.86)'],
      ['卡方检验汇总', '最小期望 E = 576 ≥ 5', 'Pearson χ² = 23.68', 'df = 1', 'P < 0.001（符合 Pearson 卡方条件 ✓）']
    ],
    readingGuide: '每个格子实测 O 与期望 E 差距达 72 人，汇总得出 χ² = 23.68 (P < 0.001)；且所有格子 E = 576 远超 5，无需连续性校正。'
  },
  ch9: {
    figTitle: '例图 9：Bland-Altman 一致性界限图（为什么 r = 0.98 仍需画 Bland-Altman 抓系统偏倚）',
    svg: `<svg viewBox="0 0 640 195" class="inline-fig-svg">
      <rect width="640" height="195" fill="#ffffff" rx="8"/>
      <line x1="70" y1="24" x2="70" y2="160" stroke="#334155" stroke-width="1.3"/>
      <line x1="70" y1="160" x2="590" y2="160" stroke="#334155" stroke-width="1.3"/>
      <line x1="70" y1="48" x2="590" y2="48" stroke="#be123c" stroke-width="1.5" stroke-dasharray="5 4"/>
      <line x1="70" y1="92" x2="590" y2="92" stroke="#0d5c63" stroke-width="2"/>
      <line x1="70" y1="136" x2="590" y2="136" stroke="#be123c" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="586" y="43" font-size="10" fill="#be123c" text-anchor="end" font-weight="700">+1.96 SD (Upper LoA = +0.52)</text>
      <text x="586" y="87" font-size="10" fill="#0d5c63" text-anchor="end" font-weight="700">Mean Bias = +0.08 mmol/L</text>
      <text x="586" y="131" font-size="10" fill="#be123c" text-anchor="end" font-weight="700">-1.96 SD (Lower LoA = -0.36)</text>
      <g fill="#0d5c63" opacity="0.65">
        <circle cx="115" cy="94" r="3.5"/><circle cx="155" cy="82" r="3.5"/><circle cx="195" cy="106" r="3.5"/><circle cx="235" cy="88" r="3.5"/>
        <circle cx="275" cy="76" r="3.5"/><circle cx="315" cy="98" r="3.5"/><circle cx="365" cy="86" r="3.5"/><circle cx="415" cy="112" r="3.5"/>
        <circle cx="465" cy="92" r="3.5"/><circle cx="515" cy="78" r="3.5"/><circle cx="545" cy="40" r="4" fill="#be123c"/>
      </g>
      <text x="330" y="182" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">Mean of Point-of-Care &amp; Lab Lactate (mmol/L)</text>
    </svg>`,
    tableTitle: '例表 9：相关性与临床一致性评价（ICC / Bland-Altman / Kappa）标准汇报表',
    headers: ['评价任务', '选用指标', '估计值 (95% CI)', '临床判读标准'],
    rows: [
      ['血乳酸 vs SOFA 单调相关', 'Spearman ρ', '0.58 (0.55–0.61), P < 0.001', '中高度正相关（偏态不用 Pearson）'],
      ['床旁血气 vs 检验科乳酸一致性', 'ICC(2,1) & Bland-Altman', 'ICC = 0.94 (0.92–0.96); Bias +0.08 (-0.36 to +0.52)', '95% LoA 在临床 ±0.6 容许内，可互换 ✓'],
      ['两位 ICU 医生 ARDS 胸片判读', '加权 Cohen\'s Kappa', 'κ = 0.82 (0.76–0.88)', 'κ > 0.80 极佳一致性（Almost Perfect）']
    ],
    readingGuide: 'Bland-Altman 图中 95% 散点均匀落在两条红虚线 LoA 内且未随均值增大呈喇叭口扩散，证明床旁血气乳酸与检验科金标准临床可互换！'
  },
  ch10: {
    figTitle: '例图 10：OLS 最小二乘残差平方和几何直觉 & 残差方差齐性 vs 漏斗异方差对比',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. OLS 最小二乘（残差竖线平方和最小）</text>
      <line x1="40" y1="158" x2="280" y2="158" stroke="#334155"/><line x1="40" y1="34" x2="40" y2="158" stroke="#334155"/>
      <line x1="55" y1="142" x2="265" y2="48" stroke="#0d5c63" stroke-width="2.5"/>
      <g stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2">
        <line x1="85" y1="112" x2="85" y2="128"/><line x1="135" y1="126" x2="135" y2="106"/>
        <line x1="185" y1="64" x2="185" y2="84"/><line x1="235" y1="78" x2="235" y2="61"/>
      </g>
      <g fill="#0f172a"><circle cx="85" cy="112" r="4"/><circle cx="135" cy="126" r="4"/><circle cx="185" cy="64" r="4"/><circle cx="235" cy="78" r="4"/></g>
      <text x="480" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 残差诊断：均匀云团 ✓ vs 漏斗异方差 ✗</text>
      <line x1="355" y1="96" x2="605" y2="96" stroke="#94a3b8" stroke-dasharray="4 3"/>
      <path d="M365,92 L595,45 M365,100 L595,147" stroke="#be123c" stroke-width="1.4" stroke-dasharray="4 3"/>
      <g fill="#be123c" opacity="0.65">
        <circle cx="380" cy="95" r="3"/><circle cx="420" cy="86" r="3"/><circle cx="425" cy="105" r="3"/>
        <circle cx="485" cy="72" r="3"/><circle cx="490" cy="120" r="3"/><circle cx="565" cy="54" r="3"/><circle cx="575" cy="138" r="3"/>
      </g>
      <text x="480" y="176" font-size="10.5" fill="#be123c" text-anchor="middle" font-weight="700">喇叭口异方差 → 须用 HC3 稳健标准误或 Gamma-GLM</text>
    </svg>`,
    tableTitle: '例表 10：临床七大回归模型家族一键选型总表（按结局变量 Y 锁定）',
    headers: ['结局变量 Y 类型', '首选回归模型', '核心效应量', '必做前提诊断'],
    rows: [
      ['连续（残差近似正态）', '多元线性回归 (OLS)', '偏回归系数 β (95% CI)', 'LINE 四联残差图 + VIF'],
      ['连续正值（严重右偏费用）', 'Gamma-GLM (log link)', '均值比 Cost Ratio', '残差偏差 + VIF'],
      ['二分类（发生率 ≤ 10%）', '二分类 Logistic 回归', '比值比 OR (95% CI)', 'Box-Tidwell 线性 + EPV + VIF'],
      ['二分类（发生率 > 10%）', 'Zou 修正泊松回归', '相对风险 RR (95% CI)', '三明治稳健方差 + VIF'],
      ['有序等级（AKI/mRS）', '有序 Logistic（比例优势）', '共同 OR (Common OR)', 'Brant 平行线检验'],
      ['计数/过离散（VFD/次数）', '负二项 / ZINB (+Offset)', '发病率比 IRR (95% CI)', '过离散与零膨胀检验'],
      ['含删失生存 / 竞争风险', 'Cox PH / Fine-Gray', 'HR / sHR + csHR', 'Schoenfeld PH 假定 + Gray 检验']
    ],
    readingGuide: '做任何临床科研分析前，先查这张七大回归选型总表——结局 Y 的类型几乎 100% 唯一决定了你该调用哪类回归模型！'
  },
  ch11: {
    figTitle: '例图 11：Logistic S 型概率映射 & 高发生率下 OR 严重偏离夸大 RR 的发散曲线',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. Logistic S 型曲线锁死概率在 [0, 1]</text>
      <line x1="40" y1="158" x2="275" y2="158" stroke="#334155"/><line x1="40" y1="36" x2="40" y2="158" stroke="#334155"/>
      <line x1="40" y1="42" x2="275" y2="42" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <path d="M45,154 C115,154 135,135 160,98 C185,61 205,44 270,43" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <line x1="65" y1="170" x2="245" y2="28" stroke="#be123c" stroke-width="1.5" stroke-dasharray="5 3"/>
      <text x="235" y="34" font-size="9.5" fill="#be123c">直线越界!</text>
      <text x="480" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 真实 RR = 2.0 时，OR 随发生率飙升夸大！</text>
      <line x1="355" y1="158" x2="605" y2="158" stroke="#334155"/><line x1="355" y1="36" x2="355" y2="158" stroke="#334155"/>
      <line x1="355" y1="118" x2="600" y2="118" stroke="#0d5c63" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M360,118 Q475,112 585,42" fill="none" stroke="#be123c" stroke-width="2.8"/>
      <text x="580" y="112" font-size="10" fill="#0d5c63" text-anchor="end" font-weight="700">真实 RR = 2.0</text>
      <text x="575" y="48" font-size="10" fill="#be123c" text-anchor="end" font-weight="700">OR 虚高至 4.0+!</text>
      <text x="480" y="176" font-size="10.5" fill="#475569" text-anchor="middle">基线结局发生率 (5% → 40%)</text>
    </svg>`,
    tableTitle: '例表 11：顶刊标准层级递进回归 Table 2（并排展示 Logistic OR vs 修正泊松 RR）',
    headers: ['暴露模型', 'Crude 未校正', 'Model 1 (+人口学)', 'Model 2 (+合并症)', 'Model 3 (+SOFA/乳酸完全校正)'],
    rows: [
      ['Logistic OR (95% CI)', '0.72 (0.63–0.82)', '0.73 (0.64–0.84)', '0.74 (0.64–0.85)', '0.73 (0.63–0.85), P < 0.001'],
      ['修正泊松 RR (95% CI)', '0.78 (0.70–0.86)', '0.79 (0.71–0.88)', '0.80 (0.72–0.89)', '0.79 (0.71–0.88), P < 0.001']
    ],
    readingGuide: '清晰可见：在 24% 死亡率的高发队列中，Logistic OR = 0.73 显得降幅 27%，而无偏修正泊松 RR = 0.79 诚实反映了 21% 的真实相对风险降幅！'
  },
  ch12: {
    figTitle: '例图 12：NEJM 经典 Grotta 水平堆叠等级推移图（有序 Logistic 肾脏结局 0–3 级分布）',
    svg: `<svg viewBox="0 0 640 180" class="inline-fig-svg">
      <rect width="640" height="180" fill="#ffffff" rx="8"/>
      <text x="320" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Day 7 肾脏有序结局分布推移（Common OR = 0.72, 95% CI 0.64–0.81, Brant P = 0.34）</text>
      <text x="16" y="68" font-size="11.5" font-weight="700" fill="#0d5c63">Early Target</text>
      <rect x="115" y="46" width="210" height="34" fill="#0d5c63"/><text x="220" y="68" font-size="11" fill="#fff" text-anchor="middle" font-weight="700">完全恢复 42%</text>
      <rect x="325" y="46" width="125" height="34" fill="#2dd4bf"/><text x="387" y="68" font-size="11" fill="#082f33" text-anchor="middle" font-weight="700">AKI 1-2期 25%</text>
      <rect x="450" y="46" width="80" height="34" fill="#f59e0b"/><text x="490" y="68" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">RRT 16%</text>
      <rect x="530" y="46" width="85" height="34" fill="#be123c"/><text x="572" y="68" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">死亡 17%</text>
      <text x="16" y="132" font-size="11.5" font-weight="700" fill="#475569">Usual Care</text>
      <rect x="115" y="110" width="160" height="34" fill="#0d5c63"/><text x="195" y="132" font-size="11" fill="#fff" text-anchor="middle" font-weight="700">完全恢复 32%</text>
      <rect x="275" y="110" width="120" height="34" fill="#2dd4bf"/><text x="335" y="132" font-size="11" fill="#082f33" text-anchor="middle" font-weight="700">AKI 1-2期 24%</text>
      <rect x="395" y="110" width="105" height="34" fill="#f59e0b"/><text x="447" y="132" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">RRT 21%</text>
      <rect x="500" y="110" width="115" height="34" fill="#be123c"/><text x="557" y="132" font-size="10.5" fill="#fff" text-anchor="middle" font-weight="700">死亡 23%</text>
      <g stroke="#334155" stroke-width="1.2" stroke-dasharray="3 3">
        <line x1="325" y1="80" x2="275" y2="110"/><line x1="450" y1="80" x2="395" y2="110"/><line x1="530" y1="80" x2="500" y2="110"/>
      </g>
    </svg>`,
    tableTitle: '例表 12：有序 Logistic 共同 OR、各门槛二分类验证与 Brant 平行线检验表',
    headers: ['有序模型与门槛验证', '校正 OR (95% CI)', 'P 值', 'Brant 平行线检验'],
    rows: [
      ['有序 Logistic 共同 OR (Common OR)', '0.72 (0.64–0.81)', '< 0.001', 'Omnibus P = 0.34 ✓'],
      ['门槛 1 验证：≥ AKI 1–2期 vs 完全恢复', '0.68 (0.60–0.78)', '< 0.001', '方向与幅度一致'],
      ['门槛 2 验证：RRT/死亡 vs 恢复/轻度AKI', '0.74 (0.65–0.85)', '< 0.001', '方向与幅度一致'],
      ['门槛 3 验证：死亡 vs 存活', '0.73 (0.63–0.85)', '< 0.001', '满足比例优势假定 ✓']
    ],
    readingGuide: '三条虚线全部向右上方倾斜，肉眼一眼看清干预组整体向“完全恢复”左移；且 Brant P = 0.34 证实共用一个 Common OR = 0.72 完全成立！'
  },
  ch13: {
    figTitle: '例图 13：28 天无呼吸机天数（VFD）零膨胀双峰分布 vs 普通泊松拟合失真对比',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <line x1="65" y1="24" x2="65" y2="152" stroke="#334155"/><line x1="65" y1="152" x2="590" y2="152" stroke="#334155"/>
      <rect x="80" y="34" width="32" height="118" fill="#be123c" opacity="0.85"/>
      <text x="96" y="28" font-size="10" font-weight="700" fill="#be123c" text-anchor="middle">0天(32%!)</text>
      <g fill="#0d5c63" opacity="0.7">
        <rect x="145" y="138" width="22" height="14"/><rect x="180" y="128" width="22" height="24"/>
        <rect x="215" y="114" width="22" height="38"/><rect x="250" y="96" width="22" height="56"/>
        <rect x="285" y="84" width="22" height="68"/><rect x="320" y="74" width="22" height="78"/>
        <rect x="355" y="68" width="22" height="84"/><rect x="390" y="86" width="22" height="66"/>
        <rect x="425" y="106" width="22" height="46"/><rect x="460" y="124" width="22" height="28"/>
      </g>
      <path d="M96,150 Q270,58 490,150" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="530" y="72" font-size="10.5" fill="#d97706" text-anchor="end" font-weight="700">-- 普通泊松完全漏掉 0 峰!</text>
      <text x="330" y="174" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">28-Day Ventilator-Free Days (VFD: 死亡记 0 天)</text>
    </svg>`,
    tableTitle: '例表 13：VFD 计数结局 Poisson vs 负二项 vs ZINB 双部分拟合优度对比表',
    headers: ['候选模型', '过离散 / AIC', '零膨胀部分 OR (为 0 的优势)', '计数部分 IRR (存活者 VFD 比)'],
    rows: [
      ['普通 Poisson', 'Dispersion = 8.4 (✗), AIC = 38,410', '—', '1.14 (假性窄 CI, 不可用!)'],
      ['负二项回归 (NB)', 'Dispersion = 1.08, AIC = 29,820', '—', '1.15 (95% CI 1.07–1.24)'],
      ['零膨胀负二项 (ZINB ✓)', 'AIC = 27,450 (最优 ✓)', 'OR = 0.74 (0.64–0.85, 更不易归零)', 'IRR = 1.11 (1.05–1.18, 存活者多脱机 11%)']
    ],
    readingGuide: 'ZINB 把“降低归零(死亡)风险 OR = 0.74”与“在存活者中增加脱机天数 IRR = 1.11”拆得清清楚楚，AIC 暴降 1 万多！'
  },
  ch14: {
    figTitle: '例图 14：8 例迷你患者入组/删失/死亡时间轴 → 精确映射生成的 Kaplan-Meier 阶梯曲线',
    svg: `<svg viewBox="0 0 640 205" class="inline-fig-svg">
      <rect width="640" height="205" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">A. 8 例患者真实随访时间轴 (●死亡  +删失)</text>
      <g font-size="10" fill="#475569">
        <text x="16" y="44">P1</text><line x1="38" y1="40" x2="88" y2="40" stroke="#be123c" stroke-width="2.5"/><circle cx="88" cy="40" r="4" fill="#be123c"/><text x="96" y="44">d=4 死</text>
        <text x="16" y="62">P2</text><line x1="38" y1="58" x2="112" y2="58" stroke="#0d5c63" stroke-width="2.5"/><text x="115" y="62" font-weight="700" fill="#0d5c63">+ d=7 转院删失</text>
        <text x="16" y="80">P3</text><line x1="38" y1="76" x2="138" y2="76" stroke="#be123c" stroke-width="2.5"/><circle cx="138" cy="76" r="4" fill="#be123c"/><text x="146" y="80">d=10 死</text>
        <text x="16" y="98">P4</text><line x1="38" y1="94" x2="178" y2="94" stroke="#be123c" stroke-width="2.5"/><circle cx="178" cy="94" r="4" fill="#be123c"/><text x="186" y="98">d=15 死</text>
        <text x="16" y="116">P5</text><line x1="38" y1="112" x2="205" y2="112" stroke="#0d5c63" stroke-width="2.5"/><text x="208" y="116" font-weight="700" fill="#0d5c63">+ d=18 失访</text>
        <text x="16" y="134">P6-8</text><line x1="38" y1="130" x2="275" y2="130" stroke="#0d5c63" stroke-width="2.5"/><text x="278" y="134" font-weight="700" fill="#0d5c63">+ 28d 存活</text>
      </g>
      <text x="485" y="20" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">B. 对应生成的 KM 阶梯曲线 (删失不掉台阶!)</text>
      <line x1="365" y1="34" x2="365" y2="165" stroke="#334155"/><line x1="365" y1="165" x2="615" y2="165" stroke="#334155"/>
      <path d="M365,42 H405 V58 H455 V78 H505 V102 H605" fill="none" stroke="#0d5c63" stroke-width="2.6"/>
      <text x="430" y="54" font-size="13" font-weight="700" fill="#d97706">+</text>
      <text x="530" y="98" font-size="13" font-weight="700" fill="#d97706">+</text>
      <text x="405" y="72" font-size="9.5" fill="#334155">87.5%</text>
      <text x="455" y="92" font-size="9.5" fill="#334155">72.9%</text>
      <text x="505" y="116" font-size="9.5" fill="#334155">58.3%</text>
      <text x="490" y="185" font-size="10.5" fill="#475569" text-anchor="middle">随访天数 (0 → 28 天)</text>
    </svg>`,
    tableTitle: '例表 14：8 例迷你患者 Kaplan-Meier 乘积极限法手算推演明细表',
    headers: ['时间 t (天)', '风险人数 nⱼ', '死亡数 dⱼ', '删失数 cⱼ', '本步存活率 (1 - dⱼ/nⱼ)', '累积生存率 S(t) = S(t₋₁)×本步'],
    rows: [
      ['t = 4', '8', '1 (P1)', '0', '1 - 1/8 = 0.875', '1.000 × 0.875 = 87.5%'],
      ['t = 7', '7', '0', '1 (P2)', '无死亡，台阶不动！', '仍为 87.5%（P2 下一刻退出分母）'],
      ['t = 10', '6 (扣P1,P2!)', '1 (P3)', '0', '1 - 1/6 = 0.833', '0.875 × 0.833 = 72.9%'],
      ['t = 15', '5', '1 (P4)', '0', '1 - 1/5 = 0.800', '0.729 × 0.800 = 58.3%'],
      ['t = 18–28', '4 → 3', '0', '4 (P5–P8)', '无死亡，保持水平', '28 天 KM 生存率 = 58.3%']
    ],
    readingGuide: '盯住第 7 天和第 10 天这两行：P2 在第 7 天转院删失时曲线完全不跌，但到了第 10 天算死亡风险时分母 n 从 7 变成 6——这就是 KM 乘积极限法的全部秘密！'
  },
  ch15: {
    figTitle: '例图 15：Win Ratio 分层复合终点胜负贡献瀑布图（死亡 > 持续 RRT > ICU 滞留）',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <text x="320" y="22" font-size="12" font-weight="700" fill="#0f172a" text-anchor="middle">Hierarchical Win Ratio = 1.28 (95% CI 1.15–1.42, P &lt; 0.001)</text>
      <g font-size="11" fill="#334155">
        <text x="18" y="58" font-weight="700">1. 28天死亡</text>
        <rect x="130" y="44" width="145" height="20" fill="#0d5c63"/><text x="202" y="58" fill="#fff" text-anchor="middle" font-size="10">胜 22.4%</text>
        <rect x="275" y="44" width="110" height="20" fill="#d97706"/><text x="330" y="58" fill="#fff" text-anchor="middle" font-size="10">负 16.8%</text>
        <rect x="385" y="44" width="225" height="20" fill="#e2e8f0"/><text x="497" y="58" fill="#475569" text-anchor="middle" font-size="10">平局 60.8% → 进入第2层</text>
        <text x="18" y="96" font-weight="700">2. 持续 RRT</text>
        <rect x="130" y="82" width="115" height="20" fill="#0d5c63"/><text x="187" y="96" fill="#fff" text-anchor="middle" font-size="10">胜 17.5%</text>
        <rect x="245" y="82" width="90" height="20" fill="#d97706"/><text x="290" y="96" fill="#fff" text-anchor="middle" font-size="10">负 13.8%</text>
        <rect x="335" y="82" width="150" height="20" fill="#e2e8f0"/><text x="410" y="96" fill="#475569" text-anchor="middle" font-size="10">平局 29.5% → 第3层</text>
        <text x="18" y="134" font-weight="700">3. ICU 住院时长</text>
        <rect x="130" y="120" width="92" height="20" fill="#0d5c63"/><text x="176" y="134" fill="#fff" text-anchor="middle" font-size="10">胜 14.1%</text>
        <rect x="222" y="120" width="76" height="20" fill="#d97706"/><text x="260" y="134" fill="#fff" text-anchor="middle" font-size="10">负 11.6%</text>
        <rect x="298" y="120" width="38" height="20" fill="#e2e8f0"/><text x="317" y="134" fill="#475569" text-anchor="middle" font-size="9.5">3.8%</text>
      </g>
      <text x="320" y="168" font-size="11.5" font-weight="700" fill="#0d5c63" text-anchor="middle">总胜 54.0% vs 总负 42.2% ｜ Net Benefit = +11.8% ｜ Win Ratio = 54.0 / 42.2 = 1.28</text>
    </svg>`,
    tableTitle: '例表 15：多因素 Cox 回归 + 28 天 RMST + Schoenfeld PH 检验联合示范表',
    headers: ['模型指标', '常规对照组', '早期干预组', '校正效应量 (95% CI)', 'PH 检验 / 精确 P'],
    rows: [
      ['28 天死亡率 & 发病密度', '648/2400 (11.8/千人日)', '504/2400 (8.9/千人日)', 'Adj. HR = 0.78 (0.70–0.88)', 'Schoenfeld P = 0.42 ✓'],
      ['28 天限制性平均生存 RMST', '22.4 天', '24.8 天', 'RMST Diff = +2.4 天 (1.1–3.7)', 'P < 0.001（不依赖 PH）'],
      ['分层复合终点 Win Ratio', '总负 42.2%', '总胜 54.0%', 'WR = 1.28 (1.15–1.42)', 'P < 0.001']
    ],
    readingGuide: 'Cox HR、绝对天数 RMST 与分层 Win Ratio 三箭齐发，无论审稿人偏好相对风险、绝对生存天数还是复合终点，全部无懈可击！'
  },
  ch16: {
    figTitle: '例图 16：真实世界研究标准时间轴架构（杜绝基线窗、暴露窗与随访窗时间倒置）',
    svg: `<svg viewBox="0 0 640 160" class="inline-fig-svg">
      <rect width="640" height="160" fill="#ffffff" rx="8"/>
      <line x1="30" y1="88" x2="610" y2="88" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="42" y="54" width="130" height="28" rx="5" fill="#e2e8f0" stroke="#64748b"/>
      <text x="107" y="72" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">洗脱期 &amp; 既往病史窗</text>
      <rect x="180" y="54" width="120" height="28" rx="5" fill="#e6f4f4" stroke="#0d5c63"/>
      <text x="240" y="72" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0d5c63">基线协变量采集窗</text>
      <line x1="308" y1="30" x2="308" y2="128" stroke="#be123c" stroke-width="2.2" stroke-dasharray="4 3"/>
      <text x="308" y="24" font-size="11" font-weight="700" fill="#be123c" text-anchor="middle">Time Zero (入 ICU 0h)</text>
      <rect x="316" y="54" width="104" height="28" rx="5" fill="#fef3c7" stroke="#d97706"/>
      <text x="368" y="72" font-size="10.5" font-weight="700" text-anchor="middle" fill="#b45309">24h 暴露评估窗</text>
      <rect x="428" y="54" width="170" height="28" rx="5" fill="#0d5c63"/>
      <text x="513" y="72" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">28 天终点随访观察窗 →</text>
      <text x="320" y="146" font-size="10.5" fill="#475569" text-anchor="middle">铁律：基线混杂测量严格 ≤ Time Zero；暴露评估窗严格早于结局起算（否则用第 22 章 CCW/Landmark）</text>
    </svg>`,
    tableTitle: '例表 16：四大主流医学公共数据库统计架构与必避雷区速查表',
    headers: ['公共数据库', '核心研究领域', '数据结构特征', '必做统计规范与头号雷区'],
    rows: [
      ['MIMIC-IV / eICU', '急危重症 ICU', '高频率时序病历、多次入 ICU', '首次入 ICU 去重 + 严防不死时间偏倚 + 中心聚类'],
      ['NHANES', '慢病/营养/代谢', '复杂多阶段分层整群抽样', '强制 R survey 加权；先建设计对象再 subset()！'],
      ['UK Biobank', '长期队列/遗传', '50 万人 10–15 年随访', '推荐以实际年龄为时间轴 Time-scale Cox；讨论健康志愿者偏倚'],
      ['SEER', '肿瘤预后', '人群肿瘤登记 + 死因分类', '必做肿瘤特异死亡 vs 他因死亡竞争风险 CIF/Fine-Gray']
    ],
    readingGuide: '用公共数据库发高分 SCI，Methods 第一段先画出这张时间轴架构图并亮出对应的数据库统计规范，直接赢下 80% 好感！'
  },
  ch17: {
    figTitle: '例图 17：样本量与预期效应量呈“平方反比”关系（效应减半，样本暴涨 4 倍！）',
    svg: `<svg viewBox="0 0 640 175" class="inline-fig-svg">
      <rect width="640" height="175" fill="#ffffff" rx="8"/>
      <line x1="72" y1="22" x2="72" y2="142" stroke="#334155"/><line x1="72" y1="142" x2="585" y2="142" stroke="#334155"/>
      <path d="M110,136 C165,132 245,118 330,90 C420,58 490,34 550,26" fill="none" stroke="#0d5c63" stroke-width="2.8"/>
      <circle cx="155" cy="130" r="5" fill="#0d5c63"/><text x="155" y="118" font-size="10" text-anchor="middle" fill="#0d5c63">ARR 8%: N=1,210</text>
      <circle cx="310" cy="96" r="5" fill="#d97706"/><text x="310" y="84" font-size="10" text-anchor="middle" fill="#d97706" font-weight="700">ARR 6%: N=2,162</text>
      <circle cx="525" cy="30" r="5" fill="#be123c"/><text x="485" y="48" font-size="10" text-anchor="middle" fill="#be123c" font-weight="700">ARR 3%: N=8,650 (×4倍!)</text>
      <text x="330" y="164" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">预期绝对风险降幅越来越保守 (8% → 3%) → 所需样本量平方级飙升</text>
    </svg>`,
    tableTitle: '例表 17：六大临床科研设计样本量估算参数与失访上浮示范表（Power = 90%, α = 0.05）',
    headers: ['研究设计场景', '核心输入参数', '理论净样本量', '按 15% 失访上浮总例数'],
    rows: [
      ['两率比较（队列/RCT 优效）', 'p₀=27%, p₁=21%, k=1', '2,162 例（每组 1,081）', '2,544 例'],
      ['生存分析 Cox / Log-rank', 'HR=0.78, 总事件率 24%', '需 380 例死亡 → N=1,584', '1,864 例'],
      ['复杂抽样横断面流调', 'p=24%, 误差 ±2.5%, DEFF=1.5', '1,682 例', '1,979 例'],
      ['既有数据库回顾性分析', '固定 N=4,800, p₀=27%', '无需算样本量 → 算 MDE', '80% 效能可检出 RR ≤ 0.87 ✓']
    ],
    readingGuide: '请直接使用本章内置的【PASS 对标级 6 场景交互样本量实验室】，输入自己课题的数字一键导出标书与 SCI Methods 英文段落！'
  },
  ch18: {
    figTitle: '例图 18：顶刊标准 STROBE 患者筛选纳排流程图（数学加减 100% 闭合）',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <rect x="200" y="12" width="240" height="32" rx="6" fill="#0d5c63"/><text x="320" y="33" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">初筛脓毒症合并 AKI 住院记录 (N = 7,250)</text>
      <line x1="320" y1="44" x2="320" y2="116" stroke="#334155" stroke-width="1.8"/>
      <line x1="320" y1="78" x2="405" y2="78" stroke="#be123c" stroke-width="1.6"/>
      <rect x="405" y="48" width="222" height="62" rx="6" fill="#ffe4e6" stroke="#be123c"/>
      <text x="415" y="65" font-size="10" font-weight="700" fill="#be123c">排除 (n = 2,450)：</text>
      <text x="415" y="79" font-size="9.5" fill="#334155">• 重复入 ICU 记录 (n = 1,120)</text>
      <text x="415" y="92" font-size="9.5" fill="#334155">• 年龄 &lt; 18岁或妊娠 (n = 310)</text>
      <text x="415" y="105" font-size="9.5" fill="#334155">• ICU 停留 &lt; 24h 或缺结局 (n = 1,020)</text>
      <rect x="205" y="116" width="230" height="28" rx="6" fill="#e6f4f4" stroke="#0d5c63"/><text x="320" y="135" font-size="11" font-weight="700" fill="#0d5c63" text-anchor="middle">最终纳入分析队列 (N = 4,800)</text>
      <path d="M260,144 V156 H170 V162 M380,144 V156 H470 V162" fill="none" stroke="#334155" stroke-width="1.5"/>
      <rect x="80" y="160" width="180" height="24" rx="5" fill="#0d5c63"/><text x="170" y="176" font-size="10.5" fill="#fff" text-anchor="middle">Early Target (n = 2,400)</text>
      <rect x="380" y="160" width="180" height="24" rx="5" fill="#475569"/><text x="470" y="176" font-size="10.5" fill="#fff" text-anchor="middle">Usual Care (n = 2,400)</text>
    </svg>`,
    tableTitle: '例表 18：顶刊标准基线特征表 Table 1（含总人群、分组、缺失率与 SMD）',
    headers: ['基线特征', '总人群 (N=4,800)', '常规组 (n=2,400)', '干预组 (n=2,400)', '缺失 %', 'SMD'],
    rows: [
      ['年龄 (岁), Mean ± SD', '64.2 ± 13.8', '63.9 ± 13.6', '64.5 ± 14.0', '0.0%', '0.043'],
      ['男性, n (%)', '2,784 (58.0)', '1,380 (57.5)', '1,404 (58.5)', '0.0%', '0.020'],
      ['入 ICU SOFA, Median [IQR]', '8 [6–11]', '7 [5–10]', '9 [7–12]', '0.4%', '0.420*'],
      ['血乳酸峰值 (mmol/L), Median [IQR]', '3.4 [2.1–5.8]', '3.1 [1.9–5.2]', '3.8 [2.4–6.4]', '6.2%', '0.285*'],
      ['血清白蛋白 (g/L), Mean ± SD', '30.4 ± 5.8', '30.8 ± 5.7', '30.0 ± 5.9', '11.4%', '0.138*']
    ],
    readingGuide: '一眼就能从 SMD 列看出干预组基线 SOFA（0.420）和血乳酸（0.285）显著更危重，自然引出后续模块五的混杂控制与倾向性评分！'
  },
  ch19: {
    figTitle: '例图 19：因果 DAG 有向无环图——一眼区分混杂（必调）、中介（禁调）与碰撞（绝对禁调）',
    svg: `<svg viewBox="0 0 640 185" class="inline-fig-svg">
      <rect width="640" height="185" fill="#ffffff" rx="8"/>
      <rect x="260" y="14" width="120" height="28" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="320" y="33" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">混杂: 基线 SOFA ✓调</text>
      <rect x="46" y="78" width="120" height="30" rx="6" fill="#0d5c63"/><text x="106" y="98" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">暴露: 早期干预</text>
      <rect x="260" y="78" width="120" height="30" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6"/><text x="320" y="98" font-size="11" font-weight="700" fill="#3730a3" text-anchor="middle">中介: 第3天 IL-6 ✗禁</text>
      <rect x="474" y="78" width="120" height="30" rx="6" fill="#be123c"/><text x="534" y="98" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">结局: 28天死亡</text>
      <rect x="245" y="142" width="150" height="28" rx="14" fill="#ffe4e6" stroke="#be123c" stroke-width="1.8"/>
      <text x="320" y="160" font-size="10.5" font-weight="700" fill="#be123c" text-anchor="middle">碰撞: 院内二次感染 ✗绝禁!</text>
      <g stroke="#334155" stroke-width="1.8" fill="none">
        <path d="M260,32 L135,76"/><path d="M380,32 L505,76"/>
        <path d="M166,93 L258,93"/><path d="M380,93 L472,93"/>
        <path d="M135,108 L260,148" stroke="#be123c" stroke-dasharray="4 3"/>
        <path d="M505,108 L380,148" stroke="#be123c" stroke-dasharray="4 3"/>
      </g>
    </svg>`,
    tableTitle: '例表 19：五大混杂变量筛选策略横向评测与 Δβ 效应变化实算表',
    headers: ['筛选策略', '因果科学性', '临床实操特点', '顶刊审稿评价'],
    rows: [
      ['1. 临床先验 + DAG 图', '⭐⭐⭐⭐⭐', '彻底阻断后门、零碰撞误调', 'NEJM / JAMA / ICM 最推崇金标准'],
      ['2. Δβ ≥ 10% (Change-in-Estimate)', '⭐⭐⭐⭐', '在合法混杂池中看主效应拉偏 ≥ 10% 保留', '精简小样本模型极实用！'],
      ['3. Double LASSO 惩罚筛选', '⭐⭐⭐⭐', '高维变量下兼顾与暴露和结局相关', '适合电子病历数十个候选混杂'],
      ['4. 单因素 P < 0.05 / Stepwise', '⭐（极差）', '易漏负混杂、易误纳碰撞因子、扭曲 P 值', '现代顶刊审稿高频拒稿重灾区 ✗']
    ],
    readingGuide: '记住这张 DAG 菱形图：顶上的“基线混杂”必调，中间的“中介”算总效应禁调，底下的“碰撞节点”绝对禁调！'
  },
  ch20: {
    figTitle: '例图 20：PSM 匹配前后双诊断图——PS 镜像重叠分布图 + Love Plot (|SMD| < 0.10)',
    svg: `<svg viewBox="0 0 640 190" class="inline-fig-svg">
      <rect width="640" height="190" fill="#ffffff" rx="8"/>
      <text x="155" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">A. PS 镜像核密度重叠图 (Common Support)</text>
      <line x1="28" y1="98" x2="295" y2="98" stroke="#1e293b" stroke-width="1.3"/>
      <path d="M40,98 C85,95 140,34 195,38 C240,42 265,92 288,98 Z" fill="rgba(13,92,99,0.28)" stroke="#0d5c63" stroke-width="2"/>
      <path d="M35,98 C75,102 115,158 175,154 C225,150 255,106 282,98 Z" fill="rgba(217,119,6,0.28)" stroke="#d97706" stroke-width="2"/>
      <text x="200" y="58" font-size="10" fill="#0d5c63" font-weight="700">干预组 PS</text>
      <text x="135" y="144" font-size="10" fill="#b45309" font-weight="700">对照组 PS</text>
      <text x="475" y="20" font-size="11.5" font-weight="700" fill="#0f172a" text-anchor="middle">B. Love Plot：全部协变量 |SMD| 压至 &lt; 0.10</text>
      <line x1="395" y1="32" x2="395" y2="162" stroke="#334155"/><line x1="445" y1="32" x2="445" y2="162" stroke="#be123c" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="448" y="42" font-size="9.5" fill="#be123c" font-weight="700">0.10 红线</text>
      <g font-size="10" fill="#334155" text-anchor="end"><text x="388" y="66">SOFA</text><text x="388" y="98">Lactate</text><text x="388" y="130">Albumin</text></g>
      <g fill="#fff" stroke="#d97706" stroke-width="2"><circle cx="585" cy="62" r="5"/><circle cx="535" cy="94" r="5"/><circle cx="465" cy="126" r="5"/></g>
      <g fill="#0d5c63"><circle cx="412" cy="62" r="5"/><circle cx="408" cy="94" r="5"/><circle cx="404" cy="126" r="5"/></g>
      <text x="495" y="176" font-size="10" fill="#475569" text-anchor="middle">空心橙：匹配前失衡  →  实心青：匹配后全部 &lt; 0.05 ✓</text>
    </svg>`,
    tableTitle: '例表 20：PSM 匹配前后双联基线表（含 SMD 与未匹配剔除人群核查）',
    headers: ['关键基线变量', '匹配前 SMD', '1:1 匹配后 (n=1720对) SMD', '匹配后均衡状态'],
    rows: [
      ['基线 SOFA 评分', '0.420 (严重失衡)', '0.032', '✅ 高度均衡 (< 0.10)'],
      ['血乳酸峰值 (mmol/L)', '0.285 (明显失衡)', '0.024', '✅ 高度均衡 (< 0.10)'],
      ['血清白蛋白 (g/L)', '0.138 (轻度失衡)', '0.015', '✅ 高度均衡 (< 0.10)'],
      ['样本保留率', '4,800 例 (100%)', '3,440 例 (71.7%)', '附表汇报未匹配人群特征']
    ],
    readingGuide: '匹配后所有实心点全部稳稳落在 0.10 红色虚线左侧，且镜像 PS 分布重叠充分——这才是审稿人认可的“完美 PSM”！'
  }
};
