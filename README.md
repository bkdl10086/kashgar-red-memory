# 🏛️ 喀什红色记忆 · 线上研学导览

> 大创项目 | 红色文化数字研学 H5

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📖 项目简介

一个面向红色文化研学的移动端 H5 导览应用，以喀什十个红色历史站点为主线，通过路线地图、站点详情、语音互动、留言打卡、生成纪念证书等功能，打造沉浸式线上研学体验。

## ✨ 功能特性

- 🗺️ **S型飘带路线图**：SVG 手绘风格路线，十个站点沿曲线分布
- 📍 **双页地图总览**：十个站点分两页展示，可翻页切换
- 🏛️ **站点详情页**：每个站点包含手绘插图、历史照片、红色故事文字
- ⭐ **打卡系统**：逐个点亮站点，全部点亮解锁纪念证书
- 🎤 **语音互动**：支持音频播放 + 麦克风录音
- 💬 **留言板**：每个站点可写感受，localStorage 持久化
- 🎖️ **纪念证书**：自定义姓名，html2canvas 生成海报下载
- ✨ **粒子特效**：打卡成功火花动画

## 📁 项目结构

```
kashgar-red-memory/
├── index.html          # 主页面（五屏切换）
├── style.css           # 全局样式
├── script.js           # 交互逻辑 + 数据
└── img/                # 图片资源
    ├── cover-bg.jpg
    ├── mountains.png
    ├── map-bg.jpg / map1.png / map2.jpg
    ├── detail-bg.jpg / complete-bg.jpg
    ├── cert-bg.jpg / stamp.png
    ├── sketch/         # 10个站点手绘插图
    ├── photo/          # 10个站点历史照片
    └── landmark/       # 10个站点图标
```

## 🛠️ 技术实现

| 技术 | 用途 |
|------|------|
| **HTML5** | 五页面 SPA 结构 |
| **CSS3** | 手绘风格 UI、CSS 变量、动画、渐变 |
| **Vanilla JS** | 页面路由、数据驱动渲染、localStorage |
| **SVG** | 路线飘带 + 地图站点标记 |
| **MediaRecorder API** | 浏览器录音 |
| **html2canvas** | 证书海报生成 |

## 🗺️ 十个研学站点

| 序号 | 站点 | 年代 |
|------|------|------|
| ① | 盘橐城（班超城） | 公元 73 年 |
| ② | 波孜土木休克戍堡 | 1877 年 |
| ③ | 邓缵先纪念馆 | 民国时期 |
| ④ | 喀什地区博物馆（抗战展区） | 1930-1940 年代 |
| ⑤ | 叶城烈士陵园 | 1965 年 |
| ⑥ | 红其拉甫国门守边馆 | 1960-1970 年代 |
| ⑦ | 泽普知青大院 | 1960-1970 年代 |
| ⑧ | 疏附县阿亚格曼干村 | 2014 年 |
| ⑨ | 喀什老城区改造纪念馆 | 2015 年 |
| ⑩ | 百年喀什馆 | 2021 年 |

## 🚀 使用方式

直接用浏览器打开 `index.html`，或部署到任意静态服务器。

```bash
# 本地开发
npx serve .

# 或直接用 Python
python -m http.server 8080
```

## 📊 项目业绩

### 项目收益
- 构建了覆盖 10 个站点的完整红色研学导览系统，时间跨度从东汉到新时代
- 实现了五页面 SPA 架构（封面 → 地图 → 详情 → 完成页），流畅的页面切换体验
- 打卡系统驱动用户完成全部站点，完整体验整条研学线路

### 我的贡献
- 独立完成全部前端开发（HTML/CSS/JS）
- 使用 SVG 手绘路线，10 个站点图标沿 S 型曲线精准定位
- 实现双页地图翻页、站点打卡、留言板、录音、证书生成等全部交互功能
- 整理并编写全部 10 个站点的历史文案

### 我的收获
- 掌握了纯前端 SPA 路由设计（多页面切换 + 状态管理）
- 深入理解了 SVG 坐标系统与 CSS 动画的结合
- 学习了 Web API 的使用（MediaRecorder、html2canvas、localStorage）
