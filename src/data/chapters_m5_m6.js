// 模块五（第 19–24 章：真实世界混杂控制与现代因果推断）与模块六（第 25–26 章：交互、亚组与因果中介）
export const CHAPTERS_M5_M6 = [
  {
    id: 'ch19', num: 19, moduleId: 'm5', level: '核心',
    title: '偏倚全景、有向无环图（DAG）与五大协变量筛选策略（含 Δβ 法与 Table 2 谬误）',
    subtitle: '为什么不能用“单因素 P<0.05 筛变量”？用因果网络分清混杂、中介、碰撞与效应修饰',
    prerequisites: ['confounding', 'dag', 'vif'],
    storyline: {
      primary: '在 sepsis_aki 中粗分析显示“干预组死亡率略高”（指示混杂 + 辛普森悖论）。先画 DAG 锁定最小充分调整集（年龄、性别、CKD、基线 SOFA、初始乳酸、中心），排除中介（第 3 天 IL-6）与碰撞节点（ICU 二次感染），再用 Δβ ≥ 10% 核验实质性混杂。'
    },
    intuition: {
      bam: 'Bam! 真实世界没有随机化保护伞：分不清混杂、中介和碰撞因子，哪怕多加一个错变量，都能把救命药算成毒药！先画 DAG 定因果架构，再结合 Δβ ≥ 10% 精简混杂集，才是现代顶刊通行证！',
      sections: [
        {
          heading: '1. 为什么加错变量反而制造偏倚？——四角色因果原理拆解',
          body: '详见 [[confounding]]：\n• **混杂因子 (`暴露 ← C → 结局`)**：开放了一条非因果“后门路径”，必须校正以封死后门；\n• **中介因子 (`暴露 → M → 结局`)**：处于因果主干道上，算总效应时校正它等于把药效活生生掐断；\n• **碰撞因子 (`暴露 → K ← 未测量危重度 → 结局`)**：原本阻塞的路径，一旦在模型里校正或按 K 筛选人群，反而强行打通虚假关联（如经典“肥胖悖论”）；\n• **效应修饰/交互因子**：不同亚群疗效本身不同，应在第 25 章分层报告！'
        },
        {
          heading: '2. 五大混杂筛选策略评测 & Table 2 谬误避坑',
          body: '详见 [[dag]]：① **临床先验 + DAG 后门准则（首选）**；② **`Δβ`（Change-in-Estimate ≥ 10% 法）**：在合法混杂候选池中逐个增删变量，直接看它有没有把主暴露系数扯偏 ≥ 10%，极其直观实用；③ LASSO/Double LASSO；④ AIC/BIC；⑤ **单因素 P<0.05 或 Stepwise 逐步回归（顶刊严批！）**：既可能漏掉负混杂又可能误拉碰撞因子。同时切记避免 **Table 2 谬误**：主表只解读主暴露效应，切勿把模型中其他混杂协变量的 OR 当作各自独立因果效应解读！'
        }
      ]
    },
    companionTests: [
      { name: 'DAG 最小充分调整集检验 (`dagitty`)', threshold: '封闭全部暴露←…→结局后门路径，且绝不调整任何暴露的后代(中介/碰撞)节点', purpose: '从因果结构上消除混杂与碰撞偏倚', planB: '无法测量的混杂标记为 U，在第 37 章用 E-value 定量防御' },
      { name: 'Δβ 效应变化轨迹核查 (`chest`)', threshold: '逐一加入候选混杂记录主暴露效应变动百分比（≥10% 强制保留）', purpose: '透明呈现各混杂因子对主效应的实际拉偏幅度', planB: '即使 Δβ < 10%，核心临床公认变量（年龄/性别/基线 SOFA）仍按先验保留' }
    ],
    paperSuite: {
      main: ['Methods 声明协变量基于先验医学知识与 DAG 确定；Table 2 聚焦主暴露层级调整'],
      supplementary: ['Supp Figure S1：先验因果 DAG 图（区分暴露/结局/混杂/中介/未测量混杂）', 'Supp Figure S2：Δβ 混杂效应变动轨迹图']
    },
    chartChecklist: [
      { item: 'DAG 箭头必须严格遵守时间先后顺序（基线 → 暴露 → 中间指标 → 结局）', redFlag: '反例：在 Methods 写“单因素 P < 0.1 的变量全部纳入多因素回归”且无任何先验或 DAG 依据' }
    ],
    sensitivity: [
      { name: '极简调整集 vs 饱和全调整集互验', detail: '对比 DAG 最小充分集、Δβ≥10% 精简集与全基线协变量饱和模型三者的主效应一致性。' }
    ],
    rCode: {
      title: 'R 实战：DAG 最小充分调整集推导 (dagitty) 与 Δβ ≥ 10% 混杂筛选 (chest)',
      packages: ['dagitty', 'ggdag', 'chest'],
      code: `library(dagitty); library(ggdag); library(chest)

sepsis_dag <- dagitty('dag {
  Age -> Treat; Age -> Death; SOFA -> Treat; SOFA -> Death; Lactate -> Treat; Lactate -> Death
  Treat -> IL6_Drop -> Death
  Treat -> Nosocomial_Inf; U_Severe -> Nosocomial_Inf; U_Severe -> Death
  Treat -> Death
}')
adjustmentSets(sepsis_dag, exposure = "Treat", outcome = "Death")
ggdag_adjustment_set(sepsis_dag, exposure = "Treat", outcome = "Death") + theme_dag()

# Δβ (Change-in-Estimate) 混杂筛选轨迹图
res_cie <- chest_glm(crude = "mort_28d ~ treat_early",
                     xlist = c("age", "sex", "ckd", "sofa_d1", "lac_peak", "albumin"),
                     data = sepsis_clean, family = "binomial")
chest_plot(res_cie)`
    },
    searchKeywords: ['偏倚', '混杂', '碰撞偏倚', 'Collider', 'DAG', '有向无环图', 'Δβ', '变量筛选', 'Table 2谬误', '辛普森悖论', 'chest']
  },
  {
    id: 'ch20', num: 20, moduleId: 'm5', level: '核心',
    title: '倾向性评分匹配（PSM）全流程——卡尺权衡、共同支撑域、|SMD| < 0.10 铁律与 Love Plot',
    subtitle: '为什么匹配后绝不能凭 P > 0.05 宣称基线均衡？彻底吃透 PS 降维原理与匹配美学规范',
    prerequisites: ['dag', 'smd'],
    sandboxId: 'psm_caliper',
    storyline: {
      primary: '在 sepsis_aki 中干预组基线 SOFA 显著更高（原始 SMD = 0.42）。采用 1:1 无放回最近邻匹配（logit PS 卡尺 0.2 SD），配对 1,720 对，全部基线协变量 |SMD| 压至 < 0.05，并核查未匹配剔除人群的基线特征！'
    },
    intuition: {
      bam: 'Bam! 如果同时按年龄、性别、SOFA、乳酸、肌酐精确一对一配对，99% 的病人都找不到完全一样的双胞胎！倾向性评分（PS）把几十个基线混杂压缩成 1 个 0–1 的“用药概率标尺”——只要两个病人 PS 几乎相同，他们在几十个基线混杂上的平均分布就会神奇地自动拉平！',
      sections: [
        {
          heading: '1. 底层原理：为什么卡尺（Caliper）定在 0.2 × SD(logit PS)？',
          body: '卡尺规定了一对匹配患者 PS 的最大允许差距。卡尺过宽（如 0.5）会拉郎配、残留大量混杂；卡尺过严（如 0.02）会扔掉大量极端危重病例导致代表性坍塌（外部效度受损）。Austin 大规模模拟证实 `0.2 × SD(logit PS)` 是偏差消除与样本保留的最佳黄金折中点！'
        },
        {
          heading: '2. 为什么审稿人痛恨“匹配后 P > 0.05 证明基线均衡”？',
          body: '详见 [[smd]]：假设检验 P 值强依赖样本量！匹配丢掉一半样本后，哪怕两组基线还差得挺远，仅仅因为样本量砍半就能轻易算出 `P > 0.05`！唯有**标准化均数差 `|SMD| = |x̄₁ - x̄₀| / √[(s₁²+s₀²)/2]`** 完全不受样本量欺骗，**`|SMD| < 0.10`（理想 `< 0.05`）+ Love Plot + PS 镜像重叠图**才是顶刊硬通货！'
        }
      ]
    },
    companionTests: [
      { name: '协变量均衡性检验 (`|SMD| < 0.10` & 方差比 0.5–2.0)', threshold: '全部基线协变量匹配后 |SMD| < 0.10', purpose: '核实伪随机化真正拉平了基线差异', planB: '收紧卡尺、在 PS 模型加样条/交互项，或在匹配后结局模型中对残余不平变量二次校正（双重稳健）' },
      { name: '共同支撑域重叠检验 (Positivity) & 匹配对聚类稳健方差', threshold: 'PS 镜像直方图充分重叠；结局回归必须用 `subclass` 聚类稳健标准误', purpose: '防止在无对照区域强行外推及匹配相关性导致标准误失真', planB: '采用 `vcovCL(..., cluster = ~subclass)` 或切换第 21 章重叠加权 OW' }
    ],
    paperSuite: {
      main: ['Table 1（双联并排）：匹配前队列（N, 统计量, SMD）+ 匹配后队列（N, 统计量, SMD）', 'Table 2：原始、多因素回归与 PSM 队列结局汇总'],
      supplementary: ['Supp Figure S1（必放）：Love Plot（`|SMD| = 0.10` 红线）', 'Supp Figure S2（必放）：匹配前后 PS 镜像直方图 / 核密度重叠图', 'Supp Table S1：成功匹配 vs 未匹配剔除人群的基线对比表']
    },
    chartChecklist: [
      { item: 'Love Plot 必须按匹配前 |SMD| 从大到小排列所有纳入 PS 的协变量，清晰标出 `0.10` 垂直虚线', redFlag: '反例：做 PSM 全文不放 Love Plot 和 PS 重叠图，仅用 Table 1 的 P > 0.05 宣称基线均衡！' }
    ],
    sensitivity: [
      { name: '不同卡尺（0.1 vs 0.2）与匹配比例（1:1 vs 1:2）敏感性', detail: '验证主效应不因卡尺微调或匹配比例改变而翻转。' }
    ],
    rCode: {
      title: 'R 实战：PSM 1:1 匹配、Love Plot、PS 镜像重叠图与匹配对聚类稳健估计',
      packages: ['MatchIt', 'cobalt', 'sandwich', 'lmtest'],
      code: `library(MatchIt); library(cobalt); library(sandwich); library(lmtest)

m_out <- matchit(treat_early ~ age + sex + ckd + sofa_d1 + lac_peak + icu_center,
                 data = sepsis_clean, method = "nearest", distance = "glm",
                 link = "logit", caliper = 0.2, ratio = 1)

love.plot(m_out, binary = "std", thresholds = c(m = 0.1), abs = TRUE, var.order = "unadjusted")
bal.plot(m_out, var.name = "distance", which = "both", type = "histogram", mirror = TRUE)

m_data <- match.data(m_out)
fit_psm <- glm(mort_28d ~ treat_early + age + sofa_d1 + lac_peak,
               data = m_data, family = binomial(), weights = weights)
coeftest(fit_psm, vcov. = vcovCL, cluster = ~subclass)`
    },
    searchKeywords: ['PSM', '倾向性评分', '匹配', 'Love Plot', 'SMD', '卡尺', 'caliper', 'MatchIt', 'cobalt', 'PS重叠图']
  },
  {
    id: 'ch21', num: 21, moduleId: 'm5', level: '高阶',
    title: '倾向性评分加权进阶——稳定 IPTW、重叠加权（OW）与双重稳健估计',
    subtitle: '不丢弃一例样本：讲透 ATE/ATT/ATO 临床含义与为何 Overlap Weighting 正在征服顶刊',
    prerequisites: ['smd', 'stabilized_weights'],
    storyline: {
      primary: '保留 sepsis_aki 全部 4,800 例患者，并行执行稳定 IPTW（1%/99% 截断，估全人群 ATE）与重叠加权 OW（估临床均势人群 ATO），绘制 IPTW-Cox 加权生存曲线并与 PSM/多因素回归横向互验！'
    },
    intuition: {
      bam: 'Bam! 逆概率加权（IPTW）像一台“统计克隆机”：如果某类危重患者只有 10% 的概率没用上药（1-PS = 0.1），那这 1 个没用药的稀有对照就被赋予权重 1/0.1 = 10，相当于一人分身 10 个补齐空缺——从而在不丢掉任何病人的前提下凭空造出一个基线完全均衡的伪人群！',
      sections: [
        {
          heading: '1. 为什么 IPTW 会遭遇“极端权重爆炸”？重叠加权（OW）如何降维打击？',
          body: '详见 [[stabilized_weights]]：如果某病人 `PS = 0.005`，普通 IPTW 权重高达 `1/0.005 = 200`，这 1 个病人的生死就能掀翻整项研究！两大救星：\n• **稳定 IPTW + 1%/99% 截断**：分子乘以边际处理率 `P(A=1)` 使权重均值回到 `1.0`，再把极端 1% 权重封顶；\n• **重叠加权（Overlap Weighting, OW —— JAMA/BMJ 新宠！）**：干预组权重 = `1 - PS`，对照组权重 = `PS`！看看它的数学魔力：① 权重永远被锁死在 `[0, 1]` 之间，**绝无极端权重**；② 在 Logistic PS 模型下，加权后所有协变量的 **SMD 理论上精确等于 0.000**；③ 目标人群（ATO）恰好是 `PS ≈ 0.5`（临床医生真正拿不准用不用药）的**临床均势人群**，决策指导意义最强！'
        },
        {
          heading: '2. 双重稳健估计（Doubly Robust）：给统计模型上“双保险”',
          body: '在 IPTW / OW 加权后的伪人群中，再把核心基线协变量放进结局回归模型里二次校正——统计学证明：**只要倾向性评分模型 OR 结局回归模型二者之中哪怕只有一个设定正确，最终估计结果依然无偏！**'
        }
      ]
    },
    companionTests: [
      { name: '加权均衡性 (`|SMD| < 0.10`) 与有效样本量 (ESS) 诊断', threshold: '加权后所有协变量 |SMD| < 0.10；稳定权重均值 ≈ 1.0 且无极端离群权重；ESS 未严重塌缩', purpose: '确保伪人群均衡且方差未膨胀', planB: '1%/99% 截断权重，或改用重叠加权（OW）' },
      { name: '三明治稳健方差核查', threshold: '加权回归必须开启 `robust = TRUE` 或使用 `survey::svyglm`', purpose: '权重会人为改变伪样本量，普通标准误会导致严重假阳性', planB: '所有加权模型一律强制启用稳健方差或 Bootstrap 95% CI' }
    ],
    paperSuite: {
      main: ['Table 1：原始队列 vs 加权伪人群双联基线表（含 SMD）', 'Main Figure / Table：多方法（Crude / 多因素 / PSM / IPTW / OW / 双重稳健）一致性对比主表与 IPTW-Cox 曲线'],
      supplementary: ['Supp Figure S1：加权前后 Love Plot + PS 分布图', 'Supp Figure S2：IPTW 稳定权重分布箱线图与 ESS 汇总表']
    },
    chartChecklist: [
      { item: 'Methods 必须明确写出目标因果估计量是 ATE（IPTW）、ATT（PSM）还是 ATO（OW），以及是否稳定化与截断分位', redFlag: '致命错误：跑完 IPTW 直接把 weights 塞进普通 glm/coxph 却不启用稳健方差估计！' }
    ],
    sensitivity: [
      { name: '无截断 vs 1%/99% 截断 vs 5%/95% 截断 vs OW 对比', detail: '用表格并排证明结论不依赖极少数高权重个体。' }
    ],
    rCode: {
      title: 'R 实战：稳定 IPTW、重叠加权 (OW)、权重诊断与双重稳健 IPTW-Cox',
      packages: ['WeightIt', 'cobalt', 'survival'],
      code: `library(WeightIt); library(cobalt); library(survival)

# 1. 稳定 IPTW (ATE) + 1%/99% 截断 & 重叠加权 OW (ATO)
w_iptw <- trim(weightit(treat_early ~ age + sex + ckd + sofa_d1 + lac_peak,
                        data = sepsis_clean, method = "ps", estimand = "ATE", stabilize = TRUE),
               at = 0.99, lower = TRUE)
w_ow   <- weightit(treat_early ~ age + sex + ckd + sofa_d1 + lac_peak,
                   data = sepsis_clean, method = "ps", estimand = "ATO")
summary(w_iptw); love.plot(w_ow, thresholds = c(m = 0.1), abs = TRUE)

# 2. 双重稳健 IPTW-Cox（必须开启 robust = TRUE！）
coxph(Surv(time_28d, mort_28d) ~ treat_early + age + sofa_d1,
      data = sepsis_clean, weights = w_iptw$weights, robust = TRUE)`
    },
    searchKeywords: ['IPTW', '逆概率加权', '重叠加权', 'Overlap Weighting', 'OW', 'ATE', 'ATT', 'ATO', '双重稳健', 'WeightIt', '稳定权重']
  },
  {
    id: 'ch22', num: 22, moduleId: 'm5', level: '高阶',
    title: '目标试验模拟（Target Trial Emulation）与不死时间偏倚控制（CCW 与 Landmark）',
    subtitle: '一图揭穿“白送免死金牌”制造的神药假象，掌握 Hernán 7 要素与克隆-删失-加权实战',
    prerequisites: ['picos', 'immortal_time', 'stabilized_weights'],
    storyline: {
      primary: '评估“入 ICU 48h 内启动早期干预 vs 48h 内不启动”：直接按 48h 内是否用过药分组并从入 ICU 0h 起算死亡会触发致命不死时间偏倚！改用 Target Trial 7 要素 + 克隆-删失-加权（CCW）与 48h Landmark 彻底对齐 Time Zero！'
    },
    intuition: {
      bam: 'Bam! 真实世界药物研究最容易产出“救命神药假象”的元凶就是不死时间偏倚：凡是入组第 36 小时才用上药的人，前 36 小时肯定都活着（死了就进不了用药组，反而被算进对照组死亡！）——把观察性研究严格按虚拟 RCT 规则做 Target Trial 模拟，彻底锁死 Time Zero！',
      sections: [
        {
          heading: '1. 克隆-删失-加权（Clone-Censor-Weighting, CCW）三步魔术原理解析',
          body: '详见 [[immortal_time]]：在宽限期（如 48h 内启动干预）研究中，入组 0h 时根本不知道患者最终会在 48h 内用药还是不用药！CCW 怎么解？\n• **第 1 步（克隆 Clone）**：在 Time Zero（0h）把每位患者复制成两份，1 份塞进“48h 内启动干预臂”，1 份塞进“48h 内不启动臂”——**零时刻两组基线 100% 完全一致且零不死时间**！\n• **第 2 步（人为删失 Censor）**：随时间推移，一旦某副本的实际行为违背了所属臂的策略（例如“不启动臂”的副本在第 18h 实际用了药，或“启动臂”满 48h 仍未用药），就在违背那一刻把该副本删失！\n• **第 3 步（逆概率删失加权 IPCW）**：由于人为删失与病情演变有关，用 IPCW 权重把被删失者的权重分配给仍在臂内、特征相似的同伴，最后用**按患者 ID 聚类的非参数 Bootstrap** 算 95% CI！'
        },
        {
          heading: '2. Landmark 界标法与时依暴露 Cox（`tmerge`）怎么配合？',
          body: '• **Landmark 界标法**：把随访起点推迟到 48h，剔除前 48h 内死亡/失访者，直观易懂但舍弃了前 48h 早期事件；\n• **时依暴露 Cox（`tmerge`）**：用药前归对照人时、用药后切入治疗人时，适合起效快且无严重时依混杂反馈的场景。三法结合验证，审稿人挑不出毛病！'
        }
      ]
    },
    companionTests: [
      { name: 'Target Trial 7 要素逐项对齐核查', threshold: '纳排、策略、分配、Time Zero、结局、因果对比(ITT/PP)、分析计划全部与理想 RCT 一一对应', purpose: '在设计阶段消灭时间错位与选择偏倚', planB: '无法模拟的要素（如双盲）在 7 要素对照表中如实说明' },
      { name: 'CCW 聚类 Bootstrap 95% CI 核查', threshold: '严禁使用克隆后模型自带默认标准误，必须按原始 `subject_id` 重抽样 500–1000 次求 95% CI', purpose: '克隆使样本量翻倍，直接用默认 SE 会导致 95% CI 严重偏窄假阳性！', planB: '在附件中给出宽限期内 IPCW 权重分布诊断图' }
    ],
    paperSuite: {
      main: ['Table 1 / Box 1（必放！）：Hypothetical Target Trial vs Emulated Observational Trial 7 要素对照主表', 'Figure 1：研究时间轴与克隆-删失策略示意图', 'Main Figure：CCW 加权 28 天累积死亡风险曲线与风险差'],
      supplementary: ['Supp Table：Landmark（24h / 48h / 72h）与时依暴露 Cox 敏感性对比表']
    },
    chartChecklist: [
      { item: '时间轴示意图必须标清基线采集窗、Time Zero、宽限期（Grace Period）与随访截止点', redFlag: '致命错误：克隆翻倍后直接拿 `coxph()` 默认 P 值投稿，或把 48h 内才给药的病人直接从 0h 划归干预组！' }
    ],
    sensitivity: [
      { name: '多宽限期窗口敏感性（24h vs 48h vs 72h）', detail: '验证不同宽限期设定下 CCW 与 Landmark 的结论高度一致。' }
    ],
    rCode: {
      title: 'R 实战：时依暴露 Cox (tmerge) 与 48h Landmark 界标分析模板',
      packages: ['survival', 'dplyr'],
      code: `library(survival); library(dplyr)

# 1. 时依暴露 Cox (tmerge)：用药前人时归 0，首次用药日 t_start_treat 起切为 1
td_base <- tmerge(sepsis_clean, sepsis_clean, id = subject_id, death = event(time_28d, mort_28d))
td_data <- tmerge(td_base, sepsis_clean, id = subject_id, treat_td = tdc(t_start_treat))
coxph(Surv(tstart, tstop, death) ~ treat_td + age + sofa_d1 + lac_peak, data = td_data)

# 2. 48h Landmark 界标敏感性分析（剔除前 48h 内已发生结局者）
lm_48h <- sepsis_clean %>%
  filter(time_28d > 2) %>%
  mutate(time_post48 = time_28d - 2,
         treat_by48  = if_else(!is.na(t_start_treat) & t_start_treat <= 2, 1, 0))
coxph(Surv(time_post48, mort_28d) ~ treat_by48 + age + sofa_d1, data = lm_48h)`
    },
    searchKeywords: ['Target Trial', '目标试验模拟', 'TTE', '不死时间偏倚', 'Immortal Time', '克隆删失加权', 'CCW', 'Landmark', 'tmerge']
  },
  {
    id: 'ch23', num: 23, moduleId: 'm5', level: '高阶',
    title: '纵向时依混杂深化——治疗-混杂反馈环、边缘结构模型（MSM）与参数 G-formula',
    subtitle: '破解 ICU 连续救治中“昨日给药改今日病情、今日病情定今日给药”的死局',
    prerequisites: ['time_varying_confounding', 'stabilized_weights', 'confounding'],
    storyline: {
      primary: 'ICU 连续 7 天救治中，第 t-1 天干预改善第 t 天血乳酸/MAP，而第 t 天血乳酸/MAP 又决定第 t 天是否继续干预且直接影响 28 天死亡！用人-天长格式 MSM（逐日 IPTW×IPCW 累积权重）与参数 G-formula 模拟对比“持续干预” vs “乳酸 > 3.0 动态启动”的反事实死亡率！'
    },
    intuition: {
      bam: 'Bam! 面对治疗-混杂反馈环，传统多因素模型进退两难：把每天动态乳酸塞进回归会截断前一天用药的疗效且引爆碰撞偏倚，不塞又残留当天混杂！MSM 用每天的逆概率加权在因果图里把“今日乳酸→今日给药”的箭头一刀剪断，完美化解死结！',
      sections: [
        {
          heading: '1. 为什么传统时依 Cox 面对反馈环会彻底失灵？',
          body: '详见 [[time_varying_confounding]]：在 `Treat(d1) → Lac(d2) → Treat(d2) → Death` 链条中，`Lac(d2)` 身兼三重身份——它是 `Treat(d1)` 的**中介**、是 `Treat(d2)` 的**混杂**、还是 `Treat(d1) → Lac(d2) ← U(危重度)` 的**碰撞节点**！任何基于条件回归的调整都无法同时满足这三重矛盾，必须跳出条件回归，改用 **G-方法家族（MSM 逆概率加权 & 参数 G-formula）**！'
        },
        {
          heading: '2. MSM 逐日连乘权重与参数 G-formula 模拟动态策略直觉',
          body: '• **MSM**：把数据铺成每人每天一行的长格式，逐日算稳定权重 `SW(t) = P(A_t | A_{t-1}, 基线) / P(A_t | A_{t-1}, 基线, 今日时依混杂)` 并从第 1 天连乘到第 t 天，再乘删失权重 IPCW；在加权伪人群中拟合 Pooled Logistic（仅放基线与治疗历史，**不再放时依混杂！**）即可得无偏边际因果效应！\n• **参数 G-formula**：直接建立每日混杂演变模型与结局模型，通过蒙特卡洛模拟比较多种贴近床旁实际的**动态阈值策略**（如“仅当每日血乳酸 > 3.0 时给药”）。'
        }
      ]
    },
    companionTests: [
      { name: '逐日累积稳定权重均值与极值诊断', threshold: '各随访日累积权重均值接近 1.0，检查 99th 百分位与最大值是否随天数拉长而暴涨', purpose: '防权重连乘导致个别个体权重爆炸撑爆方差', planB: '对累积权重做 1%/99% 或 5%/95% 截断并展示截断敏感性表' },
      { name: 'G-formula 自然进程吻合度检验', threshold: 'G-formula 模拟的“无干预自然观察进程”生存曲线与真实观测 KM 曲线高度贴合', purpose: '检验内部一连串参数子模型未发生严重设定错配', planB: '在时依协变量子模型中加入非线性样条或高阶滞后项' }
    ],
    paperSuite: {
      main: ['Figure 1：跨日 `Day 1 → Day 2 → Day t` 治疗-混杂反馈环 DAG 图', 'Main Table / Figure：MSM 边际因果效应表 + G-formula 多种动态给药策略的 28 天反事实风险曲线与风险差'],
      supplementary: ['Supp Figure S1：随天数变化的累积稳定权重箱线图（截断前后）', 'Supp Table S1：无截断 / 99% 截断 / 95% 截断 MSM 与传统时依 Cox 对比表']
    },
    chartChecklist: [
      { item: 'MSM 论文必须在 Methods 写明离散时间切片精度（如 24h）、权重分子分母各自协变量、截断分位及按 ID 聚类稳健方差', redFlag: '反例：面对动态调整剂量的 ICU 药物，直接用普通时依 Cox 强行把每天的乳酸和用药塞在一起算总效应！' }
    ],
    sensitivity: [
      { name: '权重截断梯度与 IPCW 联合加权敏感性', detail: '分别检验无截断、99% 截断、95% 截断及加入转院失访 IPCW 后的结论稳健性。' }
    ],
    rCode: {
      title: 'R 实战：纵向时依混杂 MSM（ipwtm 逐日连乘稳定权重）与聚类稳健 Pooled Logistic',
      packages: ['ipw', 'survey'],
      code: `library(ipw); library(survey)

# 1. 计算逐日连乘稳定逆概率治疗权重（自动 1%/99% 截断防极值！）
w_msm <- ipwtm(
  exposure    = treat_t, family = "binomial", link = "logit",
  numerator   = ~ age + sex + sofa_d1 + factor(day),
  denominator = ~ age + sex + sofa_d1 + sofa_t + lac_t + factor(day),
  id = subject_id, timevar = day, type = "all", trunc = 0.01,
  data = as.data.frame(sepsis_long)
)
sepsis_long$sw_trunc <- w_msm$weights.trunc
summary(sepsis_long$sw_trunc)

# 2. 在加权伪人群中拟合 Pooled Logistic MSM（绝不再放时依混杂 sofa_t/lac_t！）
msm_des <- svydesign(id = ~subject_id, weights = ~sw_trunc, data = sepsis_long)
fit_msm <- svyglm(death_t ~ treat_t + age + sex + sofa_d1 + factor(day),
                  design = msm_des, family = quasibinomial())
exp(cbind(OR = coef(fit_msm), confint(fit_msm)))`
    },
    searchKeywords: ['MSM', '边缘结构模型', '时依混杂', '治疗混杂反馈', 'G-formula', 'IPCW', 'ipw', '动态策略']
  },
  {
    id: 'ch24', num: 24, moduleId: 'm5', level: '高阶',
    title: '准实验设计突破未测量混杂——工具变量（IV / 2SLS）、双重差分（DID）与间断时间序列（ITS）',
    subtitle: '当数据库压根没记录关键混杂（如床旁主观危重度），借力处方偏好与政策外生冲击做因果推断',
    prerequisites: ['confounding', 'quasi_exp'],
    storyline: {
      primary: '利用“主治医师历史处方偏好率”作为工具变量（IV）绕开电子病历未记录的床旁直觉危重度，做两阶段回归（2SLS）。',
      secondary: '在慢病/医保管理辅线，评估新指南发布前后干预医院 vs 对照医院的 DID 双重差分与单体系月度 ITS 间断时间序列！'
    },
    intuition: {
      bam: 'Bam! 多因素回归和 PSM/IPTW 再厉害，也只能校正“表里测到了的变量”；当致命混杂压根没记进病历时，IV、DID 与 ITS 利用自然界赠送的“准随机冲击”破局！',
      sections: [
        {
          heading: '1. 工具变量（IV）两阶段剥离直觉与弱工具 F > 10 生死线',
          body: '详见 [[quasi_exp]]：第一阶段用医生偏好率 `Z` 预测患者“仅由医生习惯驱动的用药概率 `Â`”（这部分变异与病人隐匿危重度无关！）；第二阶段用干净的 `Â` 去预测死亡结局。前提三铁律：强相关（**第一阶段 `F > 10`**）、排他性（偏好只通过用药影响死亡）、独立性。'
        },
        {
          heading: '2. DID 平行趋势假定与 ITS 分段回归自相关校正',
          body: '• **DID**：拿干预医院政策前后变化，减去同期对照医院的自然变化（消除共同时间趋势），生死线是**政策前两组趋势必须平行（Event-Study Pre-trend 检验）**；\n• **ITS**：单中心/全人群政策前后连续月度数据（建议前 ≥12、后 ≥12 个时间点），同时估计政策落地当月的**即时水平跃迁 `β₂`** 与后续每月的**斜率改变 `β₃`**，必须校正时间序列自相关（AR(1)/ARIMA）！'
        }
      ]
    },
    companionTests: [
      { name: 'IV 弱工具变量检验 (First-stage F > 10) & Wu-Hausman 检验', threshold: '第一阶段偏 F > 10（理想 > 20）', purpose: '弱工具会成倍放大残余偏倚并撑爆置信区间', planB: '若 F < 10 改用 Anderson-Rubin 弱工具稳健区间或放弃弱 IV 改常规分析 + E-value' },
      { name: 'DID 平行趋势检验 & ITS 序列自相关检验', threshold: 'DID 政策前各期系数 95% CI 跨过 0；ITS 检验 Durbin-Watson / ACF 并校正 AR(1)', purpose: '防止把自然历史下降趋势错当政策效果，或因自相关低估标准误', planB: 'DID 结合合成控制法/PSM-DID；ITS 用 GLS/Newey-West 或 ARIMA' }
    ],
    paperSuite: {
      main: ['DID 主图：政策前后动态事件研究图（Event-Study Plot）', 'ITS 主图：分段拟合实线 + 若未干预的**反事实延伸虚线**'],
      supplementary: ['Supp Table：IV 第一阶段 F 检验与安慰剂检验（虚构假政策时间点）结果表']
    },
    chartChecklist: [
      { item: 'ITS 趋势图必须绘制政策前趋势外推的反事实参考虚线，并标注即时水平变化与斜率变化精确值', redFlag: '反例：DID 不做政策前平行趋势检验，或 ITS 前后各只取 3 个点且不校正自相关！' }
    ],
    sensitivity: [
      { name: '安慰剂时间点检验 (Placebo Test)', detail: '把政策时间人为提前 1 年重跑 DID/ITS，若结果无差异则强力证明主效应非历史自然波动。' }
    ],
    rCode: {
      title: 'R 实战：工具变量 2SLS (ivreg)、DID 事件研究 (fixest) 与 ITS 自相关校正 (nlme)',
      packages: ['ivreg', 'fixest', 'nlme'],
      code: `library(ivreg); library(fixest); library(nlme)

# 1. 工具变量 2SLS（自动输出 Weak instruments F>10 与 Wu-Hausman 检验！）
fit_iv <- ivreg(mort_28d ~ treat_early + age + sofa_d1 | pref_rate + age + sofa_d1, data = sepsis_clean)
summary(fit_iv, diagnostics = TRUE)

# 2. DID 双重差分 + 平行趋势动态事件研究图
fit_did <- feols(mace_rate ~ i(rel_year, treated_hosp, ref = -1) | hosp_id + year,
                 cluster = ~hosp_id, data = policy_panel)
iplot(fit_did)

# 3. ITS 间断时间序列（GLS 校正 AR(1) 序列自相关）
gls(mort_monthly ~ time_idx + policy_post + time_after_policy,
    correlation = corARMA(p = 1, form = ~time_idx), data = its_monthly)`
    },
    searchKeywords: ['工具变量', 'IV', '2SLS', '双重差分', 'DID', '平行趋势', '间断时间序列', 'ITS', '准实验', 'fixest']
  },
  {
    id: 'ch25', num: 25, moduleId: 'm6', level: '核心',
    title: '规范亚组分析、相乘交互与相加交互（RERI / AP / SI 分类 2×2 表与连续交互曲面）',
    subtitle: '死守 P for interaction 铁律，彻底看懂为什么生物学协同效应必须算相加交互 RERI/AP/SI',
    prerequisites: ['additive_interaction', 'or_vs_rr'],
    storyline: {
      primary: '① 预设 sepsis_aki 6 大临床亚组绘制对数横轴森林图（发现脓毒性休克亚组 P for interaction = 0.018）；② 检验“脓毒性休克 × 高血乳酸（>4 mmol/L）”是否存在 1+1>2 生物学协同致死效应（算出 RERI = +1.42, AP = 31.6%, SI = 1.68）！'
    },
    intuition: {
      bam: 'Bam! 两个危险因素碰在一起，1 + 1 是等于 2 还是大于 2？回归模型里的乘积项 `a*b` 测的是比值相乘交互，而真正反映临床生物学协同与公共卫生绝对超额风险的是相加交互（RERI / AP / SI）！',
      sections: [
        {
          heading: '1. 亚组分析第一铁律：唯 P for interaction 是瞻',
          body: '详见 [[additive_interaction]]：把人群切开算单组 P 值极易产生假阳性（“男性 P=0.01、女性 P=0.15”完全不代表男女疗效不同！）。唯有检验乘积交互项 `P for interaction < 0.05` 才能宣称亚组异质性；否则应严谨表述为“干预获益在各预设亚组中保持一致”。'
        },
        {
          heading: '2. 相加交互三大指标（RERI / AP / SI）直观拆解',
          body: '设双无暴露为 `1.0`，单有休克 `OR₁₀ = 2.10`，单有高乳酸 `OR₀₁ = 1.98`，两者共存 `OR₁₁ = 4.50`：\n• 如果两者毫无相加协同，共存时超额风险应为 `(2.10 - 1) + (1.98 - 1) = 2.08`，即总风险 `1 + 2.08 = 3.08`；\n• 实际高达 `4.50`，多出来的 **`RERI = 4.50 - 2.10 - 1.98 + 1 = +1.42`**（95% CI > 0）就是**实打实的生物学协同超额风险**！\n• **`AP = RERI / OR₁₁ = 31.6%`** 代表双高危人群死亡风险中有近三分之一纯由两者协同贡献；**`SI = (4.50-1)/[(2.10-1)+(1.98-1)] = 1.68`（>1 为协同）**！*(注：研究保护性药物时，必须先将最低风险组合设为共同参照 1.0 再算 RERI，否则符号会颠倒！)*'
        }
      ]
    },
    companionTests: [
      { name: '相乘交互似然比检验 (`P for interaction`)', threshold: '嵌套模型 LRT 比较含 `A*B` 与不含 `A*B`', purpose: '检验亚组或连续交互异质性的唯一合法判据', planB: 'P_int ≥ 0.05 时明确结论为亚组效应一致' },
      { name: '相加交互安全重编码与 Delta/Bootstrap 95% CI', threshold: '确认最低风险组合为共同参照组（`recode = TRUE`），RERI/AP 95% CI 不跨 0、SI 95% CI 不跨 1', purpose: '避免保护性因素方向搞反导致 RERI 符号错误', planB: '使用 R 包 `interactionR` 自动按 Knol & VanderWeele 规范输出完整表' }
    ],
    paperSuite: {
      main: ['Main Figure：对数横轴顶刊亚组森林图（必含分组事件数、OR/HR 95% CI、P for interaction 独立列与 Favors 箭头）', 'Main Table：Knol & VanderWeele / STROBE 2×2 联合暴露 + 相乘/相加交互（RERI/AP/SI）标准表'],
      supplementary: ['Supp Figure：连续×分类（双线 RCS / Johnson-Neyman 边际斜率图）或连续×连续交互等高热图']
    },
    chartChecklist: [
      { item: '森林图比值轴（OR/HR/RR）必须采用对数刻度（Log Scale），且独立列出 `P for interaction` 列', redFlag: '常见拒稿错误：用线性刻度画森林图，或漏掉 P for interaction 仅凭某亚组 P<0.05 下结论！' }
    ],
    sensitivity: [
      { name: '连续形态交互复核', detail: '将亚组中按切点切分的连续变量（如年龄 ≥65 岁）放回连续形态重测交互项，排除人为切点假象。' }
    ],
    rCode: {
      title: 'R 实战：STROBE 规范相乘+相加交互 (RERI/AP/SI) 与连续交互边际曲线',
      packages: ['interactionR', 'interactions'],
      code: `library(interactionR); library(interactions)

# 1. 分类×分类：一键输出 Knol/STROBE 规范 2x2 联合效应 + 相乘交互 + RERI/AP/SI！
fit_int <- glm(mort_28d ~ shock_d1 * high_lac + age + sex + sofa_d1,
               family = binomial(), data = sepsis_clean)
int_res <- interactionR(fit_int, exposure_names = c("shock_d1", "high_lac"),
                        ci.type = "delta", em = FALSE, recode = TRUE)
int_res$dframe

# 2. 连续×分类交互可视化（边际预测概率交互曲线）
fit_ci <- glm(mort_28d ~ lac_peak * treat_early + age + sofa_d1, family = binomial(), data = sepsis_clean)
interact_plot(fit_ci, pred = lac_peak, modx = treat_early, interval = TRUE, outcome.scale = "response")`
    },
    searchKeywords: ['亚组分析', '森林图', 'P for interaction', '相加交互', '相乘交互', 'RERI', 'AP', 'SI', 'interactionR', '连续交互']
  },
  {
    id: 'ch26', num: 26, moduleId: 'm6', level: '高阶',
    title: '反事实因果中介效应分解（NDE / NIE / VanderWeele 四向分解与 ρ 敏感性）',
    subtitle: '量化“百分之多少的临床获益经由炎症风暴回落介导”，并用 ρ 敏感性曲线堵住审稿软肋',
    prerequisites: ['causal_mediation', 'dag'],
    storyline: {
      primary: '在 sepsis_aki 中拆解机制：早期干预降低 28 天死亡率的总效应（TE）里，究竟有多少比例是通过“降低第 3 天 IL-6 炎症水平”传递的（自然间接效应 NIE，中介比例 34.2%），又有多少是独立直接路径（NDE）？配齐 Bootstrap 95% CI 与 ρ 敏感性曲线！'
    },
    intuition: {
      bam: 'Bam! 中介分析回答“药效是怎么起作用的（机制路径）”！但在二分类 Logistic 和生存 Cox 模型里，传统线性三步法早已失灵——现代反事实因果中介能严格拆分总效应为直接(NDE) + 间接(NIE)，连“暴露和中介互相打架（交互）”都能用四向分解拆得一清二楚！',
      sections: [
        {
          heading: '1. 两向分解（NDE/NIE）与 VanderWeele 四向分解直觉',
          body: '详见 [[causal_mediation]]：\n• **自然直接效应（NDE）**：若强行把第 3 天 IL-6 锁死在未用药时的自然水平，早期干预本身直接带来的死亡下降；\n• **自然间接效应（NIE）**：保持干预状态不变，纯粹由干预推动 IL-6 下降所传递的死亡下降；\n• **中介比例 `PM = NIE / TE × 100%`**（仅当 NDE 与 NIE 同向时报告！）；\n• **四向分解**：当存在暴露×中介交互时，精准拆成纯直接效应（CDE）+ 仅参考交互（INT_ref）+ 中介交互（INT_med）+ 纯间接效应（PIE）。'
        },
        {
          heading: '2. 审稿人必杀痛点：为什么必须附带残差相关 `ρ` 敏感性曲线图？',
          body: '即便早期干预通过 PSM 均衡了基线，**第 3 天 IL-6（中介）绝不是随机分配的**！任何未测量的病情恶化因素同时推高 IL-6 和死亡率，都会制造虚假的高中介比例！因此必须用 `medsens()` 画出 **NIE 随未测量混杂相关系数 `ρ` 变化的曲线图**（或用 `CMAverse` 算中介 E-value），证明需要极强的未测量混杂才能把间接效应拉回 0！'
        }
      ]
    },
    companionTests: [
      { name: '时间先后严格校验 & 暴露×中介交互检验', threshold: '严格满足 `基线混杂(t0) → 暴露(t1) → 中介(t2) → 结局(t3)`；检验交互项决定两向或四向分解', purpose: '杜绝横断面因果倒置与模型漏设交互项', planB: '`CMAverse` 默认允许交互项并输出四向分解' },
      { name: 'Bootstrap ≥ 1000 次 95% CI & 未测量混杂 `ρ` 敏感性图', threshold: '严禁仅用正态近似 Sobel 检验；必须提供 `ρ` 归零临界值或中介 E-value', purpose: '间接效应乘积分布偏态且极易受中介-结局未测量混杂冲击', planB: '将 `plot(medsens(...))` 放进 Supplementary Figure' }
    ],
    paperSuite: {
      main: ['Main Figure：规范因果中介时间轴路径图（标出路径系数、TE、NDE、NIE 95% CI 与中介比例 PM%）', 'Main Table：因果中介效应分解（或四向分解）标准结果表'],
      supplementary: ['Supp Figure（审稿必查！）：中介未测量混杂误差相关 `ρ` 敏感性曲线图 + 中介 E-value 附表']
    },
    chartChecklist: [
      { item: '中介路径图必须清晰标明时间顺序、控制了哪些基线混杂及 Bootstrap 重抽样次数', redFlag: '致命硬伤：拿同一天测得的两个横断面化验指标硬做中介效应，根本无法区分因果先后！' }
    ],
    sensitivity: [
      { name: '残差相关 ρ 敏感性与中介 E-value 双防御', detail: '定量展示使 NIE 归零所需的未测量混杂强度。' }
    ],
    rCode: {
      title: 'R 实战：反事实因果中介 (mediation)、ρ 敏感性图与生存结局四向分解 (CMAverse)',
      packages: ['mediation', 'CMAverse'],
      code: `library(mediation); library(CMAverse)

# 1. 反事实中介 + 必做 ρ 敏感性曲线图 (mediation)
med_m <- lm(il6_drop_d3 ~ treat_early + age + sex + sofa_d1 + lac_peak, data = sepsis_clean)
out_m <- glm(mort_28d ~ treat_early * il6_drop_d3 + age + sex + sofa_d1 + lac_peak,
             family = binomial(), data = sepsis_clean)
med_out <- mediate(med_m, out_m, treat = "treat_early", mediator = "il6_drop_d3", boot = TRUE, sims = 1000)
summary(med_out)
plot(medsens(med_out, rho.by = 0.05, effect.type = "indirect", sims = 500), sens.par = "rho")

# 2. 生存结局 Cox + 四向分解 + 中介 E-value (CMAverse)
cma_res <- cmest(data = sepsis_clean, model = "rb", outcome = "time_28d", event = "mort_28d",
                 exposure = "treat_early", mediator = "il6_drop_d3",
                 basec = c("age", "sex", "sofa_d1", "lac_peak"),
                 EMint = TRUE, mreg = list("linear"), yreg = "coxph",
                 astar = 0, a = 1, mval = list(0), estimation = "imputation",
                 inference = "bootstrap", nboot = 500)
summary(cma_res); cmsens(object = cma_res, sens = "uc")`
    },
    searchKeywords: ['中介效应', '因果中介', 'NDE', 'NIE', 'CDE', '四向分解', 'mediation', 'CMAverse', '敏感性ρ']
  }
];
