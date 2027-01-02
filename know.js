/* Knowledge Center: browse the glossary by topic, follow related terms, study with cards and quizzes,
   keep progress and collections, and move them in or out as JSON or Markdown. Everything stays on this device. */
window.Know=(()=>{
  const G=window.GLOSSARY,KEY='hv-learn';
  const FACT='Fun Fact';
  /* topic -> categories (the categories are the subtopics) */
  const GROUPS=[
    ['design',['Visual Style & Design','Color Theory & Palette','Typography & Text Design','Layout, Grid & Spacing','Graphic Design & Image Editing']],
    ['web',['HTML','CSS','JavaScript','UI Components','UI/UX Principles & Interaction','Web Design & Development','Web Tools & Libraries','Accessibility & Performance','Extra Web Visual Patterns']],
    ['motion',['UI & Web Animation','Motion Graphics & Text Animation','Animation Principles & Timing','Background & Ambient Animation','Transition & Scene Effects','Visual & Digital Effects']],
    ['photo',['Photography','Photography Lighting Setups','Photography Genres & Shot Language','Photography & Camera Motion Effects','Film Making & Cinematography']],
    ['game',['Game Design & Development','Game Animation & Real-Time Effects','3D, VFX & Compositing','Lighting & Rendering','Sound Design & Audio']],
    ['code',['Web & Network','Data & Storage','Security & Privacy','Code & Engineering','Release & Testing','AI']],
    ['device',['Linux & Terminal','Git & GitHub','Android & APK','HIKARI Corner']],
    ['work',['Production Workflow & Project Terms','Product & Workflow','Internet & Culture',FACT]]];
  const BUILTIN=[
    ['web-start',['Learning web: first steps','Belajar web: langkah awal'],['HTML','HTML Tag','Element','Attribute','CSS','Selector','Box Model','Flexbox','CSS Grid','Media Query','JavaScript','Variable','Function','Event','DOM','DevTools']],
    ['web-check',['Website checklist','Checklist website'],['Navbar','Hero Section','Main Content','Footer','Card','Modal','Dropdown','Tabs','Tooltip','Toast','Visual Hierarchy','Design Token','Hover Effect','Loading Animation','Mobile-First Design','Keyboard Navigation','Lazy Loading','Reduced Motion','SEO']],
    ['web-basics',['Web design starter','Bekal desain web'],['Navbar','Hero Section','Card','Modal','Visual Hierarchy','Whitespace','Responsive Design','Breakpoint','Accent Color','Microinteraction']],
    ['photo-basics',['Photography basics','Dasar fotografi'],['Aperture','Shutter Speed','ISO','Exposure Triangle','Focal Length','Composition','Golden Hour','Bokeh','White Balance','RAW']],
    ['ship',['Before you release','Sebelum rilis'],['Semantic Versioning','Changelog','Release Candidate','QA','Regression Testing','SHA-256','Tag','Version Code','Signing Key','GitHub Actions']],
    ['phone',['Tinkering on a phone','Ngoprek di HP'],['Termux','Shell','chmod','Package Manager','Localhost','Port','Root','Bootloader','Logcat','Backup']],
    ['safe',['Staying safe','Jaga keamanan'],['Token','Secret Data','Keystore','TOTP','TLS','CORS','Permission','.gitignore','Environment Variable','Fail-Closed']]];

  const TEXT={
    id:{title:'Knowledge Center',sub:'Belajar istilah, simpan progres, bikin koleksi',open:'Buka',close:'Tutup',back:'Kembali',
      learned:(a,b)=>a+' dari '+b+' istilah sudah paham',cards:'Kartu belajar',quiz:'Mode latihan',practice:'Mulai latihan',practiceSub:'10 soal, langsung jalan',topic:'Pilih topik',explore:'Jelajahi',stats:'Statistik',random:'Temukan acak',cols:'Koleksi',data:'Impor / ekspor',topics:'Topik',
      search:'Cari istilah…',none:'Tidak ada yang cocok.',count:n=>n+' istilah',all:'Semua istilah',fresh:'Yang belum paham',source:'Ambil dari',start:'Mulai',
      flip:'Ketuk kartu untuk melihat artinya',front:'Istilah ini artinya apa?',yes:'Paham',no:'Belum',done:'Selesai!',cardsDone:(a,b)=>'Kamu paham '+a+' dari '+b+' kartu.',again:'Ulangi lagi',home:'Ke beranda',
      ask:'Istilah apakah ini?',answer:'Jawabannya',next:'Lanjut',score:(a,b)=>'Skor kamu '+a+' dari '+b+'.',
      streak:n=>n+' hari beruntun',today:(a,b)=>'Target harian '+a+'/'+b+' XP',goalDone:'Target harian tercapai!',combo:n=>n+' beruntun!',hold:'Tahan layar untuk jeda',
      grade:['Pelan-pelan, pasti bisa','Lumayan, gas lagi','Mantap!','Sempurna!'],sScore:'Skor',sAcc:'Akurasi',sTime:'Waktu',sCombo:'Combo terbaik',sXp:'XP',sAvg:'per soal',
      review:'Perlu diulang',clean:'Tidak ada yang salah. Bersih!',last:'7 latihan terakhir',total:'Sepanjang waktu',sess:'Latihan',answered:'Soal dijawab',noStats:'Belum ada latihan. Mulai satu dulu.',
      auto:'Latihan baru mulai dalam',stopped:'Hitung mundur dihentikan.',now:'Mulai sekarang',wait:'Nanti dulu',wrongOnly:'Ulangi yang salah',sec:'dtk',min:'mnt',best:(a,b)=>'Skor terbaik: '+a+'/'+b,few:'Pilihan ini belum punya cukup istilah.',
      related:'Istilah terkait',example:'Contoh pakai',mark:'Tandai sudah paham',marked:'Sudah paham ✓',save:'Simpan ke koleksi',newcol:'Koleksi baru…',another:'Acak lagi',in:'Ada di koleksi',
      ready:'Bawaan',mine:'Punyamu',create:'Buat koleksi',name:'Nama koleksi:',empty:'Belum ada istilah. Buka sebuah istilah lalu pilih "Simpan ke koleksi".',noneMine:'Belum ada koleksi buatanmu.',del:'Hapus koleksi',delAsk:n=>'Hapus koleksi "'+n+'"? Istilahnya tetap ada di glosarium.',remove:'Keluarkan',added:n=>'Disimpan ke '+n,exists:'Sudah ada di koleksi itu.',
      exp:'Ekspor',imp:'Impor',expHint:'Isinya progres belajar, statistik latihan, dan koleksi buatanmu.',json:'Ekspor JSON',md:'Ekspor Markdown',copy:'Salin Markdown',pick:'Pilih file .json atau .md',saved:n=>'Tersimpan: '+n,copied:'Markdown disalin',fail:'Gagal: ',
      got:(k,c,s)=>'Impor selesai: '+k+' progres baru, '+c+' istilah masuk koleksi'+(s?', '+s+' tidak dikenal':'')+'.',bad:'File tidak dikenali.',big:'File terlalu besar (maksimal 2 MB).',reset:'Hapus progres belajar',resetAsk:'Hapus semua progres belajar dan statistik latihan? Koleksi tidak ikut terhapus.',local:'Progres disimpan di aplikasi ini saja. Ekspor JSON sebagai cadangan.',learnedHead:'Sudah paham'},
    en:{title:'Knowledge Center',sub:'Learn terms, keep progress, build collections',open:'Open',close:'Close',back:'Back',
      learned:(a,b)=>a+' of '+b+' terms learned',cards:'Learning cards',quiz:'Quiz mode',practice:'Start practice',practiceSub:'10 questions, right away',topic:'Pick a topic',explore:'Explore',stats:'Statistics',random:'Random discovery',cols:'Collections',data:'Import / export',topics:'Topics',
      search:'Search terms…',none:'Nothing matches.',count:n=>n+' terms',all:'All terms',fresh:'Not learned yet',source:'Take from',start:'Start',
      flip:'Tap the card to see the meaning',front:'What does this term mean?',yes:'Got it',no:'Not yet',done:'Done!',cardsDone:(a,b)=>'You got '+a+' of '+b+' cards.',again:'Go again',home:'Back to start',
      ask:'Which term is this?',answer:'The answer is',next:'Next',score:(a,b)=>'You scored '+a+' of '+b+'.',
      streak:n=>n+'-day streak',today:(a,b)=>'Daily goal '+a+'/'+b+' XP',goalDone:'Daily goal reached!',combo:n=>n+' in a row!',hold:'Press and hold to pause',
      grade:['Slow and steady','Not bad, go again','Great!','Perfect!'],sScore:'Score',sAcc:'Accuracy',sTime:'Time',sCombo:'Best combo',sXp:'XP',sAvg:'per question',
      review:'To review',clean:'No mistakes. Clean sweep!',last:'Last 7 sessions',total:'All time',sess:'Sessions',answered:'Questions answered',noStats:'No practice yet. Start one.',
      auto:'A new session starts in',stopped:'Countdown stopped.',now:'Start now',wait:'Not yet',wrongOnly:'Redo the mistakes',sec:'s',min:'min',best:(a,b)=>'Best score: '+a+'/'+b,few:'There are not enough terms here yet.',
      related:'Related terms',example:'In use',mark:'Mark as learned',marked:'Learned ✓',save:'Save to a collection',newcol:'New collection…',another:'Another one',in:'In collections',
      ready:'Built in',mine:'Yours',create:'New collection',name:'Collection name:',empty:'No terms yet. Open a term and choose "Save to a collection".',noneMine:'You have no collections yet.',del:'Delete collection',delAsk:n=>'Delete the collection "'+n+'"? The terms stay in the glossary.',remove:'Remove',added:n=>'Saved to '+n,exists:'Already in that collection.',
      exp:'Export',imp:'Import',expHint:'Holds your learning progress, practice statistics and your own collections.',json:'Export JSON',md:'Export Markdown',copy:'Copy Markdown',pick:'Choose a .json or .md file',saved:n=>'Saved: '+n,copied:'Markdown copied',fail:'Failed: ',
      got:(k,c,s)=>'Imported: '+k+' newly learned, '+c+' terms added to collections'+(s?', '+s+' unknown':'')+'.',bad:'File not recognised.',big:'File is too large (2 MB at most).',reset:'Reset learning progress',resetAsk:'Reset all learning progress and practice statistics? Collections are kept.',local:'Progress stays in this app only. Export JSON to keep a backup.',learnedHead:'Learned'}};
  const NAMES={design:['Design & Layout','Desain & Tata Letak'],web:['Web & Interface','Web & Antarmuka'],motion:['Motion & Effects','Gerak & Efek'],photo:['Photo & Film','Foto & Film'],game:['Game, 3D & Audio','Game, 3D & Audio'],code:['Code, Data & Security','Kode, Data & Keamanan'],device:['Linux, Git & Android','Linux, Git & Android'],work:['Work & Culture','Kerja & Budaya']};

  const lang=()=>S.tipLang==='en'?'en':'id',T=()=>TEXT[lang()];
  const term=i=>G.items[i][1],def=i=>G.items[i][lang()==='en'?3:2],cat=i=>G.cats[G.items[i][0]],ex=i=>G.items[i][lang()==='en'?5:4]||'';
  const usable=()=>G.items.map((x,i)=>i).filter(i=>def(i));
  const byName=new Map(G.items.map((x,i)=>[x[1].toLowerCase(),i]));
  const find=name=>{const i=byName.get(String(name).trim().toLowerCase());return i===undefined?-1:i};
  const order=new Intl.Collator('en',{sensitivity:'base',numeric:true});
  const sorted=a=>a.slice().sort((x,y)=>order.compare(term(x),term(y)));
  const mixed=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  const gname=k=>NAMES[k][lang()==='en'?0:1];

  /* ---- what is kept on this device ---- */
  let mem=null;
  const GOAL=50;
  const num=(x,max)=>Math.max(0,Math.min(max,Math.floor(Number(x))||0));
  const cleanHist=a=>(Array.isArray(a)?a:[]).filter(h=>h&&num(h.n,10)>0&&num(h.t,1e14)>0)
    .map(h=>({t:num(h.t,1e14),n:num(h.n,10),score:num(h.score,num(h.n,10)),sec:num(h.sec,36000),combo:num(h.combo,10)})).sort((a,b)=>a.t-b.t).slice(-50);
  const cleanDays=o=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).filter(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&num(v,1e6)>0).map(([k,v])=>[k,num(v,1e6)]).sort().slice(-400));
  const clean=list=>[...new Set((Array.isArray(list)?list:[]).map(n=>find(n)).filter(i=>i>=0).map(term))];
  function load(){
    if(mem)return mem;
    let j={};try{j=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
    mem={known:new Set(clean(j.known)),seen:new Set(clean(j.seen)),best:num(j.best,10),xp:num(j.xp,1e9),days:cleanDays(j.days),hist:cleanHist(j.hist),
      cols:(Array.isArray(j.cols)?j.cols:[]).filter(c=>c&&typeof c.name==='string').map(c=>({name:c.name.slice(0,60),terms:clean(c.terms)}))};
    return mem;
  }
  const plain=()=>({known:[...load().known],seen:[...load().seen],best:load().best,xp:load().xp,days:load().days,hist:load().hist,cols:load().cols});
  function store(){try{localStorage.setItem(KEY,JSON.stringify(plain()))}catch(e){}paint()}
  const isKnown=i=>load().known.has(term(i));
  function setKnown(i,on){const m=load();on?m.known.add(term(i)):m.known.delete(term(i));store()}

  /* ---- related terms: a shared subtopic, shared words, and one naming the other ---- */
  const STOP=new Set('yang untuk dengan dari pada atau dan saat bisa buat lebih tanpa agar supaya seperti sebuah satu jadi juga tidak the and for with that from into when than your you are its one not'.split(' '));
  const words=s=>new Set(String(s).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>2&&!STOP.has(w)));
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const names=(text,t)=>t.length>2&&new RegExp('(^|[^\\p{L}\\p{N}])'+esc(t)+'($|[^\\p{L}\\p{N}])','iu').test(text);
  function related(i){
    const a=words(term(i)),d=words(def(i)),out=[],topic=k=>GROUPS.findIndex(g=>g[1].includes(cat(k))),here=topic(i);
    for(const k of usable()){
      if(k===i||cat(k)===FACT)continue;
      let n=G.items[k][0]===G.items[i][0]?2:0;
      if(topic(k)===here){             // shared words only count inside one topic: "Pull" in Git is not "Pull" in film
        for(const w of words(term(k)))if(a.has(w))n+=4;
        for(const w of words(def(k)))if(d.has(w))n+=1;
      }
      if(names(def(i),term(k))||names(def(k),term(i)))n+=5;
      if(n>=2)out.push([n,k]);                 // neighbours in the same subtopic fill the list
    }
    return out.sort((x,y)=>y[0]-x[0]||Math.abs(x[1]-i)-Math.abs(y[1]-i)).slice(0,6).map(x=>x[1]);
  }

  /* ---- page shell; views are functions kept on a stack so that "back" works ---- */
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const btn=(text,fn,cls)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
  const page=el('div');
  page.id='kc';page.setAttribute('role','dialog');page.setAttribute('aria-modal','true');page.setAttribute('aria-label','Knowledge Center');page.tabIndex=-1;
  page.innerHTML='<div class="kc-head"><button type="button" data-kc="back">‹</button><h2></h2><button type="button" data-kc="close">✕</button></div><div class="kc-body"></div>';
  document.body.appendChild(page);
  const body=page.querySelector('.kc-body'),head=page.querySelector('h2');
  let stack=[];
  function draw(keep){
    const v=stack[stack.length-1],top=keep?body.scrollTop:0,t=T();
    body.textContent='';
    page.querySelector('[data-kc=back]').setAttribute('aria-label',t.back);page.querySelector('[data-kc=close]').setAttribute('aria-label',t.close);
    page.querySelector('[data-kc=back]').hidden=stack.length<2;
    const wrap=el('div','kc-wrap');body.appendChild(wrap);
    head.textContent=v(wrap)||t.title;
    body.scrollTop=top;
    if(page.classList.contains('on')&&!page.contains(document.activeElement))page.focus({preventScroll:true});   // keeps Escape here
  }
  const go=v=>{stack.push(v);draw()};
  const swap=v=>{stack[stack.length-1]=v;draw()};
  const redraw=()=>draw(true);
  function open(v){
    stack=[home];page.classList.add('on');
    if(v)stack.push(v);
    draw();page.focus({preventScroll:true});
  }
  function close(){if(!page.classList.contains('on'))return false;page.classList.remove('on');stack=[];body.textContent='';paint();return true}
  /* one step back; used by the Back button and Escape */
  function back(){
    if(!page.classList.contains('on'))return false;
    if(stack.length>1){stack.pop();draw()}else close();
    return true;
  }

  /* ---- pieces ---- */
  function bar(done,total){
    const b=el('span','kc-bar'),f=el('i');f.style.width=(total?Math.round(done/total*1000)/10:0)+'%';b.appendChild(f);return b;
  }
  function row(title,note,fn,done,total){
    const b=btn('',fn,'kc-row'),top=el('span','kc-rowtop');
    top.append(el('b','',title),el('small','',note));b.appendChild(top);
    if(total!=null)b.appendChild(bar(done,total));
    return b;
  }
  function termList(ids,extra){
    const ul=el('div','kc-terms');
    for(const i of ids){
      const line=el('div','kc-line'),b=btn('',()=>go(termView(i)),'kc-term');
      b.append(el('b','',term(i)),el('span','',def(i)));
      if(isKnown(i))b.classList.add('known');
      line.appendChild(b);if(extra)line.appendChild(extra(i));
      ul.appendChild(line);
    }
    return ul;
  }
  const inGroup=cats=>usable().filter(i=>cats.includes(cat(i)));
  const learnedIn=ids=>ids.filter(isKnown).length;
  const colIds=list=>list.map(find).filter(i=>i>=0&&def(i));

  /* ---- streak, daily goal and statistics ---- */
  const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const todayXp=()=>load().days[dayKey(new Date())]||0;
  /* days in a row with practice; today not yet practised does not break it */
  function streak(){
    const days=load().days,d=new Date();let n=0;
    if(!days[dayKey(d)])d.setDate(d.getDate()-1);
    while(days[dayKey(d)]){n++;d.setDate(d.getDate()-1)}
    return n;
  }
  const clock=s=>s<60?s+' '+T().sec:Math.floor(s/60)+' '+T().min+' '+(s%60)+' '+T().sec;
  function goalRow(){
    const t=T(),xp=todayXp(),box=el('div','kc-goal');
    const line=el('p');line.append(el('b','','🔥 '+t.streak(streak())),el('span','',xp>=GOAL?t.goalDone:t.today(xp,GOAL)));
    box.append(line,bar(Math.min(xp,GOAL),GOAL));
    return box;
  }
  const tiles=list=>{
    const box=el('div','kc-tiles');
    for(const [label,value,note] of list){const c=el('div');c.append(el('small','',label),el('b','',value));if(note)c.appendChild(el('em','',note));box.appendChild(c)}
    return box;
  };
  function chart(){
    const box=el('div','kc-chart');
    for(const h of load().hist.slice(-7)){
      const col=el('div'),track=el('span'),fill=el('i');
      fill.style.height=Math.max(4,h.score/h.n*100)+'%';track.appendChild(fill);
      const d=new Date(h.t);
      const today=dayKey(d)===dayKey(new Date()),two=n=>String(n).padStart(2,'0');   // sessions of today show their time
      col.append(el('b','',h.score+'/'+h.n),track,el('small','',today?two(d.getHours())+':'+two(d.getMinutes()):d.getDate()+'/'+(d.getMonth()+1)));
      box.appendChild(col);
    }
    return box;
  }
  function history(into){
    const t=T(),m=load();
    if(!m.hist.length){into.appendChild(el('p','kc-note',t.noStats));return}
    const asked=m.hist.reduce((a,h)=>a+h.n,0),right=m.hist.reduce((a,h)=>a+h.score,0);
    into.append(el('h3','',t.last),chart(),el('h3','',t.total),tiles([[t.sess,m.hist.length],[t.answered,asked],[t.sAcc,Math.round(right/asked*100)+'%'],[t.sXp,m.xp]]));
  }
  function statsView(into){
    into.appendChild(goalRow());history(into);
    return T().stats;
  }

  /* ---- start page: practice first ---- */
  const practicePool=()=>{
    const all=usable().filter(i=>cat(i)!==FACT),fresh=all.filter(i=>!isKnown(i));
    return fresh.length>=10?fresh:all;
  };
  const practice=()=>quizRun(practicePool,T().quiz);
  /* ---- design direction: the HIKARI Modern Interface System (docs/DESIGN.md) ---- */
  const NIGHT=[['#101215','Background','Latar'],['#191d20','Surface','Permukaan'],['#30383b','Border','Garis'],['#e2e8df','Text','Teks'],['#a9b5a1','Muted','Redup'],['#c5ee34','Lime accent','Aksen lime'],['#a8d6a0','Mint','Mint'],['#e8b879','Amber','Amber'],['#d4b5f0','Violet','Violet'],['#78c9d8','Cyan','Cyan']];
  const GUIDE={
    id:{title:'Panduan desain HIKARI',row:'Arah desain, palet, dan urutan belajarnya',name:'HIKARI Modern Interface System',tag:'Minimal • Futuristik • Fungsional • Ekspresif',
      intro:'Ini arah desain yang dituju, bukan daftar fitur yang wajib ada sekaligus. Pilih yang membantu isi; efek datang belakangan.',
      pillars:[['Minimal','Buang yang tidak membantu. Ruang kosong itu bagian dari desain.'],['Futuristik','Gelap, garis tipis, aksen lime; secukupnya.'],['Fungsional','Tombol jelas, teks terbaca, nyaman di jari.'],['Ekspresif','Satu sentuhan khas per layar, bukan semuanya.']],
      palette:'Night Bloom',sample:'Contoh rasa komponen',card:'Kartu proyek',cardText:'Garis tipis, sudut lengkung, jarak mengikuti skala.',main:'Aksi utama',second:'Kedua',
      scale:'Skala jarak: 4 · 8 · 12 · 16 · 24 · 32. Teks isi sekitar 16px, target sentuh minimal 44px.',order:'Urutan belajar',
      steps:['Hierarki: tentukan satu hal yang paling penting di layar.','Jarak: kelompokkan yang berhubungan.','Tipografi: sedikit ukuran, konsisten.','Warna: netral dulu, aksen untuk aksi.','Layout: rancang dari layar HP, lalu lebarkan.','Efek: terakhir, dan hormati pengaturan kurangi gerak.']},
    en:{title:'HIKARI design guide',row:'Design direction, palette and learning order',name:'HIKARI Modern Interface System',tag:'Minimal • Futuristic • Functional • Expressive',
      intro:'This is the direction to aim for, not a list of things that must all appear at once. Keep what helps the content; effects come last.',
      pillars:[['Minimal','Drop what does not help. Empty space is part of the design.'],['Futuristic','Dark surfaces, thin lines, a lime accent; in measure.'],['Functional','Clear buttons, readable text, comfortable for fingers.'],['Expressive','One signature touch per screen, not all of them.']],
      palette:'Night Bloom',sample:'How the components feel',card:'Project card',cardText:'Thin border, rounded corners, gaps from one scale.',main:'Main action',second:'Second',
      scale:'Spacing scale: 4 · 8 · 12 · 16 · 24 · 32. Body text around 16px, touch targets at least 44px.',order:'Learning order',
      steps:['Hierarchy: decide the one thing that matters most on the screen.','Spacing: group what belongs together.','Typography: few sizes, used consistently.','Color: neutrals first, the accent for actions.','Layout: design for the phone first, then widen.','Effects: last, and respect the reduced motion setting.']}};
  const PARTS=[
    [['Visual language','Bahasa visual'],[['Dark Theme','Abu sangat gelap, bukan hitam pekat di semua tempat.','Very dark gray, not pure black everywhere.'],['Light Theme','Latar off-white, kontras tetap dijaga.','Off-white background, contrast still checked.'],['Night Bloom Color Palette','Satu aksen kuat, warna lain hanya penanda.','One strong accent, other colors only as markers.'],['Clean Typography','Satu atau dua jenis huruf.','One or two typefaces.'],['Subtle Glassmorphism','Hanya di header atau panel melayang.','Headers and floating panels only.'],['Soft Ambient Glow','Opacity rendah di belakang hero.','Low opacity behind the hero.'],['Thin Borders','1px pengganti bayangan tebal.','1px instead of heavy shadows.'],['Rounded Cards','Radius dalam lebih kecil dari luar.','Inner radius smaller than outer.'],['Bento Grid','Ukuran kotak mengikuti tingkat penting.','Tile size follows importance.']]],
    [['Interaction','Interaksi'],[['Smooth Scrolling','Jangan melawan gulir bawaan HP.','Do not fight the native scroll.'],['Scroll Reveal','Sekali saja, jangan menahan konten.','Once only, never hold content back.'],['Micro-interactions','150 sampai 300 ms.','150 to 300 ms.'],['Magnetic Hover','Khusus mouse, geser beberapa piksel.','Mouse only, a few pixels.'],['Page Transition','Singkat dan searah navigasi.','Short, following the navigation direction.'],['Command Palette','Jalan pintas untuk semua aksi.','A shortcut to every action.']]],
    [['Layout','Layout'],[['Sticky Navigation','Ramping, tidak memakan layar.','Slim, not eating the screen.'],['Responsive Grid','1 kolom di HP, 2 sampai 4 di layar lebar.','1 column on phones, 2 to 4 on wide screens.'],['Floating Elements','Jangan menutupi konten.','Never cover content.'],['Modular Components','Satu komponen satu tugas.','One component, one job.'],['Adaptive Sidebar','Tetap di desktop, laci di HP.','Fixed on desktop, drawer on phones.'],['Consistent Spacing','Pakai skala, bukan angka acak.','Use the scale, not random numbers.']]]];
  function guideView(into){
    const en=lang()==='en',g=GUIDE[lang()];
    const top=el('div','kc-g-top');top.append(el('h4','',g.name),el('p','kc-g-tag',g.tag),el('p','kc-note',g.intro));
    const pills=el('div','kc-g-grid');
    for(const [a,b] of g.pillars){const c=el('div','kc-g-box');c.append(el('b','',a),el('small','',b));pills.appendChild(c)}
    const sw=el('div','kc-g-sw');
    for(const [hex,a,b] of NIGHT){const c=el('figure',''),dot=el('i','');dot.style.background=hex;const cap=el('figcaption','');cap.append(el('b','',en?a:b),el('small','',hex));c.append(dot,cap);sw.appendChild(c)}
    const demo=el('div','kc-g-demo'),card=el('div','kc-g-card'),acts=el('div','kc-g-acts');
    acts.append(el('span','kc-g-main',g.main),el('span','',g.second));
    card.append(el('b','',g.card),el('small','',g.cardText),acts);demo.appendChild(card);
    into.append(top,pills,el('h3','',g.palette),sw,el('h3','',g.sample),demo);
    for(const [heads,items] of PARTS){
      const list=el('div','kc-g-list');
      for(const [name,id,eng] of items){
        const i=find(name),b=el('button','');b.type='button';b.append(el('b','',name),el('small','',en?eng:id));
        if(i>=0)b.addEventListener('click',()=>go(termView(i)));else b.disabled=true;
        list.appendChild(b);
      }
      into.append(el('h3','',heads[en?0:1]),list);
    }
    const ol=el('ol','kc-g-steps');for(const s of g.steps)ol.appendChild(el('li','',s));
    into.append(el('h3','',g.order),ol,el('p','kc-note',g.scale));
    return g.title;
  }

  function home(into){
    const t=T(),all=usable(),done=learnedIn(all);
    const hero=el('div','kc-hero'),start=btn('',()=>go(practice()),'main kc-practice');
    start.append(el('b','','▶ '+t.practice),el('span','',t.practiceSub));
    hero.append(goalRow(),start,btn(t.topic,()=>go(setup('quiz'))));
    const sum=el('div','kc-sum');
    sum.append(el('b','',(all.length?Math.floor(done/all.length*100):0)+'%'),el('span','',t.learned(done,all.length)),bar(done,all.length));
    const acts=el('div','kc-acts');
    for(const [icon,label,fn] of [['▤',t.cards,()=>go(setup('cards'))],['⤮',t.random,discover],['★',t.cols,()=>go(collections)],['▮',t.stats,()=>go(statsView)],['⇅',t.data,()=>go(dataView)]]){
      const b=btn('',fn);b.append(el('i','',icon),el('span','',label));acts.appendChild(b);
    }
    const find_=el('input','kc-search');find_.type='search';find_.placeholder=t.search;find_.autocomplete='off';find_.setAttribute('aria-label',t.search);
    const results=el('div'),topics=el('div','kc-grid');
    find_.addEventListener('input',()=>{
      const s=find_.value.trim().toLowerCase();results.textContent='';
      topics.hidden=!!s;
      if(!s)return;
      const hit=sorted(all.filter(i=>(term(i)+' '+def(i)).toLowerCase().includes(s)))
        .sort((a,b)=>term(b).toLowerCase().startsWith(s)-term(a).toLowerCase().startsWith(s)).slice(0,60);
      results.appendChild(hit.length?termList(hit):el('p','kc-note',t.none));
    });
    for(const [k,cats] of GROUPS){
      const ids=inGroup(cats);if(!ids.length)continue;
      topics.appendChild(row(gname(k),t.count(ids.length),()=>go(group(k,cats)),learnedIn(ids),ids.length));
    }
    const guide=btn('',()=>go(guideView),'kc-guide');guide.append(el('b','','✦ '+GUIDE[lang()].title),el('small','',GUIDE[lang()].row));
    into.append(hero,acts,guide,sum,el('h3','',t.topics),find_,results,topics);
    return t.title;
  }
  const group=(k,cats)=>into=>{
    const t=T(),box=el('div','kc-grid');
    for(const c of cats){
      const ids=inGroup([c]);if(!ids.length)continue;
      box.appendChild(row(c,t.count(ids.length),()=>go(category(c)),learnedIn(ids),ids.length));
    }
    into.appendChild(box);
    return gname(k);
  };
  const category=c=>into=>{
    const ids=sorted(inGroup([c]));
    into.append(el('p','kc-note',T().learned(learnedIn(ids),ids.length)),studyButtons(()=>inGroup([c]),c),termList(ids));
    return c;
  };
  function studyButtons(ids,label){
    const t=T(),box=el('div','kc-btns');
    box.append(btn(t.cards,()=>go(cardRun(ids,label))),btn(t.quiz,()=>go(quizRun(ids,label))));
    return box;
  }

  /* ---- one term ---- */
  const termView=(i,random)=>into=>{
    const t=T(),m=load();
    if(!m.seen.has(term(i))){m.seen.add(term(i));store()}
    const card=el('article','kc-card');
    card.append(el('small','',cat(i)),el('h4','',term(i)),el('p','',def(i)));
    if(ex(i)){const e=el('p','kc-ex');e.append(el('b','',t.example),document.createTextNode(ex(i)));card.appendChild(e)}
    const acts=el('div','kc-btns');
    const learn=btn(isKnown(i)?t.marked:t.mark,()=>{setKnown(i,!isKnown(i));redraw()},isKnown(i)?'on':'');
    learn.setAttribute('aria-pressed',isKnown(i));
    const pick=el('select');pick.setAttribute('aria-label',t.save);
    pick.add(new Option(t.save,''));m.cols.forEach((c,k)=>pick.add(new Option(c.name,k)));pick.add(new Option(t.newcol,'new'));
    pick.addEventListener('change',()=>{
      let c=pick.value==='new'?newCollection():m.cols[+pick.value];
      if(!c){pick.value='';return}
      if(c.terms.includes(term(i)))toast(t.exists);else{c.terms.push(term(i));store();toast(t.added(c.name))}
      redraw();
    });
    acts.append(learn,pick);
    if(random)acts.appendChild(btn(t.another,()=>discover(true),'main'));
    into.append(card,acts);
    const mine=m.cols.filter(c=>c.terms.includes(term(i))).map(c=>c.name);
    if(mine.length)into.appendChild(el('p','kc-note',t.in+': '+mine.join(', ')));
    const near=related(i);
    if(near.length){
      const chips=el('div','kc-chips');
      for(const k of near)chips.appendChild(btn(term(k),()=>go(termView(k))));
      into.append(el('h3','',t.related),chips);
    }
    return term(i);
  };
  /* a random term, ones not seen yet first */
  function discover(again){
    const m=load(),all=usable().filter(i=>cat(i)!==FACT),unseen=all.filter(i=>!m.seen.has(term(i)));
    const pool=unseen.length?unseen:all,i=pool[Math.random()*pool.length|0];
    again===true?swap(termView(i,true)):go(termView(i,true));
  }

  /* ---- choosing what to study ---- */
  function sources(){
    const t=T(),m=load(),out=[[t.fresh,()=>usable().filter(i=>!isKnown(i)&&cat(i)!==FACT)],[t.all,()=>usable().filter(i=>cat(i)!==FACT)]];
    for(const [k,cats] of GROUPS)out.push([gname(k),()=>inGroup(cats.filter(c=>c!==FACT))]);
    for(const c of G.cats.filter(c=>c!==FACT).sort(order.compare))out.push(['· '+c,()=>inGroup([c])]);
    for(const [,title,list] of BUILTIN)out.push(['★ '+title[lang()==='en'?0:1],()=>colIds(list)]);
    for(const c of m.cols)out.push(['★ '+c.name,()=>colIds(c.terms)]);
    return out;
  }
  const setup=kind=>into=>{
    const t=T(),list=sources(),pick=el('select','kc-pick');
    list.forEach(([label],k)=>pick.add(new Option(label,k)));
    const label=el('label','kc-note',t.source);label.appendChild(pick);
    into.append(label,btn(t.start,()=>{const [name,ids]=list[+pick.value];go((kind==='cards'?cardRun:quizRun)(ids,name))},'main kc-start'));
    if(kind==='quiz'&&load().best)into.appendChild(el('p','kc-note',t.best(load().best,10)));
    return kind==='cards'?t.cards:t.quiz;
  };
  const endScreen=(into,text,restart)=>{          // the end of a round of learning cards
    const t=T(),box=el('div','kc-end'),acts=el('div','kc-btns');
    acts.append(btn(t.again,restart,'main'),btn(t.home,()=>{stack=[home];draw()}));
    box.append(el('h4','',t.done),el('p','',text),acts);into.appendChild(box);
  };

  /* ---- learning cards: ten at a time, ones not learned first ---- */
  function cardRun(ids,label){
    const all=mixed(ids());
    const deck=mixed(all.filter(i=>!isKnown(i)).concat(all.filter(isKnown)).slice(0,10));
    let at=0,flipped=false,got=0;
    return into=>{
      const t=T();
      if(!deck.length){into.appendChild(el('p','kc-note',t.few));return label}
      if(at>=deck.length){endScreen(into,t.cardsDone(got,deck.length),()=>swap(cardRun(ids,label)));return label}
      const i=deck[at];
      into.append(el('p','kc-note',(at+1)+' / '+deck.length),bar(at,deck.length));
      const card=btn('',()=>{flipped=!flipped;redraw();body.querySelector('.kc-flip').focus({preventScroll:true})},'kc-flip'+(flipped?' turned':''));
      if(flipped){
        card.append(el('small','',term(i)),el('span','',def(i)));
        if(ex(i))card.appendChild(el('em','',ex(i)));
      }else card.append(el('small','',t.front),el('b','',term(i)),el('em','',t.flip));
      const mark=ok=>{setKnown(i,ok);if(ok)got++;at++;flipped=false;redraw()};
      const acts=el('div','kc-btns kc-two');
      acts.append(btn(t.no,()=>mark(false)),btn(t.yes,()=>mark(true),'main'));
      into.append(card,acts);
      return label;
    };
  }

  /* ---- practice: ten questions; the next one comes by itself, then a report and a countdown ---- */
  function quizRun(ids,label){
    const deck=mixed(ids()).slice(0,10);
    let at=0,score=0,chosen=null,picks=null,combo=0,top=0,xp=0,ms=0,shown=0,saved=false,stopped=false,line='',gift='',partied=false;
    const misses=[];
    const restart=()=>swap(quizRun(ids,label));
    const next=()=>{if(chosen===null)return;at++;chosen=null;picks=null;draw()};
    function answer(k){
      if(chosen!==null)return;
      chosen=k;ms+=Math.min(Date.now()-shown,120000);
      const i=deck[at];
      if(k===i){score++;combo++;top=Math.max(top,combo);xp+=combo>=3?15:10;setKnown(i,true)}
      else{combo=0;misses.push(i)}
      line=Cheer.say(lang(),k===i,combo);
      redraw();
      const n=body.querySelector('.kc-go');if(n)n.focus({preventScroll:true});
    }
    function record(){
      if(saved)return;saved=true;
      const m=load(),key=dayKey(new Date());
      if(deck.length===10&&score>m.best)m.best=score;
      if(score===deck.length)xp+=20;
      m.xp+=xp;m.days[key]=(m.days[key]||0)+xp;
      m.hist=cleanHist(m.hist.concat({t:Date.now(),n:deck.length,score,sec:Math.round(ms/1000),combo:top}));
      store();
    }
    function report(into){
      const t=T(),acc=Math.round(score/deck.length*100),sec=Math.round(ms/1000);
      record();
      const box=el('div','kc-end');
      box.append(el('h4','',t.grade[acc===100?3:acc>=70?2:acc>=40?1:0]),el('p','',t.score(score,deck.length)));
      const count=el('div','kc-count'),perfect=score===deck.length&&deck.length>=5;
      const countdown=()=>{
        if(stopped){count.appendChild(el('p','kc-note',t.stopped));return}
        let left=10;
        const ring=el('b','',left),note=el('p','',t.auto);
        const halt=()=>{if(stopped)return;stopped=true;count.textContent='';count.appendChild(el('p','kc-note',t.stopped))};
        ring.addEventListener('animationiteration',()=>{ring.textContent=--left});
        ring.addEventListener('animationend',()=>{if(!stopped&&!document.hidden)restart()});
        count.append(note,ring,btn(t.wait,halt,'kc-wait'));
        /* reading the report stops the countdown */
        for(const ev of ['pointerdown','wheel','keydown'])into.addEventListener(ev,e=>{if(!e.target.closest('.kc-now'))halt()},{passive:true});
      };
      /* a perfect run gets its "present" first; the countdown waits until it was opened */
      if(perfect){
        box.appendChild(Cheer.prize(lang(),gift,text=>{gift=text;countdown()}));
        if(!partied){partied=true;Cheer.party()}
      }
      if(!perfect||gift)countdown();
      const acts=el('div','kc-btns');
      acts.appendChild(btn(t.now,restart,'main kc-now'));
      if(misses.length){const list=misses.slice();acts.appendChild(btn(t.wrongOnly,()=>swap(quizRun(()=>list,label))))}
      acts.appendChild(btn(t.home,()=>{stack=[home];draw()}));
      box.append(count,acts);
      into.append(box,tiles([[t.sScore,score+'/'+deck.length],[t.sAcc,acc+'%'],[t.sTime,clock(sec),(ms/1000/deck.length).toFixed(1)+' '+t.sec+' '+t.sAvg],[t.sCombo,top],[t.sXp,'+'+xp]]),goalRow(),el('h3','',t.review),misses.length?termList(misses):el('p','kc-note',t.clean));
      history(into);
    }
    return into=>{
      const t=T();
      if(!deck.length){into.appendChild(el('p','kc-note',t.few));return label}
      if(at>=deck.length){report(into);return label}
      const i=deck[at];
      if(!picks){
        const others=usable().filter(k=>k!==i&&cat(k)!==FACT),near=mixed(others.filter(k=>G.items[k][0]===G.items[i][0]));
        picks=mixed(near.concat(mixed(others.filter(k=>!near.includes(k)))).slice(0,3).concat(i));
        shown=Date.now();
      }
      const top_=el('div','kc-qtop');
      top_.append(bar(at+(chosen===null?0:1),deck.length),el('span','',(at+1)+' / '+deck.length));
      into.append(top_,el('p','kc-streak',combo>=2?'🔥 '+t.combo(combo):''),el('p','kc-ask',t.ask),
        el('p','kc-clue',def(i).split(new RegExp(esc(term(i)),'i')).join('▸_')));
      const opts=el('div','kc-opts');
      for(const k of picks){
        const b=btn(term(k),()=>answer(k));
        if(chosen!==null){b.disabled=true;if(k===i)b.className='right';else if(k===chosen)b.className='wrong'}
        opts.appendChild(b);
      }
      into.appendChild(opts);
      if(chosen!==null){
        const ok=chosen===i,panel=el('div','kc-feed '+(ok?'good':'bad'));
        const v=el('div','kc-verdict');v.setAttribute('role','status');
        v.appendChild(el('p','',(ok?'✓ ':'✕ ')+line));
        if(!ok)v.appendChild(el('p','kc-answer',t.answer+' '+term(i)+'.'));
        const auto=el('i','kc-auto');auto.setAttribute('aria-hidden','true');
        auto.addEventListener('animationend',next);
        panel.append(v,el('small','',t.hold),btn(t.next,next,'main kc-go'),auto);
        for(const [ev,on] of [['pointerdown',true],['pointerup',false],['pointercancel',false],['pointerleave',false]])into.addEventListener(ev,()=>panel.classList.toggle('hold',on));
        into.appendChild(panel);
      }
      return label;
    };
  }

  /* ---- collections ---- */
  function newCollection(){
    const t=T(),name=(prompt(t.name)||'').trim().slice(0,60);
    if(!name)return null;
    const m=load();let c=m.cols.find(x=>x.name.toLowerCase()===name.toLowerCase());
    if(!c){c={name,terms:[]};m.cols.push(c);store()}
    return c;
  }
  function collections(into){
    const t=T(),m=load(),ready=el('div','kc-grid'),mine=el('div','kc-grid');
    for(const [,title,list] of BUILTIN){
      const ids=colIds(list),name=title[lang()==='en'?0:1];
      ready.appendChild(row(name,t.count(ids.length),()=>go(builtin(name,ids)),learnedIn(ids),ids.length));
    }
    for(const c of m.cols){
      const ids=colIds(c.terms);
      mine.appendChild(row(c.name,t.count(ids.length),()=>go(own(c)),learnedIn(ids),ids.length));
    }
    into.append(el('h3','',t.mine),m.cols.length?mine:el('p','kc-note',t.noneMine),btn('＋ '+t.create,()=>{if(newCollection())redraw()}),el('h3','',t.ready),ready);
    return t.cols;
  }
  const builtin=(name,ids)=>into=>{into.append(studyButtons(()=>ids,name),termList(ids));return name};
  const own=c=>into=>{
    const t=T(),ids=colIds(c.terms);
    if(ids.length)into.append(studyButtons(()=>colIds(c.terms),c.name),termList(ids,i=>{
      const x=btn('✕',()=>{c.terms=c.terms.filter(n=>n!==term(i));store();redraw()},'kc-x');x.setAttribute('aria-label',t.remove+' '+term(i));return x;
    }));
    else into.appendChild(el('p','kc-note',t.empty));
    into.appendChild(btn(t.del,()=>{
      if(!confirm(t.delAsk(c.name)))return;
      const m=load();m.cols=m.cols.filter(x=>x!==c);store();back();
    },'kc-danger'));
    return c.name;
  };

  /* ---- import and export ---- */
  function toJSON(){
    const m=load();
    return JSON.stringify({app:'HIKARI DESK',type:'knowledge',version:1,exported:new Date().toISOString(),known:[...m.known],seen:[...m.seen],quizBest:m.best,xp:m.xp,days:m.days,history:m.hist,
      collections:m.cols.map(c=>({name:c.name,terms:c.terms}))},null,2)+'\n';
  }
  function toMarkdown(){
    const t=T(),m=load(),out=['# HIKARI Knowledge',''];
    const section=(name,list)=>{
      out.push('## '+name,'');
      for(const i of sorted(list.map(find).filter(i=>i>=0)))out.push('- **'+term(i)+'** — '+(def(i)||G.items[i][2]));
      out.push('');
    };
    for(const c of m.cols)section(c.name,c.terms);
    section(t.learnedHead,[...m.known]);
    return out.join('\n');
  }
  const LEARNED=[TEXT.id.learnedHead.toLowerCase(),TEXT.en.learnedHead.toLowerCase(),'learned terms'];
  /* merge a file into what is already here; nothing is removed */
  function importText(text){
    const t=T(),m=load();
    let known=[],seen=[],cols=[],best=0,xp=0,days={},past=[];
    if(/^\s*\{/.test(text)){
      let j;try{j=JSON.parse(text)}catch(e){throw new Error(t.bad)}
      if(!j||j.type!=='knowledge')throw new Error(t.bad);
      const list=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'):[];
      known=list(j.known);seen=list(j.seen);best=num(j.quizBest,10);xp=num(j.xp,1e9);days=cleanDays(j.days);past=cleanHist(j.history);
      cols=(Array.isArray(j.collections)?j.collections:[]).filter(c=>c&&typeof c.name==='string').map(c=>[c.name,list(c.terms)]);
    }else{
      let cur=null;
      for(const line of text.split(/\r?\n/)){
        const h=line.match(/^##\s+(.+?)\s*$/);
        if(h){cur=[h[1],[]];cols.push(cur);continue}
        const b=cur&&line.match(/^\s*(?:[-*+]|\d+\.)?\s*\*\*(.+?)\*\*/);
        if(b)cur[1].push(b[1]);
      }
      if(!cols.some(c=>c[1].length))throw new Error(t.bad);
      known=cols.filter(c=>LEARNED.includes(c[0].toLowerCase())).flatMap(c=>c[1]);
      cols=cols.filter(c=>!LEARNED.includes(c[0].toLowerCase()));
    }
    let learned=0,added=0,unknown=new Set();
    const resolve=n=>{const i=find(n);if(i<0){unknown.add(n.toLowerCase());return null}return term(i)};
    for(const n of known){const x=resolve(n);if(x&&!m.known.has(x)){m.known.add(x);learned++}}
    for(const n of seen){const x=resolve(n);if(x)m.seen.add(x)}
    for(const [rawName,list] of cols){
      const name=rawName.trim().slice(0,60),found=list.map(resolve).filter(Boolean);
      if(!name||(!found.length&&list.length))continue;
      let c=m.cols.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!c){c={name,terms:[]};m.cols.push(c)}
      for(const x of found)if(!c.terms.includes(x)){c.terms.push(x);added++}
    }
    m.best=Math.max(m.best,best);m.xp=Math.max(m.xp,xp);
    for(const [k,v] of Object.entries(days))m.days[k]=Math.max(m.days[k]||0,v);
    const have=new Set(m.hist.map(h=>h.t));m.hist=cleanHist(m.hist.concat(past.filter(h=>!have.has(h.t))));
    store();
    return t.got(learned,added,unknown.size);
  }
  const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())};
  /* with a writable server the file lands in the root folder; otherwise the browser downloads it */
  async function give(text,ext,type){
    const t=T(),name='hikari-knowledge-'+stamp()+'.'+ext;
    try{
      if(SRV&&SRV.w){await post(name,text,'new');toast(t.saved(name));if(lastLs)ls(lastLs.path,true);return}
      const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;
      document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast(t.saved(name));
    }catch(e){toast(t.fail+e.message)}
  }
  function copy(text){
    const done=()=>toast(T().copied);
    const old=()=>{const a=el('textarea');a.value=text;page.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();ok?done():toast(T().fail+'copy')};
    navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(text).then(done,old):old();
  }
  function dataView(into){
    const t=T(),out=el('div','kc-btns'),file=el('input');
    out.append(btn(t.json,()=>give(toJSON(),'json','application/json'),'main'),btn(t.md,()=>give(toMarkdown(),'md','text/markdown')),btn(t.copy,()=>copy(toMarkdown())));
    file.type='file';file.accept='.json,.md,.markdown,.txt,application/json,text/markdown,text/plain';file.hidden=true;
    const note=el('p','kc-note');note.setAttribute('role','status');
    file.addEventListener('change',async()=>{
      const f=file.files[0];file.value='';
      if(!f)return;
      try{
        if(f.size>2*1024*1024)throw new Error(t.big);
        note.textContent=importText(await f.text());
      }catch(e){note.textContent=t.fail+e.message}
    });
    into.append(el('h3','',t.exp),el('p','kc-note',t.expHint),out,el('h3','',t.imp),btn(t.pick,()=>file.click()),file,note,el('p','kc-note',t.local),
      btn(t.reset,()=>{if(!confirm(t.resetAsk))return;const m=load();m.known.clear();m.seen.clear();m.best=0;m.xp=0;m.days={};m.hist=[];store();redraw()},'kc-danger'));
    return t.data;
  }

  /* ---- the entry on Home: practice in one tap ---- */
  function paint(){
    const box=document.getElementById('kcopen');if(!box)return;
    const t=T(),all=usable(),done=learnedIn(all),n=streak();
    box.textContent='';
    const text=el('span','kc-rowtop');text.append(el('b','',t.title),el('small','',n?'🔥 '+t.streak(n)+' · '+(todayXp()>=GOAL?t.goalDone:t.today(todayXp(),GOAL)):done?t.learned(done,all.length):t.sub));
    const start=el('button','kc-start-home','▶ '+t.practice),more=el('button','',t.explore);
    start.type=more.type='button';start.dataset.know='practice';more.dataset.know='open';
    box.append(text,bar(done,all.length),start,more);
  }

  page.addEventListener('click',e=>{
    const b=e.target.closest('[data-kc]');if(!b)return;
    if(b.dataset.kc==='back')back();else if(b.dataset.kc==='close')close();
  });
  page.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.key==='Escape')return back();
    const n=/^[1-4]$/.test(e.key)&&!/INPUT|SELECT/.test(e.target.tagName)&&body.querySelectorAll('.kc-opts button')[e.key-1];
    if(n)n.click();
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-know]');if(!b)return;
    const k=b.dataset.know;
    if(k==='open')open();else if(k==='practice')open(practice());else{const i=find(k);if(i>=0)open(termView(i))}
  });
  return {open,close,back,paint};
})();
