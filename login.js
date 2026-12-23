// التبويبات
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
 document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
 t.classList.add('active');
 document.getElementById('loginForm').hidden=t.dataset.tab!=='loginForm';
 document.getElementById('registerForm').hidden=t.dataset.tab!=='registerForm';
});
// إظهار كلمة المرور
const pass=document.getElementById('password');
document.getElementById('eye').onclick=()=>pass.type=pass.type==='password'?'text':'password';
// الدخول
const API='https://steep-firefly-e066.abdullahhamada920.workers.dev';
const QR_COLORS=['0b1e3a','c81e3a','15803d','6d28d9','b45309'];
const qrImg=q=>{const color=QR_COLORS[[...q].reduce((s,ch)=>s+ch.charCodeAt(0),0)%QR_COLORS.length];return '<img alt="QR" style="width:190px;height:190px;background:#fff;border-radius:16px;padding:8px" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&color='+color+'&data='+encodeURIComponent(q)+'">'};
const homeBtn='<br><br><button type="button" onclick="location.href=\'/\'" style="padding:14px 28px;border:0;border-radius:999px;font-weight:900;font-size:16px;cursor:pointer;background:linear-gradient(90deg,#c81e3a,#f59e0b);color:#fff">دخول الموقع 🏠</button>';
document.getElementById('loginForm').onsubmit=async e=>{e.preventDefault();
 const m=document.getElementById('msg');m.style.color='#fff';m.textContent='جاري الدخول...';
 try{
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),10000);
  const r=await fetch(API+'/api/login',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,body:JSON.stringify({username:document.getElementById('username').value.trim(),password:pass.value})});
  clearTimeout(timer);
  const d=await r.json();
  if(!d.ok){m.style.color='#ffb3b3';m.textContent=d.msg;return}
  m.style.color='#7CFC9A';m.textContent='تمام، دخلت ✅';
  document.getElementById('result').innerHTML='أهلاً '+d.parentName+' 🎉'+d.children.map(c=>'<br>'+(c.photo_url?'<img src="'+c.photo_url+'" style="width:110px;height:110px;object-fit:cover;border-radius:50%;border:4px solid #f5c542"><br>':'')+'<b>'+c.name+'</b> ('+c.age+' سنين)<br>'+qrImg(c.qr_code)+'<br>'+c.qr_code).join('')+homeBtn;
 }catch(err){m.style.color='#ffb3b3';m.textContent=err.name==='AbortError'?'السيرفر اتأخر عن 10 ثواني، جرّب تاني':'مش قادر أوصل للسيرفر، جرّب تاني'}
};

async function compressPhoto(file){
 const img=await createImageBitmap(file);
 const scale=Math.min(1,400/Math.max(img.width,img.height));
 const cv=document.createElement('canvas');
 cv.width=Math.round(img.width*scale);cv.height=Math.round(img.height*scale);
 cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
 return cv.toDataURL('image/jpeg',0.7);
}
// صورة الطفل
const photo=document.getElementById('childPhoto'),prev=document.getElementById('childPreview');
photo.onchange=()=>{const f=photo.files[0];if(!f)return;
 if(f.size>5*1024*1024){document.getElementById('regMsg').textContent='الصورة أكبر من 5 ميجا';return}
 prev.src=URL.createObjectURL(f);prev.style.display='block';
 document.getElementById('photoText').innerHTML='✅ اتختارت الصورة<br><small>دوس تاني لو عايز تغيرها</small>';
};
// التسجيل
document.getElementById('registerForm').onsubmit=async e=>{e.preventDefault();
 const m=document.getElementById('regMsg'),p=document.getElementById('parentPhone').value.trim();
 if(!photo.files[0]){m.textContent='لازم تختار صورة الطفل';return}
 if(!/^01[0-9]{9}$/.test(p)){m.textContent='رقم ولي الأمر لازم يكون 11 رقم ويبدأ بـ 01';return}
 const u=document.getElementById('regUsername').value.trim();
 const pw=document.getElementById('regPassword').value;
 const pw2=document.getElementById('regPassword2').value;
 if(!/^[a-zA-Z0-9._]{3,}$/.test(u)){m.textContent='اسم المستخدم 3 حروف إنجليزي أو أرقام على الأقل، من غير مسافات';return}
 if(pw.length<6){m.textContent='كلمة المرور لازم تكون 6 على الأقل';return}
 if(pw!==pw2){m.textContent='كلمة المرور والتأكيد مش زي بعض';return}
 m.style.color='#fff';m.textContent='جاري تسجيل الطفل...';
 try{
  const r=await fetch(API+'/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:u,password:pw,childName:document.getElementById('childName').value.trim(),age:+document.getElementById('childAge').value,parentName:document.getElementById('parentName').value.trim(),phone:p,photo:await compressPhoto(photo.files[0])})});
  const d=await r.json();
  if(!d.ok){m.style.color='#ffb3b3';m.textContent=d.msg;return}
  m.style.color='#7CFC9A';
  m.innerHTML='اتسجل الطفل بنجاح 🎉<br>ده كود الدخول بتاعه، صوّره واحتفظ بيه:<br>'+qrImg(d.qr)+'<br>'+d.qr+homeBtn;
 }catch(err){m.style.color='#ffb3b3';m.textContent='مش قادر أوصل للسيرفر، جرّب تاني'}
};
// التلج
const c=document.getElementById('snow'),x=c.getContext('2d');let W,H,flakes=[];
function resize(){W=c.width=innerWidth;H=c.height=innerHeight;
 flakes=Array.from({length:130},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.6,s:Math.random()*1.2+.4,d:Math.random()*1-.5}));}
resize();addEventListener('resize',resize);
(function draw(){x.clearRect(0,0,W,H);x.fillStyle='#ffffffcc';
 flakes.forEach(f=>{x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();f.y+=f.s;f.x+=f.d;
  if(f.y>H){f.y=-5;f.x=Math.random()*W} if(f.x>W)f.x=0; if(f.x<0)f.x=W;});
 requestAnimationFrame(draw);})();
