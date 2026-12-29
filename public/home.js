// رقم التواصل: حط رقم المكان هنا بصيغة دولية من غير + ، مثال 2010xxxxxxxx
const PHONE = '201024661227';

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'), 3200);
}

// أزرار الاتصال والواتساب
document.querySelectorAll('[data-call]').forEach(b=>b.onclick=()=>{
  if(!PHONE){ showToast('رقم التواصل هيتضاف هنا قريب 📞'); return; }
  location.href = 'tel:+' + PHONE;
});
document.querySelectorAll('[data-wa]').forEach(b=>b.onclick=()=>{
  if(!PHONE){ showToast('رقم الواتساب هيتضاف هنا قريب 💬'); return; }
  open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(b.dataset.wa), '_blank');
});

// قائمة الموبايل
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.onclick = ()=>{
  const openNow = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', openNow);
  burger.textContent = openNow ? '✕' : '☰';
};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded','false');
  burger.textContent = '☰';
});

// الأسئلة الشائعة
document.querySelectorAll('.faq button').forEach(btn=>{
  btn.onclick = ()=>{
    const ans = btn.nextElementSibling;
    const willOpen = ans.hidden;
    document.querySelectorAll('.faq .answer').forEach(a=>a.hidden = true);
    document.querySelectorAll('.faq button').forEach(b=>{
      b.setAttribute('aria-expanded','false');
      b.querySelector('span').textContent = '+';
    });
    ans.hidden = !willOpen;
    btn.setAttribute('aria-expanded', willOpen);
    btn.querySelector('span').textContent = willOpen ? '−' : '+';
  };
});

// ظهور العناصر مع السكرول
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// زرار ارجع لفوق
const toTop = document.getElementById('toTop');
addEventListener('scroll',()=>toTop.classList.toggle('show', scrollY > 600),{passive:true});
toTop.onclick = ()=>scrollTo({top:0,behavior:'smooth'});


// ===== إعدادات لوحة التحكم =====
fetch('/api/settings').then(r=>r.ok?r.json():{}).then(s=>{
 document.querySelectorAll('[data-set]').forEach(el=>{
  const v=s[el.dataset.set]; if(v)el.textContent=v;
 });
 if(s.announce_on==='1'&&s.announce){
  const bar=document.createElement('div');
  bar.textContent=s.announce;
  bar.style.cssText='background:linear-gradient(90deg,#c81e3a,#f59e0b);color:#fff;text-align:center;font-weight:900;padding:12px 16px;font-size:17px';
  document.body.prepend(bar);
 }
}).catch(()=>{});
