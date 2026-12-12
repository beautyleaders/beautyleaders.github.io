/* Beauty Leaders | 5CC 2027 Home announcement. Retain all files when disabled. */
(()=>{
  'use strict';
  const ENABLED = true; // Set false to suspend both languages; true to resume.
  const DELAY = 1500, PERIOD = 24 * 60 * 60 * 1000;
  const KEY = 'bl_5cc_popup_seen_2027_v1';
  if (!ENABLED || !['/','/index.html','/fa/','/fa/index.html'].includes(location.pathname) || !('HTMLDialogElement' in window) || !HTMLDialogElement.prototype.showModal || document.getElementById('bl5cc-popup')) return;
  const fa = document.documentElement.lang === 'fa';
  const language = fa ? 'fa' : 'en';
  // EN is unchanged. FA uses the first approved original and a lossless CTA-only patch.
  const view = fa ? {x:0,y:0,w:1654,h:951,iw:1654,ih:951,cta:[1148,821,1623,891],close:[1605,40,76]} : {x:16,y:40,w:1544,h:875,iw:1586,ih:992,cta:[78,780,508,850],close:[1506,76,62]};
  const src = '/assets/img/5cc-popup/'+language+'.webp'+(fa?'?v=original-20261212':'');
  const url = fa ? '/fa/partnerships/5cc-2027.html' : '/partnerships/5cc-2027.html';
  const title = fa ? 'رهبران زیبایی، شریک رسمی رسانه‌ای کنگره جهانی 5CC 2027' : 'Beauty Leaders, official media partner of 5CC 2027';
  const label = fa ? 'مشاهده جزئیات همکاری' : 'Explore the partnership';
  const alt = title + (fa ? '؛ تخفیف ویژه ثبت‌نام برای مخاطبان رهبران زیبایی؛ مادرید، اسپانیا؛ ۲۶ تا ۲۸ شهریور ۱۴۰۶' : '; special registration discount for the Beauty Leaders audience; details to follow; Madrid, Spain, 17–19 September 2027');
  function seenRecently(){try{const seen=Number(localStorage.getItem(KEY));return seen>0 && Date.now()-seen>=0 && Date.now()-seen<PERIOD;}catch(_){return false;}}
  function remember(){try{localStorage.setItem(KEY,String(Date.now()));}catch(_){}}
  if(seenRecently()) return;
  const started=performance.now();
  const image = new Image(view.iw,view.ih);
  const patch = fa ? new Image(482,93) : null;
  if(patch){patch.className='bl5cc-fa-cta-patch';patch.alt='';patch.setAttribute('aria-hidden','true');patch.draggable=false;patch.src='/assets/img/5cc-popup/fa-cta-restored.webp';}
  image.className='bl5cc-image';image.alt=alt;image.draggable=false;
  image.decoding='async';image.src=src;
  let done=false;
  async function prepare(){
    if(done)return;done=true;
    try{if(image.decode)await image.decode();if(patch)await patch.decode();}catch(_){return;}
    if(image.naturalWidth!==view.iw || image.naturalHeight!==view.ih || (patch&&(patch.naturalWidth!==482||patch.naturalHeight!==93)))return;
    setTimeout(show,Math.max(0,DELAY-(performance.now()-started)));
  }
  if(image.complete&&image.naturalWidth)prepare();else image.addEventListener('load',prepare,{once:true});
  function show(){
    if(seenRecently()||document.getElementById('bl5cc-popup'))return;
    const dialog=document.createElement('dialog');dialog.id='bl5cc-popup';dialog.lang=language;dialog.dir=fa?'rtl':'ltr';dialog.setAttribute('aria-label',title);
    const art=document.createElement('div');art.className='bl5cc-art';art.append(image);if(patch)art.append(patch);
    const cta=document.createElement('a');cta.className='bl5cc-hit bl5cc-cta';cta.href=url;cta.target='_blank';cta.rel='noopener noreferrer';cta.setAttribute('aria-label',label);
    const close=document.createElement('button');close.type='button';close.className='bl5cc-hit bl5cc-close';close.setAttribute('aria-label',fa?'بستن پنجره':'Close popup');close.autofocus=true;
    const pct=(n,d)=>(n/d*100)+'%';const [x0,y0,x1,y1]=view.cta;const [cx,cy,cd]=view.close;
    const vars={'--bl5cc-ratio':String(view.w/view.h),'--bl5cc-image-width':pct(view.iw,view.w),'--bl5cc-image-left':pct(-view.x,view.w),'--bl5cc-image-top':pct(-view.y,view.h),'--bl5cc-cta-left':pct(x0-view.x,view.w),'--bl5cc-cta-top':pct((y0+y1)/2-view.y,view.h),'--bl5cc-cta-width':pct(x1-x0,view.w),'--bl5cc-cta-height':pct(y1-y0,view.h),'--bl5cc-cta-ratio':String((x1-x0)/(y1-y0)),'--bl5cc-close-left':pct(cx-view.x,view.w),'--bl5cc-close-top':pct(cy-view.y,view.h),'--bl5cc-close-width':pct(cd,view.w)};
    Object.entries(vars).forEach(([k,v])=>dialog.style.setProperty(k,v));
    dialog.append(art,cta,close);document.body.append(dialog);
    const root=document.documentElement;const previous=document.activeElement;
    cta.addEventListener('click',()=>dialog.close());
    cta.addEventListener('auxclick',e=>{if(e.button===1)dialog.close();});
    close.addEventListener('click',()=>dialog.close());
    let outside=false;
    dialog.addEventListener('pointerdown',e=>{outside=e.target===dialog;});
    dialog.addEventListener('click',e=>{if(outside&&e.target===dialog)dialog.close();outside=false;});
    dialog.addEventListener('keydown',e=>{if(e.key==='Tab')dialog.dataset.keyboard='';});
    dialog.addEventListener('pointerdown',()=>{delete dialog.dataset.keyboard;});
    dialog.addEventListener('close',()=>{root.classList.remove('bl5cc-popup-open');dialog.remove();if(previous&&previous.isConnected&&previous!==document.body)previous.focus({preventScroll:true});},{once:true});
    try{dialog.showModal();root.classList.add('bl5cc-popup-open');remember();close.focus({preventScroll:true});}catch(_){root.classList.remove('bl5cc-popup-open');dialog.remove();}
  }
})();
