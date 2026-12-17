"""NEXTELCO Academia – original procedural product study, Blender 4.3+."""
import bpy, math, os, sys
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
output = args[0] if args else "/tmp/estacion.png"
width = int(args[1]) if len(args) > 1 else 1600
samples = int(args[2]) if len(args) > 2 else 96
source = args[3] if len(args) > 3 else ""

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = samples
scene.cycles.use_denoising = False
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = .016
scene.cycles.adaptive_min_samples = 36
scene.cycles.max_bounces = 6
scene.cycles.transmission_bounces = 5
scene.render.resolution_x = width
scene.render.resolution_y = round(width * 2 / 3)
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.filepath = output
scene.render.threads_mode = 'FIXED'
scene.render.threads = min(8, os.cpu_count() or 4)
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
world = scene.world or bpy.data.worlds.new('Blue hour')
scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (.46,.55,.8,1)
world.node_tree.nodes['Background'].inputs[1].default_value = .27

def srgb(rgb):
    def linear(x):
        return x / 12.92 if x < .04045 else ((x + .055) / 1.055) ** 2.4
    if isinstance(rgb, str):
        rgb = [int(rgb[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(linear(x) for x in rgb)

def mat(name, color, metal=0, rough=.35, emit=0, transmission=0, coat=.25):
    m = bpy.data.materials.new(name); m.diffuse_color = (*srgb(color), 1); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF'].inputs
    p['Base Color'].default_value = (*srgb(color), 1)
    p['Metallic'].default_value = metal
    p['Roughness'].default_value = rough
    p['Coat Weight'].default_value = coat
    p['Coat Roughness'].default_value = .17
    p['IOR'].default_value = 1.48
    p['Emission Color'].default_value = (*srgb(color), 1)
    p['Emission Strength'].default_value = emit
    p['Transmission Weight'].default_value = transmission
    return m

black = mat('Obsidian anodized alloy', '161f30', .73, .3)
black2 = mat('Brushed graphite', '242b36', .76, .37)
dark = mat('Inset ceramic', '061427', .27, .36)
steel = mat('Polished blue steel', '8194b6', .82, .22)
cool = mat('Physical cobalt', '0344dd', .48, .22)
diffuser = mat('Electric cobalt edge', '2660ff', .22, .24, .36)
rim = mat('Blue-white edge', '8ac6ff', .25, .22, .46)
highlight = mat('Instrument white', 'def0ff', .24, .3, .36)
blueglass = mat('Cast cobalt glass', '3071fc', .15, .18, .14, .45)
darkglass = mat('Smoky lacquered glass', '111f38', .53, .24, .04)
code = mat('Muted blue inlay', '344c74', .18, .32, .10)
lightline = mat('Signal blue', '2e88ff', .25, .24, .36)

rot = math.radians(-13)
def tr(p):
    return (p[0]*math.cos(rot)-p[1]*math.sin(rot), p[0]*math.sin(rot)+p[1]*math.cos(rot), p[2])

def box(name, center, size, material, bevel=.055, turn=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=tr(center))
    o = bpy.context.object
    o.name = name
    o.dimensions = size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler[2] = rot + turn
    mod=o.modifiers.new('Machined fillet', 'BEVEL')
    mod.width=min(bevel,min(size)*.49); mod.segments=4
    o.modifiers.new('Weighted face normals','WEIGHTED_NORMAL')
    o.data.materials.append(material)
    return o

def tube(name, points, material, radius=.016, smooth=False):
    c = bpy.data.curves.new(name, 'CURVE')
    c.dimensions='3D'; c.resolution_u=20; c.bevel_depth=radius; c.bevel_resolution=4
    if smooth:
        s=c.splines.new('BEZIER'); s.bezier_points.add(len(points)-1)
        for b,p in zip(s.bezier_points,points):
            b.co=tr(p); b.handle_left_type='AUTO'; b.handle_right_type='AUTO'
    else:
        s=c.splines.new('POLY'); s.points.add(len(points)-1)
        for k,p in zip(s.points,points): k.co=(*tr(p),1)
    o=bpy.data.objects.new(name,c); scene.collection.objects.link(o); o.data.materials.append(material)
    return o

def cylinder(name, p, radius, depth, material):
    bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=radius,depth=depth,location=tr(p))
    o=bpy.context.object; o.name=name; o.data.materials.append(material)
    b=o.modifiers.new('Fillet','BEVEL'); b.width=min(radius/5, depth/4); b.segments=2
    o.modifiers.new('Weighted highlights','WEIGHTED_NORMAL')
    return o

# Base slab: broad machined chamfer and slots on the two exposed edges.
box('WORKBENCH · bottom', (0,0,.33), (5.8,3.7,.52), black, .19)
box('WORKBENCH · lower bright seam', (0,0,.13), (5.63,3.54,.13), steel, .063)
box('WORKBENCH · isolation seam', (0,0,.20), (5.68,3.54,.066), dark, .03)
box('WORKBENCH · lid seat', (0,0,.61), (5.55,3.5,.13), black2, .06)
box('WORKBENCH · left recessed mouth',(-1.64,-1.851,.35),(1.63,.032,.145),dark,.016)
for i in range(9):
    box('Horizontal cooling slots',(-2.28+i*.16,-1.877,.352),(.077,.023,.047),steel,.008)
box('WORKBENCH · data port',(1.52,-1.846,.36),(.93,.038,.158),dark,.018)
box('WORKBENCH · blue lip',(1.52,-1.873,.324),(.69,.022,.026),lightline,.01)
for z in [0.25,0.40,0.49]:
    box('Layer cut on side',(2.90,.52,z),(.025,1.55,.033),dark,.012)
for x,y in [(-2.31,-1.29),(2.31,-1.29),(-2.31,1.29),(2.31,1.29)]:
    cylinder('Workholding foot',(x,y,.065),.115,.15,black2)

# Cobalt assembly, refractive rim and 24 exposed 'teeth' along the face.
box('COBALT · lower flange',(-.18,.13,1.02),(5.17,3.21,.145),cool,.068)
box('COBALT · optical edge',(-.18,.13,1.16),(5.30,3.32,.18),blueglass,.085)
box('COBALT · restrained light seam',(-.18,.13,1.27),(5.30,3.32,.041),diffuser,.016)
box('COBALT · lens seat',(-.18,.13,1.40),(5.21,3.24,.21),cool,.088)
box('COBALT · top seam',(-.18,.13,1.52),(5.01,3.01,.07),black2,.028)
for i in range(23):
    x=-2.52+i*.197
    box('Heat sink tooth',(x,-1.491,1.41),(.115,.128,.145), cool if i%3 else diffuser,.019)
for i in range(12):
    y=-.90+i*.21
    box('Optical side tooth',(2.457,y,1.40),(.135,.115,.16),cool if i%3 else diffuser,.018)
for x,y in [(-2.26,-1.19),(1.89,-1.19),(-2.26,1.48),(1.89,1.48)]:
    cylinder('Disc under optics',(x,y,.80),.22,.17,black2)
    cylinder('Hard stop on lift rail',(x,y,.89),.115,.121,steel)
    cylinder('Hard stop on lift rail',(x,y,1.69),.105,.20,steel)

# Articulated top. A blue inlay and real brassless perimeter describe the display stack.
xt=-.31
yt=.41
for suffix,z,size,material,b in [
    ('lower optic',1.90,(5.12,3.16,.11),steel,.052),
    ('upper instrument',2.040,(5.18,3.23,.243),black,.105),
    ('front facing bevel',2.14,(5.12,3.18,.105),cool,.045),
    ('ceramic rim',2.195,(5.02,3.04,.085),black,.04),
    ('smoked display',2.242,(4.81,2.84,.041),darkglass,.016),
]:
    box('TERMINAL · '+suffix,(xt,yt,z),size,material,b)
zz=2.278
# Browser window elements as genuine machined inserts, no generated text.
box('Studio screen left command surface',(-1.53,.35,zz),(1.68,2.33,.026),dark,.012)
box('Studio screen right preview',(.76,.35,zz),(2.53,2.33,.026),dark,.012)
for dx,col in [(0,rim),(.185,lightline),(.37,code)]:
    cylinder('Screen status insert',(-2.21+dx,1.368,zz+.025),.038,.022,col)
box('Editor divider',(-1.54,1.203,zz+.026),(1.44,.026,.02),code,.008)
for idx,widths in enumerate([[.19,.52,.34],[.13,.32,.46],[.21,.34,.49],[.24,.28],[.11,.54,.27],[.19,.25,.23]]):
    px=-2.21+(.12 if idx in (2,3) else 0); y=.95-idx*.255
    for j,w in enumerate(widths):
        box('Code as inlay',(px+w*.5,y,zz+.029),(w,.039,.019),[diffuser,steel,code][(idx+j)%3],.009)
        px+=w+.082
xr=.75
box('Preview toolbar',(xr,1.20,zz+.026),(2.25,.28,.029),code,.013)
box('Preview address',(xr+.165,1.201,zz+.048),(1.63,.113,.02),dark,.008)
for dx,col in [(-.85,rim),(-.71,code),(-.57,diffuser)]:
    cylinder('Preview toolbar dots',(xr+dx,1.20,zz+.05),.027,.019,col)
box('Preview output field',(xr,.25,zz+.029),(2.26,1.49,.026),black2,.012)
if not source:
    box('Preview output badge',(xr,.27,zz+.063),(1.055,1.052,.054),cool,.024)
    tube('Terminal angular chevron',[(xr-.26,.47,zz+.104),(xr-.055,.27,zz+.104),(xr-.26,.068,zz+.104)],highlight,.043)
    tube('Terminal baseline',[(xr+.062,.064,zz+.104),(xr+.289,.064,zz+.104)],highlight,.038)
else:
    # Licensed photographed artwork appears as a physical image on the screen,
    # not as a pasted page background. Its UV crop is resolved in Blender.
    art = bpy.data.materials.new('Example project – Cobalt modules'); art.use_nodes = True
    nodes = art.node_tree.nodes; links = art.node_tree.links
    t=nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.abspath(source))
    control=nodes.new('ShaderNodeHueSaturation')
    control.inputs['Saturation'].default_value=1.40
    control.inputs['Value'].default_value=1.55
    bs=nodes.get('Principled BSDF')
    bs.inputs['Metallic'].default_value=.03
    bs.inputs['Roughness'].default_value=.38
    bs.inputs['Specular IOR Level'].default_value=.12
    bs.inputs['Emission Strength'].default_value=.60
    links.new(t.outputs['Color'], control.inputs['Color'])
    links.new(control.outputs['Color'],bs.inputs['Base Color'])
    links.new(control.outputs['Color'],bs.inputs['Emission Color'])
    coords=[(xr-1.085,-.44,zz+.047),(xr+1.085,-.44,zz+.047),(xr+1.085,.94,zz+.047),(xr-1.085,.94,zz+.047)]
    m=bpy.data.meshes.new('Thumbnail screen UV');m.from_pydata([tr(a) for a in coords],[],[(0,1,2,3)]);m.update()
    o=bpy.data.objects.new('Pexels rendered example – Maxim Landolfi',m);scene.collection.objects.link(o)
    o.data.materials.append(art)
    uv=m.uv_layers.new()
    uvcoords=[(.04,0),(.96,0),(.96,1),(.04,1)]
    for loop in m.loops: uv.data[loop.index].uv = uvcoords[loop.vertex_index]
for x,y in [(-2.73,-1.05),(2.12,-1.05),(-2.73,1.86),(2.12,1.86)]:
    cylinder('Visible captive fastener',(x,y,2.228),.06,.028,steel)
    box('Recess in fastener',(x,y,2.245),(.064,.019,.007),dark,.003,math.radians(32))

# A single cobalt data ribbon, arcing behind the plate and returning outside its right side.
pts=[(-3.60,1.13,.48),(-3.64,1.95,1.22),(-2.59,2.45,2.89),(-.89,2.70,3.34),(1.11,2.80,3.27),(2.89,2.25,2.68),(3.62,1.43,1.62),(3.67,.42,.68),(3.59,-.78,.43)]
tube('One cobalt glass cable, machined guide line',pts,blueglass,.089,True)
tube('Internal data tracer',[(x,y-.010,z+.041) for x,y,z in pts],diffuser,.019,True)
for j,x in enumerate((-3.60,3.59)):
    y,z=(1.13,.48) if j==0 else (-.78,.43)
    cylinder('Ribbon physical termination',(x,y,z-.11),.13,.24,steel)

def aim(o, target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def area(name,loc,target,power,size,color,shape='DISK',sy=None):
    data=bpy.data.lights.new(name,'AREA'); data.energy=power; data.shape=shape; data.size=size; data.color=color
    if sy is not None:data.size_y=sy
    o=bpy.data.objects.new(name,data);scene.collection.objects.link(o);o.location=loc;aim(o,target)
area('Large north daylight softbox',(-3,-4,8),(0,0,1),1280,6.0,(.78,.87,1.0))
area('Hard cool rim right',(3.4,4.2,5.3),(0,0,1.4),1550,4.6,(.42,.60,1.0),'RECTANGLE',2.35)
area('White reflection blade',(-6.0,1.8,3.5),(-1.1,.2,1.3),1000,6.1,(.86,.92,1.0),'RECTANGLE',1.15)
area('Front bounce',(2.7,-7.1,2.4),(0,0,1),430,4.3,(.52,.71,1.0))
area('Narrow chrome reflection',(5.2,-.8,6.6),(1.4,.2,.8),420,4.1,(.86,.94,1.0),'RECTANGLE',.68)

cam=bpy.data.objects.new('Editorial lens',bpy.data.cameras.new('Editorial lens'));scene.collection.objects.link(cam)
cam.location=(8.3,-11.5,7.75)
aim(cam,(-.05,.26,1.43));cam.data.type='ORTHO';cam.data.ortho_scale=8.95;scene.camera=cam

bpy.ops.render.render(write_still=True)
