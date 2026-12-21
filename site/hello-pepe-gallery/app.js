'use strict';
const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=(name,cls='')=>`<svg aria-hidden="true" class="${cls}"><use href="#${name}"/></svg>`;
const art=(id,small=false)=>'assets/'+id+(small?'-s':'')+'.webp';
const find=id=>works.find(w=>w.id===Number(id));
const mobile=matchMedia('(max-width:720px)');
const panel=$('#panel'), full=$('#full'), collection=$('#collection');
const state={group:-1, selected:{}, delivery:false, city:'', work:null, media:0, gallery:false, galleryIndex:0, returning:false};
try{
  const saved=JSON.parse(localStorage.getItem('pepe-selection-v1')||'{}');
  for(const [key,val] of Object.entries(saved)) if(find(key))state.selected[key]=!!val;
}catch{}
function chosen(){return Object.keys(state.selected).map(find)}
function has(id){return Object.hasOwn(state.selected,id)}
function update(){
  try{localStorage.setItem('pepe-selection-v1',JSON.stringify(state.selected))}catch{}
  const count=chosen().length;
  $('.count').textContent='('+count+')';
  $('.cart').setAttribute('aria-label','Мой выбор, работ '+count);
  $$('.choose').forEach(button=>{
    const id=button.dataset.choose;
    button.setAttribute('aria-pressed',String(has(id)));
    button.setAttribute('aria-label',(has(id)?'Убрать из выбора ':'Выбрать ')+find(id).title);
    button.innerHTML=icon(has(id)?'check':'plus');
  });
}
let noticeTimer;
function choose(id,notify){
  if(has(id))delete state.selected[id]; else state.selected[id]=false;
  update();
  if(notify){
    clearTimeout(noticeTimer);
    $('#notice').innerHTML=`<a data-cart href="#selection">№ ${id} ${has(id)?'добавлен':'убран'} · Мой выбор (${chosen().length}) →</a>`;
    noticeTimer=setTimeout(()=>$('#notice').replaceChildren(),3200);
  }
}
function priceOf(w){return w.price?new Intl.NumberFormat('ru-RU').format(w.price)+' ₽':'По запросу'}
function card(w){
  return `<article class="card">
   <button class="open" data-open="${w.id}"><span class="num">№ ${w.id}</span>
   <span class="art"><img src="${art(w.id,true)}" alt="" loading="${[3925,3929,3927].includes(w.id)?'eager':'lazy'}"></span>
   <span class="caption">${w.title}</span><span class="grid-price">${priceOf(w)}</span></button>
   <button class="choose" data-choose="${w.id}"></button>
   ${w.photos.length?`<button class="mini" data-open="${w.id}" data-photo="1" aria-label="Принт на одежде — ${w.title}" title="Посмотреть на одежде"><img loading="lazy" src="${art('p'+w.photos[0],true)}" alt=""></button>`:''}
  </article>`;
}
$('.tabs').innerHTML=['Все работы',...series.map(g=>g.title)].map((t,i)=>`<button data-group="${i-1}">${t}<sup>${i?series[i-1].works.length:works.length}</sup></button>`).join('');
function render(){
  $$('.tabs button').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.group===state.group)));
  collection.innerHTML=series.map((g,i)=>{
    if(state.group!==-1&&state.group!==i)return '';
    const feature=g.feature?`<div class="card feature"><button data-archive="${g.feature}"><img loading="lazy" alt="${archive.find(a=>a[0]===g.feature)[1]}" src="${art('p'+g.feature,true)}"><span>Из архива марки ${icon('external')}</span></button></div>`:'';
    return `<section aria-label="${g.title}">
    ${state.group===-1&&i===0?'':`<div class="series-note ${state.group===i?'first':''}"><h2>${g.title}<sup>${g.works.length}</sup></h2><p>${g.note}</p></div>`}
    <div class="grid">${works.filter(w=>w.group===i).map(card).join('')}${feature}</div></section>`;
  }).join('');
  update();
}
$('#photos').innerHTML=archive.map(([n,alt])=>`<button data-archive="${n}"><img loading="lazy" src="${art('p'+n,true)}" alt="${alt}"></button>`).join('');
$('#contact').href=seller;
render();
const closeButton=`<button class="icon close" data-dismiss aria-label="Закрыть">${icon('plus')}</button>`;
const arrows=`<button data-step="-1" aria-label="Предыдущий">${icon('arrow','left')}</button><button data-step="1" aria-label="Следующий">${icon('arrow')}</button>`;
const topbar=(text,nav=false)=>`<div class="topline"><strong ${nav?'':'id="dialog-title"'}>${text}</strong><div class="row-actions">${nav?arrows:''}${closeButton}</div></div>`;
function show(content,sheet=false){
  $('#notice').replaceChildren();
  panel.className=sheet?'sheet':'';
  panel.innerHTML=content;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  panel.querySelector('[data-dismiss]').focus({preventScroll:true});
}
function list(){
  return state.group<0||state.work?.group!==state.group?works:works.filter(w=>w.group===state.group);
}
function images(w){return [w.id,...w.photos.map(p=>'p'+p)]}
function mediaHTML(w){
  const items=images(w);
  return `<button class="enlarge" data-enlarge aria-label="Увеличить изображение"><img src="${art(items[state.media])}" alt="${w.title}${state.media?' на одежде':''}">${icon('zoom')}</button>
  ${items.length>1?`<div class="media-choices">${items.map((id,i)=>`<button data-media="${i}" aria-pressed="${state.media===i}"><img src="${art(id,true)}" alt="${i?'Фото на одежде '+i:'Оригинал'}"></button>`).join('')}</div>`:''}`;
}
function product(id,media=0,returning=false){
  const w=find(id); if(!w)return;
  state.work=w;state.media=media;state.returning=returning;
  const price=priceOf(w);
  show(topbar('№ '+w.id+' &nbsp; / &nbsp; '+series[w.group].title,true)+`
  <div class="product">
    <div class="media">${mediaHTML(w)}</div>
    <div class="info">
      <div class="micro">Наталья Пастухова</div>
      <h2 id="dialog-title">${w.title}</h2>
      <p>${w.description}</p>
      <dl>
        <div><dt>Год</dt><dd>${w.year||'Уточняется'}</dd></div>
        <div><dt>Формат</dt><dd>${w.format||'Уточняется'}</dd></div>
      </dl>
      <div class="price-line"><span>Цена оригинала</span><strong>${price}</strong></div>
      <div class="actionbar">
        <button class="primary" data-add="${w.id}">${has(w.id)?'К моему выбору':'Выбрать оригинал'} ${icon('arrow')}</button>
      </div>
      <div class="subtle">Раму и доставку можно добавить в заявке</div>
    </div>
  </div>`);
}
function help(){
  state.work=null;
  show(topbar('Как купить')+`<div class="inset help">
   <p>Здесь можно купить оригинальные рисунки Натальи Пастуховой. Одежда на фотографиях осталась в архиве Hello Pepe</p>
   <p>Добавьте работы знаком «+» или откройте рисунок, чтобы рассмотреть детали. В разделе «Мой выбор» отметьте, нужна ли рама или доставка</p>
   <p>Нажмите «Открыть Telegram» и отправьте подготовленное сообщение Наталье. У работ два формата, А4 и А3. Наталья уточнит размер выбранного листа, наличие, стоимость и условия передачи</p>
   <p class="muted">Подписи в каталоге описывают рисунки. Для заказа достаточно номера</p>
   <button class="primary" data-cart>Мой выбор (${chosen().length}) ${icon('arrow')}</button>
   <a class="secondary" href="${seller}" target="_blank" rel="noopener noreferrer">Написать Наталье ${icon('external')}</a>
  </div>`,true);
}
function request(){
  const lines=chosen().map(w=>`№ ${w.id} — ${w.title}, ${state.selected[w.id]?'с рамой':'без рамы'}`);
  if(!lines.length)return '';
  return ['Наталья, здравствуйте! Меня интересуют оригиналы Hello Pepe',...lines,state.delivery?'Нужна доставка'+(state.city.trim()?' в город '+state.city.trim():''):'Без доставки','Подскажите, пожалуйста, что есть в наличии, какого размера и сколько будет стоить?'].join('\n');
}
function message(){
  if(!$('#message'))return;
  $('#message').value=request();
  $('#telegram').href=seller+'?text='+encodeURIComponent(request());
  $('#copy').innerHTML='Скопировать заявку '+icon('copy');
}
function cart(){
  state.work=null;
  const selected=chosen();
  show(topbar('Мой выбор ('+selected.length+')')+`<div class="inset">${!selected.length?
    '<p>Здесь будут рисунки, которые вы отметите знаком «+»</p><button class="secondary" data-catalog>К работам '+icon('arrow')+'</button>':
    selected.map(w=>`<div class="line-item">
      <button data-item="${w.id}"><img src="${art(w.id,true)}" alt="${w.title}"></button>
      <div><button data-item="${w.id}" class="link">${w.title}</button><div class="muted">№ ${w.id}</div>
      <label class="option"><input type="checkbox" data-frame="${w.id}" ${state.selected[w.id]?'checked':''}> С рамой</label></div>
      <button class="icon close" aria-label="Убрать ${w.title}" data-remove="${w.id}">${icon('plus')}</button>
    </div>`).join('')+`
      <div class="delivery">
        <label class="option"><input type="checkbox" id="delivery" ${state.delivery?'checked':''}>Нужна доставка</label>
        <input type="text" id="city" class="input" placeholder="Город доставки" autocomplete="address-level2" aria-label="Город доставки" maxlength="80" ${state.delivery?'':'hidden'}>
      </div>
      <label for="message">Заявка Наталье</label>
      <textarea id="message" readonly></textarea>
      <a class="primary" id="telegram" target="_blank" rel="noopener noreferrer">Открыть Telegram ${icon('external')}</a>
      <button class="secondary" id="copy">Скопировать заявку</button>
      <p class="subtle">Проверьте текст и отправьте его в чате @hello_pepe. Если Telegram откроется без текста, скопируйте заявку и вставьте её в чат</p>
      <p class="subtle">Стоимость, наличие и доставку уточнит Наталья</p>
    `}</div>`,true);
  if($('#city'))$('#city').value=state.city;
  message();
}
async function copy(){
  const el=$('#message');let copied=false;
  try{await navigator.clipboard.writeText(el.value);copied=true}catch{
    el.focus();el.select();el.setSelectionRange(0,el.value.length);
    try{copied=document.execCommand('copy')}catch{}
  }
  $('#copy').textContent=copied?'Заявка скопирована':'Выделите текст и скопируйте его';
}
function showFull(index,archiveMode){
  state.gallery=archiveMode;
  const w=state.work;
  const entries=archiveMode?archive.map(([id,text])=>['p'+id,text]):images(w).map((id,i)=>[id,i?'На одежде':'Рисунок № '+w.id]);
  state.galleryIndex=(index+entries.length)%entries.length;
  const [id,text]=entries[state.galleryIndex];
  const matched=archiveMode?works.find(v=>v.photos.includes(+id.slice(1))):null;
  full.innerHTML=topbar((state.galleryIndex+1)+' / '+entries.length,entries.length>1)+`
    <div class="viewport"><img data-zoom src="${art(id)}" alt="${text}"></div>
    <div class="return">${matched?`<button data-match="${matched.id}">${matched.title} · № ${matched.id} ↗</button>`:text}</div>`;
  if(!full.open)full.showModal();
}
function step(n){
  if(full.open)showFull(state.galleryIndex+n,state.gallery);
  else if(panel.open&&state.work){
    const l=list();product(l[(l.indexOf(state.work)+l.length+n)%l.length].id,0,state.returning);
  }
}
function dismiss(){
  if(full.open)full.close();
  else if(state.work&&state.returning)cart();
  else panel.close();
}
panel.oncancel=e=>{e.preventDefault();dismiss()};
panel.onclose=()=>{if(!panel.open){state.work=null;state.returning=false}};
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea')||!(full.open||panel.open))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1);
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset.frame){state.selected[el.dataset.frame]=el.checked;update();message()}
  if(el.id==='delivery'){state.delivery=el.checked;$('#city').hidden=!el.checked;message()}
});
document.addEventListener('input',e=>{if(e.target.id==='city'){state.city=e.target.value;message()}});
document.addEventListener('click',e=>{
  if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
    return;
  }
  const b=e.target.closest('button,a,[data-zoom]');if(!b)return;
  const d=b.dataset;
  if('group' in d){state.group=+d.group; render();b.scrollIntoView({block:'nearest',inline:'center'})}
  if('size' in d){collection.classList.toggle('large',d.size==='large');$$('[data-size]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
  if(d.open)product(d.open,+d.photo||0);
  if(d.item)product(d.item,0,true);
  if(d.choose)choose(d.choose,true);
  if(d.add){if(!has(d.add))choose(d.add,false);cart()}
  if(d.remove){choose(d.remove,false);cart()}
  if('cart' in d){e.preventDefault();cart()}
  if('help' in d)help();
  if('catalog' in d){panel.close();$('#catalog').scrollIntoView()}
  if('dismiss' in d)dismiss();
  if('media' in d){state.media=+d.media;$('.media').innerHTML=mediaHTML(state.work)}
  if('enlarge' in d)showFull(state.media,false);
  if('archive' in d)showFull(archive.findIndex(a=>a[0]===+d.archive),true);
  if('zoom' in d){
    const v=b.parentElement, r=b.getBoundingClientRect(), x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(v.classList.toggle('zoom')){v.scrollLeft=x*b.offsetWidth-v.clientWidth/2;v.scrollTop=y*b.offsetHeight-v.clientHeight/2}
  }
  if(d.step)step(+d.step);
  if(d.match){full.close();product(d.match)}
  if(d.scroll){const strip=$('#photos');strip.scrollBy({left:+d.scroll*strip.clientWidth*.86,behavior:'smooth'})}
  if(b.id==='copy')copy();
});
