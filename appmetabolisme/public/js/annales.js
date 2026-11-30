/* =====================================================================
   QCM d'annales — UE2 / Ch3 Métabolisme énergétique (L1.SpS, Strasbourg)
   Source : « UE2_Ch3 – Extraits d'annales 2026-27 – Énoncé » © formaScience

   Format d'une question :
     id    identifiant unique (sert à mémoriser la progression)
     an    année universitaire        ex    épreuve (CC1, CC2, CC3)
     n     numéro dans l'épreuve      th    thème (voir THEMES dans voies.js)
     t     consigne : "1" = LA proposition exacte, "2" / "3" = DEUX / TROIS
           propositions exactes, "m" = la (ou les) proposition(s) exacte(s)
     q     énoncé                     fig   schéma à afficher (facultatif)
     it    propositions : [texte, exacte ?, explication, thème (facultatif)]

   Les corrigés ont été rédigés pour l'appli (l'énoncé source n'en contient
   pas) : les comparer au corrigé officiel avant diffusion.
   ===================================================================== */
var ANNALES = [
  {id:"2021-cc2-q3", an:"2020/21", ex:"CC2", n:"Q3", th:"gly", t:"1",
   q:"Concernant le métabolisme des glucides, quelle est LA proposition EXACTE ?",
   it:[
    ["Dans des conditions anaérobies, la fermentation lactique permet à la cellule d’oxyder des NADH,H⁺.", true, "La lactate déshydrogénase réduit le pyruvate en lactate en oxydant le NADH,H⁺ en NAD⁺ : le NAD⁺ régénéré permet à la glycolyse (GAPDH) de continuer.", "pyr"],
    ["Le fructose est phosphorylé en fructose-6-phosphate dans le muscle par la fructokinase.", false, "Dans le muscle, c’est l’hexokinase qui phosphoryle le fructose en fructose-6-phosphate. La fructokinase (foie) donne du fructose-1-phosphate."],
    ["L’hexokinase a une faible affinité pour le glucose, ce qui permet de produire du glucose-6-phosphate même lorsque la concentration en glucose est faible.", false, "C’est l’inverse : l’hexokinase a une FORTE affinité (Km faible), d’où son efficacité même à faible glycémie. La glucokinase (foie, pancréas) a une faible affinité."],
    ["En conditions aérobies, le seul devenir possible du pyruvate est d’être décarboxylé en acétyl-CoA.", false, "Le pyruvate peut aussi être carboxylé en oxaloacétate (pyruvate carboxylase), transaminé en alanine ou réduit en lactate.", "pyr"],
    ["L’insuline stimule la glycolyse uniquement au niveau de la pyruvate kinase.", false, "L’insuline stimule la glycolyse au niveau des 3 enzymes allostériques (hexokinase/glucokinase, PFK-1, pyruvate kinase), pas d’une seule.", "reg"]
   ]},
  {id:"2021-cc2-q4", an:"2020/21", ex:"CC2", n:"Q4", th:"kr", t:"3",
   q:"Concernant le cycle de Krebs, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["L’acétyl-CoA et l’oxaloacétate s’associent pour donner une molécule à 6 carbones.", true, "Acétyl (2C) + oxaloacétate (4C) → citrate (6C), réaction catalysée par la citrate synthase."],
    ["L’isocitrate déshydrogénase permet d’obtenir de l’α-cétoglutarate, molécule à 5 carbones, par décarboxylation oxydative de l’isocitrate.", true, "Isocitrate (6C) → α-cétoglutarate (5C) + CO₂, avec production d’un NADH,H⁺ : c’est une décarboxylation oxydative."],
    ["Lors de la dernière réaction du cycle de Krebs, le malate est réduit en oxaloacétate.", false, "Le malate est OXYDÉ en oxaloacétate par la malate déshydrogénase (NAD⁺ → NADH,H⁺)."],
    ["La fumarase permet d’hydrater le fumarate en malate.", true, "La fumarase ajoute une molécule d’H₂O au fumarate : c’est une hydratation qui donne le malate."],
    ["Tous les coenzymes impliqués dans le cycle de Krebs sont des cosubstrats.", false, "Le FAD de la succinate déshydrogénase est un groupement prosthétique (fixé à l’enzyme), pas un cosubstrat.", "co"]
   ]},
  {id:"2021-cc2-q5", an:"2020/21", ex:"CC2", n:"Q5", th:"co", t:"m",
   q:"Concernant les coenzymes, quelles sont la (ou les) proposition(s) EXACTE(S) ?",
   it:[
    ["La vitamine B2 (riboflavine) est à l’origine du coenzyme FAD.", true, "FAD = flavine adénine dinucléotide, dérivé de la riboflavine (vitamine B2). Le NAD⁺ dérive de la vitamine B3 (niacine)."],
    ["Tous les coenzymes sont impliqués dans des réactions d’oxydoréduction.", false, "Certains coenzymes transfèrent des groupements (coenzyme A : groupement acyle/acétyle ; ATP : phosphate) sans oxydoréduction."],
    ["Un changement de coenzyme permettrait à la glucokinase de phosphoryler le fructose.", false, "La spécificité de substrat est portée par la partie protéique (apoenzyme), pas par le coenzyme."],
    ["La FAD, le NAD⁺ et l’ubiquinone fixent 2 électrons lors de leur réduction.", true, "Tous trois sont des transporteurs à 2 électrons : NAD⁺ + 2 e⁻ + 2 H⁺ → NADH,H⁺ ; FAD → FADH₂ ; Q → QH₂."],
    ["Le FAD est retrouvé dans le complexe III de la chaîne respiratoire mitochondriale.", false, "Le FAD est dans le complexe II (succinate déshydrogénase). Le complexe I contient du FMN ; le complexe III, des cytochromes b et c₁.", "cr"]
   ]},
  {id:"2021-cc3-q2", an:"2020/21", ex:"CC3", n:"Q2", th:"bil", t:"m",
   q:"Concernant le métabolisme du glucose, quelle(s) sont la (ou les) proposition(s) EXACTE(S) ?",
   it:[
    ["Son oxydation complète donnera 36 ou 38 molécules d’ATP.", true, "Glycolyse 6 ou 8 ATP (selon la navette) + 2 décarboxylations du pyruvate 6 ATP + 2 tours de Krebs 24 ATP = 36 ou 38 ATP."],
    ["Il permet d’obtenir 6 molécules de CO₂ dont 2 dans le cytoplasme.", false, "6 CO₂ en tout, mais AUCUN dans le cytoplasme : 2 lors de la décarboxylation du pyruvate et 4 dans le cycle de Krebs, tous dans la matrice mitochondriale."],
    ["Son oxydation complète implique deux enzymes ayant comme coenzyme le FAD.", false, "Dans le cycle de Krebs, seule la succinate déshydrogénase produit du FADH₂ (1 par tour). La proposition est donc fausse telle qu’attendue au programme."],
    ["Il comporte la transformation du glucose en acétyl-CoA dans le cytoplasme.", false, "Le glucose donne du pyruvate dans le cytoplasme, mais le pyruvate est transformé en acétyl-CoA dans la matrice mitochondriale (pyruvate déshydrogénase).", "pyr"],
    ["En condition anaérobie, une molécule de glucose donnera 2 molécules de lactate et une d’ATP.", false, "En anaérobiose : 1 glucose → 2 lactates et 2 ATP (bilan net)."]
   ]},
  {id:"2022-cc2-q1", an:"2021/22", ex:"CC2", n:"Q1", th:"tr", t:"m",
   q:"Concernant le transport transmembranaire des oses. Quelle(s) est (sont) la (ou les) proposition(s) EXACTE(S) ?",
   it:[
    ["Tous les oses simples entrent dans les entérocytes grâce à un transporteur de la famille GLUT.", false, "Le glucose et le galactose entrent par SGLT1 (transport actif secondaire, symport Na⁺). Seul le fructose entre par un GLUT (GLUT5)."],
    ["Le maltose, le glucose et le galactose entrent dans l’entérocyte par un transporteur actif.", false, "Le maltose est un diholoside : il est d’abord hydrolysé en 2 glucoses par la maltase de la bordure en brosse. Seuls les oses simples sont absorbés."],
    ["Pour passer de la lumière intestinale à la circulation sanguine, les oses simples traversent les entérocytes.", true, "Passage transcellulaire : entrée par la membrane apicale, sortie par la membrane basolatérale."],
    ["La pompe sodium/potassium crée un gradient de sodium permettant au transporteur SGLT1 de faire entrer le glucose dans les entérocytes.", true, "La Na⁺/K⁺-ATPase basolatérale maintient le Na⁺ intracellulaire bas ; SGLT1 utilise ce gradient pour faire entrer le glucose : transport actif secondaire."],
    ["Tous les oses sortent des entérocytes par le transporteur GLUT2.", true, "Glucose, galactose et fructose quittent l’entérocyte par GLUT2, au pôle basolatéral (diffusion facilitée)."]
   ]},
  {id:"2022-cc2-q2", an:"2021/22", ex:"CC2", n:"Q2", th:"gly", t:"m",
   q:"Concernant la glycolyse. Quelle(s) est (sont) la (les) proposition(s) EXACTE(S) ?",
   it:[
    ["Le fructose peut entrer dans la glycolyse.", true, "Le fructose rejoint la glycolyse sous forme de fructose-6-P (hexokinase, muscle) ou via le fructose-1-P qui donne des trioses (foie)."],
    ["Le glucagon stimule la glycolyse.", false, "Le glucagon, hormone hyperglycémiante, inhibe la glycolyse (et favorise la libération de glucose).", "reg"],
    ["La glycolyse a lieu dans toutes les cellules.", true, "La glycolyse se déroule dans le cytosol de toutes les cellules, y compris les érythrocytes qui n’ont pas de mitochondries."],
    ["Pendant la glycolyse, les réactions irréversibles sont réalisées par des enzymes allostériques.", true, "Les 3 réactions irréversibles sont catalysées par l’hexokinase, la PFK-1 et la pyruvate kinase, toutes allostériques : ce sont les points de régulation."],
    ["La dihydroxyacétone phosphate doit être isomérisée en glycérol pour poursuivre la glycolyse.", false, "La DHAP est isomérisée en glycéraldéhyde-3-phosphate par la triose phosphate isomérase."]
   ]},
  {id:"2022-cc2-q3", an:"2021/22", ex:"CC2", n:"Q3", th:"gly", t:"m",
   q:"Concernant la glycolyse. Quelle(s) est (sont) la (les) proposition(s) EXACTE(S) ?",
   it:[
    ["L’hexokinase est régulée par l’insuline.", true, "L’insuline stimule la glycolyse au niveau des 3 enzymes allostériques, dont l’hexokinase (glucokinase dans le foie).", "reg"],
    ["Le fructose-1,6-bisphosphate est obtenu par isomérisation du glucose-1,6-bisphosphate.", false, "Il est obtenu par PHOSPHORYLATION du fructose-6-phosphate par la phosphofructokinase-1 (consomme 1 ATP)."],
    ["Le NAD⁺ est nécessaire au déroulement de la glycolyse.", true, "La glycéraldéhyde-3-P déshydrogénase utilise le NAD⁺ comme accepteur d’électrons : sans NAD⁺, la glycolyse s’arrête."],
    ["Pendant la glycolyse, le glucose-6-phosphate est décarboxylé en fructose-6-phosphate.", false, "Il est ISOMÉRISÉ (aldose → cétose) par la phosphoglucose isomérase. La glycolyse ne produit aucun CO₂."],
    ["L’aldolase permet de cliver un hexose-bisphosphate en deux trioses-phosphate.", true, "Fructose-1,6-bisphosphate → glycéraldéhyde-3-P + dihydroxyacétone-P."]
   ]},
  {id:"2022-cc2-q4", an:"2021/22", ex:"CC2", n:"Q4", th:"gly", t:"m",
   q:"Concernant le métabolisme glucidique des érythrocytes. Quelle(s) est (sont) la (les) proposition(s) EXACTE(S) ?",
   it:[
    ["Une fois à l’intérieur de l’érythrocyte, le glucose est phosphorylé en glucose-1-phosphate par l’hexokinase.", false, "L’hexokinase phosphoryle le glucose en glucose-6-phosphate."],
    ["Dans l’érythrocyte, la fermentation lactique est nécessaire au bon fonctionnement de la glycolyse.", true, "Sans mitochondries, l’érythrocyte ne peut réoxyder son NADH,H⁺ qu’en réduisant le pyruvate en lactate : c’est ce qui régénère le NAD⁺ indispensable à la glycolyse.", "pyr"],
    ["Dans les globules rouges, la transformation d’une molécule de glucose en lactate donnera 2 molécules d’ATP.", true, "Glycolyse anaérobie : 4 ATP produits − 2 ATP consommés = 2 ATP nets ; les 2 NADH,H⁺ servent à réduire le pyruvate en lactate."],
    ["La chaîne mitochondriale des érythrocytes est nécessaire au métabolisme du glucose de ces cellules.", false, "Les érythrocytes matures n’ont pas de mitochondries : ni cycle de Krebs, ni chaîne respiratoire."]
   ]},
  {id:"2022-cc2-q5", an:"2021/22", ex:"CC2", n:"Q5", th:"kr", t:"m",
   q:"Concernant le cycle de Krebs. Quelle(s) est (sont) la (les) proposition(s) EXACTE(S) ?",
   it:[
    ["Il comporte trois réactions de décarboxylation.", false, "Il en comporte DEUX : isocitrate déshydrogénase et α-cétoglutarate déshydrogénase."],
    ["Il se déroule dans la matrice mitochondriale.", true, "Toutes les enzymes du cycle sont dans la matrice, sauf la succinate déshydrogénase, ancrée dans la membrane interne (complexe II)."],
    ["Il permet pour un acétyl-CoA, après oxydation des coenzymes réduits, d’obtenir 12 ATP.", true, "3 NADH,H⁺ × 3 + 1 FADH₂ × 2 + 1 GTP = 12 ATP par tour."],
    ["Il comporte des intermédiaires comportant 6 carbones.", true, "Citrate et isocitrate (et le cis-aconitate) sont à 6 carbones."],
    ["Une réaction de décarboxylation permet d’obtenir du malate à partir du fumarate.", false, "Fumarate → malate est une HYDRATATION (fumarase), pas une décarboxylation."]
   ]},
  {id:"2022-cc2-q6", an:"2021/22", ex:"CC2", n:"Q6", th:"cr", t:"m",
   q:"Concernant la chaîne respiratoire mitochondriale. Quelle(s) est (sont) la (les) proposition(s) EXACTE(S) ?",
   it:[
    ["Elle se situe dans la membrane externe de la mitochondrie.", false, "Elle se situe dans la membrane INTERNE (crêtes mitochondriales)."],
    ["Elle implique une série de réactions d’oxydoréduction.", true, "Les électrons passent de transporteur en transporteur, du NADH,H⁺/FADH₂ jusqu’à l’O₂ : chaque transfert est une oxydoréduction."],
    ["Elle permet la phosphorylation de l’ADP en ATP et la réduction de dioxygène.", true, "Le gradient de protons créé par la chaîne est utilisé par l’ATP synthase (ADP + Pi → ATP) ; le complexe IV réduit l’O₂ en H₂O."],
    ["Elle permet de réduire les NADH,H⁺ obtenus dans le cycle de Krebs.", false, "Elle OXYDE les NADH,H⁺ (en NAD⁺) : elle récupère leurs électrons."],
    ["Un des transporteurs mobiles d’électrons est le couple ubiquinone/ubiquinol.", true, "L’ubiquinone (coenzyme Q), liposoluble, circule dans la membrane entre les complexes I/II et III. L’autre transporteur mobile est le cytochrome c."]
   ]},
  {id:"2022-cc3-q2", an:"2021/22", ex:"CC3", n:"Q2", th:"kr", t:"m",
   q:"Concernant le cycle de Krebs. Parmi les propositions suivantes, laquelle (lesquelles) est (sont) EXACTE(S) ?",
   it:[
    ["Il permet d’obtenir, pour une molécule d’acétyl-CoA, 3 molécules de NADH,H⁺, 1 molécule de FADH₂ et 1 molécule de GTP.", true, "C’est le bilan d’un tour : 3 NADH,H⁺ (IDH, α-KGDH, MDH), 1 FADH₂ (SDH), 1 GTP (succinyl-CoA synthétase)."],
    ["Il débute par une réaction entre le pyruvate et l’oxaloacétate.", false, "Il débute par la condensation de l’ACÉTYL-CoA et de l’oxaloacétate (citrate synthase)."],
    ["Il est considéré comme un carrefour métabolique avec des entrées et des sorties du cycle.", true, "Il reçoit des molécules issues des glucides, des lipides et des acides aminés, et fournit des précurseurs de biosynthèse."],
    ["Il permet de produire 2 molécules de CO₂ pour une molécule d’acétyl-CoA.", true, "2 décarboxylations par tour : isocitrate DH et α-cétoglutarate DH."]
   ]},
  {id:"2022-cc3-q3", an:"2021/22", ex:"CC3", n:"Q3", th:"co", t:"m",
   q:"Concernant les enzymes et les coenzymes. Parmi les propositions suivantes, laquelle (lesquelles) est (sont) EXACTE(S) ?",
   it:[
    ["Le FAD est un cosubstrat.", false, "Le FAD est un groupement prosthétique : il reste fixé à son enzyme (succinate déshydrogénase)."],
    ["Le NAD⁺ est un cosubstrat.", true, "Le NAD⁺ se fixe transitoirement à l’enzyme, se réduit, puis se détache sous forme NADH,H⁺ : c’est un cosubstrat."],
    ["Le FAD et le NAD⁺ sont des coenzymes d’oxydoréduction.", true, "Ils acceptent des électrons (et des protons) lors des déshydrogénations."],
    ["Le NAD⁺ et le FAD dérivent des vitamines.", true, "NAD⁺ : vitamine B3 (niacine) ; FAD : vitamine B2 (riboflavine)."],
    ["Les coenzymes contrôlent la spécificité des enzymes.", false, "La spécificité de substrat dépend de l’apoenzyme (partie protéique) ; le coenzyme intervient dans le type de réaction."]
   ]},
  {id:"2023-cc2-q1", an:"2022/23", ex:"CC2", n:"Q1", th:"gly", t:"2",
   q:"Concernant la glycolyse. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Le glucose est le seul ose permettant d’obtenir du pyruvate dans la glycolyse.", false, "Le fructose et le galactose rejoignent aussi la glycolyse."],
    ["À partir d’une molécule de glucose la glycolyse permet d’obtenir, en condition anaérobie, 2 molécules de glycérol et 2 ATP.", false, "En anaérobiose : 2 molécules de LACTATE et 2 ATP."],
    ["En anaérobiose, le pyruvate obtenu par la glycolyse sera réduit en lactate.", true, "Lactate déshydrogénase : pyruvate + NADH,H⁺ → lactate + NAD⁺.", "pyr"],
    ["La réaction transformant le 3-phosphoglycérate en 2-phosphoglycérate permet la synthèse d’une molécule de NADH,H⁺.", false, "C’est une isomérisation (phosphoglycérate mutase), sans oxydoréduction. Le NADH,H⁺ est produit par la glycéraldéhyde-3-P déshydrogénase."],
    ["La glycolyse se déroule en absence et en présence d’oxygène.", true, "La glycolyse n’utilise pas d’O₂ : elle a lieu en aérobiose comme en anaérobiose. Seul le devenir du pyruvate et du NADH change."]
   ]},
  {id:"2023-cc2-q2", an:"2022/23", ex:"CC2", n:"Q2", th:"gly", t:"1",
   q:"Concernant la glycolyse. Parmi les propositions suivantes, quelle est LA proposition EXACTE ?",
   it:[
    ["La réaction de clivage de l’hexose bisphosphate en deux trioses phosphate est catalysée par la triose phosphate isomérase.", false, "Le clivage est catalysé par l’aldolase. La triose phosphate isomérase convertit la DHAP en glycéraldéhyde-3-P."],
    ["La réaction permettant de passer du glucose au glucose-6-phosphate consomme 1 ATP.", true, "Hexokinase : glucose + ATP → glucose-6-P + ADP (1ʳᵉ dépense d’ATP)."],
    ["La réaction permettant de passer du phosphoénolpyruvate au pyruvate consomme 1 ATP.", false, "Elle PRODUIT 1 ATP (pyruvate kinase, phosphorylation au niveau du substrat)."],
    ["La réaction permettant de passer du glucose-6-phosphate au fructose-6-phosphate consomme 1 ATP.", false, "C’est une isomérisation, sans ATP."],
    ["La réaction permettant de passer du fructose-1,6-bisphosphate au glycéraldéhyde-3-phosphate et au dihydroxyacétone-phosphate consomme 1 ATP.", false, "Le clivage par l’aldolase ne consomme pas d’ATP."]
   ]},
  {id:"2023-cc2-q3", an:"2022/23", ex:"CC2", n:"Q3", th:"gly", t:"3",
   q:"Concernant la glycolyse. Parmi les propositions suivantes, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["Il s’agit d’une voie métabolique qui permet de transformer une molécule de glucose en une molécule de pyruvate.", false, "1 glucose (6C) donne 2 pyruvates (3C)."],
    ["Elle se déroule dans le cytosol de toutes les cellules.", true, "Toutes les enzymes de la glycolyse sont cytosoliques."],
    ["Elle permet la production de 4 NADH,H⁺ par molécule de glucose.", false, "2 NADH,H⁺ par glucose (1 par glycéraldéhyde-3-P). Ce sont les ATP qui sont 4 produits (2 nets)."],
    ["À l’exception des produits initiaux et finaux, elle n’utilise, comme intermédiaires métaboliques, que des composés phosphorylés.", true, "Tous les intermédiaires, du glucose-6-P au phosphoénolpyruvate, sont phosphorylés ; seuls le glucose et le pyruvate ne le sont pas."],
    ["Le bilan énergétique de la glycolyse est de 6 ou 8 ATP en aérobiose (selon le système de navette considéré) et de 2 ATP en anaérobiose.", true, "Aérobiose : 2 ATP + 2 NADH,H⁺ (2 × 2 = 4 ATP par la navette glycérol-P, ou 2 × 3 = 6 par la navette malate-aspartate) ; anaérobiose : 2 ATP.", "bil"]
   ]},
  {id:"2023-cc2-q4", an:"2022/23", ex:"CC2", n:"Q4", th:"reg", t:"3",
   q:"Concernant la régulation du métabolisme énergétique. Parmi les propositions suivantes, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["Le glucagon stimule la glycolyse.", false, "Le glucagon (hyperglycémiant) inhibe la glycolyse."],
    ["L’insuline stimule la glycolyse.", true, "L’insuline (hypoglycémiante) favorise l’utilisation du glucose."],
    ["L’insuline stimule la glycolyse au niveau des 3 enzymes allostériques.", true, "Hexokinase/glucokinase, PFK-1 et pyruvate kinase sont stimulées."],
    ["L’augmentation de la concentration d’ATP dans le cytoplasme stimule la glycolyse.", false, "Un excès d’ATP signale une charge énergétique élevée : il INHIBE la glycolyse (PFK-1, pyruvate kinase). C’est l’AMP qui l’active."],
    ["L’insuline est une hormone hypoglycémiante.", true, "C’est même la seule hormone hypoglycémiante."]
   ]},
  {id:"2023-cc2-q5", an:"2022/23", ex:"CC2", n:"Q5", th:"kr", t:"2",
   q:"Concernant le cycle de Krebs. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Il se déroule dans le cytoplasme.", false, "Il se déroule dans la matrice mitochondriale."],
    ["Il permet, après réoxydation des coenzymes réduits, de produire 16 ATP par cycle.", false, "12 ATP par tour : 3 NADH,H⁺ (9) + 1 FADH₂ (2) + 1 GTP (1)."],
    ["Il permet d’oxyder les deux carbones de l’acétyl-CoA en CO₂.", true, "Bilan d’un tour : 2 carbones entrent (acétyl) et 2 CO₂ sortent."],
    ["Il ne prend en charge que des acétyl-CoA provenant du métabolisme glucidique.", false, "L’acétyl-CoA provient aussi de la β-oxydation des acides gras et de certains acides aminés."],
    ["Il commence par une réaction entre l’acétyl-CoA et l’oxaloacétate.", true, "Citrate synthase : acétyl-CoA + oxaloacétate + H₂O → citrate + CoA-SH."]
   ]},
  {id:"2023-cc2-q6", an:"2022/23", ex:"CC2", n:"Q6", th:"cr", t:"2",
   q:"Concernant la chaîne respiratoire mitochondriale. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Tous les complexes de la chaîne permettent le transport des protons à travers la membrane interne mitochondriale.", false, "Le complexe II ne pompe pas de protons : seuls les complexes I, III et IV en pompent."],
    ["Le cytochrome c transporte un électron entre le complexe I et le complexe II.", false, "Le cytochrome c transporte un électron entre le complexe III et le complexe IV."],
    ["Elle permet de transférer dans l’espace intermembranaire 10 protons pour un NADH,H⁺ et 6 protons pour un FADH₂.", true, "NADH,H⁺ : 4 (CI) + 4 (CIII) + 2 (CIV) = 10 H⁺. FADH₂ entre au complexe II : 4 + 2 = 6 H⁺."],
    ["L’oxydant final de la chaîne d’oxydoréduction est l’O₂ qui est réduit en H₂O.", true, "Complexe IV : ½ O₂ + 2 e⁻ + 2 H⁺ → H₂O."],
    ["Elle prend directement en charge les NADH,H⁺ produits lors de la glycolyse suite à leur entrée dans la mitochondrie.", false, "Le NADH,H⁺ cytosolique ne traverse pas la membrane interne : ses électrons entrent grâce à des navettes (malate-aspartate, glycérol-3-phosphate)."]
   ]},
  {id:"2023-cc3-q2", an:"2022/23", ex:"CC3", n:"Q2", th:"co", t:"3",
   q:"Concernant les coenzymes. Parmi les propositions suivantes, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["Le NAD⁺ et le FAD sont des coenzymes d’oxydoréduction.", true, "Ils acceptent des électrons lors des déshydrogénations."],
    ["Le FAD et le NAD⁺ ne diffèrent que par la présence d’un phosphate.", false, "Ce sont le NAD⁺ et le NADP⁺ qui ne diffèrent que par un phosphate. FAD (flavine, vit. B2) et NAD⁺ (nicotinamide, vit. B3) ont des structures différentes."],
    ["Lors de sa réduction le NAD⁺ capte un électron sur une molécule de fer.", false, "Le NAD⁺ capte un ion hydrure H⁻ (2 électrons) issu du substrat ; ce sont les cytochromes qui échangent un électron grâce à leur fer."],
    ["Le FAD et le NAD⁺ sont issus des vitamines.", true, "FAD : vitamine B2 ; NAD⁺ : vitamine B3."],
    ["Le NADH,H⁺ peut être oxydé dans le cytoplasme et la mitochondrie.", true, "Dans le cytoplasme (lactate déshydrogénase, navettes) et dans la mitochondrie (complexe I)."]
   ]},
  {id:"2024-cc2-q5", an:"2023/24", ex:"CC2", n:"Q5", th:"kr", t:"2",
   q:"Concernant le cycle de Krebs. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Il permet d’oxyder un grand nombre de coenzymes.", false, "Il RÉDUIT des coenzymes (3 NAD⁺ → NADH,H⁺ et 1 FAD → FADH₂ par tour) en oxydant l’acétyl."],
    ["Il débute par une réaction entre l’acétyl-CoA et l’oxaloacétate qui peuvent tous les deux être obtenus par transformation du pyruvate.", true, "Acétyl-CoA : décarboxylation du pyruvate (PDH). Oxaloacétate : carboxylation du pyruvate (pyruvate carboxylase)."],
    ["L’enzyme citrate synthase du cycle de Krebs est retrouvée dans la chaîne respiratoire de la phosphorylation oxydative.", false, "C’est la SUCCINATE DÉSHYDROGÉNASE qui appartient aussi à la chaîne respiratoire (complexe II)."],
    ["Il comporte comme intermédiaires des molécules portant trois fonctions acide carboxylique.", true, "Citrate, cis-aconitate et isocitrate sont des acides tricarboxyliques (d’où le nom « cycle des acides tricarboxyliques »)."],
    ["Il comporte une réaction de déshydratation du fumarate.", false, "Le fumarate est HYDRATÉ en malate (fumarase)."]
   ]},
  {id:"2024-cc2-q6", an:"2023/24", ex:"CC2", n:"Q6", th:"kr", t:"3", fig:"krebsQ6",
   q:"Concernant le cycle de Krebs présenté ci-dessous et dans lequel certains éléments sont indiqués par des chiffres. Parmi les propositions suivantes, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["Les composés 1 et 2 sont des isomères.", true, "1 = citrate, 2 = isocitrate : l’aconitase isomérise le citrate en isocitrate (même formule brute C₆)."],
    ["Le composé 4 est le CO₂.", true, "L’isocitrate déshydrogénase utilise 3 (NAD⁺) et libère 4 (CO₂) + NADH,H⁺."],
    ["Le composé 6 est le pyruvate.", false, "6 = succinate (produit par la succinate thiokinase à partir du succinyl-CoA). Le pyruvate n’est pas un intermédiaire du cycle."],
    ["Le composé 8 est le malate.", true, "La fumarase hydrate le fumarate (7) en malate (8)."],
    ["Le composé 10 est le NAD⁺.", false, "La malate déshydrogénase réduit 9 (NAD⁺) en 10 (NADH,H⁺)."]
   ]},
  {id:"2024-cc2-q7", an:"2023/24", ex:"CC2", n:"Q7", th:"gly", t:"1",
   q:"Concernant la glycolyse. Parmi les propositions suivantes, quelle est LA proposition EXACTE ?",
   it:[
    ["Elle est stimulée lorsque la cellule contient beaucoup d’ATP.", false, "Beaucoup d’ATP INHIBE la glycolyse (PFK-1, pyruvate kinase).", "reg"],
    ["Lors du clivage du fructose-1,6-bisphosphate on obtient deux trioses dont un seul est phosphorylé.", false, "Les deux trioses (glycéraldéhyde-3-P et dihydroxyacétone-P) sont phosphorylés."],
    ["Elle débute par une phosphorylation du malate.", false, "Elle débute par la phosphorylation du GLUCOSE en glucose-6-P (hexokinase). Le malate appartient au cycle de Krebs."],
    ["Elle n’a lieu qu’en présence d’oxygène (O₂).", false, "La glycolyse a lieu avec ou sans O₂."],
    ["Elle permet à partir d’un glucose d’obtenir 2 pyruvates, 2 ATP et 2 NADH,H⁺.", true, "Bilan net de la glycolyse : glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 pyruvates + 2 NADH,H⁺ + 2 ATP."]
   ]},
  {id:"2024-cc2-q8", an:"2023/24", ex:"CC2", n:"Q8", th:"cr", t:"2",
   q:"Concernant la chaîne respiratoire mitochondriale. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Elle comporte 3 complexes d’oxydoréduction.", false, "Elle comporte 4 complexes (I à IV), plus l’ATP synthase pour la phosphorylation."],
    ["Elle permet d’oxyder les coenzymes réduits : coenzyme A, NADH,H⁺, FADH₂.", false, "Le coenzyme A est un coenzyme de transfert de groupement (acyle), pas un transporteur d’électrons. Seuls NADH,H⁺ et FADH₂ sont oxydés.", "co"],
    ["Elle permet de transférer dans l’espace intermembranaire 10 protons pour un NADH,H⁺ et 6 protons pour un FADH₂.", true, "NADH,H⁺ : 4 + 4 + 2 = 10 H⁺ ; FADH₂ : 4 + 2 = 6 H⁺."],
    ["L’oxydant final de la chaîne d’oxydoréduction est l’O₂ qui est réduit en H₂O.", true, "L’O₂ est l’accepteur final des électrons (complexe IV)."],
    ["Elle phosphoryle de l’ADP lors du passage d’ions K⁺ dans le dernier complexe de la phosphorylation oxydative : l’ATP synthase.", false, "Ce sont des protons H⁺ (pas des K⁺) qui repassent dans la matrice à travers l’ATP synthase."]
   ]},
  {id:"2025-cc1-q16", an:"2024/25", ex:"CC1", n:"Q16", th:"gly", t:"m",
   q:"Concernant la glycolyse. Parmi les propositions suivantes, lesquelles sont EXACTES ?",
   it:[
    ["Lors de la première étape, la phosphorylation du glucose est assurée par la phosphoglycérate kinase.", false, "C’est l’hexokinase (glucokinase dans le foie). La phosphoglycérate kinase produit de l’ATP à partir du 1,3-bisphosphoglycérate."],
    ["La glycolyse comporte une isomérisation d’un aldohexose phosphate en cétohexose phosphate.", true, "Glucose-6-P (aldose) → fructose-6-P (cétose), par la phosphoglucose isomérase."],
    ["La transformation d’une molécule de glucose en 2 molécules de pyruvate produit 2 ATP et 2 NADH,H⁺.", true, "C’est le bilan net de la glycolyse."],
    ["La conversion du fructose-6-phosphate en fructose-1,6-bisphosphate est catalysée par l’énolase.", false, "Elle est catalysée par la phosphofructokinase-1 (PFK-1). L’énolase déshydrate le 2-phosphoglycérate en phosphoénolpyruvate."],
    ["Seul le glycéraldéhyde-3-phosphate peut entrer dans la phase 3 de la glycolyse.", true, "La dihydroxyacétone-P doit d’abord être isomérisée en glycéraldéhyde-3-P (triose phosphate isomérase)."]
   ]},
  {id:"2025-cc1-q17", an:"2024/25", ex:"CC1", n:"Q17", th:"tr", t:"3",
   q:"Concernant l’entrée des oses dans la cellule. Parmi les propositions suivantes, quelles sont les TROIS propositions EXACTES ?",
   it:[
    ["L’entrée du glucose dans le pancréas se fait par un transporteur de faible affinité.", true, "GLUT2 (Km élevé) : l’entrée du glucose dans les cellules β suit la glycémie, ce qui leur permet de la « mesurer »."],
    ["L’entrée du glucose dans les entérocytes est assurée par un transport facilité.", false, "Elle est assurée par SGLT1 : transport ACTIF secondaire (couplé au Na⁺)."],
    ["L’entrée du glucose dans le muscle squelettique se fait par un transporteur stimulé par l’insuline.", true, "GLUT4 (muscle, tissu adipeux) : l’insuline provoque son adressage à la membrane plasmique."],
    ["Le fructose entre dans les entérocytes par le transporteur GLUT1.", false, "Le fructose entre par GLUT5 (diffusion facilitée)."],
    ["Tous les oses sortent des entérocytes par le transporteur GLUT2.", true, "Glucose, galactose et fructose sortent par GLUT2 au pôle basolatéral."]
   ]},
  {id:"2025-cc1-q18", an:"2024/25", ex:"CC1", n:"Q18", th:"pyr", t:"m",
   q:"Concernant la décarboxylation du pyruvate. Parmi les propositions suivantes, lesquelles sont EXACTES ?",
   it:[
    ["Elle produit du dioxyde de carbone (CO₂).", true, "Pyruvate (3C) → acétyl (2C) + CO₂."],
    ["Elle est catalysée par la lactate déshydrogénase.", false, "Elle est catalysée par le complexe de la pyruvate déshydrogénase (PDH). La LDH réduit le pyruvate en lactate."],
    ["Elle se déroule dans le cytoplasme.", false, "Elle se déroule dans la matrice mitochondriale."],
    ["Elle consomme de l’oxygène.", false, "C’est une décarboxylation oxydative : l’accepteur d’électrons est le NAD⁺, pas l’O₂."],
    ["Elle permet le transfert d’un acétyl sur un coenzyme de transfert de groupe.", true, "L’acétyl est transféré sur le coenzyme A (CoA-SH) pour former l’acétyl-CoA."]
   ]},
  {id:"2025-cc1-q19", an:"2024/25", ex:"CC1", n:"Q19", th:"kr", t:"m",
   q:"Concernant le cycle de Krebs. Parmi les propositions suivantes, lesquelles sont EXACTES ?",
   it:[
    ["Le cycle de Krebs produit 2 ATP à chaque tour.", false, "Directement, il produit 1 GTP (équivalent à 1 ATP) par tour."],
    ["Le cycle de Krebs comporte une réaction d’hydratation du malate.", false, "C’est le FUMARATE qui est hydraté en malate ; le malate est ensuite oxydé en oxaloacétate."],
    ["Le cycle de Krebs permet de produire des coenzymes réduits.", true, "3 NADH,H⁺ et 1 FADH₂ par tour, ensuite réoxydés par la chaîne respiratoire."],
    ["Le cycle de Krebs débute par la condensation du pyruvate et de l’oxaloacétate.", false, "Il débute par la condensation de l’acétyl-CoA et de l’oxaloacétate."],
    ["L’oxaloacétate peut être obtenu par carboxylation du pyruvate.", true, "Pyruvate carboxylase : pyruvate + CO₂ + ATP → oxaloacétate (réaction anaplérotique).", "pyr"]
   ]},
  {id:"2025-cc1-q20", an:"2024/25", ex:"CC1", n:"Q20", th:"cr", t:"2",
   q:"Concernant la phosphorylation oxydative. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["Tous les complexes de la chaîne respiratoire permettent le transport de protons à travers la membrane interne de la mitochondrie.", false, "Le complexe II ne pompe pas de protons."],
    ["L’ATP synthase synthétise de l’ATP à partir d’ADP et de phosphate inorganique.", true, "Le retour des H⁺ vers la matrice fait tourner l’ATP synthase : ADP + Pi → ATP."],
    ["L’objectif principal de la phosphorylation oxydative est de produire des NADH,H⁺ et des FADH₂.", false, "Elle les OXYDE pour produire de l’ATP. Ce sont la glycolyse, la PDH et le cycle de Krebs qui les produisent."],
    ["Elle nécessite de l’O₂ comme accepteur final d’électrons.", true, "Sans O₂, la chaîne s’arrête (et la synthèse d’ATP mitochondriale avec)."],
    ["Elle produit du CO₂.", false, "Elle produit de l’H₂O. Le CO₂ vient des décarboxylations (PDH, cycle de Krebs)."]
   ]},
  {id:"2025-cc2-q4", an:"2024/25", ex:"CC2", n:"Q4", th:"reg", t:"2",
   q:"Concernant l’insuline et le glucagon. Parmi les propositions suivantes, quelles sont les DEUX propositions EXACTES ?",
   it:[
    ["L’insuline est un glucide.", false, "L’insuline est une hormone peptidique (protéine de 51 acides aminés)."],
    ["L’insuline est synthétisée par les cellules alpha (α) des îlots de Langerhans du pancréas.", false, "Insuline : cellules β. Glucagon : cellules α."],
    ["Le glucagon favorise l’utilisation des stocks de glucose.", true, "Le glucagon stimule la glycogénolyse (et la néoglucogenèse) pour libérer du glucose et remonter la glycémie."],
    ["L’insuline stimule la glycolyse.", true, "L’insuline favorise l’utilisation du glucose par la glycolyse."],
    ["Le glucagon stimule la phosphorylation du fructose-6-phosphate.", false, "Le glucagon INHIBE la PFK-1 (baisse du fructose-2,6-bisphosphate) : il freine la phosphorylation du fructose-6-P."]
   ]}
];
