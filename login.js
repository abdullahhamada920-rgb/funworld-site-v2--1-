
// Fun World - تسجيل محلي (localStorage) لحد ما يتربط باك إند
const $=id=>document.getElementById(id);
const KEY='fw_children';
const load=()=>JSON.parse(localStorage.getItem(KEY)||'[]');
const save=a=>localStorage.setItem(KEY,JSON.stringify(a));
// تبويبات
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===t));
 $('loginForm').hidden=t.dataset.tab!=='loginForm';
 $('registerForm').hidden=t.dataset.tab!=='registerForm';
});
// إظهار كلمة المرور
$('eye').onclick=()=>{const p=$('password');p.type=p.type==='password'?'text':'password'};
// صورة الطفل
let photoData='';
$('childPhoto').onchange=e=>{const f=e.target.files[0];if(!f)return;
 const r=new FileReader();r.onload=()=>{photoData=r.result;const i=$('childPreview');i.src=photoData;i.style.display='block';$('photoText').innerHTML='✅ اتختارت الصورة<br><small>دوس تاني لو عايز تغيّرها</small>'};r.readAsDataURL(f)};
const phoneOk=p=>/^01[0125]\d{8}$/.test(p.replace(/\s/g,''));
function showQR(child){
 const data='FUNWORLD:'+child.id+':'+child.username;
 $('result').innerHTML=`🎉 أهلًا ${child.childName}<br><img alt="QR" style="width:180px;height:180px;background:#fff;padding:8px;border-radius:16px" src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(data)}"><br><small>ده الـ QR الخاص بطفلك، خده سكرين شوت 📸</small>`;
}
// تسجيل جديد
$('registerForm').onsubmit=e=>{e.preventDefault();const m=$('regMsg');m.textContent='';
 const child={id:'FW'+Date.now().toString(36).toUpperCase(),childName:$('childName').value.trim(),age:$('childAge').value,parentName:$('parentName').value.trim(),parentPhone:$('parentPhone').value.trim(),username:$('regUsername').value.trim().toLowerCase(),password:$('regPassword').value,photo:photoData,createdAt:new Date().toISOString()};
 if(!phoneOk(child.parentPhone))return m.textContent='رقم الموبايل مش مظبوط، اكتبه 11 رقم بيبدأ بـ 01';
 if(child.password.length<6)return m.textContent='كلمة المرور 6 حروف على الأقل';
 if(child.password!==$('regPassword2').value)return m.textContent='كلمتين المرور مش زي بعض';
 const all=load();
 if(all.some(c=>c.username===child.username))return m.textContent='اسم المستخدم ده متاخد، جرّب غيره';
 all.push(child);save(all);
 fetch('/api/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(child)}).catch(()=>{});
 document.querySelector('[data-tab="loginForm"]').click();
 $('username').value=child.username;$('msg').style.color='#9bf0b3';$('msg').textContent='✅ اتسجّل بنجاح';
 showQR(child);
};
// دخول
$('loginForm').onsubmit=async e=>{e.preventDefault();const m=$('msg');m.style.color='#ffb3b3';m.textContent='';
 const u=$('username').value.trim().toLowerCase(),p=$('password').value,ph=$('phone').value.trim();
 let child=load().find(c=>c.username===u&&c.password===p);
 if(!child){try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:u,password:p})});
   if(r.ok){child=(await r.json()).child;const a=load();a.push({...child,password:p});save(a);}}catch(e){}}
 if(!child)return m.textContent='اسم المستخدم أو كلمة المرور غلط، أو لسه مسجّلتش طفلك';
 if(ph&&ph!==child.parentPhone)return m.textContent='رقم الموبايل مش مطابق لرقم ولي الأمر المسجّل';
 m.style.color='#9bf0b3';m.textContent='✅ دخول ناجح';showQR(child);
};
// تلج
(()=>{const c=$('snow'),x=c.getContext('2d');let f=[];
 const rs=()=>{c.width=innerWidth;c.height=innerHeight;f=Array.from({length:130},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2.6+.6,s:Math.random()*1.2+.4,d:Math.random()-.5}))};
 rs();addEventListener('resize',rs);
 (function draw(){x.clearRect(0,0,c.width,c.height);x.fillStyle='#ffffffcc';f.forEach(p=>{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();p.y+=p.s;p.x+=p.d;if(p.y>c.height){p.y=-5;p.x=Math.random()*c.width}if(p.x>c.width)p.x=0;if(p.x<0)p.x=c.width});requestAnimationFrame(draw)})();
})();
