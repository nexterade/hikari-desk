/* HIKARI ./DESK: a small browser. The server fetches (so there is no CORS limit); a page is
   shown as a clean reader (no scripts, styles or trackers), a file is downloaded and opened. */
window.Web=(()=>{
  const box=document.createElement('div');
  box.id='web';box.setAttribute('role','dialog');box.setAttribute('aria-label','Browser');
  box.innerHTML='<form class="web-bar"><button type="button" data-w-do="back" aria-label="Back">‹</button><button type="button" data-w-do="fwd" aria-label="Forward">›</button>'+
    '<input type="text" inputmode="url" enterkeyhint="go" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Address or search" placeholder="Address or search"><button type="submit" aria-label="Go">↵</button><button type="button" data-w-do="close" aria-label="Close">✕</button></form>'+
    '<div class="web-tools"><button type="button" data-w-do="reload">Reload</button><button type="button" data-w-do="images" aria-pressed="false">Pictures off</button><button type="button" data-w-do="out">Open outside</button><button type="button" data-w-do="zip" hidden>⬇ Source zip</button></div>'+
    '<div class="web-note" hidden><span></span><button type="button" data-w-do="stop">Stop</button></div><article class="web-body" tabindex="0"></article>';
  document.body.appendChild(box);
  const bar=box.querySelector('input'),view=box.querySelector('.web-body'),note=box.querySelector('.web-note'),zip=box.querySelector('[data-w-do=zip]');
  let hist=[],at=-1,job=null,page=null,images=false;

  const isOpen=()=>box.classList.contains('on');
  const show=()=>{box.classList.add('on');document.body.classList.add('webon')};
  function close(){stop();box.classList.remove('on');document.body.classList.remove('webon')}
  function stop(){if(job){job.abort();job=null}note.hidden=true}
  function say(text){note.hidden=!text;note.firstChild.textContent=text||''}
  function nav(){
    box.querySelector('[data-w-do=back]').disabled=at<=0;
    box.querySelector('[data-w-do=fwd]').disabled=at>=hist.length-1;
  }
  /* what was typed: an address, or words to search for */
  function address(s){
    s=s.trim();
    if(/^https?:\/\//i.test(s))return s;
    if(/^[^\s/]+\.[a-z]{2,}(:\d+)?([/?#]|$)/i.test(s))return 'https://'+s;
    return 'https://html.duckduckgo.com/html/?q='+encodeURIComponent(s);
  }
  const raw=u=>u.replace(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/,'https://raw.githubusercontent.com/$1/$2/$3');
  const message=(head,text)=>{view.textContent='';const h=document.createElement('h2'),p=document.createElement('p');h.textContent=head;p.textContent=text;view.append(h,p)};

  async function go(url,push){
    stop();url=raw(url);
    const ac=job=new AbortController();
    bar.value=url;say('Loading…');
    let r;
    try{
      const res=await fetch('api/web?url='+encodeURIComponent(url),{headers:{'X-HV':'1'},cache:'no-store',signal:ac.signal});
      r=await res.json();if(!res.ok)throw new Error(r.error||'Could not open that address');
    }catch(e){
      if(ac.signal.aborted)return;
      say('');job=null;show();page=null;message('Cannot open this page',e.message);return;
    }
    if(job!==ac)return;
    job=null;say('');
    if(r.kind==='page'){
      if(push!==false){hist=hist.slice(0,at+1);hist.push(r.url);at=hist.length-1}
      page=r;show();render(r);nav();return;
    }
    if(r.kind==='text'){close();return openText(r)}
    return getFile(r);
  }
  /* a small source file opens as a document, nothing is saved */
  async function openText(r){
    const path=r.url.split(/[?#]/)[0],k=kind(r.name),type=k&&!k.bin?k.type:'code';
    await commit([{name:r.name,key:r.url,src:r.url,type,lang:k?k.lang:undefined,text:r.text,baseUrl:path.slice(0,path.lastIndexOf('/')+1)}],Object.create(null));
    toast('Opened '+r.name+' · '+kb(r.size));
  }
  async function getFile(r){
    const size=r.size?mb(r.size):r.about?'size not sent (the repository is about '+mb(r.about)+')':'size unknown';
    const big=r.size>100*1048576?' This is a big download.':'';
    if(!await ask('Download "'+r.name+'"? '+size+'.'+big+' It is saved in HikariDownloads.','Download'))return;
    stop();
    const ac=job=new AbortController();
    say('Downloading '+r.name+'…');
    try{
      const res=await fetch('api/webget',{method:'POST',headers:{'X-HV':'1','Content-Type':'application/json'},body:JSON.stringify({url:r.url}),signal:ac.signal});
      if(!res.ok)throw new Error((await res.json()).error);
      const reader=res.body.getReader(),dec=new TextDecoder();
      let buf='',done=null;
      const line=l=>{
        const m=JSON.parse(l);
        if(m.error)throw new Error(m.error);
        if(m.done)done=m;else{say('Downloading '+r.name+' · '+mb(m.got)+(m.size?' of '+mb(m.size):''));if(!isOpen())showProgress(m)}
      };
      for(;;){
        const c=await reader.read();
        buf+=dec.decode(c.value||new Uint8Array(),{stream:!c.done});
        const parts=buf.split('\n');buf=parts.pop();parts.filter(Boolean).forEach(line);
        if(c.done)break;
      }
      if(!done)throw new Error('The download was interrupted');
      if(job!==ac)return;
      job=null;say('');close();toast('Saved to '+done.done);
      const name=done.done.split('/').pop();
      if(typeof lastLs!=='undefined'&&lastLs)ls(lastLs.path,true);
      if(supported(name))await openUrl(fileUrl(done.done));else await openOther(done.done);
    }catch(e){
      if(ac.signal.aborted){toast('Download stopped');return}
      job=null;say('');toast(e.message||'The download failed');
    }
  }
  /* the note lives inside the browser: show it even when only a download was asked for */
  function showProgress(){if(!page)message('Download','The file opens when it is complete.');show()}

  /* ---- reader ---- */
  const KEEP=new Set('h1 h2 h3 h4 h5 h6 p ul ol li pre code blockquote table thead tbody tr th td br hr b strong i em dl dt dd del sup sub'.split(' '));
  const DROP=new Set('script style noscript template svg canvas iframe object embed video audio select textarea input button dialog'.split(' '));
  function render(r){
    const doc=new DOMParser().parseFromString(r.text,'text/html');
    const abs=h=>{
      try{
        const u=new URL(h,r.url);
        if(u.hostname.endsWith('duckduckgo.com')&&u.searchParams.get('uddg'))return u.searchParams.get('uddg');
        return /^https?:$/.test(u.protocol)?u.href:'';
      }catch(e){return ''}
    };
    let count=0;
    function copy(node,into,depth){
      for(const n of node.childNodes){
        if(count>30000||depth>150)return;
        if(n.nodeType===3){into.appendChild(document.createTextNode(n.data));count++;continue}
        if(n.nodeType!==1)continue;
        const tag=n.localName;
        if(DROP.has(tag)||n.hasAttribute('hidden'))continue;
        count++;
        let el=null;
        if(tag==='a'){
          const u=abs(n.getAttribute('href')||'');
          if(u){el=document.createElement('a');el.href=u;el.rel='noopener noreferrer';el.dataset.w=u}
        }else if(tag==='img'){
          const u=abs(n.getAttribute('src')||''),alt=(n.getAttribute('alt')||'').trim();
          if(!u)continue;
          if(images){el=document.createElement('img');el.src=u;el.alt=alt;el.loading='lazy';el.referrerPolicy='no-referrer'}
          else if(alt){el=document.createElement('a');el.href=u;el.dataset.w=u;el.textContent='🖼 '+alt}
          if(el)into.appendChild(el);
          continue;
        }else if(KEEP.has(tag))el=document.createElement(tag);
        else if(/^(div|section|article|header|footer|nav|main|aside|figure|form|details|summary|center)$/.test(tag))el=document.createElement('div');
        if(el){copy(n,el,depth+1);if(el.childNodes.length||tag==='br'||tag==='hr'||tag==='td'||tag==='th')into.appendChild(el)}
        else copy(n,into,depth+1);
      }
    }
    view.textContent='';
    const title=(doc.title||'').trim()||r.url;
    const h=document.createElement('h1');h.className='web-title';h.textContent=title;view.appendChild(h);
    const main=doc.querySelector('main,article,[role=main]');
    copy(main&&main.textContent.trim().length>200?main:doc.body,view,0);
    if(view.textContent.trim().length<=title.length){const p=document.createElement('p');p.textContent='This page has no readable text without scripts. Use Open outside.';view.appendChild(p)}
    const repo=/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/.exec(r.url);
    zip.hidden=!repo;zip.dataset.url=repo?'https://github.com/'+repo[1]+'/'+repo[2]+'/archive/HEAD.zip':'';
    view.scrollTop=0;
  }

  function back(){
    if(!isOpen())return false;
    if(at>0&&page){at--;go(hist[at],false)}else close();
    return true;
  }
  box.addEventListener('submit',e=>{e.preventDefault();bar.blur();if(bar.value.trim())go(address(bar.value))});
  box.addEventListener('click',e=>{
    const a=e.target.closest('a[data-w]');
    if(a){e.preventDefault();e.stopPropagation();go(a.dataset.w);return}
    const b=e.target.closest('[data-w-do]');if(!b)return;
    const k=b.dataset.wDo;
    if(k==='close')close();
    else if(k==='stop')stop();
    else if(k==='back'&&at>0){at--;go(hist[at],false)}
    else if(k==='fwd'&&at<hist.length-1){at++;go(hist[at],false)}
    else if(k==='reload'&&page)go(page.url,false);
    else if(k==='images'){images=!images;b.textContent=images?'Pictures on':'Pictures off';b.setAttribute('aria-pressed',images);if(page)render(page)}
    else if(k==='out'&&page)window.open(page.url,'_blank','noopener');
    else if(k==='zip')go(b.dataset.url);
  });
  box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});
  return {open:u=>go(address(u)),close,back,isOpen};
})();
