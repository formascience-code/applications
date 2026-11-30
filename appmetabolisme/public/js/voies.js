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
  r += "<text" + at({"class": el("lab " + (o.cls || ""), s), x:x, y:y, "text-anchor":o.anchor || "middle", "data-s":sv(s), style:"font-size:" + fs + "px"}) + ">";
  for (var i = 0; i < lines.length; i++) r += i ? "<tspan" + at({x:x, dy:fs * 1.25}) + ">" + lines[i] + "</tspan>" : lines[i];
  return r + "</text>";
}
/* pastille de cofacteur : kind = atp | nad | fad | gas | sub */
function B(cx, cy, txt, kind, s, o){
  o = o || {}; var w = tw(txt, 11) + 16;
  return "<g" + at({"class": el("badge k-" + kind + (o.cls ? " " + o.cls : ""), s), "data-s":sv(s)}) + "><rect" + at({x:cx - w / 2, y:cy - 10, width:w, height:20, rx:10}) + "/><text" + at({x:cx, y:cy + 4, "text-anchor":"middle"}) + ">" + txt + "</text></g>";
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
  s += T(72, 122, "Glucose, galactose", 2, {cls:"b"}) + T(72, 138, "+ 2 Na⁺", 2, {fs:10.5});
  s += L("M134 128 H226", 2) + N("sglt", 165, 128, 30, "", 2, {h:46, rx:10, cls:"tp"}) + T(165, 164, "SGLT1", 2, {cls:"b", fs:10});
  /* GLUT5 */
  s += T(72, 209, "Fructose", 4, {cls:"b"}) + L("M134 205 H226", 4) + N("glut5", 165, 205, 30, "", 4, {h:46, rx:10, cls:"tp"}) + T(165, 240, "GLUT5", 4, {cls:"b", fs:10});
  /* pool intracellulaire */
  s += T(285, 168, "glucose · galactose · fructose", "2 4 5", {fs:10, cls:"mut"});
  /* GLUT2 */
  s += L("M300 118 H496", 5) + N("glut2", 405, 118, 30, "", 5, {h:46, rx:10, cls:"tp"}) + T(405, 88, "GLUT2", 5, {cls:"b", fs:10}) + T(490, 138, "→ veine porte", 5, {fs:9.5});
  /* pompe Na+/K+ */
  s += L("M350 200 H470", 3) + L("M470 222 H350", 3) + N("nak", 405, 211, 30, "", 3, {h:46, rx:10, cls:"tp"});
  s += T(405, 182, "Na⁺/K⁺-ATPase", 3, {cls:"b", fs:10}) + T(476, 204, "3 Na⁺", 3, {anchor:"start", fs:10.5}) + T(476, 226, "2 K⁺", 3, {anchor:"start", fs:10.5}) + B(300, 211, "ATP → ADP", "atp", 3);
  /* GLUT des tissus */
  s += T(280, 290, "Les transporteurs GLUT des tissus", 6, {cls:"b", fs:12});
  var cards = [["GLUT1", "Érythrocytes,", "ubiquitaire", "Forte affinité"], ["GLUT2", "Foie, pancréas β,", "entérocyte (basal)", "Faible affinité"], ["GLUT3", "Neurones", "", "Forte affinité"], ["GLUT4", "Muscle,", "tissu adipeux", "Insulinodépendant"]];
  for (var i = 0; i < 4; i++){
    var x = 10 + i * 137.5, c = cards[i];
    s += "<g" + at({"class":"el gcard", "data-s":"6"}) + "><rect" + at({x:x, y:300, width:128, height:102, rx:14}) + "/>";
    s += "<text" + at({x:x + 64, y:324, "text-anchor":"middle", "class":"b", style:"font-size:14px"}) + ">" + c[0] + "</text>";
    s += "<text" + at({x:x + 64, y:345, "text-anchor":"middle", style:"font-size:10px"}) + ">" + c[1] + "</text>";
    s += "<text" + at({x:x + 64, y:359, "text-anchor":"middle", style:"font-size:10px"}) + ">" + c[2] + "</text>";
    s += "<text" + at({x:x + 64, y:386, "text-anchor":"middle", "class":"b em", style:"font-size:10.5px"}) + ">" + c[3] + "</text></g>";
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
    s += T(200, i == 3 ? 262 : mid + 4, (r[3] ? "● " : "") + r[2], st, {anchor:"start", cls:"enz" + (r[3] ? " allo" : "")});
  }
  s += L("M82 292 H112", "5", {two:true}) + T(97, 283, "TPI", "5", {fs:10, cls:"enz"});
  s += B(56, 65, "−1 ATP", "atp", "1 11") + B(56, 189, "−1 ATP", "atp", "3 11") + B(58, 328, "+1 NADH,H⁺", "nad", "6 11");
  s += B(56, 395, "+1 ATP", "atp", "7 11") + B(56, 519, "−H₂O", "gas", "9") + B(56, 581, "+1 ATP", "atp", "10 11");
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
  s += N("lac", 65, 300, 100, "Lactate", "1 7") + L("M120 191 L78 284", "1", {two:true}) + T(88, 240, "LDH", "1", {anchor:"end", cls:"enz"});
  s += B(65, 338, "NADH,H⁺ → NAD⁺", "nad", "1 7");
  /* alanine */
  s += N("ala", 200, 300, 96, "Alanine", "5") + L("M172 191 L196 284", "5", {two:true}) + T(176, 240, "ALAT", "5", {anchor:"end", cls:"enz"}) + T(176, 253, "transamination", "5", {anchor:"end", fs:9});
  /* entrée dans la mitochondrie */
  s += L("M211 175 H274", "2") + N("mpc", 255, 175, 22, "", "2", {h:34, rx:8, cls:"tp"}) + T(255, 150, "transporteur", "2", {fs:9});
  /* PDH */
  s += N("acoa", 360, 100, 120, "Acétyl-CoA", "3 6", {sub:"2 C"}) + L("M278 166 L312 117", "3") + T(300, 160, "Pyruvate DH", "3", {anchor:"start", cls:"enz"});
  s += B(332, 184, "NADH,H⁺", "nad", "3 7") + B(332, 208, "CO₂", "gas", "3 7");
  /* pyruvate carboxylase */
  s += N("oaa", 360, 300, 124, "Oxaloacétate", "4 6", {sub:"4 C"}) + L("M278 188 L318 283", "4") + T(306, 236, ["Pyruvate", "carboxylase"], "4", {anchor:"start", fs:10.5, cls:"enz"});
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
  for (k = 0; k < 8; k++) s += T(EZ[k][0], EZ[k][1], EZ[k][2], fig ? null : String(k + 1), {fs:9.5, anchor:EZ[k][3], cls:"enz"});
  s += T(KC, 222, "CYCLE DE KREBS", null, {cls:"zl", fs:11}) + T(KC, 238, "matrice mitochondriale", null, {fs:9.5, cls:"mut"});
  /* entrées / sorties */
  s += L("M230 2 V62", fig ? null : "1 9 10") + B(230, -8, "Acétyl-CoA (2 C)", "sub", fig ? null : "1 9 10") + T(238, 40, "CoA-SH", fig ? null : "1", {anchor:"start", fs:9.5, cls:"mut"});
  if (fig){
    s += NUM(424, 205, "3") + NUM(454, 205, "4") + B(440, 236, "NADH,H⁺", "nad", null);
    s += B(408, 350, "NADH,H⁺ + CO₂", "nad", null) + B(230, 424, "GTP + CoA-SH", "atp", null);
    s += B(48, 352, "FAD → FADH₂", "fad", null) + B(26, 230, "H₂O", "gas", null) + NUM(38, 104, "9") + NUM(74, 104, "10");
    return s;
  }
  s += B(440, 214, "NADH,H⁺", "nad", "3 9") + B(440, 242, "CO₂", "gas", "3 9");
  s += B(406, 350, "NADH,H⁺", "nad", "4 9") + B(406, 376, "CO₂", "gas", "4 9");
  s += B(230, 424, "GTP", "atp", "5 9") + B(52, 352, "FADH₂", "fad", "6 9") + B(26, 230, "H₂O", "gas", "7") + B(54, 104, "NADH,H⁺", "nad", "8 9");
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
  s += "<g" + at({"class":"el node cplx atps", "data-s":"7"}) + "><rect" + at({x:452, y:104, width:40, height:76, rx:10}) + "/><rect" + at({x:466, y:180, width:12, height:26, rx:4}) + "/><ellipse" + at({cx:472, cy:236, rx:46, ry:30}) + "/><text" + at({x:472, y:240, "text-anchor":"middle", "class":"b", style:"font-size:10px"}) + ">ATP synthase</text></g>";
  /* protons */
  s += L("M57 88 V46", "1 8", {cls:"hp"}) + T(57, 36, "4 H⁺", "1 8", {cls:"b hpt"});
  s += L("M247 88 V46", "4 8", {cls:"hp"}) + T(247, 36, "4 H⁺", "4 8", {cls:"b hpt"});
  s += L("M363 88 V46", "6 8", {cls:"hp"}) + T(363, 36, "2 H⁺", "6 8", {cls:"b hpt"});
  s += L("M472 44 V100", "7 8", {cls:"hp"}) + T(472, 36, "H⁺", "7 8", {cls:"b hpt"});
  /* électrons */
  s += L("M92 150 L171 144", "1 3", {cls:"ep"}) + L("M152 158 L177 151", "2 3", {cls:"ep"}) + L("M207 142 L240 142", "4", {cls:"ep"});
  s += L("M262 104 L289 99", "4 5", {cls:"ep"}) + L("M320 101 L344 112", "5 6", {cls:"ep"}) + T(126, 125, "e⁻", "1 3", {fs:10, cls:"b"});
  /* matrice */
  s += L("M57 220 V200", "1") + B(57, 232, "NADH,H⁺ → NAD⁺", "nad", "1 8");
  s += L("M136 250 V200", "2") + B(136, 262, "FADH₂ → FAD", "fad", "2 8") + T(136, 288, "succinate → fumarate", "2", {fs:9, cls:"mut"});
  s += L("M363 220 V200", "6") + B(363, 232, "½ O₂ + 2 H⁺ → H₂O", "gas", "6 8");
  s += B(472, 300, "ADP + Pi → ATP", "atp", "7 8");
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
    s += T(330, y - 12, r[3], st, {anchor:"start", fs:10, cls:"info"});
  }
  s += T(250, 364, "Holoenzyme =", "6", {cls:"only b", fs:12});
  s += N("apo", 140, 396, 170, "Apoenzyme (protéine)", "6", {cls:"only", h:34, fs:12, sub:"spécificité de substrat"}) + T(250, 401, "+", "6", {cls:"only b", fs:18});
  s += N("coe", 360, 396, 170, "Coenzyme", "6", {cls:"only", h:34, fs:12, sub:"type de réaction"});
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
  s += T(284, 243, "+ AMP · fructose-2,6-bisP", "3 5", {fs:9.5, cls:"pos"}) + T(284, 256, "− ATP · citrate", "3 5", {fs:9.5, cls:"neg"});
  s += T(284, 383, "+ fructose-1,6-bisP", "3 6", {fs:9.5, cls:"pos"}) + T(284, 396, "− ATP", "3 6", {fs:9.5, cls:"neg"});
  /* cellules β : insuline */
  s += "<g" + at({"class":"el box", "data-s":"1"}) + "><rect" + at({x:20, y:44, width:138, height:110, rx:14}) + "/></g>";
  s += T(89, 66, "Cellules β", "1", {cls:"b", fs:12}) + N("ins", 89, 96, 104, "Insuline", "1", {h:28, fs:12.5, cls:"hor-p"}) + T(89, 128, "hypoglycémiante", "1", {fs:10}) + T(89, 143, "hormone peptidique", "1", {fs:9, cls:"mut"});
  s += T(89, 172, "↑ GLUT4 (muscle, adipocyte)", "1", {fs:9});
  s += L("M141 90 C185 80 200 75 226 75", "1", {cls:"pos"}) + L("M141 100 C198 112 200 208 226 214", "1", {cls:"pos"}) + L("M141 104 C204 118 204 340 226 352", "1", {cls:"pos"});
  /* cellules α : glucagon */
  s += "<g" + at({"class":"el box", "data-s":"2"}) + "><rect" + at({x:20, y:190, width:138, height:110, rx:14}) + "/></g>";
  s += T(89, 212, "Cellules α", "2", {cls:"b", fs:12}) + N("gcg", 89, 242, 104, "Glucagon", "2", {h:28, fs:12.5, cls:"hor-n"}) + T(89, 274, "hyperglycémiant", "2", {fs:10}) + T(89, 289, "↑ glycogénolyse", "2", {fs:9, cls:"mut"});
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
    var cls = "el row" + (r.only ? " only" : "") + (r.tot ? " tot" : "");
    s += "<g" + at({"class":cls, "data-s":st}) + "><rect" + at({"class":"rowbg", x:4, y:y - 6, width:492, height:84, rx:16}) + "/>";
    s += "<rect" + at({"class":"box", x:12, y:y, width:174, height:72, rx:14}) + "/>";
    s += "<text" + at({x:99, y:y + 31, "text-anchor":"middle", "class":"b", style:"font-size:12.5px"}) + ">" + r.t + "</text>";
    s += "<text" + at({x:99, y:y + 49, "text-anchor":"middle", style:"font-size:9.5px", "class":"mut"}) + ">" + r.s + "</text>";
    var bx = 200, by = y + 18;
    for (var j = 0; j < r.b.length; j++){
      var w = tw(r.b[j][1], 11) + 16;
      if (bx + w > 418){ bx = 200; by += 26; }
      s += B(bx + w / 2, by, r.b[j][1], r.b[j][0], null);
      bx += w + 6;
    }
    if (r.x) s += "<text" + at({x:200, y:by + 30, style:"font-size:9.5px", "class":"mut"}) + ">" + r.x + "</text>";
    if (r.n) s += "<circle" + at({"class":"bub", cx:458, cy:y + 36, r:29}) + "/><text" + at({x:458, y:y + 38, "text-anchor":"middle", "class":"b bubn", style:"font-size:" + (r.n.length > 3 ? 12.5 : 16) + "px"}) + ">" + r.n + "</text><text" + at({x:458, y:y + 52, "text-anchor":"middle", style:"font-size:8.5px", "class":"mut"}) + ">ATP</text>";
    s += "</g>";
    if (i < 4) s += "<path" + at({"class":"zone flow", d:"M99 " + (y + 74) + " V" + (y + 86)}) + "/>";
  }
  return s;
}

/* =====================================================================
   Étapes et contenus
   ===================================================================== */
var VOIES = [
 {k:"tr", t:"Transport des oses", vb:[0, 0, 560, 410], build:buildTransport,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Les oses alimentaires traversent l’<b>entérocyte</b> (passage <b>transcellulaire</b>) : entrée au pôle apical (lumière intestinale), sortie au pôle basolatéral vers le sang."},
   {t:"Hydrolyse des diholosides", foc:[0, 20, 320, 110], cap:"Seuls les <b>oses simples</b> sont absorbés. Le maltose, le lactose et le saccharose sont d’abord <b>hydrolysés</b> par les disaccharidases de la bordure en brosse (maltase, lactase, saccharase).", tg:[["mut", "lumière intestinale"]]},
   {t:"SGLT1", foc:[30, 76, 320, 130], cap:"<b>Glucose</b> et <b>galactose</b> entrent par <b>SGLT1</b> avec 2 Na⁺ (symport). Le Na⁺ descend son gradient et « tire » le glucose contre le sien : c’est un <b>transport actif secondaire</b>.", tg:[["atp", "actif secondaire"], ["mut", "pôle apical"]]},
   {t:"Pompe Na⁺/K⁺", foc:[250, 160, 310, 110], cap:"La <b>Na⁺/K⁺-ATPase</b> basolatérale expulse 3 Na⁺ et fait entrer 2 K⁺ en consommant 1 ATP. Elle maintient le Na⁺ intracellulaire bas : c’est elle qui crée le <b>gradient utilisé par SGLT1</b>.", tg:[["atp", "actif primaire : ATP"]]},
   {t:"GLUT5", foc:[30, 160, 320, 110], cap:"Le <b>fructose</b> entre par <b>GLUT5</b>, par <b>diffusion facilitée</b> (sans énergie, dans le sens de son gradient).", tg:[["mut", "diffusion facilitée"]]},
   {t:"GLUT2 basolatéral", foc:[240, 60, 320, 130], cap:"<b>Les trois oses</b> (glucose, galactose, fructose) sortent de l’entérocyte par <b>GLUT2</b>, au pôle basolatéral, par diffusion facilitée, puis gagnent le foie par la veine porte.", tg:[["mut", "diffusion facilitée"], ["mut", "pôle basolatéral"]]},
   {t:"Les GLUT des tissus", foc:[0, 270, 560, 140], cap:"<b>GLUT1</b> (érythrocytes) et <b>GLUT3</b> (neurones) : forte affinité, captent le glucose même à glycémie basse. <b>GLUT2</b> (foie, cellules β du pancréas) : <b>faible affinité</b>, l’entrée suit la glycémie. <b>GLUT4</b> (muscle, tissu adipeux) : recruté à la membrane par l’<b>insuline</b>."}
  ],
  keep:["Seuls les oses simples sont absorbés : les diholosides sont d’abord hydrolysés.", "Glucose et galactose : SGLT1, transport actif secondaire couplé au Na⁺.", "Fructose : GLUT5 (diffusion facilitée).", "Sortie des 3 oses par GLUT2 basolatéral.", "GLUT2 = faible affinité (foie, pancréas) ; GLUT4 = insulinodépendant (muscle, tissu adipeux)."]},

 {k:"gly", t:"Glycolyse", vb:[0, 0, 380, 640], build:buildGlycolyse,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Dans le <b>cytosol de toutes les cellules</b>, avec ou sans O₂ : 1 glucose (6 C) → <b>2 pyruvates</b> (3 C) en 10 réactions. Phase 1 : investissement de 2 ATP ; phase 2 : clivage en 2 trioses ; phase 3 (×2) : production d’ATP et de NADH,H⁺.", tg:[["mut", "cytosol"], ["mut", "aérobie et anaérobie"]]},
   {t:"Hexokinase", foc:glyFoc(0, 1), cap:"Le glucose est <b>phosphorylé</b> en <b>glucose-6-phosphate</b> : il ne peut plus ressortir de la cellule. L’hexokinase a une <b>forte affinité</b> pour le glucose (Km faible) ; dans le foie et le pancréas, c’est la <b>glucokinase</b> (faible affinité).", tg:[["atp", "−1 ATP"], ["irr", "irréversible"], ["allo", "allostérique"]]},
   {t:"Phosphoglucose isomérase", foc:glyFoc(1, 2), cap:"<b>Isomérisation</b> d’un aldose en cétose : glucose-6-P (aldohexose) → <b>fructose-6-P</b> (cétohexose). Pas de CO₂, pas d’ATP.", tg:[["mut", "isomérisation"], ["mut", "réversible"]]},
   {t:"Phosphofructokinase-1", foc:glyFoc(2, 3), cap:"2ᵉ phosphorylation : fructose-6-P → <b>fructose-1,6-bisphosphate</b>. La <b>PFK-1</b> est l’enzyme clé de la régulation (activée par l’AMP et le fructose-2,6-bisP, inhibée par l’ATP et le citrate).", tg:[["atp", "−1 ATP"], ["irr", "irréversible"], ["allo", "allostérique"]]},
   {t:"Aldolase", foc:[0, 168, 380, 170], cap:"L’<b>aldolase</b> clive l’hexose bisphosphate en <b>deux trioses phosphorylés</b> : le glycéraldéhyde-3-P et la dihydroxyacétone-P (DHAP). Aucun ATP n’est consommé.", tg:[["mut", "clivage"], ["mut", "réversible"]]},
   {t:"Triose phosphate isomérase", foc:[0, 240, 380, 110], cap:"Seul le <b>glycéraldéhyde-3-P</b> poursuit la glycolyse : la <b>DHAP est isomérisée</b> en glycéraldéhyde-3-P par la TPI. On obtient donc <b>2 glycéraldéhyde-3-P</b> par glucose : la suite est ×2.", tg:[["mut", "isomérisation"]]},
   {t:"Glycéraldéhyde-3-P DH", foc:glyFoc(4, 5), cap:"Seule <b>oxydation</b> de la glycolyse : le glycéraldéhyde-3-P est oxydé et phosphorylé (Pi) en 1,3-bisphosphoglycérate. Le <b>NAD⁺</b> est réduit en NADH,H⁺ : sans NAD⁺, la glycolyse s’arrête.", tg:[["nad", "+1 NADH,H⁺ (×2)"], ["mut", "+ Pi"]]},
   {t:"Phosphoglycérate kinase", foc:glyFoc(5, 6), cap:"1ʳᵉ synthèse d’ATP par <b>phosphorylation au niveau du substrat</b> : 1,3-bisphosphoglycérate + ADP → 3-phosphoglycérate + ATP. Avec ×2, les 2 ATP investis sont « remboursés ».", tg:[["atp", "+1 ATP (×2)"]]},
   {t:"Phosphoglycérate mutase", foc:glyFoc(6, 7), cap:"<b>Isomérisation</b> : le phosphate passe du carbone 3 au carbone 2 (3-phosphoglycérate → 2-phosphoglycérate). Pas d’ATP, pas de NADH.", tg:[["mut", "isomérisation"]]},
   {t:"Énolase", foc:glyFoc(7, 8), cap:"<b>Déshydratation</b> : le 2-phosphoglycérate perd une molécule d’eau et donne le <b>phosphoénolpyruvate</b> (PEP), composé très riche en énergie.", tg:[["gas", "−H₂O"]]},
   {t:"Pyruvate kinase", foc:glyFoc(8, 9), cap:"Le PEP transfère son phosphate à l’ADP : <b>pyruvate + ATP</b>. 3ᵉ réaction irréversible, catalysée par une enzyme allostérique (activée par le fructose-1,6-bisP, inhibée par l’ATP).", tg:[["atp", "+1 ATP (×2)"], ["irr", "irréversible"], ["allo", "allostérique"]]},
   {t:"Bilan", all:1, cap:"<b>Glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 pyruvates + 2 NADH,H⁺ + 2 ATP</b> (4 ATP produits − 2 consommés). Tous les intermédiaires sont phosphorylés. En aérobiose : 6 ou 8 ATP (selon la navette des NADH) ; en anaérobiose : 2 ATP.", tg:[["atp", "2 ATP nets"], ["nad", "2 NADH,H⁺"]]},
   {t:"Autres oses", solo:1, foc:[0, 90, 380, 230], cap:"Le <b>fructose</b> rejoint la glycolyse : dans le muscle, l’<b>hexokinase</b> le phosphoryle en fructose-6-P ; dans le foie, la <b>fructokinase</b> donne du fructose-1-P, clivé (aldolase B) en DHAP + glycéraldéhyde. Le <b>galactose</b> est converti en glucose-6-P.", tg:[["mut", "fructose · galactose"]]}
  ],
  keep:["Cytosol de toutes les cellules, en aérobiose comme en anaérobiose.", "3 réactions irréversibles = 3 enzymes allostériques : hexokinase, PFK-1, pyruvate kinase.", "Aucun CO₂ produit ; une seule oxydation (GAPDH, NAD⁺ indispensable).", "Bilan net : 2 pyruvates, 2 ATP, 2 NADH,H⁺.", "Aldolase = clivage ; TPI = DHAP → glycéraldéhyde-3-P ; énolase = déshydratation."]},

 {k:"pyr", t:"Devenir du pyruvate", vb:[0, 0, 480, 360], build:buildPyruvate,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Le pyruvate est un <b>carrefour</b> : réduit en lactate (anaérobiose), transaminé en alanine, ou, dans la mitochondrie, décarboxylé en acétyl-CoA ou carboxylé en oxaloacétate."},
   {t:"Fermentation lactique", foc:[0, 140, 260, 220], cap:"Sans O₂ (ou sans mitochondries : <b>érythrocytes</b>), la <b>lactate déshydrogénase</b> réduit le pyruvate en <b>lactate</b> en oxydant le NADH,H⁺. Le <b>NAD⁺ régénéré</b> permet à la glycolyse de continuer : bilan 2 ATP par glucose.", tg:[["nad", "NADH,H⁺ → NAD⁺"], ["mut", "cytosol"], ["mut", "anaérobiose"]]},
   {t:"Entrée dans la mitochondrie", foc:[110, 110, 260, 130], cap:"En aérobiose, le pyruvate formé dans le cytosol entre dans la <b>matrice mitochondriale</b> grâce à un transporteur de la membrane interne.", tg:[["mut", "aérobiose"]]},
   {t:"Pyruvate déshydrogénase", foc:[180, 40, 300, 200], cap:"<b>Décarboxylation oxydative</b> : pyruvate + NAD⁺ + CoA-SH → <b>acétyl-CoA</b> + CO₂ + NADH,H⁺. Complexe <b>PDH</b>, dans la matrice, irréversible. L’acétyle est transféré sur le <b>coenzyme A</b> (coenzyme de transfert de groupe). <b>Pas d’O₂ consommé.</b>", tg:[["nad", "+1 NADH,H⁺"], ["gas", "+1 CO₂"], ["irr", "irréversible"]]},
   {t:"Pyruvate carboxylase", foc:[180, 150, 300, 210], cap:"<b>Carboxylation</b> : pyruvate + CO₂ + ATP → <b>oxaloacétate</b>. Réaction anaplérotique (elle réapprovisionne le cycle de Krebs) et 1ʳᵉ étape de la néoglucogenèse.", tg:[["atp", "−1 ATP"], ["gas", "+ CO₂ fixé"]]},
   {t:"Transamination", foc:[60, 150, 240, 200], cap:"La <b>transamination</b> (ALAT) convertit le pyruvate en <b>alanine</b>, et inversement : lien entre métabolisme des glucides et des acides aminés.", tg:[["mut", "réversible"]]},
   {t:"Vers le cycle de Krebs", foc:[280, 50, 200, 290], cap:"L’acétyl-CoA et l’oxaloacétate, <b>tous deux obtenus à partir du pyruvate</b>, se condensent pour démarrer le cycle de Krebs (citrate synthase)."},
   {t:"Bilan", all:1, cap:"<b>Anaérobiose</b> : glucose → 2 lactates + 2 ATP. <b>Aérobiose</b> : 2 pyruvates → 2 acétyl-CoA + 2 CO₂ + 2 NADH,H⁺ (soit 6 ATP), puis cycle de Krebs."}
  ],
  keep:["Fermentation lactique : régénère le NAD⁺ (indispensable dans l’érythrocyte).", "PDH : décarboxylation oxydative, matrice mitochondriale, irréversible, sans O₂.", "Produits de la PDH : acétyl-CoA + CO₂ + NADH,H⁺.", "Pyruvate carboxylase : pyruvate → oxaloacétate (consomme 1 ATP).", "Le pyruvate a plusieurs devenirs en aérobiose, pas seulement l’acétyl-CoA."]},

 {k:"kr", t:"Cycle de Krebs", vb:[-20, -24, 500, 470], build:function(){ return buildKrebs(false); },
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Dans la <b>matrice mitochondriale</b>, le cycle oxyde l’acétyle (2 C) de l’acétyl-CoA en <b>2 CO₂</b>, en réduisant 3 NAD⁺ et 1 FAD. 8 réactions ; l’oxaloacétate est régénéré à chaque tour.", tg:[["mut", "matrice mitochondriale"]]},
   {t:"Citrate synthase", foc:krebsFoc(1), cap:"<b>Condensation</b> : acétyl-CoA (2 C) + oxaloacétate (4 C) + H₂O → <b>citrate</b> (6 C) + CoA-SH. Le cycle commence avec l’acétyl-CoA, pas avec le pyruvate.", tg:[["mut", "condensation"]]},
   {t:"Aconitase", foc:krebsFoc(2), cap:"<b>Isomérisation</b> du citrate en <b>isocitrate</b> (via le cis-aconitate). Citrate et isocitrate sont des isomères à 6 C portant 3 fonctions acide carboxylique.", tg:[["mut", "isomérisation"]]},
   {t:"Isocitrate déshydrogénase", foc:krebsFoc(3), cap:"1ʳᵉ <b>décarboxylation oxydative</b> : isocitrate (6 C) → <b>α-cétoglutarate</b> (5 C) + CO₂, avec réduction d’un NAD⁺.", tg:[["nad", "+1 NADH,H⁺"], ["gas", "+1 CO₂"]]},
   {t:"α-cétoglutarate déshydrogénase", foc:krebsFoc(4), cap:"2ᵉ <b>décarboxylation oxydative</b> : α-cétoglutarate (5 C) + CoA-SH → <b>succinyl-CoA</b> (4 C) + CO₂ + NADH,H⁺.", tg:[["nad", "+1 NADH,H⁺"], ["gas", "+1 CO₂"]]},
   {t:"Succinyl-CoA synthétase", foc:krebsFoc(5), cap:"La liaison riche en énergie du succinyl-CoA sert à phosphoryler le GDP : <b>succinate + GTP</b> (≈ 1 ATP) + CoA-SH. Aussi appelée succinate thiokinase.", tg:[["atp", "+1 GTP"]]},
   {t:"Succinate déshydrogénase", foc:krebsFoc(6), cap:"<b>Oxydation</b> du succinate en <b>fumarate</b>. Le <b>FAD</b>, groupement prosthétique, est réduit en FADH₂. Seule enzyme du cycle ancrée dans la membrane interne : c’est le <b>complexe II</b> de la chaîne respiratoire.", tg:[["fad", "+1 FADH₂"], ["mut", "complexe II"]]},
   {t:"Fumarase", foc:krebsFoc(7), cap:"<b>Hydratation</b> : fumarate + H₂O → <b>malate</b>. Ce n’est ni une décarboxylation, ni une déshydratation.", tg:[["gas", "+ H₂O"], ["mut", "hydratation"]]},
   {t:"Malate déshydrogénase", foc:krebsFoc(8), cap:"Le malate est <b>oxydé</b> en <b>oxaloacétate</b>, qui peut accueillir un nouvel acétyl-CoA. 3ᵉ NADH,H⁺ du tour.", tg:[["nad", "+1 NADH,H⁺"]]},
   {t:"Bilan d’un tour", all:1, cap:"Pour <b>1 acétyl-CoA</b> : 3 NADH,H⁺ + 1 FADH₂ + 1 GTP + 2 CO₂. Après réoxydation des coenzymes : 3 × 3 + 2 + 1 = <b>12 ATP</b>. Pour 1 glucose : 2 tours.", tg:[["nad", "3 NADH,H⁺"], ["fad", "1 FADH₂"], ["atp", "1 GTP"], ["gas", "2 CO₂"]]},
   {t:"Carrefour métabolique", all:1, cap:"Le cycle reçoit l’acétyl-CoA des <b>glucides</b>, des <b>acides gras</b> (β-oxydation) et de certains <b>acides aminés</b>, et fournit des précurseurs de biosynthèses. L’oxaloacétate peut aussi venir de la carboxylation du pyruvate."}
  ],
  keep:["Matrice mitochondriale (sauf la succinate DH : membrane interne = complexe II).", "Débute par acétyl-CoA + oxaloacétate → citrate (6 C).", "2 décarboxylations oxydatives : isocitrate DH et α-cétoglutarate DH.", "Fumarase = hydratation ; malate → oxaloacétate = oxydation.", "1 tour : 3 NADH,H⁺, 1 FADH₂, 1 GTP, 2 CO₂ → 12 ATP."]},

 {k:"cr", t:"Chaîne respiratoire", vb:[0, 0, 560, 340], build:buildChaine,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Dans la <b>membrane interne</b> mitochondriale : 4 complexes et 2 transporteurs mobiles (ubiquinone, cytochrome c) font passer les électrons des coenzymes réduits jusqu’à l’<b>O₂</b>, en pompant des protons. L’<b>ATP synthase</b> utilise ce gradient.", tg:[["mut", "membrane interne"]]},
   {t:"Complexe I", foc:[0, 20, 210, 300], cap:"La NADH déshydrogénase <b>oxyde le NADH,H⁺</b> en NAD⁺ (la chaîne oxyde les coenzymes, elle ne les réduit pas). Les 2 e⁻ passent à l’ubiquinone et <b>4 H⁺</b> sont pompés vers l’espace intermembranaire. Contient du FMN.", tg:[["nad", "NADH,H⁺ oxydé"], ["mut", "4 H⁺"]]},
   {t:"Complexe II", foc:[60, 100, 190, 220], cap:"La <b>succinate déshydrogénase</b> (enzyme du cycle de Krebs) transfère les électrons du <b>FADH₂</b> à l’ubiquinone. Le complexe II <b>ne pompe pas de protons</b>.", tg:[["fad", "FADH₂ oxydé"], ["mut", "0 H⁺"]]},
   {t:"Ubiquinone", foc:[90, 90, 190, 120], cap:"L’<b>ubiquinone</b> (coenzyme Q), <b>liposoluble</b>, circule dans la membrane : elle accepte 2 e⁻ des complexes I et II (Q → QH₂, ubiquinol) et les cède au complexe III.", tg:[["mut", "transporteur mobile"]]},
   {t:"Complexe III", foc:[160, 20, 200, 300], cap:"Le complexe III (cytochromes b et c₁) transfère les électrons de l’ubiquinol au cytochrome c et pompe <b>4 H⁺</b>.", tg:[["mut", "4 H⁺"]]},
   {t:"Cytochrome c", foc:[230, 40, 180, 140], cap:"Le <b>cytochrome c</b>, petite protéine hydrosoluble sur la face externe de la membrane interne, transporte <b>un électron</b> à la fois (grâce à son fer) du complexe <b>III</b> au complexe <b>IV</b>.", tg:[["mut", "transporteur mobile"], ["mut", "1 e⁻"]]},
   {t:"Complexe IV", foc:[280, 20, 190, 300], cap:"La cytochrome c oxydase cède les électrons à l’<b>O₂, accepteur final</b>, réduit en <b>H₂O</b>, et pompe <b>2 H⁺</b>. Sans O₂, toute la chaîne s’arrête.", tg:[["gas", "½ O₂ → H₂O"], ["mut", "2 H⁺"]]},
   {t:"ATP synthase", foc:[380, 20, 180, 315], cap:"Les <b>H⁺</b> (pas des K⁺) redescendent leur gradient vers la matrice à travers l’<b>ATP synthase</b>, qui phosphoryle l’ADP : <b>ADP + Pi → ATP</b>. C’est le couplage chimiosmotique de la <b>phosphorylation oxydative</b>.", tg:[["atp", "ADP + Pi → ATP"]]},
   {t:"Bilan", all:1, cap:"<b>NADH,H⁺</b> : 4 + 4 + 2 = <b>10 H⁺</b> → 3 ATP. <b>FADH₂</b> (entrée au complexe II) : 4 + 2 = <b>6 H⁺</b> → 2 ATP. Produits : H₂O et ATP — <b>pas de CO₂</b>.", tg:[["nad", "10 H⁺ → 3 ATP"], ["fad", "6 H⁺ → 2 ATP"]]},
   {t:"Navettes", foc:[40, 20, 270, 190], cap:"Le <b>NADH,H⁺ du cytosol</b> (glycolyse) ne traverse pas la membrane interne. Ses électrons entrent par une <b>navette</b> : malate-aspartate (→ NADH mitochondrial, 3 ATP) ou glycérol-3-phosphate (→ FADH₂, 2 ATP). D’où 6 ou 8 ATP pour la glycolyse et 36 ou 38 ATP au total.", tg:[["mut", "malate-aspartate"], ["mut", "glycérol-3-P"]]}
  ],
  keep:["Membrane interne ; 4 complexes + ubiquinone + cytochrome c + ATP synthase.", "Pompent des H⁺ : I (4), III (4), IV (2). Le complexe II n’en pompe pas.", "Cytochrome c : 1 e⁻ du complexe III au IV.", "O₂ = accepteur final, réduit en H₂O.", "10 H⁺ par NADH,H⁺ ; 6 H⁺ par FADH₂."]},

 {k:"co", t:"Coenzymes", vb:[0, 0, 500, 440], build:buildCoenzymes,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"Les coenzymes d’<b>oxydoréduction</b> (NAD⁺, FAD, ubiquinone) transportent des électrons ; d’autres, comme le <b>coenzyme A</b>, transfèrent des groupements. Beaucoup dérivent de vitamines B."},
   {t:"NAD⁺", foc:[0, 10, 500, 92], cap:"Le <b>NAD⁺</b> (vitamine <b>B3</b>, niacine) capte un ion hydrure, soit <b>2 électrons</b> : NAD⁺ + 2 e⁻ + 2 H⁺ → NADH,H⁺. C’est un <b>cosubstrat</b> : il se fixe, se réduit puis quitte l’enzyme. Il est réoxydé dans le cytosol (LDH) ou la mitochondrie (complexe I).", tg:[["nad", "cosubstrat"], ["mut", "vit. B3"]]},
   {t:"FAD", foc:[0, 94, 500, 92], cap:"Le <b>FAD</b> (vitamine <b>B2</b>, riboflavine) accepte aussi <b>2 électrons</b> (FAD → FADH₂). C’est un <b>groupement prosthétique</b>, fixé à son enzyme : la succinate déshydrogénase (complexe II). Le FMN, voisin, est dans le complexe I.", tg:[["fad", "groupement prosthétique"], ["mut", "vit. B2"]]},
   {t:"Ubiquinone", foc:[0, 178, 500, 92], cap:"L’<b>ubiquinone</b> (coenzyme Q) est <b>liposoluble</b> : elle diffuse dans la membrane interne et transporte <b>2 électrons</b> (Q → QH₂, ubiquinol) des complexes I et II vers le complexe III.", tg:[["gas", "transporteur mobile"]]},
   {t:"Coenzyme A", foc:[0, 262, 500, 92], cap:"Le <b>coenzyme A</b> (vitamine <b>B5</b>) est un coenzyme de <b>transfert de groupement</b> (acyle, acétyle) : il ne participe à aucune oxydoréduction. La chaîne respiratoire ne l’« oxyde » pas.", tg:[["mut", "transfert de groupe"], ["mut", "vit. B5"]]},
   {t:"Cosubstrat ou prosthétique ?", foc:[0, 0, 500, 190], cap:"<b>Cosubstrat</b> (NAD⁺) : lié de façon transitoire, il diffuse d’une enzyme à l’autre. <b>Groupement prosthétique</b> (FAD) : lié fortement et en permanence à son enzyme. Attention : FAD et NAD⁺ ne diffèrent pas « que par un phosphate » (c’est NAD⁺ / NADP⁺).", tg:[["nad", "NAD⁺ : cosubstrat"], ["fad", "FAD : prosthétique"]]},
   {t:"Qui fait la spécificité ?", foc:[0, 340, 500, 100], cap:"<b>Holoenzyme = apoenzyme + coenzyme.</b> La <b>spécificité de substrat</b> est portée par l’apoenzyme (partie protéique) : changer de coenzyme ne permettrait pas à la glucokinase de phosphoryler le fructose. Le coenzyme détermine le type de réaction."}
  ],
  keep:["NAD⁺ (vit. B3) : cosubstrat ; FAD (vit. B2) : groupement prosthétique.", "NAD⁺, FAD et ubiquinone transportent 2 électrons.", "Le cytochrome c, lui, transporte 1 électron (fer).", "Coenzyme A : transfert de groupement, pas d’oxydoréduction.", "Spécificité de substrat = apoenzyme, pas le coenzyme."]},

 {k:"reg", t:"Régulation", vb:[0, 0, 500, 420], build:buildRegulation,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"La glycolyse est régulée au niveau de ses <b>3 enzymes allostériques</b> (réactions irréversibles) par les <b>hormones</b> (insuline, glucagon) et par la <b>charge énergétique</b> de la cellule (ATP, AMP)."},
   {t:"Insuline", foc:[0, 20, 350, 300], cap:"Sécrétée par les <b>cellules β</b> des îlots de Langerhans, l’<b>insuline</b> (hormone peptidique) est la seule hormone <b>hypoglycémiante</b>. Elle <b>stimule la glycolyse</b> au niveau des <b>3 enzymes allostériques</b> et recrute GLUT4 (muscle, adipocyte).", tg:[["ok", "stimule la glycolyse"], ["mut", "cellules β"]]},
   {t:"Glucagon", foc:[0, 170, 350, 200], cap:"Sécrété par les <b>cellules α</b>, le <b>glucagon</b> est <b>hyperglycémiant</b>. Il <b>inhibe la glycolyse</b> (baisse du fructose-2,6-bisP, donc frein sur la PFK-1) et <b>favorise l’utilisation des stocks</b> de glucose (glycogénolyse) et la néoglucogenèse.", tg:[["ko", "inhibe la glycolyse"], ["mut", "cellules α"]]},
   {t:"Charge énergétique", foc:[210, 50, 290, 370], cap:"Quand la cellule a <b>beaucoup d’ATP</b>, la glycolyse est <b>inhibée</b> (PFK-1, pyruvate kinase). Quand l’<b>AMP</b> augmente (cellule en manque d’énergie), elle est <b>activée</b>.", tg:[["ko", "ATP ↑ : inhibe"], ["ok", "AMP ↑ : active"]]},
   {t:"Hexokinase / glucokinase", foc:[200, 20, 300, 120], cap:"L’<b>hexokinase</b> (forte affinité, Km faible) est inhibée par son produit, le glucose-6-P. La <b>glucokinase</b> du foie et du pancréas a une <b>faible affinité</b> : elle n’agit qu’à glycémie élevée et son expression est stimulée par l’insuline.", tg:[["mut", "rétro-inhibition"]]},
   {t:"PFK-1, l’étape clé", foc:[200, 150, 300, 140], cap:"La <b>PFK-1</b> est le principal point de contrôle : activée par l’<b>AMP</b> et le <b>fructose-2,6-bisphosphate</b> (dont le taux monte avec l’insuline), inhibée par l’<b>ATP</b> et le <b>citrate</b>.", tg:[["ok", "+ AMP, F-2,6-bisP"], ["ko", "− ATP, citrate"]]},
   {t:"Pyruvate kinase", foc:[200, 290, 300, 130], cap:"La <b>pyruvate kinase</b> est activée par le <b>fructose-1,6-bisphosphate</b> (activation « en avant ») et inhibée par l’<b>ATP</b>. Le glucagon l’inhibe (dans le foie).", tg:[["ok", "+ F-1,6-bisP"], ["ko", "− ATP"]]}
  ],
  keep:["Insuline : cellules β, hypoglycémiante, stimule la glycolyse (3 enzymes allostériques).", "Glucagon : cellules α, hyperglycémiant, inhibe la glycolyse, libère le glucose des stocks.", "Beaucoup d’ATP = glycolyse inhibée ; AMP = glycolyse activée.", "PFK-1 : enzyme clé (fructose-2,6-bisP, AMP, ATP, citrate).", "L’insuline est une hormone peptidique, pas un glucide."]},

 {k:"bil", t:"Bilan énergétique", vb:[0, 0, 500, 540], build:buildBilan,
  steps:[
   {t:"Vue d’ensemble", all:1, cap:"L’oxydation complète d’un glucose fournit <b>36 ou 38 ATP</b> selon la navette utilisée pour les NADH,H⁺ de la glycolyse. Conventions du cours : NADH,H⁺ = 3 ATP, FADH₂ = 2 ATP."},
   {t:"Glycolyse", foc:bilFoc(0), cap:"<b>2 ATP</b> nets + <b>2 NADH,H⁺</b> cytosoliques. Via la navette glycérol-3-P (2 ATP chacun) ou malate-aspartate (3 ATP chacun) : <b>6 ou 8 ATP</b>.", tg:[["atp", "2 ATP"], ["nad", "2 NADH,H⁺"]]},
   {t:"Décarboxylation du pyruvate", foc:bilFoc(1), cap:"2 pyruvates → 2 acétyl-CoA : <b>2 NADH,H⁺</b> (6 ATP) et <b>2 CO₂</b>, dans la matrice (et non dans le cytoplasme).", tg:[["nad", "2 NADH,H⁺"], ["gas", "2 CO₂"]]},
   {t:"Cycle de Krebs ×2", foc:bilFoc(2), cap:"2 tours : <b>6 NADH,H⁺</b> (18 ATP) + <b>2 FADH₂</b> (4 ATP) + <b>2 GTP</b> (2 ATP) = <b>24 ATP</b>, et <b>4 CO₂</b>.", tg:[["nad", "6 NADH,H⁺"], ["fad", "2 FADH₂"], ["atp", "2 GTP"]]},
   {t:"Chaîne respiratoire", foc:bilFoc(3), cap:"La phosphorylation oxydative convertit les coenzymes réduits en ATP : 10 H⁺ → 3 ATP par NADH,H⁺ ; 6 H⁺ → 2 ATP par FADH₂. L’O₂ est réduit en H₂O.", tg:[["nad", "×3"], ["fad", "×2"]]},
   {t:"Total", foc:bilFoc(4), cap:"<b>6–8 + 6 + 24 = 36 ou 38 ATP</b>. Les <b>6 CO₂</b> sont tous produits dans la mitochondrie (2 par la PDH, 4 par le cycle de Krebs), aucun dans le cytoplasme.", tg:[["atp", "36 ou 38 ATP"], ["gas", "6 CO₂"]]},
   {t:"Et sans oxygène ?", foc:[0, 436, 500, 104], cap:"En <b>anaérobiose</b> (ou dans l’érythrocyte), le glucose donne <b>2 lactates et 2 ATP</b> seulement : le NADH,H⁺ est réoxydé par la lactate déshydrogénase au lieu de la chaîne respiratoire.", tg:[["atp", "2 ATP"]]}
  ],
  keep:["Oxydation complète d’un glucose : 36 ou 38 ATP.", "Glycolyse : 6 ou 8 ATP en aérobiose, 2 en anaérobiose.", "1 acétyl-CoA dans le cycle de Krebs : 12 ATP.", "6 CO₂ par glucose, tous dans la mitochondrie.", "Anaérobiose : 2 lactates + 2 ATP."]}
];
