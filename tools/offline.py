"""Build a portable release from the tested game without touching any existing ZIP."""
import hashlib
import json
from pathlib import Path
import re
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "package.json").read_text("utf-8"))["version"]
if not re.fullmatch(r"(0|[1-9][0-9]*)(\.(0|[1-9][0-9]*)){2}", version):
    raise SystemExit("Expected a stable version number")
name = f"AfterRain-Offline-{version}.zip"
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "dist"
out.mkdir(exist_ok=True, parents=True)
files = {"index.html": root / "dist/index.html"}
for item in ("LICENSE", "THIRD_PARTY_NOTICES.md", "third-party/three-LICENSE.txt",
             "third-party/esbuild-LICENSE.md"):
    files[item] = root / item
models = root / "assets/models"
if models.is_dir():
    for model in sorted(models.iterdir()):
        if model.suffix in (".js", ".json"):
            files["assets/models/" + model.name] = model
info = f"""余城 · 临川 2353   v{version}

解压后用新版 Chrome 或 Edge 打开 index.html，可断网游玩。
鼠标环顾，WASD 移动，Shift 奔跑，空格跳跃，E 互动，M 打开地图，Esc 暂停。
进度保存在当前浏览器中，继续旧存档请沿用原浏览器和原文件位置。

GPL-3.0-only
https://github.com/sioneden520-ai/AfterRain
""".replace("\n", "\r\n").encode("utf-8-sig")
for key, path in files.items():
    if not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(root):
        raise SystemExit(f"Invalid input: {key}")
with zipfile.ZipFile(out / name, "x", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for key, path in files.items():
        z.write(path, key)
    z.writestr("使用说明.txt", info)
with zipfile.ZipFile(out / name) as z:
    if z.testzip() or z.read("index.html") != files["index.html"].read_bytes():
        raise SystemExit("Archive check failed")
print(hashlib.sha256((out / name).read_bytes()).hexdigest(), name)
