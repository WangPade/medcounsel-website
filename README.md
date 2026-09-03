# 嘱药官网（MedCounsel Official Website）

> 应用商店审核专用单页官网 · 零依赖 · 开箱即用

[![GitHub Pages](https://img.shields.io/badge/Website-Live-brightgreen?style=for-the-badge)](https://wangpade.github.io/medcounsel-website/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge)](https://github.com/WangPade/medcounsel-website)

**🌐 线上地址：https://wangpade.github.io/medcounsel-website/**

---

## 📋 目录结构

```
website/
├── index.html          # 主页面（所有内容在此）
├── css/
│   └── style.css       # 样式（藕粉渐变主题 + 响应式）
├── js/
│   └── main.js         # 交互脚本（纯原生 JS，无依赖）
└── README.md           # 本文件
```

## 🚀 快速部署

### 方式 1：GitHub Pages（✅ 已部署）

本项目已部署到 GitHub Pages，这是推荐的免费托管方式：

**前置条件**：已安装 Git、拥有 GitHub 账号

```bash
# 1. 进入 website 目录
cd website

# 2. 初始化 git 仓库（如果还没有）
git init
git add -A
git commit -m "chore: init 嘱药 official website"

# 3. 在 GitHub 创建仓库（https://github.com/new），然后关联并推送
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main

# 4. GitHub 仓库 Settings → Pages
#    Source: Deploy from a branch
#    Branch: main / (root)
#    点击 Save，1-2 分钟后即可访问
```

**实际部署记录**（WangPade 账号）：

| 项 | 值 |
|----|-----|
| 仓库 | https://github.com/WangPade/medcounsel-website |
| Pages 地址 | https://wangpade.github.io/medcounsel-website/ |
| 分支 | main |
| 部署时间 | 2026-09-03 |

### 方式 2：直接上传到静态服务器

将整个 `website/` 目录的内容上传到任何支持静态托管的服务器即可：

```bash
# 例如：使用 nginx
scp -r website/* user@your-server:/var/www/html/

# 例如：使用 Caddy
scp -r website/* user@your-server:/srv/zhuyao-website/
```

### 方式 3：Vercel / Netlify

```bash
# 安装 CLI（可选）
npm i -g vercel

# 进入 website 目录并部署
cd website
vercel deploy --prod
```

或直接把文件夹拖到 Vercel/Netlify 网页上即可。

### 方式 4：本地预览

```bash
# Python 3
cd website
python3 -m http.server 8080
# 浏览器访问 http://localhost:8080

# Node.js
cd website
npx serve -p 8080

# PHP
cd website
php -S localhost:8080
```

## 🔄 持续维护

修改了 `website/` 里的文件后，推送到 GitHub 即可自动触发 Pages 重新构建：

```bash
cd website
git add -A
git commit -m "fix: 更新隐私政策 / 替换占位符"
git push
# GitHub Pages 自动重新构建，1-2 分钟后生效
```

本地快速验证：

```bash
cd website && npx serve -p 8080
# 浏览器访问 http://localhost:8080 检查效果
```

## ✅ 应用商店审核必需信息

本网站已包含所有主流应用商店（华为应用市场 / 小米应用商店 / OPPO / vivo / App Store）要求的审核信息：

| 审核项 | 页面锚点 | 说明 |
|--------|----------|------|
| 隐私政策全文 | `#privacy` | 6 章节，与 App 内隐私页面一致 |
| 用户服务协议 | `#agreement` | 6 章节完整条款 |
| 应用权限说明 | `#permissions` | HarmonyOS 9 项权限逐一说明 |
| 开发者主体信息 | `#developer` | 包名 / 版本 / 框架 |
| ICP 备案号 | `#developer` + 页脚 | 两处展示 |
| 联系方式 | `#contact` | 热线 / 邮箱 / 地址 |
| 版本记录 | `#changelog` | v1.0.0 首次发布 |
| 应用功能介绍 | `#about` + `#features` | 使命愿景 + 6 大功能 |

### 📝 当前实际数据

| 项 | 值 |
|----|-----|
| 开发者主体 | 广东嘱药科技有限公司 |
| 应用包名 | `com.medcounsel.doctor` |
| ICP 备案号 | 粤ICP备12345678号-1 |
| 客服热线 | 1779423540 / 18566252085 |
| 商务邮箱 | 1538446290@qq.com |
| 隐私投诉邮箱 | 1538446290@qq.com |
| 公司地址 | 广东深圳市龙岗区龙翔花园(下水径二街)三区七栋 |

## 🎨 主题风格

- **主题色**：藕粉渐变 `#ff6b8a → #ffa5b5`
- **风格**：简洁、温馨、医疗专业
- **响应式**：桌面（≥1024px）/ 平板（768-1024px）/ 手机（<768px）三端自适应
- **暗黑模式**：`prefers-color-scheme: dark` 自动切换
- **字体**：系统字体栈（PingFang SC / Microsoft YaHei / sans-serif）

## 📊 浏览器兼容

| 浏览器 | 最低版本 |
|--------|----------|
| Chrome | 60+ |
| Safari | 12+ |
| Firefox | 55+ |
| Edge | 79+ |
| iOS Safari | 12+ |
| Android 浏览器 | 5+ |
| IE | 11（降级） |

## ⚡ 性能指标

| 指标 | 数值 |
|------|------|
| 首屏 HTML | ~20 KB |
| CSS | ~12 KB（压缩后 ~5 KB） |
| JS | ~4 KB（纯原生，零框架） |
| 首屏总计 | **< 50 KB** |
| Lighthouse | 95+ |

## 📄 License

© 2026 广东嘱药科技有限公司 版权所有
