(()=>{
const SB='https://xebppqblkpdfhsisxvua.supabase.co';
const KEY='sb_publishable_PLbe4EZdcktEMnXb_rqQOw_nPT1BBEu';
const WA='201002699080';
const ADMIN_EMAIL='lasaralwafa2@gmail.com';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');
let products=[],loaded=false,session=null;
try{session=JSON.parse(localStorage.getItem('lw_sess')||'null')}catch(e){}
let cart=[];try{cart=JSON.parse(localStorage.getItem('lw_cart')||'[]')}catch(e){}
const saveCart=()=>{localStorage.setItem('lw_cart',JSON.stringify(cart));const n=cart.reduce((a,c)=>a+c.qty,0);const b=$('#cartcount');b.textContent=n||'';b.classList.toggle('z',!n)};
const img=u=>!u?'img/icon.png':(/^(https?:|data:)/.test(u)?u:u);
const fmt=n=>Number(n).toLocaleString('ar-EG');
const priceHtml=p=>p==null?'<div class="price ask">السعر عند الاستفسار</div>':`<div class="price">${fmt(p)} <small>جنيه</small></div>`;
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function headers(auth){const h={apikey:KEY,'Content-Type':'application/json'};if(auth&&session)h.Authorization='Bearer '+session.access_token;return h}
async function loadProducts(force){
  const url=SB+'/rest/v1/store_products?select=*&order=sort.asc,created_at.asc';
  const get=h=>fetch(url,{headers:h}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
  try{
    let data;
    try{ data=await get(headers(!!session)); }
    catch(e){
      if(!session)throw e;
      session=null;try{localStorage.removeItem('lw_sess')}catch(_){}
      data=await get(headers(false));
    }
    products=data;loaded=true;
  }catch(e){ if(!loaded){products=window.SEED||[];loaded=true} }
}
const visible=()=>products.filter(p=>p.visible!==false);
const cats=()=>[...new Set(visible().map(p=>p.category))];
function card(p){
  const im=(p.images||[])[0];
  return `<a class="card" href="#/p/${esc(p.id)}"><div class="im"><img loading="lazy" src="${esc(img(im))}" alt="${esc(p.name)}">${p.in_stock===false?'<span class="tag">نفد</span>':''}</div><div class="bd"><div class="ct">${esc(p.category)}</div><div class="nm">${esc(p.name)}</div>${priceHtml(p.price)}</div></a>`;
}
const TERMS=`<div class="terms">
<div class="term"><b>التوصيل</b><span>مجاني داخل فوه. باقي المحافظات بالشحن عن طريق الموقف.</span></div>
<div class="term"><b>الدفع</b><span>الدفع مقدماً بفودافون كاش. بنبعتلك الرقم على واتساب.</span></div>
<div class="term"><b>مدة التنفيذ</b><span>التنفيذ خلال 24 ساعة من تأكيد الطلب.</span></div>
<div class="term"><b>الاستبدال والاسترجاع</b><span>14 يوم للاستبدال، واسترجاع كامل لو المنتج مطابقش المواصفات.</span></div></div>`;
function home(){
  const v=visible();
  app.innerHTML=`<section class="hero"><h1>نحفر ذكرياتك<br>لتبقى للأبد</h1><p>هدايا وديكورات وأطقم شبكة وكتب كتاب بالقص والنقش بالليزر، بالاسم والتاريخ اللي تحبه.</p><div class="btns"><a class="btn" href="#/shop">تصفح المنتجات</a><a class="btn line" href="#/custom">اطلب تصميم خاص</a></div></section>
  <div class="wrap"><h2 class="sec">الأقسام</h2><div class="chips">${cats().map(c=>`<a class="chip" href="#/shop/${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
  <h2 class="sec">منتجاتنا</h2><div class="grid">${v.slice(0,8).map(card).join('')}</div>
  ${v.length>8?'<div class="btns" style="margin-top:22px"><a class="btn line" href="#/shop">كل المنتجات</a></div>':''}
  ${TERMS}
  <div class="band"><h3>عايز حاجة بتصميمك؟</h3><p>ابعتلنا فكرتك أو صورتك ونصممها ونقصها بالليزر.</p><a class="btn" href="#/custom">طلب خاص</a></div></div>`;
}
function shop(cat){
  cat=cat?decodeURIComponent(cat):'';
  const v=visible().filter(p=>!cat||p.category===cat);
  app.innerHTML=`<div class="wrap"><h2 class="sec">${esc(cat||'كل المنتجات')}</h2><div class="chips"><a class="chip ${cat?'':'on'}" href="#/shop">الكل</a>${cats().map(c=>`<a class="chip ${c===cat?'on':''}" href="#/shop/${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
  <div class="grid" style="margin-top:16px">${v.map(card).join('')||'<div class="empty">لا توجد منتجات في هذا القسم.</div>'}</div></div>`;
}
function product(id){
  const p=products.find(x=>String(x.id)===id);
  if(!p){app.innerHTML='<div class="empty">المنتج غير موجود. <a class="btn sm" href="#/shop">المنتجات</a></div>';return}
  const ims=p.images&&p.images.length?p.images:[''];
  const out=p.in_stock===false;
  app.innerHTML=`<div class="wrap"><div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/shop/${encodeURIComponent(p.category)}">${esc(p.category)}</a></div>
  <div class="prod"><div class="gal"><div class="main"><img id="mainimg" src="${esc(img(ims[0]))}" alt="${esc(p.name)}"></div>
  ${ims.length>1?`<div class="thumbs">${ims.map((u,i)=>`<img src="${esc(img(u))}" class="${i?'':'on'}" data-i="${i}" alt="">`).join('')}</div>`:''}</div>
  <div><h1>${esc(p.name)}</h1>${priceHtml(p.price)}${out?'<div class="badge bad">نفد حالياً</div>':''}
  <p class="ds">${esc(p.description)}</p>
  <label class="f">الاسم والتاريخ والتفاصيل المطلوبة (اختياري)</label><textarea id="pnote" placeholder="مثال: الاسم، تاريخ المناسبة، اللون"></textarea>
  <div style="display:flex;gap:12px;align-items:center;margin:16px 0"><div class="qty"><button id="qm">−</button><span id="qv">1</span><button id="qp">+</button></div>
  <button class="btn" id="addc" ${out?'disabled':''}>أضف للسلة</button></div>
  <a class="btn line sm" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('عايز أستفسر عن: '+p.name)}">استفسار على واتساب</a>
  ${TERMS.replace('class="terms"','class="terms" style="margin:24px 0 0"')}</div></div></div>`;
  let q=1;const qv=$('#qv');
  $('#qm').onclick=()=>{q=Math.max(1,q-1);qv.textContent=q};$('#qp').onclick=()=>{q++;qv.textContent=q};
  document.querySelectorAll('.thumbs img').forEach(t=>t.onclick=()=>{$('#mainimg').src=t.src;document.querySelectorAll('.thumbs img').forEach(x=>x.classList.remove('on'));t.classList.add('on')});
  $('#addc').onclick=()=>{cart.push({id:String(p.id),name:p.name,price:p.price,img:(p.images||[])[0]||'',qty:q,note:$('#pnote').value.trim()});saveCart();toast('تمت الإضافة للسلة');};
}
function cartPage(){
  if(!cart.length){app.innerHTML='<div class="wrap"><div class="empty"><p>السلة فاضية.</p><br><a class="btn" href="#/shop">تصفح المنتجات</a></div></div>';return}
  const priced=cart.filter(c=>c.price!=null);const total=priced.reduce((a,c)=>a+c.price*c.qty,0);const unp=cart.length-priced.length;
  app.innerHTML=`<div class="wrap"><h2 class="sec">سلة الطلبات</h2>
  ${cart.map((c,i)=>`<div class="cartrow"><img src="${esc(img(c.img))}" alt=""><div><div class="nm">${esc(c.name)}</div><div class="sm2">${c.price==null?'السعر عند الاستفسار':fmt(c.price)+' جنيه'} × ${fmt(c.qty)}</div>${c.note?`<div class="sm2">تفاصيل: ${esc(c.note)}</div>`:''}</div><div><div class="qty"><button data-m="${i}">−</button><span>${fmt(c.qty)}</span><button data-p="${i}">+</button></div> <button class="btn red sm" data-d="${i}">حذف</button></div></div>`).join('')}
  <div class="sum"><span>الإجمالي</span><b class="price">${fmt(total)} جنيه</b></div>
  ${unp?`<p style="color:var(--mut)">${fmt(unp)} منتج سعره يتحدد معاك على واتساب، وغير داخل في الإجمالي.</p>`:''}
  <div class="box"><h3 style="color:var(--gold)">بيانات الطلب</h3>
  <label class="f">الاسم</label><input id="cn"><label class="f">رقم الموبايل</label><input id="cp" type="tel" inputmode="tel">
  <label class="f">العنوان (المحافظة والمدينة) أو استلام من فوه</label><textarea id="ca"></textarea>
  <label class="f">ملاحظات</label><input id="cx">
  <p style="color:var(--mut);font-size:14px;margin:12px 0">الدفع مقدماً بفودافون كاش، والتنفيذ خلال 24 ساعة. بعد الضغط هيتفتح واتساب برسالة الطلب جاهزة، اضغط إرسال.</p>
  <button class="btn" id="send" style="width:100%">إرسال الطلب على واتساب</button></div></div>`;
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const c=cart[b.dataset.m];c.qty=Math.max(1,c.qty-1);saveCart();cartPage()});
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{cart[b.dataset.p].qty++;saveCart();cartPage()});
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{cart.splice(b.dataset.d,1);saveCart();cartPage()});
  $('#send').onclick=async()=>{
    const name=$('#cn').value.trim(),ph=$('#cp').value.trim(),ad=$('#ca').value.trim(),nt=$('#cx').value.trim();
    if(!name||!ph||!ad){toast('اكتب الاسم والموبايل والعنوان');return}
    const lines=['طلب جديد من متجر ليزر الوفاء','',...cart.map(c=>`• ${c.name} × ${c.qty} — ${c.price==null?'السعر يتحدد':c.price*c.qty+' جنيه'}${c.note?'\n   تفاصيل: '+c.note:''}`),'',`الإجمالي: ${total} جنيه${unp?' (+ منتجات سعرها يتحدد)':''}`,'',`الاسم: ${name}`,`الموبايل: ${ph}`,`العنوان: ${ad}`];
    if(nt)lines.push('ملاحظات: '+nt);
    try{await fetch(SB+'/rest/v1/store_orders',{method:'POST',headers:{...headers(false),Prefer:'return=minimal'},keepalive:true,body:JSON.stringify({customer_name:name,phone:ph,address:ad,notes:nt,items:cart.map(c=>({id:c.id,name:c.name,price:c.price,qty:c.qty,note:c.note})),total})})}catch(e){}
    const url='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
    cart=[];saveCart();location.href=url;
  };
}
function custom(){
  app.innerHTML=`<div class="wrap"><div class="page"><h1>طلب خاص</h1><p>عايز هدية أو ديكور بتصميمك؟ اكتب فكرتك وهنرد عليك على واتساب بالسعر والتصميم. تقدر كمان تبعت صورة على واتساب بعد الإرسال.</p>
  <div class="box"><label class="f">الاسم</label><input id="xn"><label class="f">المنتج المطلوب</label><input id="xp" placeholder="مثال: إطار ذكرى، ستاند فاتحة، علبة مناديل">
  <label class="f">وصف الفكرة (الاسم، التاريخ، الألوان، المقاس)</label><textarea id="xd"></textarea><br><br><button class="btn" id="xs" style="width:100%">أرسل الطلب على واتساب</button></div></div></div>`;
  $('#xs').onclick=()=>{const n=$('#xn').value.trim(),p=$('#xp').value.trim(),d=$('#xd').value.trim();if(!p&&!d){toast('اكتب المنتج أو الفكرة');return}
    location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(`طلب خاص من متجر ليزر الوفاء\nالاسم: ${n}\nالمنتج: ${p}\nالتفاصيل: ${d}`)};
}
function about(){
  app.innerHTML=`<div class="wrap"><div class="page"><h1>حكايتنا</h1><p>ليزر الوفاء ورشة في فوه، كفر الشيخ، بنقص وننقش بالليزر هدايا وديكورات بتفضل ذكرى: أطقم الشبكة والفاتحة وكتب الكتاب، إطارات الورد المجفف، علب وستاندات وديكورات بالاسم والتاريخ.</p><p>كل قطعة بتتعمل حسب طلبك، بخامات كويسة وتفاصيل دقيقة، وبنسلمها خلال 24 ساعة.</p><p style="color:var(--gold);font-weight:700">نحفر ذكرياتك لتبقى للأبد</p>${TERMS}<div class="btns"><a class="btn" href="#/shop">المنتجات</a></div></div></div>`;
}
function contact(){
  app.innerHTML=`<div class="wrap"><div class="page"><h1>تواصل معانا</h1><p>العنوان: فوه، كفر الشيخ</p><p>مواعيد العمل: كل يوم من 12 الضهر لـ 12 بالليل</p><p>موبايل وواتساب: <a href="tel:01002699080" style="color:var(--gold)">01002699080</a></p>
  <div class="btns" style="justify-content:flex-start"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}">كلمنا على واتساب</a><a class="btn line" href="https://wa.me/c/${WA}" target="_blank" rel="noopener">كتالوج واتساب</a></div></div></div>`;
}
/* ---------- admin ---------- */
const adm={tab:'products'};
async function login(email,pw){
  const r=await fetch(SB+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});
  const j=await r.json();if(!r.ok)throw new Error(j.error_description||j.msg||'فشل الدخول');
  session={access_token:j.access_token,refresh_token:j.refresh_token,exp:Date.now()+j.expires_in*1000,email:j.user.email};
  localStorage.setItem('lw_sess',JSON.stringify(session));
}
async function refresh(){
  if(!session)return false;
  if(session.exp-Date.now()>60000)return true;
  try{const r=await fetch(SB+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:session.refresh_token})});
    const j=await r.json();if(!r.ok)throw 0;session={access_token:j.access_token,refresh_token:j.refresh_token,exp:Date.now()+j.expires_in*1000,email:j.user.email};localStorage.setItem('lw_sess',JSON.stringify(session));return true}
  catch(e){session=null;localStorage.removeItem('lw_sess');return false}
}
async function api(path,opt={}){
  if(!(await refresh()))throw new Error('انتهت الجلسة، سجل دخول تاني');
  const r=await fetch(SB+path,{...opt,headers:{...headers(true),...(opt.headers||{})}});
  if(!r.ok){let m=await r.text();throw new Error(m.slice(0,200))}
  const t=await r.text();return t?JSON.parse(t):null;
}
async function admin(){
  if(session)await refresh();
  if(!session||session.email!==ADMIN_EMAIL){
    app.innerHTML=`<div class="wrap"><div class="page adm" style="max-width:420px"><h1>دخول صاحب المتجر</h1><div class="box"><label class="f">البريد الإلكتروني</label><input id="le" type="email" value="${ADMIN_EMAIL}" autocomplete="username"><label class="f">كلمة المرور</label><input id="lp" type="password" autocomplete="current-password"><div id="lerr" style="color:var(--bad);margin-top:8px"></div><br><button class="btn" id="lg" style="width:100%">دخول</button></div></div></div>`;
    const go=async()=>{try{$('#lg').disabled=true;await login($('#le').value.trim(),$('#lp').value);await loadProducts();admin()}catch(e){$('#lerr').textContent=e.message==='Invalid login credentials'?'البريد أو كلمة المرور غلط':e.message;$('#lg').disabled=false}};
    $('#lg').onclick=go;$('#lp').onkeydown=e=>{if(e.key==='Enter')go()};return;
  }
  await loadProducts();
  app.innerHTML=`<div class="wrap adm"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px"><h1 style="color:var(--gold)">لوحة التحكم</h1><button class="btn line sm" id="pw">كلمة المرور</button> <button class="btn line sm" id="lo">خروج</button></div>
  <div class="tabs"><button class="btn sm ${adm.tab==='products'?'':'line'}" data-t="products">المنتجات</button><button class="btn sm ${adm.tab==='orders'?'':'line'}" data-t="orders">الطلبات</button></div><div id="adbody"></div></div>`;
  $('#lo').onclick=()=>{session=null;localStorage.removeItem('lw_sess');admin()};
  $('#pw').onclick=()=>{const b=$('#adbody');b.innerHTML='<div class="box" style="max-width:420px"><h3 style="color:var(--gold)">تغيير كلمة المرور</h3><label class="f">كلمة المرور الجديدة</label><input id="np" type="password" autocomplete="new-password" placeholder="اكتب كلمة المرور الجديدة"><br><button class="btn" id="nps" style="width:100%">حفظ</button><div id="npr" style="margin-top:10px"></div></div>';
    $('#nps').onclick=async()=>{try{$('#nps').disabled=true;$('#npr').textContent='';const r=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify({password:$('#np').value})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.message||j.error_description||'فشل الحفظ');$('#np').value='';$('#npr').textContent='تم تغيير كلمة المرور بنجاح'}catch(e){$('#npr').textContent=e.message;$('#nps').disabled=false}}};
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{adm.tab=b.dataset.t;admin()});
  adm.tab==='products'?adminProducts():adminOrders();
}
function adminProducts(){
  const b=$('#adbody');
  b.innerHTML=`<button class="btn sm" id="newp">+ منتج جديد</button><p style="color:var(--mut);font-size:14px;margin:8px 0">الصور الحالية فيها السعر مكتوب عليها. لو غيرت السعر هنا غير الصورة كمان.</p><div class="tw"><table><tr><th></th><th>الاسم</th><th>القسم</th><th>السعر</th><th>الحالة</th><th></th></tr>${products.map(p=>`<tr><td>${(p.images||[])[0]?`<img src="${esc(img(p.images[0]))}">`:''}</td><td>${esc(p.name)}${p.note?`<div class="sm2" style="color:var(--mut);font-size:12px">${esc(p.note)}</div>`:''}</td><td>${esc(p.category)}</td><td>${p.price==null?'<span class="badge bad">بدون سعر</span>':fmt(p.price)}</td><td>${p.visible===false?'<span class="badge">مخفي</span> ':'<span class="badge ok">ظاهر</span> '}${p.in_stock===false?'<span class="badge bad">نفد</span>':''}</td><td><button class="btn line sm" data-e="${esc(p.id)}">تعديل</button></td></tr>`).join('')}</table></div>`;
  $('#newp').onclick=()=>editor(null);
  b.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>editor(products.find(p=>String(p.id)===x.dataset.e)));
}
function editor(p){
  const isNew=!p;p=p?JSON.parse(JSON.stringify(p)):{name:'',category:cats()[0]||'ديكور وهدايا',description:'',price:null,images:[],in_stock:true,visible:true,sort:(Math.max(0,...products.map(x=>x.sort||0))+10),note:''};
  const m=document.createElement('div');m.className='modal';document.body.appendChild(m);
  const draw=()=>{m.innerHTML=`<div class="in"><h3 style="color:var(--gold);margin-bottom:8px">${isNew?'منتج جديد':'تعديل المنتج'}</h3>
  <label class="f">الاسم</label><input id="en" value="${esc(p.name)}">
  <div class="row2"><div><label class="f">القسم</label><input id="ec" list="cl" value="${esc(p.category)}"><datalist id="cl">${cats().map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
  <div><label class="f">السعر بالجنيه (سيبه فاضي لو مفيش)</label><input id="ep" type="number" min="0" inputmode="numeric" value="${p.price==null?'':p.price}"></div></div>
  <label class="f">الوصف</label><textarea id="ed">${esc(p.description)}</textarea>
  <div class="row2"><div><label class="f">الترتيب (الأصغر الأول)</label><input id="es" type="number" value="${p.sort??100}"></div><div><label class="f">ملاحظة داخلية</label><input id="eno" value="${esc(p.note||'')}"></div></div>
  <div class="chk"><input type="checkbox" id="ev" ${p.visible!==false?'checked':''}><label for="ev">ظاهر في المتجر</label></div>
  <div class="chk"><input type="checkbox" id="ei" ${p.in_stock!==false?'checked':''}><label for="ei">متوفر (شيله لو نفد)</label></div>
  <label class="f">الصور (الأولى هي الرئيسية)</label><div class="imgs">${p.images.map((u,i)=>`<div class="it"><img src="${esc(img(u))}"><div><button data-l="${i}">→</button><button data-r="${i}">←</button><button data-x="${i}">✕</button></div></div>`).join('')}</div>
  <input type="file" id="ef" accept="image/*" multiple><div id="emsg" style="color:var(--mut);margin-top:6px"></div>
  <div class="btns" style="margin-top:18px;justify-content:flex-start"><button class="btn" id="sv">حفظ</button><button class="btn line" id="cn">إلغاء</button>${isNew?'':'<button class="btn red" id="dl" style="margin-inline-start:auto">حذف المنتج</button>'}</div></div>`;
  const sync=()=>{p.name=$('#en').value;p.category=$('#ec').value;p.description=$('#ed').value;p.price=$('#ep').value===''?null:Number($('#ep').value);p.sort=Number($('#es').value)||0;p.note=$('#eno').value;p.visible=$('#ev').checked;p.in_stock=$('#ei').checked};
  m.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{sync();p.images.splice(b.dataset.x,1);draw()});
  m.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{sync();const i=+b.dataset.l;if(i<p.images.length-1){[p.images[i],p.images[i+1]]=[p.images[i+1],p.images[i]];draw()}});
  m.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{sync();const i=+b.dataset.r;if(i>0){[p.images[i],p.images[i-1]]=[p.images[i-1],p.images[i]];draw()}});
  $('#cn').onclick=()=>m.remove();
  $('#ef').onchange=async e=>{sync();const msg=$('#emsg');for(const f of e.target.files){msg.textContent='جاري رفع '+f.name+' ...';try{p.images.push(await upload(f))}catch(er){msg.textContent='فشل الرفع: '+er.message;return}}draw()};
  $('#sv').onclick=async()=>{sync();if(!p.name.trim()){$('#emsg').textContent='اكتب اسم المنتج';return}
    const body={name:p.name.trim(),category:p.category.trim()||'ديكور وهدايا',description:p.description,price:p.price,images:p.images,in_stock:p.in_stock,visible:p.visible,sort:p.sort,note:p.note};
    try{$('#sv').disabled=true;if(isNew)await api('/rest/v1/store_products',{method:'POST',body:JSON.stringify(body),headers:{Prefer:'return=minimal'}});else await api('/rest/v1/store_products?id=eq.'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify(body),headers:{Prefer:'return=minimal'}});m.remove();await loadProducts();toast('تم الحفظ');adminProducts()}catch(er){$('#emsg').textContent='فشل الحفظ: '+er.message;$('#sv').disabled=false}};
  if($('#dl'))$('#dl').onclick=async()=>{if(!confirm('حذف المنتج نهائياً؟'))return;try{await api('/rest/v1/store_products?id=eq.'+encodeURIComponent(p.id),{method:'DELETE'});m.remove();await loadProducts();toast('تم الحذف');adminProducts()}catch(er){$('#emsg').textContent='فشل الحذف: '+er.message}};
  };draw();
}
function resize(file,max=1400){return new Promise((res,rej)=>{const im=new Image();const u=URL.createObjectURL(file);im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(new Error('تعذر معالجة الصورة')),'image/jpeg',.86);URL.revokeObjectURL(u)};im.onerror=()=>rej(new Error('ملف الصورة غير صالح'));im.src=u})}
async function upload(file){
  if(!(await refresh()))throw new Error('انتهت الجلسة');
  const blob=await resize(file);const path='p/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.jpg';
  const r=await fetch(SB+'/storage/v1/object/store-images/'+path,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+session.access_token,'Content-Type':'image/jpeg'},body:blob});
  if(!r.ok)throw new Error((await r.text()).slice(0,120));
  return SB+'/storage/v1/object/public/store-images/'+path;
}
async function adminOrders(){
  const b=$('#adbody');b.innerHTML='<div class="empty">جاري التحميل...</div>';
  try{const os=await api('/rest/v1/store_orders?select=*&order=created_at.desc&limit=100');
    b.innerHTML=os.length?os.map(o=>`<div class="ord"><h4>${esc(o.customer_name)} · ${esc(o.phone)}</h4><div style="color:var(--mut);font-size:13px">${new Date(o.created_at).toLocaleString('ar-EG')}</div><div>${esc(o.address)}</div><ul style="margin:8px 18px">${(o.items||[]).map(i=>`<li>${esc(i.name)} × ${esc(i.qty)}${i.note?' — '+esc(i.note):''}</li>`).join('')}</ul>${o.notes?`<div>ملاحظات: ${esc(o.notes)}</div>`:''}<div class="price">${fmt(o.total||0)} جنيه</div>
    <div style="display:flex;gap:8px;margin-top:8px"><select data-s="${esc(o.id)}" style="width:auto">${['جديد','تم التأكيد','تم الدفع','تم التنفيذ','تم التسليم','ملغي'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select><a class="btn line sm" target="_blank" rel="noopener" href="https://wa.me/2${esc(String(o.phone).replace(/\D/g,'').replace(/^2/,''))}">واتساب العميل</a><button class="btn red sm" data-d="${esc(o.id)}">حذف</button></div></div>`).join(''):'<div class="empty">مفيش طلبات لسه. الطلبات اللي بتتبعت من السلة بتظهر هنا.</div>';
    b.querySelectorAll('[data-s]').forEach(s=>s.onchange=async()=>{try{await api('/rest/v1/store_orders?id=eq.'+s.dataset.s,{method:'PATCH',body:JSON.stringify({status:s.value}),headers:{Prefer:'return=minimal'}});toast('تم التحديث')}catch(e){toast('فشل')}});
    b.querySelectorAll('[data-d]').forEach(x=>x.onclick=async()=>{if(!confirm('حذف الطلب؟'))return;try{await api('/rest/v1/store_orders?id=eq.'+x.dataset.d,{method:'DELETE'});adminOrders()}catch(e){toast('فشل')}});
  }catch(e){b.innerHTML='<div class="empty">'+esc(e.message)+'</div>'}
}
/* ---------- router ---------- */
async function route(){
  const h=location.hash.replace(/^#\/?/,'');const [r,a]=h.split('/');
  document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('on',x.getAttribute('href')==='#/'+(r||'')));
  $('#nav').classList.remove('open');window.scrollTo(0,0);
  if(!loaded)app.innerHTML='<div class="empty">...</div>';
  if(r==='admin'){return admin()}
  if(!loaded)await loadProducts();
  ({'':home,shop:()=>shop(a),p:()=>product(a),cart:cartPage,custom,about,contact}[r]||home)();
}
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
window.addEventListener('hashchange',route);
saveCart();
const w=document.createElement('a');w.className='wafab';w.href='https://wa.me/'+WA;w.target='_blank';w.rel='noopener';w.setAttribute('aria-label','واتساب');w.textContent='💬';document.body.appendChild(w);
route();
})();
