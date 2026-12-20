// 模块三（第 10–15 章：回归模型大家族与基础生存分析）与模块四（第 16–18 章：RWS 立项、样本量与预处理）
export const CHAPTERS_M3_M4 = [
  {
    id: 'ch10', num: 10, moduleId: 'm3', level: '核心',
    title: '回归模型大家族全景选型与简单/多元线性回归精讲',
    subtitle: '一张总表看穿全部临床回归选型，吃透 OLS 最小二乘、“控制其他变量不变”直觉、哑变量与残差诊断',
    prerequisites: ['t_test_welch', 'bland_altman', 'vif'],
    storyline: {
      primary: '评估早期干预对 sepsis_aki 患者第 3 天血乳酸降幅（近似正态连续结局）的影响：从单因素简单线性回归迈向控制年龄、性别、基线 SOFA 与感染部位（拆成哑变量）的多元线性回归，并完成 LINE 四大残差诊断与 VIF 共线性排查。'
    },
    intuition: {
      bam: 'Bam! 临床医学里有十几种回归，但选哪一种只看一件事——你的结局 Y 长什么样！线性回归是所有回归的母体：它通过让所有散点到直线的竖直残差平方和最小（OLS），同时剥离多个混杂变量，算出每个因素“净贡献”！',
      sections: [
        {
          heading: '1. 为什么单因素检验不够，必须升级多元回归？',
          body: '前面第 5–8 章的 t 检验、ANOVA 和卡方每次只能看 1 个因素与结局的关系，无法排除其他混杂因素的干扰！多元线性回归 `Y = β₀ + β₁X₁ + β₂X₂ + ... + ε` 的神奇之处在于：偏回归系数 `β₁` 精准刻画了**“把模型里 X₂、X₃ 等其他变量全部锁定在相同水平时，X₁ 每增加 1 个单位，结局 Y 均值的净变化量”**！'
        },
        {
          heading: '2. 分类自变量为什么必须拆成“哑变量（Dummy Variables）”？',
          body: '假设感染部位编码为 `1=肺部, 2=腹腔, 3=泌尿, 4=血流`，如果直接把 1/2/3/4 当连续数字塞进回归，软件会荒谬地认为“血流感染是肺部感染的 4 倍”！正确做法是选定一个参照组（如肺部=0），把另外 3 类分别拆成 3 个 0/1 哑变量，各自估计相对肺部感染的独立差值！'
        },
        {
          heading: '3. 深度原理解析：LINE 四大假定与共线性 VIF 违背了会怎样？',
          body: '• **L (Linearity 线性)**、**I (Independence 独立)**、**N (Normality 残差正态——注意是残差 `e = Y - Ŷ` 正态，而非原始 Y 正态！)**、**E (Equal variance 残差方差齐性)**。方差不齐会让标准误失真（可用 HC3 稳健方差补救）；偏态正值结局（如住院费用）可取对数或改用 **Gamma-GLM**。\n• **多重共线性（[[vif]]）**：若把高度相关的肌酐与 eGFR 同放进模型，方程组近似无唯一解，导致 `β` 符号乱翻、95% CI 暴涨！常规要求所有协变量 `VIF < 5`（严格 `< 2.5`）。'
        }
      ]
    },
    companionTests: [
      { name: 'LINE 残差四联诊断图 (`check_model`)', threshold: 'Residuals vs Fitted 呈水平随机云团；Normal Q-Q 贴近直线；Cook\'s distance < 0.5', purpose: '全面核查线性、方差齐性、残差正态与强影响离群点', planB: '方差不齐用 HC3 稳健标准误；非线性切换第 28 章 RCS；严重右偏费用改 Gamma-GLM' },
      { name: '多重共线性检验 (VIF)', threshold: '所有协变量 VIF < 5（理想 < 2.5）', purpose: '防止冗余协变量互相打架拉爆标准误', planB: '按临床优先级剔除高度共线冗余变量，或采用岭回归/LASSO' }
    ],
    paperSuite: {
      main: ['Main Table：多元线性回归主表（标明单位与哑变量参照组 Ref，报告 β、95% CI、精确 P 值及调整 R²）'],
      supplementary: ['Supp Figure：四联残差诊断图（Residuals vs Fitted / Q-Q / Scale-Location / Cook\'s Distance）', 'Supp Table：全模型协变量 VIF 共线性诊断表']
    },
    chartChecklist: [
      { item: '线性回归主表必须写出连续自变量的明确单位（如“年龄每增加 10 岁”），避免因单位太小报出 `β = 0.002`', redFlag: '反例：把无序多分类变量（如 1/2/3/4 编码的感染灶或血型）未转因子直接当连续变量塞进回归！' }
    ],
    sensitivity: [
      { name: 'HC3 异方差稳健方差 & 中位数分位数回归', detail: '用 `vcovHC(type="HC3")` 与中位数回归（`quantreg::rq`）验证偏态/离群点存在时结论稳健。' }
    ],
    rCode: {
      title: 'R 实战：多元线性回归、哑变量参照锁定、一键四联诊断图、VIF 与 Gamma-GLM',
      packages: ['performance', 'sandwich', 'lmtest', 'broom'],
      code: `library(performance)
library(sandwich)
library(lmtest)

# 1. 多元线性回归（infection_site 为无序多分类因子，自动生成哑变量）
sepsis_clean$infection_site <- relevel(factor(sepsis_clean$infection_site), ref = "Pulmonary")
fit_lm <- lm(lac_drop_d3 ~ treat_early + I(age / 10) + sex + sofa_d1 + infection_site,
             data = sepsis_clean)
summary(fit_lm)

# 2. 必做配套诊断：一键输出出版级残差四联图 + VIF 共线性表
check_model(fit_lm)
check_collinearity(fit_lm)

# 3. 方差不齐稳健标准误 (HC3) 与右偏住院费用 Gamma-GLM
coeftest(fit_lm, vcov = vcovHC(fit_lm, type = "HC3"))
fit_gamma <- glm(icu_cost ~ treat_early + age + sofa_d1, family = Gamma(link = "log"), data = sepsis_clean)
broom::tidy(fit_gamma, conf.int = TRUE, exponentiate = TRUE)`
    },
    searchKeywords: ['线性回归', '最小二乘', 'OLS', '哑变量', '回归家族', 'GLM', '残差诊断', 'VIF', 'Gamma', 'HC3', '调整R2']
  },
  {
    id: 'ch11', num: 11, moduleId: 'm3', level: '核心',
    title: '二分类结局回归——Logistic 回归、层级 Table 2、修正泊松（求 RR）与 Firth/Exact',
    subtitle: '从 S 型曲线直觉到高发生率 OR 夸大 RR 破解方案，配齐顶刊层级递进 Table 2',
    prerequisites: ['or_vs_rr', 'epv', 'modified_poisson', 'vif'],
    storyline: {
      primary: '评估早期干预对 sepsis_aki 28 天死亡率（发生率高达 24.0%！）的影响：展示为何不能直接用直线拟合 0/1 概率；构建 Crude → Model 1 → Model 2 → Model 3 层级 Table 2，并同步给出 Zou 修正泊松 RR 解决 OR 高估陷阱！'
    },
    intuition: {
      bam: 'Bam! 为什么 0/1 结局不能跑线性回归？因为直线会算出“-15%”或“130%”的荒谬死亡率！Logistic 回归用对数优势 `ln[p/(1-p)]` 优雅地把直线折成永远夹在 0 和 1 之间的 S 型曲线——而当结局发生率 >10% 时，记得补上 Zou 修正泊松求无偏 RR！',
      sections: [
        {
          heading: '1. 底层原理：从概率 p → 优势 Odds → Log-odds 与 OR = e^β',
          body: '若某组死亡概率 `p = 0.20`，则死亡优势 `Odds = p / (1 - p) = 0.20 / 0.80 = 0.25`（死 1 个伴随活 4 个）。对 Odds 取自然对数 `ln(Odds)` 后，取值范围从 `(0, +∞)` 展开为 `(-∞, +∞)`，终于可以做线性组合 `β₀ + β₁X₁ + ...`！因此当 `X₁` 增加 1 个单位，两组 `ln(Odds)` 之差等于 `β₁`，取指数 `exp(β₁)` 恰好就是**比值比 OR**！模型参数靠**极大似然估计（MLE）**求解（找一组 β 使实际观测到的所有存活与死亡组合出现概率乘积最大）。'
        },
        {
          heading: '2. 为什么结局发生率 > 10% 时 OR 会严重夸大 RR？',
          body: '详见 [[or_vs_rr]]：当死亡率极低（如 1%）时，`1 - p ≈ 1`，此时 `Odds ≈ p`，故 `OR ≈ RR`。但在 ICU 脓毒症队列里死亡率高达 24%–40%！举个数字直观感受：对照组死亡 40%（Odds=0.67），暴露组死亡 60%（Odds=1.50），实际风险只涨了 `RR = 60%/40% = 1.50` 倍，但算出来的 `OR = 1.50 / 0.67 = 2.25`——凭空夸大了 50%！标准顶刊解法就是采用 [[modified_poisson]] 直接求无偏校正 RR！'
        },
        {
          heading: '3. 小样本完全分离救星：Firth 惩罚回归与 Exact 精确 Logistic',
          body: '当某罕见并发症在对照组 0 例发生（完全分离 Complete Separation），普通 MLE 算出的 `β` 会冲向无穷大、SE 暴涨到上千、P = 0.99 彻底瘫痪！此时切换 **Firth 惩罚似然回归（`logistf`，首选）**或 **Exact 精确 Logistic 回归**即可给出稳健有限的 OR 与 95% CI。'
        }
      ]
    },
    companionTests: [
      { name: '连续自变量与 Logit 线性关系检验 (Box-Tidwell / RCS)', threshold: '交互项 `X * ln(X)` 或 RCS 非线性检验 P > 0.05', purpose: '确保连续协变量（如乳酸）以直线进入 Logit 无系统偏倚', planB: '若非线性显著，改用第 28 章 RCS 样条或临床分界值分组' },
      { name: 'EPV 充足性与共线性 VIF 核查', threshold: '满足 [[epv]] ≥ 10–20 且全部协变量 VIF < 5', purpose: '防系数过拟合膨胀与共线性反转', planB: '事件偏少时精简自由度或采用 Firth 惩罚似然回归' },
      { name: '强影响点 (Cook\'s Distance) 与拟合校准核查', threshold: '无极端高杠杆离群点操纵斜率；核对 AIC/BIC 与校准曲线', purpose: '确保主效应稳健', planB: '剔除极端离群点重跑作敏感性分析' }
    ],
    paperSuite: {
      main: ['Table 2：层级递进多因素回归主表（Crude → Model 1 → Model 2 → Model 3，含事件数/总数%、OR/RR 95% CI、P 值及分位数 P for trend）', 'Main Figure：多因素暴露效应森林图'],
      supplementary: ['Supp Table S1：全模型协变量完整系数与 VIF 诊断表（防主表陷入 Table 2 谬误）', 'Supp Table S2：Logistic OR 与修正泊松 RR 并排对照表（高发生率结局必备！）']
    },
    chartChecklist: [
      { item: '分位数切分进 Table 2 时，Q1 标为 Ref (1.00)，并附一列以**各分位中位数作为连续变量**算出的 `P for trend`', redFlag: '反例：在死亡率 30% 的队列中把 OR = 0.68 写成“死亡风险降低 32%”（必须严谨写 odds，或直接换修正泊松报 RR！）' }
    ],
    sensitivity: [
      { name: 'OR 与修正泊松 RR 双尺度互验', detail: '同步报告 Logistic OR 与 Modified Poisson RR，彻底封堵审稿人对高发生率 OR 夸大的质疑。' },
      { name: 'Firth 惩罚回归稀疏事件验证', detail: '次要罕见终点事件数 < 30 时用 Firth 回归复核。' }
    ],
    rCode: {
      title: 'R 实战：层级 Logistic、Zou 修正泊松求 RR、VIF 与 Firth 惩罚回归',
      packages: ['sandwich', 'lmtest', 'logistf', 'car'],
      code: `library(sandwich); library(lmtest); library(logistf); library(car)

# 1. 完全校正多因素 Logistic 回归 (Model 3) + VIF
m3_logit <- glm(mort_28d ~ treat_early + age + sex + ckd + sofa_d1 + lac_peak,
                family = binomial(), data = sepsis_clean)
vif(m3_logit)
exp(cbind(OR = coef(m3_logit), confint(m3_logit)))

# 2. 高发生率(>10%)结局：Zou 修正泊松回归 + 三明治稳健方差直接求无偏 RR！
m3_pois <- glm(mort_28d ~ treat_early + age + sex + ckd + sofa_d1 + lac_peak,
               family = poisson(link = "log"), data = sepsis_clean)
exp(cbind(RR = coef(m3_pois), coefci(m3_pois, vcov = vcovHC(m3_pois, type = "HC0"))))

# 3. 罕见事件 / 完全分离救场：Firth 惩罚似然 Logistic 回归
fit_firth <- logistf(rare_complication ~ treat_early + age + sofa_d1, data = sepsis_clean)
summary(fit_firth)`
    },
    searchKeywords: ['Logistic', '二分类', '修正泊松', 'Modified Poisson', 'Firth', 'Exact', '精确回归', 'OR', 'RR', 'Table 2', 'P for trend']
  },
  {
    id: 'ch12', num: 12, moduleId: 'm3', level: '进阶',
    title: '【新增】多分类与有序等级回归——有序 Logistic（比例优势模型）与无序多分类回归',
    subtitle: '别再把 AKI 0–3 期或脑卒中 mRS 0–6 分粗暴切成二分类！吃透共同 OR、Brant 检验与 Grotta 图',
    prerequisites: ['or_vs_rr', 'ordinal_logistic', 'vif'],
    storyline: {
      primary: '评估早期干预对 sepsis_aki 患者第 7 天肾脏结局有序等级（0=完全恢复、1=持续 AKI 1–2期、2=AKI 3期/RRT、3=死亡）的整体推移效应：用有序 Logistic 算出 Common OR = 0.72 (95% CI 0.64–0.81)，并通过 Brant 平行线检验！'
    },
    intuition: {
      bam: 'Bam! 把 4 级 AKI 或 7 级 mRS 硬切成“好/坏”二分类，等于白白扔掉 30% 以上样本量效能！有序 Logistic 像把多个二分类门槛叠加起来共用同一把斜率尺子（Common OR），一把尺子测出治疗把病人整体往更好等级推动的幅度！',
      sections: [
        {
          heading: '1. 有序 Logistic（比例优势模型 Proportional Odds）的底层直觉',
          body: '详见 [[ordinal_logistic]]：假设结局有 4 个有序等级（0 < 1 < 2 < 3），可以切出 3 道门槛：`≥1 vs 0`、`≥2 vs ≤1`、`3 vs ≤2`。如果干预在这 3 道门槛上降低恶化优势的幅度近似一致（**比例优势 / 平行线假定**），模型只需估计 3 个不同截距（门槛位置）+ **1 个共同斜率 `β`（即 `Common OR = e^β`）**，临床解读极度优雅：“干预使患者恶化到更高一级的共同优势降低 28%（Common OR = 0.72）”！'
        },
        {
          heading: '2. 必做前提检验：Brant 平行线假定违背了怎么办？',
          body: '如果某药只降低“死亡（等级 3）”但对“轻度 AKI（等级 1）”毫无作用，3 道门槛的真实 OR 相差悬殊，此时 **Brant 检验 `P < 0.05`**（违背比例优势假定）！两大标准 Plan B：① **部分比例优势模型（Partial Proportional Odds，`VGAM::vglm`）**——允许违背假定的变量在不同门槛拥有不同斜率；② 若结局本身无先后顺序（如 4 种不同感染致病菌谱），直接使用**无序多分类 Logistic 回归（Multinomial Logistic，`nnet::multinom`）**，以某一类为参照，分别报告其余每类的相对风险比（RRR）。'
        }
      ]
    },
    companionTests: [
      { name: '比例优势 / 平行线假定检验 (Brant Test)', threshold: '全局 Omnibus 及主暴露变量 Brant 检验 P > 0.05', purpose: '验证跨越所有有序等级门槛共用同一个 Common OR 是否合理', planB: '若 P < 0.05，分别展示各门槛二分类 OR 检验差异方向，并改用部分比例优势模型或无序多分类回归' },
      { name: '各等级事件数与 VIF 共线性核查', threshold: '每个有序类别均有足够样本量（防稀疏等级导致门槛发散）；VIF < 5', purpose: '保证每个切点截距与共同斜率稳定', planB: '合并极稀疏的相邻等级（如将 mRS 5 与 6 合并）' }
    ],
    paperSuite: {
      main: ['Main Figure（NEJM/Lancet 标配颜值图！）：**Grotta 水平堆叠等级推移条形图**（上下两条 100% 堆叠条，并用虚线连接两组各等级分界点，肉眼瞬间看清等级左移获益！）', 'Main Table：有序 Logistic 共同 OR (95% CI, P) + 各门槛二分类 OR 细分对照表'],
      supplementary: ['Supp Table：Brant 比例优势假定检验全表（各协变量与 Omnibus P 值）']
    },
    chartChecklist: [
      { item: 'Grotta 等级推移图必须在每个色块内部清晰标出该等级精确百分比（如 `24.0%`），并在图例按严重度从浅到深单调渐变配色', redFlag: '反例：做有序 Logistic 回归全文绝口不提是否检验了比例优势（平行线）假定！' }
    ],
    sensitivity: [
      { name: '各等级切点独立二分类 Logistic 对比', detail: '分别跑 `≥1 vs 0`、`≥2 vs ≤1`、`3 vs ≤2` 三个普通二分类 Logistic，直观证明各门槛 OR 方向高度一致。' }
    ],
    rCode: {
      title: 'R 实战：有序 Logistic (MASS::polr)、Brant 平行线检验与无序多分类 (nnet::multinom)',
      packages: ['MASS', 'brant', 'nnet', 'broom'],
      code: `library(MASS)
library(brant)
library(nnet)

# 1. 有序 Logistic 回归（比例优势模型，outcome 必须为 ordered factor！）
sepsis_clean$renal_ord <- factor(sepsis_clean$renal_grade_d7, levels = c(0, 1, 2, 3), ordered = TRUE)
fit_ord <- polr(renal_ord ~ treat_early + age + sex + sofa_d1, data = sepsis_clean, Hess = TRUE)
exp(cbind(Common_OR = coef(fit_ord), confint(fit_ord)))

# 2. 必做配套检验：Brant 比例优势（平行线）假定检验（要求 P > 0.05）
brant(fit_ord)

# 3. 无序多分类结局（如 4 种感染灶/分子亚型）：Multinomial Logistic 回归
fit_multi <- multinom(subtype_4cat ~ treat_early + age + sofa_d1, data = sepsis_clean, trace = FALSE)
broom::tidy(fit_multi, conf.int = TRUE, exponentiate = TRUE)`
    },
    searchKeywords: ['有序Logistic', '比例优势', 'Proportional Odds', 'Common OR', 'Brant检验', '平行线假定', '多分类回归', 'Multinomial', 'Grotta图', 'mRS']
  },
  {
    id: 'ch13', num: 13, moduleId: 'm3', level: '进阶',
    title: '计数与过离散结局回归——泊松、负二项、零膨胀（ZINB）与偏移量（Offset）',
    subtitle: '彻底讲清为什么不能拿普通泊松算住院天数/VFD，以及如何用 Offset 公平校正随访时长差异',
    prerequisites: ['poisson_offset', 'vif'],
    storyline: {
      primary: '评估早期干预对 sepsis_aki 28 天无呼吸机天数（VFD，0 天占比达 32% 且方差=105 远大于均值=11.4！）的影响：依次诊断泊松过离散与零膨胀，升级负二项（NB）与零膨胀负二项（ZINB）比较 AIC。',
      secondary: '在慢病辅线（哮喘/COPD 随访），每位患者随访年数不等（1–5 年），加入 `offset(log(follow_years))` 精准估计年急性加重发病率比（IRR）！'
    },
    intuition: {
      bam: 'Bam! 计数数据有三大坑：① 随访时间长短不一（不加 Offset 就把随访 5 年的人和随访 1 年的人硬比次数）；② 临床异质性导致方差远超均值（过离散让泊松狂报假阳性）；③ 死亡/健康人制造海量 0 值堆积（必须用 ZINB/Hurdle 双过程拆解）！',
      sections: [
        {
          heading: '1. 为什么随访时间不同必须加 `offset(log(time))`？',
          body: '泊松回归建模的是 `ln(期望事件数 μ) = β₀ + β₁X`。若患者 `i` 随访了 `Tᵢ` 年，我们要比的是**发病密度 `μ / Tᵢ`**，两边取对数即 `ln(μ) = ln(Tᵢ) + β₀ + β₁X`——把 `ln(Tᵢ)` 固定斜率为 1 放进公式右边，这就是 **Offset 偏移量**！此时 `exp(β₁)` 恰好是精确的**发病率比（Incidence Rate Ratio, IRR）**！'
        },
        {
          heading: '2. 过离散（Overdispersion）为何会摧毁泊松回归？负二项与 ZINB 怎么救场？',
          body: '详见 [[poisson_offset]]：泊松分布死板地假定“方差 = 均值”（离散度 = 1）。但真实临床中，有人住院 2 天有人住院 45 天，方差常是均值的 5–15 倍！此时泊松算出的标准误被人为压小好几倍，哪怕毫无差异也能算出 P < 0.001！\n• **升级 1：负二项回归（Negative Binomial）**：引入额外离散参数 `θ` 允许 `方差 = μ + μ²/θ`，瞬间驯服过离散！\n• **升级 2：零膨胀模型（ZIP / ZINB）与栏栅模型（Hurdle）**：把数据拆成两个临床过程同时建模——**① 二分类部分（Logistic）**：预测“会不会卡在 0（例如 28 天内死亡导致 VFD=0）”的 OR；**② 计数部分（负二项）**：在非 0 存活者中预测具体天数变化的 IRR！'
        }
      ]
    },
    companionTests: [
      { name: '泊松过离散检验 (`check_overdispersion`)', threshold: 'Dispersion Ratio ≤ 1.2 且检验 P > 0.05 才可用普通泊松；> 1.5 必须升级负二项', purpose: '杜绝标准误严重低估造成的假阳性', planB: '立即升级 `MASS::glm.nb()` 负二项回归' },
      { name: '零膨胀检验与多模型 AIC 优选 (`check_zeroinflation`)', threshold: '实测 0 值频数显著高于负二项预测 0 值频数，且 ZINB/Hurdle 的 AIC 显著更低', purpose: '判断是否需要双过程模型刻画结构性零堆积', planB: '按 AIC 最小与临床可解释性在 NB、ZINB 与 Hurdle 中择优' }
    ],
    paperSuite: {
      main: ['Main Table：负二项 IRR (95% CI, P) 主表，或 ZINB/Hurdle 双部分（Zero-part OR + Count-part IRR）规范表'],
      supplementary: ['Supp Table：过离散检验统计量 + Poisson / NB / ZIP / ZINB 四模型 AIC/BIC 对比附表']
    },
    chartChecklist: [
      { item: '使用无呼吸机天数（VFD）等复合计数指标时，必须在 Methods 明确写清“28 天内死亡者统一赋值为 0”', redFlag: '反例：对严重过离散且 0 值占 35% 的 VFD 直接跑普通 t 检验或普通线性回归！' }
    ],
    sensitivity: [
      { name: 'NB vs ZINB vs 非参数 Wilcoxon / Win Ratio 互验', detail: '针对 VFD 这种混合死亡的特殊分布，同步用负二项、ZINB 与 Win Ratio 交叉验证方向一致性。' }
    ],
    rCode: {
      title: 'R 实战：带 Offset 的泊松/负二项回归、过离散与零膨胀检验及 ZINB 建模',
      packages: ['MASS', 'performance', 'pscl'],
      code: `library(MASS)
library(performance)
library(pscl)

# 1. 泊松回归 + 必做过离散与零膨胀一键诊断
fit_pois <- glm(vfd_28d ~ treat_early + age + sofa_d1, family = poisson(), data = sepsis_clean)
check_overdispersion(fit_pois)
check_zeroinflation(fit_pois)

# 2. 升级负二项回归 (NB) 与零膨胀负二项 (ZINB)，按 AIC 择优
fit_nb   <- glm.nb(vfd_28d ~ treat_early + age + sofa_d1, data = sepsis_clean)
fit_zinb <- zeroinfl(vfd_28d ~ treat_early + age + sofa_d1 | treat_early + sofa_d1,
                     dist = "negbin", data = sepsis_clean)
AIC(fit_pois, fit_nb, fit_zinb)

# 3. 慢病辅线：随访时长不等时加入 offset(log(follow_years)) 求年急性加重发病率比 IRR
fit_irr <- glm.nb(exacerbation_cnt ~ policy_era + age + sex + offset(log(follow_years)),
                  data = cardio_cohort)`
    },
    searchKeywords: ['泊松回归', 'Poisson', '负二项', 'Negative Binomial', '过离散', '零膨胀', 'ZINB', 'Hurdle', 'Offset', 'IRR', 'VFD']
  },
  {
    id: 'ch14', num: 14, moduleId: 'm3', level: '基础',
    title: '【新增零基础专章】生存分析第一课——删失机制、KM 乘积极限法手算推演与 Log-rank 检验',
    subtitle: '用 8 例迷你患者手把手推演一遍 KM 生存率表，彻底搞懂删失分母变化与 Log-rank 卡方本质',
    prerequisites: ['chi_square_fisher', 'km_product_limit'],
    storyline: {
      primary: '从 sepsis_aki 中抽出 8 例典型患者（含死亡、转院失访删失与满 28 天存活删失），手算演练 Kaplan-Meier 乘积极限生存率每一步如何跌落，再推广到全队列 4,800 人绘制顶刊级带风险人数表的 KM 曲线并执行 Log-rank 检验！'
    },
    intuition: {
      bam: 'Bam! 生存分析最难缠的不是“死亡”，而是“删失（失访或研究结束还活着）”——直接扔掉失访者会严重低估生存率，把失访当存活又会高估！Kaplan-Meier 天才般地让删失者在失访前一直在分母里做贡献，失访那一刻悄悄退场，一滴信息都不浪费！',
      sections: [
        {
          heading: '1. 为什么生存数据不能用均数比较，也不能只看 28 天死亡率？',
          body: '① 两组 28 天死亡率都是 30%，但 A 组全死在第 2 天、B 组撑到第 25 天才死，临床价值天差地别——简单二分类丢掉了**“活了多久（时间维度）”**！\n② **右删失（Right Censoring）**：患者第 10 天好转转去外院失联，或到第 28 天随访截止仍存活，我们只知道他的真实生存时间 `> 10 天` 或 `> 28 天`。此外还有左删失（入组前事件已发生）与区间删失（两次复查之间发生复发）。'
        },
        {
          heading: '2. 手把手推演：Kaplan-Meier 乘积极限法（Product-Limit）是怎么算出来的？',
          body: '详见 [[km_product_limit]]：每次只有发生**真实死亡事件 `dⱼ`** 时，曲线才往下掉一个台阶！公式为：**`S(tⱼ) = S(tⱼ₋₁) × (1 - dⱼ / nⱼ)`**，其中 `nⱼ` 是就在 `tⱼ` 这一刻仍然在组且活着的风险人数（Number at risk）！\n• **关键悟点**：如果某人在第 7 天删失退出，那么在第 5 天算死亡率时他**在分母 `n` 里**；第 7 天曲线**水平不动（只画一个 `+` 号）**；到了第 10 天再有人死亡时，分母 `n` 才把他扣掉！请对照下方内嵌的 **8 例手算明细表**，30 秒彻底打通！'
        },
        {
          heading: '3. Log-rank 检验底层直觉 & Reverse KM 中位随访时间',
          body: '• **Log-rank 检验**：本质是把每个发生死亡的时刻都列一张 2×2 四格表，算出“如果两组生存一样，干预组在这一刻理应死多少人 `E₁`”，再把全随访期所有时刻的 `(实测死亡 O₁ - 期望死亡 E₁)` 汇总成一个自由度为 1 的卡方统计量！\n• **Reverse KM 法**：报告队列中位随访时间绝不能直接对全员随访天数求中位数（早期死亡会把它拉短），必须把“删失=1、死亡=0”反过来跑一次 KM 曲线求中位值！'
        }
      ]
    },
    companionTests: [
      { name: '非信息性删失假定核查 (Non-informative Censoring)', threshold: '失访/转院删失的原因与患者死亡风险独立（失访不是因为快死了自动出院回家！）', purpose: 'KM 与 Log-rank 成立的最核心前提', planB: '若大量自动出院/放弃治疗删失集中在极危重患者，必须做敏感性分析（将其视为死亡或采用 IPCW 加权）' },
      { name: '曲线形态与 Log-rank 适用性检查', threshold: '两条 KM 曲线全程不交叉，差异大致保持同向', purpose: 'Log-rank 在等比例风险下效能最高，若两曲线严重交叉 Log-rank 会把早晚正负差异互相抵消变成假阴性！', planB: '曲线交叉时改用第 15 章 **RMST（曲线下面积差）**或 Renyi/加权 Log-rank 检验' }
    ],
    paperSuite: {
      main: ['Main Figure：顶刊规范 KM 生存曲线（阶梯线 + 删失 `+` 记号 + 95% CI 带 + **底部精确对齐的 Number at risk 风险人数表** + Log-rank P 值 + 中位生存时间虚线）'],
      supplementary: ['Supp Table：各关键时间点（如第 7/14/21/28 天）两组累积生存率及 95% CI 精确明细表']
    },
    chartChecklist: [
      { item: 'KM 图底部**必须附带与时间轴刻度严格对齐的 `Number at risk` 风险人数表**，并在图注标明中位随访时间（Reverse KM 法）', redFlag: '反例：直接把中位随访时间算成 `median(time_28d)`，或者 KM 图没有风险人数表和删失标记！' }
    ],
    sensitivity: [
      { name: '最坏/最好情景删失敏感性', detail: '若存在较多自动出院失访，分别检验“失访按存活删失”与“失访视作死亡”对生存曲线的影响。' }
    ],
    rCode: {
      title: 'R 实战：8 例手算核对 KM 乘积极限表、Reverse KM 中位随访与顶刊风险表 KM 曲线',
      packages: ['survival', 'survminer'],
      code: `library(survival)
library(survminer)

# 1. 拟合 KM 曲线并查看每个事件时间点的风险人数 n.risk、死亡数 n.event 与生存率 S(t)
km_fit <- survfit(Surv(time_28d, mort_28d) ~ treat_early, data = sepsis_clean)
summary(km_fit, times = c(0, 7, 14, 21, 28))

# 2. Log-rank 检验比较两组整体生存曲线差异
survdiff(Surv(time_28d, mort_28d) ~ treat_early, data = sepsis_clean)

# 3. 反推 KM 法 (Reverse KM) 计算真实中位随访时间（把删失 status==0 设为事件！）
survfit(Surv(time_28d, mort_28d == 0) ~ 1, data = sepsis_clean)

# 4. 绘制出版级 KM 曲线（含底部对齐风险人数表 + 删失 + 记号 + 95% CI）
ggsurvplot(km_fit, data = sepsis_clean, risk.table = TRUE, conf.int = TRUE,
           pval = TRUE, censor.shape = "+", break.time.by = 7,
           palette = c("#475569", "#0d5c63"), risk.table.y.text = FALSE)`
    },
    searchKeywords: ['生存分析', 'Kaplan-Meier', 'KM曲线', '乘积极限法', '删失', 'Censoring', 'Log-rank', 'Reverse KM', '中位随访', 'Number at risk']
  },
  {
    id: 'ch15', num: 15, moduleId: 'm3', level: '核心',
    title: '多因素生存回归基石——Cox 比例风险模型、Schoenfeld PH 假定、RMST 与 Win Ratio',
    subtitle: '吃透半参数风险函数与 HR 本质，做完 PH 三件套校验，并用 RMST 与 Win Ratio 化解违背与复合终点',
    prerequisites: ['km_product_limit', 'ph_assumption', 'vif'],
    sandboxId: 'cox_ph',
    storyline: {
      primary: '在 sepsis_aki 中建立多因素 Cox 模型控制年龄、性别、SOFA 与乳酸（校正 HR = 0.78, 95% CI 0.70–0.88），完成 Schoenfeld PH 检验；随后演示 PH 违背时的 28 天 RMST 差值（+2.4 天）及分层复合终点 Win Ratio（死亡 > 持续 RRT > ICU 滞留）。'
    },
    intuition: {
      bam: 'Bam! 为什么 Cox 回归被称为“半参数神作”？因为 `h(t) = h₀(t) · exp(βX)` 根本不需要你猜基线风险曲线 `h₀(t)` 长什么样，只要两组风险比值 `HR = e^β` 随时间恒定（PH 假定），分子分母的 `h₀(t)` 自动约掉！——所以 PH 假定一旦破产，Cox 就必须换 Plan B！',
      sections: [
        {
          heading: '1. 风险函数 h(t) 与风险比 HR 的真正物理意义',
          body: '瞬时风险率 `h(t)` 指“好不容易活到第 t 天的患者，在下一秒突然死亡的瞬时速率”。**HR = 0.78** 代表“在随访期间的任意时刻，干预组在组存活者的瞬时死亡风险比对照组低 22%”——注意 HR 是**速率比**，并不直接等于 28 天累积死亡率之比（只有事件很罕见时 HR ≈ RR）！'
        },
        {
          heading: '2. 为什么 PH 假定违背时硬报单一 HR 会误导临床？三大 Plan B 怎么选？',
          body: '详见 [[ph_assumption]]：如果某激进手术前 7 天风险更高（HR = 1.6），撑过 7 天后远期大获益（HR = 0.4），强行算一个全程平均 HR = 0.95 会把截然相反的临床真相彻底抹平！\n• **Plan B1（协变量违背 PH）**：把该混杂放入 `strata()` 做**分层 Cox**（允许不同层有各自基线风险 `h₀(t)`）；\n• **Plan B2（主暴露违背 PH）**：按临床拐点拆分为 **0–7 天与 8–28 天分段 Cox**；\n• **Plan B3（顶刊极力推崇！）**：改用 **RMST（限制性平均生存时间）**，直接比较 28 天内两条 KM 曲线下的面积差——“28 天内干预组平均多存活 2.4 天（95% CI 1.1–3.7 天）”，完全不依赖 PH 假定！'
        },
        {
          heading: '3. 分层复合终点顶流：Win Ratio（胜率分析）',
          body: '传统首次事件 Cox 把“第 4 天轻度并发症”排在“第 20 天死亡”前面，轻重倒置！**Win Ratio** 按临床严重度排位（① 先比存活时间；平局则 ② 比免于 RRT 时间；仍平局则 ③ 比 ICU 住院时长），两组两两配对计算 `WR = 总胜场 / 总负场`，正迅速成为 NEJM/JAMA 重症与心血管首选！'
        }
      ]
    },
    companionTests: [
      { name: '等比例风险假定检验 (`cox.zph` Schoenfeld 残差)', threshold: 'GLOBAL 及主暴露 P > 0.05，Scaled Schoenfeld 残差拟合线近似水平', purpose: 'Cox 模型成立的最核心前提（审稿必查！）', planB: '协变量违背用 `strata()`；主暴露违背用分段 Cox 或 RMST' },
      { name: 'Martingale 残差线性检验 & dfbeta 强影响点 & VIF', threshold: '连续协变量 Martingale 残差无明显弯曲；VIF < 5', purpose: '排查非线性关系与极端病例操纵', planB: '连续变量改用第 28 章 Cox-RCS 样条' }
    ],
    paperSuite: {
      main: ['Main Table：人时发病密度 + 层级递进多因素 Cox 回归表（Crude → Model 3）', 'Main Figure：校正 KM 曲线（含风险人数表）及/或 Win Ratio 分层胜负贡献瀑布图'],
      supplementary: ['Supp Figure S1：各变量 Scaled Schoenfeld 残差随时间趋势图（必放！）', 'Supp Table S1：PH 检验卡方/P 值全表 + VIF 诊断表 + 28 天 RMST 差值对照表']
    },
    chartChecklist: [
      { item: 'Win Ratio 论文必须同时报告总 WR (95% CI)、Net Benefit (Win Difference) 及每一层级结局各自贡献的胜/负/平局百分比', redFlag: '反例：做多因素 Cox 回归却完全没做 Schoenfeld PH 假定检验，或在 KM 曲线明显交叉时硬报单一 HR！' }
    ],
    sensitivity: [
      { name: '28 天 RMST 差值交叉验证', detail: '无论 PH 检验是否通过，补充绝对时间尺度的 RMST 差值都能大幅增强临床可读性。' }
    ],
    rCode: {
      title: 'R 实战：多因素 Cox、Schoenfeld PH 检验图表、分层/分段 Cox 与 RMST',
      packages: ['survival', 'survminer', 'survRM2'],
      code: `library(survival); library(survminer); library(survRM2)

# 1. 多因素 Cox 回归 + 必做 Schoenfeld PH 假定检验与附件诊断图
fit_cox <- coxph(Surv(time_28d, mort_28d) ~ treat_early + age + sex + sofa_d1 + lac_peak,
                 data = sepsis_clean)
ph_res <- cox.zph(fit_cox)
print(ph_res)       # 附件表：单变量与 GLOBAL P 值
ggcoxzph(ph_res)    # 附件图：Scaled Schoenfeld 残差平滑趋势图

# 2. 若某协变量(如 icu_center)违背 PH：改用分层 Cox strata()
coxph(Surv(time_28d, mort_28d) ~ treat_early + age + sofa_d1 + strata(icu_center), data = sepsis_clean)

# 3. PH 违背 Plan B / 顶刊加分项：28 天限制性平均生存时间 (RMST) 差值与比值
rmst2(time = sepsis_clean$time_28d, status = sepsis_clean$mort_28d,
      arm = as.numeric(sepsis_clean$treat_early) - 1, tau = 28)`
    },
    searchKeywords: ['Cox回归', '比例风险', 'PH假定', 'Schoenfeld', 'RMST', '限制性平均生存时间', 'Win Ratio', '胜率分析', '分层Cox', 'Martingale']
  },
  {
    id: 'ch16', num: 16, moduleId: 'm4', level: '进阶',
    title: '真实世界研究顶层设计——PICOS/PECO、队列/巢式设计、SAP 与公共数据库（MIMIC/NHANES/UKB）',
    subtitle: '把扎实统计底座接入真实世界临床数据库：立项预注册、Time Zero 锁定与复杂抽样权重避坑',
    prerequisites: ['picos', 'survey_weight'],
    storyline: {
      primary: '在 sepsis_aki（对标 MIMIC-IV）中锁定 Time Zero = 入 ICU 确诊脓毒症合并 AKI 时刻，提前在 ChiCTR/OSF 注册统计分析计划（SAP），完成多次入 ICU 去重。',
      secondary: '在慢病辅线（NHANES）中构建 `svydesign(id=~psu, strata=~strata, weights=~wt_mec)` 复杂多阶段抽样权重对象，避免把加权样本错当简单随机样本！'
    },
    intuition: {
      bam: 'Bam! 真实世界研究 70% 的成败在跑第一行回归之前就已锁定：先定 PICOS 和 Time Zero、先写 SAP 预注册、先看清数据库抽样结构，审稿人绝挑不出硬伤！',
      sections: [
        {
          heading: '1. PICOS / PECO、巢式病例对照与统计分析计划（SAP）',
          body: '详见 [[picos]]：大型队列中若需补测昂贵生物标志物（如全蛋白组），无需测全队列几万人，可采用**巢式病例对照（Nested Case-Control）**或**病例队列（Case-Cohort）**高效省钱且保留前瞻性时间先后！正式跑数据前撰写并预注册 **SAP**，明确主结局、协变量与敏感性分析，从源头杜绝 P-hacking 质疑。'
        },
        {
          heading: '2. 主流医学公共数据库的底层数据结构与统计雷区',
          body: '• **MIMIC-IV / eICU（急危重症时序库）**：必查同一患者重复入院去重、基线窗与暴露窗严格早于结局（防不死时间偏倚）、多中心聚集性；\n• **NHANES（全国复杂抽样库）**：必须使用 [[survey_weight]]（合并 `k` 个周期需将权重除以 `k`），且切勿在 `svydesign()` 之前直接 `filter()` 删行（会破坏分层方差结构，必须用 `subset(design, ...)`！）；\n• **UK Biobank / CHARLS**：适合长期随访与以实际年龄为时间轴的生存分析，需讨论健康志愿者偏倚。'
        }
      ]
    },
    companionTests: [
      { name: 'Time Zero 时间窗逻辑审计', threshold: '基线混杂测量 ≤ Time Zero ≤ 暴露判定终点 < 结局发生时间', purpose: '从设计源头掐死反向因果与不死时间偏倚', planB: '动态延迟给药直接切入第 22 章 Target Trial Emulation' },
      { name: 'NHANES 复杂抽样对象完整性校验', threshold: '先基于全库建 `svydesign()`，再用 `subset()` 提取目标亚群', purpose: '确保泰勒线性化抽样方差计算绝对无偏', planB: '严禁先 `dplyr::filter()` 删掉非目标人群再套 `svydesign()`！' }
    ],
    paperSuite: {
      main: ['Figure 1：STROBE / RECORD 纳排流程图 + 研究时间窗设计架构图'],
      supplementary: ['Supp Table S1：STROBE / RECORD 报告规范自查对照表与 ICD/药物提取编码表']
    },
    chartChecklist: [
      { item: '公共数据库研究必须在 Methods 写明数据库精确版本号、提取人员 CITI 认证与伦理豁免说明', redFlag: 'NHANES 经典拒稿错：未加复杂抽样权重直接跑普通 `glm`/`coxph`，或在建设计对象前就删掉了非目标行！' }
    ],
    sensitivity: [
      { name: '重复入 ICU 去重敏感性', detail: '对比“仅保留首次入 ICU”与“保留全部记录+患者 ID 聚类稳健方差”的结果一致性。' }
    ],
    rCode: {
      title: 'R 实战：MIMIC-IV 首次入 ICU 去重时间校验 & NHANES 复杂抽样设计正确子集提取',
      packages: ['dplyr', 'survey'],
      code: `library(dplyr); library(survey)

# 1. MIMIC-IV 主线：首次入 ICU 去重 + 时间窗逻辑校验
sepsis_clean <- sepsis_aki_raw %>%
  arrange(subject_id, icu_intime) %>%
  group_by(subject_id) %>% slice(1) %>% ungroup() %>%
  filter(age >= 18, icu_los_hours >= 24, event_time_hours > 24)

# 2. NHANES 辅线：先全库建复杂抽样设计，再用 subset() 正确切取目标亚群！
full_design <- svydesign(id = ~psu, strata = ~strata, weights = ~I(wt_mec / 2),
                         nest = TRUE, data = nhanes_full)
target_design <- subset(full_design, age_entry >= 40 & has_mets == 1)`
    },
    searchKeywords: ['PICOS', 'PECO', 'SAP', '预注册', 'MIMIC', 'NHANES', '复杂抽样', '巢式病例对照', '病例队列', 'UK Biobank', 'STROBE', 'RECORD']
  },
  {
    id: 'ch17', num: 17, moduleId: 'm4', level: '核心',
    title: '全场景样本量估算与最小可检测效应量 MDE（PASS + R + 内嵌 6 场景交互实验室）',
    subtitle: '吃透样本量公式背后的四大杠杆，学会生存事件数换算、DEFF 设计效应与既有数据库 MDE 反推',
    prerequisites: ['hypothesis_test', 'mde'],
    sandboxId: 'sample_size',
    storyline: {
      primary: '前瞻立项：对照组死亡率 27% vs 干预组 21%（α=0.05, Power=90%），需净样本 2,162 例（按 15% 失访上浮至 2,544 例）；回顾性使用已有 MIMIC-IV（N=4,800）时，用 MDE 反推证实本样本量足以 80% 把握度检出低至 RR ≤ 0.87 的差异！',
      secondary: '在 NHANES 社区流调中乘以复杂抽样设计效应 DEFF = 1.5；直接在下方交互实验室动手试算全部 6 大场景！'
    },
    intuition: {
      bam: 'Bam! 样本量估算公式其实就 4 个旋钮：效应量越小、数据变异越大、要求把握度越高、容忍假阳性越低 → 所需人数就呈平方级飙升！切记：生存分析看的是“事件数 Events”，既有数据库请算 MDE 绝不算 Post-hoc Power！',
      sections: [
        {
          heading: '1. 为什么样本量与效应量呈“平方反比”关系？',
          body: '无论是均数比较 `n ∝ 2(Z_α + Z_β)² σ² / δ²` 还是率比较，分母都是**预期效应差值的平方 `δ²`**！这意味着：把预期死亡率降幅从 6% 调保守到 3%（缩小一半），所需样本量不是翻 2 倍，而是**暴涨 4 倍**！这也是课题立项前务必通过预实验或权威文献审慎设定预期效应量的根本原因。'
        },
        {
          heading: '2. 三大高频实战易错点（审稿人重点抽查）',
          body: '• **生存分析先算事件数，再除以事件率换算总人数**：Schoenfeld 公式算出来的是**所需终点死亡/复发事件数 `E`**（例如 380 例死亡）；如果队列 28 天死亡率是 24%，总入组人数 `N = 380 / 0.24 ≈ 1,584` 例，再按 10%–15% 失访上浮！\n• **整群/多中心抽样必乘设计效应 `DEFF = 1 + (m - 1) × ICC`**；\n• **回顾性数据库严禁算“事后检验效能 Post-hoc Power”**：详见 [[mde]]，事后拿观测 P 值反推 Power 在数学上只是 P 值的同义反复；规范做法是计算**最小可检测效应量（MDE）**写入 Methods！'
        }
      ]
    },
    companionTests: [
      { name: '失访率 / 数据缺失率上浮校验', threshold: '净样本量 ÷ (1 - 预期失访/缺失率)，常规临床研究上浮 10%–20%', purpose: '防止最终有效分析样本跌破 80% 把握度红线', planB: '在标书与 SAP 中以表格同时列出净样本量与上浮后招募总数' },
      { name: '多因素预测模型样本量校验', threshold: '构建预测模型时需额外在第 32 章用 Riley 四准则（`pmsampsize`）精确核算', purpose: '保证预测模型不出现过拟合收缩', planB: '见第 32 章 Riley 计算模板' }
    ],
    paperSuite: {
      main: ['Methods 的 Sample Size / Power Consideration 独立小节（可直接从下方交互计算器一键复制规范英文段落！）'],
      supplementary: ['Supp Figure / Table：不同预期效应量 × 把握度（80% / 90%）的样本量梯度敏感性对照表与 Power Curve 曲线']
    },
    chartChecklist: [
      { item: '样本量段落必须写清 5 要素：软件(PASS/R)、双侧/单侧 α、把握度 Power、预期对照组事件率/SD 及文献出处、失访上浮比例', redFlag: '审稿秒拒语录：“Because the result was not significant, post-hoc power analysis showed our power was only 38%.”' }
    ],
    sensitivity: [
      { name: '保守 vs 乐观效应量区间矩阵', detail: '标书申报时同时给出主预期效应量与保守效应量（缩小 20%）的样本量需求，体现严谨规划。' }
    ],
    rCode: {
      title: 'R 实战：两率、两均数、生存事件数 (Schoenfeld) 与 MDE 样本量估算代码',
      packages: ['pwr', 'powerSurvEpi'],
      code: `library(pwr); library(powerSurvEpi)

# 1. 两率比较（对照组 27% vs 干预组 21%，α=0.05, Power=90%）
power.prop.test(p1 = 0.27, p2 = 0.21, sig.level = 0.05, power = 0.90)

# 2. 两均数比较（差值 1.5, SD = 3.8, Power = 80%）
power.t.test(delta = 1.5, sd = 3.8, sig.level = 0.05, power = 0.80, type = "two.sample")

# 3. 生存分析 Cox/Log-rank 样本量（HR = 0.78, 暴露比 1:1, 总体事件率 24%）
ssizeCT.default(power = 0.90, k = 1, pE = 0.21, pC = 0.27, RR = 0.78, alpha = 0.05)`
    },
    searchKeywords: ['样本量', 'PASS', 'Power', '把握度', 'MDE', '非劣效', '优效', '等效', 'DEFF', 'Schoenfeld', '失访率']
  },
  {
    id: 'ch18', num: 18, moduleId: 'm4', level: '核心',
    title: '数据清洗、R tidyverse 流水线、缺失值多重插补（MICE）与顶刊级 Table 1',
    subtitle: '吃透 MICE+Rubin 合并方差直觉，学会用 tidyverse 高效清洗并一键生成顶刊规范 Table 1',
    prerequisites: ['central_dispersion', 'mice', 'survey_weight'],
    storyline: {
      primary: 'sepsis_aki 初筛 7,250 例按 4 条标准排除后得 4,800 例（画 STROBE 流程图）；基线血乳酸缺失 6.2%、白蛋白缺失 11.4%，用 MICE 生成 20 套完整集按 Rubin 法则合并，输出带总人群、分组、SMD 与缺失标注的顶刊 Table 1！'
    },
    intuition: {
      bam: 'Bam! 面对缺失数据，直接删行会引入选择偏倚，用均值填补会人为压扁标准差狂报假阳性——MICE 多重插补通过生成 20 个合理平行宇宙并把“宇宙间分歧”加回总方差，诚实保留了缺失带来的全部不确定性！',
      sections: [
        {
          heading: '1. 为什么不能简单均值填补？MICE + Rubin 法则的底层直觉',
          body: '详见 [[mice]]：假如 15% 患者缺白蛋白，你全填成平均值 `32.0 g/L`，数据分布就会在 32 处凭空竖起一根针，方差人为缩水导致 P 值虚小！**MICE（链式方程多重插补）**利用其他协变量和**结局变量 Y**的联合信息，通过预测均值匹配（`pmm`，确保填进去的数永远来自真实观测值范围、绝不出现负值！）生成 `m = 20` 套数据集，分别跑主模型后用 **Rubin 法则**把 `组内方差 + 组间插补方差` 合并，得出无偏点估计与诚实 95% CI！'
        },
        {
          heading: '2. 零基础掌握 R `tidyverse` 临床清洗 4 大核心习惯',
          body: '① 管道 `%>%` 顺流串联；② `filter()` 筛行、`mutate()` 造新变量、`pivot_longer()` 宽表转长表；③ 分类变量必用 `factor(..., levels=...)` 锁定对照组在首位；④ 用 `gtsummary::tbl_summary()` 或 `tbl_svysummary()` 直接导出出版级 Word Table 1，杜绝手工抄数出错！'
        }
      ]
    },
    companionTests: [
      { name: '缺失模式诊断 & 插补前后密度重叠检查', threshold: '各核心协变量缺失率 < 20%–30%；`densityplot(imp)` 插补红线与实测蓝线形态吻合', purpose: '核实插补未产生违背生理边界的失真分布', planB: '缺失率 > 40% 的非核心指标考虑剔除或在敏感性分析中单独设“缺失类别”' },
      { name: '纳入人群 vs 因缺失被排除人群基线对比', threshold: '检验被排除者与纳入者在年龄、危重度、死亡率上是否存在显著差异', purpose: '排查剔除缺失病例是否导致选择偏倚', planB: '将对比表放入 Supp Table 并在局限性中坦诚说明' }
    ],
    paperSuite: {
      main: ['Figure 1：STROBE 患者筛选纳排流程图（加减 100% 闭合）', 'Table 1：出版级基线特征表（总人群 + 分组 + SMD/P值 + 缺失标注；NHANES 必须加权）'],
      supplementary: ['Supp Table S1：缺失率明细与纳入/排除人群对比表', 'Supp Figure S1：缺失 UpSet 模式图 + MICE 插补密度重叠诊断图']
    },
    chartChecklist: [
      { item: 'Table 1 必须在表注写明连续正态/偏态表示法、各统计检验法、所有医学缩写全称，以及是否展示 SMD', redFlag: '致命错误：做 MICE 多重插补时把结局变量 Y 排除在插补矩阵之外（这会把暴露-结局真实关联人为向无效值稀释！）' }
    ],
    sensitivity: [
      { name: '完整病例敏感性分析 (Complete-case Analysis)', detail: '主分析用 MICE 20 套合并结果，敏感性分析必在未插补的完整病例中复跑验证方向一致！' }
    ],
    rCode: {
      title: 'R 实战：tidyverse 清洗、MICE 20 套插补（Rubin 合并）与顶刊 Table 1 一键导出',
      packages: ['tidyverse', 'mice', 'naniar', 'gtsummary'],
      code: `library(tidyverse); library(mice); library(naniar); library(gtsummary)

# 1. 缺失模式可视化（附件图）+ MICE 20 套插补（必须包含结局变量 mort_28d！）
gg_miss_upset(sepsis_clean, nsets = 6)
imp <- mice(sepsis_clean, m = 20, method = "pmm", maxit = 10, seed = 2026, printFlag = FALSE)
densityplot(imp, ~ lac_peak + albumin)

# Rubin 法则合并 20 套模型结果
fit_pool <- with(imp, glm(mort_28d ~ treat_early + age + sofa_d1 + lac_peak, family = binomial))
summary(pool(fit_pool), conf.int = TRUE, exponentiate = TRUE)

# 2. 顶刊级 Table 1（含总人群列 + SMD 列 + 缺失数 + 自动加粗）
sepsis_clean %>%
  select(treat_early, age, sex, sofa_d1, lac_peak, albumin, mort_28d) %>%
  tbl_summary(by = treat_early,
              statistic = list(all_continuous() ~ "{median} ({p25}, {p75})", age ~ "{mean} ({sd})"),
              missing_text = "Missing") %>%
  add_overall() %>% add_difference(everything() ~ "smd") %>% add_p() %>% bold_labels()`
    },
    searchKeywords: ['tidyverse', '数据清洗', '缺失值', 'MICE', '多重插补', 'Rubin', 'Table 1', 'STROBE', '流程图', 'gtsummary']
  }
];
