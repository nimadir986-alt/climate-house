let brandsExpanded=false,brandQuery='';
function renderBrands(){
 const counts=new Map();for(const p of data)if(p.brandDisplay)counts.set(p.brandDisplay,(counts.get(p.brandDisplay)||0)+1);
 const priority=['CLIMATE HOUSE','TE-SA','PRO AQUA','S-PRESS','ROYAL THERMO','SHINHOO'];
 const rank=b=>priority.includes(b)?priority.indexOf(b):99;
 const brands=[...counts].sort((a,b)=>rank(a[0])-rank(b[0])||a[0].localeCompare(b[0]));
 const visible=brands.filter(([b])=>norm(b).includes(norm(brandQuery)));
 $('brandDirectoryCount').textContent=`${brands.length} ta brend · O‘zingizga kerakli brendni tanlang`;
 $('brandGrid').innerHTML=visible.map(([b,n],i)=>{const mark=brandLogos[b];return `<button class="brand-tile ${mark?'has-logo':'no-logo'} ${state.brand===b?'active':''} ${!brandsExpanded&&!brandQuery&&i>=12?'hidden':''}" data-brand="${esc(b)}" aria-pressed="${state.brand===b}" aria-label="${esc(b)}, ${fmt(n)} ta mahsulot"><span class="brand-visual ${mark?.background==='dark'?'dark':''}">${mark?`<img class="brand-logo" style="--logo-scale:${Number(mark.scale)||1}" src="${esc(mark.src)}" alt="${esc(b)} logotipi" loading="lazy">`:`<span class="brand-wordmark">${esc(b)}</span>`}</span><span class="brand-info"><strong>${esc(b)}</strong><small>${fmt(n)} ta mahsulot</small></span><span class="arrow">↗</span></button>`}).join('')||'<p class="catalog-status">Bu nomdagi brend topilmadi.</p>';
 $('allBrands').textContent=brandsExpanded?'Yig‘ish ↑':`Barcha ${brands.length} ta brend ↓`;
}
function chooseBrand(brand){Object.assign(state,{cat:'',sub:'',brand,q:'',page:1,saved:false,photoOnly:false,photo:''});$('search').value='';if($('modal').open)$('modal').close();render();document.querySelector('.layout').scrollIntoView({behavior:'smooth',block:'start'})}
function photoNote(code){
 if(!photos.has(code))return 'Bu mahsulotga rasm hali qo‘shilmagan.';
 if(isExample(code))return 'Namunaviy rasm. Mahsulotning o‘lchami yoki ko‘rinishi farq qilishi mumkin.';
 if(remotePhotos[code]?.kind==='family'||['catalog_series','article_catalog'].includes(localMeta[code]?.match))return 'Seriya rasmi. Tanlangan modelning o‘lchami yoki rangi farq qilishi mumkin.';
 if(webLocalMeta[code])return 'Mahsulot manbasidan olingan rasm. Model va variantini manba orqali solishtirish mumkin.';
 return 'Mahsulot rasmi';
}
function showDetails(code,open=true){
 const p=byCode.get(code);if(!p)return;activeCode=code;
 const desc=descriptions[code];const related=data.filter(x=>x.code!==code&&(p.brandDisplay?x.brandDisplay===p.brandDisplay:x.cat===p.cat)).sort((a,b)=>Number(b.cat===p.cat)-Number(a.cat===p.cat)||Number(photos.has(b.code))-Number(photos.has(a.code))).slice(0,4);
 $('modalContent').innerHTML=`<div class="product-breadcrumb">Katalog / ${esc(p.catName)} / ${esc(p.brandDisplay||'Brend aniqlanmagan')}</div><div>${photoMarkup(p,true)}<p class="photo-caption">${esc(photoNote(code))}</p>${sourceLinks[code]?`<a class="source-link" href="${esc(sourceLinks[code])}" target="_blank" rel="noopener noreferrer">Rasm va mahsulot manbasi ↗</a>`:''}</div><div>${p.brandDisplay?`<button class="product-brand" data-brand="${esc(p.brandDisplay)}">${esc(p.brandDisplay)} · Barcha mahsulotlar ↗</button>`:''}<h2>${esc(p.name)}</h2><div class="product-tabs"><a href="#product-description" data-section="product-description">Tavsif</a><a href="#product-specs" data-section="product-specs">Xususiyatlar</a></div><dl class="details" id="product-specs">${[['Mahsulot kodi',p.code],...((p.warehouseCodes||[]).length?[['Ombor kodi',p.warehouseCodes.join(', ')]]:[]),['Brend',p.brandDisplay||'Aniqlanmagan'],['Artikul / model',p.artDisplay||modelOf(p)||'Ko‘rsatilmagan'],['Kategoriya',p.catName],['O‘lchov birligi',p.unit||'—']].map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><div class="modal-actions"><button class="btn primary" data-copy="${esc(code)}">${icon('copy')} Kodni nusxalash</button><button class="btn" data-fav="${esc(code)}">${icon('star')} ${saved.has(code)?'Saralangan ✓':'Saralash'}</button></div></div><div class="photo-zoom" id="photoZoom">${photos.has(code)?`<img src="${esc(photos.get(code))}" alt="${esc(p.name)}">`:''}</div><section class="description-block" id="product-description"><h3>Mahsulot haqida</h3><p>${esc(desc?.text||'Mahsulot tavsifi tayyorlanmoqda.')}</p>${desc?.features?.length?`<ul>${desc.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}${desc?.basis==='catalog_name'?'<p class="description-origin">Izoh katalogdagi nom va mahsulot turiga asoslangan. Texnik parametrlar mahsulot pasporti bo‘yicha aniqlanadi.</p>':''}${desc?.source?`<a class="source-link" href="${esc(desc.source)}" target="_blank" rel="noopener noreferrer">Tavsif manbasi ↗</a>`:''}</section>${related.length?`<section class="related"><h3>${p.brandDisplay?esc(p.brandDisplay)+' mahsulotlari':'Shu turdagi mahsulotlar'}</h3><div class="related-grid">${related.map(card).join('')}</div></section>`:''}`;
 $('modalContent').querySelector('[data-search-photo]')?.removeAttribute('data-search-photo');
 $('modalContent').querySelector('.photo')?.setAttribute('data-zoom',code);
 if(open&&!$('modal').open)$('modal').showModal();
 if(open){$('modal').scrollTop=0;history.replaceState(null,'','#product='+encodeURIComponent(code))}
}
document.addEventListener('click',e=>{
 const brand=e.target.closest('[data-brand]');if(brand){chooseBrand(brand.dataset.brand);return}
 const section=e.target.closest('[data-section]');if(section){e.preventDefault();$(section.dataset.section)?.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(e.target.closest('[data-zoom]'))$('photoZoom')?.classList.toggle('active');
});
document.addEventListener('DOMContentLoaded',()=>{
 $('allBrands').onclick=()=>{brandsExpanded=!brandsExpanded;renderBrands()};
 renderBrands();
 $('brandSearch').addEventListener('input',e=>{brandQuery=e.target.value;renderBrands()});
 const picks=['RD-01917','NS-01751','EL-00002'].map(c=>byCode.get(c)).filter(p=>p&&embedded[p.code]);
 $('heroProducts').innerHTML=picks.map((p,i)=>`<button class="hero-product hero-product-${i}" data-detail="${esc(p.code)}"><img src="${esc(embedded[p.code])}" alt="${esc(p.name)}"><span>${esc(p.brandDisplay)}<small>${esc(p.catName)}</small></span><b>↗</b></button>`).join('');
 const fromHash=()=>{const match=location.hash.match(/^#product=(.+)$/);if(match){try{showDetails(decodeURIComponent(match[1]))}catch{}}};fromHash();window.addEventListener('hashchange',fromHash);
 $('modal').addEventListener('close',()=>{if(location.hash.startsWith('#product='))history.replaceState(null,'',location.pathname+location.search)});
});
