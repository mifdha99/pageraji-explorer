"""From project root: python tools/extend.py area500.osm zone.xyz
Both inputs use WGS84. Keep the original 31 way IDs in order for hand-dressed facades.
"""
from pathlib import Path
import math
import sys
import json
import xml.etree.ElementTree as xml
import numpy as np

base = json.loads(Path('src/area.json').read_text())
lat, lon = base['center']
def local(x, y):
    return [round((x-lon)*base['east'], 3), round((lat-y)*base['north'], 3)]

osm = xml.parse(sys.argv[1]).getroot()
nodes = {n.get('id'):local(float(n.get('lon')),float(n.get('lat'))) for n in osm.findall('node')}
streets, homes = {}, {}
for way in osm.findall('way'):
    uid = way.get('id')
    p = [nodes[n.get('ref')] for n in way.findall('nd')]
    if way.find("tag[@k='highway']") is not None:
        streets[uid] = p
    if way.find("tag[@k='building']") is not None and p[0] == p[-1] and len(p)>3:
        if uid in base['wayIds']:
            assert base['houses'][base['wayIds'].index(uid)] == p[:-1]
        elif min(math.hypot(*v) for v in p)<560:
            homes[uid] = p[:-1]

# Clip each segment separately so disconnected roads aren't joined across the disc.
def clip(path):
    part=[]
    for (x,z),(u,v) in zip(path,path[1:]):
        dx,dz=u-x,v-z
        a=dx*dx+dz*dz
        if a==0: continue
        b=x*dx+z*dz
        det=b*b-a*(x*x+z*z-575**2)
        if det<=0: continue
        t0,t1=max(0,(-b-math.sqrt(det))/a),min(1,(-b+math.sqrt(det))/a)
        if t0>=t1: continue
        start,end=([round(x+t*dx,3),round(z+t*dz,3)] for t in (t0,t1))
        if part and part[-1]!=start:
            yield part
            part=[]
        if not part: part.append(start)
        part.append(end)
    if part: yield part

north = streets.pop('626809218')[::-1]
south = streets.pop('626856505')[::-1]
assert north[-1] == south[0] and streets.pop('926145817') == base['west']
main, = clip(north+south[1:])
others=[dict(id=k,path=p) for k,points in streets.items() for p in clip(points)]
outer=dict(main=main, others=others, wayIds=list(homes), houses=list(homes.values()))
Path('src/outer.json').write_text(json.dumps(outer,separators=(',',':')).replace(']],[[',']],\n[[')+'\n')
xyz = np.loadtxt(sys.argv[2])
samples = np.array([[*local(x,y),h] for x,y,h in xyz if -500<h<8000])
near = samples[np.hypot(samples[:,0],samples[:,1]) <= 500]
coef = np.linalg.lstsq(np.column_stack([near[:,:2],np.ones(len(near))]),near[:,2],rcond=None)[0]
terrain = dict(x=coef[0],z=coef[1],h=coef[2],n=len(near),radius=500)
Path('src/gradient.json').write_text(json.dumps(terrain,indent=2)+'\n')
print(terrain,len(homes),len(others))
