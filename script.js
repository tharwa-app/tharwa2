/* الموقع عربي: الاتجاه من اليمين لليسار */
document.documentElement.setAttribute("dir","rtl");
document.documentElement.setAttribute("lang","ar");

/* ===== الإعدادات (غيّرها هنا فقط) ===== */
var WA_NUMBER  = "201288976059";   // واتساب بصيغة دولية بدون +
var PHONE_SHOWN = "01024130987";   // رقم خدمة العملاء المعروض

var ORDER_URL  = "https://billowing-bush-4c10tharwa-orders.mohmedmohaued9.workers.dev/";

/* ===== الخامات (أضف أو عدّل أي خامة من هنا) ===== */
/* مهم: كل خامة لازم يكون ليها كود (k) مختلف. ic = اسم الرسمة الاحتياطية لو الصورة مش موجودة */
var PRICES_UPDATED = "4 ديسمبر 2026";   // غيّر التاريخ ده كل ما تحدّث الأسعار
var PRICES = [
  {k:"iron",    n:"حديد",             p:15.5, bg:"#e6ebee", d:"خردة حديد بأنواعها",     img:"./img/scrap_iron_steel_1795723415100.jpg"},
  {k:"alu",     n:"ألومنيوم",         p:100,  bg:"#e9f0f5", d:"قطاعات، أواني، شبابيك",   img:"./img/scrap_aluminum_1795723414789.jpg"},
  {k:"cans",    n:"علب كنز ألومنيوم", p:85,   bg:"#e9f0f5", d:"علب مشروبات فاضية",       img:""},
  {k:"copper",  n:"نحاس",             p:450,  bg:"#f7e6da", d:"أسلاك، مواسير، محركات",   img:"./img/scrap_copper_wire_1795723415259.jpg"},
  {k:"plastic", n:"بلاستيك",          p:13.5, bg:"#e1f1fb", d:"زجاجات، جراكن، أدوات",    img:"./img/scrap_plastic_bottles_1795723415500.jpg"},
  {k:"paper",   n:"ورق وكرتون",       p:6.5,  bg:"#f4e8d8", d:"كرتون، ورق، كتب",         img:"./img/scrap_cardboard_paper_1795723415864.jpg"}
];
var ICONS = {
  iron:'<rect x="8" y="12" width="48" height="11" rx="2" fill="#5b6a74"/><rect x="8" y="12" width="48" height="4" rx="2" fill="#8c9ba5"/><rect x="14" y="27" width="48" height="11" rx="2" fill="#4a5861"/><rect x="14" y="27" width="48" height="4" rx="2" fill="#7d8c96"/><rect x="4" y="42" width="48" height="11" rx="2" fill="#5b6a74"/><rect x="4" y="42" width="48" height="4" rx="2" fill="#8c9ba5"/>',
  alu:'<rect x="18" y="12" width="28" height="44" rx="5" fill="#b9c8d3"/><rect x="18" y="12" width="9" height="44" rx="4" fill="#e1ebf1"/><ellipse cx="32" cy="12" rx="14" ry="4" fill="#8fa3b1"/><ellipse cx="32" cy="12" rx="8" ry="2" fill="#6f8494"/><rect x="18" y="28" width="28" height="11" fill="#2f9a6b" opacity=".85"/>',
  copper:'<circle cx="32" cy="32" r="23" fill="none" stroke="#b5561c" stroke-width="5"/><circle cx="32" cy="32" r="15.500" fill="none" stroke="#e0813a" stroke-width="5"/><circle cx="32" cy="32" r="8" fill="none" stroke="#b5561c" stroke-width="5"/><circle cx="32" cy="32" r="2.500" fill="#e0813a"/>',
  plastic:'<rect x="27" y="5" width="10" height="8" rx="2" fill="#1b6fa8"/><path d="M26 13h12l5 10v29a5 5 0 0 1-5 5H26a5 5 0 0 1-5-5V23z" fill="#5db8f0"/><path d="M26 13h4l-5 10v33a4 4 0 0 1-4-4V23z" fill="#a4d9f8"/><rect x="21" y="31" width="22" height="10" fill="#1b6fa8" opacity=".35"/>',
  paper:'<path d="M6 26 32 13l26 13-26 13z" fill="#dfb57a"/><path d="M6 26v21l26 13V39z" fill="#b98a52"/><path d="M58 26v21L32 60V39z" fill="#a67a45"/><path d="M19 19.500l26 13" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>'
};
function icon(k){return '<svg viewBox="0 0 64 64" aria-hidden="true">'+(ICONS[k]||ICONS.alu)+'</svg>';}
/* صورة الخامة من img في PRICES. لو مفيش صورة أو فشل تحميلها بتظهر الرسمة الافتراضية.
   الصور الجديدة خليها مربعة وصغيرة (240×240 بصيغة webp) عشان الموقع يفضل سريع */
function media(x){
  if (!x.img) return icon(x.ic || x.k);
  return '<img src="' + x.img + '" alt="' + x.n + '" width="240" height="240" loading="lazy" data-k="' + (x.ic || x.k) + '" onerror="fallbackIcon(this)">';
}
function fallbackIcon(img){ img.outerHTML = icon(img.dataset.k); }
var nf = new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
var $ = function(id){return document.getElementById(id);};

/* ===== عرض الأسعار ===== */
function renderPrices(){
[].forEach.call(document.querySelectorAll(".pupd"),function(e){e.textContent=PRICES_UPDATED;});
$("mini").innerHTML = PRICES.map(function(x){
  return '<a class="pt" href="#sell/house-'+x.k+'"><span class="ic" style="background:'+x.bg+'">'+media(x)+'</span><span class="n">'+x.n+'</span><span class="v">'+nf.format(x.p)+'<small>ج/كجم</small></span></a>';
}).join("");
$("list-prices").innerHTML = PRICES.map(function(x){
  return '<a class="pitem" href="#sell/house-'+x.k+'"><span class="ic" style="background:'+x.bg+'">'+media(x)+'</span><span class="nm"><b>'+x.n+'</b><span>'+x.d+'</span></span><span class="pr"><b>'+nf.format(x.p)+'</b><small>جنيه / كجم</small></span><span class="go"><svg class="i flip" style="width:18px;height:18px"><use href="#i-arrow"/></svg></span></a>';
}).join("");
}
renderPrices();

/* ===== حاسبة صفحة الأسعار =====
   نفس القانون: سعر الكيلو من PRICES × الكمية بالكيلو (الطن = 1000 كيلو) */
var pcKind=$("pcKind");
function fillPcKind(){var cur=pcKind.value;pcKind.innerHTML="";PRICES.forEach(function(x){var o=document.createElement("option");o.value=x.k;o.textContent=x.n;pcKind.appendChild(o);});if(PRICES.some(function(x){return x.k===cur;}))pcKind.value=cur;}
fillPcKind();
function pcCalc(){
  var it=PRICES.filter(function(x){return x.k===pcKind.value;})[0], q=parseFloat($("pcQty").value), u=$("pcUnit").value;
  var res=$("pcRes"), sell=$("pcSell");
  sell.href="#sell/house-"+it.k;
  if (!(q>0)){ res.textContent="اكتب الكمية لتظهر القيمة التقريبية."; res.classList.remove("on"); sell.hidden=true; return; }
  var kg=u==="طن"?q*1000:q;
  res.innerHTML="<b>"+nf.format(kg*it.p)+"</b> جنيه<small>"+it.n+": "+nf.format(it.p)+" ج/كجم × "+(kg%1?kg.toFixed(2):kg)+" كجم</small>";
  res.classList.add("on"); sell.hidden=false;
}
pcKind.addEventListener("change",pcCalc);
$("pcQty").addEventListener("input",pcCalc);
$("pcUnit").addEventListener("change",pcCalc);
pcCalc();

/* ===== النموذج ===== */
var SOURCES = {house:"منزل", factory:"مصنع", company:"شركة", recycle:"إعادة تدوير"};
var st = {src:"house", qmode:"", slot:""};
var geo = null, photoBlobs = [];
var kind = $("kind");
function fillKind(){var cur=kind.value;kind.innerHTML="";PRICES.forEach(function(x){var o=document.createElement("option");o.value=x.n;o.textContent=x.n;kind.appendChild(o);});
["خردة متنوعة","مواد أخرى قابلة لإعادة التدوير"].forEach(function(t){var o=document.createElement("option");o.value=t;o.textContent=t;kind.appendChild(o);});if(cur){kind.value=cur;if(kind.value!==cur)kind.selectedIndex=0;}}
fillKind();

function pressOnly(box, attr, val){
  [].forEach.call(box.querySelectorAll(".chip"), function(c){c.setAttribute("aria-pressed", c.dataset[attr]===val ? "true":"false");});
}
$("srcChips").innerHTML = Object.keys(SOURCES).map(function(k){return '<button type="button" class="chip" data-s="'+k+'" aria-pressed="false">'+SOURCES[k]+'</button>';}).join("");
$("srcChips").addEventListener("click", function(e){var c=e.target.closest(".chip"); if(!c)return; st.src=c.dataset.s; pressOnly($("srcChips"),"s",st.src);});
function setSrc(k){st.src=k; pressOnly($("srcChips"),"s",k);}
setSrc("house");

[].forEach.call(document.querySelectorAll("[data-q]"), function(c){
  c.addEventListener("click", function(){
    var was = c.getAttribute("aria-pressed")==="true";
    st.qmode = was ? "" : c.dataset.q;
    [].forEach.call(document.querySelectorAll("[data-q]"), function(o){o.setAttribute("aria-pressed", (!was && o===c) ? "true":"false");});
    $("qrow").hidden = st.qmode!=="know";
    if (st.qmode!=="know") $("qval").value="";
  });
});

/* ===== حاسبة القيمة التقريبية =====
   القيمة = سعر الكيلو للخامة (من PRICES) × الكمية بالكيلو (الطن = 1000 كيلو) */
function updateCalc(){
  var box=$("calc"), q=parseFloat($("qval").value), item=PRICES.filter(function(x){return x.n===kind.value;})[0];
  if (st.qmode!=="know" || !(q>0) || !item){ box.hidden=true; return; }
  var u=$("qunit").value, kg=u==="طن"?q*1000:q, total=kg*item.p;
  $("calcTotal").textContent=nf.format(total);
  $("calcFormula").textContent=item.n+": "+nf.format(item.p)+" ج/كجم × "+(kg%1?kg.toFixed(2):kg)+" كجم"+(u==="طن"?" ("+q+" طن)":"");
  box.hidden=false;
}
kind.addEventListener("change",updateCalc);
$("qval").addEventListener("input",updateCalc);
$("qunit").addEventListener("change",updateCalc);
[].forEach.call(document.querySelectorAll("[data-q]"),function(c){c.addEventListener("click",updateCalc);});

/* المواعيد */
var SLOTS = [{t:"صباحاً 9 – 12",end:12},{t:"ظهراً 12 – 3",end:15},{t:"عصراً 3 – 6",end:18},{t:"مساءً 6 – 9",end:21}];
var DAY = $("day");
(function(){
  var fmt = function(d){return d.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",timeZone:"Africa/Cairo"});};
  for (var i=0;i<7;i++){
    var d = new Date(Date.now()+i*864e5), o = document.createElement("option");
    o.value = (i===0?"اليوم — ":i===1?"غداً — ":"") + fmt(d); o.textContent = o.value; DAY.appendChild(o);
  }
  DAY.selectedIndex = 1;
})();
function cairoHour(){try{return parseInt(new Date().toLocaleString("en-GB",{timeZone:"Africa/Cairo",hour:"numeric",hour12:false}),10)||0;}catch(x){return new Date().getHours();}}
function drawSlots(){
  var h = cairoHour(), today = DAY.selectedIndex===0;
  $("slots").innerHTML = SLOTS.map(function(s){
    var off = today && s.end<=h;
    return '<button type="button" class="chip" data-t="'+s.t+'" aria-pressed="'+(st.slot===s.t&&!off)+'"'+(off?' disabled':'')+'>'+s.t+'</button>';
  }).join("");
  var cur = $("slots").querySelector('[aria-pressed="true"]'); if(!cur) st.slot="";
}
DAY.addEventListener("change", drawSlots); drawSlots();
$("slots").addEventListener("click", function(e){var c=e.target.closest(".chip"); if(!c||c.disabled)return; st.slot=c.dataset.t; pressOnly($("slots"),"t",st.slot);});

/* الموقع التلقائي */
function setLoc(cls, msg, link){
  var box=$("loc"); box.className="loc"+(cls?" "+cls:"");
  var ico = cls==="ok" ? "i-check" : "i-info";
  $("locSt").innerHTML = '<svg class="i" style="width:18px;height:18px;margin-top:3px"><use href="#'+ico+'"/></svg><span>'+msg+(link?'<br><a href="'+link+'" target="_blank" rel="noopener">عرض على الخريطة</a>':'')+'</span>';
}
function inApp(){return /FBAN|FBAV|Instagram|Line\/|MicroMessenger|WhatsApp|Telegram|; wv\)/i.test(navigator.userAgent);}
function locFail(e){
  geo = null; $("locBtn").disabled=false; $("locBtnTxt").textContent="إعادة المحاولة"; $("locManual").hidden=false;
  var c = e && e.code, m;
  if (!window.isSecureContext) m="تحديد الموقع يعمل فقط على رابط آمن (https). افتح الصفحة من رابطها الرسمي.";
  else if (c===1) m="الموقع غير مسموح للصفحة. اضغط على أيقونة القفل بجانب الرابط واختر السماح بالموقع، وتأكد أن GPS مفتوح، ثم اضغط «إعادة المحاولة».";
  else if (c===3) m="استغرق تحديد الموقع وقتاً طويلاً. تأكد أن GPS مفتوح ثم أعد المحاولة.";
  else m="تعذّر تحديد موقعك. افتح GPS ثم أعد المحاولة.";
  if (inApp()) m += " وإذا فتحت الرابط من داخل تطبيق (واتساب أو فيسبوك) افتحه من متصفح كروم أو سفاري.";
  m += " أو الصق رابط موقعك من خرائط جوجل في الخانة بالأسفل.";
  setLoc("bad", m);
}
function getLoc(){
  if (!navigator.geolocation){ locFail({code:2}); return; }
  $("locBtn").disabled = true; $("locBtnTxt").textContent = "جاري تحديد موقعك…";
  var ok = function(p){
    geo = {lat:p.coords.latitude, lng:p.coords.longitude};
    $("locBtn").disabled=false; $("locBtnTxt").textContent="إعادة تحديد الموقع"; $("locManual").hidden=true;
    setLoc("ok","تم تحديد موقعك بنجاح ✓", mapLink());
  };
  navigator.geolocation.getCurrentPosition(ok, function(e){
    if (e.code===1){ locFail(e); return; }
    navigator.geolocation.getCurrentPosition(ok, locFail, {enableHighAccuracy:false, timeout:15000, maximumAge:60000});
  }, {enableHighAccuracy:true, timeout:10000, maximumAge:0});
}
function mapLink(){
  if (geo) return "https://www.google.com/maps?q="+geo.lat.toFixed(6)+","+geo.lng.toFixed(6);
  var m = ($("locManual").value||"").trim();
  return /^https?:\/\//i.test(m) ? m : "";
}
$("locBtn").addEventListener("click", getLoc);
try{ navigator.permissions.query({name:"geolocation"}).then(function(p){ p.onchange=function(){ if(p.state==="granted" && !geo) getLoc(); }; }); }catch(x){}

/* الصور (تصغير قبل الإرسال) */
function shrink(file){return new Promise(function(res){
  var img=new Image(), u=URL.createObjectURL(file);
  img.onload=function(){var s=Math.min(1,1280/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);c.toBlob(function(b){URL.revokeObjectURL(u);res(b);},"image/jpeg",.8);};
  img.onerror=function(){res(null);}; img.src=u;
});}
$("photos").addEventListener("change", function(){
  var fs=[].slice.call(this.files,0,5);
  $("phtxt").textContent = fs.length ? "تم اختيار "+fs.length+" صورة" : "إضافة صور للخردة (اختياري)";
  Promise.all(fs.map(shrink)).then(function(b){photoBlobs=b.filter(Boolean);});
});

/* ===== صياغة الرسالة ===== */
function sections(d){
  var s=[], a=[["النوع",d.kind],["المصدر",d.source]];
  if (d.qty) a.push(["الكمية",d.qty]);
  if (d.price) a.push(["السعر الإرشادي",d.price]);
  if (d.est) a.push(["القيمة التقريبية",d.est]);
  s.push(["📦","تفاصيل الخردة",a]);
  s.push(["👤","بيانات العميل",[["الاسم",d.name],["الهاتف",d.phone]]]);
  var l=[["العنوان",d.addr]]; if(d.link) l.push(["الموقع",d.link]);
  s.push(["📍","مكان الاستلام",l]);
  s.push(["🗓️","موعد المعاينة",[["اليوم",d.day],["الفترة",d.slot]]]);
  if (d.notes) s.push(["📝","ملاحظات",[["",d.notes]]]);
  return s;
}
function render(d, bold, esc){
  var L=["♻️ "+bold("طلب بيع خردة — ثروة"),"━━━━━━━━━━━━━━","🧾 "+bold("رقم الطلب:")+" #"+d.id];
  if (d.when) L.push("🕒 "+bold("وقت الطلب:")+" "+esc(d.when));
  L.push("");
  sections(d).forEach(function(s){
    L.push(s[0]+" "+bold(s[1]));
    s[2].forEach(function(r){L.push("   "+(r[0]?"▫️ "+r[0]+": ":"▫️ ")+esc(r[1]));});
    L.push("");
  });
  L.push("━━━━━━━━━━━━━━","شكراً لاختيارك ثروة 🌿");
  return L.join("\n");
}
var waText = function(d){return render(d,function(t){return "*"+t+"*";},function(t){return t;});};
var plainText = function(d){return render(d,function(t){return t;},function(t){return t;});};
var htmlEsc = function(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
var tgText = function(d){return render(d,function(t){return "<b>"+t+"</b>";},htmlEsc);};

/* ===== إرسال الطلب للوسيط (اللي بيبعته لتليجرام) ===== */
function sendTelegram(d, blobs){
  if (!ORDER_URL) return Promise.resolve(false);
  var fd=new FormData();
  fd.append("id", d.id);
  fd.append("text", tgText(d));
  if (geo){ fd.append("lat", geo.lat); fd.append("lng", geo.lng); }
  blobs.forEach(function(b,i){ fd.append("photo", b, "photo"+i+".jpg"); });
  return fetch(ORDER_URL, {method:"POST", body:fd})
    .then(function(r){ return r.ok; })
    .catch(function(){ return false; });
}

/* ===== رسائل الخطأ تحت الخانات ===== */
function showErr(el,msg){
  var f=el.closest(".field")||el.parentNode; f.classList.add("bad");
  var s=document.createElement("small"); s.className="fe"; s.setAttribute("role","alert"); s.textContent=msg; f.appendChild(s);
}
function clearErrs(){
  [].forEach.call(document.querySelectorAll(".field.bad"),function(f){f.classList.remove("bad");});
  [].forEach.call(document.querySelectorAll(".fe"),function(s){s.remove();});
}
/* لما العميل يبدأ يكتب أو يختار، نشيل الخطأ من الخانة دي */
function clearOne(el){
  var f=el.closest(".field"); if(!f||!f.classList.contains("bad")) return;
  f.classList.remove("bad"); var s=f.querySelector(".fe"); if(s) s.remove();
}
["name","phone","addr","qval"].forEach(function(id){$(id).addEventListener("input",function(){clearOne(this);});});
$("slots").addEventListener("click",function(){clearOne(this);});

/* ===== الإرسال ===== */
function normDigits(s){return s.replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c);});}
$("f").addEventListener("submit", function(e){
  e.preventDefault();
  var err=$("err"); err.textContent="";
  clearErrs();
  var name=$("name").value.trim(), phone=normDigits($("phone").value.trim()), addr=$("addr").value.trim();
  /* التحقق من الخانات: كل خانة ناقصة تتلوّن بالأحمر وتظهر تحتها رسالة */
  var first=null;
  function bad(el,msg){ showErr(el,msg); if(!first) first=el; }
  if (!name) bad($("name"),"لم تكتب اسمك، اكتب اسمك بالكامل.");
  if (!phone) bad($("phone"),"لم تكتب رقم الهاتف.");
  else {
    /* رقم الموبايل المصري: 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015 (ويقبل +20 أو 0020 قبله) */
    var ph=phone.replace(/[\s\-().]/g,"").replace(/^(\+?20|0020)/,"0");
    if (!/^\d+$/.test(ph)) bad($("phone"),"الرقم لازم يكون أرقام فقط.");
    else if (!/^01[0125]/.test(ph)) bad($("phone"),"الرقم لازم يبدأ بـ 010 أو 011 أو 012 أو 015.");
    else if (ph.length!==11) bad($("phone"),"الرقم لازم يكون 11 رقم، وأنت كتبت "+ph.length+" رقم.");
    else phone=ph;
  }
  if (!addr) bad($("addr"),"لم تكتب العنوان، اكتب العنوان بالتفصيل ليصلك المندوب.");
  if (!st.slot) bad($("slots"),"لم تختر الفترة المناسبة، اختر واحدة من الفترات.");
  if (st.qmode==="know" && !(parseFloat($("qval").value)>0)) bad($("qval"),"اكتب الكمية، أو اختر «لا أعرف الكمية».");
  if (first){
    err.textContent="فيه بيانات ناقصة، راجع الخانات الحمراء.";
    first.scrollIntoView({block:"center",behavior:"smooth"});
    if (first.focus && first.tagName!=="DIV") first.focus({preventScroll:true});
    return;
  }

  var when=""; try{when=new Date().toLocaleString("ar-EG",{timeZone:"Africa/Cairo",dateStyle:"medium",timeStyle:"short"});}catch(x){}
  var d={id:String(Date.now()).slice(-6), when:when, kind:kind.value, source:SOURCES[st.src], name:name, phone:phone, addr:addr,
         link:mapLink(), day:DAY.value, slot:st.slot, notes:$("notes").value.trim(), qty:"", price:"", est:""};
  var item = PRICES.filter(function(x){return x.n===d.kind;})[0];
  if (item) d.price = nf.format(item.p)+" ج/كجم";
  if (st.qmode==="dont") d.qty="غير معروفة";
  else if (st.qmode==="know" && parseFloat($("qval").value)>0){
    var q=parseFloat($("qval").value), u=$("qunit").value; d.qty=q+" "+u;
    if (item){var kg=u==="طن"?q*1000:q; d.est="≈ "+nf.format(kg*item.p)+" ج (إرشادي، والنهائي بعد المعاينة)";}
  }

  var wa="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(waText(d));
  /* فيسبوك بيكسل: نسجّل إن فيه طلب بيع اتبعت (مفيد للإعلانات) */
  try{ if (window.fbq) fbq("track","Lead",{content_name:d.kind, content_category:d.source}); }catch(x){}
  $("msg").textContent = plainText(d);
  $("wa").href = wa; $("ok").textContent=""; $("tgs").textContent="جاري فتح واتساب… لو لم يفتح اضغط الزر بالأسفل.";

  var btn=$("submit"), label=btn.querySelector("span"); btn.disabled=true; label.textContent="جاري إرسال طلبك…";
  var blobs=photoBlobs.slice();
  var timeout=new Promise(function(r){setTimeout(function(){r("timeout");},5000);});
  Promise.race([sendTelegram(d,blobs), timeout]).then(function(ok){
    if (ok===true) $("tgs").textContent="وصل طلبك لفريقنا ✓ — جاري فتح واتساب لإكمال الإرسال.";
  }).catch(function(){}).then(function(){
    btn.disabled=false; label.textContent="إرسال الطلب على واتساب";
    $("f").reset(); st.qmode=""; st.slot=""; geo=null; photoBlobs=[]; $("qrow").hidden=true; updateCalc();
    [].forEach.call(document.querySelectorAll("[data-q]"),function(o){o.setAttribute("aria-pressed","false");});
    $("phtxt").textContent="إضافة صور للخردة (اختياري)"; setLoc("",'اختياري، لكنه يساعد المندوب يوصلك أسرع.'); $("locBtnTxt").textContent="تحديد موقعي تلقائياً"; $("locManual").value=""; $("locManual").hidden=true;
    setSrc("house"); DAY.selectedIndex=1; drawSlots();
    location.hash="#done";
    window.location.href=wa;
  });
});

$("copy").addEventListener("click", function(){
  var ok=$("ok");
  function fb(){var r=document.createRange();r.selectNodeContents($("msg"));var s=getSelection();s.removeAllRanges();s.addRange(r);ok.textContent="حددنا الرسالة، انسخها من الجهاز.";}
  try{navigator.clipboard.writeText($("msg").textContent).then(function(){ok.textContent="تم نسخ الرسالة ✓";},fb);}catch(x){fb();}
});

$("tel").textContent=PHONE_SHOWN; $("telA").href="tel:"+PHONE_SHOWN;
$("wa2").href="https://wa.me/"+WA_NUMBER;

/* ===== التنقل ===== */
var screens=["home","prices","sell","done","contact","about"], tabbed={home:1,prices:1,sell:0,contact:1,about:1};
function route(){
  var h=(location.hash||"#home").slice(1).split("/"), s=h[0];
  if (screens.indexOf(s)<0) s="home";
  if (s==="sell" && h[1]){
    var a=h[1];
    if (a.indexOf("house-")===0){setSrc("house"); var it=PRICES.filter(function(x){return x.k===a.slice(6);})[0]; if(it) kind.value=it.n; updateCalc();}
    else if (SOURCES[a]){setSrc(a); if(a==="recycle") kind.value="مواد أخرى قابلة لإعادة التدوير";}
  }
  screens.forEach(function(n){$("s-"+n).hidden=(n!==s);});
  var showTabs = s!=="sell" && s!=="done";
  $("tabs").hidden=!showTabs; $("app").classList.toggle("noTabs",!showTabs);
  [].forEach.call($("tabs").querySelectorAll("a"),function(a){if(a.dataset.t===s)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if (s==="sell") drawSlots();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route); route();
setTimeout(function(){var sp=$("splash");sp.classList.add("out");setTimeout(function(){sp.remove();},600);},1100);

/* ===== الأسعار الحيّة من Firebase =====
   الأسعار الثابتة فوق (PRICES) بتفضل احتياطي: لو الاتصال فشل أو القاعدة فاضية بيتعرضوا هما. */
var FB_CONFIG = {
  apiKey: "AIzaSyDp8F8PL-lGGtXCjBzb4vMa6B4L0daBrKY",
  authDomain: "tharwa-46730.firebaseapp.com",
  projectId: "tharwa-46730",
  storageBucket: "tharwa-46730.firebasestorage.app",
  messagingSenderId: "499397223322",
  appId: "1:499397223322:web:1124f4bb4dbfe80918d023"
};
var DEFAULT_PRICES = PRICES.slice();

/* بيحوّل مستند Firestore لنفس شكل عنصر PRICES. الصورة واللون والوصف بتتاخد من الخامة الثابتة لو الاسم أو التصنيف مطابق. */
function mapDoc(id, d){
  var base = DEFAULT_PRICES.filter(function(x){return x.n===d.name;})[0] || DEFAULT_PRICES.filter(function(x){return x.n===d.category;})[0] || {};
  var p = Number(d.price); if (d.unit==="طن") p = p/1000;   /* التطبيق كله بالكيلو */
  var clean = function(t){return String(t||"").replace(/["'<>]/g,"");};
  var okImg = function(t){t=clean(t);return /^(data:image\/|\.\/|https?:\/\/)/.test(t)?t:"";};
  return {k:id, n:d.name, p:p, bg:base.bg||"#eef1f3", d:clean(d.desc)||base.d||clean(d.category), img:okImg(d.img)||base.img||"", ic:base.k, c:d.category||""};
}
function applyLive(list, updated){
  if (!list.length) return;
  PRICES = list;
  if (updated) PRICES_UPDATED = updated;
  renderPrices(); fillPcKind(); fillKind(); pcCalc(); updateCalc();
}
function fromSnapshot(snap){
  var list=[], latest=0;
  snap.forEach(function(s){
    var d=s.data();
    if (!d || !d.name || !(Number(d.price)>0)) return;       /* نخفي الأصناف اللي سعرها صفر أو ناقص */
    list.push(mapDoc(s.id, d));
    var t = d.updatedAt && d.updatedAt.toMillis ? d.updatedAt.toMillis() : 0;
    if (t>latest) latest=t;
  });
  list.sort(function(a,b){return a.c.localeCompare(b.c,"ar") || a.n.localeCompare(b.n,"ar");});
  var upd="";
  if (latest){ try{upd=new Date(latest).toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Cairo"});}catch(x){} }
  return {list:list, updated:upd};
}
(function(){
  /* آخر أسعار اتحمّلت: تظهر فوراً قبل ما الاتصال يخلص */
  try{
    var c = JSON.parse(localStorage.getItem("tharwa_prices")||"null");
    if (c && c.list && c.list.length) applyLive(c.list, c.updated);
  }catch(x){}
  var B = "https://www.gstatic.com/firebasejs/10.14.1/";
  Promise.all([import(B+"firebase-app.js"), import(B+"firebase-firestore.js")]).then(function(m){
    var fs = m[1], db = fs.getFirestore(m[0].initializeApp(FB_CONFIG));
    /* فلتر واحد بس (active) عشان مايحتاجش Index، والترتيب بيتم هنا في الكود */
    fs.onSnapshot(fs.query(fs.collection(db,"prices"), fs.where("active","==",true)), function(snap){
      var r = fromSnapshot(snap);
      applyLive(r.list, r.updated);
      try{ if (r.list.length) localStorage.setItem("tharwa_prices", JSON.stringify(r)); }catch(x){}
    }, function(){});
  }).catch(function(){});
})();
