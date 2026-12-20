export const profile = {
  name: '王哲涛',
  displayName: 'Michael Wang',
  email: 'zhetao_wang@sina.com',
  github: 'https://github.com/michaeleahci',
  bio: '我在上海从事软件开发与架构设计，目前就职于英威达。我为实验室和工厂开发软件，让检测仪器、生产系统和业务平台共享数据。工作之余，我也在探索 AI 检索和智能体工具。',
  education: '贝尔法斯特女王大学 · 电子与电气工程学士',
  certificate: 'AWS Certified Solutions Architect – Associate',
}

export const experience = [
  {
    company: '英威达', english: 'INVISTA', period: '2022.10 — 至今',
    role: '软件工程师 / 架构师',
    detail: '负责 AVEVA PI 与 SampleManager LIMS 的开发和集成，连接 MES、SAP 等生产和业务系统。与全球产品团队协作，在 AWS 上部署应用与数据库。',
  },
  {
    company: '惠普', english: 'HP', period: '2021.10 — 2022.10',
    role: 'Java 开发工程师',
    detail: '为内部销售团队开发订单系统模块，和前端、测试团队协作交付需求变更，并与技术支持团队排查工单问题。',
  },
  {
    company: '小蚁科技', english: 'YI TECHNOLOGY', period: '2020.06 — 2021.08',
    role: '技术支持 / iOS 开发',
    detail: '测试摄像头模组，为用户提供售后技术支持，并使用 Objective-C 参与 iOS 应用开发。',
  },
  {
    company: '星展银行', english: 'DBS BANK', period: '2019.10 — 2020.05',
    role: 'IT 管理员',
    detail: '负责银行内部系统的用户账号管理。',
  },
]

// 前四项为简历中独立列出的项目，另外两项为工作经历中的开发案例。
export const projects = [
  {
    id: 'metro', title: 'METRO', name: 'METRO 采样系统',
    skill: '系统集成', english: 'Integration', period: '2024.01 — 至今',
    summary: '让实验室的分析结果自动同步到生产系统。',
    feature: '从样品创建、接收到分析结果回传，连接实验室、生产现场和 SAP。',
    description: '我开发了样品创建与接收接口，用 EventBus 路由采样事件，并用 Blazor 开发采样模块。分析完成后，实验室系统通过 API 将结果传给 MES 与 SAP。',
    stack: ['C#', 'ASP.NET Core', 'Blazor', 'EventBus'],
    alt: '机械臂夹取实验样品的概念图', featured: true,
  },
  {
    id: 'ecopper', title: 'eCopper', name: 'eCopper 电商平台',
    skill: '全栈开发', english: 'Full Stack', period: '2026.04 — 2026.05',
    summary: '独立搭建在线商城、管理后台与后端服务。',
    feature: '一个个人全栈项目，在同一套服务上构建面向顾客的商城和面向运营人员的后台。',
    description: '我用 React 和 Tailwind CSS 构建商城，使用 Ant Design 搭建管理后台。两端通过 Axios 调用 Express 接口，后端采用 SQLite 保存数据，并用 JWT 完成身份验证。',
    stack: ['React', 'Node.js', 'Express', 'SQLite', 'Ant Design'],
    alt: '精细缠绕的铜线卷概念图', featured: true,
  },
  {
    id: 'basf', title: 'BASF Salt', name: 'BASF 盐项目',
    skill: '云端架构', english: 'Cloud Architecture', period: '2026.04 — 2026.07',
    summary: '在 AWS 上连接工厂实时数据与实验室报表。',
    feature: '将 AVEVA PI 的生产数据和实验室检测结果汇集到 Power BI 报表中。',
    description: '我设计了 PI 数据点位架构，在 AWS 上搭建服务器与 SQL Server 数据库。通过 PI Web API 连接 SampleManager LIMS，并结合 SQL Server 定时作业、存储过程与 Denodo 为报表供数。',
    stack: ['AWS', 'SQL Server', 'PI Web API', 'Power BI'],
    alt: '蓝色暮光中的化工厂概念图', featured: true,
  },
  {
    id: 'anlon', title: 'Anlon Opcon', name: 'Anlon 实验室系统',
    skill: '系统迁移', english: 'Migration', period: '2024.01 — 2024.06',
    summary: '替换旧版 Opcon，接入实验室检测仪器。',
    feature: '为 Anlon 实验室迁移检测流程，把仪器生成的结果文件传入新的 LIMS。',
    description: '我参与旧系统下线并重新配置仪器软件，为检测结果搭建文件传输通道。根据实验室需求定制 LIMS 模块，逐一开发并测试与厂区 MES 的接口。',
    stack: ['C#', '.NET', 'SampleManager LIMS', 'MES'],
    alt: '移液器向试管滴入液体的概念图', featured: true,
  },
  {
    id: 'orders', title: 'HP Orders', name: '惠普销售订单系统',
    skill: '后端开发', english: 'Backend', period: '2021.10 — 2022.10',
    summary: '为内部销售团队开发并维护订单模块。',
    description: '在惠普工作期间，我用 Java 开发内部订单系统模块，与前端和测试人员一起交付变更。处理工单时，我与二线、四线支持团队排查问题，将处理方法整理成共享文档。',
    stack: ['Java', '订单管理', '技术支持'],
    alt: '物流中心包裹传送带概念图',
  },
  {
    id: 'camera', title: 'YI Camera', name: '小蚁相机应用',
    skill: '移动开发', english: 'Mobile', period: '2020.06 — 2021.08',
    summary: '参与 iOS 应用开发与摄像头模组测试。',
    description: '在小蚁科技工作期间，我用 Objective-C 参与 iOS 应用开发，同时测试摄像头模组，处理用户在使用相机过程中遇到的技术问题。',
    stack: ['iOS', 'Objective-C', '硬件测试'],
    alt: '黑色运动相机镜头概念图',
  },
]
