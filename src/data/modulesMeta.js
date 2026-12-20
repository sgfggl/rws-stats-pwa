// V3 9 大模块元数据（共 40 章）、双临床案例故事线与真实世界临床统计八大铁律
export const MODULES_META = [
  {
    id: 'm1',
    num: '模块一',
    title: '统计学底层直觉与概率分布基石',
    level: '零基础第一课',
    chapters: ['ch1', 'ch2', 'ch3', 'ch4'],
    summary: '从零建立医学统计世界观：总体与样本、正态与 Z 分布、SD vs SE、中心极限定理与 t 分布、95% CI、假设检验 H₀/H₁、两类错误与 MCID。'
  },
  {
    id: 'm2',
    num: '模块二',
    title: '经典假设检验全解：参数、非参数与分类',
    level: '基础必修',
    chapters: ['ch5', 'ch6', 'ch7', 'ch8', 'ch9'],
    summary: '逐一讲透 t 检验（配对/Welch）、方差分析 ANOVA/ANCOVA 与事后比较、非参数秩和检验全家族、卡方/Fisher/McNemar/趋势卡方、相关与 Bland-Altman/ICC/Kappa 一致性。'
  },
  {
    id: 'm3',
    num: '模块三',
    title: '回归模型大家族与基础生存分析',
    level: '核心基石',
    chapters: ['ch10', 'ch11', 'ch12', 'ch13', 'ch14', 'ch15'],
    summary: '打通回归选型全景：线性回归、二分类 Logistic/修正泊松/Firth、有序与无序多分类 Logistic、计数/负二项/ZINB、KM 乘积极限手算推演与 Log-rank、Cox/PH/RMST/Win Ratio。'
  },
  {
    id: 'm4',
    num: '模块四',
    title: 'RWS 立项设计、样本量与数据预处理',
    level: '科研起步',
    chapters: ['ch16', 'ch17', 'ch18'],
    summary: 'PICOS/SAP 预注册与 MIMIC/NHANES/UKB 公共库避坑、全场景样本量估算与 MDE（含 6 场景交互计算器）、R tidyverse 清洗、MICE 多重插补与顶刊 Table 1。'
  },
  {
    id: 'm5',
    num: '模块五',
    title: '真实世界混杂控制与现代因果推断',
    level: 'RWS 核心壁垒',
    chapters: ['ch19', 'ch20', 'ch21', 'ch22', 'ch23', 'ch24'],
    summary: '偏倚与 DAG/Δβ 筛变量、PSM 与 Love Plot、IPTW/重叠加权 OW/双重稳健、目标试验模拟 TTE 与不死时间偏倚、时依混杂 MSM/G-formula、工具变量 IV/DID/ITS。'
  },
  {
    id: 'm6',
    num: '模块六',
    title: '机制拆解与效应异质性：交互与中介',
    level: '机制深化',
    chapters: ['ch25', 'ch26'],
    summary: '规范亚组森林图 P for interaction、相乘与相加交互（RERI/AP/SI 及连续交互曲面）与反事实因果中介效应四向分解及 ρ 敏感性分析。'
  },
  {
    id: 'm7',
    num: '模块七',
    title: '复杂临床场景与纵向动态建模',
    level: '临床高阶利器',
    chapters: ['ch27', 'ch28', 'ch29', 'ch30', 'ch31'],
    summary: '竞争风险（sHR+csHR）/年龄时间轴/最优切点/预期寿命与等时替代、RCS/GAM 非线性拐点、LMM/GEE 纵向分析、GBTM/LPA 轨迹分型与 JMbayes2 动态联合预测。'
  },
  {
    id: 'm8',
    num: '模块八',
    title: '临床预测模型与可解释机器学习',
    level: 'TRIPOD+AI',
    chapters: ['ch32', 'ch33', 'ch34'],
    summary: 'Riley 四准则样本量、LASSO 与 SMOTE 校准崩盘避坑、tidymodels 多算法与随机生存森林、四维评价（ROC/校准/DCA/NRI）、SHAP 四联图与列线图/Shiny 落地。'
  },
  {
    id: 'm9',
    num: '模块九',
    title: '贝叶斯统计、稳健性武器库与发文总览',
    level: '顶刊通关',
    chapters: ['ch35', 'ch36', 'ch37', 'ch38', 'ch39', 'ch40'],
    summary: '贝叶斯临床统计与三先验山脊图、多中心医院聚类（GLMM/Frailty/MOR）、8 维敏感性武器库与 E-value、四大论文配图蓝图、15 类图表解剖总表与英文模板。'
  }
];

export const STORYLINES = {
  primary: {
    name: '主线案例 · ICU 脓毒症合并 AKI 急危重症队列',
    dataset: 'sepsis_aki (N = 4,800 · 12家中心ICU · 对标 MIMIC-IV 结构)',
    summary: '贯穿全部 40 章的统一临床数据集：从第 1 章血乳酸偏态分布、t 检验/方差分析/卡方/秩和检验、KM 8 例手算推演，一路进阶至多因素回归、PSM/IPTW/TTE/MSM、竞争风险、RCS、LMM/GBTM、JMbayes2 动态联合预测、ML+SHAP 与贝叶斯三先验。',
    keyVars: ['treat_early (早期干预)', 'lac_peak (血乳酸)', 'fluid_bal24 (液体平衡)', 'aki_stage (AKI 1/2/3期)', 'sofa_d1~d7 (7天SOFA)', 'il6_drop_d3 (第3天IL-6降幅)', 'mort_28d / time_28d', 'extub_status (拔管/死亡竞争)', 'icu_center (12中心)']
  },
  secondary: {
    name: '辅线案例 · 慢病代谢综合征 10 年长期随访队列',
    dataset: 'cardio_cohort (N = 18,500 · 对标 NHANES / UK Biobank 结构)',
    summary: '社区代谢异常人群 10 年心血管事件与死亡队列：专门承载 NHANES 复杂多阶段抽样加权、以实际年龄（Attained Age）为时间轴的 Time-scale Cox、运动/久坐等时替代（ISM）与预期寿命损失（YLL）及指南更新 DID/ITS 评估。',
    keyVars: ['wt_mec / strata / psu (抽样权重)', 'age_entry / age_exit (年龄轴)', 'mvpa_min / sed_min (等时替代)', 'mace_event / time_yr', 'policy_era (政策前后)']
  }
};

export const EIGHT_GOLDEN_RULES = [
  { num: '01', title: '分布与类型决定检验入口', desc: '先看连续/分类/等级/生存与正态/偏态，再选 t/ANOVA/秩和/卡方或回归，绝不盲目套 t 检验。' },
  { num: '02', title: '问题先于模型（PICOS + Time Zero）', desc: '先定零时刻、暴露窗与对照，再跑分析；设计犯不死时间偏倚，再高阶的模型也救不回来。' },
  { num: '03', title: '因果靠 DAG，预测靠验证', desc: '病因研究绝不用单因素 P<0.05 盲筛变量；预测研究绝不泄露未来信息，且慎用 SMOTE。' },
  { num: '04', title: '看清结局发生率与竞争事件', desc: '二分类结局 >10% 用修正泊松求 RR；非致死结局伴高死亡必做竞争风险 sHR + csHR 双报告。' },
  { num: '05', title: '模型必配前置诊断检验', desc: '线性看残差与 VIF，Cox 必查 Schoenfeld PH，有序 Logistic 查 Brant，PSM/IPTW 查 |SMD|<0.10。' },
  { num: '06', title: '效应量 + 95% CI 永远优先于 P 值', desc: '结合临床最小重要差异（MCID）解读，亚组异质性只认 P for interaction，协同必补相加交互 RERI。' },
  { num: '07', title: '拒绝只放一张孤立主表/主图', desc: '正文放递进模型与核心效应图，附件配齐诊断图、缺失分析、Love Plot 与敏感性汇总表。' },
  { num: '08', title: '主分析定方向，敏感性分析定生死', desc: '至少组合 4–6 维稳健性检验（完整病例、多模型/加权、Landmark、E-value）封死审稿退路。' }
];
