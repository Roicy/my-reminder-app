
# 📅 ddl-pusher (桌面日程提醒小组件)

> 一个基于 Electron 开发的轻量级、透明化桌面日程管理工具。支持四象限优先级管理、倒计时显示及邮件强提醒功能。由gemini老师和我一起协助完成😘，感恩！
> 
> A lightweight, transparent desktop widget for schedule management built with Electron. Features Eisenhower Matrix priority, countdown timer, and email alerts.


## ✨ 功能特性 (Features)

* **🎨 UI 设计**：
    * 无边框窗口，支持拖拽移动。
    * 背景透明/毛玻璃特效 (Win10+)。
    * **自定义壁纸**：支持上传本地图片作为背景，并自动保存。
* **⚡ 高效任务管理**：
    * **四象限优先级**：通过红/橙/黄/绿四色圆点区分任务紧急程度（重要紧急、重要不急等）。
    * **智能排序**：高优先级任务自动置顶。
    * **实时倒计时**：直观显示剩余天数、小时和分钟。
* **🔔 多重提醒机制**：
    * **桌面弹窗**：任务到期自动弹出系统通知。
    * **邮件强提醒**：针对“重要紧急”的任务，自动发送邮件提醒（基于 Nodemailer）。
* **💾 数据持久化**：
    * 基于 `localStorage`，关闭软件或重启电脑后数据不丢失。
* **🚀 开机自启**：
    * 打包安装后支持开机自动启动，常驻桌面。

## 🛠️ 技术栈 (Tech Stack)

* **Core**: [Electron](https://www.electronjs.org/) (v33+)
* **Frontend**: HTML5, CSS3, Vanilla JavaScript (原生 JS 无框架依赖)
* **Tools**: 
    * `electron-builder` (打包工具)
    * `nodemailer` (邮件发送服务)
    * `electron-store` / `localStorage` (数据存储)

## 🚀 快速开始 (Getting Started)

如果你想在本地运行或二次开发此项目，请按照以下步骤操作：

### 1. 克隆项目 (Clone Repo)
```bash
git clone [https://github.com/你的用户名/desktop-reminder-app.git](https://github.com/你的用户名/desktop-reminder-app.git)
cd desktop-reminder-app
````

### 2\. 安装依赖 (Install Dependencies)

推荐使用国内镜像源以加速下载：

```bash
# 设置 electron 镜像
npm config set electron_mirror "[https://npmmirror.com/mirrors/electron/](https://npmmirror.com/mirrors/electron/)"

# 安装依赖
npm install
```

### 3\. 配置邮件服务 (Configure Email)

**⚠️ 注意：** 出于安全考虑，源码中的邮箱凭证已移除。如果需要开启邮件提醒功能，请修改 `main.js` 文件：

```javascript
// main.js - 约第 15 行
const transporter = nodemailer.createTransport({
    service: 'qq', // 或 '163'
    auth: {
        user: '你的邮箱@qq.com',
        pass: '你的SMTP授权码' // 注意：不是登录密码！
    }
});
```

### 4\. 启动开发模式 (Run)

```bash
npm start
```

## 📦 打包构建 (Build)

如果你想生成 `.exe` 安装包分享给朋友：

```bash
npm run build
```

打包完成后，安装文件位于 `dist/` 目录下。

## 🤝 贡献 (Contributing)

欢迎提交 Issue 或 Pull Request 来改进这个小工具！

1.  Fork 本仓库
2.  新建 Feat\_xxx 分支
3.  提交代码
4.  新建 Pull Request

## 📄 许可证 (License)

[MIT License](https://www.google.com/search?q=LICENSE) © 2025 Your Name

