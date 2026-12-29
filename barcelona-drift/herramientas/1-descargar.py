import pyarrow.fs as fs, pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.parquet as pq, sys, time
from concurrent.futures import ThreadPoolExecutor
s3=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=__import__('os').environ.get('HTTPS_PROXY') )
W,S,E,N=2.072,41.340,2.238,41.464
cols={('buildings','building'):['id','facade_color','roof_height','height','num_floors','class','names','has_parts','geometry','roof_shape'],
('buildings','building_part'):['id','height','min_height','num_floors','min_floor','facade_color','roof_shape','roof_height','roof_color','building_id','geometry'],
('transportation','segment'):['id','class','subclass','subtype','names','geometry','connectors','access_restrictions','width_rules','road_flags','road_surface'],
('base','land_use'):['id','class','subtype','names','geometry'],('base','water'):['id','class','subtype','names','geometry'],
('base','land'):['id','class','subtype','names','geometry'],('base','infrastructure'):['id','class','subtype','names','height','geometry']}
def go(k):
  th,ty=k;t=time.time()
  d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={th}/type={ty}/',filesystem=s3,format='parquet')
  f=(pc.field('bbox','xmin')<E)&(pc.field('bbox','xmax')>W)&(pc.field('bbox','ymin')<N)&(pc.field('bbox','ymax')>S)
  c=[x for x in cols[k] if x in d.schema.names]
  tb=d.to_table(columns=c,filter=f);pq.write_table(tb,ty+'.parquet');print(ty,tb.num_rows,round(time.time()-t),flush=True)
with ThreadPoolExecutor(7) as p:
  for r in [p.submit(go,k) for k in cols]:
    try:r.result()
    except Exception as e:print(repr(e)[:300])
