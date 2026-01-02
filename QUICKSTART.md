# 🚀 GenTabs Extension 快速开始指南

## 📦 扩展已配置完成！

扩展现在支持**开发和生产**两个环境。

## ⚙️ 已完成的配置

### 1. **Manifest 配置** ([manifest.json](manifest.json))
- ✅ 支持 `localhost`（开发）
- ✅ 支持 `gentabs.pro`（生产）
- ✅ 支持 `www.gentabs.pro`（生产）

### 2. **自动跳转** ([popup.js](popup.js))
- ✅ 点击扩展图标自动跳转到 `https://gentabs.pro/app`
- ✅ 自动导入所有标签页数据

### 3. **构建工具**
- ✅ [build.sh](build.sh) - 自动打包脚本
- ✅ [package.json](package.json) - 项目配置

## 🎯 快速使用

### 方式 1️⃣: 直接加载（开发测试）

```bash
# 1. 在 Chrome 中打开扩展页面
chrome://extensions/

# 2. 开启"开发者模式"（右上角开关）

# 3. 点击"加载已解压的扩展程序"

# 4. 选择 gentabs-extension 文件夹

# 5. 扩展安装完成！
```

### 方式 2️⃣: 打包发布（生产环境）

```bash
# 1. 运行构建脚本
cd gentabs-extension
./build.sh

# 2. 生成的 ZIP 包在 dist/ 目录
# - GenTabs-Extension-v1.0.0-production.zip

# 3. 上传到 Chrome Web Store Developer Dashboard
```

## 🔧 测试扩展

### 测试生产环境
1. 安装扩展后，点击扩展图标
2. 应自动跳转到 `https://gentabs.pro/app?autoImport=true`
3. 标签页数据自动导入

### 测试开发环境
1. 先启动本地开发服务器：`npm run dev`（在项目根目录）
2. 在 `localhost:3000` 页面上测试扩展通信
3. 手动修改 `popup.js` 中的 `getAppUrl()` 函数

## 📝 发布到 Chrome Web Store

### 准备工作

1. **开发者账户**
   - 注册 Chrome Web Store 开发者账户（$5一次性费用）
   - 访问：https://chrome.google.com/webstore/devconsole

2. **准备素材**
   - 图标：128x128 PNG
   - 截图：1280x800 或 640x400 PNG
   - 小截图：440x280 PNG（可选）

3. **构建扩展包**
   ```bash
   cd gentabs-extension
   ./build.sh
   ```

### 发布步骤

1. **创建项目**
   - 点击"新建项目"
   - 上传 `dist/GenTabs-Extension-v1.0.0-production.zip`

2. **填写商店信息**
   ```
   名称：GenTabs AI - Smart Tab Management
   简短描述：AI-powered browser tab management and organization
   详细描述：（参考 README.md）
   分类：生产力工具
   语言：英语
   ```

3. **填写隐私政策**
   - 链接到网站隐私政策页面
   - 说明数据收集和使用方式

4. **提交审核**
   - 检查所有信息
   - 点击"提交审核"
   - 等待审核通过（通常 1-3 个工作日）

## 🐛 常见问题

### Q: 扩展点击后跳转到错误的 URL？

**A:** 检查 [popup.js](popup.js:8) 中的 `PRODUCTION_URL` 配置。

### Q: 扩展无法在 localhost 上工作？

**A:** 确保：
- `manifest.json` 包含 localhost 权限
- 本地开发服务器正在运行（`npm run dev`）
- 端口号正确（默认 3000）

### Q: 如何调试扩展？

**A:**
1. 打开 `chrome://extensions/`
2. 找到 GenTabs Extension
3. 点击"检查视图"背景页
4. 查看控制台日志

### Q: 扩展上传到商店失败？

**A:** 检查：
- ZIP 文件是否完整
- manifest.json 格式是否正确
- 所有必需的图标是否存在
- 隐私政策是否已提供

## 📚 相关文档

- [完整 README](README.md)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Chrome Web Store Policies](https://developer.chrome.com/docs/webstore/)

## 🎉 发布清单

发布前检查：

- [ ] 所有功能正常工作
- [ ] 扩展图标和截图准备完成
- [ ] 隐私政策页面已创建
- [ ] manifest.json 版本号已更新
- [ ] 测试过生产环境跳转
- [ ] 验证了所有权限说明
- [ ] 准备了商店描述

---

**版本:** 1.0.0
**生产域名:** https://gentabs.pro
**最后更新:** 2025-12-30
