# 余城 · 临川 2353

**After Rain　/　7.1 社区版**　·　[English](README.en.md)　·　[共创指南](COMMUNITY.md)　·　[离线选址页](docs/claim.html)　·　[街区登记册](docs/DISTRICTS.md)

人类失联后的第 327 年。沿着取水管走到地下十七层，或者从上环俯瞰旧城。谁最后关了灯？车站里剩下的票，和家里的留言能不能对上？

这是一款以步行、观察和拼合线索为主的离线第一人称探索游戏。

[提交问题](https://github.com/sioneden520-ai/AfterRain/issues/new/choose) · [参与贡献](CONTRIBUTING.md) · [GPL-3.0](LICENSE)

## 试玩

已有离线包时，解压后用支持 WebGL 2 的桌面浏览器打开 `index.html`。进入后用 WASD 移动、鼠标观察、E 互动。按 M 查看路线，K 找线索，J 翻留言簿。主菜单的「共创名单」列出已启用的社区作品。

## 从源码开始

使用 Node.js 22 或更新版本。首次安装依赖通常需要联网。游戏运行无需联网。

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

打开 `dist/index.html`。修改源码后重新构建。运行 `npm test` 检查两个构建版本和通行路线。Windows 上还可用 Python 3 和支持 OpenGL 的驱动运行 `npm run test:gl`。

## 共建一条街

**禁止添加任何涉及政治的元素。** 适用于文字、图像、声音、模型、署名、彩蛋和隐藏内容。详见[内容规则](CONTENT_RULES.md)。

1. 查阅[贡献流程](CONTRIBUTING.md)，在[街区登记册](docs/DISTRICTS.md)核对平面与高度。也可以从一张招领启事开始。
2. 运行 `npm run district -- south-post`。在 `src/community/south-post` 修改署名、边界和作品。草稿默认关闭。
3. 阅读[街区接口](src/community/README.md)，本地启用后构建，检查通行、阅读和署名。按[验收表](docs/REVIEW.md)附上实测记录与[素材来源](docs/ASSETS.md)。

## 维护与授权

[工程说明](AGENTS.md) · [行为准则](CODE_OF_CONDUCT.md) · [第三方声明](THIRD_PARTY_NOTICES.md) · [发布清单](MAINTAINERS.md)

本项目采用 [GNU GPL 第 3 版](LICENSE)（GPL-3.0-only）。除另有标注的第三方内容外，仓库中的项目代码与原创内容均按此许可提供。官方仓库的内容规则用于投稿、审核和社区管理，不对 GPL 授予的权利附加限制。第三方内容保留各自的许可和署名。
