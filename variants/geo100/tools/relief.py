"""Convert one unwarped S08 E109 GLO-30 tile to a relative surface & ridge samples.
gdal_translate -of ENVI -ot Float32 DEM.tif surface.bin
python3 tools/relief.py surface.bin
The ENVI file must be little-endian, north up with 3600 x 3600 pixel centres.
"""
import sys,json
from pathlib import Path
import numpy as np

a=json.loads(Path("src/area.json").read_text())
lat,lon=a['center']
grid=np.fromfile(sys.argv[1],dtype='<f4').reshape(3600,3600)
east,north=a['east'],a['north']
cx,cz=(lon-109)*3600,(-7-lat)*3600
def sample(x,z):
    i,j=cx+x*3600/east,cz+z*3600/north
    inside=(i>=0)&(i<3599)&(j>=0)&(j<3599)
    u,v=(t.astype(int).clip(0,3598) for t in [i,j])
    s,t=i-u,j-v
    r=(grid[v,u]*(1-s)+grid[v,u+1]*s)*(1-t)+(grid[v+1,u]*(1-s)+grid[v+1,u+1]*s)*t
    return np.where(inside,r,np.nan)

# Gaussian smoothing suppresses roofs and canopy spikes from the surface model.
step,half=32,24
coords=np.arange(-half,half+1)*step
x,z=np.meshgrid(coords,coords)
field=np.zeros(x.shape)
weights=0
for du in range(-4,5):
    for dv in range(-4,5):
        weight=np.exp(-(du**2+dv**2)/(2*1.39**2))
        field+=weight*sample(x+du*30,z+dv*30)
        weights+=weight
field/=weights
assert np.isfinite(field).all()
ref=field[half,half]
local=np.rint(100*(field-ref)).astype(int)
az=np.arange(720)*2*np.pi/720
ridges=[]
# Angular skyline as seen from the pin. Earth curvature is included.
for lo,hi in [(6000,26500),(2200,6000),(680,2200)]:
    dist=np.arange(lo,hi,30)[:,None]
    data=sample(dist*np.sin(az),-dist*np.cos(az))
    tangent=(data-ref-1.64-dist**2/12742000)/dist
    ridges.append(np.rint(10000*np.nanmax(tangent,axis=0)).astype(int).tolist())
out=dict(step=step,half=half,cm=local.ravel().tolist(),ridges=ridges)
Path('src/relief.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
print('Reference height',round(ref,2),'Range (cm)',local.min(),local.max())
for line in ridges: print('Highest slope, azimuth',max(line)/10000,line.index(max(line))*.5)
