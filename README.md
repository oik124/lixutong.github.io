# 🐍 Python 数据分析学习平台

一个完整的 Python 数据分析交互式学习网站，包含精品课程、实战项目、在线代码编辑器、100 道课后习题和成就系统。

## ✨ 功能特点

### 📚 5 门精品课程
1. **Python 基础入门** - 变量、数据类型、控制流、函数
2. **NumPy 数值计算** - 数组运算、广播机制、线性代数
3. **Pandas 数据处理** - DataFrame 操作、数据清洗、分组聚合
4. **Matplotlib & Seaborn 可视化** - 图表绘制、美化、热力图
5. **实战数据分析项目** - 完整数据分析流程

### 🎯 10 个实战项目
1. 电商销售数据分析
2. 股票数据分析
3. 气象数据可视化
4. 客户分群分析 (RFM 模型)
5. 文本数据分析
6. A/B 测试分析
7. 电影数据分析
8. 体育赛事数据分析
9. 数据可视化大屏
10. 健康数据分析

### 💻 在线代码编辑器
- 直接在浏览器中编写和运行 Python 代码
- 支持 NumPy、Pandas 等常用数据分析库
- 每个课程和项目都配有可运行的示例代码

### 📝 100 道课后习题
- 覆盖 Python 基础、NumPy、Pandas、可视化、数据分析等主题
- 即时反馈，查看答案

### 🏆 18 个成就徽章
- 通过完成课程、项目和答题解锁成就
- 鼓励持续学习
- 自动记录在本地浏览器中

### ⏰ 学习时间统计
- 自动记录在线学习时长
- 激励持续学习

## 🚀 快速开始

### 方法 1：本地预览（推荐用于开发测试）

```bash
# 进入项目目录
cd python-data-analytics-platform

# 启动本地 HTTP 服务器
python3 -m http.server 8080

# 在浏览器中打开
# http://localhost:8080
```

### 方法 2：使用 Node.js

```bash
# 安装 serve
npm install -g serve

# 启动服务器
serve -p 8080 .
```

### 方法 3：直接打开 HTML 文件
直接双击 `index.html` 文件也可以在浏览器中查看（但部分浏览器会限制本地 JavaScript 文件加载，推荐使用 HTTP 服务器方式）。

## 📦 部署到 GitHub Pages

### 步骤 1：创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角 **+** → **New repository**
3. 填写仓库名称（如 `python-data-analytics`），其他保持默认
4. 点击 **Create repository**

### 步骤 2：上传项目代码

```bash
# 进入项目目录
cd python-data-analytics-platform

# 初始化 git 仓库
git init

# 添加所有文件
git add .

# 提交代码
git commit -m "初始化 Python 数据分析学习平台"

# 切换到 main 分支
git branch -M main

# 添加远程仓库地址（替换 YOUR_USERNAME 和 YOUR_REPO 为你的实际信息）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 推送代码
git push -u origin main
```

### 步骤 3：启用 GitHub Pages

1. 打开你的 GitHub 仓库页面
2. 点击顶部的 **Settings** 选项
3. 在左侧菜单中找到 **Pages**
4. 在 **Build and deployment** 下的 **Source** 选择 **Deploy from a branch**
5. 在 **Branch** 下选择 **main** 分支，目录选择 **/(root)**
6. 点击 **Save**
7. 等待 1-2 分钟后，刷新页面，即可在顶部看到部署好的网址（如 `https://YOUR_USERNAME.github.io/YOUR_REPO/`）

### 步骤 4：访问网站

在浏览器中访问部署好的网址，如：`https://YOUR_USERNAME.github.io/python-data-analytics/`

### 步骤 5：更新网站

当你修改了本地代码后，只需：

```bash
git add .
git commit -m "更新内容说明"
git push
```

GitHub Pages 会自动重新部署，等待 1-2 分钟后即可看到更新。

## 📁 项目结构

```
python-data-analytics-platform/
├── index.html              # 首页
├── courses.html            # 课程列表页
├── course.html             # 课程详情页（通过 ?id= 参数动态加载）
├── projects.html           # 项目列表页
├── project.html            # 项目详情页
├── quiz.html               # 课后习题
├── achievements.html       # 成就系统
├── README.md               # 部署说明
└── assets/
    ├── css/
    │   └── style.css       # 全局样式
    └── js/
        ├── data.js         # 课程、项目、题目、成就数据
        └── main.js         # 核心交互逻辑
```

## 🛠 技术栈

- **HTML5** - 页面结构
- **CSS3** - 页面样式与动画
- **JavaScript** - 交互逻辑与数据处理
- **Pyodide** - 浏览器中的 Python 运行环境（通过 CDN 加载）
- **LocalStorage** - 本地存储用户进度和成就
- **GitHub Pages** - 部署和托管

## 📊 数据存储说明

网站使用浏览器的 **LocalStorage** 保存用户数据，包括：
- 代码运行次数
- 已完成的课程和项目
- 正确/错误的答题记录
- 已解锁的成就
- 累计学习时长

> 注意：这些数据仅保存在本地浏览器中，清除浏览器数据或更换设备会导致记录丢失。

## 🎯 推荐学习路径

1. **第 1-2 天**：浏览网站，了解功能，完成 Python 基础入门课程
2. **第 3-5 天**：学习 NumPy 和 Pandas 课程，完成相关习题
3. **第 6-8 天**：学习 Matplotlib 可视化，尝试前 3 个实战项目
4. **第 9-14 天**：完成剩余 7 个实战项目，解锁全部成就
5. **持续学习**：挑战全部 100 道习题，争取全部答对

## 📝 自定义内容

### 修改课程/项目数据

编辑 `assets/js/data.js` 文件，其中包含四个主要数据结构：
- `COURSES` - 课程数据数组
- `PROJECTS` - 项目数据数组
- `QUIZZES` - 题目数据数组
- `ACHIEVEMENTS` - 成就数据数组

### 添加新的代码示例

每个课程和项目对象中的 `editor.code` 字段包含 Python 代码字符串，你可以自由修改或添加代码示例。

## 🐛 常见问题

### 1. 代码无法运行？
首次运行会加载 Pyodide 环境，可能需要 5-10 秒，请耐心等待。如果仍无法运行，可以检查浏览器控制台是否有错误。

### 2. 页面样式显示异常？
请确保使用 HTTP 服务器方式访问，而不是直接双击 HTML 文件。直接打开可能会导致浏览器的 CORS 策略限制。

### 3. GitHub Pages 部署后看不到内容？
- 请确保等待 1-2 分钟，让 Pages 完成部署
- 检查 URL 是否正确（通常是 `https://用户名.github.io/仓库名/`）
- 检查仓库 Settings → Pages 中的设置是否正确

### 4. 如何备份学习进度？
学习数据存储在浏览器的 LocalStorage 中。可以使用浏览器的开发者工具（F12）→ Application → Local Storage → 找到对应网址 → 导出。

## 📄 许可证

MIT License - 你可以自由使用、修改、分发本项目。

## 🌟 关于本项目

本项目旨在为 Python 数据分析学习者提供一个完整的交互式学习平台。无需安装任何软件，只需浏览器即可开始学习数据分析。

祝你学习愉快！ 🎉
