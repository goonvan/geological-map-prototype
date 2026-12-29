/* Keep existing deep links. Load only the requested country's application. */
(async()=>{
 const tas=location.hash.startsWith('#tas-');
 if(tas||['#catalog','#distribution'].includes(location.hash))document.querySelector('#detail').hidden=true;
 const scripts=tas?['tas-bootstrap.js','tas-catalog.js','tas-data.js','tas-geo.js','tas-page.js']:['data-uk-62c0cf039591.js','app.js?v=uk-full-20261208','research.js?v=uk-full-20261208','us-catalog.js?v=20261209','directory-us.js?v=20261209d','region-page.js?v=regional-20261208','us-places.js?v=20261209d','us-page.js?v=layout4','us-mosaic.js?v=20261209d','tas-catalog.js','tas-data.js','tas-geo.js','tas-page.js'];
 try{for(const src of scripts)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src.startsWith('tas-')?src+'?v=layout4':src;s.onload=resolve;s.onerror=()=>reject(Error('页面资源加载失败，请刷新重试。'));document.body.append(s);});}
 catch(e){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent=e.message;document.querySelector('main').append(p);}
})();
