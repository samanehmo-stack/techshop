/* Produktdaten.
   Kontrolle laut Betreuerin: keine Marken; Kopfhörer unterscheiden sich nur in Farbe/Modell/Bewertung.
   Zwei Modelle: "Standard" (5 Farben, 30 h Akku) und "Premium" (2 Farben, 80 h Akku, ANC).
   Reihenfolge ist fest und für alle Teilnehmenden gleich. Bilder: img/<img>_<ansicht>.jpg */
window.COLORS = {
  schwarz:{name:"Schwarz",hex:"#1c1c1f"},
  weiss:{name:"Weiß",hex:"#e6e1d6"},
  blau:{name:"Nachtblau",hex:"#25375f"},
  gruen:{name:"Salbeigrün",hex:"#8c9c84"},
  lila:{name:"Flieder",hex:"#b4a6d6"},
  creme:{name:"Creme",hex:"#cbbca4"}
};
window.VIEWS = ["main","front","fold","cush","btn"];            /* Ansichten der Kopfhörer */
window.VIEWS_PHOTO = ["main","t1","t2","t3","t4"];               /* Ansichten der übrigen Produkte */
var STD_HL=[["batt","Bis zu 30 Stunden<br>Akkulaufzeit"],["bt","Bluetooth 5.3"],["fold","Faltbares<br>Design"],["feather","Hoher<br>Tragekomfort"]];
var PRE_HL=[["batt","Bis zu 80 Stunden<br>Akkulaufzeit"],["bolt","Schnellladen<br>(10 Min = 8 Std)"],["wave","Aktive Geräusch-<br>unterdrückung (ANC)"],["fold","Faltbares<br>Design"],["feather","Hoher<br>Tragekomfort"]];
var STD={model:"std",name:"Over-Ear Kopfhörer",sub:"Bluetooth, 30 h Akku",hl:STD_HL,
  feat:["Over-Ear-Bauform mit weichen Ohrpolstern","Bluetooth 5.3, kabelloser Betrieb","Bis zu 30 Stunden Akkulaufzeit","Faltbar, inkl. USB-C-Ladekabel"],
  desc:"Kabellose Over-Ear-Kopfhörer für Alltag und Reise. Die weichen Ohrpolster sitzen auch bei langem Tragen bequem, der Bügel lässt sich platzsparend zusammenklappen. Mit bis zu 30 Stunden Akkulaufzeit begleiten sie dich durch die ganze Woche.",
  spec:[["Bauform","Over-Ear, geschlossen"],["Verbindung","Bluetooth 5.3"],["Akkulaufzeit","bis zu 30 Stunden"],["Ladezeit","ca. 2 Stunden (USB-C)"],["Geräuschunterdrückung","–"],["Gewicht","ca. 260 g"],["Lieferumfang","Kopfhörer, USB-C-Kabel"]]};
var PRE={model:"pre",name:"Over-Ear Kopfhörer Premium",sub:"Bluetooth, ANC, 80 h Akku",hl:PRE_HL,
  feat:["Aktive Geräuschunterdrückung (ANC)","Bis zu 80 Stunden Akkulaufzeit","Schnellladen: 10 Minuten = 8 Stunden","Faltbar, inkl. Hartschalen-Etui und USB-C-Kabel"],
  desc:"Premium-Kopfhörer mit aktiver Geräuschunterdrückung und bis zu 80 Stunden Akkulaufzeit. Der Stoffbügel und die weichen Ohrpolster sorgen für hohen Tragekomfort, und beim Schnellladen reichen 10 Minuten für 8 Stunden Musik. Faltbar und im Etui gut zu verstauen.",
  spec:[["Bauform","Over-Ear, geschlossen"],["Verbindung","Bluetooth 5.3"],["Akkulaufzeit","bis zu 80 Stunden"],["Ladezeit","ca. 2 Stunden, Schnellladen 10 Min = 8 Std"],["Geräuschunterdrückung","Aktiv (ANC)"],["Gewicht","ca. 275 g"],["Lieferumfang","Kopfhörer, Hartschalen-Etui, USB-C-Kabel"]]};
function hp(base,o){var r={cat:"kopfhoerer",type:"hp",price:o.price,rating:o.rating,n:o.n,id:o.id,col:o.col,img:o.img};for(var k in base)r[k]=base[k];return r;}
window.PRODUCTS = [
  hp(STD,{id:"k1",col:"schwarz",img:"schwarz",price:79.99,rating:4.5,n:128}),
  hp(PRE,{id:"p1",col:"creme",img:"premcreme",price:89.99,rating:4.7,n:64}),
  hp(STD,{id:"k2",col:"weiss",img:"weiss",price:79.99,rating:4.6,n:141}),
  hp(STD,{id:"k3",col:"blau",img:"blau",price:79.99,rating:4.5,n:97}),
  hp(PRE,{id:"p2",col:"schwarz",img:"premschwarz",price:89.99,rating:4.7,n:58}),
  hp(STD,{id:"k4",col:"gruen",img:"gruen",price:79.99,rating:4.4,n:86}),
  hp(STD,{id:"k5",col:"lila",img:"lila",price:79.99,rating:4.5,n:73}),
  /* übrige Kategorien: nur Kulisse */
  {id:"l1",life:true,tile:true,views:["main", "life", "t1"],cat:"lautsprecher",type:"photo",img:"zyl",colname:"Schwarz",name:"Bluetooth-Lautsprecher Zylinder",sub:"Tragbar, wasserfest, 360°-Sound",price:59.99,rating:4.6,n:174,
   feat:["360°-Sound mit Leuchtring","Wasserfest, mit Trageschlaufe","Bis zu 20 Stunden Akkulaufzeit"],desc:"Kompakter Bluetooth-Lautsprecher mit Stoffbezug und Rundum-Klang für Zuhause und unterwegs.",spec:[["Bauform","Zylinder, Stoffbezug"],["Verbindung","Bluetooth 5.3"],["Akkulaufzeit","bis zu 20 Stunden"],["Schutzart","wasserfest"]]},
  {id:"l2",life:true,views:["main", "life", "t1"],cat:"lautsprecher",type:"photo",img:"retro",colname:"Schwarz",name:"Bluetooth-Lautsprecher Retro",sub:"Kunstleder, Metall-Regler",price:79.99,rating:4.5,n:92,
   feat:["Retro-Design mit Metall-Reglern","Bezug in Lederoptik","Bis zu 16 Stunden Akkulaufzeit"],desc:"Lautsprecher im Retro-Design mit Lederoptik und Metall-Reglern, ein Hingucker im Wohnzimmer.",spec:[["Bauform","Kompakt, Lederoptik"],["Verbindung","Bluetooth 5.3"],["Akkulaufzeit","bis zu 16 Stunden"],["Anschlüsse","USB-C, AUX"],["Farbe","Schwarz"]]},
  {id:"z1",tile:"t1",views:["main", "t1", "t2"],cat:"zubehoer",type:"photo",img:"staender",colname:"Walnuss",name:"Kopfhörerständer Holz mit LED",sub:"Walnuss-Optik, LED-Licht",price:34.99,rating:4.6,n:212,
   feat:["Stabiler Holzständer mit Metallfuß","Dezentes LED-Licht","Für alle Over-Ear-Kopfhörer"],desc:"Der Ständer hält deine Kopfhörer sicher und sieht auf dem Schreibtisch gut aus.",spec:[["Material","Holz, Metall"],["Beleuchtung","LED"],["Farbe","Walnuss"]]},
  {id:"z2",views:["main", "t1"],cat:"zubehoer",type:"photo",img:"etui",colname:"Schwarz",name:"Hartschalen-Etui für Kopfhörer",sub:"Stoßfest, Reißverschluss",price:19.99,rating:4.5,n:156,
   feat:["Stoßfeste Hartschale","Reißverschluss, Stoffbezug","Passend für faltbare Over-Ear-Kopfhörer"],desc:"Das Etui schützt deine Kopfhörer unterwegs vor Stößen und Kratzern.",spec:[["Material","Hartschale, Stoff"],["Verschluss","Reißverschluss"],["Farbe","Schwarz"]]},
  {id:"z3",views:["main", "t1", "t2"],cat:"zubehoer",type:"photo",img:"tasche",colname:"Schwarz",name:"Transporttasche für Kopfhörer & Zubehör",sub:"Mit Schultergurt",price:29.99,rating:4.6,n:98,
   feat:["Platz für Kopfhörer, Kabel und Ladegerät","Wasserabweisender Stoff","Mit Tragegriff und Schultergurt"],desc:"Die Tasche nimmt Kopfhörer, Kabel und Ladegerät sicher auf und ist wasserabweisend.",spec:[["Material","wasserabweisender Stoff"],["Tragen","Griff und Schultergurt"],["Farbe","Schwarz"]]}
];
window.CATS = {kopfhoerer:"Kopfhörer", lautsprecher:"Lautsprecher", zubehoer:"Zubehör"};
