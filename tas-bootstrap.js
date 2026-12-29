/* A direct Tasmania route never downloads or initializes the UK/US datasets. */
window.TAS_STANDALONE=true;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initialHash=location.hash.slice(1);
let directoryMode=initialHash.startsWith('tas-map-')?'map':'list';
function directory(){location.href=location.pathname+location.search+(directoryMode==='map'?'#distribution':'#catalog');location.reload();}
let home=directory;
function renderDirectory(){}
function openCountry(){directory();}
function openModal(title,html){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;$('#modal').showModal();}
$('#closeModal').onclick=()=>$('#modal').close();
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))$('#modal').close();});
$('#detail').hidden=true;$('#catalog').hidden=true;
window.openUS=window.openUSMosaic=directory;
$('#designNotes').onclick=()=>openModal('数据展示说明','<p>塔斯马尼亚按四幅详情与全州总图浏览，全部记录完整保留。地图几何按需加载。</p>');
