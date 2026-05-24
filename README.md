# NexusAI - AI Data Intelligence Platform

Transform Data Into Actionable Intelligence

NexusAI 是一个 AI 驱动的数据智能平台，帮助数据团队快速完成数据分析、洞察发现和报告制作，将传统数天的分析流程缩短至小时级别。

## 核心价值

| 痛点 | NexusAI 解决方案 | 效果 |
|------|-----------------|------|
| 数据分析依赖人工编写脚本 | AI 驱动的多模式分析引擎 | 分析效率提升 80% |
| 异常检测和趋势预测滞后 | 实时 AI 洞察生成器 | 风险发现提前 2-3 天 |
| 报告制作跨多工具协作 | 拖拽式报告构建器 | 报告制作时间从 4-6 小时降至 1 小时 |

## 功能模块

### Dashboard 实时监控
- KPI 指标卡片（收入、用户、转化率、满意度）
- 多维图表（趋势图、柱状图、饼图）
- 实时活动流

### 多模式数据分析
- 统计分析：描述性统计、相关性分析
- 预测分析：趋势预测、回归分析
- 情感分析：文本情感倾向识别
- 异常检测：数据异常点自动发现

### AI 智能洞察
- 自动生成分析结论和建议
- 洞察严重程度分级（Critical/High/Medium/Low）
- 置信度评分和详细分析面板

### 报告构建器
- 拖拽式章节编排
- 预设模板快速创建
- 多格式导出（PDF、PowerPoint、Word、PNG）
- 实时预览模式

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 |
| 语言 | TypeScript |
| 构建工具 | Vite 8 |
| 样式 | Tailwind CSS 4 + Glassmorphism 设计系统 |
| 路由 | React Router DOM 7 |
| 状态管理 | Zustand 5 |
| 图表 | Recharts 3 |
| 动画 | Framer Motion 12 |
| 图标 | Lucide React |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── pages/              # 页面组件
│   ├── Landing.tsx     # 落地页
│   ├── Dashboard.tsx   # 数据面板
│   ├── DataAnalysis.tsx # 数据分析
│   ├── AIInsights.tsx  # AI 洞察
│   ├── ReportBuilder.tsx # 报告构建
│   └── Settings.tsx    # 设置
├── components/
│   ├── ui/             # Glassmorphism UI 组件库
│   ├── charts/         # 图表组件
│   ├── data-display/   # 数据展示组件
│   ├── layout/         # 布局组件
│   └── landing/        # 落地页组件
├── stores/             # Zustand 状态管理
├── services/mockData/  # 模拟数据服务
├── types/              # TypeScript 类型定义
├── hooks/              # 自定义 Hooks
└── utils/              # 工具函数
```

## 设计系统

采用 Glassmorphism（毛玻璃）设计风格：
- 深色主题背景
- 半透明毛玻璃卡片
- 渐变边框和光晕效果
- 粒子动画背景
- 流畅的页面过渡动画

## 后续规划

- [ ] 接入真实 AI 分析 API
- [ ] 用户认证和权限管理
- [ ] 数据源连接器（MySQL、PostgreSQL、MongoDB）
- [ ] 协作功能（多人实时编辑报告）
- [ ] 移动端适配

## License

MIT