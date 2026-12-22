'use strict';
(() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbyUUqhWEwjefCCkjYAcjeFa9VCsqY2TC_lRsQjBIMsvw10Vnw5-NY21gUku76rsGzLkgg/exec';
  const hosts = new Set(['hellopepe.ru','www.hellopepe.ru']);
  const paths = new Set(['/HelloPepe/','/natasha-pastukhova-site/hello-pepe-gallery/']);
  const page = hosts.has(location.hostname) ? location.hostname :
    location.hostname === 'aimpss7.github.io' && paths.has(location.pathname) ? location.hostname + location.pathname : '';
  if (!endpoint || !page || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  function newId(){
    if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
    const bytes=crypto.getRandomValues(new Uint8Array(16));
    bytes[6]=(bytes[6]&15)|64;
    bytes[8]=(bytes[8]&63)|128;
    const hex=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('');
    return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  }
  const visitorKey = 'hello-pepe-visitor';
  const sessionKey = 'hello-pepe-session';
  const sessionDuration = 30 * 60 * 1000;
  let visitor = newId();
  let session = {id:newId(),last:Date.now()};
  try {
    visitor = localStorage.getItem(visitorKey) || visitor;
    localStorage.setItem(visitorKey,visitor);
    const stored = JSON.parse(sessionStorage.getItem(sessionKey));
    if(stored?.id && Date.now()-stored.last < sessionDuration) session = stored;
  } catch { /* Storage is optional; tracking never interrupts the gallery. */ }

  const referrer = document.referrer;
  let source = 'Прямой переход';
  if(referrer){
    try {
      const host = new URL(referrer).hostname;
      source = host===location.hostname ? 'Внутренний переход' : host;
    } catch { /* Referrer may be missing or malformed. */ }
  }
  const ua = navigator.userAgent;
  const device = /iPad|Tablet/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1) ? 'Планшет' : /Mobile|Android|iPhone/i.test(ua) ? 'Телефон' : 'Компьютер';
  const events = [];
  let timer;
  function flush() {
    clearTimeout(timer);
    timer = undefined;
    if(!events.length) return;
    const payload = JSON.stringify({version:1,visitor,session:session.id,page,source,device,events:events.splice(0,20)});
    fetch(endpoint,{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body:payload}).catch(()=>{});
  }
  function track(type,work='',detail='') {
    const now = Date.now();
    if(now-session.last>=sessionDuration){
      flush();
      session={id:newId(),last:now};
      if(type!=='page_view') events.push({type:'page_view',work:'',detail:''});
    }
    session.last=now;
    try {sessionStorage.setItem(sessionKey,JSON.stringify(session));} catch { /* Optional storage. */ }
    events.push({type,work,detail});
    if(events.length>=10) flush();
    else if(!timer) timer=setTimeout(flush,1500);
  }
  window.galleryAnalytics={track};
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
  window.addEventListener('pagehide',flush);
  track('page_view');
})();
