'use strict';
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cfg=window.SKRAAL_CONFIG||{};
// Only https links, or files on this same website, are ever used as links.
function safe(value){if(typeof value!=='string'||!value.trim())return null;try{const u=new URL(value.trim(),location.href);return u.protocol==='https:'||u.origin===location.origin?u.href:null}catch{return null}}
function size(n){n=Number(n);if(!(n>0))return '';return n>=1073741824?(n/1073741824).toFixed(2)+' GB':(n/1048576).toFixed(1)+' MB'}
function day(s){const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('en-ZA',{day:'numeric',month:'long',year:'numeric'})}
function put(card,field,text){const el=$('[data-f="'+field+'"]',card);if(el)el.textContent=text}
function row(card,name,show){const el=$('[data-row="'+name+'"]',card);if(el)el.hidden=!show}
function stores(card,role){for(const provider of ['google','huawei']){const a=$('[data-store="'+provider+'"]',card),url=safe(cfg.apps?.[role]?.[provider]);a.removeAttribute('href');a.removeAttribute('target');a.removeAttribute('rel');a.setAttribute('aria-disabled',String(!url));if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}put(card,provider+'-status',url?'Open app listing':'Link coming soon')}}
function render(card,info){
 const button=$('.dl-apk',card),url=safe(info.apk),version=String(info.version||'').replace(/^v/i,'');
 put(card,'version',version?'v'+version:'—');
 const sz=size(info.sizeBytes),dt=day(info.released),android=String(info.minAndroid||'').trim();
 put(card,'size',sz);row(card,'size',!!sz);put(card,'released',dt);row(card,'released',!!dt);put(card,'android',android);row(card,'android',!!android);
 button.removeAttribute('href');button.removeAttribute('download');button.removeAttribute('rel');
 if(url){button.href=url;button.setAttribute('download','');button.rel='noopener';button.setAttribute('aria-disabled','false');put(card,'label','Download APK');put(card,'status','This is the latest version. Android only.')}
 else{button.setAttribute('aria-disabled','true');put(card,'label','Coming soon');put(card,'status','The direct download isn’t published yet.')}
 const notes=Array.isArray(info.notes)?info.notes.filter(n=>typeof n==='string'&&n.trim()):[],list=$('[data-f="notes"]',card);list.replaceChildren(...notes.map(n=>{const li=document.createElement('li');li.textContent=n;return li}));row(card,'notes',notes.length>0);
 const hash=String(info.sha256||'').trim().toLowerCase(),ok=/^[0-9a-f]{64}$/.test(hash);put(card,'sha256',ok?hash:'');row(card,'sha256',ok&&!!url);
}
function failed(card){const button=$('.dl-apk',card);button.removeAttribute('href');button.setAttribute('aria-disabled','true');put(card,'label','Unavailable');put(card,'status','We couldn’t load the latest version details. Refresh the page, or contact us if it keeps happening.')}
const cards=$$('.dl-card[data-role]');
cards.forEach(card=>stores(card,card.dataset.role));
// A fresh request every time, so a new release shows as soon as the site has published it.
fetch('downloads/apps.json?t='+Date.now(),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(data=>{cards.forEach(card=>render(card,data?.apps?.[card.dataset.role]||{}))}).catch(()=>cards.forEach(failed));
$$('.dl-copy').forEach(b=>b.onclick=async()=>{const code=b.previousElementSibling;try{await navigator.clipboard.writeText(code.textContent);window.skraalToast?.('Fingerprint copied.')}catch{const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r)}});
})();
