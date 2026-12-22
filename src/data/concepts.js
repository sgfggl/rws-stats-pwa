// V3 跨章节核心概念词典（55 个基础+进阶临床统计概念，支持 30 秒速览 + 一键深跳原章节 + 原位返回）
export const CONCEPTS = {
  // 模块一：基础直觉与概率分布 (ch1 - ch4)
  central_dispersion: {
    id: 'central_dispersion', term: '集中趋势与离散趋势', en: 'Mean±SD vs Median [IQR]', chapterId: 'ch1',
    summary: '对称正态数据用均数±标准差（Mean±SD）；偏态或含极端值数据（如血乳酸、住院天数）必须用中位数与四分位距 Median [IQR]。',
    intuition: '9 个普通人与 1 个亿万富翁坐一起，人均资产上亿（均数被极值绑架），但中位数依然稳如泰山！',
    redFlag: '临床 Table 1 若出现 Mean ± SD 且 SD 大于 Mean，几乎必然是严重右偏错报，审稿人一眼识破。',
    tags: ['均数', '中位数', 'IQR', 'SD', '描述统计']
  },
  normal_dist: {
    id: 'normal_dist', term: '正态分布与 Z 分布', en: 'Normal Distribution & Standard Normal Z', chapterId: 'ch2',
    summary: '由均值 μ（中心位置）和标准差 σ（胖瘦）完全决定的对称钟形分布；μ±1.96σ 涵盖 95% 总体个体，标准化 Z=(X-μ)/σ 可跨量纲比较。',
    intuition: '正态分布是参数检验与临床参考值范围的基石——约 95% 的健康人指标落在均值上下 1.96 个标准差之内。',
    redFlag: '偏态指标（如血乳酸）制定 95% 正常参考值范围严禁用 Mean±1.96SD（会算出负值！），应改用百分位数法 P2.5–P97.5。',
    tags: ['正态分布', 'Z分布', '参考值范围', 'Q-Q图']
  },
  normality_large_n: {
    id: 'normality_large_n', term: '大样本正态性检验失灵', en: 'Shapiro-Wilk Oversensitivity in Large N', chapterId: 'ch2',
    summary: '当样本量 N > 3000 时，极微小的偏离也会让 Shapiro-Wilk 给出 P < 0.001，此时应以 Q-Q 图、直方图与偏度(|Skew|<1)为主综合判定。',
    intuition: '大样本检验功效太高就像用电子显微镜看桌面——哪怕肉眼极其平整，显微镜下也全是坑洼。',
    redFlag: '不要机械因为大样本 P < 0.05 就把年龄、血压等近似对称变量全报成中位数。',
    tags: ['正态性', 'Shapiro-Wilk', 'Q-Q图']
  },
  sd_vs_se: {
    id: 'sd_vs_se', term: '标准差 (SD) vs 标准误 (SE)', en: 'Standard Deviation vs Standard Error', chapterId: 'ch3',
    summary: 'SD 衡量个体间的离散程度（不随样本量增大而缩小）；SE = SD/√n 衡量样本均数估计总体均数的抽样精度（样本越大越小）。',
    intuition: '想告诉读者“这群病人年龄跨度多大”报 SD；想计算“样本均数的 95% 置信区间”才用 SE！',
    redFlag: '顶刊铁律：Table 1 描述患者基线特征严禁写 Mean ± SE（会人为显得数据极其集中误导读者）！',
    tags: ['SD', 'SE', '标准差', '标准误', '抽样分布']
  },
  clt_t_dist: {
    id: 'clt_t_dist', term: '中心极限定理与 t 分布', en: 'Central Limit Theorem & Student t-Distribution', chapterId: 'ch3',
    summary: '中心极限定理保证无论总体多偏态，只要样本量足够大，反复抽样的“样本均数”近似服从正态分布；小样本用样本 s 代替总体 σ 时不确定性增加，故用尾巴更厚的 t 分布。',
    intuition: '样本量 n 越小，自由度 df 越小，t 分布尾巴越厚、95% CI 越宽——这是统计学对“小样本底气不足”的诚实惩罚！',
    redFlag: '切勿把 95% CI 误解为“95% 的病人都落在这个区间内”（那是参考值范围 Mean±1.96SD，不是均数的 95% CI！）。',
    tags: ['中心极限定理', 'CLT', 't分布', '自由度', '95%CI']
  },
  hypothesis_test: {
    id: 'hypothesis_test', term: '假设检验与两类错误 (α/β)', en: 'Null Hypothesis, Type I/II Error & Power', chapterId: 'ch4',
    summary: '先假设两组无差异（H₀），计算信噪比统计量与 P 值；误把无效判有效叫 I 类错误(α=0.05)，漏掉真疗效叫 II 类错误(β)，抓住真疗效的能力叫把握度 Power(1-β)。',
    intuition: '所有参数检验统计量本质都是“信号(观察到的差异) ÷ 噪音(抽样标准误)”——信号远大于噪音，P 值就极小！',
    redFlag: 'P > 0.05 只能说“尚无充分证据拒绝 H₀”，绝不能等同于“证明两组完全相等”！',
    tags: ['假设检验', 'P值', 'I类错误', 'II类错误', 'Power']
  },
  mcid: {
    id: 'mcid', term: '临床最小重要差异 (MCID)', en: 'Minimal Clinically Important Difference', chapterId: 'ch4',
    summary: '临床医生和患者认为具有实际诊疗价值的最小效应幅度，无统一固定值：全因死亡率取决于干预代价（低风险低成本常取 ARR ≥ 1%–2%，高创伤/高成本常取 3%–5%）；连续量表通过锚定法（金标准）、分布法（0.5 SD/SEM）或德尔菲共识确定。',
    intuition: 'N = 50,000 时，收缩压降 0.4 mmHg 也能算出 P < 0.001，但没有任何医生会为此换药；反之对安全低成本 ICU 干预，死亡率降 1.5% 已足以挽救无数生命。',
    redFlag: '顶刊要求结合效应量 + 95% CI 上下限与预设 MCID 共同解读，且切勿把 RCT 样本量估算中的“可行效应量”与真实 MCID 混为一谈。',
    tags: ['MCID', 'P值', '效应量', '95%CI', '锚定法']
  },

  // 模块二：经典假设检验 (ch5 - ch9)
  t_test_welch: {
    id: 't_test_welch', term: 't 检验 (配对 / Student / Welch)', en: 'Paired, Student & Welch t-Test', chapterId: 'ch5',
    summary: '比较两组近似正态连续变量均值；配对 t 检验通过个体内差值滤除个体差异；独立两组现代统计推荐默认使用不要求方差齐性的 Welch t 检验。',
    intuition: 't 值就是把两组的平均分差，除以合并标准误——看差异是不是显著超过了随机抽样波动。',
    redFlag: '报告 t 检验不能只写 t 值和 P 值，必须同时报告两组均数差 MD 及其 95% CI！',
    tags: ['t检验', 'Welch', '配对t检验', '方差齐性', 'Levene']
  },
  anova_ancova: {
    id: 'anova_ancova', term: '方差分析 (ANOVA) 与协方差分析 (ANCOVA)', en: 'ANOVA, Post-hoc Tests & ANCOVA', chapterId: 'ch6',
    summary: '三组及以上均值比较用 F = 组间均方 / 组内均方一次性检验防止假阳性膨胀；整体显著后再做 Tukey / Games-Howell 事后两两比较；前后对照优先用校正基线的 ANCOVA。',
    intuition: '4 组两两做 6 次 t 检验会把假阳性率撑到 26.5%！ANOVA 靠“组间差距 vs 组内散度”一锤定音。',
    redFlag: '绝不可在 ANOVA 整体 P > 0.05 时还强行做两两比较挑出“阳性”组对！',
    tags: ['ANOVA', '方差分析', 'ANCOVA', 'F检验', 'Tukey', 'Games-Howell']
  },
  rank_sum: {
    id: 'rank_sum', term: '非参数秩和检验与 Hodges-Lehmann 差', en: 'Wilcoxon / Mann-Whitney U / Kruskal-Wallis', chapterId: 'ch7',
    summary: '偏态、含离群值或有序等级数据时，将原始数值转为“排队名次（秩次）”进行比较（两独立组 Mann-Whitney U、配对 Wilcoxon 符号秩、多组 Kruskal-Wallis + Dunn 事后检验）。',
    intuition: '把血乳酸 25.0 mmol/L 极端值换成“第 100 名”，它再也无法把整组平均数拖垮！',
    redFlag: '顶刊要求非参数检验不仅报中位数 [IQR] 和 P 值，最好附带 Hodges-Lehmann 伪中位数差及 95% CI。',
    tags: ['秩和检验', '非参数', 'Mann-Whitney', 'Wilcoxon', 'Kruskal-Wallis', 'Friedman']
  },
  chi_square_fisher: {
    id: 'chi_square_fisher', term: '卡方检验、Fisher 精确与趋势卡方', en: 'Chi-square, Fisher Exact & Cochran-Armitage Trend', chapterId: 'ch8',
    summary: '分类资料比较实测频数 O 与独立期望频数 E 的偏离 χ²=Σ(O-E)²/E；期望频数 < 5 或样本量 < 40 改用 Fisher 精确检验；有序分层率递变用 Cochran-Armitage 趋势卡方。',
    intuition: '卡方值越大，说明实际发生的死亡分布偏离“完全无关随机分配”越远。',
    redFlag: '前后配对分类资料（同一批病人用药前/后或两种检测试剂对比）严禁用普通卡方，必须用 McNemar 检验！',
    tags: ['卡方检验', 'Fisher精确', 'McNemar', '趋势卡方', '四格表']
  },
  bland_altman: {
    id: 'bland_altman', term: '相关性 vs 一致性 (Bland-Altman / ICC / Kappa)', en: 'Pearson/Spearman vs Bland-Altman, ICC & Kappa', chapterId: 'ch9',
    summary: '相关系数 r 仅衡量“同增同减的线性趋势”，不代表测值相等；评估两种临床仪器或两位医生判读是否一致，定量必用 Bland-Altman 图 + ICC，定性必用 Cohen/加权 Kappa。',
    intuition: '新体温计永远比水银计高 2℃，Pearson r 满分 1.00，但临床根本不能用——Bland-Altman 一眼就能揪出 +2℃ 的系统偏倚！',
    redFlag: '方法学对比论文切忌仅报一个 Pearson r = 0.95 就宣称新仪器与金标准高度一致！',
    tags: ['相关性', 'Pearson', 'Spearman', 'Bland-Altman', 'ICC', 'Kappa']
  },

  // 模块三：回归家族与基础生存 (ch10 - ch15)
  vif: {
    id: 'vif', term: '方差膨胀因子 (VIF)', en: 'Variance Inflation Factor', chapterId: 'ch10',
    summary: '量化多因素回归中自变量间多重共线性的指标，通常 VIF < 5（严格 < 2.5 或 3）表示无严重共线性。',
    intuition: '同时把血肌酐、eGFR、CKD 分期塞进同一个回归，模型分不清功劳归谁，系数符号甚至会反转、95% CI 暴涨。',
    redFlag: '多因素回归投稿附件建议常规附带各协变量 VIF 诊断表。',
    tags: ['VIF', '共线性', '回归诊断', '线性回归']
  },
  or_vs_rr: {
    id: 'or_vs_rr', term: 'OR 高估 RR 陷阱', en: 'Odds Ratio Overestimates Risk Ratio when Outcome > 10%', chapterId: 'ch11',
    summary: '当二分类结局发生率 > 10%–15%（如 ICU 28 天死亡率 24%）时，比值比 OR 会显著偏离 1 而夸大相对风险 RR。',
    intuition: '罕见病假设只在发病率 < 10% 时成立；常见结局请用 Zou 修正泊松回归直接估计无偏 RR。',
    redFlag: '绝不能把常见结局的 OR = 0.65 口语化写成“死亡风险降低 35%”（那是 odds 不是 risk！）。',
    tags: ['OR', 'RR', '修正泊松', 'Logistic']
  },
  epv: {
    id: 'epv', term: 'EPV 法则', en: 'Events Per Variable', chapterId: 'ch11',
    summary: '二分类或生存回归中“阳性事件数 / 模型总自由度”的经验下限（≥ 10–20），防过拟合与系数发散。',
    intuition: '注意分母是“自由度 df”而不是变量数（4 分类变量占 3 个 df，4 节点 RCS 占 3 个 df）！',
    redFlag: '事件极少或完全分离时必须切换 Firth 惩罚似然回归或 Exact 精确 Logistic 回归。',
    tags: ['EPV', '过拟合', 'Firth', 'Exact']
  },
  modified_poisson: {
    id: 'modified_poisson', term: '修正泊松回归 (Modified Poisson)', en: 'Modified Poisson Regression with Robust Variance (Zou 2004)', chapterId: 'ch11',
    summary: '针对高发生率二分类结局（>10%），用泊松对数链接配合三明治稳健标准误直接无偏估计相对风险 RR 及 95% CI。',
    intuition: 'Log-binomial 常常不收敛报错，Zou 修正泊松几乎 100% 收敛且直接给出医生能读懂的 RR！',
    redFlag: '必须配合 `sandwich` 稳健方差估计，否则普通泊松标准误会偏保守。',
    tags: ['修正泊松', 'RR', 'Zou', 'sandwich']
  },
  ordinal_logistic: {
    id: 'ordinal_logistic', term: '有序 Logistic 与 Brant 比例优势检验', en: 'Ordinal Logistic (Proportional Odds) & Brant Test', chapterId: 'ch12',
    summary: '针对有序等级结局（AKI 0–3 期、卒中 mRS 0–6 分），以共同斜率估计跨等级推移的 Common OR，必须用 Brant 检验验证比例优势（平行线）假定。',
    intuition: '比把 7 个等级硬切成“好/坏”二分类多保留 30% 以上统计信息，是 NEJM 卒中与重症试验标配！',
    redFlag: '若 Brant 检验 P < 0.05 违背平行线假定，须切换部分比例优势模型或无序多分类 Multinomial 回归。',
    tags: ['有序Logistic', '比例优势', 'Brant检验', 'mRS', '多分类回归']
  },
  poisson_offset: {
    id: 'poisson_offset', term: '计数过离散、负二项与 Offset 偏移量', en: 'Overdispersion, Negative Binomial, ZINB & Offset', chapterId: 'ch13',
    summary: '计数结局（急性加重次数/VFD）当方差远大于均值（过离散）时必须由泊松升级负二项；随访时长不等必须加 `offset(log(time))` 求发病密度比 IRR；0 堆积用 ZINB。',
    intuition: '普通泊松强行假定方差=均值，遇到临床异质性会严重压低标准误狂报假阳性！',
    redFlag: '对严重右偏且 0 值堆积的住院天数或 VFD 直接跑普通线性回归是常见退稿硬伤。',
    tags: ['泊松回归', '负二项', '过离散', 'ZINB', 'Offset', 'IRR']
  },
  km_product_limit: {
    id: 'km_product_limit', term: '删失与 KM 乘积极限法', en: 'Censoring, Kaplan-Meier Product-Limit & Reverse KM', chapterId: 'ch14',
    summary: '右删失患者在失访前持续贡献风险集分母，仅在失访后退出；每个死亡点生存率按 S(tⱼ)=S(tⱼ₋₁)×(1-dⱼ/nⱼ) 连乘；中位随访时间必用 Reverse KM 法计算。',
    intuition: '切勿丢掉失访患者，也绝不能把失访当死亡——KM 法榨干了每一位删失患者的有效随访人时！',
    redFlag: '绝不可用 `median(follow_up_time)` 报告中位随访时间，必须用反推 KM 法（把删失设为事件）。',
    tags: ['KM曲线', '乘积极限法', '删失', 'Reverse KM', 'Log-rank']
  },
  ph_assumption: {
    id: 'ph_assumption', term: '等比例风险假定 (PH) 与 RMST / Win Ratio', en: 'Proportional Hazards, Schoenfeld Residuals, RMST & Win Ratio', chapterId: 'ch15',
    summary: 'Cox 回归要求两组 HR 随时间恒定，必须用 Schoenfeld 残差（cox.zph P > 0.05）验证；违背时改用分层 Cox、分段 Landmark 或 RMST；分层复合终点首选 Win Ratio。',
    intuition: 'KM 曲线交叉时硬报一个平均 HR 毫无意义，此时 RMST（多活几天）或分段 HR 才是正解！',
    redFlag: '发 Cox 论文附件必须附带 Schoenfeld 残差检验表与平滑趋势图。',
    tags: ['Cox', 'PH假定', 'Schoenfeld', 'RMST', 'Win Ratio']
  },

  // 模块四：RWS 立项、样本量与预处理 (ch16 - ch18)
  picos: {
    id: 'picos', term: 'PICOS / PECO 与 SAP 预注册', en: 'PICOS Framework, Time Zero & SAP', chapterId: 'ch16',
    summary: '分析前先锁定研究人群、精确暴露窗、对照组、结局与统计分析计划（SAP），杜绝 Time Zero 错位与 P-hacking。',
    intuition: '研究设计有时间逻辑漏洞，后面用再高阶的模型都救不回来。',
    redFlag: '严禁把入组后才发生的指标当基线暴露或基线混杂。',
    tags: ['PICOS', 'SAP', '预注册', 'MIMIC', 'NHANES']
  },
  survey_weight: {
    id: 'survey_weight', term: '复杂抽样权重 (NHANES)', en: 'Complex Survey Sampling Weights', chapterId: 'ch16',
    summary: 'NHANES 等全国代表性数据库采用分层多阶段整群抽样，所有描述与回归必须使用 R `survey` 包纳入权重、分层与 PSU。',
    intuition: '不加权算出来的是“抽中样本”，加权后才是“全国总人群无偏估计”。',
    redFlag: 'NHANES 论文未加权直接用普通 glm/coxph 跑分析极易被方法学审稿人秒拒。',
    tags: ['NHANES', '复杂抽样', 'survey']
  },
  mde: {
    id: 'mde', term: '全场景样本量与最小可检测效应量 (MDE)', en: 'Sample Size, Power & Minimum Detectable Effect', chapterId: 'ch17',
    summary: '前瞻研究需算净样本量+失访上浮(+10%–20%)；回顾性既有数据库固定样本量时，应反推 80% 把握度下的 MDE，严禁事后算 Post-hoc Power。',
    intuition: '生存分析的效能取决于“终点事件数 Events”而不是总入组人数！',
    redFlag: '切勿在阴性结果论文中报告毫无意义的“事后检验效能 Post-hoc Power”。',
    tags: ['样本量', 'PASS', 'MDE', 'DEFF', '非劣效']
  },
  mice: {
    id: 'mice', term: '多重插补 (MICE) 与 Table 1 规范', en: 'Multiple Imputation by Chained Equations (Rubin Rules)', chapterId: 'ch18',
    summary: 'MAR 假定下生成 m=20 套完整数据集分别建模再用 Rubin 法则合并系数与方差，保留插补不确定性；插补模型必须包含结局变量 Y！',
    intuition: '均值填补会人为压扁方差制造假阳性；MICE 相当于做 20 次平行宇宙实验再合并总误差。',
    redFlag: '发 MICE 论文必须在敏感性分析中配套未插补的完整病例分析（Complete-case）互验！',
    tags: ['缺失值', 'MICE', 'Rubin', 'Table 1', 'STROBE']
  },

  // 模块五：混杂控制与因果推断 (ch19 - ch24)
  confounding: {
    id: 'confounding', term: '混杂偏倚与碰撞偏倚 (Collider)', en: 'Confounding vs Collider Stratification Bias', chapterId: 'ch19',
    summary: '混杂因子同时是暴露和结局的原因（必调）；碰撞因子同时受暴露与结局/未测量因素影响（绝对禁调，调了会无中生有制造虚假关联）。',
    intuition: '分清混杂、中介和碰撞，是真实世界因果推断与普通回归的分水岭。',
    redFlag: '严禁把暴露后的并发症（如 ICU 二次感染）当基线混杂塞进多因素回归！',
    tags: ['混杂', '碰撞偏倚', 'Collider', '辛普森悖论']
  },
  dag: {
    id: 'dag', term: '有向无环图 (DAG) 与 Δβ 筛变量法', en: 'DAG Backdoor Criterion & Change-in-Estimate (≥10%)', chapterId: 'ch19',
    summary: '基于医学先验绘制 DAG 锁定最小充分调整集；可在合法混杂池中辅以 Δβ ≥ 10% 效应变化法精简协变量，彻底告别“单因素 P<0.05 进多因素”与 Table 2 谬误。',
    intuition: '统计软件不知道肌酐高是原因还是结果，只有 DAG 能把临床医学知识翻译成变量筛选铁律。',
    redFlag: '勿将主模型中其他混杂协变量的系数当成各自独立的因果效应解读（Table 2 谬误）。',
    tags: ['DAG', 'Δβ', '变量筛选', 'Table 2谬误']
  },
  smd: {
    id: 'smd', term: '标准化均数差 (|SMD| < 0.10) 与 Love Plot', en: 'Standardized Mean Difference & Common Support', chapterId: 'ch20',
    summary: '不受样本量影响的组间基线差异指标，PSM/IPTW 中以 |SMD| < 0.10 为均衡金标准，须配套 Love Plot 与 PS 镜像重叠分布图。',
    intuition: '匹配后样本量变小导致 P 值轻易 > 0.05，只有 SMD 能诚实反映基线是否真正拉平！',
    redFlag: '仅凭匹配后 Table 1 的 P > 0.05 宣称基线已均衡是 PSM 审稿头号雷区。',
    tags: ['SMD', 'Love Plot', 'PSM', 'Positivity']
  },
  stabilized_weights: {
    id: 'stabilized_weights', term: '稳定 IPTW、重叠加权 (OW) 与双重稳健', en: 'Stabilized IPTW, Overlap Weighting & Doubly Robust', chapterId: 'ch21',
    summary: 'IPTW 估计全人群 ATE（须稳定化与 1%/99% 截断）；重叠加权 OW 估计临床均势人群 ATO，无极值权重且实现精确 0 差异；双重稳健在加权模型中再调核心混杂实现双保险。',
    intuition: '不丢弃任何一例样本，且 OW 天然聚焦临床最拿不准用不用药的重叠人群，近年风靡 JAMA/BMJ！',
    redFlag: '加权回归必须使用三明治稳健方差（`robust = TRUE` / `survey`），否则 P 值严重假阳性！',
    tags: ['IPTW', '重叠加权', 'OW', 'ATE', 'ATO', '双重稳健']
  },
  immortal_time: {
    id: 'immortal_time', term: '不死时间偏倚与目标试验模拟 (TTE)', en: 'Immortal Time Bias & Target Trial Emulation (CCW)', chapterId: 'ch22',
    summary: '当随访起点早于用药确认时间，用药组在用药前天然不能死亡而制造虚假保护；需用 Target Trial 7 要素 + 克隆-删失-加权（CCW）或 Landmark 彻底对齐 Time Zero。',
    intuition: '能撑到第 3 天用上药的人前 3 天肯定活着——白送的存活时间会把毒药都算成神药！',
    redFlag: 'CCW 克隆后样本量翻倍，绝不能直接用模型默认标准误，必须按患者 ID 聚类 Bootstrap 求 95% CI！',
    tags: ['不死时间偏倚', 'Target Trial', 'TTE', 'CCW', 'Landmark']
  },
  time_varying_confounding: {
    id: 'time_varying_confounding', term: '治疗-混杂反馈环与边缘结构模型 (MSM)', en: 'Time-Varying Confounding, MSM & Parametric G-formula', chapterId: 'ch23',
    summary: '昨日干预影响今日乳酸/MAP，今日指标又决定今日给药并影响死亡；MSM 用逐日连乘稳定 IPTW×IPCW 剪断反馈箭头，G-formula 可直接模拟动态阈值床旁给药方案。',
    intuition: '面对反馈环，传统回归调了截断疗效、不调残留混杂——唯独 MSM / G-formula 破解此死局！',
    redFlag: '必须核查每日累积稳定权重分布均值 ≈ 1 并报告 99%/95% 截断敏感性分析。',
    tags: ['MSM', '时依混杂', 'G-formula', 'IPCW', '反馈环']
  },
  quasi_exp: {
    id: 'quasi_exp', term: '工具变量 (IV)、双重差分 (DID) 与 ITS', en: 'Instrumental Variables, DID Parallel Trend & ITS', chapterId: 'ch24',
    summary: '面对未测量混杂借力外生冲击：处方偏好 IV 需满足第一阶段 F > 10；政策前后 DID 必验平行趋势事件研究图；单队列 ITS 必校正序列自相关并画反事实虚线。',
    intuition: '当数据库压根没记关键混杂，准实验设计利用自然界的“类随机冲击”杀出血路！',
    redFlag: 'DID 不做平行趋势检验、ITS 不校正时间序列自相关，均会被审稿人一票否决。',
    tags: ['IV', '工具变量', 'DID', '平行趋势', 'ITS']
  },

  // 模块六：交互与中介 (ch25 - ch26)
  additive_interaction: {
    id: 'additive_interaction', term: '亚组 P for interaction 与相加交互 (RERI/AP/SI)', en: 'Multiplicative vs Additive Interaction (RERI, AP, SI)', chapterId: 'ch25',
    summary: '亚组异质性唯一判据是 P for interaction；生物学协同与公共卫生获益必算相加交互 RERI（基准0）、AP（基准0）、SI（基准1）及 95% CI，连续变量画交互边际曲线。',
    intuition: '单亚组 P=0.01 另一组 P=0.15 不代表疗效不同；而 RERI > 0 直接证明两因素 1+1>2 协同致病！',
    redFlag: '森林图比值轴（OR/HR）必须用对数刻度（Log Scale）且独立列出 P for interaction 列！',
    tags: ['相加交互', 'RERI', 'AP', 'SI', 'P for interaction', '森林图']
  },
  causal_mediation: {
    id: 'causal_mediation', term: '反事实因果中介 (NDE/NIE/四向分解) 与 ρ 敏感性', en: 'Causal Mediation, Four-Way Decomposition & ρ Sensitivity', chapterId: 'ch26',
    summary: '在 Logistic/Cox 及存在暴露-中介交互时，将总效应严格分解为 NDE、NIE、中介比例 PM 及 VanderWeele 四向分解，并必配 Bootstrap 95% CI 与未测量混杂 ρ 敏感性图。',
    intuition: '不仅回答“有没有效”，更量化“百分之多少的获益是通过降低第 3 天炎症风暴实现的”。',
    redFlag: '审稿必查：严禁横断面同时间指标硬做中介，且必须附上误差相关 ρ 归零敏感性曲线图！',
    tags: ['中介效应', 'NDE', 'NIE', '四向分解', 'CMAverse', '敏感性ρ']
  },

  // 模块七：复杂结局与纵向动态 (ch27 - ch31)
  competing_risk: {
    id: 'competing_risk', term: '竞争风险 (sHR + csHR 双报告) 与 Time-scale Cox', en: 'Competing Risks CIF/Fine-Gray, Attained Age & ISM', chapterId: 'ch27',
    summary: '死亡阻碍拔管/复发时，传统 1-KM 严重高估发生率，须画 CIF 曲线做 Gray 检验并同时报告 Fine-Gray sHR（预后）与 Cause-Specific csHR（病因）；慢病队列推荐实际年龄轴。',
    intuition: '死掉的人不可能再拔管——把死者当普通失访删失会凭空制造虚高的拔管成功率！',
    redFlag: '非致死结局且伴 >5% 竞争死亡率时，严禁直接用普通 KM 与普通 Cox 代替竞争风险分析。',
    tags: ['竞争风险', 'Fine-Gray', 'CIF', 'sHR', 'csHR', 'Time-scale', 'ISM']
  },
  rcs: {
    id: 'rcs', term: '限制性立方样条 (RCS)、GAM 与拐点分析', en: 'Restricted Cubic Splines, GAM & Two-Piecewise Threshold', chapterId: 'ch28',
    summary: '平滑刻画 U/J/L 型非线性剂量-反应关系，节点数（3–5）按 AIC 最小客观选定；同时报告 P-overall 与 P-non-linear，并用两分段回归 + 似然比检验锁定精确临床拐点。',
    intuition: '生理指标天生呈 U 型（过干过湿都伤肾），生硬切四分位会抹杀真实安全谷底！',
    redFlag: 'RCS 图必须叠加底层人群分布直方图/密度图并标出参考点竖线与双 P 值！',
    tags: ['RCS', 'GAM', '非线性', '拐点', 'rms', 'mgcv']
  },
  lmm_gee: {
    id: 'lmm_gee', term: '纵向混合模型 (LMM/GLMM) vs GEE', en: 'Linear Mixed-Effects Models vs GEE', chapterId: 'ch29',
    summary: '处理同一患者连续多日重复测量自相关：LMM 估计个体随机轨迹且耐受 MAR 缺失，GEE 估计群体平均边际效应且对相关结构稳健；核心看 Group × Time 交互项。',
    intuition: '连续 7 天测 SOFA 绝不能做 7 次独立 t 检验，必须用 LMM 或 GEE 捕捉动态斜率差异！',
    redFlag: '纵向折线图下方必须标注每天在组有效样本量 n，防幸存者偏差误导读者。',
    tags: ['LMM', 'GEE', '重复测量', '纵向分析', 'ICC', 'emmeans']
  },
  gbtm: {
    id: 'gbtm', term: '潜类别轨迹模型 (GBTM/LCGM) 与 LPA', en: 'Group-Based Trajectory Modeling & Latent Profile Analysis', chapterId: 'ch30',
    summary: '从动态监测指标中无监督挖掘临床演变亚表型；定类必须给出 1–6 类拟合指标全表（BIC、AvePP > 0.70、Entropy > 0.70/0.80、OCC > 5、最小组占比 ≥ 5%）。',
    intuition: '把同一基线患者的静态快照升级为“快速缓解 vs 持续恶化”的动态演变电影！',
    redFlag: '轨迹论文若不放 1–6 类 BIC/Entropy/AvePP 比较附表，几乎必被审稿人打回补做。',
    tags: ['GBTM', 'LCGM', '轨迹模型', 'LPA', 'Entropy', 'AvePP']
  },
  joint_modeling: {
    id: 'joint_modeling', term: '纵向-生存贝叶斯联合动态预测 (JMbayes2)', en: 'Bayesian Joint Modeling for Dynamic Prediction', chapterId: 'ch31',
    summary: '将纵向 LMM 去噪轨迹与生存/竞争风险子模型通过共享随机效应耦合，支持当前值/变化斜率/累积负荷关联，随新化验到来实时刷新个体生存概率并评 tvAUC(t, Δt)。',
    intuition: '不仅看今天乳酸有多高，更看上升斜率有多陡，实现真正意义上的 ICU 床旁实时动态预警！',
    redFlag: '动态预测评价必须标明界标时刻 t 与预测视窗 Δt，严禁泄露 t 之后的未来化验信息。',
    tags: ['动态预测', '联合模型', 'JMbayes2', 'tvAUC']
  },

  // 模块八：预测模型与 ML (ch32 - ch34)
  riley_smote: {
    id: 'riley_smote', term: 'Riley 样本量与 SMOTE 校准崩盘陷阱', en: 'Riley Sample Size (BMJ 2020) & SMOTE Calibration Distortion', chapterId: 'ch32',
    summary: 'TRIPOD+AI 推荐用 pmsampsize 按 Riley 四准则精确核算预测模型样本量；盲目用 SMOTE 过采样会抬高先验发生率导致预测概率全线虚高、校准曲线崩溃！',
    intuition: '真实发生率 5% 被 SMOTE 硬配成 50:50，模型就会以为满大街病人都有 50% 死亡风险！',
    redFlag: '临床概率预测模型通常无需 SMOTE；若使用重采样必须强制执行截距/斜率重校准（Recalibration）。',
    tags: ['Riley', 'SMOTE', '不平衡数据', 'LASSO', 'TRIPOD+AI']
  },
  calibration_dca: {
    id: 'calibration_dca', term: '柔性校准曲线、DCA 决策曲线与 SHAP', en: 'Flexible Calibration, DCA/CIC, NRI/IDI & SHAP', chapterId: 'ch34',
    summary: '预测模型评价四驾马车：区分度（ROC/PR + DeLong）、校准度（Loess 曲线 + 截距/斜率/Brier）、临床实用性（DCA/CIC 净获益）与可解释性（SHAP 四联图）。',
    intuition: '把所有死亡率都错估成 2 倍时 AUC 依然满分，唯有校准曲线与 DCA 能揪出“看着高分却不能用”的模型！',
    redFlag: 'SHAP 解释的是特征对预测值的边际贡献，绝不可直接解读为因果治疗靶点！',
    tags: ['校准曲线', 'DCA', 'CIC', 'SHAP', 'Brier', 'Nomogram']
  },

  // 模块九：贝叶斯、多中心与敏感性 (ch35 - ch40)
  bayesian_cri: {
    id: 'bayesian_cri', term: '贝叶斯 95% CrI、MCMC 诊断与三先验敏感性', en: 'Bayesian Credible Interval, R-hat, PPC & 3-Prior Sensitivity', chapterId: 'ch35',
    summary: '后验分布直接给出真实效应的 95% CrI 与临床获益概率 P(OR<1)、P(MCID)；必须配齐 MCMC R̂<1.01、ESS>1000、PPC 及怀疑/中立/乐观三先验山脊对比图。',
    intuition: '告别“P=0.06 无意义”的尴尬，直接告诉临床医生“降低死亡率的概率高达 96.4%”！',
    redFlag: '发贝叶斯论文严禁只用单一平坦先验，必须展示三先验敏感性对比与 MCMC 收敛证明。',
    tags: ['贝叶斯', 'CrI', 'brms', 'MCMC', 'Rhat', 'PPC', 'ROPE']
  },
  center_icc_mor: {
    id: 'center_icc_mor', term: '多中心聚类 (ICC / MOR / Shared Frailty)', en: 'Multi-Center Clustering, Median Odds Ratio & Frailty', chapterId: 'ch36',
    summary: '多医院患者嵌套于同一中心存在组内聚集性，可用中心 ICC 或中位优势比（MOR）量化，并用随机截距 GLMM、Shared Frailty Cox 或聚类稳健标准误严控。',
    intuition: 'MOR = 1.45 直观表示：把同一个病人随机换到另一家死亡率更高的医院，死亡优势平均增加 45%！',
    redFlag: '多中心数据库忽略医院层级聚集直接跑普通回归，会人为压低标准误导致假阳性。',
    tags: ['多中心', 'Frailty', 'ICC', 'MOR', 'GLMM', 'coxme']
  },
  e_value: {
    id: 'e_value', term: 'E-value 与 8 维敏感性分析武器库', en: 'E-value for Unmeasured Confounding & 8-Dim Robustness', chapterId: 'ch37',
    summary: '量化需要多强的未测量混杂才能把当前主效应及 95% CI 边界拉回无效值 1.0，并与 8 维稳健性检验（完整病例/多加权/Landmark/阴性对照等）组成防拒稿装甲。',
    intuition: '把“观察性研究总有未测量混杂”的空泛批评，转化为精确的定量防御盾牌！',
    redFlag: '必须同时报告点估计 E-value 和更靠近 1.0 那侧 95% CI 边界的 E-value！',
    tags: ['E-value', '敏感性分析', '稳健性', '阴性对照']
  }
};

export const CONCEPT_LIST = Object.values(CONCEPTS);
