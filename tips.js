/* HIKARI ./DESK: "did you know" tips from the glossary (glossary.js).
   A shuffled queue that moves on by itself and starts over, shown as a slim ticker
   under the tabs, as a card on Home, and as a searchable list. */
window.Tips=(()=>{
  const G=window.GLOSSARY;
  const TEXT={
    id:{label:'TAU GAK?',all:'Semua istilah',prev:'Sebelumnya',next:'Berikutnya',mix:'Acak',search:'Cari istilah…',any:'Semua kategori',none:'Tidak ada yang cocok',title:'Glosarium HIKARI',count:n=>n+' istilah',
      say:[(t,d)=>[['Apakah kamu tahu? '+d+' Itu namanya '],[t,1],['.']],(t,d)=>[['Gue kasih tau nih: '],[t,1],['. '+d]],(t,d,c)=>[['Di '+c+', '],[t,1],[' artinya begini. '+d]],(t,d)=>[['Pernah dengar '],[t,1],['? '+d]],(t,d)=>[[t,1],[', versi singkatnya: '+d]]]},
    en:{label:'DID YOU KNOW?',all:'All terms',prev:'Previous',next:'Next',mix:'Shuffle',search:'Search terms…',any:'All categories',none:'Nothing matches',title:'HIKARI Glossary',count:n=>n+' terms',
      say:[(t,d)=>[['Did you know? '+d+' That is '],[t,1],['.']],(t,d)=>[['Quick one: '],[t,1],['. '+d]],(t,d,c)=>[['In '+c+', '],[t,1],[' means this. '+d]],(t,d)=>[['Heard of '],[t,1],['? '+d]],(t,d)=>[[t,1],[', in short: '+d]]]}};
  const lang=()=>S.tipLang==='en'?'en':'id',T=()=>TEXT[lang()];
  const usable=()=>G.items.map((x,i)=>i).filter(i=>lang()==='id'||G.items[i][3]);
  let queue=[],at=0,made='',timer=0,cur=null;

  function shuffle(){
    queue=usable();
    for(let i=queue.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[queue[i],queue[j]]=[queue[j],queue[i]]}
    at=0;made=lang();
  }
  function step(n){
    if(made!==lang()||!queue.length)shuffle();
    else at+=n;
    if(at>=queue.length)shuffle();            // the queue repeats, newly mixed
    else if(at<0)at=queue.length-1;
    cur=queue[at];paint();plan();
  }
  const term=i=>G.items[i][1],def=i=>G.items[i][lang()==='en'?3:2],cat=i=>G.cats[G.items[i][0]];
  function sentence(into,i){
    into.textContent='';
    for(const [text,strong] of T().say[i%T().say.length](term(i),def(i),cat(i))){
      const e=document.createElement(strong?'b':'span');e.textContent=text;into.appendChild(e);
    }
  }
  function paint(){
    if(cur===null)return;
    const t=T();
    strip.querySelector('.tip-label').textContent=t.label;
    const run=strip.querySelector('.tip-run');
    run.classList.remove('move','in');
    sentence(run,cur);
    /* a long sentence crawls sideways like a news ticker */
    const over=run.scrollWidth-run.parentNode.clientWidth;
    void run.offsetWidth;
    run.classList.add('in');
    if(over>4){run.style.setProperty('--far',-over+'px');run.style.setProperty('--secs',Math.max(6,over/45+3)+'s');run.classList.add('move')}
    const card=document.getElementById('tipcard');
    if(card){
      card.innerHTML='<div class="tc-in"><small></small><b></b><p></p><div class="tc-btns"><button type="button" data-tip="prev">‹</button><button type="button" data-tip="next">›</button><button type="button" data-tip="mix"></button><button type="button" data-tip="list"></button></div></div>';
      card.querySelector('small').textContent=t.label+' · '+cat(cur);
      card.querySelector('b').textContent=term(cur);
      card.querySelector('p').textContent=def(cur);
      const b=card.querySelectorAll('button');
      b[0].setAttribute('aria-label',t.prev);b[1].setAttribute('aria-label',t.next);b[2].textContent=t.mix;b[3].textContent=t.all;
    }
  }
  function plan(){
    clearTimeout(timer);
    const run=strip.querySelector('.tip-run'),wait=Math.max(9000,(parseFloat(run.style.getPropertyValue('--secs'))||0)*1000+2000);
    timer=setTimeout(()=>{if(document.hidden||list.classList.contains('on'))plan();else step(1)},run.classList.contains('move')?wait:9000);
  }

  /* ---- the ticker ---- */
  const strip=document.createElement('button');
  strip.type='button';strip.id='tip';strip.dataset.tip='list';
  strip.innerHTML='<span class="tip-label"></span><span class="tip-win"><span class="tip-run"></span></span>';
  document.getElementById('top').appendChild(strip);

  /* ---- the list ---- */
  const list=document.createElement('div');
  list.id='gls';list.setAttribute('role','dialog');list.setAttribute('aria-label','Glossary');
  list.innerHTML='<div class="gls-head"><h2></h2><button type="button" data-tip="close" aria-label="Close">✕</button></div><div class="gls-find"><input type="search" autocomplete="off"><select aria-label="Category"></select></div><p class="gls-count"></p><dl></dl>';
  document.body.appendChild(list);
  const q=list.querySelector('input'),pick=list.querySelector('select'),dl=list.querySelector('dl');
  function fill(){
    const s=q.value.trim().toLowerCase(),c=pick.value,found=usable().filter(i=>(c===''||G.items[i][0]===+c)&&(!s||(term(i)+' '+def(i)).toLowerCase().includes(s)));
    list.querySelector('.gls-count').textContent=found.length?T().count(found.length):T().none;
    dl.textContent='';
    const some=found.slice(0,400);
    for(const i of some){
      const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=term(i);dd.textContent=def(i);
      if(i===cur)dt.className='now';
      dl.append(dt,dd);
    }
    if(found.length>some.length){const dd=document.createElement('dd');dd.textContent='… +'+(found.length-some.length);dl.appendChild(dd)}
  }
  function open(){
    const t=T();
    list.querySelector('h2').textContent=t.title;q.placeholder=t.search;q.value='';
    pick.innerHTML='';
    pick.add(new Option(t.any,''));
    G.cats.forEach((c,i)=>{if(usable().some(k=>G.items[k][0]===i))pick.add(new Option(c,i))});
    list.classList.add('on');
    if(cur!==null)pick.value=String(G.items[cur][0]);
    fill();
    const now=dl.querySelector('.now');if(now)now.scrollIntoView({block:'center'});
  }
  function close(){if(!list.classList.contains('on'))return false;list.classList.remove('on');return true}
  q.addEventListener('input',()=>{if(q.value)pick.value='';fill()});
  pick.addEventListener('change',fill);
  list.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-tip]');if(!b)return;
    const k=b.dataset.tip;
    if(k==='list')open();else if(k==='close')close();else if(k==='prev')step(-1);else if(k==='next')step(1);else{shuffle();cur=queue[0];paint();plan()}
  });
  /* settings changed, or Home was drawn again */
  function apply(){
    const on=S.tips!==false,was=!strip.hidden;
    strip.hidden=!on;
    if(cur===null||made!==lang())step(0);else paint();
    if(was!==on)setHH();
  }
  return {apply,paint,close};
})();
