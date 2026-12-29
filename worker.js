
// Fun World Worker: API الحضور والتسجيل + تقديم الملفات الثابتة
// محتاج D1 binding اسمها DB (شوف wrangler.toml)
const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8'}});
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'}); // YYYY-MM-DD

export default{
 async fetch(req,env){
  const url=new URL(req.url),p=url.pathname;
  if(p.startsWith('/api/')){
   if(!env.DB)return json({error:'no-db'},500);
   try{
    // تسجيل طفل
    if(p==='/api/register'&&req.method==='POST'){
     const b=await req.json();
     if(!b.username||!b.password||!b.childName)return json({error:'بيانات ناقصة'},400);
     const ex=await env.DB.prepare('SELECT id FROM children WHERE username=?').bind(b.username).first();
     if(ex)return json({error:'اسم المستخدم متاخد'},409);
     await env.DB.prepare('INSERT INTO children(id,username,password,child_name,age,parent_name,parent_phone,photo) VALUES(?,?,?,?,?,?,?,?)')
       .bind(b.id,b.username,b.password,b.childName,b.age,b.parentName,b.parentPhone,b.photo||'').run();
     return json({ok:true});
    }
    // دخول
    if(p==='/api/login'&&req.method==='POST'){
     const b=await req.json();
     const c=await env.DB.prepare('SELECT * FROM children WHERE username=? AND password=?').bind(b.username,b.password).first();
     if(!c)return json({error:'بيانات غلط'},401);
     return json({ok:true,child:{id:c.id,username:c.username,childName:c.child_name,age:c.age,parentName:c.parent_name,parentPhone:c.parent_phone,photo:c.photo}});
    }
    // تسجيل حضور بالسكان (محمي بـ PIN الأدمن)
    if(p==='/api/attendance'&&req.method==='POST'){
     const b=await req.json();
     if(b.pin!==env.ADMIN_PIN)return json({error:'PIN غلط'},403);
     const code=(b.code||'').trim(); // FUNWORLD:FWxxx:username
     const parts=code.split(':');
     const id=parts[0]==='FUNWORLD'?parts[1]:code;
     const c=await env.DB.prepare('SELECT * FROM children WHERE id=? OR username=?').bind(id,id).first();
     if(!c)return json({error:'الكود ده مش متسجل عندنا'},404);
     const d=today();
     const dup=await env.DB.prepare('SELECT id FROM attendance WHERE child_id=? AND day=?').bind(c.id,d).first();
     if(dup)return json({ok:true,already:true,childName:c.child_name,msg:c.child_name+' حضر النهاردة خلاص ✅'});
     await env.DB.prepare('INSERT INTO attendance(child_id,day) VALUES(?,?)').bind(c.id,d).run();
     const cnt=await env.DB.prepare('SELECT COUNT(*) n FROM attendance WHERE day=?').bind(d).first();
     return json({ok:true,childName:c.child_name,count:cnt.n,msg:'اتسجل حضور '+c.child_name+' 🎉'});
    }
    // إحصائيات: عدد حضور يوم + اللي حضروا + إجمالي الأطفال
    if(p==='/api/stats'&&req.method==='GET'){
     if(url.searchParams.get('pin')!==env.ADMIN_PIN)return json({error:'PIN غلط'},403);
     const d=url.searchParams.get('day')||today();
     const list=await env.DB.prepare(`SELECT c.child_name,c.age,c.parent_phone,a.at
       FROM attendance a JOIN children c ON c.id=a.child_id WHERE a.day=? ORDER BY a.at`).bind(d).all();
     const total=await env.DB.prepare('SELECT COUNT(*) n FROM children').first();
     const week=await env.DB.prepare(`SELECT day,COUNT(*) n FROM attendance
       WHERE day>=date(?,'-6 days') GROUP BY day ORDER BY day`).bind(d).all();
     return json({day:d,count:list.results.length,totalChildren:total.n,list:list.results,week:week.results});
    }

    if(p==='/api/settings'&&req.method==='GET'){
     const rows=await env.DB.prepare('SELECT k,v FROM settings').all();
     const o={};rows.results.forEach(r=>o[r.k]=r.v);return json(o);
    }
    if(p==='/api/settings'&&req.method==='POST'){
     const b=await req.json();
     if(b.pin!==env.ADMIN_PIN)return json({error:'PIN غلط'},403);
     for(const [k,v] of Object.entries(b.values||{}))
       await env.DB.prepare('INSERT INTO settings(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k,String(v)).run();
     return json({ok:true});
    }
    if(p==='/api/children'&&req.method==='GET'){
     if(url.searchParams.get('pin')!==env.ADMIN_PIN)return json({error:'PIN غلط'},403);
     const rows=await env.DB.prepare('SELECT id,username,child_name,age,parent_name,parent_phone,photo,created_at FROM children ORDER BY created_at DESC').all();
     return json(rows.results);
    }
    if(p==='/api/children'&&req.method==='DELETE'){
     const b=await req.json();
     if(b.pin!==env.ADMIN_PIN)return json({error:'PIN غلط'},403);
     await env.DB.prepare('DELETE FROM attendance WHERE child_id=?').bind(b.id).run();
     await env.DB.prepare('DELETE FROM children WHERE id=?').bind(b.id).run();
     return json({ok:true});
    }
    return json({error:'not found'},404);
   }catch(e){return json({error:String(e)},500)}
  }
  return env.ASSETS.fetch(req);
 }
};
