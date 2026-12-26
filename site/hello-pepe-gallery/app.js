'use strict';
const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=(name,cls='')=>`<svg aria-hidden="true" class="${cls}"><use href="#${name}"/></svg>`;
const art=(id,small=false)=>'assets/'+id+(small?(mobile.matches?'-m':'-s'):'')+'.webp';
const find=id=>works.find(w=>w.id===Number(id));
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const mobile=matchMedia('(max-width:720px)');
const panel=$('#panel'), full=$('#full'), collection=$('#collection');
const state={group:-1, frame:false, delivery:'', city:'', work:null, media:0, gallery:false, galleryIndex:0};
const isDemo=w=>new URLSearchParams(location.search).has('sold-preview')&&!w.sold&&!w.reserved&&!w.unavailable&&w.id===3930;
const deliveryCities=[
  'Екатеринбург', 'Москва', 'Санкт-Петербург', 'Новосибирск', 'Казань', 'Нижний Новгород',
  'Челябинск', 'Красноярск', 'Самара', 'Уфа', 'Ростов-на-Дону', 'Краснодар',
  'Омск', 'Воронеж', 'Пермь', 'Волгоград', 'Тюмень', 'Саратов',
  'Тольятти', 'Ижевск', 'Барнаул', 'Иркутск', 'Хабаровск', 'Ярославль',
  'Владивосток', 'Махачкала', 'Томск', 'Оренбург', 'Кемерово', 'Новокузнецк',
  'Рязань', 'Астрахань', 'Пенза', 'Липецк', 'Киров', 'Чебоксары',
  'Тула', 'Калининград', 'Ставрополь', 'Курск', 'Ульяновск', 'Сочи',
  'Тверь', 'Магнитогорск', 'Брянск', 'Белгород', 'Сургут', 'Владимир',
  'Архангельск', 'Чита', 'Калуга', 'Иваново', 'Вологда', 'Смоленск',
  'Курган', 'Мурманск', 'Петрозаводск', 'Великий Новгород', 'Якутск', 'Сыктывкар',
  'Псков', 'Нижний Тагил', 'Каменск-Уральский', 'Первоуральск', 'Верхняя Пышма', 'Берёзовский',
  'Сысерть', 'Ревда', 'Арамиль', 'Полевской', 'Асбест', 'Невьянск',
  'Серов', 'Краснотурьинск', 'Новоуральск', 'Качканар', 'Снежинск', 'Копейск',
  'Миасс', 'Златоуст', 'Тобольск', 'Нижневартовск', 'Ханты-Мансийск', 'Новый Уренгой',
  'Ноябрьск', 'Салехард', 'Минск', 'Алматы', 'Астана'
];
function keepShortWords(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(node.parentElement.closest('script,style,textarea'))continue;
    node.data=node.data.replace(/(?<![\p{L}\p{N}])(?:а|и|в|во|к|ко|на|с|со|у|о|об|от|до|за|из|по|не|ни|но|да|же|ли|бы|для|без|при|над|под|или|что)[ \t]+(?=[\p{L}\p{N}«])/giu,match=>match.trimEnd()+'\u00a0');
  }
}
// Optical adjustments for the display face's largest Cyrillic side-bearing pairs.
const opticalPairs={'ро':-.065,'ре':-.055,'ра':-.05,'ру':-.045,'бо':-.04,'бе':-.04,'ба':-.035,'од':-.035,'оо':-.045,'ое':-.035,'об':-.025};
function opticalKerning(root){
  const headings=root.querySelectorAll('.series-note h2,.info h2,.intro-subtitle,.photo-nav h2,.colophon-motto');
  headings.forEach(heading=>{
    if(heading.dataset.optical)return;
    heading.dataset.optical='true';
    const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      if(node.parentElement.closest('sup'))return;
      const letters=[...node.data];const fragment=document.createDocumentFragment();let plain='';
      letters.forEach((letter,i)=>{
        const adjustment=opticalPairs[(letter+(letters[i+1]||'')).toLowerCase()];
        if(!adjustment){plain+=letter;return}
        if(plain){fragment.append(plain);plain=''}
        const span=document.createElement('span');span.className='optical-kern';span.style.marginRight=adjustment+'em';span.textContent=letter;fragment.append(span);
      });
      if(plain)fragment.append(plain);
      node.replaceWith(fragment);
    });
  });
}
const priceNumber=new Intl.NumberFormat('ru-RU');
const framePrices={A4:600,A3:900};
const russianDelivery=[500,1000];
const internationalCities=new Set(['минск','алматы','астана']);
function rubles(amount){return priceNumber.format(amount)+' ₽'}
function priceRange(min,max){return min===max?rubles(min):priceNumber.format(min)+'–'+rubles(max)}
function priceOf(w){return w.price?rubles(w.price):'По запросу'}
function framePriceOf(w){return framePrices[w.format]??null}
function deliveryPriceOf(city){
  const normalized=normalizeCity(city);
  if(normalized==='екатеринбург'||normalized==='москва')return [0,0];
  if(internationalCities.has(normalized))return null;
  return russianDelivery;
}
function deliveryFeeText(cost){
  if(!cost)return 'По запросу';
  return cost[1]===0?'Бесплатно':priceRange(...cost);
}
function showsStatus(w){return Boolean(w.sold||w.reserved)||isDemo(w)}
function statusSticker(w){
  if(!showsStatus(w))return '';
  // Small, repeatable variations keep each ticket near the upper-right corner.
  const reservedPlacements=[[68,12,16],[92,10,23],[86,16,-11],[77,15,-9],[89,8,27],[88,12,8],[91,17,31]];
  const [x,y,tilt]=w.reserved?reservedPlacements[w.id%reservedPlacements.length]:[78+(w.id%5)*2,11+(w.id%7),-7+(w.id%7)*3];
  return `<span class="sold-sticker${w.reserved?' reserved-sticker':''}" style="--sold-x:${x}%;--sold-y:${y}%;--sold-tilt:${tilt}deg">${w.reserved?'Забронировано':'Продано'}</span>`;
}
function positionSoldSticker(art){
  const image=art.querySelector(':scope > img');
  const sticker=art.querySelector(':scope > .sold-sticker');
  if(!image||!sticker||!image.offsetWidth||!image.offsetHeight)return;
  const width=image.offsetWidth,height=image.offsetHeight;
  sticker.style.setProperty('--sold-art-width',width+'px');
  const x=parseFloat(sticker.style.getPropertyValue('--sold-x'))/100;
  const y=parseFloat(sticker.style.getPropertyValue('--sold-y'))/100;
  const angle=parseFloat(sticker.style.getPropertyValue('--sold-tilt'))*Math.PI/180;
  const sin=Math.abs(Math.sin(angle)),cos=Math.abs(Math.cos(angle));
  const halfWidth=(sticker.offsetWidth*cos+sticker.offsetHeight*sin)/2;
  const halfHeight=(sticker.offsetWidth*sin+sticker.offsetHeight*cos)/2;
  const container=art.closest('.card')||art;
  const offsetY=art.getBoundingClientRect().top-container.getBoundingClientRect().top;
  const marginX=Math.min(art.clientWidth/2,halfWidth+6);
  const marginY=Math.min(container.clientHeight/2,halfHeight+6);
  sticker.style.left=Math.max(marginX,Math.min(art.clientWidth-marginX,image.offsetLeft+width*x))+'px';
  sticker.style.top=Math.max(marginY-offsetY,Math.min(container.clientHeight-marginY-offsetY,image.offsetTop+height*y))+'px';
  sticker.classList.add('positioned');
}
const soldStickerObserver=new ResizeObserver(entries=>{
  for(const {target} of entries){
    const art=target.closest('.sold-art');
    if(art)positionSoldSticker(art);
  }
});
function observeSoldStickers(){
  soldStickerObserver.disconnect();
  $$('.sold-art').forEach(art=>{
    const image=art.querySelector(':scope > img');
    if(!image)return;
    positionSoldSticker(art);
    soldStickerObserver.observe(art);
    soldStickerObserver.observe(image);
  });
}
function newArrivalLabel(w){return w.newArrival?'<sup class="archive-addition" aria-label="Пополнение архива">(пополнение)</sup>':''}
function card(w){
  return `<article class="card">
   <button class="open" data-open="${w.id}"><span class="num">№ ${w.number}</span>
   <span class="art${showsStatus(w)?' sold-art'+(w.reserved?' reserved-art':''):''}"><img src="${art(w.id,true)}" alt="" loading="${!mobile.matches&&[3925,3929,3927].includes(w.id)?'eager':'lazy'}">${statusSticker(w)}</span>
   <span class="caption">${escapeHTML(w.title)}${newArrivalLabel(w)}</span><span class="grid-price">${w.format?`<span class="card-format">${escapeHTML(w.format)}</span><span class="price-separator" aria-hidden="true">·</span>`:''}<span>${w.sold?'Продано':w.unavailable?'Не продаётся':priceOf(w)}</span></span></button>
   ${w.photos.length?`<button class="mini" data-open="${w.id}" data-photo="1" aria-label="Принт на одежде — ${escapeHTML(w.title)}" title="Посмотреть на одежде"><img loading="lazy" src="${art('p'+w.photos[0],true)}" alt=""></button>`:''}
  </article>`;
}
$('.tabs').innerHTML=['Все работы',...series.map(g=>g.title)].map((t,i)=>`<button data-group="${i-1}">${t}<sup>${i?series[i-1].works.length:works.length}</sup></button>`).join('');
function render(){
  $$('.tabs button').forEach(el=>{
    const group=Number(el.dataset.group);
    el.setAttribute('aria-pressed',String(group===state.group));
    el.querySelector('sup').textContent=group<0?works.length:works.filter(w=>w.group===group).length;
  });
  collection.innerHTML=series.map((g,i)=>{
    if(state.group!==-1&&state.group!==i)return '';
    return `<section aria-label="${g.title}">
    <div class="series-note ${state.group===i||i===0?'first':''}"><h2>${g.title}<sup>${works.filter(w=>w.group===i).length}</sup></h2></div>
    <div class="grid">${works.filter(w=>w.group===i).map(card).join('')}</div></section>`;
  }).join('');
  keepShortWords(collection); opticalKerning(collection);
  observeSoldStickers();

}
archive.splice(0,archive.length,...shuffled(archive));
const photoRatios={22:[427, 640],23:[432, 640],24:[640, 476],25:[640, 476],26:[640, 476],27:[640, 426],28:[640, 426],1:[524,640],2:[640,427],3:[640,427],4:[640,427],5:[640,414],21:[514,640]};
const photoStrip=$('#photos');
function archiveStripHTML(clone=false){
  return archive.map(([n,alt])=>{
    const [width,height]=photoRatios[n]||[640,640];
    return `<button data-archive="${n}" ${clone?'data-clone="true" aria-hidden="true" tabindex="-1"':''}><img loading="lazy" src="${art('p'+n,true)}" width="${width}" height="${height}" alt="${clone?'':alt}"></button>`;
  }).join('');
}
photoStrip.innerHTML=archiveStripHTML(true)+archiveStripHTML()+archiveStripHTML(true);
const firstOriginal=photoStrip.querySelector('button:not([data-clone])');
let archiveCycle=0,archiveScrollTimer=0;
function repositionArchive(){
  const nextCycle=firstOriginal.offsetLeft-photoStrip.firstElementChild.offsetLeft;
  if(!nextCycle)return;
  const ratio=archiveCycle?photoStrip.scrollLeft/archiveCycle-1:0;
  archiveCycle=nextCycle;
  photoStrip.scrollLeft=archiveCycle*(1+ratio);
}
function wrapArchive(){
  if(!archiveCycle)return;
  const x=photoStrip.scrollLeft;
  if(x<archiveCycle-1||x>=archiveCycle*2-1){
    photoStrip.scrollLeft=archiveCycle+((x-archiveCycle)%archiveCycle+archiveCycle)%archiveCycle;
  }
}
repositionArchive();
new ResizeObserver(repositionArchive).observe(photoStrip);
photoStrip.addEventListener('scroll',()=>{
  clearTimeout(archiveScrollTimer);
  archiveScrollTimer=setTimeout(wrapArchive,160);
},{passive:true});
$('#contact').href=seller;
render();
const closeButton=`<button class="icon close" data-dismiss aria-label="Закрыть">${icon('cross')}</button>`;
const arrows=`<button data-step="-1" aria-label="Предыдущий">${icon('arrow','left')}</button><button data-step="1" aria-label="Следующий">${icon('arrow')}</button>`;
const topbar=(text,nav=false)=>`<div class="topline"><strong ${nav?'':'id="dialog-title"'}>${text}</strong><div class="row-actions">${nav?arrows:''}${closeButton}</div></div>`;
function show(content,sheet=false){

  panel.className=sheet?'sheet':'';
  panel.innerHTML=content;
  keepShortWords(panel); opticalKerning(panel);
  if(!panel.open)panel.showModal();
  observeSoldStickers();
  panel.scrollTop=0;
  panel.querySelector('[data-dismiss]').focus({preventScroll:true});
}
function list(){
  return state.group<0||state.work?.group!==state.group?works:works.filter(w=>w.group===state.group);
}
function images(w){return [w.id,...w.photos.map(p=>'p'+p)]}
function mediaHTML(w){
  const items=images(w);
  return `<button class="enlarge${state.media===0&&showsStatus(w)?' sold-art'+(w.reserved?' reserved-art':''):''}" data-enlarge aria-label="Увеличить изображение"><img src="${art(items[state.media])}" alt="${escapeHTML(w.title)}${state.media?' на одежде':''}">${state.media===0?statusSticker(w):''}${icon('zoom')}</button>
  ${items.length>1?`<div class="media-choices">${items.map((id,i)=>`<button data-media="${i}" aria-pressed="${state.media===i}"><img src="${art(id,true)}" alt="${i?'Фото на одежде '+i:'Оригинал'}"></button>`).join('')}</div>`:''}`;
}
function trackGallery(type,w=null,detail=''){
  window.galleryAnalytics?.track(type,w?'№ '+w.number+' '+w.title:'',w?[detail,'ID:'+w.id].filter(Boolean).join(' | '):detail);
}
function product(id,media=0,track=true){
  const w=find(id); if(!w)return;
  if(track)trackGallery('work_open',w,media?'На одежде':'Оригинал');
  state.work=w;state.media=media;
  const demo=isDemo(w);
  show(`<div class="topline product-tools"><div class="row-actions">${arrows}${closeButton}</div></div>`+`
  <div class="product">
    <div class="media">${mediaHTML(w)}</div>
    <div class="info">
      <div class="work-meta"><span>№ ${w.number}</span><span>${series[w.group].title}</span></div><div class="micro">Наталья Пастухова</div>
      <h2 id="dialog-title">${escapeHTML(w.title)}${newArrivalLabel(w)}</h2>

      <dl>
        <div><dt>Год</dt><dd>${escapeHTML(w.year||'Уточняется')}</dd></div>
        <div><dt>Формат</dt><dd>${escapeHTML(w.format||'Уточняется')}</dd></div>
        <div><dt>Материал</dt><dd>${escapeHTML(w.material||'Уточняется')}</dd></div>
      </dl>
      ${w.sold||w.reserved||w.unavailable?`<div class="price-line"><span>Цена</span><strong>${w.sold?'Продано':w.unavailable?'Не продаётся':priceOf(w)}</strong></div>`:''}
      ${w.reserved&&!w.sold?`<div class="actionbar"><button class="primary" type="button" disabled>Забронировано</button></div>`:''}
      ${w.unavailable?`<div class="actionbar"><button class="primary" type="button" disabled>Не продаётся</button></div>`:''}
      ${demo?`<p class="demo-explanation">Пример оформления статуса. Наличие «Бизона» можно уточнить у Натальи.</p>`:''}
      ${w.sold||w.reserved||w.unavailable?'':`<label class="option frame-option"><input id="frame" type="checkbox" ${state.frame?'checked':''}><span>С рамой</span><small class="option-fee">${framePriceOf(w)===null?'По запросу':'+'+rubles(framePriceOf(w))}</small></label>
      <div class="delivery-caption">Доставка</div>
      <div class="options delivery-options" role="group" aria-label="Доставка">
        <label class="option"><input id="delivery-ekb" type="checkbox" ${state.delivery==='ekb'?'checked':''}><span class="option-text"><span>Екатеринбург</span><small class="option-fee">Бесплатно</small></span></label>
        <label class="option"><input id="delivery-other" type="checkbox" ${state.delivery==='other'?'checked':''}><span class="option-text"><span>Другой город</span><small class="option-fee" id="delivery-fee">500–1 000 ₽</small></span></label>
      </div>
      <div class="city-picker" ${state.delivery==='other'?'':'hidden'}>
        <input type="text" id="city" class="input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="delivery-cities" placeholder="Город доставки" autocomplete="off" aria-label="Город доставки" maxlength="80" ${state.delivery==='other'?'required':''}>
        <div id="delivery-cities" class="city-suggestions" role="listbox" aria-label="Подходящие города" hidden></div>
      </div>
      <div class="order-total" id="order-total" aria-live="polite"><div class="order-total-description"><span id="order-total-label">Цена</span><small id="order-base-price" hidden></small></div><strong id="order-total-price"></strong></div>
      <div class="actionbar"><a class="primary" id="telegram" target="_blank" rel="noopener noreferrer">Отправить заявку в Telegram ${icon('external')}</a></div>`}
    </div>
  </div>`);
  if(!w.sold&&!w.reserved&&!w.unavailable){$('#city').value=state.city;message()}
}
function help(){
  trackGallery('help_open');
  state.work=null;
  show(topbar('Как купить')+`<div class="inset help">
   <p>В продаже оригиналы рисунков на бумаге. На фото одежда из архива марки.</p>
   <p>Выберите рисунок, отметьте раму, доставку и отправьте заявку в Telegram.</p>
   <button class="primary" data-catalog>К работам ${icon('arrow')}</button>
   <a class="secondary" href="${seller}" target="_blank" rel="noopener noreferrer">Написать в Telegram ${icon('external')}</a>
  </div>`,true);
}
function request(){
  const w=state.work;
  return [`Хочу купить оригинал № ${w.number} «${w.title}» из коллекции Hello Pepe.`,
    `Формат: ${w.format||'уточняется'}. Цена: ${priceOf(w)}.`,
    state.frame?'С рамой'+(framePriceOf(w)===null?' (стоимость уточняется)':' (+'+rubles(framePriceOf(w))+')')+'.':'Без рамы.',
    state.delivery?deliveryRequestLine():'Доставка не нужна.'].join('\n');
}
function deliveryRequestLine(){
  const city=state.delivery==='ekb'?'Екатеринбург':state.city.trim();
  const cost=deliveryPriceOf(city);
  return 'Нужна доставка'+(city?' ('+city+')':'')+', '+(!cost?'стоимость уточняется':cost[1]===0?'бесплатно':priceRange(...cost))+'.';
}
function updateOrderPrice(w){
  const selectedQuote=deliveryPriceOf(state.delivery==='ekb'?'Екатеринбург':state.city);
  const otherQuote=deliveryPriceOf(state.delivery==='other'?state.city:'');
  $('#delivery-fee').textContent=deliveryFeeText(otherQuote);
  const frame=state.frame?framePriceOf(w):0;
  const shipping=state.delivery?selectedQuote:[0,0];
  const hasExtras=state.frame||!shipping||shipping[1]>0;
  const knownBase=Boolean(w.price)&&frame!==null;
  const label=$('#order-total-label'),price=$('#order-total-price'),basePrice=$('#order-base-price');
  label.textContent=!shipping?'Итого без доставки':hasExtras?'Итого':'Цена';
  basePrice.hidden=!hasExtras||!w.price;
  basePrice.textContent=basePrice.hidden?'':'Работа '+priceOf(w);
  price.classList.toggle('is-range',Boolean(knownBase&&shipping&&shipping[0]!==shipping[1]));
  price.classList.toggle('is-unknown',!knownBase);
  if(!knownBase){price.textContent=hasExtras?'Уточняется':priceOf(w);return;}
  const base=w.price+frame;
  price.textContent=shipping?priceRange(base+shipping[0],base+shipping[1]):rubles(base);
}
function message(){
  const telegram=$('#telegram');
  if(!telegram)return;
  updateOrderPrice(state.work);
  telegram.href=seller+'?text='+encodeURIComponent(request());
}
function normalizeCity(value){
  const normalized=value.trim().toLocaleLowerCase('ru-RU').replaceAll('ё','е').replace(/[-‐‑–—]+/g,' ').replace(/\s+/g,' ');
  return normalized==='екб'?'екатеринбург':normalized;
}
function hideCitySuggestions(){
  const city=$('#city'),box=$('#delivery-cities');
  if(!city||!box)return;
  box.hidden=true;
  box.replaceChildren();
  city.setAttribute('aria-expanded','false');
  city.removeAttribute('aria-activedescendant');
}
function updateCitySuggestions(){
  const city=$('#city'),box=$('#delivery-cities');
  if(!city||!box)return;
  const query=normalizeCity(city.value);
  if(!query||state.delivery!=='other'){hideCitySuggestions();return;}
  const matches=deliveryCities.filter(name=>normalizeCity(name).includes(query));
  const leading=matches.filter(name=>normalizeCity(name).startsWith(query));
  const remaining=matches.filter(name=>!normalizeCity(name).startsWith(query));
  const options=[...leading,...remaining].slice(0,5);
  if(!options.length){hideCitySuggestions();return;}
  box.innerHTML=options.map((name,index)=>`<button type="button" id="city-option-${index}" data-city="${name}" role="option" aria-selected="false" tabindex="-1">${name}</button>`).join('');
  box.hidden=false;
  city.setAttribute('aria-expanded','true');
  city.removeAttribute('aria-activedescendant');
}
function chooseCity(name){
  const city=$('#city');
  city.value=name;
  city.setCustomValidity('');
  state.city=name;
  hideCitySuggestions();
  if(normalizeCity(name)==='екатеринбург'){
    setDeliveryMode('ekb');
    $('#delivery-ekb').focus({preventScroll:true});
  }else{
    city.focus({preventScroll:true});
    message();
  }
}
function handleCityKey(event){
  const city=event.target,box=$('#delivery-cities');
  if(!box)return;
  if(event.key==='Tab'){hideCitySuggestions();return;}
  if(event.key==='Escape'&&!box.hidden){
    event.preventDefault();
    event.stopPropagation();
    hideCitySuggestions();
    return;
  }
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){
    if(box.hidden)updateCitySuggestions();
    const options=[...box.querySelectorAll('[data-city]')];
    if(!options.length)return;
    event.preventDefault();
    const active=options.findIndex(option=>option.getAttribute('aria-selected')==='true');
    const next=active<0?(event.key==='ArrowDown'?0:options.length-1):
      (active+(event.key==='ArrowDown'?1:-1)+options.length)%options.length;
    options.forEach((option,index)=>option.setAttribute('aria-selected',String(index===next)));
    city.setAttribute('aria-activedescendant',options[next].id);
    options[next].scrollIntoView({block:'nearest'});
  }
  if(event.key==='Enter'&&!box.hidden){
    const active=box.querySelector('[aria-selected="true"]');
    const options=box.querySelectorAll('[data-city]');
    const selected=active||(options.length===1?options[0]:null);
    if(selected){
      event.preventDefault();
      chooseCity(selected.dataset.city);
    }else{
      hideCitySuggestions();
    }
  }
}
function showFull(index,archiveMode){
  if(archiveMode)trackGallery('archive_open');
  else trackGallery('media_view',state.work,index?'На одежде':'Оригинал');
  state.gallery=archiveMode;
  const w=state.work;
  const entries=archiveMode?archive.map(([id,text])=>['p'+id,text]):images(w).map((id,i)=>[id,i?'На одежде':'Рисунок № '+w.number]);
  state.galleryIndex=(index+entries.length)%entries.length;
  const [id,text]=entries[state.galleryIndex];
  const matched=archiveMode?works.find(v=>v.photos.includes(+id.slice(1))):null;
  full.innerHTML=topbar((state.galleryIndex+1)+' / '+entries.length,entries.length>1)+`
    <div class="viewport"><img data-zoom src="${art(id)}" alt="${text}"></div>
    <div class="return">${matched?`<button data-match="${matched.id}">${escapeHTML(matched.title)} · № ${matched.number} ↗</button>`:text}</div>`;
  keepShortWords(full);
  if(!full.open)full.showModal();
}
function step(n){
  if(full.open)showFull(state.galleryIndex+n,state.gallery);
  else if(panel.open&&state.work){
    const l=list();product(l[(l.indexOf(state.work)+l.length+n)%l.length].id,0);
  }
}
function dismiss(){
  if(full.open)full.close();

  else panel.close();
}
panel.oncancel=e=>{e.preventDefault();dismiss()};
panel.onclose=()=>{if(!panel.open){state.work=null}};
document.addEventListener('keydown',e=>{
 if(e.target.id==='city'){handleCityKey(e);return;}
 if(e.target.matches('input,textarea')||!(full.open||panel.open))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1);
});
function setDeliveryMode(mode){
  state.delivery=mode;
  if(mode)trackGallery('delivery_select',state.work,mode==='ekb'?'Екатеринбург':'Другой город');
  $('#delivery-ekb').checked=mode==='ekb';
  $('#delivery-other').checked=mode==='other';
  const city=$('#city');
  city.closest('.city-picker').hidden=mode!=='other';
  city.required=mode==='other';
  city.setCustomValidity('');
  hideCitySuggestions();
  if(mode==='other')city.focus();
  message();
}
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='frame'){state.frame=el.checked;if(el.checked)trackGallery('frame_select',state.work,'Рама');message()}
  if(el.id==='delivery-ekb'||el.id==='delivery-other'){
    setDeliveryMode(el.checked?(el.id==='delivery-ekb'?'ekb':'other'):'');
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='city'){
    state.city=e.target.value;
    e.target.setCustomValidity('');
    updateCitySuggestions();
    message();
  }
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.city-picker'))hideCitySuggestions();
});
document.addEventListener('click',e=>{
  const cityOption=e.target.closest('[data-city]');
  if(cityOption){chooseCity(cityOption.dataset.city);return;}
  if(!e.target.closest('.city-picker'))hideCitySuggestions();
  if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
    return;
  }
  const b=e.target.closest('button,a,[data-zoom]');if(!b)return;
  const d=b.dataset;
  if('group' in d){state.group=+d.group;trackGallery('series_view',null,state.group<0?'Все работы':series[state.group].title);render();b.scrollIntoView({block:'nearest',inline:'center'})}
  if('size' in d){collection.classList.toggle('large',d.size==='large');$$('[data-size]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
  if(d.open)product(d.open,+d.photo||0);
  if('help' in d)help();
  if('catalog' in d){panel.close();$('#catalog').scrollIntoView()}
  if('dismiss' in d)dismiss();
  if('media' in d){state.media=+d.media;trackGallery('media_view',state.work,state.media?'На одежде':'Оригинал');$('.media').innerHTML=mediaHTML(state.work);observeSoldStickers()}
  if('enlarge' in d)showFull(state.media,false);
  if('archive' in d)showFull(archive.findIndex(a=>a[0]===+d.archive),true);
  if('zoom' in d){
    const v=b.parentElement, r=b.getBoundingClientRect(), x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(v.classList.toggle('zoom')){v.scrollLeft=x*b.offsetWidth-v.clientWidth/2;v.scrollTop=y*b.offsetHeight-v.clientHeight/2}
  }
  if(d.step)step(+d.step);
  if(d.match){full.close();product(d.match)}
  if(d.scroll){const strip=$('#photos');strip.scrollBy({left:+d.scroll*strip.clientWidth*.86,behavior:'smooth'})}
  if(b.id==='telegram'){
    const city=$('#city');
    if(state.delivery==='other'&&!city.value.trim()){
      e.preventDefault();
      city.setCustomValidity('Укажите город доставки');
      city.reportValidity();
      return;
    }
    state.city=city.value;
    if(state.delivery==='other'&&normalizeCity(state.city)==='екатеринбург')setDeliveryMode('ekb');
    message();
    trackGallery('telegram_request',state.work);
    navigator.clipboard?.writeText(request()).catch(()=>{});
  }else if(b.matches('a')&&b.getAttribute('href')===seller){trackGallery('telegram_contact')}
});


// Select archive photographs independently and exclude their matching drawings.
function shuffled(items){
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy;
}
function buildCollage(){
  const chosenPhotos=shuffled(archive.filter(([id])=>id!==1&&id!==17)).slice(0,4);
  const photoIds=new Set(chosenPhotos.map(([id])=>id));
  const chosenWorks=shuffled(works.filter(w=>!w.photos.some(id=>photoIds.has(id))&&!(w.id===3924&&photoIds.has(2)))).slice(0,5);
  // Drawing slots remain separated even after mirroring and positional jitter.
  // Archive photographs sit beneath them and may overlap the edges of the paper.
  const desktopSlots=[
    [1,20,14,38],[13,2,9,30],[48,0,14,24],[66,1,9,26],
    [82,32,16,40],[90,57,9,39],[12,66,17,31],[31.5,73,9,26],[43.5,80,7.5,19]
  ];
  // The central images connect all parts of the mobile collage. Artwork slots do not touch.
  const mobileLayouts=[
    [[17,16,43,39],[5,0,25,39],[49,14,47,39],[65,17,27,38],[1,46,43,48],[33,23,26,36],[34,54,54,43],[54,65,28,33],[7,59,22,39]],
    [[17,15,48,43],[5,1,25,38],[52,20,45,37],[73,23,23,36],[0,49,44,46],[38,20,24,34],[31,52,55,44],[44,63,25,36],[7,59,24,38]],
    [[15,14,46,43],[3,0,25,36],[44,22,52,39],[70,14,25,36],[1,44,45,48],[37,16,25,41],[32,57,60,39],[58,63,27,36],[6,57,27,39]]
  ];
  const mobileSlots=mobileLayouts[Math.floor(Math.random()*mobileLayouts.length)];
  const mirror=Math.random()<.5;
  const pieces=chosenPhotos.flatMap(([id,title],i)=>[{kind:'photo',id,title},{kind:'art',id:chosenWorks[i].id,title:chosenWorks[i].title}]);
  pieces.push({kind:'art',id:chosenWorks[4].id,title:chosenWorks[4].title});
  const collage=$('.intro-collage');
  pieces.forEach((piece,i)=>{
    const button=document.createElement('button');
    button.className=`collage-${piece.kind} c${i+1}`;
    const image=document.createElement('img');
    image.loading=i<3?'eager':'lazy';
    image.fetchPriority=i<3?'high':'low';
    image.decoding='async';
    image.src=art(piece.kind==='photo'?'p'+piece.id:piece.id,true);
    image.alt=piece.kind==='photo'?`Архивная фотография: ${piece.title}`:piece.title;
    button.setAttribute('aria-label',image.alt);
    button.dataset[piece.kind==='photo'?'archive':'open']=piece.id;
    for(const [j,key] of ['desktop','mobile'].entries()){
      let [x,y,w,h]=(j===0?desktopSlots:mobileSlots)[i];
      if(key==="mobile"){
        const scale=piece.kind==="photo"?.84+Math.random()*.10:.90+Math.random()*.07;
        x+=w*(1-scale)/2;y+=h*(1-scale)/2;w*=scale;h*=scale;
      }
      x=key==="mobile"&&mirror?100-x-w:x;
      if(key==="mobile"&&mirror&&i===1)y+=14;
      x=Math.max(0,Math.min(100-w,x+(Math.random()-.5)*2));
      y=Math.max(0,Math.min(100-h,y+(Math.random()-.5)*4));
      for(const [name,value] of [['x',x],['y',y],['w',w],['h',h]])button.style.setProperty(`--${key}-${name}`,value+'%');
    }
    button.style.setProperty('--delay',`${i*115+80}ms`);
    button.append(image);collage.append(button);
  });
}
function trimCollageSlivers(){
  const stage=$('.intro-collage');
  const artwork=[...stage.querySelectorAll('.collage-art')].map(button=>{
    const img=button.querySelector('img');
    const scale=Math.min(button.offsetWidth/img.naturalWidth,button.offsetHeight/img.naturalHeight);
    const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
    const left=button.offsetLeft+(button.offsetWidth-w)/2,top=button.offsetTop+(button.offsetHeight-h)/2;
    return {left,top,right:left+w,bottom:top+h};
  });
  const gap=Math.max(6,Math.min(14,stage.clientWidth*.018));
  stage.querySelectorAll('.collage-photo').forEach(button=>{
    const left=button.offsetLeft,top=button.offsetTop,right=left+button.offsetWidth,bottom=top+button.offsetHeight;
    let t=0,r=0,b=0,l=0;
    artwork.forEach(a=>{
      if(left>=a.right||right<=a.left||top>=a.bottom||bottom<=a.top)return;
      if(left<a.left&&a.left-left<gap)l=Math.max(l,a.left-left+2);
      if(right>a.right&&right-a.right<gap)r=Math.max(r,right-a.right+2);
      if(top<a.top&&a.top-top<gap)t=Math.max(t,a.top-top+2);
      if(bottom>a.bottom&&bottom-a.bottom<gap)b=Math.max(b,bottom-a.bottom+2);
    });
    button.style.clipPath=`inset(${t}px ${r}px ${b}px ${l}px)`;
  });
}
buildCollage();
const collageImages=$$('.intro-collage img');
Promise.allSettled(collageImages.map(img=>img.decode())).then(()=>{
  trimCollageSlivers();
  new ResizeObserver(trimCollageSlivers).observe($('.intro-collage'));
});
keepShortWords(document.body); opticalKerning(document.body);

// Mobile reveals each remaining image once, retaining the completed composition.
if(new URLSearchParams(location.search).get('collage')!=='auto'){
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const windowEl=$('.intro-scroll-window');
  const photos=$$('.intro-collage button').sort((a,b)=>Number(a.className.match(/\bc(\d+)\b/)[1])-Number(b.className.match(/\bc(\d+)\b/)[1]));
  let frame=0, revealed=3;
  function updateCollage(){
    frame=0;
    const active=mobile.matches&&!reducedMotion.matches;
    document.body.classList.toggle('scroll-collage',active);
    if(!active)return;
    const distance=Math.min(160,Math.max(100,Math.round(innerHeight*.17)));

    const top=$('header').getBoundingClientRect().bottom;
    const progress=Math.max(0,Math.min(1,(top-windowEl.getBoundingClientRect().top)/distance));
    revealed=Math.max(revealed,Math.min(photos.length,3+(progress>0?1+Math.floor(progress*(photos.length-4)+.001):0)));
    photos.forEach((photo,i)=>{
      const reveal=i<revealed?1:0;
      photo.style.setProperty('--reveal',reveal);
      photo.dataset.hidden=String(reveal===0);
    });
  }
  function scheduleCollage(){if(!frame)frame=requestAnimationFrame(updateCollage)}
  addEventListener('scroll',scheduleCollage,{passive:true});
  addEventListener('resize',scheduleCollage,{passive:true});
  reducedMotion.addEventListener('change',scheduleCollage);
  updateCollage();
}














const linkedWork=new URLSearchParams(location.search).get('work');
if(linkedWork&&find(linkedWork))product(linkedWork);

// Read only the published snapshot. Registry drafts are never applied to the gallery.
const publishedCatalogURL='https://docs.google.com/spreadsheets/d/1pmh5pYaltRrR18yTO5y7AVn9L0qn0si3bhb_pb0DNU8/gviz/tq?gid=625240301&tqx=out%3Ajson&tq=select%20A%2CB%2CC%2CD%2CE%2CF%2CG%2CH%2CI%2CJ';
let catalogRequestPending=false;
function parsePublishedCatalog(text){
  const match=text.match(/google\.visualization\.Query\.setResponse\(([\s\S]+)\);?\s*$/);
  if(!match)throw new Error('Invalid published catalogue response');
  const result=JSON.parse(match[1]);
  if(result.status!=='ok'||!Array.isArray(result.table?.rows))throw new Error('Published catalogue unavailable');
  return new Map(result.table.rows.map(row=>{
    const value=index=>row.c?.[index]?.v??null;
    return [String(value(0)).trim(),{
      title:String(value(1)??'').trim(),group:series.findIndex(g=>g.title===String(value(2)??'').trim()),
      price:typeof value(3)==='number'&&Number.isFinite(value(3))&&value(3)>0?value(3):null,
      format:String(value(4)??'').trim().replace('А','A')||null,year:value(5),
      material:String(value(6)??'').trim()||null,status:String(value(7)??'').trim().toLowerCase().replaceAll('ё','е'),
      description:String(value(8)??'').trim(),number:Number(value(9))
    }];
  }));
}
function applyPublishedCatalog(cards){
  const changed=[];
  for(const w of works){
    const card=cards.get(String(w.id));
    if(!card||!card.title||card.group<0||!['продано','резерв','забронировано','в наличии','не уточнено','не продается'].includes(card.status))continue;
    const {status,number,...fields}=card;
    const updates={...fields,sold:status==='продано',reserved:status==='резерв'||status==='забронировано',unavailable:status==='не продается'};
    if(Object.entries(updates).every(([key,value])=>key==='sold'||key==='reserved'||key==='unavailable'?Boolean(w[key])===value:w[key]===value))continue;
    Object.assign(w,updates);
    changed.push(w.id);
  }
  return changed;
}
async function refreshPublishedCatalog(){
  if(catalogRequestPending||document.hidden)return;
  catalogRequestPending=true;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const response=await fetch(publishedCatalogURL,{cache:'no-store',credentials:'omit',signal:controller.signal});
    if(!response.ok)throw new Error('Published catalogue unavailable');
    const changed=applyPublishedCatalog(parsePublishedCatalog(await response.text()));
    if(changed.length){
      render();
      if(panel.open&&state.work&&changed.includes(state.work.id))product(state.work.id,state.media,false);
    }
  }catch{ /* Keep the last known published data if Google Sheets is unreachable. */ }
  finally{clearTimeout(timeout);catalogRequestPending=false;}
}
refreshPublishedCatalog();
setInterval(refreshPublishedCatalog,30000);
document.addEventListener('visibilitychange',refreshPublishedCatalog);
