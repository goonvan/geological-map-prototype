// Unified catalogue: four constituent-country entries share the verified UK dataset.
let directoryMode='list';
$('.research-nav').remove();
$('#catalog .catalog-controls').hidden=false;
$('#countryFilter').hidden=true;
$('#catalogSearch').placeholder='搜索地区、图幅名称、图幅号、地层';
$('#catalogSearch').setAttribute('aria-label','搜索地区、图幅名称、图幅号、地层');
$('#catalog .catalog-foot').textContent='国内部分为界面对照；英国四个地区入口共用 BGS 全域数据，进入后定位对应构成国。';
$('#backResearch').textContent='返回地质图目录';
const thumbnails=new Map();
function countryThumbnail(c){if(thumbnails.has(c.code))return thumbnails.get(c.code);const b=c.bbox;const paths=F.filter(f=>f.layer==='bedrock'&&f.bbox[0]<=b[2]&&f.bbox[2]>=b[0]&&f.bbox[1]<=b[3]&&f.bbox[3]>=b[1]).map(f=>`<path d="${f.path}" fill="${f.color}" stroke="#778b8240" stroke-width=".5"/>`).join('');const svg=`<svg viewBox="${svgBounds(b,22)}" role="img" aria-label="${c.name}地质分布预览"><defs><clipPath id="clip-${c.code}"><path d="${c.path}"/></clipPath></defs><g clip-path="url(#clip-${c.code})">${paths}</g><path d="${c.path}" fill="none" stroke="#748a91" stroke-width="1"/></svg>`;thumbnails.set(c.code,svg);return svg;}
function openCountry(code){country='uk';focusCountry(code);}
function directory(){country='uk';$('#detail').hidden=true;$('#catalog').hidden=false;$('#catalogResults').hidden=true;history.replaceState(null,'',directoryMode==='map'?'#distribution':'#catalog');renderDirectory();}
home=directory;
$('#backResearch').onclick=$('#backCatalog').onclick=$('#navCatalog').onclick=directory;
$('#catalogList').onclick=()=>{directoryMode='list';directory();};
$('#catalogMap').onclick=()=>{directoryMode='map';directory();};
$('#catalogSearch').oninput=renderDirectory;
function renderDirectory(){const q=$('#catalogSearch').value.trim().toLowerCase();$('#catalogList').classList.toggle('selected',directoryMode==='list');$('#catalogMap').classList.toggle('selected',directoryMode==='map');$('#catalogMap').disabled=false;const unitHit=q&&F.some(f=>(f.name+' '+f.code).toLowerCase().includes(q));const cs=countries.filter(c=>!q||('英国 bgs geology 625k '+c.name+' '+c.english).toLowerCase().includes(q)||unitHit);const el=$('#researchEntry');if(directoryMode==='list'){const cn=chinaRows.filter(r=>!q||r.join(' ').toLowerCase().includes(q));const table=document.createElement('div');table.innerHTML=chinaTable(q);const tbody=table.querySelector('tbody');if(!cn.length)tbody.innerHTML='';tbody.insertAdjacentHTML('beforeend',cs.map(c=>`<tr><td><button class="text-link country-entry" data-enter-country="${c.code}">${c.name}地质图</button><small>英国地区 · ${c.english}</small></td><td>英国 / ${c.name}</td><td>1:625,000</td><td>2003 / 2008<small>按专题图层发布</small></td><td><span class="coverage-tag">矢量要素</span><span class="coverage-tag">属性图例</span><small>柱状图、剖面与图幅影像未收录</small></td><td>BGS<small>英国地质调查局</small></td></tr>`).join(''));if(!cn.length&&!cs.length)tbody.innerHTML='<tr><td colspan="6" class="directory-empty">暂无匹配结果，请尝试地区名称、图幅号或英文地质单元名。</td></tr>';el.innerHTML=table.innerHTML+`<p class="directory-count">共 ${cn.length+cs.length} 个条目${unitHit?' · 命中英国数据中的地质单元，进入地图可继续检索':''}</p>`;}else{el.innerHTML=`<div class="china-map-preview"><img src="china-map-reference.png" alt="国内图幅地图分布界面，包含嘉峪关、临泽、张掖等矩形图幅"><span class="reference-label">国内地图 UI 示意</span></div><section class="overseas"><h2>国外地质图</h2><div class="overseas-grid">${cs.map(c=>`<button class="overseas-card" data-enter-country="${c.code}"><div class="country-preview">${countryThumbnail(c)}</div><div class="country-card-copy"><strong>英国 · ${c.name}</strong><span>${c.english} · BGS Geology 625K</span><small>1:625,000 · 矢量要素 / 属性图例</small></div></button>`).join('')||'<p>暂无匹配的国外条目。</p>'}</div><p class="quiet-note">四个构成国为浏览入口；卡片使用真实地质数据预览，不代表 BGS 原始出版图幅的分幅方式。</p></section>`;}$$('[data-enter-country]').forEach(b=>b.onclick=()=>openCountry(b.dataset.enterCountry));}
directoryMode=initialHash==='distribution'?'map':'list';directory();
