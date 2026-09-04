export type Locale = "zh" | "en";
export type WorkGroup = "enterprise" | "reliability" | "build";

type LocalizedText = Record<Locale, string>;

export type WorkItem = {
  id: string;
  group: WorkGroup;
  title: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  status: LocalizedText;
  tags: string[];
  featured?: boolean;
  confidential?: boolean;
};

export const workGroupCopy: Record<
  WorkGroup,
  { label: LocalizedText; description: LocalizedText }
> = {
  enterprise: {
    label: { zh: "企业 IT 系统", en: "Enterprise IT Systems" },
    description: {
      zh: "把一线运维经验转化为更清楚、可追踪、可以持续维护的工作流。",
      en: "Turning frontline IT operations into clearer, traceable, and maintainable workflows.",
    },
  },
  reliability: {
    label: { zh: "网络与可靠性实践", en: "Network & SRE Practice" },
    description: {
      zh: "用可复现的实验、Runbook 和复盘记录职业转向，而不是只写一句目标。",
      en: "Making the transition visible through reproducible labs, runbooks, and honest retrospectives.",
    },
  },
  build: {
    label: { zh: "独立产品", en: "Independent Builds" },
    description: {
      zh: "用小产品探索 AI、学习工具与个人效率，也记录尚未完成的部分。",
      en: "Small products exploring AI, learning, and personal productivity, including the unfinished parts.",
    },
  },
};

export const workItems: WorkItem[] = [
  {
    id: "it-service-request",
    group: "enterprise",
    title: { zh: "运维工单系统", en: "IT Service Request System" },
    description: {
      zh: "主导基于低代码平台建设内部运维工单系统，用统一入口承接服务请求、记录处理过程并追踪状态。重点不是把表单搬到线上，而是建立更清晰、便于持续维护的工作流程。",
      en: "Led the build of an internal IT service-request system on a low-code platform, creating one place to capture requests, document handling, and follow status.",
    },
    role: { zh: "项目主导 · 开发与运维", en: "Project lead · Delivery & operations" },
    status: { zh: "内部系统 · 已脱敏", en: "Internal system · Anonymized" },
    tags: ["IT Operations", "Workflow Design", "Low-code"],
    featured: true,
    confidential: true,
  },
  {
    id: "asset-inventory",
    group: "enterprise",
    title: { zh: "固定资产盘点系统", en: "Fixed-Asset Inventory System" },
    description: {
      zh: "主导基于低代码平台建设固定资产盘点系统，集中维护资产与盘点记录，让盘点进度和结果更容易回看与核对。",
      en: "Led the build of an internal fixed-asset inventory workflow, bringing asset and inventory records together so progress and results are easier to review.",
    },
    role: { zh: "项目主导 · 流程设计", en: "Project lead · Workflow design" },
    status: { zh: "内部系统 · 已脱敏", en: "Internal system · Anonymized" },
    tags: ["Asset Management", "Data Quality", "Low-code"],
    featured: true,
    confidential: true,
  },
  {
    id: "reliability-lab",
    group: "reliability",
    title: { zh: "2C4G Reliability Lab", en: "2C4G Reliability Lab" },
    description: {
      zh: "把一台 2 核 4G 云服务器建设成私有实验场，练习网络、自动化部署、监控告警、备份恢复和故障复盘，并把过程沉淀为配置、Runbook 与文章。",
      en: "A private cloud-server lab for networking, automated deployment, monitoring, alerting, backup recovery, and incident practice, documented as reproducible notes and runbooks.",
    },
    role: { zh: "个人实验 · 持续建设", en: "Personal lab · Ongoing" },
    status: { zh: "进行中", en: "In progress" },
    tags: ["Linux", "Networking", "Observability", "SRE"],
    featured: true,
  },
  {
    id: "new-concept-english",
    group: "build",
    title: { zh: "新概念英语导学", en: "New Concept English Guide" },
    description: {
      zh: "将课前导学、重点理解和复习组织成更清晰的学习路径，探索 AI 如何辅助内容整理，而不是替代学习。",
      en: "A guided learning tool that organizes lesson previews, key points, and review into a clearer path with AI-assisted content organization.",
    },
    role: { zh: "独立开发", en: "Independent build" },
    status: { zh: "实验项目", en: "Experiment" },
    tags: ["AI", "Learning", "Vibe Coding"],
  },
  {
    id: "git-companion",
    group: "build",
    title: { zh: "Git 工具", en: "Git Companion" },
    description: {
      zh: "把常用但容易忘记的 Git 操作整理成更容易理解和调用的参考工具。",
      en: "A small tool that turns common Git tasks and easy-to-forget commands into a more approachable reference and workflow.",
    },
    role: { zh: "独立开发", en: "Independent build" },
    status: { zh: "原型", en: "Prototype" },
    tags: ["Git", "Developer Tool"],
  },
  {
    id: "expense-tracker",
    group: "build",
    title: { zh: "轻量记账 APK", en: "Lightweight Expense Tracker" },
    description: {
      zh: "面向个人日常记录的轻量 Android 应用，关注快速输入和清晰回顾。",
      en: "A lightweight Android app focused on quick daily expense entries and straightforward review.",
    },
    role: { zh: "独立开发", en: "Independent build" },
    status: { zh: "原型", en: "Prototype" },
    tags: ["Android", "Personal Finance"],
  },
  {
    id: "chat-history-analyzer",
    group: "build",
    title: { zh: "聊天记录分析工具", en: "Chat History Analyzer" },
    description: {
      zh: "从导出的聊天记录中梳理主题、时间和互动线索；公开演示仅使用虚构或脱敏数据。",
      en: "An experiment that turns exported chat records into themes, timelines, and interaction patterns using only synthetic or anonymized demo data.",
    },
    role: { zh: "独立开发", en: "Independent build" },
    status: { zh: "实验项目", en: "Experiment" },
    tags: ["AI", "Data", "Privacy"],
  },
];

export function localize(text: LocalizedText, locale: Locale) {
  return text[locale];
}

export function getWorkByGroup(group: WorkGroup) {
  return workItems.filter((item) => item.group === group);
}
