"""Genera los modelos 3D de 4 STANCIAS con Blender (bpy) y los exporta a GLB.

Uso:  python3 build_models.py <carpeta_salida>
"""
import sys, math, os
import bpy
from mathutils import Vector

OUT = sys.argv[-1] if len(sys.argv) > 1 else "/home/claude/blender/out"
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- utilidades
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def hex2rgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    # sRGB -> lineal
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (1.0,)

_mats = {}
def mat(name, hexcol, rough=0.6, metal=0.0, alpha=1.0, emit=None):
    key = name
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = hex2rgb(hexcol)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
        try:
            m.surface_render_method = 'BLENDED'
        except Exception:
            pass
    if emit:
        b.inputs["Emission Color"].default_value = hex2rgb(emit)
        b.inputs["Emission Strength"].default_value = 2.0
    _mats[key] = m
    return m

def finish(obj, material, bevel=0.0, segs=3, smooth=True):
    obj.data.materials.clear()
    obj.data.materials.append(material)
    if bevel > 0:
        mod = obj.modifiers.new("bev", 'BEVEL')
        mod.width = bevel
        mod.segments = segs
        mod.limit_method = 'ANGLE'
    if smooth:
        try:
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.shade_auto_smooth(angle=math.radians(40))
        except Exception:
            for p in obj.data.polygons:
                p.use_smooth = True
    return obj

def box(name, size, loc, material, bevel=0.03, parent=None, rot=(0, 0, 0)):
    """size = (x, y, z) en metros; loc = centro.  Blender: Z arriba."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    finish(o, material, bevel)
    if parent:
        parent_keep(o, parent)
    return o

def cyl(name, r, h, loc, material, verts=32, parent=None, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, vertices=verts, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    finish(o, material, bevel)
    if parent:
        parent_keep(o, parent)
    return o

def sphere(name, r, loc, material, parent=None, scale=(1, 1, 1), sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=r, location=loc, subdivisions=sub)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    finish(o, material)
    if parent:
        parent_keep(o, parent)
    return o

def torus(name, R, r, loc, material, parent=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot,
                                     major_segments=40, minor_segments=14)
    o = bpy.context.active_object
    o.name = name
    finish(o, material)
    if parent:
        parent_keep(o, parent)
    return o

def group(name, loc=(0, 0, 0)):
    """Empty que agrupa piezas; en three.js es un nodo animable por nombre."""
    e = bpy.data.objects.new(name, None)
    e.location = loc
    bpy.context.scene.collection.objects.link(e)
    return e

def parent_keep(child, par):
    child.parent = par
    child.matrix_parent_inverse = par.matrix_world.inverted()

def export(path):
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_cameras=False,
        export_lights=False,
    )
    print("exportado", path, os.path.getsize(path) // 1024, "KB")

# paleta de la marca
TERRA = mat("terracota", "#D4735E", 0.55)
TERRA_D = mat("terracota_osc", "#B85E48", 0.6)
BEIGE = mat("beige", "#F5E6D3", 0.8)
BEIGE_D = mat("beige_osc", "#E8D4BE", 0.85)
WALL = mat("pared", "#FAFAF8", 0.9)
WOOD = mat("madera", "#C89B6D", 0.55)
WOOD_D = mat("madera_osc", "#8A5A3B", 0.5)
SAGE = mat("salvia", "#7F9C76", 0.7)
SAGE_D = mat("salvia_osc", "#5E7A56", 0.7)
DARK = mat("grafito", "#2E2A27", 0.4)
METAL = mat("laton", "#D9B26A", 0.25, 1.0)
GLASS = mat("cristal", "#BFE3F2", 0.05, 0.0, alpha=0.35)
LIGHT = mat("luz", "#FFE7B8", 0.3, emit="#FFD58A")
WHITE = mat("blanco", "#FFFFFF", 0.7)
SKY = mat("cielo", "#9ED0E6", 0.9)


# ====================================================================== LOFT
def build_loft():
    reset(); _mats.clear()
    global TERRA, TERRA_D, BEIGE, BEIGE_D, WALL, WOOD, WOOD_D, SAGE, SAGE_D, DARK, METAL, GLASS, LIGHT, WHITE
    TERRA = mat("terracota", "#D4735E", 0.55); TERRA_D = mat("terracota_osc", "#B85E48", 0.6)
    BEIGE = mat("beige", "#F5E6D3", 0.8); BEIGE_D = mat("beige_osc", "#E8D4BE", 0.85)
    WALL = mat("pared", "#FAFAF8", 0.9); WOOD = mat("madera", "#C89B6D", 0.55)
    WOOD_D = mat("madera_osc", "#8A5A3B", 0.5); SAGE = mat("salvia", "#7F9C76", 0.7)
    SAGE_D = mat("salvia_osc", "#5E7A56", 0.7); DARK = mat("grafito", "#2E2A27", 0.4)
    METAL = mat("laton", "#D9B26A", 0.25, 1.0); GLASS = mat("cristal", "#BFE3F2", 0.05, 0.0, alpha=0.35)
    LIGHT = mat("luz", "#FFE7B8", 0.3, emit="#FFD58A"); WHITE = mat("blanco", "#FFFFFF", 0.7)

    W, D, H, T = 6.0, 5.0, 3.0, 0.2   # ancho (x), fondo (y), alto, grosor

    # --- suelo
    g = group("floor")
    box("floor_slab", (W + 0.4, D + 0.4, 0.3), (0, 0, -0.15), BEIGE_D, 0.06, g)
    # tarima en tablas
    n = 12
    for i in range(n):
        x = -W / 2 + (i + 0.5) * W / n
        box(f"plank_{i}", (W / n - 0.02, D, 0.04), (x, 0, 0.02), WOOD if i % 2 else mat("madera_clara", "#D2A87C", 0.55), 0.01, g)

    # --- pared del fondo con ventana (y = +D/2)
    g = group("wall_back")
    yb = D / 2 + T / 2 - 0.1
    box("wb_left", (1.6, T, H), (-W / 2 + 0.8, yb, H / 2), WALL, 0.02, g)
    box("wb_right", (1.6, T, H), (W / 2 - 0.8, yb, H / 2), WALL, 0.02, g)
    box("wb_bottom", (W - 3.2, T, 0.9), (0, yb, 0.45), WALL, 0.02, g)
    box("wb_top", (W - 3.2, T, 0.5), (0, yb, H - 0.25), WALL, 0.02, g)
    # zócalo terracota
    box("wb_skirting", (W, T + 0.04, 0.12), (0, yb - 0.02, 0.06), TERRA, 0.01, g)

    g = group("window")
    wy = yb
    box("win_glass", (2.8, 0.04, 1.6), (0, wy, 1.7), GLASS, 0.0, g)
    for (sx, sz, lx, lz) in [(2.9, 0.08, 0, 0.9), (2.9, 0.08, 0, 2.5), (0.08, 1.6, -1.42, 1.7),
                             (0.08, 1.6, 1.42, 1.7), (0.06, 1.6, 0, 1.7), (2.8, 0.05, 0, 1.7)]:
        box("win_frame", (sx, 0.12, sz), (lx, wy, lz), DARK, 0.01, g)
    box("win_sill", (3.1, 0.35, 0.06), (0, wy - 0.2, 0.92), WOOD, 0.015, g)
    # cortinas
    box("curtain_l", (0.35, 0.08, 2.1), (-1.75, wy - 0.22, 1.85), BEIGE, 0.03, g)
    box("curtain_r", (0.35, 0.08, 2.1), (1.75, wy - 0.22, 1.85), BEIGE, 0.03, g)
    cyl("curtain_rod", 0.025, 4.0, (0, wy - 0.22, 2.92), METAL, 12, g, rot=(0, math.pi / 2, 0))

    # --- pared izquierda (x = -W/2) con arco/hornacina
    g = group("wall_left")
    xl = -W / 2 - T / 2 + 0.1
    box("wl_main", (T, D + 0.2, H), (xl, 0.1, H / 2), mat("pared_calida", "#F3E9DF", 0.9), 0.02, g)
    box("wl_skirting", (T + 0.04, D, 0.12), (xl + 0.02, 0, 0.06), TERRA, 0.01, g)
    # cuadro
    box("art_frame", (0.06, 1.2, 0.9), (xl + 0.13, -0.6, 1.9), WOOD_D, 0.01, g)
    box("art_canvas", (0.02, 1.05, 0.75), (xl + 0.17, -0.6, 1.9), TERRA, 0.0, g)
    sphere("art_sun", 0.18, (xl + 0.19, -0.45, 2.0), mat("sol", "#F2C46D", 0.6), g, scale=(0.15, 1, 1))
    box("art_hill", (0.02, 1.05, 0.25), (xl + 0.19, -0.6, 1.65), SAGE, 0.0, g)
    # balda con libros
    box("shelf", (0.3, 1.4, 0.05), (xl + 0.25, 1.4, 2.2), WOOD, 0.01, g)
    cols = [TERRA, SAGE, BEIGE_D, DARK, TERRA_D, SAGE_D]
    for i, c in enumerate(cols):
        h = 0.28 + (i % 3) * 0.05
        box(f"book_{i}", (0.22, 0.07, h), (xl + 0.25, 0.85 + i * 0.09, 2.225 + h / 2), c, 0.005, g)
    sphere("shelf_vase", 0.1, (xl + 0.25, 1.85, 2.33), WHITE, g, scale=(1, 1, 1.3))

    # --- cama (zona dormitorio, esquina fondo-derecha)
    g = group("bed", (1.7, 1.05, 0))
    box("bed_base", (2.0, 2.6, 0.35), (1.7, 1.05, 0.2), WOOD, 0.04, g)
    box("bed_mattress", (1.9, 2.4, 0.25), (1.7, 0.95, 0.5), WHITE, 0.08, g)
    box("bed_blanket", (1.95, 1.5, 0.08), (1.7, 0.45, 0.62), TERRA, 0.04, g)
    box("bed_throw", (1.98, 0.35, 0.09), (1.7, -0.15, 0.64), BEIGE, 0.04, g)
    box("bed_head", (2.1, 0.15, 1.3), (1.7, 2.33, 0.65), BEIGE_D, 0.06, g)
    for i, xx in enumerate((1.25, 2.15)):
        box(f"pillow_{i}", (0.75, 0.4, 0.18), (xx, 1.9, 0.72), WHITE, 0.08, g)
    box("pillow_deco", (0.45, 0.15, 0.35), (1.7, 1.75, 0.78), SAGE, 0.07, g)
    # mesilla + lámpara
    box("nightstand", (0.5, 0.45, 0.5), (0.4, 2.0, 0.25), WOOD_D, 0.03, g)
    cyl("ns_lamp_base", 0.07, 0.25, (0.4, 2.0, 0.62), METAL, 16, g)
    cyl("ns_lamp_shade", 0.16, 0.2, (0.4, 2.0, 0.83), mat("pantalla", "#FFF4DE", 0.5, emit="#FFDCA0"), 24, g)

    # --- sofá (zona salón, delante-izquierda)
    g = group("sofa", (-1.6, -1.2, 0))
    sx, sy = -1.6, -1.2
    box("sofa_base", (2.2, 0.9, 0.35), (sx, sy, 0.25), BEIGE, 0.08, g)
    box("sofa_back", (2.2, 0.25, 0.55), (sx, sy - 0.4, 0.65), BEIGE, 0.1, g)
    box("sofa_arm_l", (0.22, 0.9, 0.5), (sx - 1.05, sy, 0.45), BEIGE, 0.1, g)
    box("sofa_arm_r", (0.22, 0.9, 0.5), (sx + 1.05, sy, 0.45), BEIGE, 0.1, g)
    for i, xx in enumerate((sx - 0.48, sx + 0.48)):
        box(f"seat_{i}", (0.92, 0.7, 0.15), (xx, sy + 0.05, 0.5), BEIGE_D, 0.06, g)
    box("cushion_a", (0.45, 0.14, 0.4), (sx - 0.6, sy - 0.22, 0.75), TERRA, 0.07, g, rot=(0.25, 0, 0.1))
    box("cushion_b", (0.4, 0.14, 0.38), (sx + 0.55, sy - 0.22, 0.75), SAGE, 0.07, g, rot=(0.25, 0, -0.12))
    for i, (xx, yy) in enumerate([(sx - 1.0, sy - 0.35), (sx + 1.0, sy - 0.35), (sx - 1.0, sy + 0.35), (sx + 1.0, sy + 0.35)]):
        cyl(f"sofa_leg_{i}", 0.035, 0.1, (xx, yy, 0.05), WOOD_D, 8, g)
    # el sofá mira hacia +y (al interior); giramos el grupo
    g.rotation_euler = (0, 0, 0)

    # --- alfombra + mesa de centro
    g = group("rug", (-1.6, 0.1, 0))
    cyl("rug_disc", 1.25, 0.03, (-1.6, 0.1, 0.055), mat("alfombra", "#E9C9A8", 0.95), 48, g)
    torus("rug_ring", 1.05, 0.02, (-1.6, 0.1, 0.07), TERRA, g)

    g = group("table", (-1.6, 0.1, 0))
    cyl("table_top", 0.5, 0.07, (-1.6, 0.1, 0.45), WOOD, 40, g, bevel=0.02)
    cyl("table_leg", 0.06, 0.38, (-1.6, 0.1, 0.24), DARK, 16, g)
    cyl("table_foot", 0.25, 0.04, (-1.6, 0.1, 0.07), DARK, 32, g)
    # taza + libro
    cyl("mug", 0.06, 0.1, (-1.45, 0.2, 0.54), TERRA, 20, g)
    box("book_table", (0.3, 0.22, 0.04), (-1.75, 0.0, 0.51), SAGE_D, 0.005, g, rot=(0, 0, 0.3))

    # --- cocina (fondo-izquierda, contra pared del fondo)
    g = group("kitchen", (-1.5, 2.1, 0))
    kx, ky = -1.35, 2.05
    box("k_cabinets", (2.6, 0.65, 0.85), (kx, ky, 0.43), mat("verde_cocina", "#6F8B69", 0.55), 0.02, g)
    box("k_counter", (2.7, 0.7, 0.06), (kx, ky - 0.02, 0.88), WHITE, 0.01, g)
    for i in range(4):
        box(f"k_handle_{i}", (0.25, 0.03, 0.025), (kx - 0.97 + i * 0.65, ky - 0.34, 0.75), METAL, 0.005, g)
    box("k_sink", (0.55, 0.4, 0.03), (kx + 0.5, ky, 0.915), mat("acero", "#C9CED1", 0.25, 0.9), 0.01, g)
    cyl("k_tap", 0.02, 0.3, (kx + 0.5, ky + 0.25, 1.05), METAL, 10, g)
    box("k_hob", (0.6, 0.45, 0.02), (kx - 0.6, ky, 0.92), DARK, 0.005, g)
    cyl("k_pot", 0.14, 0.15, (kx - 0.72, ky, 1.0), TERRA, 24, g)
    # baldas superiores
    box("k_shelf", (1.8, 0.28, 0.05), (kx, ky + 0.15, 1.9), WOOD, 0.01, g)
    for i in range(4):
        cyl(f"k_jar_{i}", 0.07, 0.18 + 0.03 * (i % 2), (kx - 0.6 + i * 0.4, ky + 0.15, 2.02), [WHITE, BEIGE_D, TERRA, WHITE][i], 16, g)
    # lámparas colgantes
    for i, xx in enumerate((kx - 0.6, kx + 0.6)):
        cyl(f"k_cable_{i}", 0.008, 0.8, (xx, ky - 0.7, 2.6), DARK, 6, g)
        bpy.ops.mesh.primitive_cone_add(radius1=0.2, radius2=0.04, depth=0.25, location=(xx, ky - 0.7, 2.08), vertices=24)
        c = bpy.context.active_object; c.name = f"k_pendant_{i}"; finish(c, TERRA); parent_keep(c, g)
        sphere(f"k_bulb_{i}", 0.06, (xx, ky - 0.7, 1.95), LIGHT, g)
    # taburetes / barra
    box("k_island", (1.6, 0.5, 0.05), (kx, ky - 1.0, 1.0), WOOD, 0.015, g)
    box("k_island_leg_l", (0.06, 0.4, 1.0), (kx - 0.75, ky - 1.0, 0.5), DARK, 0.01, g)
    box("k_island_leg_r", (0.06, 0.4, 1.0), (kx + 0.75, ky - 1.0, 0.5), DARK, 0.01, g)

    g = group("stools", (-1.35, 0.6, 0))
    for i, xx in enumerate((kx - 0.4, kx + 0.4)):
        cyl(f"stool_seat_{i}", 0.18, 0.06, (xx, ky - 1.5, 0.72), TERRA, 24, g, bevel=0.02)
        cyl(f"stool_leg_{i}", 0.025, 0.7, (xx, ky - 1.5, 0.36), DARK, 8, g)
        torus(f"stool_ring_{i}", 0.13, 0.012, (xx, ky - 1.5, 0.3), DARK, g)

    # --- escritorio (nómadas digitales) en la derecha, delante
    g = group("desk", (2.1, -1.5, 0))
    dx, dy = 2.15, -1.55
    box("desk_top", (1.4, 0.65, 0.05), (dx, dy, 0.76), WOOD, 0.01, g)
    for i, (xx, yy) in enumerate([(dx - 0.65, dy - 0.28), (dx + 0.65, dy - 0.28), (dx - 0.65, dy + 0.28), (dx + 0.65, dy + 0.28)]):
        box(f"desk_leg_{i}", (0.04, 0.04, 0.74), (xx, yy, 0.37), DARK, 0.005, g)
    box("laptop_base", (0.4, 0.28, 0.02), (dx - 0.1, dy, 0.8), mat("aluminio", "#BFC3C7", 0.3, 0.8), 0.005, g)
    box("laptop_screen", (0.4, 0.02, 0.27), (dx - 0.1, dy + 0.15, 0.94), mat("aluminio", "#BFC3C7", 0.3, 0.8), 0.005, g, rot=(-0.2, 0, 0))
    box("laptop_display", (0.36, 0.005, 0.23), (dx - 0.1, dy + 0.135, 0.94), mat("pantalla_on", "#2B3A55", 0.2, emit="#6FA3D9"), 0.0, g, rot=(-0.2, 0, 0))
    cyl("desk_mug", 0.05, 0.09, (dx + 0.4, dy - 0.1, 0.83), WHITE, 16, g)
    # silla
    box("chair_seat", (0.48, 0.45, 0.06), (dx - 0.1, dy - 0.65, 0.47), TERRA, 0.03, g)
    box("chair_back", (0.48, 0.06, 0.45), (dx - 0.1, dy - 0.88, 0.75), TERRA, 0.03, g)
    for i, (xx, yy) in enumerate([(dx - 0.3, dy - 0.45), (dx + 0.1, dy - 0.45), (dx - 0.3, dy - 0.85), (dx + 0.1, dy - 0.85)]):
        cyl(f"chair_leg_{i}", 0.02, 0.45, (xx, yy, 0.225), WOOD_D, 8, g)

    # --- planta grande
    g = group("plant", (-2.55, 1.0, 0))
    px, py = -2.5, 0.95
    cyl("pot", 0.25, 0.45, (px, py, 0.23), TERRA, 32, g, bevel=0.02)
    cyl("soil", 0.23, 0.02, (px, py, 0.45), WOOD_D, 24, g)
    cyl("trunk", 0.03, 0.8, (px, py, 0.85), WOOD_D, 8, g)
    import random
    random.seed(4)
    for i in range(9):
        a = i / 9 * math.tau
        r = 0.22 + random.random() * 0.12
        z = 1.05 + random.random() * 0.6
        sphere(f"leaf_{i}", 0.17 + random.random() * 0.06, (px + math.cos(a) * r, py + math.sin(a) * r, z),
               SAGE if i % 2 else SAGE_D, g, scale=(1, 1, 0.6), sub=1)

    # --- lámpara de pie (arco)
    g = group("lamp", (0.6, -2.0, 0))
    lx, ly = 0.55, -2.05
    cyl("lamp_base", 0.18, 0.05, (lx, ly, 0.03), DARK, 32, g)
    cyl("lamp_pole", 0.02, 1.7, (lx, ly, 0.88), DARK, 8, g)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25, location=(lx, ly, 1.8), segments=24, ring_count=12)
    s = bpy.context.active_object; s.name = "lamp_shade"
    # media esfera: escalado vertical
    s.scale = (1, 1, 0.6); bpy.ops.object.transform_apply(scale=True)
    finish(s, mat("pantalla", "#FFF4DE", 0.5, emit="#FFDCA0")); parent_keep(s, g)

    # --- rincón mascota (pet friendly)
    g = group("petbed", (0.3, 0.2, 0))
    torus("pet_ring", 0.38, 0.12, (0.25, 0.0, 0.12), BEIGE_D, g)
    cyl("pet_cushion", 0.36, 0.08, (0.25, 0.0, 0.06), SAGE, 32, g)
    sphere("pet_ball", 0.08, (0.8, 0.25, 0.08), mat("pelota", "#E8C547", 0.5), g)
    cyl("pet_bowl", 0.12, 0.07, (0.8, -0.25, 0.04), TERRA, 24, g)

    # --- maleta (entrada)
    g = group("suitcase", (2.6, -0.3, 0))
    box("sc_body", (0.5, 0.28, 0.7), (2.55, -0.35, 0.42), TERRA, 0.06, g)
    box("sc_stripe", (0.52, 0.3, 0.06), (2.55, -0.35, 0.55), BEIGE, 0.02, g)
    box("sc_handle_l", (0.03, 0.03, 0.35), (2.45, -0.35, 0.93), DARK, 0.005, g)
    box("sc_handle_r", (0.03, 0.03, 0.35), (2.65, -0.35, 0.93), DARK, 0.005, g)
    box("sc_handle_t", (0.23, 0.04, 0.04), (2.55, -0.35, 1.1), DARK, 0.01, g)
    for i, xx in enumerate((2.38, 2.72)):
        cyl(f"sc_wheel_{i}", 0.04, 0.04, (xx, -0.45, 0.05), DARK, 12, g, rot=(0, math.pi / 2, 0))

    # --- llave + wifi flotantes (iconos) se modelan aparte
    export(os.path.join(OUT, "loft.glb"))


# ====================================================================== LLAVE
def build_key():
    reset(); _mats.clear()
    gold = mat("laton", "#D9B26A", 0.25, 1.0)
    terra = mat("terracota", "#D4735E", 0.5)
    white = mat("blanco", "#FFFFFF", 0.6)
    root = group("key")
    torus("key_bow", 0.32, 0.08, (0, 0, 0), gold, root, rot=(math.pi / 2, 0, 0))
    cyl("key_shaft", 0.06, 1.3, (0.95, 0, 0), gold, 20, root, rot=(0, math.pi / 2, 0))
    box("key_tooth_1", (0.08, 0.06, 0.25), (1.35, 0, -0.14), gold, 0.01, root)
    box("key_tooth_2", (0.08, 0.06, 0.18), (1.5, 0, -0.11), gold, 0.01, root)
    box("key_tooth_3", (0.08, 0.06, 0.3), (1.2, 0, -0.16), gold, 0.01, root)
    cyl("key_collar", 0.09, 0.08, (0.35, 0, 0), gold, 20, root, rot=(0, math.pi / 2, 0))
    # anilla + llavero con el "4"
    torus("key_ring", 0.22, 0.025, (-0.5, 0, 0), gold, root, rot=(math.pi / 2, 0, 0))
    tag = box("key_tag", (0.55, 0.12, 0.65), (-0.95, 0, -0.35), terra, 0.08, root, rot=(0, 0.35, 0))
    four = make_text("4", (-0.98, -0.08, -0.38), 0.45, white, depth=0.04, rot=(math.pi / 2, 0.35, 0))
    four.name = "key_tag_4"; parent_keep(four, root)
    export(os.path.join(OUT, "key.glb"))


def make_text(txt, loc, size, material, depth=0.1, rot=(math.pi / 2, 0, 0)):
    bpy.ops.object.text_add(location=loc, rotation=rot)
    t = bpy.context.active_object
    t.data.body = txt
    t.data.size = size
    t.data.extrude = depth
    t.data.bevel_depth = depth * 0.25
    t.data.bevel_resolution = 2
    t.data.align_x = 'CENTER'
    t.data.align_y = 'CENTER'
    bpy.ops.object.convert(target='MESH')
    t = bpy.context.active_object
    t.data.materials.clear(); t.data.materials.append(material)
    return t


# ====================================================================== LOGO 4
def build_logo():
    reset(); _mats.clear()
    terra = mat("terracota", "#D4735E", 0.45)
    white = mat("blanco", "#FFFFFF", 0.5)
    root = group("logo4")
    box("logo_block", (1.4, 0.5, 1.6), (0, 0, 0), terra, 0.22, root)
    t = make_text("4", (0, -0.27, -0.05), 1.35, white, depth=0.08)
    t.name = "logo_4"; parent_keep(t, root)
    export(os.path.join(OUT, "logo4.glb"))


# ====================================================================== MALETA (suelta)
def build_suitcase():
    reset(); _mats.clear()
    terra = mat("terracota", "#D4735E", 0.45)
    beige = mat("beige", "#F5E6D3", 0.7)
    dark = mat("grafito", "#2E2A27", 0.4)
    gold = mat("laton", "#D9B26A", 0.25, 1.0)
    root = group("suitcase")
    box("sc_body", (1.0, 0.55, 1.4), (0, 0, 0), terra, 0.14, root)
    for i, zz in enumerate((-0.35, 0.35)):
        box(f"sc_rib_{i}", (1.03, 0.58, 0.07), (0, 0, zz), mat("terracota_osc", "#B85E48", 0.5), 0.03, root)
    box("sc_label", (0.4, 0.02, 0.28), (0.15, -0.29, 0.05), beige, 0.02, root)
    box("sc_lock", (0.14, 0.04, 0.1), (0, -0.29, 0.6), gold, 0.01, root)
    box("sc_handle_l", (0.05, 0.05, 0.6), (-0.22, 0, 0.98), dark, 0.01, root)
    box("sc_handle_r", (0.05, 0.05, 0.6), (0.22, 0, 0.98), dark, 0.01, root)
    box("sc_handle_t", (0.5, 0.07, 0.07), (0, 0, 1.3), dark, 0.025, root)
    for i, xx in enumerate((-0.38, 0.38)):
        cyl(f"sc_wheel_{i}", 0.08, 0.07, (xx, 0.12, -0.76), dark, 16, root, rot=(0, math.pi / 2, 0))
    # pegatina "MURCIA" circular
    cyl("sc_sticker", 0.16, 0.02, (-0.27, -0.28, -0.25), mat("sol", "#F2C46D", 0.6), 32, root, rot=(math.pi / 2, 0, 0))
    export(os.path.join(OUT, "suitcase.glb"))


# ====================================================================== SOL (Murcia)
def build_sun():
    reset(); _mats.clear()
    sun = mat("sol", "#F2B84B", 0.4, emit="#F7C46A")
    ray = mat("sol_rayo", "#E89A3C", 0.5)
    root = group("sun")
    sphere("sun_core", 0.6, (0, 0, 0), sun, root, sub=3)
    for i in range(12):
        a = i / 12 * math.tau
        dirv = Vector((math.cos(a), 0, math.sin(a)))
        bpy.ops.mesh.primitive_cone_add(radius1=0.12, radius2=0.0, depth=0.4,
                                        location=dirv * 0.95,
                                        rotation=dirv.to_track_quat('Z', 'Y').to_euler(), vertices=12)
        c = bpy.context.active_object; c.name = f"sun_ray_{i}"; finish(c, ray); parent_keep(c, root)
    export(os.path.join(OUT, "sun.glb"))


if __name__ == "__main__":
    build_loft()
    build_key()
    build_logo()
    build_suitcase()
    build_sun()
