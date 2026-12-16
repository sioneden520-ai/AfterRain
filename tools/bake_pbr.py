#!/usr/bin/env python3
"""
Offline 2K PBR Texture Set Baker for AfterRain-Open.
Takes photorealistic albedo source PNGs, makes them 100% seamlessly tileable
via smooth diamond-blended half-period cross-fading (preserving detail without seams),
and bakes matching 2K Albedo (WebP), multi-scale Tangent-Space Normal (WebP),
physically calibrated Roughness (WebP), and Cavity AO (WebP) maps into
file://-compatible lazy-loadable JS asset packs (dist/assets/pbr/<name>.pack.js).
"""
import base64
import io
import json
import math
import os
import sys
from PIL import Image, ImageChops, ImageFilter, ImageOps

SIZE = 2048  # Full 2K PBR resolution

MATERIALS = {
    "ashlar_stone": {
        "src": "pbr_ashlar_stone.jpg",
        "rough_range": (0.46, 0.94),
        "normal_strength": 2.3,
        "ao_strength": 0.72,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": False,  # structured masonry courses already tile cleanly
    },
    "aged_plaster": {
        "src": "pbr_aged_plaster.jpg",
        "rough_range": (0.66, 0.96),
        "normal_strength": 1.6,
        "ao_strength": 0.52,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": True,
    },
    "weathered_wood": {
        "src": "pbr_weathered_wood.jpg",
        "rough_range": (0.38, 0.86),
        "normal_strength": 2.0,
        "ao_strength": 0.65,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": False,  # vertical plank seams already tile cleanly
    },
    "wet_stone_floor": {
        "src": "pbr_wet_stone_floor.jpg",
        "rough_range": (0.12, 0.74),  # glossy wet puddle speculars + damp stone sheen!
        "normal_strength": 1.9,
        "ao_strength": 0.64,
        "invert_rough": False,
        "wet_floor": True,
        "seamless_blend": False,
    },
    "patina_metal": {
        "src": "pbr_patina_metal.jpg",
        "rough_range": (0.28, 0.82),
        "normal_strength": 1.7,
        "ao_strength": 0.56,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": True,
    },
    "moss_brick": {
        "src": "pbr_moss_brick.jpg",
        "rough_range": (0.56, 0.96),
        "normal_strength": 2.4,
        "ao_strength": 0.74,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": False,
    },
    "weathered_concrete": {
        "src": "pbr_weathered_concrete.jpg",
        "rough_range": (0.58, 0.95),
        "normal_strength": 2.0,
        "ao_strength": 0.64,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": True,
    },
    "wet_asphalt": {
        "src": "pbr_wet_asphalt.jpg",
        "rough_range": (0.16, 0.84),
        "normal_strength": 2.1,
        "ao_strength": 0.68,
        "invert_rough": False,
        "wet_floor": True,
        "seamless_blend": True,
    },
    "velvet_moss": {
        "src": "pbr_velvet_moss.jpg",
        "rough_range": (0.76, 0.98),
        "normal_strength": 2.6,
        "ao_strength": 0.78,
        "invert_rough": True,
        "wet_floor": False,
        "seamless_blend": True,
    },
}


def make_seamless(img: Image.Image) -> Image.Image:
    """Offset-crossfade tiling removal using a smooth raised-cosine diamond mask."""
    w, h = img.size
    shifted = ImageChops.offset(img, w // 2, h // 2)
    mask = Image.new("L", (w, h))
    pix = mask.load()
    # Smooth radial/diamond weight: 1 at center (keeps original), 0 near borders (uses shifted center)
    for y in range(h):
        wy = 1.0 - abs((y / (h - 1)) * 2.0 - 1.0)
        sy = 0.5 - 0.5 * math.cos(min(1.0, wy * 3.2) * math.pi)
        for x in range(w):
            wx = 1.0 - abs((x / (w - 1)) * 2.0 - 1.0)
            sx = 0.5 - 0.5 * math.cos(min(1.0, wx * 3.2) * math.pi)
            pix[x, y] = int(255 * sx * sy)
    return Image.composite(img, shifted, mask)


def bake_normal(gray: Image.Image, strength: float) -> Image.Image:
    """Fast multi-scale tangent-space normal map (micro + medium relief) using Pillow kernels."""
    w, h = gray.size
    # Pad 1px wrap-around border so edge derivatives tile seamlessly
    def wrap_sobel(im: Image.Image, scale: float):
        bw, bh = im.size
        # Tile 3x3 small border crop for seamless filter
        pad = 4
        tiled = Image.new("L", (bw + pad * 2, bh + pad * 2))
        tiled.paste(im, (pad, pad))
        tiled.paste(im.crop((bw - pad, 0, bw, bh)), (0, pad))
        tiled.paste(im.crop((0, 0, pad, bh)), (bw + pad, pad))
        tiled.paste(tiled.crop((0, bh, bw + pad * 2, bh + pad)), (0, 0))
        tiled.paste(tiled.crop((0, pad, bw + pad * 2, pad * 2)), (0, bh + pad))
        # Shift left/right/up/down via ImageChops.offset on wrapped image
        l = tiled.crop((pad - 1, pad, pad - 1 + bw, pad + bh))
        r = tiled.crop((pad + 1, pad, pad + 1 + bw, pad + bh))
        u = tiled.crop((pad, pad - 1, pad + bw, pad - 1 + bh))
        d = tiled.crop((pad, pad + 1, pad + bw, pad + 1 + bh))
        return l.tobytes(), r.tobytes(), u.tobytes(), d.tobytes()

    # Combine sharp full-res pass + blurred medium-frequency pass for deep stone/wood bevels
    med = gray.filter(ImageFilter.GaussianBlur(radius=2.2))
    l1, r1, u1, d1 = wrap_sobel(gray, 1.0)
    l2, r2, u2, d2 = wrap_sobel(med, 1.0)

    out = bytearray(w * h * 3)
    s1 = (strength * 0.55) / 255.0
    s2 = (strength * 1.15) / 255.0
    for i in range(w * h):
        dx = (r1[i] - l1[i]) * s1 + (r2[i] - l2[i]) * s2
        dy = (d1[i] - u1[i]) * s1 + (d2[i] - u2[i]) * s2
        nx = -dx
        ny = dy  # OpenGL +Y up matches Canvas/Image flipY=true
        nz = 1.0
        inv = 1.0 / math.sqrt(nx * nx + ny * ny + nz * nz)
        k = i * 3
        out[k] = max(0, min(255, int((nx * inv * 0.5 + 0.5) * 255.0)))
        out[k + 1] = max(0, min(255, int((ny * inv * 0.5 + 0.5) * 255.0)))
        out[k + 2] = max(0, min(255, int((nz * inv * 0.5 + 0.5) * 255.0)))
    return Image.frombytes("RGB", (w, h), bytes(out))


def bake_ao(gray: Image.Image, strength: float) -> Image.Image:
    """Cavity & crevice ambient occlusion from local multi-radius luminance depressions."""
    blur_s = gray.filter(ImageFilter.GaussianBlur(radius=3.5))
    blur_l = gray.filter(ImageFilter.GaussianBlur(radius=14.0))
    gb = gray.tobytes()
    sb = blur_s.tobytes()
    lb = blur_l.tobytes()
    out = bytearray(len(gb))
    for i in range(len(gb)):
        g = gb[i] / 255.0
        # Crevice = darker than local neighborhood + intrinsic dark mortar depth
        dip = max(0.0, (sb[i] / 255.0) - g) * 1.6 + max(0.0, (lb[i] / 255.0) - g) * 0.9
        deep = max(0.0, 0.42 - g) * 0.85
        ao = max(0.18, min(1.0, 1.0 - (dip + deep) * strength))
        out[i] = int(ao * 255.0)
    return Image.frombytes("L", gray.size, bytes(out))


def bake_roughness(rgb: Image.Image, gray: Image.Image, cfg: dict) -> Image.Image:
    """Physically calibrated roughness map (moss = matte; wet stone / worn wood / metal = specular)."""
    r_lo, r_hi = cfg["rough_range"]
    inv = cfg["invert_rough"]
    wet_floor = cfg["wet_floor"]
    rb = rgb.tobytes()
    gb = gray.tobytes()
    out = bytearray(len(gb))
    for i in range(len(gb)):
        r = rb[i * 3] / 255.0
        g = rb[i * 3 + 1] / 255.0
        b = rb[i * 3 + 2] / 255.0
        l = gb[i] / 255.0
        # Detect greenish moss -> always matte (high roughness)
        moss = max(0.0, min(1.0, (g - max(r, b) * 0.94) * 5.0))
        if wet_floor:
            # Rain-darkened flat stones get glossy wet puddle sheen; rough mortar stays matte
            t = l * 0.85 + 0.15
        else:
            t = (1.0 - l) if inv else l
        rough = r_lo + (r_hi - r_lo) * max(0.0, min(1.0, t))
        rough = rough * (1.0 - moss * 0.65) + 0.95 * (moss * 0.65)
        out[i] = max(0, min(255, int(rough * 255.0)))
    return Image.frombytes("L", gray.size, bytes(out))


def encode_webp_uri(im: Image.Image, quality: int = 86) -> str:
    buf = io.BytesIO()
    im.save(buf, format="WEBP", quality=quality, method=4)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")


def main():
    if len(sys.argv) < 3:
        print("Usage: bake_pbr.py <src_dir> <out_pbr_dir>")
        sys.exit(1)
    src_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)
    manifest = {}
    for name, cfg in MATERIALS.items():
        p = os.path.join(src_dir, cfg["src"])
        if not os.path.exists(p):
            print(f"SKIP missing {p}")
            continue
        print(f"Baking 2K PBR pack: {name} from {cfg['src']} ...")
        im = Image.open(p).convert("RGB")
        if im.size != (SIZE, SIZE):
            im = im.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
        albedo = make_seamless(im) if cfg.get("seamless_blend") else im
        gray = ImageOps.grayscale(albedo)
        # Normal/AO/Roughness at full 2K (albedo & normal) + 1K (roughness & AO) for crisp close-up PBR!
        normal = bake_normal(gray, cfg["normal_strength"])
        rough = bake_roughness(albedo, gray, cfg).resize((1024, 1024), Image.Resampling.LANCZOS)
        ao = bake_ao(gray, cfg["ao_strength"]).resize((1024, 1024), Image.Resampling.LANCZOS)
        # Contrast-preserving gamma-lifted albedo for vertex-colored city meshes (no gray washout!)
        mean_l = sum(gray.tobytes()[::16]) / max(1, len(gray.tobytes()[::16]))
        gamma = min(0.92, max(0.54, math.log(0.76) / math.log(max(0.16, mean_l / 255.0))))
        lut = [min(255, int(pow(i / 255.0, gamma) * 255.0)) for i in range(256)]
        lifted = albedo.point(lut * 3)

        pack = {
            "name": name,
            "size": SIZE,
            "albedo": encode_webp_uri(albedo, 88),
            "albedoTinted": encode_webp_uri(lifted, 85),
            "normal": encode_webp_uri(normal, 88),
            "roughness": encode_webp_uri(rough, 84),
            "ao": encode_webp_uri(ao, 84),
        }
        js = f"window.__AR_PBR__&&window.__AR_PBR__.register({json.dumps(pack)});\n"
        out_path = os.path.join(out_dir, f"{name}.pack.js")
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(js)
        kb = os.path.getsize(out_path) / 1024.0
        manifest[name] = f"assets/pbr/{name}.pack.js"
        print(f"  -> {out_path} ({kb:.0f} KiB)")

    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print("DONE baking PBR packs:", len(manifest))


if __name__ == "__main__":
    main()
