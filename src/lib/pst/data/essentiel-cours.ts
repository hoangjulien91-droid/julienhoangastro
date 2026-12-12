/**
 * Fiches de Synthèse « L'Essentiel du Cours » (PST106, PST108, PST120, PST123, PST124)
 *
 * ⚠️ RÈGLE OBLIGATOIRE DU PROJET (cf. AGENTS.md / GEMINI.md) :
 * Chaque UE et chaque séance ajoutée dans SEANCES_COURS_DATA DOIT OBLIGATOIREMENT
 * avoir son entrée structurée ci-dessous (ESSENTIEL_COURS_DATA).
 * Les 5 piliers obligatoires :
 *  1. Fil conducteur (thèse centrale en 1 phrase)
 *  2. Ce qu'il faut savoir (4 points de compréhension théorique)
 *  3. Ce qu'il faut retenir (4 points pour la copie d'examen)
 *  4. Auteurs incontournables (nom + apport exact)
 *  5. Concepts clés (terme + définition courte) + Piège d'examen
 */

import type { PlanningUnitId } from "./planning";

export interface EssentielAuteur {
  nom: string;
  apport: string;
}

export interface EssentielConcept {
  terme: string;
  definitionCourte: string;
}

export interface EssentielCoursCard {
  id: string;
  unitId: PlanningUnitId;
  seanceId?: string;
  coursNum?: number;
  badge: string;
  titre: string;
  filConducteur: string;
  ceQuIlFautSavoir: string[];
  ceQuIlFautRetenir: string[];
  auteursCles: EssentielAuteur[];
  conceptsCles: EssentielConcept[];
  piegeExamen: string;
}

export const ESSENTIEL_COURS_DATA: EssentielCoursCard[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // PST106 — SYNTHÈSE GLOBALE UE & SÉANCES 1, 2, 3
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst106-global",
    unitId: "pst106",
    badge: "PST106 · L'Essentiel de l'UE",
    titre: "Clinique de l'activité et psychologie du travail",
    filConducteur:
      "Comprendre comment la psychologie du travail francophone s'est émancipée de la sélection psychotechnique et du taylorisme pour analyser le travail réel et développer le pouvoir d'agir des collectifs (Clot).",
    ceQuIlFautSavoir: [
      "Le travail n'est pas une simple exécution de consignes : il existe toujours un écart irréductible entre la tâche prescrite (organisation) et l'activité réelle (opérateur).",
      "L'histoire de la discipline au Cnam traverse 4 grandes époques : l'OST/Psychotechnique (Taylor, Lahy), les Relations Humaines (Mayo, Lewin, Herzberg), l'Ergonomie cognitive francophone (Pacaud, Wisner, Faverge, Leplat) et la Clinique du travail (Le Guillant, Dejours, Clot, Bobillier-Chaumon).",
      "En clinique de l'activité (Yves Clot, héritier de Vygotski), le réel de l'activité comprend aussi ce qu'on ne peut pas faire, ce qu'on voudrait faire et ce qu'on fait pour ne pas faire (l'activité empêchée).",
      "La santé au travail ne réside pas dans l'absence de contraintes, mais dans la capacité à débattre des critères du « travail bien fait » au sein du genre professionnel.",
    ],
    ceQuIlFautRetenir: [
      "Formule de posture (Pr. Lagabrielle) : « Le maçon a sa truelle, nous psychologues, nos outils sont les concepts scientifiques — pas le bon sens ! »",
      "Rupture Taylor vs Lahy : Taylor cherche le maximum productif immédiat (rationalisation externe) ; Lahy cherche l'optimum psychophysiologique (automatisation interne libérant de la disponibilité mentale).",
      "Équation ergonomique : Tâche prescrite ≠ Tâche redéfinie ≠ Activité réelle (modèle de la double régulation des 5 carrés de Leplat).",
      "Différence Dejours vs Clot : Dejours analyse la souffrance, les défenses et la reconnaissance ; Clot analyse le pouvoir d'agir, le genre professionnel, le style et la controverse sur la qualité du travail.",
    ],
    auteursCles: [
      {
        nom: "Yves Clot",
        apport: "Clinique de l'activité, réel de l'activité, genre professionnel, style, pouvoir d'agir.",
      },
      {
        nom: "Christophe Dejours",
        apport: "Psychodynamique du travail, stratégies collectives de défense, jugement d'utilité et de beauté.",
      },
      {
        nom: "Jean-Marie Lahy & Suzanne Pacaud",
        apport: "Pionniers de la psychotechnique critique (optimum vs maximum) et bascule du labo au terrain réel (téléphonistes SNCF).",
      },
      {
        nom: "Jacques Leplat & Alain Wisner",
        apport: "Ergonomie francophone : couple prescrit/réel, modèle des 5 carrés et double régulation.",
      },
      {
        nom: "Louis Le Guillant",
        apport: "Fondateur de la psychopathologie du travail (condition sociale, névrose des téléphonistes, bonnes à tout faire).",
      },
      {
        nom: "Elton Mayo, Kurt Lewin & Frederick Herzberg",
        apport: "Facteur humain (effet Hawthorne), dynamique de groupe (décristallisation) et modèle bi-factoriel (hygiène vs moteurs).",
      },
    ],
    conceptsCles: [
      {
        terme: "Écart Prescrit / Réel",
        definitionCourte: "Distinction fondatrice entre la consigne formelle et l'activité vivante déployée face aux imprévus.",
      },
      {
        terme: "Réel de l'activité",
        definitionCourte: "Chez Clot : ce qui est réalisé + les possibles non réalisés (activité empêchée, contrariée).",
      },
      {
        terme: "Genre professionnel",
        definitionCourte: "Mémoire impersonnelle et collective d'un milieu de métier (règles tacites, gestes partagés).",
      },
      {
        terme: "Modèle des 5 carrés (Leplat)",
        definitionCourte: "Conditions externes + internes → Activité → Effets sur la production + Effets sur l'opérateur (double régulation).",
      },
      {
        terme: "Fonctions latentes (Jahoda)",
        definitionCourte: "Structuration du temps, liens sociaux hors famille, statut/identité, activité régulière et but collectif.",
      },
    ],
    piegeExamen:
      "Ne jamais réduire la motivation à un trait de personnalité ou au salaire (Herzberg : le salaire est un facteur d'hygiène), et ne jamais confondre l'activité réalisée (observable) avec le réel de l'activité (qui inclut l'activité empêchée).",
  },
  {
    id: "pst106-s1",
    unitId: "pst106",
    seanceId: "pst106-s1",
    coursNum: 1,
    badge: "PST106 · Cours 1 (15 oct.)",
    titre: "Cadre de la Discipline, Histoire & Conceptions du Travail",
    filConducteur:
      "Du « tripalium » antique à la clinique de l'activité : pourquoi le travail est passé d'une servitude biologique à un opérateur central de santé mentale et de construction identitaire.",
    ceQuIlFautSavoir: [
      "Le mot travail (du latin tripalium) porte une ambivalence historique : à la fois contrainte douloureuse / activité forcée (Wallon) et lieu d'accomplissement et d'émancipation (Dejours, Clot).",
      "Hannah Arendt (1958) distingue trois registres de la Vita Activa : le Travail (Labor, survie biologique cyclique), l'Œuvre (Work, fabrication d'un monde durable d'objets) et l'Action (Action, parole politique entre pairs).",
      "L'étude des chômeurs de Marienthal (Marie Jahoda, 1937) démontre que le travail remplit 5 fonctions psychologiques latentes indispensables à l'équilibre psychique au-delà du seul salaire.",
      "La psychologie du travail francophone se scinde entre une approche gestionnaire/adaptative (sélection, adéquation homme-poste) et une clinique du travail centrée sur la subjectivité et la transformation des situations.",
    ],
    ceQuIlFautRetenir: [
      "Tripartition d'Arendt : Animal laborans (Travail/survie) ≠ Homo faber (Œuvre/durabilité) ≠ Citoyen (Action/espace public).",
      "Les 5 fonctions latentes de Jahoda (1937) : 1) Structure temporelle, 2) Contacts sociaux élargis, 3) Buts collectifs, 4) Statut et identité, 5) Activité régulière.",
      "Les 4 dimensions culturelles de Hofstede (1980) : Distance hiérarchique, Individualisme/Collectivisme, Contrôle de l'incertitude, Masculinité/Féminité.",
      "Les 3 critères constants du travail selon Lévy-Leboyer : mobilisation d'un effort, orientation vers un but, inscription dans un système de contraintes.",
    ],
    auteursCles: [
      {
        nom: "Hannah Arendt (1958)",
        apport: "Condition de l'homme moderne : distinction Travail (Labor), Œuvre (Work) et Action.",
      },
      {
        nom: "Marie Jahoda (1937)",
        apport: "Enquête de Marienthal : découverte des fonctions manifeste (revenu) et latentes du travail.",
      },
      {
        nom: "Henri Wallon",
        apport: "Le travail comme « activité forcée » étrangère aux besoins immédiats.",
      },
      {
        nom: "Geert Hofstede (1980)",
        apport: "Enquête IBM : les 4 dimensions culturelles nationales du rapport au travail.",
      },
      {
        nom: "Yves Clot & Christophe Dejours",
        apport: "Les deux piliers de la clinique du travail au Cnam (Clinique de l'activité vs Psychodynamique).",
      },
    ],
    conceptsCles: [
      {
        terme: "Tripalium",
        definitionCourte: "Étymologie latine (instrument à trois pieux) illustrant le pôle de souffrance et de contrainte.",
      },
      {
        terme: "Fonctions latentes",
        definitionCourte: "Bénéfices psychosociaux invisibles du travail (temps, lien, statut) révélés par leur perte au chômage.",
      },
      {
        terme: "Contrôle de l'incertitude",
        definitionCourte: "Dimension de Hofstede mesurant le besoin de règles formelles et de sécurité statutaire (élevé en France).",
      },
      {
        terme: "Pouvoir d'agir",
        definitionCourte: "Rayon d'action effectif du sujet et du collectif sur leur milieu professionnel et sur eux-mêmes.",
      },
    ],
    piegeExamen:
      "Ne pas confondre Travail et Œuvre chez Hannah Arendt : le Travail (Labor) est consommé immédiatement pour la survie biologique, tandis que l'Œuvre (Work) produit un monde d'objets durables.",
  },
  {
    id: "pst106-s2",
    unitId: "pst106",
    seanceId: "pst106-s2",
    coursNum: 2,
    badge: "PST106 · Cours 2 (28 oct.)",
    titre: "De la Mécanisation Industrielle à l'Analyse Ergonomique de Terrain",
    filConducteur:
      "Comment la critique scientifique du taylorisme par Jean-Marie Lahy et Suzanne Pacaud a fait passer la psychologie du laboratoire psychotechnique à l'étude clinique du terrain réel.",
    ceQuIlFautSavoir: [
      "L'École Classique (Taylor, Ford, Fayol, Weber) repose sur une rationalisation externe confisquant le savoir ouvrier : double division (verticale et horizontale) chez Taylor, convoyeur mécanique chez Ford, administration POC3 chez Fayol.",
      "Le néotaylorisme contemporain déplace la prescription du corps vers la psyché : scripts langagiers dans les services, injonction paradoxale du « sourire sincère prescrit », flux tendu toyotiste et prescription par le client.",
      "Jean-Marie Lahy (Cnam) réfute Taylor : l'ouvrier n'est pas un bœuf passif ; il cherche à automatiser ses gestes de l'intérieur pour libérer une « disponibilité psychologique » (penser, anticiper, rêver).",
      "Suzanne Pacaud (1953, téléphonistes SNCF) et Henri Piéron (1928, INOP au Cnam) font franchir le cap de l'orientation et de l'ergonomie : distinction aptitude vs capacité, docimologie et mise au jour des 14 difficultés invisibles du terrain.",
    ],
    ceQuIlFautRetenir: [
      "Citation clé d'Yves Clot : « Taylor achetait la force de travail physique ; aujourd'hui, on achète l'engagement et la subjectivité. »",
      "Opposition doctrinale : Taylor vise le Maximum (épuisement, rationalisation externe) ≠ Lahy vise l'Optimum psychophysiologique (santé, automatisation interne libératrice).",
      "Rupture méthodologique de Pacaud (1953) : « Pour comprendre le métier, il faut l'apprendre et le faire sur le terrain » (passage de la psychotechnique à l'ergonomie).",
      "Distinction de Piéron (1928 / Huteau 2014) : Aptitude (potentialité innée) ≠ Capacité (rendement effectif après apprentissage), et docimologie réfutant l'arbitraire des examens scolaires.",
    ],
    auteursCles: [
      {
        nom: "Frederick W. Taylor & Henry Ford",
        apport: "OST (One Best Way, division verticale/horizontale, chronométrage) et travail à la chaîne convoyée.",
      },
      {
        nom: "Henri Fayol & Max Weber",
        apport: "Administration industrielle (POC3 : Planifier, Organiser, Commander, Coordonner, Contrôler) et bureaucratie rationnelle-légale.",
      },
      {
        nom: "Jean-Marie Lahy (1872-1943)",
        apport: "Critique scientifique du taylorisme, recherche de l'optimum et concept de disponibilité psychologique.",
      },
      {
        nom: "Suzanne Pacaud (1953)",
        apport: "Étude des téléphonistes SNCF : mise au jour des 14 difficultés invisibles et naissance de l'analyse du travail sur le terrain.",
      },
      {
        nom: "Henri Piéron (1881-1964)",
        apport: "Fondateur de l'INOP au Cnam (1928), distinction aptitude vs capacité, docimologie et sélection scientifique.",
      },
      {
        nom: "Frank & Lillian Gilbreth",
        apport: "Étude des micro-mouvements (therbligs) et aménagement ergonomique du poste des maçons (18 gestes réduits à 4,5).",
      },
    ],
    conceptsCles: [
      {
        terme: "Division verticale / horizontale",
        definitionCourte: "Séparation concepteurs/exécutants (verticale) et parcellisation des tâches en gestes élémentaires (horizontale).",
      },
      {
        terme: "Automatisation interne (Lahy)",
        definitionCourte: "Appropriation rythmique du geste par l'ouvrier qui libère son esprit, opposée à la cadence imposée de l'extérieur.",
      },
      {
        terme: "Aptitude vs Capacité (Piéron)",
        definitionCourte: "Aptitude = disposition potentielle mesurable par tests ; Capacité = savoir-faire réel développé par l'exercice.",
      },
      {
        terme: "Docimologie (Piéron)",
        definitionCourte: "Science critique de l'évaluation démontrant les biais et la non-concordance des examinateurs traditionnels.",
      },
      {
        terme: "Sincérité prescrite",
        definitionCourte: "Injonction paradoxale du néotaylorisme des services exigeant de ressentir réellement l'émotion imposée par le script.",
      },
    ],
    piegeExamen:
      "Erreur fréquente aux 25 questions sur Taylor : croire que les patrons ont immédiatement adhéré à l'OST (ils étaient réticents à cause du coût du bureau des méthodes) ou que le chronométrage était la seule technique d'analyse des temps (tables MTM, chronophotographie).",
  },
  {
    id: "pst106-s3",
    unitId: "pst106",
    seanceId: "pst106-s3",
    coursNum: 3,
    badge: "PST106 · Cours 3 (30 oct.)",
    titre: "Du Facteur Humain à l'Analyse de l'Activité et la Psychopathologie",
    filConducteur:
      "De la découverte du groupe informel (Mayo, Lewin, Harwood) à l'ergonomie francophone du travail réel (Wisner, Faverge, Leplat) et à la psychopathologie sociale du travail (Le Guillant, Clot 2004).",
    ceQuIlFautSavoir: [
      "L'École des Relations Humaines (Elton Mayo à Hawthorne, 1927-1932) découvre que la productivité dépend moins de l'éclairage ou des pauses que de la considération accordée aux salariés et des normes du groupe informel.",
      "L'Étude de cas Harwood (Coch & French 1948 / Lewin) prouve que la résistance au changement est une force homéostatique de groupe : la participation totale directe fait bondir la productivité de 14% sans départ, tandis que la décision imposée génère 17% de démissions.",
      "Maslow (1971) bouleverse la vision managériale : il théorise 3 niveaux de plaintes (bas niveau, niveau supérieur, métaplaintes de perfection éthique et esthétique). Une organisation qui exprime des métaplaintes est en excellente santé démocratique.",
      "L'ergonomie de langue française (Wisner, Faverge, Leplat) place au centre le paradoxe entre Travail Prescrit et Travail Réel (modèle des 5 carrés et 4 composantes de Faverge), tandis qu'Yves Clot (2004) dénonce 'l'activité ravalée' sous l'intensification moderne.",
    ],
    ceQuIlFautRetenir: [
      "Avertissement de Mme Lagabrielle : « On ne motive pas les gens ! L'organisation crée des conditions favorables et l'individu se motive. »",
      "Expérience de Kurt Lewin et Harwood (Coch & French 1948) : Le changement participatif direct brise la résistance collective en 'dégelant' les normes du groupe (dégel → mouvement → regel).",
      "Schéma des 5 carrés de Jacques Leplat (1977) : Conditions externes + Conditions internes → Activité → Effets système + Effets opérateur (double régulation).",
      "Filiation Cnam en 1990 : succession de Wisner et Goguelin ouvrant sur la scission Psychodynamique (Dejours) vs Clinique de l'activité (Clot), prolongée en 2018 par Bobillier-Chaumon (clinique des usages).",
    ],
    auteursCles: [
      {
        nom: "Elton Mayo (1927-1932)",
        apport: "Enquête Hawthorne (Western Electric) : effet Hawthorne, besoin d'affiliation et poids de l'organisation informelle.",
      },
      {
        nom: "Lester Coch & John French (1948)",
        apport: "Étude de cas Harwood sous Lewin : preuve expérimentale de la supériorité de la participation directe face au changement.",
      },
      {
        nom: "Abraham Maslow (1971 / Corinne Prost)",
        apport: "Théorie des plaintes et métaplaintes (The Farther Reaches of Human Nature) : les plaintes s'élèvent avec la maturité de l'organisation.",
      },
      {
        nom: "Frederick Herzberg & Douglas McGregor",
        apport: "Théorie bi-factorielle (hygiène vs moteurs) et opposition Théorie X (contrôle/sanction) vs Théorie Y (autonomie).",
      },
      {
        nom: "Kurt Lewin",
        apport: "Dynamique des groupes, champ de forces, leadership démocratique et conduite participative du changement.",
      },
      {
        nom: "Alain Wisner, J.-M. Faverge & Jacques Leplat",
        apport: "Couple prescrit/réel, 4 types d'activités (Faverge 1955), modèle cognitif des 5 carrés (Leplat) et concept du 'travailler' (Sznelwar 2006).",
      },
      {
        nom: "Louis Le Guillant & Yves Clot (2004)",
        apport: "Le drame humain du travail (téléphonistes, cheminots) et concept d'activité ravalée face à l'intensification managériale.",
      },
    ],
    conceptsCles: [
      {
        terme: "Effet Hawthorne",
        definitionCourte: "Augmentation de l'engagement des sujets liée au sentiment d'être écoutés, considérés et associés à une expérimentation.",
      },
      {
        terme: "Métaplaintes (Maslow)",
        definitionCourte: "Revendications portant sur la beauté, la vérité, la justice et la qualité du travail, exprimées quand les besoins primaires sont satisfaits.",
      },
      {
        terme: "Double régulation (Leplat)",
        definitionCourte: "En cas de dérive ou fatigue, l'opérateur modifie soit son mode opératoire (interne), soit les exigences de la tâche (externe).",
      },
      {
        terme: "Activité ravalée (Clot 2004)",
        definitionCourte: "Activité contrainte de s'exécuter au rabais sous des objectifs contradictoires de lean management, sans délibération sur le travail bien fait.",
      },
      {
        terme: "4 types d'activités (Faverge)",
        definitionCourte: "Activité gestuelle, prise d'information, régulation des aléas, et communication collective.",
      },
    ],
    piegeExamen:
      "Erreurs d'examen : 1) Croire qu'une entreprise sans plainte est bien managée (Maslow démontre que le silence est le signe de la terreur ou de la résignation) ; 2) Réduire la résistance au changement chez Harwood à un refus individuel d'ouvrières rétrogrades, alors qu'il s'agit d'une force de défense collective du groupe face à l'imposition hiérarchique.",
  },

    {
    id: "pst106-s4",
    unitId: "pst106",
    seanceId: "pst106-s4",
    coursNum: 4,
    badge: "PST106 · Cours 4 (4 nov.)",
    titre: "L'Activité, le Collectif de Travail, les Règles de Métier, le Genre et le Style",
    filConducteur:
      "Du réel de l'activité au collectif de travail : pourquoi les règles de métier débattues et la confiance (Damien Cru, Yves Clot) sont les opérateurs psychologiques indispensables à la santé face aux défaillances du prescrit.",
    ceQuIlFautSavoir: [
      "Yves Clot (1999) élargit le travail réel au 'réel de l'activité' : ce qui se fait, mais aussi tout ce qui ne se fait pas, l'activité empêchée, contrariée et suspendue (les drames du bord du travail, les résidus), foyer majeur de la souffrance éthique. 'L'homme est plein à chaque minute de possibilités non réalisées' (Vygotski).",
      "Définition cardinale du Cnam : 'TRAVAILLER = pouvoir arbitrer entre les prescriptions souvent contradictoires de l'activité et les ressources mobilisables pour agir' (slide 9). Travailler est une épreuve subjective exigeant une mobilisation psychique pour affirmer sa compétence et sa dignité.",
      "L'architecture triadique des ressources (Miossec & Clot, 2015) : 1) Impersonnelles (prescriptions officielles) ; 2) Transpersonnelles / génériques (genre de métier, règles vivantes non formalisées, 'stock générique') ; 3) Personnelles (style et subjectivité). Le collectif protège contre l'isolement du face-à-face avec l'organisation.",
      "La catachrèse ergonomique (Pierre Rabardel, 1995 ; slide 11) : Attribution de fonctions nouvelles et détournement inventif d'un outil (ex: conducteurs de train détournant la vitesse automatique pour 'fixer l'esprit'). Elle remplit 3 fonctions : pouvoir d'agir individuel, coopération collective et survie organisationnelle.",
      "Rupture doctrinale : le Travail Collectif (formel, prescrit, décrétable) ne doit jamais être confondu avec le Collectif de Travail (clinique vivante, non décrétable, fondé sur l'histoire commune et les règles de métier débattues de Damien Cru).",
    ],
    ceQuIlFautRetenir: [
      "Formule d'Yves Clot citée par Jessica Roussan : « Le métier est dans le sujet et le collectif est dans l'individu tout autant que l'inverse. » Le collectif s'intériorise en dialogue intérieur, 'clavier collectif' et 'diapason' (Vygotski : l'individuel est la forme supérieure du social).",
      "Jean-Pierre Darré (1994) cité par Miossec & Clot : Les buts génériques évitent à chacun d'« errer tout seul face à l'étendue des bêtises possibles ». Ce n'est pas au travailleur isolé de trancher dans son for intérieur ce qui est bien, mal, juste ou réalisable.",
      "La 'Dispute professionnelle' (Clot & Miossec, 2015) : La qualité du travail est par nature définitivement discutable. Le conflit sur la qualité (vs querelles de personnes) est l'opérateur de santé qui forge le 'sentiment de vivre la même histoire'. Il permet d'interpeller la hiérarchie dans une 'coopération conflictuelle'.",
      "Élaboration réflexive de l'expérience (Vygotski, 2004 ; slide 16) : « Avoir connaissance de ses expériences vécues n'est rien d'autre que de les avoir à sa disposition à titre d'objet pour faire d'autres expériences ». Travail de subjectivisation indispensable pour se déprendre de l'amputation du pouvoir d'agir.",
      "Enquête hospitalière de Jessica Roussan : La suppression managériale des temps de chevauchement lors des transmissions soignantes détruit le collectif de travail et génère des erreurs médicales et de l'épuisement.",
    ],
    auteursCles: [
      {
        nom: "Yves Clot (1999 / 2008)",
        apport: "Clinique de l'activité, concept de réel de l'activité (activité empêchée), distinction genre professionnel vs style personnel.",
      },
      {
        nom: "Yvon Miossec & Yves Clot (2015)",
        apport: "Le collectif comme fragilité et ressource : ressources impersonnelles, génériques et personnelles, dispute professionnelle et coopération conflictuelle.",
      },
      {
        nom: "Damien Cru (1988 / 2014)",
        apport: "Les 3 conditions du collectif de travail (règles de métier, reconnaissance des compétences, confiance mutuelle).",
      },
      {
        nom: "Pierre Rabardel (1995)",
        apport: "Approche instrumentale et concept de catachrèse ergonomique (détournement salvateur des artefacts, re-création de l'outil technique).",
      },
      {
        nom: "Lev Vygotski (2004)",
        apport: "Conception historico-culturelle : l'expérience comme objet réflexif pour faire d'autres expériences et l'individuel comme forme supérieure du social.",
      },
      {
        nom: "Jessica Roussan (2026)",
        apport: "Clinique de l'intervention en santé au travail, cas ferroviaire de catachrèse pour fixer l'esprit et analyse des transmissions soignantes.",
      },
      {
        nom: "Jean-Pierre Darré (1994)",
        apport: "Théorisation du rôle protecteur des normes de métier pour éviter d'« errer seul face à l'étendue des bêtises possibles ».",
      },
    ],
    conceptsCles: [
      {
        terme: "Réel de l'activité (Clot)",
        definitionCourte: "Ce qui se fait, mais aussi le non-réalisé : l'activité empêchée, contrariée, suspendue et les drames du bord du travail.",
      },
      {
        terme: "Ressources génériques (Miossec & Clot)",
        definitionCourte: "Règles vivantes non écrites (stock générique) s'interposant en buts protecteurs entre l'organisation et le sujet.",
      },
      {
        terme: "Collectif de travail (Cru)",
        definitionCourte: "Entité psychosociale vivante non décrétable, unie par des règles de métier débattues, la reconnaissance et la confiance.",
      },
      {
        terme: "Catachrèse ergonomique (Rabardel)",
        definitionCourte: "Détournement d'usage inventif d'un outil par l'opérateur pour rendre le travail possible face aux défaillances de la prescription.",
      },
      {
        terme: "Dispute professionnelle (Clot & Miossec)",
        definitionCourte: "Controverse réglée entre pairs sur la qualité du travail bien fait, forgeant le sentiment de vivre la même histoire.",
      },
      {
        terme: "Coopération conflictuelle (Miossec & Clot)",
        definitionCourte: "Interpellation collective de la ligne hiérarchique pour faire descendre l'organisation au niveau du travail réel.",
      },
      {
        terme: "Élaboration de l'expérience (Vygotski / Clot)",
        definitionCourte: "Démarche réflexive transformant le vécu des dilemmes en objet de pensée pour surmonter l'amputation du pouvoir d'agir.",
      },
      {
        terme: "Genre et Style professionnels (Clot)",
        definitionCourte: "Le genre est la mémoire collective (instrument de l'action) ; le style est son appropriation singulière émancipatrice.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires au Cnam : 1) Confondre Travail Collectif (prescrit, décrétable) et Collectif de Travail (clinique non décrétable) ; 2) Traiter la catachrèse ergonomique comme une faute ou négligence alors qu'elle est une régulation vitale ; 3) Omettre l'une des 3 conditions de Damien Cru (règles de métier, reconnaissance, confiance) ; 4) Croire qu'un collectif sain est sans conflit alors que la dispute professionnelle sur le travail bien fait est la seule garantie de santé (Miossec & Clot) ; 5) Psychologiser la souffrance par du développement personnel individuel qui aggrave le face-à-face solitaire avec l'organisation.",
  },
  {
    id: "pst106-s5",
    unitId: "pst106",
    seanceId: "pst106-s5",
    coursNum: 5,
    badge: "PST106 · Cours 5 (5 nov.)",
    titre: "Les Fondements Théoriques de la Clinique de l'Activité : De l'École Russe à Canguilhem",
    filConducteur:
      "Comment Yves Clot fonde la clinique de l'activité en important les théories historico-culturelles russes (Vygotski, Léontiev, Engeström), le dialogisme de Bakhtine et la philosophie normative de Canguilhem pour substituer la quête vitale du « bien-faire » aux illusions managériales du « bien-être ».",
    ceQuIlFautSavoir: [
      "Filiation russe historico-culturelle (Vygotski, Léontiev, Luria) : Rupture avec le béhaviorisme de Pavlov. Le développement humain est social et médiatisé par la culture et le langage. Transposition au travail de la ZPD (Zone Proximale de Développement) : ce que le travailleur fait aujourd'hui en coopération, il le fera seul demain ; le collectif démultiplie le pouvoir d'agir.",
      "Théorie de l'activité de Léontiev & Système d'Engeström : Léontiev articule l'activité sur deux plans (matériel et idéal) et trois niveaux : Activité (motif global), Action (but conscient) et Opération (conditions concrètes). Yrjö Engeström élargit le modèle en un système social intégrant les Règles, la Communauté et la Division du travail (ex. du pansement infirmier analysé par Lagabrielle).",
      "L'apport du dialogisme (Mikhaïl Bakhtine & Josiane Boutet) : Bakhtine démontre la polyphonie et le dialogisme : tout geste ou discours est habité par les voix antérieures et orienté vers autrui. Josiane Boutet montre que le travail est une 'formation langagière lacunaire' qui manque de mots ordinaires de l'intime pour exprimer la douleur corporelle et le réel de l'activité.",
      "La santé comme normativité (Georges Canguilhem & François Tosquelles) : Canguilhem (Le normal et le pathologique) redéfinit la santé non comme une moyenne statistique ou l'absence de maladie, mais comme la capacité dynamique à instituer de nouvelles normes de vie et à agir sur son milieu. Tosquelles (psychothérapie institutionnelle) pose la centralité du travail pour soigner l'esprit : 'Pour soigner les malades, il faut d'abord soigner l'institution'.",
    ],
    ceQuIlFautRetenir: [
      "Formule d'Yves Clot citée par Pr. Lagabrielle : « Le réalisé n'a pas le monopole du réel. » Le réel englobe tout ce qui ne se fait pas, ce qu'on cherche à faire sans y parvenir (le drame des échecs), ce qu'on aurait voulu faire, et ce qu'on fait pour ne pas faire ce qui est à faire.",
      "Basculement doctrinal majeur : « Du bien-être au bien-faire ». La souffrance au travail ne naît pas d'une fragilité personnelle mais d'une rupture du cycle de l'activité : quand l'organisation empêche de réaliser un travail soigné selon les règles de l'art, l'activité se retourne contre le sujet.",
      "Formule d'or de Clot sur les conflits : « Si les conflits de travail ne sont pas parlés, discutés et disputés sur les critères du travail bien fait, alors ces conflits vont inévitablement se transformer en conflits de personnes. »",
      "Citation finale de cours : « Pas d'activité de travail sans apport personnel et singularité ; pas de bon et de beau travail sans se reconnaître dans des règles de métier et sans critères de qualité élaborés collectivement avec d'autres gens de métier. »",
    ],
    auteursCles: [
      {
        nom: "Yves Clot",
        apport: "Fondateur de la clinique de l'activité, concept de réel de l'activité, passage du bien-être au bien-faire et dispute professionnelle.",
      },
      {
        nom: "Lev Vygotski (1934)",
        apport: "Psychologie historico-culturelle, socio-constructivisme, Zone Proximale de Développement (ZPD) et médiation sémiotique.",
      },
      {
        nom: "Alexeï Léontiev (1975)",
        apport: "Théorie de l'activité à deux plans (matériel/idéal) et trois niveaux emboîtés (Activité-Motif, Action-But, Opération-Conditions).",
      },
      {
        nom: "Yrjö Engeström (1987)",
        apport: "Modèle systémique de l'activité étendue reliant Sujet, Outil, Objet, Règles, Communauté et Division du travail.",
      },
      {
        nom: "Mikhaïl Bakhtine (1977)",
        apport: "Polyphonie et dialogisme : la parole comme maillon d'une chaîne ininterrompue d'actes de parole et recherche collective de vérité.",
      },
      {
        nom: "Josiane Boutet (2008)",
        apport: "Linguistique du travail : le travail comme 'formation langagière lacunaire' manquant de mots ordinaires de l'intime.",
      },
      {
        nom: "Georges Canguilhem (1966)",
        apport: "Le normal et le pathologique : la santé comme normativité, capacité de poser de nouvelles normes et pouvoir d'agir sur son milieu.",
      },
      {
        nom: "François Tosquelles",
        apport: "Psychothérapie institutionnelle : centralité de l'activité de travail pour le soin et nécessité de soigner l'institution.",
      },
    ],
    conceptsCles: [
      {
        terme: "Le réalisé n'a pas le monopole du réel (Clot)",
        definitionCourte: "Ce qui s'observe n'est qu'une part infime du réel, qui comprend l'empêché, le contrarié, le suspendu et le drame des échecs.",
      },
      {
        terme: "Les 3 niveaux de l'activité (Léontiev)",
        definitionCourte: "Architecture hiérarchique emboîtée : Activité (motif global), Action (but conscient) et Opération (conditions matérielles d'exécution).",
      },
      {
        terme: "Système d'activité étendu (Engeström)",
        definitionCourte: "Modèle reliant Sujet, Artefacts et Objet aux dimensions collectives : Règles, Communauté et Division du travail.",
      },
      {
        terme: "Santé comme Normativité (Canguilhem)",
        definitionCourte: "Capacité dynamique à instituer de nouvelles normes face aux épreuves et à agir sur son milieu (se sentir plus que normal).",
      },
      {
        terme: "Du bien-être au bien-faire (Lagabrielle)",
        definitionCourte: "Principe selon lequel la santé découle du pouvoir de réaliser un travail soigné et conforme aux règles de l'art.",
      },
      {
        terme: "Formation langagière lacunaire (Boutet)",
        definitionCourte: "Carence de mots ordinaires dans la langue pour exprimer l'intime, la complexité et la souffrance corporelle du travail réel.",
      },
      {
        terme: "Dispute professionnelle (Clot)",
        definitionCourte: "Controverse réglée entre pairs sur les critères du travail bien fait, évitant que les conflits de travail ne dégénèrent en conflits de personnes.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires au Cnam : 1) Réduire l'activité au comportement observable ou à l'action réalisée en oubliant tout le volume invisible du réel (l'empêché, les échecs, ce qu'on fait pour ne pas faire) ; 2) Confondre la santé canguilhémienne (normativité active) avec une norme statistique de laboratoire ou une absence de maladie ; 3) Psychologiser la souffrance par des démarches de 'bien-être' individuel (coaching, relaxation) au lieu de soigner le 'bien-faire' (levée des empêchements du travail) ; 4) Traiter les conflits d'équipe comme des querelles relationnelles privées alors qu'ils sont le symptôme direct de conflits de métier non débattus.",
  },
  {
    id: "pst106-s6",
    unitId: "pst106",
    seanceId: "pst106-s6",
    coursNum: 6,
    badge: "PST106 · Cours 6 (12 nov.)",
    titre: "Clinique du Collectif, Catachrèse & Dérives de l'Individualisation",
    filConducteur:
      "Le collectif de travail n'est pas une équipe décrétée mais une instance vivante de délibération qui sédimente et renouvelle le genre professionnel par des catachrèses et la dispute de métier face aux impasses du prescrit.",
    ceQuIlFautSavoir: [
      "La Catachrèse (Rabardel / Clot) : Détournement créatif d'un instrument ou d'un dispositif hors de ses fonctions prescrites pour répondre aux impasses du travail réel (ex. cas de l'assistante maternelle et du financement AGEFIPH sans médecin du travail).",
      "Collectif de crise vs Collectif pérenne : Gérer l'urgence en 'one-shot' (soignants, crèche en sous-effectif) ne suffit pas à créer un collectif viable ; cela repose sur l'héroïsme individuel et mène à l'épuisement sans organisation protectrice.",
      "Genre vs Collectif de travail : Le collectif est l'instance vivante d'arbitrage et de confiance ; le genre est la mémoire historique impersonnelle des règles de métier qui s'épaissit ou s'étiole selon la qualité du dialogue (Caroly & Clot, 2004).",
      "Critique du coaching individualisant : L'injonction néolibérale ('soyez auteur de votre vie') reporte la responsabilité sur le salarié face à des pathologies systémiques (mise en concurrence, objectifs intenables comme chez Carrefour).",
    ],
    ceQuIlFautRetenir: [
      "Facteurs de renouvellement du genre (Caroly & Clot) : Tolérance managériale (laisser une marge de manœuvre informelle sans formalisation étouffante) vs Rétention des astuces 'sous le manteau' qui bloque l'intégration des nouveaux.",
      "Solidarité compassionnelle vs Coopération de métier : La compassion ('je compatis avec toi') est impuissante ; la santé exige une coopération sur le geste technique et une dispute réglée sur les critères du travail bien fait.",
      "L'incorporation du genre est un long cheminement : Pour un nouvel arrivant, le genre ne se décrète pas par protocole ; il s'incorpore au contact des anciens dans un climat de sécurité psychologique.",
      "Méthodologie clinique : Refuser le simple groupe de parole cathartique ; déployer des méthodes d'accès au 'côté obscur de l'activité' (instruction au sosie, auto-confrontation croisée) et mobiliser des indicateurs RH objectifs (turnover, absentéisme).",
    ],
    auteursCles: [
      {
        nom: "Mme Jessica Roussan",
        apport: "Pédagogie de l'atelier clinique au Cnam : problématisation du cas réel, critique du coaching individualisant et analyse des espaces d'APP.",
      },
      {
        nom: "Florentina Caroly & Yves Clot (2004)",
        apport: "Étude comparative des guichets de La Poste : tolérance managériale et transmission du genre (province) vs travail sous le manteau (banlieue).",
      },
      {
        nom: "Pierre Rabardel (1995)",
        apport: "Théorie des instruments et concept de catachrèse : émancipation opératoire du sujet face aux artefacts techniques prescrits.",
      },
      {
        nom: "Damien Cru",
        apport: "Les 3 conditions du collectif de travail : règles de métier partagées, reconnaissance mutuelle et confiance.",
      },
    ],
    conceptsCles: [
      {
        terme: "Catachrèse (Rabardel / Clot)",
        definitionCourte: "Usage détourné et créatif d'un instrument pour répondre aux exigences imprévues de l'activité réelle.",
      },
      {
        terme: "Tolérance managériale (Caroly)",
        definitionCourte: "Marge d'autonomie accordée par la hiérarchie qui permet aux équipes de réguler l'informel sans blocage ni formalisation étouffante.",
      },
      {
        terme: "Collectif de crise éphémère",
        definitionCourte: "Régulation ponctuelle dans l'urgence reposant sur le sacrifice des personnes sans organisation pérenne.",
      },
      {
        terme: "Dérive du coaching d'entreprise",
        definitionCourte: "Psychologisation et culpabilisation de l'individu sommé de s'adapter à une organisation défaillante.",
      },
      {
        terme: "Espaces d'APP (Analyse des Pratiques)",
        definitionCourte: "Lieux formalisés indispensables où le collectif délibère sur le réel de l'activité plutôt que sur le prescrit.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires au Cnam : 1) Croire qu'une équipe qui réussit à gérer une urgence en sous-effectif prouve l'existence d'un collectif solide (c'est un collectif pompier qui s'épuise) ; 2) Confondre la solidarité compassionnelle avec un collectif de travail clinique (qui exige coopération technique et dispute sur le travail bien fait) ; 3) Proposer du coaching ou de la gestion du stress face à un problème organisationnel de mise en concurrence (Carrefour) ; 4) Traiter la catachrèse comme une faute ou une négligence professionnelle.",
  },
  {
    id: "pst106-s7",
    unitId: "pst106",
    seanceId: "pst106-s7",
    coursNum: 7,
    badge: "PST106 · Cours 7 (18/11/2026 · M. Wuilleumier)",
    titre: "Architecture du Métier (4 Dimensions), Méthodologie & Autoconfrontation Croisée",
    filConducteur:
      "Le métier vivant repose sur une boucle infinie de 4 dimensions (personnelle, interpersonnelle, impersonnelle, transpersonnelle) dont le clinicien réactive le dialogue par une méthodologie historico-développementale (Vygotski, Clot) et des méthodes indirectes comme l'autoconfrontation croisée en 3 phases centrée sur le « comment » plutôt que sur le « pourquoi ».",
    ceQuIlFautSavoir: [
      "Socle récapitulatif & Double vie du style (Yves Clot, Travail et pouvoir d'agir) : « le réalisé n'a plus le monopole du réel » (bonne fatigue vs mauvaise fatigue des activités ravalées) ; travailler c'est arbitrer en dilemmes ; la catachrèse (talon de chaussure, cas médico-social bloqué par un management directif) et le cas du bobineur montrent la double vie du style — recréer le genre et se recréer soi-même.",
      "Les 4 dimensions du métier (schéma en boucle de Prisca Lutumba) : Personnelle (investissement singulier nourrissant le style en situation), Interpersonnelle (échanges quotidiens entre pairs de même métier incluant le subdestinataire de Bakhtine), Impersonnelle (prescriptions établies par la direction instituante — vitale mais nécrogène en cas d'imaginaire gestionnaire hors-sol) et Transpersonnelle (mémoire collective du genre).",
      "Controverse professionnelle & Querelles de personnes : « l'inflation des querelles de personnes se substitue à la déflation des disputes professionnelles » ; l'objet-lien / furet dialogique permet de chahuter le costume trop étroit du genre (limites des ateliers de co-développement, orientés solution rapide sans temps long ni posture naïve).",
      "Méthodologie historico-développementale & Autoconfrontation croisée en 3 phases : distincte des méthodes/outils, la méthodologie vise à « transformer pour comprendre » (Vygotski : « l'homme est plein à chaque minute de possibilités non réalisées ») via 3 phases — Phase 1 (volontariat, sécurité, observation en posture naïve dénaturalisant les automatismes), Phase 2 (film bref 3-4 min, autoconfrontation simple, autoconfrontation croisée sur le comment des 2 vidéos — cas clinique EHPAD du rasage de la main gauche) et Phase 3 (déplacement vers l'équipe et le COPIL).",
    ],
    ceQuIlFautRetenir: [
      "Formule d'or sur les conflits au travail (Yves Clot) : « L'inflation des querelles de personnes se substitue à la déflation des disputes professionnelles. »",
      "Règle méthodologique absolue en autoconfrontation : proscrire le « pourquoi » (qui appelle les discours convenus du « on ») et tenir bon sur la description du « comment » (séquences de ~10 secondes) jusqu'à ce que la vérité établie soit prise en défaut (cas EHPAD : « je fais tout de la main droite » vs rasage habile de la main gauche).",
      "Méthode vs Méthodologie : l'autoconfrontation croisée et l'instruction au sosie sont des méthodes (outils) au service d'une méthodologie historico-développementale (« c'est en mouvement qu'un métier montre ce qu'il est »).",
      "Activité Distante (vendredi 20 nov.) : comparer 4 textes (priorité à Clot & Simonet, 2015, « Pouvoirs d'agir et marges de manœuvre », Le travail humain, et Pierre Rabardel) autour de la problématique : « Quand des concepts homonymes (\"pouvoir d'agir\") se rencontrent dans l'espace social, que deviennent les notions qui en découlent ? ».",
    ],
    auteursCles: [
      {
        nom: "Yves Clot (2008 / 2017)",
        apport: "Travail et pouvoir d'agir : double vie du style (bobineur), 4 dimensions du métier (nécrose vs direction instituante), objet-lien / furet dialogique et autoconfrontation croisée en 3 phases.",
      },
      {
        nom: "Lev Vygotski & Mikhaïl Bakhtine",
        apport: "« L'homme est plein à chaque minute de possibilités non réalisées », ZPD, dialogue intérieur (appelé subdestinataire en séance) et surdestinataire (tiers / règles du métier).",
      },
      {
        nom: "Georges Canguilhem & Prisca Lutumba",
        apport: "Santé normative (créer entre les choses des rapports qui ne leur viendraient pas sans moi) et formalisation en boucle dynamique des 4 dimensions du métier.",
      },
      {
        nom: "Yves Clot & Pascal Simonet (2015) / Pierre Rabardel",
        apport: "Textes prioritaires de l'Activité Distante sur la polysémie du concept de « pouvoir d'agir ».",
      },
    ],
    conceptsCles: [
      {
        terme: "Architecture du métier (4 dimensions)",
        definitionCourte: "Boucle infinie reliant dimensions personnelle, interpersonnelle, impersonnelle (prescrit) et transpersonnelle (genre) — associée au métier, non à l'entreprise.",
      },
      {
        terme: "Double vie du style",
        definitionCourte: "Opportunité ouverte par le style (et la catachrèse) de recréer à la fois le genre professionnel et le sujet lui-même comme acteur de son travail.",
      },
      {
        terme: "Furet dialogique / Objet-lien",
        definitionCourte: "Tâche concrète filmée (ex. bobinage, rasage en EHPAD, tri du courrier) autour de laquelle se cristallise la controverse entre connaisseurs.",
      },
      {
        terme: "Méthodologie historico-développementale",
        definitionCourte: "Cadre épistémologique indirect visant à provoquer une transformation réglée de l'action pour accéder au réel non réalisé (« transformer pour comprendre »).",
      },
      {
        terme: "Posture naïve & Dénaturalisation",
        definitionCourte: "Questionnement candidement curieux du clinicien (« pourquoi changer de main ? ») brisant l'évidence automatisée du « on fait tous comme ça ».",
      },
      {
        terme: "Déplacement de la confrontation (Phase 3)",
        definitionCourte: "Restitution de la controverse produite en binôme vers le collectif professionnel d'origine (ex. 8-9 AS d'EHPAD) et le COPIL.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Confondre méthode (autoconfrontation, sosie) et méthodologie (cadre historico-développemental) ; 2) Réduire le style professionnel à un trait de personnalité ou façon de s'habiller ; 3) Croire que la clinique de l'activité rejette le prescrit impersonnel (seule son hypertrophie gestionnaire nécrose le métier) ; 4) Poser des questions en « pourquoi » au lieu du « comment » ; 5) Lancer une autoconfrontation dans une équipe marquée par la peur ou sans collectif de même métier.",
  },
  {
    id: "pst106-s8",
    unitId: "pst106",
    seanceId: "pst106-s8",
    coursNum: 8,
    badge: "PST106 · Cours 8 (25/11/2026 · M. Wuilleumier)",
    titre: "Polysémie du Pouvoir d'Agir, Nécrose du Genre (La Poste) & Cas Clinique EHPAD",
    filConducteur:
      "Derrière le même vocable de « pouvoir d'agir » coexistent des concepts irréductibles (centrés sur l'individu chez Pastré, Gouédard/Rabardel et Vallerie/Le Bossé vs centré sur le rayon d'action de l'activité chez Clot & Simonet) ; sur le terrain, l'autoconfrontation fait dérailler la nécrose du genre (La Poste) et révèle l'écart entre commande managériale et demandes multiples (EHPAD PST218).",
    ceQuIlFautSavoir: [
      "Compléments du Cours 7 : autoconfrontation en travail de bureau (Bonnemain & Clot, 2017 — chefs d'équipe éboueurs, tableau des tâches comme objet-lien) ; proscription du « pourquoi » (canons du discours convenu) au profit du « comment » pour se redécouvrir observateur de soi-même ; distinction fine entre style professionnel (manifestation observable du remaniement du genre) et dimension personnelle (qui inclut tout le réel non réalisé selon Vygotski).",
      "Corrigé AD « Un concept peut-il en cacher un autre ? » (3 articles sources) : 4 conceptions du pouvoir d'agir — Pastré (L'Établi de Linhart : pouvoir d'agir intrinsèque vs capacité empêchée), Gouédard & Rabardel (2012, PISTES : sujet capable, QPA issu du MIPPA, 75 % verbatims pouvoir / 25 % capacités, Leplat 2011), Vallerie & Le Bossé (2006 : DPA-PC « Ni policier, ni sauveur », dépasse carences & grand soir, concernées ≠ impliquées) et Clot & Simonet (2015 : rayon d'action de l'ACTIVITÉ triadique, alternance Sens [énergie] ↔ Efficience [économie], marges MMO/MMC/MMP qui restent des artefacts en jachère sans genèse instrumentale).",
      "Atelier clinique « Ancien facteur & jeune rouleur » (Clot, 2008, pp. 174–175) : asymétrie d'expérience productive, posture du chercheur (2 brèves questions + 3e présence silencieuse, ≠ médiateur consensuel), 3 temps d'adresse de Mme J. (Bakhtine : monologue au « on » → dialogue avec le jeune → adresse double déplaçant vers le collectif), invariants (« toujours », « jamais ») issus du cas singulier de « L. » traduisant une « nécrose du genre » / « équivalent général » que la clinique vise à « faire dérailler ».",
      "Intervention réelle en EHPAD (PST218, Bordeaux, 2022, binôme supervisé par S. Ladreyt & J. Pouyaud) : commande isolée de la directrice (absentéisme/turnover sans informer le CODIR, « ils déambulent », arrêt maladie mars) face à 4 demandes hétérogènes — AS (demande collective forte, 3-4 vs 8,5 ETP, « je ne vous demande pas de les faire briller », « Qui nous rassure ? », féminin générique de Pascale Molinier), ASH (invisibilisation & « sale boulot » de Dominique Lhuilier, refus du film → « fonction soignante en partage » de Cynthia Fleury) et IDE (problématiques individuelles). Déontologie des verbatims (indispensables à l'analyse, jamais identifiables dans un compte-rendu direction).",
    ],
    ceQuIlFautRetenir: [
      "Clot & Simonet (2015) : le pouvoir d'agir n'est PAS une « puissance virtuelle du dedans amputée du dehors », mais le développement du rayon d'action de l'activité en boucle avec les 3 registres de marges de manœuvre (OCP : Organisationnelles, Collectives, Personnelles).",
      "Distinction Concept vs Notion (piège de l'AD) : la notion intuitive est souvent le point de départ d'où s'élabore le concept (Deleuze & Guattari), autant que le concept se vulgarise en notion dans l'espace social (sciences de gestion).",
      "« Ancien facteur & jeune rouleur » : repérer la nécrose du genre (répétitions « toujours / jamais », équivalent général issu de L.) et montrer comment le chercheur fait dérailler le monologue pour remettre l'histoire du métier en mouvement.",
      "Consignes prochaines (mercredi 2 décembre, 18h–21h) : lire les 3 textes de l'AD sur « l'après-intervention » (dont Sabrina Rouat sur la clinique de l'intervention, instruction au sosie et référent métier) + les 2 vignettes EHPAD sur l'ENF (« Le petit revers de la lèvre » & « Ne me parlez pas de timing »).",
    ],
    auteursCles: [
      {
        nom: "Yves Clot, Pascal Simonet (2015) & Antoine Bonnemain (2017)",
        apport: "Pouvoir d'agir de l'activité et 3 marges OCP (2015), « Ancien facteur & jeune rouleur » / nécrose du genre (2008, pp. 174–175), affects et travail de bureau en autoconfrontation (Bonnemain & Clot, 2017).",
      },
      {
        nom: "Pierre Pastré, Catherine Gouédard & Pierre Rabardel (2012)",
        apport: "Conceptions centrées sur le sujet/l'individu : relecture de L'Établi de Robert Linhart (Pastré) et outil QPA distinguant capacité d'agir et pouvoir d'agir (Gouédard & Rabardel, PISTES).",
      },
      {
        nom: "Bernard Vallerie & Yann Le Bossé / Gilles Deleuze & Félix Guattari",
        apport: "DPA-PC (Québec, empowerment centré sur la personne) ; fabrication philosophique des concepts à partir des notions (Deleuze & Guattari).",
      },
      {
        nom: "Pascale Molinier, Dominique Lhuilier, Cynthia Fleury & Sabrina Rouat",
        apport: "Féminin générique des métiers du soin (Molinier), « sale boulot » des ASH (Lhuilier), « fonction soignante en partage » (Fleury) et « clinique de l'intervention » après départ (Rouat).",
      },
    ],
    conceptsCles: [
      {
        terme: "3 Marges de manœuvre (OCP) & Efficience",
        definitionCourte: "Marges Organisationnelles, Collectives et Personnelles en cercle vertueux avec le pouvoir d'agir de l'activité ; efficience = optimisation des moyens/énergie au service du travail bien fait.",
      },
      {
        terme: "Concept vs Notion",
        definitionCourte: "Construit scientifique opératoire testé dans un champ théorique vs connaissance intuitive/courante aux contours flous (relation bidirectionnelle).",
      },
      {
        terme: "Nécrose du genre & Équivalent général",
        definitionCourte: "Activité avortée (cas « L. ») gelée en script répétitif (« toujours / jamais ») que l'autoconfrontation doit faire dérailler pour relancer le collectif.",
      },
      {
        terme: "Fonction soignante en partage (Cynthia Fleury)",
        definitionCourte: "Principe issu de la psychothérapie institutionnelle reconnaissant la participation au soin des personnels non-soignants présents au quotidien (ex. ASH en EHPAD).",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Confondre le pouvoir d'agir individuel (Pastré, Gouédard/Rabardel, Le Bossé) et le rayon d'action de l'activité (Clot & Simonet) ; 2) Réduire la dimension personnelle au seul style observable ; 3) Faire du chercheur en autoconfrontation un « médiateur » cherchant le consensus mou ; 4) Remonter des verbatims identifiables dans un compte-rendu à la direction (alors qu'ils sont indispensables à l'analyse clinique interne).",
  },
  {
    id: "pst106-s9",
    unitId: "pst106",
    seanceId: "pst106-s9",
    coursNum: 9,
    badge: "PST106 · Cours 9 (02/12/2026 · M. A. Wuilleumier)",
    titre: "Clinique de l'Intervention, EHPAD (Rasage), Transmissibilité du Geste, IDM & Instruction au Sosie",
    filConducteur:
      "Clôturant son cycle « Concepts et méthodes », M. Arnaud Wuilleumier montre comment une intervention en clinique de l'activité tient dans la durée (clinique de l'intervention, « onduleur », « extervention »), transforme le métier par l'autoconfrontation croisée (EHPAD : rasage, transmission du geste en arène sociale) et réarticule la dimension impersonnelle (Référentes-Métier, IDM, CE) avant d'ouvrir sur l'instruction au sosie.",
    ceQuIlFautSavoir: [
      "L'après-intervention & la Clinique de l'Intervention (AD 27 nov.) : chez Musseau, Zittoun & Clot (2022), tout dispositif institué (RM, IDM, ITP) menace de se vider en dialogue factice par entropie de la coopération conflictuelle → rôle « d'onduleur » du clinicien, positionnement en « extervention » (« faites comme si on n'était pas là, même si on est là ») et catachrèse de l'enceinte-micro. Chez Rouat & Sarnin (2018) puis Rouat & Bobillier Chaumon (2025), la clinique de l'intervention analyse par étude de cas le « réel de l'intervention » (« cuisine de l'action » de Lhuilier & Amado, 2012), le « délogement du clinicien » (Perrot, 2017) et les affects transférentiels/contre-transférentiels (angle mort de la littérature).",
      "Autoconfrontation croisée en EHPAD autour du rasage (5 étapes sur 6 mois, 2 AS volontaires K. et E.) : posture naïve par le « comment », conflit de critères (couper, ne pas blesser, autonomie, preuve visible par les poils vs poussière, regard des familles), analyse de 4 vignettes (le rasoir comme médiateur tiers de la détestation ; disqualification de l'électrique ; « Ah là là, t'as tutoyé ! » ; « Le petit revers de la lèvre qui remonte » passant de « j'essaierai d'y penser » à « tu le sens » = double vie du style) et lucidité sur 5 écarts au modèle canonique d'Yves Clot (absence de COPIL, 3 directions en 6 mois, pas d'observation préalable du rasage).",
      "Le geste est-il transmissible ? (Clot, 2008, pp. 136–140 ; Bruner, 1996 ; Wallon, 1970) : le geste réussi est opaque y compris à celui qui l'exécute (salut en montagne de Bruner). Apprendre un geste = le retoucher (mouvement du dehors au dedans puis du dedans au dehors) en 3 temps : 1) action sur soi / effacement devant le modèle ; 2) moyen d'action sur le monde / détachement ; 3) opposition et développement du modèle. Entre fusion-aliénation et dédoublement, le geste est une « arène sociale » sans propriétaire exclusif où l'on se distingue en distinguant les autres entre eux.",
      "Travailler la dimension impersonnelle (Clot et al., 2024, Chap. 3, pp. 81–96) & Instruction au sosie (Oddone et al., 1981/2015 ; Clot, 2008, pp. 185–199) : co-produire des ressources psychosociales (vs inventaire des RPS), « faire descendre l'organisation sur les problèmes » en réaffirmant le principe hiérarchique (« diriger est nécessaire ») à condition de disputes professionnelles préalables → 3 niveaux : Service (4 RM/pôle + Tableau Commun des Problèmes), Pôle (IDM bimestrielle) et Établissement (CE). L'instruction au sosie (« contact social artificiel avec soi-même », cas du prof. de philo Michel Soubiran : « je cours ou je marche ? », vêtement de cours, lumière du tableau, carnet de liaison, « un monde ») sera pratiquée en PST116 avec M. Sébastien Ladreyt.",
    ],
    ceQuIlFautRetenir: [
      "Clinique de l'intervention : retenir l'image du clinicien « onduleur » luttant contre l'entropie (Musseau et al., 2022), la « cuisine de l'action » (Rouat & Bobillier Chaumon, 2025) et le « délogement du clinicien » (Perrot, 2017).",
      "Transmission du geste (Clot, 2008, pp. 137–140) : « Apprendre un geste c'est toujours le retoucher » ; « Le geste vraiment transmis, c'est-à-dire approprié, n'est plus tout à fait le même geste » ; le geste = arène sociale.",
      "Dimension impersonnelle (Clot et al., 2024, pp. 81–96) : ne pas « faire remonter les problèmes » mais « faire descendre l'organisation sur les problèmes » via RM + TCP + IDM + CE, sans nier le principe hiérarchique.",
      "Indications examen de M. Wuilleumier (03:06:47) : sujet transversal avec Mme Lagabrielle ; deux incontournables absolus de son bloc = les 4 dimensions du métier et le dispositif d'autoconfrontation croisée. Prochaines dates PST106 : 05/12 (Mme Lagabrielle), 12/12 ×2 & 16/01 (Mme Lutumba), 15/01, 20/01 & 23/01 (Mme Lagabrielle).",
    ],
    auteursCles: [
      {
        nom: "Jérôme Musseau, Mylène Zittoun & Yves Clot (2022 / 2024)",
        apport: "Après-intervention, entropie, « onduleur », « extervention », catachrèse de l'enceinte-micro (2022) ; Référentes-Métier, TCP, IDM et CE dans Le prix du travail bien fait (Clot, Bonnefond, Bonnemain & Zittoun, 2024).",
      },
      {
        nom: "Sabrina Rouat, Philippe Sarnin (2018) & Marc-Éric Bobillier Chaumon (2025)",
        apport: "Fondation de la « clinique de l'intervention » : étude de cas du réel de l'intervention (« cuisine de l'action » de Lhuilier & Amado), « délogement du clinicien » (Perrot, 2017) et affects transférentiels.",
      },
      {
        nom: "Yves Clot (2008), Jerome Bruner (1996) & Henri Wallon (1970)",
        apport: "Opacité culturelle du geste (salut en montagne de Bruner), 3 temps de l'appropriation du geste, polarisation fusion/dédoublement (Wallon) et geste comme arène sociale.",
      },
      {
        nom: "Ivar Oddone, Alessandra Re, Gianni Briante (1981/2015) & Lev Vygotski",
        apport: "Instruction au sosie (usine FIAT) : contact social artificiel avec soi-même, transformation indirecte (« éventuellement une tête au-dessus d'elle-même »), langage qui réalise l'activité (cas Michel Soubiran).",
      },
    ],
    conceptsCles: [
      {
        terme: "Extervention & Clinicien « onduleur »",
        definitionCourte: "Accompagnement à distance « sur le départ » luttant contre l'entropie de la coopération conflictuelle en modulant la tension du dialogue hiérarchique (Musseau et al., 2022).",
      },
      {
        terme: "Clinique de l'intervention & Délogement",
        definitionCourte: "Attention réflexive au réel de l'intervention (ratés, bricolages, « cuisine de l'action ») et aux migrations de place subies par l'intervenant (Perrot, 2017 ; Rouat & Bobillier Chaumon, 2025).",
      },
      {
        terme: "Geste comme arène sociale (3 temps)",
        definitionCourte: "Appropriation du geste (1. action sur soi, 2. action sur le monde, 3. opposition/développement) où la confrontation entre pairs rend le geste transpersonnel et disponible.",
      },
      {
        terme: "RM, TCP, IDM & CE (3 niveaux)",
        definitionCourte: "Architecture instituée de la coopération conflictuelle : 4 Référentes-Métier/pôle + Tableau Commun des Problèmes (service), IDM bimestrielle (pôle), Comité d'Établissement (arbitrage).",
      },
      {
        terme: "Instruction au sosie",
        definitionCourte: "Dispositif issu d'Oddone (FIAT) créant un contact social artificiel avec soi-même : en expliquant en détail au sosie comment le remplacer, le sujet réorganise et développe son activité.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Croire qu'une IDM instituée tient toute seule sans lutte contre l'entropie ; 2) Confondre transmission du geste et copie mécanique à l'identique (apprendre = retoucher) ; 3) Présenter les IDM comme un dispositif anti-hiérarchique (Clot réaffirme « diriger est nécessaire ») ; 4) Réduire l'instruction au sosie à une simple interview descriptive (le langage n'est pas une « robe de confection », il réalise et transforme indirectement l'activité).",
  },

// ══════════════════════════════════════════════════════════════════════════
  // PST108 — SYNTHÈSE GLOBALE UE & SÉANCE 1
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst108-global",
    unitId: "pst108",
    badge: "PST108 · L'Essentiel de l'UE",
    titre: "Langage, communication, argumentation et travail",
    filConducteur:
      "Le langage au travail n'est pas un simple canal d'information : c'est un instrument psychologique de développement de la pensée (Vygotski), de reconnaissance sociale (Honneth, Habermas) et d'intervention sur l'organisation (méthode IOD).",
    ceQuIlFautSavoir: [
      "Depuis le réseau « Langage et Travail » (Boutet, Girin, 1986), la parole est reconnue comme une part constitutive de l'activité productive (part langagière du travail).",
      "La controverse Piaget vs Vygotski structure l'épistémologie du Cnam : pour Vygotski, le développement va du social vers l'individuel (loi de double formation) et le langage égocentrique devient langage intérieur régulateur.",
      "La philosophie sociale (Bourdieu, Habermas, Honneth) éclaire les rapports de pouvoir dans le langage : marché linguistique et violence symbolique (Bourdieu), agir communicationnel (Habermas) et lutte pour la reconnaissance (Honneth).",
      "Sur le terrain de l'insertion, la méthode IOD (Francis Valls & Denis Castra, 1995) renverse le modèle de l'employabilité individuelle pour agir directement sur les procédures de recrutement de l'entreprise.",
    ],
    ceQuIlFautRetenir: [
      "Loi de Vygotski : Toute fonction psychique supérieure apparaît deux fois : d'abord entre les personnes (interpsychologique), puis en soi (intrapsychologique).",
      "Algorithme de Bourdieu : [(Habitus) × (Capital)] + Champ = Pratique sociale (et violence symbolique du langage légitime).",
      "Les 3 sphères de la reconnaissance d'Axel Honneth : 1) Amour/Sollicitude → Confiance en soi ; 2) Droit/Respect → Respect de soi ; 3) Solidarité/Travail → Estime sociale de soi.",
      "Rupture IOD (Valls & Castra) : Supprimer le tri sur CV et la lettre de motivation au profit de la mise en relation directe en situation de travail réel.",
    ],
    auteursCles: [
      {
        nom: "Lev Vygotski vs Jean Piaget",
        apport: "Interactionnisme historico-culturel (ZPD, langage intérieur) vs constructivisme biologique par stades.",
      },
      {
        nom: "Pierre Bourdieu",
        apport: "Ce que parler veut dire : habitus linguistique, capital symbolique, illusio et violence symbolique.",
      },
      {
        nom: "Jürgen Habermas",
        apport: "Agir communicationnel (intercompréhension) vs agir instrumental/stratégique ; colonisation du monde vécu par le système.",
      },
      {
        nom: "Axel Honneth",
        apport: "La lutte pour la reconnaissance : les 3 sphères (Amour, Droit, Solidarité) et leurs formes de mépris.",
      },
      {
        nom: "Francis Valls & Denis Castra",
        apport: "Méthode IOD (Intervention sur l'Offre et la Demande) : médiation active en entreprise sans sélection sur CV.",
      },
    ],
    conceptsCles: [
      {
        terme: "Zone Proximale de Développement (ZPD)",
        definitionCourte: "Écart entre ce que le sujet résout seul (niveau actuel) et ce qu'il réussit avec médiation d'autrui (niveau potentiel).",
      },
      {
        terme: "Agir communicationnel (Habermas)",
        definitionCourte: "Coordination de l'action par le dialogue visant l'entente autour de 3 prétentions à la validité (vérité, justesse, sincérité).",
      },
      {
        terme: "Violence symbolique (Bourdieu)",
        definitionCourte: "Domination douce qui s'exerce avec la complicité intériorisée de ceux qui la subissent (sentiment d'illégitimité langagière).",
      },
      {
        terme: "Méthode IOD",
        definitionCourte: "Ingénierie d'insertion agissant simultanément sur l'offre d'emploi (employeur) et la demande (chercheur d'emploi).",
      },
    ],
    piegeExamen:
      "Chez Piaget vs Vygotski : ne jamais écrire que le langage égocentrique disparaît chez Vygotski (il disparaît chez Piaget, mais s'intériorise en langage intérieur chez Vygotski).",
  },
  {
    id: "pst108-s1",
    unitId: "pst108",
    seanceId: "pst108-s1",
    coursNum: 1,
    badge: "PST108 · Cours 1 (Marot / Valls / Lucy)",
    titre: "Cadre Conceptuel : Langage, Communication, Dialogue et Confrontation Piaget / Vygotski",
    filConducteur:
      "Distinction rigoureuse entre Langage, Langue, Communication et Dialogue, genèse précoce de la pensée (Golse) et opposition canonique entre Piaget et Vygotski.",
    ceQuIlFautSavoir: [
      "Il faut distinguer 4 notions : le Langage (faculté universelle de symbolisation), la Langue (système de signes social codifié à 5 niveaux), la Communication (transmission d'information avec feedback) et le Dialogue (co-construction clinique de sens).",
      "Bernard Golse montre que le bain langagier préexiste au nourrisson et assure 4 fonctions vitales : pare-excitation, réparation symbolique de l'absence (Fort-Da), étayage narcissique et accès à la tiercéité.",
      "Jean Piaget conçoit le développement comme un constructivisme endogène (assimilation, accommodation, équilibration) où la pensée précède le langage.",
      "Lev Vygotski opère une révolution historico-culturelle : le langage est d'abord social, puis devient égocentrique (instrument de planification à voix haute face à l'obstacle) avant de s'intérioriser en pensée verbale.",
    ],
    ceQuIlFautRetenir: [
      "Les 5 niveaux d'analyse de la langue : 1) Phonologie, 2) Morphologie, 3) Syntaxe, 4) Sémantique, 5) Pragmatique (usage en contexte).",
      "Expérience des crayons de couleur de Vygotski : Lorsqu'on retire le crayon bleu à l'enfant (obstacle), son langage égocentrique double de volume car il lui sert à planifier la solution.",
      "Matrice Piaget vs Vygotski : Direction du développement = Individuel → Social (Piaget) vs Social → Individuel (Vygotski) ; Apprentissage = subordonné au développement (Piaget) vs précède et tire le développement dans la ZPD (Vygotski).",
      "Formule Cnam (Yves Clot) : « Transformer pour comprendre » via la coopération conflictuelle dans le dialogue professionnel.",
    ],
    auteursCles: [
      {
        nom: "Lev Vygotski (1896-1934)",
        apport: "Pensée et Langage (1934) : médiation sémiotique, loi de double formation, ZPD et langage intérieur.",
      },
      {
        nom: "Jean Piaget (1896-1980)",
        apport: "Épistémologie génétique : stades de développement, schèmes d'action, assimilation/accommodation.",
      },
      {
        nom: "Bernard Golse",
        apport: "Approche néoconstructiviste et psychanalytique : les 4 fonctions précoces du langage chez l'infans.",
      },
      {
        nom: "Josiane Boutet & Jacques Girin",
        apport: "Réseau Langage et Travail (1986) : caractère situé et multimodal de la part langagière du travail.",
      },
    ],
    conceptsCles: [
      {
        terme: "Langage égocentrique",
        definitionCourte: "Monologue enfantin : simple reliquat d'immaturité pour Piaget, mais pivot vers le langage intérieur pour Vygotski.",
      },
      {
        terme: "Assimilation / Accommodation",
        definitionCourte: "Chez Piaget : intégrer le réel à ses schèmes existants (assimilation) vs modifier ses schèmes face à la résistance du réel (accommodation).",
      },
      {
        terme: "Loi de double formation",
        definitionCourte: "Principe vygotskien : toute fonction psychique supérieure naît dans l'interaction sociale avant d'être intériorisée.",
      },
      {
        terme: "Coopération conflictuelle",
        definitionCourte: "Dialogue clinique où les professionnels confrontent leurs manières de travailler sans attaque personnelle.",
      },
    ],
    piegeExamen:
      "Bannir absolument le mot « inné » pour qualifier Piaget : Piaget n'est ni innéiste ni empiriste, il est constructiviste (les structures de l'intelligence se construisent dans l'action physique sur les objets).",
  },
  {
    id: "pst108-s2",
    unitId: "pst108",
    seanceId: "pst108-s2",
    coursNum: 2,
    badge: "PST108 · Cours 2 (É. Lucy)",
    titre: "Les Actes de Langage : Du Performatif à la Clinique du Travail",
    filConducteur:
      "Parler n'est pas seulement décrire le monde : c'est agir sur autrui (Austin, Searle). Mais l'efficacité de la parole dépend du statut et de l'institution (Bourdieu) et peut être entravée par l'organisation (aphasie vs travail empêché).",
    ceQuIlFautSavoir: [
      "Le paradoxe de Babel (Bruegel) montre que la parole réunit les humains mais est aussi la source de tous les malentendus : parler du travail comporte toujours le risque d'être incompris.",
      "Le langage a un ancrage cérébral et corporel : la ritournelle (Deleuze) sert de rempart psychique contre l'angoisse ; face aux outils opaques et au stress, l'adulte régresse vers des automatismes sensori-moteurs.",
      "Discernement clinique capital : distinguer une lésion neuropsychologique organique (aphasie motrice de Broca vs sensorielle de Wernicke) d'une inhibition de la parole causée par le travail empêché et l'usure.",
      "Histoire sémiotique : Saussure fonde l'arbitraire du signe (signifiant / signifié) et distingue l'axe syntagmatique (combinaison horizontale) de l'axe paradigmatique (sélection verticale).",
    ],
    ceQuIlFautRetenir: [
      "Rupture d'Austin (1962, Quand dire, c'est faire) : le performatif n'est pas vrai ou faux mais « heureux » ou « malheureux » (conditions de félicité : convention, autorité « status est magistratus »).",
      "Tripartition d'Austin : 1) Acte locutoire (le fait de dire), 2) Acte illocutoire (l'acte accompli en disant : ordonner, promettre), 3) Acte perlocutoire (les effets produits sur autrui).",
      "Les 5 actes de Searle (1979) selon la direction d'ajustement : Assertifs (mots → monde), Directifs (monde → mots), Promissifs (monde → mots), Expressifs (sans direction), Déclaratifs (mots ↔ monde).",
      "Critique de Pierre Bourdieu (1982) : la force des mots ne vient pas de leur sémantique interne mais du capital symbolique et de l'autorité de l'institution qui mandate le locuteur.",
    ],
    auteursCles: [
      {
        nom: "John L. Austin & John R. Searle",
        apport: "Philosophie du langage ordinaire : performatifs, conditions de félicité, tripartition et taxonomie des 5 actes de langage.",
      },
      {
        nom: "Pierre Bourdieu",
        apport: "Ce que parler veut dire : critique sociologique d'Austin, marché linguistique, capital symbolique et légitimité institutionnelle.",
      },
      {
        nom: "Ferdinand de Saussure",
        apport: "Linguistique structurale : arbitraire du signe, signifiant/signifié, axe syntagmatique et paradigmatique.",
      },
      {
        nom: "Gilles Deleuze",
        apport: "Concept de ritournelle : la parole comme construction de territoire sécurisant face au chaos organisationnel.",
      },
      {
        nom: "Paul Broca & Carl Wernicke",
        apport: "Neuropsychologie des aphasies (Broca motrice / Wernicke sensorielle) servant de comparatif au travail empêché.",
      },
    ],
    conceptsCles: [
      {
        terme: "Performatif & Conditions de félicité",
        definitionCourte: "Énoncé qui accomplit l'action qu'il formule (ex: « La séance est ouverte »), conditionné par la légitimité reconnue du locuteur.",
      },
      {
        terme: "Direction d'ajustement (Direction of fit)",
        definitionCourte: "Rapport entre mots et réalité chez Searle : les mots décrivent le monde (assertifs) ou le monde doit s'aligner sur les mots (directifs).",
      },
      {
        terme: "Acte illocutoire vs perlocutoire",
        definitionCourte: "La force engagée dans la parole (illocutoire : l'ordre) vs les effets psychologiques réels induits (perlocutoire : peur, obéissance).",
      },
      {
        terme: "Aphasie vs Travail empêché",
        definitionCourte: "Distinction clinique entre atteinte neurologique des aires du langage et mutisme réactionnel à la violence d'une organisation.",
      },
    ],
    piegeExamen:
      "Ne pas confondre la tripartition d'Austin (locutoire / illocutoire / perlocutoire) avec la classification des 5 actes de Searle (assertifs, directifs, promissifs, expressifs, déclaratifs). Austin a posé la théorie des actes, Searle a formalisé la taxonomie et la direction d'ajustement.",
  },
  {
    id: "pst108-s3",
    unitId: "pst108",
    seanceId: "pst108-s3",
    coursNum: 3,
    badge: "PST108 · Cours 3 (F. Valls)",
    titre: "La Communication comme Activité Conjointe, Enjeux et Contrat Psychosocial",
    filConducteur:
      "La communication au travail n'est pas un flux mécanique d'informations (Shannon) : c'est une activité conjointe fragile régie par un contrat tacite (Ghiglione) où l'enjeu subjectif prime sur l'objectif managérial (Valls).",
    ceQuIlFautSavoir: [
      "Dépassement du modèle télégraphique de Shannon & Weaver : l'émetteur est simultanément récepteur ; la communication est circulaire, rétroactive et co-construite.",
      "Trois registres indissociables : verbal (les mots), non-verbal (regards, postures, mimiques) et paraverbal (voix, intonation, débit, pauses, silences). Réfutation du dogme « le corps ne ment pas » : le geste dépend toujours du contexte.",
      "Distinction cardinale d'examen (Francis Valls) : Objectif (la tâche explicite, le résultat quantifiable prescrit) vs Enjeu (ce qui a du sens pour la personne, ce qu'elle cherche à préserver dans son identité et sa vie).",
      "Dominique Wolton (« Informer n'est pas communiquer ») : le numérique multiplie les informations instantanées mais détruit la communication si le temps de négociation humaine du sens est supprimé.",
    ],
    ceQuIlFautRetenir: [
      "Les 4 règles du Contrat de Communication (Rodolphe Ghiglione, 1986) : 1) Règle de pertinence (reconnaissance mutuelle), 2) Règle de réciprocité (symétrie), 3) Règle de contractualisation (rôles lisibles), 4) Règle d'influence (co-construction d'un monde de possibles).",
      "Cas clinique princeps de Francis Valls : Atteindre l'objectif (procurer un CDI temps plein) mais écraser l'enjeu (mère célibataire sans garde le mercredi) aboutit à une démission immédiate au bout de trois jours.",
      "Injonction paradoxale / Double bind (Paul Watzlawick, École de Palo Alto) : double contrainte insoluble où obéir à l'une des injonctions implique nécessairement de désobéir à l'autre (« Sois autonome ! », « Prends des initiatives mais sans dévier de la procédure »).",
      "Écologie et marqueurs symboliques (Edward T. Hall, proxémie) : les « histoires sans parole » au travail (la chaise sacralisée en EHPAD, la place de parking réservée selon François Dubet, les plantes sur le bureau en open space).",
    ],
    auteursCles: [
      {
        nom: "Rodolphe Ghiglione (1986)",
        apport: "L'homme communiquant : contrat de communication, situation potentiellement communicative (SPC) et règles implicites par corps.",
      },
      {
        nom: "Francis Valls & Denis Castra",
        apport: "Distinction Objectif vs Enjeu, écologie de l'interaction et méthode IOD (Intervention sur l'Offre et la Demande).",
      },
      {
        nom: "Dominique Wolton",
        apport: "Informer n'est pas communiquer : séparation entre transmission technique de données et négociation lente du lien humain.",
      },
      {
        nom: "Paul Watzlawick (École de Palo Alto)",
        apport: "Une logique de la communication : axiomes de la communication, métacommunication et injonctions paradoxales (double bind).",
      },
      {
        nom: "Edward T. Hall & Claude Shannon",
        apport: "Proxémie et distances interindividuelles (Hall) vs modèle linéaire émetteur-récepteur (Shannon & Weaver).",
      },
    ],
    conceptsCles: [
      {
        terme: "Objectif vs Enjeu (Valls)",
        definitionCourte: "Le livrable quantifiable fixé par l'organisation (objectif) vs le sens vital et identitaire préservé par le travailleur (enjeu).",
      },
      {
        terme: "Contrat de communication (Ghiglione)",
        definitionCourte: "Accord tacite et instable définissant la pertinence, la réciprocité, les rôles et l'influence acceptables entre interlocuteurs.",
      },
      {
        terme: "Incommunication (Wolton)",
        definitionCourte: "Fait que l'abondance d'outils numériques (mails, ERP) accentue l'incompréhension mutuelle au lieu de la résoudre.",
      },
      {
        terme: "Injonction paradoxale (Double bind)",
        definitionCourte: "Structure communicationnelle contradictoire enfermant le sujet dans une situation où toute réponse est fautive.",
      },
      {
        terme: "Marqueurs symboliques & Proxémie",
        definitionCourte: "Indices spatiaux et matériels silencieux par lesquels les acteurs affirment leur statut, leur territoire ou leur résistance.",
      },
    ],
    piegeExamen:
      "À l'examen PST108, ne jamais confondre Objectif et Enjeu : un psychologue du travail qui ne traite que l'objectif passe à côté de la clinique. De même, ne jamais dire que « le non-verbal prime toujours sur les mots » : Valls insiste sur l'interdépendance située des registres verbal, non-verbal et paraverbal.",
  },
  {
    id: "pst108-s4",
    unitId: "pst108",
    seanceId: "pst108-s4",
    coursNum: 4,
    badge: "PST108 · Cours 4 (12 nov.)",
    titre: "Ethnométhodologie (Garfinkel), Injustices au Travail (Dubet) & Mépris Incarné",
    filConducteur:
      "La communication au travail repose sur des allants de soi tacites dont la rupture engendre l'asynchronie interlocutoire (Garfinkel), tandis que l'expérience des injustices vécues s'articule autour de la triade conflictuelle Égalité, Mérite, Autonomie et d'histoires sans paroles (Dubet).",
    ceQuIlFautSavoir: [
      "Ethnométhodologie & Allants de soi (Harold Garfinkel) : 99% de nos échanges fonctionnent parce que nous partageons des savoirs pratiques tacites (taken-for-granted) et une incomplétude du langage qui nous permet de nous comprendre à demi-mot.",
      "Expériences de brèche (Breaching experiments) : Suspendre délibérément l'allant de soi (ex: contester un banal 'Tu vas bien ?') révèle la fragilité de l'ordre social et déclenche le trouble ou la colère.",
      "Asynchronie interlocutoire en situation critique : Décalage mécanique de temporalité et d'attentes (ex: appel d'urgence au SAMU ou entretien en Maison Départementale de Solidarité) qui grippe l'échange sans malveillance individuelle.",
      "Triade des principes de justice (François Dubet, 2006) : Tout salarié arbitre entre Égalité (même dignité sans distinction de rang), Mérite (reconnaissance du travail réel invisible) et Autonomie (marge d'initiative et liberté de méthode).",
    ],
    ceQuIlFautRetenir: [
      "Contradiction tragique des principes de justice (Dubet) : L'Égalité, le Mérite et l'Autonomie sont tous légitimes mais mutuellement incompatibles (la prime au mérite heurte l'égalité collective, la règle égalitaire bride l'autonomie).",
      "Les histoires sans paroles du mépris : L'injustice s'incarne sans mots par la distance spatiale (cantine BMW : cadres en porcelaine vs ouvriers au goulasch en barquettes), le corps (la cigarette du chirurgien passée à l'infirmière) et le geste politique (Fabius vs Chirac).",
      "Le travail réel invisible de l'ATSEM : L'agente qui tricote pendant la sieste pour maintenir sa vigilance et se fait réprimander (« je ne vous paie pas pour tricoter ») illustre le mépris du management pour l'ingéniosité du réel.",
      "Dialectique conduites / représentations (Lieberman & Festinger) : L'ouvrier promu contremaître modifie ses représentations pour justifier son nouveau rôle et réduire sa dissonance cognitive, à l'image du renard de La Fontaine face aux raisins trop hauts.",
    ],
    auteursCles: [
      {
        nom: "Harold Garfinkel (1967)",
        apport: "Fondateur de l'ethnométhodologie : allants de soi (taken-for-granted), breaching experiments, indexicalité et réflexivité.",
      },
      {
        nom: "François Dubet (2006)",
        apport: "Injustices : l'expérience des inégalités au travail. Modélisation de la triade conflictuelle Égalité, Mérite, Autonomie et des logiques de rang.",
      },
      {
        nom: "Pierre Bourdieu (1979)",
        apport: "La Distinction : « Le goût, c'est le dégoût du goût des autres », habitus incorporé par corps et violence symbolique sans paroles.",
      },
      {
        nom: "Seymour Lieberman (1956) & Léon Festinger",
        apport: "Changement dialectique des représentations post-promotion ouvrier/contremaître et théorie de la dissonance cognitive (rationalisation a posteriori).",
      },
    ],
    conceptsCles: [
      {
        terme: "Allants de soi (Taken-for-granted)",
        definitionCourte: "Connaissances tacites et codes implicites partagés permettant l'intercompréhension à demi-mot sans tout expliciter.",
      },
      {
        terme: "Expérience de brèche (Breaching)",
        definitionCourte: "Rupture volontaire d'une convention sociale tacite pour faire émerger l'invisible de l'ordre social et la réaction affective qu'elle suscite.",
      },
      {
        terme: "Asynchronie interlocutoire",
        definitionCourte: "Grippage mécanique de la chaîne des tours de parole causé par un décalage de temporalité et de finalités entre interlocuteurs.",
      },
      {
        terme: "Triade Égalité / Mérite / Autonomie",
        definitionCourte: "Les 3 principes universels de justice selon Dubet, tous désirables mais perpétuellement en tension conflictuelle.",
      },
      {
        terme: "Histoires sans paroles au travail",
        definitionCourte: "Manifestations spatiales et corporelles du mépris de rang (cantine ségréguée, cigarette transmise) opérant sans discours verbal.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires au Cnam : 1) Croire que l'incomplétude du langage est un défaut de communication (c'est au contraire ce qui rend la coopération fluide grâce aux allants de soi) ; 2) Psychologiser l'échec d'un appel au SAMU ou d'un entretien social en incriminant la 'méchanceté' des personnes (c'est une asynchronie interlocutoire mécanique) ; 3) Imaginer une organisation de travail capable de concilier parfaitement Égalité, Mérite et Autonomie (Dubet démontre qu'ils sont en tension tragique permanente) ; 4) Réduire le mépris à des insultes verbales explicites en ignorant les micro-violences symboliques spatiales et corporelles.",
  },
  {
    id: "pst108-s5",
    unitId: "pst108",
    seanceId: "pst108-s5",
    coursNum: 5,
    badge: "PST108 · Cours 5 (13/11/2026 · F. Valls)",
    titre: "Erving Goffman : Dramaturgie Sociale, Rites d'Interaction, Distance au Rôle & Stigmate",
    filConducteur:
      "L'ordre social au travail repose sur une dramaturgie quotidienne (scène, coulisses, public, distance au rôle), un double travail d'équilibriste de la figuration (« sauver sa propre face tout en préservant celle d'autrui ») et une approche relationnelle du stigmate où le normal et le stigmatisé ne sont pas des personnes mais des points de vue.",
    ceQuIlFautSavoir: [
      "Filiation épistémologique (École de Chicago, Palo Alto, systémique) : contrairement à la macro-sociologie des déterminismes vus 'd'en haut' (Pierre Bourdieu, tout en gardant son idée du 'savoir par corps'), Erving Goffman étudie 'd'en bas, ici et maintenant' l'ordre rituel des interactions situées.",
      "La métaphore théâtrale (La Mise en scène de la vie quotidienne, 1959) articule 6 concepts en système : la Scène (frontstage), les Coulisses (backstage où l'équipe prépare l'impression et évacue la tension par l'humour ou la moquerie), le Public (et les témoins non ratifiés qui 'jettent un œil'), le Décor/Accessoires, le Rôle (système d'action situé, plastique et mouvant) et la Distance au rôle.",
      "La Face et la Figuration (Les Rites d'interaction, 1967) : en écho à Vladimir Jankélévitch sur la nudité du visage (« Mon visage, je le vois dans votre regard »), nos échanges obéissent à un double mouvement vital de funambule : sauver sa propre face tout en préservant la face d'autrui (« ce n'est pas l'un ou l'autre, c'est les deux ou rien »).",
      "Décentrement radical du handicap (Stigmate, 1963) : le stigmate n'est pas un attribut substantiel logé dans l'individu, mais un rapport social et un trouble de l'ordre rituel dans le jeu des regards lors des 'contacts mixtes'.",
    ],
    ceQuIlFautRetenir: [
      "La Distance au rôle (« ni trop, ni trop peu ») : écart ironique et marge de liberté entre le moi officiel et le moi personnel (trop coller au rôle enferme ; en sortir brise le lien). Exemple canonique du chirurgien au bloc opératoire (prés. Yves Winkin) désamorçant par l'humour le coup de scalpel maladroit de son assistant (« Si j'attrape la syphilis, je saurai d'où ça vient et j'aurai des témoins ! ») pour préserver la coopération.",
      "Espaces publics et Indifférence civique (civil inattention) : distinction entre interactions focalisées et non focalisées. Dans la foule ou à l'aéroport (cas 'Embarquer pour nulle part'), on s'esquive sans se télescoper tout en détournant le regard pour respecter l'intimité d'autrui.",
      "Formule d'or de Stigmate (Goffman, 1963) : « Le normal et le stigmatisé ne sont pas des personnes, mais des points de vue. » Cas clinique vécu par M. Valls rue Sainte-Catherine à Bordeaux : le passant détourne son regard de l'amie en fauteuil roulant qui a posé la question pour répondre au 'supposé normal', suscitant le trait d'humour salvateur : « Tiens alors, je suis la femme invisible ! ».",
      "Règle méthodologique d'examen PST108 (M. Valls) : ne jamais plaquer une grille théorique 'au chausse-pied' sur une situation qui résiste. Il faut situer l'auteur, articuler ses concepts en système, puis ouvrir une perspective critique en croisant au besoin un autre auteur (Garfinkel, Ghiglione, Bourdieu, Boltanski & Thévenot).",
    ],
    auteursCles: [
      {
        nom: "Erving Goffman (1922-1982)",
        apport: "Trilogie interactionniste : La Mise en scène de la vie quotidienne (1959), Stigmate (1963) et Les Rites d'interaction (1967).",
      },
      {
        nom: "Vladimir Jankélévitch & Jean-Paul Sartre",
        apport: "Asymétrie du visage nu (« Mon visage, je le vois dans votre regard ») et figure du garçon de café dans L'Être et le Néant (1943).",
      },
      {
        nom: "Robert Ezra Park & Yves Winkin",
        apport: "Étymologie de personne = persona (masque de théâtre antique) et présentation de 'Distance au rôle en salle d'opération'.",
      },
      {
        nom: "Nathalie Sarraute & Gao Xingjian",
        apport: "Illustrations littéraires de la transgression des codes d'hospitalité (le visiteur mutique) et de l'étrange familier (La Montagne de l'âme, 1995).",
      },
    ],
    conceptsCles: [
      {
        terme: "Scène (Frontstage) vs Coulisses (Backstage)",
        definitionCourte: "Espace public de contrôle des impressions vs espace protégé où l'équipe prépare les rôles et relâche la tension par l'humour.",
      },
      {
        terme: "Distance au rôle",
        definitionCourte: "Écart subtil ('ni trop, ni trop peu') et ironie de soi-même entre le rôle officiel situé et le moi personnel.",
      },
      {
        terme: "Face & Figuration (Face-Work)",
        definitionCourte: "Valeur sociale revendiquée dans le regard d'autrui et double travail d'équilibriste consistant à sauver sa face tout en préservant celle de l'autre.",
      },
      {
        terme: "Indifférence civique (Civil inattention)",
        definitionCourte: "Rituel d'interaction non focalisée où deux passants se perçoivent pour s'éviter tout en détournant le regard par courtoisie.",
      },
      {
        terme: "Stigmate (Point de vue relationnel)",
        definitionCourte: "Non pas un attribut individuel, mais une rupture de l'ordre rituel et un détournement du regard lors des contacts mixtes entre 'normaux' et 'stigmatisés'.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires au Cnam : 1) Croire que jouer un rôle ou porter un masque (persona) chez Goffman signifie être hypocrite ou faux (il n'y a aucun rôle 'plus vrai' qu'un autre) ; 2) Réduire 'sauver la face' à un acte égoïste d'écrasement de l'autre alors que la figuration exige indissociablement de sauver sa face ET de préserver celle d'autrui ; 3) Plaquer des concepts isolés au chausse-pied sans les articuler en système ; 4) Traiter le stigmate comme un attribut médical individuel au lieu d'une relation sociale et d'un point de vue dans l'interaction.",
  },
  {
    id: "pst108-s6",
    unitId: "pst108",
    seanceId: "pst108-s6",
    coursNum: 6,
    badge: "PST108 · Cours 6 (14/11/2026 · V. Marot)",
    titre: "Psychosociologie de la communication : variables des acteurs, défenses, représentations & stéréotypes",
    filConducteur:
      "En psychosociologie (Abric, 1999 ; Anzieu & Martin), communiquer est un acte social pluricanal d'influence réciproque entre deux locuteurs, surdéterminé par leurs variables psychologiques (Lewin et mécanismes de défense), cognitives (représentations sociales de Moscovici, expérience de Razran, Moi intime/public) et sociales (statut, rigidité de rôle et stéréotypes).",
    ceQuIlFautSavoir: [
      "Dépassement de la télégraphie linéaire (Shannon & Weaver, Wiener) : l'approche psychosociologique remplace le couple technique émetteur/récepteur par deux locuteurs engagés dans un processus social dynamique, pluricanal (codes vestimentaires, jargon, techniques du corps de Mauss, silence) où « on ne peut pas ne pas communiquer ».",
      "Variables psychologiques (Grand I / A.1) : inspiré de la physique, Kurt Lewin montre que des forces externes et internes créent des besoins et des tensions orientant vers un comportement d'approche (forces positives) ou d'évitement (forces négatives) ; face à une information menaçante, le sujet active la projection ou 4 défenses : scotomisation, mémorisation sélective, interprétation défensive et négation de la source.",
      "Variables cognitives (Grand I / A.2) : le fonctionnement cognitif est situé socialement (relecture du chamallow de Stanford / Mischel) et commande le calibrage du code ; selon Moscovici, « on ne réagit pas à la réalité, mais à ce qu'elle représente » — ce que démontre en 4 temps l'expérience de Gregory Razran (1950) sur des photos neutres associées à des patronymes typés (Lévy, Bettini, McLane).",
      "Représentation de soi et variables sociales (Grand I / A.3) : la tension entre Moi intime (habitudes d'origine, sentiment d'imposture) et Moi public (Goffman) est énergivore, parfois médiatisée par l'extimité ; le statut social fixe des attentes réciproques exposées aux conflits et à la rigidité de rôle (cas du CEO de 70 ans), tandis que préjugés et stéréotypes exercent une fonction anticipatrice qui canalise l'interaction.",
    ],
    ceQuIlFautRetenir: [
      "Règle d'or de la copie Cnam selon Mme Marot : « Déplier la pensée » — ne jamais plaquer un auteur ou un concept, mais expliquer pourquoi on le mobilise, comment il éclaire la situation et l'ancrer dans une illustration (l'IA seule hallucine sources et numéros de pages).",
      "« Dans les activités humaines, il n'existe pas de réalité objective : toute réalité est représentée » : face à un mot-valise comme « respect », ne jamais l'acheter tel quel, mais creuser ce que le salarié met dans sa valise.",
      "Distinction cardinale en défense : la scotomisation (blackout totalement non conscient sans premier enregistrement) se distingue de la mémorisation sélective (filtre plus conscient visant à économiser son énergie psychique).",
      "Citation de Razran (1950) dictée mot pour mot : « Les individus réagissent non pas à l'individu tel qu'il est, mais tel qu'ils se le représentent en fonction des stéréotypes auxquels inconsciemment ils se réfèrent. »",
    ],
    auteursCles: [
      {
        nom: "Jean-Claude Abric (1999)",
        apport: "Psychologie de la communication : interaction d'influence réciproque entre deux locuteurs et poids des représentations.",
      },
      {
        nom: "Didier Anzieu & Jacques-Yves Martin",
        apport: "Modèle psychosociologique de la transmission de l'information en situation sociale donnée.",
      },
      {
        nom: "Kurt Lewin",
        apport: "Théorie du champ psychologique : forces positives (comportement d'approche) et forces négatives (comportement d'évitement).",
      },
      {
        nom: "Serge Moscovici (1961)",
        apport: "Système de représentations sociales : activité mentale reconstruisant le réel et attribuant une signification spécifique.",
      },
      {
        nom: "Gregory Razran (1950)",
        apport: "Expérience princeps en 4 temps (photos neutres + patronymes Lévy, Bettini, McLane) prouvant la fonction anticipatrice des stéréotypes.",
      },
      {
        nom: "Erving Goffman & Marcel Mauss",
        apport: "Moi intime / Moi public (La mise en scène de la vie quotidienne) et techniques du corps (système pluricanal socialement construit).",
      },
    ],
    conceptsCles: [
      {
        terme: "Locuteurs en interaction réciproque",
        definitionCourte: "Abandon du schéma linéaire émetteur/récepteur : les deux acteurs co-construisent et transforment dynamiquement la situation sociale.",
      },
      {
        terme: "Scotomisation vs Mémorisation sélective",
        definitionCourte: "Blackout non conscient éliminant une information traumatique sans premier registre vs tri énergétique plus conscient (« entre par une oreille, sort par l'autre »).",
      },
      {
        terme: "Interprétation défensive & Négation de source",
        definitionCourte: "Réécrire le sens d'un message selon ses désirs (cas de la mise à pied niée) ou disqualifier l'émetteur pour rejeter l'information.",
      },
      {
        terme: "Effet Razran (1950)",
        definitionCourte: "Persistance des jugements à 3 mois (consistance hors mémoire immédiate) puis bascule stéréotypée dès l'ajout de patronymes typés.",
      },
      {
        terme: "Moi intime / Moi public / Extime",
        definitionCourte: "Écart coûteux en énergie entre l'image privée de soi (syndrome d'imposture) et la façade sociale ; extime = exposition choisie de l'intime à visée réparatrice.",
      },
      {
        terme: "Rigidité de rôle & Fonction anticipatrice",
        definitionCourte: "Importer un ancien statut hiérarchique dans un cadre nouveau (CEO de 70 ans en association) ; stéréotypes pré-canalisant l'échange avant toute parole.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Employer le vocabulaire « émetteur / récepteur » dans une analyse psychosociologique à la place de « deux locuteurs » ; 2) Confondre les 4 mécanismes de défense individuels face à une information menaçante avec les stratégies collectives de défense (Dejours) ; 3) Interpréter l'échec à l'expérience du chamallow comme un simple déficit individuel en ignorant l'environnement social ; 4) Prendre le « respect » pour un concept transparent au lieu d'un mot-valise à déplier.",
  },
  {
    id: "pst108-s7",
    unitId: "pst108",
    seanceId: "pst108-s7",
    coursNum: 7,
    badge: "PST108 · Cours 7 (17/11/2026 · É. Lucy)",
    titre: "Actes de langage (Searle & Vanderveken), Démise de la vérité (Cassin) & Grilles Habermas / Honneth / Bourdieu",
    filConducteur:
      "Analyser un corpus langagier au travail suppose d'abandonner la seule vérité grammaticale de la phrase pour exercer un jugement pragmatique situé (Searle, Vanderveken pp. 12, 16, 17 ; Cassin) et de mobiliser librement les trois grilles d'analyse — rationalité communicationnelle (Habermas), reconnaissance sociale contre l'invisibilité (Honneth) et marché linguistique (Bourdieu).",
    ceQuIlFautSavoir: [
      "Pragmatique de l'énonciation (Searle, Anscombe & Vanderveken pp. 12, 16, 17) : l'illocutoire engage l'intention mentale et le statut (degré de puissance / imperium), les directions d'ajustement (mots → monde pour l'assertif ; monde → mots pour directifs/promissifs ; vide ∅ pour expressifs ; double direction mots ↔ monde pour les déclaratifs, simplifiée en monde → mots à l'oral) et l'effet perlocutoire chez l'allocutaire.",
      "Atelier clinique sur le cas d'entrepôt de Cécile (Mme Durand, Karim, Marc, Julie) : un même énoncé combine souvent ton/ponctuation et actes indirects (reproche chiffré +15 %, faux remerciement anticipant une prime, bascule juridique de statut quand Karim devient référent, ou neutralisation littérale d'un ordre sur le chauffage sur le modèle « Pouvez-vous me faire passer le sel ? »).",
      "Barbara Cassin (« Quand dire, c'est vraiment faire ») : tout discours noue rapport au réel, rhétorique sophistique et maïeutique. Hérité du religieux (fiat lux), le déclaratif exige un obsequium sacramentaire, tandis que le performatif produit une « démise de la vérité » (au sens des Deux Corps du roi d'Ernst Kantorowicz) qui explique la mécanique des fake news.",
      "Les 3 grilles macro-philosophiques (sources exactes AD) : Jürgen Habermas & Duchamp/Koëhl (2008) (4 axes + agir communicationnel fort vs faible, communication systématiquement déformée et grille Forester/Eriksen-Weigard du manager délibératif) ; Axel Honneth (2005, Réseaux n° 129-130 : « Invisibilité : sur l'épistémologie de la reconnaissance », Ralph Ellison, invisibilité effective vs figurative, connaître Erkennen ≠ reconnaître Anerkennen, « la reconnaissance précède la connaissance ») ; Pierre Bourdieu (1977, Langue française n° 34 : critique du philologisme et triple déplacement grammaticalité → langue légitime, sens → valeur/pouvoir, compétence → capital symbolique).",
    ],
    ceQuIlFautRetenir: [
      "Réponse explicite de M. Éric Lucy pour l'examen (sous-épreuve de 1h00) : à la question « faut-il choisir une grille ou les croiser ? » → « Comme vous voulez ! Vous piochez dans différentes grilles de lecture » pour construire un jugement organisé et scientifiquement argumenté.",
      "Démise de la vérité (Barbara Cassin / Kantorowicz) : un acte performatif ou illocutoire ne se juge pas sur le vrai/faux binaire, mais sur sa validité et son effet perlocutoire (« Ce n'est pas un vrai chiffre, mais ça veut dire quelque chose de vrai »).",
      "Triple déplacement de Pierre Bourdieu (1977) & formule du cours : grammaticalité → acceptabilité/langue légitime, sens → pouvoir, compétence → capital symbolique ; (Disposition + Capital) × Champ = Habitus (« une langue vaut ce que valent ceux qui la parlent »).",
      "AD du 24/11/2026 (pour le 9 décembre) : lire Axel Honneth (2005, 20 p.) + choisir parmi les 5 exercices (Ex. 1 invisibilité figurative/effective, Ex. 2 Brochure & Verbatim entretien M. Z/Mme C, Ex. 4 Rapport éducatif de Jérémy, Ex. 5 Phrases célèbres + tableau standard & Cécile, Ex. 6 cas personnel) + Vanderveken pp. 12, 16, 17.",
    ],
    auteursCles: [
      {
        nom: "John R. Searle & Daniel Vanderveken",
        apport: "Les actes de langage, Sens et expression, L'Intentionnalité (d'après Anscombe) et analyse des conversations (pp. 12, 16, 17).",
      },
      {
        nom: "Barbara Cassin & Ernst Kantorowicz",
        apport: "Quand dire, c'est vraiment faire : déclaratif sacramentaire (fiat lux) et « démise de la vérité » (Les Deux Corps du roi).",
      },
      {
        nom: "Jürgen Habermas (Duchamp & Koëhl, 2008)",
        apport: "Agir communicationnel (fort vs faible, communication systématiquement déformée, 4 actes) et grille du manager délibératif (Forester, Eriksen & Weigard).",
      },
      {
        nom: "Axel Honneth (2005, d'après Ralph Ellison)",
        apport: "Invisibilité : sur l'épistémologie de la « reconnaissance » (Réseaux n° 129-130) : invisibilité figurative vs effective, connaître (Erkennen) vs reconnaître (Anerkennen), Spitz/Stern.",
      },
      {
        nom: "Pierre Bourdieu (1977 / 1982)",
        apport: "L'économie des échanges linguistiques (Langue française n° 34) & Ce que parler veut dire : critique du philologisme, triple déplacement, (Disposition + Capital) × Champ = Habitus, obsequium, illusio.",
      },
    ],
    conceptsCles: [
      {
        terme: "Illocutoire vs Perlocutoire (sur l'allocutaire)",
        definitionCourte: "Intention et force statutaire portées par le locuteur vs effet réel produit chez celui qui reçoit la parole.",
      },
      {
        terme: "Démise de la vérité (Cassin)",
        definitionCourte: "Sortie du régime binaire vrai/faux (analogue à la démise du corps royal chez Kantorowicz) au profit de l'efficacité performative.",
      },
      {
        terme: "Invisibilité figurative vs effective (Honneth, 2005)",
        definitionCourte: "Non-identification physique/cognitive (effective) vs « regarder à travers » un sujet présent en lui refusant les gestes expressifs de reconnaissance (figurative) : reconnaître (Anerkennen) précède connaître (Erkennen).",
      },
      {
        terme: "Agir communicationnel fort/faible & Déformation",
        definitionCourte: "Entente rationnelle (compréhensibilité, sincérité, véracité, légitimité — Forester) vs compromis stratégique (faible) ou simulacre de consensus par domination (Duchamp & Koëhl, 2008).",
      },
      {
        terme: "Triple déplacement linguistique (Bourdieu, 1977)",
        definitionCourte: "Substituer acceptabilité/langue légitime à grammaticalité, rapports de force symbolique à communication, et capital symbolique à compétence chomskyenne.",
      },
      {
        terme: "(Disposition + Capital) × Champ = Habitus",
        definitionCourte: "Équation bourdieusienne expliquant comment une manière de parler acquiert ou perd sa valeur de distinction selon le champ social.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés en PST108 (partie M. Lucy 1h00) : 1) Croire qu'il existe une « case unique mécanique » pour classer un énoncé sans discuter statut, ton, ponctuation et temporalité ; 2) Confondre condition de satisfaction pragmatique (validité de l'acte) et contentement émotionnel de l'allocutaire (perlocutoire) ; 3) Confondre l'acte téléologique d'Habermas (finalité existentielle) avec un calcul stratégique à court terme ; 4) Analyser le pouvoir d'un énoncé hors du champ et de la délégation institutionnelle (Bourdieu).",
  },
  {
    id: "pst108-s8",
    unitId: "pst108",
    seanceId: "pst108-s8",
    coursNum: 8,
    badge: "PST108 · Cours 8 (21/11/2026 · V. Marot)",
    titre: "Approche systémique (Palo Alto), Entretien clinique (Abric / Rogers) & Corrigé AD Miossec-Simonet",
    filConducteur:
      "Du système interactionnel de Palo Alto (totalité, rétroaction, équifinalité) à la conduite clinique d'entretien (silences d'Abric, congruence de Rogers, trame semi-directive de « grand naïf ») et au « travail sur le travail » (Miossec & Simonet) fondé sur le dissensus productif.",
    ceQuIlFautSavoir: [
      "Cadrage copie Mme Marot (1h00 = 2 questions, souvent 12 + 8) : une question de cours rapide + une question analytique exigeant d'articuler systématiquement Concept + Auteur + Recherche/Texte source. « Le premier outil du clinicien, c'est lui-même » (y compris face aux aléas Cnam).",
      "École de Palo Alto (Bateson, Watzlawick — Une logique de la communication) : née de la cybernétique, cette approche pragmatique et interactionnelle centre l'analyse sur le lien (et non le seul contenu) dans des systèmes ouverts régis par 3 principes : Totalité (11 meilleurs joueurs ≠ meilleure équipe), Rétroaction & Circularité (boule de neige positive vs frein/homéostasie négative) et Équifinalité (observer ici et maintenant).",
      "Techniques d'entretien (Jean-Claude Abric & Carl Rogers ; distinctes des dispositifs dialogiques sosie/autoconfrontation) : typologie des silences (vide vs plein, sans couper avant élaboration jusqu'à ~3 min), vigilance sur l'écran PC / prise de notes / refus d'enregistrement en cabinet de souffrance, distinction empathie vs sympathie et congruence rogérienne (cas SOS Amitié, recours au superviseur comme « chambre d'écho extérieure »).",
      "Entretien semi-directif & Corrigé AD1/AD2 (Miossec & Simonet, 2019) : trame light de 4–5 thèmes évoluant en « grand naïf » (vs audit RPS fermé) et bascule exceptionnelle vers l'enquête s'il y a violences/devoir d'alerte ; dépassement du DUERP (risques → ressources psychosociales, diagnostic → travail sur le travail, extérocentration) pour restaurer pouvoir d'agir et reconnaissance par le dissensus outillé (« thermodynamique : quand ça frotte, il y a de l'énergie »).",
    ],
    ceQuIlFautRetenir: [
      "Triade obligatoire en copie (Bloc 1h00 Mme Marot) : « Un concept, son auteur et dans quelle recherche/texte il s'est défini. »",
      "Rétroaction positive ≠ bénéfique (elle accélère/emballe la crise, ex. récidive pénale) ; Rétroaction négative ≠ néfaste (pédale de frein maintenant l'homéostasie du système ouvert).",
      "Entretien clinique : jamais d'apitoiement (sympathie), mobiliser empathie et congruence (Carl Rogers) et toujours appeler son superviseur après un récit violent (« chambre d'écho à l'extérieur de soi »).",
      "Corrigé AD Miossec & Simonet + Suite (5h restantes) : on ne cherche pas le consensus mou, mais la coopération conflictuelle (Clot) et l'extérocentration ; lire Livia Scheller (2001) pour le 27 novembre et L'échange avec un sosie pour le 10 décembre.",
    ],
    auteursCles: [
      {
        nom: "Gregory Bateson & Paul Watzlawick (École de Palo Alto)",
        apport: "Cybernétique et pragmatique de la communication (Une logique de la communication) : systèmes ouverts, totalité, circularité/rétroaction (+/-, homéostasie) et équifinalité.",
      },
      {
        nom: "Jean-Claude Abric",
        apport: "Psychologie de la communication (Chap. 3, pp. 42–58, Dunod 3e éd. 2026) : silence vide vs silence plein, posture d'écoute non verbale, entretien non directif vs guidé (semi-directif) vs focalisé (qualitatif cadré sur un objet vécu).",
      },
      {
        nom: "Carl Rogers",
        apport: "Empathie (vs sympathie) et congruence : nommer authentiquement un ressenti contenu comme matériau pour soutenir le dialogue.",
      },
      {
        nom: "Yvon Miossec, Pascal Simonet & Livia Scheller",
        apport: "Le « travail sur le travail » (3 limites des approches RPS, extérocentration, 5 effets sur la santé, dissensus/coopération conflictuelle) ; texte de Scheller (2001) prescrit pour le 27 novembre.",
      },
    ],
    conceptsCles: [
      {
        terme: "Rétroaction positive vs négative (Homéostasie)",
        definitionCourte: "Effet boule de neige qui amplifie l'escalade (positive) vs mécanisme régulateur amortissant la perturbation pour stabiliser le système ouvert (négative / homéostasie).",
      },
      {
        terme: "Principe d'Équifinalité (Palo Alto)",
        definitionCourte: "Un système ouvert s'explique par ses interactions actuelles ici et maintenant plutôt que par son passé : mêmes causes → effets divers, et causes diverses → mêmes effets.",
      },
      {
        terme: "Silence vide vs Silence plein (Abric)",
        definitionCourte: "Arrêt de réflexion appelant relance vs « faux silence » d'élaboration intérieure active qu'il ne faut surtout pas interrompre prématurément.",
      },
      {
        terme: "Congruence (Carl Rogers)",
        definitionCourte: "Accord juste et maîtrisé entre le ressenti interne du clinicien et ce qu'il formule au service du dialogue (sans débordement facial ni apitoiement sympathique).",
      },
      {
        terme: "Extérocentration & Dissensus (Miossec & Simonet / Clot)",
        definitionCourte: "Capacité à suspendre son point de vue pour observer l'activité de l'extérieur, et production d'énergie transformatrice par confrontation réglée des critères de métier.",
      },
    ],
    piegeExamen:
      "Pièges éliminatoires (Bloc 1h00 Mme Marot) : 1) Traduire rétroaction « positive » par bénéfique et « négative » par nuisible (c'est l'inverse : boule de neige vs régulation/homéostasie) ; 2) Confondre techniques d'entretien (Abric, Rogers) et dispositifs dialogiques du travail (sosie, autoconfrontation) ; 3) Assimiler la posture du « grand naïf » semi-directif à un audit RPS fermé ou la congruence à de la sympathie ; 4) Réduire le dialogue clinique à « vider son sac » consensuellement alors qu'il organise le dissensus (coopération conflictuelle).",
  },
  {
    id: "pst108-s9",
    unitId: "pst108",
    seanceId: "pst108-s9",
    coursNum: 9,
    badge: "PST108 · Cours 9 (21/11/2026 · F. Valls)",
    titre: "Sociologie de la critique & Économies de la grandeur (Boltanski, Thévenot & Chiapello)",
    filConducteur:
      "Dans les disputes au travail devant témoins (public de Goffman), les personnes justifient leurs actes ici et maintenant sans surplomb en montant en généralité (désingularisation), en s'appuyant sur des objets matériels et en exerçant leur plasticité entre les 7 Cités pour bâtir un compromis juste.",
    ceQuIlFautSavoir: [
      "Bascule épistémologique (Boltanski, Thévenot & Chiapello — EHESS) : passage de la sociologie critique (Bourdieu & Passeron, Les Héritiers) à la sociologie de la critique — on met provisoirement « au frigo » habitus, statut et passé pour observer en situation les logiques argumentatives, les mots et les objets (comme Garfinkel dans Une conversation fatale).",
      "Montée en généralité & Couple Juste/Justesse : d'après l'enquête sur les lettres de cadres au Monde (Boltanski, Darré & Schiltz, 1984), convaincre suppose de se désingulariser (défendre l'intérêt du collectif) avec une position à la fois juste (valeurs) et douée de justesse (coïncidence contextuelle). Brandir un objet (agenda, photo de famille, fiches d'incidents) donne de la consistance à l'argument.",
      "Les 7 Cités / Mondes (De la justification 1991 + Le Nouvel Esprit du capitalisme 1999) : 1) Inspiré (Saint Augustin), 2) Domestique (Bossuet), 3) Opinion/Renom (Hobbes, Le Léviathan), 4) Civique (Rousseau), 5) Marchand (Adam Smith), 6) Industriel (Saint-Simon, ~80 % des organisations), 7) Par Projets/Réseau (Chiapello 1999, sans classique ancien). Nul ne vit dans un seul monde (« vivre dans un seul monde, c'est une secte »).",
      "Coût du grand (John Rawls), Plasticité & 3 Études de cas : être grand n'est légitime que si cela coûte un sacrifice profitant aux petits ; la compétence clé est la plasticité entre mondes pour forger un compromis (≠ compromission ni esquive). Illustré par Picasso (15 000 €), l'Inuit, la photo du cadre licencié, la chaîne de fûts (6 bascules jusqu'au délégué en commission paritaire), Cécile V. professeure de musique (ex-sujet d'examen : notes vs A/B) et les fromagers normands (geste du mouleur vs robot / Django Reinhardt).",
    ],
    ceQuIlFautRetenir: [
      "« C'est l'employeur qui embauche, mais ce sont les collègues qui intègrent » : la coordination en collectif est toujours incertaine et se négocie par la justification.",
      "Les 6 auteurs canoniques des 6 Cités : Saint Augustin (Inspiré), Bossuet (Domestique), Hobbes (Opinion), Rousseau (Civique), Adam Smith (Marchand), Saint-Simon (Industriel) + 7e Cité par projets (Boltanski & Chiapello, 1999).",
      "Formule d'investissement (John Rawls) : une position de « grand » n'a de poids que si elle coûte un effort (renoncer au secret en opinion, partager son réseau en projet, détachement en marchand) et bénéficie aux petits.",
      "Consignes examen 1h00 Valls : pas de liste de mots fournie — maîtriser l'architecture des 7 logiques, rester strictement collé aux données du texte (ne jamais inventer la suite), justifier son interprétation et ouvrir sur Ghiglione, Garfinkel et Goffman.",
    ],
    auteursCles: [
      {
        nom: "Luc Boltanski & Laurent Thévenot",
        apport: "De la justification : les économies de la grandeur (1991) — sociologie de la critique, 6 Cités, montée en généralité, objets, épreuves et compromis.",
      },
      {
        nom: "Luc Boltanski & Ève Chiapello",
        apport: "Le Nouvel Esprit du capitalisme (1999) — 7e Cité par projets (réseau, mobilité, partenariat, employabilité offerte aux autres).",
      },
      {
        nom: "Les 6 classiques + John Rawls",
        apport: "Saint Augustin, Bossuet, Hobbes (Léviathan), Rousseau, Adam Smith, Saint-Simon ; John Rawls (principe de différence / coût du grand bénéficiant au petit).",
      },
      {
        nom: "Ghiglione, Garfinkel & Goffman (Fil rouge Valls)",
        apport: "Même unité d'analyse : séquences d'interaction situées ici et maintenant sans surplomb (contrat, brèches, face et public témoin).",
      },
    ],
    conceptsCles: [
      {
        terme: "Montée en généralité (Désingularisation)",
        definitionCourte: "Sortir de la plainte individuelle pour inscrire son désaccord dans l'intérêt du collectif (enquête des lettres au Monde, 1984).",
      },
      {
        terme: "Juste vs Justesse",
        definitionCourte: "Double exigence de toute dispute légitime : défendre une norme juste et coïncider avec la situation concrète ici et maintenant.",
      },
      {
        terme: "Formule d'investissement (Coût du Grand)",
        definitionCourte: "Sacrifice requis pour accéder à l'état de grand dans une cité, légitimé par son bénéfice pour les petits (Rawls).",
      },
      {
        terme: "Plasticité & Compromis (≠ Compromission / Esquive)",
        definitionCourte: "Compétence à agir dans plusieurs mondes pour bâtir un pont d'arguments et d'objets sauvant la face de chacun sans nier le conflit.",
      },
    ],
    piegeExamen:
      "Pièges sanctionnés (Bloc 1h00 M. Valls) : 1) Inventer la suite d'une étude de cas au lieu de rester collé aux données du texte (il est parfaitement légitime de conclure qu'aucun compromis n'est possible en l'état) ; 2) Confondre sociologie critique (Bourdieu) et sociologie de la critique (Boltanski & Thévenot) ; 3) Oublier le rôle matériel des objets (fût, agenda, fiches, photo) dans la dispute ; 4) Confondre compromis, compromission et simple esquive (relativisation fragile).",
  },
  {
    id: "pst108-s10",
    unitId: "pst108",
    seanceId: "pst108-s10",
    coursNum: 10,
    badge: "PST108 · Cours 10 (27/11/2026 · V. Marot)",
    titre: "Dialogisme (Bakhtine / Vygotski), Autoconfrontation Croisée & Posture Clinique",
    filConducteur:
      "En clinique de l'activité (Duboscq & Clot, 2010), le dialogue n'est pas un simple recueil d'informations mais une activité à part entière qui relie polyphonie (Bakhtine) et développement inter → intrapsychique (Vygotski) pour transformer le travail et accroître le pouvoir d'agir.",
    ceQuIlFautSavoir: [
      "Fondements Bakhtine & Vygotski (Duboscq & Clot, 2010, RAC 4-2) : chez Bakhtine (Esthétique de la création verbale, 1984), le sujet est inachevé et traversé par une polyphonie de voix (Dostoïevski) ; chez Vygotski, ce qui s'élabore en interpsychique devient une ressource intrapsychique puis réoriente l'action pratique. Le dialogue a un double statut : objet ET instrument de l'intervention.",
      "4 caractéristiques du dialogue (Duboscq & Clot, 2010) : (1) Dialogue réalisé vs Réel du dialogue (« Le dialogue réalisé n'a pas le monopole du réel du dialogue », p. 258 ; F. François : pas un manifeste et un caché, plutôt un « difficile à dire » ; conventions Traverso 2005) ; (2) 3 instances destinataires : Destinataire (pair), Surdestinataire transpersonnel (« grand dialogue » / destinataire de secours du métier) et Subdestinataire (« petit dialogue » intérieur) ; (3) Mouvement centripète (déjà-dit, tendance monologique) vs centrifuge (« centrifugeuse dialogique », Sandywell ; Ponzio : « le dialogue ne s'engage pas, il se subit ») ; (4) Conflictualité sociale ↔ psychique.",
      "Furet dialogique & Autoconfrontation croisée en 3 phases : le « furet dialogique » (objet-lien, Tosquelles 2003) est un objet concret qui frotte et résiste (casiers de tri chez Scheller 2001 ; panneaux béton 10 t chez Duboscq & Clot 2010). Le dispositif (communauté scientifique élargie Oddone → AC simple en ZPD puis AC croisée avec bivocalité et gestes kinémimiques [Cosnier] → Élargissement COPIL) se démarque des confrontations descriptives (Theureau, Vermersch — Cahour & Licoppe 2010).",
      "5 effets, modestie clinique & 7 questions d'intervention : effets psychique (développement ≠ simple prise de conscience), pratique, collectif (enrichissement du genre par le dialogue sur les styles), organisationnel et santé/pouvoir d'agir. Le clinicien n'est pas un auditeur qui collecte des infos ou impose des « bonnes pratiques » : il organise les conditions méthodologiques du dialogue à l'aide de 7 questions clés (dénaturaliser, arbitrages, controverse, réel de l'activité, dialogue intérieur, possibles, élargissement des destinataires).",
    ],
    ceQuIlFautRetenir: [
      "« Le dialogue réalisé n'a pas le monopole du réel du dialogue » (Duboscq & Clot, 2010, p. 258) : coder silences, hésitations et paraverbal, sans jamais chercher un « contenu latent » psychanalytique.",
      "Les 3 instances bakhtiniennes : Destinataire (interpersonnel) · Surdestinataire (transpersonnel : le métier) · Subdestinataire (intrapersonnel : soi-même). Seul le surdestinataire fait passer du conflit de personnes à la controverse sur les critères.",
      "« Plus c'est difficile à dire, à expliquer et à représenter, plus vous avez un beau furet dialogique » : le mouvement centrifuge (pas-encore-dit) s'oppose au mouvement centripète (tendance monologique).",
      "Précision lexicale Cnam : Bakhtine et Dejours parlent de « sujet » ; chez Clot, employer « professionnels » ou « opérateurs » (jamais « individu »). Et retenir la posture : « Nous sommes aussi notre outil, pas planqué derrière des grilles. »",
    ],
    auteursCles: [
      {
        nom: "Julie Duboscq & Yves Clot (2010)",
        apport: "L'autoconfrontation croisée comme instrument d'action au travers du dialogue (RAC, 4-2, pp. 255–286) — réel du dialogue, double statut objet/instrument, 5 effets et changements d'adresse.",
      },
      {
        nom: "Mikhaïl Bakhtine (1895–1975)",
        apport: "Esthétique de la création verbale (Gallimard, 1984) — polyphonie (voix plurielles, Dostoïevski), genre/style, surdestinataire et forces centripètes vs centrifuges.",
      },
      {
        nom: "Lev Vygotski",
        apport: "Loi du développement culturel (interpsychique → intrapsychique), Zone Proximale de Développement (ZPD) et dialogue comme instrument psychologique.",
      },
      {
        nom: "Livia Scheller (2001) & Miossec–Simonet (2019)",
        apport: "Terrain La Poste (casiers de tri en autoconfrontation croisée : furet dialogique) et élargissement du dialogue vers le COPIL / concepteurs.",
      },
    ],
    conceptsCles: [
      {
        terme: "Réel du dialogue (≠ Dialogue réalisé)",
        definitionCourte: "Inclut ce qui reste à dire, difficile à dire, les voix intérieures, hésitations et possibilités non réalisées au-delà des seuls énoncés verbaux.",
      },
      {
        terme: "Surdestinataire / Destinataire / Subdestinataire",
        definitionCourte: "Les 3 instances de tout dialogue professionnel : le métier (transpersonnel), le pair immédiat (interpersonnel) et le dialogue intérieur (intrapersonnel).",
      },
      {
        terme: "Mouvement centripète vs centrifuge",
        definitionCourte: "Fermeture sur le déjà-dit et la tendance monologique (centripète) versus exploration du pas-encore-dit et dynamique développementale (centrifuge).",
      },
      {
        terme: "Furet dialogique",
        definitionCourte: "Objet concret du travail qui résiste, frotte et résiste aux explications évidentes, servant de médiateur pour lancer la controverse professionnelle.",
      },
      {
        terme: "Changement d'adresse (Variation des destinataires)",
        definitionCourte: "Passage successif du chercheur au pair puis au collectif élargi, qui transforme l'objet du discours et institue de nouvelles possibilités d'action.",
      },
    ],
    piegeExamen:
      "Pièges éliminatoires (Bloc 1h00 Mme Marot) : 1) Confondre le dialogue clinique avec un espace d'expression de ressentis ou un consensus mou (il porte sur un objet concret résistant et s'appuie sur la conflictualité centrifuge) ; 2) Dire que le clinicien cherche un « contenu latent » (confusion psychanalyse / clinique de l'activité) ; 3) Réduire l'effet psychique à une simple « prise de conscience » au lieu d'un développement ; 4) Utiliser « individu » dans une copie Clot au lieu de « professionnel » ou « opérateur ».",
  },
  {
    id: "pst108-s11",
    unitId: "pst108",
    seanceId: "pst108-s11",
    coursNum: 11,
    badge: "PST108 · Cours 11 (09/12/2026 · É. Lucy)",
    titre: "Reconnaissance (Honneth, Phatique & Visagéité), Ateliers Searle / Habermas, Examen 1h00 & Marché Linguistique (Bourdieu)",
    filConducteur:
      "Expérimenter et « bricoler » librement les 4 grandes grilles du performatif (« Dire, c'est faire ») sur des corpus réels de travail : reconnaissance et visagéité (Honneth, Malinowski, Deleuze & Guattari), actes directs/indirects (Austin/Searle), agir communicationnel et entente transcendantale (Habermas) et marché linguistique (Bourdieu : champ, valeur fiduciaire, illusio, obsequium).",
    ceQuIlFautSavoir: [
      "Axel Honneth, Phatique & Visagéité : le performatif dit « reconnais-moi, je te reconnais » ; des dispositifs d'invisibilité figurative (regard qui passe à travers : le noble et le serviteur, le garçon de café distingué de Sartre/Valls) engendrent une invisibilité effective. Connaître (Erkennen) ≠ reconnaître (Anerkennen), qui est une allégorie d'action morale instituant le sujet dès l'enfance. Ce jeu repose sur le phatique (Bronisław Malinowski, 1925), l'hexis (Bourdieu) et la visagéité (Deleuze & Guattari, Mille Plateaux, p. 210 — illustrée par les troubles du spectre autistique, les 3 bonjours du directeur de Cécile, le ghosting et le SAMU social).",
      "Atelier Clinique n°1 (Searle & Actes indirects) : sur la Charte de bonne conduite (Cécile), au-delà du promissif, il s'agit d'un déclaratif général managérial contenant des sous-directifs. Sur le Verbatim M. Z / Mme C (Mylène, nov. 2020), toujours distinguer acte direct et acte indirect : « Cette période est dure, autant que la dernière fois » (assertif direct + déclaratif masqué), énoncé 37 rupture conventionnelle (affrontement de deux déclaratifs + reconnaissance juridique), énoncé 38 « Ah d'accord » (expressif direct de sidération mais piège déclaratif retournable juridiquement). Figure littéraire du Support écrit : la prétérition.",
      "Atelier Clinique n°2 (Habermas) & Entente transcendantale : sur la Brochure diffusée en salle de repas (Jennifer), les 4 actions (stratégique, normative, dramatique, téléologique) et les 3 niveaux (agir communicationnel, monde vécu, monde commun) + sincérité dans l'action (Elizabeth Anscombe). Clarification décisive sur l'entente (La Pensée postmétaphysique) : ce n'est pas un consensus conscient sur un point précis, mais une dimension transcendantale qui nous embarque dès qu'on entre dans le langage.",
      "Pierre Bourdieu & Marché linguistique : (Disposition + Capital) × Champ = Habitus (La Révolution Manet). Le discours croise habitus linguistique (technique + social) et marché (formation des prix) ; le performatif fixe la valeur fiduciaire (comme un billet de banque ou le bitcoin : Urbi et Orbi, Hollande, stagiaire vs manager ouvrant la réunion) grâce à la croyance doxique, l'illusio (ludus, fiction du jeu) et l'obsequium (Spinoza, 1660 ; Homo academicus, 1984 ; rites d'institution). Illustrations : Le Goût des autres (Bacri) et l'article d'É. Lucy sur les conditions performatives de l'insulte.",
    ],
    ceQuIlFautRetenir: [
      "Format officiel confirmé pour la sous-épreuve d'examen 1h00 Lucy (01:26:59–01:33:16) : une situation langagière équivalente (dialogue ou charte) avec LIBERTÉ TOTALE de grille (1 seule des 4 grilles — Austin/Searle, Honneth, Habermas ou Bourdieu — suffit déjà très bien ; croisement possible ; Cassin bonus ; Chomsky hors programme).",
      "Méthode Searle sur un verbatim : ne jamais regrouper les assertifs/directifs par paquets ; classer énoncé par énoncé dans l'ordre du dialogue (tableau de Cécile : direction d'ajustement, sincérité, satisfaction, direct vs indirect) puis dégager les enjeux de statut.",
      "Clarification capitale sur les 3 registres d'Honneth (juridique, affectif, social) : inutile de plaquer les 3 de force ; repérer ce qui domine et assumer le « bricolage » conceptuel clinique.",
      "Adage bourdieusien central (Support p. 6) : « Ce sont les conditions sociales qui confèrent du pouvoir aux mots, et non une forme linguistique » — toujours commencer par identifier dans quel champ et de quelle place parle le locuteur.",
    ],
    auteursCles: [
      {
        nom: "Axel Honneth, Bronisław Malinowski (1925) & Gilles Deleuze / Félix Guattari (1980)",
        apport: "Invisibilité figurative/effective, connaître ≠ reconnaître et allégorie morale (Honneth) ; fonction phatique (Malinowski) ; traits de visagéité indexant les signifiants (Mille Plateaux, p. 210).",
      },
      {
        nom: "John L. Austin (1962) & John R. Searle (1973, 1979)",
        apport: "Performatif, 3 actes simultanés, 5 catégories illocutoires, actes de langage indirects (« vous me marchez sur le pied ») et figure de la prétérition.",
      },
      {
        nom: "Jürgen Habermas (1981, 1988) & Elizabeth Anscombe (1957)",
        apport: "3 niveaux (agir comm., monde vécu, monde commun), 4 actions (stratégique, normative, dramatique, téléologique), entente transcendantale (La Pensée postmétaphysique) et sincérité dans l'action (L'Intention).",
      },
      {
        nom: "Pierre Bourdieu (1977, 1982, 1984) & Baruch Spinoza (1660)",
        apport: "(Disposition + Capital) × Champ = Habitus, marché linguistique, valeur fiduciaire, croyance doxique, illusio, obsequium (Tractatus Politicus), rites d'institution et Homo academicus.",
      },
      {
        nom: "M. Éric Lucy (Cnam)",
        apport: "Applications cliniques : Discussions et reconnaissance en SAMU social et Conditions sociales de l'efficacité performative de l'insulte (retourner l'insulte vers l'entente habermassienne).",
      },
    ],
    conceptsCles: [
      {
        terme: "Phatique (Malinowski) & Visagéité (Deleuze/Guattari)",
        definitionCourte: "Gestes, regards, salutations et traits du visage sans contenu informatif propre qui indexent le sens des mots et instituent la reconnaissance morale (défi clinique dans les TSA).",
      },
      {
        terme: "Actes directs vs indirects & Affrontement de déclaratifs (Searle)",
        definitionCourte: "Écart entre sens littéral (expressif « Ah d'accord » ou assertif Covid) et portée pragmatique/juridique masquée (déclaratif d'accord ou licenciement déguisé dans le verbatim M. Z/Mme C).",
      },
      {
        terme: "Entente transcendantale & Validité consensuelle (Habermas)",
        definitionCourte: "Dimension qui préexiste et dépasse nos intentions conscientes : dès qu'on entre dans le langage, la raison inhérente à la communication nous engage dans le pari de l'entente.",
      },
      {
        terme: "Marché linguistique & Valeur fiduciaire (Bourdieu)",
        definitionCourte: "Système de formation des prix symboliques où une parole (Urbi et Orbi, ouverture de réunion) ne vaut comme monnaie que parce que la place du locuteur dans le champ est collectivement accréditée.",
      },
      {
        terme: "Illusio (doxique) & Obsequium (Spinoza / Bourdieu)",
        definitionCourte: "Adhésion originaire allant de soi à la fiction des règles du jeu (illusio) et obéissance rituelle indiscutée aux institutions (obsequium) qui fondent l'efficacité des actes performatifs.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés (Bloc 1h00 Lucy) : 1) Croire qu'il faut plaquer les 3 registres d'Honneth ou les 4 grilles de force (liberté totale, 1 grille solide suffit) ; 2) Regrouper un verbatim Searle par catégories au lieu de le suivre énoncé par énoncé ; 3) Réduire l'entente d'Habermas à un consensus conscient négocié ; 4) Expliquer la force d'un performatif par la seule grammaire en oubliant les conditions sociales du champ, l'illusio et l'obsequium (Bourdieu).",
  },
  {
    id: "pst108-s12",
    unitId: "pst108",
    seanceId: "pst108-s12",
    coursNum: 12,
    badge: "PST108 · Cours 12 (10/12/2026 · V. Marot · Clôture 5/5)",
    titre: "Dispositifs d'Entretien en Clinique de l'Activité (2/2) : Scheller (2001, La Poste) & Instruction au Sosie (Clot, 1995b, Le Trompettiste)",
    filConducteur:
      "Passer de la théorie dialogique (Cours 10) à deux démonstrations cliniques opérationnelles — l'autoconfrontation croisée à La Poste (Scheller, 2001) et l'instruction au sosie du trompettiste (Clot, 1995b) — pour prouver comment la mise à l'épreuve par le dialogue déplace les attributions causales, crée des « résidus transformationnels » et ouvre une Zone de Développement Potentiel (ZDP).",
    ceQuIlFautSavoir: [
      "Culture des revues & Méthode de copie : Un même auteur adapte son écriture selon la revue (ex. Travailler, revue de psychodynamique du travail, plus pédagogique et moins jargonneuse que Le Travail humain). En copie d'examen (1h00 Marot), appliquer la gymnastique « 1) Penser → 2) Réfléchir → 3) Écrire » et toujours relier Contexte + Auteur + Concept & sens + Illustration issue des textes (rouleurs de La Poste, trompettiste).",
      "Étude de cas n°1 — Livia Scheller (2001, Travailler n°6, pp. 71–88) : Face à une commande de La Poste sur l'inaptitude et le recrutement, les cliniciens « retournent la chaussette » (image en négatif) pour analyser la genèse subjective et collective de l'aptitude (posture dialogique / Bakhtine, clinique de l'activité / dispute professionnelle, genre collectif vs style individuel). Dispositif en 3 phases (filmage + choix conjoint → autoconfrontation simple → autoconfrontation croisée titulaire Mme J. / jeune rouleur M. C.).",
      "Les 4 résultats & 4 fonctions du dialogue chez Scheller : (1) Mémoire collective (astuce des baguettes/réglettes retournées avec codage couleur rose/bleu/jaune/vert) ; (2) Résistance & transformation (double lecture : résistance du réel + résistance dialogique en dispute) ; (3) Résidus transformationnels (excédents durables : postes de facteurs de secteur + scénario négocié aux 35h accepté par la direction) ; (4) Développement collectif. Le chercheur « attrape au vol » l'implicite (pp. 77–78) pour créer du frottement — tout en gardant la lucidité de terrain (« dans le meilleur des cas ! »).",
      "Étude de cas n°2 — L'Instruction au Sosie (Clot, 1995b, Société française n°53) : Méthode créée par Ivar Oddone (usine Fiat / Turin, années 1970) et déplacée par Clot au Cnam (appuis Henri Wallon sur les aptitudes et Lev Vygotski sur la conscience comme « contact social avec soi-même »). Le psychologue incarne TOUJOURS le sosie (avec intention clinique), tutoie le sujet et explore 4 domaines (tâche, pairs, hiérarchie, organisations formelles & informelles), suivi de la retranscription/analyse écrite par le professionnel (7 étapes vécues par Mme Marot au Cnam : pause d'1 mois et demi, black-out / angle mort).",
    ],
    ceQuIlFautRetenir: [
      "Consigne exacte de l'instruction au sosie (à citer mot pour mot) : « Suppose que je sois ton sosie et que demain je me retrouve en situation de devoir te remplacer dans ton travail. Quelles sont les instructions que tu voudrais me transmettre afin que personne ne s'avise de la substitution ? » — privilégier le « comment » sur le « pourquoi » et le tutoiement réciproque (« je parle de moi en disant tu »).",
      "Les 7 moments de la vignette du trompettiste doublure (Clot, 1995b) : (1) Situation initiale (doutes/insuffisances) → (2) Instruction au sosie (contraste confiance du collègue vs jugement négatif) → (3) Travail de l'écrit (minimisation & utopie de la perfection) → ★ (4) POINT DE BASCULE : changement de sens & suspension de l'attribution causale → (5) Reprise de la question du sosie sur le matériel → (6) Acceptation d'essayer l'instrument d'un collègue → (7) Expérimentation : disparition des difficultés techniques et retour de l'« excitation d'enfant ».",
      "Équivalence terminologique confirmée par Mme Marot : « Zone de développement potentiel » (ZDP, traduction Clot), « zone proximale de développement » (ZPD) et « zone de proche développement » désignent exactement le MÊME concept vygotskien.",
      "Comparatif terrain : l'instruction au sosie (audio seul, souple, faisable en individuel) diffère de l'autoconfrontation croisée vidéo (très coûteuse, exige un climat sécurisé sinon la phase collective échoue) et du bilan de compétences classique (trop conscient/solitaire : sans tiers dialogique, « on ne va pas là où il faudrait aller »).",
    ],
    auteursCles: [
      {
        nom: "Livia Scheller (2001)",
        apport: "« L'expérience du travail dans le cadre dialogique » (Travailler n°6, pp. 71–88) : retournement inaptitude → aptitude à La Poste, baguettes retournées, résistance du rouleur M. C. et résidus transformationnels.",
      },
      {
        nom: "Yves Clot (1995b)",
        apport: "« L'échange avec un “sosie” pour penser l'expérience : un essai » (Société française n°53, pp. 51–55) : double triade vivante, vignette du trompettiste doublure, compétence-sens ↔ compétence-efficience et ZDP.",
      },
      {
        nom: "Ivar Oddone (années 1970, Fiat / Turin)",
        apport: "Créateur de la méthode d'instruction au sosie en séminaires de formation ouvrière et du découpage en 4 domaines d'expérience professionnelle.",
      },
      {
        nom: "Henri Wallon & André Leroi-Gourhan (cités par Clot, 1995b)",
        apport: "Wallon : l'usage d'aptitudes éminentes dépend des conflits intérieurs et du destin de vie ; Leroi-Gourhan : « On n'emprunte souvent que ce qu'on se disposait à inventer ».",
      },
      {
        nom: "Mikhaïl Bakhtine (1984) & Lev Vygotski (1930, 1934)",
        apport: "Bakhtine : polyphonie, exotopie (l'autre reste en dehors de moi) et autorialité ; Vygotski : 3 principes de méthode (processus, genèse, formes fossilisées), conscience comme contact social avec soi-même et ZDP = ZPD.",
      },
    ],
    conceptsCles: [
      {
        terme: "Retournement de la commande (inaptitude → aptitude)",
        definitionCourte: "Geste clinique consistant à « retourner la chaussette » : passer d'une logique « problème » (facteurs d'inaptitude) à l'étude de la genèse subjective et collective de l'aptitude au métier.",
      },
      {
        terme: "Résidus transformationnels (Scheller, 2001)",
        definitionCourte: "Excédents faisant trace dans l'après-coup d'un dispositif dialogique : nouvelles pratiques et réorganisations durables (postes de facteurs de secteur, scénario collectif des 35h).",
      },
      {
        terme: "Instruction au sosie & Tutoiement (« tu »)",
        definitionCourte: "Dispositif dialogique en deux temps (oral avec le psychologue-sosie sur 4 domaines + retranscription/analyse écrite) où parler de soi en disant « tu » rend son expérience étrangère et élaborable.",
      },
      {
        terme: "Suspension de l'attribution causale (point de bascule)",
        definitionCourte: "Moment critique où le trompettiste cesse d'imputer ses difficultés à ses seules insuffisances personnelles, libérant une disponibilité psychique pour envisager d'autres facteurs (le matériel).",
      },
      {
        terme: "Zone de Développement Potentiel (ZDP = ZPD)",
        definitionCourte: "Espace d'ouverture et de transit (Vygotski / Clot) suscité par le passage interpsychique → intrapsychique → interpsychique qui rend possibles de nouvelles solutions d'action.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés (Clôture Bloc 1h00 Marot) : 1) Croire que le sosie est un collègue pendant que le psy observe (le sosie est TOUJOURS le psychologue/chercheur) ; 2) Confondre l'« autoconfrontation » au sens large dans Clot 1995b (confrontation à soi par le sosie et l'écrit) avec l'autoconfrontation vidéo croisée ; 3) Idéaliser la transformation organisationnelle en oubliant les conditions de sécurisation du climat (« dans le meilleur des cas ») ; 4) Réciter des concepts sans illustration textuelle précise (rouleurs, baguettes, trompettiste).",
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SYNTHÈSE GLOBALE UE & SÉANCE 1
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-global",
    unitId: "pst123",
    badge: "PST123 · L'Essentiel de l'UE",
    titre: "Les notions d'identité en sciences de l'homme",
    filConducteur:
      "L'identité professionnelle n'est jamais une étiquette figée : elle est le produit dynamique d'une double transaction (biographique et relationnelle) au cœur des rapports de socialisation et de reconnaissance.",
    ceQuIlFautSavoir: [
      "Le paradoxe identitaire (Raphaël Enthoven) pose que « l'identité est ce par quoi je suis unique tout en faisant comme tout le monde » : elle articule mêmeté (idem) et ipséité (ipse, Ricœur).",
      "Claude Dubar théorise l'identité comme la résultante à la fois stable et provisoire d'une double transaction : la transaction biographique (identité pour soi, dans le temps) et la transaction relationnelle (identité pour autrui, dans l'espace social).",
      "Renaud Sainsaulieu démontre que l'atelier et l'entreprise sont des lieux de socialisation secondaire produisant 4 logiques identitaires selon l'accès au pouvoir : Fusion, Négociation, Affinités et Retrait.",
      "Pierre Bourdieu, Erving Goffman, Howard Becker et Robert Castel éclairent les mécanismes d'incorporation (habitus), de mise en scène (stigmate, face), d'étiquetage déviant et de désaffiliation sociale.",
    ],
    ceQuIlFautRetenir: [
      "Matrice de Claude Dubar : Axe diachronique/temporel = Transaction biographique (Actes d'appartenance : qui je veux être) × Axe synchronique/relationnel = Transaction relationnelle (Actes d'attribution : qui l'institution dit que je suis).",
      "Les 4 modèles de Sainsaulieu : 1) Fusionnel (solidarité de masse, peu de pouvoir individuel), 2) Négociateur (métier qualifié, débat d'experts), 3) Affinitaire (mobilité/carrière, réseaux sélectifs), 4) Retrait (investissement hors travail, soumission instrumentale).",
      "Double vérité du travail (Bourdieu) : Vérité objective d'exploitation économique + Vérité subjective d'investissement de soi et de profit symbolique.",
      "Les 3 zones de cohésion sociale (Robert Castel) : Zone d'intégration → Zone de vulnérabilité → Zone de désaffiliation (double décrochage travail + réseau relationnel).",
    ],
    auteursCles: [
      {
        nom: "Claude Dubar",
        apport: "La socialisation : double transaction (biographique / relationnelle) et 4 formes identitaires.",
      },
      {
        nom: "Renaud Sainsaulieu",
        apport: "L'identité au travail (1977) : les 4 modèles culturels de relations de pouvoir en organisation.",
      },
      {
        nom: "Pierre Bourdieu",
        apport: "Habitus, champ, capitaux (économique, culturel, social, symbolique) et double vérité du travail.",
      },
      {
        nom: "Erving Goffman & Howard Becker",
        apport: "Interactionnisme symbolique : dramaturgie sociale, stigmate, institution totale (Goffman) et théorie de l'étiquetage / carrière déviante (Becker).",
      },
      {
        nom: "Robert Castel & Serge Paugam",
        apport: "Métamorphoses de la question sociale : effritement de la société salariale, vulnérabilité et désaffiliation.",
      },
    ],
    conceptsCles: [
      {
        terme: "Double transaction (Dubar)",
        definitionCourte: "Articulation entre transaction interne/biographique (pour soi) et transaction externe/relationnelle (pour autrui).",
      },
      {
        terme: "Actes d'attribution vs appartenance",
        definitionCourte: "Catégories imposées par les institutions (attribution) vs revendications identitaires du sujet (appartenance).",
      },
      {
        terme: "Habitus (Bourdieu)",
        definitionCourte: "Système de dispositions durables et transposables (« histoire incorporée ») générant les pratiques.",
      },
      {
        terme: "Stigmate (Goffman)",
        definitionCourte: "Attribut jetant un discrédit profond dans l'interaction entre normaux et stigmatisés (stigmate visible ou discréditable).",
      },
      {
        terme: "Désaffiliation (Castel)",
        definitionCourte: "Processus dynamique de rupture conjointe du lien salarial et des supports relationnels de proximité.",
      },
    ],
    piegeExamen:
      "En PST123 (Mme Lucy), ne jamais confondre l'axe biographique (pour soi / actes d'appartenance / continuité-rupture) avec l'axe relationnel (pour autrui / actes d'attribution / reconnaissance-non-reconnaissance) chez Claude Dubar.",
  },
  {
    id: "pst123-s1",
    unitId: "pst123",
    seanceId: "pst123-s1",
    coursNum: 1,
    badge: "PST123 · Cours 1 (É. Lucy)",
    titre: "Cadrage Pédagogique — Les 12 Auteurs & Matrices de l'Identité",
    filConducteur:
      "Du paradoxe philosophique d'Enthoven aux grilles sociologiques de Dubar, Bourdieu et Sainsaulieu : comment la société s'incorpore dans l'individu et comment l'individu négocie son identité.",
    ceQuIlFautSavoir: [
      "Le programme officiel de M. Éric Lucy mobilise 12 auteurs fondamentaux : Piaget, Durkheim, Parsons, Kardiner, Weber, Becker, Merton, Rosenthal, Jakobson, Goffman, Bourdieu et Dubar.",
      "La socialisation primaire (enfance, famille — Durkheim, Kardiner) construit la personnalité de base, mais la socialisation secondaire (école, travail — Dubar, Sainsaulieu) permet des remaniements et des conversions identitaires.",
      "Les prophéties autoréalisatrices (Merton) et l'effet Pygmalion (Rosenthal & Jacobson) montrent comment le regard et l'étiquetage d'autrui (Becker) fabriquent concrètement la trajectoire du sujet.",
      "La division Anomie (Durkheim : défaut de règles) vs Anomie (Merton : disjonction entre buts culturels de réussite et moyens légitimes d'y accéder) explique les conduites d'adaptation sociale.",
    ],
    ceQuIlFautRetenir: [
      "Accroche de dissertation (Enthoven) : « C'est moi, mais je fais comme tout le monde » — l'identité est une tension dialectique entre singularité et conformité sociale.",
      "Typologie de Merton (5 modes d'adaptation) : Conformisme, Innovation, Ritualisme, Évasion, Rébellion.",
      "Effet Pygmalion (Rosenthal & Jacobson) : Les attentes positives ou négatives de l'institution transforment les performances réelles des sujets (acte d'attribution puissant).",
      "Grille d'analyse clinique Option B : Face à un cas d'entreprise, identifier systématiquement 1) l'identité héritée/visée (biographique), 2) le jugement de l'organisation (relationnel) et 3) le modèle de Sainsaulieu mobilisé.",
    ],
    auteursCles: [
      {
        nom: "Émile Durkheim & Talcott Parsons",
        apport: "Holisme et fonctionnalisme : fait social, solidarité mécanique/organique et intériorisation des normes/rôles.",
      },
      {
        nom: "Robert K. Merton & Robert Rosenthal",
        apport: "Anomie structurelle, prophétie autoréalisatrice et effet Pygmalion en milieu scolaire et professionnel.",
      },
      {
        nom: "Erving Goffman & Howard Becker",
        apport: "Mise en scène de la vie quotidienne, préservation de la face et carrière déviante par étiquetage.",
      },
      {
        nom: "Claude Dubar & Pierre Bourdieu",
        apport: "Grille de la double transaction identitaire et sociologie de l'habitus et de la violence symbolique.",
      },
    ],
    conceptsCles: [
      {
        terme: "Socialisation primaire / secondaire",
        definitionCourte: "Incorporation initiale des repères dans l'enfance (primaire) vs apprentissage de mondes spécialisés adultes (secondaire).",
      },
      {
        terme: "Prophétie autoréalisatrice",
        definitionCourte: "Définition fausse d'une situation évoquant un comportement nouveau qui rend vraie la conception initialement fausse (Merton).",
      },
      {
        terme: "Personnalité de base (Kardiner)",
        definitionCourte: "Configuration psychologique commune aux membres d'une même culture, forgée par les institutions primaires.",
      },
      {
        terme: "Double vérité du travail",
        definitionCourte: "Coexistence chez Bourdieu de la contrainte d'exploitation objective et de l'investissement subjectif dans le jeu (illusio).",
      },
    ],
    piegeExamen:
      "Pour obtenir 16+/20 avec Mme Lucy, bannir tout vocabulaire psychologique vague (« il se sent mal », « il manque de confiance ») et le traduire en concepts sociologiques stricts (« dissonance entre acte d'attribution et d'appartenance », « modèle du retrait », « violence symbolique »).",
  },
  {
    id: "pst123-s2",
    unitId: "pst123",
    seanceId: "pst123-s2",
    coursNum: 2,
    badge: "PST123 · Cours 2 (27/10/2026)",
    titre: "Tour de Table, Présentation de l'UE & Posture (« D'où l'on parle »)",
    filConducteur:
      "Séance introductive et relationnelle : présentations des auditeurs, explicitation de « d'où l'on parle » et prise de contact sans matière théorique nouvelle pour l'examen.",
    ceQuIlFautSavoir: [
      "Séance de rentrée avec Dr. Prisca Lutumba dédiée au tour de table, au recueil des parcours et à l'organisation de l'UE.",
      "Le principe de l'énonciation située : expliciter « d'où l'on parle » pour conscientiser ses représentations et ses préjugés préalables avant d'aborder les situations réelles.",
      "Cette séance ne comporte aucun modèle théorique nouveau ni auteur à mémoriser pour l'épreuve écrite.",
      "La matière académique dense débute au Cours 3 (séance du 3 novembre 2026).",
    ],
    ceQuIlFautRetenir: [
      "Séance de cadrage et de transition : aucune question d'examen direct sur ce cours.",
      "Repère méthodologique : toujours expliciter sa posture et son cadre de référence en début d'entretien.",
      "Les révisions portent sur le Cours 1 (matrices de l'identité) et le Cours 3 (histoire épistémologique et déontologie).",
      "Consigne : prise en main de l'espace Moodle et des textes de cadrage.",
    ],
    auteursCles: [
      {
        nom: "Dr. Prisca Lutumba",
        apport: "Cadrage de la webconférence et animation du tour de table des auditeurs.",
      },
    ],
    conceptsCles: [
      {
        terme: "« D'où l'on parle »",
        definitionCourte: "Conscientisation par le clinicien de sa position sociale, de son parcours et de ses biais préalables.",
      },
    ],
    piegeExamen:
      "Ne pas chercher de modèle ou de théorie sur ce Cours 2 : c'était une séance de prise de contact et de présentations mutuelles sans contenu sanctionné à l'examen.",
  },
  {
    id: "pst123-s3",
    unitId: "pst123",
    seanceId: "pst123-s3",
    coursNum: 3,
    badge: "PST123 · Cours 3 (03/11/2026)",
    titre: "Genèse Historique, Épistémologie & Professionnalisation du Psychologue",
    filConducteur:
      "De la métrologie psychotechnique des aptitudes (1879-1939) aux cliniques contemporaines du travail (Dejours, Clot, Bobillier-Chaumon) et au statut légal : comment la psychologie passe de l'adaptation de l'homme au poste à la transformation du travail réel pour préserver la santé.",
    ceQuIlFautSavoir: [
      "La discipline naît de la rencontre entre une psychologie cherchant sa légitimité académique par la méthode expérimentale (Wundt 1879 à Leipzig, Binet 1889 à la Sorbonne, psychologie différentielle de Galton et Cattell) et une industrie en pleine seconde révolution cherchant à maximiser son rendement (Taylor, OST, chronométrage, Münsterberg 1913).",
      "L'âge d'or de la psychotechnique (1914-1939, tests Yerkes Army Alpha/Beta en 1917, sélection des traminots par Lahy en 1908, création de l'INOP en 1928 par Piéron au 41 rue Gay-Lussac / Cnam) suscite une triple critique : scientifique (validité écologique faible des tests), syndicale (tri patronal et élimination) et humaine (homme-machine réactif).",
      "Le tournant des Trente Glorieuses (1945-1970) substitue la dynamique collective et l'analyse de l'activité à l'individu isolé : École des Relations Humaines (Mayo, Hawthorne), sociotechnique (Tavistock), autonomisation universitaire (Licence Lagache 1947) et naissance de l'Ergonomie de l'activité (Wisner au Cnam, couple prescrit/réel).",
      "De 1970 à nos jours, le chômage de masse (Jahoda, fonctions latentes de l'emploi) et la dégradation de la santé (Karasek, Siegrist, burn-out Maslach, harcèlement Hirigoyen) fondent les Cliniques du travail du Cnam (Dejours, Clot, Bobillier-Chaumon) et scellent la protection du titre (Loi du 25 juillet 1985, statut RPPS).",
    ],
    ceQuIlFautRetenir: [
      "Loi du 25 juillet 1985 (art. 44) & RPPS : Le psychologue est un professionnel de santé mentale indépendant issu des SHS ; le médecin ne lui prescrit ni son protocole d'intervention ni le nombre de séances.",
      "Distinction absolue des 4 démarches d'étayage : Supervision (outil individuel obligatoire d'élaboration sur son rapport intime au travail avec un tiers superviseur) vs APP (analyse collective d'équipe) vs Intervision (partage horizontal sans tiers) vs Régulation (traitement d'urgence des conflits d'équipe).",
      "Posture clinique Cnam vs traditions métriques du Nord : Refus du tout-quantitatif ; primat de la démarche qualitative au chevet de l'activité réelle, de la subjectivité et des arbitrages collectifs.",
      "Les 5 fonctions latentes de l'emploi (Marie Jahoda, Marienthal 1933) : Structuration du temps, contacts sociaux, buts collectifs transcendants, statut/identité sociale et activité régulière.",
    ],
    auteursCles: [
      {
        nom: "Dr. Prisca Lutumba & Thomas Le Bianic",
        apport: "Généalogie de la chaire Cnam : « savoir d'où l'on parle » pour refuser l'instrumentalisation du sujet et articuler droit et clinique.",
      },
      {
        nom: "Jean-Maurice Lahy & Henri Piéron",
        apport: "Pionniers de la psychotechnique française (sélection des traminots en 1908, laboratoire de la Sorbonne, création de l'INOP en 1928).",
      },
      {
        nom: "Marie Jahoda (Marienthal, 1933)",
        apport: "Étude fondatrice sur les dégâts psychosociaux du chômage et théorisation des 5 fonctions latentes structurantes de l'emploi.",
      },
      {
        nom: "Robert Karasek & Johannes Siegrist",
        apport: "Modèles d'évaluation du stress au travail : Demande-Contrôle-Support social (Job Strain) et Déséquilibre Effort-Récompense (DER / ERI).",
      },
    ],
    conceptsCles: [
      {
        terme: "Psychotechnique",
        definitionCourte: "Application des méthodes différentielles et métriques pour la sélection et l'orientation des travailleurs selon le postulat des aptitudes stables.",
      },
      {
        terme: "Fonctions latentes de l'emploi (Jahoda)",
        definitionCourte: "Bénéfices psychologiques indirects du travail : cadre temporel, liens sociaux élargis, statut, but commun et régularité d'activité.",
      },
      {
        terme: "Supervision clinique du psychologue",
        definitionCourte: "Espace réflexif obligatoire avec un tiers expert pour analyser ses résonances affectives, ses doutes éthiques et son implication face au réel.",
      },
      {
        terme: "Déséquilibre Effort-Récompense (Siegrist)",
        definitionCourte: "Pathologie du lien d'emploi résultant d'un effort élevé (contraintes, surinvestissement) non compensé par une reconnaissance adéquate.",
      },
    ],
    piegeExamen:
      "Ne jamais confondre la 'Supervision' (outil intime de travail du psychologue sur son propre réel avec un tiers superviseur) avec l' 'Analyse des Pratiques Professionnelles' (APP, qui est une animation collective pour une équipe) ou la 'Régulation' (gestion de conflits). À l'examen Cnam, affirmer également qu'un psychologue travaille 'sous prescription médicale' entraîne une sanction immédiate : le psychologue est un professionnel autonome régi par le titre de 1985 et le code de déontologie.",
  },
  {
    id: "pst123-s4",
    unitId: "pst123",
    seanceId: "pst123-s4",
    coursNum: 4,
    badge: "PST123 · Cours 4 (07/11/2026)",
    titre: "Spécificités de l'Accompagnement en Milieu de Travail & Posture Clinique",
    filConducteur:
      "Déplacer la demande individuelle vers l'analyse du travail réel : de l'écoute compassionnelle à l'intervention clinique déontologique.",
    ceQuIlFautSavoir: [
      "Le déplacement clinique de la demande : face à une direction demandant une « cellule d'écoute » suite à des arrêts maladie, le clinicien refuse de cibler l'individu et de violer le secret médical (l'employeur n'a pas accès aux motifs). Il déplace l'objet vers l'organisation, les arbitrages de métier et l'écart entre prescrit et réel.",
      "PTO vs Cliniques du Travail au Cnam : la PTO anglo-saxonne use d'une approche hypothético-déductive et quantitative par questionnaires posés a priori ; le Cnam revendique une démarche inductive et qualitative fondée sur l'observation de l'activité réelle et l'écoute du vécu des opérateurs.",
      "La santé comme pouvoir d'agir : la santé n'est pas la simple absence de symptômes (héritage de Saint-Alban, Le Guillant, Sivadon, Veil, Clot et Dejours) ; elle réside dans la marge de manœuvre, le pouvoir d'agir et la capacité à exprimer sa créativité au sein d'un collectif garant des règles de métier.",
      "Le travail comme tiers médiateur : le travail opère comme un objet transitionnel qui protège du face-à-face imaginaire narcissique destructeur entre manager et subordonné, tout en permettant de dialectiser la résonance symbolique personnelle.",
    ],
    ceQuIlFautRetenir: [
      "« Analyser la demande, c'est déjà transformer » : contrairement à un audit d'ingénierie qui valide passivement un cahier des charges, l'analyse clinique de la demande questionne le commanditaire et amorce la transformation des représentations.",
      "Matrice des 4 dispositifs collectifs d'étayage : distinguer rigoureusement Régulation d'équipe (conflits, hiérarchie présente admise sous réserve du tiers-travail), APP (pairs stricts sans hiérarchie), Intervision (pairs sans superviseur) et Supervision (analyse de la posture avec tiers senior).",
      "Règle d'or de restitution en entreprise : bannir formellement tout verbatim individuel dans les rapports institutionnels (même anonymisé, les tics de langage et revendications font identifier le salarié et l'exposent à des représailles patronales).",
      "Déontologie & Statut RPPS : psychologues du travail = professionnels de santé mentale autonomes issus des sciences humaines (Loi du 25 juillet 1985). Aucune subordination à une prescription médicale. Respect inaliénable de la personne (art. 1er du Code de déontologie CNCDP).",
    ],
    auteursCles: [
      {
        nom: "Dr. Prisca Lutumba",
        apport: "Méthodologie clinique d'intervention au Cnam : déplacement de la commande à la demande, règle d'or du travail en binôme et exclusion des verbatims dans les rapports.",
      },
      {
        nom: "Yves Clot (Clinique de l'Activité)",
        apport: "Modélisation de l'activité : tâche (prescrit) vs activité réalisée vs réel de l'activité (ce qui est empêché, contrarié, suspendu ou fait pour ne pas faire).",
      },
      {
        nom: "Christophe Dejours (Psychodynamique)",
        apport: "Théorisation de la résonance symbolique (scène personnelle vs scène professionnelle) et rôle central du travail dans la construction continue de l'identité adulte.",
      },
      {
        nom: "Arlie Russell Hochschild & Michel Gollac",
        apport: "Théorisation du Travail Émotionnel (Emotional Labor) : effort psychique de répression des affects pour afficher une façade prescrite, intégré aux indicateurs Gollac de RPS.",
      },
      {
        nom: "Marie Pezé & Dominique Lhuilier",
        apport: "Consultations Souffrance et Travail (refus de la déflexion externe, concept de « suicide blanc ») et clinique du maintien dans l'emploi / travail des transitions.",
      },
    ],
    conceptsCles: [
      {
        terme: "Tiers-Travail",
        definitionCourte: "Médiateur transitionnel neutre et objectif empêchant l'affrontement narcissique imaginaire et recentrant le débat sur les règles de métier et les contraintes réelles.",
      },
      {
        terme: "Résonance Symbolique (Dejours)",
        definitionCourte: "Phénomène par lequel la scène professionnelle actuelle réactive des traumatismes ou des relations d'objet non résolues sur la scène personnelle et familiale antérieure.",
      },
      {
        terme: "Les 3 Niveaux de Prévention (EHPAD)",
        definitionCourte: "Primaire (conception/causes en amont, ex: rails au plafond), Secondaire (formation/amortissement des signaux faibles), Tertiaire (gestion d'urgence de la crise aiguë).",
      },
      {
        terme: "Travail Émotionnel (Hochschild)",
        definitionCourte: "Façonnement et régulation contrainte de ses propres émotions pour se conformer aux exigences relationnelles prescrites de l'organisation.",
      },
    ],
    piegeExamen:
      "Trois fautes éliminatoires à l'examen avec Dr. Lutumba : 1) Confondre le rôle de psychologue du travail avec un psychothérapeute individuel qui ferait de l'écoute compassionnelle hors-travail, 2) Qualifier juridiquement un fait de « harcèlement moral » (compétence exclusive du juge, exposant les médecins à des poursuites ordinales) au lieu de décrire la dégradation des conditions de travail, 3) Insérer des citations ou verbatims nominatifs dans un rapport de restitution en entreprise.",
  },
  {
    id: "pst123-s5",
    unitId: "pst123",
    seanceId: "pst123-s5",
    coursNum: 5,
    badge: "PST123 · Cours 5 (10/11/2026)",
    titre: "Polysémie du Concept de Travail & Regards Croisés : Économie, Sociologie et Cliniques du Travail",
    filConducteur:
      "Dépasser la réduction du travail à une simple valeur économique marchande pour l'appréhender comme activité réelle, épreuve subjective du réel et construction continue du pouvoir d'agir.",
    ceQuIlFautSavoir: [
      "La polysémie fondamentale du travail : de la punition servile antique (tripalium / ponos / labor) et de l'aliénation de la force de travail (Marx) à l'intégration sociale (Durkheim), à la vocation ascétique (Weber) et à la construction identitaire (Sainsaulieu).",
      "La rupture de l'ergonomie et de la psychologie du travail : rejet du modèle purement quantitatif de l'économie néoclassique et distinction fondatrice entre tâche prescrite et activité réelle (Ombredane & Faverge 1955), où le réel résiste toujours au prescrit.",
      "Les deux grandes cliniques du travail au Cnam : la Psychodynamique du travail (Dejours) centrée sur l'équilibre psychique individuel, la confrontation au réel par l'échec, la sublimation et la reconnaissance ; face à la Clinique de l'activité (Clot) centrée sur l'activité réelle, le genre/style de métier, le pouvoir d'agir et la qualité empêchée.",
      "Le travail contemporain face aux technologies et à la crise du sens : la Clinique des usages (Bobillier-Chaumon) analyse l'acceptation située des technologies qui ne font pas qu'automatiser mais reconfigurent les métiers et les collectifs ; tandis que Dominique Méda et André Gorz critiquent la centralité hégémonique de la valeur-travail face aux activités de care et à la nécessaire soutenabilité écologique et humaine.",
    ],
    ceQuIlFautRetenir: [
      "Formule d'or sur la force de travail : « On ne vend pas sa personne, on monnaie sa force de travail et son service » — repère éthique fondamental pour le psychologue du travail en bilan de compétences et maintien dans l'emploi.",
      "Matrice des 6 facteurs de RPS du Collège Golac (2011) : intensité/temps, exigences émotionnelles, autonomie/marge de manœuvre, rapports sociaux/soutien, conflits de valeurs, insécurité de la situation.",
      "Formule de Dr. Lutumba sur les technologies : « Former ne suffit pas, on n'évangélise pas une technologie » — nécessité de dépasser l'acceptabilité instrumentale (TAM) pour analyser l'acceptation située dans l'activité réelle.",
      "Frères ennemis du Cnam (règle d'examen) : ne jamais amalgamer Christophe Dejours (sujet, pulsion, souffrance/plaisir, stratégies défensives, sublimation) et Yves Clot (activité, métier, collectif, pouvoir d'agir, autoconfrontation).",
    ],
    auteursCles: [
      {
        nom: "Christophe Dejours (Psychodynamique du travail)",
        apport: "Centralité du travail pour la santé mentale, le réel comme résistance du monde éprouvée par l'échec, intelligence du corps (savoir incorporé), et double jugement de reconnaissance (utilité et beauté).",
      },
      {
        nom: "Yves Clot (Clinique de l'activité)",
        apport: "Le réel de l'activité (ce qui est contrarié, suspendu, empêché), distinction Genre professionnel vs Style personnel, souffrance par la qualité empêchée et méthodes d'autoconfrontation.",
      },
      {
        nom: "Prof. Marc-Éric Bobillier-Chaumon (Clinique des usages)",
        apport: "Modèle de l'acceptation située des technologies émergentes (IA, TIC), reconfiguration des collectifs et paradoxes technologiques (gain fonctionnel vs perte de métier et technostress).",
      },
      {
        nom: "Yves Schwartz (Ergologie)",
        apport: "L'activité comme usage de soi et débat de normes : la confrontation permanente entre normes antécédentes et renormalisations singulières en situation.",
      },
      {
        nom: "Dominique Méda & André Gorz",
        apport: "Critique de la centralité hégémonique de la valeur travail, indicateurs de richesse au-delà du PIB, conciliation avec les activités de care (soin des proches, bénévolat) et réduction du temps contraint.",
      },
      {
        nom: "Éric Hamraoui & Dominique Lhuilier",
        apport: "Philosophie sociale du travail (ancrage empirique, corps sensible, figures de la résistance) et socio-clinique du travail (unité et diversité des cliniques, maintien dans l'emploi).",
      },
    ],
    conceptsCles: [
      {
        terme: "Activité réelle vs Réel de l'activité",
        definitionCourte: "Ce qui est effectivement déployé pour compenser l'incomplétude du prescrit (ergonomie) vs tout ce qui n'a pas pu se faire, les activités contrariées ou suspendues (Clot).",
      },
      {
        terme: "Genre et Style professionnels",
        definitionCourte: "Genre : mémoire collective et règles tacites du métier partagées par les pairs. Style : retravail singulier et signature individuelle dont chaque opérateur investit le genre.",
      },
      {
        terme: "Usage de soi & Débat de normes (Schwartz)",
        definitionCourte: "Processus d'arbitrage par lequel l'opérateur engage sa subjectivité pour renormaliser les prescriptions antécédentes face à la variabilité du réel.",
      },
      {
        terme: "Acceptation située (Bobillier-Chaumon)",
        definitionCourte: "Processus continu et dynamique d'appropriation d'un artefact technologique en contexte d'activité réelle, dépassant l'acceptabilité a priori (modèle TAM).",
      },
      {
        terme: "Qualité empêchée (Clot)",
        definitionCourte: "Source majeure de souffrance au travail lorsque l'organisation empêche les travailleurs d'exercer un « travail bien fait » répondant aux critères du genre professionnel.",
      },
      {
        terme: "Valeur travail vs Activités de Care (Méda)",
        definitionCourte: "Remise en question du travail marchand comme seul vecteur d'utilité et de dignité sociale, plaidant pour la reconnaissance des activités non marchandes de soin et de lien.",
      },
    ],
    piegeExamen:
      "Deux fautes éliminatoires à l'examen avec Dr. Lutumba : 1) Confondre Dejours et Clot ou affirmer que la clinique de l'activité dérive de la psychodynamique : ils ont des paradigmes épistémologiques radicalement distincts (sujet/pulsions vs activité/collectif). 2) Réduire l'adoption d'un outil technologique (ou de l'IA) à une question d'ergonomie d'interface ou de formation technique (« former suffit ») au lieu d'analyser l'acceptation située et la reconfiguration du métier.",
  },
  {
    id: "pst123-s6",
    unitId: "pst123",
    seanceId: "pst123-s6",
    coursNum: 6,
    badge: "PST123 · Cours 6 (14/11/2026 · É. Lucy)",
    titre: "Identité Sociale & Professionnelle (Sainsaulieu & Dubar), Reconnaissance (Honneth) & Histoire du Métier de Psychologue au Cnam (Le Bianic)",
    filConducteur:
      "Il n'y a pas d'identité professionnelle sans identité sociale (et inversement) : l'identité est une narration langagière en mouvement perpétuel articulant l'identité pour soi (processus biographique) et l'identité pour autrui (catégories légitimes instituées par les organisations), au cœur des luttes pour la reconnaissance et de l'histoire du travail.",
    ceQuIlFautSavoir: [
      "L'identité comme narration langagière et consubstantialité Social / Professionnel (Claude Dubar, La Socialisation) : l'identité articule une narration de soi par soi (identité pour soi, processus biographique) et une narration de soi par autrui (identité pour autrui, processus relationnel inscrit dans des catégories légitimes). Même sans emploi salarié (ex: parent au foyer), le sujet construit son identité par rapport au travail au sens d'Émile Durkheim (passage de la solidarité mécanique à la solidarité organique).",
      "De la raison communicationnelle (Jürgen Habermas) à la lutte pour la reconnaissance (Axel Honneth) : au sein de l'École de Francfort, Honneth objecte à Habermas que les humains ne cherchent pas d'abord la raison pure dans le langage, mais la reconnaissance sociale (Kant, Hegel) contre le mépris social et l'invisibilité, à travers 3 espaces d'existence : sociale, juridique (état civil, papiers, droits) et affective/langagière.",
      "Sociologie historique du métier de psychologue (Thomas Le Bianic) et triade républicaine de 1794 : créé en 1794 par l'Abbé Grégoire aux côtés de l'ENS (savoir fondamental d'élite) et de Polytechnique (savoir technique d'État), le Cnam incarne l'éducation populaire ('le savoir pour tous'). Le métier de psychologue (~5 000 psychologues du travail, soit 15 %) est un métier d'État récent aux contours flous, né de la psychotechnique (Binet & Simon 1905, Institut de Psychologie 1921, INOP et Chaire du Cnam 1928, Licence 1944-1950) sous la double tutelle de la philosophie et de la médecine.",
      "Renaud Sainsaulieu (L'Identité au travail, 1977) : par son enquête en immersion ouvrière, Sainsaulieu montre le passage de l'acteur de masse à l'acteur stratège (Crozier & Friedberg) et 'acteur ailleurs', le primat de la socialisation secondaire sur la socialisation primaire, et l'individualisation du rapport à l'autorité et au travail prescrit (modèles affinitaire, retrait, négociateur, fusionnel, promotionnel).",
    ],
    ceQuIlFautRetenir: [
      "Histoire du travail à travers les chaires du Cnam (entre aliénation et émancipation chez Marx) : de la physiologie énergétique de Jules Amar (Le Moteur humain, 1914) et des objets techniques de Gilbert Simondon (transformant l'enveloppe moi/non-moi de Winnicott jusqu'à l'IA), à la théorie des aptitudes de Maurice Reuchlin, à l'ingénierie ergonomique, jusqu'à la Clinique du travail (Yves Clot) et à la 1re Chaire de Travail Social en France.",
      "Trois cas cliniques majeurs analysés par M. Éric Lucy : 1) Paul, l'ingénieur en dépression (texte de Lise Lemay : effondrement identitaire après avoir fusionné son identité sociale avec son poste d'expatrié) ; 2) Les chargés de prévention des risques en addictologie (recherche ARS : déprofessionnalisation par absence de catégorie légitime et injonctions paradoxales du travail prescrit) ; 3) France Télécom ('ils partiront par la porte ou par la fenêtre' : destruction performative de l'identité de service public) et la normalisation du CDD.",
      "Fresque historique des modes de reconnaissance : de la 'Maison' industrielle (ex: scierie Ferbos à Mont-de-Marsan) et de l'œuvre des compagnons aux grands groupes des années 1970 (formation continue), à l'entreprise performante des années 1980, à la normalisation des crises des années 1990-2000, jusqu'à l'ère de l'Anthropocène et du post-Covid (télétravail) où l'identité sociale et la sphère privée supplantent l'appartenance à l'entreprise.",
      "Apprentissage hors travail (Richard Wittorski) et couple Rupture / Continuité (Claude Dubar, René Kaës & Didier Anzieu, Loi VAE de 2002) : dans l'accompagnement des reconversions (ex: d'ancien commercial à travailleur social), « la tabula rasa (table rase) n'existe pas, c'est un fantôme ! » — sous l'apparente rupture se loge toujours une continuité biographique.",
    ],
    auteursCles: [
      {
        nom: "Claude Dubar & Renaud Sainsaulieu",
        apport: "Consubstantialité identité sociale/professionnelle, double transaction (biographique/relationnelle), couple rupture/continuité et modèles identitaires d'atelier (affinitaire, retrait, négociateur, fusionnel).",
      },
      {
        nom: "Axel Honneth & Jürgen Habermas",
        apport: "École de Francfort : passage de l'agir communicationnel à la lutte pour la reconnaissance contre le mépris social (3 espaces d'existence : sociale, juridique, affective).",
      },
      {
        nom: "Thomas Le Bianic (Thèse Cnam)",
        apport: "Sociologie historique des psychologues du travail ('ingénieurs des âmes'), genèse étatique par la psychotechnique (1905-1950) et contours flous de la profession.",
      },
      {
        nom: "Jules Amar, Gilbert Simondon & Maurice Reuchlin",
        apport: "Histoire des chaires du Cnam : Le Moteur humain (Amar, 1914), transformation de l'enveloppe subjective par les objets techniques (Simondon, 1958) et théorie différentielle des aptitudes (Reuchlin).",
      },
      {
        nom: "Pierre Bourdieu, Émile Durkheim & Richard Wittorski",
        apport: "Théorie des champs, du capital et de l'habitus (accent béarnais vs ENS ; rapport au prescrit selon le diplôme), division du travail social (Durkheim) et professionnalisation hors travail (Wittorski).",
      },
    ],
    conceptsCles: [
      {
        terme: "Identité pour soi vs Identité pour autrui (Dubar)",
        definitionCourte: "Narration de soi par soi (processus biographique) vs narration de soi par les autres inscrite dans des catégories légitimes instituées par les organisations (processus relationnel).",
      },
      {
        terme: "3 Espaces de reconnaissance (Honneth)",
        definitionCourte: "Existence sociale (utilité collective), existence juridique (état civil, papiers, droits) et existence affective/langagière (être parlé et parler aux autres).",
      },
      {
        terme: "Acteur de masse vs Acteur stratège (Sainsaulieu / Crozier)",
        definitionCourte: "Passage historique du travailleur porté par de grands collectifs syndicaux à un individu devant négocier stratégiquement sa trajectoire et son rapport au prescrit.",
      },
      {
        terme: "Modèles identitaires au travail (Sainsaulieu)",
        definitionCourte: "Manières typiques d'être au travail et face à l'autorité : affinitaire, retrait (alimentaire), négociateur, fusionnel/unanimiste et promotionnel.",
      },
      {
        terme: "Couple Rupture / Continuité (Dubar / VAE 2002)",
        definitionCourte: "Principe clinique selon lequel 'la tabula rasa n'existe pas' : toute reconversion professionnelle mobilise en continuité des dispositions et savoirs acquis antérieurement.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires en PST123 avec M. Éric Lucy : 1) Séparer l'identité professionnelle de l'identité sociale alors que Dubar démontre leur consubstantialité absolue ; 2) Croire que l'identité est une essence figée ou à l'inverse qu'une reconversion repart d'une 'table rase' (tabula rasa) sans continuité biographique ; 3) Réduire le rapport à l'autorité au seul face-à-face avec le chef (N+1) en oubliant que l'autorité contemporaine s'incarne dans le travail prescrit, les fiches de poste et les KPI ; 4) Confondre Habermas (raison communicationnelle) et son élève Honneth (reconnaissance sociale et lutte contre l'invisibilité).",
  },
  {
    id: "pst123-s7",
    unitId: "pst123",
    seanceId: "pst123-s7",
    coursNum: 7,
    badge: "PST123 · Cours 7 (19/11/2026)",
    titre: "Méthodes de recueil de données & posture clinique du psychologue du travail",
    filConducteur:
      "Aucune méthode de recueil de données ne vaut isolément ni sans problématisation préalable de la demande : le psychologue du travail assume sa place d'« intrus » dans un cadre déontologique sécure pour trianguler les traces (Cahour) et transformer le travail réel avec les collectifs (Clot : « l'intervention prévaut sur la recherche »).",
    ceQuIlFautSavoir: [
      "Analyse documentaire & RSU (Christine, Fabienne) : Ne jamais réclamer toute la liasse RH d'entrée. Il faut d'abord problématiser la demande, cibler les documents pertinents, puis aller « interroger les chiffres » (absentéisme, turnover, RSU) auprès des acteurs de terrain car corrélation ≠ causalité.",
      "Observation du travail (Céline, Géraldine, Guillemette) : On proscrit le terme behavioriste de « comportement » au profit d'attitude, d'action, d'activité et de développement. L'observateur assume d'être un « intrus » déclenchant un dialogue intérieur et débute par une note d'étonnements ouverte avant toute grille fermée (triangulation de Béatrice Cahour).",
      "Entretiens (Jennifer, Julie, Charlotte) : En semi-directif, poser des critères de sélection sur base du volontariat (et jamais de « recrutement », toujours sans ligne hiérarchique). En entretien d'explicitation (Pierre Vermersch), viser le « comment » plutôt que le « pourquoi » avec écoute supra-active ; en collectif (Duchesne & Haegel), tenir un contrat de communication et transformer les tensions en conflits de critères de qualité du travail.",
      "Instruction au sosie & Autoconfrontation (Marie-Céline, Lydia, Marie-Ève) : L'autoconfrontation se déploie en 3 tamis (simple → croisée en co-analyse → collectif) sur séquences choisies par les travailleurs (cas EHPAD/rail, plombier). Filmer reste une observation directe, et toute critique méthodologique externe (ex. Nicole Boubée en SIC ou Ericsson & Simon en cognitivisme) doit être située dans sa discipline d'origine.",
    ],
    ceQuIlFautRetenir: [
      "« Ne demandez pas d'entrée tous les documents : on va aller interroger les chiffres sur le terrain après avoir problématisé la demande. » (Dr. Lutumba)",
      "« En clinique du travail, on n'est pas neutres : on sait qu'on est un intrus et cet intrus génère un dialogue intérieur dont on fait un matériau clinique. »",
      "Clarification clé sur Vermersch : On ne contrôle jamais l'autre — il s'agit de « maîtriser le CONCEPT de subjectivité d'autrui » (« un détail n'est jamais un détail »).",
      "Cadre déontologique : Volontariat + consentement libre et éclairé + contrat de communication → ramener les plaintes (après ~15 min max) aux conflits de critères de qualité du travail (Clot : « l'intervention prévaut sur la recherche »).",
    ],
    auteursCles: [
      {
        nom: "Yves Clot",
        apport: "Primat de l'intervention sur la recherche (« l'intervention prévaut sur la recherche »), réel de l'activité vs activité réalisée, instruction au sosie (cas du trompettiste d'orchestre) et autoconfrontation simple/croisée.",
      },
      {
        nom: "Pierre Vermersch & Béatrice Cahour",
        apport: "Entretien d'explicitation centré sur le « comment » de l'action vécue (3 buts : s'informer, s'auto-informer, former) ; triangulation des méthodes et explicitation confrontante (Cahour).",
      },
      {
        nom: "Sophie Duchesne & Florence Haegel",
        apport: "Méthodologie de l'entretien collectif : gestion des asymétries de parole, homogénéité/hétérogénéité des groupes et dynamique dialogique.",
      },
      {
        nom: "Nicole Boubée, Françoise Darses, Pierre Falzon & Ericsson/Simon",
        apport: "Regards critiques sur l'autoconfrontation (coût temporel, éthique de l'image, Think Aloud vs Think After) — nécessitant toujours de vérifier l'obédience disciplinaire de la source (SIC, ergonomie, cognitivisme).",
      },
    ],
    conceptsCles: [
      {
        terme: "Triangulation des méthodes (Cahour)",
        definitionCourte: "Croisement rigoureux des indicateurs documentaires, observations et verbalisations (spontanées, simultanées, a posteriori) pour approcher l'activité réelle.",
      },
      {
        terme: "Les 3 tamis de l'autoconfrontation",
        definitionCourte: "Choix souverain de la séquence filmée → Tamis 1 (simple avec psy) → Tamis 2 (croisée entre pairs : co-analyse) → Tamis 3 (débat au collectif).",
      },
      {
        terme: "Contrat de communication & Conflit de critères",
        definitionCourte: "Cadre sécure posé par le psychologue (confidentialité, absence de N+1, temps borné) permettant de traduire les tensions interpersonnelles en conflits de critères de qualité du travail.",
      },
      {
        terme: "Trace écrite médiatrice (Instruction au sosie)",
        definitionCourte: "Retranscription confiée à l'entretenu lui-même qui devient un outil dialogique réflexif de second niveau (préparation PST116 avec Sébastien Ladré).",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires en copie PST123 / PST116 / PST124 : 1) Parler de « comportements », de « neutralité parfaite » ou de « recrutement des travailleurs » au lieu d'activité, d'intrus assumé et de critères sur volontariat ; 2) Traduire littéralement Vermersch comme un contrôle sur le sujet au lieu de « maîtriser le concept de subjectivité d'autrui » ; 3) Exiger les documents RH avant de problématiser la demande ou prendre un taux d'absentéisme RSU pour une explication causale ; 4) Mélanger travailleurs et ligne hiérarchique (N+1) en entretien collectif ou importer une critique SIC/cognitiviste contre l'autoconfrontation sans situer son paradigme.",
  },
  {
    id: "pst123-s8",
    unitId: "pst123",
    seanceId: "pst123-s8",
    coursNum: 8,
    badge: "PST123 · Cours 8 (28/11/2026 · É. Lucy)",
    titre: "Paradoxes de l'identité & architecture conceptuelle de Claude Dubar (Vade-mecum)",
    filConducteur:
      "Sans théorie générale unique de l'identité, Claude Dubar assemble 5 piliers des sciences humaines (Piaget/Simondon/Vergnaud, Durkheim/Rousseau, Anthropologie/Weber/Glissant, Bourdieu et Habermas/Honneth) pour outiller l'analyse clinique des transactions identitaires au travail.",
    ceQuIlFautSavoir: [
      "Reprise AD (Élise Marrou) & constantes transversales : l'identité est un effort permanent (gnôthi seauton & épimeleia heautou — Foucault), un équilibre dans le déséquilibre (Héraclite/Parménide, potentiel de repos ≠ ataraxie), une frontière moi/non-moi (Winnicott, vrai/faux self, stade du miroir de Lacan), adossée à la mémoire (Dark City, I'm Your Man, Alzheimer — jamais de tabula rasa) et menacée par l'essentialisation ou la contre-identité communautaire enfermante.",
      "Pilier 1 — Jean Piaget, Technique (Simondon) & Geste (Vergnaud) : contre le seul déterminisme institutionnel durkheimien, Dubar mobilise Piaget (assimilation, accommodation, équilibration majorante, stades cognitifs et remédiation cognitive via la narration/Fort-Da). L'objet technique (Simondon, Anne Sauvagnargues, IA) et l'intelligence proprioceptive de la main (cas de la pompe de Vergnaud ; balayeuse de l'Opéra) prouvent que l'identité professionnelle excède toujours la fiche de poste.",
      "Piliers 2 & 3 — Durkheim, Rousseau (Céline Spector), Éducation (Arendt/Wittorski) & Autorité (Weber/Glissant) : entre loi et esprit des lois (Montesquieu), ce qui fait groupe relève de la croyance (« accepter sans démontrer » = illusio de Bourdieu). L'éducation (Durkheim, école-sas d'Arendt, formation hors-travail chez Wittorski), les 3 types purs de domination légitime toujours mixtes (Weber croisé à Sainsaulieu/Dubar) et la créolisation (Glissant) montrent que toute identité est hybride.",
      "Identités mémorielles, Processus d'État & Piliers 4–5 (Bourdieu, Habermas/Honneth) : les rites mémoriaux (Soldat inconnu, mémoire d'un drame en entreprise) font tenir intelligible et sensible, verbalisent le trauma (Freud) et réinstituent le protocole de pouvoir ; enfin, Bourdieu (champs, capital, habitus, hexis) et Habermas/Honneth (agir communicationnel, espaces de reconnaissance) ferment la boîte à outils du Vade-mecum.",
    ],
    ceQuIlFautRetenir: [
      "Les 3 étages de la « fusée Dubar » & le Vade-mecum officiel : 1) Pour autrui / pour soi ; 2) Attribution (identité sociale virtuelle) / Appartenance (réelle) ; 3) Transaction objective (reconnaissance : promotion interne, conversion externe vs non-reconnaissance : blocage interne, exclusion externe) × subjective (continuité-reproduction vs rupture-production) → 5 modèles (Retrait, Fusionnel, Négociateur, Affinitaire, Promotionnel) et 4 styles identitaires (bloquée, menacée, incertaine, constituée).",
      "Formules d'or de M. Lucy & source Bourdieu : « On numérote des cas, on nomme des personnes » ; « Il n'y a pas de tabula rasa : \"je tourne la page\", c'est un mythe » ; (Dispositions + Capital) × Champ = Habitus (Pierre Bourdieu, Manet, Une révolution symbolique, Seuil, 2013, p. 451).",
      "Croisement Weber (trad. É. Kauffmann, Sociologie 2014/3) × Vade-mecum Dubar : Retrait (valeurs économiques, individualisme, autorité du chef/administrative) ; Fusionnel (statutaire, unanimisme, règle) ; Négociateur (créativité, rivalité démocratique, expertise) ; Affinitaire (personnes, séparatisme) ; Promotionnel (mixte, soumission, règle + manager).",
      "Consigne webconférence (1h00) : écouter « L'entreprise du monde d'après : la révolte des cadres » (Les Pieds sur terre, France Culture, 27 min — témoignage de Marc, auditeur financier) et poster sur Moodle l'analyse en 4 étapes (attribution/appartenance, continuité vs rupture, modèles du Vade-mecum, invisibilités figuratives/effectives d'Honneth).",
    ],
    auteursCles: [
      {
        nom: "Claude Dubar & Renaud Sainsaulieu",
        apport: "La socialisation (Vade-mecum, 3 étages de la fusée, identité sociale virtuelle, rupture-suture) et modèles d'accès au pouvoir au travail.",
      },
      {
        nom: "Jean Piaget, Gilbert Simondon & Gérard Vergnaud",
        apport: "Assimilation, accommodation, équilibration majorante, stades cognitifs et remédiation ; intégration identitaire des objets techniques (avec Anne Sauvagnargues) ; intelligence proprioceptive de la main (pompe à eau).",
      },
      {
        nom: "Émile Durkheim, Céline Spector (Rousseau) & Hannah Arendt",
        apport: "Contraintes, croyance (accepter sans démontrer), Éducation et sociologie ; l'indicible du contrat social (Spector) ; école-sas et autorité (augere ≠ force ni persuasion chez Arendt) ; formation hors-travail (Richard Wittorski).",
      },
      {
        nom: "Max Weber & Édouard Glissant",
        apport: "Les 3 types purs de domination légitime (bureaucratique, traditionnelle, charismatique — idéaux-types toujours mixtes) ; créolisation et hybridité structurelle de toute identité (Glissant).",
      },
      {
        nom: "Michel Foucault, Donald Winnicott & Jacques Lacan",
        apport: "Souci de soi (gnôthi seauton), Herculine Barbin et parrêsia ; limites moi/non-moi, vrai/faux self et espace potentiel ; stade du miroir et rôle nommant du tiers.",
      },
      {
        nom: "Pierre Bourdieu, Jürgen Habermas & Axel Honneth",
        apport: "Processus d'État, illusio, champs, dispositions, capital, habitus et hexis corporelle ; agir communicationnel (normes, présentation de soi, finalité) et espaces de reconnaissance.",
      },
    ],
    conceptsCles: [
      {
        terme: "3 étages de la fusée Dubar",
        definitionCourte: "Dualité pour autrui/pour soi → actes d'attribution (identité virtuelle)/d'appartenance → transactions objective (externe) et subjective (héritée/visée).",
      },
      {
        terme: "Assimilation / Accommodation / Équilibration majorante",
        definitionCourte: "Traduction piagétienne par Dubar des transactions identitaires : intégrer les contraintes du milieu, produire du neuf et dépasser l'équilibre initial.",
      },
      {
        terme: "Croyance (Durkheim) & Illusio (Bourdieu)",
        definitionCourte: "Accepter une catégorie légitime ou un statut sans avoir à le démontrer constamment ; consentir à « entrer dans le jeu » social et identitaire.",
      },
      {
        terme: "Créolisation (Glissant) & Identités mémorielles",
        definitionCourte: "Hybridité intrinsèque de toute identité (jamais pure) ; rites d'État ou d'entreprise faisant tenir l'intelligible et le sensible face au trauma.",
      },
      {
        terme: "Faux self adaptatif (Winnicott)",
        definitionCourte: "Réservoir de masques sociaux protecteurs (savoir « mentir » socialement) permettant de préserver le vrai self — clé de lecture du Retrait au travail.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires en copie PST123 (M. Éric Lucy) : 1) Croire à une théorie générale unique de l'identité ou à une « tabula rasa » lors d'une reconversion (l'identité ne tient que par sa trajectoire et sa mémoire) ; 2) Interpréter la « crise » chez Dubar comme une pathologie (c'est une rupture-suture normale) ou le faux self de Winnicott comme de la simple hypocrisie ; 3) Traiter les 3 dominations légitimes de Weber comme des cases pures séparées alors que ce sont des idéaux-types toujours mixtes au travail ; 4) Croire qu'une fiche de poste exhaustive épuise l'identité professionnelle en ignorant le geste proprioceptif (Vergnaud) et l'hybridation technique (Simondon).",
  },
  {
    id: "pst123-s9",
    unitId: "pst123",
    seanceId: "pst123-s9",
    coursNum: 9,
    badge: "PST123 · Cours 9 (01/12/2026 · É. Lucy)",
    titre: "Atelier clinique « Marc Verret » (Vade-mecum Dubar, IA, Fusionnel vs Retrait & Kundera)",
    filConducteur:
      "L'analyse clinique d'un récit professionnel (Marc Verret chez EY, « La révolte des cadres ») n'est jamais un étiquetage mécanique : outillée par le Vade-mecum de Dubar, elle articule catégories indigènes (nominalisme), non-dits, axes diachronique/synchronique et débat clinique vivant (« la clinique n'est pas une science exacte »).",
    ceQuIlFautSavoir: [
      "4 précautions cliniques avant toute étude de cas (Option B) : 1) On analyse un récit (narration de soi par soi), jamais une « vérité » brute ; 2) Un récit médiatisé/public est monté et stratégique (Marc parle en après-coup de représentant syndical — Habermas) ; 3) L'identité pour autrui est reconstruite par le filtre du témoin (sauf les questions de la journaliste, qui sont des actes d'attribution) ; 4) Prendre d'abord au sérieux les catégories indigènes (nominalisme, Demazière & Dubar 1997 : « usine numérique », « câlinothérapie », « insider/outsider », « modèle darwinien »).",
      "Clarification clé sur les actes d'attribution (question de Julie) : ne pas les réduire aux propos des chefs ; remonter la généalogie des catégories légitimes instituées (délégation institutionnelle, Bourdieu) — admission à Paris-Dauphine, diplôme, recrutement chez EY, grille salariale, label Best Place to Work — et repérer les non-attributions (« pas de problème », 30 € retenus) et le non-dit (« l'attribution la plus puissante n'est jamais formulée »).",
      "Les 2 grands débats cliniques de la séance : 1) Retrait vs Fusionnel (Fabienne & auditrices font réviser son hypothèse à M. Lucy) — en reprenant en boucle le slogan d'EY (« Building a better working world ») pour se battre de l'intérieur, Marc n'est pas en retrait (travail alimentaire) mais reste fusionnel en basculant de la soumission promotionnelle au modèle négociateur ; 2) Diachronique vs Synchronique — continuité-reproduction en diachronique (héritage gaulliste social, rester chez EY) ET rupture-production en synchronique (burn-out, Covid, refus de démissionner, entrée CGT).",
      "Prolongements des supports (01/12) : écart Goffman/Dubar entre identité sociale virtuelle (cadre comblé connecté) et réelle (cadre épuisé militant) ; diagnostic final « identité menacée » ; dénis juridique et d'estime sociale (Honneth), visibilité connectée fabriquant des « outsiders » (Becker, 1963), division du travail contrainte (Durkheim) et fiche de M. Lucy sur L'Identité de Milan Kundera (1998 : Chantal & Jean-Marc, faux self et « regard-abri »).",
    ],
    ceQuIlFautRetenir: [
      "Verdict méthodologique sur l'IA (expérience Lydia avec Claude) : « Tout est dans le prompt et le cadre conceptuel » — l'IA outillée par le Vade-mecum scanne finement le corpus mais exige vérification des citations (guillemets témoin vs journaliste) et débat clinique humain.",
      "Punchline clinique de M. Lucy : « L'attribution la plus puissante, c'est celle qui n'est jamais formulée » (la pression implicite et le silence hiérarchique sur la surcharge).",
      "Formule d'or sur les 2 axes temporels : dans une même trajectoire, il peut y avoir continuité-reproduction sur l'axe diachronique (rester dans l'entreprise, héritage familial gaulliste social) ET rupture-production sur l'axe synchronique (refus de la norme tacite de démission post-burn-out, création de la CGT).",
      "Diagnostic complet du cas Marc Verret (modèle Option B) : passage du modèle promotionnel (intégration et soumission) au modèle négociateur (solidarité et rivalité démocratique) + composantes fusionnelle et affinitaire, par conversion de son habitus de cadre en capital syndical → style d'identité menacée.",
    ],
    auteursCles: [
      {
        nom: "Claude Dubar & Didier Demazière",
        apport: "Vade-mecum (actes d'attribution/appartenance, axes synchronique/diachronique, 5 modèles, style d'identité menacée) et position nominaliste / catégories indigènes (Analyser les entretiens biographiques, 1997).",
      },
      {
        nom: "Erving Goffman & Howard Becker",
        apport: "Distinction identité sociale virtuelle vs réelle reprise par Dubar (Stigmate, 1963) ; norme de connexion tardive en télétravail fabriquant des « outsiders » (Outsiders, 1963).",
      },
      {
        nom: "Axel Honneth, Jürgen Habermas & Émile Durkheim",
        apport: "Mépris juridique et social + invisibilités effective/figurative (Honneth) ; 4 actions stratégiques/normatives/dramatiques/téléologiques (Habermas) ; division du travail contrainte (Durkheim).",
      },
      {
        nom: "Milan Kundera & François Ricard",
        apport: "L'Identité (1998, Chantal & Jean-Marc) et « Le regard des amants » (NRF n° 540, p. 220) : part de l'intime, refus des identités héritées/attribuées, faux self (Winnicott) et « regard-abri ».",
      },
    ],
    conceptsCles: [
      {
        terme: "Catégories indigènes (Nominalisme)",
        definitionCourte: "Mots forgés par le sujet lui-même pour nommer son vécu (« usine numérique », « câlinothérapie », « modèle darwinien ») à analyser avant d'appliquer la grille savante (Demazière & Dubar, 1997).",
      },
      {
        terme: "Attribution par le non-dit & Attribution paradoxante",
        definitionCourte: "Silence hiérarchique niant la surcharge (« pas de problème ») et injonctions contradictoires (mails droit à la déconnexion vs appel à minuit).",
      },
      {
        terme: "Identité sociale virtuelle vs réelle (Goffman / Dubar)",
        definitionCourte: "Écart moteur entre le cadre comblé promis par la marque employeur (virtuelle) et le cadre épuisé devenu syndicaliste (réelle).",
      },
      {
        terme: "Axe diachronique vs Axe synchronique",
        definitionCourte: "Lecture dans le temps long de la trajectoire (continuité-reproduction) vs analyse située dans le contexte d'action immédiat (rupture-production).",
      },
      {
        terme: "Style d'identité menacée",
        definitionCourte: "Configuration du Vade-mecum marquant une identité bloquée dans la pyramide managériale et hantée par la crainte du déclassement ou d'un « monde d'après » pire.",
      },
    ],
    piegeExamen:
      "Erreurs éliminatoires en Étude de Cas PST123 (Option B) : 1) Confondre Retrait (désinvestissement alimentaire du travail) et militantisme syndical interne (qui maintient un fort investissement fusionnel/négociateur) ; 2) Oublier les institutions (diplôme, salaire, marque employeur) et le non-dit dans les actes d'attribution ; 3) Opposer continuité et rupture sans distinguer axe diachronique et axe synchronique ; 4) Prendre un témoignage public ou monté pour une vérité neutre sans analyser sa dimension stratégique en après-coup.",
  },
  {
    id: "pst123-s10",
    unitId: "pst123",
    seanceId: "pst123-s10",
    coursNum: 10,
    badge: "PST123 · Cours 10 (05/12/2026 · F. Valls)",
    titre: "Le Psychologue, le Travail et l'Emploi : Castel, Biais de Recrutement, Eymard-Duvernay, Milgram & Systémique",
    filConducteur:
      "Nous ne sommes pas des « psychologues des profondeurs » : dans le champ du travail et de l'emploi (Avant / Pendant / Après l'embauche), le psychosociologue décentre le regard de l'individu vers le contexte, les normes sociales et le système d'interactions afin d'agir sur le contexte pour agir indirectement sur le sujet.",
    ceQuIlFautSavoir: [
      "Cadrage socio-historique (Robert Castel, Les Métamorphoses de la question sociale, 1995) : 3 époques (Pré-industrielle : vagabonds, tri vrais/faux pauvres [écho MNA], Grand Renfermement, corporatisme ; Industrielle : paupérisme de masse, lutte des classes, logique assurantielle / CDI temps plein ; Post-industrielle : choc pétrolier 1973–74, lutte des places, logique assistancielle / État stratège, réseau comme compétence vitale) et 4 concepts clés : précariat, désaffiliation (processus réversible ≠ exclusion binaire ; voisin cadre de 55 ans → inexistence sociale / Honneth / Ralph Ellison), individualisme négatif (double peine économique et normative) et critique de l'« inemployable » (employabilité toujours transitive).",
      "Biais dans l'évaluation d'autrui (un biais = une norme sociale répétée, ex. biais de confirmation) : 1) Norme d'internalité (test en salle Candidat A externe vs B interne : 10 B / 7 A ; Nicole Dubois / Beauvois) — désirabilité sociale qui ne garantit rien sur le poste (« l'employeur embauche, les collègues intègrent » ; vrai indicateur de santé = anticiper l'arrivée d'un nouveau, ex. stagiaire IRTS de 19 ans émue devant son tiroir étiqueté) ; 2) Erreur fondamentale d'attribution (Didier Demazière, Le Chômage en crise, 1992 — fiches ANPE 1982–1990 passant de l'appariement aux manques personnels, risque du « psychologue sans titre » et questionnaires inducteurs / injonction paradoxale de Claire Bretécher).",
      "« Évaluer l'évaluateur » (François Eymard-Duvernay, Les Intermédiaires du marché du travail) : matrice à 4 cadrans non étanches (Institution [CAPES vs École Normale], Marché [logique adéquationniste, patron « bras droit » vs pratique déontologique en cabinet avec enquête contexte/intégration], Réseau [recommandation, garant], Face-à-face [feeling, rugby]) + Enquête EHPAD de M. Valls : écart entre vision lisse/prescrite de 3 GRH et activité réelle morcelée de 25 ASH (serpillière vs chute) suscitant 3 postures managériales (ouverture réflexive / défense méthodologique / déni conduisant à rompre la collaboration).",
      "Primat des variables situationnelles & Approche systémique : prouvé expérimentalement par Stanley Milgram (soumission à l'autorité : 63 % jusqu'à 450 V vs 37 % résistants / La Boétie ; chute à ~30 % dès qu'on modifie le contexte ; reprise TV par J.-L. Beauvois) et Kitty Genovese / Latané & Darley (effet spectateur / dilution de responsabilité ; 38 témoins ; scripts grippés en centres d'urgence). Synthèse finale à frontière poreuse : approche centrée sur le sujet (Freud, chronologique, symptôme, neutralité) vs approche systémique (Kurt Lewin, échiquier de Gregory Bateson, ici et maintenant, stigmate, posture interventionniste, double bind et injonction paradoxale « Soyez spontané ! » de Paul Watzlawick).",
    ],
    ceQuIlFautRetenir: [
      "Méthode d'examen obligatoire de M. Francis Valls (PST108 & PST123) : situation vue en présentiel/forum à décrypter en 3 temps : 1) Resituer l'auteur (~1/3 : histoire, spécificités, méthode) ; 2) Relier concepts/démarche à la situation (cœur) ; 3) Mise en perspective (autre auteur + intérêts et limites professionnels).",
      "Formules d'or de M. Valls : « C'est l'employeur qui embauche, mais ce sont les collègues qui intègrent » ; « Un témoin qui se tait c'est un salaud ; 38, ça devient tout le monde » ; « Il n'y a pas d'engagement sans choix » (transition vers Beauvois & Joule).",
      "Boussole contre l'endogénisation : toujours préférer « désaffiliation » (processus) à « exclusion » (état), rappeler la transitivité de l'employabilité, et montrer comment norme d'internalité et erreur fondamentale d'attribution effacent toutes deux le contexte.",
      "Suite du cycle Valls PST123 : exercice expérimental sur la norme d'internalité sur le forum (AD 17/12 & 07/01), puis cours présentiel du 16/01/2027 sur les Théories de l'engagement (Beauvois & Joule) et l'Analyse stratégique des organisations (Crozier & Friedberg).",
    ],
    auteursCles: [
      {
        nom: "Robert Castel (1995)",
        apport: "Les Métamorphoses de la question sociale : 3 époques du salariat, précariat, désaffiliation (≠ exclusion), individualisme négatif et critique de l'« inemployable ».",
      },
      {
        nom: "Didier Demazière (1992) & Nicole Dubois (1994)",
        apport: "Évolution des grilles ANPE 1982–1990 (Le Chômage en crise) illustrant l'erreur fondamentale d'attribution ; théorisation de la norme d'internalité et de l'effet spectateur.",
      },
      {
        nom: "François Eymard-Duvernay & Emmanuelle Marchal (CEE)",
        apport: "Les Intermédiaires du marché du travail / Façons de recruter : « évaluer l'évaluateur » selon 4 cadrans non étanches (Institution, Marché, Réseau, Face-à-face).",
      },
      {
        nom: "Stanley Milgram, Bibb Latané / John Darley & Jean-Léon Beauvois",
        apport: "Preuves expérimentales du primat des variables contextuelles : soumission à l'autorité (63 % → 30 %), effet spectateur (Kitty Genovese), reprise TV (Le Jeu de la Mort) et théories de l'engagement.",
      },
      {
        nom: "Kurt Lewin, Gregory Bateson & Paul Watzlawick",
        apport: "Approche systémique/interactionniste : groupe ≠ somme des parties (Lewin), métaphore de l'échiquier et double bind (Bateson), injonction paradoxale (« Soyez spontané ! », Watzlawick).",
      },
    ],
    conceptsCles: [
      {
        terme: "Désaffiliation & Individualisme négatif (Castel)",
        definitionCourte: "Processus progressif de décrochage (emploi + supports relationnels) conduisant à l'inexistence sociale, doublé d'une peine normative (« individualisme par défaut »).",
      },
      {
        terme: "Norme d'internalité (Dubois / Beauvois)",
        definitionCourte: "Norme de désirabilité sociale valorisant les explications centrées sur la personne (« c'est ma faute ») sans aucune garantie sur l'adaptation réelle au poste.",
      },
      {
        terme: "Erreur fondamentale d'attribution (Ross / Demazière)",
        definitionCourte: "Biais consistant à sous-estimer voire oublier le poids du contexte (marché, organisation) pour tout imputer aux traits ou manques de l'individu.",
      },
      {
        terme: "4 Cadrans de recrutement (Eymard-Duvernay)",
        definitionCourte: "Matrice croisant Individualisé/Collectif × Planifié/Négocié : Institution, Marché, Réseau et Face-à-face (cadres non étanches orientant le choix final).",
      },
      {
        terme: "Double bind & Injonction paradoxale (Bateson / Watzlawick)",
        definitionCourte: "Double message contradictoire empêchant l'autre de choisir (ex. « Je vous écoute » les yeux sur sa grille, ou « Soyez spontané ! »), source d'inconfort psychique et de blocage.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés chez M. Valls : 1) Utiliser « exclusion » ou « inemployable » comme attributs intrinsèques de la personne (oublier la désaffiliation et la transitivité) ; 2) Croire qu'un candidat « interne » sera forcément plus adapté au poste ; 3) Expliquer Milgram ou Kitty Genovese par la « méchanceté » ou la « lâcheté » (tomber dans l'erreur fondamentale d'attribution) ; 4) Figer les 4 cadrans d'Eymard-Duvernay ou opposer rigidement approche sujet et approche systémique (leurs frontières sont poreuses).",
  },
  {
    id: "pst123-s11",
    unitId: "pst123",
    seanceId: "pst123-s11",
    coursNum: 11,
    badge: "PST123 · Cours 11 (08/12/2026 · Pr. C. Lagabrielle)",
    titre: "Orientation Professionnelle (Différentialisme & Développement), AD Sélection Professionnelle & Évaluation de Formation",
    filConducteur:
      "Qu'il intervienne en orientation professionnelle, en sélection (AD Laberon) ou en évaluation de formation (Gilibert & Gillet), le psychologue du travail articule des modèles historiquement situés (du modèle adéquationniste de Parsons aux approches différentielles, développementales et au Life Design) sans jamais dégainer mécaniquement un outil psychométrique décontextualisé.",
    ceQuIlFautSavoir: [
      "Champ et histoire de l'orientation professionnelle : missions diversifiées tout au long de la vie (bilan/VAE/inaptitude, reconversion/CEP, insertion/maintien, auto-orientation — où une demande de reconversion cache souvent un problème de conditions d'emploi/structure), manuels de référence (Olry-Louis, Guillon & Loarer, 2013 ; Cohen-Scali, 2021), jalons fondateurs (Frank Parsons 1909 et sa Triade de l'appariement ; lois 1919–1922 et INOP 1928 [Piéron, Fontègne, Laugier] dans un enjeu social/hygiéniste ; double naissance 1956–1957 d'Anne Roe différentialiste vs Donald Super développemental — opposés théoriquement mais complémentaires en pratique) et 5 phases des pratiques jusqu'au Life Design (Savickas, Guichard) et aux turning points (Hughes).",
      "Approches différentielles (4 familles de variables) : 1) Sociologiques / Genre (Françoise Vouillot : 1 personne sur 2 devrait changer de métier pour la mixité ; la féminisation baisse les salaires ; vigilance anti-stéréotypes ; biais du tokenisme) ; 2) Éducatives / Relations familiales précoces (Anne Roe, 1956 : clinicienne, Harvard, cas clinique de « Robert » demandant « n'importe quoi, pourvu que je travaille seul et que j'aie la paix » ; débat critique sur le déterminisme) ; 3) Psychologiques (John L. Holland — modèle typologique hexagonal RIASEC couplant 6 personnalités et 6 environnements ; étude de Pr. Lagabrielle prouvant que même en crise/chômage on choisit sa formation via ses intérêts) ; 4) Sociocognitives (Linda Gottfredson, années 1980 : 6 facteurs étagés, carte cognitive Prestige × Sexe, circonscription et compromis).",
      "Approches développementales : Eli Ginzberg (1950 : 3 périodes — choix fantaisistes < 11 ans, provisoires 11–17 ans [intérêts → capacités → valeurs → transition], réalistes > 17 ans [exploration → cristallisation → spécification]), étude quasi-expérimentale de Bernadette Dumora (Bordeaux : même bulletin ~9/20, prénom mixte « Dominique », seul le milieu social fait basculer le garçon de la 2nde générale au lycée pro) et Donald Super (1957–1980 : 4 stades Exploration → Établissement → Maintien → Désengagement réactivés par des Life Events, critique de la linéarité, maturité vocationnelle, adaptabilité de carrière et Arc-en-ciel du cours de la vie).",
      "Activités Distantes Sélection professionnelle & Ressource Évaluation de formation : diaporama Lagabrielle (Karnas 2002 diagnostic/pronostic ; Code du travail L. 1221-6 pertinence, L. 1132-1 non-discrimination, transparence, confidentialité ; procédure Sonia Laberon en 5 phases jusqu'à l'intégration Lacaze & Perrot 2010 ; qualités métrologiques : Facteur G .45–.54, mises en situation .37–.54, entretien structuré .33–.63 vs graphologie .00–.09) + étude Laberon, Lagabrielle & Vonthron (2005 : 82,8 % de graphologie pour cadres dont 76,3 % de recruteurs psy ; « on ne dégaine pas un test de personnalité pour recruter un maçon ! ») + Gilibert & Gillet (2010 : 80 % limités aux happy sheets alors que r = 0,07 avec l'apprentissage [Alliger & Janak 1994] ; Kirkpatrick, CIRO/ROI, Kraiger, Beech & Leather à chaud/à froid ; alerte contre l'erreur fondamentale et l'effet internalisant en pont direct avec M. Valls).",
    ],
    ceQuIlFautRetenir: [
      "Formule d'or de Pr. Lagabrielle : « On ne dégaine pas un test de personnalité comme première chose pour recruter un maçon » — toujours contextualiser les outils selon la validité prédictive (Laberon et al., 2005).",
      "Réponse clé à Céline (différentialisme vs développement) : les approches de Roe (1956) et Super (1957) s'opposent théoriquement (traits/adaptation vs stades), mais sont complémentaires en pratique (tests d'intérêts + inventaire de préoccupations de carrière).",
      "Preuves empiriques incontournables en copie : étude quasi-expérimentale de Bernadette Dumora (« Dominique » en conseil de classe de 3e), étude de Pr. Lagabrielle sur la persistance des intérêts RIASEC en reconversion, enquête Laberon/Lagabrielle/Vonthron (2005) et méta-analyse Alliger & Janak (1994 : r = 0,07 entre satisfaction et apprentissage).",
      "Éclairage examen PST123 (3h00) & AD du 11/12 : passation de l'Inventaire des Préoccupations de Carrière (Dupont, Gingras & Tétreau) pour le Cours 12 ; format d'examen à confirmer après coordination entre Lutumba, Lucy, Valls et Lagabrielle (piste logique : 3 petites questions par grande thématique — outils, identité/cas, secteurs).",
    ],
    auteursCles: [
      {
        nom: "Frank Parsons (1909) & Henri Piéron (INOP, 1928)",
        apport: "Modèle de l'appariement et Triade de Parsons ; création de l'INOP (avec Fontègne et Laugier) dans un contexte social et hygiéniste.",
      },
      {
        nom: "Anne Roe (1956) & Françoise Vouillot",
        apport: "Relations familiales précoces et cas clinique de « Robert » (approche différentialiste) ; inégalités sexuées d'orientation, baisse salariale et vigilance anti-stéréotypes.",
      },
      {
        nom: "John L. Holland (RIASEC) & Linda Gottfredson (1981)",
        apport: "Hexagone des 6 types de personnalité / 6 environnements (Inventaire des Préférences Vocationnelles) ; carte cognitive Prestige × Sexe, circonscription et compromis.",
      },
      {
        nom: "Eli Ginzberg (1950), Bernadette Dumora & Donald Super (1957–1980)",
        apport: "3 périodes de choix (fantaisistes, provisoires, réalistes) ; preuve quasi-expérimentale des biais sociaux en 3e (« Dominique ») ; 4 stades de carrière, maturité, adaptabilité et Arc-en-ciel du cours de la vie.",
      },
      {
        nom: "Sonia Laberon, Christine Lagabrielle & Anne-Marie Vonthron (2005)",
        apport: "Procédure de recrutement en 5 phases, validité métrologique des méthodes (Tab. 1.2) et comparaison empirique critique des outils en recrutement (327) vs bilan de compétences (318).",
      },
      {
        nom: "Daniel Gilibert & Isabelle Gillet (2010)",
        apport: "Revue critique des modèles d'évaluation de formation (Kirkpatrick, CIRO/ROI, Kraiger, Beech & Leather) et dénonciation psychosociale de l'erreur fondamentale et de l'effet internalisant.",
      },
    ],
    conceptsCles: [
      {
        terme: "Triade de Parsons (1909) & Appariement",
        definitionCourte: "Mise en correspondance raisonnée entre (1) connaissance de soi, (2) connaissance du monde professionnel et (3) raisonnement éclairé.",
      },
      {
        terme: "Hexagone RIASEC (Holland) & Circonscription (Gottfredson)",
        definitionCourte: "Couplage de 6 profils d'intérêts (Réaliste, Investigateur, Artistique, Social, Entreprenant, Conventionnel) à 6 milieux ; élimination progressive des métiers incompatibles avec l'image de soi.",
      },
      {
        terme: "Maturité vocationnelle, Adaptabilité & Arc-en-ciel (Super)",
        definitionCourte: "Préparation au choix, capacité d'ajustement aux exigences changeantes et articulation des rôles sociaux tout au long des stades non linéaires et Life Events.",
      },
      {
        terme: "Validité prédictive en sélection (Laberon / Balicco)",
        definitionCourte: "Supériorité métrologique des tests d'aptitudes (.45–.54), mises en situation (.37–.54) et entretiens structurés (.33–.63) face aux entretiens non structurés, références et graphologie (.00–.09).",
      },
      {
        terme: "Évaluation à chaud / à froid & Effet internalisant (Gilibert & Gillet)",
        definitionCourte: "Dépassement des happy sheets (r = 0,07) via un suivi avant/après + groupe témoin (Beech & Leather) en évitant la psychologisation dispositionnalisante des stagiaires.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Opposer de façon absolue approches différentielles et développementales (elles sont complémentaires en pratique) ; 2) Appliquer le modèle de Donald Super de manière strictement linéaire sans évoquer les boucles, retours en exploration et turning points (Hughes) ; 3) Dégainer tests de personnalité ou graphologie pour tout recrutement au mépris de la validité prédictive contextualisée ; 4) Évaluer une formation par les seuls questionnaires de satisfaction (happy sheets) sans mesurer apprentissages, transfert à froid ni contexte organisationnel.",
  },
  {
    id: "pst123-s12",
    unitId: "pst123",
    seanceId: "pst123-s12",
    coursNum: 12,
    badge: "PST123 · Cours 12 (11/12/2026 · Pr. C. Lagabrielle)",
    titre: "Modèles Déterministes Adultes (Super/IPCA, Levinson, Riverin-Simard) & Dispositifs d'Orientation (KSAOs, ADVP, Bilan de Compétences, Entretiens, Récits de Vie)",
    filConducteur:
      "Achever les modèles de carrière (des approches déterministes par âge aux modèles transitionnels/systémiques et au chaos de carrière) et déployer la « trousse à outils » clinique et éducative du psychologue de l'orientation (prédiction KSAOs/Facteur G, ADVP, Bilan de compétences, entretiens « Tenir conseil » et récits de vie).",
    ceQuIlFautSavoir: [
      "Modèles déterministes adultes & AD IPCA : Élaborés dans les années 1970–1980 (indexés sur l'âge biologique), ils rompent avec l'« âge adulte étalon » figé. L'IPCA (Dupont, Gingras & Tétreau, 1991 ; adapté de l'ACCI de Super, 1988 : 60 items en 4 stades × 3 sous-stades + item 61 sur le changement → minicycles ; étalonnage N = 1 414 AFPA) s'interprète toujours cliniquement (cas Mansour en ESN anglo-saxonne : score « désengagement » = quête d'innovation/sens, non ralentissement). Compléments : Daniel Levinson (40 hommes, The Seasons of a Man's Life, alternance stabilité/transitions), Bernice Neugarten (mitan de vie 40–45 ans, frises), Danielle Riverin-Simard (786 adultes québécois, 3 temporalités, métaphore des 3 planètes) et 3e approche contemporaine (transitions, chaos de carrière, réussite subjective ; Gingras 2005 : Niles 10 facteurs, Savickas, Hall, Gysbers, Vondracek, Patton & McMahon).",
      "Approche prédictive (KSAOs) & Méthode éducative ADVP : Dans le paradigme prédicteur–critère, distinguer tests (aptitudes cognitives : mémoire, logique, célérité perceptive, cubes de Kohs → Facteur G = prédicteur le plus robuste de la performance) et questionnaires/échelles (personnalité Big Five/OCEAN, intérêts Dewey/Claparède/Vrignaud/Bernaud & André Botteman « la mobylette », valeurs Schwartz/Perron ; compétences Chomsky/Gilbert/Le Boterf/Parlier, actualisées en situation). À l'opposé, l'ADVP (Pelletier, Bujold & Noiseux, Univ. Laval) passe d'une logique diagnostique à une logique éducative sur temps long (dès le collège vs Parcoursup) en 4 étapes avec allers-retours : Exploration (enquêtes, photolangage) → Cristallisation (tri/gril réalités) → Spécification (tamis marché/faisabilité) → Réalisation.",
      "Bilan de compétences (Loi 1991, Claude Lemoine) & 14 processus psychologiques (Gaudron & Croity-Belz, 2005) : Dispositif en 3 phases (Préliminaire : volontariat strict, analyse demande, contrat & confidentialité ; Investigation : parcours, tests avec accord dont QMA d'Aubret, analyse conjointe ; Conclusion : synthèse écrite valorisante + axes de progrès). Gaudron & Croity-Belz (2005) synthétisent les processus liés au rapport à soi (estime de soi Lévy-Leboyer, SEP/agentivité Bandura & François, LOC/norme d'internalité Beauvois & Castra, emprise analytique Lemoine, double transaction Dubar, portefeuille Aubret) et au milieu social (Revuz, Pralong/Clot, système des activités Curie/Roques, étude Vonthron & Lagabrielle 2003 sur l'ACCI en BC, Saint-Jean/Mias, Castra & Valls, 4 stades inconscients Clavier).",
      "Typologie des entretiens, « Tenir conseil » (Lhotellier, 2004) & Récits de vie : Maîtriser les 6 formats (non directif Rogers, semi-directif, directif/structuré le plus valide scientifiquement, conseil/CEP, explicitation Vermersch pour VAE, positionnement AFPA vs Poitou-Charentes). Alexandre Lhotellier (2004) critique la prescription experte (Piéron 1954) : « conseiller, c'est tenir conseil, délibérer pour agir » selon 3 axes (communication dialogique Bakhtine/Varela, travail du temps, travail du sens de l'histoire-récit à l'histoire-problème). Enfin, les récits de vie (Ricœur, Bertaux, Voyer pour les intermittents ; parallèle avec Yves Clot sur ce qu'on ne dit pas → plusieurs séances) suivent 6 étapes dont la frise temporelle et la mise en cohérence.",
    ],
    ceQuIlFautRetenir: [
      "Confirmation Examen PST123 (00:01:01–00:02:45) : Dr. Prisca Lutumba reprend la coordination générale de l'UE ; accord de principe pour 3 questions correspondant aux 3 grandes sections du programme (métier/outils, identité, grands secteurs — confirmation officielle à venir).",
      "Preuve empirique majeure à citer en copie : Vonthron & Lagabrielle (2003, dans Gaudron & Croity-Belz 2005, p. 109) montrent via l'ACCI avant/après bilan de compétences que les préoccupations d'exploration diminuent nettement tandis que l'établissement et le maintien deviennent prioritaires.",
      "Formules d'or pour la copie : « Conseiller, c'est tenir conseil, délibérer pour agir, et non pas donner des conseils » (Lhotellier, 2004) ; « The career is dead — Long live the career » (Hall et al., 1996, dans Gingras 2005) ; « Dans les récits individuels, comme chez Clot pour l'activité, il y a aussi ce que je ne dis pas et ce que j'aurais voulu dire » (Pr. Lagabrielle).",
      "Vigilance déontologique et critique : ne jamais réduire le BC à l'inculcation de la norme d'internalité (risque excluant pour les publics en échec, Beauvois 1984 / Castra 1996), vérifier le caractère volitif, restituer conjointement les tests et combiner les méthodes en « trousse à outils ».",
    ],
    auteursCles: [
      {
        nom: "Donald Super (1957–1996), Daniel Levinson (1978), Bernice Neugarten & Danielle Riverin-Simard (1984)",
        apport: "Modèles déterministes du développement adulte : 4 stades/12 sous-stades (ACCI/IPCA), saisons de la vie (40 hommes), mitan de vie (40–45 ans, frises) et voyage interplanétaire (786 adultes, 3 temporalités).",
      },
      {
        nom: "Marcelle Gingras (2005), Mark Savickas, Vondracek & Patton / McMahon (1999)",
        apport: "Orientation tout au long de la vie (PTO, pp. 115–128) : 10 facteurs de Niles, adaptabilité (Savickas), approche contextuelle développementale (Vondracek) et théorie des systèmes (Patton & McMahon).",
      },
      {
        nom: "Denis Pelletier, Charles Bujold & Gilles Noiseux (ADVP) · André Botteman & Jean-Luc Bernaud",
        apport: "ADVP (logique éducative sur temps long en 4 étapes, Univ. Laval) ; psychométrie, intérêts professionnels (« la mobylette », Botteman) et Facteur G cognitif.",
      },
      {
        nom: "Claude Lemoine (2002), Jean-Philippe Gaudron & Sylvie Croity-Belz (2005) · Anne-Marie Vonthron & Christine Lagabrielle (2003)",
        apport: "Bilan de compétences en 3 phases et « emprise analytique » (Lemoine) ; revue des 14 processus psychologiques en jeu dans le BC (PTO, pp. 101–114) dont l'évolution des préoccupations de carrière (ACCI).",
      },
      {
        nom: "Alexandre Lhotellier (2004), Pierre Vermersch, Paul Ricœur & Daniel Bertaux",
        apport: "« Tenir conseil n'est pas donner des conseils » (critique de Piéron 1954, 3 axes) ; entretien d'explicitation (VAE) ; identité narrative et récits de vie (mise en cohérence des intermittents, Voyer).",
      },
    ],
    conceptsCles: [
      {
        terme: "IPCA / ACCI & Minicycles (Super / Dupont, Gingras & Tétreau)",
        definitionCourte: "Inventaire de 60 items (4 stades × 3 sous-stades) + item 61 sur le changement ; permet d'identifier les tâches développementales et les retours en exploration lors des transitions.",
      },
      {
        terme: "Facteur G & Paradigme Prédicteur–Critère (KSAOs)",
        definitionCourte: "Facteur général cognitif issu des tests d'aptitudes (logique, mémoire, célérité, Kohs), prédicteur le plus robuste de la performance pro, à distinguer des questionnaires d'intérêts/personnalité.",
      },
      {
        terme: "Méthode ADVP (4 étapes éducatives)",
        definitionCourte: "Activation du Développement Vocationnel et Personnel (Exploration, Cristallisation, Spécification, Réalisation) centrée sur l'implication du sujet sur un temps long.",
      },
      {
        terme: "Emprise analytique (Lemoine) & Norme d'internalité (Beauvois/Castra)",
        definitionCourte: "Boucle d'auto-attention rendant le bénéficiaire analyste de son BC (Lemoine) vs risque idéologique de culpabiliser les publics en échec en sur-valorisant les causes internes.",
      },
      {
        terme: "Tenir conseil (Lhotellier, 2004) & Identité narrative (Ricœur)",
        definitionCourte: "Délibération dialogique co-construisant un agir sensé (histoire-récit → histoire-problème) contre le verdict d'expert ; mise en cohérence biographique par les récits de vie.",
      },
    ],
    piegeExamen:
      "Contre-sens sanctionnés : 1) Interpréter littéralement un score IPCA sans écoute clinique (ex. lire le score de Mansour comme un « ralentissement de fin de carrière » plutôt qu'une quête d'innovation) ; 2) Confondre tests d'aptitudes (Facteur G, bonne/mauvaise réponse) et questionnaires/échelles (personnalité, intérêts, valeurs) ; 3) Confondre « tenir conseil » (délibération dialogique autonomisante, Lhotellier) et « donner des conseils » (prescription/verdict à la Piéron 1954) ; 4) Oublier la critique psychosociale de la norme d'internalité en bilan de compétences (Beauvois / Castra).",
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST120 — SYNTHÈSE GLOBALE UE
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst120-global",
    unitId: "pst120",
    badge: "PST120 · L'Essentiel de l'UE",
    titre: "Statistiques et méthodologie en psychologie du travail",
    filConducteur:
      "Choisir et interpréter avec rigueur le test statistique adapté à la nature des variables (nominales, ordinales, numériques) et à la structure du plan expérimental.",
    ceQuIlFautSavoir: [
      "Toute démarche empirique repose sur l'opérationnalisation d'une hypothèse théorique en hypothèse opérationnelle mettant en relation une Variable Indépendante (VI, manipulée/explicative) et une Variable Dépendante (VD, mesurée).",
      "Le choix d'un test dépend d'un arbre de décision à 3 critères : 1) Échelle de mesure de la VD (qualitative nominale, ordinale ou quantitative d'intervalle/rapport), 2) Nombre de groupes ou conditions (2 vs k), 3) Plan d'observation (groupes indépendants vs mesures répétées/appariées).",
      "La p-valeur (p-value) mesure la probabilité d'observer un résultat aussi extrême sous l'hypothèse nulle H0 : si p < α (seuil de 0,05), on rejette H0 au profit de H1.",
      "Un résultat statistiquement significatif (p < 0,05) ne prouve pas une importance clinique forte : il faut toujours calculer la taille d'effet (d de Cohen, η², V de Cramer) et vérifier la fidélité des échelles (Alpha de Cronbach).",
    ],
    ceQuIlFautRetenir: [
      "Arbre de décision express : 2 variables qualitatives → Khi-deux d'indépendance (χ²) ; 2 moyennes (groupes indépendants) → t de Student (ou Mann-Whitney si non-paramétrique) ; 3+ moyennes → ANOVA de Fisher (F) (ou Kruskal-Wallis).",
      "Règle d'or de décision : Si p < 0,05, rejet de H₀ (différence ou lien significatif). Attention : ne jamais dire « on accepte H₀ », mais « on ne peut pas rejeter H₀ ».",
      "Les 2 risques d'erreur : Risque α (1ère espèce : faux positif, rejeter H₀ alors qu'elle est vraie) vs Risque β (2ème espèce : faux négatif, conserver H₀ alors que H₁ est vraie). Puissance = 1 - β.",
      "Psychométrie : Validité (le test mesure-t-il bien ce qu'il prétend mesurer ?) ≠ Fidélité / Consistance interne (Alpha de Cronbach ≥ 0,70).",
    ],
    auteursCles: [
      {
        nom: "Karl Pearson & Charles Spearman",
        apport: "Test du Khi-deux (χ²), corrélation linéaire paramétrique (r de Bravais-Pearson) et corrélation de rangs (ρ de Spearman).",
      },
      {
        nom: "William Gosset (Student) & Ronald Fisher",
        apport: "Test t de comparaison de 2 moyennes et Analyse de la Variance (ANOVA, test F de Fisher).",
      },
      {
        nom: "Lee Cronbach & Jacob Cohen",
        apport: "Consistance interne des questionnaires (α de Cronbach) et indices de taille d'effet (d de Cohen, puissance statistique).",
      },
      {
        nom: "Stanley Stevens (1946)",
        apport: "Typologie des 4 échelles de mesure : Nominale, Ordinale, d'Intervalle et de Rapport (Ratio).",
      },
    ],
    conceptsCles: [
      {
        terme: "VI vs VD",
        definitionCourte: "Variable Indépendante (facteur explicatif / groupe) vs Variable Dépendante (mesure observée sur les sujets).",
      },
      {
        terme: "Hypothèse nulle (H0)",
        definitionCourte: "Hypothèse postulant l'absence d'effet ou de différence dans la population mère (μ₁ = μ₂).",
      },
      {
        terme: "Conditions d'application (Paramétrique)",
        definitionCourte: "Normalité de la distribution (Shapiro-Wilk) et homogénéité des variances (test de Levene).",
      },
      {
        terme: "Alpha de Cronbach",
        definitionCourte: "Indice de cohérence interne des items mesurant une même dimension latente (satisfaisant dès 0,70).",
      },
    ],
    piegeExamen:
      "Deux pièges classiques : 1) Confondre corrélation ($r$ significatif) et causalité ; 2) Utiliser un test pour échantillons indépendants alors qu'il s'agit d'un suivi longitudinal avant/après sur les mêmes salariés (échantillons appariés).",
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST124 — SYNTHÈSE GLOBALE UE
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst124-global",
    unitId: "pst124",
    badge: "PST124 · L'Essentiel de l'UE",
    titre: "Transformations digitales des activités et clinique des usages",
    filConducteur:
      "Analyser comment les technologies numériques, l'algorithmique et l'IA transforment le travail réel : entre risque d'intensification technocentrée et opportunité de développement du pouvoir d'agir (conception anthropocentrée).",
    ceQuIlFautSavoir: [
      "Un outil numérique n'est jamais neutre : selon la théorie de la genèse instrumentale (Pierre Rabardel, 1995), un artefact technique ne devient un « instrument » qu'après un double processus d'appropriation par le sujet.",
      "La clinique des usages (Marc-Éric Bobillier-Chaumon) montre que les technologies contemporaines peuvent soit assister l'activité (capacitantes), soit l'empêcher en rigidifiant les procédures et en invisibilisant le travail réel.",
      "Les exigences d'utilisabilité (Nielsen) et d'ergonomie IHM (8 critères de Bastien & Scapin) doivent être articulées avec l'utilité clinique et le sens du métier.",
      "Le management algorithmique et l'IA générative déplacent les frontières de la prescription cognitive et interrogent l'autonomie décisionnelle et l'identité professionnelle.",
    ],
    ceQuIlFautRetenir: [
      "Équation de Pierre Rabardel (1995) : Instrument = Artefact matériel/logiciel + Schèmes d'utilisation du sujet.",
      "Double processus de la Genèse Instrumentale : 1) Instrumentalisation (orientée vers l'artefact : l'usager détourne/personnalise l'outil, catachrèse) × 2) Instrumentation (orientée vers le sujet : l'outil transforme les schèmes cognitifs de l'opérateur).",
      "Approche Technocentrée vs Anthropocentrée : La conception technocentrée impose à l'humain de s'adapter aux restes du système ; la conception anthropocentrée (capacitante) place l'activité réelle et les marges de manœuvre au cœur du design.",
      "Critères ergonomiques IHM (Bastien & Scapin, 1993) : Guidage, Charge de travail, Contrôle explicite, Adaptabilité, Gestion des erreurs, Homogénéité, Signifiance des codes, Compatibilité.",
    ],
    auteursCles: [
      {
        nom: "Pierre Rabardel (1995)",
        apport: "Les hommes et les technologies : approche instrumentale, artefact vs instrument, genèse instrumentale et catachrèses.",
      },
      {
        nom: "Marc-Éric Bobillier-Chaumon",
        apport: "Titulaire de la chaire du Cnam : clinique des usages, technologies émergentes, IA et environnements capacitants.",
      },
      {
        nom: "J.M.C. Bastien & D.L. Scapin (1993)",
        apport: "Les 8 critères ergonomiques d'évaluation des interfaces homme-machine (IHM).",
      },
      {
        nom: "Fred Davis (TAM) & V. Venkatesh (UTAUT)",
        apport: "Modèles d'acceptation technologique : utilité perçue, facilité d'utilisation perçue et influence sociale.",
      },
    ],
    conceptsCles: [
      {
        terme: "Genèse instrumentale",
        definitionCourte: "Processus par lequel l'opérateur transforme un simple artefact en véritable instrument de son activité (instrumentation + instrumentalisation).",
      },
      {
        terme: "Catachrèse",
        definitionCourte: "Détournement créatif d'un outil par l'opérateur pour l'adapter aux besoins réels de la situation de travail.",
      },
      {
        terme: "Environnement capacitant (Falzon)",
        definitionCourte: "Milieu technico-organisationnel permettant aux opérateurs d'élargir leurs savoir-faire et de préserver leur santé.",
      },
      {
        terme: "Technostress & Surcharge informationnelle",
        definitionCourte: "Fatigue cognitive liée à l'hyper-connectivité, aux interruptions numériques et à l'opacité algorithmique.",
      },
    ],
    piegeExamen:
      "Ne jamais inverser Instrumentation et Instrumentalisation chez Rabardel : l'Instrumentation est dirigée vers le SUJET (qui adapte ses schèmes), tandis que l'Instrumentalisation est dirigée vers l'ARTEFACT (qu'on personnalise ou détourne).",
  },
];

export function getEssentielByUnit(unitId: PlanningUnitId): EssentielCoursCard[] {
  return ESSENTIEL_COURS_DATA.filter((item) => item.unitId === unitId);
}

export function getEssentielBySeanceId(seanceId: string): EssentielCoursCard | undefined {
  return ESSENTIEL_COURS_DATA.find((item) => item.seanceId === seanceId);
}
