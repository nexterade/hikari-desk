/* Answer reactions and the joke reward, shared by practice mode and Quiz For You. */
(function(){
  'use strict';
  const LINES={
    id:{
      ok:['Kamu betul! ✨','Betul sekali 🎯','Keren nih 😎','Wakatta! 💡','Sughoi, Sensei! 🙇','GG bro 🤝','Roger that 🫡','Gas terus 🚀','Tumben nih bener 🤭','Lolos review, merge! 🔀','exit code 0, aman 🟢','Tersimpan di memori 💾','Otak ter-compile tanpa error ✅','▸_ output: pinter 😄','HIKARI ./DESK bangga sama kamu 🥹'],
      row:['Njir, bener lagi 🔥','Strike terus nih 🎳','Masih bener juga? 😳','Kurang susah, ya? 😏','Combo jalan terus ⚡','Jangan-jangan kamu yang nulis glosariumnya 🤨','Uptime jawaban benar 100% 📈','Sensei mode: aktif 🥷','Silau, bro, HIKARI-nya ☀️','Tolong sisain soal susahnya 😂'],
      no:['Ciee salah 😅','Daijoubu, lanjut! 🌱','Ganbatte! Jangan nyerah, bro 💪','Santai, bug aja bisa diperbaiki 🐛','Belum kena, tapi makin dekat 🎯','Masuk daftar ulang, bukan daftar gagal 📌','Undo dulu, nanti coba lagi ↩️','Tenang, progresmu tetap aman 💾','Yang pernah salah biasanya nempel paling lama 🧠','Error itu cuma pesan, bukan vonis 📝','Sensei juga pernah salah, kok 🍵','HIKARI ./DESK masih percaya sama kamu ▸_'],
      gift:'Nilai sempurna! Ada hadiah buat kamu',open:'Klaim hadiah',
      zonk:['📭 Kotaknya kosong. Tapi nilai sempurnamu asli.','🪨 Selamat, kamu dapat satu batu digital.','🧦 Kaus kaki kiri. Yang kanan tidak akan menyusul.','🔍 404: hadiah tidak ditemukan.','🎟️ Voucher diskon 0%, berlaku selamanya.','🐈 Hadiahnya dibawa kabur kucing.','🎈 Isinya angin segar, edisi terbatas.','🥠 Pesan rahasia: "coba klaim lagi lain kali".']},
    en:{
      ok:['You got it! ✨','Spot on 🎯','Nice one 😎','Wakatta! 💡','Sugoi, Sensei! 🙇','GG 🤝','Roger that 🫡','Keep going 🚀','Oh, look at you 🤭','Review passed, merge it! 🔀','exit code 0, all good 🟢','Saved to memory 💾','Compiled with no errors ✅','▸_ output: clever 😄','HIKARI ./DESK is proud of you 🥹'],
      row:['Again?! 🔥','Strike after strike 🎳','Still right? 😳','Too easy for you? 😏','The combo keeps running ⚡','Did you write this glossary? 🤨','Correct-answer uptime: 100% 📈','Sensei mode: on 🥷','Blinding HIKARI right there ☀️','Leave some for the hard ones 😂'],
      no:['Oops, not that one 😅','Daijoubu, keep going! 🌱','Ganbatte! Do not give up 💪','Relax, even bugs get fixed 🐛','Not yet, but closer 🎯','That goes on the review list, not a fail list 📌','Undo, then try again ↩️','Your progress is still safe 💾','Mistakes tend to stick the longest 🧠','An error is a message, not a verdict 📝','Every sensei has missed one 🍵','HIKARI ./DESK still believes in you ▸_'],
      gift:'Perfect score! A gift for you',open:'Claim the gift',
      zonk:['📭 The box is empty. Your perfect score is real, though.','🪨 Congratulations, one digital rock.','🧦 A left sock. The right one is not coming.','🔍 404: gift not found.','🎟️ A 0% discount voucher, valid forever.','🐈 The cat ran off with it.','🎈 Fresh air, limited edition.','🥠 Secret note: "claim again another time".']}};
  /* a shuffled bag per list, so nothing repeats until the whole list was used */
  const bags={};let last='';
  function draw(lang,kind){
    const key=lang+kind,list=(LINES[lang]||LINES.id)[kind];
    let bag=bags[key];
    if(!bag||!bag.length){
      bag=bags[key]=list.slice();
      for(let i=bag.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[bag[i],bag[j]]=[bag[j],bag[i]]}
      if(bag.length>1&&bag[bag.length-1]===last)bag.unshift(bag.pop());
    }
    return last=bag.pop();
  }
  /* what to say after an answer; combo counts the right answers in a row, this one included */
  const say=(lang,ok,combo)=>draw(lang,ok?(combo>=2?'row':'ok'):'no');

  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  const calm=()=>typeof calmMotion==='function'&&calmMotion();
  /* firecrackers from both sides of the screen */
  function party(){
    if(calm())return;
    const box=el('div','party');box.setAttribute('aria-hidden','true');
    const marks=['🎉','✨','🎊','⭐','▸'];
    for(let i=0;i<56;i++){
      const left=i%2===0,bit=el('i','',i%4?'':marks[i/4%marks.length]);
      if(i%4)bit.style.background=['var(--fill)','#ffb020','#4c8bf5','#e667af'][i%7%4];
      bit.style.left=left?'-14px':'calc(100% + 4px)';bit.style.top=(25+Math.random()*50)+'%';
      box.appendChild(bit);
      if(!bit.animate)continue;
      const x=(left?1:-1)*(60+Math.random()*innerWidth*.6),up=-(60+Math.random()*220),spin=(Math.random()-.5)*900;
      bit.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+x*.7+'px,'+up+'px) rotate('+spin*.6+'deg)',opacity:1,offset:.55},{transform:'translate('+x+'px,'+(up+260)+'px) rotate('+spin+'deg)',opacity:0}],
        {duration:1500+Math.random()*900,delay:(i%3)*260,easing:'cubic-bezier(.2,.6,.4,1)',fill:'both'});
    }
    document.body.appendChild(box);
    setTimeout(()=>box.remove(),3400);
  }
  /* the fake present: it always turns out to be a joke. `done` runs once, after it was opened. */
  function prize(lang,opened,done){
    const t=LINES[lang]||LINES.id,wrap=el('div','prize');
    const show=text=>{
      wrap.textContent='';wrap.classList.add('opened');
      const z=el('p','prize-zonk','ZONK! 🤡'),why=el('p','prize-why',text);z.setAttribute('role','status');
      wrap.append(z,why);
    };
    if(opened){show(opened);return wrap}
    const box=el('button','prize-box',['🎁','📦','🧧','💝'][Math.random()*4|0]);
    box.type='button';box.setAttribute('aria-label',t.open);
    const claim=el('button','prize-claim',t.open);claim.type='button';
    let busy=false;
    const go=()=>{
      if(busy)return;busy=true;box.classList.add('shake');claim.disabled=true;
      setTimeout(()=>{const text=draw(lang,'zonk');show(text);done(text)},calm()?0:900);
    };
    box.addEventListener('click',go);claim.addEventListener('click',go);
    wrap.append(el('p','prize-head',t.gift),box,claim);
    return wrap;
  }
  window.Cheer={say,party,prize,lines:LINES};
})();
