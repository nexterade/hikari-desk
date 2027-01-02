/* Editor tools: brackets that know about strings and comments, a fold view, a side by side diff
   and recovery of changes that were never saved. Loaded after index.html's script, whose names it uses. */
'use strict';
window.HvTools=(()=>{
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  const btn=(text,fn,cls)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
  const langOf=d=>hlLang(d)||'';

  /* ---- brackets ---- */
  const OPEN='([{',CLOSE=')]}';
  /* which comment and string rules a language has; prose has none, so an apostrophe never opens a string */
  function rules(lang){
    if(!lang||/^(md|markdown|plaintext)$/.test(lang))return null;
    return {hash:/python|bash|yaml|ini|properties|ruby|perl|makefile|dockerfile|^r$/.test(lang),
      slash:/javascript|typescript|java|^c|cpp|csharp|go|rust|kotlin|swift|php|scss|less|dart/.test(lang),
      block:/javascript|typescript|java|^c|cpp|csharp|go|rust|kotlin|swift|php|css|scss|less|dart|sql/.test(lang),
      quote:!/^(xml|html)$/.test(lang)};
  }
  /* every bracket outside strings and comments: pair.get(position) = partner, loose = the ones without one */
  function scan(t,lang){
    const r=rules(lang),pair=new Map(),loose=new Set(),stack=[];
    for(let i=0;i<t.length;i++){
      const c=t[i];
      if(r){
        if(r.block&&c==='/'&&t[i+1]==='*'){const e=t.indexOf('*/',i+2);i=e<0?t.length:e+1;continue}
        if((r.slash&&c==='/'&&t[i+1]==='/')||(r.hash&&c==='#'&&(!i||/\s/.test(t[i-1])))){const e=t.indexOf('\n',i);i=e<0?t.length:e;continue}
        if(r.quote&&(c==='"'||c==="'"||c==='`')){
          let k=i+1;for(;k<t.length&&t[k]!==c;k++){if(t[k]==='\\')k++;else if(t[k]==='\n'&&c!=='`')break}
          i=k;continue;
        }
      }
      if(OPEN.includes(c))stack.push(i);
      else if(CLOSE.includes(c)){
        const k=stack[stack.length-1];
        if(k!==undefined&&OPEN.indexOf(t[k])===CLOSE.indexOf(c)){stack.pop();pair.set(k,i);pair.set(i,k)}else loose.add(i);
      }
    }
    for(const k of stack)loose.add(k);
    return {pair,loose};
  }
  let memo=null;
  function scanned(){
    const t=$('#edta').value,lang=langOf(byId(ed.id));
    if(!memo||memo.t!==t||memo.lang!==lang)memo={t,lang,...scan(t,lang)};
    return memo;
  }
  /* the pair next to the cursor, or else the closest one around it */
  function bracketAt(){
    const ta=$('#edta'),c=ta.selectionStart,m=scanned();
    for(const k of [c-1,c]){if(m.pair.has(k))return {a:Math.min(k,m.pair.get(k)),b:Math.max(k,m.pair.get(k)),near:true,at:k};if(m.loose.has(k))return {loose:k}}
    let best=null;
    for(const [a,b] of m.pair)if(a<b&&a<c&&b>=c&&(!best||a>best.a))best={a,b,near:false};
    return best;
  }
  function matchJump(){
    if(!ed)return;
    const h=bracketAt(),ta=$('#edta');
    if(!h||h.loose!==undefined)return toast(h?'This bracket has no partner':'No bracket around the cursor');
    const to=h.near&&h.at===h.b?h.a+1:h.b;
    ta.focus();ta.setSelectionRange(to,to);revealCaret();bracketPaint();
  }
  function selectInside(){
    if(!ed)return;
    const h=bracketAt(),ta=$('#edta');
    if(!h||h.loose!==undefined)return toast('No bracket pair around the cursor');
    ta.focus();ta.setSelectionRange(h.a+1,h.b);revealCaret();
  }

  /* ---- one full screen panel for the fold view and the diff ---- */
  let back=null;
  const panel=el('div');panel.id='edx';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
  panel.innerHTML='<div class="edx-head"><h2></h2><div class="edx-tools"></div><button type="button" class="edx-x" aria-label="Close">✕</button></div><div class="edx-body"></div>';
  document.body.appendChild(panel);
  const head=panel.querySelector('h2'),tools=panel.querySelector('.edx-tools'),body=panel.querySelector('.edx-body');
  function open(title){
    back=document.activeElement;if(back&&back.blur)back.blur();
    head.textContent=title;tools.textContent='';body.textContent='';panel.classList.add('on');
    panel.querySelector('.edx-x').focus({preventScroll:true});
  }
  function close(){
    if(!panel.classList.contains('on'))return false;
    panel.classList.remove('on');body.textContent='';
    if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true});
    return true;
  }
  panel.querySelector('.edx-x').addEventListener('click',close);
  panel.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()});

  /* ---- fold view ---- */
  /* ranges as first line -> last hidden line: Markdown headings and fences, bracket pairs, else indentation */
  function folds(text,lang){
    const lines=text.split('\n'),out=new Map(),add=(a,b)=>{if(b>a&&!(out.get(a)>=b))out.set(a,b)};
    if(/^(md|markdown)$/.test(lang)){
      const open=[];let fence=-1;
      lines.forEach((l,i)=>{
        if(/^\s*(```|~~~)/.test(l)){if(fence<0)fence=i;else{add(fence,i);fence=-1}return}
        const h=fence<0&&l.match(/^(#{1,6})\s/);if(!h)return;
        while(open.length&&open[open.length-1][0]>=h[1].length)add(open.pop()[1],i-1);
        open.push([h[1].length,i]);
      });
      for(const [,i] of open)add(i,lines.length-1);
      return out;
    }
    const starts=[0];for(let i=0;i<text.length;i++)if(text[i]==='\n')starts.push(i+1);
    const lineOf=p=>{let a=0,b=starts.length-1;while(a<b){const m=a+b+1>>1;if(starts[m]<=p)a=m;else b=m-1}return a};
    if(!/python|yaml/.test(lang))for(const [a,b] of scan(text,lang).pair)if(a<b)add(lineOf(a),lineOf(b)-1);      // the closing line stays visible
    const depth=lines.map(l=>l.trim()?l.match(/^\s*/)[0].replace(/\t/g,'    ').length:-1);
    for(let i=0;i<lines.length;i++){
      if(depth[i]<0||out.has(i))continue;
      let last=i;
      for(let k=i+1;k<lines.length;k++){if(depth[k]<0)continue;if(depth[k]<=depth[i])break;last=k}
      add(i,last);
    }
    return out;
  }
  const FOLD_MAX=6000;
  function foldView(){
    const editing=!!ed,d=byId(editing?ed.id:active);if(!d)return;
    const text=(editing?$('#edta').value:d.text||'').replace(/\r\n?/g,'\n');
    const all=text.split('\n'),lines=all.slice(0,FOLD_MAX),map=folds(lines.join('\n'),langOf(d)),shut=new Set(),rows=[];
    open('Fold view · '+d.name.split('/').pop());
    const list=el('div','fv');
    const paint=()=>{
      let until=-1;
      rows.forEach((row,i)=>{
        row.hidden=i<=until;
        const end=map.get(i);
        if(end===undefined)return;
        const closed=shut.has(i);
        row.classList.toggle('shut',closed);
        const t=row.firstChild;t.textContent=closed?'▸':'▾';t.setAttribute('aria-expanded',!closed);
        row.lastChild.dataset.more=closed?(end-i)+' lines':'';
        if(closed&&i>until)until=end;
      });
    };
    lines.forEach((l,i)=>{
      const row=el('div','fv-row');
      let toggle;
      if(map.has(i)){toggle=btn('▾',()=>{shut.has(i)?shut.delete(i):shut.add(i);paint()},'fv-t');toggle.setAttribute('aria-label','Fold line '+(i+1))}
      else toggle=el('span','fv-t');
      const code=el(editing?'button':'span','fv-c',l||' ');
      if(editing){code.type='button';code.addEventListener('click',()=>{close();gotoLine(i+1)})}
      row.append(toggle,el('i','',i+1),code);list.appendChild(row);rows.push(row);
    });
    /* fold all keeps the outline: the outer levels stay readable, their contents close */
    tools.append(btn('Fold all',()=>{for(const i of map.keys())shut.add(i);paint()}),btn('Unfold all',()=>{shut.clear();paint()}));
    body.append(el('p','edx-note',!map.size?'Nothing to fold in this file.':editing?'Tap a line to edit it there.':'Read only view of this file.'),list);
    if(all.length>FOLD_MAX)body.append(el('p','edx-note','Only the first '+FOLD_MAX.toLocaleString('en-US')+' lines are shown.'));
    paint();
  }

  /* ---- side by side diff ---- */
  /* a removed run and the added run after it are shown next to each other */
  function pairUp(d){
    const rows=[];let i=0;
    while(i<d.length){
      if(d[i][0]===' '){rows.push([d[i],d[i]]);i++;continue}
      const del=[],add=[];
      while(i<d.length&&d[i][0]!==' '){(d[i][0]==='-'?del:add).push(d[i]);i++}
      for(let k=0;k<Math.max(del.length,add.length);k++)rows.push([del[k]||null,add[k]||null]);
    }
    return rows;
  }
  /* the part of a changed line that differs, found from both ends */
  function marked(into,text,other){
    if(other===null){into.textContent=text;return}
    let s=0;while(s<text.length&&s<other.length&&text[s]===other[s])s++;
    let e=0;while(e<text.length-s&&e<other.length-s&&text[text.length-1-e]===other[other.length-1-e])e++;
    const mid=text.slice(s,text.length-e);
    into.append(text.slice(0,s));if(mid)into.append(el('mark','',mid));into.append(text.slice(text.length-e));
  }
  let split=true;
  function diffView(before,after,names){
    const a=before.replace(/\r\n?/g,'\n').split('\n'),b=after.replace(/\r\n?/g,'\n').split('\n');
    if(before.replace(/\r\n?/g,'\n')===after.replace(/\r\n?/g,'\n'))return toast('Both versions are the same');
    const d=diffLines(a,b);if(!d)return toast('Too many changes to compare');
    /* line numbers of the old side: diffLines only numbers the new one */
    let s=0;while(s<a.length&&s<b.length&&a[s]===b[s])s++;
    let n=Math.max(0,s-3);const old=new Map();
    for(const x of d)if(x[0]!=='+')old.set(x,++n);
    open('Compare · '+names[0]+' → '+names[1]);
    const added=d.filter(x=>x[0]==='+').length,removed=d.filter(x=>x[0]==='-').length;
    let at=-1,marks=[];
    const go=step=>{if(!marks.length)return;at=(at+step+marks.length)%marks.length;marks[at].scrollIntoView({block:'center',behavior:smooth()})};
    const cell=(x,side,other)=>{
      const c=el('div','df-c'+(x&&x[0]!==' '?(side?' add':' del'):x?'':' none'));
      c.append(el('i','',x?(side?x[2]:old.get(x)):''));
      const t=el('span');if(x)marked(t,x[1],x[0]!==' '&&other?other[1]:null);c.append(t);return c;
    };
    const draw=()=>{
      body.textContent='';marks=[];at=-1;
      const sum=el('p','edx-note');sum.append(el('b','plus','+'+added),' ',el('b','minus','−'+removed),' lines');
      const grid=el('div','df'+(split?' split':''));
      if(split){grid.append(el('div','df-h',names[0]),el('div','df-h',names[1]))}
      const rows=pairUp(d);let was=false;
      for(const [l,r] of rows){
        const changed=!l||!r||l[0]!==' ';
        let first;
        if(split){first=cell(l,0,r);grid.append(first,cell(r,1,l))}
        else if(!changed){first=cell(r,1,null);grid.append(first)}
        else{if(l){first=cell(l,0,r);grid.append(first)}if(r){const c=cell(r,1,l);grid.append(c);first=first||c}}
        if(changed&&!was)marks.push(first);
        was=changed;
      }
      body.append(sum,grid);
    };
    const view=btn(split?'Unified':'Side by side',()=>{split=!split;view.textContent=split?'Unified':'Side by side';draw()});
    const prev=btn('↑',()=>go(-1)),next=btn('↓',()=>go(1));
    prev.setAttribute('aria-label','Previous change');next.setAttribute('aria-label','Next change');
    tools.append(view,prev,next);
    draw();
  }
  function compareSaved(){if(ed)diffView(ed.orig,$('#edta').value,['saved','editing'])}
  /* two open tabs */
  function compareTabs(id,other){
    const a=byId(id),b=byId(other);if(!a||!b)return;
    const text=x=>ed&&ed.id===x.id?$('#edta').value:EDS[x.id]?EDS[x.id].v:x.text||'';
    diffView(text(a),text(b),[a.name.split('/').pop(),b.name.split('/').pop()]);
  }

  /* ---- recovery: drafts that survived a crash, a closed app or a flat battery ---- */
  function lost(){
    const out=[];
    let times={};try{times=JSON.parse(localStorage.getItem('hv-drafts'))||{}}catch(e){}
    for(const d of hist){
      let v=null;try{v=localStorage.getItem(draftKey(d.id))}catch(e){}
      if(v===null)continue;
      if(v===(d.text||'').replace(/\r\n?/g,'\n')){dropDraft(d.id);continue}
      out.push({d,v,t:times[d.id]||0});
    }
    return out.sort((a,b)=>b.t-a.t);
  }
  function recover(){
    const list=lost();if(!list.length)return;
    popup('Unsaved changes found',box=>{
      box.appendChild(el('p','edx-note','These files were edited but never saved. Nothing is changed until you choose.'));
      const col=el('div','rcv');
      for(const {d,v,t} of list){
        const row=el('div','rcv-row'),info=el('div','');
        info.append(el('b','',d.name.split('/').pop()),el('small','',(t?fromNow(t):'earlier')+(t&&d.time>t?' · the file changed afterwards':'')));
        const done=()=>{row.remove();if(!col.children.length)$('#md').classList.remove('on')};
        row.append(info,
          btn('Restore',async()=>{$('#md').classList.remove('on');window.hvRestore=d.id;try{await openDoc(d.id);if(active===d.id&&!ed)startEdit()}finally{window.hvRestore=null}},'go'),
          btn('Compare',()=>{$('#md').classList.remove('on');diffView(d.text||'',v,['saved','recovered'])}),
          btn('Discard',()=>{if(confirm('Discard the unsaved changes of '+d.name.split('/').pop()+'?')){dropDraft(d.id);done()}}));
        col.appendChild(row);
      }
      const later=el('div','row');later.appendChild(btn('Later',()=>$('#md').classList.remove('on')));
      box.append(col,later);
    });
  }
  const wait=setInterval(()=>{if(booted){clearInterval(wait);if(!ed)recover()}},300);

  return {scan,folds,bracketAt,matchJump,selectInside,foldView,diffView,compareSaved,compareTabs,recover,close};
})();
