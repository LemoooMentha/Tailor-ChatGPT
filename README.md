# 小裁缝 Tailor

给 ChatGPT 生成的运营配图加上原版 Logo。

做一组活动图时，生成模型可能把品牌名拼错，或把标志的线条画变形。先让 ChatGPT 画一张留有空位的底图，再把品牌提供的透明 PNG 当作独立图层叠上去。每张图都用同一个文件。

![两张示意底图共用一份 ALTO 标志](assets/example.png)

[在线打开](https://tailor-canvas.qiquebai.chatgpt.site/) · 免费，无内购 · [MIT](LICENSE)

## 用示例试一次

1. 双击 index.html，用浏览器打开。将 assets/base0.png 拖进画布。
2. 再拖入 assets/logo.png，缩放填 100%，旋转填 0°，透明度填 100%。把它拖到左上方。
3. 下载 PNG。在新标签页打开同一个编辑器，用 base1.png 重复以上操作。对照两张图中的字形和标志。示意图由脚本合成，位置需手动调整。

推荐给 ChatGPT 的提示词
> 生成一张 16:9 的新品发布会背景图。主体靠右，左上角留出干净的深色区域，不要生成文字和标志。

在已连接插件的对话中，可以说「用小裁缝打开这张底图，我要加品牌 Logo」。文件授权不可用时，直接粘贴底图即可。下载这个项目不会自动安装 ChatGPT 插件。

## 边界与隐私

界面为中文。支持 PNG、JPEG 和 WebP 输入，单边不超过 16384 像素，总计不超过 3200 万像素。缩放涉及重采样，JPG 有损且透明区域填白。请自行检查边距、品牌色和输出尺寸。没有自动批量套版、自动抹除旧标志或 AI 重绘功能。

本地拖入的图片和字体在浏览器内处理。对话文件通过宿主授权传递。详见 [隐私说明](PRIVACY.md) 和 [使用说明](TERMS.md)。

## Development

Reuse the same transparent logo on AI-generated campaign images. Open index.html offline, add a background, then add the original logo as a layer. Drag to position it and export a PNG. The UI is in Chinese.

Run `node test.mjs` with Node 20+ to build and check the MCP endpoint. Run `node build.mjs` after editing index.html or worker.template. The generated worker.mjs exports fetch(request) for a compatible ESM Worker host. Serve POST /mcp over HTTPS with your own authentication and access controls for a hosted integration. The worker itself does not enforce authentication. The standalone HTML needs no dependencies, account or server.

For bug reports include browser version, dimensions, format and reproduction steps. Use synthetic assets and never post signed file URLs or private logos.
