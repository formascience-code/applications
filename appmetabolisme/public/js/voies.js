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
function L(d, s, o){ o = o || {}; return "<path" + at({"class": el("edge" + (o.two ? " two" : "") + (o.cls ? " " + o.cls : ""), s), id:o.id, d:d, "data-s":sv(s)}) + "/>"; }
/* texte (lignes multiples si tableau) */
function T(x, y, txt, s, o){
  o = o || {}; var fs = o.fs || 11, lines = [].concat(txt), r = "";
  r += "<text" + at({"class": el("lab " + (o.cls || ""), s), id:o.id, x:x, y:y, "text-anchor":o.anchor || "middle", "data-s":sv(s), style:"font-size:" + fs + "px"}) + ">";
  for (var i = 0; i < lines.length; i++) r += i ? "<tspan" + at({x:x, dy:fs * 1.25}) + ">" + lines[i] + "</tspan>" : lines[i];
  return r + "</text>";
}
/* pastille de cofacteur : kind = atp | nad | fad | gas | sub */
function B(cx, cy, txt, kind, s, o){
  o = o || {}; var fs = o.fs || 11, w = tw(txt, fs) + 16, h = fs + 10;
  return "<g" + at({"class": el("badge k-" + kind + (o.cls ? " " + o.cls : ""), s), id:o.id, "data-s":sv(s)}) + "><rect" + at({x:cx - w / 2, y:cy - h / 2, width:w, height:h, rx:h / 2}) + "/><text" + at({x:cx, y:cy + fs * 0.36, "text-anchor":"middle", style:o.fs ? "font-size:" + fs + "px" : null}) + ">" + txt + "</text></g>";
}
/* chiffre cerclé (schéma d'annale) */
function NUM(cx, cy, n){ return "<g class=\"num\"><circle" + at({cx:cx, cy:cy, r:11}) + "/><text" + at({x:cx, y:cy + 4.5, "text-anchor":"middle"}) + ">" + n + "</text></g>"; }
function Z(x, y, w, h, cls, rx){ return "<rect" + at({"class":"zone " + cls, x:x, y:y, width:w, height:h, rx:rx || 0}) + "/>"; }
function ZL(x, y, txt, anchor){ return T(x, y, txt, null, {cls:"zl", fs:9.5, anchor:anchor || "start"}); }


/* transporteur membranaire : deux demi-protéines formant un canal (centré sur la membrane) */
function TRP(cx, cy, fill, line, sc){
  sc = sc || 1;
  return "<g transform=\"translate(" + cx + " " + cy + ") scale(" + sc + ")\" fill=\"" + fill + "\" stroke=\"" + line + "\" stroke-width=\"1.6\" stroke-linejoin=\"round\">" +
    "<path d=\"M-9 -18C-21 -28 -36 -19 -34 -8C-31 0 -32 8 -35 13C-37 23 -20 28 -10 19C-3 12 -11 6 -9 0C-7 -6 -3 -12 -9 -18Z\"/>" +
    "<path d=\"M10 -20C22 -26 35 -19 33 -8C30 1 31 8 35 15C38 24 20 28 11 19C4 12 10 7 9 1C7 -6 4 -14 10 -20Z\"/></g>";
}
/* hématie (disque biconcave) */
function ERY(cx, cy, rot){
  return "<g transform=\"translate(" + cx + " " + cy + ") rotate(" + (rot || 0) + ")\"><ellipse rx=\"19\" ry=\"9\" fill=\"url(#ery-g)\" stroke=\"#9f4b48\" stroke-width=\"1\"/><ellipse rx=\"8\" ry=\"3\" fill=\"#e9a49b\" opacity=\".8\"/></g>";
}

/* petit cycle (et non un simple cercle) : 3 arcs fléchés et des intermédiaires */
function CYCLE(cx, cy, r){
  var s = "";
  for (var k = 0; k < 3; k++){
    var d1 = k * 120 + 14, d2 = k * 120 + 96, a1 = d1 * Math.PI / 180, a2 = d2 * Math.PI / 180;
    s += "<path d=\"M" + f1(cx + r * Math.cos(a1)) + " " + f1(cy + r * Math.sin(a1)) + " A" + r + " " + r + " 0 0 1 " + f1(cx + r * Math.cos(a2)) + " " + f1(cy + r * Math.sin(a2)) + "\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"3\" stroke-linecap=\"round\"/>";
    /* pointe de flèche tangente au bout de l'arc */
    s += "<path d=\"M5 0 L-4 -4.5 L-4 4.5 Z\" fill=\"var(--brand)\" transform=\"translate(" + f1(cx + r * Math.cos(a2)) + " " + f1(cy + r * Math.sin(a2)) + ") rotate(" + (d2 + 90) + ")\"/>";
    var am = (k * 120 + 110) * Math.PI / 180;
    s += "<circle cx=\"" + f1(cx + r * Math.cos(am)) + "\" cy=\"" + f1(cy + r * Math.sin(am)) + "\" r=\"4\" fill=\"var(--surface)\" stroke=\"var(--ink-3)\" stroke-width=\"1.5\"/>";
  }
  return s;
}
/* protéine membranaire de forme organique */
function BLOB(cx, cy, rx, ry, fill, line){
  return "<path d=\"M" + (cx - rx) + " " + cy + " C" + (cx - rx) + " " + (cy - ry * 1.15) + " " + (cx + rx * 0.9) + " " + (cy - ry * 1.2) + " " + (cx + rx) + " " + (cy - ry * 0.1) +
    " C" + (cx + rx * 1.08) + " " + (cy + ry * 1.05) + " " + (cx - rx * 0.85) + " " + (cy + ry * 1.18) + " " + (cx - rx) + " " + cy + " Z\" fill=\"" + fill + "\" stroke=\"" + line + "\" stroke-width=\"1.8\"/>";
}

/* =====================================================================
   1. Transport des oses
   ===================================================================== */
function buildTransport(){
  /* entérocyte (bordure en brosse, noyau), transporteurs dans la membrane, capillaire sanguin en bas ;
     puis, séparément, les GLUT des tissus */
  var s = "", x;
  s += "<defs><linearGradient id=\"plasma-g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f7d8d4\"/><stop offset=\".5\" stop-color=\"#fbe9e6\"/><stop offset=\"1\" stop-color=\"#f3cdc8\"/></linearGradient>" +
    "<radialGradient id=\"ery-g\" cx=\"45%\" cy=\"40%\" r=\"70%\"><stop offset=\"0\" stop-color=\"#c2615b\"/><stop offset=\".6\" stop-color=\"#dc8279\"/><stop offset=\"1\" stop-color=\"#a8494a\"/></radialGradient></defs>";
  /* lumière intestinale */
  s += Z(0, 0, 400, 70, "z-lumen", 14) + ZL(12, 16, "LUMIÈRE INTESTINALE");
  s += T(110, 34, "Glucose, galactose", null, {cls:"b", fs:13, id:"t-glc"}) + T(110, 50, "+ 2 Na⁺", null, {fs:11.5});
  s += T(290, 40, "Fructose", null, {cls:"b", fs:13, id:"t-fru"});
  /* entérocyte : corps cellulaire + microvillosités */
  s += "<rect x=\"10\" y=\"88\" width=\"380\" height=\"176\" rx=\"20\" fill=\"#f6f8f1\" stroke=\"#a6ab99\" stroke-width=\"1.8\"/>";
  for (x = 22; x <= 380; x += 15){ if (Math.abs(x - 110) < 34 || Math.abs(x - 290) < 34) continue; s += "<rect x=\"" + (x - 5) + "\" y=\"70\" width=\"10\" height=\"28\" rx=\"5\" fill=\"#f6f8f1\" stroke=\"#a6ab99\" stroke-width=\"1.4\"/>"; }
  s += "<rect x=\"11\" y=\"89\" width=\"378\" height=\"12\" fill=\"#f6f8f1\"/>";
  s += "<ellipse cx=\"200\" cy=\"206\" rx=\"36\" ry=\"22\" fill=\"#efe8f2\" stroke=\"#b9a5c4\" stroke-width=\"1.4\"/><ellipse cx=\"208\" cy=\"202\" rx=\"7\" ry=\"5\" fill=\"#d9c9e1\"/>";
  s += T(380, 150, "ENTÉROCYTE", null, {cls:"zl", fs:10, anchor:"end"});
  /* transporteurs apicaux */
  s += L("M110 54 V66", null) + L("M110 112 V150", null) + TRP(110, 90, "#e0edf4", "#8caabe", 0.85);
  s += L("M290 46 V66", null) + L("M290 112 V150", null) + TRP(290, 90, "#e9def0", "#aa8eb7", 0.85);
  s += T(146, 124, "SGLT1", null, {cls:"b", fs:13, anchor:"start", id:"t-sglt"}) + T(326, 124, "GLUT5", null, {cls:"b", fs:13, anchor:"start", id:"t-glut5"});
  s += T(200, 166, "glucose · galactose · fructose", null, {fs:11.5, cls:"mut"});
  /* membrane basolatérale */
  s += L("M110 178 V246", null) + TRP(110, 264, "#e9def0", "#aa8eb7", 0.85) + T(146, 248, "GLUT2", null, {cls:"b", fs:13, anchor:"start", id:"t-glut2"});
  s += "<g><ellipse cx=\"290\" cy=\"264\" rx=\"26\" ry=\"19\" fill=\"#f6efdf\" stroke=\"#c2a05a\" stroke-width=\"1.6\"/><ellipse cx=\"290\" cy=\"264\" rx=\"9\" ry=\"12\" fill=\"#fbf6ea\" stroke=\"#c2a05a\" stroke-width=\"1.2\"/></g>";
  s += T(290, 236, "Na⁺/K⁺-ATPase", null, {cls:"b", fs:12.5, id:"t-nak"}) + B(352, 212, "ATP → ADP", "atp", null, {id:"t-atp", fs:11});
  /* capillaire sanguin */
  s += "<rect x=\"0\" y=\"300\" width=\"382\" height=\"74\" fill=\"url(#plasma-g)\"/>";
  s += "<path d=\"M0 300H382 M0 374H382\" stroke=\"#c38c87\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M0 305H382 M0 369H382\" stroke=\"#e0ada7\" stroke-width=\"1\" fill=\"none\"/>";
  s += "<ellipse cx=\"382\" cy=\"337\" rx=\"12\" ry=\"37\" fill=\"#f7d8d4\" stroke=\"#c38c87\" stroke-width=\"2.5\"/><ellipse cx=\"382\" cy=\"337\" rx=\"7\" ry=\"31\" fill=\"#fbe9e6\" stroke=\"#e0ada7\"/>";
  s += ERY(46, 350, 8) + ERY(200, 356, -6) + ERY(334, 348, 12);
  s += L("M110 286 V328", null) + L("M276 285 V322", null) + L("M304 322 V286", null);
  s += T(268, 318, "3 Na⁺", null, {anchor:"end", fs:12, cls:"b"}) + T(312, 318, "2 K⁺", null, {anchor:"start", fs:12, cls:"b"});
  s += T(12, 392, "CAPILLAIRE SANGUIN → veine porte", null, {cls:"zl", fs:10, anchor:"start"});
  /* GLUT des tissus (partie 2) : où ? (cartes avec le tissu dessiné) et quelle affinité ? (axe) */
  s += T(200, 440, "Les GLUT des tissus", null, {cls:"b", fs:15});
  var G = [
    {n:"GLUT1", l:["Érythrocytes"], a:"Forte affinité", c:"#c97a72", soft:"#fbeeec", km:96},
    {n:"GLUT2", l:["Foie", "Pancréas β"], a:"Faible affinité", c:"#b8924a", soft:"#f8f0df", km:344},
    {n:"GLUT3", l:["Neurones"], a:"Très forte affinité", c:"#6f8aa3", soft:"#ebf1f6", km:52},
    {n:"GLUT4", l:["Muscle", "Adipocytes"], a:"Affinité moyenne", c:"#a6ab99", soft:"#f1f3ec", km:196}];
  function tissue(i){
    var d = "";
    if (i == 0) d += ERY(-12, -8, -12) + ERY(12, 9, 16);
    if (i == 1) d += "<path d=\"M-30 -8 C-18 -22 22 -20 30 -12 C26 2 4 18 -12 16 C-28 12 -34 0 -30 -8 Z\" fill=\"#c98a7a\" stroke=\"#9c5f52\" stroke-width=\"1.3\"/><path d=\"M2 -19 C0 -6 -2 6 -6 15\" stroke=\"#9c5f52\" stroke-width=\"1\" fill=\"none\" opacity=\".6\"/>" +
      "<path d=\"M-6 24 C4 20 18 22 30 18\" stroke=\"#e3b98f\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/>";
    if (i == 2){
      var dn = ""; [[-30, -14], [-26, 12], [-8, -22], [6, 20], [-34, 0]].forEach(function(q){ dn += "M-8 0 L" + (-8 + q[0] * 0.7) + " " + (q[1] * 0.7) + " "; });
      d += "<path d=\"" + dn + "M-8 0 C8 -2 18 6 32 4\" stroke=\"#6f8aa3\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"/>" +
        "<circle cx=\"-8\" cy=\"0\" r=\"9\" fill=\"#d6e1ea\" stroke=\"#6f8aa3\" stroke-width=\"1.5\"/><circle cx=\"-8\" cy=\"0\" r=\"3.2\" fill=\"#6f8aa3\"/>" +
        "<path d=\"M32 4 l4 -4 M32 4 l4 4\" stroke=\"#6f8aa3\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>";
    }
    if (i == 3){
      d += "<rect x=\"-32\" y=\"-20\" width=\"40\" height=\"26\" rx=\"8\" fill=\"#e2b8ae\" stroke=\"#a9746a\" stroke-width=\"1.3\"/>";
      for (var k = 0; k < 5; k++) d += "<path d=\"M" + (-25 + k * 6.5) + " -18 V4\" stroke=\"#a9746a\" stroke-width=\"1\" opacity=\".55\"/>";
      d += "<circle cx=\"20\" cy=\"-6\" r=\"10\" fill=\"#fbf1d8\" stroke=\"#c2a05a\" stroke-width=\"1.3\"/><circle cx=\"6\" cy=\"18\" r=\"9\" fill=\"#fbf1d8\" stroke=\"#c2a05a\" stroke-width=\"1.3\"/><circle cx=\"25\" cy=\"15\" r=\"7\" fill=\"#fbf1d8\" stroke=\"#c2a05a\" stroke-width=\"1.3\"/>";
    }
    return d;
  }
  for (var i = 0; i < 4; i++){
    var g = G[i], x0 = i % 2 ? 206 : 6, y0 = 454 + Math.floor(i / 2) * 136;
    s += "<rect x=\"" + x0 + "\" y=\"" + y0 + "\" width=\"188\" height=\"128\" rx=\"16\" fill=\"" + g.soft + "\" stroke=\"" + g.c + "\" stroke-width=\"1.4\" stroke-opacity=\".6\"/>";
    s += "<g transform=\"translate(" + (x0 + 42) + " " + (y0 + 64) + ") scale(1.05)\">" + tissue(i) + "</g>";
    var tx = x0 + 86, n = g.l.length + 1 + (i == 3 ? 1 : 0), ty0 = y0 + 64 - (n * 16 + 20) / 2 + 14;
    s += "<text" + at({id:"t-c" + i, x:tx, y:ty0, "text-anchor":"start", "class":"b", style:"font-size:17px"}) + ">" + g.n + "</text>";
    for (var j = 0; j < g.l.length; j++) s += "<text" + at({x:tx, y:ty0 + 20 + j * 16, "text-anchor":"start", style:"font-size:12.5px"}) + ">" + g.l[j] + "</text>";
    var ya = ty0 + 20 + g.l.length * 16 + 2;
    s += "<text" + at({x:tx, y:ya, "text-anchor":"start", "class":"b", style:"font-size:" + (g.a.length > 16 ? 10 : 11) + "px"}) + ">" + g.a + "</text>";
    if (i == 3) s += "<text" + at({x:tx, y:ya + 15, "text-anchor":"start", "class":"b em", style:"font-size:10px"}) + ">insulinodépendant</text>";
  }
  /* axe de l'affinité pour le glucose */
  var ay = 774;
  s += T(200, 738, "Affinité pour le glucose", null, {cls:"b", fs:14});
  s += "<path d=\"M30 " + ay + " H370\" stroke=\"var(--line-strong)\" stroke-width=\"5\" stroke-linecap=\"round\"/>";
  s += "<path d=\"M20 " + ay + " l12 -7 v14 Z M380 " + ay + " l-12 -7 v14 Z\" fill=\"var(--line-strong)\"/>";
  s += T(20, 804, "Forte · Km bas", null, {anchor:"start", fs:12.5, cls:"b"}) + T(380, 804, "Faible · Km élevé", null, {anchor:"end", fs:12.5, cls:"b"});
  for (i = 0; i < 4; i++){
    g = G[i];
    var mk = "<circle cx=\"" + g.km + "\" cy=\"" + ay + "\" r=\"8\" fill=\"" + g.c + "\" stroke=\"#fff\" stroke-width=\"2\"/>" +
      "<text x=\"" + g.km + "\" y=\"" + (ay - 15) + "\" text-anchor=\"middle\" class=\"b\" style=\"font-size:12px\">" + g.n + "</text>";
    s += i == 1 ? "<g id=\"t-p1\">" + mk + "</g>" : mk;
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
    s += L("M190 " + (y1 + 16) + " V" + (y2 - 17), st, {two:!r[3], id:"gx" + (i + 1)});
    if (i == 3) s += L("M160 236 L72 275", st, {id:"gx4b"});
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
  /* vertical : cytosol en haut, membrane, matrice mitochondriale en bas */
  var s = "";
  s += Z(0, 0, 400, 226, "z-cyto", 14) + Z(0, 254, 400, 206, "z-mito", 14);
  /* membrane mitochondriale : bicouche lipidique épaisse */
  s += "<rect x=\"0\" y=\"224\" width=\"400\" height=\"32\" fill=\"#fbf6ea\"/>";
  for (var mx = 5; mx < 400; mx += 10) s += "<path d=\"M" + mx + " 233 V238 M" + mx + " 242 V247\" stroke=\"#e6d4a8\" stroke-width=\"1.2\"/><circle cx=\"" + mx + "\" cy=\"229\" r=\"4.6\" fill=\"#f1e3c4\" stroke=\"#d7bf86\" stroke-width=\".9\"/><circle cx=\"" + mx + "\" cy=\"251\" r=\"4.6\" fill=\"#f1e3c4\" stroke=\"#d7bf86\" stroke-width=\".9\"/>";
  s += ZL(12, 18, "CYTOSOL") + ZL(12, 452, "MITOCHONDRIE (matrice)");
  s += N("glc", 200, 36, 130, "Glucose", null, {fs:14}) + L("M200 52 V93", null) + T(208, 78, "glycolyse", null, {anchor:"start", fs:11.5, cls:"mut"});
  s += N("pyr", 200, 110, 150, "Pyruvate", null, {fs:15});
  /* fermentation lactique */
  s += L("M150 124 L96 160", null, {two:true}) + T(112, 132, "LDH", null, {anchor:"end", fs:13, cls:"enz b", id:"p-ldh"});
  s += N("lac", 70, 176, 112, "Lactate", null, {fs:14}) + B(78, 208, "NADH,H⁺ → NAD⁺", "nad", null, {id:"p-ldhb", fs:11.5});
  /* transamination */
  s += L("M250 124 L304 160", null, {two:true}) + T(288, 132, "ALAT", null, {anchor:"start", fs:13, cls:"enz b", id:"p-alat"});
  s += N("ala", 330, 176, 112, "Alanine", null, {fs:14});
  /* entrée dans la mitochondrie */
  s += TRP(200, 240, "#e9def0", "#aa8eb7", 1) + L("M200 126 V272", null) + T(240, 214, "transporteur", null, {anchor:"start", fs:11.5, cls:"mut"});
  /* PDH et pyruvate carboxylase */
  s += L("M192 276 L126 304", null) + T(14, 284, "Pyruvate DH", null, {anchor:"start", fs:13, cls:"enz b", id:"p-pdh"});
  s += L("M208 276 L274 304", null) + T(388, 276, ["Pyruvate", "carboxylase"], null, {anchor:"end", fs:12.5, cls:"enz b", id:"p-pc"});
  s += N("acoa", 100, 322, 140, "Acétyl-CoA", null, {fs:14}) + N("oaa", 300, 322, 140, "Oxaloacétate", null, {fs:14});
  s += B(56, 358, "NADH,H⁺", "nad", null, {id:"p-nadh", fs:11.5}) + B(56, 384, "CO₂", "gas", null, {id:"p-co2", fs:11.5});
  s += B(338, 362, "CO₂ + ATP", "atp", null, {fs:11.5});
  /* cycle de Krebs */
  s += L("M128 338 L174 390", null) + L("M272 338 L226 390", null);
  s += CYCLE(200, 416, 31) + T(200, 420, "Krebs", null, {cls:"b", fs:11.5});
  return s;
}

/* =====================================================================
   4. Cycle de Krebs (et schéma de l'annale 2023/24 Q6)
   ===================================================================== */
var KC = 200, KR = 128, KANG = [-120, -60, -20, 20, 60, 120, 160, 200];
var KN = [["Oxaloacétate", "4 C"], ["Citrate", "6 C"], ["Isocitrate", "6 C"], ["α-cétoglutarate", "5 C"], ["Succinyl-CoA", "4 C"], ["Succinate", "4 C"], ["Fumarate", "4 C"], ["Malate", "4 C"]];
function KP(a, r){ var t = a * Math.PI / 180; return [KC + r * Math.cos(t), KC + r * Math.sin(t)]; }
function f1(v){ return Math.round(v * 10) / 10; }
function buildKrebs(fig){
  /* version compacte (400 de large) pour rester lisible sur téléphone */
  var s = "", i, k;
  s += "<circle" + at({"class":"zone ring", cx:KC, cy:KC, r:KR}) + "/>";
  for (k = 1; k <= 8; k++){
    var a1 = KANG[k - 1], a2 = k < 8 ? KANG[k] : KANG[0] + 360, p1 = KP(a1, KR), p2 = KP(a2, KR), mid = (a1 + a2) / 2, pm = KP(mid, KR);
    s += "<path" + at({"class":"arc", d:"M" + f1(p1[0]) + " " + f1(p1[1]) + " A" + KR + " " + KR + " 0 0 1 " + f1(p2[0]) + " " + f1(p2[1])}) + "/>";
    s += "<path" + at({"class":"arrowh", d:"M7 0 L-5 -6 L-5 6 Z", transform:"translate(" + f1(pm[0]) + " " + f1(pm[1]) + ") rotate(" + (mid + 90) + ")"}) + "/>";
  }
  var figLab = {1:"1", 2:"2", 5:"6", 6:"7", 7:"8"};
  for (i = 0; i < 8; i++){
    var p = KP(KANG[i], KR);
    if (fig && figLab[i]) s += N("k" + i, f1(p[0]), f1(p[1]), 40, figLab[i], null, {fs:15, cls:"numn"});
    else s += N("k" + i, f1(p[0]), f1(p[1]), 98, KN[i][0], null, {fs:KN[i][0].length > 12 ? 12 : 13, h:30, sub:fig ? "" : KN[i][1]});
  }
  /* enzymes (à l'intérieur du cercle) */
  var EZ = [[200, 124, "Citrate synthase", "middle"], [266, 150, "Aconitase", "end"], [270, 204, "Isocitrate DH", "middle"], [286, 274, ["α-cétoglutarate", "DH"], "end"], [200, 294, "Succinyl-CoA synthétase", "middle"], [134, 262, "Succinate DH", "start"], [124, 204, "Fumarase", "middle"], [136, 150, "Malate DH", "start"]];
  for (k = 0; k < 8; k++) s += T(EZ[k][0], EZ[k][1], EZ[k][2], null, {fs:10.5, anchor:EZ[k][3], cls:"enz", id:fig ? null : "ke" + (k + 1)});
  /* entrées / sorties */
  s += L("M200 26 V62", null) + B(200, 14, "Acétyl-CoA (2 C)", "sub", null) + T(208, 46, "CoA-SH", null, {anchor:"start", fs:10.5, cls:"mut"});
  if (fig){
    s += NUM(348, 184, "3") + NUM(378, 184, "4") + B(365, 212, "NADH,H⁺", "nad", null);
    s += B(348, 330, "NADH,H⁺ + CO₂", "nad", null) + B(200, 362, "GTP + CoA-SH", "atp", null);
    s += B(52, 300, "FAD → FADH₂", "fad", null) + B(30, 200, "H₂O", "gas", null) + NUM(30, 98, "9") + NUM(62, 98, "10");
    return s;
  }
  s += B(370, 192, "NADH,H⁺", "nad", null, {id:"kb3n"}) + B(370, 216, "CO₂", "gas", null, {id:"kb3c"});
  s += B(350, 300, "NADH,H⁺", "nad", null, {id:"kb4n"}) + B(350, 326, "CO₂", "gas", null, {id:"kb4c"});
  s += B(200, 362, "GTP", "atp", null, {id:"kb5"}) + B(46, 300, "FADH₂", "fad", null, {id:"kb6"}) + B(30, 200, "H₂O", "gas", null, {id:"kb7"}) + B(48, 98, "NADH,H⁺", "nad", null, {id:"kb8"});
  return s;
}

/* =====================================================================
   5. Chaîne respiratoire et ATP synthase
   ===================================================================== */
function buildChaine(){
  var s = "", x;
  s += Z(0, 0, 400, 110, "z-ims") + Z(0, 166, 400, 164, "z-mat");
  /* bicouche lipidique */
  s += "<rect x=\"0\" y=\"110\" width=\"400\" height=\"56\" fill=\"#fbf6ea\"/>";
  for (x = 4; x < 400; x += 9) s += "<circle cx=\"" + x + "\" cy=\"114\" r=\"4\" fill=\"#f1e3c4\" stroke=\"#d7bf86\" stroke-width=\".8\"/><circle cx=\"" + x + "\" cy=\"162\" r=\"4\" fill=\"#f1e3c4\" stroke=\"#d7bf86\" stroke-width=\".8\"/><path d=\"M" + x + " 118 V134 M" + x + " 142 V158\" stroke=\"#e6d4a8\" stroke-width=\"1\"/>";
  s += ZL(10, 18, "ESPACE INTERMEMBRANAIRE") + ZL(10, 320, "MATRICE");
  /* complexes (protéines) */
  s += "<g id=\"c1\">" + BLOB(42, 140, 32, 52, "#e3e8dc", "#a6ab99") + "<text x=\"42\" y=\"147\" text-anchor=\"middle\" class=\"b\" style=\"font-size:20px\">I</text></g>";
  s += "<g id=\"c2\">" + BLOB(102, 162, 20, 26, "#f6efdf", "#c2a05a") + "<text x=\"102\" y=\"168\" text-anchor=\"middle\" class=\"b\" style=\"font-size:16px\">II</text></g>";
  s += "<g id=\"cq\"><text x=\"141\" y=\"145\" text-anchor=\"middle\" class=\"b\" style=\"font-size:12px\">Q</text>" + HEX(141, 140, 13, "var(--gas-soft)", "var(--gas)") + "<text x=\"141\" y=\"145\" text-anchor=\"middle\" class=\"b\" style=\"font-size:12px\">Q</text></g>";
  s += "<g id=\"c3\">" + BLOB(192, 140, 30, 52, "#efe7f3", "#aa8eb7") + "<text x=\"192\" y=\"147\" text-anchor=\"middle\" class=\"b\" style=\"font-size:20px\">III</text></g>";
  s += "<g id=\"cc\"><text x=\"242\" y=\"100\" text-anchor=\"middle\" class=\"b\" style=\"font-size:12px\">c</text><circle cx=\"242\" cy=\"96\" r=\"12\" fill=\"#f5dcd7\" stroke=\"#bd7b75\" stroke-width=\"1.6\"/><text x=\"242\" y=\"100.5\" text-anchor=\"middle\" class=\"b\" style=\"font-size:12px\">c</text></g>";
  s += "<g id=\"c4\">" + BLOB(290, 140, 30, 52, "#f5e1dc", "#bd7b75") + "<text x=\"290\" y=\"147\" text-anchor=\"middle\" class=\"b\" style=\"font-size:20px\">IV</text></g>";
  /* ATP synthase : F0 dans la membrane, tige, tête F1 (α3β3) */
  var hd = "";
  for (var k = 0; k < 6; k++){ var t = k * Math.PI / 3; hd += "<circle cx=\"" + f1(358 + 13 * Math.cos(t)) + "\" cy=\"" + f1(212 + 13 * Math.sin(t)) + "\" r=\"9\" fill=\"" + (k % 2 ? "#efe7f3" : "#e1d3ea") + "\" stroke=\"#aa8eb7\" stroke-width=\"1.3\"/>"; }
  s += "<g id=\"catps\"><text x=\"358\" y=\"246\" text-anchor=\"middle\" class=\"b\" style=\"font-size:10px\">ATP synthase</text>" +
    "<rect x=\"343\" y=\"114\" width=\"30\" height=\"50\" rx=\"9\" fill=\"#efe7f3\" stroke=\"#aa8eb7\" stroke-width=\"1.6\"/><path d=\"M351 120 V158 M358 120 V158 M365 120 V158\" stroke=\"#c9b6d4\" stroke-width=\"1.2\"/>" +
    "<rect x=\"354\" y=\"164\" width=\"8\" height=\"30\" rx=\"3\" fill=\"#e1d3ea\" stroke=\"#aa8eb7\" stroke-width=\"1.2\"/>" + hd + "</g>";
  /* protons */
  s += L("M42 86 V50", null, {cls:"hp"}) + T(42, 40, "4 H⁺", null, {cls:"b", fs:13, id:"h1"});
  s += L("M192 86 V50", null, {cls:"hp"}) + T(192, 40, "4 H⁺", null, {cls:"b", fs:13, id:"h3"});
  s += L("M290 86 V50", null, {cls:"hp"}) + T(290, 40, "2 H⁺", null, {cls:"b", fs:13, id:"h4"});
  s += L("M358 46 V110", null, {cls:"hp"}) + T(358, 38, "H⁺", null, {cls:"b", fs:13});
  /* trajet des électrons : une seule courbe */
  s += "<path class=\"etrail\" d=\"M58 128 C86 112 110 124 128 134 S168 150 180 126 C196 92 214 84 230 92 M254 100 C266 104 272 110 278 118\" marker-end=\"url(#mE)\"/>";
  s += "<path class=\"etrail\" d=\"M110 152 C116 152 120 151 124 149\" marker-end=\"url(#mE)\"/>" + T(86, 108, "e⁻", null, {cls:"b", fs:11});
  /* matrice */
  s += B(48, 222, "NADH → NAD⁺", "nad", null, {id:"cb-nad", fs:11.5});
  s += B(108, 256, "FADH₂ → FAD", "fad", null, {id:"cb-fad", fs:11.5});
  s += B(286, 222, "O₂ → H₂O", "gas", null, {id:"cb-o2", fs:11.5});
  s += B(358, 272, "ADP → ATP", "atp", null, {id:"cb-atp", fs:11.5});
  return s;
}

/* =====================================================================
   6. Coenzymes
   ===================================================================== */
function hexP(cx, cy, r){ var p = []; for (var i = 0; i < 6; i++){ var t = Math.PI / 3 * i - Math.PI / 2; p.push(f1(cx + r * Math.cos(t)) + "," + f1(cy + r * Math.sin(t))); } return p.join(" "); }
function HEX(cx, cy, r, fill, line){ return "<polygon points=\"" + hexP(cx, cy, r) + "\" fill=\"" + fill + "\" stroke=\"" + line + "\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>"; }
function ELEC(pts){ var r = ""; for (var i = 0; i < pts.length; i++) r += "<circle cx=\"" + pts[i][0] + "\" cy=\"" + pts[i][1] + "\" r=\"4\" class=\"elec\"/>"; return r; }
/* NAD : nicotinamide + adénine reliées par deux phosphates */
function nadIcon(cx, cy, red){
  var s = "<path d=\"M" + (cx - 9) + " " + cy + " H" + (cx + 9) + "\" stroke=\"var(--nad)\" stroke-width=\"2\"/>";
  s += "<circle cx=\"" + (cx - 3) + "\" cy=\"" + cy + "\" r=\"3.2\" fill=\"var(--atp)\"/><circle cx=\"" + (cx + 4) + "\" cy=\"" + cy + "\" r=\"3.2\" fill=\"var(--atp)\"/>";
  s += HEX(cx - 24, cy, 15, "var(--nad-soft)", "var(--nad)") + HEX(cx + 24, cy, 15, "var(--surface)", "var(--nad)");
  if (red) s += ELEC([[cx - 30, cy - 3], [cx - 19, cy + 4]]);
  return s;
}
/* FAD : cycle flavine (3 cycles) fixé sur son enzyme */
function fadIcon(cx, cy, red){
  var s = "<ellipse cx=\"" + cx + "\" cy=\"" + (cy + 1) + "\" rx=\"58\" ry=\"24\" fill=\"#efe8f2\" stroke=\"#b9a5c4\" stroke-width=\"1.4\"/>";
  s += HEX(cx - 23, cy, 13, "var(--fad-soft)", "var(--fad)") + HEX(cx, cy, 13, "var(--fad-soft)", "var(--fad)") + HEX(cx + 23, cy, 13, "var(--fad-soft)", "var(--fad)");
  if (red) s += ELEC([[cx - 4, cy - 4], [cx + 5, cy + 5]]);
  return s;
}
/* ubiquinone : cycle + longue queue dans la membrane */
function qIcon(cx, cy, red){
  var s = "<path d=\"M" + (cx - 14) + " " + cy + " l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6\" fill=\"none\" stroke=\"var(--gas)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  s += HEX(cx - 30, cy, 15, "var(--gas-soft)", "var(--gas)");
  if (red) s += ELEC([[cx - 35, cy - 3], [cx - 25, cy + 4]]);
  return s;
}
/* coenzyme A : chaîne terminée par –SH, ou portant l'acétyle (2 C) */
function coaIcon(cx, cy, acetyl){
  var s = "<path d=\"M" + (cx - 50) + " " + (cy + 4) + " l10 -8 l10 8 l10 -8 l10 8 l10 -8 l10 8\" fill=\"none\" stroke=\"var(--ink-3)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  s += "<circle cx=\"" + (cx - 54) + "\" cy=\"" + (cy + 4) + "\" r=\"7\" fill=\"var(--surface)\" stroke=\"var(--ink-3)\" stroke-width=\"1.8\"/>";
  s += "<text x=\"" + (cx + 22) + "\" y=\"" + (cy + 9) + "\" text-anchor=\"middle\" class=\"b\" style=\"font-size:13px\">" + (acetyl ? "S" : "SH") + "</text>";
  if (acetyl) s += "<path d=\"M" + (cx + 30) + " " + (cy + 4) + " H" + (cx + 40) + "\" stroke=\"var(--ink-3)\" stroke-width=\"2\"/><circle cx=\"" + (cx + 46) + "\" cy=\"" + (cy + 4) + "\" r=\"7\" class=\"carb\"/><circle cx=\"" + (cx + 61) + "\" cy=\"" + (cy + 4) + "\" r=\"7\" class=\"carb\"/>";
  return s;
}
/* protéine (apoenzyme) avec une poche pour le coenzyme */
function apoIcon(cx, cy, withCo){
  var s = "<path d=\"M" + (cx + 26) + " " + (cy - 16) + " A31 31 0 1 0 " + (cx + 26) + " " + (cy + 16) + " L" + (cx + 6) + " " + cy + " Z\" fill=\"#e9def0\" stroke=\"#aa8eb7\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>";
  if (withCo) s += HEX(cx + 17, cy, 9, "var(--nad-soft)", "var(--nad)");
  return s;
}
function buildCoenzymes(){
  var s = "", rows = [
    {y:10, ic:nadIcon, a:"NAD⁺", b:"NADH,H⁺", t:"+ 2 e⁻ + 2 H⁺", two:1, c:["Vitamine B3", "Cosubstrat"]},
    {y:138, ic:fadIcon, a:"FAD", b:"FADH₂", t:"+ 2 e⁻ + 2 H⁺", two:1, c:["Vitamine B2", "Groupement prosthétique"]},
    {y:276, ic:qIcon, a:"Ubiquinone (Q)", b:"Ubiquinol (QH₂)", t:"+ 2 e⁻ + 2 H⁺", two:1, c:["Liposoluble", "Transporteur mobile"], mem:1},
    {y:404, ic:coaIcon, a:"CoA-SH", b:"Acétyl-CoA", t:"+ acétyle (2 C)", two:0, c:["Vitamine B5", "Transfert de groupement"]}
  ];
  for (var i = 0; i < rows.length; i++){
    var r = rows[i], cy = r.y + 40;
    s += Z(6, r.y, 388, 120, "z-band", 18);
    if (r.mem) s += "<rect x=\"6\" y=\"" + (cy - 16) + "\" width=\"388\" height=\"32\" fill=\"var(--atp-soft)\"/><path d=\"M6 " + (cy - 16) + " H394 M6 " + (cy + 16) + " H394\" stroke=\"var(--atp)\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/>" + T(388, cy - 20, "membrane interne", null, {fs:9.5, cls:"mut", anchor:"end"});
    s += r.ic(92, cy, false) + r.ic(312, cy, true);
    s += L("M172 " + cy + " H228", null, {two:r.two}) + T(200, cy - 14, r.t, null, {fs:10.5, cls:"mut"});
    if (r.two) s += ELEC([[194, cy + 12], [206, cy + 12]]);
    s += T(92, r.y + 89, r.a, null, {cls:"b", fs:12.5, id:"co" + i + "a"}) + T(312, r.y + 89, r.b, null, {cls:"b", fs:12.5, id:"co" + i + "b"});
    s += N("ci" + i + "0", 92, r.y + 107, 136, r.c[0], null, {h:20, fs:10.5, cls:"inf"}) + N("ci" + i + "1", 312, r.y + 107, 136, r.c[1], null, {h:20, fs:10, cls:"inf"});
  }
  /* holoenzyme */
  s += apoIcon(76, 580, false) + T(150, 586, "+", null, {cls:"b", fs:22}) + HEX(200, 580, 13, "var(--nad-soft)", "var(--nad)") + T(250, 586, "=", null, {cls:"b", fs:22}) + apoIcon(318, 580, true);
  s += T(76, 630, "Apoenzyme", null, {cls:"b", fs:13, id:"apo"}) + T(76, 645, "spécificité de substrat", null, {fs:10, cls:"mut"});
  s += T(200, 630, "Coenzyme", null, {cls:"b", fs:13}) + T(200, 645, "type de réaction", null, {fs:10, cls:"mut"});
  s += T(318, 630, "Holoenzyme", null, {cls:"b", fs:13});
  return s;
}

/* =====================================================================
   7. Régulation de la glycolyse
   ===================================================================== */
function buildRegulation(){
  /* vertical : les deux hormones en haut, la glycolyse et ses 3 enzymes en dessous ; flèches droites */
  var s = "";
  s += T(200, 14, "PANCRÉAS · îlot de Langerhans", null, {cls:"zl", fs:10});
  s += "<rect x=\"6\" y=\"24\" width=\"388\" height=\"110\" rx=\"22\" fill=\"#faf6f1\" stroke=\"#e6dcd2\" stroke-width=\"1.2\"/>";
  /* une cellule endocrine dessinée : membrane, noyau, granules de sécrétion */
  function cell(cx, cy, fill, line, gr, grc){
    var c = BLOB(cx, cy, 38, 35, fill, line);
    c += "<ellipse cx=\"" + (cx - 8) + "\" cy=\"" + (cy + 2) + "\" rx=\"14\" ry=\"12\" fill=\"#fff\" fill-opacity=\".75\" stroke=\"" + line + "\" stroke-width=\"1.3\"/><circle cx=\"" + (cx - 5) + "\" cy=\"" + cy + "\" r=\"3.5\" fill=\"" + line + "\" opacity=\".7\"/>";
    [[14, -18], [22, -3], [14, 13], [25, 12], [2, -23], [-21, -15], [-22, 17], [4, 23], [27, -12]].forEach(function(g){
      c += "<circle cx=\"" + (cx + g[0]) + "\" cy=\"" + (cy + g[1]) + "\" r=\"4.2\" fill=\"#fff\" stroke=\"" + grc + "\" stroke-width=\".8\"/><circle cx=\"" + (cx + g[0]) + "\" cy=\"" + (cy + g[1]) + "\" r=\"2.3\" fill=\"" + gr + "\"/>";
    });
    return c;
  }
  s += cell(52, 80, "#eef0e8", "#8d927f", "#8d927f", "#a6ab99") + cell(250, 80, "#f6ebe6", "#b88f7e", "#b88f7e", "#c2a594");
  s += T(148, 52, "Cellules β", null, {cls:"b", fs:14}) + N("ins", 148, 80, 90, "Insuline", null, {h:30, fs:13.5, cls:"hor-p"}) + T(148, 114, "hypoglycémiante", null, {fs:11.5, id:"rhypo"});
  s += T(344, 52, "Cellules α", null, {cls:"b", fs:14}) + N("gcg", 344, 80, 90, "Glucagon", null, {h:30, fs:13.5, cls:"hor-n"}) + T(344, 114, "hyperglycémiant", null, {fs:11.5});
  /* glycolyse */
  var P = [["Glucose", 170], ["Glucose-6-P", 238], ["Fructose-6-P", 306], ["Fructose-1,6-bisP", 374], ["Phosphoénolpyruvate", 442], ["Pyruvate", 510]];
  for (var i = 0; i < P.length; i++) s += N("r" + i, 312, P[i][1], 158, P[i][0], null, {fs:P[i][0].length > 16 ? 12 : 13.5, h:30});
  s += L("M312 186 V221", null) + L("M312 254 V289", null, {two:true}) + L("M312 322 V357", null) + L("M312 390 V425", null, {cls:"dots"}) + L("M312 458 V493", null);
  /* enzymes allostériques */
  s += N("ehk", 128, 204, 140, "Hexokinase", null, {h:32, fs:14, cls:"enzp"}) + T(128, 236, "− G6P", null, {fs:12, cls:"neg"});
  s += N("epfk", 128, 340, 140, "PFK-1", null, {h:32, fs:14, cls:"enzp"}) + T(128, 372, "+ AMP · F-2,6-bisP", null, {fs:12, cls:"pos", id:"rpfkp"}) + T(128, 387, "− ATP · citrate", null, {fs:12, cls:"neg", id:"rpfkn"});
  s += N("epk", 128, 476, 140, "Pyruvate kinase", null, {h:32, fs:13.5, cls:"enzp"}) + T(128, 508, "+ F-1,6-bisP", null, {fs:12, cls:"pos"}) + T(128, 523, "− ATP", null, {fs:12, cls:"neg"});
  s += L("M200 204 H230", null, {cls:"conn"}) + L("M200 340 H230", null, {cls:"conn"}) + L("M200 476 H230", null, {cls:"conn"});
  /* insuline (+) : bus à gauche ; glucagon (−) : bus entre enzymes et voie */
  s += "<path class=\"zone bus-p\" d=\"M40 116 V476\"/>" + L("M40 204 H54", null, {cls:"pos"}) + L("M40 340 H54", null, {cls:"pos"}) + L("M40 476 H54", null, {cls:"pos"});
  s += T(30, 160, "+", null, {cls:"b", fs:16});
  s += "<path class=\"zone bus-n\" d=\"M250 116 V148 H216 V476\"/>" + L("M216 340 H202", null, {cls:"neg"}) + L("M216 476 H202", null, {cls:"neg"});
  s += T(226, 160, "−", null, {cls:"b", fs:18, anchor:"start"});
  return s;
}

/* =====================================================================
   8. Bilan énergétique
   ===================================================================== */
/* pièce d'ATP : nombre au centre */
function COIN(cx, cy, r, id, n){
  /* étiquette rectangulaire : nombre + « ATP » (r ≥ 26 : grand format) */
  var big = r >= 26, fs = big ? 19 : 16, h = big ? 38 : 30, nw = n.length * fs * 0.6 + 16, w = nw + (big ? 40 : 36), x = cx - w / 2;
  return "<rect x=\"" + f1(x) + "\" y=\"" + f1(cy - h / 2) + "\" width=\"" + f1(w) + "\" height=\"" + h + "\" rx=\"" + (big ? 11 : 9) + "\" class=\"bub\"/>" +
    "<text" + at({id:id, x:f1(x + nw / 2 + 2), y:f1(cy + fs * 0.35), "text-anchor":"middle", "class":"b bubn", style:"font-size:" + fs + "px"}) + ">" + n + "</text>" +
    "<text" + at({x:f1(x + nw + 1), y:f1(cy + 4), "text-anchor":"start", "class":"b", style:"font-size:" + (big ? 12.5 : 11) + "px;fill:var(--atp-ink,#8a6d2f)"}) + ">ATP</text>";
}
/* chaîne de carbones */
function CARB(x, y, n){ var s = "<path d=\"M" + x + " " + y + " H" + (x + (n - 1) * 14) + "\" stroke=\"var(--ink-3)\" stroke-width=\"2\"/>"; for (var i = 0; i < n; i++) s += "<circle cx=\"" + (x + i * 14) + "\" cy=\"" + y + "\" r=\"5.5\" class=\"carb\"/>"; return s; }
function buildBilan(){
  var s = "";
  s += "<defs><radialGradient id=\"mito-g\" cx=\"50%\" cy=\"45%\" r=\"70%\"><stop offset=\"0\" stop-color=\"#fdf3ec\"/><stop offset=\"1\" stop-color=\"#f8dcc6\"/></radialGradient></defs>";
  /* ---- partie 1 : cytosol ---- */
  s += "<rect x=\"6\" y=\"6\" width=\"388\" height=\"244\" rx=\"22\" fill=\"#f6f8f1\" stroke=\"#a6ab99\" stroke-width=\"1.8\"/>" + ZL(20, 26, "CYTOSOL");
  s += HEX(70, 62, 20, "var(--surface)", "var(--ink-3)") + T(70, 67, "6 C", null, {cls:"b", fs:11}) + T(100, 67, "Glucose", null, {cls:"b", fs:14, anchor:"start"});
  s += L("M70 86 V140", null) + T(80, 116, "Glycolyse", null, {fs:12, cls:"enz b", anchor:"start"});
  s += CARB(40, 158, 3) + CARB(40, 176, 3) + T(90, 172, "2 pyruvates", null, {cls:"b", fs:13, anchor:"start"});
  s += B(196, 98, "2 ATP", "atp", null, {id:"bb00", fs:12}) + B(212, 126, "2 NADH,H⁺", "nad", null, {id:"bb01", fs:12});
  s += COIN(338, 110, 22, "bn0", "6–8") + T(338, 140, "avec les navettes", null, {fs:9.5, cls:"mut"});
  /* fermentation lactique */
  s += L("M180 168 H244", null) + T(212, 160, "sans O₂", null, {fs:10.5, cls:"mut"}) + N("lacb", 284, 168, 76, "2 lactates", null, {h:26, fs:12});
  s += COIN(358, 206, 22, "bn5", "2");
  s += T(70, 238, "↓ vers la mitochondrie", null, {fs:11, cls:"mut", anchor:"start"});
  /* ---- partie 2 : mitochondrie dessinée, puis les 3 étapes en lignes ---- */
  var mx0 = 70, mx1 = 330, my0 = 268, my1 = 330, out = "#fdf7f3", line = "#cfa595";
  s += "<rect x=\"" + mx0 + "\" y=\"" + my0 + "\" width=\"" + (mx1 - mx0) + "\" height=\"" + (my1 - my0) + "\" rx=\"31\" fill=\"" + out + "\" stroke=\"" + line + "\" stroke-width=\"1.5\"/>";
  s += "<rect x=\"" + (mx0 + 6) + "\" y=\"" + (my0 + 6) + "\" width=\"" + (mx1 - mx0 - 12) + "\" height=\"" + (my1 - my0 - 12) + "\" rx=\"25\" fill=\"#f8ebe3\" stroke=\"" + line + "\" stroke-width=\"1.2\"/>";
  /* crêtes : replis de la membrane interne */
  for (var cx2 = mx0 + 34, k2 = 0; cx2 < mx1 - 30; cx2 += 24, k2++){
    var top = k2 % 2 == 0, y0 = top ? my0 + 6 : my1 - 6, h = top ? 30 : -30;
    s += "<path d=\"M" + (cx2 - 4) + " " + y0 + " V" + (y0 + h - (top ? 4 : -4)) + " A4 4 0 0 " + (top ? 0 : 1) + " " + (cx2 + 4) + " " + (y0 + h - (top ? 4 : -4)) + " V" + y0 + "\" fill=\"" + out + "\" stroke=\"" + line + "\" stroke-width=\"1.2\"/>";
    s += "<path d=\"M" + (cx2 - 3.2) + " " + y0 + " H" + (cx2 + 3.2) + "\" stroke=\"" + out + "\" stroke-width=\"2.6\"/>";
  }
  s += T(200, 346, "MITOCHONDRIE", null, {cls:"zl", fs:10});
  function row(y, title){
    return "<rect x=\"8\" y=\"" + y + "\" width=\"384\" height=\"64\" rx=\"14\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"1.2\"/>" + T(72, y + 25, title, null, {cls:"b", fs:15, anchor:"start"});
  }
  var r1 = 356, r2 = 428, r3 = 500;
  /* 1. pyruvate → acétyl-CoA */
  s += row(r1, "Pyruvate → acétyl-CoA (×2)") + CARB(26, r1 + 20, 3) + L("M40 " + (r1 + 27) + " V" + (r1 + 37), null) + CARB(33, r1 + 46, 2);
  s += T(72, r1 + 49, "2 NADH,H⁺", null, {fs:14, anchor:"start", id:"bb10"}) + T(160, r1 + 49, "2 CO₂", null, {fs:14, anchor:"start", id:"bb11"});
  s += COIN(350, r1 + 22, 22, "bn1", "6");
  /* 2. cycle de Krebs */
  s += row(r2, "Cycle de Krebs (×2)") + CYCLE(40, r2 + 32, 16);
  s += T(72, r2 + 49, "6 NADH,H⁺", null, {fs:14, anchor:"start", id:"bb20"}) + T(154, r2 + 49, "2 FADH₂", null, {fs:14, anchor:"start", id:"bb21"}) + T(222, r2 + 49, "2 GTP", null, {fs:14, anchor:"start", id:"bb22"}) + T(276, r2 + 49, "4 CO₂", null, {fs:14, anchor:"start", id:"bb23"});
  s += COIN(350, r2 + 22, 22, "bn2", "24");
  /* 3. chaîne respiratoire (membrane interne + ATP synthase) */
  s += row(r3, "Chaîne respiratoire") + "<rect x=\"20\" y=\"" + (r3 + 22) + "\" width=\"40\" height=\"12\" rx=\"3\" fill=\"#fbf6ea\" stroke=\"#d7bf86\" stroke-width=\"1\"/>" +
    "<rect x=\"36\" y=\"" + (r3 + 19) + "\" width=\"8\" height=\"18\" rx=\"3\" fill=\"#efe7f3\" stroke=\"#aa8eb7\" stroke-width=\"1\"/><path d=\"M40 " + (r3 + 37) + " V" + (r3 + 42) + "\" stroke=\"#aa8eb7\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"" + (r3 + 49) + "\" r=\"6\" fill=\"#efe7f3\" stroke=\"#aa8eb7\" stroke-width=\"1\"/>";
  s += T(72, r3 + 49, "NADH,H⁺ → 3 ATP", null, {fs:14, anchor:"start", id:"bb30"}) + T(206, r3 + 49, "FADH₂ → 2 ATP", null, {fs:14, anchor:"start", id:"bb31"});
  /* total */
  s += COIN(200, 608, 28, "bn4", "36/38") + T(262, 613, "par glucose", null, {fs:14, cls:"b", anchor:"start"}) + T(138, 613, "+ 6 CO₂", null, {fs:13, cls:"mut", anchor:"end"});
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
  vit:{ask:"Quelle vitamine ?", pool:["Vitamine B3", "Vitamine B2", "Vitamine B5", "Vitamine B1", "Vitamine C"]},
  role:{ask:"Quel type de coenzyme ?", pool:["Cosubstrat", "Groupement prosthétique", "Transfert de groupement", "Hormone"]},
  hor:{ask:"Quelle hormone ?", pool:["Insuline", "Glucagon", "Adrénaline", "Cortisol"]},
  num:{ask:"Combien ?", pool:[]}
};

var VOIES = [
 {k:"tr", t:"Transport des oses", vb:[0, 0, 400, 814], build:buildTransport, parts:[{vb:[0, 0, 400, 400]}, {vb:[0, 420, 400, 394]}], split:[7],
  quiz:[
   ["t-sglt", "tp", "SGLT1", null, "Transporteur couplé au Na⁺ ?"],
   ["t-glc", "met", "Glucose, galactose", ["Glucose, galactose", "Fructose", "Maltose", "Saccharose"], "Qui entre par SGLT1 ?"],
   ["t-fru", "met", "Fructose", ["Fructose", "Lactose", "Maltose", "Saccharose"], "Quel autre ose entre ?"],
   ["t-glut5", "tp", "GLUT5", null, "Transporteur du fructose ?"],
   ["t-glut2", "tp", "GLUT2", null, "Sortie des oses vers le sang ?"],
   ["t-nak", "tp", "Na⁺/K⁺-ATPase", null, "Quelle pompe ?"],
   ["t-atp", "cof", "ATP → ADP", ["ATP → ADP", "ADP → ATP", "NADH → NAD⁺", "Aucun"], "Quelle énergie ?"],
   ["t-c3", "tp", "GLUT4", null, "Muscle, adipocytes ?"],
   ["t-p1", "tp", "GLUT2", ["GLUT1", "GLUT2", "GLUT3", "GLUT4"], "Affinité faible (Km élevé) ?"]
  ]},
 {k:"gly", t:"Glycolyse", vb:[0, 0, 380, 640], build:buildGlycolyse, parts:[{vb:[0, 4, 380, 304], hide:["gx6"]}, {vb:[0, 270, 380, 370], hide:["gx4", "gx4b", "ge4"]}], split:[6],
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
 {k:"pyr", t:"Devenir du pyruvate", vb:[0, 0, 400, 460], build:buildPyruvate,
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
 {k:"kr", t:"Cycle de Krebs", vb:[0, 0, 400, 378], build:function(){ return buildKrebs(false); },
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
 {k:"cr", t:"Chaîne respiratoire", vb:[0, 0, 400, 330], build:buildChaine,
  quiz:[
   ["cb-nad", "cof", "NADH → NAD⁺", ["NADH → NAD⁺", "NAD⁺ → NADH", "FADH₂ → FAD", "ATP → ADP"], "Que fait le complexe I ?"],
   ["h1", "hp", "4 H⁺"],
   ["cb-fad", "cof", "FADH₂ → FAD", ["FADH₂ → FAD", "NADH → NAD⁺", "FAD → FADH₂", "GTP → GDP"], "Que fait le complexe II ?"],
   ["cq", "num", "Ubiquinone", ["Ubiquinone", "Cytochrome c", "NAD⁺", "Coenzyme A"], "Quel transporteur mobile ?"],
   ["h3", "hp", "4 H⁺"],
   ["cc", "num", "Cytochrome c", ["Cytochrome c", "Ubiquinone", "FAD", "Coenzyme A"], "Quel transporteur mobile ?"],
   ["h4", "hp", "2 H⁺"],
   ["cb-o2", "cof", "O₂ → H₂O", ["O₂ → H₂O", "H₂O → O₂", "CO₂ produit", "NAD⁺ → NADH"], "Que fait le complexe IV ?"],
   ["catps", "num", "ATP synthase", ["ATP synthase", "Complexe II", "Pyruvate kinase", "Na⁺/K⁺-ATPase"], "Quelle enzyme ?"],
   ["cb-atp", "cof", "ADP → ATP", ["ADP → ATP", "ATP → ADP", "GDP → GTP", "NADH → NAD⁺"], "Quelle réaction ?"]
  ]},
 {k:"co", t:"Coenzymes", vb:[0, 0, 400, 652], build:buildCoenzymes, parts:[{vb:[0, 4, 400, 262]}, {vb:[0, 270, 400, 382]}], split:[6],
  quiz:[
   ["co0b", "cof", "NADH,H⁺", ["NADH,H⁺", "NADP⁺", "FADH₂", "NAD"], "Forme réduite ?"],
   ["ci00", "vit", "Vitamine B3"],
   ["ci01", "role", "Cosubstrat"],
   ["co1b", "cof", "FADH₂", ["FADH₂", "FADH", "NADH,H⁺", "FMN"], "Forme réduite ?"],
   ["ci10", "vit", "Vitamine B2"],
   ["ci11", "role", "Groupement prosthétique"],
   ["co2b", "cof", "Ubiquinol (QH₂)", ["Ubiquinol (QH₂)", "Cytochrome c", "FADH₂", "NADH,H⁺"], "Forme réduite ?"],
   ["ci30", "vit", "Vitamine B5"],
   ["ci31", "role", "Transfert de groupement"],
   ["apo", "num", "Apoenzyme", ["Apoenzyme", "Coenzyme", "Substrat", "Vitamine"], "Qui porte la spécificité de substrat ?"]
  ]},
 {k:"reg", t:"Régulation", vb:[0, 0, 400, 532], build:buildRegulation,
  quiz:[
   ["ins", "hor", "Insuline"],
   ["rhypo", "num", "hypoglycémiante", ["hypoglycémiante", "hyperglycémiante"], "Effet sur la glycémie ?"],
   ["gcg", "hor", "Glucagon"],
   ["ehk", "enz", "Hexokinase", ["Hexokinase", "PFK-1", "Pyruvate kinase", "Aldolase"]],
   ["epfk", "enz", "PFK-1", ["PFK-1", "Hexokinase", "Pyruvate kinase", "Énolase"]],
   ["rpfkn", "num", "− ATP · citrate", ["− ATP · citrate", "− AMP · F-2,6-bisP", "− insuline", "− glucose"], "Inhibiteurs de la PFK-1 ?"],
   ["epk", "enz", "Pyruvate kinase", ["Pyruvate kinase", "PFK-1", "Hexokinase", "Pyruvate DH"]]
  ]},
 {k:"bil", t:"Bilan énergétique", vb:[0, 0, 400, 642], build:buildBilan, parts:[{vb:[0, 2, 400, 252]}, {vb:[0, 260, 400, 382]}], split:[2],
  quiz:[
   ["bb00", "atp", "2 ATP", ["2 ATP", "4 ATP", "1 ATP", "0 ATP"], "Glycolyse : ATP nets ?"],
   ["bn0", "num", "6–8", ["6–8", "2", "4", "12"], "Glycolyse en aérobiose ?"],
   ["bn5", "num", "2", ["2", "4", "6", "0"], "Sans O₂ : combien d’ATP ?"],
   ["bb11", "cof", "2 CO₂", ["2 CO₂", "1 CO₂", "4 CO₂", "0 CO₂"], "Pyruvate → acétyl-CoA : CO₂ ?"],
   ["bn1", "num", "6", ["6", "3", "2", "12"], "Combien d’ATP ?"],
   ["bb21", "cof", "2 FADH₂", ["2 FADH₂", "1 FADH₂", "6 FADH₂", "4 FADH₂"], "Krebs ×2 : FADH₂ ?"],
   ["bn2", "num", "24", ["24", "12", "36", "16"], "Krebs ×2 : combien d’ATP ?"],
   ["bb30", "cof", "NADH,H⁺ → 3 ATP", ["NADH,H⁺ → 3 ATP", "NADH,H⁺ → 2 ATP", "NADH,H⁺ → 1 ATP", "NADH,H⁺ → 4 ATP"], "Rendement d’un NADH,H⁺ ?"],
   ["bb31", "cof", "FADH₂ → 2 ATP", ["FADH₂ → 2 ATP", "FADH₂ → 3 ATP", "FADH₂ → 1 ATP", "FADH₂ → 4 ATP"], "Rendement d’un FADH₂ ?"],
   ["bn4", "num", "36/38", ["36/38", "30/32", "24", "2"], "Total par glucose ?"]
  ]}
];
