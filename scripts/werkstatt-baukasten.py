"""Rebuild the original, six-module Sabala workshop model with Blender.

Run from the project root:
/Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/werkstatt-baukasten.py
The browser animates the six named groups, the lid and the central browser.
"""
import bpy
import math
from mathutils import Vector
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/akademie/webkurs/3d"
SOURCE = ROOT / "docs/Brandstrategie/3d"
OUT.mkdir(parents=True, exist_ok=True)
SOURCE.mkdir(parents=True, exist_ok=True)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

def material(name, color, metal=0, rough=.3, glow=0, transmission=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rough
    p.inputs["Coat Weight"].default_value = .35
    if transmission:
        p.inputs["Transmission Weight"].default_value = transmission
        p.inputs["IOR"].default_value = 1.45
    if glow:
        p.inputs["Emission Color"].default_value = (*color, 1)
        p.inputs["Emission Strength"].default_value = glow
    return m

carbon = material("Obsidian ceramic", (.034,.041,.048), .65, .26)
gold = material("Brushed champagne titanium", (.64,.40,.17), .85, .24)
edge = material("Polished light metal", (.9,.69,.39), .8, .18)
black = material("Rubber recess", (.008,.012,.018), .05, .55)
glass = material("Smoked optical glass", (.22,.30,.36), .12, .13, transmission=.72)
light = material("Amber circuit light", (1,.43,.10), .2, .22, 3)
white = material("Soft white light", (.85,.94,1), .15, .25, 2)

def group(name, parent=None, location=(0,0,0)):
    ob = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(ob)
    ob.location = location
    ob.parent = parent
    return ob

model = group("Werkzeugkasten")
body = group("Chassis", model)
modules = []

def finish(ob, name, mat, parent, location, bevel=0):
    ob.name = name
    ob.data.materials.append(mat)
    ob.parent = parent
    ob.location = location
    if bevel:
        mod = ob.modifiers.new("Machined edge", "BEVEL")
        mod.width = bevel
        mod.segments = 3
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob

def box(name, size, loc, mat, parent=body, bevel=.04):
    bpy.ops.mesh.primitive_cube_add()
    ob = bpy.context.object
    ob.scale = tuple(s/2 for s in size)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(ob, name, mat, parent, loc, bevel)

def cylinder(name, radius, depth, loc, mat, parent=body, vertices=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth)
    return finish(bpy.context.object, name, mat, parent, loc, min(.035,depth*.18))

def ring(name, radius, tube, loc, mat, parent=body, rotation=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_segments=64, minor_segments=8, major_radius=radius, minor_radius=tube)
    ob = finish(bpy.context.object, name, mat, parent, loc)
    ob.rotation_euler = rotation
    return ob

def ball(name, radius, loc, mat, parent=body):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=radius)
    return finish(bpy.context.object,name,mat,parent,loc)

def line(name, points, radius, mat, parent=body):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"; curve.resolution_u = 1
    curve.bevel_depth = radius; curve.bevel_resolution = 2
    spline = curve.splines.new("POLY")
    spline.points.add(len(points)-1)
    for p,co in zip(spline.points,points): p.co = (*co,1)
    ob = bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(ob)
    ob.parent=parent; ob.data.materials.append(mat)
    bpy.context.view_layer.objects.active=ob
    ob.select_set(True)
    bpy.ops.object.convert(target="MESH")
    ob.select_set(False)
    return ob

# A recognisable portable workbench with six machined cartridge bays.
cylinder("Hexagonal lower shell",3.02,.25,(0,0,.04),carbon,vertices=6)
cylinder("Perimeter metal seam",3.045,.045,(0,0,.18),gold,vertices=6)
cylinder("Inset upper deck",2.96,.14,(0,0,.27),carbon,vertices=6)
cylinder("Central optical mount",.76,.15,(0,0,.42),gold)
cylinder("Central optical well",.67,.12,(0,0,.51),black)
ring("Core light",.58,.018,(0,0,.59),light)
for j in range(6):
    a=math.pi/3*j + math.pi/6
    for r in [2.69,2.78]:
        cylinder("Deck fastener",.035,.025,(math.cos(a)*r,math.sin(a)*r,.36),edge,vertices=12)
    pts=[(math.cos(a)*.73,math.sin(a)*.73,.36),(math.cos(a)*1.28,math.sin(a)*1.28,.36)]
    line("Power channel",pts,.013,light)
    # A deep vertical vent on the edge of the shell.
    for k in range(4):
        a2=a+(k-1.5)*.035
        box("Air intake",(.045,.12,.09),(math.cos(a2)*2.52,math.sin(a2)*2.52,.04),black,bevel=.008)

for i in range(6):
    a=math.pi/3*i + math.pi/6
    g=group("Module_%02d"%(i+1),model,(math.cos(a)*1.86,math.sin(a)*1.86,.46))
    modules.append(g)
    box("Cartridge lower housing",(1.24,1.21,.2),(0,0,0),gold,g,.09)
    box("Cartridge ceramic",(1.18,1.15,.2),(0,0,.075),carbon,g,.075)
    box("Optical work surface",(1.05,1.02,.05),(0,0,.195),glass,g,.04)
    box("Status light",(.55,.017,.018),(0,-.54,.19),light,g,.006)
    box("Grip",(.55,.09,.07),(0,-.61,.02),black,g,.02)
    for x in [-.51,.51]:
        cylinder("Captive screw",.027,.018,(x,.47,.205),edge,g,12)

# 01 / Plan: a three-dimensional route between architectural nodes.
g=modules[0]
line("Plan route",[(-.37,-.3,.25),(-.37,.27,.25),(.33,.27,.25),(.33,-.12,.25),(-.06,-.12,.25)],.018,light,g)
for x,y,h in [(-.37,-.3,.22),(-.37,.27,.38),(.33,.27,.28),(.33,-.12,.47)]:
    box("Plan pillar",(.18,.18,h),(x,y,.24+h/2),glass,g,.018)
    box("Plan node",(.2,.2,.028),(x,y,.24+h),edge,g,.01)

# 02 / Layout: nested physical layers that make the construction visible.
g=modules[1]
for i in range(4):
    box("Page architecture",(.76,.66,.045),(i*.025,i*.025,.29+i*.13),glass if i%2 else edge,g,.025)
    box("Page accent",(.56,.015,.02),(i*.025,i*.025-.26,.32+i*.13),light,g,.006)

# 03 / Image: two standing optical frames.
g=modules[2]
for x,y,z in [(-.14,.13,.54),(.17,-.15,.43)]:
    box("Image frame",(.7,.085,.51),(x,y,z),edge,g,.027)
    box("Optical image",(.61,.018,.42),(x,y-.052,z),glass,g,.015)
    line("Image horizon",[(x-.25,y-.069,z-.1),(x-.06,y-.069,z+.06),(x+.04,y-.069,z-.01),(x+.24,y-.069,z+.14)],.012,light,g)

# 04 / Motion: a kinetic gyroscope, physically distinct from the other tools.
g=modules[3]
ball("Gyroscope core",.12,(0,0,.57),white,g)
for r,rot in [(.36,(.35,.6,.2)),(.44,(1.2,.25,-.2)),(.29,(.8,-.6,.6))]:
    ring("Kinetic ring",r,.023,(0,0,.57),edge,g,rot)
ball("Orbit light",.045,(.34,0,.6),light,g)

# 05 / Code: an exploded processor with visible pins and a luminous core.
g=modules[4]
for i in range(3):
    box("Processor layer",(.65,.65,.055),(0,0,.29+i*.14),carbon if i==0 else glass,g,.035)
box("Processor heart",(.24,.24,.11),(0,0,.69),light,g,.015)
for k in range(6):
    n=(k-2.5)*.105
    for side in [-1,1]:
        box("Processor pin",(.045,.15,.027),(n,side*.38,.30),edge,g,.008)
        box("Processor pin",(.15,.045,.027),(side*.38,n,.30),edge,g,.008)

# 06 / Publish: an illuminated globe and its satellite.
g=modules[5]
ball("Optical globe",.34,(0,0,.61),glass,g)
for angle in [0,math.pi/3,math.pi*2/3]:
    ring("Meridian",.35,.012,(0,0,.61),edge,g,(math.pi/2,0,angle))
for z in [-.18,0,.18]:
    ring("Latitude",math.sqrt(.35**2-z**2),.012,(0,0,.61+z),edge,g)
ring("Publish orbit",.46,.013,(0,0,.61),light,g,(.3,.55,.2))
ball("Satellite",.057,(.43,0,.76),white,g)

# A browser-sized screen gives the object an immediate link to web design.
screen=group("ProjectScreen",model,(0,.18,1.23))
screen.rotation_euler=(math.radians(73),0,0)
box("Browser display shell",(2.07,1.34,.10),(0,0,0),gold,screen,.07)
box("Browser display glass",(1.99,1.26,.04),(0,0,.065),black,screen,.045)
tex=bpy.data.materials.new("Your website image")
tex.use_nodes=True
n=tex.node_tree.nodes; p=n.get("Principled BSDF")
t=n.new("ShaderNodeTexImage")
t.image=bpy.data.images.load(str(ROOT/"public/akademie/webkurs/holo/bildwelt.png"))
tex.node_tree.links.new(t.outputs["Color"],p.inputs["Base Color"])
tex.node_tree.links.new(t.outputs["Color"],p.inputs["Emission Color"])
p.inputs["Emission Strength"].default_value=.25
p.inputs["Roughness"].default_value=.32
bpy.ops.mesh.primitive_plane_add(size=2)
plane=bpy.context.object
plane.scale=(.95,.54,1)
bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
finish(plane,"Website canvas",tex,screen,(0,-.035,.093))
for i in range(3):
    ball("Browser indicator",.018,(-.88+i*.065,.57,.10),edge,screen)
box("Browser address",(.83,.028,.005),(.12,.57,.098),carbon,screen,.01)

# A retracting split cover reveals the six cartridges.
lid=group("Lid",model,(0,0,1.16))
for j in range(6):
    a=math.pi/3*j
    r=2.5
    ob=box("Cover rim", (2.82,.055,.07),(math.cos(a)*r,math.sin(a)*r,0),edge,lid,.02)
    ob.rotation_euler.z=a+math.pi/2
# Glass ribs stay transparent rather than covering the entire collection of tools.
for side in [-1,1]:
    ob=box("Optical cover wing",(1.4,4.3,.035),(side*1.65,0,-.04),glass,lid,.08)
    ob.rotation_euler.y=side*.08

# Render lights and camera are deliberately excluded from the glTF.
scene=bpy.context.scene
scene.render.engine="CYCLES"
scene.cycles.samples=24
scene.cycles.use_denoising=True
scene.render.resolution_x=1400; scene.render.resolution_y=1100
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.world.color=(.13,.13,.13)
for name,pos,power,size,color in [
 ("Large softbox",(2,-4,8),1900,7,(1,.85,.64)),
 ("Cool edge",(-5,1,6),2400,5,(.72,.83,1)),
 ("Rim strip",(4,5,4),2400,4,(1,.70,.35)),
]:
    bpy.ops.object.light_add(type="AREA",location=pos)
    l=bpy.context.object;l.name=name;l.data.energy=power;l.data.shape="DISK";l.data.size=size;l.data.color=color
    l.rotation_euler=(Vector((0,0,.5))-l.location).to_track_quat("-Z","Y").to_euler()
bpy.ops.object.camera_add(location=(8,-11,9))
camera=bpy.context.object;camera.name="Studio camera"
camera.rotation_euler=(Vector((0,0,.65))-camera.location).to_track_quat("-Z","Y").to_euler()
camera.data.type="ORTHO";camera.data.ortho_scale=8.6
scene.camera=camera
scene.view_settings.view_transform="AgX"

bpy.ops.object.select_all(action="DESELECT")
for ob in model.children_recursive: ob.select_set(True)
model.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(OUT/"werkzeugkasten.glb"),export_format="GLB",use_selection=True,export_yup=True,export_apply=True,export_animations=False)
bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE/"werkzeugkasten.blend"))
scene.render.image_settings.file_format="PNG"
scene.render.filepath=str(OUT/"werkzeugkasten.png")
bpy.ops.render.render(write_still=True)
print("Saved original Blender model, web GLB and transparent fallback.")
