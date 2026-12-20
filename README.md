# Michael Wang 个人网站

React 18 + Vite 6 单页网站。视频、图像和英文字体均随站点部署。

![桌面端预览](docs/desktop.webp)

[查看手机端预览](docs/mobile.webp)

## 本地预览

已安装依赖时运行 `npm run dev`，浏览器打开 [http://127.0.0.1:5186/](http://127.0.0.1:5186/)。如果端口被占用，以终端中的地址为准。

新环境可使用 Node.js 20 或 22，先运行 `npm ci`。执行 `npm run build` 会生成 `dist/`，使用 `npm run preview` 可预览构建结果。

## 后续调整

| 内容 | 文件 |
| --- | --- |
| 姓名、联系信息、履历、项目和技术栈 | [src/content.js](src/content.js) |
| 导航和视频首屏 | [src/Hero.jsx](src/Hero.jsx) |
| 经历与联系方式 | [src/App.jsx](src/App.jsx) |
| 精选轮播、案例卡片与详情弹窗 | [src/Projects.jsx](src/Projects.jsx) |
| 12 栅格、最大宽度、颜色、字号和响应式规则 | [src/styles.css](src/styles.css) |
| 首屏静态封面、人物和项目概念图 | [public/images](public/images) |
| 本地循环视频 | [public/video/orbit.mp4](public/video/orbit.mp4) |

项目数组中的 `featured: true` 控制是否进入精选轮播，所有项目都会出现在个人优势卡片中。图片按 `public/images/<id>.webp` 对应，建议使用 16∶9 的项目封面。换成真实截图时，请同步更新替代文字和弹窗里的「项目概念图」说明。

首屏暂用 Michael Wang，个人介绍中保留中文名。人物背影与案例封面均为生成的示意图，[视觉素材记录](docs/artwork.md) 中有每张图的生成提示词。站点只展示邮箱和 GitHub 个人主页，不包含简历原件或手机号。
