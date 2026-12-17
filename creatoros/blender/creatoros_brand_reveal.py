"""
CreatorOS - Scene 6 brand reveal (Blender 3D).

Night void + violet light ribbons + the CreatorOS badge and wordmark, with a slow
dolly-in camera and glow. Real brand spec pulled from the site:

  badge      : rounded square, gradient #8b5cf6 -> #6d28d9, white bold "C"
  wordmark   : "Creator" #f8fafc  +  "OS" gradient #a78bfa -> #67e8f9
  background : night #0b1020

Run inside Blender (Text Editor > Run, or via the MCP addon). Builds the scene and
leaves it ready to render; use render_preview() / render_aspect() at the bottom.
"""

import bpy
import bmesh
import math
import os
import random
from mathutils import Vector, Matrix

random.seed(7)

# ---------------------------------------------------------------- brand colors

def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_lin(hex_str):
    h = hex_str.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    return (srgb_to_linear(r), srgb_to_linear(g), srgb_to_linear(b), 1.0)


VIOLET_500 = hex_lin("#8b5cf6")
VIOLET_700 = hex_lin("#6d28d9")
BRAND_400 = hex_lin("#a78bfa")
CYAN_300 = hex_lin("#67e8f9")
NIGHT_950 = hex_lin("#0b1020")
INK = hex_lin("#f8fafc")

# Brand typeface: Inter, the same family the site self-hosts through next/font.
# The woff2 is vendored in blender/assets so the scene is self-contained and needs
# no system font install. Inter weight 600 (wordmark) / 800 (badge "C") are faked
# with a small geometry offset, because Blender cannot select a variable-font axis.
FONT_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "inter-latin.woff2")
WEIGHT_WORDMARK = 0.012  # -> ~Inter SemiBold (600), 1.35x Regular ink coverage
WEIGHT_BADGE_C = 0.0195  # -> ~Inter ExtraBold (800), 1.90x Regular ink coverage


def brand_font():
    try:
        return bpy.data.fonts.load(FONT_PATH)
    except Exception as exc:
        print("Inter could not be loaded, using Blender's built-in font:", exc)
        return None

FRAME_END = 240  # 10s at 24fps


# ---------------------------------------------------------------- helpers

def clear_scene():
    # NOTE: never call bpy.ops.wm.read_factory_settings() here - it reloads
    # preferences and unloads the MCP addon, killing the socket server.
    if bpy.context.object and bpy.context.object.mode != "OBJECT":
        bpy.ops.object.mode_set(mode="OBJECT")
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    for coll in (
        bpy.data.meshes,
        bpy.data.curves,
        bpy.data.materials,
        bpy.data.lights,
        bpy.data.cameras,
        bpy.data.worlds,
        bpy.data.collections,
    ):
        for block in list(coll):
            if block.users == 0:
                try:
                    coll.remove(block)
                except Exception:
                    pass


def link(obj):
    bpy.context.scene.collection.objects.link(obj)


def set_engine():
    for name in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "CYCLES"):
        try:
            bpy.context.scene.render.engine = name
            return name
        except TypeError:
            continue
    return bpy.context.scene.render.engine


def solid_emission(color, strength=1.5):
    mat = bpy.data.materials.new("solid")
    mat.use_nodes = True
    nt = mat.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    emit = nt.nodes.new("ShaderNodeEmission")
    emit.inputs["Color"].default_value = color
    emit.inputs["Strength"].default_value = strength
    nt.links.new(emit.outputs["Emission"], out.inputs["Surface"])
    return mat


def gradient_emission(c1, c2, axis="Z", strength=1.5, lo=0.0, hi=1.0):
    mat = bpy.data.materials.new("grad")
    mat.use_nodes = True
    nt = mat.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    emit = nt.nodes.new("ShaderNodeEmission")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    sub = nt.nodes.new("ShaderNodeMath")
    mul = nt.nodes.new("ShaderNodeMath")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    out.location = (800, 0)
    emit.location = (600, 0)
    ramp.location = (400, 0)
    mul.location = (200, -120)
    sub.location = (0, -120)
    sep.location = (-220, -120)
    tc.location = (-440, -120)

    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = c1
    ramp.color_ramp.elements[1].position = 1.0
    ramp.color_ramp.elements[1].color = c2
    emit.inputs["Strength"].default_value = strength

    # Object coordinates are not normalised: remap [lo, hi] on the chosen axis to 0..1
    # so the gradient spans the whole part instead of clamping at 0.
    sub.operation = "SUBTRACT"
    sub.inputs[1].default_value = lo
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = 1.0 / (hi - lo) if hi != lo else 1.0

    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])
    nt.links.new(sep.outputs[axis], sub.inputs[0])
    nt.links.new(sub.outputs[0], mul.inputs[0])
    nt.links.new(mul.outputs[0], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], emit.inputs["Color"])
    nt.links.new(emit.outputs["Emission"], out.inputs["Surface"])
    return mat


# ---------------------------------------------------------------- build parts

def build_world():
    world = bpy.data.worlds.new("night")
    bpy.context.scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    bg = nt.nodes.get("Background")
    if not bg:
        bg = nt.nodes.new("ShaderNodeBackground")
    out = nt.nodes.get("World Output")
    if not out:
        out = nt.nodes.new("ShaderNodeOutputWorld")
    bg.inputs["Color"].default_value = NIGHT_950
    # strength 1.0 + "Standard" view transform reproduces the brand surface token
    # #0b1020 verbatim; anything below 1.0 darkens the night background off-brand
    bg.inputs["Strength"].default_value = 1.0
    if not out.inputs["Surface"].is_linked:
        nt.links.new(bg.outputs["Background"], out.inputs["Surface"])


def build_lights():
    bpy.ops.object.light_add(type="AREA", location=(-3, -4, 4))
    key = bpy.context.active_object
    key.name = "key_light"
    key.data.energy = 400
    key.data.color = BRAND_400[:3]
    key.data.size = 6

    bpy.ops.object.light_add(type="AREA", location=(4, 3, 2.5))
    rim = bpy.context.active_object
    rim.name = "rim_light"
    rim.data.energy = 260
    rim.data.color = CYAN_300[:3]
    rim.data.size = 5


def build_badge(z=1.15):
    bpy.ops.mesh.primitive_cube_add(size=2.0, location=(0, 0, z))
    badge = bpy.context.active_object
    badge.name = "CreatorOS_Badge"
    badge.scale = (0.62, 0.62, 0.62)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev = badge.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.34
    bev.segments = 8
    badge.data.materials.append(gradient_emission(VIOLET_700, VIOLET_500, axis="Z", lo=-0.62, hi=0.62, strength=1.0))
    return badge


def build_c(z=1.15, size=0.72):
    bpy.ops.object.text_add(location=(0, 0, z))
    c = bpy.context.active_object
    c.name = "CreatorOS_C"
    c.data.body = "C"
    c.data.size = size
    c.data.align_x = "CENTER"
    c.data.align_y = "CENTER"
    c.data.extrude = 0.05
    f = brand_font()
    if f:
        c.data.font = f
    c.data.offset = WEIGHT_BADGE_C
    # text is built in the XY plane; rotate so the glyph stands up and faces the camera
    c.rotation_euler[0] = math.radians(90)
    # after the rotation the extrude runs along -Y: sit the face proud of the badge
    # front face (badge spans y -0.62..0.62) so the "C" is never buried inside it
    c.location.y = -0.63
    c.data.materials.append(solid_emission(INK, strength=1.0))
    return c


def _make_text(body, size, material):
    bpy.ops.object.text_add(location=(0, 0, 0))
    txt = bpy.context.active_object
    txt.name = "word_" + body[:6]
    txt.data.font = brand_font() or txt.data.font
    txt.data.body = body
    txt.data.size = size
    txt.data.align_x = "LEFT"
    txt.data.align_y = "CENTER"
    txt.data.extrude = 0.02
    txt.data.offset = WEIGHT_WORDMARK
    # stand the text upright so it faces the camera instead of lying in the XY plane
    txt.rotation_euler[0] = math.radians(90)
    txt.data.materials.append(material)
    return txt


def build_wordmark(z=-0.15, size=1.15):
    creator = _make_text("Creator", size, solid_emission(INK, strength=1.0))
    os_part = _make_text("OS", size, solid_emission(BRAND_400, strength=1.0))
    bpy.context.view_layer.update()
    w1, w2 = creator.dimensions.x, os_part.dimensions.x
    # swap in the real gradient once the glyph width is known, so it spans the whole "OS"
    os_part.data.materials.clear()
    os_part.data.materials.append(
        gradient_emission(BRAND_400, CYAN_300, axis="X", lo=0.0, hi=w2, strength=1.0)
    )
    start = -(w1 + w2) / 2.0
    creator.location.x = start
    os_part.location.x = start + w1
    creator.location.z = os_part.location.z = z
    bpy.context.view_layer.update()
    return creator, os_part


def build_ribbon(name, points, color, depth=0.012):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = depth
    curve.bevel_resolution = 3
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(len(points) - 1)
    for bp, co in zip(spline.bezier_points, points):
        bp.co = Vector(co)
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"
    obj = bpy.data.objects.new(name, curve)
    bpy.context.scene.collection.objects.link(obj)
    obj.data.materials.append(solid_emission(color, strength=2.2))
    return obj


def build_ribbons():
    specs = [
        (VIOLET_500, [(-6, 2, -1.5), (-2, 1, 1.0), (2, -1, 1.4), (6, -2, -0.6)]),
        (BRAND_400, [(-6, -2, 1.6), (-2, 0, -0.4), (2, 2, 1.2), (6, 1, -1.4)]),
        (CYAN_300, [(-6, 0, 0.4), (-1, -2, 1.6), (2, 2, -1.2), (6, 0, 0.8)]),
    ]
    return [build_ribbon(f"trail_{i}", pts, col) for i, (col, pts) in enumerate(specs)]


def build_dust(count=70):
    mesh = bpy.data.meshes.new("dust_mesh")
    bm = bmesh.new()
    for _ in range(count):
        pos = Vector((
            random.uniform(-6.0, 6.0),
            random.uniform(-3.0, 3.0),
            random.uniform(-2.5, 4.0),
        ))
        s = random.uniform(0.6, 1.6)
        mat = Matrix.Translation(pos) @ Matrix.Scale(s, 4)
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.02, matrix=mat)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("dust", mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.data.materials.append(solid_emission(BRAND_400, strength=1.6))
    return obj


def action_fcurves(action):
    """Blender 4.4+ moved keyframes into slotted/layered actions; 5.x dropped
    Action.fcurves entirely, so collect them from the channel bags instead."""
    try:
        fcurves = list(action.fcurves)
        if fcurves:
            return fcurves
    except AttributeError:
        pass
    found = []
    for layer in getattr(action, "layers", []):
        for strip in getattr(layer, "strips", []):
            for bag in getattr(strip, "channelbags", []):
                found.extend(bag.fcurves)
    return found


def build_camera(frame_end=240, cam_start=(0.0, -11.6, 1.1), cam_end=(0.0, -8.5, 0.95), aim_z=0.61):
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, aim_z))
    target = bpy.context.active_object
    target.name = "aim"

    bpy.ops.object.camera_add(location=cam_start)
    cam = bpy.context.active_object
    cam.name = "RevealCam"
    cam.data.lens = 50
    constr = cam.constraints.new("TRACK_TO")
    constr.target = target
    constr.track_axis = "TRACK_NEGATIVE_Z"
    constr.up_axis = "UP_Y"
    bpy.context.scene.camera = cam

    cam.location = cam_start
    cam.keyframe_insert("location", frame=1)
    cam.location = cam_end
    cam.keyframe_insert("location", frame=frame_end)
    if cam.animation_data:
        for fc in action_fcurves(cam.animation_data.action):
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"
    return cam


def add_glare():
    """Fog-glow bloom through the compositor.

    Blender 5.x reworked the compositor: scene.node_tree is gone (the comp tree is
    now a node group on scene.compositing_node_group), the Composite node was
    replaced by a Group Output, and the glare settings became node *inputs*
    instead of node properties.
    """
    scene = bpy.context.scene
    try:
        scene.use_nodes = True
        ng = getattr(scene, "compositing_node_group", None)
        if ng is None:
            ng = bpy.data.node_groups.new("CreatorOS Composite", "CompositorNodeTree")
            scene.compositing_node_group = ng
        # rebuild from scratch so a half-built tree from an earlier failed run can't persist
        for n in list(ng.nodes):
            ng.nodes.remove(n)
        for item in list(ng.interface.items_tree):
            ng.interface.remove(item)

        rl = ng.nodes.new("CompositorNodeRLayers")
        glare = ng.nodes.new("CompositorNodeGlare")
        out = ng.nodes.new("NodeGroupOutput")
        rl.location, glare.location, out.location = (-420, 0), (-160, 0), (160, 0)

        # the group needs an output socket for the Group Output node to accept the image
        ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")

        def set_in(name, value):
            if name in glare.inputs:
                glare.inputs[name].default_value = value

        set_in("Type", "Fog Glow")
        set_in("Quality", "High")
        set_in("Threshold", 1.0)
        set_in("Size", 8)
        set_in("Strength", 0.6)
        set_in("Smoothness", 0.25)
        set_in("Clamp", True)

        ng.links.new(rl.outputs["Image"], glare.inputs["Image"])
        ng.links.new(glare.outputs["Image"], out.inputs["Image"])
        print("glare on:", glare.inputs["Type"].default_value)
    except Exception as exc:
        print("glare skipped:", exc)


def setup_render(aspect="16:9", frame_end=240):
    scene = bpy.context.scene
    scene.render.fps = 24
    scene.frame_start = 1
    scene.frame_end = frame_end
    if aspect == "9:16":
        scene.render.resolution_x, scene.render.resolution_y = 1080, 1920
    else:
        scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
    scene.render.resolution_percentage = 100
    # "Standard" keeps the brand hexes pixel-exact: an emissive material at strength
    # 1.0 then maps straight to the display value. AgX/Filmic tone-map the violet
    # down to a washed-out lavender (#8b5cf6 rendered as ~#9995D6), so they are only
    # the fallback.
    for vt in ("Standard", "AgX", "Filmic"):
        try:
            scene.view_settings.view_transform = vt
            break
        except Exception:
            continue
    scene.render.image_settings.file_format = "PNG"
    add_glare()


# The camera is 50mm with sensor-fit AUTO, so the 36mm sensor always spans the
# *longer* pixel axis. In 9:16 that is the vertical, leaving a much narrower
# horizontal view: the same wordmark cannot fit, so 9:16 gets its own layout.
LAYOUTS = {
    "16:9": {
        "badge_z": 1.15, "word_size": 1.15, "word_z": -0.15, "aim_z": 0.61,
        "cam_start": (0.0, -11.6, 1.10), "cam_end": (0.0, -8.5, 0.95),
    },
    "9:16": {
        "badge_z": 1.45, "word_size": 0.62, "word_z": -0.55, "aim_z": 0.45,
        "cam_start": (0.0, -10.4, 1.05), "cam_end": (0.0, -7.9, 0.95),
    },
}


def build(aspect="16:9", frame_end=240):
    lay = LAYOUTS.get(aspect, LAYOUTS["16:9"])
    clear_scene()
    build_world()
    build_lights()
    build_badge(z=lay["badge_z"])
    build_c(z=lay["badge_z"])
    build_wordmark(z=lay["word_z"], size=lay["word_size"])
    build_ribbons()
    build_dust()
    build_camera(frame_end, cam_start=lay["cam_start"], cam_end=lay["cam_end"], aim_z=lay["aim_z"])
    setup_render(aspect, frame_end)
    print("CreatorOS reveal built (%s):" % aspect, [o.name for o in bpy.context.scene.objects])
    return bpy.context.scene


def render_preview(path="//creatoros_reveal_preview.png"):
    scene = bpy.context.scene
    scene.render.filepath = path
    scene.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)
    print("preview:", bpy.path.abspath(path))


def render_still(aspect="16:9", frame=240, path=None):
    build(aspect)
    scene = bpy.context.scene
    scene.frame_set(frame)
    scene.render.filepath = path or ("//creatoros_reveal_%s.png" % aspect.replace(":", "x"))
    scene.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)
    print("still:", bpy.path.abspath(scene.render.filepath))


if __name__ == "__main__":
    build()
