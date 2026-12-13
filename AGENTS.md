# 工程维护指南

修改前阅读 [内容规则](CONTENT_RULES.md)。禁止添加任何涉及政治的元素。保留离线单文件交付，默认只在本地工作，不上传工程、不推送、不发布。

| 工作 | 入口 | 检查要点 |
| --- | --- | --- |
| 启动与界面 | src/main.js、src/index.html、src/main.css | 保留内容安全策略和键盘操作 |
| 地形与通行 | src/relief.js、src/walker.js、src/access.js | 地形函数参数顺序为 z、x。核对台阶、碰撞、遮雨和水深 |
| 分层城市 | src/capital.js、src/north.js、src/underground.js | 共用道路和垂直交通先协调再改 |
| 留言与地图 | src/writing.js、src/archive.js、src/atlas.js | 检查旧存档、标题唯一、路线与阅读位置 |
| 社区作品 | src/community、templates、tools/registry.cjs | 独立随机源，按 ID 排序，禁止直接改 generated.js |
| 单页打包 | build.cjs | 只改源文件，勿手改 dist 或 test/check.html |

请保留旧城构造顺序和随机种子。新增留言放在 spire 初始化之后，避免打乱 ctx.scraps 既有顺序。社区接口在城市初始化后、距离模型处理前运行。边界检查只覆盖已启用社区作品之间的包围盒，原城及高级接口仍须实测。

## 交付前

- 快速检查用 `npm run check`。完整回归用 `npm test`，顺序为检查、QA 构建和模拟、正式构建和模拟、地形测试。
- Windows 图形机可用 `npm run test:gl` 增加两轮着色器编译。模拟测试使用替身浏览器环境，不能衡量真实帧率。可选图片分析脚本 look.py 另需 Pillow。
- 变更场景后，在浏览器断网打开正式版，分别从街面、楼内、远处和上方检查。记录浏览器、显卡、分辨率、所在地点、复现方式和未测项。
- 外来脚本先审查再执行。禁止在未审查的脚本环境提供密钥。不要提交个人路径、存档、日志或生成物。
