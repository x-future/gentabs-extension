# ✅ GenTabs Extension 生产环境配置完成

## 📋 更新摘要

浏览器扩展已完全配置为支持生产环境（gentabs.pro）和开发环境（localhost）。

## 🔄 主要更改

### 1. **manifest.json** - 权限更新
```diff
- "host_permissions": ["http://localhost:*/*", "http://127.0.0.1:*/*"]
+ "host_permissions": [
+   "http://localhost:*/*",
+   "http://127.0.0.1:*/*",
+   "https://gentabs.pro/*",
+   "https://www.gentabs.pro/*"
+ ]
```

### 2. **manifest.json** - Content Scripts
```diff
- "matches": ["http://localhost:*/*", "http://127.0.0.1:*/*"]
+ "matches": [
+   "http://localhost:*/*",
+   "http://127.0.0.1:*/*",
+   "https://gentabs.pro/*",
+   "https://www.gentabs.pro/*"
+ ]
```

### 3. **manifest.json** - External Connect
```diff
- "matches": ["http://localhost:*/*", "http://127.0.0.1:*/*"]
+ "matches": [
+   "http://localhost:*/*",
+   "http://127.0.0.1:*/*",
+   "https://gentabs.pro/*",
+   "https://www.gentabs.pro/*"
+ ]
```

### 4. **popup.js** - 自动跳转生产环境
```diff
- chrome.tabs.create({ url: 'http://localhost:3003/app?autoImport=true' });
+ // 自动跳转到生产环境
+ const PRODUCTION_URL = 'https://gentabs.pro';
+ function getAppUrl() {
+   return PRODUCTION_URL + '/app?autoImport=true';
+ }
+ chrome.tabs.create({ url: getAppUrl() });
```

## 📁 新增文件

| 文件 | 用途 |
|------|------|
| [config.js](gentabs-extension/config.js) | 环境配置管理 |
| [build.sh](gentabs-extension/build.sh) | 自动打包脚本 |
| [package.json](gentabs-extension/package.json) | 项目配置 |
| [.gitignore](gentabs-extension/.gitignore) | Git 忽略规则 |
| [QUICKSTART.md](gentabs-extension/QUICKSTART.md) | 快速开始指南 |

## 🚀 使用方式

### 开发环境（本地）
```bash
# 1. 启动开发服务器
npm run dev

# 2. 加载扩展到 Chrome
# chrome://extensions/ → 加载已解压的扩展程序 → 选择 gentabs-extension 文件夹

# 3. 访问 http://localhost:3000 测试
```

### 生产环境（发布）
```bash
# 1. 构建扩展包
cd gentabs-extension
./build.sh

# 2. 上传 ZIP 到 Chrome Web Store
# 文件：dist/GenTabs-Extension-v1.0.0-production.zip

# 3. 用户安装后，点击扩展图标自动跳转到 https://gentabs.pro
```

## 🎯 核心功能

### ✅ 自动环境检测
扩展会自动识别当前页面环境：
- `localhost` → 开发环境
- `gentabs.pro` → 生产环境

### ✅ 一键导入标签
点击扩展图标后：
1. 自动获取所有浏览器标签
2. 保存到 Chrome Storage
3. 跳转到 https://gentabs.pro/app?autoImport=true
4. 网站自动读取并导入标签

### ✅ 跨域通信
支持从以下域名通信：
- http://localhost:*（开发）
- http://127.0.0.1:*（本地）
- https://gentabs.pro（生产）
- https://www.gentabs.pro（生产带 www）

## 📦 构建产物

运行 `./build.sh` 后生成：

```
gentabs-extension/dist/
├── GenTabs-Extension-v1.0.0-production.zip   (生产环境)
└── GenTabs-Extension-v1.0.0-development.zip  (开发环境)
```

## 🔧 调试扩展

### 查看扩展日志
1. 打开 `chrome://extensions/`
2. 找到 GenTabs Extension
3. 点击"检查视图" → background page
4. 查看控制台日志

### 常见调试命令
```javascript
// 在网站控制台测试扩展连接
chrome.runtime.sendMessage('EXTENSION_ID', { action: 'ping' }, (response) => {
  console.log('Extension status:', response);
});

// 查看存储的标签数据
chrome.storage.local.get(['gentabs_tabs', 'gentabs_auto_import'], (result) => {
  console.log('Stored tabs:', result);
});
```

## 📝 发布前检查清单

- [ ] 扩展在 localhost 上工作正常
- [ ] 扩展跳转到正确的生产环境 URL
- [ ] 标签导入功能正常
- [ ] 所有图标文件存在
- [ ] manifest.json 版本号已更新
- [ ] 准备了商店截图（1280x800）
- [ ] 准备了图标（128x128）
- [ ] 编写了隐私政策
- [ ] 测试了所有权限

## 🎉 下一步

1. **本地测试**
   ```bash
   # 在 Chrome 中加载扩展测试
   chrome://extensions/
   ```

2. **构建生产版本**
   ```bash
   cd gentabs-extension
   ./build.sh
   ```

3. **发布到商店**
   - 上传 `dist/GenTabs-Extension-v1.0.0-production.zip`
   - 填写商店信息
   - 等待审核通过

## 📚 相关文档

- [QUICKSTART.md](gentabs-extension/QUICKSTART.md) - 快速开始
- [README.md](gentabs-extension/README.md) - 完整文档
- [Chrome Web Store](https://chrome.google.com/webstore/devconsole)

---

**配置完成时间:** 2025-12-30
**生产域名:** https://gentabs.pro
**扩展版本:** 1.0.0
