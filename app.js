(function(){
"use strict";
var CFG=window.SHOP_CONFIG,P=window.PRODUCTS,CATS=window.CATS,COLORS=window.COLORS,VIEWS=window.VIEWS;
var $app=document.getElementById("app");
var eur=function(n){return n.toFixed(2).replace(".",",")+" €";};
var byId=function(id){return P.filter(function(p){return p.id===id;})[0];};

/* ---------- Parameter aus Qualtrics (danach aus der Adresszeile entfernen) ---------- */
var qs=new URLSearchParams(location.search);
var stored=null;
if(!(qs.get("pid")||qs.get("group")||qs.get("reset"))){try{stored=JSON.parse(sessionStorage.getItem("ts_state")||"null");}catch(e){}}
var S=stored||{pid:qs.get("pid")||"",group:(qs.get("group")||"").toUpperCase(),test:false,cart:[],insInit:null,ins:false,insToggles:0,blocked:0,
  shopStart:null,cartTime:0,viewed:[],pageLog:[],order:null,ret:qs.get("ret")||""};
if(!stored){
  if(S.group!=="A"&&S.group!=="B"){S.group=Math.random()<.5?"A":"B";S.test=true;}
  if(!S.pid){S.pid="TEST"+Date.now().toString(36);S.test=true;}
}
function save(){try{sessionStorage.setItem("ts_state",JSON.stringify(S));}catch(e){}}
if(location.search){history.replaceState(null,"",location.pathname+(location.hash||""));}
save();

/* ---------- Tracking ---------- */
var pageEnter=Date.now(),pageKey="";
function leavePage(){var dt=(Date.now()-pageEnter)/1000;if(pageKey){S.pageLog.push([pageKey,Math.round(dt*10)/10]);if(pageKey==="cart")S.cartTime+=dt;}pageEnter=Date.now();}

/* ---------- Bilder ---------- */
function imgSrc(p,v){return "img/"+p.img+"_"+v+".jpg";}
function viewsOf(p){return p.type==="hp"?window.VIEWS:p.views;}
function thumb(p,v){v=v||(p.life?"life":"main");return '<img class="'+(v==="life"?"":"contain")+'" src="'+imgSrc(p,v)+'" alt="'+p.name+'">';}
function colname(p){return p.type==="hp"?COLORS[p.col].name:p.colname;}
function stars(r,n){if(CFG.showRatings===false)return "";var f=Math.round(r),s="";for(var i=1;i<=5;i++)s+=i<=f?"★":"☆";return '<span class="stars">'+s+'<small>'+String(r).replace(".",",")+' ('+n+')</small></span>';}
function deliveryDate(){
  var d=new Date(),add=2;while(add>0){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)add--;}
  var T=["So","Mo","Di","Mi","Do","Fr","Sa"],M=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
  return T[d.getDay()]+", "+d.getDate()+". "+M[d.getMonth()];
}

/* ---------- Icons ---------- */
var I={
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>',
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6.500" cy="17.500" r="1.800"/><circle cx="17.500" cy="17.500" r="1.800"/></svg>',
 ret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.200M4 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="m8.500 12 2.500 2.500 4.500-5"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.500 4.500 4.500L19 7"/></svg>',
 logo:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.500 2 5 13.500h5.500L9.500 22 19 10h-5.500z"/></svg>'
};
function cartCount(){return S.cart.length;}

/* ---------- Pop-up ---------- */
function modal(title,text){
  var o=document.createElement("div");o.className="ovl";
  o.innerHTML='<div class="mdl" role="dialog" aria-modal="true"><h2>'+title+'</h2><p style="margin:0 0 20px">'+text+'</p><button class="btn" id="mok">Verstanden</button></div>';
  document.body.appendChild(o);
  var close=function(){if(o.parentNode)o.parentNode.removeChild(o);};
  o.querySelector("#mok").onclick=close;o.onclick=function(e){if(e.target===o)close();};
  o.querySelector("#mok").focus();
}

/* ---------- Layout ---------- */
function header(active){
  var nav='<a href="#/" class="'+(active==="home"?"on":"")+'">Alle Kategorien</a>';
  for(var k in CATS)nav+='<a href="#/c/'+k+'" class="'+(active===k?"on":"")+'">'+CATS[k]+'</a>';
  return '<div class="util"><div class="wrap"><span>'+I.truck+'Kostenloser Versand ab 50 €</span><span>'+I.ret+'30 Tage Rückgaberecht</span><span>'+I.lock+'Sicher bezahlen</span></div></div>'+
  '<header class="top"><div class="wrap"><div class="bar"><a class="logo" href="#/"><i>'+I.logo+'</i>'+CFG.shopName+'</a>'+
  '<form class="search" id="sf">'+I.search+'<input id="q" placeholder="Produkte oder Kategorien suchen …" autocomplete="off"></form>'+
  '<div class="icons"><span class="ibtn">'+I.user+'<span>Konto</span></span><span class="ibtn">'+I.heart+'<span>Merkzettel</span></span>'+
  '<a class="ibtn" href="#/cart" aria-label="Warenkorb">'+I.cart+(cartCount()?'<b class="badge">'+cartCount()+'</b>':'')+'<span>Warenkorb</span></a></div></div>'+
  '<nav class="cats">'+nav+'</nav></div></header>';
}
function footer(){
  return '<footer><div class="wrap"><div class="cols"><div><div class="logo" style="color:#fff;margin-bottom:12px"><i style="background:#1d2d4d">'+I.logo+'</i>'+CFG.shopName+'</div><p>Kopfhörer, Lautsprecher und Zubehör – einfach bestellt, schnell geliefert.</p></div>'+
  '<div><h4>Kundenservice</h4><ul><li>Versand &amp; Lieferung</li><li>Rückgabe &amp; Widerruf</li><li>Zahlungsarten</li><li>Kontakt</li></ul></div>'+
  '<div><h4>Über uns</h4><ul><li>Unternehmen</li><li>Impressum</li><li>Datenschutz</li><li>AGB</li></ul></div>'+
  '<div><h4>Sicher einkaufen</h4><ul><li>SSL-verschlüsselt</li><li>30 Tage Rückgaberecht</li><li>Zahlung auf Rechnung</li></ul></div></div>'+
  '<div class="fine">© '+CFG.shopName+' · Fiktiver Shop für eine wissenschaftliche Studie (LMU München). Alle Bestellungen sind simuliert.</div></div></footer>';
}
function shell(active,inner){
  var tb=S.test?'<div class="testbanner"><b>Testmodus</b> – Gruppe '+S.group+' (zufällig, weil der Link keine Qualtrics-Parameter hatte). Teilnehmende sehen dieses Banner nicht.</div>':"";
  $app.innerHTML=tb+header(active)+'<main><div class="wrap">'+inner+'</div></main>'+footer();
  var f=document.getElementById("sf");
  if(f)f.addEventListener("submit",function(e){e.preventDefault();var v=document.getElementById("q").value.trim();if(v)location.hash="#/s/"+encodeURIComponent(v);});
}

/* ---------- Seiten ---------- */
function card(p){
  var alt='<img class="alt'+(p.type==="hp"?"":" contain")+'" src="'+imgSrc(p,p.type==="hp"?"front":(p.life?"main":"t1"))+'" alt="" loading="lazy">';
  var sub=p.type==="hp"?p.sub+' · '+colname(p):p.sub;
  return '<a class="card" href="#/p/'+p.id+'"><div class="im">'+thumb(p)+alt+'</div><div class="body"><span class="pname">'+p.name+'</span><span class="psub">'+sub+'</span>'+stars(p.rating,p.n)+'<span class="price">'+eur(p.price)+'</span><span class="ship">Kostenloser Versand</span></div></a>';
}
function viewBriefing(){
  $app.innerHTML='<div class="wrap"><div class="brief"><div class="panel"><div class="logo" style="margin-bottom:16px"><i>'+I.logo+'</i>'+CFG.shopName+'</div>'+
  '<h1 style="font-size:27px">Ihre Aufgabe</h1><p>Stellen Sie sich vor, Sie möchten sich <b>neue Over-Ear-Kopfhörer</b> kaufen. Sie besuchen dazu den Onlineshop „'+CFG.shopName+'“.</p>'+
  '<ol><li>Schauen Sie sich im Shop um, so wie Sie es auch sonst tun würden.</li><li>Wählen Sie <b>einen</b> Kopfhörer aus, der Ihnen zusagt, und legen Sie ihn in den Warenkorb.</li><li>Schließen Sie die Bestellung im Warenkorb ab.</li></ol>'+
  '<p class="note">Die Bestellung ist <b>simuliert</b>: Es werden keine Zahlung und keine persönlichen Daten benötigt. Danach geht es mit einem kurzen Fragebogen weiter. Ihre Angaben werden anonym ausgewertet.</p>'+
  '<p style="margin:24px 0 0"><button class="btn green" id="go" style="padding:13px 28px;font-size:16px">Zum Shop</button></p></div></div></div>';
  document.getElementById("go").onclick=function(){S.shopStart=Date.now();save();location.hash="#/";};
}
function viewHome(){
  var k1=byId("k1"),tiles="";
  for(var k in CATS){var p=P.filter(function(x){return x.cat===k;})[0];var n=P.filter(function(x){return x.cat===k;}).length;
    var tp=P.filter(function(x){return x.cat===k&&x.tile;})[0]||p;tiles+='<a class="tile" href="#/c/'+k+'"><div class="im">'+thumb(tp,tp.tile===true?"life":tp.tile)+'</div><span>'+CATS[k]+'</span><small>'+n+' Artikel</small></a>';}
  shell("home",
   '<section class="hero"><div class="txt"><div class="eyebrow">Neu im Shop</div><h1>Dein Sound.<br>Dein Style.</h1><p>Kopfhörer, Lautsprecher und Zubehör für jeden Moment.</p><a class="btn green" href="#/c/kopfhoerer" style="padding:13px 26px;font-size:16px">Jetzt entdecken '+'→'+'</a></div><div class="img"><img src="'+imgSrc(k1,"main")+'" alt="Over-Ear Kopfhörer"></div></section>'+
   '<div class="usp"><div>'+I.truck+'<span><b>Gratis Versand</b>ab 50 €</span></div><div>'+I.ret+'<span><b>30 Tage</b>Rückgaberecht</span></div><div>'+I.lock+'<span><b>Sichere</b>Zahlung</span></div><div class="g">'+I.shield+'<span><b>Geprüfte</b>Qualität</span></div></div>'+
   '<h2>Kategorien</h2><div class="tiles">'+tiles+'</div>'+
   '<h2>Kopfhörer im Überblick</h2><div class="grid four">'+P.filter(function(x){return x.cat==="kopfhoerer";}).slice(0,4).map(card).join("")+'</div>');
}
function viewList(cat){
  var sort=sessionStorage.getItem("ts_sort")||"pop";
  var cf=[];try{cf=JSON.parse(sessionStorage.getItem("ts_cf")||"[]");}catch(e){}
  var items=P.filter(function(p){return p.cat===cat;});
  if(cat==="kopfhoerer"&&cf.length)items=items.filter(function(p){return cf.indexOf(p.col)>-1;});
  if(sort==="asc")items.sort(function(a,b){return a.price-b.price;});
  if(sort==="desc")items.sort(function(a,b){return b.price-a.price;});
  if(sort==="rating")items.sort(function(a,b){return b.rating-a.rating;});
  var side="";
  if(cat==="kopfhoerer"){
    var cl="";for(var c in COLORS)cl+='<label><input type="checkbox" data-cf="'+c+'"'+(cf.indexOf(c)>-1?" checked":"")+'><span class="dot" style="background:'+COLORS[c].hex+'"></span>'+COLORS[c].name+'</label>';
    side='<aside class="side"><div class="grp"><h3>Kategorie</h3><label><input type="checkbox" checked disabled>Over-Ear</label></div><div class="grp"><h3>Farbe</h3>'+cl+'</div><div class="grp"><h3>Anschluss</h3><label><input type="checkbox" checked disabled>Bluetooth</label></div></aside>';
  }
  shell(cat,'<div class="crumbs"><a href="#/">Startseite</a> › '+CATS[cat]+'</div>'+
   '<div class="listhead"><h1>'+CATS[cat]+' <small>('+items.length+' Ergebnisse)</small></h1><label>Sortieren nach: <select id="sort"><option value="pop">Beliebtheit</option><option value="asc">Preis aufsteigend</option><option value="desc">Preis absteigend</option><option value="rating">Bewertung</option></select></label></div>'+
   '<div class="'+(side?"layout":"")+'">'+side+'<div class="grid">'+items.map(card).join("")+'</div></div>');
  var s=document.getElementById("sort");s.value=sort;s.onchange=function(){try{sessionStorage.setItem("ts_sort",s.value);}catch(e){}route();};
  $app.querySelectorAll("[data-cf]").forEach(function(b){b.onchange=function(){
    var l=[];$app.querySelectorAll("[data-cf]").forEach(function(x){if(x.checked)l.push(x.dataset.cf);});
    try{sessionStorage.setItem("ts_cf",JSON.stringify(l));}catch(e){}route();};});
}
function viewSearch(q){
  var ql=q.toLowerCase();
  var items=P.filter(function(p){return (p.name+" "+p.sub+" "+colname(p)+" "+CATS[p.cat]).toLowerCase().indexOf(ql)>-1;});
  shell("",'<div class="crumbs"><a href="#/">Startseite</a> › Suche</div><h1>Suchergebnisse für „'+q.replace(/[<>&"]/g,"")+'“ <small class="note">('+items.length+')</small></h1><div style="height:16px"></div>'+(items.length?'<div class="grid">'+items.map(card).join("")+'</div>':'<p>Keine Treffer.</p>'));
}
var HLI={
 batt:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="10" width="23" height="12" rx="3"/><path d="M29 14v4M8 14v4M13 14v4M18 14v4"/></svg>',
 bolt:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="16" cy="16" r="12"/><path d="M17.500 7 10 17h5l-1 8 8-11h-5z"/></svg>',
 wave:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 13v6M10 9v14M14 5v22M18 11v10M22 8v16M26 13v6"/></svg>',
 bt:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 14 10-7 6V5l7 6L9 21"/></svg>',
 fold:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 20v-4a10 10 0 0 1 20 0v4"/><rect x="4" y="18" width="5" height="8" rx="2"/><rect x="23" y="18" width="5" height="8" rx="2"/></svg>',
 feather:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M26 6c-10 0-16 6-16 14l-3 6M26 6c0 8-6 14-14 14M12 20h8"/></svg>'
};
function viewProduct(id){
  var p=byId(id);if(!p){location.hash="#/";return;}
  if(S.viewed.indexOf(id)<0)S.viewed.push(id);save();
  var hp=p.type==="hp",V=viewsOf(p);
  var gal='<div class="gallery"><div class="thumbs">'+V.map(function(v,i){return '<button class="'+(i===0?"on":"")+'" data-v="'+v+'" aria-label="Ansicht '+(i+1)+'"><img class="'+((v==="main"||(!hp&&v!=="life"))?"contain":"")+'" src="'+imgSrc(p,v)+'" alt=""></button>';}).join("")+'</div><div class="stage"><img id="stage" class="contain" src="'+imgSrc(p,"main")+'" alt="'+p.name+'"></div></div>';
  var sw="";
  if(hp){sw='<div><div class="note" style="margin-bottom:6px">Farbe: <b style="color:var(--ink)">'+colname(p)+'</b></div><div class="swatches">'+
    P.filter(function(x){return x.type==="hp"&&x.model===p.model;}).map(function(x){return '<a class="sw'+(x.id===p.id?" on":"")+'" href="#/p/'+x.id+'" title="'+colname(x)+'" aria-label="'+colname(x)+'" style="background:'+COLORS[x.col].hex+'"></a>';}).join("")+'</div></div>';}
  else{sw='<div class="note">Farbe: <b style="color:var(--ink)">'+colname(p)+'</b></div>';}
  var feat='<ul class="feat">'+p.feat.map(function(f){return '<li>'+f+'</li>';}).join("")+'</ul>';
  var spec='<table class="spec">'+p.spec.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join("")+'</table>';
  var hl=hp?'<div class="hl">'+p.hl.map(function(h){return '<div>'+HLI[h[0]]+'<span>'+h[1]+'</span></div>';}).join("")+'</div>':"";
  shell(p.cat,'<div class="crumbs"><a href="#/">Startseite</a> › <a href="#/c/'+p.cat+'">'+CATS[p.cat]+'</a> › '+p.name+'</div>'+
   '<div class="detail">'+gal+'<div class="info"><h1>'+p.name+'</h1><div class="psub">'+p.sub+'</div>'+
   '<div class="ratingline">'+stars(p.rating,p.n)+'</div>'+sw+
   '<div class="buybox" style="margin-top:16px"><div class="price">'+eur(p.price)+'</div><div class="note">inkl. MwSt., kostenloser Versand</div>'+
   '<div class="stock">Auf Lager</div><div class="deliv">Lieferung bis <b>'+deliveryDate()+'</b></div>'+
   '<button class="btn green wide" id="add">'+I.cart+' In den Warenkorb</button><a class="btn dark wide" href="#/c/'+p.cat+'">Weiter stöbern</a>'+
   '<div class="trust"><span>'+I.ret+' 30 Tage Rückgaberecht</span><span>'+I.lock+' Sichere Zahlung</span><span class="g">'+I.shield+' Geprüfte Qualität</span></div></div>'+feat+'</div></div>'+hl+
   '<div class="acc"><details open><summary>Beschreibung</summary><div class="in">'+p.desc+'</div></details>'+
   '<details><summary>Technische Daten</summary><div class="in">'+spec+'</div></details></div>');
  var st=document.getElementById("stage");
  $app.querySelectorAll("[data-v]").forEach(function(b){b.onclick=function(){
    $app.querySelectorAll("[data-v]").forEach(function(x){x.classList.remove("on");});b.classList.add("on");st.src=imgSrc(p,b.dataset.v);st.className=(b.dataset.v==="main"||(!hp&&b.dataset.v!=="life"))?"contain":"";};});
  document.getElementById("add").onclick=function(){
    if(p.cat!=="kopfhoerer"){
      S.blocked++;save();
      modal("Bitte beachten Sie Ihre Aufgabe","Ihre Aufgabe war es, <b>einen Over-Ear-Kopfhörer</b> zu kaufen. Bitte legen Sie nur einen Kopfhörer in den Warenkorb.");return;}
    if(S.cart.length){
      S.blocked++;save();
      modal("Es ist bereits ein Kopfhörer im Warenkorb","Ihre Aufgabe war es, <b>einen</b> Kopfhörer zu kaufen. Wenn Sie einen anderen wählen möchten, entfernen Sie zuerst den Kopfhörer im Warenkorb.");return;}
    S.cart.push({id:id,qty:1});save();location.hash="#/cart";
  };
}
function totals(){
  var sub=S.cart.reduce(function(a,c){return a+byId(c.id).price*c.qty;},0);
  var ins=S.ins&&S.cart.length?CFG.insurancePrice:0;
  return {sub:sub,ins:ins,total:sub+ins};
}
function viewCart(){
  if(S.insInit===null){S.insInit=(S.group==="B");S.ins=S.insInit;save();}   /* Gruppe B: vorausgewählt */
  if(!S.cart.length){shell("",'<h1>Warenkorb</h1><div class="panel" style="margin-top:18px;max-width:520px"><p style="margin:0 0 16px">Ihr Warenkorb ist leer.</p><a class="btn green" href="#/c/kopfhoerer">Zu den Kopfhörern</a></div>');return;}
  var t=totals();
  var lines=S.cart.map(function(c){var p=byId(c.id);return '<div class="line"><div class="th">'+thumb(p,"main")+'</div><div class="grow"><b>'+p.name+'</b><div class="psub">'+p.sub+'</div><div class="psub">Farbe: '+colname(p)+' · Menge: 1</div><div class="ship" style="margin-top:4px">Auf Lager · Lieferung bis '+deliveryDate()+'</div></div><div style="text-align:right"><b style="font-size:17px">'+eur(p.price*c.qty)+'</b><br><button class="rm" data-rm="'+p.id+'">Entfernen</button></div></div>';}).join("");
  shell("",'<h1 style="margin-bottom:18px">Warenkorb</h1><div class="cartwrap"><div class="panel">'+lines+'</div>'+
   '<aside class="panel sum"><h2>Zusammenfassung</h2><div class="row"><span>Zwischensumme</span><span>'+eur(t.sub)+'</span></div><div class="row"><span>Versand</span><span>kostenlos</span></div>'+
   '<div class="offer"><label><input type="checkbox" id="ins"'+(S.ins?" checked":"")+'><span><b>Geräteversicherung hinzufügen</b><span class="note">Schutz bei Sturz- und Flüssigkeitsschäden · 24 Monate</span></span><span class="p">+ '+eur(CFG.insurancePrice)+'</span></label></div>'+
   (t.ins?'<div class="row"><span>Geräteversicherung</span><span>'+eur(t.ins)+'</span></div>':'')+
   '<div class="row tot"><span>Gesamtbetrag</span><span>'+eur(t.total)+'</span></div><div class="note" style="margin-top:2px">inkl. MwSt.</div>'+
   '<button class="btn green wide" id="order" style="font-size:16px;padding:13px 20px">Bestellung abschließen</button><a class="btn dark wide" href="#/c/kopfhoerer" style="margin-top:10px">Weiter stöbern</a>'+
   '<div class="pay"><span>Rechnung</span><span>PayPal</span><span>Kreditkarte</span><span>Lastschrift</span></div><p class="note" style="margin:12px 0 0">Simulierte Bestellung – es erfolgt keine Zahlung.</p></aside></div>');
  document.getElementById("ins").onchange=function(e){S.ins=e.target.checked;S.insToggles++;save();viewCart();};
  $app.querySelectorAll("[data-rm]").forEach(function(b){b.onclick=function(){S.cart=S.cart.filter(function(c){return c.id!==b.dataset.rm;});save();viewCart();};});
  document.getElementById("order").onclick=function(){
    leavePage();pageKey="";var t=totals();
    S.order={items:S.cart.map(function(c){return c.id+"x"+c.qty;}).join(","),ins:S.ins?1:0,total:t.total.toFixed(2),tShop:Math.round((Date.now()-(S.shopStart||Date.now()))/1000)};
    save();location.hash="#/done";
  };
}
function outData(){
  var o=S.order||{};
  return {pid:S.pid,group:S.group,ins:o.ins,insInit:S.insInit?1:0,insToggles:S.insToggles,nBlocked:S.blocked,items:o.items,total:o.total,
          tShop:o.tShop,tCart:Math.round(S.cartTime),nViewed:S.viewed.length,viewed:S.viewed.join(",")};
}
function viewDone(){
  if(!S.order){location.hash="#/";return;}
  var lines=S.cart.map(function(c){var p=byId(c.id);return '<div class="line"><div class="th" style="width:84px;height:84px">'+thumb(p,"main")+'</div><div class="grow"><b>'+p.name+'</b><div class="psub">Farbe: '+colname(p)+' · Menge '+c.qty+'</div></div><b>'+eur(p.price*c.qty)+'</b></div>';}).join("");
  var ins=S.order.ins?'<div class="line"><div class="grow"><b>Geräteversicherung</b></div><b>'+eur(CFG.insurancePrice)+'</b></div>':"";
  var d=outData(),url=CFG.returnUrl||"";
  if(!url&&S.ret){try{var u=new URL(S.ret);if(/(^|\.)qualtrics\.com$/.test(u.hostname))url=S.ret;}catch(e){}}
  var link="";
  if(url){var q=new URLSearchParams();for(var k in d){q.set(k,d[k]===undefined?"":d[k]);}link=url+(url.indexOf("?")>-1?"&":"?")+q.toString();}
  shell("",'<div class="done"><div class="ok">'+I.check+'</div><h1>Vielen Dank für Ihre Bestellung!</h1><p>Dies war eine simulierte Bestellung.<br>Es wurde keine Zahlung durchgeführt.</p>'+
   '<div class="panel"><h2 style="margin:0 0 6px;font-size:19px">Ihre Bestellung</h2>'+lines+ins+'<div class="line"><div class="grow"><b style="font-size:19px">Gesamtbetrag</b><div class="note">inkl. MwSt.</div></div><b style="font-size:22px">'+eur(parseFloat(S.order.total))+'</b></div></div>'+
   (link?'<a class="btn green wide" style="font-size:16px;padding:14px 20px" href="'+link+'">Weiter zum Fragebogen →</a>':
    '<button class="btn wide" disabled>Weiter zum Fragebogen →</button><p class="note" style="margin-top:14px"><b>Testmodus:</b> In <code>config.js</code> ist noch kein Qualtrics-Link eingetragen. Diese Daten würden übergeben:</p><pre class="dbg">'+JSON.stringify(d,null,2)+'</pre>')+'</div>');
}

/* ---------- Router ---------- */
function route(){
  leavePage();
  var h=(location.hash||"#/").replace(/^#/,""),m;
  window.scrollTo(0,0);
  if(!S.shopStart&&h!=="/done"){pageKey="briefing";viewBriefing();return;}
  if(h==="/"||h===""){pageKey="home";viewHome();}
  else if((m=h.match(/^\/c\/(\w+)/))&&CATS[m[1]]){pageKey="list:"+m[1];viewList(m[1]);}
  else if((m=h.match(/^\/p\/(\w+)/))){pageKey="product:"+m[1];viewProduct(m[1]);}
  else if((m=h.match(/^\/s\/(.+)/))){pageKey="search";viewSearch(decodeURIComponent(m[1]));}
  else if(h==="/cart"){pageKey="cart";viewCart();}
  else if(h==="/done"){pageKey="done";viewDone();}
  else{pageKey="home";viewHome();}
}
window.addEventListener("hashchange",route);
route();
})();
