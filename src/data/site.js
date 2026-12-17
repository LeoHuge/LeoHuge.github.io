// 个人主页的全部内容都在这个文件里。
// 把姓名、单位、邮箱、履历、论文和链接换成你自己的即可。
// 照片：把图片放到 public/，然后把 portrait 改成 "/你的照片.jpg"。

export const profile = {
  monogram: "WX",
  name: { zh: "许文虎", en: "Wenhu Xu" },
  nameLatin: "Huxley Xu",
  role: { zh: "博士研究生 · 人口学", en: "PhD Student · Demography" },
  org: { zh: "北京大学人口研究所", en: "Institute of Population Research, Peking University" },
  post: {
    zh: "中国老年学和老年医学学会志愿与公益分会办公室主任",
    en: "Office Director, Volunteerism and Public Welfare Branch, China Association of Gerontology and Geriatrics",
  },
  field: { zh: "时间银行与互助照料 · 老龄健康 · 医疗负担", en: "Time banks and mutual-aid care · Later-life health · Medical burden" },
  city: "BEIJING, CN",
  email: "2401111475@stu.pku.edu.cn",
  scholar: "",
  orcid: "",
  github: "https://github.com/LeoHuge",
  site: "https://leohuge.github.io/",
  portrait: "/portrait.jpg",
  portraitMark: { zh: "许文虎", en: "Wenhu Xu" },
  vertical: "TIME · HEALTH · COST",
  concern: { zh: "博士研究生 · 人口学", en: "PhD student · Demography" },
  headline: {
    zh: ["照料需求", "时间、健康与费用"],
    en: ["Care needs", "Time, health, and cost"],
  },
  lede: {
    zh: "研究时间银行与互助照料、老龄健康和医疗负担。人口学背景，题目会碰到卫生经济和社会政策。",
    en: "Research on time banks and mutual-aid care, later-life health, and medical burden. Trained in demography; the questions also meet health economics and social policy.",
  },
  glance: {
    zh: ["时间银行与互助照料", "老龄健康", "医疗负担"],
    en: ["Time banks and mutual-aid care", "Later-life health", "Medical burden"],
  },
  skills: [
    {
      label: { zh: "数据库", en: "Surveys" },
      text: {
        zh: "熟悉 CHARLS、CFPS；了解 CLHLS、CHFS、GBD",
        en: "Familiar with CHARLS and CFPS; acquainted with CLHLS, CHFS, and GBD",
      },
    },
    {
      label: { zh: "研究方法", en: "Methods" },
      text: {
        zh: "调查微数据分析，结合问卷、访谈、平板面访与录音编码",
        en: "Survey microdata analysis, with questionnaires, interviews, tablet-based interviews, and audio coding",
      },
    },
    {
      label: { zh: "分析软件", en: "Software" },
      text: {
        zh: "Stata、SPSS",
        en: "Stata and SPSS",
      },
    },
  ],
  footerNote: { zh: "北京大学人口研究所", en: "Institute of Population Research, Peking University" },
};

export const ui = {
  nav: [
    { to: "/", zh: "主页", en: "Home" },
    { to: "/research", zh: "研究", en: "Research" },
    { to: "/tools", zh: "工具", en: "Tools" },
    { to: "/teaching", zh: "教学", en: "Teaching" },
    { to: "/blog", zh: "博客", en: "Blog" },
  ],
  contact: { zh: "联系我", en: "Contact" },
  skip: { zh: "跳转到正文", en: "Skip to content" },
  website: "ACADEMIC WEBSITE",
  researchCta: { zh: "研究工作", en: "Research" },
  scholar: "Google Scholar",
  glanceLabel: { zh: "研究方向", en: "Research" },
  bioTitle: { zh: "简介", en: "Profile" },
  papersTitle: { zh: "发表成果", en: "Publications" },
  awardsTitle: { zh: "奖励", en: "Awards" },
  serviceShort: { zh: "学术服务", en: "Service" },
  projectsShort: { zh: "课题", en: "Projects" },
  newsTitle: { zh: "近期动态", en: "Updates" },
  newsKicker: "PAPERS · TEACHING · FIELDWORK",
  pathTitle: { zh: "学历与任职", en: "Education and posts" },
  pathKicker: { zh: "履历", en: "Appointments" },
  grantsTitle: { zh: "主持课题", en: "Projects led" },
  grantsKicker: { zh: "第一负责人", en: "As PI" },
  honorsTitle: { zh: "荣誉奖励", en: "Honors and awards" },
  honorsKicker: { zh: "北京大学期间", en: "While at Peking University" },
  researchHonors: { zh: "科研获奖", en: "Research awards" },
  teachingHonors: { zh: "教学获奖", en: "Teaching awards" },
  practiceHonors: { zh: "实践获奖", en: "Field awards" },
  personalHonors: { zh: "个人荣誉", en: "Personal honors" },
  grantClosed: { zh: "已结题", en: "Closed" },
  serviceTitle: { zh: "学会与审稿", en: "Society and reviewing" },
  serviceKicker: { zh: "学术任职", en: "Academic service" },
  current: { zh: "在读", en: "Now" },
  connect: { zh: "联系", en: "Contact" },
  connectTitle: {
    zh: ["欢迎来信。", "研究、论文或教学均可。"],
    en: ["Please write.", "Research, papers, or teaching are welcome."],
  },
  connectLede: {
    zh: "来信请使用以下邮箱。",
    en: "Please use the address below.",
  },
  qrNote: { zh: "微信扫一扫打开主页", en: "Scan to open the homepage" },
  readPapers: { zh: "发表成果", en: "Publications" },
  allYears: { zh: "全部", en: "All" },
  back: { zh: "返回", en: "Back" },
  notFound: { zh: "页面不存在。", en: "Page not found." },
  pages: {
    home: { zh: "主页", en: "Home" },
    research: { zh: "研究", en: "Research" },
    tools: { zh: "工具", en: "Tools" },
    teaching: { zh: "教学", en: "Teaching" },
    blog: { zh: "博客", en: "Blog" },
  },
};

export const ctimes = {
  title: { zh: "CTIMES", en: "CTIMES" },
  note: {
    zh: "时间银行、积分互助，这里都叫时间互助。库从2019年开始做，三个库，再加一本总编号。长沙两次、武汉两次，是2026年主库的这一轮。",
    en: "Time banks and credit mutual aid are both called time-based mutual aid here. The files start in 2019: three databases, plus one master list of numbers. Changsha twice and Wuhan twice are the 2026 round of the main file.",
  },
  index: {
    zh: "机构、站点和社区一共406个号。同一家进了几个库，还是这一个号。",
    en: "406 numbers in all, for organizations, sites, and communities. A place that shows up in more than one database keeps the same number.",
  },
  libraries: [
    {
      code: "TB-NATS",
      mark: { zh: "摸面", en: "Coverage" },
      name: { zh: "时间互助全国追踪调查数据库", en: "Time-Based Mutual Aid National Tracking Survey" },
      text: {
        zh: "看全国哪些机构还在。2019到2021年问了四轮，名单上372家。",
        en: "Which organizations around the country are still there. Four rounds, 2019 to 2021, 372 names on the list.",
      },
    },
    {
      code: "TBSG-MAS",
      mark: { zh: "核实", en: "Verification" },
      name: { zh: "时间互助与社会治理多主体调查数据生态库", en: "Time-Based Mutual Aid and Social Governance Multi-Actor Survey" },
      text: {
        zh: "回到站点，把几边的说法和现场记录对上，看它还开不开。2026年武汉、长沙这一轮，19个站点。",
        en: "Back at the site, what people say and what the records show have to line up. The 2026 Wuhan and Changsha round covers 19 sites.",
      },
    },
    {
      code: "TB-CRS",
      mark: { zh: "辨型", en: "Comparison" },
      name: { zh: "时间互助典型调研数据库", en: "Time-Based Mutual Aid Case Research Survey" },
      text: {
        zh: "政府办的、社会组织办的、企业办的，分开来看。先做的是南京，六个区、19个社区，政府在管。",
        en: "Government-run, organization-run, and firm-run sites are kept apart. Nanjing came first: 19 communities in six districts, run by the city.",
      },
    },
  ],
  chaptersTitle: { zh: "记的时候守这几条", en: "Rules for keeping the files" },
  chapters: [
    {
      title: { zh: "记什么", en: "What gets written down" },
      text: {
        zh: "记的是组织和这件事。人换了，不把这个站点记成丢了。一个站点要分开问：谁在管，谁来做事，谁在接受服务。",
        en: "The record is the organization and the work. People can change without the site being marked as lost. At one site, ask separately who runs it, who does the work, and who receives it.",
      },
    },
    {
      title: { zh: "三个库各管一块", en: "Three files, three jobs" },
      text: {
        zh: "全国库留名单和以前的情况。主库到现场核对。典型库拿几种做法来比。一边得出的结论，不能拿去当另一边的。",
        en: "The national file keeps the list and what happened before. The main file checks on site. The case file compares how different places do it. A finding from one cannot stand in for another.",
      },
    },
    {
      title: { zh: "还开不开", en: "Still open or not" },
      text: {
        zh: "还在不在运转，得有两个互不相干的说法对得上。负责人自己说了不算。写下来是：还在转、歇着、暂停、停了，或者还说不清。",
        en: "To say a site is still running, two accounts that don’t depend on each other have to agree. The person in charge saying so is not enough. The note is: running, quiet, paused, stopped, or not yet clear.",
      },
    },
    {
      title: { zh: "编号", en: "The numbers" },
      text: {
        zh: "机构的号定下来就不变。人的回答留在原来的库里。索引只标明这份问卷是哪一家的。",
        en: "An organization’s number stays put. People’s answers stay in the original file. The index only says which place a questionnaire belongs to.",
      },
    },
    {
      title: { zh: "一次出门", en: "One trip" },
      text: {
        zh: "去武汉或长沙，一次把三个库要的都收了，不再为此单组人。",
        en: "A trip to Wuhan or Changsha picks up what all three files need. No separate team for each.",
      },
    },
    {
      title: { zh: "什么能拿出去", en: "What can leave" },
      text: {
        zh: "往外给的是去掉姓名的文件。问卷原件、录音和电话不给。写到访谈时用编号，不写人名，也不写站点名字。",
        en: "What goes out has the names taken off. Original questionnaires, recordings, and phone numbers stay in. Interviews are cited by a code, not by a person’s name or the site’s name.",
      },
    },
  ],
  items: [
    {
      date: "2026.07",
      title: { zh: "武汉时间银行（第四次）", en: "Wuhan time bank, fourth round" },
      text: {
        zh: "7月13日至16日再去武汉，补服务接受者这一侧。百步亭、塔子湖街道、金桥社区社会工作服务站、劳动街道惠中社区。",
        en: "Returned to Wuhan from 13 to 16 July to add people who receive services. Baibuting, Tazihu subdistrict, the Jinqiao community social-work station, and Huizhong community on Laodong subdistrict.",
      },
      href: "/blog/wuhan-round-4",
    },
    {
      date: "2026.06",
      title: { zh: "长沙时间银行（第三次）", en: "Changsha time bank, third round" },
      text: {
        zh: "6月15日至7月13日再去长沙，把样本做大。华月湖、云溪湾、仰天湖、碧沙湖、滨汇，以及新绿、坤元两家社工机构。",
        en: "Returned to Changsha from 15 June to 13 July and enlarged the sample. Huayuehu, Yunxiwan, Yangtianhu, Bishahu, Binhui, and the Xinlü and Kunyuan social-work agencies.",
      },
      href: "/blog/changsha-round-3",
    },
    {
      date: "2026.01",
      title: { zh: "武汉时间银行（第二次）", en: "Wuhan time bank, second round" },
      text: {
        zh: "1月12日至19日，人口所与武汉理工大学在春和、百步亭做访谈和问卷。我负责行前培训，讲问卷、访谈和录音编码，并把长沙第一次碰到的情况带进去。",
        en: "From 12 to 19 January, with Wuhan University of Technology, at Chunhe and Baibuting. I ran the briefing on questionnaires, interviews, and recording codes, and brought in what the first Changsha round had shown.",
      },
      href: "/blog/wuhan-round-2",
    },
    {
      date: "2026.01",
      title: { zh: "长沙时间银行（第一次）", en: "Changsha time bank, first round" },
      text: {
        zh: "1月12日至19日。兑换一年里没几次，人还在继续做志愿。",
        en: "12 to 19 January. Redemption is rare, and people still keep volunteering.",
      },
      href: "/blog/changsha-round-1",
    },
  ],
};

export const newsColumns = [
  {
    title: { zh: "论文成果", en: "Papers" },
    items: [
      {
        date: "2026.09",
        title: { zh: "从时间互助到有酬劳动：数字社会治理下银发经济发展路径的制度创新", en: "From Time Mutual Aid to Paid Labor: Institutional Innovation in the Development Path of the Silver Economy under Digital Social Governance" },
        text: { zh: "陈功、许文虎，《北京社会科学》2026年第9期，CSSCI、北大核心、AMI，第二作者（学生第一作者）", en: "Chen and Xu, Beijing Social Sciences, 2026(9), CSSCI, PKU Core, AMI, second author (first student author)" },
        href: "https://doi.org/10.13262/j.bjsshkxy.bjshkx.20260904",
      },
      {
        date: "2026.06",
        title: { zh: "从覆盖到诊疗：基本医疗保险如何塑造基层就医体验", en: "From coverage to care: how basic medical insurance shapes patients’ experiences of primary care in China" },
        text: { zh: "Chufeng Xu、Wenhu Xu、Jiamin You、Gong Chen、Shuhan Miao，Frontiers in Epidemiology，2026，6: 1785586，共同第一作者、通讯作者", en: "Xu, Xu, You, Chen, and Miao, Frontiers in Epidemiology, 2026, 6:1785586, co-first and corresponding author" },
        href: "/research",
      },
      {
        date: "2026.05",
        title: { zh: "分级诊疗的“负担悖论”及其破解", en: "The “Burden Paradox” of Hierarchical Diagnosis and Treatment and How to Address It" },
        text: { zh: "许文虎、由佳民、朱俊谕、陈功，《辽宁大学学报（哲学社会科学版）》，CSSCI、AMI，第一作者", en: "Xu, You, Zhu, and Chen, Journal of Liaoning University, CSSCI, AMI, first author" },
        href: "/research",
      },
      {
        date: "2026.01",
        title: { zh: "日本“极限村落”治理实践与启示", en: "Japan’s “Marginal Villages”: Governance Practices and Implications" },
        text: { zh: "许文虎、陈功，《世界农业》，CSSCI、AMI，第一作者", en: "Xu and Chen, World Agriculture, CSSCI, AMI, first author" },
        href: "/research",
      },
      {
        date: "2025.08",
        title: { zh: "中国中老年人全因死亡的社会人口学与健康相关风险因素", en: "A Cohort of Sociodemographic and Health-Related Risk Factors for All-Cause Mortality in Middle-Aged and Older Adults in China" },
        text: { zh: "Wenhu Xu、Hang Zhu、Yutian Chen、Qianyi Zhang、Zhinan Liu、Gong Chen，Healthcare，2025，13(17): 2104，第一作者", en: "Xu, Zhu, Chen, Zhang, Liu, and Chen, Healthcare, 2025, 13(17), 2104, first author" },
        href: "/research",
      },
      {
        date: "2025.08",
        title: { zh: "人工智能驱动“时间储蓄”创新", en: "AI-Driven Innovation in “Time Savings”" },
        text: { zh: "陈功、许文虎、陈昱天，《中国人口报》，2025年8月13日，第二作者", en: "Chen, Xu, and Chen, China Population News, 13 August 2025, second author" },
        href: "https://jkb.com.cn/rkb/lilun/2025/0813/504991.html",
      },
      {
        date: "2025.03",
        title: { zh: "时间之流的力量：东营时间银行作为社会治理创新与养老服务的桥梁", en: "The Power of Time Flow: Dongying’s Time Banking as a Bridge between Social Governance Innovation and Elderly Care" },
        text: { zh: "Qianyi Zhang、Wenhu Xu、Yimeng Peng、Gong Chen，CDSD 2024 会议论文，第二作者", en: "Zhang, Xu, Peng, and Chen, CDSD 2024 proceedings, second author" },
        href: "https://doi.org/10.2991/978-2-38476-380-1_50",
      },
      {
        date: "2025.01",
        title: { zh: "以渐进式延迟退休释放人才红利", en: "Releasing the Talent Dividend through Gradual Delayed Retirement" },
        text: { zh: "陈功、许文虎、陈昱天，《中国人口报》，2025年1月23日，第二作者", en: "Chen, Xu, and Chen, China Population News, 23 January 2025, second author" },
        href: "https://jkb.com.cn/rkb/lilun/2025/0123/500568.html",
      },
    ],
  },
  {
    title: { zh: "教学参与", en: "Teaching" },
    items: [
      {
        date: "2026.10",
        title: { zh: "AI for Community：基于社工研究生实践课程的数智化社区治理模式探索", en: "AI for Community: Exploring a Digital-Intelligent Community Governance Model Based on a Social Work Graduate Practice Course" },
        text: { zh: "陈功、李玥、许文虎、陈昱天，中国专业学位案例中心2024年度主题案例，已结项", en: "Chen, Li, Xu, and Chen, 2024 theme case of the China Professional Degree Case Center, closed" },
        href: "/teaching",
      },
      {
        date: "2025.11",
        title: { zh: "AI for Community 2.0：人物画像驱动的社会工作精准化劳动教育转型", en: "AI for Community 2.0: Persona-Driven Transformation of Precision Labor Education in Social Work" },
        text: { zh: "陈功、许文虎、张宇庭、蒋清华，北京大学第八届创新教学论文，一等奖", en: "Chen, Xu, Zhang, and Jiang, eighth PKU innovative teaching paper, first prize" },
        href: "/teaching",
      },
      {
        date: "2024.12",
        title: { zh: "AI for Community：基于社工研究生实践课程的数智化社区治理模式探索", en: "AI for Community: Exploring a Digital-Intelligent Community Governance Model Based on a Social Work Graduate Practice Course" },
        text: { zh: "陈功、许文虎、陈昱天、李玥，北京大学第七届创新教学论文，一等奖", en: "Chen, Xu, Chen, and Li, seventh PKU innovative teaching paper, first prize" },
        href: "/teaching",
      },
      {
        date: "2024.12",
        title: { zh: "基于人本视角的社工实践教学方案：交互式系统在多元社会治理中的应用", en: "A Human-Centered Scheme for Social Work Practice Teaching: Interactive Systems in Plural Social Governance" },
        text: { zh: "刘尚君、陈功、许文虎、缪姝涵，北京大学第七届创新教学论文，二等奖", en: "Liu, Chen, Xu, and Miao, seventh PKU innovative teaching paper, second prize" },
        href: "/teaching",
      },
    ],
  },
  {
    title: { zh: "调研实践", en: "Fieldwork" },
    items: [
      {
        date: "2025.01",
        title: { zh: "广州心智障碍者就业调研", en: "Employment fieldwork in Guangzhou" },
        text: {
          zh: "带队做广州市心智障碍残疾群体就业专项调研，行前训练沟通、问卷调适和平板面访。范围在越秀区的康园工疗站、就业服务中心和特教学校。",
          en: "Led the Guangzhou survey on employment of people with intellectual disabilities, and trained the team on interviews, questionnaire adjustments, and tablet-based visits. The sites were Kangyuan stations, employment services, and special schools in Yuexiu.",
        },
        href: "http://tw.hnwu.edu.cn/2025_02/14_13/content-73194.html",
      },
      {
        date: "2025.07",
        title: { zh: "解码八闽暑期实践", en: "Fujian summer fieldwork" },
        text: {
          zh: "北京大学解码八闽暑期社会实践队领队",
          en: "Led Peking University’s summer fieldwork team in Fujian",
        },
        href: "",
      },
      {
        date: "2024.07",
        title: { zh: "山东新质生产力专项调研", en: "Shandong fieldwork on new productive forces" },
        text: {
          zh: "北京大学新质生产力探知山东专项调研团领队",
          en: "Led Peking University’s Shandong fieldwork team on new productive forces",
        },
        href: "",
      },
      {
        date: "2024",
        title: { zh: "山东六市养老金融与时间银行", en: "Pension finance and time banks across Shandong" },
        text: {
          zh: "带队用六天走了德州、济宁、曲阜、潍坊、东营、日照，看养老金融，也看了日照玉兰社区的时间银行。调研报告在励志计划汇报中被评为优秀。",
          en: "Led a six-day trip through Dezhou, Jining, Qufu, Weifang, Dongying, and Rizhao, on pension finance and the time bank in Rizhao’s Yulan community. The report was rated excellent in the Lizhi Plan review.",
        },
        href: "https://www.infzm.com/contents/282768",
      },
      {
        date: "2023.08",
        title: { zh: "福鼎养老服务与时间银行", en: "Eldercare and time banks in Fuding" },
        text: {
          zh: "人口所暑期实践团赴福鼎，走访互助养老时间银行和社区居家养老。陈功老师指导。我负责摄影。",
          en: "An IPR summer team went to Fuding for mutual-aid time banks and community eldercare, advised by Professor Chen Gong. I took the photographs.",
        },
        href: "https://news.pku.edu.cn/xwzh/43cb786fc0304d86a2dec9fbb8ff8dd0.htm",
      },
      {
        date: "2022.08",
        title: { zh: "福鼎乡村振兴基层调研", en: "Rural revitalization fieldwork in Fuding" },
        text: {
          zh: "人口所福鼎基层调研实践团领队，看当地养老、茶和石材产业，并参与撰写了报道。",
          en: "Led IPR’s Fuding fieldwork on eldercare, tea, and the stone industry, and co-wrote the report.",
        },
        href: "https://news.bjd.com.cn/2022/08/16/10134878.shtml",
      },
    ],
  },
  {
    title: { zh: "会务组织", en: "Organizing" },
    items: [
      {
        date: "2026.12",
        title: { zh: "2026老龄志愿与公益服务大会", en: "2026 Congress on Volunteer and Public-Welfare Services for Older Adults" },
        text: {
          zh: "12月2日至3日，2026年中国老年学和老年医学学会老龄志愿与公益服务大会在北京大学举行。大会由中国老年学和老年医学学会、北京大学人口研究所主办，以“老龄志愿公益法治化体系构建与实践探索”为主题。大会网页由许文虎搭建，并负责维护与运营。",
          en: "From 2 to 3 December, the 2026 Congress of the China Association of Gerontology and Geriatrics on Volunteer and Public-Welfare Services for Older Adults was held at Peking University. The congress was hosted by the association and the Institute of Population Research, on the theme of building a rule-of-law system for these services and exploring its practice. Wenhu Xu built the congress website and is responsible for its maintenance and operation.",
        },
        href: "https://pkuiprai4c.pku.edu.cn/congress",
      },
      {
        date: "2026.06",
        title: { zh: "第九届京港澳台人口老龄化夏令营", en: "Ninth Beijing–Hong Kong–Macao–Taiwan aging camp" },
        text: {
          zh: "6月28日至7月9日，燕园和雄安两地。主题是智慧赋能老龄社会治理与人口高质量发展。33位专家讲座，61名营员线下，还新开了“AI for Community”工作坊。中青网发了报道。",
          en: "28 June to 9 July, in Yan Yuan and Xiong’an, on intelligent tools for governing an aging society and high-quality population development. 33 expert lectures, 61 campers on site, and a new AI for Community workshop. Youth.cn carried the write-up.",
        },
        href: "https://txs.youth.cn/xw/202607/t20260718_16771063.htm",
      },
      {
        date: "2026.07",
        title: { zh: "第十一届老龄健康博士生论坛", en: "Eleventh doctoral forum on health in later life" },
        text: {
          zh: "7月7日在雄安新区开幕，这是论坛第一次放到雄安。主题是 AI 赋能数字化养老与银发经济。",
          en: "Opened in Xiong’an on 7 July, the first time the forum left the campus. The theme was AI, digital eldercare, and the silver economy.",
        },
        href: "https://pkunews.pku.edu.cn/info/7921/2748661.htm",
      },
      {
        date: "2026.04",
        title: { zh: "第二届 AI+社会治理青年学术论坛", en: "Second youth forum on AI and social governance" },
        text: {
          zh: "4月24日至25日。主题是智治未来。四个分论坛分别谈法理伦理、治理模式、应用场景和社会结构。",
          en: "24–25 April. The theme was intelligent governance. Four sessions: ethics and law, models of governance, applications, and social structure.",
        },
        href: "https://ipr.pku.edu.cn/xwzx/a3a903903032471985e663bfa28de1a0.htm",
      },
      {
        date: "2025.06",
        title: { zh: "第八届京港澳台人口老龄化夏令营", en: "Eighth Beijing–Hong Kong–Macao–Taiwan aging camp" },
        text: {
          zh: "6月30日至7月12日。主题是以积极老龄化促进人口长期均衡发展。25位专家，85名营员线下。中青网发了报道。",
          en: "30 June to 12 July, on active aging and balanced population development. 25 experts and 85 campers on site. Youth.cn carried the write-up.",
        },
        href: "https://txs.youth.cn/xw/202507/t20250722_16131089.htm",
      },
      {
        date: "2025.07",
        title: { zh: "第十届老龄健康博士生论坛", en: "Tenth doctoral forum on health in later life" },
        text: {
          zh: "7月2日至3日。主题是激发银发经济潜能。投稿近百篇，24位同学汇报，线上观看超过5000人。",
          en: "2–3 July, on the silver economy. Nearly 100 submissions, 24 student papers, and more than 5,000 people watching online.",
        },
        href: "https://ipr.pku.edu.cn/xwzx/50131ipr390462.htm",
      },
      {
        date: "2025.04",
        title: { zh: "首届 AI+社会治理青年学术论坛", en: "First youth forum on AI and social governance" },
        text: {
          zh: "4月19日在新燕园。投稿100余篇，23位青年学者汇报。吕世明致开幕辞。",
          en: "19 April at New Yan Yuan. More than 100 submissions, 23 young scholars presenting. Lü Shiming gave the opening address.",
        },
        href: "https://news.pku.edu.cn/xwzh/86a461c221794892a602b843213b4c77.htm",
      },
      {
        date: "2024.07",
        title: { zh: "第七届京港澳台人口老龄化夏令营", en: "Seventh Beijing–Hong Kong–Macao–Taiwan aging camp" },
        text: {
          zh: "7月1日至13日。77名营员线下，近30位专家。中青网那篇是我和几位同学写的。",
          en: "1–13 July. 77 campers on site, and nearly 30 experts. The Youth.cn piece was written by me and several classmates.",
        },
        href: "https://edu.youth.cn/wzlb/202407/t20240717_15385741.htm",
      },
      {
        date: "2024.07",
        title: { zh: "第九届老龄健康博士生论坛", en: "Ninth doctoral forum on health in later life" },
        text: {
          zh: "7月3日至4日。主题是长寿时代背景下的老龄健康事业发展。26位同学汇报。",
          en: "3–4 July, on health in later life in a longevity society. 26 student papers.",
        },
        href: "http://news.pku.edu.cn/info/7921/2812981.htm",
      },
      {
        date: "2023.07",
        title: { zh: "第六届京港澳台人口老龄化夏令营", en: "Sixth Beijing–Hong Kong–Macao–Taiwan aging camp" },
        text: {
          zh: "7月1日至14日，时隔三年回到燕园。24所高校、77人线下。闭营时我代表组委会致谢。",
          en: "1–14 July, back on campus after three years. 77 campers on site, from 24 universities. At the closing I thanked everyone for the organizing committee.",
        },
        href: "https://peking.bjd.com.cn/content/s64b76b31e4b0285efd6caed6.html",
      },
      {
        date: "2023.07",
        title: { zh: "第八届老龄健康博士生论坛", en: "Eighth doctoral forum on health in later life" },
        text: {
          zh: "7月3日至4日。四个分论坛谈面向现代化、健康韧性、信息化和可持续发展。19位同学汇报。照片是我拍的。",
          en: "3–4 July. Four sessions: modernization, health resilience, information, and sustainability. 19 student papers. I took the photographs.",
        },
        href: "http://news.pku.edu.cn/info/7921/2847301.htm",
      },
      {
        date: "2022.07",
        title: { zh: "第五届京港澳台人口老龄化夏令营", en: "Fifth Beijing–Hong Kong–Macao–Taiwan aging camp" },
        text: {
          zh: "7月1日至9日，全程在线上。39所高校的营员一起上课、讨论、汇报。从这一届起，我开始参与组织。",
          en: "1–9 July, entirely online. Campers from 39 universities sat in on lectures, discussion, and the final reports. This is the camp where I started helping to organize.",
        },
        href: "https://ipr.pku.edu.cn/xwzx/50131ipr365289.htm",
      },
      {
        date: "2022.07",
        title: { zh: "第七届老龄健康博士生论坛", en: "Seventh doctoral forum on health in later life" },
        text: {
          zh: "和第五届夏令营同一周，也在线上。主论坛8人汇报，四个分论坛再谈研究方法、老年保障、社会政策和社会参与。从这一届起，我开始参与组织。",
          en: "The same week as the fifth camp, also online. Eight papers in the main session, and four parallel sessions on methods, old-age security, social policy, and social participation. This is the forum where I started helping to organize.",
        },
        href: "https://ipr.pku.edu.cn/xwzx/50131ipr365289.htm",
      },
    ],
  },
];

export const grants = [
  {
    id: "cagg-2025127",
    period: { zh: "2025", en: "2025" },
    role: { zh: "第一负责人", en: "Principal investigator" },
    title: {
      zh: "AI赋能虚拟养老院的适老化重构与治理创新研究",
      en: "Age-friendly Reconstruction and Governance Innovation of Virtual Nursing Homes Empowered by AI",
    },
    org: {
      zh: "中国老年学和老年医学学会",
      en: "China Association of Gerontology and Geriatrics",
    },
    no: "CAGG2025127",
    closed: { zh: "2025年12月25日结题", en: "Closed 25 December 2025" },
    members: {
      zh: "课题成员：许文虎、陈功、张宇庭、徐楚风、胡安静",
      en: "Members: Wenhu Xu, Gong Chen, Yuting Zhang, Chufeng Xu, Anjing Hu",
    },
  },
];

export const honors = {
  research: [
    {
      year: "2025",
      kind: { zh: "竞赛", en: "Contest" },
      grade: { zh: "特等奖 · 擂主", en: "Special prize · lead team" },
      title: {
        zh: "「青创北京」「挑战杯」青砺基层社会治理专项赛",
        en: "Capital Challenge Cup, Qingli Grassroots social-governance contest",
      },
      note: {
        zh: "首都大学生课外学术科技作品竞赛，专项赛特等奖，并获擂主",
        en: "Capital-level Challenge Cup, Qingchuang Beijing 2025, special prize and named lead team",
      },
    },
    {
      year: "2025",
      kind: { zh: "竞赛", en: "Contest" },
      grade: { zh: "一等奖", en: "First prize" },
      title: {
        zh: "北京大学第三十四届「挑战杯」跨学科竞赛",
        en: "34th PKU Challenge Cup, interdisciplinary contest",
      },
      note: {
        zh: "跨学科学生课外学术科技作品竞赛，校级一等奖",
        en: "Interdisciplinary student research contest, university first prize",
      },
    },
    {
      year: "2025",
      kind: { zh: "竞赛", en: "Contest" },
      grade: { zh: "三等奖", en: "Third prize" },
      title: {
        zh: "「青创北京」「挑战杯」主体赛",
        en: "Capital Challenge Cup, main contest",
      },
      note: {
        zh: "首都大学生课外学术科技作品竞赛主体赛",
        en: "Main contest of the 2025 Capital Challenge Cup",
      },
    },
    {
      year: "2025",
      kind: { zh: "竞赛", en: "Contest" },
      grade: { zh: "三等奖", en: "Third prize" },
      title: {
        zh: "北京大学第三十四届「挑战杯」五四青年科学奖竞赛",
        en: "34th PKU Challenge Cup, May Fourth youth science award",
      },
      note: {
        zh: "校级竞赛三等奖",
        en: "University-level third prize",
      },
    },
    {
      year: "2024",
      kind: { zh: "调研", en: "Field report" },
      grade: { zh: "二等奖", en: "Second prize" },
      title: {
        zh: "中国平安励志计划全国成果汇报优秀调研报告",
        en: "Ping An Lizhi Plan national field-report prize",
      },
      note: {
        zh: "全国成果汇报，优秀报告奖",
        en: "National report meeting, excellence prize",
      },
    },
    {
      year: "2023",
      kind: { zh: "论文", en: "Paper" },
      grade: { zh: "三等奖", en: "Third prize" },
      title: {
        zh: "「军山新城杯」绿色智慧城市设计大赛论文赛道",
        en: "Junshan New Town Cup, paper track",
      },
      note: {
        zh: "首届国际大学生绿色智慧城市设计大赛",
        en: "First international student contest on green smart cities",
      },
    },
    {
      year: "2022",
      kind: { zh: "竞赛", en: "Contest" },
      grade: { zh: "一等奖 1 项 · 三等奖 3 项", en: "One first prize · three third prizes" },
      title: {
        zh: "北京大学第三十届「挑战杯」系列赛事",
        en: "30th PKU Challenge Cup series",
      },
      note: {
        zh: "校级系列赛事",
        en: "University Challenge Cup series",
      },
    },
    {
      year: "2022",
      kind: { zh: "论文", en: "Paper" },
      grade: { zh: "二等奖", en: "Second prize" },
      title: {
        zh: "第五届中国健康经济发展论坛优秀论文",
        en: "Outstanding paper, Fifth China Health Economy Forum",
      },
      note: {
        zh: "论坛优秀论文奖",
        en: "Outstanding-paper prize of the forum",
      },
    },
    {
      year: "2022",
      kind: { zh: "论文", en: "Paper" },
      grade: { zh: "优秀作品奖", en: "Outstanding work" },
      title: {
        zh: "中国老龄志愿与公益服务高峰论坛",
        en: "China summit on volunteer services for older people",
      },
      note: {
        zh: "高峰论坛优秀作品奖",
        en: "Outstanding-work prize of the summit",
      },
    },
    {
      year: "2022",
      kind: { zh: "论文", en: "Paper" },
      grade: { zh: "三等奖", en: "Third prize" },
      title: {
        zh: "志愿与公益分会新年学术论坛暨时间银行研讨会",
        en: "New Year forum and time-bank seminar",
      },
      note: {
        zh: "中国老年学和老年医学学会",
        en: "China Association of Gerontology and Geriatrics",
      },
    },
    {
      year: "2022",
      kind: { zh: "论文", en: "Paper" },
      grade: { zh: "三等奖", en: "Third prize" },
      title: {
        zh: "粤港澳大湾区酒店及旅游业研究生研究论坛",
        en: "Greater Bay Area graduate forum on hotels and tourism",
      },
      note: {
        zh: "研究生研究论坛论文奖",
        en: "Paper prize of the graduate research forum",
      },
    },
  ],
  teaching: [
    {
      year: "2025",
      kind: { zh: "教学", en: "Teaching" },
      grade: { zh: "一等奖", en: "First prize" },
      title: {
        zh: "北京大学第八届创新教学论文",
        en: "Eighth PKU innovative teaching paper award",
      },
      note: {
        zh: "《AI for Community 2.0》，陈功、许文虎、张宇庭、蒋清华",
        en: "AI for Community 2.0, Chen, Xu, Zhang, and Jiang",
      },
      href: "/teaching",
    },
    {
      year: "2024",
      kind: { zh: "教学", en: "Teaching" },
      grade: { zh: "一等奖", en: "First prize" },
      title: {
        zh: "北京大学第七届创新教学论文",
        en: "Seventh PKU innovative teaching paper award",
      },
      note: {
        zh: "《AI for Community》，陈功、许文虎、陈昱天、李玥",
        en: "AI for Community, Chen, Xu, Chen, and Li",
      },
      href: "/teaching",
    },
    {
      year: "2024",
      kind: { zh: "教学", en: "Teaching" },
      grade: { zh: "二等奖", en: "Second prize" },
      title: {
        zh: "北京大学第七届创新教学论文",
        en: "Seventh PKU innovative teaching paper award",
      },
      note: {
        zh: "《基于人本视角的社工实践教学方案》，刘尚君、陈功、许文虎、缪姝涵",
        en: "A human-centered scheme for social work practice teaching, Liu, Chen, Xu, and Miao",
      },
      href: "/teaching",
    },
  ],
  practice: [
    {
      year: "2025",
      kind: { zh: "实践", en: "Practice" },
      grade: { zh: "银奖", en: "Silver" },
      title: {
        zh: "北京大学寒假社会实践",
        en: "PKU winter social practice",
      },
      note: {
        zh: "校级社会实践银奖",
        en: "University silver award",
      },
    },
    {
      year: "2024",
      kind: { zh: "实践", en: "Practice" },
      grade: { zh: "银奖", en: "Silver" },
      title: {
        zh: "北京大学暑期社会实践",
        en: "PKU summer social practice",
      },
      note: {
        zh: "校级社会实践银奖",
        en: "University silver award",
      },
    },
  ],
  personal: [
    {
      year: "2026",
      kind: { zh: "奖学金", en: "Scholarship" },
      grade: { zh: "学业", en: "Academic" },
      title: { zh: "北京大学校长奖学金", en: "Peking University President’s Scholarship" },
      note: { zh: "学业类", en: "Academic track" },
    },
    {
      year: "2025",
      kind: { zh: "奖学金", en: "Scholarship" },
      grade: { zh: "国家级", en: "National" },
      title: { zh: "国家奖学金", en: "National Scholarship" },
      note: { zh: "在北京大学获得", en: "Received at Peking University" },
    },
    {
      year: "2022",
      kind: { zh: "奖学金", en: "Scholarship" },
      grade: { zh: "校设最高", en: "Highest university honor" },
      title: { zh: "北京大学五四奖学金", en: "Peking University May Fourth Scholarship" },
      note: { zh: "校设年度最高荣誉奖学金", en: "The university’s highest annual honorary scholarship" },
    },
    {
      year: "2025",
      kind: { zh: "荣誉称号", en: "Honorific" },
      grade: { zh: "标兵", en: "Pacesetter" },
      title: { zh: "北京大学三好学生标兵", en: "PKU Three-Good Student Pacesetter" },
      note: { zh: "校级三好学生标兵", en: "University-level pacesetter award" },
    },
  ],
};

export const path = [
  {
    period: { zh: "2024.09至今", en: "2024.09–present" },
    title: { zh: "人口学博士研究生", en: "PhD student in demography" },
    org: { zh: "北京大学人口研究所", en: "Institute of Population Research, Peking University" },
    current: true,
  },
  {
    period: { zh: "2024.09至今", en: "2024.09–present" },
    title: {
      zh: "志愿与公益分会办公室主任",
      en: "Office director, Volunteerism and Public Welfare Branch",
    },
    org: {
      zh: "中国老年学和老年医学学会",
      en: "China Association of Gerontology and Geriatrics",
    },
  },
  {
    period: { zh: "2023.12—2026.09", en: "2023.12–2026.09" },
    title: { zh: "主任助理", en: "Assistant to the director" },
    org: { zh: "北京大学中国老龄事业发展研究中心", en: "China Center for Aging Studies, Peking University" },
  },
  {
    period: { zh: "2021.09—2024.06", en: "2021.09–2024.06" },
    title: { zh: "社会工作硕士", en: "Master's in social work" },
    org: { zh: "北京大学人口研究所", en: "Institute of Population Research, Peking University" },
  },
];

export const service = [
  {
    role: { zh: "学会", en: "Society" },
    title: { zh: "志愿与公益分会办公室主任", en: "Office director, Volunteerism and Public Welfare Branch" },
    text: {
      zh: "中国老年学和老年医学学会，2024年9月起，此前一年任办公室副主任",
      en: "China Association of Gerontology and Geriatrics, since September 2024, deputy office director for the year before that",
    },
  },
  {
    role: { zh: "审稿", en: "Reviewing" },
    title: { zh: "SSCI 期刊匿名审稿", en: "Anonymous review for SSCI journals" },
    text: {
      zh: "为相关领域 SSCI 期刊担任匿名审稿",
      en: "Anonymous reviewer for SSCI journals in related fields",
    },
  },
];

export const memberships = [
  {
    name: { zh: "中国老年学和老年医学学会", en: "CAGGS" },
    text: { zh: "志愿与公益分会", en: "Volunteerism and public welfare" },
  },
  {
    name: { zh: "SSCI", en: "SSCI" },
    text: { zh: "匿名审稿", en: "Anonymous review" },
  },
];

export const research = {
  kicker: { zh: "研究", en: "Research" },
  title: {
    zh: "老龄社会中的照料需求",
    en: "Care needs in an aging society",
  },
  angle: { zh: "三个方向", en: "Three directions" },
  aside: {
    zh: "时间、健康与费用。调查微数据与实地调研相结合。",
    en: "Time, health, and cost. Survey microdata combined with fieldwork.",
  },
  tracksTitle: { zh: "三个研究方向", en: "Three research areas" },
  tracksNote: { zh: "数据与调研", en: "Data and fieldwork" },
  tracks: [
    {
      index: "01",
      stage: { zh: "时间", en: "Time" },
      title: { zh: "时间银行与互助照料", en: "Time banks and mutual-aid care" },
      text: {
        zh: "研究时间银行、邻里互助与社区照护中的时间如何被组织、记录和交换。",
        en: "Studies how time is organized, recorded, and exchanged in time banks, neighbourhood mutual aid, and community care.",
      },
      paperIds: ["bjss-2026-paidlabor", "ecust-2022-timebank", "cdsd-2024-timebank", "cpn-2025-timesaving"],
    },
    {
      index: "02",
      stage: { zh: "健康", en: "Health" },
      title: { zh: "老龄健康", en: "Later-life health" },
      text: {
        zh: "研究中老年健康结局及其社会人口学风险，包括疾病、睡眠、死亡风险，以及童年期不利经历的远期影响。",
        en: "Examines later-life health outcomes and their sociodemographic risks, including illness, sleep, mortality, and the long-run effects of childhood adversity.",
      },
      paperIds: [
        "bs-2026-disability",
        "healthcare-2025-mortality",
        "isas-2025-fall",
        "healthcare-2023-sleep",
      ],
    },
    {
      index: "03",
      stage: { zh: "费用", en: "Cost" },
      title: { zh: "医疗负担", en: "Medical burden" },
      text: {
        zh: "研究医疗保险、分级诊疗与中老年人的医疗经济负担。",
        en: "Studies medical insurance, hierarchical diagnosis and treatment, and the economic burden of care among middle-aged and older adults.",
      },
      paperIds: [
        "lnu-2026-burden",
        "frontiers-2026-coverage",
        "pmbda-2025-mental",
        "chsm-2023-insurance",
      ],
    },
  ],
  grantsTitle: { zh: "主持课题", en: "Projects led" },
  grantsNote: { zh: "第一负责人主持的学会课题", en: "Society projects led as principal investigator" },
  methodsLabel: { zh: "数据与方法", en: "Data and methods" },
  papersTitle: { zh: "发表成果", en: "Publications" },
  papersNote: { zh: "按索引类型排列。中文按 GB/T 7714，英文按 APA。", en: "Grouped by index. Chinese citations follow GB/T 7714; English citations follow APA." },
  citeLabel: { zh: "引用", en: "Cite" },
  groupLabel: { zh: "类型", en: "Type" },
  yearLabel: { zh: "年份", en: "Year" },
  emptyGroup: { zh: "这一类暂无。", en: "None in this group." },
  publicationGroups: [
    {
      id: "wos",
      zh: "SSCI / SCI / SCIE / ESCI",
      en: "SSCI / SCI / SCIE / ESCI",
      note: {
        zh: "Healthcare、Sustainability 为 SSCI/SCIE，Behavioral Sciences 为 SSCI，Frontiers in Epidemiology 为 ESCI。",
        en: "Healthcare and Sustainability are SSCI/SCIE; Behavioral Sciences is SSCI; Frontiers in Epidemiology is ESCI.",
      },
    },
    {
      id: "cn",
      zh: "中文（CSSCI / 北大核心 / CSCD / AMI）",
      en: "Chinese (CSSCI / PKU Core / CSCD / AMI)",
    },
    {
      id: "ei",
      zh: "EI（源刊 / 会议）",
      en: "EI (journals / conferences)",
    },
    {
      id: "press",
      zh: "报刊（国家级）",
      en: "National newspapers",
    },
    {
      id: "book",
      zh: "学术著作",
      en: "Academic books",
    },
  ],
  otherGroup: {
    id: "other",
    zh: "其他会议",
    en: "Other conference papers",
    note: {
      zh: "未列入上述索引的会议论文。",
      en: "Conference papers not listed in the groups above.",
    },
  },
};

export const paperTagCatalog = {
  ssci: { zh: "SSCI", en: "SSCI", kind: "wos" },
  scie: { zh: "SCIE", en: "SCIE", kind: "wos" },
  esci: { zh: "ESCI", en: "ESCI", kind: "wos" },
  cssci: { zh: "CSSCI", en: "CSSCI", kind: "cn" },
  pku: { zh: "北大核心", en: "PKU Core", kind: "cn" },
  cscd: { zh: "CSCD", en: "CSCD", kind: "cn" },
  ami: { zh: "AMI", en: "AMI", kind: "cn" },
  eiJournal: { zh: "EI 源刊", en: "EI journal", kind: "ei" },
  eiConf: { zh: "EI 会议", en: "EI conference", kind: "ei" },
  press: { zh: "国家级报刊", en: "National press", kind: "press" },
  journal: { zh: "期刊", en: "Journal", kind: "form" },
  conference: { zh: "会议", en: "Conference", kind: "form" },
  newspaper: { zh: "报刊", en: "Newspaper", kind: "form" },
  book: { zh: "学术著作", en: "Book", kind: "form" },
  reprint: { zh: "人大复印", en: "RUC reprint", kind: "note" },
};

export const papers = [
  {
    id: "bjss-2026-paidlabor",
    year: 2026,
    group: "cn",
    index: { zh: "CSSCI / 北大核心 / AMI", en: "CSSCI / PKU Core / AMI" },
    tags: ["cssci", "pku", "ami", "journal"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "从时间互助到有酬劳动：数字社会治理下银发经济发展路径的制度创新",
      en: "From Time Mutual Aid to Paid Labor: Institutional Innovation in the Development Path of the Silver Economy under Digital Social Governance",
    },
    authors: {
      zh: "陈功, 许文虎",
      en: "Gong Chen, Wenhu Xu",
    },
    venue: {
      zh: "北京社会科学，CSSCI、北大核心、AMI",
      en: "Beijing Social Sciences, CSSCI, PKU Core, AMI",
    },
    role: { zh: "第二作者（学生第一作者）", en: "Second author (first student author)" },
    citation: {
      zh: "陈功, 许文虎. 从时间互助到有酬劳动：数字社会治理下银发经济发展路径的制度创新[J]. 北京社会科学, 2026(9): 44-56. DOI: 10.13262/j.bjsshkxy.bjshkx.20260904.",
      en: "Chen, G., & Xu, W. (2026). From time mutual aid to paid labor: Institutional innovation in the development path of the silver economy under digital social governance. Beijing Social Sciences, (9), 44–56. https://doi.org/10.13262/j.bjsshkxy.bjshkx.20260904",
    },
    href: "https://doi.org/10.13262/j.bjsshkxy.bjshkx.20260904",
  },
  {
    id: "lnu-2026-burden",
    year: 2026,
    group: "cn",
    index: { zh: "CSSCI / AMI", en: "CSSCI / AMI" },
    tags: ["cssci", "ami", "journal"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "分级诊疗的“负担悖论”及其破解——基于农村中老年人基层就医的实证研究",
      en: "The “Burden Paradox” of Hierarchical Diagnosis and Treatment and How to Address It: An Empirical Study Based on Primary-Care Visits among Rural Middle-Aged and Older Adults",
    },
    authors: {
      zh: "许文虎, 由佳民, 朱俊谕, 陈功",
      en: "Wenhu Xu, Jiamin You, Junyu Zhu, Gong Chen",
    },
    venue: {
      zh: "辽宁大学学报（哲学社会科学版），CSSCI、AMI",
      en: "Journal of Liaoning University (Philosophy and Social Sciences), CSSCI, AMI",
    },
    role: { zh: "第一作者；通讯作者陈功", en: "First author; corresponding author Gong Chen" },
    citation: {
      zh: "许文虎, 由佳民, 朱俊谕, 陈功. 分级诊疗的“负担悖论”及其破解——基于农村中老年人基层就医的实证研究[J]. 辽宁大学学报(哲学社会科学版), 2026(3): 1-19.",
      en: "Xu, W., You, J., Zhu, J., & Chen, G. (2026). The “burden paradox” of hierarchical diagnosis and treatment and how to address it: An empirical study based on primary-care visits among rural middle-aged and older adults. Journal of Liaoning University (Philosophy and Social Sciences), (3), 1–19.",
    },
    href: "https://xb.lnu.edu.cn/info/14197/69557.htm",
  },
  {
    id: "wa-2026-genkai",
    year: 2026,
    group: "cn",
    index: { zh: "CSSCI / AMI", en: "CSSCI / AMI" },
    tags: ["cssci", "ami", "journal"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "日本“极限村落”治理实践与启示",
      en: "Japan’s “Marginal Villages” (Genkai Shūraku): Governance Practices and Implications",
    },
    authors: {
      zh: "许文虎, 陈功",
      en: "Wenhu Xu, Gong Chen",
    },
    venue: {
      zh: "世界农业，CSSCI、AMI",
      en: "World Agriculture, CSSCI, AMI",
    },
    role: { zh: "第一作者；通讯作者陈功", en: "First author; corresponding author Gong Chen" },
    citation: {
      zh: "许文虎, 陈功. 日本“极限村落”治理实践与启示[J]. 世界农业, 2026(1): 3-14. DOI: 10.13856/j.cn11-1097/s.2026.01.001.",
      en: "Xu, W., & Chen, G. (2026). Japan’s “marginal villages” (genkai shūraku): Governance practices and implications. World Agriculture, (1), 3–14. https://doi.org/10.13856/j.cn11-1097/s.2026.01.001",
    },
    href: "https://doi.org/10.13856/j.cn11-1097/s.2026.01.001",
  },
  {
    id: "frontiers-2026-coverage",
    year: 2026,
    group: "wos",
    index: { zh: "ESCI", en: "ESCI" },
    tags: ["esci", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "从覆盖到诊疗：基本医疗保险如何塑造中国患者的基层就医体验",
      en: "From coverage to care: how basic medical insurance shapes patients’ experiences of primary care in China",
    },
    authors: {
      zh: "Chufeng Xu, Wenhu Xu, Jiamin You, Gong Chen, Shuhan Miao",
      en: "Chufeng Xu, Wenhu Xu, Jiamin You, Gong Chen, Shuhan Miao",
    },
    venue: {
      zh: "Frontiers in Epidemiology，ESCI",
      en: "Frontiers in Epidemiology, ESCI",
    },
    role: { zh: "共同第一作者、通讯作者", en: "Co-first and corresponding author" },
    citation: {
      zh: "Xu C, Xu W, You J, Chen G, Miao S. From coverage to care: how basic medical insurance shapes patients’ experiences of primary care in China[J]. Frontiers in Epidemiology, 2026, 6: 1785586. DOI: 10.3389/fepid.2026.1785586.",
      en: "Xu, C., Xu, W., You, J., Chen, G., & Miao, S. (2026). From coverage to care: how basic medical insurance shapes patients’ experiences of primary care in China. Frontiers in Epidemiology, 6, 1785586. https://doi.org/10.3389/fepid.2026.1785586",
    },
    href: "https://doi.org/10.3389/fepid.2026.1785586",
  },
  {
    id: "bs-2026-disability",
    year: 2026,
    group: "wos",
    index: { zh: "SSCI", en: "SSCI" },
    tags: ["ssci", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "日常生活中的福祉：非正式社会支持、抑郁风险与中国残疾老年人的生活满意度",
      en: "Understanding Well-Being in Daily Life: Informal Social Support, Depression Risk, and Life Satisfaction Among Chinese Older Adults with Disabilities",
    },
    authors: {
      zh: "Xinzhe Wang, Chenrui Zhang, Wenhu Xu, Shiyu Chen, Gong Chen",
      en: "Xinzhe Wang, Chenrui Zhang, Wenhu Xu, Shiyu Chen, Gong Chen",
    },
    venue: {
      zh: "Behavioral Sciences，SSCI",
      en: "Behavioral Sciences, SSCI",
    },
    role: { zh: "第三作者", en: "Third author" },
    citation: {
      zh: "Wang X, Zhang C, Xu W, Chen S, Chen G. Understanding Well-Being in Daily Life: Informal Social Support, Depression Risk, and Life Satisfaction Among Chinese Older Adults with Disabilities[J]. Behavioral Sciences, 2026, 16(7): 1216. DOI: 10.3390/bs16071216.",
      en: "Wang, X., Zhang, C., Xu, W., Chen, S., & Chen, G. (2026). Understanding well-being in daily life: Informal social support, depression risk, and life satisfaction among Chinese older adults with disabilities. Behavioral Sciences, 16(7), 1216. https://doi.org/10.3390/bs16071216",
    },
    href: "https://doi.org/10.3390/bs16071216",
  },
  {
    id: "spr-2025-family",
    year: 2025,
    group: "cn",
    index: { zh: "CSSCI / AMI", en: "CSSCI / AMI" },
    tags: ["cssci", "ami", "journal", "reprint"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "制度缺位与能力透支：中国家庭主体功能变迁逻辑及社会责任重构",
      en: "Institutional Absence and Overstretched Capacity: The Changing Logic of Chinese Families’ Primary Functions and the Reconstruction of Social Responsibility",
    },
    authors: {
      zh: "陈功, 许文虎, 陈昱天",
      en: "Gong Chen, Wenhu Xu, Yutian Chen",
    },
    venue: {
      zh: "社会政策研究，CSSCI、AMI；人大复印报刊资料全文转载",
      en: "Social Policy Research, CSSCI, AMI; reprinted in full by RUC Information Center for Social Sciences",
    },
    role: { zh: "第二作者（学生第一作者）", en: "Second author (first student author)" },
    citation: {
      zh: "陈功, 许文虎, 陈昱天. 制度缺位与能力透支：中国家庭主体功能变迁逻辑及社会责任重构[J]. 社会政策研究, 2025(3). 人大复印报刊资料全文转载, 2025(9).",
      en: "Chen, G., Xu, W., & Chen, Y. (2025). Institutional absence and overstretched capacity: The changing logic of Chinese families’ primary functions and the reconstruction of social responsibility. Social Policy Research, (3). Reprinted in full in RUC Information Center for Social Sciences, 2025(9).",
    },
    href: "http://sociologyol.ruc.edu.cn/shxyj/fzshx/shzc/7356995c1e6548c4a1595f83ede4070e.htm",
  },
  {
    id: "healthcare-2025-mortality",
    year: 2025,
    group: "wos",
    index: { zh: "SSCI / SCIE", en: "SSCI / SCIE" },
    tags: ["ssci", "scie", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "中国中老年人全因死亡的社会人口学与健康相关风险因素：一项队列研究",
      en: "A Cohort of Sociodemographic and Health-Related Risk Factors for All-Cause Mortality in Middle-Aged and Older Adults in China",
    },
    authors: {
      zh: "Wenhu Xu, Hang Zhu, Yutian Chen, Qianyi Zhang, Zhinan Liu, Gong Chen",
      en: "Wenhu Xu, Hang Zhu, Yutian Chen, Qianyi Zhang, Zhinan Liu, Gong Chen",
    },
    venue: {
      zh: "Healthcare，SSCI / SCIE",
      en: "Healthcare, SSCI / SCIE",
    },
    role: { zh: "第一作者；通讯作者 Gong Chen", en: "First author; corresponding author Gong Chen" },
    citation: {
      zh: "Xu W, Zhu H, Chen Y, Zhang Q, Liu Z, Chen G. A Cohort of Sociodemographic and Health-Related Risk Factors for All-Cause Mortality in Middle-Aged and Older Adults in China[J]. Healthcare, 2025, 13(17): 2104. DOI: 10.3390/healthcare13172104.",
      en: "Xu, W., Zhu, H., Chen, Y., Zhang, Q., Liu, Z., & Chen, G. (2025). A cohort of sociodemographic and health-related risk factors for all-cause mortality in middle-aged and older adults in China. Healthcare, 13(17), 2104. https://doi.org/10.3390/healthcare13172104",
    },
    href: "https://doi.org/10.3390/healthcare13172104",
  },
  {
    id: "su-2025-ofdi",
    year: 2025,
    group: "wos",
    index: { zh: "SSCI / SCIE", en: "SSCI / SCIE" },
    tags: ["ssci", "scie", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "一带一路背景下企业对外直接投资对绿色创新的影响分析",
      en: "Analysis of the Impact of Outward Foreign Direct Investment of Corporations on Green Innovation in the Context of the Belt and Road Initiative",
    },
    authors: {
      zh: "Yutian Chen, Gong Chen, Wenhu Xu",
      en: "Yutian Chen, Gong Chen, Wenhu Xu",
    },
    venue: {
      zh: "Sustainability，SSCI / SCIE",
      en: "Sustainability, SSCI / SCIE",
    },
    role: { zh: "第三作者；通讯作者 Gong Chen", en: "Third author; corresponding author Gong Chen" },
    citation: {
      zh: "Chen Y, Chen G, Xu W. Analysis of the Impact of Outward Foreign Direct Investment of Corporations on Green Innovation in the Context of the Belt and Road Initiative[J]. Sustainability, 2025, 17(9): 3773. DOI: 10.3390/su17093773.",
      en: "Chen, Y., Chen, G., & Xu, W. (2025). Analysis of the impact of outward foreign direct investment of corporations on green innovation in the context of the Belt and Road Initiative. Sustainability, 17(9), 3773. https://doi.org/10.3390/su17093773",
    },
    href: "https://doi.org/10.3390/su17093773",
  },
  {
    id: "bs-2025-friendship",
    year: 2025,
    group: "wos",
    index: { zh: "SSCI", en: "SSCI" },
    tags: ["ssci", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "亲密友谊与主观幸福感的纵向关系：人际信任与领悟社会支持的链式中介",
      en: "The Longitudinal Relationship Between Close Friendship and Subjective Well-Being: The Chain Mediation Model of Interpersonal Trust and Perceived Social Support",
    },
    authors: {
      zh: "Runqing Li, Wenhu Xu, Hongyu Nie, Weida Zhang",
      en: "Runqing Li, Wenhu Xu, Hongyu Nie, Weida Zhang",
    },
    venue: {
      zh: "Behavioral Sciences，SSCI",
      en: "Behavioral Sciences, SSCI",
    },
    role: { zh: "第二作者；通讯作者 Weida Zhang", en: "Second author; corresponding author Weida Zhang" },
    citation: {
      zh: "Li R, Xu W, Nie H, Zhang W. The Longitudinal Relationship Between Close Friendship and Subjective Well-Being: The Chain Mediation Model of Interpersonal Trust and Perceived Social Support[J]. Behavioral Sciences, 2025, 15(4): 480. DOI: 10.3390/bs15040480.",
      en: "Li, R., Xu, W., Nie, H., & Zhang, W. (2025). The longitudinal relationship between close friendship and subjective well-being: The chain mediation model of interpersonal trust and perceived social support. Behavioral Sciences, 15(4), 480. https://doi.org/10.3390/bs15040480",
    },
    href: "https://doi.org/10.3390/bs15040480",
  },
  {
    id: "pmbda-2025-mental",
    year: 2025,
    group: "ei",
    index: { zh: "EI 会议", en: "EI conference" },
    tags: ["eiConf", "conference"],
    pubLang: "en",
    type: { zh: "会议论文", en: "Conference paper" },
    title: {
      zh: "中国中老年人精神疾病的患病率与经济负担：人工智能在医疗负担预测中的作用",
      en: "Prevalence and Economic Burden of Mental Illness Among Middle-Aged and Older Adults in China: The Role of Artificial Intelligence in Predicting Healthcare Burden",
    },
    authors: {
      zh: "Yutian Chen, Wenhu Xu, Zhinan Liu, Hang Zhu, Gong Chen",
      en: "Yutian Chen, Wenhu Xu, Zhinan Liu, Hang Zhu, Gong Chen",
    },
    venue: {
      zh: "PMBDA 2024，EI 会议",
      en: "PMBDA 2024, EI conference",
    },
    role: { zh: "第二作者；通讯作者 Gong Chen", en: "Second author; corresponding author Gong Chen" },
    citation: {
      zh: "Chen Y, Xu W, Liu Z, Zhu H, Chen G. Prevalence and Economic Burden of Mental Illness Among Middle-Aged and Older Adults in China: The Role of Artificial Intelligence in Predicting Healthcare Burden[C]//Proceedings of the 2024 4th International Conference on Public Management and Big Data Analysis (PMBDA 2024). Dordrecht: Atlantis Press, 2025. DOI: 10.2991/978-94-6463-656-7_14.",
      en: "Chen, Y., Xu, W., Liu, Z., Zhu, H., & Chen, G. (2025). Prevalence and economic burden of mental illness among middle-aged and older adults in China: The role of artificial intelligence in predicting healthcare burden. In Proceedings of the 2024 4th International Conference on Public Management and Big Data Analysis (PMBDA 2024). Atlantis Press. https://doi.org/10.2991/978-94-6463-656-7_14",
    },
    href: "https://doi.org/10.2991/978-94-6463-656-7_14",
  },
  {
    id: "isas-2025-fall",
    year: 2025,
    group: "ei",
    index: { zh: "EI 会议", en: "EI conference" },
    tags: ["eiConf", "conference"],
    pubLang: "en",
    type: { zh: "会议论文", en: "Conference paper" },
    title: {
      zh: "基于可穿戴设备与机器学习算法的老年人步态跌倒检测系统",
      en: "A Gait Fall Detection System for the Elderly Based on Wearable Devices and Machine Learning Algorithms",
    },
    authors: {
      zh: "Wenhu Xu, Yutian Chen, Qianyi Zhang, Chengmeng Zhang, Gong Chen, Yang Xiao",
      en: "Wenhu Xu, Yutian Chen, Qianyi Zhang, Chengmeng Zhang, Gong Chen, Yang Xiao",
    },
    venue: {
      zh: "ISAS 2025，IEEE，EI 会议",
      en: "ISAS 2025, IEEE, EI conference",
    },
    role: { zh: "第一作者", en: "First author" },
    citation: {
      zh: "Xu W, Chen Y, Zhang Q, Zhang C, Chen G, Xiao Y. A Gait Fall Detection System for the Elderly Based on Wearable Devices and Machine Learning Algorithms[C]//2025 9th International Symposium on Innovative Approaches in Smart Technologies (ISAS). Gaziantep: IEEE, 2025: 1-5. DOI: 10.1109/ISAS66241.2025.11101923.",
      en: "Xu, W., Chen, Y., Zhang, Q., Zhang, C., Chen, G., & Xiao, Y. (2025). A gait fall detection system for the elderly based on wearable devices and machine learning algorithms. In 2025 9th International Symposium on Innovative Approaches in Smart Technologies (ISAS) (pp. 1–5). IEEE. https://doi.org/10.1109/ISAS66241.2025.11101923",
    },
    href: "https://doi.org/10.1109/ISAS66241.2025.11101923",
  },
  {
    id: "csnt-2025-speech",
    year: 2025,
    group: "ei",
    index: { zh: "EI 会议", en: "EI conference" },
    tags: ["eiConf", "conference"],
    pubLang: "en",
    type: { zh: "会议论文", en: "Conference paper" },
    title: {
      zh: "智能语音识别技术在无障碍人机交互中的应用研究",
      en: "Application and Research of Intelligent Speech Recognition Technology in Barrier-Free Human-Computer Interaction",
    },
    authors: {
      zh: "Wenhu Xu, Zhinan Liu, Shuhan Miao, Hang Zhu, Jianze Fang, Gong Chen, Yang Xiao",
      en: "Wenhu Xu, Zhinan Liu, Shuhan Miao, Hang Zhu, Jianze Fang, Gong Chen, Yang Xiao",
    },
    venue: {
      zh: "CSNT 2025，IEEE，EI 会议",
      en: "CSNT 2025, IEEE, EI conference",
    },
    role: { zh: "第一作者", en: "First author" },
    citation: {
      zh: "Xu W, Liu Z, Miao S, Zhu H, Fang J, Chen G, Xiao Y. Application and Research of Intelligent Speech Recognition Technology in Barrier-Free Human-Computer Interaction[C]//2025 IEEE 14th International Conference on Communication Systems and Network Technologies (CSNT). Bhopal: IEEE, 2025: 1079-1085. DOI: 10.1109/CSNT64827.2025.10968167.",
      en: "Xu, W., Liu, Z., Miao, S., Zhu, H., Fang, J., Chen, G., & Xiao, Y. (2025). Application and research of intelligent speech recognition technology in barrier-free human-computer interaction. In 2025 IEEE 14th International Conference on Communication Systems and Network Technologies (CSNT) (pp. 1079–1085). IEEE. https://doi.org/10.1109/CSNT64827.2025.10968167",
    },
    href: "https://doi.org/10.1109/CSNT64827.2025.10968167",
  },
  {
    id: "ptp-2024-silver",
    year: 2024,
    group: "cn",
    index: { zh: "北大核心 / AMI", en: "PKU Core / AMI" },
    tags: ["pku", "ami", "journal"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "发展我国银发经济面临的挑战和优化路径研究",
      en: "Research on the Challenges Facing the Development of China’s Silver Economy and Paths for Optimization",
    },
    authors: {
      zh: "许文虎, 张乐兮, 张颜, 等",
      en: "Wenhu Xu, Zhang Lexi, Zhang Yan, et al.",
    },
    venue: {
      zh: "价格理论与实践，北大核心、AMI",
      en: "Price: Theory & Practice, PKU Core, AMI",
    },
    role: { zh: "第一作者", en: "First author" },
    citation: {
      zh: "许文虎, 张乐兮, 张颜, 等. 发展我国银发经济面临的挑战和优化路径研究[J]. 价格理论与实践, 2024(11): 44-51.",
      en: "Xu, W., Zhang, L., Zhang, Y., et al. (2024). Research on the challenges facing the development of China’s silver economy and paths for optimization. Price: Theory & Practice, (11), 44–51.",
    },
    href: "",
  },
  {
    id: "chsm-2023-insurance",
    year: 2023,
    group: "cn",
    index: { zh: "北大核心", en: "PKU Core" },
    tags: ["pku", "journal"],
    pubLang: "zh",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "分级诊疗视角下医疗保险对中老年人医疗负担的影响研究",
      en: "Research on the Impact of Medical Insurance on the Medical Burden of Middle-Aged and Older Adults from the Perspective of Hierarchical Diagnosis and Treatment",
    },
    authors: {
      zh: "许文虎, 任浩, 刘晓瑞, 张新辉, 陈功",
      en: "Wenhu Xu, Hao Ren, Xiaorui Liu, Xinhui Zhang, Gong Chen",
    },
    venue: {
      zh: "中国卫生事业管理，北大核心",
      en: "Chinese Health Service Management, PKU core",
    },
    role: { zh: "第一作者", en: "First author" },
    citation: {
      zh: "许文虎, 任浩, 刘晓瑞, 张新辉, 陈功. 分级诊疗视角下医疗保险对中老年人医疗负担的影响研究[J]. 中国卫生事业管理, 2023(4): 282-288.",
      en: "Xu, W., Ren, H., Liu, X., Zhang, X., & Chen, G. (2023). Research on the impact of medical insurance on the medical burden of middle-aged and older adults from the perspective of hierarchical diagnosis and treatment. Chinese Health Service Management, (4), 282–288.",
    },
    href: "",
  },
  {
    id: "healthcare-2023-sleep",
    year: 2023,
    group: "wos",
    index: { zh: "SSCI / SCIE", en: "SSCI / SCIE" },
    tags: ["ssci", "scie", "journal"],
    pubLang: "en",
    type: { zh: "期刊论文", en: "Journal article" },
    title: {
      zh: "厘清关联：老年人运动习惯与睡眠质量的关系探索",
      en: "Unraveling the Nexus: Exploring the Relationship between Exercise Habits and Sleep Quality in Older Adults",
    },
    authors: {
      zh: "Wenhu Xu, Jianze Fang, Long Chen, Dongmin Wang, Chengye Huang, Tiange Huang, Chao Guo",
      en: "Wenhu Xu, Jianze Fang, Long Chen, Dongmin Wang, Chengye Huang, Tiange Huang, Chao Guo",
    },
    venue: {
      zh: "Healthcare，SSCI / SCIE",
      en: "Healthcare, SSCI / SCIE",
    },
    role: { zh: "第一作者；通讯作者 Dongmin Wang", en: "First author; corresponding author Dongmin Wang" },
    citation: {
      zh: "Xu W, Fang J, Chen L, Wang D, Huang C, Huang T, Guo C. Unraveling the Nexus: Exploring the Relationship between Exercise Habits and Sleep Quality in Older Adults[J]. Healthcare, 2023, 11(20): 2759. DOI: 10.3390/healthcare11202759.",
      en: "Xu, W., Fang, J., Chen, L., Wang, D., Huang, C., Huang, T., & Guo, C. (2023). Unraveling the nexus: Exploring the relationship between exercise habits and sleep quality in older adults. Healthcare, 11(20), 2759. https://doi.org/10.3390/healthcare11202759",
    },
    href: "https://doi.org/10.3390/healthcare11202759",
  },
  {
    id: "cpn-2025-retirement",
    year: 2025,
    group: "press",
    index: { zh: "国家级报刊", en: "National newspaper" },
    tags: ["press", "newspaper"],
    pubLang: "zh",
    type: { zh: "报刊", en: "Newspaper article" },
    title: {
      zh: "以渐进式延迟退休释放人才红利",
      en: "Releasing the Talent Dividend through Gradual Delayed Retirement",
    },
    authors: {
      zh: "陈功, 许文虎, 陈昱天",
      en: "Gong Chen, Wenhu Xu, Yutian Chen",
    },
    venue: {
      zh: "中国人口报",
      en: "China Population News",
    },
    role: { zh: "第二作者", en: "Second author" },
    citation: {
      zh: "陈功, 许文虎, 陈昱天. 以渐进式延迟退休释放人才红利[N]. 中国人口报, 2025-01-23.",
      en: "Chen, G., Xu, W., & Chen, Y. (2025, January 23). Releasing the talent dividend through gradual delayed retirement. China Population News.",
    },
    href: "https://jkb.com.cn/rkb/lilun/2025/0123/500568.html",
  },
  {
    id: "cpn-2025-timesaving",
    year: 2025,
    group: "press",
    index: { zh: "国家级报刊", en: "National newspaper" },
    tags: ["press", "newspaper"],
    pubLang: "zh",
    type: { zh: "报刊", en: "Newspaper article" },
    title: {
      zh: "人工智能驱动“时间储蓄”创新",
      en: "AI-Driven Innovation in “Time Savings” for Volunteer Elder Care",
    },
    authors: {
      zh: "陈功, 许文虎, 陈昱天",
      en: "Gong Chen, Wenhu Xu, Yutian Chen",
    },
    venue: {
      zh: "中国人口报",
      en: "China Population News",
    },
    role: { zh: "第二作者", en: "Second author" },
    citation: {
      zh: "陈功, 许文虎, 陈昱天. 人工智能驱动“时间储蓄”创新[N]. 中国人口报, 2025-08-13.",
      en: "Chen, G., Xu, W., & Chen, Y. (2025, August 13). AI-driven innovation in “time savings” for volunteer elder care. China Population News.",
    },
    href: "https://jkb.com.cn/rkb/lilun/2025/0813/504991.html",
  },
  {
    id: "cdsd-2024-timebank",
    year: 2025,
    group: "other",
    index: { zh: "国际会议", en: "International conference" },
    tags: ["conference"],
    pubLang: "en",
    type: { zh: "会议论文", en: "Conference paper" },
    title: {
      zh: "时间之流的力量：东营时间银行作为社会治理创新与养老服务的桥梁",
      en: "The Power of Time Flow: Dongying’s Time Banking as a Bridge between Social Governance Innovation and Elderly Care",
    },
    authors: {
      zh: "Qianyi Zhang, Wenhu Xu, Yimeng Peng, Gong Chen",
      en: "Qianyi Zhang, Wenhu Xu, Yimeng Peng, Gong Chen",
    },
    venue: {
      zh: "CDSD 2024，Atlantis Press",
      en: "CDSD 2024, Atlantis Press",
    },
    role: { zh: "第二作者；通讯作者 Gong Chen", en: "Second author; corresponding author Gong Chen" },
    citation: {
      zh: "Zhang Q, Xu W, Peng Y, Chen G. The Power of Time Flow: Dongying’s Time Banking as a Bridge between Social Governance Innovation and Elderly Care[C]//Proceedings of the 4th International Conference on Culture, Design and Social Development (CDSD 2024). Dordrecht: Atlantis Press, 2025: 450-455. DOI: 10.2991/978-2-38476-380-1_50.",
      en: "Zhang, Q., Xu, W., Peng, Y., & Chen, G. (2025). The power of time flow: Dongying’s time banking as a bridge between social governance innovation and elderly care. In Proceedings of the 4th International Conference on Culture, Design and Social Development (CDSD 2024) (pp. 450–455). Atlantis Press. https://doi.org/10.2991/978-2-38476-380-1_50",
    },
    href: "https://doi.org/10.2991/978-2-38476-380-1_50",
  },
  {
    id: "ijcai-2022-aidbei",
    year: 2022,
    group: "other",
    index: { zh: "国际会议工作坊", en: "Workshop paper" },
    tags: ["conference"],
    pubLang: "en",
    type: { zh: "会议论文", en: "Conference paper" },
    title: {
      zh: "面向残疾人的人工智能机遇与挑战：基于不同类型助残人工智能技术案例的分析",
      en: "Opportunities and Challenges of AI for People with Disabilities: Analysis Based on Different Types of Disabled-oriented AI Technology Cases",
    },
    authors: {
      zh: "Chengmeng Zhang, Wenhu Xu",
      en: "Chengmeng Zhang, Wenhu Xu",
    },
    venue: {
      zh: "IJCAI 2022 AIDBEI 工作坊",
      en: "IJCAI 2022 AIDBEI workshop",
    },
    role: { zh: "第二作者", en: "Second author" },
    citation: {
      zh: "Zhang C, Xu W. Opportunities and Challenges of AI for People with Disabilities: Analysis Based on Different Types of Disabled-oriented AI Technology Cases[C]//IJCAI 2022 Workshop on Artificial Intelligence—Diversity, Belonging, Equity, and Inclusion (AIDBEI). Vienna, 2022.",
      en: "Zhang, C., & Xu, W. (2022). Opportunities and challenges of AI for people with disabilities: Analysis based on different types of disabled-oriented AI technology cases. Paper presented at the IJCAI 2022 Workshop on Artificial Intelligence—Diversity, Belonging, Equity, and Inclusion (AIDBEI), Vienna, Austria.",
    },
    href: "https://kdd.cs.ksu.edu/Workshops/IJCAI-2022-AIDBEI/",
  },
  {
    id: "ecust-2022-timebank",
    year: 2022,
    group: "book",
    index: { zh: "学术著作", en: "Academic book" },
    tags: ["book"],
    pubLang: "zh",
    type: { zh: "学术著作", en: "Academic book" },
    title: {
      zh: "中国时间银行发展研究报告",
      en: "China Time Bank Development Report",
    },
    authors: {
      zh: "许文虎",
      en: "Wenhu Xu",
    },
    venue: {
      zh: "华东理工大学出版社",
      en: "East China University of Science and Technology Press",
    },
    role: { zh: "编委", en: "Editorial board" },
    citation: {
      zh: "中国时间银行发展研究报告[M]. 上海: 华东理工大学出版社, 2022.",
      en: "China Time Bank Development Report. (2022). East China University of Science and Technology Press.",
    },
  },
];

export const toolsPage = {
  kicker: { zh: "工具", en: "Tools" },
  title: { zh: "调研工具", en: "Fieldwork tools" },
  aside: {
    zh: "长沙、武汉四次时间银行调研里用过的问卷和访谈办法。这些是给 CTIMES 收的。",
    en: "The questionnaires and interview notes from four time-bank rounds in Changsha and Wuhan. Collected for CTIMES.",
  },
};

export const tools = [
  {
    index: "01",
    category: { zh: "问卷", en: "Questionnaires" },
    name: { zh: "三类问卷", en: "Three questionnaires" },
    version: { zh: "组织运营者 · 服务提供者 · 服务接受者", en: "Operators, providers, and recipients" },
    stack: "Tablet · Spreadsheet",
    summary: {
      zh: "四次都按角色分卷，不合成一张总表。运营者问站点怎么派人、怎么记账；提供者问为什么继续做、积分是否相符；接受者问服务有没有对上、账能不能查。同一组问题在长沙和武汉各做了两轮。",
      en: "All four rounds used separate forms by role, not one combined sheet. Operators were asked how the site assigns people and keeps records; providers why they continue and whether credits match the work; recipients whether the service fit and whether the account can be checked. The same items were used twice in Changsha and twice in Wuhan.",
    },
    links: [
      { label: { zh: "调研备忘", en: "Field notes" }, href: "/blog" },
    ],
    features: [
      {
        label: { zh: "按角色分开", en: "By role" },
        text: { zh: "提供者和接受者回答的不是同一件事，所以不并成一个满意度总分。", en: "Providers and recipients are not answering the same questions, so the forms are not collapsed into one satisfaction score." },
      },
      {
        label: { zh: "平板面访", en: "Tablet interviews" },
        text: { zh: "现场用平板填。听力、方言或题意不清楚时，访员读题、代填。", en: "Completed on a tablet in the field. If hearing, dialect, or wording gets in the way, the interviewer reads the item and fills it in." },
      },
      {
        label: { zh: "四轮对照", en: "Four rounds" },
        text: { zh: "继续参与、积分是否相符、记录能不能核对，四次尽量问同一组问题。", en: "Continued participation, whether credits match the work, and whether records can be checked were asked in the same way across rounds." },
      },
    ],
  },
  {
    index: "02",
    category: { zh: "访谈", en: "Interviews" },
    name: { zh: "访谈与录音编码", en: "Interviews and audio coding" },
    version: { zh: "当晚整理", en: "Written up the same day" },
    stack: "Audio · Text",
    summary: {
      zh: "问卷之后补访谈。第一次长沙看兑换少为什么人还在做；第二次武汉看存折、台账和线上记录怎么并用；第三次长沙看队伍大了以后计分能不能说清任务差别；第四次武汉补问服务接受者这一侧。",
      en: "Interviews follow the questionnaires. Round 1 in Changsha asked why people keep volunteering when redemption is rare; round 2 in Wuhan how passbooks, ledgers, and online records are used together; round 3 in Changsha whether credits can still explain different tasks after the sample grew; round 4 in Wuhan added people who receive services.",
    },
    links: [
      { label: { zh: "调研备忘", en: "Field notes" }, href: "/blog" },
    ],
    features: [
      {
        label: { zh: "原话和判断分开", en: "Speech kept apart" },
        text: { zh: "当天把原话、现场情况和事后推断分成三栏，避免隔天混在一起。", en: "Quoted speech, the setting, and later inferences go in separate columns the same day, so they are not mixed later." },
      },
      {
        label: { zh: "录音编码", en: "Audio coding" },
        text: { zh: "按需求怎么进来、谁在记账、兑换怎么发生、有没有人退出编码。", en: "Coded for how requests come in, who keeps the record, how redemption happens, and whether anyone has left." },
      },
      {
        label: { zh: "编号匿名", en: "Anonymised" },
        text: { zh: "材料用编号，不写姓名。", en: "Materials use codes, not names." },
      },
    ],
  },
];

export const teachingPage = {
  kicker: { zh: "教学", en: "Teaching" },
  title: { zh: "教学论文与案例", en: "Teaching papers and cases" },
  aside: {
    zh: "参与撰写的教学论文，以及已结项的主题案例。",
    en: "Teaching papers written with colleagues, and a completed theme case.",
  },
};

export const courses = [
  {
    id: "case-zt-2410001009",
    term: { zh: "2026.10", en: "2026.10" },
    level: { zh: "主题案例", en: "Theme case" },
    title: {
      zh: "AI for Community：基于社工研究生实践课程的数智化社区治理模式探索",
      en: "AI for Community: Exploring a Digital-Intelligent Community Governance Model Based on a Social Work Graduate Practice Course",
    },
    authors: { zh: "陈功、李玥、许文虎、陈昱天", en: "Gong Chen, Yue Li, Wenhu Xu, Yutian Chen" },
    text: {
      zh: "中国专业学位案例中心2024年度主题案例，编号 ZT-2410001009。出自项目《AI for Community：教育与社区养老服务的数字赋能智慧系统》，首席专家陈功。2026年10月13日结项。",
      en: "2024 theme case of the China Professional Degree Case Center, no. ZT-2410001009. From the project “AI for Community: a digital empowerment system for education and community eldercare,” PI Gong Chen. Closed 13 October 2026.",
    },
  },
  {
    id: "pku-teaching-8-first",
    term: { zh: "2025.11", en: "2025.11" },
    level: { zh: "教学论文 · 一等奖", en: "Teaching paper · First prize" },
    title: {
      zh: "AI for Community 2.0：人物画像驱动的社会工作精准化劳动教育转型",
      en: "AI for Community 2.0: Persona-Driven Transformation of Precision Labor Education in Social Work",
    },
    authors: { zh: "陈功、许文虎、张宇庭、蒋清华", en: "Gong Chen, Wenhu Xu, Yuting Zhang, Qinghua Jiang" },
    text: {
      zh: "北京大学第八届创新教学论文评选，一等奖",
      en: "Eighth Peking University Innovative Teaching Paper Award, first prize",
    },
  },
  {
    id: "pku-teaching-7-first",
    term: { zh: "2024.12", en: "2024.12" },
    level: { zh: "教学论文 · 一等奖", en: "Teaching paper · First prize" },
    title: {
      zh: "AI for Community：基于社工研究生实践课程的数智化社区治理模式探索",
      en: "AI for Community: Exploring a Digital-Intelligent Community Governance Model Based on a Social Work Graduate Practice Course",
    },
    authors: { zh: "陈功、许文虎、陈昱天、李玥", en: "Gong Chen, Wenhu Xu, Yutian Chen, Yue Li" },
    text: {
      zh: "北京大学第七届创新教学论文评选，一等奖",
      en: "Seventh Peking University Innovative Teaching Paper Award, first prize",
    },
  },
  {
    id: "pku-teaching-7-second",
    term: { zh: "2024.12", en: "2024.12" },
    level: { zh: "教学论文 · 二等奖", en: "Teaching paper · Second prize" },
    title: {
      zh: "基于人本视角的社工实践教学方案：交互式系统在多元社会治理中的应用",
      en: "A Human-Centered Scheme for Social Work Practice Teaching: Interactive Systems in Plural Social Governance",
    },
    authors: { zh: "刘尚君、陈功、许文虎、缪姝涵", en: "Shangjun Liu, Gong Chen, Wenhu Xu, Shuhan Miao" },
    text: {
      zh: "北京大学第七届创新教学论文评选，二等奖",
      en: "Seventh Peking University Innovative Teaching Paper Award, second prize",
    },
  },
];

export const blogPage = {
  kicker: { zh: "博客", en: "Blog" },
  title: { zh: "调研备忘", en: "Field notes" },
  aside: {
    zh: "长沙两次、武汉两次。这四次是去给 CTIMES 收材料。",
    en: "Twice in Changsha, twice in Wuhan. These four trips were to collect material for CTIMES.",
  },
};

export const posts = [
  {
    slug: "wuhan-round-4",
    date: "2026.07.16",
    tag: { zh: "第四次 · 武汉", en: "Round 4 · Wuhan" },
    title: { zh: "补问服务接受者", en: "Adding people who receive services" },
    excerpt: {
      zh: "7月13日至16日再去武汉。百步亭、塔子湖街道、金桥社区社会工作服务站、劳动街道惠中社区。事情办成了，和账记得清，不是同一问。",
      en: "Back in Wuhan, 13–16 July. Baibuting, Tazihu, the Jinqiao social-work station, and Huizhong on Laodong subdistrict. Getting the job done and being able to see the account are not the same question.",
    },
    body: [
      {
        zh: "7月13日至16日再去武汉，地点在百步亭、塔子湖街道、金桥社区社会工作服务站，以及劳动街道惠中社区。第二次已经看过组织怎么派人和存折怎么记。这一轮把问卷和访谈更多留给服务接受者。",
        en: "We returned to Wuhan from 13 to 16 July, at Baibuting, Tazihu subdistrict, the Jinqiao community social-work station, and Huizhong community on Laodong subdistrict. Round 2 had already covered how work is assigned and how passbooks are kept. This round gave more of the questionnaires and interviews to people who receive services.",
      },
      {
        zh: "探访、代办比较容易排上；陪诊和长期照料要看人手，也要看出了事谁负责。纸质登记、工作人员代办和线上打卡仍在一起用。会用手机的人自己能查，不会用的人还是靠人工记上一笔。",
        en: "Visits and errands are easier to roster. Accompanying someone to a clinic, or longer care, depends on who is available and who takes responsibility if something goes wrong. Paper records, staff filling in for someone, and online check-ins are still used together. People who use a phone can look up their own record; others still need someone to write it down.",
      },
      {
        zh: "接受者清楚谁来帮过自己，却不一定知道服务怎么确认、积分记到哪里、以后能不能用。服务对上了，不等于账户这边也看清楚了。第二次武汉看到的组织链在这一轮还能对上。接受者这一端能不能查到账，是这一轮才补上的。",
        en: "Recipients often know who came to help, and still may not know how the visit was confirmed, where the credits went, or whether they can be used later. A service that fit is not the same as an account that can be checked. The organising chain from round 2 still showed up; what was missing was whether recipients can see the record.",
      },
    ],
  },
  {
    slug: "changsha-round-3",
    date: "2026.07.13",
    tag: { zh: "第三次 · 长沙", en: "Round 3 · Changsha" },
    title: { zh: "队伍大了以后", en: "After the teams grew" },
    excerpt: {
      zh: "6月15日至7月13日再去长沙，把样本做大。华月湖、云溪湾、仰天湖、碧沙湖、滨汇，以及新绿、坤元两家社工机构。计分能不能说清任务差别，成了这一轮要问的事。",
      en: "Back in Changsha, 15 June to 13 July, with a larger sample. Huayuehu, Yunxiwan, Yangtianhu, Bishahu, Binhui, and the Xinlü and Kunyuan social-work agencies. This round asked whether credits can still explain different kinds of work.",
    },
    body: [
      {
        zh: "6月15日至7月13日再去长沙。北京大学人口研究所牵头，湖南女子学院、湘潭大学一起做。走访华月湖、云溪湾、仰天湖、碧沙湖、滨汇五个社区，以及新绿、坤元两家社工机构。第一次样本小，接受者尤其少，这一轮把两边都补上。",
        en: "We returned to Changsha from 15 June to 13 July. The Institute of Population Research at Peking University led the work, with Hunan Women’s University and Xiangtan University. The sites were Huayuehu, Yunxiwan, Yangtianhu, Bishahu, and Binhui, plus two social-work agencies, Xinlü and Kunyuan. Round 1 had been small, especially on the recipient side; this round added both.",
      },
      {
        zh: "社区仍然靠网格和熟人把人叫来，活动也还能排上。新的问题在计分。陪诊有路途、等候和意外；入户要进别人家里；一般活动按次数好算。统一记一小时，站点之间的说法并不一样，有的靠负责人临时加分或发礼品补上。",
        en: "Neighbourhood grids and people who already know one another still bring volunteers in, and activities can still be rostered. The new problem is scoring. A clinic trip includes travel, waiting, and the chance of an accident; a home visit means entering someone’s house; ordinary activities are easier to count. Sites do not explain one recorded hour in the same way, and some make up the difference with extra points or a gift from whoever is in charge that day.",
      },
      {
        zh: "熟人结对派得快，不在群里、不公开求助的人可能进不来。愿意继续做的结构还在，但计分、复查和风险要单独说清楚，不能只靠把队伍再扩一轮。",
        en: "Pairing people who already know one another is fast. People who are not in the chat group, or who will not ask for help in public, may never enter the network. People still stay; scoring, review, and risk have to be stated on their own, and cannot be left to another round of recruitment.",
      },
    ],
  },
  {
    slug: "wuhan-round-2",
    date: "2026.01.19",
    tag: { zh: "第二次 · 武汉", en: "Round 2 · Wuhan" },
    title: { zh: "存折拿在手里", en: "A passbook in the hand" },
    excerpt: {
      zh: "1月12日至19日在春和、百步亭，与武汉理工大学一起做。纸质存折、人工台账和线上记录一起用。行前把长沙已经碰到的情况带进培训。",
      en: "12–19 January at Chunhe and Baibuting, with Wuhan University of Technology. Paper passbooks, staff ledgers, and online records are used together. The Changsha round was built into the briefing.",
    },
    body: [
      {
        zh: "第二次和长沙第一次赶在同一周，1月12日至19日，地点在武汉春和社区和百步亭。人口所与武汉理工大学一起做。行前培训讲三类问卷、访谈和录音编码，也把长沙已经碰到的情况说进去：兑换不多，人还在做，进门以后不要先从账户讲起。",
        en: "Round 2 ran in the same week as the first Changsha round, 12–19 January, at Chunhe and Baibuting in Wuhan, with Wuhan University of Technology. The briefing covered the three questionnaires, interviews, and audio coding, and what Changsha had already shown: redemption is uncommon, people still keep volunteering, and the conversation should not start with the account.",
      },
      {
        zh: "武汉这边，受访者经常先拿出存折。服务日期一笔一笔记着，兑换时再划掉。纸质存折方便老人自己看，人工台账用来补记和改错，线上平台用来汇总。三种记法同时在用。漏记的不只是分，也包括这件事有没有被认下来。",
        en: "In Wuhan, people often brought out a passbook first. Service dates are written in, and credits are struck out when they are redeemed. The paper book is easy for an older person to see; the staff ledger is used to add and correct entries; the online platform is used to add them up. All three are in use at once. A missed entry is not only missing points; it is also work that was never acknowledged.",
      },
      {
        zh: "兑换并不频繁。公开表扬和社区承认还在维持参与。这一轮要看的是：账户在很少兑的时候，靠什么还能被信任。谁有权改记录、改错找谁，比账户上的数字更先要问清。",
        en: "Redemption is not frequent. Public thanks and recognition from the neighbourhood still keep people coming. This round asked what makes the account trusted when it is rarely cashed in. Who may change a record, and whom to see when it is wrong, had to be asked before the balance on the page.",
      },
    ],
  },
  {
    slug: "changsha-round-1",
    date: "2026.01.12",
    tag: { zh: "第一次 · 长沙", en: "Round 1 · Changsha" },
    title: { zh: "兑换少，人还在做", en: "Little redemption, people still stay" },
    excerpt: {
      zh: "1月12日至19日。积分一年难得兑几次，志愿还在转。问卷从这一轮起就分成运营者、提供者、接受者三份。",
      en: "12–19 January. Credits are rarely redeemed in a given year, and volunteering continues. From this round the questionnaires were split into operators, providers, and recipients.",
    },
    body: [
      {
        zh: "第一次去长沙，是2026年1月12日至19日。社区已经挂着时间银行的名字，现场更常听到的是志愿服务、积分、帮邻里做事。磨刀、理发、拿药、上门走访，多半先由网格汇总，再按需要的人数找人。",
        en: "The first Changsha round ran from 12 to 19 January 2026. The sites already used the name time bank; what people said more often was volunteering, credits, and helping a neighbour. Knife sharpening, haircuts, collecting medicine, and home visits were usually gathered by the grid first, then staffed by the number of people needed.",
      },
      {
        zh: "积分是服务做完以后才登记。有的站点能兑水果、电风扇，有的当时还没有兑换安排。继续做的人不少，积分规则很少被说成去留的理由。账户要等到事情发生才有内容，现场的起点是谁来召集，不是先开户。",
        en: "Credits were recorded after the work was done. Some sites could redeem fruit or a fan; some had no redemption arrangement yet. Plenty of people kept coming. Credit rules were rarely given as the reason for staying or leaving. The account only has something to show once the work has happened; on site the starting point is who calls people in, not who opens an account.",
      },
      {
        zh: "这一轮把问卷拆成组织运营者、服务提供者、服务接受者三份，后面三次沿用。第一次接受者问得很少，所以后来还要回长沙扩样，并在武汉补需求这一侧。三类问卷和访谈编码写在工具页。",
        en: "From this round the questionnaires were split into operators, providers, and recipients, and the later rounds kept that split. Recipients were few in round 1, which is why we went back to Changsha to enlarge the sample and added the demand side in Wuhan. The three forms and the interview coding are on the tools page.",
      },
    ],
  },
];
