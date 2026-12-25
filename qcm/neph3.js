// QCM de néphrologie (fin) : protéinurie et syndrome néphrotique, glomérulopathies, néphropathies vasculaires, classification des syndromes.
var QCM = window.QCM || {}; window.QCM = QCM;

QCM.prot = [
{q:"Protéinurie : définitions :", p:[
["Une protéinurie physiologique est inférieure à 150 mg/24 h.",true,"Au-delà, elle est pathologique."],
["Le rapport protéinurie/créatininurie sur un échantillon remplace le recueil de 24 h.",true,"Plus simple et fiable."],
["La bandelette urinaire détecte surtout l'albumine.",true,"Elle détecte mal les chaînes légères."],
["Une protéinurie de Bence Jones (chaînes légères) est bien détectée par la bandelette.",false,"La BU la détecte mal : il faut une électrophorèse ou une immunofixation des protéines urinaires."],
["Une protéinurie orthostatique de l'adolescent est le plus souvent grave.",false,"Elle est bénigne : absente le matin au lever, présente en position debout."],
]},
{q:"Types de protéinurie :", p:[
["Une protéinurie glomérulaire est faite surtout d'albumine.",true,"Lésion de la barrière de filtration."],
["Une protéinurie tubulaire est faite de protéines de bas poids moléculaire (β2-microglobuline…).",true,"Défaut de réabsorption tubulaire."],
["Une protéinurie de surcharge peut venir de chaînes légères (myélome).",true,"Production excessive de petites protéines filtrées."],
["Une protéinurie tubulaire est en général supérieure à 3 g/24 h.",false,"Elle est en général faible (< 1–2 g/24 h)."],
["Une protéinurie sélective est faite surtout d'albumine.",true,"Classique de la lésion glomérulaire minime."],
]},
{q:"Syndrome néphrotique : définition chez l'adulte :", p:[
["Protéinurie > 3 g/24 h (ou > 300 mg/mmol de créatinine).",true,"Critère 1."],
["Albuminémie < 30 g/L.",true,"Critère 2."],
["Les œdèmes sont indispensables au diagnostic.",false,"Ils sont fréquents, mais pas indispensables à la définition."],
["Il est dit « pur » sans hématurie, sans HTA et sans insuffisance rénale organique.",true,"Définition du syndrome néphrotique pur."],
["Une hématurie associée le rend « impur ».",true,"Comme l'HTA ou l'insuffisance rénale organique."],
]},
{q:"Complications du syndrome néphrotique :", p:[
["Thromboses veineuses et artérielles (dont thrombose des veines rénales).",true,"Perte d'antithrombine, hausse du fibrinogène."],
["Infections (pneumocoque notamment).",true,"Perte urinaire d'immunoglobulines."],
["Hyperlipidémie.",true,"Synthèse hépatique accrue."],
["Hypocoagulabilité avec risque hémorragique.",false,"C'est une hypercoagulabilité."],
["Insuffisance rénale aiguë.",true,"Fonctionnelle, thrombose, ou lésions propres."],
]},
{q:"Causes de syndrome néphrotique :", p:[
["Chez l'enfant, la lésion glomérulaire minime (néphrose) est la cause la plus fréquente.",true,"Corticosensible le plus souvent."],
["Chez l'adulte, la glomérulonéphrite extramembraneuse est une cause fréquente.",true,"Anticorps anti-PLA2R dans la forme primitive."],
["Le diabète est une cause fréquente de syndrome néphrotique secondaire chez l'adulte.",true,"Néphropathie diabétique."],
["L'amylose AL peut donner un syndrome néphrotique.",true,"Dépôts de chaînes légères."],
["Le lupus peut donner un syndrome néphrotique.",true,"Néphropathie lupique, en particulier extramembraneuse (classe V)."],
]},
{q:"Traitement symptomatique du syndrome néphrotique :", p:[
["Régime pauvre en sel et diurétiques pour les œdèmes.",true,"Base du traitement."],
["IEC ou ARA2 pour diminuer la protéinurie.",true,"Effet antiprotéinurique."],
["Une anticoagulation préventive se discute, surtout si l'albuminémie est très basse.",true,"Risque thrombotique."],
["Les statines peuvent traiter l'hyperlipidémie si elle persiste.",true,"Selon le risque cardiovasculaire."],
["Un régime très riche en protéines est recommandé pour compenser les pertes.",false,"Un apport normal en protéines est conseillé ; un excès aggrave la protéinurie."],
]},
{q:"Lésion glomérulaire minime (néphrose) :", p:[
["La microscopie optique est normale.",true,"D'où son nom."],
["L'immunofluorescence montre des dépôts mésangiaux d'IgA.",false,"Elle est négative (ces dépôts sont ceux de la néphropathie à IgA). La microscopie électronique montre un effacement des pédicelles."],
["Chez l'enfant, la corticothérapie est le traitement de 1re intention, sans biopsie si le tableau est typique.",true,"Corticosensibilité attendue."],
["Les rechutes sont rares.",false,"Elles sont fréquentes, d'où parfois des traitements d'épargne cortisonique."],
["Elle donne typiquement une hématurie macroscopique.",false,"Le syndrome néphrotique y est le plus souvent pur."],
]},
{q:"Indications de la ponction-biopsie rénale (PBR) :", p:[
["Syndrome néphrotique de l'adulte.",true,"Pour connaître la lésion."],
["Syndrome néphrotique typique de l'enfant de 1 à 10 ans.",false,"On traite d'abord par corticoïdes ; on biopsie si résistance ou tableau atypique."],
["Insuffisance rénale rapidement progressive.",true,"Urgence diagnostique."],
["Contre-indications : troubles de l'hémostase, HTA non contrôlée, rein unique (relative).",true,"Contre-indications classiques."],
["Une hématurie macroscopique peut compliquer la biopsie.",true,"Complication la plus fréquente."],
]},
];

QCM.glom = [
{q:"Syndromes glomérulaires :", p:[
["Le syndrome néphritique aigu associe hématurie, protéinurie, HTA, œdèmes et insuffisance rénale aiguë.",true,"Exemple : glomérulonéphrite post-infectieuse."],
["Le syndrome de glomérulonéphrite rapidement progressive associe hématurie, protéinurie et insuffisance rénale qui s'aggrave en jours ou semaines.",true,"Lésion : prolifération extracapillaire (croissants)."],
["Une hématurie glomérulaire est souvent faite de globules rouges déformés et de cylindres hématiques.",true,"Signe d'origine glomérulaire."],
["Une hématurie glomérulaire s'accompagne typiquement de caillots.",false,"Les caillots orientent vers une cause urologique."],
["Un syndrome néphrotique pur sans hématurie évoque une lésion glomérulaire minime ou une glomérulonéphrite extramembraneuse.",true,"Lésions non prolifératives."],
]},
{q:"Néphropathie à IgA (maladie de Berger) :", p:[
["Elle touche surtout l'enfant de moins de 5 ans.",false,"Elle touche surtout l'adulte jeune ; c'est la glomérulonéphrite primitive la plus fréquente dans le monde."],
["Elle peut donner des épisodes d'hématurie macroscopique 24 à 48 h après une infection ORL.",true,"Hématurie « synpharyngitique »."],
["Le diagnostic repose sur des dépôts mésangiaux d'IgA à la biopsie.",true,"Immunofluorescence."],
["L'hématurie survient typiquement 2 à 3 semaines après l'infection.",false,"Ce délai évoque une glomérulonéphrite post-infectieuse."],
["Le complément est typiquement effondré.",false,"Le complément est normal dans la néphropathie à IgA."],
]},
{q:"Glomérulonéphrite aiguë post-infectieuse :", p:[
["Elle survient classiquement après une angine ou une infection cutanée à streptocoque.",true,"Après un intervalle libre."],
["Il existe un intervalle libre de 2 à 3 semaines.",true,"Délai immunologique."],
["Le complément reste normal.",false,"Le C3 est abaissé de façon transitoire (il se normalise en 6 à 8 semaines)."],
["Elle donne un syndrome néphritique aigu.",true,"Hématurie, HTA, œdèmes, IRA."],
["Elle évolue le plus souvent vers une insuffisance rénale terminale chez l'enfant.",false,"Chez l'enfant, l'évolution est le plus souvent favorable."],
]},
{q:"Glomérulonéphrites rapidement progressives (GNRP) :", p:[
["Les anticorps anti-membrane basale glomérulaire peuvent donner un syndrome pneumo-rénal (syndrome de Goodpasture).",true,"Hémorragie alvéolaire et GNRP."],
["Les vascularites à ANCA (granulomatose avec polyangéite, polyangéite microscopique) en sont une cause.",true,"GNRP pauci-immune."],
["La prolifération extracapillaire (croissants) est la lésion caractéristique.",true,"Croissants dans la chambre urinaire."],
["Le traitement peut attendre les résultats sur plusieurs semaines.",false,"C'est une urgence : corticoïdes et immunosuppresseurs sans tarder, parfois des échanges plasmatiques."],
["La biopsie rénale est indispensable au diagnostic.",true,"En urgence."],
]},
{q:"Glomérulonéphrite extramembraneuse (GEM) :", p:[
["Elle donne surtout un syndrome néphrotique, souvent impur chez l'adulte de plus de 50 ans.",true,"Hématurie microscopique possible."],
["Dans la forme primitive, on trouve des anticorps anti-PLA2R.",true,"Marqueur et suivi de l'activité."],
["Elle peut être secondaire à un cancer, un lupus, une hépatite B, des médicaments.",true,"Causes à rechercher."],
["Les dépôts sont sous-endothéliaux.",false,"Ils sont extramembraneux (sous-épithéliaux), du côté des podocytes."],
["Le risque thrombotique, dont la thrombose des veines rénales, est élevé.",true,"Plus que dans les autres causes de syndrome néphrotique."],
]},
{q:"Néphropathie diabétique :", p:[
["Elle commence classiquement par une albuminurie modérément augmentée.",true,"Signe le plus précoce."],
["Une rétinopathie diabétique est souvent associée.",true,"Son absence fait discuter une autre cause."],
["La lésion caractéristique est la glomérulosclérose nodulaire (Kimmelstiel-Wilson).",true,"Lésion histologique."],
["Les IEC ou ARA2 et les iSGLT2 ralentissent sa progression.",true,"Néphroprotection."],
["Une biopsie rénale est systématique chez tout diabétique avec une albuminurie.",false,"Elle se discute seulement devant un tableau atypique (pas de rétinopathie, hématurie, évolution rapide)."],
]},
{q:"Néphropathie lupique :", p:[
["Elle est fréquente au cours du lupus et pèse sur le pronostic.",true,"Elle doit être recherchée régulièrement."],
["La biopsie rénale classe les lésions et guide le traitement.",true,"Classification en classes histologiques."],
["Les anticorps anti-ADN natif et un complément bas accompagnent souvent les poussées.",true,"Marqueurs d'activité."],
["Le lupus touche surtout la femme jeune.",true,"Environ 9 femmes pour 1 homme."],
["Une protéinurie chez une patiente lupique doit faire discuter une biopsie.",true,"Pour savoir s'il faut un traitement immunosuppresseur."],
]},
{q:"Amylose et rein :", p:[
["L'amylose AL est liée à une chaîne légère d'immunoglobuline monoclonale.",true,"Hémopathie plasmocytaire sous-jacente."],
["L'amylose AA complique les inflammations chroniques.",true,"Polyarthrite rhumatoïde, maladies inflammatoires de l'intestin, fièvre méditerranéenne familiale…"],
["Le rouge Congo est le colorant qui met en évidence les dépôts d'amylose.",true,"Biréfringence vert pomme en lumière polarisée."],
["Elle donne surtout une hématurie macroscopique isolée.",false,"Elle donne surtout une protéinurie abondante, souvent un syndrome néphrotique."],
["Les reins sont souvent de taille normale ou augmentée.",true,"Malgré l'insuffisance rénale."],
]},
];

QCM.vasc = [
{q:"Néphroangiosclérose :", p:[
["Elle est liée à une HTA ancienne.",true,"Avec le vieillissement vasculaire."],
["Elle donne une protéinurie faible.",true,"En général < 1 g/24 h."],
["Les reins sont petits et symétriques.",true,"Atrophie progressive."],
["Elle donne typiquement une hématurie macroscopique.",false,"Le sédiment urinaire est le plus souvent normal."],
["C'est une cause fréquente de maladie rénale chronique terminale.",true,"Une des 2 premières causes en France."],
]},
{q:"HTA maligne :", p:[
["Elle associe une PA très élevée (souvent diastolique > 130 mmHg) et une atteinte des organes cibles.",true,"Urgence hypertensive."],
["Le fond d'œil peut montrer un œdème papillaire, des hémorragies et des exsudats.",true,"Rétinopathie hypertensive sévère."],
["Une microangiopathie thrombotique peut s'y associer.",true,"Anémie hémolytique et thrombopénie."],
["On fait baisser la pression artérielle à la normale en quelques minutes.",false,"La baisse doit être progressive pour éviter une ischémie des organes."],
["Une insuffisance rénale aiguë peut s'y associer.",true,"Lésions des petites artères rénales."],
]},
{q:"Sténose de l'artère rénale :", p:[
["L'athérome est la cause la plus fréquente chez le sujet âgé.",true,"Lésion ostiale."],
["La dysplasie fibromusculaire touche surtout l'homme âgé fumeur.",false,"Elle touche surtout la femme jeune ; l'homme âgé fumeur a plutôt une sténose athéromateuse."],
["Elle peut donner une HTA résistante ou un OAP « flash ».",true,"Signes d'alerte."],
["Une insuffisance rénale aiguë sous IEC ou ARA2 peut la révéler, surtout si elle est bilatérale.",true,"L'angiotensine II maintenait le DFG."],
["L'angioplastie est systématique dans la sténose athéromateuse.",false,"Le traitement est d'abord médical ; l'angioplastie est réservée à des indications particulières (surtout dans la dysplasie fibromusculaire)."],
]},
{q:"Microangiopathie thrombotique (MAT) :", p:[
["Elle associe une anémie hémolytique mécanique (schizocytes) et une thrombopénie.",true,"Avec une souffrance d'organes."],
["Le syndrome hémolytique et urémique typique de l'enfant suit une diarrhée à E. coli producteur de Shiga-toxine.",true,"Souvent après une diarrhée sanglante."],
["Le purpura thrombotique thrombocytopénique est lié à un déficit en ADAMTS13.",true,"Atteinte neurologique fréquente."],
["Le test de Coombs est négatif.",true,"L'hémolyse est mécanique, pas immunologique."],
["L'haptoglobine est effondrée et les LDH élevées.",true,"Signes d'hémolyse."],
]},
{q:"Maladie des emboles de cristaux de cholestérol :", p:[
["Elle survient souvent après un geste endovasculaire (coronarographie) ou sous anticoagulant.",true,"Chez un patient athéromateux."],
["Elle peut donner un livedo et des orteils pourpres.",true,"Signes cutanés."],
["Une hyperéosinophilie est possible.",true,"Signe biologique classique."],
["Elle touche surtout les femmes jeunes sans facteur de risque.",false,"Elle touche des patients âgés athéromateux."],
["L'insuffisance rénale s'installe souvent de façon progressive, en quelques semaines.",true,"Évolution subaiguë."],
]},
{q:"Infarctus rénal :", p:[
["Il est souvent d'origine embolique (fibrillation atriale).",true,"Cause cardio-embolique."],
["Il donne une douleur lombaire brutale.",true,"Peut simuler une colique néphrétique."],
["Les LDH sont souvent élevées.",true,"Nécrose tissulaire."],
["L'échographie simple suffit toujours au diagnostic.",false,"Il faut un scanner injecté ou un angio-scanner."],
["Le traitement repose sur l'anticoagulation.",true,"Et le traitement de la cause."],
]},
];

QCM.classif = [
{q:"Syndrome de néphropathie glomérulaire :", p:[
["Protéinurie faite surtout d'albumine.",true,"Lésion de la barrière."],
["Hématurie possible, avec des hématies déformées.",true,"Origine glomérulaire."],
["HTA fréquente.",true,"Rétention de sodium."],
["Œdèmes possibles.",true,"Surtout en cas de syndrome néphrotique."],
["Leucocyturie abondante avec bactériurie.",false,"Ce tableau évoque une infection urinaire."],
]},
{q:"Syndrome de néphropathie tubulo-interstitielle :", p:[
["Protéinurie faible (< 1–2 g/24 h), de bas poids moléculaire.",true,"Protéinurie tubulaire."],
["Leucocyturie sans germe possible.",true,"Inflammation interstitielle."],
["Les œdèmes et l'HTA sont souvent absents au début.",true,"Contrairement aux atteintes glomérulaires."],
["Une acidose tubulaire est possible.",true,"Défaut de fonction tubulaire."],
["Une protéinurie abondante, faite d'albumine, est typique.",false,"Elle évoque une atteinte glomérulaire."],
]},
{q:"Syndrome de néphropathie vasculaire :", p:[
["HTA souvent au premier plan.",true,"Elle est cause ou conséquence."],
["Protéinurie faible.",true,"Le plus souvent."],
["Sédiment urinaire souvent pauvre.",true,"Peu d'hématurie ou de leucocyturie."],
["Un syndrome néphrotique est typique.",false,"Ce n'est pas la présentation habituelle."],
["Une asymétrie de taille des reins peut évoquer une sténose de l'artère rénale.",true,"Rein le plus petit du côté de la sténose."],
]},
{q:"Devant une hématurie, arguments pour une origine urologique plutôt que glomérulaire :", p:[
["Présence de caillots.",true,"Origine urologique."],
["Hématurie macroscopique récidivante 24 à 48 h après une angine.",false,"C'est l'histoire typique d'une néphropathie à IgA (origine glomérulaire). Une hématurie terminale, elle, oriente vers la vessie."],
["Cylindres hématiques au sédiment urinaire.",false,"Ils signent une origine glomérulaire."],
["Hématies déformées (dysmorphiques).",false,"Elles orientent vers une origine glomérulaire."],
["Absence de protéinurie, d'HTA et d'insuffisance rénale.",true,"Ce contexte oriente vers une cause urologique."],
]},
{q:"Néphrite interstitielle chronique :", p:[
["Des infections urinaires hautes répétées avec reflux vésico-urétéral peuvent en être la cause.",true,"Pyélonéphrite chronique."],
["Le lithium au long cours peut en être la cause.",true,"Néphrotoxicité chronique."],
["Une uropathie obstructive chronique peut en être la cause.",true,"Obstacle prolongé."],
["Le myélome peut donner une néphropathie à cylindres myélomateux.",true,"Atteinte tubulaire par les chaînes légères."],
["Des antalgiques ou des AINS pris au long cours peuvent en être la cause.",true,"Néphropathie des analgésiques."],
]},
{q:"Femme de 30 ans, œdèmes, protéinurie à 6 g/24 h, albuminémie à 22 g/L, sans hématurie ni HTA, créatinine normale :", p:[
["Il s'agit d'un syndrome néphrotique pur.",true,"Protéinurie > 3 g, albuminémie < 30 g/L, sans hématurie, HTA ni insuffisance rénale."],
["Une ponction-biopsie rénale est indiquée.",true,"Syndrome néphrotique de l'adulte."],
["Il faut prévenir le risque thrombotique.",true,"Surtout avec une albuminémie très basse."],
["On recherche des causes secondaires (lupus, diabète, médicaments, infections).",true,"Bilan étiologique."],
["Il s'agit d'un syndrome néphritique aigu.",false,"Il n'y a ni hématurie, ni HTA, ni insuffisance rénale aiguë."],
]},
];
