/* Lossless, content-addressed gzip transport with JSON fallback and persistent cache. */
window.TasData=(()=>{
 let index=null,indexPending=null;
 const geometries=new Map(),states=new Map();
 async function readAsset(asset){
   const compressed=typeof DecompressionStream==='function';
   const url=compressed?asset.gzip:asset.file;
   let cache=null,res=null;
   try{cache=await caches.open('tas-assets-v2');res=await cache.match(url);}catch{}
   const cached=!!res;
   if(!res){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);try{res=await fetch(url,{signal:controller.signal});if(!res.ok)throw Error(`数据请求失败 (${res.status})`);const copy=res.clone();const value=compressed?await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json():await res.json();if(cache)cache.put(url,copy).catch(()=>{});return value;}finally{clearTimeout(timer);}}
   try{return compressed?await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json():await res.json();}catch(e){if(cached&&cache)await cache.delete(url);throw e;}
 }
 function load(){if(index)return Promise.resolve(index);if(indexPending)return indexPending;
   indexPending=readAsset(TAS_CATALOG.index).then(groups=>{
     index=groups.flatMap(g=>g.rows.map(r=>({key:g.id+':'+r[0],fid:r[0],layer:g.id,legend:TAS_CATALOG.legends[r[1]],sheets:r[2],bbox:r[3],shape:null,columns:g.columns,values:r[4]})));
     if(index.length!==TAS_CATALOG.count||new Set(index.map(f=>f.key)).size!==TAS_CATALOG.count){index=null;throw Error('全州记录完整性校验失败');}
     return index;
   }).catch(e=>{indexPending=null;throw e;});return indexPending;
 }
 function ensure(layer){if(geometries.has(layer))return geometries.get(layer);
   states.set(layer,'loading');
   const promise=(async()=>{const rows=await load(),spec=TAS_CATALOG.layers.find(l=>l.id===layer);const geometry=await readAsset(spec.geometry);const records=new Map(rows.filter(f=>f.layer===layer).map(f=>[f.fid,f]));
     if(geometry.length!==spec.count||new Set(geometry.map(r=>r[0])).size!==spec.count||geometry.some(r=>!records.has(r[0])||!r[1]))throw Error('图层几何完整性校验失败');
     // Store original display path text; instantiate Path2D only in the visible viewport.
     for(const [id,shape] of geometry){const f=records.get(id);f.path=shape;}
     states.set(layer,'ready');
   })().catch(e=>{states.set(layer,'error');geometries.delete(layer);throw e;});geometries.set(layer,promise);return promise;
 }
 function shape(f){if(!f.shape&&f.path)f.shape=Array.isArray(f.path)?f.path:new Path2D(f.path);return f.shape;}
 return {load,ensure,shape,state:layer=>states.get(layer)||'idle'};
})();
