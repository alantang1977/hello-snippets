# 🚀 Hello Snippets -   
双模式完美支持 【更新完成 完美支持worker部署 支持Pages GitHub 部署】

特别声明：此项目不支持pages上传部署！ 【取消上传部署的方式禁上传】

一个美观的订阅链接展示页面，具有自动链接状态检测功能。

**✅ 完美支持 Cloudflare Workers**  
**✅ 完美支持 Cloudflare Pages**  

<img width="1920" height="919" alt="image" src="https://github.com/user-attachments/assets/1a3f6739-5f0e-477e-be24-8b8a5596e653" />



```
⚠️ 免责声明
本免责声明适用于 GitHub 上的 “snipets” 项目（以下简称“本项目”）.

项目链接为：[https://github.com/xtgm/hello-snippets](https://github.com/xtgm/hello-snippets)

用途
本项目仅供教育、研究和安全测试目的而设计和开发。旨在为安全研究人员、学术界人士及技术爱好者提供一个探索和实践网络通信技术的工具。

合法性
在下载和使用本项目代码时，必须遵守使用者所适用的法律和规定。使用者有责任确保其行为符合所在地区的法律框架、规章制度及其他相关规定。

免责
作为本项目的 作者【非首次开发】，我 LH 强调本项目仅应用于合法、道德和教育目的。
作者不认可、不支持亦不鼓励任何形式的非法使用。如果发现本项目被用于任何非法或不道德的活动，作者将对此强烈谴责。
作者对任何人或组织利用本项目代码从事的任何非法活动不承担责任。使用本项目代码所产生的任何后果，均由使用者自行承担。
作者不对使用本项目代码可能引起的任何直接或间接损害负责。
为避免任何意外后果或法律风险，使用者应在使用本项目代码后的 24 小时内删除代码。
通过使用本项目代码，使用者即表示理解并同意本免责声明的所有条款。如使用者不同意这些条款，应立即停止使用本项目。

作者保留随时更新本免责声明的权利，且不另行通知。最新版本的免责声明将发布在本项目的 GitHub 页面上。


以下为三种代码部署模式预览：

---

## 🎯 三种部署模式

### 模式 1️⃣: Cloudflare Workers（纯 Workers）
- **文件**: `worker.js`
- **特点**: 一个文件包含所有功能，简单直接
- **部署**: `wrangler deploy worker.js`
- **适合**: 需要完全控制，不依赖静态文件

### 模式 2️⃣: Cloudflare Pages + 内联 Worker（推荐）
- **文件**: `public/index.html` + `public/_worker.js`
- **特点**: 静态页面 + Worker API，最佳实践
- **部署**: GitHub 自动部署或 `wrangler pages deploy public`
- **适合**: 大多数场景，性能最佳

### 模式 3️⃣: Cloudflare Pages + Functions
- **文件**: `public/index.html` + `functions/api/check-link.js`
- **特点**: 静态页面 + Functions API
- **部署**: 删除 `public/_worker.js`，使用 Functions
- **适合**: 不需要 Worker 的场景

---

--- ### worker 部署（小白最优选择）
部署 CF Worker：

登录你的cloudflare
找到计算和AI里的Workers 和 Pages：
选择从 Hello World! 开始：
<img width="828" height="663" alt="image" src="https://github.com/user-attachments/assets/ae3da883-4ebb-4947-94b7-80978c619dfb" />

输入任意的work名称之后点击部署即可
<img width="1339" height="733" alt="image" src="https://github.com/user-attachments/assets/be717f60-0f29-40fe-8159-e442942fb955" />

然后在cloudflare的Workers 和 Pages里面 找到你部署好的work项目 以我的snip-work项目为例： 点击编辑代码
<img width="1636" height="135" alt="image" src="https://github.com/user-attachments/assets/687c865d-6c4b-4f6a-8c14-75c4417ca51f" />
将 worker.js 的内容粘贴到 Worker 编辑器中并完成部署

------------------------------------------------------------------------


```

### Pages 部署（懒人推荐）

#### 方法 A: GitHub 自动部署

部署 CF Pages：

在 Github 上先 Fork 本项目，并点上 Star !!!
在 CF Pages 控制台中选择 连接到 Git后，选中 hello-snippets项目后点击 开始设置。


----------------------------------------------------------







## ✨ 功能特点

### 🎨 视觉效果
- 渐变紫色背景（#667eea → #764ba2）
- 圆角卡片设计 + 阴影效果
- 闪电图标品牌标识
- 完美响应式设计

### 💫 交互功能
- 按钮悬停动画（上浮 + 阴影）
- 平滑过渡效果（0.3s）
- 触摸优化（移动端）

### 🔧 核心功能
1. **一键复制订阅链接** - 点击紫色按钮自动复制
2. **快速加入群组** - 点击青色按钮跳转 Telegram
3. **自动状态检测** - 页面加载时检测链接有效性
4. **实时状态显示**:
   - 🟡 检测中 - 黄色标签 + 旋转动画
   - 🟢 链接正常 - 绿色标签 + ✓ 图标
   - 🔴 链接失效 - 红色标签 + ✗ 图标


以下为CLI部署方法 【小白不用看】：

#### 方法 B: CLI 部署

```bash
wrangler pages deploy public --project-name=hello-snippets
```

---

## 🧪 本地测试

### 测试 Workers 版本
```bash
npm run dev:worker
# 或
wrangler dev worker.js

# 访问 http://localhost:8787
```

### 测试 Pages 版本
```bash
npm run dev:pages
# 或
wrangler pages dev public

# 访问 http://localhost:8788
```

---

## ⚙️ 配置修改

### 修改订阅链接

#### Workers 版本 (`worker.js`)
```javascript
// 第 11 行
const subscriptionUrl = 'https://你的新链接.com';

// 第 154 行
<a href="https://你的新链接.com" ...>
```

#### Pages 版本
需要修改 3 个文件:

1. `public/_worker.js` 第 11 行
2. `public/index.html` 第 154 行
3. `functions/api/check-link.js` 第 3 行（如果使用）

### 修改 Telegram 群组

- `worker.js` 第 158 行
- `public/index.html` 第 158 行

```html
<a href="https://t.me/YOUR_GROUP" ...>
```

---

## ✅ 测试清单

部署后请验证:

- ✅ 页面正常加载（紫色渐变背景 + 白色卡片）
- ✅ 看到黄色"正在检测..."标签
- ✅ 3-5秒后变为绿色✓或红色✗
- ✅ 点击紫色按钮，弹出"已复制"
- ✅ 点击青色按钮，跳转 Telegram
- ✅ 手机浏览器测试正常
- ✅ 刷新页面，功能依然正常

---

## 📊 三种模式对比

| 特性 | Workers | Pages + _worker.js | Pages + Functions |
|------|---------|-------------------|------------------|
| 文件数量 | 1 | 2 | 2 |
| 部署难度 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| 自动部署 | ❌ | ✅ | ✅ |
| 性能 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| 推荐度 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |

**💡 推荐: Pages + _worker.js（模式2）- 性能最佳，部署最简单！** 【这个是pages+github链接的部署方式】

---

## 🔧 故障排除

### 问题：状态一直显示"正在检测..."

**Workers 版本**:
- 检查 `/api/check-link` 路由是否正常
- 查看日志: `wrangler tail`

**Pages 版本**:
- 确保 `public/_worker.js` 存在
- 或确保 `functions/api/check-link.js` 存在
- 打开浏览器 DevTools 查看网络请求

### 问题：复制功能不工作
- 确保使用 HTTPS（本地测试用 localhost）
- 检查浏览器是否支持 Clipboard API

### 问题：Pages 部署失败
- 确认 Build output directory 设置为 `public`
- 确保 `public/index.html` 存在

---

## 📖 更多文档

详细部署指南请查看 [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 🔒 隐私提醒


- ✅ 定期更新链接

---

## 📞 支持

- **Telegram群组**: https://t.me/zyssadmin
- telegram作者**：https://t.me/ym94203
- **Cloudflare Docs支持**: https://developers.cloudflare.com/

---

## 📝 技术栈

- Cloudflare Workers / Pages
- HTML5 + CSS3 + Vanilla JavaScript
- Pages Functions / _worker.js

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

---

**Powered by Cloudflare** ⚡

Made with ❤️ for the community
