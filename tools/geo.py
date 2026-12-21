"""Run python tools/geo.py area.osm points.xyz from project root. No user metadata in output."""
import xml.etree.ElementTree as xml
import math, sys, json, numpy as np
from pathlib import Path

lat, lon = -7.4009092, 109.1586991
a, f = 6378137, 1 / 298.257223563
phi = math.radians(lat)
e2 = f * (2 - f)
v = 1 - e2 * math.sin(phi)**2
east = math.radians(a * math.cos(phi) / math.sqrt(v))
north = math.radians(a * (1 - e2) / v**1.5)
def local(x,y): return [round((x-lon)*east,3),round((lat-y)*north,3)]
osm=xml.parse(sys.argv[1]).getroot()
points = {n.get('id'):local(float(n.get('lon')),float(n.get('lat'))) for n in osm.findall('node')}
paths = {w.get('id'):[points[n.get('ref')] for n in w.findall('nd')] for w in osm.findall('way')}
ids = [w.get('id') for w in osm.findall('way') if w.find("tag[@k='building']") is not None]
assert len(ids)==31 and all(paths[i][0]==paths[i][-1] for i in ids)
main=paths['626809218'][1::-1]+paths['626856505'][-2:-7:-1]
west=paths['926145817']
assert main[2]==west[-1]
area=dict(center=[lat,lon],east=east,north=north,main=main,west=west,wayIds=ids,houses=[paths[i][:-1] for i in ids])
Path('src/area.json').write_text(json.dumps(area, separators=(',',':')).replace(']],[[',']],\n[[')+'\n')
xyz = np.loadtxt(sys.argv[2])
samples = np.array([[*local(x,y),h] for x,y,h in xyz])
near = samples[np.hypot(samples[:,0],samples[:,1]) <= 115]
coef = np.linalg.lstsq(np.column_stack([near[:,:2],np.ones(len(near))]),near[:,2],rcond=None)[0]
terrain = dict(x=coef[0],z=coef[1],h=coef[2],n=len(near),radius=115)
Path('src/gradient.json').write_text(json.dumps(terrain,indent=2)+'\n')
print(terrain,main,west)
