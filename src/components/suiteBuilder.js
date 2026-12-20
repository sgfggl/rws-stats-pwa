// 我的论文“配套检验 + 主/附图表 + 敏感性分析”智能配齐向导（支持打卡持久保存与 Markdown 导出）

const STORAGE_KEY = 'rws_suite_builder_state_v1';

export function loadSuiteState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    studyType: 'causal',
    outcomeType: 'survival',
    methods: ['multivariable', 'ps', 'subgroup', 'rcs'],
    checked: {}
  };
}

export function saveSuiteState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

export function generatePaperSuite(state) {
  const tests = [
    { id: 't_miss', text: '缺失数据模式诊断（Missingness Matrix）+ 插补前后密度重叠验证 + 纳入/排除人群基线对比（第 6 章）' },
    { id: 't_vif', text: '多因素模型协变量多重共线性 VIF 检验（VIF < 5）（第 8/9 章）' }
  ];
  const mainFigs = [
    { id: 'm_flow', text: 'Figure 1：STROBE / RECORD 患者纳排流程图（精确列出每条排除原因与人数 n）' },
    { id: 'm_tab1', text: 'Table 1：规范基线特征表（正态 Mean±SD / 偏态 Median[IQR] / 缺失率标注）' }
  ];
  const suppFigs = [
    { id: 's_miss', text: 'Supp Table S1 & Fig S1：缺失率明细、插补前后密度对比图及排除人群对比表' },
    { id: 's_guide', text: 'Supp Table：对应国际报告指南逐条核对表（STROBE / RECORD / TRIPOD+AI）' }
  ];
  const sens = [
    { id: 'sn_cc', text: '缺失值敏感性：MICE 多重插补 vs 完整病例分析（Complete-case Analysis）' }
  ];

  // Study Type
  if (state.studyType === 'causal') {
    tests.push({ id: 't_dag', text: '基于先验临床知识绘制 DAG 锁定最小充分混杂调整集（杜绝碰撞偏倚与盲目单因素筛变量）（第 11 章）' });
    mainFigs.push({ id: 'm_tab2', text: 'Table 2：层级递进多因素回归主表（Crude → Model 1 → Model 2 → Model 3，避免 Table 2 谬误）' });
    suppFigs.push({ id: 's_dag', text: 'Supp Figure：先验因果关系 DAG 有向无环图 + 全变量 VIF 诊断表' });
    sens.push({ id: 'sn_ev', text: '未测量混杂定量评估：点估计及 95% CI 临界 E-value + 偏倚等高线图（第 29 章）' });
    sens.push({ id: 'sn_lm', text: '防反向因果/不死时间：Landmark 界标分析（剔除入组后 24h/48h/72h 早期事件）' });
  } else if (state.studyType === 'prediction') {
    tests.push({ id: 't_riley', text: 'Riley 四准则精确样本量核算（pmsampsize）+ 严防训练集外数据泄露核查（第 25 章）' });
    tests.push({ id: 't_boot', text: 'Bootstrap (B=1000) 乐观度校正内部验证 + DeLong 检验对比传统临床评分（第 27 章）' });
    mainFigs.push({ id: 'm_perf', text: 'Table 2：多算法（必含 Logistic/Cox 基准）开发/内/外验证集 AUC、PR-AUC、Brier、校准斜率总表' });
    mainFigs.push({ id: 'm_eval', text: 'Main Figure：ROC/PR 曲线 + Loess 柔性校准曲线（含截距/斜率/Brier）+ DCA/CIC 决策曲线三联图' });
    suppFigs.push({ id: 's_hyper', text: 'Supp Table：超参数调优搜索空间与最优锁定配置表 + 跨亚群公平性校准表' });
    sens.push({ id: 'sn_fair', text: '亚群公平性与校准稳健性核查（按性别、高龄、不同中心分层检视 AUC 与校准曲线）' });
  } else if (state.studyType === 'trajectory') {
    tests.push({ id: 't_gbtm', text: '1–6 类轨迹定类 6 大硬指标核查：BIC、AvePP > 0.70、Entropy > 0.70/0.80、OCC > 5、最小组 ≥ 5%（第 22 章）' });
    mainFigs.push({ id: 'm_traj', text: 'Main Figure：动态轨迹拟合主图（均值曲线 + 95% CI + 个体意大利面背景 + 图例标注各组占比 %）' });
    suppFigs.push({ id: 's_gbtm', text: 'Supp Table（审稿必查！）：1–6 类及不同多项式阶数完整拟合指标对比总表' });
    sens.push({ id: 'sn_t3', text: '剔除仅测 1–2 次即早期死亡/转出患者重跑轨迹 + 后验归属概率加权回归验证' });
  } else if (state.studyType === 'mechanism') {
    tests.push({ id: 't_med_boot', text: '因果中介 Bootstrap ≥ 1000 次 95% CI + 暴露×中介交互项检验（第 18 章）' });
    mainFigs.push({ id: 'm_med', text: 'Main Figure & Table：因果中介路径图（TE/NDE/NIE/PM）或 Knol 2×2 相加/相乘交互表（RERI/AP/SI）' });
    suppFigs.push({ id: 's_rho', text: 'Supp Figure（审稿必查！）：中介未测量混杂残差相关 ρ 敏感性归零临界曲线图' });
    sens.push({ id: 'sn_med_ev', text: '中介 E-value 与四向分解（Four-way Decomposition）稳健性检验' });
  }

  // Outcome Type
  if (state.outcomeType === 'binary') {
    tests.push({ id: 't_or_rr', text: '核查结局发生率是否 > 10%：若高发必补 Zou 修正泊松回归求 RR；罕见事件用 Firth 回归（第 9 章）' });
    suppFigs.push({ id: 's_rr', text: 'Supp Table：Logistic OR 与修正泊松 RR 平行对照稳健性表' });
  } else if (state.outcomeType === 'survival') {
    tests.push({ id: 't_ph', text: 'Cox 等比例风险（PH）假定三件套：Schoenfeld 全局与单变量 P > 0.05 + 残差时间平滑图（第 10 章）' });
    tests.push({ id: 't_rkm', text: '使用 Reverse KM 反推法计算队列中位随访时间（第 10 章）' });
    mainFigs.push({ id: 'm_km', text: 'Main Figure：Kaplan-Meier 生存曲线（必带对齐的 Number at risk 风险人数表 + 删失标记 + 校正 HR）' });
    suppFigs.push({ id: 's_ph', text: 'Supp Fig & Table：Scaled Schoenfeld 残差趋势图 + PH 检验统计量明细表' });
    sens.push({ id: 'sn_rmst', text: '不依赖 PH 假定的 28 天/长期 RMST（限制性平均生存时间）差值交叉印证' });
  } else if (state.outcomeType === 'competing') {
    tests.push({ id: 't_cr', text: 'Gray 检验替代 Log-rank；同时拟合 Fine-Gray sHR 与 Cause-Specific Cox csHR（第 19 章）' });
    mainFigs.push({ id: 'm_cif', text: 'Main Figure：多事件竞争风险 CIF 曲线（同框画出目标事件与竞争死亡事件）+ sHR/csHR 双报告表' });
    sens.push({ id: 'sn_comp', text: '构建含死亡的复合终点（如 MAKE30 / 无呼吸机天数）验证方向一致性' });
  } else if (state.outcomeType === 'longitudinal') {
    tests.push({ id: 't_lmm', text: 'LMM 组内相关 ICC 与协方差/作业相关结构（AR1 vs CS vs Unstructured）AIC/QIC 优选（第 21 章）' });
    mainFigs.push({ id: 'm_long', text: 'Main Figure：纵向边际预测均值动态轨迹图（标出 Group × Time P 值与每日有效在组人数 n）' });
    sens.push({ id: 'sn_lmm_gee', text: 'LMM 与 GEE 互验，必要时用 JMbayes2 联合模型排除死亡脱落导致的 MNAR 幸存者偏倚' });
  }

  // Optional Selected Methods
  if (state.methods.includes('ps')) {
    tests.push({ id: 't_smd', text: '倾向性评分均衡性铁律 |SMD| < 0.10 + 共同支撑域重叠核查 + IPTW 权重极值/ESS 核查（第 12/13 章）' });
    suppFigs.push({ id: 's_love', text: 'Supp Fig（必放！）：Love Plot (|SMD| 0.10 虚线) + PS 镜像直方图/核密度重叠图' });
    sens.push({ id: 'sn_ps', text: '多模型/多加权三角互证：多因素回归 vs PSM vs 稳定 IPTW (1%-99%截断) vs 重叠加权 OW' });
  }
  if (state.methods.includes('tte_msm')) {
    tests.push({ id: 't_tte', text: 'Target Trial 7 要素对齐审核 / MSM 逐日累积稳定权重均值 ≈ 1 核查（第 14/15 章）' });
    mainFigs.push({ id: 'm_tte', text: 'Table / Box：Target Trial vs Emulated Observational Study 7 要素逐项对照表 + 时间轴示意图' });
    suppFigs.push({ id: 's_msm', text: 'Supp Fig：随时间变化的累积稳定权重分布箱线图与不同截断阈值敏感性表' });
  }
  if (state.methods.includes('rcs')) {
    tests.push({ id: 't_rcs', text: 'RCS 3/4/5 节点 AIC 优选 + P-overall 与 P-non-linear 双检验 + 拐点两分段似然比检验（第 20 章）' });
    mainFigs.push({ id: 'm_rcs', text: 'Main Figure：RCS / GAM 剂量-反应曲线（必叠加底层样本分布直方图、双 P 值与参考点竖线）' });
  }
  if (state.methods.includes('subgroup')) {
    tests.push({ id: 't_int', text: '亚组交互作用检验 P for interaction（及分类 2×2 相加交互 RERI / AP / SI 95% CI）（第 17 章）' });
    mainFigs.push({ id: 'm_forest', text: 'Main Figure：亚组分析森林图（对数横轴 + 事件数/总数 + OR/HR 95%CI + P for interaction 独立列）' });
  }
  if (state.methods.includes('ml_shap')) {
    mainFigs.push({ id: 'm_shap', text: 'Main Figure：SHAP 可解释性四联组图（重要性柱状图 + 蜂群图 + 阈值依赖图 + 个体瀑布图）' });
    tests.push({ id: 't_smote', text: '不平衡数据警示核查：避免盲目 SMOTE 破坏概率校准度（若用则强制执行截距/斜率重校准）（第 25 章）' });
  }
  if (state.methods.includes('bayes')) {
    tests.push({ id: 't_mcmc', text: '贝叶斯 MCMC 收敛四项硬检：R̂ < 1.01、Bulk/Tail ESS > 1000、Trace Plot 与 PPC 后验预测检验（第 28 章）' });
    mainFigs.push({ id: 'm_bayes', text: 'Main Figure：贝叶斯三先验（怀疑/中立/乐观）后验山脊对比图 + 获益概率 P(OR<1) & P(MCID)' });
  }
  if (state.methods.includes('multicenter')) {
    sens.push({ id: 'sn_mc', text: '多中心/年代稳健性：加入医院随机截距（Frailty / GLMM）或聚类稳健标准误 + 校正入院年份' });
  }

  return { tests, mainFigs, suppFigs, sens };
}

export function exportSuiteMarkdown(state, suite) {
  const sec = (title, items) =>
    `## ${title}\n` +
    items.map(it => `- [${state.checked[it.id] ? 'x' : ' '}] ${it.text}`).join('\n') +
    '\n';
  return (
    `# 我的 RWS 论文统计检验、图表与敏感性分析配齐清单\n\n` +
    sec('一、必做前置假设与配套诊断检验', suite.tests) + '\n' +
    sec('二、正文主图与主表清单 (Main Text)', suite.mainFigs) + '\n' +
    sec('三、补充材料附图与附表清单 (Supplementary Materials)', suite.suppFigs) + '\n' +
    sec('四、推荐敏感性与稳健性检验组合拳', suite.sens)
  );
}
