# After Rain · 临川 2353 — Unified City-Wide Art Direction

## 1. Core Aesthetic Pillar
**"Rain-soaked 1980s–2010s Chinese riverside metropolis after 327 years of quiet reclamation."**

Every district, landmark, interior, and street prop must look like it belongs to the **same continuous photographic world** — never a patchwork of mismatched kits or clean plastic primitives.

## 2. Unified Color & Value Spine
All albedo values stay desaturated, damp, and grounded so sunlit highlights, sky mist, and brass/enamel accents read naturally without blowing out white:

| Material Family | Target Albedo Range | Weathering & Roughness Rules |
|---|---|---|
| Sky / Valley Mist / River | `#9eb4b8` – `#a6bcbf` | Cool jade-slate mist; horizon softens distant silhouettes |
| Wet Asphalt & Damp Slate | `#565d5b` – `#727874` | Darkened wet puddles (`roughness 0.25–0.74`), restrained `envMapIntensity <= 0.85` |
| Weathered Concrete / Lime Plaster | `#8c9086` – `#b8b29f` | Mandatory vertical rain streaks, bottom-up ground moisture darkening, flaking mineral edge |
| Aged Brick / Terracotta | `#7e7369` – `#8c6d5c` | Desaturated damp mossy brick (`tileM 1.75m`), never raw bright orange-red |
| Mossy Cut-Stone Ashlar | `#8e9288` – `#a3a79c` | Unified across arches, railings, walls, sills, and bollards (`pbrCity-` shader) |
| Oxidized Teal Iron / Patina Bronze | `#3a5458` / `#788076` | Subtle metallic sheen (`0.48–0.55`), rust runoff streaks under sills & rivets |
| Antique Weathered Timber | `#5e4736` – `#9c8266` | Deep matte grain (`roughness 0.82`), warm joinery patina |
| Velvet Moss & Trailing Ivy | `#334d24` – `#4d5e30` | Creeping upward from damp wall bases and spilling over stone ledges |

## 3. District Silhouette Grammar (3-Layer Depth Everywhere)
Every playable district must carry all three vertical detail layers so no area reads as bare flat boxes:
1. **Ground Layer (0–1.5m)**: Recessed drainage grates, turned stone bollards, stone-leg timber benches, molded planter boxes, street utility cabinets, damp puddles, and curb weathering.
2. **Facade & Street Layer (1.5–7m)**: Curved cast-iron swan-neck streetlamps, cantilevered window rain hoods (`窗楣`), recessed transparent `OPEN_BAY` glazing, pitched tile eaves, rust-drip/moss decals, and un-squashed proportional Chinese signage (`fitText`).
3. **Skyline Layer (Rooftops)**: Steel-truss cylindrical water tanks, ceramic chimney pots & ventilation cowls, rooftop TV Yagi aerial masts, stepped mechanical penthouses, and pitched slate/tile roofs.

## 4. 60 FPS Performance Engineering Budget
60 FPS is a target. Verify frame times on the target GPU at the selected resolution.
- **City-wide repeated 3D models (`src/sculpt.js`)**: Always use `THREE.InstancedMesh` with `mergeGeometries` (100–300+ instances = **1 draw call**).
- **Hero standalone models (`src/prefabs.js`)**: Merge all sub-parts sharing a material into **1–4 draw calls**; disable `castShadow` on small foliage & indoor clutter.
- **Shaders & Lighting**: All `ctx.pbr()` materials share the unified `pbrCity-` world-space weathering hook (instancing-safe). No global real-time `PointLight` proliferation; crisp `2048×2048` directional shadows over `±68m` (`6.64cm/texel`), zero full-screen multi-step raymarch SSR loops on sidewalks, and throttled planar water reflections staggered away from shadow-rebuild frames.
- **Distance-gated 2K PBR bandwidth**: Procedural atlas shaders (`towers.js`, `boroughs.js`, `oldtown.js`, `capital.js`) sample extra 2K PBR detail textures only within `38–42m` of the camera (`24m` for extra 2K normal maps).
