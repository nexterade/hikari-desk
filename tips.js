/* HIKARI ./DESK: "did you know" tips from the glossary (glossary.js).
   A shuffled queue that moves on by itself and starts over, shown as a slim ticker
   under the tabs, and as a card on Home that opens into the searchable list. */
window.Tips=(()=>{
  const G=window.GLOSSARY;
  const TEXT={
    id:{label:'TAU GAK?',hint:'Ketuk istilahnya untuk daftar A–Z',more:'Istilah serupa',prev:'Sebelumnya',shuffle:'Acak',next:'Berikutnya',quiz:'Quiz For You',ask:'Istilah apakah ini?',answer:'Jawabannya',again:'Soal berikutnya',leads:['Pernah menemukan istilah ini?','Apakah kamu tahu?','Sederhananya','Dalam praktiknya'],ex:'Contoh',search:'Cari istilah…',any:'Semua kategori',none:'Tidak ada yang cocok',title:'Glosarium HIKARI',count:n=>n+' istilah',
      say:[
        (t,d)=>[['Apakah kamu tahu? '+d+' Nah, itu namanya '],[t,1],['.']],
        (t,d)=>[['Pernah menemukan istilah '],[t+'?',1],[' Gampangnya gini: '+d]],
        (t,d)=>[['Sederhananya, '],[t,1],[' itu begini: '+d]],
        (t,d)=>[['Dalam praktiknya, kamu bakal ketemu '],[t,1],[' buat urusan ini: '+d]],
        (t,d,c)=>[['Di dunia '+c+', '],[t,1],[' artinya begini: '+d]],
        (t,d)=>[['Pernah dengar '],[t+'?',1],[' Jadi gini: '+d]],
        (t,d)=>[['Biar kamu nggak bingung, '],[t,1],[' artinya begini: '+d]],
        (t,d)=>[['Yuk kenalan sama '],[t,1],['. '+d]],
        (t,d)=>[['Catat, ya. '],[t,1],[': '+d]],
        (t,d)=>[['Masih asing sama '],[t+'?',1],[' Santai, intinya begini: '+d]]]},
    en:{label:'DID YOU KNOW?',hint:'Tap the term for the A–Z list',more:'More like this',prev:'Previous',shuffle:'Shuffle',next:'Next',quiz:'Quiz For You',ask:'Which term is this?',answer:'The answer is',again:'Next question',leads:['Ever come across this one?','Did you know?','Put simply','In practice'],ex:'Example',search:'Search terms…',any:'All categories',none:'Nothing matches',title:'HIKARI Glossary',count:n=>n+' terms',
      say:[
        (t,d)=>[['Did you know? '+d+' That is called '],[t,1],['.']],
        (t,d)=>[['Ever come across '],[t+'?',1],[' In short: '+d]],
        (t,d)=>[['Put simply, '],[t,1],[' works like this: '+d]],
        (t,d)=>[['In practice, you will meet '],[t,1],[' when it comes to this: '+d]],
        (t,d,c)=>[['In '+c+', '],[t,1],[' means this: '+d]],
        (t,d)=>[['Heard of '],[t+'?',1],[' Here it is: '+d]],
        (t,d)=>[['Say hello to '],[t,1],['. '+d]]]}};
  const lang=()=>S.tipLang==='en'?'en':'id',T=()=>TEXT[lang()];
  const usable=()=>G.items.map((x,i)=>i).filter(i=>lang()==='id'||G.items[i][3]);
  let queue=[],at=0,made='',timer=0,cur=null,anim=null,cardOpen=false;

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
    cur=queue[at];paint();
  }
  const term=i=>G.items[i][1],def=i=>G.items[i][lang()==='en'?3:2],cat=i=>G.cats[G.items[i][0]],example=i=>G.items[i][lang()==='en'?5:4]||'';
  /* text with every match of the given words highlighted, built from text nodes only */
  function lit(into,text,words){
    into.textContent='';
    const esc=w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),list=words.filter(Boolean).map(esc);
    if(!list.length){into.textContent=text;return}
    text.split(new RegExp('('+list.join('|')+')','i')).forEach((p,k)=>{
      if(!p)return;
      if(k%2){const m=document.createElement('mark');m.textContent=p;into.appendChild(m)}else into.appendChild(document.createTextNode(p));
    });
  }
  function sentence(into,i){
    into.textContent='';
    const say=cat(i)==='Fun Fact'?[['Fun fact: '],[term(i),1],['. '+def(i)]]:T().say[i%T().say.length](term(i),def(i),cat(i));
    for(const [text,strong] of say){
      const e=document.createElement(strong?'b':'span');e.textContent=text;into.appendChild(e);
    }
  }
  /* the ticker: hold at the start, crawl at an easy reading pace, then hold at the end */
  const HEAD=3000,TAIL=6000,SPEED=30,SHORT=12000;
  const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  function run_(){
    clearTimeout(timer);if(anim){anim.cancel();anim=null}
    const run=strip.querySelector('.tip-run'),win=run.parentNode;
    run.classList.remove('wrapd');
    if(!win.clientWidth){timer=setTimeout(run_,1000);return}            // hidden for now: wait until it can be seen
    const over=run.scrollWidth-win.clientWidth;
    if(over>4&&!calm()&&run.animate){
      const move=over/SPEED*1000,total=HEAD+move+TAIL,end='translateX('+-over+'px)';
      anim=run.animate([{transform:'translateX(0)',offset:0},{transform:'translateX(0)',offset:HEAD/total},{transform:end,offset:(HEAD+move)/total},{transform:end,offset:1}],{duration:total,fill:'forwards'});
      anim.onfinish=advance;
    }else{if(over>4)run.classList.add('wrapd');timer=setTimeout(advance,over>4?SHORT+5000:SHORT)}
  }
  function advance(){
    clearTimeout(timer);
    if(document.hidden||list.classList.contains('on')||!strip.offsetWidth)timer=setTimeout(advance,2000);
    else step(1);
  }
  /* a new entry rolls in: the old line leaves upwards, the next one rises from below */
  let shown=null,fx=null;
  function write(){
    shown=cur;sentence(strip.querySelector('.tip-run'),cur);run_();
  }
  function paint(){
    if(cur===null)return;
    strip.querySelector('.tip-label').textContent=T().label;
    const win=strip.querySelector('.tip-win');
    if(shown===null||shown===cur||calm()||!win.animate||!strip.offsetWidth){if(!fx)write()}
    else if(!fx){                                          // a roll already under way picks up the newest entry
      clearTimeout(timer);if(anim)anim.onfinish=null;
      fx=win.animate([{transform:'none',opacity:1},{transform:'translateY(-100%)',opacity:0}],{duration:280,easing:'ease-in',fill:'forwards'});
      fx.onfinish=()=>{
        write();fx.cancel();fx=null;
        win.animate([{transform:'translateY(100%)',opacity:0},{transform:'none',opacity:1}],{duration:340,easing:'ease-out'});
      };
    }
    paintCard();paintQuiz();
  }

  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const calmNow=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mixed=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  /* a shuffled queue that starts over when it runs out */
  const deck=(only)=>{let q=[],made='';return ()=>{if(!q.length||made!==lang()){made=lang();q=mixed(usable().filter(only||(()=>true)))}return q.pop()}};
  /* restart a CSS animation */
  const again=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
  /* light and a slight tilt under the pointer, for the dashboard cards */
  function spot(card){
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');
      if(e.pointerType==='mouse'&&!calmNow()&&!card.classList.contains('open')){card.style.setProperty('--rx',((.5-y)*5).toFixed(2)+'deg');card.style.setProperty('--ry',((x-.5)*5).toFixed(2)+'deg')}
    });
    card.addEventListener('pointerleave',()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry')});
  }

  /* ---- "did you know" on Home: its own queue, back, shuffle, next, auto next and "more like this" ---- */
  const cardNext=deck();
  let cardNow=null,past=[],cardList=null,swiped=0,holdTimer=0;
  function show(i,back){
    const card=document.getElementById('tipcard');if(!card||i==null)return;
    if(cardNow!==null&&!back&&cardNow!==i)past=past.concat(cardNow).slice(-20);
    cardNow=i;
    const t=T(),head=card.querySelector('.tc-head');
    card.querySelector('.tc-lead').textContent=t.leads[i%t.leads.length];
    head.querySelector('b').textContent=term(i);
    lit(card.querySelector('.tc-def'),def(i),[term(i)]);
    card.querySelector('.tc-cat').textContent=cat(i);
    again(card.querySelector('.tc-body'),'rise');again(card.querySelector('.tc-bar'),'run');
  }
  const nextTip=()=>show(cardNext());
  const prevTip=()=>{if(past.length)show(past.pop(),true)};
  function paintCard(){
    const card=document.getElementById('tipcard');if(!card)return;
    if(card.dataset.lang===lang())return;              // the card keeps its own pace, apart from the ticker
    const t=T(),first=!card.firstChild;
    card.dataset.lang=lang();past=[];cardNow=null;
    card.innerHTML='<div class="tc-top"><small></small><div class="tc-tools"><button type="button" data-tc="prev">‹</button><button type="button" data-tc="shuffle">⤮</button><button type="button" data-tc="next">›</button></div></div>'
      +'<i class="tc-bar" aria-hidden="true"></i>'
      +'<button type="button" class="tc-head" data-tip="card" aria-expanded="false"><span class="tc-body"><span class="tc-lead"></span><b></b><span class="tc-def"></span><span class="tc-cat"></span></span></button>'
      +'<div class="tc-foot"><button type="button" data-tc="more"></button><span class="tc-hint"></span></div>'
      +'<div class="tc-all"><div></div></div>';
    card.querySelector('small').textContent=t.label;
    card.querySelector('.tc-hint').textContent=t.hint;
    card.querySelector('[data-tc=more]').textContent=t.more;
    for(const k of ['prev','shuffle','next'])card.querySelector('[data-tc='+k+']').setAttribute('aria-label',t[k]);
    cardList=maker(card.querySelector('.tc-all>div'));
    if(first){
      swipe(card.querySelector('.tc-head'));spot(card);
      card.addEventListener('click',e=>{
        const b=e.target.closest('[data-tc]');if(!b)return;
        const k=b.dataset.tc;
        if(k==='next')nextTip();else if(k==='prev')prevTip();else if(k==='shuffle'){past=[];cardNow=null;nextTip()}
        else if(k==='more')openCard(String(G.items[cardNow][0]));
      });
      card.addEventListener('animationend',e=>{if(e.animationName==='tcFill'&&!document.hidden)nextTip()});
      /* a finger on the card stops the clock for a while */
      card.addEventListener('pointerdown',()=>{card.classList.add('hold');clearTimeout(holdTimer)});
      for(const k of ['pointerup','pointercancel'])card.addEventListener(k,()=>{clearTimeout(holdTimer);holdTimer=setTimeout(()=>card.classList.remove('hold'),4000)});
    }
    nextTip();
    if(cardOpen){cardOpen=false;openCard('')}
  }
  function openCard(c){
    const card=document.getElementById('tipcard');if(!card||!cardList)return;
    cardOpen=true;card.classList.add('open');card.querySelector('.tc-head').setAttribute('aria-expanded',true);
    card.style.removeProperty('--rx');card.style.removeProperty('--ry');
    cardList.start(c,cardNow);
    if(c)card.querySelector('.tc-all').scrollIntoView({block:'nearest',behavior:calmNow()?'auto':'smooth'});
  }
  function toggleCard(){
    const card=document.getElementById('tipcard');if(!card)return;
    if(!cardOpen)return openCard('');
    cardOpen=false;card.classList.remove('open');card.querySelector('.tc-head').setAttribute('aria-expanded',false);
    const done=cardList;setTimeout(()=>{if(!cardOpen&&done)done.stop()},360);           // after the closing slide
  }
  function swipe(e_){
    let x=null,y=0;
    e_.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY});
    e_.addEventListener('pointercancel',()=>{x=null;e_.style.transform=''});
    e_.addEventListener('pointermove',e=>{if(x!==null&&!cardOpen&&Math.abs(e.clientX-x)>Math.abs(e.clientY-y))e_.style.transform='translateX('+(e.clientX-x)*.4+'px)'});
    e_.addEventListener('pointerup',e=>{
      if(x===null)return;
      const dx=e.clientX-x,dy=e.clientY-y;x=null;e_.style.transform='';
      if(cardOpen||Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy))return;
      swiped=Date.now();dx<0?nextTip():prevTip();
    });
    e_.addEventListener('keydown',e=>{if(e.key==='ArrowRight')nextTip();else if(e.key==='ArrowLeft')prevTip()});
  }

  /* ---- quick quiz: read the meaning, pick the term ---- */
  const quizNext=deck(i=>cat(i)!=='Fun Fact');
  let q=null;                                          // {answer, picks, chosen}
  function newQuiz(){
    const answer=quizNext(),all=usable().filter(i=>cat(i)!=='Fun Fact'&&term(i)!==term(answer));
    const near=mixed(all.filter(i=>G.items[i][0]===G.items[answer][0]));
    const picks=near.concat(mixed(all.filter(i=>!near.includes(i)))).slice(0,3);
    q={answer,picks:mixed(picks.concat(answer)),chosen:null,lang:lang()};
  }
  let streak=0;
  function burst(x,y){
    if(calmNow())return;
    for(let i=0;i<22;i++){
      const s=el('i','spark');s.style.left=x+'px';s.style.top=y+'px';document.body.appendChild(s);
      if(!s.animate){s.remove();continue}
      const a=Math.random()*6.28,d=40+Math.random()*110;
      s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(0)',opacity:0}],{duration:600+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>s.remove();
    }
  }
  function drawQuiz(box,fresh){
    const t=T(),i=q.answer,body=box.querySelector('.qz-body');
    box.querySelector('h3').textContent=t.quiz;box.querySelector('.qz-ask').textContent=t.ask;box.querySelector('[data-qz=next]').setAttribute('aria-label',t.again);
    body.textContent='';
    /* the meaning must not give the answer away */
    const clue=def(i).split(new RegExp(term(i).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i')).join('▸_');
    const opts=el('div','qz-opts');
    for(const k of q.picks){
      const b=el('button','',term(k));b.type='button';b.dataset.qz=k;
      if(q.chosen!==null){b.disabled=true;if(k===i)b.className='right';else if(k===q.chosen)b.className='wrong'}
      opts.appendChild(b);
    }
    const verdict=el('p','qz-verdict');verdict.setAttribute('role','status');
    if(q.chosen!==null){
      verdict.textContent=(q.chosen===i?'✓ ':'✕ ')+q.line+(q.chosen===i?' ':' '+t.answer+' '+term(i)+'. ');
      const n=el('button','',t.again);n.type='button';n.dataset.qz='next';verdict.appendChild(n);
      const wait=el('i','qz-wait'+(q.chosen===i?'':' slow'));wait.setAttribute('aria-hidden','true');verdict.appendChild(wait);
    }
    body.append(el('p','qz-clue',clue),opts,verdict);
    if(fresh)again(body,'rise');
  }
  function paintQuiz(){
    const box=document.getElementById('quizcard');if(!box)return;
    if(box.firstChild&&q&&q.lang===lang())return;
    const first=!box.firstChild;
    if(first){
      box.innerHTML='<div class="qz-top"><h3></h3><button type="button" data-qz="next">↻</button></div><p class="qz-ask"></p><div class="qz-body"></div>';
      spot(box);
      /* after an answer the next question comes by itself; a finger on the card holds it */
      box.addEventListener('animationend',e=>{if(e.animationName==='qzWait'){newQuiz();drawQuiz(box,true)}});
      box.addEventListener('pointerdown',()=>box.classList.add('hold'));
      for(const k of ['pointerup','pointercancel','pointerleave'])box.addEventListener(k,()=>box.classList.remove('hold'));
      box.addEventListener('click',e=>{
        const b=e.target.closest('[data-qz]');if(!b)return;
        if(b.dataset.qz==='next'){newQuiz();drawQuiz(box,true);return}
        if(q.chosen!==null)return;
        q.chosen=+b.dataset.qz;
        streak=q.chosen===q.answer?streak+1:0;q.line=Cheer.say(q.lang,q.chosen===q.answer,streak);
        const r=b.getBoundingClientRect();
        drawQuiz(box);
        if(q.chosen===q.answer)burst(r.left+r.width/2,r.top+r.height/2);
      });
    }
    if(!q||q.lang!==lang())newQuiz();
    drawQuiz(box,true);
  }

  /* ---- every term from A to Z, with a search box, a category picker and a letter bar; used by the card and the full page ---- */
  const key=i=>term(i).replace(/^[^\p{L}\p{N}]+/u,'');
  const letter=i=>{const c=key(i).normalize('NFD').charAt(0).toUpperCase();return c>='A'&&c<='Z'?c:'#'};
  const order=new Intl.Collator('en',{sensitivity:'base',numeric:true});
  /* the label of an example says what kind of note it is, and never stacks a second label on one it already has */
  const OWN=/^(Tips?|Caranya|Kasus):\s*/,                                    // written with its own label
        LEAD=/^(Biasanya|Sering dipakai|Dipakai|Cocok (buat|untuk|setelah)|Berguna|Gimana kalau|Contohnya|Caranya|Wajib|Juga|Usually|Often|Handy|Useful|Fine)\b/,  // opens by saying what it is
        ADVICE=/^(Pakai|Coba|Cek|Jangan|Cocokkan|Kurangi|Rapikan|Jaga|Siapkan|Tunggu|Never|Check|Revoke)\b/;        // plain advice
  function exampleParts(text){
    const own=text.match(OWN),up=s=>s.charAt(0).toUpperCase()+s.slice(1);
    if(own)return [own[1]+': ',up(text.slice(own[0].length))];
    const lead=text.match(LEAD);
    if(lead)return [lead[0],text.slice(lead[0].length)];
    if(ADVICE.test(text))return [(lang()==='id'?'Tips':'Tip')+': ',text];
    return [T().ex+': ',text];
  }
  function maker(into){
    into.innerHTML='<div class="gls-find"><input type="search" autocomplete="off"><select aria-label="Category"></select></div><div class="gls-az"></div><p class="gls-count"></p><dl></dl>';
    const q=into.querySelector('input'),pick=into.querySelector('select'),az=into.querySelector('.gls-az'),dl=into.querySelector('dl');
    /* only a slice of the list is in the page (found[from..to]); more is added as the reader scrolls.
       All 1,100+ entries at once made every frame of the Home screen slow. */
    const CHUNK=40;
    let found=[],from=0,to=0,s='',mine=null;
    const first=l=>found.findIndex(i=>letter(i)===l);
    function entries(a,b){
      const all=document.createDocumentFragment();
      for(let k=a;k<b;k++){
        const i=found[k],l=letter(i);
        if(k===a||letter(found[k-1])!==l){const h=document.createElement('h3');h.className='az';h.textContent=l;h.dataset.l=l;all.appendChild(h)}
        const dt=document.createElement('dt'),dd=document.createElement('dd'),tag=document.createElement('small');
        const name=document.createElement('button');name.type='button';name.className='gls-term';name.dataset.know=term(i);name.textContent=term(i);
        tag.textContent=cat(i);dt.append(name,tag);lit(dd,def(i),[s]);
        if(i===mine)dt.className='now';
        all.append(dt,dd);
        if(example(i)){
          const ex=document.createElement('dd'),head_=document.createElement('b'),text=document.createElement('span');
          const [head,rest]=exampleParts(example(i));
          ex.className='ex';head_.textContent=head;lit(text,rest,[s]);ex.append(head_,text);all.appendChild(ex);
        }
      }
      return all;
    }
    function render(at){
      from=Math.max(0,at);to=Math.min(found.length,from+CHUNK);
      dl.textContent='';dl.appendChild(entries(from,to));dl.scrollTop=0;
    }
    function down(){
      if(to>=found.length)return;
      const a=to,part=entries(a,to=Math.min(found.length,to+CHUNK));
      if(a>from&&letter(found[a-1])===letter(found[a]))part.firstChild.remove();      // same letter goes on
      dl.appendChild(part);
    }
    function up(){
      if(from<=0)return;
      const b=from,part=entries(from=Math.max(0,from-CHUNK),b),before=dl.scrollHeight,at=dl.scrollTop;
      if(letter(found[b-1])===letter(found[b]))dl.firstChild.remove();
      dl.insertBefore(part,dl.firstChild);
      dl.scrollTop=at+dl.scrollHeight-before;
    }
    dl.addEventListener('scroll',()=>{
      if(!dl.clientHeight)return;
      if(dl.scrollTop+dl.clientHeight>dl.scrollHeight-500)down();
      else if(dl.scrollTop<160)up();
    },{passive:true});
    function fill(){
      s=q.value.trim().toLowerCase();
      const c=pick.value;
      found=usable().filter(i=>(c===''||G.items[i][0]===+c)&&(!s||(term(i)+' '+def(i)+' '+example(i)).toLowerCase().includes(s)));
      found.sort((a,b)=>(letter(a)==='#'?0:1)-(letter(b)==='#'?0:1)||order.compare(key(a),key(b)));
      into.querySelector('.gls-count').textContent=found.length?T().count(found.length):T().none;
      az.textContent='';
      for(const l of new Set(found.map(letter))){const b=document.createElement('button');b.type='button';b.textContent=l;b.dataset.l=l;az.appendChild(b)}
      render(0);
    }
    az.addEventListener('click',e=>{
      const l=e.target.dataset.l;if(l)render(first(l));
    });
    q.addEventListener('input',()=>{if(q.value)pick.value='';fill()});
    q.addEventListener('keydown',e=>e.stopPropagation());
    pick.addEventListener('change',fill);
    return {start(c,at){
      q.placeholder=T().search;q.value='';
      pick.innerHTML='';pick.add(new Option(T().any,''));
      G.cats.map((c,i)=>[c,i]).filter(([,i])=>usable().some(k=>G.items[k][0]===i)).sort((a,b)=>order.compare(a[0],b[0])).forEach(([c,i])=>pick.add(new Option(c,i)));
      if(c)pick.value=c;
      mine=at==null?cur:at;fill();
      const k=found.indexOf(mine);
      if(k>0){
        render(k);
        const now=dl.querySelector('.now'),h=dl.querySelector('h3.az');
        if(now&&h)dl.scrollTop=now.offsetTop-h.offsetHeight;
      }
    },
    /* throw the entries away while the list is not on screen */
    stop(){dl.textContent='';found=[];from=to=0}};
  }

  /* ---- the ticker ---- */
  const strip=document.createElement('button');
  strip.type='button';strip.id='tip';strip.dataset.tip='list';
  strip.innerHTML='<span class="tip-label"></span><span class="tip-win"><span class="tip-run"></span></span>';
  document.getElementById('top').appendChild(strip);

  /* ---- the full page, opened from the ticker ---- */
  const list=document.createElement('div');
  list.id='gls';list.setAttribute('role','dialog');list.setAttribute('aria-label','Glossary');
  list.innerHTML='<div class="gls-head"><h2></h2><button type="button" class="gls-learn" data-know="open">Learn</button><button type="button" data-tip="close" aria-label="Close">✕</button></div><div class="gls-body"></div>';
  document.body.appendChild(list);
  const page=maker(list.querySelector('.gls-body'));
  function open(){list.querySelector('h2').textContent=T().title;list.classList.add('on');page.start()}
  function close(){if(!list.classList.contains('on'))return false;list.classList.remove('on');page.stop();return true}
  list.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-tip]');if(!b)return;
    const k=b.dataset.tip;
    if(k==='list')open();else if(k==='close')close();else if(k==='card'&&Date.now()-swiped>350)toggleCard();
  });
  let wide=innerWidth;
  addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;if(cur!==null&&!strip.hidden)run_()}});
  /* settings changed, or Home was drawn again */
  function apply(){
    const on=S.tips!==false,was=!strip.hidden;
    strip.hidden=!on;
    if(cur===null||made!==lang())step(0);else paint();
    if(was!==on)setHH();
  }
  return {apply,paint,close};
})();
