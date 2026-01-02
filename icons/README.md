# 扩展图标说明

此目录需要放置以下尺寸的图标文件：

- icon16.png (16x16 像素)
- icon48.png (48x48 像素)
- icon128.png (128x128 像素)

## 临时解决方案

如果暂时没有图标，可以：

1. 使用在线工具生成简单图标：
   - https://www.favicon-generator.org/
   - https://realfavicongenerator.net/

2. 或者使用任何 PNG 图片，重命名为对应尺寸的文件名

3. 或者创建简单的单色图标：
   - 使用画图工具
   - 创建蓝色背景 (#4285F4) 的正方形图片
   - 中间添加白色文字 "GT"

## 正式建议

对于正式发布，建议：

1. 使用专业设计工具（Figma, Sketch, Adobe Illustrator）
2. 遵循 Chrome 扩展设计规范
3. 确保在不同背景下都清晰可见
4. 提供高分辨率版本

## 快速生成脚本（可选）

如果有 ImageMagick：

```bash
# 创建简单的蓝色图标
convert -size 128x128 xc:#4285F4 -gravity center -pointsize 64 -fill white -annotate +0+0 "GT" icon128.png
convert -size 48x48 xc:#4285F4 -gravity center -pointsize 24 -fill white -annotate +0+0 "GT" icon48.png
convert -size 16x16 xc:#4285F4 -gravity center -pointsize 10 -fill white -annotate +0+0 "GT" icon16.png
```
