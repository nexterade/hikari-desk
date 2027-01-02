/* Button names on demand: rest the mouse on a button, focus it with the keyboard, or hold it with a finger.
   A held button still does its job when the finger is lifted; slide away first to cancel. */
(()=>{
  const ANY='button,label.btn,[role=button]';
  /* answers and content cards are not buttons that need naming */
  const NEVER='.tab,.tc-head,.kc-opts button,.qz-opts button,.kc-flip';
  /* holding these already does something (repeat, drag), so a finger gets no name there; the mouse still does */
  const HOLDS='[data-ar],[data-p=L],[data-p=R],#vfab';
  /* buttons that show only a symbol and carry no label of their own */
  const NAMES=[['[data-a=thset][data-v=light]','Light theme'],['[data-a=thset][data-v=dark]','Dark theme'],['[data-a=thset][data-v=auto]','Automatic theme'],
    ['#editbtn','Edit'],['#msec','Sections'],['#zx','Exit zen mode'],['[data-qz=next]','Next question'],['[data-a=sym]','Symbols'],
    ['[data-tc=prev]','Previous'],['[data-tc=next]','Next'],['[data-tc=shuffle]','Shuffle']];
  const HOVER=550,HOLD=450;

  const box=document.createElement('div');
  box.id='hint';box.setAttribute('role','tooltip');box.setAttribute('aria-hidden','true');
  document.body.appendChild(box);

  const words=s=>String(s||'').replace(/\s+/g,' ').trim();
  /* the browser's own title bubble would double ours: keep the text, drop the attribute */
  function adopt(el){
    const t=el.getAttribute('title');
    if(!t)return;
    el.dataset.tt=t;el.removeAttribute('title');
    if(!el.hasAttribute('aria-label')&&!/\p{L}{2}/u.test(el.textContent))el.setAttribute('aria-label',t);
  }
  function nameOf(el){
    adopt(el);
    if(el.dataset.tt)return words(el.dataset.tt);
    const own=NAMES.find(([s])=>el.matches(s));
    if(own)return own[1];
    const label=words(el.getAttribute('aria-label'));
    if(label)return label;
    const text=words(el.innerText||el.textContent).replace(/^[^\p{L}\p{N}]+(?=\p{L}{2})/u,'');   // "🔍 Find" reads "Find"
    return text.length<=32?text:'';
  }
  const target=e=>{
    const el=e.target.closest&&e.target.closest(ANY);
    return el&&!el.matches(NEVER)?el:null;
  };

  let timer=0,shownFor=null,watch=0;
  function hide(){
    clearTimeout(timer);clearInterval(watch);
    shownFor=null;box.classList.remove('on');
  }
  function show(el,finger){
    const name=nameOf(el);
    if(!name||!el.isConnected)return false;
    box.textContent=name;box.style.left=box.style.top='0px';box.classList.add('on');shownFor=el;
    place(el.getBoundingClientRect(),finger);
    /* a held name stays until the finger lifts, even if the button is redrawn under it */
    clearInterval(watch);watch=setInterval(()=>{if(!press&&(!el.isConnected||!el.getClientRects().length))hide()},300);
    return true;
  }
  /* above, beside or below the button: the first side with room. A finger needs more distance than a pointer. */
  function place(r,finger){
    const w=box.offsetWidth,h=box.offsetHeight,E=6,cx=r.left+r.width/2,cy=r.top+r.height/2;
    const fits={top:r.top-h-(finger?52:14)>=E,left:r.left-w-(finger?34:12)>=E,right:r.right+w+(finger?34:12)<=innerWidth-E,bottom:true};
    const sides=r.left>innerWidth-r.right?['left','right']:['right','left'];
    const side=['top',...sides,'bottom'].find(s=>fits[s]);
    const clampX=x=>Math.max(E,Math.min(innerWidth-w-E,x)),clampY=y=>Math.max(E,Math.min(innerHeight-h-E,y));
    const left=clampX(side==='left'?r.left-w-(finger?34:12):side==='right'?r.right+(finger?34:12):cx-w/2);
    const top=clampY(side==='top'?r.top-h-(finger?52:14):side==='bottom'?r.bottom+(finger?60:14):cy-h/2);
    box.dataset.side=side;box.style.left=left+'px';box.style.top=top+'px';
    /* the little arrow keeps pointing at the button even when the box was pushed inward */
    box.style.setProperty('--ax',Math.max(10,Math.min(w-10,cx-left))+'px');
    box.style.setProperty('--ay',Math.max(8,Math.min(h-8,cy-top))+'px');
  }

  /* ---- mouse and keyboard ---- */
  let over=null;
  addEventListener('pointerover',e=>{
    if(e.pointerType!=='mouse')return;
    const el=target(e);
    if(el===over)return;
    over=el;hide();
    if(el){adopt(el);timer=setTimeout(()=>show(el),HOVER)}
  },true);
  document.documentElement.addEventListener('pointerleave',()=>{over=null;hide()});
  addEventListener('focusin',e=>{
    const el=target(e);
    if(!el||!el.matches(':focus-visible'))return;
    hide();timer=setTimeout(()=>show(el),HOVER);
  });
  addEventListener('focusout',()=>{if(!press)hide()});      // a long press takes the focus from the editor

  /* ---- finger and pen: hold to read the name, lift to press ---- */
  let press=null,swallow=null,until=0;
  addEventListener('pointerdown',e=>{
    hide();swallow=null;
    if(e.pointerType==='mouse'){press=null;return}
    const el=e.isPrimary&&target(e);
    press=null;
    if(!el||el.disabled||el.matches(HOLDS))return;
    adopt(el);
    press={el,id:e.pointerId,x:e.clientX,y:e.clientY,held:false};
    timer=setTimeout(()=>{if(press&&show(press.el,true)){press.held=true;if(typeof buzz==='function')buzz(.5)}},HOLD);
  },true);
  addEventListener('pointermove',e=>{
    if(!press||e.pointerId!==press.id)return;
    if(!press.held&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10){press=null;hide()}      // a scroll or a swipe
  },true);
  function release(x,y){
    if(!press)return false;
    const {el,held}=press;press=null;hide();
    if(!held)return false;                            // a short tap: the browser clicks as usual
    const at=document.elementFromPoint(x,y);
    swallow=el;until=Date.now()+700;                  // whatever click the browser may add is not a second press
    if(el.isConnected&&at&&el.contains(at))el.click();
    return true;
  }
  addEventListener('pointerup',e=>{if(press&&e.pointerId===press.id)release(e.clientX,e.clientY)},true);
  /* phones cancel the pointer on a long press or a slight slide while the finger is still down:
     once the name is showing, only the touch itself ending counts */
  addEventListener('pointercancel',()=>{if(press&&press.held&&press.touch)return;press=null;hide()},true);
  addEventListener('touchstart',()=>{if(press)press.touch=true},{capture:true,passive:true});
  addEventListener('touchmove',e=>{if(press&&press.held&&e.cancelable)e.preventDefault()},{capture:true,passive:false});
  addEventListener('touchend',e=>{
    if(!press||!press.held)return;
    const t=e.changedTouches[0];
    if(e.cancelable)e.preventDefault();
    release(t.clientX,t.clientY);
  },{capture:true,passive:false});
  addEventListener('touchcancel',()=>{if(press){press=null;hide()}},true);
  addEventListener('click',e=>{
    if(e.isTrusted&&swallow&&Date.now()<until&&swallow.contains(e.target)){swallow=null;e.preventDefault();e.stopImmediatePropagation();return}
    if(e.isTrusted)hide();
  },true);
  /* the long-press menu of the phone would cover the name */
  addEventListener('contextmenu',e=>{if(press&&press.el.contains(e.target))e.preventDefault()},true);
  /* only a scroll that moves the button counts: the Home carousel and marquee scroll all the time */
  addEventListener('scroll',e=>{if(!press&&shownFor&&e.target.contains(shownFor))hide()},true);
  addEventListener('keydown',e=>{if(e.key==='Escape')hide()},true);
})();
