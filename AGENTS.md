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

## 后台发布

- 默认全程后台操作。用户要求发布正式版时，使用已授权的 GitHub 连接或非交互式 Git 推送，避免弹出浏览器、登录窗口或逐个上传文件。若遇到权限问题，说明具体阻塞点。
- 同步 `package.json` 和锁文件版本，更新中英文 README 的下载链接，写好 `releases/vX.Y.Z.md`。确认主分支最终提交的第一行精确为 `Release vX.Y.Z`，其中 X.Y.Z 替换为实际版本号。普通推送不使用这个标题。
- `.github/workflows/release.yml` 自动运行测试、打包、上传草稿并回下载比对，校验通过才发布。检查工作流结果、标签、附件和最新正式版。遇到同名版本或草稿先核对，避免重复发布。
- 只验证打包可手动触发 Offline release，或用以 `Test offline package` 开头的提交标题。两种方式都会跳过正式发布。
