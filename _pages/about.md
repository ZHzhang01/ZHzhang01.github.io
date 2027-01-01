---
permalink: /
title: "<span class='homepage-title'><img src='/images/实验室logo.png' class='homepage-title-logo' alt='CAUSAL Lab logo'><span>CAUSAL Lab | Zhiheng Zhang（张智恒）| SSDS, SUFE</span></span>"
author_profile: true
classes: wide
home_language_switcher: true
redirect_from:
  - /about/
  - /about.html
---

<style>
.page__content a,
.page__content a:visited,
.page__content a:hover,
.page__content a:focus {
  color: #0b3d91;
}

html[data-theme="dark"] .page__content a,
html[data-theme="dark"] .page__content a:visited,
html[data-theme="dark"] .page__content a:hover,
html[data-theme="dark"] .page__content a:focus {
  color: #79b8ff;
}

.homepage-title {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 100%;
  line-height: 1.25;
  white-space: normal;
}

.homepage-title > span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.homepage-title-logo {
  width: auto;
  height: 58px;
  flex: 0 0 auto;
  border-radius: 0;
  object-fit: contain;
}

.page__header--with-language-switcher {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-bottom: 1.5rem;
}

.page__header--with-language-switcher .page__title {
  min-width: 0;
  margin: 0;
}

.home-language-switcher {
  z-index: 10;
  display: flex;
  justify-content: flex-end;
  margin: 0;
  pointer-events: none;
}

.home-language-switcher__inner {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem;
  border: 1px solid var(--global-border-color);
  border-radius: 999px;
  background: var(--global-bg-color);
  box-shadow: 0 5px 18px rgba(15, 23, 42, 0.1);
  pointer-events: auto;
}

.home-language-switcher__label {
  padding: 0 0.55rem 0 0.7rem;
  color: var(--global-text-color-light);
  font-size: 0.72em;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.home-language-switcher button {
  min-width: 4.7rem;
  margin: 0;
  padding: 0.42rem 0.78rem;
  border: 0;
  border-radius: 999px;
  color: var(--global-text-color);
  background: transparent;
  font: inherit;
  font-size: 0.78em;
  font-weight: 650;
  line-height: 1.2;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
}

.home-language-switcher button:hover {
  background: var(--global-border-color);
}

.home-language-switcher button[aria-pressed="true"] {
  color: #fff;
  background: #0b3d91;
  box-shadow: 0 2px 7px rgba(11, 61, 145, 0.28);
}

.home-language-switcher button:focus-visible {
  outline: 3px solid rgba(11, 61, 145, 0.3);
  outline-offset: 2px;
}

html[data-theme="dark"] .home-language-switcher__inner {
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.28);
}

html[data-theme="dark"] .home-language-switcher button[aria-pressed="true"] {
  color: #10233f;
  background: #8fc4ff;
}

.home-language-panel {
  display: none;
  animation: home-language-fade 180ms ease-out;
}

html:not([data-home-lang]) .home-language-panel[data-lang="zh"],
html[data-home-lang="zh"] .home-language-panel[data-lang="zh"],
html[data-home-lang="en"] .home-language-panel[data-lang="en"] {
  display: block;
}

.home-language-panel > :first-child {
  margin-top: 0;
}

.news-card {
  margin: 1.4rem 0 1.75rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--global-border-color);
  border-left: 4px solid #0b3d91;
  border-radius: 10px;
  background: #f7faff;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.news-card h3 {
  margin: 0 0 0.8rem;
  color: #0b3d91;
  font-weight: 700;
}

.news-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.news-list.is-scrollable {
  direction: rtl;
  overflow-x: hidden;
  overflow-y: scroll;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: #8b9bb2 transparent;
}

.news-list.is-scrollable::-webkit-scrollbar {
  width: 8px;
}

.news-list.is-scrollable::-webkit-scrollbar-thumb {
  background: #8b9bb2;
  border: 2px solid transparent;
  border-radius: 8px;
  background-clip: padding-box;
}

.news-list.is-scrollable:focus-visible {
  outline: 2px solid #0b3d91;
  outline-offset: 4px;
}

.news-list li {
  direction: ltr;
  display: grid;
  grid-template-columns: 5.2rem minmax(0, 1fr);
  gap: 0.75rem;
  align-items: start;
}

.news-list li + li {
  margin-top: 0.7rem;
  padding-top: 0.7rem;
  border-top: 1px solid var(--global-border-color);
}

.news-list time {
  color: var(--global-text-color-light);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}

.achievements-card {
  margin: 1.4rem 0 1.75rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--global-border-color);
  border-left: 4px solid #8b0000;
  border-radius: 10px;
  background: #fffafa;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.achievements-card > h3 {
  margin: 0 0 0.85rem;
  color: #8b0000;
  font-weight: 700;
}

.achievement-list {
  display: grid;
  gap: 0;
}

.achievement-item {
  padding: 0.8rem 0;
}

.achievement-item:first-child {
  padding-top: 0;
}

.achievement-item:last-child {
  padding-bottom: 0;
}

.achievement-item + .achievement-item {
  border-top: 1px solid var(--global-border-color);
}

.achievement-item h4 {
  margin: 0;
  color: var(--global-text-color);
  font-size: 1em;
  font-weight: 700;
  line-height: 1.45;
}

.page__content .achievement-item h4 a,
.page__content .achievement-item h4 a:visited,
.page__content .achievement-item h4 a:hover,
.page__content .achievement-item h4 a:focus {
  color: #8b0000;
  text-decoration: none;
}

.page__content .achievement-item h4 a:hover,
.page__content .achievement-item h4 a:focus {
  text-decoration: underline;
}

.achievement-item ul {
  margin: 0.45rem 0 0;
  padding-left: 1.2rem;
}

.achievement-item li {
  line-height: 1.55;
}

.recruitment-card {
  margin: 1.4rem 0 1.75rem;
  padding: 1.15rem 1.25rem;
  border: 1px solid var(--global-border-color);
  border-left: 4px solid #b42318;
  border-radius: 10px;
  background: #f8fafc;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
}

.recruitment-card h3 {
  margin: 0 0 0.8rem;
  color: #a31515;
  font-weight: 700;
}

.recruitment-card > :last-child {
  margin-bottom: 0;
}

html[data-theme="dark"] .recruitment-card {
  background: rgba(255, 255, 255, 0.055);
}

html[data-theme="dark"] .news-card {
  background: rgba(121, 184, 255, 0.07);
}

html[data-theme="dark"] .news-card h3 {
  color: #79b8ff;
}

html[data-theme="dark"] .achievements-card {
  background: rgba(255, 138, 128, 0.055);
}

html[data-theme="dark"] .achievements-card > h3,
html[data-theme="dark"] .page__content .achievement-item h4 a,
html[data-theme="dark"] .page__content .achievement-item h4 a:visited,
html[data-theme="dark"] .page__content .achievement-item h4 a:hover,
html[data-theme="dark"] .page__content .achievement-item h4 a:focus {
  color: #ff8a80;
}

html[data-theme="dark"] .recruitment-card h3 {
  color: #ff9b96;
}

.previous-research-overview {
  line-height: 1.75;
  text-align: justify;
}

.page__content a.publication-citation,
.page__content a.publication-citation:visited,
.page__content a.publication-citation:hover,
.page__content a.publication-citation:focus,
html[data-theme="dark"] .page__content a.publication-citation,
html[data-theme="dark"] .page__content a.publication-citation:visited,
html[data-theme="dark"] .page__content a.publication-citation:hover,
html[data-theme="dark"] .page__content a.publication-citation:focus {
  color: #8b0000;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.page__content a.publication-citation:hover,
.page__content a.publication-citation:focus {
  text-decoration: underline;
}

.home-language-panel h2 {
  margin-top: 2.15rem;
}

.home-language-panel li + li {
  margin-top: 0.42rem;
}

.home-language-panel img {
  border-radius: 8px;
}

@keyframes home-language-fade {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .home-language-panel {
    animation: none;
  }

  .home-language-switcher button {
    transition: none;
  }
}

@media (max-width: 1350px) {
  .home-language-switcher__label {
    display: none;
  }
}

@media (max-width: 900px) {
  .page__header--with-language-switcher {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }

  .home-language-switcher {
    justify-self: end;
  }
}

@media (max-width: 600px) {
  .homepage-title {
    gap: 9px;
    font-size: 0.88em;
  }

  .homepage-title-logo {
    height: 46px;
  }

  .home-language-switcher button {
    min-width: 4.2rem;
  }

  .news-card,
  .achievements-card,
  .recruitment-card {
    padding: 1rem;
  }

  .news-list li {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
.page__content a.publication-citation--journal,.page__content a.publication-citation--journal:visited,.page__content a.publication-citation--journal:hover,.page__content a.publication-citation--journal:focus { color: #8b0000; }.page__content a.publication-citation--conference,.page__content a.publication-citation--conference:visited,.page__content a.publication-citation--conference:hover,.page__content a.publication-citation--conference:focus { color: #0b4da2; }.page__content a.publication-citation--preprint,.page__content a.publication-citation--preprint:visited,.page__content a.publication-citation--preprint:hover,.page__content a.publication-citation--preprint:focus { color: #111111; }html[data-theme="dark"] .page__content a.publication-citation--journal,html[data-theme="dark"] .page__content a.publication-citation--journal:visited,html[data-theme="dark"] .page__content a.publication-citation--journal:hover,html[data-theme="dark"] .page__content a.publication-citation--journal:focus { color: #ff8a80; }html[data-theme="dark"] .page__content a.publication-citation--conference,html[data-theme="dark"] .page__content a.publication-citation--conference:visited,html[data-theme="dark"] .page__content a.publication-citation--conference:hover,html[data-theme="dark"] .page__content a.publication-citation--conference:focus { color: #79b8ff; }html[data-theme="dark"] .page__content a.publication-citation--preprint,html[data-theme="dark"] .page__content a.publication-citation--preprint:visited,html[data-theme="dark"] .page__content a.publication-citation--preprint:hover,html[data-theme="dark"] .page__content a.publication-citation--preprint:focus { color: #f0f0f0; }</style>

<script>
(function () {
  var savedLanguage = null;
  try {
    savedLanguage = window.localStorage.getItem("causal-lab-language");
  } catch (error) {
    savedLanguage = null;
  }

  var preferredLanguage = savedLanguage === "zh" || savedLanguage === "en"
    ? savedLanguage
    : ((window.navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en");

  document.documentElement.setAttribute("data-home-lang", preferredLanguage);
  document.documentElement.lang = preferredLanguage === "zh" ? "zh-CN" : "en";
}());
</script>

<section class="home-language-panel" data-lang="zh" lang="zh-CN" markdown="1">

欢迎访问张智恒的主页！本实验室名为 **CAUSAL**（**C**ausal **A**nalysis for **U**nderlying **S**tructures **A**nd **L**earning），致力于在弱假设和复杂环境下发展高效、通用、自动化的因果推断方法，聚焦潜在结构的刻画，并将其与现代学习算法和决策系统相融合。[请查看 CAUSAL 实验室因果推断入门指南](https://github.com/ZHzhang01/ZHzhang01.github.io/blob/master/CAUSAL_Lab_Onboarding_Guide(3).pdf)。

张智恒（英文姓名读音近似 “Zhee-hung Jahng”）自 2025 年 8 月起任[上海财经大学](https://www.sufe.edu.cn/)[统计与数据科学学院](https://ssds.sufe.edu.cn/)常任轨助理教授、博士生导师，同时兼职隶属于[上海财经大学大数据研究院](https://ibdr.sufe.edu.cn/)。此前，他于[清华大学交叉信息研究院](https://iiis.tsinghua.edu.cn/)（IIIS）获得博士学位，博士生导师为[王禹皓](https://yuhaow.github.io/)教授。他曾担任人工智能领域顶会领域主席，现任中国人工智能学会（CAAI）因果与不确定性人工智能专委会委员、2027 年泛太平洋因果推断大会（Pacific Causal Inference Conference，PCIC）委员，并担任 *Entropy*（中科院 1 区）特刊“**Recent Advances in Causal Machine Learning and Large Language Models**”的客座编辑（Guest Editor）。在科研项目方面，他担任 2025 年度 [CCF—滴滴盖亚联合科研基金项目](https://outreach.didichuxing.com/app-outreach/CRFYS)“统一的多处理长期价值（LTV）因果模型”联合负责人。

他正在招收[博士生、硕士生和科研实习生](https://mp.weixin.qq.com/s/XkFc2gSXFDegj9HVEHGPaQ)。 请申请者完成[开源项目研究申请考核](/open-source-project-questionnaire/)或者[理论/方法研究申请考核](https://causal-lab-application.pelusojoule28475.chatgpt.site/)；入组成员请阅读[实验室规范与培养要求](/lab-guidelines/)。也可发送邮件至 zhangzhiheng@mail.shufe.edu.cn。此外，欢迎对因果推断感兴趣的老师和同学参加实验室的论文讨论会；可通过[微信公众号 CAUSAL-lab-SSDS-SUFE](https://raw.githubusercontent.com/ZHzhang01/ZHzhang01.github.io/master/images/reading_group_link.jpg)加入。

<div class="news-card" markdown="1">

### 📰 News

<ul class="news-list">
  <li><time datetime="2027-01">2027.01</time><span>我组织了统计社区首个基础模型专题会议——<strong>首届统计基础模型会议</strong>（2027 年 1 月 23–24 日，上海财经大学统计与数据科学学院）。<a href="/files/First_Conference_on_Statistical_Foundation_Models_Poster.pdf" target="_blank" rel="noopener noreferrer">参考海报</a>。</span></li>
  <li><time datetime="2026-12">2026.12</time><span>恭喜研究生王子妍与杜玉玺获得研究生国家奖学金（全院硕士共9名）！恭喜卢欣芸和梁婉婷获评本科优秀毕业论文（全院共5名）！恭喜本科生王琛尧负责、由我指导的国家级大学生创新创业训练计划项目获评优秀结项（前10%）！</span></li>
  <li><time datetime="2026-11">2026.11</time><span>我们实验室联合多家合作团队发布了首个面向统计研究全流程的统计基模能力基准测试 <a href="https://mp.weixin.qq.com/s/TmYHb77PBA3XiPg9eqQSCA">StatArena</a>，系统评估基础模型在估计、不确定性量化、因果推断、实验设计与统计决策等任务中的统计智能与可靠性。</span></li>
  <li><time datetime="2026-11">2026.11</time><span>我们与 Xiaojie Mao、Nathan Kallus 以及 Masatoshi Uehara 的工作 <strong>A Minimax Learning Approach for Causal Inference Under Unmeasured Confounding with Negative Controls 被 JMLR 接收</strong>。</span></li>
  <li><time datetime="2026-11">2026.11</time><span>我将于香港城市大学共同组织第 8 届分布式人工智能国际会议（<a href="https://adai.ai/dai/2026/">The 8th International Conference on Distributed Artificial Intelligence，DAI 2026</a>）的研讨会“Adaptive Decision Making: Foundations, Algorithms, and Agentic Systems”。如感兴趣，欢迎与我联系。</span></li>
  <li><time datetime="2026-10">2026.10</time><span>感谢邀请我担任 <em>Entropy</em>（中科院 1 区）特刊“<strong>Recent Advances in Causal Machine Learning and Large Language Models</strong>”的客座编辑（Guest Editor）。</span></li>
  <li><time datetime="2026-09">2026.09</time><span>在上财的第一年（2025.08-2026.09），我们实验室中稿 COLT × 1、JASA × 1、ICML × 9、NeurIPS × 5、KDD × 1、IJOO × 1。具体 <a href="https://mp.weixin.qq.com/s/KVYQe3di2OKcBuH4EhSRBw">COLT</a>、<a href="https://mp.weixin.qq.com/s/NT_2Pu9lHX7fogMDtmzEeg">ICML</a> 研究内容可以参考院系推送。</span></li>
</ul>

</div>

{% include selected-achievements.html lang="zh" %}

<div class="recruitment-card" markdown="1">

### 📢 招生信息

我正在招收若干**博士生和硕士生**，同时**长期招收科研实习生（支持远程线上实习）**。

**我对博士生的基本期望是：**

1. 具备良好的品德与沟通能力，内驱力强，作风扎实，热爱科研探索。鼓励自主探索感兴趣的方向：在我的能力范围内，我会尽力指导；超出我能力范围的方向，我会协助建立合作；
2. 至少具备以下两项能力之一：扎实的数学基础（尤其是概率统计，专业不限）；出色的编程能力；
3. 有志于未来从事科研工作。

**我对硕士生的基本期望是：**

1. 具备良好的品德与沟通能力，作风扎实；
2. 对于有志于学界的学生，我会与博士生共同指导其开展科研，并支持其继续深造；对于有志于业界的学生，我希望其主动求职目标是**算法科研**岗位，并会根据适配度推荐其前往相关方向的前沿研究部门实习。此外，每位硕士生至少应在读期间与我完成一项由自己主导的科研课题，并以此作为毕业论文。

如有兴趣，欢迎随时与我联系。计划申请博士者请至少提前半年联系；计划申请硕士者请至少提前两个月联系。我们将通过前期合作判断彼此是否合适。

</div>

## 先前研究综述

<div class="previous-research-overview" markdown="1">

我的研究围绕因果推断、实验设计与统计决策展开。我从推荐系统中的混杂变量测量误差 <a class="publication-citation publication-citation--conference" href="/publications/#c-17">[C,23(SIGIR2023)]</a> 出发，研究如何利用边缘分布 <a class="publication-citation publication-citation--conference" href="/publications/#c-15">[C,21(ICML2024)]</a>、代理变量 <a class="publication-citation publication-citation--conference" href="/publications/#c-16">[C,22(UAI2024)]</a>、<a class="publication-citation publication-citation--journal" href="/publications/#j-1">[J,1(IJOO2026)]</a> 和负控变量 <a class="publication-citation publication-citation--journal" href="/publications/#j-3">[J,3(JMLR2026)]</a> 推断因果效应，并用最优传输刻画高维情形下的识别界 <a class="publication-citation publication-citation--conference" href="/publications/#c-7">[C,13(ICML2026)]</a>。当个体之间存在干扰时，我研究网络实验能够识别哪些因果效应 <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-network-pi">[C,3(ICLR2027)]</a> 和策略价值 <a class="publication-citation publication-citation--conference" href="/publications/#c-6">[C,12(ICML2026)]</a>，如何利用辅助变量提高估计精度 <a class="publication-citation publication-citation--journal" href="/publications/#j-2">[J,2(JASA2026)]</a>，以及如何选择干预对象以扩大影响力 <a class="publication-citation publication-citation--conference" href="/publications/#c-13">[C,19(NeurIPS2025)]</a>。在实验预算有限时，我研究如何主动选择样本 <a class="publication-citation publication-citation--conference" href="/publications/#c-14">[C,20(ICML2025)]</a>、利用观测数据分配随机试验机会 <a class="publication-citation publication-citation--conference" href="/publications/#c-5">[C,11(ICML2026)]</a>，以及如何在在线网络实验中兼顾估计精度与累积收益 <a class="publication-citation publication-citation--conference" href="/publications/#c-11">[C,17(NeurIPS2025)]</a>、<a class="publication-citation publication-citation--conference" href="/publications/#c-12">[C,18(NeurIPS2025)]</a>，并利用双重稳健的稳态估计在线优化网络系统配置 <a class="publication-citation publication-citation--conference" href="/publications/#c-neurips-occ">[C,6(NeurIPS2026)]</a>。面对多种或组合处置，我用因果表示学习 <a class="publication-citation publication-citation--conference" href="/publications/#c-2">[C,8(ICML2026)]</a>、矩阵补全 <a class="publication-citation publication-citation--conference" href="/publications/#c-3">[C,9(ICML2026)]</a> 和正交提升学习 <a class="publication-citation publication-citation--conference" href="/publications/#c-neurips-oul">[C,5(NeurIPS2026)]</a> 估计处置效应，并研究何时可以跨处置共享信息 <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-tsgs">[C,2(ICLR2027)]</a>、如何在缺乏重叠时融合数据 <a class="publication-citation publication-citation--conference" href="/publications/#c-4">[C,10(ICML2026)]</a>。在决策问题中，我关注何时应当暂缓判断个体是否会从干预中获益 <a class="publication-citation publication-citation--conference" href="/publications/#c-9">[C,15(ICML2026)]</a>、如何针对分布型结果学习策略 <a class="publication-citation publication-citation--conference" href="/publications/#c-1">[C,7(COLT2026)]</a>，以及人的策略性反应何时能改善决策 <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-incentives">[C,4(ICLR2027)]</a>。我也参与了多模态大模型的持续遗忘评测 <a class="publication-citation publication-citation--conference" href="/publications/#c-8">[C,14(ICML2026)]</a> 和空间与单细胞转录组轨迹分析的多智能体系统研究 <a class="publication-citation publication-citation--conference" href="/publications/#c-10">[C,16(KDD2026)]</a>。

我现在在做统计基础模型 <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-fsp">[C,1(ICLR2027)]</a>。

{% comment %}Keep both language versions in sync. Use one paragraph for prior work and one sentence with citations for current work. Cite only accepted or published papers.{% endcomment %}

</div>

## 当前研究路线

**为理解并构建因果学习系统的核心理论结构，实验室的长期目标可概括为以下三个基础问题：**

1. **观测性研究：** 如何系统刻画“模型假设—观测数据—可识别边界”之间的传导机制，从而揭示不同因果假设对可识别性的根本影响？
2. **实验设计与推断：** 如何定量刻画并评估“应用场景属性—实验设计与算法结构—统计效率”之间的性能极限，并据此开发具有最优（或近似最优）性质的设计与推断框架？
3. **离线与在线学习及决策：** 如何从数学结构上统一机器学习、经济与管理、统计推断等领域的优化目标，并揭示它们之间的基本兼容性与最优可达边界？

**为回答上述问题，实验室的总体研究路线遵循从理论到方法、再从方法到实践的逐层递进结构：**

1. 从基础假设的违背出发，构建包容性更强的因果推断框架，例如研究无混杂性（unconfoundedness）、重叠性（overlap）和稳定单元处理值假设（SUTVA）遭到违背的情形；
2. 将这些基础结构与现代统计和机器学习方法相融合，发展更高效、更稳定、更具可扩展性的识别与估计技术，例如最优传输、代理变量与负控方法、共形预测、极小极大优化和在线学习等；
3. 进一步将相关理论与方法扩展到具有现实约束的任务设定，例如复杂的输入或输出结构、小样本学习，以及动态或部分观测的网络结构；
4. 最终形成能够有效辐射现实场景的因果推断体系，服务于社交网络分析、博弈论环境和基于优化的决策，并应用于推荐系统、派单机制、市场干预策略和大模型行为建模。

在这一递进路线中，第 1 步关注输入层面更宽松的结构假设；第 2 步聚焦算法层面精准且高效的识别—估计机制；第 3—4 步主要面向输出层面复杂且贴近现实的决策与推断任务。

主要从事人工智能基础理论、因果推断与统计基础模型研究，致力于将统计学的推断、实验设计与决策理论转化为下一代人工智能基础模型的核心能力。

**重点围绕三个方向开展研究：**

1. **科学评估：** 研究复杂环境下模型的可靠性、不确定性量化及统计性能极限，构建开放的基础模型评测与验证体系；
2. **统计基础模型：** 研究基于上下文学习的通用统计基础模型，覆盖筛选、预测、推断、决策等任务；
3. **垂类应用与科学发现：** 研究自动化实验设计、序贯决策及科学智能体的持续学习机制，推动人工智能从关联预测走向因果推理、主动实验与科学发现，并探索其在生命科学、智能推荐、经济金融等领域的交叉应用。

<img src="/images/Statistical_Foundation_Model_Radar.png" width="1558" height="878" style="max-width: 100%; height: auto;" alt="雷达图比较统计基础模型、经典数理统计、预测模型和通用模型在统计任务覆盖度、性能以及时间与词元效率上的表现">

他始终欢迎相关交流与合作。如有兴趣，可发送邮件或添加他的 [WeChat](https://raw.githubusercontent.com/ZHzhang01/ZHzhang01.github.io/master/images/wechat_617.png)。

## 代表性荣誉

2018 年全国大学生数学竞赛决赛（CMC）金牌（全国前 10 名）

## 学术服务

- **审稿人：** ICML、NeurIPS、ICLR、AISTATS、UAI、AAAI、ACM Transactions on Information Systems（TOIS）、IEEE Transactions on Mobile Computing（TMC）、IEEE Transactions on Pattern Analysis and Machine Intelligence（TPAMI）、Journal of Machine Learning Research（JMLR）、Journal of the Royal Statistical Society: Series B（JRSSB）、Journal of the American Statistical Association（JASA）、Electronic Journal of Statistics（EJS）、Journal of Computational and Graphical Statistics（JCGS）
- **客座编辑：** *Entropy*（中科院 1 区）特刊“**Recent Advances in Causal Machine Learning and Large Language Models**”
- **领域主席：** AAAI 2025，Artificial Intelligence with Causal Techniques（AICT）方向
- **分会场主席：** Causality and Machine Learning，Tsinghua Sanya International Mathematics Forum（TSIMF）2026
- **委员：** 中国人工智能学会（CAAI）因果与不确定性人工智能专委会
- **委员：** 2027 年泛太平洋因果推断大会（Pacific Causal Inference Conference，PCIC）
- **理事：** 中国现场统计研究会因果推断分会

</section>

<section class="home-language-panel" data-lang="en" lang="en" markdown="1">

Welcome to Zhiheng's homepage! The lab is named **CAUSAL** (**C**ausal **A**nalysis for **U**nderlying **S**tructures **A**nd **L**earning). We develop efficient, general-purpose, and automated methods for causal inference under weak assumptions and in complex environments, with an emphasis on characterizing underlying structures and integrating them with modern learning algorithms and decision-making systems. [Read the CAUSAL Lab Onboarding Guide to Causal Inference](https://github.com/ZHzhang01/ZHzhang01.github.io/blob/master/CAUSAL_Lab_Onboarding_Guide(3).pdf).

Since August 2025, Zhiheng Zhang (pronounced “Zhee-hung Jahng”) has been a tenure-track Assistant Professor and PhD supervisor at the [Shanghai University of Finance and Economics](https://www.sufe.edu.cn/), with his appointment in the [School of Statistics and Data Science](https://ssds.sufe.edu.cn/). He is also affiliated with the [Institute of Big Data Research](https://ibdr.sufe.edu.cn/). Previously, he received his PhD from the [Institute for Interdisciplinary Information Sciences](https://iiis.tsinghua.edu.cn/) (IIIS) at Tsinghua University, where he was advised by Professor [Yuhao Wang](https://yuhaow.github.io/). He is a member of the CAAI Technical Committee on Causality and Uncertainty in Artificial Intelligence and serves on the committee of the 2027 Pacific Causal Inference Conference (PCIC). He has served as an Area Chair for a top-tier artificial intelligence conference and is a Guest Editor for the *Entropy* (CAS Tier 1) Special Issue “**Recent Advances in Causal Machine Learning and Large Language Models**.” He is also a co-Principal Investigator of the 2025 [CCF–DiDi Gaia Collaborative Research Fund project](https://outreach.didichuxing.com/app-outreach/CRFYS), “A Unified Causal Model for Multi-Treatment Lifetime Value (LTV).”

He is recruiting [PhD students, master’s students, and research interns](https://mp.weixin.qq.com/s/XkFc2gSXFDegj9HVEHGPaQ). Applicants are requested to complete either the [Open-Source Project Research Application Assessment](/open-source-project-questionnaire/) or the [Theoretical/Methodological Research Application Assessment](https://causal-lab-application.pelusojoule28475.chatgpt.site/); new lab members should read the [Lab Guidelines and Training Requirements](/lab-guidelines/). Applications may also be sent by email to zhangzhiheng@mail.shufe.edu.cn. In addition, faculty members and students interested in causal inference are welcome to attend the lab’s paper discussion group; you can join via the [WeChat Official Account CAUSAL-lab-SSDS-SUFE](https://raw.githubusercontent.com/ZHzhang01/ZHzhang01.github.io/master/images/reading_group_link.jpg).

<div class="news-card" markdown="1">

### 📰 News

<ul class="news-list">
  <li><time datetime="2027-01">2027.01</time><span>I organized the <strong>First Conference on Statistical Foundation Models</strong>, the statistics community’s first focused conference on foundation models, at the School of Statistics and Data Science, Shanghai University of Finance and Economics, on January 23–24, 2027. <a href="/files/First_Conference_on_Statistical_Foundation_Models_Poster.pdf" target="_blank" rel="noopener noreferrer">See the poster</a>.</span></li>
  <li><time datetime="2026-12">2026.12</time><span>Congratulations to graduate students Ziyan Wang and Yuxi Du on receiving the National Scholarship for Graduate Students (9 master’s-level recipients school-wide)! Congratulations to Xinyun Lu and Wanting Liang on receiving Outstanding Undergraduate Thesis honors (5 recipients school-wide)! Congratulations to undergraduate student Chenyao Wang: the national-level Undergraduate Innovation and Entrepreneurship Training Program project he led and I supervised was rated Excellent at completion (top 10%)!</span></li>
  <li><time datetime="2026-11">2026.11</time><span>Our lab and collaborating teams have launched <a href="https://mp.weixin.qq.com/s/TmYHb77PBA3XiPg9eqQSCA">StatArena</a>, the first benchmark spanning the full statistical research pipeline, which evaluates the statistical intelligence and reliability of foundation models across estimation, uncertainty quantification, causal inference, experimental design, and statistical decision-making.</span></li>
  <li><time datetime="2026-11">2026.11</time><span>Our work with Xiaojie Mao, Nathan Kallus, and Masatoshi Uehara, <strong>A Minimax Learning Approach for Causal Inference Under Unmeasured Confounding with Negative Controls, has been accepted by JMLR</strong>.</span></li>
  <li><time datetime="2026-11">2026.11</time><span>I will co-organize “Adaptive Decision Making: Foundations, Algorithms, and Agentic Systems,” a workshop at <a href="https://adai.ai/dai/2026/">the 8th International Conference on Distributed Artificial Intelligence (DAI 2026)</a>, held at City University of Hong Kong. If you are interested, please feel free to contact me.</span></li>
  <li><time datetime="2026-10">2026.10</time><span>I am grateful for the invitation to serve as a Guest Editor for the <em>Entropy</em> Special Issue “<strong>Recent Advances in Causal Machine Learning and Large Language Models</strong>” (CAS Tier 1).</span></li>
  <li><time datetime="2026-09">2026.09</time><span>In our first year at SUFE (2025.08-2026.09), our lab had papers accepted at COLT × 1, JASA × 1, ICML × 9, NeurIPS × 5, KDD × 1, and IJOO × 1. For details of our <a href="https://mp.weixin.qq.com/s/KVYQe3di2OKcBuH4EhSRBw">COLT</a> and <a href="https://mp.weixin.qq.com/s/NT_2Pu9lHX7fogMDtmzEeg">ICML</a> research, see the school’s feature articles.</span></li>
</ul>

</div>

{% include selected-achievements.html lang="en" %}

<div class="recruitment-card" markdown="1">

### 📢 Recruitment

I am recruiting several **PhD and master's students** and also welcome **research interns on an ongoing basis (remote internships are available)**.

**What I expect from PhD students:**

1. Integrity, strong communication skills, self-motivation, diligence, and a genuine enthusiasm for research. Students are encouraged to explore topics that interest them independently: I will provide the best guidance I can within my areas of expertise and help establish collaborations when a topic extends beyond them;
2. At least one of the following: a solid mathematical foundation, particularly in probability and statistics, regardless of undergraduate major; or excellent programming skills;
3. An aspiration to pursue a research career.

**What I expect from master's students:**

1. Integrity, strong communication skills, and diligence;
2. For students planning an academic career, I will mentor their research jointly with PhD students and support their pursuit of further study. For students planning an industry career, I expect them to target **research-oriented algorithm roles** proactively and, when there is a good fit, will recommend them for internships in leading research groups in relevant areas. In addition, each master's student should complete at least one self-directed research project with me during the degree and develop it into their thesis.

If you are interested, please feel free to contact me. Prospective PhD applicants should reach out at least six months in advance, and prospective master's applicants at least two months in advance. We will use preliminary collaboration to determine whether we are a good mutual fit.

</div>

## Previous Research Overview

<div class="previous-research-overview" markdown="1">

My research spans causal inference, experimental design, and statistical decision-making. Starting with measurement error in confounders in recommender systems <a class="publication-citation publication-citation--conference" href="/publications/#c-17">[C,23(SIGIR2023)]</a>, I studied how marginal distributions <a class="publication-citation publication-citation--conference" href="/publications/#c-15">[C,21(ICML2024)]</a>, proxies <a class="publication-citation publication-citation--conference" href="/publications/#c-16">[C,22(UAI2024)]</a>, <a class="publication-citation publication-citation--journal" href="/publications/#j-1">[J,1(IJOO2026)]</a>, and negative controls <a class="publication-citation publication-citation--journal" href="/publications/#j-3">[J,3(JMLR2026)]</a> inform causal inference. I used optimal transport to bound causal effects in high dimensions <a class="publication-citation publication-citation--conference" href="/publications/#c-7">[C,13(ICML2026)]</a>. When individuals influence one another, I studied which causal effects <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-network-pi">[C,3(ICLR2027)]</a> and policy values <a class="publication-citation publication-citation--conference" href="/publications/#c-6">[C,12(ICML2026)]</a> network experiments can identify, how auxiliary variables improve precision <a class="publication-citation publication-citation--journal" href="/publications/#j-2">[J,2(JASA2026)]</a>, and whom to target to maximize influence <a class="publication-citation publication-citation--conference" href="/publications/#c-13">[C,19(NeurIPS2025)]</a>. With limited experimental budgets, I studied how to select samples adaptively <a class="publication-citation publication-citation--conference" href="/publications/#c-14">[C,20(ICML2025)]</a>, use observational data to allocate randomized trials <a class="publication-citation publication-citation--conference" href="/publications/#c-5">[C,11(ICML2026)]</a>, balance estimation accuracy and cumulative rewards in online network experiments <a class="publication-citation publication-citation--conference" href="/publications/#c-11">[C,17(NeurIPS2025)]</a>, <a class="publication-citation publication-citation--conference" href="/publications/#c-12">[C,18(NeurIPS2025)]</a>, and use doubly robust estimates of steady-state outcomes to optimize network configurations <a class="publication-citation publication-citation--conference" href="/publications/#c-neurips-occ">[C,6(NeurIPS2026)]</a>. For multiple and combinatorial treatments, I used causal representation learning <a class="publication-citation publication-citation--conference" href="/publications/#c-2">[C,8(ICML2026)]</a>, matrix completion <a class="publication-citation publication-citation--conference" href="/publications/#c-3">[C,9(ICML2026)]</a>, and orthogonal uplift learning <a class="publication-citation publication-citation--conference" href="/publications/#c-neurips-oul">[C,5(NeurIPS2026)]</a> to estimate treatment effects. I also studied when to borrow information across treatments <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-tsgs">[C,2(ICLR2027)]</a> and how to combine data sources under structural non-overlap <a class="publication-citation publication-citation--conference" href="/publications/#c-4">[C,10(ICML2026)]</a>. My work on decision-making examines when to abstain from classifying treatment responders <a class="publication-citation publication-citation--conference" href="/publications/#c-9">[C,15(ICML2026)]</a>, how to learn policies for distributional outcomes <a class="publication-citation publication-citation--conference" href="/publications/#c-1">[C,7(COLT2026)]</a>, and when strategic responses improve decisions <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-incentives">[C,4(ICLR2027)]</a>. I also contributed to the evaluation of continual unlearning in multimodal models <a class="publication-citation publication-citation--conference" href="/publications/#c-8">[C,14(ICML2026)]</a> and to a multi-agent system for trajectory analysis in spatial and single-cell transcriptomics <a class="publication-citation publication-citation--conference" href="/publications/#c-10">[C,16(KDD2026)]</a>.

I am currently working on statistical foundation models <a class="publication-citation publication-citation--conference" href="/publications/#c-iclr-fsp">[C,1(ICLR2027)]</a>.

{% comment %}Keep both language versions in sync. Use one paragraph for prior work and one sentence with citations for current work. Cite only accepted or published papers.{% endcomment %}

</div>

## Current Research Roadmap

**To understand and develop the core theoretical structure of causal learning systems, the lab's long-term agenda centers on the following three foundational questions:**

1. **Observational studies:** How can we systematically characterize the mechanism linking model assumptions, observed data, and identification boundaries, thereby revealing the fundamental effects of different causal assumptions on identifiability?
2. **Experimental design and inference:** How can we quantitatively characterize and evaluate the performance limits arising from the interplay among application-setting attributes, experimental designs and algorithmic structures, and statistical efficiency, and on this basis develop design and inference frameworks with optimal or near-optimal properties?
3. **Offline and online learning and decision-making:** How can we mathematically unify the optimization objectives of machine learning, economics and management, and statistical inference, and reveal their fundamental compatibility and optimal attainable frontiers?

**To answer these questions, the lab follows a layered research trajectory that proceeds from theory to methodology and from methodology to practice:**

1. Begin with violations of foundational assumptions and construct more inclusive causal-inference frameworks—for example, by studying violations of unconfoundedness, overlap, and the stable unit treatment value assumption (SUTVA);
2. Integrate these foundational structures with modern statistical and machine-learning methods to develop more efficient, stable, and scalable techniques for identification and estimation, including optimal transport, proxy-variable and negative-control methods, conformal prediction, minimax optimization, and online learning;
3. Extend the resulting theory and methodology to tasks with realistic constraints, such as complex input or output structures, small-sample learning, and dynamic or partially observed network structures;
4. Ultimately establish a causal-inference framework that translates effectively into real-world settings, supporting social-network analysis, game-theoretic environments, and optimization-based decision-making, with applications to recommender systems, dispatch mechanisms, market interventions, and the behavioral modeling of large models.

In this progression, Step 1 focuses on more flexible structural assumptions at the input level; Step 2 develops precise and efficient identification–estimation mechanisms at the algorithmic level; and Steps 3–4 address complex, realistic decision and inference tasks at the output level.

My research focuses on the theoretical foundations of artificial intelligence, causal inference, and statistical foundation models, with the goal of making statistical inference, experimental design, and decision theory core capabilities of next-generation AI foundation models.

**I pursue three main research directions:**

1. **Scientific evaluation:** Model reliability, uncertainty quantification, and statistical performance limits in complex environments, together with an open evaluation and verification framework for foundation models;
2. **Statistical foundation models:** General-purpose statistical foundation models that use in-context learning for tasks such as screening, prediction, inference, and decision-making;
3. **Domain-specific applications and scientific discovery:** Automated experimental design, sequential decision-making, and continual learning for scientific agents, advancing AI from associational prediction toward causal reasoning, active experimentation, and scientific discovery, with interdisciplinary applications in the life sciences, intelligent recommender systems, economics, and finance.

<img src="/images/Statistical_Foundation_Model_Radar.png" width="1558" height="878" style="max-width: 100%; height: auto;" alt="Radar chart comparing statistical foundation models, classical mathematical statistics, predictive models and general-purpose models on statistical task coverage, performance, and time and token efficiency">

He always welcomes discussions and collaborations in related areas. If you are interested, please email him or add him on [WeChat](https://raw.githubusercontent.com/ZHzhang01/ZHzhang01.github.io/master/images/wechat_617.png).

## Selected Honors

Gold Medal, 2018 Chinese Undergraduate Mathematics Competition Final (CMC; Top 10 nationwide)

## Academic Service

- **Reviewer:** ICML, NeurIPS, ICLR, AISTATS, UAI, AAAI, ACM Transactions on Information Systems (TOIS), IEEE Transactions on Mobile Computing (TMC), IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), Journal of Machine Learning Research (JMLR), Journal of the Royal Statistical Society: Series B (JRSSB), Journal of the American Statistical Association (JASA), Electronic Journal of Statistics (EJS), and Journal of Computational and Graphical Statistics (JCGS)
- **Guest Editor:** *Entropy* (CAS Tier 1) Special Issue “**Recent Advances in Causal Machine Learning and Large Language Models**”
- **Area Chair:** AAAI 2025, Artificial Intelligence with Causal Techniques (AICT) track
- **Session Chair:** Causality and Machine Learning, Tsinghua Sanya International Mathematics Forum (TSIMF) 2026
- **Committee Member:** CAAI Technical Committee on Causality and Uncertainty in Artificial Intelligence
- **Committee Member:** 2027 Pacific Causal Inference Conference (PCIC)
- **Council Member:** Causal Inference Branch, Chinese Association for Applied Statistics (CAAS)

</section>

<script>
(function () {
  var labels = {
    zh: {
      title: "CAUSAL 实验室 | 张智恒 | 上海财经大学统计与数据科学学院",
      navigation: {
        "/publications/": "学术论文",
        "/teaching/": "教学",
        "/talks/": "学术报告",
        "/portfolio/": "实验室成员"
      },
      bio: "我是一名主要研究因果推断的交叉学科研究者。",
      location: "中国上海",
      employer: "上海财经大学",
      contact: "联系信息",
      email: "邮箱",
      follow: "关注：",
      feed: "订阅"
    },
    en: {
      title: "CAUSAL Lab | Zhiheng Zhang | SSDS, SUFE",
      navigation: {
        "/publications/": "Publications",
        "/teaching/": "Teaching",
        "/talks/": "Invited Talks",
        "/portfolio/": "Lab Members"
      },
      bio: "I am an interdisciplinary researcher primarily focusing on causal inference.",
      location: "Shanghai, China",
      employer: "Shanghai University of Finance and Economics",
      contact: "Contact",
      email: "Email",
      follow: "Follow:",
      feed: "Feed"
    }
  };

  function replaceTextAfterIcon(element, value) {
    if (!element) return;
    Array.prototype.slice.call(element.childNodes).forEach(function (node) {
      if (node.nodeType === 3) element.removeChild(node);
    });
    element.appendChild(document.createTextNode(value));
  }

  function updateSharedInterface(language) {
    var copy = labels[language];
    document.title = copy.title;

    document.querySelectorAll("#site-nav a[href]").forEach(function (link) {
      var path = null;
      try {
        path = new URL(link.href, window.location.href).pathname;
      } catch (error) {
        path = null;
      }
      if (path && copy.navigation[path]) link.textContent = copy.navigation[path];
    });

    var bio = document.querySelector(".author__bio");
    if (bio) bio.textContent = copy.bio;

    var authorDetails = document.querySelectorAll(".author__urls .author__desktop");
    if (authorDetails[0]) replaceTextAfterIcon(authorDetails[0], copy.location);
    if (authorDetails[1]) replaceTextAfterIcon(authorDetails[1], copy.employer);

    var contactButton = document.querySelector(".author__urls-wrapper > button");
    if (contactButton) contactButton.textContent = copy.contact;

    var emailLink = document.querySelector('.author__urls a[href^="mailto:"]');
    replaceTextAfterIcon(emailLink, copy.email);

    var followLabel = document.querySelector(".page__footer-follow strong");
    if (followLabel) followLabel.textContent = copy.follow;

    var feedLink = document.querySelector('.page__footer-follow a[href$="feed.xml"]');
    replaceTextAfterIcon(feedLink, copy.feed);

    var themeIcon = document.querySelector("#theme-icon");
    if (themeIcon) themeIcon.setAttribute("title", language === "zh" ? "切换主题" : "Toggle theme");

    var footerCopyright = document.querySelector(".page__footer-copyright");
    if (footerCopyright) {
      var footerText = footerCopyright.textContent || "";
      var dateMatch = footerText.match(/\d{4}-\d{2}-\d{2}/);
      var yearMatch = footerText.match(/©\s*(\d{4})/);
      var updatedDate = dateMatch ? dateMatch[0] : "";
      var copyrightYear = yearMatch ? yearMatch[1] : String(new Date().getFullYear());
      var jekyllLink = '<a href="http://jekyllrb.com" rel="nofollow">Jekyll</a>';
      var academicPagesLink = '<a href="https://github.com/academicpages/academicpages.github.io">AcademicPages</a>';
      var minimalMistakesLink = '<a href="https://mademistakes.com/work/minimal-mistakes-jekyll-theme/" rel="nofollow">Minimal Mistakes</a>';

      footerCopyright.innerHTML = language === "zh"
        ? "© " + copyrightYear + " Zhiheng Zhang（张智恒），由 " + jekyllLink + " 与 " + academicPagesLink + " 提供支持；AcademicPages 衍生自 " + minimalMistakesLink + "。<br>网站最后更新于 " + updatedDate
        : "© " + copyrightYear + " Zhiheng Zhang (张智恒), Powered by " + jekyllLink + " &amp; " + academicPagesLink + ", a fork of " + minimalMistakesLink + ".<br>Site last updated " + updatedDate;
    }
  }

  function updateNewsLists() {
    document.querySelectorAll(".news-list").forEach(function (list) {
      if (!list.getClientRects().length) return;
      var scrollable = list.children.length > 5;
      list.classList.toggle("is-scrollable", scrollable);
      if (scrollable) {
        var previousScroll = list.scrollTop;
        list.style.maxHeight = "none";
        var visibleHeight = Array.prototype.slice.call(list.children, 0, 5).reduce(function (height, item) {
          var spacing = window.getComputedStyle(item);
          return height + item.getBoundingClientRect().height + parseFloat(spacing.marginTop) + parseFloat(spacing.marginBottom);
        }, 0);
        list.style.maxHeight = Math.ceil(visibleHeight) + "px";
        list.scrollTop = previousScroll;
        list.setAttribute("tabindex", "0");
        list.setAttribute("aria-label", document.documentElement.lang === "zh-CN" ? "新闻，可上下滚动" : "News, scroll for more");
      } else {
        list.style.maxHeight = "";
        list.removeAttribute("tabindex");
        list.removeAttribute("aria-label");
      }
    });
  }

  function setLanguage(language, remember) {
    var nextLanguage = language === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-home-lang", nextLanguage);
    document.documentElement.lang = nextLanguage === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-set-home-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-home-lang") === nextLanguage ? "true" : "false");
    });

    updateSharedInterface(nextLanguage);
    window.requestAnimationFrame(updateNewsLists);

    if (remember) {
      try {
        window.localStorage.setItem("causal-lab-language", nextLanguage);
      } catch (error) {
        /* The switch still works when browser storage is unavailable. */
      }
    }
  }

  document.querySelectorAll("[data-set-home-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-set-home-lang"), true);
    });
  });

  window.addEventListener("resize", function () { window.requestAnimationFrame(updateNewsLists); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateNewsLists);

  setLanguage(document.documentElement.getAttribute("data-home-lang"), false);
}());
</script>

<script defer src="/assets/js/sfm-radar.js?v=a185cc6"></script>
