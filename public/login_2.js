
const $=id=>document.getElementById(id);
const KEY='fw_children';
const load=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
const save=a=>localStorage.setItem(KEY,JSON.stringify(a));
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
 $('loginForm').hidden=t.dataset.tab!=='loginForm';
 $('registerForm').hidden=t.dataset.tab!=='registerForm';
});
$('eye').onclick=()=>{const p=$('password');p.type=p.type==='password'?'text':'password'};
let photoData='';
$('childPhoto').onchange=e=>{const f=e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{
  const s=Math.min(1,400/Math.max(img.width,img.height));
  const cv=document.createElement('canvas');cv.width=img.width*s;cv.height=img.height*s;
  cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
  photoData=cv.toDataURL('image/jpeg',.72);
  const i=$('childPreview');i.src=photoData;i.style.display='block';
  $('photoText').innerHTML='✅ اتختارت الصورة<br><small>دوس تاني لو عايز تغيّرها</small>';
 };img.src=r.result};r.readAsDataURL(f)};
const phoneOk=p=>/^01[0125]\d{8}$/.test(p.replace(/\s/g,''));
function goHome(child){
 localStorage.setItem('fw_session',child.username);
 $('result').innerHTML='🎉 أهلًا '+child.childName+'<br><small>بنوديك للموقع الرئيسي...</small>';
 setTimeout(()=>location.href='index.html#profile',900);
}
$('registerForm').onsubmit=async e=>{e.preventDefault();const m=$('regMsg');m.style.color='#ffb3b3';m.textContent='';
 const child={id:'FW'+Date.now().toString(36).toUpperCase(),childName:$('childName').value.trim(),age:$('childAge').value,parentName:$('parentName').value.trim(),parentPhone:$('parentPhone').value.trim(),username:$('regUsername').value.trim().toLowerCase(),password:$('regPassword').value,photo:photoData};
 if(!phoneOk(child.parentPhone))return m.textContent='رقم الموبايل مش مظبوط، اكتبه 11 رقم بيبدأ بـ 01';
 if(child.password.length<6)return m.textContent='كلمة المرور 6 حروف على الأقل';
 if(child.password!==$('regPassword2').value)return m.textContent='كلمتين المرور مش زي بعض';
 if(load().some(c=>c.username===child.username))return m.textContent='اسم المستخدم ده متاخد على الجهاز ده، جرّب غيره';
 m.style.color='#cfe3ff';m.textContent='بنحفظ التسجيل...';
 try{
  const r=await fetch('/api/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(child)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok){m.style.color='#ffb3b3';return m.textContent='التسجيل موصلش للسيرفر: '+(d.error||r.status);}
 }catch(err){m.style.color='#ffb3b3';return m.textContent='مش قادر أوصل للسيرفر، اتأكد من النت وجرّب تاني';}
 const all=load();all.push(child);save(all);
 m.style.color='#9bf0b3';m.textContent='✅ اتسجّل بنجاح';
 goHome(child);
};
$('loginForm').onsubmit=async e=>{e.preventDefault();const m=$('msg');m.style.color='#ffb3b3';m.textContent='';
 const u=$('username').value.trim().toLowerCase(),p=$('password').value,ph=$('phone').value.trim();
 let child=load().find(c=>c.username===u&&c.password===p);
 if(!child){try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:u,password:p})});
  if(r.ok){child=(await r.json()).child;const a=load();a.push({...child,password:p});save(a);}}catch(err){}}
 if(!child)return m.textContent='اسم المستخدم أو كلمة المرور غلط، أو لسه مسجّلتش طفلك';
 if(ph&&ph!==child.parentPhone)return m.textContent='رقم الموبايل مش مطابق لرقم ولي الأمر المسجّل';
 m.style.color='#9bf0b3';m.textContent='✅ دخول ناجح';goHome(child);
};
if(localStorage.getItem('fw_session')&&load().some(c=>c.username===localStorage.getItem('fw_session'))){location.href='index.html#profile'}
(()=>{const c=$('snow'),x=c.getContext('2d');let f=[];
 const rs=()=>{c.width=innerWidth;c.height=innerHeight;f=Array.from({length:130},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2.6+.6,s:Math.random()*1.2+.4,d:Math.random()-.5}))};
 rs();addEventListener('resize',rs);
 (function draw(){x.clearRect(0,0,c.width,c.height);x.fillStyle='#ffffffcc';f.forEach(p=>{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();p.y+=p.s;p.x+=p.d;if(p.y>c.height){p.y=-5;p.x=Math.random()*c.width}if(p.x>c.width)p.x=0;if(p.x<0)p.x=c.width});requestAnimationFrame(draw)})();
})();
