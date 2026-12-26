"""Blender 3.6 LTS background build. Run after extract.mjs. See README."""
import bpy,sys,math,json,os
import numpy as np
from pathlib import Path
from mathutils import Vector
from collections import defaultdict
D=bpy.data
geo,assets,out=map(lambda p:Path(p).resolve(),sys.argv[sys.argv.index('--')+1:][:3])
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.name='Pageraji • Gedong Papak'
scene.unit_settings.system='METRIC'
scene.unit_settings.scale_length=1.
scene.render.engine='CYCLES'
c=scene.cycles
c.device='CPU';c.samples=16;c.preview_samples=4;c.use_denoising=True
c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=1;c.transparent_max_bounces=12
c.use_adaptive_sampling=True;c.adaptive_threshold=.095
scene.render.use_persistent_data=False
scene.render.resolution_x=1280;scene.render.resolution_y=960;scene.render.resolution_percentage=75
scene.render.fps=24;scene.render.image_settings.file_format='PNG'
scene.render.filepath='//render/Pageraji_'
scene.frame_start=1;scene.frame_end=289
scene.view_settings.view_transform='Filmic'
scene.view_settings.look='None'
scene.view_settings.exposure=.58
data=json.load(open(geo/'data.json'))
scene['Pusat WGS84']='-7.4009092, 109.1586991'
scene['Koordinat']='X timur | Y utara | Z tinggi relatif | meter'
scene['Rujukan']='DPU Banyumas 85, 19 Sep 2025 | OSM | Copernicus GLO-30'
scene['Status']='Estimasi visual. Kamera terdaftar terpisah dari GPS.'
collections={}
def col(name):
 if name not in collections:
  item=D.collections.new(name);collections[name]=item;scene.collection.children.link(item)
 return collections[name]
def obj(name,group,dat=None):
 ob=D.objects.new(name,dat);col(group).objects.link(ob);return ob
camGroup='00 • Kamera dan cahaya'
col(camGroup)
def image(file):
 im=D.images.load(str((geo/file) if (geo/file).exists() else (assets/file)),check_existing=True)
 if not im.packed_file:im.pack()
 return im
materials={}
names={'foliage':'Daun dan semak','grass':'Tanah berumput','solid':'Warna bangunan','leaf':'Detail kebun','windows':'Jendela','cement':'Beton','asphalt':'Aspal','palm':'Batang kelapa','fronds':'Tajuk','meadow':'Rumpun','verge':'Rumput','wrap':'Barang warung','gravel':'Tanah kering','tokoBanner':'Spanduk GP','stream':'Drainase','roof':'Genteng','vehicle':'Kendaraan','teras':'Bidang fasad','bulbs':'Lampu'}
names.update(current='Logawa • permukaan air',froth='Logawa • riak',lava='Andesit',upland='Lereng',earth='Tanah jalan',flag='Merah Putih',hills='Lembah',skyline='Slamet • horizon')
for k,d in data['textures'].items():
 m=D.materials.new(names.get(k,k));materials[k]=m;m.use_nodes=True
 nt=m.node_tree;n=nt.nodes;link=nt.links.new
 bs=n.get('Principled BSDF');bs.location=(320,160);n.get('Material Output').location=(640,150)
 bs.inputs['Roughness'].default_value=.22 if k=='stream' else .8
 bs.inputs['Specular'].default_value=.04 if k=='stream' else .18
 attr=n.new('ShaderNodeVertexColor');attr.layer_name='Warna';attr.location=(-490,220)
 color=attr.outputs[0]
 if 'file' in d:
  tex=n.new('ShaderNodeTexImage');tex.image=image(d['file']);tex.location=(-565,-25)
  mix=n.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1.;mix.location=(-55,260)
  link(tex.outputs['Color'],mix.inputs[1]);link(color,mix.inputs[2]);color=mix.outputs[0]
  if d['alpha']:
   cut=n.new('ShaderNodeMath');cut.operation='GREATER_THAN';cut.inputs[1].default_value=d['alpha'];cut.location=(-60,-20)
   link(tex.outputs['Alpha'],cut.inputs[0]);link(cut.outputs[0],bs.inputs['Alpha']);m.blend_method='CLIP';m.shadow_method='CLIP'
  if k in ('cement','palm','asphalt','grass','roof','gravel'):
   bump=n.new('ShaderNodeBump');bump.location=(-40,-260)
   bump.inputs['Strength'].default_value=.23;bump.inputs['Distance'].default_value=.023 if k=='roof' else .009
   link(tex.outputs[0],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
 if k=='asphalt':
  # Dry weathered binder in the 2025 survey. Preserve the fine relief.
  warm=n.new('ShaderNodeMixRGB');warm.location=(145,-180)
  warm.inputs[0].default_value= .375;warm.inputs[2].default_value=(.181,.143,.095,1)
  link(color,warm.inputs[1]);color=warm.outputs[0]
 link(color,bs.inputs['Base Color'])
 if k=='current':
  bs.inputs['Roughness'].default_value=.14
  bs.inputs['Specular'].default_value=.51
  tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=360.;tex.inputs['Detail'].default_value=3.
  bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.33;bump.inputs['Distance'].default_value=.12
  link(tex.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
 if k=='bulbs':bs.inputs['Emission'].default_value=(1,.83,.57,1)
plots={str(b['osm']):b for b in data['plots']}
groups=defaultdict(list)
with open(geo/'model.bin','rb') as f:
 for group,key,mat,v,i in data['entries']:
  if not i: continue
  xyz=np.fromfile(f,dtype='<f4',count=v*3).reshape((-1,3))
  rgb=np.fromfile(f,dtype='<f4',count=v*3).reshape((-1,3))
  if mat=='upland':rgb*=2.68
  if mat=='earth':rgb*=3.6
  uv=np.fromfile(f,dtype='<f4',count=v*2).reshape((-1,2))
  idx=np.fromfile(f,dtype='<i4',count=i)
  groups[group,key].append((mat,xyz,rgb,uv,idx))
 assert f.tell()==os.stat(geo/'model.bin').st_size
for (group,key),pieces in groups.items():
 xyz=[];rgb=[];uv=[];idx=[];mi=[];slots=[];count=0
 for mat,ps,cs,us,ix in pieces:
  if mat not in slots:slots.append(mat)
  xyz.append(ps);rgb.append(cs);uv.append(us);idx.append(ix+count);count+=len(ps)
  mi.append(np.full(len(ix)//3,slots.index(mat),np.int32))
 pos=np.concatenate(xyz)[:,[0,2,1]].copy();pos[:,1]*=-1
 origin=(pos.min(axis=0)+pos.max(axis=0))*.5;origin[2]=pos[:,2].min()
 ix=np.concatenate(idx);nf=len(ix)//3
 assert np.isfinite(pos).all() and ix.max()<count
 title=('OSM '+key) if key in plots else group.split(' • ')[1]+' · '+key
 mesh=D.meshes.new(title);ob=obj(title,group,mesh);ob.location=origin
 for k in slots:mesh.materials.append(materials[k])
 mesh.vertices.add(count);mesh.vertices.foreach_set('co',(pos-origin).ravel())
 mesh.loops.add(len(ix));mesh.loops.foreach_set('vertex_index',ix)
 mesh.polygons.add(nf);mesh.polygons.foreach_set('loop_start',np.arange(0,len(ix),3,dtype=np.int32))
 mesh.polygons.foreach_set('loop_total',np.full(nf,3,np.int32))
 mesh.polygons.foreach_set('material_index',np.concatenate(mi))
 colors=np.column_stack((np.concatenate(rgb),np.ones(count,np.float32))).astype(np.float32)
 attr=mesh.color_attributes.new(name='Warna',type='FLOAT_COLOR',domain='POINT')
 attr.data.foreach_set('color',colors.ravel())
 layer=mesh.uv_layers.new(name='UVMap')
 layer.data.foreach_set('uv',np.concatenate(uv)[ix].ravel())
 mesh.update(calc_edges=True)
 if key in plots:
  b=plots[key];ob['OSM way']=key;ob['Referensi']=b['tag'];ob['Luas OSM m2']=round(b['area'],2);ob['Jarak pusat m']=round(b['d'],2)
  if b['id']==4:ob.name+=' • Kandidat rumah hijau'
 if group.startswith('06'):ob['Tapak']='Tambahan visual dekat 869932817. Belum terukur.'
 if group[:2] in ('04','11','13'):ob.display_type='BOUNDS' if group[:2]!='04' else 'SOLID'
 pieces.clear()
guides='14 • GIS | panduan nonrender'
def line(name,points,closed=False):
 d=D.curves.new(name,'CURVE');d.dimensions='3D'
 sp=d.splines.new('POLY');sp.points.add(len(points)-1);sp.use_cyclic_u=closed
 for pt,p in zip(sp.points,points):pt.co=(*p,1)
 ob=obj(name,guides,d);ob.hide_render=True;ob.show_in_front=True
 return ob
line('Batas indikatif • KML desa',data['boundary'])
for i,r in enumerate(data['axes']):line(('Gedong Papak' if i==0 else 'Gang barat' if i==1 else 'Ruas')+' '+str(i),r)
for b in data['plots']:
 if b['d']<=100:line('Poligon '+str(b['osm']),[(x,-z,b['elevation']+.15) for x,z in b['points']],True)
for r in (100,500):line('Radius '+str(r)+' m',[(r*math.sin(i*math.pi/180),r*math.cos(i*math.pi/180),0) for i in range(360)],True)
pin=obj('Pin WGS84',guides);pin.empty_display_type='ARROWS';pin.empty_display_size=3
for s in data['markers']:
 ob=obj('GPS asli '+s['id'],guides);ob.location=s['gps'];ob.empty_display_type='SPHERE';ob.empty_display_size=.55
 ob['WGS84']=str(s['raw']);ob['Offset kamera m']=s['delta']
 ob.show_in_front=True
col(guides).hide_render=True;col(guides).hide_viewport=True
def pose(cam,p):
 cam.location=(p['x'],-p['z'],p['y'])
 cam.rotation_euler=(math.pi/2+math.radians(p['tilt']),0,-math.radians(p['heading']))
def camera(name,p,group=camGroup):
 d=D.cameras.new(name);d.sensor_fit='VERTICAL';d.sensor_height=24;d.clip_start=.045;d.clip_end=980;d.display_size=.75
 d.lens=12/math.tan(math.radians(p['fov'])/2)
 cam=obj(name,group,d);pose(cam,p);return cam
# Keep the first release's study positions for a repeatable comparison.
original={'1100':(-4.897,97.2,-1.74905,4.2,-.9,65),'1200':(7.93911,5.25,1.54689,9.4,-1.65,62),
          '1300':(12.8871,-36.3,2.70274,7,-.3,62)}
for s in data['markers']:
 x,z,y,hd,tilt,fov=original[s['id']]
 base=camera('STA '+s['id']+' • '+s['title'],dict(x=x,z=z,y=y,heading=hd,tilt=tilt,fov=fov))
 base['Selisih GPS m']=round(math.hypot(x-s['rawX'],z-s['rawZ']),2)
 cam=camera('Foto '+s['id']+' • '+s['title'],s['camera'],'17 • Pembandingan DPU 4×3')
 cam['Acuan']=s['note'];cam['Selisih GPS m']=round(s['delta'],2)
 if s['id']=='1200':scene.camera=cam
for name,pts in data.get('guides',{}).items():line(name,pts)
for path in data['paths']:
 cam=camera('Film • '+path['label'],path['keys'][0])
 cam['Durasi detik']=path['duration']
 for i,p in enumerate(path['keys']):
  pose(cam,p);frame=round(i*path['duration']*24/48)+1
  cam.keyframe_insert(data_path='location',frame=frame);cam.keyframe_insert(data_path='rotation_euler',frame=frame)
 for fc in cam.animation_data.action.fcurves:
  for k in fc.keyframe_points:k.interpolation='LINEAR'
 line(path['label'],[(p['x'],-p['z'],p['y']) for p in path['keys']])
aerial=camera('Atas • 100 m',{'x':0,'z':0,'y':240,'fov':55,'heading':0,'tilt':-90})
aerial.data.type='ORTHO';aerial.data.ortho_scale=220
world=D.worlds.new('Langit • awan tipis');scene.world=world;world.use_nodes=True
nt=world.node_tree;bg=nt.nodes.get('Background');bg.inputs[1].default_value=1.08
sky=nt.nodes.new('ShaderNodeTexEnvironment');sky.location=(-580,0);sky.image=image('kloofendal_48d_partly_cloudy_puresky.webp')
mix=nt.nodes.new('ShaderNodeMixRGB');mix.location=(-255,0);mix.inputs[0].default_value=.56;mix.inputs[2].default_value=(.73,.82,.93,1)
nt.links.new(sky.outputs[0],mix.inputs[1]);nt.links.new(mix.outputs[0],bg.inputs[0])
light=D.lights.new('Matahari sore','SUN');light.energy=1.85;light.angle=math.radians(10);light.color=(1,.91,.80)
sun=obj('Matahari • cahaya lembut',camGroup,light);sun.location=(-15,-10,26);sun.rotation_euler=(math.radians(30),math.radians(-27),math.radians(-17))
# The village and the scaled excursions have independent scenes and units.
for trip in data['trips']:
 group=trip['group'];river=group.startswith('20')
 sub=scene.copy();sub.name=group;sub.use_fake_user=True
 for child in list(sub.collection.children):
  if child.name!=group:sub.collection.children.unlink(child)
 sub.collection.objects.link(sun)
 sub['Interpretasi']='Jalur ilustrasi, satuan lokal permainan. Jangan gunakan untuk navigasi.'
 sub['Pusat WGS84']='-7.4057948,109.1921654' if river else '-7.2386111,109.2200000'
 sub.render.resolution_x=1280;sub.render.resolution_y=720;sub.render.resolution_percentage=75
 sub.frame_end=1921
 scene.collection.children.unlink(col(group))
 path=D.curves.new('Lintasan '+group,'CURVE');path.dimensions='3D'
 spl=path.splines.new('POLY');spl.points.add(len(trip['points'])-1)
 for pt,v in zip(spl.points,trip['points']):pt.co=(*v,1)
 guide=obj('Jalur • '+group,group,path);guide.hide_render=True;guide.show_in_front=True
 main=camera('Film • '+group,trip['keys'][0],group)
 main.data.clip_end=2250;sub.camera=main
 if river:camera('Panorama • Kali Logawa',dict(x=0,y=20,z=-6,heading=9,tilt=-25,fov=57),group).data.clip_end=2250
 else:camera('Panorama • Slamet',dict(x=-164,y=203,z=348,heading=25.3,tilt=-16.6,fov=57),group).data.clip_end=2250
 if not river:camera('Puncak • panorama',trip['keys'][-1],group).data.clip_end=2250
 for i,point in enumerate(trip['keys']):
  pose(main,point)
  main.keyframe_insert(data_path='location',frame=1+i*12)
  main.keyframe_insert(data_path='rotation_euler',frame=1+i*12)
 sub.frame_set(1)
note=D.texts.new('BACA DULU • Pageraji')
note.write("""PAGERAJI | GEDONG PAPAK • Rekonstruksi visual, bukan survei kadaster
Pilih scene 20 • Kali Logawa atau 21 • Gunung Slamet di kanan atas untuk melihat dua jalur permainan.
Kedua scene memakai koordinat lokal terpisah. Jalur, jembatan dan batu adalah ilustrasi. Gunung dipadatkan.
Data topografi GLO-30. Sungai mengikuti OSM 190012422 dan 190012957. Animasi kamera pada frame 1–1921.
Khusus scene desa, 1 m per unit. X timur, Y utara, Z tinggi relatif dari pin -7.4009092, 109.1586991.
Kamera Foto di koleksi 17 mengikuti awal lintasan 4:3 web. STA adalah kamera awal untuk perbandingan.
Posisi dan arah ditaksir dari foto DPU 19 September 2025. Geser GPS tercatat pada setiap kamera.
Koleksi 19 memuat detail tepi jalan, sambungan kabel dan penutup berwarna di STA 1+300.
Koleksi 18 memuat tepi jalan dan akses. Lebar perkerasan Gedong Papak 4,50 m dari stripmap ruas 85.
Perkiraan lebar bahu 0,34 m per sisi, gang 2,48 m dan pelebaran gang hingga 3,64 m di mulutnya.
Lihat koleksi 14 untuk garis tepi dan tiga penampang tegak lurus jalan. Unit meter.
Pilih kamera Film lalu Ctrl+Numpad 0. Rentang 1–289 untuk tiga STA, 1–385 untuk gang, 1–529 untuk utara.
Koleksi 14 memuat titik asli, tapak, garis dan lintasan, tersembunyi dari render.
Tajuk jauh ditampilkan sebagai kotak di viewport solid untuk menghemat memori. Gunakan F12 untuk render.
Mesh terpisah per tapak. Pilih komponen di Edit Mode, arahkan kursor lalu tekan L.
Aset tanaman jarak jauh memakai bidang alfa. Aktivitas, avatar dan simulasi cuaca ada di web.
© OpenStreetMap contributors • ODbL 1.0 • https://www.openstreetmap.org/copyright
Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
DPU Kab. Banyumas, ruas 85. Portal Desa Pageraji. Material Poly Haven CC0 dan aset proyek Pageraji Explorer.
https://github.com/mifdha99/pageraji-explorer
""")
for screen in D.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   sp=area.spaces.active;sp.clip_end=1800;sp.shading.color_type='VERTEX';sp.overlay.show_overlays=False;sp.region_3d.view_perspective='CAMERA'
scene.frame_set(1)
assert sum('OSM way' in o for o in scene.objects)==393
print('SUMMARY',len(scene.objects),len(D.images),len(D.cameras),len(D.meshes),len(D.materials))
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
