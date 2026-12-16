# 余城 · 临川 2353

[English](README.en.md) · [共创指南](COMMUNITY.md) · [反馈问题](https://github.com/sioneden520-ai/AfterRain/issues/new/choose)

《余城》的灵感来自《少女终末旅行》。我很喜欢她们在空荡荡的城市里四处走，走累了就停下来吃点东西，听雨点敲在头盔上的那种感觉。

我想慢慢把《余城》做成一个有这种氛围的步行模拟器。哪天你无聊了，就进来随便逛逛。钻进街边的小店，上楼看看窗外，或者坐一趟地铁，挑个没去过的站下车。逛到哪儿算哪儿，打发一会儿时间就挺好。

我是个游戏开发新手，这座城是我一边学一边用 AI 做出来的。现在还挺粗糙的。有些楼长得太像，有些街区走了半天也没什么可看，偶尔还能碰到穿模和贴图闪烁。

所以我把它开源了，欢迎大家一起来建这座城。你可以改一栋楼，给空房间添点家具，或者在桌上留一张字条。不会写代码也没关系，有想法就来 [Issues](https://github.com/sioneden520-ai/AfterRain/issues) 聊聊。

## 怎么玩

[下载 7.2.0 离线版（ZIP）](https://github.com/sioneden520-ai/AfterRain/releases/download/v7.2.0/AfterRain-Offline-7.2.0.zip)

解压离线包，用电脑浏览器打开 `index.html`，点击「进入旧城」。

| 按键 | 操作 |
| --- | --- |
| W A S D | 移动 |
| 鼠标移动或方向键 | 环顾四周 |
| 按住鼠标右键 | 放大视野 |
| Shift / 空格 | 奔跑 / 跳跃 |
| E | 互动、查看物品、确认 |
| F | 开关手电 |
| M | 打开地图，选择地点 |
| K / J | 打开调查板 / 翻阅留言簿 |
| A / D | 使用接收器时调频，信号稳定后按 E 接收 |
| V | 停止播放 |
| L | 追踪街灯 |
| G / R / T | 切换季节 / 天气 / 时段 |
| H | 隐藏或显示界面 |
| Esc / P | 暂停或返回 |

<details>
<summary>从 GitHub 下载的源码里找不到可玩的 HTML？</summary>

安装 Node.js 22 或更新版本，在有 `package.json` 的文件夹里打开终端，依次运行以下命令。

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

完成后双击 `dist/index.html`，就可以离线玩了。

</details>

**官方仓库禁止添加任何涉及政治的元素。** 投稿前请阅读[内容规则](CONTENT_RULES.md)和[贡献指南](CONTRIBUTING.md)。

[GPL-3.0-only](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
