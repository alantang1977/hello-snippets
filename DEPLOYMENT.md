# 📚 完整部署指南

本指南将详细说明如何部署到 Cloudflare Workers 和 Pages。

---

## 📋 目录

1. [前置准备](#前置准备)
2. [Workers 部署](#workers-部署)
3. [Pages 部署（推荐）](#pages-部署推荐)
4. [本地测试](#本地测试)
5. [配置修改](#配置修改)
6. [故障排除](#故障排除)

---

## 🎯 前置准备

### 1. 注册 Cloudflare 账户
访问 https://dash.cloudflare.com/sign-up

### 2. 安装 Node.js（可选）
用于本地测试: https://nodejs.org/

### 3. 安装 Wrangler CLI（可选）
```bash
npm install -g wrangler
```

### 4. 安装 Git（可选）
用于版本控制: https://git-scm.com/

---

## 🔧 Workers 部署

### 方法 A: Dashboard 部署（最简单）

#### 步骤 1: 创建 Worker
1. 登录 https://dash.cloudflare.com/
2. 左侧菜单点击 **Workers & Pages**
3. 点击 **Create application**
4. 选择 **Create Worker**
5. 输入名称: `hello-snippets`
6. 点击 **Deploy**

#### 步骤 2: 编辑代码
1. 点击 **Quick Edit** 或 **Edit Code**
2. **删除所有默认代码**
3. 打开 `worker.js` 文件
4. 复制全部内容
5. 粘贴到编辑器
6. 点击 **Save and Deploy**

#### 步骤 3: 测试
1. 访问生成的 URL（如 `https://hello-snippets.your-subdomain.workers.dev`）
2. 验证所有功能正常

### 方法 B: Wrangler CLI 部署

```bash
# 1. 登录 Cloudflare
wrangler login

# 2. 部署 Worker
wrangler deploy worker.js

# 3. 访问显示的 URL
```

### 本地测试 Workers

```bash
# 启动开发服务器
wrangler dev worker.js

# 访问 http://localhost:8787
```

---

## 🌐 Pages 部署（推荐）

Pages 提供三种 API 实现方式，选择最适合你的：

### 方式 1: Pages + 内联 Worker（推荐 ⭐⭐⭐⭐⭐）

**优点**: 性能最佳，配置简单，功能完整

#### 文件结构:
```
public/
├── index.html     # 静态页面
└── _worker.js     # 内联 Worker API
```

#### 步骤:

**通过 GitHub 自动部署:**

1. **准备代码**
   ```bash
   # 创建项目目录
   mkdir hello-snippets-dual
   cd hello-snippets-dual
   
   # 初始化 Git
   git init
   
   # 创建文件
   # 按照项目结构创建所有文件
   ```

2. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Hello Snippets"
   git remote add origin https://github.com/YOUR_USERNAME/hello-snippets-dual.git
   git push -u origin main
   ```

3. **连接 Pages**
   - 登录 [Dashboard](https://dash.cloudflare.com/)
   - Workers & Pages → **Create**
   - **Pages** → **Connect to Git**
   - 选择仓库 `hello-snippets-dual`
   - 授权访问

4. **配置构建**
   - **Project name**: `hello-snippets`
   - **Production branch**: `main`
   - **Build command**: 留空
   - **Build output directory**: `public`
   - **Root directory**: `/`

5. **部署**
   - 点击 **Save and Deploy**
   - 等待构建完成
   - 访问生成的 URL

**通过 CLI 部署:**

```bash
wrangler pages deploy public --project-name=hello-snippets
```

### 方式 2: Pages Functions（备选）

**优点**: 不需要 _worker.js，使用 Functions 目录

#### 文件结构:
```
public/
└── index.html
functions/
└── api/
    └── check-link.js
```

#### 步骤:

1. **删除** `public/_worker.js`（如果存在）
2. **确保** `functions/api/check-link.js` 存在
3. 其他步骤与方式 1 相同

### 方式 3: 纯静态（无 API）

**优点**: 最简单，但失去自动检测功能

#### 步骤:

1. 删除 `public/_worker.js`
2. 删除 `functions/` 目录
3. 修改 `public/index.html`，移除状态检测代码
4. 部署

### 本地测试 Pages

```bash
# 测试完整功能（包括 _worker.js 或 Functions）
wrangler pages dev public

# 访问 http://localhost:8788
```

---

## 🔄 自动部署设置

### GitHub 自动部署

设置后，每次推送到 GitHub 都会自动重新部署:

```bash
# 修改代码
vim public/index.html

# 提交并推送
git add .
git commit -m "Update content"
git push

# Cloudflare Pages 会自动检测并部署
```

### 查看部署状态

1. 访问 [Dashboard](https://dash.cloudflare.com/)
2. Workers & Pages → 选择项目
3. 查看 Deployments 标签

---

## ⚙️ 配置修改

### 修改订阅链接

#### Workers (`worker.js`):
```javascript
// 第 11 行
const subscriptionUrl = 'https://你的新链接.com';

// 第 154 行
<a href="https://你的新链接.com" class="button button-purple"...>
```

#### Pages 内联 Worker (`public/_worker.js`):
```javascript
// 第 11 行
const subscriptionUrl = 'https://你的新链接.com';
```

#### Pages HTML (`public/index.html`):
```html
<!-- 第 154 行 -->
<a href="https://你的新链接.com" class="button button-purple"...>
```

#### Pages Functions (`functions/api/check-link.js`):
```javascript
// 第 3 行
const subscriptionUrl = 'https://你的新链接.com';
```

### 修改 Telegram 群组

#### Workers (`worker.js`):
```javascript
// 第 158 行
<a href="https://t.me/YOUR_GROUP" target="_blank"...>
```

#### Pages (`public/index.html`):
```html
<!-- 第 158 行 -->
<a href="https://t.me/YOUR_GROUP" target="_blank"...>
```

### 修改标题和文字

编辑 HTML 中的相应部分:
```html
<h1>你的标题</h1>
<p class="description">你的描述文字</p>
```

---

## 🧪 完整测试流程

### 1. 功能测试

- [ ] **页面加载**: 紫色渐变背景 + 白色卡片
- [ ] **图标显示**: 闪电图标正常显示
- [ ] **状态检测**: 
  - [ ] 初始显示黄色"正在检测..."
  - [ ] 3-5秒后变为绿色✓或红色✗
  - [ ] 文字对应更新
- [ ] **复制功能**:
  - [ ] 点击紫色按钮
  - [ ] 弹出"已复制"提示
  - [ ] 粘贴验证链接正确
- [ ] **跳转功能**:
  - [ ] 点击青色按钮
  - [ ] 新标签页打开 Telegram
- [ ] **响应式**:
  - [ ] 桌面浏览器正常
  - [ ] 移动浏览器正常
  - [ ] 平板浏览器正常

### 2. 性能测试

```bash
# 使用 Wrangler 查看日志
wrangler tail

# 或在 Dashboard 查看 Analytics
```

### 3. 安全测试

- [ ] HTTPS 正常工作
- [ ] CORS 头正确设置
- [ ] 没有暴露敏感信息

---

## 🔧 故障排除

### Workers 问题

#### ❌ 问题: 部署后 500 错误

**原因**: 代码语法错误或不完整

**解决**:
1. 确认复制了完整的 `worker.js` 代码
2. 检查是否有语法错误
3. 查看日志: `wrangler tail`

#### ❌ 问题: API 返回 404

**原因**: 路由配置错误

**解决**:
1. 确认 URL 路径是 `/api/check-link`
2. 检查 `worker.js` 中的路由逻辑

### Pages 问题

#### ❌ 问题: _worker.js 不工作

**原因**: 文件位置错误或语法问题

**解决**:
1. 确认文件位置: `public/_worker.js`（注意下划线）
2. 确认内容与 `worker-pages.js` 一致
3. 重新部署: `wrangler pages deploy public`

#### ❌ 问题: Functions API 404

**原因**: 文件路径错误

**解决**:
1. 确认目录结构: `functions/api/check-link.js`
2. 确保没有 `_worker.js`（两者冲突）
3. 重新部署

#### ❌ 问题: 状态一直"正在检测..."

**原因**: API 请求失败

**解决**:
1. 打开浏览器 DevTools (F12)
2. 切换到 Network 标签
3. 刷新页面
4. 检查 `/api/check-link` 请求:
   - 如果 404: API 未正确部署
   - 如果 500: API 代码错误
   - 如果超时: 订阅链接无法访问
5. 查看 Console 标签的错误信息

#### ❌ 问题: GitHub 部署失败

**原因**: 构建配置错误

**解决**:
1. 检查 Build output directory: 必须是 `public`
2. 确保 `public/index.html` 存在
3. Build command 留空
4. 查看 Deployment log

### 通用问题

#### ❌ 问题: 复制功能不工作

**原因**: 浏览器不支持或非 HTTPS

**解决**:
1. 确保使用 HTTPS（或 localhost）
2. 检查浏览器控制台错误
3. 尝试不同浏览器

#### ❌ 问题: 链接检测不准确

**原因**: 订阅链接本身问题

**解决**:
1. 手动访问订阅链接验证
2. 检查链接是否需要特殊 Headers
3. 调整超时时间（在代码中）

---

## 📊 性能优化

### Workers 优化

```javascript
// 添加缓存
const cache = caches.default;
const cacheKey = new Request(url.toString(), request);
let response = await cache.match(cacheKey);

if (!response) {
  response = await fetch(request);
  ctx.waitUntil(cache.put(cacheKey, response.clone()));
}
```

### Pages 优化

1. **启用 HTTP/3**
   - Dashboard → 项目设置 → Network
   - 启用 HTTP/3

2. **配置缓存规则**
   - Dashboard → 项目设置 → Caching
   - 设置静态资源缓存

---

## 🎯 最佳实践

### 1. 使用环境变量

```javascript
// worker.js
const subscriptionUrl = env.SUBSCRIPTION_URL || 'https://默认链接.com';
```

在 Dashboard 设置环境变量。

### 2. 添加错误日志

```javascript
try {
  // 代码
} catch (error) {
  console.error('Error:', error);
  // 发送到日志服务
}
```

### 3. 版本控制

```bash
# 使用 Git 标签
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

### 4. 自动化测试

创建 `.github/workflows/test.yml`:
```yaml
name: Test
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install -g wrangler
      - run: wrangler pages dev public --port 8788 &
      - run: curl http://localhost:8788
```

---

## 📞 获取帮助

### 官方资源
- Cloudflare Docs: https://developers.cloudflare.com/
- Workers Docs: https://developers.cloudflare.com/workers/
- Pages Docs: https://developers.cloudflare.com/pages/

### 社区支持
- Telegram 群组: https://t.me/zyssadmin
- Cloudflare Community: https://community.cloudflare.com/

---

## 🎉 部署成功检查清单

- [ ] Workers 或 Pages 部署成功
- [ ] 访问 URL 正常
- [ ] 所有功能测试通过
- [ ] 移动端测试通过
- [ ] GitHub 自动部署配置（如果使用）
- [ ] 自定义域名绑定（可选）
- [ ] 环境变量配置（可选）

**恭喜！你已成功部署！** 🎊

---

**Good luck!** 🚀
