"""Headless renderer for the CreatorOS Scene 6 reveal.

Usage:
    blender --background --factory-startup --python render_animation.py -- 16:9 1 240 32

Args (all optional): aspect  start  end  samples
Frames land in  <this folder>/renders/<aspect>_<WxH>/frame_0001.png ...
"""

import importlib.util
import os
import sys

import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
aspect = argv[0] if len(argv) > 0 else "16:9"
start = int(argv[1]) if len(argv) > 1 else 1
end = int(argv[2]) if len(argv) > 2 else 240
samples = int(argv[3]) if len(argv) > 3 else 32

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location(
    "cos_reveal", os.path.join(HERE, "creatoros_brand_reveal.py")
)
reveal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(reveal)

reveal.build(aspect)

scene = bpy.context.scene
scene.frame_start = start
scene.frame_end = end
for attr in ("taa_render_samples", "taa_samples"):
    if hasattr(scene.eevee, attr):
        setattr(scene.eevee, attr, samples)
        break

out_dir = os.path.join(
    HERE, "renders", "%s_%dx%d" % (aspect.replace(":", "x"), scene.render.resolution_x, scene.render.resolution_y)
)
os.makedirs(out_dir, exist_ok=True)

scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.compression = 15
scene.render.filepath = os.path.join(out_dir, "frame_")

print("RENDER %s frames %d-%d @ %dx%d samples=%d -> %s"
      % (aspect, start, end, scene.render.resolution_x, scene.render.resolution_y, samples, out_dir))
bpy.ops.render.render(animation=True)
print("RENDER DONE", start, end)
