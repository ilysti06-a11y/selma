// QCM d'urologie (suite) : histo-embryologie, troubles mictionnels, tuméfaction pelvienne, testicule, prostate.
var QCM = window.QCM || {}; window.QCM = QCM;

QCM.histo = [
{q:"Le néphron :", p:[
["C'est l'unité fonctionnelle du rein.",true,"Glomérule + tubule."],
["Chaque rein en compte environ 1 million.",true,"Le nombre est fixé à la naissance."],
["Le tube contourné proximal a une bordure en brosse (microvillosités).",true,"Elle augmente la surface de réabsorption."],
["Les cellules du tube proximal sont pauvres en mitochondries.",false,"Elles en sont très riches : la réabsorption active consomme beaucoup d'énergie."],
["Le tube collecteur dérive du blastème métanéphrogène, comme le reste du néphron.",false,"Le tube collecteur dérive du bourgeon urétéral."],
]},
{q:"La barrière de filtration glomérulaire :", p:[
["Elle comprend l'endothélium fenêtré, la membrane basale glomérulaire et les podocytes.",true,"Trois couches successives."],
["Les pédicelles des podocytes sont reliés par un diaphragme de fente (néphrine).",true,"Élément clé de la sélectivité ; atteint dans certains syndromes néphrotiques génétiques."],
["L'albumine traverse librement la barrière.",false,"Normalement elle est presque entièrement retenue (taille et charge négative)."],
["La sélectivité dépend de la taille et de la charge électrique des molécules.",true,"Les molécules chargées négativement passent moins."],
["Les cellules mésangiales sont des cellules épithéliales de la capsule de Bowman.",false,"Ce sont des cellules de soutien entre les capillaires, contractiles et phagocytaires."],
]},
{q:"L'appareil juxtaglomérulaire :", p:[
["Les cellules juxtaglomérulaires de l'artériole afférente sécrètent la rénine.",true,"Cellules musculaires lisses modifiées, granulaires."],
["La macula densa est une portion du tube distal sensible au NaCl.",true,"Elle participe au rétrocontrôle tubulo-glomérulaire."],
["Il comprend des cellules mésangiales extraglomérulaires (cellules du lacis).",true,"Entre les deux artérioles et la macula densa."],
["La macula densa sécrète l'érythropoïétine.",false,"L'EPO vient des fibroblastes interstitiels péritubulaires."],
["La rénine est sécrétée par l'artériole efférente.",false,"Par les cellules juxtaglomérulaires de l'artériole afférente."],
]},
{q:"L'urothélium :", p:[
["C'est un épithélium de transition qui peut s'étirer.",true,"Adapté au remplissage vésical."],
["Ses cellules superficielles sont dites « en ombrelle ».",true,"Grandes cellules parfois binucléées."],
["C'est un épithélium pavimenteux kératinisé.",false,"Il n'est pas kératinisé ; une métaplasie malpighienne est anormale."],
["Des plaques d'uroplakines rendent sa surface imperméable.",true,"Barrière entre l'urine et les tissus."],
["Il ne tapisse que la vessie.",false,"Il tapisse calices, bassinets, uretères, vessie et une partie de l'urètre."],
]},
{q:"Embryologie du rein :", p:[
["Trois ébauches se succèdent : pronéphros, mésonéphros, métanéphros.",true,"Dans le sens crânio-caudal et dans le temps."],
["Le rein définitif dérive du mésonéphros.",false,"Il dérive du métanéphros ; le mésonéphros régresse (chez l'homme, son canal donne les voies spermatiques)."],
["Le bourgeon urétéral naît du canal mésonéphrique (de Wolff).",true,"Il pénètre le blastème métanéphrogène et induit les néphrons."],
["Le blastème métanéphrogène donne les voies excrétrices.",false,"Il donne les néphrons ; le bourgeon urétéral donne uretère, bassinet, calices et tubes collecteurs."],
["Le pronéphros reste fonctionnel toute la vie.",false,"Il régresse très tôt, sans fonction chez l'humain."],
]},
{q:"Développement et malformations de l'appareil urinaire :", p:[
["Le rein se forme dans la région pelvienne puis remonte en région lombaire.",true,"C'est l'ascension rénale."],
["Un rein en fer à cheval est bloqué dans son ascension par l'artère mésentérique inférieure.",true,"Les pôles inférieurs fusionnés butent sur elle."],
["Une agénésie rénale bilatérale entraîne un oligoamnios (séquence de Potter).",true,"Pas d'urine fœtale, donc peu de liquide amniotique, d'où hypoplasie pulmonaire."],
["La vessie dérive du sinus urogénital, issu du cloaque.",true,"Le septum urorectal sépare le cloaque en sinus urogénital et rectum."],
["L'ouraque est un reliquat du canal de Wolff.",false,"L'ouraque est un reliquat de l'allantoïde (ligament ombilical médian)."],
]},
];

QCM.mict = [
{q:"Vocabulaire des troubles mictionnels :", p:[
["Pollakiurie : volume d'urine abondant (plus de 3 L par 24 h).",false,"C'est la polyurie ; la pollakiurie est une augmentation de la fréquence des mictions."],
["Nycturie : besoin de se lever la nuit pour uriner.",true,"À distinguer de la polyurie nocturne."],
["Urgenturie : impossibilité totale d'uriner malgré le besoin.",false,"C'est la rétention ; l'urgenturie est un besoin soudain et pressant, difficile à différer."],
["Dysurie : brûlure en urinant.",false,"La dysurie est une difficulté à uriner (poussée, jet faible) ; la brûlure est une « brûlure mictionnelle »."],
["Énurésie : fuite d'urine en journée chez l'adulte.",false,"L'énurésie est une miction involontaire pendant le sommeil (surtout chez l'enfant)."],
]},
{q:"Incontinence urinaire d'effort de la femme :", p:[
["Fuite lors d'un effort (toux, rire, sport), sans besoin préalable.",true,"Définition clinique."],
["Facteurs de risque : accouchement par voie basse, obésité, ménopause.",true,"Ils fragilisent le soutien urétral et le sphincter."],
["La chirurgie (bandelette sous-urétrale) est le traitement de 1re intention.",false,"On commence par la rééducation périnéale (et une perte de poids si besoin) ; la bandelette vient en cas d'échec."],
["Les anticholinergiques sont le traitement de référence.",false,"Ils traitent l'hyperactivité vésicale, pas l'incontinence d'effort."],
["Elle s'explique par une hyperactivité du détrusor.",false,"Elle s'explique par une insuffisance sphinctérienne et/ou une hypermobilité de l'urètre."],
]},
{q:"Hyperactivité vésicale (incontinence par urgenturie) :", p:[
["Elle associe des urgenturies, avec ou sans fuite, souvent avec pollakiurie et nycturie.",true,"Définition clinique."],
["Il faut éliminer une infection urinaire avant de conclure.",true,"BU/ECBU systématique."],
["Les antimuscariniques sont un traitement possible.",true,"Ils diminuent les contractions désinhibées du détrusor."],
["Les antimuscariniques sont sans risque chez le sujet âgé avec troubles cognitifs.",false,"Ils peuvent aggraver la confusion : prudence, voire contre-indication."],
["Le glaucome à angle fermé est une contre-indication aux antimuscariniques.",true,"Risque de crise de glaucome aigu."],
]},
{q:"Bilan d'une incontinence ou de troubles mictionnels :", p:[
["Le calendrier mictionnel est un outil simple et utile.",true,"Il note heures, volumes, fuites et boissons pendant quelques jours."],
["Le résidu post-mictionnel se mesure par échographie (ou sondage).",true,"Un résidu élevé oriente vers une rétention chronique."],
["Le bilan urodynamique est indispensable avant tout traitement de 1re intention.",false,"Il est réservé aux cas complexes, aux échecs et avant chirurgie."],
["La débitmétrie mesure le débit maximal (Qmax).",true,"Un Qmax abaissé évoque une obstruction ou une vessie hypoactive."],
["Une BU (ou un ECBU) n'est pas utile.",false,"Elle est systématique pour éliminer une infection."],
]},
{q:"Physiologie de la miction :", p:[
["Pendant le remplissage, c'est le parasympathique qui assure la continence.",false,"C'est le sympathique (nerfs hypogastriques) : il relâche le détrusor et contracte le col vésical."],
["La contraction du détrusor dépend du parasympathique (nerfs pelviens, S2–S4).",true,"Phase mictionnelle."],
["Le sphincter strié de l'urètre est innervé par le nerf hypogastrique.",false,"Il est sous contrôle somatique, par le nerf pudendal."],
["Le centre pontique de la miction coordonne détrusor et sphincter.",true,"Il permet la contraction du détrusor avec relâchement du sphincter (synergie)."],
["Le système sympathique déclenche la contraction du détrusor.",false,"C'est le parasympathique ; le sympathique favorise la continence."],
]},
{q:"Incontinence par regorgement :", p:[
["Elle traduit une vessie pleine qui « déborde » (rétention chronique).",true,"Fuites par trop-plein."],
["Elle peut être due à un obstacle (HBP) ou à une vessie hypoactive (neuropathie diabétique).",true,"Les deux mécanismes sont possibles."],
["Elle est typique de la femme jeune sportive.",false,"Ce profil évoque plutôt une incontinence d'effort."],
["On la traite par antimuscariniques.",false,"Ils aggraveraient la rétention ; il faut vider la vessie (traiter l'obstacle, autosondages)."],
["Elle peut entraîner une insuffisance rénale obstructive.",true,"Par retentissement sur le haut appareil."],
]},
{q:"Dysurie et obstruction sous-vésicale :", p:[
["La dysurie se manifeste par un jet faible, une poussée abdominale, un retard au démarrage.",true,"Symptômes de la phase mictionnelle."],
["Chez l'homme âgé, l'HBP en est la première cause.",true,"Cause la plus fréquente."],
["Une sténose de l'urètre peut donner une dysurie.",true,"Antécédent d'urétrite, de sondage, de traumatisme."],
["La dysurie est un symptôme de la phase de remplissage.",false,"C'est un symptôme de la phase de vidange."],
["Une dysurie chez la femme est toujours d'origine infectieuse.",false,"Elle peut venir d'un prolapsus, d'une sténose, d'une cause neurologique ou médicamenteuse."],
]},
{q:"Médicaments et miction :", p:[
["Les anticholinergiques peuvent provoquer une rétention d'urine.",true,"Ils diminuent la contraction du détrusor."],
["Les morphiniques favorisent la rétention.",true,"Surtout en postopératoire et chez le sujet âgé."],
["Les alpha-bloquants favorisent la rétention d'urine.",false,"Ils facilitent au contraire la vidange en relâchant le col vésical et la prostate."],
["Les antidépresseurs tricycliques et les neuroleptiques n'ont aucun effet sur la vessie.",false,"Leur effet anticholinergique peut provoquer une rétention."],
["Les décongestionnants alpha-mimétiques facilitent la miction.",false,"Ils contractent le col vésical et peuvent provoquer une rétention."],
]},
];

QCM.tumpel = [
{q:"Démarche devant une tuméfaction pelvienne chez la femme :", p:[
["On élimine d'abord un globe vésical.",true,"Diagnostic simple à ne pas manquer : faire uriner, échographie ou sondage."],
["Un dosage de βhCG est systématique chez la femme en âge de procréer.",true,"Pour éliminer une grossesse (intra- ou extra-utérine)."],
["L'échographie pelvienne sus-pubienne et endovaginale est l'examen de 1re intention.",true,"Examen clé, non irradiant."],
["Le scanner est l'examen de 1re intention.",false,"Le scanner et l'IRM viennent en 2e intention."],
["Une grossesse ne peut pas se présenter comme une masse pelvienne.",false,"Un utérus gravide est une « masse » pelvienne classique."],
]},
{q:"Causes de masse pelvienne chez la femme :", p:[
["Fibrome (myome) utérin.",true,"Tumeur bénigne très fréquente."],
["Kyste ou tumeur de l'ovaire.",true,"Fonctionnel, organique bénin ou malin."],
["Le fibrome est une tumeur maligne.",false,"C'est une tumeur bénigne du muscle utérin."],
["Les kystes fonctionnels de l'ovaire touchent surtout la femme ménopausée.",false,"Ils surviennent pendant la vie génitale ; un kyste après la ménopause est organique jusqu'à preuve du contraire."],
["Un globe vésical peut simuler une masse pelvienne.",true,"Matité sus-pubienne convexe vers le haut."],
]},
{q:"Signes échographiques faisant suspecter un kyste ovarien malin :", p:[
["Composante solide ou végétations.",true,"Signe d'alerte majeur."],
["Vascularisation de la masse au Doppler.",true,"Surtout d'une composante solide."],
["Kyste uniloculaire anéchogène à paroi fine.",false,"C'est l'aspect d'un kyste simple, bénin."],
["Un CA 125 normal élimine la malignité.",false,"Le CA 125 n'est ni assez sensible ni assez spécifique pour éliminer un cancer."],
["Une ascite associée.",true,"Évoque une carcinose péritonéale."],
]},
{q:"Le prolapsus génito-urinaire :", p:[
["C'est la descente d'un ou de plusieurs organes pelviens dans le vagin.",true,"Par défaut des moyens de soutien (muscles, fascias, ligaments)."],
["Cystocèle : vessie ; hystérocèle : utérus ; rectocèle : rectum.",true,"Les trois étages principaux."],
["Élytrocèle : cul-de-sac de Douglas, qui contient souvent l'intestin grêle.",true,"Prolapsus de l'étage postérieur haut."],
["Les accouchements par voie basse sont un facteur de risque.",true,"Avec l'âge, la ménopause, l'obésité, la constipation chronique."],
["Il touche surtout les femmes jeunes nullipares.",false,"Il touche surtout les femmes âgées multipares."],
]},
{q:"Prolapsus : symptômes et traitements :", p:[
["Sensation de « boule » vaginale et de pesanteur pelvienne.",true,"Symptômes typiques, aggravés en fin de journée."],
["Une cystocèle peut gêner la vidange vésicale (dysurie, résidu).",true,"Par coudure de l'urètre."],
["Le pessaire est contre-indiqué chez la femme âgée.",false,"C'est au contraire une bonne option chez la femme âgée ou fragile, ou en attente de chirurgie."],
["Un prolapsus découvert sans aucune gêne doit toujours être opéré.",false,"On n'opère que les prolapsus gênants ; un prolapsus asymptomatique se surveille."],
["La rééducation périnéale n'a aucune place.",false,"Elle peut être proposée dans les formes modérées."],
]},
{q:"Masse pelvienne douloureuse : urgences à évoquer :", p:[
["Une torsion d'annexe donne une douleur pelvienne brutale avec nausées et vomissements.",true,"Urgence chirurgicale (cœlioscopie)."],
["Une grossesse extra-utérine est à évoquer devant une douleur pelvienne avec βhCG positif sans grossesse intra-utérine visible.",true,"Urgence potentiellement vitale (rupture)."],
["Un Doppler normal élimine formellement une torsion d'annexe.",false,"Le Doppler peut rester normal : en cas de doute, cœlioscopie."],
["Une masse pelvienne douloureuse et fébrile peut évoquer un abcès tubo-ovarien.",true,"Complication d'une infection génitale haute."],
["Une nécrobiose aseptique de fibrome peut donner une douleur pelvienne aiguë, surtout pendant la grossesse.",true,"Complication classique du fibrome."],
]},
];

QCM.ttest = [
{q:"Épidémiologie du cancer du testicule :", p:[
["C'est le cancer solide le plus fréquent de l'homme jeune (15–35 ans).",true,"Rare dans l'absolu, mais fréquent à cet âge."],
["La cryptorchidie est un facteur de risque, même opérée.",true,"L'abaissement ne supprime pas complètement le risque."],
["Un antécédent de cancer du testicule controlatéral est un facteur de risque.",true,"Surveillance du testicule restant."],
["Après 60 ans, une masse testiculaire évoque plutôt un lymphome.",true,"Le cancer germinal touche l'homme jeune ; chez l'homme âgé, le lymphome est la tumeur testiculaire la plus fréquente."],
["Une hypofertilité est associée au cancer du testicule.",true,"Facteur de risque et conséquence possible (d'où la conservation de sperme)."],
]},
{q:"Signes cliniques d'une tumeur du testicule :", p:[
["Masse intrascrotale dure, indolore, faisant corps avec le testicule.",true,"Présentation typique."],
["Une gynécomastie peut révéler une tumeur sécrétant de l'hCG.",true,"Effet hormonal de l'hCG."],
["La transillumination est positive.",false,"Une masse solide ne transillumine pas ; une transillumination positive évoque une hydrocèle."],
["Des lombalgies peuvent traduire des adénopathies rétropéritonéales.",true,"Drainage lymphatique lombo-aortique."],
["La révélation habituelle est une douleur brutale et fébrile.",false,"C'est plutôt une orchi-épididymite ou une torsion ; la tumeur est typiquement indolore."],
]},
{q:"Examens devant une suspicion de tumeur du testicule :", p:[
["L'échographie scrotale est l'examen de 1re intention.",true,"Elle montre une lésion intratesticulaire."],
["On dose AFP, hCG totale et LDH avant l'orchidectomie.",true,"Marqueurs diagnostiques, pronostiques et de suivi."],
["Une AFP élevée exclut un séminome pur.",true,"Le séminome pur ne sécrète jamais d'AFP."],
["Une biopsie testiculaire par voie scrotale est recommandée pour le diagnostic.",false,"Proscrite : risque de dissémination ; le diagnostic se fait sur la pièce d'orchidectomie par voie inguinale."],
["Le scanner thoraco-abdomino-pelvien fait le bilan d'extension.",true,"Recherche d'adénopathies rétropéritonéales et de métastases pulmonaires."],
]},
{q:"Orchidectomie pour tumeur du testicule :", p:[
["Elle se fait par voie inguinale avec ligature haute du cordon.",true,"Technique de référence."],
["La voie scrotale est proscrite.",true,"Risque d'ouvrir un nouveau territoire lymphatique (inguinal)."],
["Une conservation de sperme (CECOS) doit être proposée avant.",true,"Avant tout traitement pouvant altérer la fertilité."],
["Une prothèse testiculaire peut être proposée.",true,"Dans le même temps ou plus tard."],
["L'orchidectomie se fait toujours après la chimiothérapie.",false,"Elle est faite d'emblée (diagnostic et traitement), sauf urgence métastatique grave."],
]},
{q:"Histologie des tumeurs du testicule :", p:[
["Les tumeurs germinales représentent plus de 90 % des tumeurs du testicule.",true,"Séminomes et non séminomateuses."],
["Le séminome pur sécrète de l'AFP.",false,"Le séminome pur ne sécrète jamais d'AFP (une hCG modérée est possible). Il est très radio- et chimiosensible."],
["Le choriocarcinome sécrète de l'AFP.",false,"Il sécrète de l'hCG ; l'AFP vient de la tumeur du sac vitellin."],
["La tumeur du sac vitellin sécrète de l'AFP.",true,"Composante des tumeurs non séminomateuses."],
["Le séminome est la tumeur germinale la plus agressive.",false,"Les tumeurs non séminomateuses (choriocarcinome notamment) sont plus agressives."],
]},
{q:"Extension des tumeurs du testicule :", p:[
["Le drainage lymphatique se fait vers les ganglions lombo-aortiques (rétropéritonéaux).",true,"Le testicule descend de la région lombaire pendant le développement."],
["Les ganglions inguinaux sont le premier relais habituel.",false,"Ils ne sont atteints que si le scrotum a été ouvert ou envahi."],
["Les métastases pulmonaires sont possibles.",true,"Site métastatique classique."],
["Les métastases osseuses sont les plus fréquentes.",false,"Elles sont rares ; ganglions rétropéritonéaux et poumon d'abord."],
["Le taux de LDH reflète la masse tumorale.",true,"Marqueur non spécifique mais pronostique."],
]},
{q:"Traitement et pronostic des tumeurs du testicule :", p:[
["Le taux de guérison est très élevé, même au stade métastatique.",true,"Plus de 90 % de guérison tous stades confondus."],
["La chimiothérapie de référence contient du cisplatine (protocole BEP).",true,"Bléomycine, étoposide, cisplatine."],
["La bléomycine expose à une toxicité pulmonaire.",true,"Fibrose pulmonaire : surveillance."],
["Le cisplatine est toxique pour le rein et l'audition.",true,"Néphrotoxicité et ototoxicité."],
["La surveillance après traitement repose sur l'examen, les marqueurs et l'imagerie.",true,"Elle sert à dépister une récidive, le plus souvent dans les 2 premières années."],
]},
{q:"Masse scrotale : diagnostics différentiels :", p:[
["Hydrocèle : transillumination positive.",true,"Épanchement liquidien de la vaginale."],
["Orchi-épididymite : masse douloureuse, fièvre, signes urinaires.",true,"Contexte infectieux."],
["Toute masse solide du testicule est un cancer jusqu'à preuve du contraire.",true,"Échographie, marqueurs, orchidectomie inguinale."],
["La varicocèle est une masse dure du testicule.",false,"C'est une dilatation veineuse du cordon (« sac de vers »), au-dessus du testicule."],
["Un kyste de l'épididyme ne peut pas être séparé du testicule à la palpation.",false,"Il est séparable du testicule, au-dessus ou en arrière."],
]},
];

QCM.tpro = [
{q:"Épidémiologie du cancer de la prostate :", p:[
["C'est le cancer le plus fréquent chez l'homme en France.",true,"Mais pas le plus meurtrier (le poumon)."],
["Facteurs de risque : âge, origine africaine ou antillaise, antécédents familiaux.",true,"Ce sont les principaux facteurs de risque."],
["Une mutation de BRCA2 augmente le risque.",true,"Formes plus agressives."],
["Il naît le plus souvent de la zone de transition.",false,"Il naît surtout de la zone périphérique (environ 70 %), accessible au toucher rectal ; l'HBP naît de la zone de transition."],
["Il s'agit le plus souvent d'un adénocarcinome.",true,"Plus de 90 % des cas."],
]},
{q:"PSA, toucher rectal et détection précoce :", p:[
["Il n'existe pas de dépistage organisé en France ; on parle de détection précoce individuelle après information.",true,"Décision partagée avec le patient."],
["Le PSA est spécifique du cancer de la prostate.",false,"Il est spécifique de la prostate, pas du cancer."],
["Le PSA peut s'élever en cas de prostatite, d'HBP ou après une rétention d'urine.",true,"D'où l'intérêt de connaître le contexte avant d'interpréter."],
["Un toucher rectal normal élimine un cancer.",false,"Beaucoup de cancers ne sont pas palpables."],
["Au toucher rectal, le cancer peut donner un nodule dur et irrégulier.",true,"Signe évocateur."],
]},
{q:"Diagnostic du cancer de la prostate :", p:[
["Une IRM prostatique multiparamétrique est recommandée avant les biopsies.",true,"Elle oriente des biopsies ciblées."],
["Le diagnostic de certitude repose sur les biopsies prostatiques.",true,"Diagnostic histologique."],
["Les biopsies peuvent se compliquer de prostatite aiguë, d'hématurie, d'hémospermie.",true,"Complications à connaître et à expliquer."],
["Le score de Gleason (groupes ISUP) évalue l'agressivité.",true,"Il entre dans la classification du risque."],
["Une antibioprophylaxie est recommandée avant des biopsies par voie transrectale.",true,"Pour prévenir la prostatite aiguë."],
]},
{q:"Extension du cancer de la prostate :", p:[
["Les métastases osseuses sont typiquement ostéocondensantes.",true,"Contrairement au rein (lytiques)."],
["Les ganglions lombo-aortiques sont le premier relais lymphatique.",false,"Le premier relais est pelvien (ilio-obturateur) ; le drainage direct vers les ganglions lombo-aortiques est celui du testicule."],
["Les métastases hépatiques sont les plus fréquentes.",false,"L'os est le site métastatique le plus fréquent."],
["Une compression médullaire est une complication des métastases rachidiennes.",true,"Urgence : IRM et traitement immédiat."],
["Le bilan d'extension est indispensable pour tout cancer, même à faible risque.",false,"Il est inutile pour les cancers à faible risque."],
]},
{q:"Traitement du cancer de la prostate localisé :", p:[
["La surveillance active est une option pour les cancers à faible risque.",true,"Pour éviter un surtraitement."],
["La prostatectomie totale peut entraîner une incontinence urinaire et une dysfonction érectile.",true,"Séquelles à expliquer avant la décision."],
["La radiothérapie externe est une alternative à la chirurgie.",true,"Parfois associée à une hormonothérapie."],
["La chimiothérapie est le traitement de 1re intention des formes localisées.",false,"Elle est réservée aux formes métastatiques."],
["La radiothérapie peut entraîner une rectite et une cystite radiques.",true,"Complications classiques."],
]},
{q:"Hormonothérapie dans le cancer de la prostate :", p:[
["Le cancer de la prostate est hormonodépendant (androgènes).",true,"Base de la suppression androgénique."],
["La suppression androgénique repose sur les agonistes ou les antagonistes de la LH-RH.",true,"Castration chimique (ou chirurgicale)."],
["Les agonistes de la LH-RH exposent à un pic initial de testostérone (effet « flare »).",true,"On associe un anti-androgène les premières semaines si besoin."],
["Elle peut entraîner bouffées de chaleur, ostéoporose et syndrome métabolique.",true,"Effets indésirables fréquents."],
["Elle guérit définitivement le cancer métastatique.",false,"Elle le contrôle souvent longtemps, mais une résistance à la castration finit par apparaître."],
]},
{q:"Homme de 65 ans, PSA à 8 ng/mL, toucher rectal normal :", p:[
["On réalise d'emblée des biopsies, sans imagerie.",false,"On fait d'abord une IRM prostatique, qui guide les biopsies."],
["Ce PSA suffit à poser le diagnostic de cancer.",false,"Le diagnostic est histologique."],
["Il faut rechercher une cause d'élévation transitoire (infection, rétention, sondage récents).",true,"Si besoin, contrôler le PSA à distance."],
["Le toucher rectal normal permet d'arrêter les explorations.",false,"De nombreux cancers ne sont pas palpables."],
["Si l'IRM est suspecte, on réalise des biopsies ciblées.",true,"En plus de biopsies systématiques selon les cas."],
]},
{q:"Cancer de la prostate avancé :", p:[
["Une rétention d'urine peut révéler un cancer avancé.",true,"Par obstruction."],
["Une insuffisance rénale obstructive est possible (envahissement du trigone).",true,"Obstruction des méats urétéraux."],
["Des douleurs osseuses doivent faire rechercher des métastases.",true,"Le rachis et le bassin sont souvent touchés."],
["Une anémie n'est jamais observée.",false,"Elle est possible (envahissement médullaire, insuffisance rénale, hormonothérapie)."],
["Le cancer localisé est le plus souvent symptomatique.",false,"Il est le plus souvent asymptomatique ; les symptômes urinaires viennent souvent d'une HBP associée."],
]},
];
