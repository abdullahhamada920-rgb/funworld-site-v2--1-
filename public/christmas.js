// ===== غيّر التفاصيل دي بس =====
const CONFIG={
 title:'احتفال الكريسماس 🎄',
 date:'الخميس 31 ديسمبر، من 7 بالليل ل12 🎉',
 place:'المكان: ميدان الأربع مولات، مول 7، الدور الأول، خلف مطعم الماسة، دجلة بالمز',
 price:'سعر التذكرة: قريبًا',
 phone:'01024661227',
 discount:'خصم خاص لأول 10 أطفال 🎉'
};
document.getElementById('title').textContent=CONFIG.title;
document.getElementById('details').innerHTML=CONFIG.date+'<br>'+CONFIG.place+'<br>'+CONFIG.price;
const num=CONFIG.phone.replace(/\D/g,'');
document.getElementById('callBtn').href='tel:'+num;
document.getElementById('waBtn').href='https://wa.me/2'+num;
const sm=document.getElementById('snowman'),act=document.getElementById('actions');
sm.onclick=()=>{sm.classList.add('wave');act.style.display=act.style.display==='grid'?'none':'grid';
 setTimeout(()=>sm.classList.remove('wave'),600)};
document.getElementById('gift').onclick=e=>{
 e.target.textContent='🎉';
 document.getElementById('giftMsg').textContent=CONFIG.discount+' سجّل بسرعة قبل ما يخلصوا';
};
const c=document.getElementById('snow'),x=c.getContext('2d');let W,H,f=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;
 f=Array.from({length:130},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.6,s:Math.random()*1.2+.4,d:Math.random()-.5}))}
rs();addEventListener('resize',rs);
(function draw(){x.clearRect(0,0,W,H);x.fillStyle='#ffffffcc';
 f.forEach(p=>{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();p.y+=p.s;p.x+=p.d;
 if(p.y>H){p.y=-5;p.x=Math.random()*W}if(p.x>W)p.x=0;if(p.x<0)p.x=W});
 requestAnimationFrame(draw)})();

fetch('/api/settings').then(r=>r.ok?r.json():{}).then(s=>{
 if(s.event_title)document.getElementById('title').textContent=s.event_title;
 if(s.event_date||s.event_price)document.getElementById('details').innerHTML=
  (s.event_date||CONFIG.date)+'<br>'+CONFIG.place+'<br>'+(s.event_price||CONFIG.price);
 if(s.event_discount)CONFIG.discount=s.event_discount;
}).catch(()=>{});
