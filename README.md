# 心理健康AI助手 - 前端项目

> 🌱 一次温暖的对话，化孤独为慰藉

基于 **Vue 3 + Element Plus** 构建的心理健康服务平台前端项目，包含用户端与管理后台两套独立系统。对接真实后端接口，实现 AI 心理咨询、情绪日记、知识库 CMS、数据可视化看板等核心功能模块。

---

## ✨ 项目亮点

- 🤖 **AI 流式对话**：基于 SSE（Server-Sent Events）实现 AI 回复的逐字渲染，优化长响应场景下的用户体验
- 🎨 **组件化架构**：封装 TableSearch 动态表单、RichTextEditor 富文本编辑器等高复用组件，减少重复代码
- 📊 **数据可视化**：使用 ECharts 完成 Dashboard 数据看板，展示用户活跃度、情绪趋势等多维数据
- 🔐 **权限隔离**：基于路由守卫实现用户端/管理端的页面级权限控制与布局分离
- 📱 **响应式设计**：用户端适配 PC 与移动端，提供良好的跨设备体验

---

## 🛠️ 技术栈

| 分类 | 技术 |
| :--- | :--- |
| 前端框架 | Vue 3 (Composition API + Script Setup) |
| 路由管理 | Vue Router 4 |
| 状态管理 | Pinia |
| UI 组件库 | Element Plus |
| 数据可视化 | ECharts 5 |
| 富文本编辑器 | WangEditor（深度定制） |
| 网络请求 | Axios（封装拦截器） |
| 流式通信 | SSE (fetchEventSource) |
| 构建工具 | Vite |
| 代码风格 | SCSS |
| 包管理 | npm |
| 版本管理 | Git |

---

## 📁 项目结构
```
ai-vue/
├── public/                   # 静态资源
├── src/
│   ├── api/                  # 接口定义
│   │   ├── admin.js          # 后台管理接口
│   │   └── forntend.js       # 前端用户接口
│   ├── assets/               # 图片、样式等资源
│   │   └── images/           # 项目用到的图片
│   ├── components/           # 通用组件
│   │   ├── ArticleDialog.vue # 文章编辑弹窗
│   │   ├── AuthLayout.vue    # 登录注册布局
│   │   ├── BackEndLayout.vue # 后台管理布局
│   │   ├── Dingbu.vue        # 顶部导航组件
│   │   ├── FrontendLayOut.vue# 前端用户布局
│   │   ├── MarkdownRenderer.vue # AI消息Markdown渲染
│   │   ├── PageHead.vue      # 页面标题组件
│   │   ├── RichTextEditor.vue# 富文本编辑器（封装）
│   │   ├── TableSearch.vue   # 动态搜索表单（封装）
│   │   └── sideleft.vue      # 侧边栏组件
│   ├── config/               # 配置文件
│   │   └── index.js          # 环境配置（API地址等）
│   ├── router/               # 路由配置
│   │   └── index.js          # 路由定义 + 权限守卫
│   ├── stores/               # Pinia 状态管理
│   │   └── admin.js          # 后台UI状态
│   ├── utils/                # 工具函数
│   │   └── request.js        # Axios封装（拦截器）
│   ├── views/                # 页面组件
│   │   ├── consultation.vue  # AI咨询页（核心）
│   │   ├── emotionDiary.vue  # 情绪日记页
│   │   ├── home.vue          # 首页
│   │   ├── frontendKnowledge.vue # 知识库页
│   │   ├── articleDetail.vue # 文章详情页
│   │   ├── dashboard.vue     # 数据看板页（后台）
│   │   ├── knowledge.vue     # 文章管理页（后台）
│   │   ├── consultations.vue # 咨询记录页（后台）
│   │   ├── emotional.vue     # 情绪日志页（后台）
│   │   ├── login.vue         # 登录页
│   │   └── register.vue      # 注册页
│   ├── App.vue               # 根组件
│   ├── main.js               # 入口文件
│   └── style.css             # 全局样式
├── .gitignore                # Git忽略文件
├── index.html                # HTML入口
├── package.json              # 项目依赖
├── vite.config.js            # Vite配置
└── README.md
```

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖

```bash
git clone https://github.com/ling022/ai-vue.git
cd ai-vue
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 查看项目。

### 打包构建

```bash
npm run build
```

构建产物在 `dist/` 目录。
## 🔧 核心功能实现

### 1. AI 流式对话（SSE）

- 使用 `fetchEventSource` 接收流式数据
- 实现打字机效果的消息逐字渲染
- 状态管理：`isAiTyping` 控制输入框禁用与加载动画
- 错误处理：连接异常时展示友好提示并恢复 UI 状态

### 2. 组件封装

| 组件 | 封装思路 |
| :--- | :--- |
| `TableSearch` | 配置驱动，通过 `formItem` JSON 数组动态渲染表单，支持 input/select 等类型 |
| `RichTextEditor` | 深度定制 WangEditor，集成图片上传、字数统计、颜色面板，通过 `defineExpose` 暴露方法 |
| `PageHead` | 插槽式页面头部组件，统一后台页面风格 |

### 3. 权限隔离

- **路由守卫**：基于 `userType` 区分普通用户与管理员，拦截越权访问
- **布局分离**：三套独立布局（AuthLayout / FrontendLayout / BackEndLayout）
- **Token管理**：Axios 拦截器统一注入，登录超时自动跳转

### 4. 数据可视化

- 使用 ECharts 展示用户活跃度趋势、情绪分析等图表
- 动态渲染图表配置，响应式适配窗口变化

---

## 🤔 后续优化方向

- [ ] 添加 ESLint + Prettier 代码规范
- [ ] SSE 自动重连机制
- [ ] 移动端体验优化
- [ ] 单元测试（Vitest）
- [ ] 性能优化：路由懒加载、大图压缩

---

## 👨‍💻 作者

- GitHub：[ling022](https://github.com/ling022)

---

## 📄 许可证

本项目仅用于学习交流，不作为商业用途。
