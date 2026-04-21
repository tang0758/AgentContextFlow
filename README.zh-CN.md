# 🌊 AgentContextFlow (CXF)

> AI 智能体通用的上下文交换桥梁。在 **Claude**、**Gemini** 和 **网页端 UI** 之间无缝迁移、备份和恢复对话历史。

## 🚀 为什么选择 AgentContextFlow?

AI 智能体在会话过长（达到上下文限制）或需要切换工具时，经常会“丢失记忆”。**AgentContextFlow**（使用 CXF 协议）通过“智能摘要”方案，让您的开发上下文可以自由流动到任何地方。

### ✨ 核心特性
- **智能摘要 (Smart-Summary)**：完整保留原始对话，同时对沉重的 Tool 输出进行摘要处理，极大地节省 Token。
- **自动识别**：CLI 能够自动识别 Gemini CLI 日志、Claude 导出文件以及 CXF JSON 格式。
- **零依赖运行**：打包为 120KB 的单文件 JS。开箱即用，无需安装依赖。
- **浏览器超能力**：提供一键书签脚本（Bookmarklet），从 `Claude.ai` 或 `ChatGPT.com` 瞬间抓取对话。
- **原生 Skill 集成**：作为 Gemini CLI 的原生技能深度集成，支持自然语言触发。

---

## 🛠️ 安装指南

### 作为 Gemini CLI 技能安装（推荐）
```bash
gemini skills install https://github.com/your-username/AgentContextFlow
```
*安装后，请在会话中输入 `/skills reload`。*

### 作为全局 CLI 工具安装
```bash
npm install -g .
```

---

## 📖 使用场景

### 场景 1：从网页同步到本地 (Web -> Gemini)
1. 运行 `cxf connector bookmarklet` 获取抓取脚本代码。
2. 将其保存为浏览器书签。
3. 在 Claude/ChatGPT 聊天页面点击该书签，下载 `.json` 备份。
4. 对 Gemini CLI 说：*"导入这个备份文件。"*

### 场景 2：记忆恢复与减负 (Gemini -> Gemini)
当会话变得缓慢或 Token 接近满载时：
1. 说：*"备份这次对话。"*
2. AI 会生成一个 `backup.md` 文件。
3. 开启一个新终端窗口，说：*"读取 `backup.md` 并继续我们之前的工作。"*

### 场景 3：跨模型接力 (Gemini -> Claude Code)
1. 使用技能将 Gemini 的上下文导出为 `.md`。
2. 打开 Claude Code，说：*"读取 `backup.md` 以了解我之前在 Gemini 中的开发进度。"*
3. Claude 会瞬间掌握您的项目架构和所有决策。

---

## 🧰 开发者指南
- **构建**: `npm run build` (自动同步到技能文件夹)
- **测试**: `npm test`
- **打包**: `npm run bundle` (生成自包含的 `dist/index.js`)

## 📄 开源协议
MIT
