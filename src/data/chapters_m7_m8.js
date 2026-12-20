// 模块七（第 27–31 章：复杂临床场景与纵向动态建模）与模块八（第 32–34 章：预测模型与 ML）
export const CHAPTERS_M7_M8 = [
  {
    id: 'ch27', num: 27, moduleId: 'm7', level: '高阶',
    title: '高阶生存分析——竞争风险（sHR+csHR 双报告）、年龄时间轴、最优切点与预期寿命/等时替代',
    subtitle: '为什么死亡阻碍拔管时 1-KM 必然高估？掌握双报告黄金准则、Time-scale Cox 与 ISM 模型',
    prerequisites: ['km_product_limit', 'ph_assumption', 'competing_risk'],
    storyline: {
      primary: '评估早期干预能否加快 sepsis_aki 患者“28 天内成功脱机拔管”：此时 ICU 死亡是典型竞争事件！画双曲线 CIF 图做 Gray 检验，并排报告 Fine-Gray sHR 与 Cause-Specific csHR；同时演示血乳酸最优预后切点探索。',
      secondary: '在慢病辅线（cardio_cohort 10 年随访），演示以实际年龄（Attained Age）为时间轴的左截断 Time-scale Cox，及用 30 分钟运动替代久坐的等时替代模型（ISM）与预期寿命增益（YLL）。'
    },
    intuition: {
      bam: 'Bam! 死掉的病人未来绝不可能再成功拔管！传统 1-KM 把死亡当成“失访删失”，暗中假设死者在另一个宇宙仍以相同速率拔管，导致累积拔管率严重虚高——非致死结局伴高死亡率，必须用 CIF + Fine-Gray sHR + Cause-Specific csHR 双报告！',
      sections: [
        {
          heading: '1. 为什么顶刊共识要求 Fine-Gray sHR 与 Cause-Specific csHR 并排双报告？',
          body: '详见 [[competing_risk]]：\n• **Fine-Gray 子分布风险（sHR）**：把已经死亡的人**留在分母风险集里**，直接反映最终绝对累积拔管率（CIF）的高低——**面向预后预测与床位资源规划**；\n• **Cause-Specific Cox（csHR）**：把死亡时刻当作删失，单纯衡量“仍在呼吸机上的存活者”瞬时拔管速率——**面向生物学病因机制**。如果某药仅仅大幅降低了死亡率（让更多重病人活下来继续带管），sHR 和 csHR 甚至可能给出不同幅度的信号，双报告才能还原全貌！'
        },
        {
          heading: '2. Time-scale 年龄时间轴、最优切点防过拟合与等时替代（ISM）',
          body: '• **以实际年龄为时间轴（`Surv(age_entry, age_exit, event)`）**：在慢病/衰老队列中自动实现对年龄最完美的非参数控制（同时处理左截断）；\n• **最优截断值（`surv_cutpoint` / X-tile）**：搜索最佳切点等于做了几百次多重检验，必须报告经 Miller-Siegmund 校正的 P 值，且主分析必须保留连续/RCS 模型防止过拟合！\n• **等时替代（ISM）与预期寿命（YLL）**：一天固定 24 小时，把总时间与其余行为放进模型，直接量化“30 分钟运动替代 30 分钟久坐”降低的 HR 与多活的预期年数！'
        }
      ]
    },
    companionTests: [
      { name: 'Gray 检验与双模型 PH 假定核查', threshold: 'CIF 组间比较用 Gray 检验（不用 Log-rank）；分别核查 sHR 与 csHR 的 PH 假定', purpose: '确保竞争风险曲线检验与回归假定严谨无误', planB: '若 sHR 与 csHR 差异大，同时附报竞争死亡事件的独立 HR 解释机制' },
      { name: '最优切点内部 Bootstrap 稳定性核查', threshold: '在 500 次 Bootstrap 重抽样中观察切点分布是否高度集中，报告校正后 P 值', purpose: '杜绝在随机噪声中挑出不可复现的假阳性界值', planB: '切点仅作床旁分层参考，主模型坚持用连续变量或 RCS' }
    ],
    paperSuite: {
      main: ['Main Figure：多事件竞争风险 CIF 曲线（同框画出目标事件拔管 CIF 与竞争死亡 CIF + 风险人数表 + Gray P）', 'Main Table：Fine-Gray sHR 与 Cause-Specific csHR 并排双报告主表'],
      supplementary: ['Supp Table：年龄时间轴 vs 随访时间轴敏感性对照表 & 最优切点秩统计量分布图']
    },
    chartChecklist: [
      { item: '竞争风险 CIF 图必须在同一画面或上下联图同时展示“目标事件”与“竞争死亡事件”两条曲线', redFlag: '反例：研究 ICU 拔管/肾恢复或肿瘤复发，死亡率 25% 却直接画普通 KM 曲线和单报普通 Cox！' }
    ],
    sensitivity: [
      { name: '含死亡复合终点（如 MAKE30 / 无呼吸机天数）互验', detail: '验证将死亡与目标事件合并为复合终点后结论方向一致。' }
    ],
    rCode: {
      title: 'R 实战：竞争风险 CIF/Gray 检验、Fine-Gray sHR + csHR 双模型、年龄轴 Cox 与最优切点',
      packages: ['tidycmprsk', 'ggsurvfit', 'survival', 'survminer'],
      code: `library(tidycmprsk); library(ggsurvfit); library(survival); library(survminer)

# 1. 双曲线 CIF 竞争风险图 + Gray 检验
sepsis_clean$extub_f <- factor(sepsis_clean$extub_status, levels = c(0, 1, 2),
                               labels = c("Censored", "Extubation", "Death"))
cuminc(Surv(time_28d, extub_f) ~ treat_early, data = sepsis_clean) %>%
  ggcuminc(outcome = c("Extubation", "Death")) + add_risktable() + add_pvalue()

# 2. 双报告准则：Fine-Gray sHR vs Cause-Specific csHR
crr(Surv(time_28d, extub_f) ~ treat_early + age + sofa_d1, failcode = "Extubation", data = sepsis_clean)
coxph(Surv(time_28d, extub_status == 1) ~ treat_early + age + sofa_d1, data = sepsis_clean)

# 3. 慢病辅线：以实际年龄为时间轴的 Time-scale Cox + 最优切点探索
coxph(Surv(age_entry, age_exit, mace_event) ~ mvpa_min + sed_min + sex + bmi, data = cardio_cohort)
surv_cutpoint(sepsis_clean, time = "time_28d", event = "mort_28d", variables = "lac_peak")`
    },
    searchKeywords: ['竞争风险', 'Fine-Gray', 'CIF', 'sHR', 'csHR', 'Gray检验', 'Time-scale Cox', '最优切点', 'cutoff', '预期寿命', 'YLL', '等时替代', 'ISM']
  },
  {
    id: 'ch28', num: 28, moduleId: 'm7', level: '核心',
    title: '非线性剂量-反应探索——限制性立方样条（RCS）、广义可加模型（GAM）与两分段阈值拐点',
    subtitle: '精准捕捉人体生理 U 型/J 型安全谷底，配齐双 P 值、底层直方图与似然比拐点检验',
    prerequisites: ['rcs', 'vif'],
    sandboxId: 'rcs_knots',
    storyline: {
      primary: '探索 sepsis_aki 入 ICU 首个 24h 液体平衡量与 28 天死亡率的关系：直线模型完全掩盖了“过干休克 + 过湿水肿”双头高危的 U 型真相！用 AIC 优选 4 节点 RCS 与 GAM 锁定最低风险谷底（+500 mL），并用两分段回归 + 似然比检验证实拐折！'
    },
    intuition: {
      bam: 'Bam! 人体稳态几乎全是 U 型或 J 型曲线（血钾、血糖、血压、BMI、液体平衡莫不如此）！强行画直线会把两端相反的斜率互相抵消算出“无意义”；RCS 用平滑分段三次多项式 + 尾部线性约束，优雅还原真实剂量-反应曲线！',
      sections: [
        {
          heading: '1. 为什么 RCS 尾部要加“线性约束”？节点数怎么客观选？',
          body: '详见 [[rcs]]：普通高次多项式在样本稀疏的两端极易剧烈甩尾失控；RCS 强制第一个节点左侧和最后一个节点右侧保持直线，大幅抑制尾部震荡！节点数（3/4/5 个）绝不能看图凭感觉挑，必须按 **AIC 最小化**客观选定！同时盯紧双 P 值：`P-overall < 0.05` 证明有关联，`P-non-linear < 0.05` 证明存在统计学非线性弯曲！'
        },
        {
          heading: '2. GAM（广义可加模型）与两分段阈值拐点分析',
          body: '• **GAM（`mgcv`）**：自动通过 REML 惩罚选择最优平滑度，有效自由度 **`edf ≈ 1` 为直线，`edf > 2` 弯曲显著**，还能画二维交互平滑曲面！\n• **两分段阈值效应分析**：锁定拐点（如 `+500 mL`）后，分别拟合 `< +500` 与 `≥ +500` 两段的独立斜率/HR，并用**对数似然比检验（LRT）**证明分段模型显著优于单一直线模型！'
        }
      ]
    },
    companionTests: [
      { name: 'RCS 节点数 AIC/BIC 优选 & 双 Wald 检验', threshold: '选 AIC 最小节点数；同时报告 `P-overall` 与 `P-non-linear` 精确值', purpose: '杜绝主观挑节点凑 P 值与尾部过拟合', planB: '附件展示 3/4/5 节点形态一致的敏感性对比图' },
      { name: '两分段回归对数似然比检验 (LRT)', threshold: '两分段模型 vs 线性模型的 LRT P < 0.05，Bootstrap 求拐点 95% CI', purpose: '严格统计学证明风险斜率在拐点处发生真实转折', planB: '若 LRT 不显著则回归线性解读' }
    ],
    paperSuite: {
      main: ['Main Figure：顶刊级 RCS/GAM 曲线图（必叠加底层样本分布直方图、参考/拐点竖线与双 P 值）', 'Main Table：总体线性 vs 四分位 vs 两分段阈值效应及 LRT P 值联合主表'],
      supplementary: ['Supp Figure：3/4/5 节点 RCS 或 GAM 对比敏感性附图']
    },
    chartChecklist: [
      { item: 'RCS 图必须在底部叠加**人群暴露分布直方图或核密度背景**，让读者一眼看清尾部置信带变宽是因为样本稀疏', redFlag: '反例：图上不标 HR=1.0 对应的参考 X 值、漏印 P-non-linear 或无底层样本分布！' }
    ],
    sensitivity: [
      { name: '剔除两端 1% 极端离群值重跑 RCS', detail: '证明 U/J 型曲线的尾部上扬不是被 3–5 个极端异常值强行拉起来的！' }
    ],
    rCode: {
      title: 'R 实战：AIC 选节点 RCS (rms)、双 P 值提取与 GAM 平滑拟合 (mgcv)',
      packages: ['rms', 'mgcv'],
      code: `library(rms); library(mgcv)

dd <- datadist(sepsis_clean); dd$limits$fluid_bal24[2] <- 500; options(datadist = "dd")
fit_k3 <- cph(Surv(time_28d, mort_28d) ~ rcs(fluid_bal24, 3) + age + sex + sofa_d1, data = sepsis_clean)
fit_k4 <- cph(Surv(time_28d, mort_28d) ~ rcs(fluid_bal24, 4) + age + sex + sofa_d1, data = sepsis_clean)
AIC(fit_k3, fit_k4)      # 客观比较 AIC 择优
anova(fit_k4)            # 一键输出 P-overall (Total) 与 P-non-linear (Nonlinear)

# GAM 自动 REML 平滑探索
fit_gam <- gam(mort_28d ~ s(fluid_bal24, bs = "cr") + age + sex + sofa_d1,
               family = binomial(), method = "REML", data = sepsis_clean)
summary(fit_gam)`
    },
    searchKeywords: ['RCS', '限制性立方样条', 'GAM', '广义可加模型', '非线性', 'U型曲线', '拐点', '阈值效应', 'rms', 'mgcv']
  },
  {
    id: 'ch29', num: 29, moduleId: 'm7', level: '核心',
    title: '纵向重复测量分析——混合效应模型（LMM / GLMM）与广义估计方程（GEE）',
    subtitle: '告别“7 天做 7 次 t 检验”错误做法，吃透随机截距/随机斜率与 Group × Time 交互',
    prerequisites: ['lmm_gee', 'anova_ancova'],
    storyline: {
      primary: '比较 sepsis_aki 两组患者入 ICU 第 1–7 天每日 SOFA 评分演变轨迹：同一患者相邻两天高度相关且中途有人转出/死亡导致缺失，采用 LMM（随机截距+随机斜率）与 GEE 检验 `Group × Time` 交互并输出逐日校正边际均值差！'
    },
    intuition: {
      bam: 'Bam! 同一病人的 7 天化验值绝不是 7 个独立样本！LMM 允许每个病人拥有自己的起点（随机截距）和好转速度（随机斜率）且自动兼容随机缺失；GEE 直接稳健估计人群平均轨迹——选谁只需看你要讲“个体轨迹”还是“群体平均”！',
      sections: [
        {
          heading: '1. 为什么传统重复测量方差分析（RM-ANOVA）在真实世界临床几乎废掉？',
          body: '传统 RM-ANOVA 只要患者第 5 天漏测了一次血乳酸，就直接把这位患者 7 天全部数据整行删掉（Listwise Deletion），在 ICU/门诊队列里直接损失一半样本且制造严重偏倚！详见 [[lmm_gee]]：\n• **LMM / GLMM**：基于极大似然充分利用每个病人哪怕只有 2 天的观测点，在 MAR 缺失下天然无偏；\n• **GEE**：通过作业相关矩阵（AR1/CS/Unstructured）+ 三明治稳健方差，哪怕相关矩阵猜得不完美，边际效应估计依然稳健一致！'
        },
        {
          heading: '2. 看纵向分析结果，灵魂在于 `Group × Time` 交互项！',
          body: '如果干预组和对照组的 SOFA 曲线平行下降，说明两组变化速度一样；只有 **`treat_early × icu_day` 交互项 P < 0.05**，才证明干预真正加速了器官功能恢复！随后用 `emmeans` 输出每天的组间边际差值（自动 Holm 校正）。'
        }
      ]
    },
    companionTests: [
      { name: '组内相关系数 (ICC) & 协方差/作业相关结构优选 (AIC / QIC)', threshold: 'ICC > 0.05 证实存在个体内聚集；比较 AR(1)/CS/Unstructured 选 AIC(LMM) 或 QIC(GEE) 最小者', purpose: '精准刻画相邻时间点强相关、远隔弱相关的临床规律', planB: '将各相关结构 AIC/QIC 对比表放入 Supplementary Table' },
      { name: 'LMM 残差正态性与随机斜率收敛检验', threshold: '条件残差近似正态同方差；比较仅随机截距 vs 随机截距+斜率 LRT', purpose: '验证模型拟合良好无发散', planB: '二分类纵向结局升级 GLMM (`glmer`) 或 GEE' }
    ],
    paperSuite: {
      main: ['Main Figure：纵向边际预测均值动态折线图（95% CI 阴影 + 底部每日在组人数 n + 标注 `P for Group × Time`）', 'Main Table：逐日两组校正边际均值及组间差值（95% CI, Holm 校正 P）'],
      supplementary: ['Supp Table：协方差/相关结构 AIC/QIC 优选表 + LMM vs GEE 互验表']
    },
    chartChecklist: [
      { item: '纵向折线图 X 轴下方**必须标注每个时间点两组实际在组有效人数 n**（ICU 到第 7 天因死亡/出院人数骤减，防幸存者偏差误导！）', redFlag: '低级错误：把 7 天重复测量拆成 7 次独立样本 t 检验，既忽略相关性又引发多重比较假阳性！' }
    ],
    sensitivity: [
      { name: 'LMM 与 GEE 互验 & 联合模型排查死亡 MNAR 缺失', detail: '当死亡脱落比例高时，在第 31 章用 `JMbayes2` 联合模型核查纵向斜率是否受死亡删失偏倚影响。' }
    ],
    rCode: {
      title: 'R 实战：LMM（随机截距+斜率）、emmeans 逐日校正边际差与 GEE (QIC)',
      packages: ['lme4', 'lmerTest', 'emmeans', 'geepack'],
      code: `library(lme4); library(lmerTest); library(emmeans); library(geepack)

fit_lmm <- lmer(sofa_score ~ treat_early * factor(icu_day) + age + sex + (1 + icu_day | subject_id),
                data = sofa_long)
anova(fit_lmm)  # 核心看 Group × Time 交互 P 值
summary(emmeans(fit_lmm, pairwise ~ treat_early | icu_day, adjust = "holm")$contrasts, infer = TRUE)

fit_gee <- geeglm(sofa_score ~ treat_early * factor(icu_day) + age + sex,
                  id = subject_id, waves = icu_day, corstr = "ar1", data = sofa_long)
QIC(fit_gee)`
    },
    searchKeywords: ['LMM', '混合效应模型', 'GLMM', 'GEE', '广义估计方程', '重复测量', '纵向分析', 'emmeans', 'QIC', 'lme4']
  },
  {
    id: 'ch30', num: 30, moduleId: 'm7', level: '高阶',
    title: '临床亚表型与动态轨迹挖掘——潜类别轨迹模型（GBTM / LCGM）与潜在剖面（LPA）',
    subtitle: '把重症异质性静态快照升级为动态演变电影，配齐审稿必查 1–6 类拟合指标全表',
    prerequisites: ['gbtm', 'lmm_gee'],
    storyline: {
      primary: '将 sepsis_aki 第 1–7 天血乳酸轨迹输入 LCGM/GBTM，无监督挖掘出 3 类动态表型：快速缓解型（54%）、持续稳定型（31%）、延迟恶化型（15%），并验证恶化型 28 天死亡 HR 高达 3.42！'
    },
    intuition: {
      bam: 'Bam! 同样入 ICU 时 SOFA=10 分的两个病人，未来 7 天走向天壤之别！潜类别轨迹模型（GBTM/LCGM）通过极大似然把杂乱无章的个体折线自动聚成几条临床界限清晰的动态演变轨道——而定类绝不能凭肉眼拍脑袋，必须过 6 大硬指标大关！',
      sections: [
        {
          heading: '1. LPA / LCA（横断面亚表型）vs GBTM / LCGM / GMM（纵向动态轨迹）',
          body: '横断面多指标识别亚表型用 LPA（连续）或 LCA（分类）；纵向连续监测指标挖轨迹用 GBTM/LCGM（组内共享曲线形态）或 GMM（允许组内个体保留随机斜率）。'
        },
        {
          heading: '2. 怎么向审稿人证明“分 3 类比 2 类、4 类都科学”？六大铁律！',
          body: '详见 [[gbtm]]：必须呈现 1–6 类拟合对比全表，同时核验：① **BIC 最小或肘部拐点**；② **每类平均后验归属概率 `AvePP > 0.70`**；③ **信息熵 `Entropy > 0.70`（理想 > 0.80）**；④ **正确分类优势比 `OCC > 5.0`**；⑤ **最小类别样本占比 `≥ 5%`**（防碎裂过拟合小类）；⑥ **临床生物学可解释性与外部独立复现**！'
        }
      ]
    },
    companionTests: [
      { name: '1–6 类模型枚举与多项式阶数比较', threshold: 'BIC 优 + AvePP > 0.70 + Entropy > 0.70 + OCC > 5 + 最小组占比 ≥ 5% + BLRT P < 0.05', purpose: '科学定类，彻底回应审稿人核心质疑', planB: '若 BIC 在 5 类微降但出现 <2% 的碎裂小类，果断选 3 或 4 类并在正文阐明依据' },
      { name: '归属不确定性加权验证', threshold: '将轨迹分组关联远期结局时，用后验概率加权验证硬分类误差无实质影响', purpose: '防止低熵模型硬分类稀释真实关联', planB: 'Entropy > 0.80 时硬分类误差极低，仍推荐做加权敏感性复核' }
    ],
    paperSuite: {
      main: ['Main Figure 1：动态轨迹主图（均值预测曲线 + 95% CI 带 + 浅色抽样个体线 + 图例标注各组 n 与 %）', 'Main Table / Figure 2：不同轨迹表型基线 Table 1 + 预测远期死亡率的多因素 Cox/KM 曲线'],
      supplementary: ['Supp Table S1（审稿必放！）：1–6 类完整拟合指标对比表（LogLik, AIC, BIC, Entropy, 各组 AvePP, 各组占比%）', 'Supp Figure：外部队列/验证中心独立复现出高度一致轨迹形态的验证图']
    },
    chartChecklist: [
      { item: '轨迹主图图例必须标明临床命名 + 精确样本数与百分比（如 `Class 3: Persistent worsening, n=720 (15.0%)`）', redFlag: '头号拒稿原因：直接给出 3 条轨迹曲线，全文连 1–6 类 BIC/Entropy/AvePP 比较附表都没有！' }
    ],
    sensitivity: [
      { name: '至少 3 次以上测量子集验证', detail: '剔除仅测 1–2 天即早期死亡/出院者重跑轨迹，确认轨迹形态不依赖极短程样本。' }
    ],
    rCode: {
      title: 'R 实战：纵向潜类别轨迹模型 (lcmm)、多起点寻优与 BIC/Entropy/AvePP 定类全表',
      packages: ['lcmm'],
      code: `library(lcmm)

m1 <- hlme(sofa_score ~ poly(icu_day, 2, raw = TRUE), subject = "subject_id", data = sofa_long)
m2 <- gridsearch(rep = 30, maxiter = 15, minit = m1,
                 hlme(sofa_score ~ poly(icu_day, 2, raw = TRUE),
                      mixture = ~ poly(icu_day, 2, raw = TRUE), subject = "subject_id", ng = 2, data = sofa_long))
m3 <- gridsearch(rep = 30, maxiter = 15, minit = m1,
                 hlme(sofa_score ~ poly(icu_day, 2, raw = TRUE),
                      mixture = ~ poly(icu_day, 2, raw = TRUE), subject = "subject_id", ng = 3, data = sofa_long))

summarytable(m1, m2, m3, which = c("G", "loglik", "AIC", "BIC", "entropy", "%class"))
postprob(m3)  # 核查对角线 AvePP 是否全部 > 0.70！`
    },
    searchKeywords: ['GBTM', 'LCGM', '轨迹模型', '亚表型', 'LPA', 'LCA', 'lcmm', 'Entropy', 'AvePP', 'BIC']
  },
  {
    id: 'ch31', num: 31, moduleId: 'm7', level: '高阶',
    title: '动态预测与纵向-生存贝叶斯联合模型（JMbayes2 个体风险实时刷新）',
    subtitle: '融合每日新化验轨迹与生存/竞争风险结局，同时捕捉“当前水平 + 恶化斜率 + 累积负荷”',
    prerequisites: ['joint_modeling', 'lmm_gee', 'competing_risk', 'bayesian_cri'],
    storyline: {
      primary: '入 ICU 第 1 天的基线预测评分到第 4 天就过时了！用 `JMbayes2` 将 sepsis_aki 每日动态血乳酸 LMM 子模型与 28 天生存（或竞争风险）子模型共享随机效应联合估计，随每日新化验到来实时刷新患者未来 7 天死亡风险，时依 tvAUC 从基线 0.76 跃升至 0.87！'
    },
    intuition: {
      bam: 'Bam! 普通时依 Cox 假定两次抽血之间指标阶梯状一动不动且毫无测量误差——贝叶斯联合模型（JMbayes2）先用 LMM 还原出每个病人平滑去噪的真实生理轨迹，再把“此刻有多高、上升有多陡、高负荷持续了多久”直接喂给生存模型，实现真正的床旁动态预警！',
      sections: [
        {
          heading: '1. Landmarking 动态预测 vs 纵向-生存贝叶斯联合模型（JMbayes2）',
          body: '详见 [[joint_modeling]]：Landmarking 在预设界标时刻（第 2/4/6 天）重跑 Cox，简单但浪费历史轨迹信息；`JMbayes2` 通过共享随机效应同步联合估计纵向子模型与生存/竞争风险子模型，天然矫正死亡脱落造成的非随机缺失（MNAR），且支持三种极具临床洞察力的关联形态：**① 当前值（Current Value）**、**② 瞬时变化斜率（Current Slope，如乳酸上升速率！）**、**③ 累积曲线下面积（Cumulative Area）**！'
        }
      ]
    },
    companionTests: [
      { name: '联合模型 MCMC 收敛 (`R̂ < 1.01`) 与时依评价 (`tvAUC` & `tvBrier`)', threshold: '全部参数 `R̂ < 1.01`；在多个界标点 `t` 与未来视窗 `Δt` 计算交叉验证 `tvAUC(t, Δt)` 与 `tvBrier(t, Δt)`', purpose: '定量证明动态联合预测显著优于静态基线模型', planB: '用 WAIC/DIC/LPML 客观比较当前值 vs 斜率 vs 累积面积三种关联结构' }
    ],
    paperSuite: {
      main: ['Main Figure 1：典型患者个体动态预测刷新双联图（左：截至 t 的实测点与平滑轨迹；右：实时更新的未来生存/CIF 概率与 95% 可信带）', 'Main Figure 2：多界标点 `tvAUC(t, Δt)` 与 `tvBrier` 对比折线图'],
      supplementary: ['Supp Table：三种关联形态（值/斜率/面积）拟合优度对比与 MCMC R̂ 收敛表']
    },
    chartChecklist: [
      { item: '动态预测结果必须同时写明**界标时刻 `t`（截至第几天的数据）**与**预测视窗 `Δt`（预测未来多少天）**', redFlag: '致命数据泄露：评估截至第 3 天的动态预测 AUC 时，不小心混入了第 4–7 天的化验数据！' }
    ],
    sensitivity: [
      { name: '联合模型 vs Landmarking 动态预测互验', detail: '对比两者在相同界标点与视窗下的 tvAUC 与动态 Brier Score。' }
    ],
    rCode: {
      title: 'R 实战：纵向-生存贝叶斯联合模型 (JMbayes2)、斜率关联、动态个体预测与 tvAUC',
      packages: ['nlme', 'survival', 'JMbayes2'],
      code: `library(nlme); library(survival); library(JMbayes2)

lme_lac  <- lme(log2_lac ~ ns(icu_day, 2) * treat_early + age,
                random = ~ ns(icu_day, 2) | subject_id, data = sofa_long)
cox_base <- coxph(Surv(time_28d, mort_28d) ~ treat_early + age + sex + sofa_d1,
                  data = sepsis_clean, x = TRUE)

# 同时纳入“当前乳酸水平”与“乳酸瞬时变化斜率 slope”！
jm_fit <- jm(cox_base, lme_lac, time_var = "icu_day",
             functional_forms = list("log2_lac" = ~ value(log2_lac) + slope(log2_lac)),
             n_iter = 10000L, n_burnin = 2000L)
summary(jm_fit)
tvAUC(jm_fit, newdata = sofa_long_val, Tstart = 3, Dt = 7)
tvBrier(jm_fit, newdata = sofa_long_val, Tstart = 3, Dt = 7)`
    },
    searchKeywords: ['动态预测', '联合模型', 'Joint Model', 'JMbayes2', '贝叶斯联合模型', 'tvAUC', 'Landmarking', '斜率关联']
  },
  {
    id: 'ch32', num: 32, moduleId: 'm8', level: '核心',
    title: '预测模型设计、Riley 四准则样本量、LASSO 筛选与 SMOTE 校准崩盘陷阱',
    subtitle: '遵循 TRIPOD+AI：用 pmsampsize 取代粗糙 10 EPV，揭穿盲目 SMOTE 摧毁校准曲线的顶刊大坑',
    prerequisites: ['riley_smote', 'epv'],
    storyline: {
      primary: '开发“入 ICU 24h 内预测脓毒症 AKI 28 天死亡率”临床预测模型：按中心划分为开发集（8 家中心）与外部验证集（4 家中心），用 Riley 准则核算样本量，以 LASSO `λ_1se` 锁定 8 个床旁指标，并展示盲目 SMOTE 如何让校准曲线彻底偏离 45° 线！'
    },
    intuition: {
      bam: 'Bam! 预测模型和因果模型是两套完全不同的游戏规则：因果怕混杂、怕调中介；预测怕未来信息泄露、怕过拟合、更怕盲目套用 SMOTE 把先验发生率扭曲到 50%，导致预测死亡率全线虚高、校准曲线当场崩盘！',
      sections: [
        {
          heading: '1. Riley 四准则精确样本量 & LASSO `λ_min` vs `λ_1se`',
          body: '详见 [[riley_smote]]：TRIPOD+AI 已淘汰拍脑袋的 10 EPV，推荐用 `pmsampsize` 同时保障整体风险精度、收缩因子 ≥ 0.90、极小过拟合乐观度与精确截距。LASSO 筛选严格在训练集内部执行，**`λ_1se`（1 倍标准误内最精简模型）**特征更少、泛化更强、最适合临床落地！'
        },
        {
          heading: '2. 为什么 JAMA / BMJ 强烈警示临床预测模型慎用 SMOTE 过采样？',
          body: '假设院内罕见并发症真实发生率仅 5%，盲目用 SMOTE 合成假样本配成 50:50，模型学到的基线截距会被强行拔高 10 倍！结果：**区分度 AUC 几乎毫无提升，但每个真实患者的预测风险概率被严重高估，校准曲线彻底飞出 45° 对角线、DCA 净获益归零！**正确做法是直接在原始真实分布建模并按临床需求调节决策阈值（若万不得已重采样，必须执行 Logistic 截距/斜率重校准 Recalibration！）。'
        }
      ]
    },
    companionTests: [
      { name: 'Riley 四准则样本量核查 (`pmsampsize`)', threshold: '开发集事件数与总样本量满足 Riley 全部 4 准则（收缩因子 ≥ 0.90）', purpose: '满足 TRIPOD+AI 强制方法学标准', planB: '样本吃紧时精简候选自由度或采用岭回归/LASSO 惩罚收缩' },
      { name: '防数据泄露审计', threshold: '插补、标准化、LASSO 筛选全部严格嵌套在训练集/CV 内部', purpose: '杜绝验证集信息泄露虚高 AUC', planB: '用 `tidymodels` recipe 管道物理隔离训练与验证' }
    ],
    paperSuite: {
      main: ['Figure 1：开发集与时空外部验证集划分流程图', 'Main Figure：LASSO 系数收缩路径 + 10 折 CV 误差双联图（标注 `λ_min` 与 `λ_1se`）'],
      supplementary: ['Supp Table：开发集 vs 外部验证集基线特征对比表（核查病例组合 Case-mix）', 'Supp Table：原始分布 vs SMOTE 前后校准度对比警示表']
    },
    chartChecklist: [
      { item: 'LASSO 交叉验证图必须同时标出 `λ_min` 与 `λ_1se` 两条竖直虚线及顶部非零特征数', redFlag: '致命雷区：划分训练/测试集之前对全数据集做缺失插补或 LASSO 筛选，属于严重 Data Leakage！' }
    ],
    sensitivity: [
      { name: '特征筛选多法交叉验证', detail: '对比 LASSO、弹性网络与 Boruta/RF 筛选特征集在外部验证集上的稳定性。' }
    ],
    rCode: {
      title: 'R 实战：Riley 四准则样本量 (pmsampsize) 与训练集内 LASSO 10 折交叉验证双图',
      packages: ['pmsampsize', 'glmnet'],
      code: `library(pmsampsize); library(glmnet)

# 1. Riley 四准则精确核算预测模型最低样本量（预期 AUC=0.80, df=15, 发生率=0.24）
pmsampsize(type = "b", cstatistic = 0.80, parameters = 15, prevalence = 0.24)

# 2. LASSO 特征筛选（严格仅在训练集 train_df 内部执行！）
x_mat <- model.matrix(mort_28d ~ age + sex + sofa_d1 + lac_peak + albumin + bun + map_d1 + ckd,
                      data = train_df)[, -1]
set.seed(2026)
cv_lasso <- cv.glmnet(x_mat, train_df$mort_28d, family = "binomial", alpha = 1, nfolds = 10, type.measure = "auc")
par(mfrow = c(1, 2)); plot(cv_lasso$glmnet.fit, xvar = "lambda", label = TRUE); plot(cv_lasso)
coef(cv_lasso, s = "lambda.1se")`
    },
    searchKeywords: ['预测模型', 'TRIPOD+AI', 'Riley', 'pmsampsize', 'LASSO', 'SMOTE', '不平衡数据', '数据泄露', '校准崩盘']
  },
  {
    id: 'ch33', num: 33, moduleId: 'm8', level: '进阶',
    title: '主流机器学习与生存机器学习全景（tidymodels 防泄露统一流水线）',
    subtitle: '以 Logistic/Cox 为基准，同台竞技 RF/RSF/XGBoost/SVM/KNN/MLP/贝叶斯网络并严控过拟合',
    prerequisites: ['riley_smote', 'ph_assumption'],
    storyline: {
      primary: '在 sepsis_aki 开发集用 `tidymodels` 嵌套交叉验证同台比拼 7 大算法（Logistic 基准、LASSO-GLM、随机森林、XGBoost、SVM、KNN、MLP 神经网络）及生存随机森林（RSF），发现 XGBoost 外部 AUC 0.84 略胜 Logistic 基准 0.81！'
    },
    intuition: {
      bam: 'Bam! 临床表格数据不是模型名字越玄乎越强——遵循 TRIPOD+AI 铁律：永远把经典 Logistic/Cox 作为守门员基准，若黑箱 ML 只是训练集 0.99、验证集 0.74 严重过拟合，或外部验证只比 Logistic 高 0.002，果断选更简洁透明的经典回归！',
      sections: [
        {
          heading: '1. 七大算法临床适用画像与防过拟合核心',
          body: '• **传统基准（Logistic / Cox / 惩罚回归）**：校准度天然最优、抗过拟合、易做列线图；\n• **树模型王者（RF / 随机生存森林 RSF / XGBoost / LightGBM）**：自动捕捉非线性与变量高阶交互，表格数据综合表现最强（防过拟合必控 `tree_depth`、`min_n` 与 `learn_rate`）；\n• **SVM / KNN / MLP / 贝叶斯网络**：SVM 擅长高维小样本边界、KNN 对标准化极敏感、贝叶斯网络擅长用概率有向图处理临床缺失推理。'
        },
        {
          heading: '2. 顶刊高频混合策略：多算法交集筛特征 + 经典回归落地',
          body: '用 `LASSO ∩ Boruta/RF ∩ XGBoost` 取交集锁定最稳健的 5–8 个核心特征（画 UpSet/韦恩图），再回归经典 Logistic/Cox 或轻量化 XGBoost，兼顾高精度与床旁可落地性！'
        }
      ]
    },
    companionTests: [
      { name: '训练/验证过拟合差距审计 & DeLong 对比检验', threshold: '开发集与内/外部验证集 AUC 差值不宜 > 0.08；最终模型需在外部验证集上显著优于传统评分', purpose: '彻底杜绝“训练集满分、验证集拉胯”的过拟合假象', planB: '调小树深、增大正则化，或退回惩罚 Logistic/Cox' }
    ],
    paperSuite: {
      main: ['Main Table：多算法（必含回归基准）在开发集、内部 CV 与外部验证集上的 AUC / PR-AUC / Brier / 校准斜率总表', 'Main Figure：多算法叠加对比 ROC 曲线'],
      supplementary: ['Supp Table：各 ML 模型的超参数搜索网格与最终锁定超参数表（TRIPOD+AI 必填项！）']
    },
    chartChecklist: [
      { item: '多算法对比表必须同时报告区分度（AUC/PR-AUC）与校准度（Brier Score/校准斜率），绝不能只靠 AUC 定胜负', redFlag: '拒稿红线：缺少传统 Logistic/Cox 基准对照，或把 Train AUC 0.99 / Val AUC 0.72 当好模型展示！' }
    ],
    sensitivity: [
      { name: '5 次重复 10 折交叉验证稳定性核查', detail: '报告多算法性能均值 ± 标准差，消除单次随机切分运气波动。' }
    ],
    rCode: {
      title: 'R 实战：tidymodels 防泄露统一流水线 (Logistic/RF/XGBoost) 与随机生存森林 (RSF)',
      packages: ['tidymodels', 'xgboost', 'ranger', 'randomForestSRC'],
      code: `library(tidymodels); library(randomForestSRC)

rec <- recipe(mort_28d ~ age + sex + sofa_d1 + lac_peak + albumin + bun + map_d1, data = train_df) %>%
  step_impute_median(all_numeric_predictors()) %>%
  step_normalize(all_numeric_predictors()) %>%
  step_dummy(all_nominal_predictors())

wf_set <- workflow_set(
  preproc = list(base = rec),
  models  = list(
    Logistic = logistic_reg() %>% set_engine("glm"),
    RF       = rand_forest(trees = 500, min_n = 20) %>% set_engine("ranger") %>% set_mode("classification"),
    XGBoost  = boost_tree(trees = 500, tree_depth = 4, learn_rate = 0.03) %>% set_engine("xgboost") %>% set_mode("classification")
  )
)
res_cv <- wf_set %>% workflow_map("fit_resamples", resamples = vfold_cv(train_df, v = 10, strata = mort_28d),
                                  metrics = metric_set(roc_auc, pr_auc, brier_class))
collect_metrics(res_cv)

# 生存机器学习：随机生存森林 (RSF)
rfsrc(Surv(time_28d, mort_28d) ~ age + sex + sofa_d1 + lac_peak + albumin, data = train_df, ntree = 500)`
    },
    searchKeywords: ['机器学习', 'tidymodels', 'XGBoost', '随机森林', '随机生存森林', 'RSF', 'SVM', 'KNN', '神经网络', '贝叶斯网络']
  },
  {
    id: 'ch34', num: 34, moduleId: 'm8', level: '核心',
    title: '预测模型“四维评价”、内外验证、SHAP 四联可解释组图与网页计算器落地',
    subtitle: '吃透校准截距/斜率与 DCA 净获益换算原理，配齐 SHAP 四联图、动态列线图与 Shiny 落地',
    prerequisites: ['calibration_dca', 'riley_smote'],
    storyline: {
      primary: '在 4 家外部中心验证 sepsis_aki XGBoost 与精简列线图模型：AUC 0.84 完胜传统 SOFA 0.72（DeLong P<0.001），Loess 柔性校准紧贴 45° 线（截距 -0.02、斜率 0.97、Brier 0.132），DCA 在 10%–65% 阈值区间全程净获益，附 SHAP 四联图与 Shiny 网页计算器！'
    },
    intuition: {
      bam: 'Bam! 区分度（AUC）只管“把死人排在活人前面”，哪怕把所有病人的死亡率全错估成真实值的 2 倍，AUC 依然满分 1.0！所以顶刊预测模型必须集齐四驾马车：ROC/PR 区分度 + Loess 柔性校准度 + DCA 临床净获益 + SHAP 可解释性！',
      sections: [
        {
          heading: '1. 彻底讲懂 DCA 决策曲线“阈值概率”与“净获益”直觉',
          body: '详见 [[calibration_dca]]：假设医生认为“只要病人死亡风险 ≥ 20%（阈值概率 `pt = 0.20`），就值得上昂贵/有创干预”，这隐含着医生认为漏治 1 例真阳性的代价是误治 1 例假阳性的 `(1 - 0.20)/0.20 = 4` 倍！**净获益 `Net Benefit = 真阳性率 - 假阳性率 × [pt / (1 - pt)]`**。在某个阈值区间内，只要你的模型曲线高出 `Treat All`（全治）和 `Treat None`（全不治）以及传统 SOFA 曲线，就证明用你的模型指导床旁决策真的能让患者净赚获益！'
        },
        {
          heading: '2. SHAP 博弈论归因四联图与临床落地规范',
          body: 'SHAP 把每次黑箱预测拆解为 `基准均值 + 每个特征的正负推力`：① 重要性条形图；② 蜂群图（Beeswarm）；③ 连续指标依赖图（找 `SHAP = 0` 风险拐点）；④ 个体高/低危患者瀑布图。切记：**SHAP 反映的是预测关联贡献，绝不能写成“改变该特征可因果降低死亡率”！**'
        }
      ]
    },
    companionTests: [
      { name: 'Bootstrap (B=1000) 乐观度校正内部验证 & DeLong / NRI / IDI 检验', threshold: '报告 Optimism-corrected AUC 与校准斜率；对比传统评分 DeLong P < 0.05、NRI/IDI > 0', purpose: '克服单次随机 7:3 切分样本浪费，证实优于现有临床评分', planB: '外部验证出现轻度校准偏移时执行截距/斜率重校准（Model Updating）' },
      { name: '跨亚群公平性校准核查 (TRIPOD+AI 新规)', threshold: '按性别、高龄、不同医院中心分别检视 AUC 与校准曲线', purpose: '确保模型在关键亚群中无算法歧视或失准', planB: '结果放入 Supplementary Table' }
    ],
    paperSuite: {
      main: ['Main Figure 1：开发/外部验证 ROC（对比 SOFA）+ PR 曲线', 'Main Figure 2：Loess 柔性校准曲线 + DCA 决策曲线 + CIC 临床影响曲线三联图', 'Main Figure 3：SHAP 四联可解释组图', 'Main Figure 4：美化动态列线图（Nomogram）或 Shiny 网页计算器截图'],
      supplementary: ['Supp Table：各风险切点敏感度/特异度/PPV/NPV、NRI/IDI 与 TRIPOD+AI 27 条自查表']
    },
    chartChecklist: [
      { item: '校准曲线必须印出 `Intercept`、`Slope`、`Brier Score` 与底部预测概率分布刺图；DCA 纵轴下限合理截断在 `-0.05` 左右', redFlag: '反例：仅报大样本极易假阳性的 Hosmer-Lemeshow P 值代替柔性校准曲线！' }
    ],
    sensitivity: [
      { name: '时空外部验证与亚群公平性验证', detail: '按医院中心与入院年份双重外部验证展示真实临床泛化力。' }
    ],
    rCode: {
      title: 'R 实战：DeLong 检验、DCA 决策曲线、SHAP 四联图与 regplot 现代列线图',
      packages: ['pROC', 'dcurves', 'shapviz', 'regplot'],
      code: `library(pROC); library(dcurves); library(shapviz); library(regplot)

# 1. DeLong 检验对比新模型与 SOFA
roc.test(roc(val_df$mort_28d, val_df$pred_prob), roc(val_df$mort_28d, val_df$sofa_d1), method = "delong")

# 2. DCA 决策曲线（截断纵轴防压缩）
dca(mort_28d ~ pred_prob + sofa_prob, data = val_df, thresholds = seq(0, 0.7, 0.01)) %>%
  plot(smooth = TRUE) + ylim(-0.05, 0.25)

# 3. SHAP 蜂群图、依赖阈值图与个体瀑布图 + regplot 列线图
shp <- shapviz(xgb_fit, X_pred = x_val_mat)
sv_importance(shp, kind = "beeswarm"); sv_dependence(shp, v = "lac_peak"); sv_waterfall(shp, row_id = 1)
regplot(fit_logit_final, observation = val_df[1, ], odds = FALSE, points = TRUE)`
    },
    searchKeywords: ['ROC', 'AUC', 'DeLong', 'PR曲线', '校准曲线', 'Brier', 'DCA', '决策曲线', 'CIC', 'NRI', 'IDI', 'SHAP', 'Nomogram', 'Shiny']
  }
];
