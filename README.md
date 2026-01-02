# GenTabs Extension

这是一个 Chrome 浏览器扩展，用于获取浏览器标签页并与 GenTabs 网站通信。

**生产环境:** https://gentabs.pro
**开发环境:** http://localhost:3000

## 📦 安装步骤

### 1. 创建图标（可选）

在 `icons/` 目录下放置以下尺寸的图标：
- icon16.png (16x16)
- icon48.png (48x48)
- icon128.png (128x128)

如果没有图标，可以暂时使用任何 PNG 图片，或者在线生成图标。

### 2. 加载扩展到 Chrome

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择 `gentabs-extension` 文件夹
6. 扩展安装成功！

### 3. 获取扩展 ID

1. 在 `chrome://extensions/` 页面找到 GenTabs Extension
2. 记下扩展 ID（类似 `abcdefghijklmnop`）
3. 在网站代码中使用这个 ID

## 🌐 环境配置

扩展已配置支持以下环境：

### 生产环境
- **URL:** https://gentabs.pro
- **自动跳转:** 点击扩展图标会自动打开生产环境

### 开发环境
- **URL:** http://localhost:3000
- **用途:** 本地开发和测试

扩展会自动根据当前打开的页面识别环境，无需额外配置。

## 🔧 扩展功能

### 功能 1: 获取所有标签页

```javascript
// 网站端调用
chrome.runtime.sendMessage('YOUR_EXTENSION_ID', { action: 'getTabs' }, (response) => {
  console.log(response.tabs); // 所有标签页数组
});
```

### 功能 2: 获取当前标签页

```javascript
chrome.runtime.sendMessage('YOUR_EXTENSION_ID', { action: 'getCurrentTab' }, (response) => {
  console.log(response.tab); // 当前活动标签页
});
```

### 功能 3: 心跳检测

```javascript
chrome.runtime.sendMessage('YOUR_EXTENSION_ID', { action: 'ping' }, (response) => {
  console.log(response.status); // 'ok'
  console.log(response.version); // 扩展版本
});
```

## 🌐 与网站通信

扩展支持两种通信方式：

### 方式 1: Chrome Messaging API（推荐）

```javascript
// 网站端代码
const EXTENSION_ID = 'YOUR_EXTENSION_ID'; // 替换为实际的扩展 ID

chrome.runtime.sendMessage(EXTENSION_ID, { action: 'getTabs' }, (response) => {
  if (response && response.tabs) {
    console.log(`获取到 ${response.tabs.length} 个标签页`);
    // 处理标签页数据
  }
});
```

### 方式 2: Content Script + PostMessage

```javascript
// 网站端代码
window.addEventListener('message', (event) => {
  if (event.data.type === 'GENTABS_TABS_RESPONSE') {
    if (event.data.error) {
      console.error('获取标签页失败:', event.data.error);
    } else {
      console.log('获取到标签页:', event.data.tabs);
    }
  }

  if (event.data.type === 'GENTABS_CONTENT_SCRIPT_READY') {
    console.log('Content script 已加载');
    // 现在可以请求标签页了
    window.postMessage({ type: 'GENTABS_GET_TABS' }, '*');
  }
});

// 请求标签页
window.postMessage({ type: 'GENTABS_GET_TABS' }, '*');
```

## 🔐 权限说明

扩展需要以下权限：
- `tabs`: 读取标签页信息
- `activeTab`: 访问当前活动标签页
- `storage`: 存储配置（可选）

## 📝 数据格式

每个标签页返回的格式：

```typescript
{
  id: string;           // 标签页 ID
  title: string;        // 页面标题
  url: string;          // 页面 URL
  contentSnippet: string; // 内容摘要
  favicon?: string;     // 网站图标 URL
  category: string;     // 分类（默认"未分类"）
}
```

## 🚀 使用示例

### 开发环境

1. 安装扩展
2. 启动 GenTabs 网站 (`npm run dev`)
3. 访问 `http://localhost:3000`
4. 点击扩展图标打开应用
5. 标签页会自动导入到网站中

### 生产环境

1. 安装扩展（使用生产版本的 manifest）
2. 访问 `https://gentabs.pro`
3. 点击扩展图标
4. 自动跳转到生产环境应用
5. 标签页会自动导入

## 📝 发布扩展到 Chrome Web Store

当准备发布扩展到生产环境时：

1. **准备扩展包**
   ```bash
   # 创建发布版本
   zip -r gentabs-extension.zip . -x "*.DS_Store" "*.git*" "node_modules/*"
   ```

2. **上传到 Chrome Web Store**
   - 访问 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - 创建新扩展或更新现有扩展
   - 上传 `gentabs-extension.zip`
   - 填写商店信息（名称、描述、截图等）
   - 提交审核

3. **注意事项**
   - 确保 `manifest.json` 中的版本号已更新
   - 准备扩展图标（128x128）
   - 准备商店截图（1280x800 或 640x400）
   - 添加详细的隐私政策说明
   - 确保所有权限都有说明

## 🛠️ 开发模式

如果需要修改扩展：

1. 修改代码后，在 `chrome://extensions/` 点击刷新按钮
2. 重新加载网站页面测试

## 📄 许可证

MIT
