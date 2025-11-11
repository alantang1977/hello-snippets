# 🚀 Hello Snippets -   
双模式完美支持 【更新完成 完美支持worker部署 支持Pages GitHub 部署】

特别声明：此项目不支持pages上传部署！ 【取消上传部署的方式禁上传】

一个美观的订阅链接展示页面，具有自动链接状态检测功能。

**✅ 完美支持 Cloudflare Workers**  
**✅ 完美支持 Cloudflare Pages**  

<img width="1920" height="919" alt="image" src="https://github.com/user-attachments/assets/1a3f6739-5f0e-477e-be24-8b8a5596e653" />


---

## 📁 项目结构

```
hello-snippets-dual/
├── worker.js                    # ✅ Workers 独立部署版本
├── worker-pages.js              # ✅ Pages 内联 Worker 源码
├── public/
│   ├── index.html              # ✅ Pages 静态 HTML 页面
│   └── _worker.js              # ✅ Pages 内联 Worker（复制自 worker-pages.js）
├── functions/
│   └── api/
│       └── check-link.js       # ✅ Pages Functions API（备选）
├── README.md                    # 📖 本文件
├── DEPLOYMENT.md               # 📖 详细部署指南
├── wrangler.toml               # ⚙️ Wrangler 配置
├── package.json                # 📦 NPM 配置
├── .gitignore                  # 🚫 Git 忽略
└── LICENSE                     # 📜 MIT 许可证
```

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

---

## 🚀 快速开始

### Workers 部署（最快）

```bash
# 1. 安装 Wrangler
npm install -g wrangler

# 2. 登录
wrangler login

# 3. 部署
wrangler deploy worker.js

# 4. 访问生成的 URL
```

### Pages 部署（推荐）

#### 方法 A: GitHub 自动部署

1. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/hello-snippets-dual.git
   git push -u origin main
   ```

2. **连接 Cloudflare Pages**
   - 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Workers & Pages → Create → Pages → Connect to Git
   - 选择仓库
   - 配置:
     - Build output directory: `public`
     - 其他留空
   - Save and Deploy

3. **完成！** 🎉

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

**💡 推荐: Pages + _worker.js（模式2）- 性能最佳，部署最简单！**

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
- telegram作者：https://t.me/ym94203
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
