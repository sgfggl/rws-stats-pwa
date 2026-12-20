// 模块九（第 35–40 章：贝叶斯临床统计、多中心医院聚集、敏感性防御武器库与 SCI 发文总览）
export const CHAPTERS_M9 = [
  {
    id: 'ch35', num: 35, moduleId: 'm9', level: '高阶',
    title: '贝叶斯临床统计实战——先验更新、95% 可信区间（CrI）、获益后验概率与三先验山脊图',
    subtitle: '告别“P=0.06 无意义”窘境，直接量化“降低死亡率的概率高达 96.4%”，配齐 MCMC 诊断',
    prerequisites: ['bayesian_cri', 'mcid'],
    sandboxId: 'bayes_prior',
    storyline: {
      primary: '在 sepsis_aki 中拟合贝叶斯多因素 Logistic/Cox 回归（`brms`）：并行设定中立弱信息先验、怀疑性先验与乐观先验，输出 95% CrI、任意获益概率 P(OR<1.0)=97.8% 与 MCID 概率 P(OR<0.85)=86.2%，并完成全部 MCMC 收敛诊断与三先验山脊对比图！'
    },
    intuition: {
      bam: 'Bam! 贝叶斯定理本质上就是临床医生每天床旁思考的方式：`后验判断 ∝ 既往先验认知 × 今日新数据证据`！数据越少先验话语权越大，数据越多（如 N=4,800）连最严苛的怀疑性先验也会被真实数据强力说服！',
      sections: [
        {
          heading: '1. 为什么贝叶斯 95% CrI 比频率派 95% CI 更贴合临床决策？',
          body: '详见 [[bayesian_cri]]：频率派把参数当固定常数、把区间当随机网，绝不能说“真实 OR 有 95% 概率落在该区间内”；而贝叶斯直接算出真实参数的完整**后验概率分布**，因此能光明正大回答临床医生最关心的三个问题：① 任意获益概率 `P(OR < 1.0 | Data)`；② 达到临床最小重要获益 [[mcid]] 概率 `P(OR < 0.85 | Data)`；③ 临床等效概率 `P(ROPE)`！'
        },
        {
          heading: '2. 为什么审稿人必查“怀疑 / 中立 / 乐观三先验对比”与 MCMC 收敛？',
          body: '为了堵死“选先验太主观”的质疑，顶刊贝叶斯论文标配**三先验敏感性山脊图**：主分析用弱信息中立先验（如 `Normal(0, 1.0)` 兼防小样本过拟合），同时用严苛怀疑性先验（`Normal(0, 0.35)`）与基于既往 Meta 的乐观先验做对照。并用 **`R̂ < 1.01`、ESS > 1,000、迹线图（毛毛虫混合）与 PPC 后验预测检验**证明 MCMC 采样绝对收敛无偏！'
        }
      ]
    },
    companionTests: [
      { name: 'MCMC 链收敛四项硬检 (`R̂` / ESS / Trace / PPC)', threshold: '`R̂ < 1.01`，Bulk/Tail ESS > 1,000，0 发散转移，Trace 呈均匀毛毛虫状，PPC 模拟曲线贴合真实数据', purpose: '证明贝叶斯后验抽样完全收敛且似然设定合理', planB: '提高 `adapt_delta = 0.95`、增加 `iter = 4000` 或更换更贴合数据形态的似然家族' },
      { name: '三先验敏感性检验 (Skeptical / Neutral / Enthusiastic)', threshold: '三先验下后验中位 OR 与获益概率方向一致', purpose: '彻底消除审稿人对先验主观性的疑虑', planB: '若三先验差异大，如实说明当前样本信息量有限、结论依赖先验假设' }
    ],
    paperSuite: {
      main: ['Main Figure：三先验后验密度山脊对比图（标出 OR=1.0 与 MCID 竖线及阴影获益概率 %）', 'Main Table：三先验中位 OR (95% CrI)、P(OR<1)、P(OR<0.85) 与 P(ROPE) 汇总表'],
      supplementary: ['Supp Figure：MCMC 迹线图与 PPC 后验预测检验图', 'Supp Table：全参数 `R̂`、Bulk-ESS 与 Tail-ESS 收敛明细表']
    },
    chartChecklist: [
      { item: '主表必须精确写出各先验的数学分布（如 `Normal(0, 0.35)` on log-OR scale）及其对应的 95% 先验 OR 范围', redFlag: '反例：发贝叶斯论文仅用默认平坦先验，既无 MCMC 收敛诊断附件，也无三先验敏感性对比！' }
    ],
    sensitivity: [
      { name: '怀疑性 vs 中立 vs 乐观三先验敏感性', detail: '用三先验山脊对比图直观证明即使在最严苛怀疑先验下获益后验概率仍高度稳健。' }
    ],
    rCode: {
      title: 'R 实战：brms 贝叶斯回归、MCMC 诊断 (Rhat/Trace/PPC) 与后验获益概率计算',
      packages: ['brms', 'bayesplot', 'tidybayes'],
      code: `library(brms); library(bayesplot); library(tidybayes)

prior_neutral <- c(prior(normal(0, 1.0), class = "b", coef = "treat_earlyEarlyTarget"))
fit_bayes <- brm(mort_28d ~ treat_early + age + sex + sofa_d1 + lac_peak,
                 data = sepsis_clean, family = bernoulli(link = "logit"),
                 prior = prior_neutral, chains = 4, iter = 4000, warmup = 1000, cores = 4, seed = 2026)

summary(fit_bayes)                                          # 查 Rhat < 1.01 & ESS > 1000
mcmc_trace(fit_bayes, pars = "b_treat_earlyEarlyTarget")    # 迹线图
pp_check(fit_bayes, ndraws = 50)                            # PPC 后验预测检验

as_draws_df(fit_bayes) %>% mutate(OR = exp(b_treat_earlyEarlyTarget)) %>%
  summarise(med_OR = median(OR), low = quantile(OR, 0.025), high = quantile(OR, 0.975),
            P_benefit = mean(OR < 1.0), P_mcid = mean(OR < 0.85))`
    },
    searchKeywords: ['贝叶斯', 'Bayesian', 'brms', 'CrI', '可信区间', '先验', '怀疑性先验', 'MCMC', 'Rhat', 'PPC', 'ROPE']
  },
  {
    id: 'ch36', num: 36, moduleId: 'm9', level: '进阶',
    title: '【独立专章】多中心医院聚集效应控制——随机截距 GLMM、Shared Frailty 与 ICC / MOR',
    subtitle: '量化“换一家医院死亡风险差几倍（MOR）”，杜绝多中心真实世界数据忽略聚类导致假阳性',
    prerequisites: ['center_icc_mor', 'lmm_gee'],
    storyline: {
      primary: 'sepsis_aki 来自 12 家不同级别的 ICU 中心，中心间未校正死亡率从 17% 波动至 31%（中心 MOR = 1.38）！分别用医院随机截距 GLMM、Shared Frailty 脆弱 Cox 与聚类稳健标准误控制中心聚集效应，并绘制 12 家中心随机截距毛毛虫森林图！'
    },
    intuition: {
      bam: 'Bam! 来自同一家 ICU 的病人共享相同的医生、呼吸机与护理流程，他们不是彼此完全独立的样本！忽略医院聚集性就像把 12 份重复复印的问卷当成独立信息，会人为压小标准误制造假阳性——用随机截距（GLMM / Frailty）+ MOR 一步掌控中心效应！',
      sections: [
        {
          heading: '1. 怎么直观衡量“医院中心差异到底有多大”？——ICC 与中位优势比（MOR）',
          body: '详见 [[center_icc_mor]]：\n• **组内相关系数（ICC）**：总结局变异中有多少百分比是由“不同医院间差异”引起的（连续结局线性混合模型直观好用）；\n• **中位优势比（MOR，二分类/生存多中心神器！）**：把两个基线特征一模一样的病人随机放进两家不同医院，高风险医院相对低风险医院的死亡优势比中位数！例如 **`MOR = 1.38`** 意味着“仅仅因为换了一家医院，同款病人的死亡优势平均变化 38%”，让临床医生瞬间直观感受中心效应大小！'
        },
        {
          heading: '2. 多中心校正三大武器怎么选？',
          body: '• **中心数量 ≥ 8–10 家**：首选 **随机截距混合模型（`glmer(..., (1|icu_center))`）或 Shared Frailty 脆弱 Cox（`coxme`）**，既省自由度又能借力“部分池化（Shrinkage）”防止小医院极值抖动；\n• **中心数量极少（2–5 家）**：直接把医院作为**固定效应哑变量**放进回归；\n• **仅关注群体平均效应**：采用 **医院聚类稳健标准误（Clustered Robust SE）或 GEE**！'
        }
      ]
    },
    companionTests: [
      { name: '中心随机截距似然比检验 (LRT vs 无随机效应模型)', threshold: 'LRT P < 0.05 且 MOR > 1.15 表明存在显著中心聚集效应', purpose: '统计验证是否必须保留多水平/脆弱结构', planB: '即使中心方差偏小，保留聚类稳健标准误作为敏感性分析依然是顶刊加分项' }
    ],
    paperSuite: {
      main: ['Main Table：多中心校正模型结果表（报告中心随机截距方差、ICC / MOR 及主暴露校正效应）'],
      supplementary: ['Supp Figure：12 家医院中心随机截距效应排序**毛毛虫森林图（Caterpillar Plot）**', 'Supp Table：忽略中心效应 vs 固定效应 vs 随机截距/Frailty vs 聚类稳健方差四法对比表']
    },
    chartChecklist: [
      { item: '多中心随机截距毛毛虫图必须把各中心按效应从低到高排序，画出垂直平均基准线（OR=1.0）与每家中心的 95% 置信区间', redFlag: '反例：明明是 20 家医院的多中心回顾性队列，全文既未调整医院中心也未校正聚类稳健方差！' }
    ],
    sensitivity: [
      { name: '留一中心交叉验证 (Leave-One-Center-Out)', detail: '每次剔除一家最大样本量中心重跑主模型，证明核心结论不是仅由某一家超级大中心主导！' }
    ],
    rCode: {
      title: 'R 实战：多中心随机截距 GLMM、Shared Frailty Cox (coxme) 与中心 MOR 计算',
      packages: ['lme4', 'coxme', 'performance', 'sandwich'],
      code: `library(lme4); library(coxme); library(performance)

# 1. 多中心二分类随机截距 GLMM + 计算 ICC 与中位优势比 MOR
fit_glmm <- glmer(mort_28d ~ treat_early + age + sofa_d1 + (1 | icu_center),
                  data = sepsis_clean, family = binomial())
icc(fit_glmm)
tau2 <- as.numeric(VarCorr(fit_glmm)$icu_center)
MOR  <- exp(sqrt(2 * tau2) * qnorm(0.75))  # MOR = 1.0 无中心差异，越大差异越强

# 2. 多中心生存分析：Shared Frailty 脆弱 Cox 模型
fit_frailty <- coxme(Surv(time_28d, mort_28d) ~ treat_early + age + sofa_d1 + (1 | icu_center),
                     data = sepsis_clean)
summary(fit_frailty)`
    },
    searchKeywords: ['多中心', '中心效应', '医院聚集', 'GLMM', '随机截距', 'Frailty', '脆弱模型', 'ICC', 'MOR', '中位优势比', 'coxme']
  },
  {
    id: 'ch37', num: 37, moduleId: 'm9', level: '实战',
    title: '敏感性分析与稳健性检验“八大维度武器库”（含 E-value 深度图解）',
    subtitle: '把 8 维稳健性检验组装成一张汇总森林图，提前封死审稿人所有“换个做法还显著吗”的质疑',
    prerequisites: ['e_value', 'mice', 'immortal_time', 'competing_risk'],
    sandboxId: 'evalue_calc',
    storyline: {
      primary: '针对 sepsis_aki 主结论（HR = 0.78, 95% CI 0.70–0.88），一口气配齐 8 维稳健性检验并绘成单页汇总森林图：完整病例、E-value = 1.88（置信限 1.53）、PSM/IPTW/OW、48h 窗口、72h Landmark、竞争风险/MAKE30、排除 DNR、12 中心 Frailty——全线稳健同向！'
    },
    intuition: {
      bam: 'Bam! 真实世界研究永远无法做到 100% 无偏——顶刊审稿人要的不是假装完美，而是看你用系统性的 8 维敏感性分析证明：“无论怎么摇晃数据、换模型、改窗口、假设未测量混杂，核心结论都纹丝不动！”',
      sections: [
        {
          heading: '1. 八大维度敏感性武器库（每篇 RWS 任选 4–6 维精准组合）',
          body: '详见 [[e_value]]：\n① **缺失数据**：MICE 多重插补 vs 完整病例（Complete-case）；\n② **未测量混杂**：**E-value**（点估计与靠近 1.0 的 CI 边界双报，并拿已知最强混杂如休克 OR 当参照标尺！）+ **阴性对照结局/暴露**；\n③ **模型与加权**：多因素回归 vs PSM vs 稳定 IPTW vs 重叠加权 OW vs 双重稳健；OR vs 修正泊松 RR；Cox vs RMST；\n④ **暴露与结局重定义**：24h vs 48h 暴露窗、不同切点、28 天 vs 90 天/院内硬终点；\n⑤ **反向因果/不死时间**：Landmark（剔除前 24h/48h/72h 早期事件）+ `tmerge` 时依 Cox；\n⑥ **竞争风险/复合终点**：Fine-Gray sHR vs csHR，或合并死亡为 MAKE30 复合终点；\n⑦ **人群边界缩窄**：剔除 DNR 放弃治疗、外院转入、极端离群值；\n⑧ **中心聚集与年代趋势**：多中心 Frailty / 留一中心验证 + 校正入院年份。'
        }
      ]
    },
    companionTests: [
      { name: 'E-value 标尺对比 & 阴性对照结局校验', threshold: '同时报点估计 E-value 与 95% CI 临界 E-value；阴性对照结局应接近 1.0 无显著关联', purpose: '定量防御未测量混杂并实证排除系统选择偏倚', planB: '若 E-value 偏低（<1.3），在局限性中坦诚说明结论易受轻度残留混杂冲击' }
    ],
    paperSuite: {
      main: ['Main Figure / Table：主分析 + 6–8 项敏感性分析全景一致性汇总森林图'],
      supplementary: ['Supp Figure：E-value 未测量混杂偏倚等高线轮廓图（Bias Contour Plot）', 'Supp Table：各项敏感性分析精确 N、事件数与效应明细表']
    },
    chartChecklist: [
      { item: '敏感性汇总森林图/表必须标清每一项对应的实际样本量 N 与事件数（如 Complete-case 与 Landmark 会缩水）', redFlag: '顶刊严禁空口写 “Sensitivity analyses yielded similar results (data not shown)”——必须全部放入 Supplementary！' }
    ],
    sensitivity: [
      { name: '看点估计方向一致性，而非机械追求每个子集 P < 0.05', detail: '样本量缩小 40% 后 95% CI 必然变宽，审稿人真正看重的是点估计值（如 HR 始终稳定在 0.76–0.81 之间）是否稳如磐石！' }
    ],
    rCode: {
      title: 'R 实战：E-value 精确计算（含常见结局开方转换）与未测量混杂偏倚等高线图',
      packages: ['EValue'],
      code: `library(EValue)

# 1. HR / RR 的 E-value 计算（例：HR = 0.78, 95% CI 0.70–0.88）
evalues.HR(est = 0.78, lo = 0.70, hi = 0.88, rare = FALSE)

# 2. 常见结局(>15%) OR 的 E-value 计算（自动平方根转换防高估！）
evalues.OR(est = 0.73, lo = 0.63, hi = 0.85, rare = FALSE)

# 3. 附件图：未测量混杂偏倚等高线轮廓图
bias_plot(RR = 1 / 0.78, xmax = 6)`
    },
    searchKeywords: ['敏感性分析', '稳健性检验', 'E-value', '未测量混杂', '阴性对照', 'Landmark', '完整病例', 'Bias Plot']
  },
  {
    id: 'ch38', num: 38, moduleId: 'm9', level: '实战',
    title: '四大主流 RWS 论文的“主图主表 + 附图附表”标准配齐蓝图',
    subtitle: '告别孤零零一张回归表！四套顶刊完整证据链排布方案直接照单配齐',
    prerequisites: ['picos', 'e_value'],
    storyline: {
      primary: '把全部 37 章零件装配成 4 套完整的 SCI 顶刊投稿图纸——对照你的研究类型，一秒明确正文放哪 5–6 张主图表、补充材料放哪 6–8 张支撑图表！'
    },
    intuition: {
      bam: 'Bam! 高分 RWS 论文不是靠某一个炫酷模型，而是靠“正文讲清主线故事 + 附件把所有前提诊断、均衡证明、缺失核查与 8 维敏感性分析密不透风铺满”的完整证据链！',
      sections: [
        {
          heading: '四大主流论文标准主/附排布总纲',
          body: '• **套装 A（因果关联：TTE / PSM / IPTW / MSM）**：正文 Flowchart + 双联 Table 1 + 层级 Table 2 + 校正 KM/CIF + 亚组森林图/RCS + 敏感性汇总图；附件 STROBE/Target Trial 7要素 + DAG + 缺失插补图 + Love Plot/PS重叠 + Schoenfeld + VIF + E-value。\n• **套装 B（预测模型/ML/联合动态预测）**：正文划分流图 + 开发/外验 Table 1 + 多算法对比表 + ROC/校准/DCA 三联图 + SHAP 四联图/`JMbayes2` 动态图 + 列线图/Shiny；附件 LASSO 双图 + Riley/超参数表 + 亚群公平性校准 + TRIPOD+AI。\n• **套装 C（纵向动态轨迹/亚表型）**：正文轨迹主图 + 表型 Table 1 + 特征热图 + 远期预后 KM/Cox；附件 1–6 类 BIC/AvePP/Entropy 定类总表 + 外部复现轨迹图。\n• **套装 D（因果中介/交互/贝叶斯）**：正文路径图/三先验山脊图 + 四向分解表/Knol 2×2 相加交互表；附件 `ρ` 敏感性图 / MCMC Trace+PPC+R̂ 表。'
        }
      ]
    },
    companionTests: [
      { name: '使用顶部【论文配图向导】生成专属可打勾清单', threshold: '勾选研究类型、结局与方法一键导出 Markdown 打卡清单', purpose: '把总蓝图精准裁剪为当前手稿执行清单', planB: '点击顶部导航“论文配图向导”立即定制' }
    ],
    paperSuite: {
      main: ['正文主图表建议严控在目标期刊上限内（通常 Main Tables + Figures 合计 5–6 个）'],
      supplementary: ['所有诊断检验图（Schoenfeld/Love Plot/残差/MCMC）、完整协变量系数与敏感性子表整齐编号收入 Supplementary Appendix']
    },
    chartChecklist: [
      { item: '投稿前必须逐一核对“摘要数字 = 正文文字 = Table 1/2 = 主图坐标标注”四处 100% 一致', redFlag: '低级退稿硬伤：正文写 N=4,800，Table 1 两组加起来是 4,798，Flowchart 写 4,812！' }
    ],
    sensitivity: [
      { name: 'Quarto / RMarkdown 自动化出表防手抄误差', detail: '用代码直接生成表格与文本统计量，彻底消灭人工复制粘贴错位。' }
    ],
    rCode: {
      title: 'R 实战：patchwork 出版级多联拼图与 300 DPI 无损 PDF/TIFF 导出',
      packages: ['patchwork', 'ggplot2'],
      code: `library(patchwork); library(ggplot2)

fig_all <- (p_calib | p_dca) / p_shap +
  plot_annotation(tag_levels = "A") &
  theme(plot.tag = element_text(size = 14, face = "bold"))

# 双栏宽度常为 178 mm (7 inches)，300 DPI 无损 LZW 压缩 TIFF 或矢量 PDF
ggsave("Figure2_Pub.pdf", fig_all, width = 178, height = 160, units = "mm", device = cairo_pdf)
ggsave("Figure2_Pub.tiff", fig_all, width = 178, height = 160, units = "mm", dpi = 300, compression = "lzw")`
    },
    searchKeywords: ['论文框架', '主图', '主表', '附图', '附表', 'Supplementary', 'patchwork', '300 DPI', '配图套装']
  },
  {
    id: 'ch39', num: 39, moduleId: 'm9', level: '实战',
    title: '15 类核心临床统计图表的“必备元素解剖”与顶刊制图美学',
    subtitle: '脱离正文也能看懂全部信息：对数轴铁律、色盲友好配色与拒稿反例 Before/After 对照',
    prerequisites: ['smd', 'additive_interaction', 'ph_assumption', 'rcs', 'calibration_dca'],
    storyline: {
      primary: '汇总 15 类临床研究顶刊图表的共性美学与统计红线，并联动顶部【15 类图表解剖镜】提供交互式锚点逐项查验！'
    },
    intuition: {
      bam: 'Bam! 顶级期刊审稿人常说：“一张好图自己会讲故事”——脱离正文单看图与 Figure Legend，就能立刻看清研究人群、效应方向、95% 不确定度、参考基准线与统计检验结果！',
      sections: [
        {
          heading: '顶刊制图五大通用铁律（15 类图表全部适用）',
          body: '① **尺度诚实**：OR/HR/RR 森林图必用对数轴；截断 Y 轴必画折断线并声明；\n② **信息完整**：KM 必带风险人数表，RCS 必叠底层样本分布，森林图必含 `P for interaction`，校准图必标截距/斜率/Brier；\n③ **色盲友好与灰度可读**：禁用纯红配纯绿！优选 Okabe-Ito / Lancet / JAMA 色板（深青蓝 `#0d5c63` 配暖琥珀 `#d97706`），并用实线/虚线区分；\n④ **极简去噪**：去除冗余灰色底纹与密集网格线，字号缩放后不小于 7–8 pt；\n⑤ **自洽图注四句式**：标题 + 图形元素定义 + 检验方法与校正协变量 + 缩写全称。'
        }
      ]
    },
    companionTests: [
      { name: '色盲安全与灰度打印可读性检验', threshold: '转为黑白灰度后所有组别曲线与点形仍能清晰分辨', purpose: '满足 Nature / JAMA / Lancet 出版制图规范', planB: '同时结合颜色 + 线型（solid/dashed）+ 形状（circle/triangle）双重编码' }
    ],
    paperSuite: {
      main: ['点击顶部导航栏【15类图表解剖镜】逐张交互式解剖 15 类顶刊示范图！'],
      supplementary: ['所有 15 类图表均附带可直接改写的英文 Figure Legend 示范']
    },
    chartChecklist: [
      { item: '每张 Figure Legend 必须写清实线/阴影/参考虚线代表什么、调整了哪些协变量及所有缩写全称', redFlag: '反例：图注只写一句话 “Figure 2. Forest plot of subgroup analysis.”——零信息量！' }
    ],
    sensitivity: [
      { name: '矢量 PDF 缩放防锯齿检查', detail: '导出后放大至 400% 检查文字、坐标刻度与曲线是否锐利无像素模糊。' }
    ],
    rCode: {
      title: 'R 实战：全论文统一出版级 ggplot2 主题函数与色盲安全色板',
      packages: ['ggplot2', 'ggsci'],
      code: `library(ggplot2)

theme_rws_pub <- function(base_size = 11) {
  theme_classic(base_size = base_size) +
    theme(
      axis.line  = element_line(linewidth = 0.6, color = "#1e293b"),
      axis.title = element_text(face = "bold", color = "#0f172a"),
      legend.position = "top", legend.title = element_blank()
    )
}
pal_rws <- c("#0d5c63", "#d97706", "#475569", "#be123c")`
    },
    searchKeywords: ['图表规范', '制图美学', '色盲友好', 'Figure Legend', '对数轴', '图表解剖', 'ggplot2']
  },
  {
    id: 'ch40', num: 40, moduleId: 'm9', level: '实战',
    title: 'Methods & Results 顶刊英文统计表述模板与 STROBE / RECORD / TRIPOD+AI 终极自查表',
    subtitle: '地道学术英文句式一键套用，附三大高频统计审稿刁难意见优雅回复策略',
    prerequisites: ['picos', 'mcid', 'e_value'],
    storyline: {
      primary: '将 sepsis_aki 全部核心统计流程沉淀为可直接套用于 NEJM / JAMA / ICM / Critical Care 的 Statistical Analysis & Results 英文标准句式库，附投稿前终极防拒稿核对表！'
    },
    intuition: {
      bam: 'Bam! 精准克制的统计英文写作本身就是极强的专业信号：观察性研究永远用 "was associated with" 而非 "reduced/proved"，严格区分 "odds" 与 "risk"，准确交代缺失插补、SMD、PH 假定与探索性次要结局，审稿人瞬间建立信任！',
      sections: [
        {
          heading: '1. Statistical Analysis 顶刊六段式标准写作结构',
          body: '按顺序组织：① **基线描述与组间检验**（正态/偏态判定、Mean±SD / Median[IQR]、SMD）；② **缺失数据处理**（MICE 20 套含结局变量 + Rubin 合并）；③ **主结局建模与前提诊断**（DAG 选混杂、修正泊松/Cox + Schoenfeld PH 假定 + RMST/竞争风险）；④ **因果混杂控制**（PSM/IPTW/OW + `|SMD|<0.10` + Target Trial/MSM）；⑤ **亚组、交互（RERI/P_int）、非线性（RCS）与敏感性分析（E-value/Landmark/完整病例）**；⑥ **软件与精确版本号及双侧 α = 0.05（次要结局探索性声明）**。'
        },
        {
          heading: '2. 应对 3 类经典统计审稿质疑的黄金回复策略',
          body: '• **质疑“存在未测量混杂”**：承认观察性局限 + 报出 **E-value**（与已知最强风险因子 OR 对比）+ 补**阴性对照结局**或**医院中心 Frailty**；\n• **质疑“不死时间偏倚 / 反向因果”**：补 **48h/72h Landmark** 与 **`tmerge` 时依 Cox** 放入附表证明稳健；\n• **质疑“高发生率用 OR 夸大风险”**：直接补跑 **Zou 修正泊松回归 RR** 与 **调整后绝对风险差 RD / NNT**，审稿人立刻点赞通过！'
        }
      ]
    },
    companionTests: [
      { name: '国际报告指南投稿前终极核对', threshold: '观察性队列配 STROBE/RECORD；预测模型配 TRIPOD+AI；目标试验配 TARGET 7 要素', purpose: '顶刊投稿系统强制上传逐页码核对表', planB: '在 Cover Letter 中主动声明已严格遵循对应指南并开源分析脚本' }
    ],
    paperSuite: {
      main: ['Methods Statistical Analysis 六段式规范文本 + Results 效应量/95%CI/绝对风险差规范句式'],
      supplementary: ['上传填妥页码的 STROBE / RECORD / TRIPOD+AI Checklist PDF']
    },
    chartChecklist: [
      { item: '所有统计软件包必须在 Methods 末句写明精确版本号（如 `R version 4.4.1`, `survival v3.7`, `MatchIt v4.5`）', redFlag: '常见语病：观察性队列在摘要写 “Early intervention significantly reduced 28-day mortality by 22%”——应改写为 “was associated with a lower risk of 28-day mortality (adjusted HR, 0.78; 95% CI, 0.70–0.88)”！' }
    ],
    sensitivity: [
      { name: '开源脱敏分析脚本加分项', detail: '将清洗、建表与出图 R 脚本托管至 GitHub/Zenodo 并在 Data/Code Availability 声明，显著提升顶刊接收率。' }
    ],
    rCode: {
      title: 'R 实战：一键导出精准 R 版本与全部核心统计包版本号写入 Methods 末段',
      packages: ['utils'],
      code: `# 一键生成可直接粘贴进 Methods 末段的软件与包版本号清单
R.version.string
pkgs <- c("tidyverse", "gtsummary", "mice", "survival", "survminer",
          "MatchIt", "WeightIt", "rms", "tidycmprsk", "brms", "EValue")
sapply(pkgs, function(p) if (requireNamespace(p, quietly = TRUE)) as.character(packageVersion(p)) else "NA")`
    },
    searchKeywords: ['英文模板', 'Methods', 'Results', '审稿意见', 'STROBE', 'RECORD', 'TRIPOD+AI', '统计表述', 'Cover Letter']
  }
];
