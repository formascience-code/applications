/* =====================================================================
   Voies métaboliques : schémas SVG animés étape par étape.

   Chaque voie : k (clé = thème), t (titre), vb (viewBox complet),
   build() (contenu SVG), steps (étapes), keep (« À retenir »).
   Étape : t (intitulé), cap (texte HTML), tg (étiquettes [type, texte]),
   foc (zone cadrée [x, y, l, h] ; absente = vue complète),
   all (tout le schéma affiché normalement), solo (le reste est estompé).

   Les éléments animables portent data-s="n m" (étapes où ils sont actifs).
   À l'étape s : actif → .cur ; déjà vu → .past ; pas encore vu → .fut.
   Les éléments .only ne sont visibles qu'à leurs étapes.
   ===================================================================== */
var THEMES = {tr:"Transport des oses", gly:"Glycolyse", pyr:"Devenir du pyruvate", kr:"Cycle de Krebs", cr:"Chaîne respiratoire", co:"Coenzymes", reg:"Régulation", bil:"Bilan énergétique"};
var THEME_SHORT = {tr:"Transport", gly:"Glycolyse", pyr:"Pyruvate", kr:"Krebs", cr:"Chaîne resp.", co:"Coenzymes", reg:"Régulation", bil:"Bilan"};
var THEME_ORDER = ["tr","gly","pyr","kr","cr","co","reg","bil"];

/* ---------- briques SVG ---------- */
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function at(o){ var h = ""; for (var k in o){ if (o[k] !== null && o[k] !== undefined && o[k] !== false && o[k] !== "") h += " " + k + '="' + esc(o[k]) + '"'; } return h; }
function tw(t, fs){ return String(t).length * fs * 0.56; }
function sv(s){ return s === null || s === undefined ? null : String(s); }
function el(cls, s){ return s === null || s === undefined ? cls : "el " + cls; }

/* nœud (métabolite ou structure) */
function N(id, cx, cy, w, label, s, o){
  o = o || {}; var h = o.h || 30, fs = o.fs || 13;
  var r = "<g" + at({"class": el("node " + (o.cls || ""), s), id:id, "data-s":sv(s)}) + ">";
  r += "<rect" + at({x:cx - w / 2, y:cy - h / 2, width:w, height:h, rx:o.rx === undefined ? h / 2 : o.rx}) + "/>";
  if (label) r += "<text" + at({x:cx, y:cy + fs * 0.36, "text-anchor":"middle", style:"font-size:" + fs + "px"}) + ">" + label + "</text>";
  if (o.sub) r += "<text" + at({"class":"sub", x:cx, y:cy + h / 2 + 13, "text-anchor":"middle"}) + ">" + o.sub + "</text>";
  return r + "</g>";
}
/* flèche (two : réversible, double pointe) */
function L(d, s, o){ o = o || {}; return "<path" + at({"class": el("edge" + (o.two ? " two" : "") + (o.cls ? " " + o.cls : ""), s), d:d, "data-s":sv(s)}) + "/>"; }
/* texte (lignes multiples si tableau) */
function T(x, y, txt, s, o){
  o = o || {}; var fs = o.fs || 11, lines = [].concat(txt), r = "";
  r += "<text" + at({"class": el("lab " + (o.cls || ""), s), id:o.id, x:x, y:y, "text-anchor":o.anchor || "middle", "data-s":sv(s), style:"font-size:" + fs + "px"}) + ">";
  for (var i = 0; i < lines.length; i++) r += i ? "<tspan" + at({x:x, dy:fs * 1.25}) + ">" + lines[i] + "</tspan>" : lines[i];
  return r + "</text>";
}
/* pastille de cofacteur : kind = atp | nad | fad | gas | sub */
function B(cx, cy, txt, kind, s, o){
  o = o || {}; var w = tw(txt, 11) + 16;
  return "<g" + at({"class": el("badge k-" + kind + (o.cls ? " " + o.cls : ""), s), id:o.id, "data-s":sv(s)}) + "><rect" + at({x:cx - w / 2, y:cy - 10, width:w, height:20, rx:10}) + "/><text" + at({x:cx, y:cy + 4, "text-anchor":"middle"}) + ">" + txt + "</text></g>";
}
/* chiffre cerclé (schéma d'annale) */
function NUM(cx, cy, n){ return "<g class=\"num\"><circle" + at({cx:cx, cy:cy, r:11}) + "/><text" + at({x:cx, y:cy + 4.5, "text-anchor":"middle"}) + ">" + n + "</text></g>"; }
function Z(x, y, w, h, cls, rx){ return "<rect" + at({"class":"zone " + cls, x:x, y:y, width:w, height:h, rx:rx || 0}) + "/>"; }
function ZL(x, y, txt, anchor){ return T(x, y, txt, null, {cls:"zl", fs:9.5, anchor:anchor || "start"}); }

/* =====================================================================
   1. Transport des oses
   ===================================================================== */
function buildTransport(){
  var s = "";
  s += Z(0, 0, 150, 262, "z-lumen", 14) + Z(420, 0, 140, 262, "z-blood", 14) + Z(165, 34, 240, 210, "z-cell", 22);
  for (var y = 44; y <= 230; y += 13) s += Z(153, y, 14, 7, "z-mv", 3.5);
  s += ZL(75, 20, "LUMIÈRE INTESTINALE", "middle") + ZL(285, 58, "ENTÉROCYTE", "middle") + ZL(490, 20, "SANG", "middle");
  s += T(172, 258, "pôle apical", null, {fs:9, anchor:"start", cls:"mut"}) + T(400, 258, "pôle basolatéral", null, {fs:9, anchor:"end", cls:"mut"});
  /* hydrolyse des diholosides */
  s += T(75, 44, "Diholosides", 1, {cls:"b"}) + T(75, 58, "maltose · lactose · saccharose", 1, {fs:9}) + L("M75 64 V80", 1) + T(75, 93, "→ oses simples", 1, {fs:10});
  /* SGLT1 */
  s += T(72, 122, "Glucose, galactose", 2, {cls:"b", id:"t-glc"}) + T(72, 138, "+ 2 Na⁺", 2, {fs:10.5});
  s += L("M134 128 H226", 2) + N("sglt", 165, 128, 30, "", 2, {h:46, rx:10, cls:"tp"}) + T(165, 164, "SGLT1", 2, {cls:"b", fs:10, id:"t-sglt"});
  /* GLUT5 */
  s += T(72, 209, "Fructose", 4, {cls:"b", id:"t-fru"}) + L("M134 205 H226", 4) + N("glut5", 165, 205, 30, "", 4, {h:46, rx:10, cls:"tp"}) + T(165, 240, "GLUT5", 4, {cls:"b", fs:10, id:"t-glut5"});
  /* pool intracellulaire */
  s += T(285, 168, "glucose · galactose · fructose", "2 4 5", {fs:10, cls:"mut"});
  /* GLUT2 */
  s += L("M300 118 H496", 5) + N("glut2", 405, 118, 30, "", 5, {h:46, rx:10, cls:"tp"}) + T(405, 88, "GLUT2", 5, {cls:"b", fs:10, id:"t-glut2"}) + T(490, 138, "→ veine porte", 5, {fs:9.5});
  /* pompe Na+/K+ */
  s += L("M350 200 H470", 3) + L("M470 222 H350", 3) + N("nak", 405, 211, 30, "", 3, {h:46, rx:10, cls:"tp"});
  s += T(405, 182, "Na⁺/K⁺-ATPase", 3, {cls:"b", fs:10, id:"t-nak"}) + T(476, 204, "3 Na⁺", 3, {anchor:"start", fs:10.5}) + T(476, 226, "2 K⁺", 3, {anchor:"start", fs:10.5}) + B(300, 211, "ATP → ADP", "atp", 3, {id:"t-atp"});
  /* GLUT des tissus */
  s += T(280, 290, "Les transporteurs GLUT des tissus", 6, {cls:"b", fs:12});
  var cards = [["GLUT1", "Érythrocytes,", "ubiquitaire", "Forte affinité"], ["GLUT2", "Foie, pancréas β,", "entérocyte (basal)", "Faible affinité"], ["GLUT3", "Neurones", "", "Forte affinité"], ["GLUT4", "Muscle,", "tissu adipeux", "Insulinodépendant"]];
  for (var i = 0; i < 4; i++){
    var x = 10 + i * 137.5, c = cards[i];
    s += "<g" + at({"class":"el gcard", "data-s":"6"}) + "><rect" + at({x:x, y:300, width:128, height:102, rx:14}) + "/>";
    s += "<text" + at({id:"t-c" + i, x:x + 64, y:324, "text-anchor":"middle", "class":"b", style:"font-size:14px"}) + ">" + c[0] + "</text>";
    s += "<text" + at({x:x + 64, y:345, "text-anchor":"middle", style:"font-size:10px"}) + ">" + c[1] + "</text>";
    s += "<text" + at({x:x + 64, y:359, "text-anchor":"middle", style:"font-size:10px"}) + ">" + c[2] + "</text>";
    s += "<text" + at({id:"t-p" + i, x:x + 64, y:386, "text-anchor":"middle", "class":"b em", style:"font-size:10.5px"}) + ">" + c[3] + "</text></g>";
  }
  return s;
}

/* =====================================================================
   2. Glycolyse
   ===================================================================== */
var GLY = [["Glucose", 34], ["Glucose-6-P", 96], ["Fructose-6-P", 158], ["Fructose-1,6-bisP", 220], ["Glycéraldéhyde-3-P", 292], ["1,3-bisphosphoglycérate", 364], ["3-phosphoglycérate", 426], ["2-phosphoglycérate", 488], ["Phosphoénolpyruvate", 550], ["Pyruvate", 612]];
/* [nœud de départ, nœud d'arrivée, enzyme, irréversible/allostérique] */
var GLY_R = [[0, 1, "Hexokinase", 1], [1, 2, "Phosphoglucose isomérase", 0], [2, 3, "Phosphofructokinase-1", 1], [3, 4, "Aldolase", 0], null, [4, 5, "Glycéraldéhyde-3-P DH", 0], [5, 6, "Phosphoglycérate kinase", 0], [6, 7, "Phosphoglycérate mutase", 0], [7, 8, "Énolase", 0], [8, 9, "Pyruvate kinase", 1]];
function glyFoc(a, b){ return [0, GLY[a][1] - 58, 380, GLY[b][1] - GLY[a][1] + 116]; }
function buildGlycolyse(){
  var s = "", i;
  s += Z(0, 8, 380, 232, "z-band", 14) + Z(0, 242, 380, 68, "z-band2", 14) + Z(0, 312, 380, 324, "z-band", 14);
  s += T(372, 232, "PHASE 1", null, {cls:"zl", fs:9.5, anchor:"end"}) + T(372, 304, "PHASE 2", null, {cls:"zl", fs:9.5, anchor:"end"}) + T(372, 628, "PHASE 3 · ×2", null, {cls:"zl", fs:9.5, anchor:"end"});
  var ns = ["1", "1 2", "2 3 12", "3 4", "4 5 6", "6 7", "7 8", "8 9", "9 10", "10"];
  for (i = 0; i < GLY.length; i++) s += N("g" + i, 190, GLY[i][1], 150, GLY[i][0], ns[i], {fs:GLY[i][0].length > 18 ? 11.5 : 13});
  s += N("dhap", 44, 292, 72, "DHAP", "4 5 12", {fs:12});
  for (i = 0; i < GLY_R.length; i++){
    var r = GLY_R[i]; if (!r) continue;
    var st = String(i + 1), y1 = GLY[r[0]][1], y2 = GLY[r[1]][1], mid = (y1 + y2) / 2;
    s += L("M190 " + (y1 + 16) + " V" + (y2 - 17), st, {two:!r[3]});
    if (i == 3) s += L("M160 236 L72 275", st);
    s += T(200, i == 3 ? 262 : mid + 4, (r[3] ? "● " : "") + r[2], st, {anchor:"start", cls:"enz" + (r[3] ? " allo" : ""), id:"ge" + st});
  }
  s += L("M82 292 H112", "5", {two:true}) + T(97, 283, "TPI", "5", {fs:10, cls:"enz"});
  s += B(56, 65, "−1 ATP", "atp", "1 11", {id:"gb1"}) + B(56, 189, "−1 ATP", "atp", "3 11", {id:"gb3"}) + B(58, 328, "+1 NADH,H⁺", "nad", "6 11", {id:"gb6"});
  s += B(56, 395, "+1 ATP", "atp", "7 11", {id:"gb7"}) + B(56, 519, "−H₂O", "gas", "9", {id:"gb9"}) + B(56, 581, "+1 ATP", "atp", "10 11", {id:"gb10"});
  /* autres oses (étape 12) */
  s += N("fru", 48, 127, 80, "Fructose", "12", {cls:"only", fs:12}) + L("M88 134 L113 151", "12", {cls:"only"}) + T(96, 124, "HK (muscle)", "12", {cls:"only enz", fs:9, anchor:"start"});
  s += L("M48 143 V209", "12", {cls:"only"}) + T(54, 180, "fructokinase (foie)", "12", {cls:"only enz", fs:9, anchor:"start"});
  s += N("f1p", 48, 225, 80, "Fructose-1-P", "12", {cls:"only", fs:11}) + L("M48 241 V276", "12", {cls:"only"});
  return s;
}

/* =====================================================================
   3. Devenir du pyruvate
   ===================================================================== */
function buildPyruvate(){
  var s = "";
  s += Z(0, 0, 248, 360, "z-cyto", 14) + Z(262, 0, 218, 360, "z-mito", 14) + Z(248, 0, 14, 360, "z-mem");
  s += ZL(12, 22, "CYTOSOL") + ZL(470, 22, "MITOCHONDRIE (matrice)", "end");
  s += N("glc", 110, 56, 110, "Glucose", null) + L("M122 72 L144 158", null) + T(140, 116, "glycolyse", null, {anchor:"start", fs:10, cls:"mut"});
  s += N("pyr", 150, 175, 120, "Pyruvate", "1 2 3 4 5 7", {sub:"3 C"});
  /* fermentation lactique */
  s += N("lac", 65, 300, 100, "Lactate", "1 7") + L("M120 191 L78 284", "1", {two:true}) + T(88, 240, "LDH", "1", {anchor:"end", cls:"enz", id:"p-ldh"});
  s += B(65, 338, "NADH,H⁺ → NAD⁺", "nad", "1 7", {id:"p-ldhb"});
  /* alanine */
  s += N("ala", 200, 300, 96, "Alanine", "5") + L("M172 191 L196 284", "5", {two:true}) + T(176, 240, "ALAT", "5", {anchor:"end", cls:"enz", id:"p-alat"}) + T(176, 253, "transamination", "5", {anchor:"end", fs:9});
  /* entrée dans la mitochondrie */
  s += L("M211 175 H274", "2") + N("mpc", 255, 175, 22, "", "2", {h:34, rx:8, cls:"tp"}) + T(255, 150, "transporteur", "2", {fs:9});
  /* PDH */
  s += N("acoa", 360, 100, 120, "Acétyl-CoA", "3 6", {sub:"2 C"}) + L("M278 166 L312 117", "3") + T(300, 160, "Pyruvate DH", "3", {anchor:"start", cls:"enz", id:"p-pdh"});
  s += B(332, 184, "NADH,H⁺", "nad", "3 7", {id:"p-nadh"}) + B(332, 208, "CO₂", "gas", "3 7", {id:"p-co2"});
  /* pyruvate carboxylase */
  s += N("oaa", 360, 300, 124, "Oxaloacétate", "4 6", {sub:"4 C"}) + L("M278 188 L318 283", "4") + T(306, 236, ["Pyruvate", "carboxylase"], "4", {anchor:"start", fs:10.5, cls:"enz", id:"p-pc"});
  s += B(372, 266, "CO₂ + ATP", "atp", "4");
  /* cycle de Krebs */
  s += "<g" + at({"class":"el node krebsc", "data-s":"6"}) + "><circle" + at({cx:432, cy:205, r:30}) + "/><text" + at({x:432, y:209.5, "text-anchor":"middle", style:"font-size:12px"}) + ">Krebs</text></g>";
  s += L("M398 116 L420 174", "6") + L("M398 285 L420 236", "6");
  return s;
}

/* =====================================================================
   4. Cycle de Krebs (et schéma de l'annale 2023/24 Q6)
   ===================================================================== */
var KC = 230, KR = 158, KANG = [-112.5, -67.5, -22.5, 22.5, 67.5, 112.5, 157.5, 202.5];
var KN = [["Oxaloacétate", "4 C"], ["Citrate", "6 C"], ["Isocitrate", "6 C"], ["α-cétoglutarate", "5 C"], ["Succinyl-CoA", "4 C"], ["Succinate", "4 C"], ["Fumarate", "4 C"], ["Malate", "4 C"]];
function KP(a, r){ var t = a * Math.PI / 180; return [KC + r * Math.cos(t), KC + r * Math.sin(t)]; }
function f1(v){ return Math.round(v * 10) / 10; }
function krebsFoc(k){ var m = KP((KANG[k - 1] + (k < 8 ? KANG[k] : KANG[0] + 360)) / 2, KR); return [m[0] - 160, m[1] - 160, 320, 320]; }
function buildKrebs(fig){
  var s = "", i, k;
  s += "<circle" + at({"class":"zone ring", cx:KC, cy:KC, r:KR}) + "/>";
  for (k = 1; k <= 8; k++){
    var a1 = KANG[k - 1], a2 = k < 8 ? KANG[k] : KANG[0] + 360, p1 = KP(a1, KR), p2 = KP(a2, KR), mid = (a1 + a2) / 2, pm = KP(mid, KR);
    var st = fig ? null : String(k);
    s += "<path" + at({"class":el("arc", st), "data-s":sv(st), d:"M" + f1(p1[0]) + " " + f1(p1[1]) + " A" + KR + " " + KR + " 0 0 1 " + f1(p2[0]) + " " + f1(p2[1])}) + "/>";
    s += "<path" + at({"class":el("arrowh", st), "data-s":sv(st), d:"M7 0 L-5 -6 L-5 6 Z", transform:"translate(" + f1(pm[0]) + " " + f1(pm[1]) + ") rotate(" + (mid + 90) + ")"}) + "/>";
  }
  var ns = ["1 8 10", "1 2", "2 3", "3 4", "4 5", "5 6", "6 7", "7 8"];
  var figLab = {1:"1", 2:"2", 5:"6", 6:"7", 7:"8"};
  for (i = 0; i < 8; i++){
    var p = KP(KANG[i], KR);
    if (fig && figLab[i]) s += N("k" + i, f1(p[0]), f1(p[1]), 40, figLab[i], null, {fs:15, cls:"numn"});
    else s += N("k" + i, f1(p[0]), f1(p[1]), 100, KN[i][0], fig ? null : ns[i], {fs:12, h:28, sub:fig ? "" : KN[i][1]});
  }
  /* enzymes */
  var EZ = [[230, 128, "Citrate synthase", "middle"], [297, 165, "Aconitase", "middle"], [325, 232, "Isocitrate DH", "middle"], [320, 294, ["α-cétoglutarate", "DH"], "end"], [230, 326, ["Succinyl-CoA", "synthétase"], "middle"], [140, 294, ["Succinate DH", "(complexe II)"], "start"], [135, 232, "Fumarase", "middle"], [140, 166, "Malate DH", "start"]];
  for (k = 0; k < 8; k++) s += T(EZ[k][0], EZ[k][1], EZ[k][2], fig ? null : String(k + 1), {fs:9.5, anchor:EZ[k][3], cls:"enz", id:fig ? null : "ke" + (k + 1)});
  s += T(KC, 222, "CYCLE DE KREBS", null, {cls:"zl", fs:11}) + T(KC, 238, "matrice mitochondriale", null, {fs:9.5, cls:"mut"});
  /* entrées / sorties */
  s += L("M230 2 V62", fig ? null : "1 9 10") + B(230, -8, "Acétyl-CoA (2 C)", "sub", fig ? null : "1 9 10") + T(238, 40, "CoA-SH", fig ? null : "1", {anchor:"start", fs:9.5, cls:"mut"});
  if (fig){
    s += NUM(424, 205, "3") + NUM(454, 205, "4") + B(440, 236, "NADH,H⁺", "nad", null);
    s += B(408, 350, "NADH,H⁺ + CO₂", "nad", null) + B(230, 424, "GTP + CoA-SH", "atp", null);
    s += B(48, 352, "FAD → FADH₂", "fad", null) + B(26, 230, "H₂O", "gas", null) + NUM(38, 104, "9") + NUM(74, 104, "10");
    return s;
  }
  s += B(440, 214, "NADH,H⁺", "nad", "3 9", {id:"kb3n"}) + B(440, 242, "CO₂", "gas", "3 9", {id:"kb3c"});
  s += B(406, 350, "NADH,H⁺", "nad", "4 9", {id:"kb4n"}) + B(406, 376, "CO₂", "gas", "4 9", {id:"kb4c"});
  s += B(230, 424, "GTP", "atp", "5 9", {id:"kb5"}) + B(52, 352, "FADH₂", "fad", "6 9", {id:"kb6"}) + B(26, 230, "H₂O", "gas", "7", {id:"kb7"}) + B(54, 104, "NADH,H⁺", "nad", "8 9", {id:"kb8"});
  s += T(KC, 264, "3 NADH,H⁺ · 1 FADH₂ · 1 GTP", "9", {cls:"only b", fs:10}) + T(KC, 281, "= 12 ATP par acétyl-CoA", "9", {cls:"only b em", fs:11});
  return s;
}

/* =====================================================================
   5. Chaîne respiratoire et ATP synthase
   ===================================================================== */
function cplx(id, x, y, w, h, lab, sub, s, shape){
  var r = "<g" + at({"class":"el node cplx", id:id, "data-s":s}) + ">";
  if (shape == "c") r += "<circle" + at({cx:x, cy:y, r:w}) + "/>";
  else if (shape == "e") r += "<ellipse" + at({cx:x, cy:y, rx:w, ry:h}) + "/>";
  else r += "<rect" + at({x:x, y:y, width:w, height:h, rx:14}) + "/>";
  var cx = shape ? x : x + w / 2, cy = shape ? y : y + h / 2;
  r += "<text" + at({x:cx, y:cy + (shape ? 5 : 2), "text-anchor":"middle", "class":"b", style:"font-size:" + (shape ? 14 : 22) + "px"}) + ">" + lab + "</text>";
  if (sub) r += "<text" + at({x:cx, y:cy + 20, "text-anchor":"middle", style:"font-size:8.5px"}) + ">" + sub + "</text>";
  return r + "</g>";
}
function buildChaine(){
  var s = "";
  s += Z(0, 0, 560, 112, "z-ims") + Z(0, 112, 560, 60, "z-mem2") + Z(0, 172, 560, 168, "z-mat");
  s += "<path class=\"zone memline\" d=\"M0 116 H560 M0 168 H560\"/>";
  s += ZL(10, 20, "ESPACE INTERMEMBRANAIRE") + ZL(10, 330, "MATRICE") + T(424, 146, ["membrane", "interne"], null, {fs:9, cls:"mut"});
  s += cplx("c1", 22, 90, 70, 108, "I", "NADH DH", "1");
  s += cplx("c2", 108, 130, 56, 68, "II", "succ. DH", "2");
  s += cplx("cq", 190, 142, 17, 13, "Q", "", "1 2 3 4", "e");
  s += cplx("c3", 214, 90, 66, 108, "III", "", "4");
  s += cplx("cc", 305, 98, 15, 0, "c", "", "4 5 6", "c");
  s += cplx("c4", 330, 90, 66, 108, "IV", "cyt. c oxydase", "6");
  /* ATP synthase */
  s += "<g" + at({"class":"el node cplx atps", id:"catps", "data-s":"7"}) + "><rect" + at({x:452, y:104, width:40, height:76, rx:10}) + "/><rect" + at({x:466, y:180, width:12, height:26, rx:4}) + "/><ellipse" + at({cx:472, cy:236, rx:46, ry:30}) + "/><text" + at({x:472, y:240, "text-anchor":"middle", "class":"b", style:"font-size:10px"}) + ">ATP synthase</text></g>";
  /* protons */
  s += L("M57 88 V46", "1 8", {cls:"hp"}) + T(57, 36, "4 H⁺", "1 8", {cls:"b hpt", id:"h1"});
  s += L("M247 88 V46", "4 8", {cls:"hp"}) + T(247, 36, "4 H⁺", "4 8", {cls:"b hpt", id:"h3"});
  s += L("M363 88 V46", "6 8", {cls:"hp"}) + T(363, 36, "2 H⁺", "6 8", {cls:"b hpt", id:"h4"});
  s += L("M472 44 V100", "7 8", {cls:"hp"}) + T(472, 36, "H⁺", "7 8", {cls:"b hpt"});
  /* électrons */
  s += L("M92 150 L171 144", "1 3", {cls:"ep"}) + L("M152 158 L177 151", "2 3", {cls:"ep"}) + L("M207 142 L240 142", "4", {cls:"ep"});
  s += L("M262 104 L289 99", "4 5", {cls:"ep"}) + L("M320 101 L344 112", "5 6", {cls:"ep"}) + T(126, 125, "e⁻", "1 3", {fs:10, cls:"b"});
  /* matrice */
  s += L("M57 220 V200", "1") + B(57, 232, "NADH,H⁺ → NAD⁺", "nad", "1 8", {id:"cb-nad"});
  s += L("M136 250 V200", "2") + B(136, 262, "FADH₂ → FAD", "fad", "2 8", {id:"cb-fad"}) + T(136, 288, "succinate → fumarate", "2", {fs:9, cls:"mut"});
  s += L("M363 220 V200", "6") + B(363, 232, "½ O₂ + 2 H⁺ → H₂O", "gas", "6 8", {id:"cb-o2"});
  s += B(472, 300, "ADP + Pi → ATP", "atp", "7 8", {id:"cb-atp"});
  /* navettes (étape 9) */
  s += B(150, 62, "NADH,H⁺ du cytosol", "nad", "9", {cls:"only"}) + T(150, 88, "✗ ne traverse pas → navettes", "9", {cls:"only b", fs:9.5});
  return s;
}

/* =====================================================================
   6. Coenzymes
   ===================================================================== */
var CO_ROWS = [
  ["NAD⁺", "NADH,H⁺", "nad", ["Vitamine B3 (niacine)", "Cosubstrat", "Déshydrogénases"], "+ 2 e⁻ + 2 H⁺"],
  ["FAD", "FADH₂", "fad", ["Vitamine B2 (riboflavine)", "Groupement prosthétique", "Succinate DH (complexe II)"], "+ 2 e⁻ + 2 H⁺"],
  ["Ubiquinone (Q)", "Ubiquinol (QH₂)", "gas", ["Liposoluble, mobile", "dans la membrane interne", "Complexes I et II → III"], "+ 2 e⁻ + 2 H⁺"],
  ["CoA-SH", "Acétyl-CoA", "sub", ["Vitamine B5", "Transfert de groupement", "(acyle) : pas d’oxydoréduction"], "+ acétyle"]
];
var CO_Y = [56, 140, 224, 308];
function buildCoenzymes(){
  var s = "";
  s += T(80, 20, "Forme oxydée", null, {cls:"zl", fs:9.5}) + T(250, 20, "Forme réduite", null, {cls:"zl", fs:9.5}) + T(330, 20, "Origine · rôle", null, {cls:"zl", fs:9.5, anchor:"start"});
  for (var i = 0; i < 4; i++){
    var r = CO_ROWS[i], y = CO_Y[i], st = String(i + 1) + (i < 2 ? " 5" : "");
    s += N("co" + i + "a", 80, y, 124, r[0], st, {h:34, fs:12, cls:"k-" + r[2]}) + N("co" + i + "b", 250, y, 124, r[1], st, {h:34, fs:12, cls:"k-" + r[2]});
    s += L("M145 " + y + " H184", st, {two:i < 3}) + T(165, y - 22, r[4], st, {fs:9, cls:"mut"});
    for (var j = 0; j < 3; j++) s += T(330, y - 12 + j * 12.5, r[3][j], st, {anchor:"start", fs:10, cls:"info", id:"ci" + i + j});
  }
  s += T(250, 364, "Holoenzyme =", "6", {cls:"only qkeep b", fs:12});
  s += N("apo", 140, 396, 170, "Apoenzyme (protéine)", "6", {cls:"only qkeep", h:34, fs:12, sub:"spécificité de substrat"}) + T(250, 401, "+", "6", {cls:"only qkeep b", fs:18});
  s += N("coe", 360, 396, 170, "Coenzyme", "6", {cls:"only qkeep", h:34, fs:12, sub:"type de réaction"});
  return s;
}

/* =====================================================================
   7. Régulation de la glycolyse
   ===================================================================== */
function buildRegulation(){
  var s = "";
  s += Z(8, 30, 162, 300, "z-panc", 18) + T(89, 20, "PANCRÉAS · îlots de Langerhans", null, {cls:"zl", fs:9});
  /* chaîne de la glycolyse simplifiée */
  var P = [["Glucose", 40], ["Glucose-6-P", 110], ["Fructose-6-P", 180], ["Fructose-1,6-bisP", 250], ["Phosphoénolpyruvate", 320], ["Pyruvate", 390]];
  for (var i = 0; i < P.length; i++) s += N("r" + i, 418, P[i][1], 128, P[i][0], null, {fs:P[i][0].length > 16 ? 10.5 : 12, h:28});
  s += L("M418 55 V94", null) + L("M418 125 V164", null, {two:true}) + L("M418 195 V234", null) + L("M418 265 V304", null, {cls:"dots"}) + L("M418 335 V374", null);
  /* enzymes allostériques */
  s += N("ehk", 284, 75, 112, "Hexokinase", "1 3 4", {h:28, fs:12, cls:"enzp"}) + L("M340 75 H416", "1 3 4", {cls:"conn"});
  s += N("epfk", 284, 215, 112, "PFK-1", "1 2 3 5", {h:28, fs:12, cls:"enzp"}) + L("M340 215 H416", "1 2 3 5", {cls:"conn"});
  s += N("epk", 284, 355, 112, "Pyruvate kinase", "1 2 3 6", {h:28, fs:11.5, cls:"enzp"}) + L("M340 355 H416", "1 2 3 6", {cls:"conn"});
  /* effecteurs allostériques */
  s += T(284, 103, "− G6P (rétro-inhibition)", "3 4", {fs:9.5, cls:"neg"});
  s += T(284, 243, "+ AMP · fructose-2,6-bisP", "3 5", {fs:9.5, cls:"pos", id:"rpfkp"}) + T(284, 256, "− ATP · citrate", "3 5", {fs:9.5, cls:"neg", id:"rpfkn"});
  s += T(284, 383, "+ fructose-1,6-bisP", "3 6", {fs:9.5, cls:"pos"}) + T(284, 396, "− ATP", "3 6", {fs:9.5, cls:"neg"});
  /* cellules β : insuline */
  s += "<g" + at({"class":"el box", "data-s":"1"}) + "><rect" + at({x:20, y:44, width:138, height:110, rx:14}) + "/></g>";
  s += T(89, 66, "Cellules β", "1", {cls:"b", fs:12, id:"rb"}) + N("ins", 89, 96, 104, "Insuline", "1", {h:28, fs:12.5, cls:"hor-p"}) + T(89, 128, "hypoglycémiante", "1", {fs:10, id:"rhypo"}) + T(89, 143, "hormone peptidique", "1", {fs:9, cls:"mut"});
  s += T(89, 172, "↑ GLUT4 (muscle, adipocyte)", "1", {fs:9});
  s += L("M141 90 C185 80 200 75 226 75", "1", {cls:"pos"}) + L("M141 100 C198 112 200 208 226 214", "1", {cls:"pos"}) + L("M141 104 C204 118 204 340 226 352", "1", {cls:"pos"});
  /* cellules α : glucagon */
  s += "<g" + at({"class":"el box", "data-s":"2"}) + "><rect" + at({x:20, y:190, width:138, height:110, rx:14}) + "/></g>";
  s += T(89, 212, "Cellules α", "2", {cls:"b", fs:12, id:"ra"}) + N("gcg", 89, 242, 104, "Glucagon", "2", {h:28, fs:12.5, cls:"hor-n"}) + T(89, 274, "hyperglycémiant", "2", {fs:10, id:"rhyper"}) + T(89, 289, "↑ glycogénolyse", "2", {fs:9, cls:"mut"});
  s += T(89, 316, "↑ néoglucogenèse (foie)", "2", {fs:9});
  s += L("M141 238 C185 236 192 222 226 219", "2", {cls:"neg"}) + L("M141 248 C184 262 190 344 226 356", "2", {cls:"neg"});
  return s;
}

/* =====================================================================
   8. Bilan énergétique
   ===================================================================== */
var BIL = [
  {y:20, t:"Glycolyse", s:"cytosol · glucose → 2 pyruvates", b:[["atp", "2 ATP"], ["nad", "2 NADH,H⁺"]], n:"6–8", x:"2 NADH,H⁺ : 4 ou 6 ATP (navette)"},
  {y:108, t:"Pyruvate → acétyl-CoA", s:"matrice · ×2 (pyruvate DH)", b:[["nad", "2 NADH,H⁺"], ["gas", "2 CO₂"]], n:"6", x:"2 × 3 ATP"},
  {y:196, t:"Cycle de Krebs ×2", s:"matrice · 2 acétyl-CoA", b:[["nad", "6 NADH,H⁺"], ["fad", "2 FADH₂"], ["atp", "2 GTP"], ["gas", "4 CO₂"]], n:"24"},
  {y:284, t:"Chaîne respiratoire", s:"membrane interne", b:[["nad", "NADH,H⁺ → 3 ATP"], ["fad", "FADH₂ → 2 ATP"]], x:"O₂ accepteur final → H₂O"},
  {y:372, t:"Oxydation complète", s:"glucose + 6 O₂ → 6 CO₂ + 6 H₂O", b:[["gas", "6 CO₂, tous mitochondriaux"]], n:"36/38", tot:1},
  {y:454, t:"Anaérobiose", s:"glucose → 2 lactates", b:[["atp", "2 ATP seulement"], ["nad", "NADH réoxydé par la LDH"]], n:"2", only:1}
];
function bilFoc(i){ return [0, BIL[i].y - 14, 500, 100]; }
function buildBilan(){
  var s = "";
  for (var i = 0; i < BIL.length; i++){
    var r = BIL[i], st = String(i + 1) + (i < 5 && i != 3 ? "" : "") , y = r.y;
    var cls = "el row" + (r.only ? " only qkeep" : "") + (r.tot ? " tot" : "");
    s += "<g" + at({"class":cls, "data-s":st}) + "><rect" + at({"class":"rowbg", x:4, y:y - 6, width:492, height:84, rx:16}) + "/>";
    s += "<rect" + at({"class":"box", x:12, y:y, width:174, height:72, rx:14}) + "/>";
    s += "<text" + at({x:99, y:y + 31, "text-anchor":"middle", "class":"b", style:"font-size:12.5px"}) + ">" + r.t + "</text>";
    s += "<text" + at({x:99, y:y + 49, "text-anchor":"middle", style:"font-size:9.5px", "class":"mut"}) + ">" + r.s + "</text>";
    var bx = 200, by = y + 18;
    for (var j = 0; j < r.b.length; j++){
      var w = tw(r.b[j][1], 11) + 16;
      if (bx + w > 418){ bx = 200; by += 26; }
      s += B(bx + w / 2, by, r.b[j][1], r.b[j][0], null, {id:"bb" + i + j});
      bx += w + 6;
    }
    if (r.x) s += "<text" + at({x:200, y:by + 30, style:"font-size:9.5px", "class":"mut"}) + ">" + r.x + "</text>";
    if (r.n) s += "<circle" + at({"class":"bub", cx:458, cy:y + 36, r:29}) + "/><text" + at({id:"bn" + i, x:458, y:y + 38, "text-anchor":"middle", "class":"b bubn", style:"font-size:" + (r.n.length > 3 ? 12.5 : 16) + "px"}) + ">" + r.n + "</text><text" + at({x:458, y:y + 52, "text-anchor":"middle", style:"font-size:8.5px", "class":"mut"}) + ">ATP</text>";
    s += "</g>";
    if (i < 4) s += "<path" + at({"class":"zone flow", d:"M99 " + (y + 74) + " V" + (y + 86)}) + "/>";
  }
  return s;
}


/* =====================================================================
   Schémas à compléter

   Chaque voie : k (thème), t (titre), vb (viewBox), build(), extra
   (distracteurs propres à la voie, par type), quiz (étiquettes à retrouver,
   dans l'ordre de la voie) : [id de l'élément SVG, type, réponse,
   choix imposés (facultatif), question (facultatif)].
   La réponse correspond au texte affiché sur le schéma.
   ===================================================================== */
var QTYPE = {
  enz:{ask:"Quelle enzyme ?", pool:["Hexokinase", "Glucokinase", "Phosphoglucose isomérase", "Phosphofructokinase-1", "Aldolase", "Triose phosphate isomérase", "Glycéraldéhyde-3-P DH", "Phosphoglycérate kinase", "Phosphoglycérate mutase", "Énolase", "Pyruvate kinase", "Pyruvate DH", "Pyruvate carboxylase", "Citrate synthase", "Aconitase", "Isocitrate DH", "α-cétoglutarate DH", "Succinyl-CoA synthétase", "Succinate DH", "Fumarase", "Malate DH"]},
  met:{ask:"Quelle molécule ?", pool:["Glucose", "Glucose-6-P", "Fructose-6-P", "Fructose-1,6-bisP", "Glycéraldéhyde-3-P", "1,3-bisphosphoglycérate", "3-phosphoglycérate", "2-phosphoglycérate", "Phosphoénolpyruvate", "Pyruvate", "Lactate", "Acétyl-CoA", "Oxaloacétate", "Citrate", "Isocitrate", "α-cétoglutarate", "Succinyl-CoA", "Succinate", "Fumarate", "Malate", "Alanine"]},
  atp:{ask:"Combien d’ATP ?", pool:["−1 ATP", "+1 ATP", "+2 ATP", "−2 ATP", "0 ATP"]},
  cof:{ask:"Quel cofacteur ?", pool:["NADH,H⁺", "FADH₂", "GTP", "ATP", "CO₂", "H₂O", "NAD⁺", "FAD"]},
  tp:{ask:"Quel transporteur ?", pool:["SGLT1", "GLUT1", "GLUT2", "GLUT3", "GLUT4", "GLUT5", "Na⁺/K⁺-ATPase"]},
  hp:{ask:"Combien de H⁺ pompés ?", pool:["0 H⁺", "2 H⁺", "4 H⁺", "6 H⁺", "10 H⁺"]},
  vit:{ask:"Quelle vitamine ?", pool:["Vitamine B3 (niacine)", "Vitamine B2 (riboflavine)", "Vitamine B5", "Vitamine B1", "Vitamine C"]},
  role:{ask:"Quel type de coenzyme ?", pool:["Cosubstrat", "Groupement prosthétique", "Transfert de groupement", "Hormone"]},
  hor:{ask:"Quelle hormone ?", pool:["Insuline", "Glucagon", "Adrénaline", "Cortisol"]},
  num:{ask:"Combien ?", pool:[]}
};

var VOIES = [
 {k:"tr", t:"Transport des oses", vb:[0, 0, 560, 410], build:buildTransport,
  quiz:[
   ["t-glc", "met", "Glucose, galactose", ["Glucose, galactose", "Fructose", "Maltose", "Saccharose"], "Qui entre par ce transporteur ?"],
   ["t-sglt", "tp", "SGLT1"],
   ["t-nak", "tp", "Na⁺/K⁺-ATPase"],
   ["t-atp", "cof", "ATP → ADP", ["ATP → ADP", "ADP → ATP", "NADH → NAD⁺", "Aucun"], "Quelle énergie ?"],
   ["t-fru", "met", "Fructose", ["Fructose", "Glucose", "Galactose", "Lactose"], "Qui entre ici ?"],
   ["t-glut5", "tp", "GLUT5"],
   ["t-glut2", "tp", "GLUT2"],
   ["t-c3", "tp", "GLUT4", null, "Muscle, tissu adipeux, insulinodépendant ?"],
   ["t-p1", "num", "Faible affinité", ["Faible affinité", "Forte affinité", "Insulinodépendant", "Transport actif"], "GLUT2 : quelle propriété ?"]
  ]},
 {k:"gly", t:"Glycolyse", vb:[0, 0, 380, 640], build:buildGlycolyse,
  extra:{enz:["Phosphoglucose isomérase", "Énolase", "Phosphoglycérate mutase", "Glycéraldéhyde-3-P DH", "Glucokinase", "Triose phosphate isomérase"]},
  quiz:[
   ["g1", "met", "Glucose-6-P"],
   ["ge1", "enz", "Hexokinase"],
   ["gb1", "atp", "−1 ATP"],
   ["ge3", "enz", "Phosphofructokinase-1"],
   ["ge4", "enz", "Aldolase"],
   ["dhap", "met", "DHAP", ["DHAP", "Glycérol", "Lactate", "Pyruvate"], "Quel triose ?"],
   ["gb6", "cof", "+1 NADH,H⁺", ["+1 NADH,H⁺", "+1 FADH₂", "−1 ATP", "+1 CO₂"]],
   ["ge7", "enz", "Phosphoglycérate kinase"],
   ["gb9", "cof", "−H₂O", ["−H₂O", "+H₂O", "−CO₂", "+1 ATP"], "Quel type de réaction ?"],
   ["g8", "met", "Phosphoénolpyruvate"],
   ["ge10", "enz", "Pyruvate kinase"],
   ["gb10", "atp", "+1 ATP"],
   ["g9", "met", "Pyruvate"]
  ]},
 {k:"pyr", t:"Devenir du pyruvate", vb:[0, 0, 480, 360], build:buildPyruvate,
  quiz:[
   ["lac", "met", "Lactate", ["Lactate", "Glycérol", "Éthanol", "Alanine"], "Produit en anaérobiose ?"],
   ["p-ldh", "enz", "LDH", ["LDH", "PDH", "ALAT", "Pyruvate kinase"]],
   ["p-ldhb", "cof", "NADH,H⁺ → NAD⁺", ["NADH,H⁺ → NAD⁺", "NAD⁺ → NADH,H⁺", "ATP → ADP", "FAD → FADH₂"], "Que devient le coenzyme ?"],
   ["acoa", "met", "Acétyl-CoA", ["Acétyl-CoA", "Oxaloacétate", "Citrate", "Lactate"]],
   ["p-pdh", "enz", "Pyruvate DH", ["Pyruvate DH", "Pyruvate carboxylase", "LDH", "Citrate synthase"]],
   ["p-co2", "cof", "CO₂", ["CO₂", "O₂", "H₂O", "ATP"], "Quel produit libéré ?"],
   ["oaa", "met", "Oxaloacétate", ["Oxaloacétate", "Acétyl-CoA", "Malate", "Citrate"]],
   ["p-pc", "enz", "Pyruvate carboxylase", ["Pyruvate carboxylase", "Pyruvate DH", "Pyruvate kinase", "Malate DH"]],
   ["ala", "met", "Alanine", ["Alanine", "Glycine", "Lactate", "Aspartate"], "Produit de la transamination ?"]
  ]},
 {k:"kr", t:"Cycle de Krebs", vb:[-20, -24, 500, 470], build:function(){ return buildKrebs(false); },
  extra:{enz:["Aconitase", "Pyruvate DH", "Pyruvate carboxylase"], met:["Pyruvate", "Oxaloacétate", "Acétyl-CoA", "Isocitrate"]},
  quiz:[
   ["k1", "met", "Citrate"],
   ["ke1", "enz", "Citrate synthase"],
   ["k2", "met", "Isocitrate"],
   ["ke3", "enz", "Isocitrate DH"],
   ["kb3c", "cof", "CO₂"],
   ["k3", "met", "α-cétoglutarate"],
   ["k4", "met", "Succinyl-CoA"],
   ["kb5", "cof", "GTP"],
   ["ke6", "enz", "Succinate DH"],
   ["kb6", "cof", "FADH₂"],
   ["k6", "met", "Fumarate"],
   ["ke7", "enz", "Fumarase"],
   ["k7", "met", "Malate"],
   ["ke8", "enz", "Malate DH"]
  ]},
 {k:"cr", t:"Chaîne respiratoire", vb:[0, 0, 560, 340], build:buildChaine,
  quiz:[
   ["cb-nad", "cof", "NADH,H⁺ → NAD⁺", ["NADH,H⁺ → NAD⁺", "NAD⁺ → NADH,H⁺", "FADH₂ → FAD", "ATP → ADP"], "Que fait le complexe I ?"],
   ["h1", "hp", "4 H⁺"],
   ["cb-fad", "cof", "FADH₂ → FAD", ["FADH₂ → FAD", "NADH,H⁺ → NAD⁺", "FAD → FADH₂", "GTP → GDP"], "Que fait le complexe II ?"],
   ["cq", "num", "Ubiquinone", ["Ubiquinone", "Cytochrome c", "NAD⁺", "Coenzyme A"], "Quel transporteur mobile ?"],
   ["h3", "hp", "4 H⁺"],
   ["cc", "num", "Cytochrome c", ["Cytochrome c", "Ubiquinone", "FAD", "Coenzyme A"], "Quel transporteur mobile ?"],
   ["h4", "hp", "2 H⁺"],
   ["cb-o2", "cof", "½ O₂ + 2 H⁺ → H₂O", ["½ O₂ + 2 H⁺ → H₂O", "H₂O → ½ O₂", "CO₂ produit", "NAD⁺ → NADH,H⁺"], "Accepteur final ?"],
   ["catps", "num", "ATP synthase", ["ATP synthase", "Complexe II", "Pyruvate kinase", "Na⁺/K⁺-ATPase"], "Quelle enzyme ?"],
   ["cb-atp", "cof", "ADP + Pi → ATP", ["ADP + Pi → ATP", "ATP → ADP + Pi", "GDP → GTP", "NADH → NAD⁺"], "Quelle réaction ?"]
  ]},
 {k:"co", t:"Coenzymes", vb:[0, 0, 500, 440], build:buildCoenzymes,
  quiz:[
   ["co0b", "cof", "NADH,H⁺", ["NADH,H⁺", "NADP⁺", "FADH₂", "NAD"], "Forme réduite ?"],
   ["ci00", "vit", "Vitamine B3 (niacine)"],
   ["ci01", "role", "Cosubstrat"],
   ["co1b", "cof", "FADH₂", ["FADH₂", "FADH", "NADH,H⁺", "FMN"], "Forme réduite ?"],
   ["ci10", "vit", "Vitamine B2 (riboflavine)"],
   ["ci11", "role", "Groupement prosthétique"],
   ["co2b", "cof", "Ubiquinol (QH₂)", ["Ubiquinol (QH₂)", "Cytochrome c", "FADH₂", "NADH,H⁺"], "Forme réduite ?"],
   ["ci30", "vit", "Vitamine B5"],
   ["ci31", "role", "Transfert de groupement"],
   ["apo", "num", "Apoenzyme (protéine)", ["Apoenzyme (protéine)", "Coenzyme", "Substrat", "Vitamine"], "Qui porte la spécificité de substrat ?"]
  ]},
 {k:"reg", t:"Régulation", vb:[0, 0, 500, 420], build:buildRegulation,
  quiz:[
   ["rb", "num", "Cellules β", ["Cellules β", "Cellules α", "Hépatocytes", "Adipocytes"], "Quelles cellules ?"],
   ["ins", "hor", "Insuline"],
   ["rhypo", "num", "hypoglycémiante", ["hypoglycémiante", "hyperglycémiante"], "Effet sur la glycémie ?"],
   ["gcg", "hor", "Glucagon"],
   ["ehk", "enz", "Hexokinase", ["Hexokinase", "PFK-1", "Pyruvate kinase", "Aldolase"]],
   ["epfk", "enz", "PFK-1", ["PFK-1", "Hexokinase", "Pyruvate kinase", "Énolase"]],
   ["rpfkn", "num", "− ATP · citrate", ["− ATP · citrate", "− AMP · F-2,6-bisP", "− insuline", "− glucose"], "Inhibiteurs de la PFK-1 ?"],
   ["epk", "enz", "Pyruvate kinase", ["Pyruvate kinase", "PFK-1", "Hexokinase", "Pyruvate DH"]]
  ]},
 {k:"bil", t:"Bilan énergétique", vb:[0, 0, 500, 540], build:buildBilan,
  quiz:[
   ["bb00", "atp", "2 ATP", ["2 ATP", "4 ATP", "1 ATP", "0 ATP"], "Glycolyse : ATP nets ?"],
   ["bn0", "num", "6–8", ["6–8", "2", "4", "12"], "Glycolyse en aérobiose ?"],
   ["bb11", "cof", "2 CO₂", ["2 CO₂", "1 CO₂", "4 CO₂", "0 CO₂"], "Combien de CO₂ ?"],
   ["bn1", "num", "6", ["6", "3", "2", "12"], "Combien d’ATP ?"],
   ["bb21", "cof", "2 FADH₂", ["2 FADH₂", "1 FADH₂", "6 FADH₂", "4 FADH₂"], "Pour 2 tours ?"],
   ["bn2", "num", "24", ["24", "12", "36", "16"], "Combien d’ATP ?"],
   ["bb30", "cof", "NADH,H⁺ → 3 ATP", ["NADH,H⁺ → 3 ATP", "NADH,H⁺ → 2 ATP", "NADH,H⁺ → 1 ATP", "NADH,H⁺ → 4 ATP"], "Rendement d’un NADH,H⁺ ?"],
   ["bb31", "cof", "FADH₂ → 2 ATP", ["FADH₂ → 2 ATP", "FADH₂ → 3 ATP", "FADH₂ → 1 ATP", "FADH₂ → 4 ATP"], "Rendement d’un FADH₂ ?"],
   ["bn4", "num", "36/38", ["36/38", "30/32", "24", "2"], "Total par glucose ?"],
   ["bn5", "num", "2", ["2", "4", "6", "0"], "Sans O₂ ?"]
  ]}
];
