// 模块一（第 1–4 章：统计学底层直觉与概率分布基石）与模块二（第 5–9 章：经典假设检验全解）
export const CHAPTERS_M1_M2 = [
  {
    id: 'ch1', num: 1, moduleId: 'm1', level: '零基础',
    title: '总体与样本、变量类型与数据集中/离散趋势',
    subtitle: '为什么右偏的血乳酸不能报均数±标准差？从数据本质建立统计第一直觉',
    prerequisites: [],
    storyline: {
      primary: '打开 sepsis_aki（N=4,800）原始病历表：患者年龄近似对称（64.2 ± 13.8 岁），但入 ICU 血乳酸峰值呈明显右偏（中位数 3.4 [IQR 2.1–5.8] mmol/L，个别休克患者高达 18 mmol/L），死亡状态为二分类，AKI 分为 1/2/3 有序等级。'
    },
    intuition: {
      bam: 'Bam! 统计方法选错 80% 源于没看清变量类型与分布偏态——均数像“对极值极其敏感的杠杆”，1 个极重休克患者就能把全科平均乳酸拉偏；中位数像“排好队站正中间的人”，稳如泰山！',
      sections: [
        {
          heading: '1. 为什么统计学存在？——总体（Population）与样本（Sample）的鸿沟',
          body: '我们真正想知道的是“全天下所有脓毒症合并 AKI 患者（总体）”的真实死亡率 `π` 和真实平均乳酸 `μ`，但临床上只能收集到 12 家医院的 4,800 例患者（样本）。**描述统计**负责把这 4,800 人的特征忠实讲清楚；**推断统计**负责用样本统计量（`p`、`x̄`）去反推总体参数（`π`、`μ`），并诚实标出抽样误差有多大。'
        },
        {
          heading: '2. 为什么必须先分清五大临床变量类型？',
          body: '不同变量承载的数学信息量天差地别：\n• **连续数值变量（定量）**：如年龄、MAP、血乳酸，可加减乘除，信息量最大；\n• **二分类变量**：如 28 天存活/死亡（0/1），只能算频数与率；\n• **无序多分类**：如感染部位（肺部/腹腔/泌尿/血流），无大小顺序，建模必须拆成哑变量；\n• **有序等级变量**：如 AKI 1/2/3 期、心功能 I–IV 级，有高低顺序但间距不等，适合秩和检验或有序 Logistic；\n• **生存时间变量**：同时包含“随访时长 + 是否发生终点/删失”，必须用生存分析！'
        },
        {
          heading: '3. 深度原理解析：为什么偏态数据必须用 Median [IQR] 而非 Mean ± SD？',
          body: '详见 [[central_dispersion]]：方差 `s² = Σ(xᵢ - x̄)² / (n - 1)` 对每个数据点到均数的距离取**平方**！这意味着一个血乳酸 `18 mmol/L` 的极端患者，对均数和标准差的拉扯权重是普通患者的几十倍，甚至会导致 `SD > Mean`（按 `Mean ± 1.96 SD` 推算居然出现“负血乳酸”的医学笑话！）。而**中位数（P50）与四分位距（IQR = P25 至 P75）**只取决于排序位置，完全免疫两端 25% 极值污染！此外，跨量纲比较波动大小（如比较血肌酐与血钠谁波动更大）时，用无量纲的**变异系数 `CV = (SD / Mean) × 100%`**。'
        }
      ]
    },
    companionTests: [
      { name: '分布偏度与异常极值核查', threshold: '结合直方图形态与偏度 |Skewness| < 1 判定近似对称；生理边界无负数或录入错位', purpose: '在出 Table 1 前决定每个连续变量报 Mean±SD 还是 Median [IQR]', planB: '明显右偏（如乳酸、CRP、住院天数、费用）一律报 Median [IQR]' },
      { name: '变量编码与数据类型核查', threshold: '分类变量转为 factor 并锁定参照组，有序变量标记 ordered', purpose: '避免软件把“1/2/3 感染部位编码”误当连续数字算平均数', planB: '用 R `skimr::skim()` 跑全表体检' }
    ],
    paperSuite: {
      main: ['Table 1：按分布形态规范呈现 Mean±SD、Median [IQR] 与 n (%)'],
      supplementary: ['Supp Figure：核心连续暴露与偏态生物标志物的分布直方图']
    },
    chartChecklist: [
      { item: '偏态指标必须写明“中位数 (P25–P75)”或“Median [IQR]”，并在表注解释 IQR 是四分位间距还是 P25–P75 区间', redFlag: '低级硬伤：把严重右偏的 ICU 住院天数报成 5.1 ± 7.4 天（SD 比 Mean 还大！）' }
    ],
    sensitivity: [
      { name: '对数几何均数对照', detail: '对于对数正态分布的抗体滴度或炎症因子（IL-6），可同步核查 log 转换后的几何均数与 95% CI。' }
    ],
    rCode: {
      title: 'R 实战：全表变量体检、偏度峰度计算与正态/偏态描述汇总',
      packages: ['tidyverse', 'skimr', 'moments'],
      code: `library(tidyverse)
library(skimr)
library(moments)

# 1. 全表体检（一眼看变量类型、缺失率、均数/SD、P25/P50/P75 与迷你直方图）
skim(sepsis_clean)

# 2. 计算偏度(Skewness)与变异系数(CV)辅助判定分布对称性
sepsis_clean %>%
  summarise(
    age_mean = mean(age, na.rm = TRUE), age_sd = sd(age, na.rm = TRUE),
    age_skew = skewness(age, na.rm = TRUE),
    lac_med  = median(lac_peak, na.rm = TRUE),
    lac_p25  = quantile(lac_peak, 0.25, na.rm = TRUE),
    lac_p75  = quantile(lac_peak, 0.75, na.rm = TRUE),
    lac_skew = skewness(lac_peak, na.rm = TRUE),
    lac_cv   = sd(lac_peak, na.rm = TRUE) / mean(lac_peak, na.rm = TRUE) * 100
  )`
    },
    searchKeywords: ['总体', '样本', '变量类型', '均数', '中位数', '标准差', 'SD', 'IQR', '四分位距', '变异系数', '偏态', '描述统计']
  },
  {
    id: 'ch2', num: 2, moduleId: 'm1', level: '零基础',
    title: '正态分布、标准正态（Z 分布）与医学正常参考值范围',
    subtitle: '彻底读懂钟形曲线 68-95-99.7% 面积法则、Z 分数标准化与 Q-Q 图几何原理',
    prerequisites: ['central_dispersion', 'normal_dist'],
    storyline: {
      primary: '在 sepsis_aki 中，血红蛋白与年龄近似服从正态分布；如何利用 μ±1.96σ 计算 95% 医学参考值范围？为何 N=4,800 时 Shapiro-Wilk 对年龄也给出 P<0.001？用 Q-Q 图一眼破案！'
    },
    intuition: {
      bam: 'Bam! 正态分布不是数学家编出来的——它是自然界无数微小独立影响叠加后的必然归宿！只要知道均数 μ 和标准差 σ，你就能不查原始数据直接算出任意区间里站了百分之多少的病人！',
      sections: [
        {
          heading: '1. 为什么正态分布由 μ 和 σ 两个数字完全掌控？',
          body: '正态曲线关于 `μ` 左右严格对称，单峰居中：**`μ` 决定曲线左右平移的位置，`σ` 决定曲线的胖瘦高矮**（`σ` 越小数据越集中，曲线越尖瘦）。详见 [[normal_dist]]：\n• `μ ± 1.00 σ` 覆盖 **68.27%** 的个体；\n• **`μ ± 1.96 σ` 覆盖 95.00% 的个体**（医学最常用的双侧 95% 正常参考值范围由来！）；\n• `μ ± 2.58 σ` 覆盖 **99.00%** 的个体。'
        },
        {
          heading: '2. 为什么要做 Z 变换（标准正态分布 N(0, 1)）？',
          body: '血压单位是 mmHg、白蛋白是 g/L、血肌酐是 μmol/L，量纲完全不同怎么比谁更异常？通过 **`Z = (X - μ) / σ`**，把任意指标变成“距离均值几个标准差”的纯数字！例如某患儿身高 Z-score = -2.3，瞬间就知道他低于同龄均值 2.3 个标准差（处于最矮 1% 区间）——在多因素回归中把连续变量标准化为 Z-score，就能直接比较不同指标“每增加 1 个 SD”的效应强弱！'
        },
        {
          heading: '3. 怎么科学判断数据是否正态？——读懂 Q-Q 图与大样本检验失灵',
          body: '• **Q-Q 图（Quantile-Quantile Plot）原理**：横轴是“如果数据完美正态应有的理论分位数”，纵轴是“你实测数据的实际分位数”。如果散点紧贴 45° 直线，就是完美正态；如果两端向上翘成 U 形，就是明显右偏！\n• **[[normality_large_n]]**：小样本（N < 50）可参考 Shapiro-Wilk 检验（P > 0.05 视为近似正态）；但真实世界研究 N > 3000 时，哪怕极其微小的偏离也会触发 P < 0.001，此时**必须以直方图 + Q-Q 图 + 偏度峰度综合判定**！'
        }
      ]
    },
    companionTests: [
      { name: 'Q-Q 图 + 直方图视觉正态性诊断', threshold: 'Q-Q 散点贴近 45° 参考线，|Skewness| < 1 且 |Excess Kurtosis| < 2', purpose: '在大样本 RWS 中替代过于敏感的 Shapiro-Wilk 检验', planB: '明显右偏时可取 log 转换检查是否服从对数正态分布，或直接改用非参数检验' },
      { name: 'Shapiro-Wilk / Kolmogorov-Smirnov 检验', threshold: '小样本（n < 50–100）时 P > 0.05 提示无显著偏离正态', purpose: '小样本参数检验（t 检验/ANOVA）前的常规规范核查', planB: '大样本不以 P < 0.05 一票否决正态性，结合中心极限定理与图形判断' }
    ],
    paperSuite: {
      main: ['Methods 中说明正态性评估方法（如视觉检视直方图/Q-Q 图结合 Shapiro-Wilk 检验）'],
      supplementary: ['Supp Figure：核心连续指标的直方图与 Q-Q 图诊断组合图']
    },
    chartChecklist: [
      { item: '制定单侧异常指标（如血乳酸只怕高不怕低）的 95% 正常参考值范围时，单侧截断值是 `μ + 1.645 σ`（正态）或 `P95`（偏态），绝非双侧 `1.96 σ`！', redFlag: '反例：对右偏的血乳酸用 Mean ± 1.96 SD 算参考范围，算出下限为 -1.2 mmol/L！' }
    ],
    sensitivity: [
      { name: '原始尺度 vs 对数转换尺度验证', detail: '对轻中度右偏指标对比原始值与 `log2` 转换后的建模稳定性。' }
    ],
    rCode: {
      title: 'R 实战：Q-Q 图诊断、Shapiro-Wilk 检验、Z-score 标准化与 95% 参考范围',
      packages: ['ggplot2', 'dplyr'],
      code: `library(ggplot2)
library(dplyr)

# 1. 绘制 Q-Q 图对比正态指标(age)与右偏指标(lac_peak)
ggplot(sepsis_clean, aes(sample = age)) +
  stat_qq(alpha = 0.3, color = "#0d5c63") + stat_qq_line(color = "#d97706", linewidth = 1) +
  labs(title = "Normal Q-Q Plot: Age (Approximately Normal)") + theme_classic()

# 2. 小样本子集做 Shapiro-Wilk 检验（注意 N>5000 时 shapiro.test 会报错）
shapiro.test(sample(sepsis_clean$age, 100))

# 3. 连续指标 Z-score 标准化（用于回归中比较“每增加 1 SD”的效应量）
sepsis_clean <- sepsis_clean %>%
  mutate(z_sofa = as.numeric(scale(sofa_d1)), z_lac = as.numeric(scale(lac_peak)))

# 4. 偏态指标用百分位数法计算单侧 95% 参考上限（P95）
quantile(sepsis_clean$lac_peak, probs = c(0.025, 0.95, 0.975), na.rm = TRUE)`
    },
    searchKeywords: ['正态分布', 'Z分布', 'Z-score', '标准正态', '参考值范围', '1.96', 'Q-Q图', 'Shapiro-Wilk', '正态性检验']
  },
  {
    id: 'ch3', num: 3, moduleId: 'm1', level: '零基础',
    title: '抽样分布、标准差（SD）vs 标准误（SE）、t 分布与 95% 置信区间',
    subtitle: '彻底终结 SD 与 SE 世纪混淆，用中心极限定理与 t 分布厚尾直觉看透 95% CI',
    prerequisites: ['normal_dist', 'sd_vs_se', 'clt_t_dist'],
    storyline: {
      primary: '从 sepsis_aki 总体中反复抽取 n=30 和 n=300 的样本算平均年龄：个体年龄标准差 SD 始终稳定在 ~13.8 岁，但样本均数的标准误 SE 却从 2.52 岁骤降到 0.80 岁，95% 置信区间宽度瞬间缩小 3 倍！'
    },
    intuition: {
      bam: 'Bam! 记住一句救命口诀：SD 回答“病人和病人之间差多远”，SE 回答“我算出的平均数离上帝真值有多准”！样本量再大，病人个体差异（SD）不会消失，但均数估计误差（SE）会无限趋近于 0！',
      sections: [
        {
          heading: '1. 深度剖析：SD 与 SE 为什么绝对不能混用？',
          body: '详见 [[sd_vs_se]]：\n• **标准差 `SD`**：衡量单个病人围绕均数的离散度。无论你收 50 个还是 50,000 个脓毒症病人，年龄 SD 永远在 14 岁左右——因此 **Table 1 描述人群特征必须报 `Mean ± SD`**！\n• **标准误 `SE = SD / √n`**：假想你把同一项研究重复抽样 1,000 次，每次算出一个样本均数，这 1,000 个样本均数自身的标准差就是 SE！它专门用来算 **95% 置信区间**和做假设检验。把 Table 1 写成 `Mean ± SE` 是顶刊严打的视觉欺骗！'
        },
        {
          heading: '2. 中心极限定理（CLT）与为什么小样本要用 t 分布？',
          body: '详见 [[clt_t_dist]]：\n• **中心极限定理（统计学的奇迹）**：即使单个患者的住院天数严重右偏，只要样本量足够大（通常 `n ≥ 30–50`），反复抽样得到的**样本均数分布**依然会自动收敛为漂亮的正态分布！这就是大样本下参数检验如此稳健的底层密码。\n• **为什么发明 t 分布（戈塞特/啤酒厂故事）？**：现实中总体真实标准差 `σ` 未知，我们只能用样本 `s` 代替。样本量 `n` 很小时，样本 `s` 自己也估算得不准，带来额外不确定性——于是 **t 分布**根据**自由度 `df = n - 1`** 把正态曲线的两侧尾巴垫厚（如 `df = 5` 时 95% 临界值高达 `2.57` 而非 `1.96`）；当 `n > 100` 时，t 分布几乎完全重合于标准正态 Z 分布！'
        },
        {
          heading: '3. 95% 置信区间（95% CI）的真正含义',
          body: '公式：`样本均数 ± t_{0.025, df} × SE`。严格来说，若把同样抽样与计算重复 100 次，约有 95 条算出的区间会成功套住未知的总体真值 `μ`。**区间越窄，说明估计越精准**；临床解读时直接看 95% CI 两端是否包含无效值（差值 0 或比值 1）以及临床意义界值！'
        }
      ]
    },
    companionTests: [
      { name: '样本量与自由度充足性核查', threshold: 'n < 30 时严密检查原分布正态性并采用 t 分布精确临界值；n ≥ 30 依托 CLT 对轻度偏态稳健', purpose: '确保 95% CI 覆盖率真正达到 95%', planB: '极小样本且严重偏态时，使用非参数 Bootstrap（重抽样 2000 次）构造 BCa 95% 置信区间！' }
    ],
    paperSuite: {
      main: ['Table 1 描述个体变异一律用 Mean ± SD；效应量对比表（均数差/率差/OR/HR）一律用 点估计值 (95% CI)'],
      supplementary: ['非正态极小样本均值/中位数差值可补充 Bootstrap 95% CI']
    },
    chartChecklist: [
      { item: '在柱状图/折线图上画误差棒（Error Bar）时，图注必须明确写清误差棒代表的是 **SD、SE 还是 95% CI**！', redFlag: '审稿人最讨厌：画了一排误差棒却不写是 SD 还是 SE，或在描述个体分布时故意画极短的 SE 显得数据整齐！' }
    ],
    sensitivity: [
      { name: '解析公式 95% CI vs Bootstrap 95% CI 互验', detail: '用 2,000 次自助法重抽样验证非对称分布指标的置信区间稳健性。' }
    ],
    rCode: {
      title: 'R 实战：计算 SD、SE、t 分布 95% CI 与非参数 Bootstrap 95% CI',
      packages: ['boot', 'dplyr'],
      code: `library(boot)

# 1. 同一变量对比 SD（个体变异）与 SE（均数精度）及 t 分布 95% CI
x <- na.omit(sepsis_clean$age)
n <- length(x); m <- mean(x); s <- sd(x); se <- s / sqrt(n)
ci_95 <- m + c(-1, 1) * qt(0.975, df = n - 1) * se
c(Mean = m, SD = s, SE = se, CI_low = ci_95[1], CI_high = ci_95[2])

# 2. 严重偏态指标（血乳酸中位数）：用 Bootstrap 2000 次求精准 95% CI
boot_med <- boot(na.omit(sepsis_clean$lac_peak), statistic = function(d, i) median(d[i]), R = 2000)
boot.ci(boot_med, type = "perc")`
    },
    searchKeywords: ['SD', 'SE', '标准差', '标准误', '中心极限定理', 'CLT', 't分布', '自由度', '95%CI', '置信区间', 'Bootstrap']
  },
  {
    id: 'ch4', num: 4, moduleId: 'm1', level: '零基础',
    title: '假设检验底层逻辑——H₀/H₁、信噪比、P 值、两类错误（α/β）与 MCID',
    subtitle: '打通所有统计检验的“任督二脉”：信号÷噪音通用法则与告别唯 P 值论',
    prerequisites: ['clt_t_dist', 'hypothesis_test', 'mcid'],
    sandboxId: 'pvalue_ci',
    storyline: {
      primary: '检验早期干预是否降低 sepsis_aki 28 天死亡率（21.0% vs 26.8%，ARR = 5.8%）：先立“无罪推定 H₀：两组死亡率相等”，计算信噪比 Z = -4.70，P < 0.001；若假设该干预为高成本/有创策略并预设 MCID = 3.0%（低风险低成本干预通常取 1%–2%），95% CI 与点估计均超阈值，兼具统计显著与临床价值！'
    },
    intuition: {
      bam: 'Bam! 别被几十种检验公式吓晕——从 t 检验、Z 检验到回归 Wald 检验，底层全都是同一句公式：`检验统计量 = 信号（观察到的差异） ÷ 噪音（抽样标准误）`！信号远压过噪音，P 值就小到足以推翻 H₀！',
      sections: [
        {
          heading: '1. 假设检验四步反证法（法庭“无罪推定”直觉）',
          body: '① **提出零假设 `H₀`（无差异/无罪）**与备择假设 `H₁`（有差异/有罪）；\n② **计算检验统计量（信噪比）**：衡量当前样本差异偏离 `H₀` 有多少个标准误；\n③ **求 P 值**：在“假如 `H₀` 真的成立（药完全无效）”的平行宇宙里，光靠随机抽样撞出比今天更极端结果的概率；\n④ **小概率反证决策**：若 `P < α (0.05)`，说明“巧合的概率太小了”，于是拒绝 `H₀`！详见 [[hypothesis_test]]。'
        },
        {
          heading: '2. Ⅰ类错误（α）、Ⅱ类错误（β）与把握度（Power）的跷跷板',
          body: '• **Ⅰ类错误 `α`（假阳性 / 冤枉好人）**：药其实无效，却误判有效（常规死守 `α = 0.05`）；\n• **Ⅱ类错误 `β`（假阴性 / 放走真凶）**：药其实有效，却因样本量不够误判“无统计学意义”；\n• **统计把握度 `Power = 1 - β`**：当真疗效存在时你能成功抓住它的概率（临床设计常规要求 ≥ 80% 或 90%）。固定样本量下压低 `α` 会推高 `β`，**唯一同时降低两类错误的办法就是扩大样本量或降低测量噪音！**'
        },
        {
          heading: '3. 统计显著 vs 临床意义（MCID）：真实顶刊和循证医学里，MCID 是怎么定的？',
          body: '详见 [[mcid]]：大样本下 0.4 mmHg 血压差也能 P < 0.001，必须用 95% CI 对照 MCID 判断实用价值。**切记：全因死亡率并没有全国统一的固定 MCID（如 3% 仅作演示举例），真实循证医学按结局类型与利弊权衡确定：**\n• **硬终点（全因死亡率）——取决于干预代价与风险**：对于**低风险、低成本干预**（如平衡晶体液 vs 生理盐水、体位管理、流程优化），ICU 顶刊（*JAMA / AJRCCM / ICM* 对 ANDROMEDA-SHOCK、BaSICS、PLUS 等试验的贝叶斯再分析）通常将 **ARR ≥ 1%–2%（NNT = 50–100）** 就视为极具临床价值；而对于**高创伤、高并发症风险或极高费用干预**（如 ECMO、早期 CRRT、昂贵靶向药），才常设定 **ARR ≥ 3%–5%** 以上阈值以抵消风险代价。*(注：很多 RCT 样本量估算写 5%–8%，往往是经费妥协下的“可行效应量 Feasible effect”，而非真正 MCID！)*\n• **连续量表/功能终点（MCID 概念发源地，Jaeschke 1989）**：采用三大权威法确定——① **锚定法（Anchor-based，金标准）**：以患者主观“略微好转”为外部锚点反推分值（如疼痛 VAS ~1.0–1.5 分、6 分钟步行 ~30 m）；② **分布法（Distribution-based）**：无锚点时取 `0.5 × SD` 或 `1 × SEM`；③ **德尔菲专家共识法**。\n• **多重比较假阳性膨胀**：同时检验 `m` 个终点时整体假阳性率飙升至 `1 - (1 - α)^m`（测 20 个指标高达 64%！），须做 **Bonferroni / Holm / BH-FDR** 校正，或按 JAMA 规范将未校正次要结局明确标注为“探索性发现”。'
        }
      ]
    },
    companionTests: [
      { name: '双侧检验默认原则核查', threshold: '除预先注册的非劣效/优效单侧试验外，临床科研一律采用双侧检验（Two-sided α = 0.05）', purpose: '防止事后看到方向偷换单侧检验把 P=0.08 砍半变成 P=0.04 造假！', planB: '单侧假设必须在 SAP 预注册中提前阐明充分生物学依据' },
      { name: '多重比较校正核查 (Holm / BH-FDR)', threshold: '探索多个生物标志物或事后两两比较时校正 P 值', purpose: '严控整体假阳性膨胀', planB: '次要结局若不校正，在 Methods/Results 显式声明 exploratory' }
    ],
    paperSuite: {
      main: ['所有主次结局均并排报告“效应量 + 95% CI + 精确 P 值（保留3位小数，极小值 P < 0.001）”'],
      supplementary: ['Supp Table：高通量多指标筛选的原始 P 值与 BH-FDR 校正后 q 值对照表']
    },
    chartChecklist: [
      { item: 'P 值精确到小数点后 3 位（如 P = 0.024；大于 0.1 可保留 2 位如 P = 0.34），绝不笼统写 NS 或 P < 0.05', redFlag: '致命误读：把 P = 0.08 写成“证明该药无效”（证据不足 ≠ 证明无差异！）' }
    ],
    sensitivity: [
      { name: '置换检验（Permutation Test）验证', detail: '极小样本或分布怪异时，通过 10,000 次随机打乱分组标签直接生成精确经验 P 值。' }
    ],
    rCode: {
      title: 'R 实战：多重比较 Bonferroni / Holm / FDR 校正与精确绝对风险差 NNT',
      packages: ['stats', 'epiR'],
      code: `# 1. 多重比较校正对比（推荐 Holm 替代过于保守的 Bonferroni，高通量用 BH-FDR）
p_raw <- c(0.001, 0.012, 0.028, 0.046, 0.180, 0.420)
data.frame(
  raw  = p_raw,
  bonf = p.adjust(p_raw, method = "bonferroni"),
  holm = p.adjust(p_raw, method = "holm"),
  fdr  = p.adjust(p_raw, method = "BH")
)

# 2. 同时输出相对风险 RR、绝对风险差 ARR 与需治数 NNT
library(epiR)
tab <- matrix(c(504, 1896, 643, 1757), nrow = 2, byrow = TRUE)
epi.2by2(tab, method = "cohort.count")`
    },
    searchKeywords: ['假设检验', '零假设', 'H0', 'P值', 'I类错误', 'II类错误', 'α', 'β', 'Power', '把握度', 'MCID', '多重比较', 'FDR', 'Holm']
  },
  {
    id: 'ch5', num: 5, moduleId: 'm2', level: '基础',
    title: '两均值比较——单样本、配对与两独立样本 t 检验（Student vs Welch）',
    subtitle: '吃透 t 检验“信号÷标准误”本质、配对去噪魔力与现代默认首选 Welch t 检验',
    prerequisites: ['normal_dist', 'sd_vs_se', 't_test_welch'],
    storyline: {
      primary: '① 配对 t 检验：比较同一批 sepsis_aki 患者入 ICU 第 1 天 vs 第 3 天平均动脉压 MAP 变化（滤除个体基线血压差异！）；② 两独立样本 Welch t 检验：比较早期干预组 vs 常规组第 3 天 MAP 均值差（MD = +5.4 mmHg, 95% CI 4.1–6.7）。'
    },
    intuition: {
      bam: 'Bam! 三种 t 检验其实就一件事：看均数差值有没有显著大过抽样标准误！而配对 t 检验通过让“每个病人自己和自己相减”，瞬间把人与人之间巨大的基线差异清零，灵敏度暴增！',
      sections: [
        {
          heading: '1. 三大 t 检验家族怎么对号入座？',
          body: '• **单样本 t 检验**：一组样本均数 vs 已知总体标准值（如检验某批患者平均血钠是否偏离标准值 140 mmol/L），`t = (x̄ - μ₀) / (s / √n)`。\n• **配对 t 检验（Paired t-test）**：同一批病人治疗前 vs 治疗后、左右眼对比或 1:1 匹配对。**核心原理**：先算出每对差值 `dᵢ = X_后 - X_前`，瞬间转化成“检验差值均数 `d̄` 是否等于 0”的单样本 t 检验！因为每个病人当了自己的对照，个体间变异被彻底抵消！\n• **两独立样本 t 检验**：两组完全不同的患者（治疗组 vs 对照组）比较均数，分子为 `x̄₁ - x̄₂`，分母为两组均数差的标准误。'
        },
        {
          heading: '2. 深度解析：为什么现代统计学推荐默认用 Welch t 检验取代传统 Student t？',
          body: '详见 [[t_test_welch]]：传统 Student t 检验强行假定两组总体方差完全相等（`σ₁² = σ₂²`），并把两组样本方差合并；一旦两组样本量不等且方差不齐，Student t 的假阳性率会严重失控！而 **Welch t 检验**无需假定方差齐性，用 Satterthwaite 公式自动微调自由度——**方差齐时它和 Student t 几乎一模一样，方差不齐时它远远更准**！因此现代 R 语言 `t.test()` 默认直接跑 Welch t！'
        }
      ]
    },
    companionTests: [
      { name: '正态性核查 (Q-Q 图 / Shapiro-Wilk)', threshold: '两独立样本核查各组内正态性；配对 t 检验只需核查“前后差值 d”的正态性（无需前后各自正态！）', purpose: '确保均值与标准误能代表分布中心', planB: '小样本严重偏态或有极端离群值时，切换第 7 章 Mann-Whitney U 或 Wilcoxon 符号秩检验' },
      { name: '方差齐性检验 (Levene Test)', threshold: 'Levene 检验 P > 0.05 满足方差齐性', purpose: '若坚持使用传统 Student t 检验前的必做前提', planB: '强烈建议直接默认采用 Welch t 检验，省去“先检验方差再选 t”带来的两阶段检验偏倚' }
    ],
    paperSuite: {
      main: ['Main Table：两组连续结局比较表（每组 Mean ± SD + **均数差 MD 及 95% CI** + t 值 + 精确 P 值）', 'Main Figure：独立组用云雨图/抖动散点箱线图；配对数据用**个体前后配对连线图（Paired Spaghetti + Boxplot）**'],
      supplementary: ['Supp Figure：各组或配对差值的正态 Q-Q 诊断图']
    },
    chartChecklist: [
      { item: '报告 t 检验结果绝不能只写 `t = 4.21, P < 0.001`，必须附上**均数差 MD 及其 95% CI**（如 `MD = 5.4 mmHg, 95% CI 4.1–6.7`）与临床效应量 Cohen\'s d', redFlag: '经典错误：对同一批病人治疗前、后的数据错误使用两独立样本 t 检验（忽略配对相关性会大幅拉宽噪音、把真疗效算成假阴性！）' }
    ],
    sensitivity: [
      { name: '非参数秩和检验交叉印证', detail: '对轻度偏态数据同时核对 Welch t 与 Mann-Whitney U（或配对 Wilcoxon），确认结论不依赖正态假定。' }
    ],
    rCode: {
      title: 'R 实战：Welch 两独立样本 t 检验、配对 t 检验、Levene 检验与 Cohen\'s d',
      packages: ['rstatix', 'car', 'ggpubr'],
      code: `library(rstatix)
library(car)

# 1. 方差齐性 Levene 检验
leveneTest(map_d3 ~ treat_early, data = sepsis_clean)

# 2. 两独立样本 Welch t 检验（R 默认 var.equal = FALSE，现代顶刊首选！）
t.test(map_d3 ~ treat_early, data = sepsis_clean, var.equal = FALSE, conf.level = 0.95)

# 计算标准化效应量 Cohen's d (0.2小 / 0.5中 / 0.8大)
sepsis_clean %>% cohens_d(map_d3 ~ treat_early, var.equal = FALSE)

# 3. 配对 t 检验（同一批患者入 ICU 第 1 天 vs 第 3 天 MAP）
t.test(sepsis_clean$map_d3, sepsis_clean$map_d1, paired = TRUE, conf.level = 0.95)`
    },
    searchKeywords: ['t检验', 'Student t', 'Welch', '配对t检验', '单样本t检验', 'Levene', '方差齐性', 'Cohen d', '均数差']
  },
  {
    id: 'ch6', num: 6, moduleId: 'm2', level: '基础',
    title: '多组均值比较——方差分析（ANOVA）、协方差分析（ANCOVA）与事后多重比较',
    subtitle: '为什么 3 组以上不能两两做 t 检验？揭秘 F 统计量变异拆解与临床基线校正神器 ANCOVA',
    prerequisites: ['t_test_welch', 'anova_ancova', 'hypothesis_test'],
    storyline: {
      primary: '① 单因素 ANOVA：比较 AKI 1期 / 2期 / 3期三组患者的血清白蛋白均值差异（F = 48.2, P < 0.001），随后用 Tukey HSD 锁定两两差异；② ANCOVA：比较干预组 vs 对照组第 3 天 MAP 时，直接把第 1 天基线 MAP 作为协变量校正！'
    },
    intuition: {
      bam: 'Bam! 方差分析最天才的地方叫“借方差、比均数”：把全部数据总波动拆成【组间差距】和【组内个体随机误差】两块——如果组间均方远大于组内均方（F 值很大），说明各组均数绝对不可能相等！',
      sections: [
        {
          heading: '1. 为什么 4 组比较绝不能做 6 次两两 t 检验？',
          body: '每次 t 检验有 5% 假阳性风险，4 组共需做 `C(4,2) = 6` 次两两比较，至少出现 1 次假阳性的家族错误率飙升至 `1 - 0.95⁶ = 26.5%`！因此必须先用 **ANOVA（F 检验）**一次性把所有组打包做全局检验（Omnibus Test），只有全局 `P < 0.05` 时，才能进入带多重校正的**事后两两比较（Post-hoc Tests）**！'
        },
        {
          heading: '2. 深度拆解 F 值本质与方差不齐时的 Welch\'s ANOVA',
          body: '详见 [[anova_ancova]]：`F = MS_between (组间均方：不同AKI分期引起的差异) ÷ MS_within (组内均方：同分期病人间的随机个体误差)`。如果各组均数真相等，`F` 应接近 1；`F` 越大，说明分组带来的信号越强！\n• **事后比较选型口诀**：方差齐且全两两比用 **Tukey HSD**；只拿各实验组去跟同一个对照组比用 **Dunnett**（效能更高！）；方差不齐直接上 **Welch\'s ANOVA + Games-Howell** 事后检验！'
        },
        {
          heading: '3. 临床前后对照终极利器：协方差分析（ANCOVA）',
          body: '比较治疗组与对照组干预后的血压/评分时，很多医生习惯算“后减前差值”再做 t 检验——但统计学早已证明：**把干预后指标当 Y、把基线值当协变量纳入 ANCOVA（本质是线性回归 `Y_post ~ Group + Y_pre`）不仅彻底消除基线不平衡与“回归均值效应”，而且检验效能最高、置信区间最窄！**'
        }
      ]
    },
    companionTests: [
      { name: '残差正态性 & 组间方差齐性检验 (Levene)', threshold: '各组残差 Q-Q 图近似直线；Levene P > 0.05', purpose: '确认经典 One-way ANOVA 前提条件', planB: '方差不齐 → Welch\'s ANOVA + Games-Howell；严重偏态 → 第 7 章 Kruskal-Wallis + Dunn' },
      { name: 'ANCOVA 回归斜率齐性检验 (`Group × Baseline` 交互)', threshold: '交互项 P > 0.05 表明两组基线斜率平行', purpose: '验证 ANCOVA 平行斜率假定', planB: '若交互显著，保留交互项并按基线分层报告边际均值差' }
    ],
    paperSuite: {
      main: ['Main Table：多组临床指标汇报三线表（各组 Mean±SD + 全局 F 值与 P 值 + 事后两两均数差 95% CI 及校正 P）', 'Main Figure：多组云雨图/抖动散点箱线图，顶部用括号连线标注经 Tukey/Games-Howell 校正的精确两两 P 值'],
      supplementary: ['Supp Table：完整 ANOVA 变异分解表（SS, df, MS, F, η² 效应量）或 ANCOVA 校正前后边际均值对比表']
    },
    chartChecklist: [
      { item: '多组比较图必须在图注写明整体检验方法（One-way/Welch ANOVA）和事后多重比较校正法（如 Tukey HSD / Games-Howell）', redFlag: '严重违规：ANOVA 全局 P = 0.12 并不显著，却悄悄做未经校正的 LSD 两两检验挑出某两组 P = 0.03 写进摘要！' }
    ],
    sensitivity: [
      { name: 'Kruskal-Wallis 非参数互验', detail: '对偏态临界数据同步核对 Kruskal-Wallis 结论方向。' }
    ],
    rCode: {
      title: 'R 实战：One-way/Welch ANOVA、Tukey/Games-Howell 事后检验与 ANCOVA 基线校正',
      packages: ['rstatix', 'emmeans'],
      code: `library(rstatix)
library(emmeans)

# 1. 方差齐性满足：经典单因素 ANOVA + Tukey HSD 事后两两比较
aov_fit <- aov(albumin ~ aki_stage, data = sepsis_clean)
summary(aov_fit)
TukeyHSD(aov_fit)

# 2. 方差不齐首选：Welch's ANOVA + Games-Howell 事后两两比较（自带多重校正与 95% CI！）
sepsis_clean %>% welch_anova_test(albumin ~ aki_stage)
sepsis_clean %>% games_howell_test(albumin ~ aki_stage)

# 3. 临床前后对照神器 ANCOVA（校正基线 map_d1 后比较第 3 天 map_d3 的边际均值差）
ancova_fit <- lm(map_d3 ~ treat_early + map_d1, data = sepsis_clean)
emmeans(ancova_fit, pairwise ~ treat_early)$contrasts`
    },
    searchKeywords: ['方差分析', 'ANOVA', 'Welch ANOVA', 'ANCOVA', '协方差分析', 'F检验', 'Tukey', 'Games-Howell', 'Dunnett', '事后比较']
  },
  {
    id: 'ch7', num: 7, moduleId: 'm2', level: '基础',
    title: '非参数秩和检验全解——Wilcoxon、Mann-Whitney U、Kruskal-Wallis 与 Friedman',
    subtitle: '揭秘“化数值为排队名次（秩次）”的抗离群魔力，配齐 Dunn 校正与 Hodges-Lehmann 效应量',
    prerequisites: ['central_dispersion', 'rank_sum'],
    storyline: {
      primary: '在 sepsis_aki 中，血乳酸（严重右偏含极端值 18 mmol/L）与 ICU 住院天数根本不服从正态分布：两独立组用 Mann-Whitney U + Hodges-Lehmann 差值，AKI 1/2/3 期三组用 Kruskal-Wallis + Dunn 校正，同一患者第 1/3/7 天偏态乳酸用 Friedman 检验！'
    },
    intuition: {
      bam: 'Bam! 为什么偏态数据不能硬做 t 检验？因为 1 个极值就能拉爆均数和标准差！非参数检验干了一件绝妙的事：把所有病人从小到大排成一排，扔掉具体数值只保留“第 1 名、第 2 名…（秩次 Rank）”——不管最后一名是 8 还是 8000，他永远只是最后一名！',
      sections: [
        {
          heading: '1. 四大非参数秩和检验一键对应关系（完美镜像参数检验）',
          body: '详见 [[rank_sum]]：\n• **配对 t 检验的替身 → Wilcoxon 符号秩检验（Signed-rank Test）**：对差值绝对值排秩后再冠以正负号，看正秩和与负秩和是否悬殊；\n• **两独立样本 t 检验的替身 → Mann-Whitney U / Wilcoxon 秩和检验**：把两组混在一起统一排秩，若两组无差异，各自平均名次应差不多；\n• **单因素 ANOVA 的替身 → Kruskal-Wallis H 检验**：多组混排比平均秩次，显著后必配 **Dunn 事后两两检验（BH / Holm 校正）**；\n• **重复测量 ANOVA 的替身 → Friedman 检验**：同一批患者在 3 个及以上时间点测得偏态/等级指标（如第 1/3/7 天血乳酸）。'
        },
        {
          heading: '2. 两个极易踩坑的高阶细节',
          body: '① **为什么两组中位数完全相等，Mann-Whitney U 却算出 P = 0.002？** 因为秩和检验本质比较的是“从 A 组随机抽一人大于 B 组随机抽一人的概率（整体分布偏移）”，只有当两组分布形状相似时才等价于比较中位数！\n② **拒绝只报 P 值！必报 Hodges-Lehmann 位置差与 95% CI**：在 R 的 `wilcox.test(..., conf.int = TRUE)` 中一键即可输出非参数伪中位数差及其 95% CI，让顶刊审稿人眼前一亮！'
        }
      ]
    },
    companionTests: [
      { name: '结值（Ties）与分布形状核查', threshold: '存在大量相同数值（如等级评分）时自动启用结值校正方差（R `wilcox.test` 默认支持）', purpose: '保证大量并列排名时 P 值精确无偏', planB: '极小样本含结值时使用 `coin::wilcox_test(..., distribution = "exact")` 计算精确置换 P 值' },
      { name: 'Kruskal-Wallis 事后 Dunn 多重校正', threshold: '全局 H 检验 P < 0.05 后再行 Dunn 检验并采用 Holm 或 BH 校正', purpose: '精准定位哪两组间存在显著分布差异且控制假阳性', planB: '同时报告每组 Median [IQR] 及关键组对的 Hodges-Lehmann 差值 (95% CI)' }
    ],
    paperSuite: {
      main: ['Main Table：各组 Median [IQR] + 整体检验统计量(U/H/χ²)与精确 P + **Hodges-Lehmann 差值 (95% CI)**', 'Main Figure：半透明抖动散点 + 箱线图（清晰标出中位数横线与经 Dunn 校正的两两 P 值）'],
      supplementary: ['Supp Table：Dunn 事后两两比较完整校正 P 值矩阵表']
    },
    chartChecklist: [
      { item: '非参数检验对应的描述统计必须是 **Median [IQR]**（绝不能一边做 Mann-Whitney U 一边在表里报 Mean ± SD！）', redFlag: '审稿人高频槽点：Table 1 写着 Mean ± SD，表注却写“组间比较采用 Mann-Whitney U 检验”——自相矛盾！' }
    ],
    sensitivity: [
      { name: '对数转换后 Welch t / ANOVA 互验', detail: '将右偏乳酸取 log2 后跑参数检验，与非参数秩和结论互相印证。' }
    ],
    rCode: {
      title: 'R 实战：Mann-Whitney U (含 Hodges-Lehmann 95% CI)、配对 Wilcoxon、Kruskal-Wallis + Dunn 与 Friedman',
      packages: ['rstatix', 'stats'],
      code: `library(rstatix)

# 1. 两独立样本 Mann-Whitney U + 自动输出 Hodges-Lehmann 位置差与 95% CI！
wilcox.test(lac_peak ~ treat_early, data = sepsis_clean, conf.int = TRUE)

# 2. 配对 Wilcoxon 符号秩检验（同一患者第 1 天 vs 第 3 天血乳酸）
wilcox.test(sepsis_clean$lac_d3, sepsis_clean$lac_d1, paired = TRUE, conf.int = TRUE)

# 3. 多独立组 Kruskal-Wallis + Dunn 事后两两比较 (Holm 校正)
sepsis_clean %>% kruskal_test(lac_peak ~ aki_stage)
sepsis_clean %>% dunn_test(lac_peak ~ aki_stage, p.adjust.method = "holm")

# 4. 重复测量非参数：同一患者第 1/3/7 天血乳酸 Friedman 检验
sepsis_long_lac %>% friedman_test(lactate ~ icu_day | subject_id)`
    },
    searchKeywords: ['非参数', '秩和检验', 'Mann-Whitney', 'Wilcoxon', '符号秩', 'Kruskal-Wallis', 'Dunn', 'Friedman', 'Hodges-Lehmann', '秩次']
  },
  {
    id: 'ch8', num: 8, moduleId: 'm2', level: '基础',
    title: '分类资料统计分析——卡方检验、Fisher 精确检验、McNemar 配对与趋势卡方',
    subtitle: '彻底讲透实测频数 O vs 期望频数 E 的卡方直觉，精准避开期望频数 < 5 与配对误用陷阱',
    prerequisites: ['hypothesis_test', 'chi_square_fisher'],
    storyline: {
      primary: '① 四格表卡方：比较干预组 vs 对照组 28 天死亡率（21.0% vs 26.8%，χ²=22.1, P<0.001）；② 有序 R×2 趋势卡方：验证 AKI 1期(14.2%) → 2期(25.6%) → 3期(39.8%) 死亡率呈显著单调递增趋势（P for trend < 0.001）；③ 配对 McNemar：比较两种床旁脓毒症快速筛查法对同一批患者的阳性检出率！'
    },
    intuition: {
      bam: 'Bam! 卡方检验公式 `χ² = Σ(O - E)² / E` 一眼就能看穿：先假定两分类变量毫无瓜葛，算出每个格子按比例“理应出现的人数 E（期望频数）”，再看你实际数出来的人数 O 偏离 E 有多远——偏离越惨，卡方越大，P 值越小！',
      sections: [
        {
          heading: '1. 四格表与 R×C 列联表选型三大红线（背下来终身不出错）',
          body: '详见 [[chi_square_fisher]]：\n• **总例数 `N ≥ 40` 且所有格子理论期望频数 `E ≥ 5`**：用经典 **Pearson χ² 检验**；\n• **`N ≥ 40` 但存在 `1 ≤ E < 5`（2×2表）**：用 Yates 连续性校正卡方，或**直接采用 Fisher 精确检验（现代算力下首选更精准的 Fisher！）**；\n• **`N < 40` 或任意格子 `E < 1`，或 R×C 表中 `E < 5` 的格子超过 20%**：**强制使用 Fisher 精确概率法**（基于超几何分布直接算精确概率，无需大样本近似！）。'
        },
        {
          heading: '2. 两种临床高频专用分类检验：McNemar 配对与 Cochran-Armitage 趋势卡方',
          body: '• **配对分类 McNemar 检验**：同一批病人用药前/后症状有无，或两种诊断试剂测同一份血样！**精妙直觉**：两法判读一致的格子（双阳 a、双阴 d）根本不包含差异信息，McNemar 只盯着**结果打架的两个对角格子 `b` 和 `c`**，检验 `b` 与 `c` 是否显著不对称！\n• **Cochran-Armitage 趋势卡方**：当分组是有序等级（如 AKI 1/2/3 期、血乳酸四分位 Q1–Q4），普通 R×2 卡方丢掉了“顺序信息”，趋势卡方专门检验死亡率是否随等级升高呈单调递增/递减趋势（`P for trend`）！'
        }
      ]
    },
    companionTests: [
      { name: '最小理论期望频数 E 核查', threshold: '检查 `chisq.test(tab)$expected` 矩阵中最小值是否 ≥ 5', purpose: '决定用 Pearson 卡方还是切换 Fisher 精确检验', planB: '大 R×C 列联表 Fisher 计算慢时加 `simulate.p.value = TRUE, B = 10000`' },
      { name: 'R×C 卡方事后标准化残差拆解', threshold: '调整后标准化残差 |Adjusted Residual| > 1.96（或经 Bonferroni 校正）', purpose: '多分类卡方整体 P < 0.05 后，精准找出到底是哪几个具体格子贡献了显著差异', planB: '用两两卡方/Fisher + Holm 校正输出字母标记' }
    ],
    paperSuite: {
      main: ['Main Table：分类结局汇报三线表（各组 n/N (%) + 绝对率差 RD 及 95% CI + 相对风险 RR/OR 及 95% CI + χ²/Fisher 精确 P）', 'Main Figure：簇状百分比柱状图（附顶部 95% CI 误差棒）或有序等级死亡率递增趋势折线/柱状图'],
      supplementary: ['Supp Table：R×C 多分类两两事后比较校正 P 值表或配对 2×2 完整四格明细表']
    },
    chartChecklist: [
      { item: '分类资料汇报永远同时给出 **频数 `n` 和百分比 `%`**（如 `504/2400 (21.0%)`），绝不能只写一个百分比让人猜分母！', redFlag: '低级致命错误：把两种诊断方法检测同一批患者的阳性率做普通 Pearson 卡方（漏掉配对关系，必须用 McNemar！）' }
    ],
    sensitivity: [
      { name: 'Pearson 卡方 vs Fisher 精确互验', detail: '当边缘格子期望频数接近 5 时，核对 Fisher 精确 P 值确认稳健性。' }
    ],
    rCode: {
      title: 'R 实战：Pearson 卡方与期望频数核查、Fisher 精确、McNemar 配对与趋势卡方',
      packages: ['stats', 'DescTools'],
      code: `library(DescTools)

# 1. 2x2 四格表 Pearson 卡方 + 核查理论期望频数 E + Fisher 精确检验
tab22 <- table(sepsis_clean$treat_early, sepsis_clean$mort_28d)
chi_res <- chisq.test(tab22, correct = FALSE)
chi_res$expected    # 必查：所有格子期望频数是否 >= 5？
fisher.test(tab22)  # 若 E < 5 或小样本直接用 Fisher 精确检验

# 2. 有序等级暴露 (AKI 1/2/3期) vs 死亡率：Cochran-Armitage 趋势卡方检验
tab_aki <- table(sepsis_clean$aki_stage, sepsis_clean$mort_28d)
CochranArmitageTest(tab_aki)

# 3. 同一批患者两种诊断标准 (test_A vs test_B) 配对比较：McNemar 检验
tab_pair <- table(sepsis_clean$screen_qsofa, sepsis_clean$screen_sirs)
mcnemar.test(tab_pair, correct = TRUE)`
    },
    searchKeywords: ['卡方检验', 'Chi-square', 'Fisher', '精确检验', '期望频数', 'McNemar', '配对卡方', '趋势卡方', 'Cochran-Armitage', '四格表']
  },
  {
    id: 'ch9', num: 9, moduleId: 'm2', level: '基础',
    title: '双变量关联与临床一致性评价——Pearson/Spearman 相关与 Bland-Altman / ICC / Kappa',
    subtitle: '拆穿“相关系数 r=0.98 却完全测不准”的方法学陷阱，掌握临床一致性三剑客',
    prerequisites: ['normal_dist', 'bland_altman'],
    storyline: {
      primary: '① 相关性：检验血乳酸与 SOFA 评分的相关性（因乳酸偏态，选用 Spearman ρ = 0.58, P < 0.001）；② 一致性：检验床旁动脉血气仪测得的快速血乳酸 vs 中心检验科金标准血乳酸能否互换——不仅算 ICC = 0.94，更画 Bland-Altman 图确认平均偏差仅 +0.08 mmol/L 且 95% 一致性界限位于临床可接受范围内！'
    },
    intuition: {
      bam: 'Bam! 相关性只看“你涨我也涨（步调一致）”，一致性才看“你报 4.0 我也报 4.0（数值相等）”！如果新血压计永远比水银计高 20 mmHg，Pearson r 照样满分 1.00，但拿去治病会出人命——必须用 Bland-Altman 图抓出系统偏倚！',
      sections: [
        {
          heading: '1. Pearson r vs Spearman ρ：先画散点图再算相关！',
          body: '• **Pearson 积矩相关 `r`**：衡量双变量近似正态时的**直线**相关强度（取值 `-1` 到 `+1`），`r²`（决定系数）表示一个变量能解释另一个变量方差的百分比；对单个离群点极度敏感！\n• **Spearman 秩相关 `ρ`**：把两个变量各自转为排队秩次后再算 Pearson 相关，适用于偏态分布、含极端值或**单调曲线关系**。\n• **安斯库姆四重奏铁律**：U 型曲线（如血钾与心律失常）的 Pearson `r` 可以正好等于 `0`！永远先画散点图看形态！'
        },
        {
          heading: '2. 临床方法学与诊断一致性的三大金标准',
          body: '详见 [[bland_altman]]：\n① **Bland-Altman 图（定量测量金标准）**：横轴画两种方法测值的**均值 `(A+B)/2`**，纵轴画**差值 `A - B`**，画三条横线：平均偏倚线 `Bias (d̄)` 与 **95% 一致性界限 `LoA = d̄ ± 1.96 SD_d`**！不仅一眼看出系统偏高/偏低，还能发现“数值越大误差越离谱”的比例偏倚！\n② **组内相关系数（ICC）**：多评委定量打分或重复测量信度（`ICC < 0.50` 差、`0.50–0.75` 中、`0.75–0.90` 良、`> 0.90` 极佳；注意区分一致性 Consistency 与绝对一致 Absolute Agreement）。\n③ **Cohen\'s Kappa / 加权 Kappa**：两位影像科/ICU 医生对分类诊断（如 ARDS 胸片判读、分级评分）的一致性，扣除了“两人蒙对的随机巧合率”！有序多分类必用**平方加权 Kappa（Weighted Kappa）**！'
        }
      ]
    },
    companionTests: [
      { name: '散点图形态与离群点检查', threshold: '散点呈直线/单调带状，无单个远端离群点人为拉出虚假高 r 值', purpose: '防止被非线性或单一离群点欺骗', planB: '非线性改用第 28 章 RCS/GAM；偏态或含离群值切换 Spearman ρ' },
      { name: 'Bland-Altman 差值正态性与比例偏倚检验', threshold: '差值 `A-B` 近似正态，且差值对均值的回归斜率不显著（无比例偏倚）', purpose: '确保 95% LoA 界限在整个测量范围内均有效', planB: '存在比例偏倚（高值误差大）时，改画百分比差值 `(A-B)/均值 %` 或对数转换 Bland-Altman 图' }
    ],
    paperSuite: {
      main: ['相关性主图：带拟合线、95% CI 带与精确 r/ρ (95% CI) 及 P 值的散点图（或相关性热图矩阵）', '一致性主图：**Bland-Altman 图**（明确标注 Bias 及 95% CI、上下 95% LoA 及 95% CI、超界点占比 %）'],
      supplementary: ['Supp Table：ICC（写明具体类型如 ICC(2,1) Two-way random, absolute agreement）与加权 Kappa 95% CI 详细表']
    },
    chartChecklist: [
      { item: 'Bland-Altman 图的 95% 一致性界限是否达标，**不是由 P 值决定，而是由预设的临床最大允许误差界值决定**！', redFlag: '方法学论文经典拒稿点：拿两种测血压/测乳酸仪器只算了一个 Pearson r = 0.96，完全没有 Bland-Altman 图和绝对一致 ICC！' }
    ],
    sensitivity: [
      { name: 'Pearson r 与 Spearman ρ 双报核对', detail: '当相关性受个别高值拉动时，同时报告 Pearson r 与 Spearman ρ 展示稳健性。' }
    ],
    rCode: {
      title: 'R 实战：Pearson/Spearman 相关 (95% CI)、ICC(2,1)、加权 Kappa 与 Bland-Altman 计算',
      packages: ['irr', 'DescTools', 'psych'],
      code: `library(irr)
library(psych)

# 1. Pearson 与 Spearman 相关系数及 95% CI
cor.test(sepsis_clean$lac_peak, sepsis_clean$sofa_d1, method = "spearman", exact = FALSE)

# 2. 定量测量一致性：ICC (双向随机效应 + 绝对一致，单次测量 ICC(2,1))
icc(sepsis_clean[, c("lac_poc", "lac_lab")], model = "twoway", type = "agreement", unit = "single")

# 3. 定性/有序诊断一致性：两位医生对 AKI/胸片判读的加权 Kappa (95% CI)
cohen.kappa(sepsis_clean[, c("rater1_grade", "rater2_grade")])

# 4. Bland-Altman 核心指标计算（Bias 与 95% 一致性界限 LoA）
diff_val <- sepsis_clean$lac_poc - sepsis_clean$lac_lab
mean_val <- (sepsis_clean$lac_poc + sepsis_clean$lac_lab) / 2
bias <- mean(diff_val, na.rm = TRUE); sd_d <- sd(diff_val, na.rm = TRUE)
c(Bias = bias, LoA_low = bias - 1.96 * sd_d, LoA_high = bias + 1.96 * sd_d)`
    },
    searchKeywords: ['相关性', 'Pearson', 'Spearman', 'Kendall', '散点图', '一致性', 'Bland-Altman', 'ICC', 'Kappa', '加权Kappa', '信度']
  }
];
