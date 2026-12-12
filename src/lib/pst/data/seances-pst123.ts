import type { SeanceCoursItem } from "./seances-types";

export const SEANCES_PST123: SeanceCoursItem[] = [
  {
    id: "pst123-s1",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 1,
    titre: "Séance 1 (Cadrage Pédagogique) — Les Notions d'Identité en Sciences de l'Homme",
    sousTitre: "Du paradoxe d'Enthoven aux matrices de Dubar, Bourdieu et Sainsaulieu",
    enseignant: "M. Éric LUCY (Cnam)",
    dateSeance: "Semestre 1 (Cadrage & Préparation)",
    format: "webconference",
    dureeEnregistrement: "Dossier pédagogique complet & Support officiel E. Lucy",
    resumeExecutif: [
      "Le paradoxe de l'identité personnelle (Raphaël Enthoven) : 'C'est moi, mais je fais comme tout le monde'. L'identité n'est ni une essence biologique préexistante, ni une pure illusion imposée par la société : elle est une dialectique continue.",
      "Le plan officiel de M. Lucy s'articule autour de 12 auteurs majeurs : Piaget, Durkheim, Parsons, Kardiner, Weber, Becker, Merton, Rosenthal, Jakobson, Goffman, Bourdieu, Dubar.",
      "Trois grandes problématiques transversales : incorporation des normes, négociation du pouvoir/domination, et tension permanente entre identité pour soi et identité pour autrui.",
      "La grille d'analyse officielle de Claude Dubar : décomposition stricte entre Processus Relationnels (Axe social / Pour autrui / Actes d'attribution / 'Quel type d'homme dit-on que vous êtes ?') et Processus Biographiques (Axe temporel / Pour soi / Actes d'appartenance / 'Quel type d'homme dites-vous que vous êtes ?').",
      "La sociologie critique de Pierre Bourdieu : la formule canonique (dispositions + capital) × champ = habitus. La double vérité du travail (le travail comme exploitation objective et réalisation subjective enchantée).",
      "Modalités d'évaluation de PST123 : Épreuve finale de 2h sur table sans documents, choix entre Option A : Dissertation théorique ou Option B : Analyse de situation de travail.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre 2 options",
      optionsAuChoix: [
        "Option A : Dissertation théorique académique (ex: « En quoi l'identité professionnelle est-elle le résultat d'une double transaction selon Claude Dubar ? » ou « Discutez la double vérité du travail selon Pierre Bourdieu »).",
        "Option B : Analyse clinique d'une situation professionnelle (décortiquer un cas réel à partir des 4 modèles relationnels de Renaud Sainsaulieu ou de la grille des transactions de Dubar).",
      ],
      recommandationsNotation:
        "M. Lucy pénalise lourdement le bavardage psychologique ou journalistique. Pour avoir plus de 16/20, il faut impérativement utiliser le vocabulaire sociologique exact : « transaction biographique », « actes d'attribution », « violence symbolique », « habitus », « modèle affinitaire ».",
    },
    consignesOralesProf: [
      {
        titre: "Lecture obligatoire : Claude Dubar — La Socialisation (Chapitres 1 à 5)",
        typeTravail: "lecture",
        consigneExacte:
          "Lire attentivement les chapitres introductifs de l'ouvrage de Claude Dubar ('La socialisation : construction des identités sociales et professionnelles') mis à disposition sur l'espace Moodle. Repérer comment Dubar dépasse l'opposition entre sociologie fonctionnaliste et psychologie individuelle.",
        echeance: "Avant la séance 2",
        modaliteRendu: "Fiche de lecture personnelle en vue de l'AD 1.",
        recommandationsProf: "Être capable de schématiser les deux axes (temporel et relationnel).",
        lienAdId: "pst123-ad1-dubar",
      },
      {
        titre: "Visionnage vidéo : Raphaël Enthoven ('La philosophie de l'identité')",
        typeTravail: "recherche",
        consigneExacte:
          "Visionner les deux capsules vidéo de Raphaël Enthoven sur le paradoxe identitaire. Noter comment la quête de singularité personnelle s'appuie paradoxalement sur des codes culturels universels.",
        echeance: "Séance 1",
        modaliteRendu: "Notes de réflexion pour l'introduction de vos dissertations.",
        recommandationsProf: "Excellent levier d'accroche pour l'Option A d'examen.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Introduction Épistémologique : Qu'est-ce que l'Identité au Travail ?",
        points: [
          {
            titre: "Le paradoxe d'Enthoven : Singularité subjective vs Conformisme social",
            contenu:
              "Dans sa leçon sur la philosophie de l'identité, Raphaël Enthoven résume le paradoxe constitutif du sujet moderne : « L'identité personnelle est ce sentiment intime que 'c'est moi', tout en faisant exactement comme tout le monde ». Pour affirmer qui je suis, je suis obligé d'emprunter le vocabulaire, les vêtements, les titres et les rôles préexistants de ma société. En psychologie du travail, ce paradoxe s'exprime dans le choix du métier : nous cherchons à nous accomplir individuellement à travers des statuts sociaux préétablis.",
            auteurs: ["Raphaël Enthoven"],
          },
          {
            titre: "Dépasser la vision essentialiste de l'identité",
            contenu:
              "Pour M. Lucy et les sociologues du travail, l'identité n'est pas une 'substance psychologique' figée à la naissance ni un ADN moral. C'est un processus dynamique d'identification et de différenciation qui se construit et se déconstruit tout au long de la vie professionnelle lors des épreuves de travail.",
          },
        ],
      },
      {
        numero: "2",
        titre: "Les 4 Grands Paradigmes Sociologiques de l'Identité",
        points: [
          {
            titre: "1. Le paradigme fonctionnaliste et culturaliste (Durkheim, Parsons, Kardiner)",
            contenu:
              "L'identité est conçue comme l'intériorisation réussie des valeurs, des normes et des rôles prescrits par la société. L'institution façonne une 'personnalité de base'. Le travail assure l'intégration sociale et conjure l'anomie.",
            auteurs: ["Émile Durkheim", "Talcott Parsons", "Abram Kardiner"],
          },
          {
            titre: "2. Le paradigme de l'interactionnisme symbolique (Goffman, Becker)",
            contenu:
              "Erving Goffman (1963, Stigmate) distingue l'identité sociale réelle (les attributs effectifs que l'on possède) et l'identité sociale virtuelle (ce que le public projette sur nous lors de la mise en scène). Howard Becker (1963, Outsiders) démontre la puissance de l'étiquetage (labeling theory) : la déviance ou l'incompétence n'est pas une propriété intrinsèque de l'individu, mais un jugement d'attribution posé par ceux qui ont le pouvoir d'imposer leurs normes.",
            auteurs: ["Erving Goffman (1963)", "Howard S. Becker (1963)"],
          },
          {
            titre: "3. Le paradigme critique de la reproduction (Pierre Bourdieu)",
            contenu:
              "Pour Bourdieu, l'identité s'articule autour de la formule canonique : (Habitus + Capital) × Champ = Pratique. L'habitus est un système de dispositions durables et transposables, incorporé dès l'enfance. Le travail repose sur la 'double vérité' : c'est objectivement un lieu d'exploitation et d'asymétrie de capital, mais subjectivement vécu comme un engagement passionné et gratifiant.",
            auteurs: ["Pierre Bourdieu (1980, 1996)"],
          },
          {
            titre: "4. Le paradigme socioconstructiviste de la socialisation (Claude Dubar)",
            contenu:
              "Dubar réconcilie psychologie et sociologie en démontrant que l'identité est le produit indissociable d'une double transaction : entre l'axe temporel biographique (pour soi) et l'axe spatial relationnel (pour autrui).",
            auteurs: ["Claude Dubar (1991, 2000)"],
          },
        ],
      },
      {
        numero: "3",
        titre: "La Grille d'Analyse Officielle de Claude Dubar (Document E. Lucy)",
        points: [
          {
            titre: "Axe des Processus Relationnels (Identité pour autrui)",
            contenu:
              "Question centrale : « Quel type d'homme ou de femme dit-on que vous êtes ? ». Repose sur les actes d'attribution émis par les managers, les pairs et les institutions. C'est l'identité sociale virtuelle attribuée de l'extérieur. L'alternative vécue oscille entre coopération-reconnaissance (quand l'attribution valorise le sujet) et conflit-non reconnaissance (quand l'institution enferme le sujet dans un étiquetage réducteur ou déqualifié).",
          },
          {
            titre: "Axe des Processus Biographiques (Identité pour soi)",
            contenu:
              "Question centrale : « Quel type d'homme ou de femme dites-vous que vous êtes ? ». Repose sur les actes d'appartenance revendiqués subjectivement par le professionnel. C'est l'identité réflexive et intime. L'alternative vécue oscille entre continuité-reproduction (je poursuis l'héritage de mon métier d'origine) et rupture-production (je me convertis, je crée une nouvelle identité visée en faisant le deuil de mon statut antérieur).",
          },
          {
            titre: "Les 4 Formes Identitaires fondamentales de Dubar",
            contenu:
              "1. Identité de retrait / exclusion : attribution dévalorisée + refus d'adhérer à l'entreprise (exécutant précaire menacé) ; 2. Identité bloquée : ouvrier qualifié de métier dont le savoir est exproprié par les nouvelles technologies ; 3. Identité carriériste / mobilisation : promotion interne, conformité totale aux exigences managériales ; 4. Identité de réseau / affinitaire : mobilité externe, quête d'autonomie et individualisme stratégique.",
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Matrice Officielle d'Analyse des Stratégies Identitaires (Document E. Lucy / Cnam)",
        description: "Tableau de référence issu du document de cadrage de M. Lucy sur la double transaction de Claude Dubar",
        colonnes: ["Critères d'analyse", "Processus Relationnels (Pour autrui)", "Processus Biographiques (Pour soi)"],
        lignes: [
          {
            axe: "Question fondamentale posée",
            valeurs: [
              "« Quel type d'homme ou de femme dit-on que vous êtes ? »",
              "« Quel type d'homme ou de femme dites-vous que vous êtes ? »",
            ],
          },
          {
            axe: "Nature des actes",
            valeurs: [
              "Actes d'attribution (catégorisation externe, étiquetage managérial)",
              "Actes d'appartenance (affiliations revendiquées, récits de soi)",
            ],
          },
          {
            axe: "Identité selon Goffman",
            valeurs: [
              "Identité sociale 'virtuelle' (assignée par le public / l'organisation)",
              "Identité sociale 'réelle' (éprouvée intimement par l'acteur)",
            ],
          },
          {
            axe: "Tension transactionnelle",
            valeurs: [
              "Entre identités attribuées/proposées et identités assumées/incorporées",
              "Entre identités héritées du passé et identités visées vers l'avenir",
            ],
          },
          {
            axe: "Alternative de régulation",
            valeurs: [
              "Coopération & Reconnaissance ↔ Conflits & Non-reconnaissance",
              "Continuité & Reproduction ↔ Rupture & Nouvelle production de soi",
            ],
          },
          {
            axe: "Expérience vécue",
            valeurs: [
              "Expériences relationnelles du pouvoir, de l'autorité et des hiérarchies",
              "Expériences des stratifications, des inégalités et des bifurcations de carrière",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne pas confondre 'Acte d'attribution' et 'Acte d'appartenance'",
        erreurCourante: "Intervertir l'attribution (externe) et l'appartenance (interne).",
        rectificationAttendue:
          "L'attribution vient toujours d'autrui (l'institution, le chef, le regard des pairs). L'appartenance est toujours une proclamation du sujet ('je suis psychologue', 'je fais partie des soignants'). L'identité réussie est l'ajustement harmonieux entre les deux.",
        contexte: "Section 3 — Claude Dubar",
      },
      {
        titre: "Formule de Bourdieu et habitus",
        erreurCourante: "Présenter l'habitus comme un destin figé ou purement déterministe.",
        rectificationAttendue:
          "L'habitus est un système de dispositions durables mais génératrices. Il s'actualise dans la relation avec un 'champ' spécifique. Si le champ change, l'habitus peut entrer en crise (l'effet Don Quichotte ou l'hystérésis de l'habitus).",
        contexte: "Section 2 — Pierre Bourdieu",
      },
      {
        titre: "Sainsaulieu : les 4 modèles ne sont pas des personnalités psychologiques",
        erreurCourante: "Dire qu'un salarié est 'de nature fusionnelle' ou 'a un caractère de retrait'.",
        rectificationAttendue:
          "Pour Renaud Sainsaulieu (1977, L'Identité au travail), les 4 modèles (Fusionnel, Négociateur, Affinitaire, Retrait) sont le résultat objectif de l'organisation du travail et de la marge de pouvoir accordée à l'opérateur.",
        contexte: "Séance 3 & Option B d'examen",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. Le paradoxe de l'identité personnelle (Raphaël Enthoven) : Singularité vs Appartenance]
[00:06:30] M. ÉRIC LUCY : « Toute la psychosociologie de l'identité repose sur une tension fondatrice : comment concilier le désir d'être unique (singularité, authenticité du sujet) et le besoin vital d'être reconnu par un collectif (appartenance, conformité sociale) ? Comme le souligne Raphaël Enthoven, dès que je réponds à la question "Qui suis-je ?", je mobilise des catégories forgées par autrui : mon prénom, ma nationalité, mon métier. »

[2. Les fondements sociologiques : Durkheim, Goffman, Becker, Weber & Bourdieu]
[00:35:15] M. ÉRIC LUCY : « Chez Émile Durkheim, l'intégration par la solidarité organique et la socialisation méthodique protègent l'individu contre l'anomie (l'effondrement des repères normatifs). Avec Erving Goffman et Howard Becker, l'identité devient une dramaturgie interactionnelle : le sujet gère sa "façade personnelle" sur la scène sociale et tente de négocier l'écart entre l'identité sociale virtuelle (le stigmate ou l'étiquette collée par autrui) et son identité réelle. »
[01:08:40] M. ÉRIC LUCY : « Là où Max Weber distingue les 3 formes de domination légitime (traditionnelle, charismatique et rationnelle-légale bureaucratique), Pierre Bourdieu démontre que la socialisation opère par incorporation silencieuse d'un Habitus — un système de dispositions durables qui fonctionne comme une boussole sociale dans un champ structuré par la distribution inégale des capitaux (économique, culturel, social et symbolique). »

[3. Le modèle canonique de Claude Dubar (1991) : La Double Transaction Identitaire]
[01:42:20] M. ÉRIC LUCY : « Pour votre examen de PST123, le cœur théorique absolu est le modèle de Claude Dubar (La socialisation, 1991). L'identité professionnelle n'est jamais donnée une fois pour toutes à la sortie de l'école : elle est le produit instable d'une DOUBLE TRANSACTION permanente ! »
[01:56:10] M. ÉRIC LUCY : « Premièrement, la TRANSACTION BIOGRAPHIQUE (identité pour soi, axe temporel interne) : le sujet négocie avec lui-même entre ses identités héritées du passé et ses identités visées vers l'avenir, entre continuité et rupture biographique (comme votre propre reconversion vers le titre de psychologue du travail au Cnam !). »
[02:12:45] M. ÉRIC LUCY : « Deuxièmement, la TRANSACTION RELATIONNELLE (identité pour autrui, axe social externe) : confrontation entre les actes d'attribution émis par l'institution ("vous n'êtes qu'un exécutant") et les actes d'appartenance revendiqués par le sujet ("je suis un professionnel qualifié"). Lorsque l'institution refuse de reconnaître l'identité visée, la transaction se bloque et déclenche une crise identitaire majeure. »

[4. Les 4 identités au travail de Renaud Sainsaulieu & Méthodologie d'examen (Options A et B)]
[02:34:00] M. ÉRIC LUCY : « Renaud Sainsaulieu (L'identité au travail, 1977) montre que l'entreprise est un lieu d'apprentissage culturel du pouvoir et dégage 4 modèles identitaires : Fusionnel (solidarité défensive de masse), Négociateur (élite ouvrière de métier et encadrement qui débat des règles), Affinitaire (réseaux sélectifs de mobilité individuelle) et Retrait (investissement minimaliste hors-travail). À l'examen final, que vous choisissiez l'Option A (dissertation théorique) ou l'Option B (étude de cas clinique), croisez systématiquement la double transaction de Dubar avec la grille de pouvoir de Sainsaulieu ! »`,
    bibliographieCitee: [
      {
        titre: "La socialisation : construction des identités sociales et professionnelles",
        auteur: "Claude Dubar",
        annee: "1991 (5e éd. 2015)",
        remarque: "L'ouvrage socle incontournable de tout le cours de PST123 chez Armand Colin.",
      },
      {
        titre: "L'identité au travail : les effets culturels de l'organisation",
        auteur: "Renaud Sainsaulieu",
        annee: "1977 (Presses de Sciences Po)",
        remarque: "Étude empirique magistrale fondant les 4 modèles d'accès au pouvoir d'atelier.",
      },
      {
        titre: "La double vérité du travail",
        auteur: "Pierre Bourdieu",
        annee: "1996 (Actes de la recherche en sciences sociales)",
        remarque: "Article clé sur l'illusion biographique et l'enchantement du travail exploité.",
      },
      {
        titre: "La lutte pour la reconnaissance",
        auteur: "Axel Honneth",
        annee: "1992 (Éditions du Cerf)",
        remarque: "Les 3 sphères de reconnaissance et la sociologie du mépris social.",
      },
      {
        titre: "Une profession balkanisée : les psychologues du travail en France",
        auteur: "Thomas Le Bianic",
        annee: "2004",
        remarque: "Histoire sociologique de la conquête du titre de 1985 et de la chaire du Cnam.",
      },
      {
        titre: "Synthèse Académique Bento — Cours 1 Cadrage PST123 (M. Éric Lucy)",
        auteur: "M. Éric Lucy (Plateforme PST)",
        annee: "Octobre 2026",
        remarque: "Fiche PDF synthétique (1 page) : Enthoven, 12 auteurs, Bourdieu, Sainsaulieu & matrice de la double transaction de Dubar.",
        url: "/docs/PST123_Cours_1_Synthese_Cadrage_Lucy.pdf",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 2 : CADRAGE INITIAL, PRÉSENTATIONS & POSITIONNEMENT
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s2",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 2,
    titre: "Séance 2 — Tour de Table, Présentation de l'UE & Posture (« D'où l'on parle »)",
    sousTitre: "Séance de rentrée et de prise de contact : représentations des auditeurs et émergence de la posture — Aucun contenu théorique nouveau d'examen",
    enseignant: "Dr. Prisca LUTUMBA (Psychologue clinicienne du travail, Cnam Nouvelle-Aquitaine / Dax & Bordeaux)",
    dateSeance: "27 octobre 2026",
    format: "webconference",
    dureeEnregistrement: "1 h 30 min (Webconférence BigBlueButton)",
    resumeExecutif: [
      "Prise de contact et tour de table : Présentation réciproque de l'enseignante et des auditeurs du centre de formation. Recueil des parcours professionnels antérieurs et des motivations pour le Titre de Psychologue du Travail.",
      "Le principe d'énonciation située : Dr. Lutumba insiste sur l'importance de clarifier 'd'où l'on parle' pour identifier ses préjugés, ses attentes et son cadre de référence avant d'aborder les situations réelles de travail.",
      "Cadrage organisationnel : Présentation générale des objectifs de l'UE PST123 et articulation avec les regroupements en présentiel de Dax et Bordeaux.",
      "Note pédagogique officielle : Cette séance informelle ne comporte pas de nouveau modèle conceptuel à mémoriser pour l'épreuve écrite. La matière théorique fondamentale débute à la Séance 3 (cours du 3 novembre 2026).",
    ],
    consignesOralesProf: [
      {
        titre: "Prise en main de l'espace Moodle et lectures introductives",
        typeTravail: "lecture",
        consigneExacte:
          "Prendre connaissance des documents de cadrage déposés sur l'espace Moodle de l'UE et préparer vos questionnements en vue de la séance d'histoire et d'épistémologie.",
        echeance: "Avant la séance 3",
        modaliteRendu: "Consultation personnelle.",
        recommandationsProf: "Se familiariser avec l'environnement numérique de travail du Cnam.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Prise de Contact & Tour de Table Pédagogique",
        points: [
          {
            titre: "Présentation des auditeurs et posture d'écoute",
            contenu:
              "Séance relationnelle consacrée à la découverte de la promotion, à la diversité des trajectoires de reconversion et à la formulation des attentes vis-à-vis du titre RNCP.",
          },
          {
            titre: "Clarifier « d'où l'on parle »",
            contenu:
              "Sensibilisation à l'implication subjective du praticien : savoir expliciter son propre cadre pour ne pas plaquer de jugements hâtifs sur les futurs salariés accompagnés.",
          },
        ],
      },
    ],
    transcriptionIntegraleVerbatim: `[1. Présentation de l'UE et Tour de Table]
[00:05:00] DR. PRISCA LUTUMBA : « Bienvenue à tous dans cette UE PST123. Cette première rencontre ensemble est dédiée à faire connaissance, à écouter vos parcours et à voir d'où chacun parle avant de plonger dans la matière théorique. »`,
    bibliographieCitee: [
      {
        titre: "Guide pédagogique national de l'UE PST123",
        auteur: "Équipe pédagogique Cnam",
        annee: "2026",
        remarque: "Document cadre d'organisation du cursus.",
      },
      {
        titre: "Synthèse Académique Bento — Cours 2 PST123 (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba (Plateforme PST)",
        annee: "Octobre 2026",
        remarque: "Fiche PDF dédiée au Cours 2 du 27/10/2026 : prise de contact, énonciation située (« d'où l'on parle ») et renvoi vers C3.",
        url: "/docs/PST123_Cours_2_Synthese_Lutumba.pdf",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 3 : GENÈSE HISTORIQUE, ÉPISTÉMOLOGIE & PROFESSIONNALISATION
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s3",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 3,
    titre: "Séance 3 — Genèse Historique, Épistémologie & Professionnalisation du Psychologue",
    sousTitre: "Des origines psychotechniques et de la mesure (1879-1939) aux cliniques du travail, à la santé psychique et au statut légal au Cnam",
    enseignant: "Dr. Prisca LUTUMBA (Psychologue clinicienne du travail, Cnam Nouvelle-Aquitaine / Dax & Bordeaux)",
    dateSeance: "3 novembre 2026",
    format: "webconference",
    dureeEnregistrement: "1 h 31 min 17 s (Webconférence BigBlueButton — 169 séquences SRT)",
    resumeExecutif: [
      "Généalogie épistémologique et identité professionnelle : Se référant à Auguste Comte (« on connaît bien une science quand on connaît son histoire ») et aux travaux de Thomas Le Bianic (2004), Dr. Lutumba rappelle qu'être psychologue du travail clinicien au Cnam impose de savoir d'où l'on vient pour comprendre d'où l'on parle face aux institutions.",
      "Origines (1879-1914) : La psychologie du travail naît au croisement d'une psychologie qui cherche sa légitimité académique par la méthode expérimentale et la métrologie (Wundt 1879 à Leipzig, Binet 1889 à la Sorbonne, psychologie différentielle de Galton et Cattell) et d'une industrie en pleine seconde révolution qui rationalise ses cadences (Taylor, OST, « The right man in the right place », Münsterberg 1913, sélection des traminots par Lahy en 1908).",
      "L'Âge d'or de la psychotechnique (1914-1939) : Accéléré par la Première Guerre mondiale (tests Yerkes Army Alpha/Beta en 1917 aux USA), la discipline se focalise sur les aptitudes stables et prédictives. En France, l'INOP est fondé en 1928 par Henri Piéron au 41 rue Gay-Lussac (futur INETOP / Cnam). Cette période suscite une triple critique : scientifique (validité écologique faible), syndicale (sélection = élimination) et humaine (homme-machine décontextualisé).",
      "Les Trente Glorieuses (1945-1970) : Déplacement du focus vers les collectifs et l'organisation du travail comme variable à transformer (École des Relations Humaines de Mayo à Hawthorne, sociotechnique du Tavistock Institute). Émancipation universitaire avec la création de la Licence de psychologie par Lagache en 1947, essor de l'orientation (modèle RIASEC de Holland, Huteau et Guichard au Cnam, création de l'ANPE en 1967) et naissance de l'Ergonomie de l'activité (Wisner au Cnam, Faverge et Ombredane, couple prescrit/réel).",
      "De 1970 à nos jours : Chômage de masse, santé au travail et cliniques du Cnam. L'étude de Marienthal (1933) et Marie Jahoda mettent en lumière les 5 fonctions latentes de l'emploi (temps, lien social, but collectif, statut, régularité). Modélisation des RPS avec Karasek (Demande-Contrôle-Support) et Siegrist (Déséquilibre Effort-Récompense). Émergence des Cliniques du travail au Cnam : Psychodynamique du travail (Dejours), Clinique de l'activité (Clot) et Clinique des usages (Bobillier-Chaumon).",
      "Professionnalisation et Déontologie : Titre unique de psychologue protégé par la Loi du 25 juillet 1985 (art. 44). Inscription obligatoire au RPPS en tant que professionnels de santé mentale autonomes et indépendants (exercice non soumis à prescription médicale). Code de déontologie (6 principes, 32 articles) et distinction absolue entre 4 démarches d'étayage : Supervision, Analyse des Pratiques (APP), Intervision et Régulation.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre Option A (Dissertation) et Option B (Étude de cas)",
      optionsAuChoix: [
        "Option A : Dissertation théorique (ex: « Discutez l'évolution historique de la psychologie du travail, du dogme de l'adaptation de l'homme au poste à l'impératif de transformation du travail réel » ou « En quoi les fonctions latentes de l'emploi selon Marie Jahoda éclairent-elles les souffrances liées au chômage et à la précarité ? »).",
        "Option B : Étude de cas clinique d'entreprise (décortiquer une situation de RPS, burn-out ou restructuration en mobilisant Karasek, Siegrist ou Dejours, tout en posant le cadre déontologique strict du mandat du psychologue).",
      ],
      recommandationsNotation:
        "L'équipe pédagogique (Dr. Lutumba, M. Lucy, Pr. Lagabrielle) sanctionne sévèrement la confusion entre les dispositifs cliniques (confondre supervision personnelle et APP collective) ainsi que l'illusion d'une subordination médicale (prétendre que le psychologue travaille sous prescription). Utiliser les concepts exacts : 'fonctions latentes de l'emploi', 'latitude décisionnelle', 'déséquilibre effort-récompense', 'activité empêchée', 'indépendance déontologique'.",
    },
    consignesOralesProf: [
      {
        titre: "Écrit personnel de projection professionnelle (Agrément)",
        typeTravail: "recherche",
        consigneExacte:
          "Rédiger une courte note explicitant votre projection en tant que futur psychologue du travail : clarifier votre conception du travail, votre posture et la manière dont vous envisagez votre mandat. Cet exercice personnel constitue un premier socle pour la préparation de l'agrément professionnel.",
        echeance: "Pour le 6 novembre 2026",
        modaliteRendu: "Exercice réflexif personnel déposé sur Moodle / conservé pour le dossier d'agrément.",
        recommandationsProf: "Prenez ce moment pour vous : clarifier ses motifs profonds permet de construire sa solidité clinique face aux situations de souffrance.",
      },
      {
        titre: "Lecture obligatoire : Thomas Le Bianic (Histoire de la psychologie du travail au Cnam)",
        typeTravail: "lecture",
        consigneExacte:
          "Lire le texte de Thomas Le Bianic mis à disposition sur l'espace documentaire Moodle, retraçant la trajectoire socio-historique des sciences du travail et de la profession de psychologue au Cnam.",
        echeance: "Avant la prochaine séance en présentiel",
        modaliteRendu: "Fiche de repères généalogiques personnels.",
        recommandationsProf: "Texte fondamental partagé également en PST106 et PST124 pour comprendre la spécificité clinique du Cnam.",
      },
      {
        titre: "Lecture recommandée : Christophe Dejours — 'Travail, usure mentale'",
        typeTravail: "lecture",
        consigneExacte:
          "Lire ou feuilleter l'ouvrage fondateur de Christophe Dejours ('Travail, usure mentale', 1980) pour approfondir la dialectique souffrance/plaisir, les idéologies défensives de métier et le principe de reconnaissance.",
        echeance: "Semestre 1",
        modaliteRendu: "Notes de révision pour l'examen final et l'UE PST120.",
        recommandationsProf: "L'ouvrage de référence absolue pour toute copie d'examen traitant de la santé mentale au travail.",
      },
      {
        titre: "Recommandation déontologique forte : Engagement dans une supervision clinique",
        typeTravail: "recherche",
        consigneExacte:
          "Prendre connaissance des exigences déontologiques de supervision. Bien que le code ne l'impose pas sous forme d'obligation pénale, la supervision personnelle avec un tiers expérimenté est le garant incontournable de la qualité d'exercice et de l'élaboration psychique du psychologue.",
        echeance: "Dès l'entrée en pratique professionnelle / stage",
        modaliteRendu: "Démarche déontologique continue.",
        recommandationsProf: "Ne confondez jamais votre travail personnel / supervision avec l'analyse des pratiques en équipe.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Cadrage Épistémologique & Expériences de Pensée (1908 vs 2025)",
        points: [
          {
            titre: "Auguste Comte et la filiation Cnam : Savoir d'où l'on vient pour savoir d'où l'on parle",
            contenu:
              "Comme le formule Auguste Comte, on ne comprend pleinement une science que si l'on maîtrise son histoire. Au Cnam, la psychologie du travail s'inscrit dans une tradition clinique spécifique qui refuse l'assimilation à une pure technologie de gestion ou à une 'science molle'. Face aux sciences dures, la complexité du psychisme et de l'activité humaine en situation de travail constitue une science rigoureuse, ancrée dans le réel.",
            auteurs: ["Auguste Comte", "Thomas Le Bianic", "Dr. Prisca Lutumba"],
          },
          {
            titre: "Deux époques, deux postures : Le traminot de 1908 vs Le burn-out de 2025",
            contenu:
              "En 1908, face au conducteur de tramway (technologie émergente), le psychologue se focalisait sur l'observation des gestes, la sélection sensorimotrice et le découpage de la tâche (psychotechnique de Lahy). En 2025, face à un salarié en burn-out, la clinique impose une posture radicalement différente : accueil bienveillant de la souffrance, écoute de la vérité du sujet, refus de poser un diagnostic médical hâtif, investigation du *comment* l'organisation du travail a produit cet effondrement, et vigilance sur le risque suicidaire (formation sentinelle ARS).",
          },
          {
            titre: "Les 4 branches complémentaires de la discipline",
            contenu:
              "1) Psychologie du travail : analyse des activités, charge mentale, collectifs et santé ; 2) Psychologie de l'emploi (orientation/insertion) : rapport à l'emploi, mobilités, chômage (qui est une activité à part entière de recherche) et reconversion ; 3) Psychologie des organisations (PTO) : dynamique des groupes, management, communication et accompagnement du changement ; 4) Clinique du travail : au chevet de l'activité réelle, régulations subjectives et défenses.",
          },
        ],
      },
      {
        numero: "2",
        titre: "Période 1 (1879–1914) : Naissance de la Psychologie Scientifique & Rencontre Industrielle",
        points: [
          {
            titre: "La quête de légitimité scientifique par la méthode expérimentale et la mesure",
            contenu:
              "En 1879, Wilhelm Wundt fonde à Leipzig le premier laboratoire de psychologie expérimentale, dotant la discipline d'un trépied : un objet (les processus psychiques), une méthode (expérimentation et mesure) et un lieu (le laboratoire). En 1889, Alfred Binet crée le laboratoire de psychologie physiologique à la Sorbonne (dirigé par Henri Piéron dès 1912). Parallèlement, la psychologie différentielle (Galton, Cattell, Binet & Simon) rend l'individu mesurable dans ses facultés physiques et intellectuelles.",
            auteurs: ["Wilhelm Wundt", "Alfred Binet", "Henri Piéron", "Francis Galton", "James McKeen Cattell"],
          },
          {
            titre: "La seconde révolution industrielle et l'impératif de rendement",
            contenu:
              "La mécanisation, la concentration des usines et la cadence entraînent fatigue et accidents ouvriers (univers dépeint dans Les Temps modernes de Chaplin). En physiologie du travail, Angelo Mosso (ergographe, années 1880) et Jules Amar (Le moteur humain) optimisent le travailleur-machine. Frederick Winslow Taylor formalise l'OST par le chronométrage et la parcellisation des tâches, dictant l'adage 'The right man in the right place'. Walter Dill Scott applique dès 1903 la psychologie à la publicité et Hugo Münsterberg publie en 1913 'Psychology and Industrial Efficiency', acte de naissance de la psychologie industrielle. En France, Jean-Maurice Lahy applique dès 1908 la sélection psychotechnique aux conducteurs de tramway.",
            auteurs: ["Angelo Mosso", "Jules Amar", "Frederick Winslow Taylor", "Hugo Münsterberg", "Jean-Maurice Lahy", "Walter Dill Scott"],
          },
          {
            titre: "Clivage méthodologique : Qualitatif Cnam vs Quantitatif du Nord / PTO",
            contenu:
              "Tandis que la psychologie des organisations d'inspiration anglo-saxonne ou scandinave privilégie les enquêtes quantitatives par questionnaires statistiques, la clinique du travail francophone du Cnam valorise les démarches qualitatives de terrain : ce que la métrologie ne peut quantifier, ce sont le rapport singulier au travail, les arbitrages de métier et la créativité du sujet face au réel.",
          },
        ],
      },
      {
        numero: "3",
        titre: "Période 2 (1914–1939) : L'Âge de la Psychotechnique et Débats Critiques",
        points: [
          {
            titre: "La Première Guerre mondiale : Accélérateur de la sélection de masse",
            contenu:
              "En 1917 aux États-Unis, Robert Yerkes supervise la passation des tests Army Alpha (lettrés) et Army Beta (illettrés) sur plus de 1,7 million de conscrits, démontrant l'utilité des tests d'aptitude pour affecter les hommes aux postes. En Europe, la psychométrie s'étend à la sélection des pilotes d'aviation, chauffeurs et téléphonistes.",
            auteurs: ["Robert Yerkes"],
          },
          {
            titre: "Définition, postulats et outillage de la Psychotechnique",
            contenu:
              "La psychotechnique applique les méthodes différentielles et expérimentales à la sélection et à l'orientation professionnelle. Elle repose sur le postulat que les aptitudes individuelles sont mesurables, stables dans le temps et prédictives de la performance future. Outils : tests sensorimoteurs, tests d'attention, chronométrages et profils de postes.",
          },
          {
            titre: "L'institutionnalisation en France : L'INOP au 41 rue Gay-Lussac et le rôle phare du Cnam",
            contenu:
              "Création en 1928 de l'Institut National d'Orientation Professionnelle (INOP) par Henri Piéron, qui deviendra l'INETOP rattaché au Cnam au 41 rue Gay-Lussac à Paris (siège actuel du laboratoire CRTD et de la chaire de psychologie du travail). Le Cnam s'affirme comme le haut-lieu national de formation des psychotechniciens et de recherche en physiologie du travail. Fondation de l'AIPTLF au Cnam par Pierre Goguelin.",
            auteurs: ["Henri Piéron", "Pierre Goguelin"],
          },
          {
            titre: "Les trois niveaux de critiques et de contestation de la psychotechnique",
            contenu:
              "1) Critique scientifique : validité prédictive fragile hors du laboratoire, incapacité à saisir l'intelligence rusée en situation ; 2) Critique syndicale : dénonciation d'un instrument de flicage patronal et de tri des ouvriers ('sélection = élimination') ; 3) Critique épistémologique : réductionnisme d'un individu isolé et passif, ignorance des dynamiques collectives et de l'organisation concrète.",
          },
        ],
      },
      {
        numero: "4",
        titre: "Période 3 (1945–1970) : Relations Humaines, Tavistock, Ergonomie & Institutionnalisation",
        points: [
          {
            titre: "L'École des Relations Humaines et l'approche socio-technique",
            contenu:
              "Elton Mayo (usines Western Electric de Hawthorne, 1927-1932) met au jour l'effet Hawthorne : la reconnaissance, l'attention managériale et le climat de groupe stimulent la productivité plus que l'éclairage physique. Kurt Lewin théorise la dynamique de groupe, les styles de leadership et la recherche-action. Au Royaume-Uni, l'Institut Tavistock (1950, Trist & Bamforth) forge le concept socio-technique : l'organisation du travail est l'articulation indissociable d'un système technique et d'un système social, devenant une variable à transformer.",
            auteurs: ["Elton Mayo", "Kurt Lewin", "Eric Trist", "Ken Bamforth"],
          },
          {
            titre: "Naissance de l'Ergonomie de l'activité au Cnam : Alain Wisner, Ombredane et Faverge",
            contenu:
              "Alain Wisner (chaire d'ergonomie du Cnam) opère une révolution copernicienne : l'analyse ergonomique met en évidence l'écart irréductible entre la tâche prescrite et l'activité réelle. André Ombredane et Jean-Marie Faverge publient en 1955 'L'analyse du travail', fondant la méthodologie d'observation clinique de terrain.",
            auteurs: ["Alain Wisner", "André Ombredane", "Jean-Marie Faverge"],
          },
          {
            titre: "Autonomie universitaire et essor de l'orientation",
            contenu:
              "1947 marque la création de la Licence de psychologie à l'université par Daniel Lagache, émancipant la psychologie de la tutelle de la philosophie et de la médecine. Dans l'orientation, John Holland développe le modèle RIASEC, tandis qu'au Cnam, Michel Huteau et Jean Guichard fondent l'accompagnement tout au long de la vie. En 1967, l'État crée l'ANPE.",
            auteurs: ["Daniel Lagache", "John Holland", "Michel Huteau", "Jean Guichard"],
          },
        ],
      },
      {
        numero: "5",
        titre: "Période 4 (1970–Aujourd'hui) : Chômage, RPS, Modèles du Stress & Cliniques du Cnam",
        points: [
          {
            titre: "Chômage de masse, identité et les 5 fonctions latentes de l'emploi (Jahoda, Marienthal 1933)",
            contenu:
              "Dès 1933, l'étude de Marienthal (Marie Jahoda, Paul Lazarsfeld, Hans Zeisel) démontre que la privation d'emploi entraîne apathie, déstructuration temporelle et déchéance identitaire. Jahoda théorise les 5 fonctions latentes structurantes du travail : cadre temporel, contacts sociaux élargis, buts collectifs, statut social et activité régulière. Éric Hamraoui rappelle que l'adulte continue de se forger par le travail (allégorie des 3 tailleurs de pierre : tailler un caillou, faire un porche, bâtir une cathédrale). En 1991, la loi consacre le Bilan de compétences.",
            auteurs: ["Marie Jahoda", "Paul Lazarsfeld", "Éric Hamraoui"],
          },
          {
            titre: "Modélisation du stress et des RPS : Karasek, Siegrist, Maslach et Hirigoyen",
            contenu:
              "Robert Karasek (1979) modélise le Job Strain par la tension entre demande psychologique et latitude décisionnelle (marge de manœuvre), complété par le soutien social (Isostrain). Johannes Siegrist (1996) développe le modèle DER (Déséquilibre Effort-Récompense) centré sur la reconnaissance, l'estime et les perspectives. Herbert Freudenberger (1974) et Christina Maslach (1981, test MBI) décrivent le burn-out en 3 dimensions (épuisement, cynisme, perte d'accomplissement). Marie-France Hirigoyen (1998) théorise le harcèlement moral, inscrit dans la loi de 2002. En 2011, le rapport Gollac cartographie 6 axes de RPS.",
            auteurs: ["Robert Karasek", "Johannes Siegrist", "Christina Maslach", "Marie-France Hirigoyen", "Michel Gollac"],
          },
          {
            titre: "Les Cliniques du travail au Cnam : Dejours, Clot et Bobillier-Chaumon",
            contenu:
              "Christophe Dejours fonde la Psychodynamique du travail (Travail, usure mentale 1980, Souffrance en France 1998) : dialectique souffrance/plaisir, défenses collectives de métier, résonance symbolique et jugements de reconnaissance (utilité par la hiérarchie, beauté par les pairs). Yves Clot développe la Clinique de l'activité (La fonction psychologique du travail 1999) : activité empêchée, travail bien fait, genre professionnel et style, développement du pouvoir d'agir par autoconfrontation. Marc-Éric Bobillier-Chaumon anime la Clinique des usages : acceptation située des technologies numériques contre le déterminisme technique.",
            auteurs: ["Christophe Dejours", "Yves Clot", "Marc-Éric Bobillier-Chaumon"],
          },
        ],
      },
      {
        numero: "6",
        titre: "Professionnalisation, Statut Légal (Loi 1985, RPPS), Déontologie & Étayage Clinique",
        points: [
          {
            titre: "Protection du titre (Loi du 25 juillet 1985) et inscription RPPS",
            contenu:
              "L'article 44 de la Loi du 25 juillet 1985 protège pénalement le titre de psychologue (Master 2 universitaire ou Titre RNCP niveau 7 du Cnam). Les psychologues disposent d'un numéro RPPS (Répertoire Partagé des Professionnels de Santé) : ils sont reconnus comme professionnels de santé mentale autonomes et indépendants issus des SHS, non assujettis à la prescription médicale d'intervention.",
          },
          {
            titre: "Code de déontologie des psychologues (1996, réactualisé 2012 / 2021)",
            contenu:
              "Articulé autour de 6 principes fondamentaux (Respect des droits de la personne et dignité, Compétence, Responsabilité et autonomie, Rigueur méthodologique, Intégrité et probité, Respect du but assigné) et 32 articles. Le respect de la dignité et le consentement éclairé constituent la boussole inaliénable du psychologue.",
          },
          {
            titre: "Les 4 démarches d'étayage clinique : Supervision vs APP vs Intervision vs Régulation",
            contenu:
              "1) Supervision : espace clinique personnel et régulier avec un tiers superviseur externe pour élaborer sur son rapport intime aux situations cliniques, ses doutes et ses résonances affectives (outil de travail fondamental) ; 2) Analyse des Pratiques Professionnelles (APP) : dispositif d'animation collective pour une équipe de praticiens de terrain ; 3) Intervision : partage collégial horizontal et autogéré entre pairs sans tiers ; 4) Régulation : traitement d'urgence des conflits interpersonnels et des blocages de coopération au sein d'une équipe.",
            auteurs: ["Dr. Prisca Lutumba"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Évolution Historique de la Psychologie du Travail en 4 Grandes Périodes",
        colonnes: ["Période", "Auteurs Phares", "Paradigme Dominant", "Finalité de l'Intervention"],
        lignes: [
          {
            axe: "1879–1914 : Origines",
            valeurs: [
              "Wundt, Binet, Piéron, Taylor, Münsterberg, Lahy",
              "Psychologie métrique, laboratoire expérimental & rationalisation industrielle",
              "Mesurer les aptitudes pour adapter l'homme au poste ('The right man in the right place')",
            ],
          },
          {
            axe: "1914–1939 : Psychotechnique",
            valeurs: [
              "Yerkes (Army Alpha/Beta), Piéron (INOP 1928), Lahy",
              "Psychotechnique des aptitudes stables et prédictives ; sélection militaire et civile",
              "Trier, orienter et affecter les travailleurs ; fortes critiques syndicales ('sélection = élimination')",
            ],
          },
          {
            axe: "1945–1970 : Trente Glorieuses",
            valeurs: [
              "Mayo (Hawthorne), Lewin, Tavistock, Wisner (Cnam), Lagache (Licence 1947)",
              "Relations humaines, dynamique de groupe, sociotechnique & Ergonomie de l'activité",
              "Interroger l'organisation comme variable à transformer ; distinguer tâche prescrite et activité réelle",
            ],
          },
          {
            axe: "1970–Aujourd'hui : Cliniques & Droit",
            valeurs: [
              "Jahoda, Karasek, Siegrist, Dejours, Clot, Bobillier-Chaumon, Loi 1985",
              "Cliniques du travail (Psychodynamique, Activité, Usages), santé psychique et déontologie",
              "Transformer le travail réel, soigner la souffrance, développer le pouvoir d'agir et protéger la personne",
            ],
          },
        ],
      },
      {
        titre: "Les 4 Dispositifs d'Étayage Clinique de la Pratique Professionnelle",
        colonnes: ["Dispositif", "Public & Cadre", "Finalité Clinique", "Rôle du Tiers / Animateur"],
        lignes: [
          {
            axe: "Supervision",
            valeurs: [
              "Individuel ou très petit groupe de psychologues",
              "Élaborer sur son rapport personnel au travail, analyser ses résonances affectives et transferts",
              "Superviseur expérimenté, extérieur et garant de l'élaboration psychique (outil de travail vital)",
            ],
          },
          {
            axe: "Analyse des Pratiques (APP)",
            valeurs: [
              "Équipe pluridisciplinaire (soignants, éducateurs, travailleurs sociaux, encadrement)",
              "Analyser collectivement des situations de terrain pour enrichir les compétences professionnelles",
              "Psychologue ou intervenant tiers, animateur méthodologique garant du cadre de bienveillance",
            ],
          },
          {
            axe: "Intervision",
            valeurs: [
              "Groupe de pairs praticiens de même niveau hiérarchique et statutaire",
              "Échanges d'expériences, soutien confraternel et mutualisation d'outils",
              "Aucun tiers : fonctionnement horizontal, collégial, paritaire et symétrique",
            ],
          },
          {
            axe: "Régulation",
            valeurs: [
              "Collectif de travail ou service en situation de crise organisationnelle",
              "Dénouer les conflits relationnels, clarifier les rôles et rétablir la coopération",
              "Régulateur / Médiateur externe intervenant ponctuellement sur la dynamique du groupe",
            ],
          },
        ],
      },
      {
        titre: "Confrontation Épistémologique : Clinique Cnam vs Approche Métrique PTO",
        colonnes: ["Dimension", "Clinique du Travail (Cnam)", "Psychologie des Organisations (Nord / PTO)"],
        lignes: [
          {
            axe: "Méthodologie privilégiée",
            valeurs: [
              "Méthodes qualitatives de terrain : entretiens cliniques, observations fines, autoconfrontations",
              "Méthodes quantitatives : questionnaires standardisés, modélisations statistiques, enquêtes de climat",
            ],
          },
          {
            axe: "Statut du sujet",
            valeurs: [
              "Sujet singulier, auteur de son activité, doté d'une parole propre et d'une histoire vécue",
              "Échantillon d'opérateurs regroupés par variables d'attitudes, scores psychométriques et traits",
            ],
          },
          {
            axe: "Conception du travail",
            valeurs: [
              "Épreuve du réel, espace de subjectivation, lieu de souffrance et de plaisir, opératrice de santé",
              "Ensemble de tâches définies, environnement d'objectifs, leviers de performance et d'engagement",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne jamais confondre 'Supervision' et 'Analyse des Pratiques Professionnelles (APP)'",
        erreurCourante: "Utiliser indifféremment les deux termes ou croire que l'APP remplace la supervision du psychologue.",
        rectificationAttendue:
          "La supervision est un espace d'élaboration intime sur son propre réel de praticien face à un superviseur expérimenté (outil individuel de santé et de déontologie). L'APP est un dispositif d'équipe pluridisciplinaire animé par le psychologue au bénéfice des professionnels d'une structure.",
        contexte: "Section 6 & Pratique déontologique",
      },
      {
        titre: "Le psychologue n'est pas un paramédical sous prescription médicale",
        erreurCourante: "Écrire qu'un médecin prescrit des séances de psychologie ou un protocole d'intervention en entreprise.",
        rectificationAttendue:
          "En vertu de la Loi du 25 juillet 1985 et de son enregistrement RPPS, le psychologue est un professionnel de santé mentale indépendant issu des sciences humaines et sociales. Il conserve la totale maîtrise de ses outils, du nombre de séances et de sa démarche diagnostique.",
        contexte: "Section 6 — Cadre légal et RPPS",
      },
      {
        titre: "Distinguer le modèle de Karasek (Job Strain) du modèle de Siegrist (DER / ERI)",
        erreurCourante: "Attribuer la notion de reconnaissance à Karasek ou réduire Siegrist à la charge de travail.",
        rectificationAttendue:
          "Karasek évalue la tension au travail par le croisement Demande psychologique / Latitude décisionnelle (contrôle) + Soutien social. Siegrist se focalise sur le déséquilibre entre l'Effort consenti (surinvestissement) et la Récompense symbolique/matérielle obtenue (estime, salaire, perspectives de carrière).",
        contexte: "Section 5 — Modèles du stress",
      },
      {
        titre: "Accueil clinique du burn-out : investigation de l'organisation vs diagnostic psychiatrique",
        erreurCourante: "Poser un diagnostic médical précipité ou réduire le burn-out à une fragilité individuelle du salarié.",
        rectificationAttendue:
          "Le psychologue clinicien du travail accueille la vérité de la souffrance sans jugement, explore le 'comment' l'organisation du travail et l'activité empêchée ont épuisé le sujet, et évalue méthodiquement le risque suicidaire (formation sentinelle ARS) sans psychologiser les dysfonctionnements managériaux.",
        contexte: "Section 1 — Expérience de pensée 2025",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. Cadrage Épistémologique & Expériences de Pensée (1908 vs 2025)]
[00:01:05] DR. PRISCA LUTUMBA : « C'est Auguste Comte qui disait qu'on connaît bien une science quand on connaît son histoire. C'est important de savoir, quand vous allez mettre les deux pieds dans la psychologie du travail, d'où vous venez. En étant psychologue du travail issu du Cnam, donc psychologue clinicien du travail, connaître votre histoire généalogique permet de voir d'où l'on parle quand on prend la parole. »
[00:21:40] DR. PRISCA LUTUMBA : « La psychologie du travail est une science humaine et sociale. Comparativement à des physiciens, ils vont dire que nous avons une 'science molle'. Il faut m'expliquer en quoi la complexité de l'humain est une science molle ! Nous sommes dans le dur. Ne nous laissons pas minimiser, c'est une science rigoureuse. »
[00:19:15] DR. PRISCA LUTUMBA : « En 2025, quand vous recevez quelqu'un en burn-out, on ne pose pas de diagnostic hâtif. On accueille la souffrance, on écoute la vérité du sujet, et on cherche à comprendre le 'comment' on a pu en arriver là en interrogeant la manière dont le travail est organisé. Et on évalue le risque vital et suicidaire — je vous encourage d'ailleurs à suivre la formation sentinelle de l'ARS. »

[2. Origines (1879-1914) : Naissance de la Psychologie Industrielle & Méthodes Cnam]
[00:36:20] DR. PRISCA LUTUMBA : « S'il y a une phrase de conclusion à retenir sur les origines, c'est que la psychologie du travail naît d'une rencontre entre une psychologie qui cherche sa légitimité scientifique par la mesure et l'expérimentation, et une industrie qui cherche à augmenter son rendement. »
[00:40:15] DR. PRISCA LUTUMBA : « Dans la vision taylorienne, l'adage fondamental que vous allez souvent entendre est : 'The right man in the right place' — l'homme qu'il faut à la place qu'il faut, dans une logique d'ajustement mécanique au poste. »
[00:43:50] DR. PRISCA LUTUMBA : « Au Cnam, en psychologie clinique du travail en tout cas, nous sommes presque exclusivement sur des méthodes qualitatives. Certains de nos collègues en psychologie des organisations (PTO) ou nos confrères nordiques font beaucoup de quantitatif avec des stats et des questionnaires. Mais ce que la mesure quantitative ne mesure pas, ce sont les capacités d'adaptation et le rapport intime au travail de l'humain. »

[3. L'Âge Psychotechnique (1914-1939) & Débats Critiques au 41 rue Gay-Lussac]
[00:37:45] DR. PRISCA LUTUMBA : « En 1917, Robert Yerkes dirige la passation de tests collectifs pour l'armée américaine : c'est la première démonstration de masse de l'utilité des tests pour affecter des hommes aux postes selon leurs aptitudes. »
[00:41:20] DR. PRISCA LUTUMBA : « En 1928, c'est la création de l'INOP sous l'impulsion d'Henri Piéron. Cet institut va donner naissance à l'INETOP au 41 rue Gay-Lussac, là où se trouve le laboratoire CRTD et où siège notre titulaire de chaire de psychologie du travail au Cnam, Marc-Éric Bobillier-Chaumon. C'est une adresse à retenir comme un pèlerinage : 41 rue Gay-Lussac, 3e étage ! »
[00:46:10] DR. PRISCA LUTUMBA : « L'entre-deux-guerres est l'âge de la psychotechnique, mais cela déclenche trois niveaux de débats : scientifique sur la validité prédictive, syndical contre le tri patronal ('sélection = élimination'), et épistémologique car une psychologie centrée sur l'individu isolé peine à rendre compte de l'activité réelle et des collectifs. »

[4. Chômage, Fonctions Latentes de l'Emploi & Modèles du Stress (1970 à nos jours)]
[01:04:10] DR. PRISCA LUTUMBA : « Les antécédents fondateurs sur le chômage, c'est l'étude de Marienthal en 1933 dans un village autrichien par Marie Jahoda. Elle théorise sur les 5 fonctions latentes de l'emploi : structuration du temps, contacts sociaux hors famille, but collectif, statut social et activité régulière. Quand on perd son travail, on perd cette structure identitaire. »
[01:08:30] DR. PRISCA LUTUMBA : « Karasek évalue le stress par l'écart entre la demande psychologique et la latitude décisionnelle (marge de manœuvre). Johannes Siegrist le complète avec son modèle du déséquilibre entre effort consenti et récompense obtenue, car dans Karasek on ne voyait pas le levier de reconnaissance de l'individu. »
[01:11:50] DR. PRISCA LUTUMBA : « Pour la psychodynamique du travail, c'est Christophe Dejours avec son ouvrage principal : 'Travail, usure mentale' — c'est la référence du cours pour comprendre la souffrance, le plaisir au travail, les défenses collectives et la reconnaissance. Et pour la clinique de l'activité, c'est Yves Clot avec 'La fonction psychologique du travail' et le développement du pouvoir d'agir. »

[5. Professionnalisation, Statut Légal RPPS & Impératif Déontologique de Supervision]
[01:15:25] DR. PRISCA LUTUMBA : « En juillet 1985 est votée la loi de protection du titre de psychologue. Nous avons un numéro RPPS au répertoire partagé des professionnels de santé : nous sommes professionnels de santé mentale autonomes et indépendants ! Un médecin ne nous prescrit pas un protocole ni un nombre de séances en entreprise, car nous sommes issus des sciences humaines et sociales et autonomes dans notre pratique. »
[01:20:40] DR. PRISCA LUTUMBA : « Quand vous vous installerez à votre compte, sachez que nous avons le même code APE que les sophrologues, mais aussi textuellement que les voyantes et les marabouts : 'sciences humaines non classées ailleurs' ! Ne tombons pas dans le piège de la concurrence avec les coachs ou les infirmiers de pratique avancée : valorisons notre rigueur universitaire bac+5 et soyons ambassadeurs de notre discipline. »
[01:23:15] DR. PRISCA LUTUMBA : « Est-ce qu'il faut adapter l'homme au travail ou transformer le travail ? La réponse Cnam est sans équivoque : on ne va pas demander à l'homme d'être plus fort pour encaisser le travail de trois personnes ! Quand on intervient, oui on répond à une commande d'employeur commanditaire, mais notre fondement numéro un est la protection de la personne et de sa dignité. »
[01:29:10] DR. PRISCA LUTUMBA : « Je vous encourage vivement à vous faire superviser. C'est un outil de travail fondamental du psychologue ! La supervision permet, face à la matière humaine et au réel du travail que vous détricotez en entretien, d'élaborer sur votre propre rapport aux situations. Ne confondez pas cela avec l'analyse des pratiques (APP), qui est un travail d'équipe, ni avec la régulation ou l'intervision. »`,
    bibliographieCitee: [
      {
        titre: "Une profession balkanisée : les psychologues du travail en France (1910-1990)",
        auteur: "Thomas Le Bianic",
        annee: "2004",
        remarque: "Étude socio-historique fondamentale sur l'INOP, la conquête du titre de 1985 et l'histoire de la chaire du Cnam.",
      },
      {
        titre: "Les Chômeurs de Marienthal",
        auteur: "Marie Jahoda, Paul Lazarsfeld, Hans Zeisel",
        annee: "1933 (Trad. Minuit 1981)",
        remarque: "L'enquête sociologique fondatrice sur les dégâts psychiques du chômage et les fonctions latentes de l'emploi.",
      },
      {
        titre: "Travail, usure mentale : de la psychopathologie à la psychodynamique du travail",
        auteur: "Christophe Dejours",
        annee: "1980 (Nouvelle éd. Bayard 2000)",
        remarque: "L'ouvrage de référence cité par Dr. Lutumba sur les défenses collectives et la souffrance au travail.",
      },
      {
        titre: "La fonction psychologique du travail",
        auteur: "Yves Clot",
        annee: "1999 (PUF)",
        remarque: "Texte socle de la Clinique de l'activité sur le travail bien fait, le genre professionnel et le pouvoir d'agir.",
      },
      {
        titre: "Psychology and Industrial Efficiency",
        auteur: "Hugo Münsterberg",
        annee: "1913 (Houghton Mifflin)",
        remarque: "Acte de naissance de la psychologie industrielle moderne appliquant la psychométrie au travail.",
      },
      {
        titre: "Le Harcèlement moral : la violence perverse au quotidien",
        auteur: "Marie-France Hirigoyen",
        annee: "1998 (Syros)",
        remarque: "L'ouvrage clinique ayant conduit à la reconnaissance législative du harcèlement en 2002.",
      },
      {
        titre: "Code de déontologie des psychologues",
        auteur: "Commission Nationale Consultative de Déontologie des Psychologues (CNCDP)",
        annee: "1996 (Réactualisé 2012 / 2021)",
        remarque: "Cadre éthique et juridique régissant l'indépendance, la supervision et la dignité de la personne.",
      },
      {
        titre: "Synthèse Académique Bento — Cours 3 PST123 (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba (Plateforme PST)",
        annee: "Novembre 2026",
        remarque: "Fiche PDF complète (2 pages) : Genèse 1879–aujourd'hui, Jahoda, Karasek/Siegrist, Loi 1985/RPPS & 4 dispositifs d'étayage.",
        url: "/docs/PST123_Cours_3_Synthese_Lutumba.pdf",
      },
      {
        titre: "Retranscription Complète Nettoyée & Horodatée — Cours 3 PST123 (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba",
        annee: "Novembre 2026",
        remarque: "Intégralité des 1 h 31 min 17 s (169 séquences SRT du 3 novembre 2026) nettoyée en 6 chapitres (14 pages PDF).",
        url: "/docs/PST123_Cours_3_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "Diaporama Officiel Cours 3 — Repères historiques (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba",
        annee: "Novembre 2026",
        remarque: "Support visuel projeté en séance (8 diapositives : frises 1879–2002, paysage théorique pluriel & tensions).",
        url: "/docs/PST123_Cours_3_Diaporama_Lutumba.pdf",
      },
    ],
  },
  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 4 : SPÉCIFICITÉS DE L'ACCOMPAGNEMENT EN MILIEU DE TRAVAIL
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s4",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 4,
    titre: "Séance 4 — Spécificités de l'Accompagnement en Milieu de Travail & Posture Clinique du Psychologue",
    sousTitre: "De la cellule d'écoute à l'analyse du travail réel : niveaux de prévention, dispositifs d'étayage et déontologie de l'intervention",
    enseignant: "Dr. Prisca LUTUMBA (Psychologue clinicienne du travail, Cnam Nouvelle-Aquitaine / Dax & Bordeaux)",
    dateSeance: "7 novembre 2026",
    format: "presentiel",
    dureeEnregistrement: "2 h 01 min (Regroupement présentiel, Salle 2 - Sadi Carnot)",
    resumeExecutif: [
      "Déplacement clinique de la commande : Face à une direction demandant une « cellule d'écoute » suite à des arrêts maladie répétés, le clinicien refuse de cibler l'individu et de violer le secret médical (l'employeur n'a pas accès aux motifs médicaux). Il déplace l'analyse vers l'organisation, les arbitrages de métier et l'écart entre travail prescrit et travail réel.",
      "L'analyse de la demande comme premier acte de transformation : Contrairement à un audit technique qui valide passivement un cahier des charges, l'analyse clinique de la demande questionne le commanditaire, fait émerger les enjeux non-dits et commence déjà à transformer les représentations de la gouvernance (« poser le problème, c'est déjà commencer à le résoudre »).",
      "PTO vs Cliniques du travail au Cnam : La PTO anglo-saxonne use d'une approche hypothético-déductive et quantitative par questionnaires posés a priori ; le Cnam revendique une démarche inductive et qualitative fondée sur l'observation de l'activité réelle et l'écoute du vécu des salariés (« le réel de l'activité englobe ce qu'on fait, ce qu'on ne peut pas faire, ce qu'on voudrait faire et ce qu'on fait pour ne pas faire », selon Yves Clot).",
      "La santé comme pouvoir d'agir et créativité : La santé n'est pas l'absence de symptômes mais la préservation d'une marge de manœuvre, du pouvoir d'agir et de la capacité à imprimer son style professionnel (héritage de Saint-Alban, Le Guillant, Sivadon, Veil, Clot et Dejours).",
      "Modélisation des 3 niveaux de prévention (le cas princeps de l'EHPAD 2020-2024) : Prévention primaire (agir à la conception sur les causes organisationnelles, ex: poser des rails lève-malade au plafond et budgéter des postes d'aides-soignants dès l'ouverture), prévention secondaire (former et équiper face aux signaux de fatigue), prévention tertiaire (réparer dans l'urgence après l'explosion des arrêts ou des violences).",
      "Cartographie des 4 dispositifs collectifs d'étayage : Régulation d'équipe (traitement des tensions, ligne hiérarchique présente admise sous réserve de focalisation sur le tiers-travail), APP (pairs stricts sans hiérarchie), Intervision (pairs sans superviseur) et Supervision (analyse de la posture clinique avec un superviseur senior extérieur).",
      "Déontologie et règles d'or de restitution en entreprise : Respect inaliénable de la personne (art. 1er du Code CNCDP, refontes 2012/2021). Bannir formellement tout verbatim individuel dans les rapports institutionnels (pour protéger les salariés contre les représailles de pairs ou du management). Pratique impérative de l'intervention en binôme.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre Option A (Dissertation) et Option B (Étude de cas)",
      optionsAuChoix: [
        "Option A : Dissertation théorique (ex: « Discutez la formule : 'analyser la demande en milieu professionnel, c'est déjà une action de transformation' » ou « En quoi le travail fait-il tiers dans la régulation des relations professionnelles selon les cliniques du travail ? »).",
        "Option B : Étude de cas clinique (ex: Face à une direction générale sollicitant l'installation d'une cellule d'écoute suite à une épidémie d'arrêts maladie, élaborez la méthodologie d'intervention du psychologue du travail, de l'analyse de la demande à la restitution sans verbatims).",
      ],
      recommandationsNotation:
        "Dr. Lutumba sanctionne impitoyablement trois erreurs en copie : 1) Confondre le rôle de psychologue du travail avec un psychothérapeute de cabinet individuel qui ferait de l'écoute compassionnelle hors-travail, 2) Confondre un groupe d'APP (pairs stricts sans hiérarchie) avec une régulation d'équipe, 3) Insérer des verbatims de salariés dans un rapport de restitution en entreprise. Valoriser les concepts précis : 'tiers-travail', 'résonance symbolique', 'travail émotionnel (Hochschild / Gollac)', 'pouvoir d'agir', 'prévention primaire à la conception'.",
    },
    consignesOralesProf: [
      {
        titre: "Lecture obligatoire : Code de déontologie des psychologues (CNCDP)",
        typeTravail: "lecture",
        consigneExacte:
          "Prendre connaissance du Code de déontologie réactualisé (notamment son principe premier sur le respect de la personne dans sa dimension psychique et physique). Se référer aux livrets thématiques de la CNCDP (les écrits du psychologue, le secret professionnel et le consentement éclairé).",
        echeance: "Avant la prochaine séance",
        modaliteRendu: "Appropriation personnelle en vue du dossier de fin d'études et de l'agrément.",
        recommandationsProf: "Annexer systématiquement le Code de déontologie à vos propositions d'intervention en entreprise.",
      },
      {
        titre: "Approfondissement : Le Travail Émotionnel (Arlie Russell Hochschild) & Rapport Gollac",
        typeTravail: "recherche",
        consigneExacte:
          "Consulter les travaux d'Arlie Hochschild sur le 'travail émotionnel' (Emotional Labor) et repérer comment le rapport du collège d'expertise présidé par Michel Gollac (2011) l'intègre comme l'un des 6 grands facteurs de risques psychosociaux (RPS).",
        echeance: "Séance 5",
        modaliteRendu: "Notes de synthèse pour enrichir l'analyse des métiers de service et d'accueil.",
        recommandationsProf: "Excellent concept discriminant pour l'Option B d'examen.",
      },
      {
        titre: "Préparation de la posture pour l'Agrément professionnel du Titre RNCP",
        typeTravail: "exercice_ad",
        consigneExacte:
          "S'entraîner à expliciter sa posture d'intervention : pourquoi refuser d'intervenir comme psychologue dans son propre service ? Pourquoi privilégier le travail en binôme ? Comment borner son mandat face à la commande managériale ?",
        echeance: "Tout au long du semestre",
        modaliteRendu: "Réflexivité continue sur son carnet de bord clinique.",
        recommandationsProf: "Le jury d'agrément évalue avant tout votre solidité éthique face aux pressions de l'institution.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Cadrage Clinique & Déplacement de la Demande : Le Travail comme Tiers Médiateur",
        points: [
            {
              titre: "L'étude de cas introductive : le piège de la « cellule d'écoute »",
              contenu:
                "Lorsqu'une direction fait appel à un psychologue du travail pour installer une cellule d'écoute suite à des arrêts maladie en cascade, elle pose un acte mais cible d'emblée l'individu. Qu'elle agisse par désarroi sincère ou pour 'ouvrir le parapluie' (se couvrir juridiquement face à l'obligation de sécurité de l'article L. 4121-1), le psychologue refuse de réduire la souffrance à une défaillance personnelle ou à de la victimisation. Il déplace le curseur vers l'organisation, les arbitrages de métier et l'analyse de l'activité réelle.",
            },
            {
              titre: "Cadre légal et secret médical absolu des arrêts de travail",
              contenu:
                "Dr. Lutumba rappelle un point de droit méconnu : l'employeur n'a JAMAIS accès au motif médical d'un arrêt de travail (volet médical réservé exclusivement au médecin-conseil de la CPAM). Même lors d'un contrôle patronal à domicile, le médecin contrôleur mandaté confirme uniquement la justification administrative sans divulguer la moindre pathologie. Lors des entretiens cliniques, le psychologue accueille la parole libre sans jamais se faire l'auxiliaire de contrôle de la direction.",
            },
            {
              titre: "La Résonance Symbolique : scènes personnelle et professionnelle",
              contenu:
                "Théorisée par Christophe Dejours, la résonance symbolique désigne le phénomène par lequel la scène professionnelle actuelle réactive des traumatismes, des rivalités ou des blessures narcissiques non résolues sur la scène personnelle et familiale antérieure (ex: une salariée revivant face à sa cheffe de service le rejet de sa mère ou de sa sœur). Le psychologue accueille ce vécu mais réétablit immédiatement l'altérité et le tiers-travail ('votre manageuse n'est ni votre mère ni votre sœur ; quel est son rôle d'organisation ?'). Si le besoin d'élaborer sur l'histoire intime persiste, il réoriente vers un psychologue clinicien extérieur.",
              auteurs: ["Christophe Dejours"],
            },
        ],
      },
      {
        numero: "2",
        titre: "Cartographie Épistémologique : PTO vs Cliniques du Travail du Cnam",
        points: [
          {
            titre: "Psychologie du Travail et des Organisations (PTO) : la tradition hypothético-déductive",
            contenu:
              "Issue de la psychotechnique d'après-guerre (sélection, orientation, adéquation homme-poste de Taylor et Münsterberg), de la psychologie sociale (dynamique de groupe de Lewin, leadership) et de la psychologie de la santé, la PTO use d'une méthodologie anglo-saxonne quantitative : questionnaires standardisés, modèles prédictifs a priori et analyses corrélationnelles.",
            auteurs: ["Kurt Lewin", "Hugo Münsterberg"],
          },
          {
            titre: "Les Cliniques du travail au Cnam : la démarche inductive qualitative",
            contenu:
              "Fondée sur l'observation minutieuse de l'activité réelle et l'écoute de la parole vivante des salariés, la clinique du travail part du terrain pour conceptualiser. La santé y est définie non comme l'absence de symptômes, mais comme le pouvoir d'agir, la marge de manœuvre et la capacité à exprimer sa créativité (héritage de Saint-Alban, Le Guillant, Sivadon, Veil, Clot et Dejours).",
            auteurs: ["Louis Le Guillant", "Paul Sivadon", "Claude Veil"],
          },
          {
            titre: "Modélisation de l'activité selon Yves Clot : Tâche, Activité et Réel de l'Activité",
            contenu:
              "Enseignée au Cnam en PST106, la clinique de l'activité décompose l'action : 1) La Tâche (le travail prescrit par l'organisation) ; 2) L'Activité réalisée (ce qui est mis en œuvre par le sujet face aux contraintes) ; 3) Le Réel de l'Activité (ce qui ne se fait pas, ce qu'on voudrait faire mais qu'on ne peut pas, ce qu'on est empêché de faire, et ce qu'on fait pour ne pas faire). La souffrance naît de l'empêchement du beau travail.",
            auteurs: ["Yves Clot"],
          },
          {
            titre: "Clinique des Usages et technologies émergentes (IA agentique & technostress)",
            contenu:
              "Portée par Marc-Éric Bobillier-Chaumon (PST124), la clinique des usages analyse les transformations introduites par les technologies (IA agentique, scraping automatisé, reporting continu). L'enjeu anthropocentré est de maintenir l'outil au service de l'activité humaine et d'éviter que le salarié ne devienne l'exécutant asservi d'un algorithme opaque.",
            auteurs: ["Marc-Éric Bobillier-Chaumon"],
          },
        ],
      },
      {
        numero: "3",
        titre: "De la Commande à la Demande & Typologie des Niveaux de Prévention",
        points: [
          {
            titre: "« Analyser la demande, c'est déjà une action de transformation »",
            contenu:
              "La commande est le contrat formel (devis, mandat d'intervention signé). La demande est l'expression latente d'un dysfonctionnement organisationnel. En questionnant le commanditaire pour l'amener à reformuler son besoin, le psychologue amorce immédiatement une décentration des acteurs : 'poser le problème de façon clinique, c'est déjà contribuer à le résoudre'.",
          },
          {
            titre: "Illustration des 3 niveaux de prévention à travers le cas de l'EHPAD (Dr. Lutumba)",
            contenu:
              "1) Prévention primaire (agir à la conception en 2020) : installer des rails lève-malade au plafond dans toutes les chambres dès l'ouverture et budgéter des postes d'aides-soignants pour anticiper la dépendance à 4 ans ; 2) Prévention secondaire (former en 2022) : mettre en place des groupes d'analyse des pratiques et des fiches d'alerte RH face aux premières tensions ; 3) Prévention tertiaire (réparer la crise en 2024) : intervenir en urgence après l'explosion des arrêts maladie et des violences entre soignants épuisés.",
          },
          {
            titre: "Dispositifs individuels d'accompagnement : maintien dans l'emploi & souffrance",
            contenu:
              "Appuyé sur les travaux de Dominique Lhuilier, le maintien dans l'emploi s'entend au sens large (repositionnement, reconversion, accompagnement des transitions). Les consultations souffrance au travail (Marie Pezé, Frédérique Debout) recentrent l'élaboration sur le travail sans dériver vers une psychothérapie privée décontextualisée.",
            auteurs: ["Dominique Lhuilier", "Marie Pezé", "Frédérique Debout"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Déontologie, Posture d'Intervention & Règles d'Or des Restitutions",
        points: [
          {
            titre: "Statut légal RPPS et indépendance professionnelle",
            contenu:
              "Le psychologue est un professionnel de la santé mentale et des sciences humaines (Loi du 25 juillet 1985, art. 44). Il est autonome et n'exerce sous aucune subordination médicale (le médecin ne lui prescrit ni son protocole ni le nombre de ses séances). Respect inaliénable de la personne (art. 1er du Code CNCDP réactualisé en 2012 et 2021-2022).",
          },
          {
            titre: "Règle d'or absolue : proscription des verbatims dans les rapports en entreprise",
            contenu:
              "Ne JAMAIS insérer de citations directes ou de verbatims individuels dans un rapport institutionnel d'entreprise. Même prétendument anonymisés, les tics de langage, les formulations ou les revendications permettent aux collègues et managers d'identifier immédiatement le salarié, l'exposant à des représailles patronales directes ou diffuses. La restitution doit formuler des constats collectifs et objectivés.",
          },
          {
            titre: "Le piège juridique de la qualification de « harcèlement moral »",
            contenu:
              "Le psychologue accueille la plainte subjective mais rappelle que 'harcèlement' est une qualification juridique pénale et prud'homale réservée souverainement au juge. Les médecins qui délivrent des arrêts libellés 'pour harcèlement au travail' sont régulièrement condamnés par l'Ordre des Médecins pour immixtion et attestation de faits non constatés directement en entreprise. Le psychologue requalifie la situation en termes de dégradation des conditions de travail et de qualité empêchée.",
          },
          {
            titre: "L'impératif du travail en binôme & éthique du Care",
            contenu:
              "Intervenir systématiquement à deux (deux psychologues ou un binôme psychologue/ergonome) constitue la garantie majeure contre l'isolement, les pressions de la direction et la perte de neutralité. Intégrer également le concept de Travail Émotionnel (Arlie Hochschild, indicateurs Gollac) et de Care (Pascale Molinier) dans l'analyse des métiers du soin et de la relation client.",
            auteurs: ["Arlie Russell Hochschild", "Michel Gollac", "Pascale Molinier"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Matrice Comparative des 4 Dispositifs Collectifs d'Étayage Clinique",
        description: "Tableau de référence de Dr. Lutumba distinguant la régulation d'équipe, l'APP, l'intervision et la supervision",
        colonnes: ["Dispositif Collectif", "Composition & Participants", "Présence Hiérarchique ?", "Finalité Clinique & Cadre de Travail"],
        lignes: [
          {
            axe: "Régulation d'Équipe",
            valeurs: [
              "Équipe opérationnelle confrontée à un blocage ou un conflit relationnel",
              "Oui, possible et souvent nécessaire (détient les leviers organisationnels)",
              "Dénouer les tensions en les ramenant impérativement sur le tiers-travail (procédures, flux, arbitrages)",
            ],
          },
          {
            axe: "Analyse des Pratiques (APP)",
            valeurs: [
              "Groupe homogène de pairs de même métier (ex: éducateurs, soignants)",
              "NON, FORMELLEMENT EXCLUE (aucun supérieur ni subordonné)",
              "Élaboration sur le geste professionnel et l'éthique de métier avec un tiers animateur garant",
            ],
          },
          {
            axe: "Intervision",
            valeurs: [
              "Collectif restreint de pairs praticiens (ex: 6 à 8 psychologues du travail)",
              "Non (espace autogéré de collègues de même niveau)",
              "Partage horizontal d'expériences et de cas complexes sans superviseur attitré",
            ],
          },
          {
            axe: "Supervision",
            valeurs: [
              "Praticien individuel ou équipe accompagnée par un superviseur senior extérieur",
              "Non (cadre déontologique confidentiel externe)",
              "Analyse approfondie de la posture clinique, du contre-transfert et des blocages méthodologiques",
            ],
          },
        ],
      },
      {
        titre: "Modélisation des 3 Niveaux de Prévention dans les Organisations (Cas de l'EHPAD)",
        description: "Application concrète des niveaux de prévention de santé publique à la clinique du travail",
        colonnes: ["Niveau de Prévention", "Temporalité & Logique", "Illustration Clinique : Cas de l'EHPAD (Dr. Lutumba)"],
        lignes: [
          {
            axe: "Prévention Primaire",
            valeurs: [
              "Agir en amont absolu dès la conception sur les causes organisationnelles",
              "Installation de rails lève-malade au plafond dès l'ouverture en 2020 et budgétisation de postes soignants supplémentaires pour 2024",
            ],
          },
          {
            axe: "Prévention Secondaire",
            valeurs: [
              "Accompagner, former et équiper face aux signaux précoces de fatigue",
              "Formations à la manutention douce, groupes de parole et création de fiches d'alerte RH en 2022",
            ],
          },
          {
            axe: "Prévention Tertiaire",
            valeurs: [
              "Réparer dans l'urgence la crise aiguë, les violences ou l'explosion des arrêts",
              "Gestion de crise en 2024 suite au burn-out généralisé et à la séquestration d'un soignant par un collègue excédé",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne jamais insérer de verbatims individuels dans un rapport institutionnel d'entreprise",
        erreurCourante: "Citer des phrases exactes d'opérateurs dans la restitution sous prétexte qu'elles sont anonymisées.",
        rectificationAttendue:
          "Les collègues et le management reconnaissent immédiatement le style et les revendications de l'auteur. Le psychologue restitue des processus collectifs, des défaillances de métier et des faits objectivés, jamais des verbatims individualisés qui exposent les salariés à des sanctions.",
        contexte: "Section 4 — Déontologie & Restitution",
      },
      {
        titre: "Ne pas qualifier juridiquement un comportement de « harcèlement moral »",
        erreurCourante: "Valider en tant que psychologue ou appuyer un certificat médical libellé 'harcèlement moral'.",
        rectificationAttendue:
          "Le harcèlement moral est une qualification juridique relevant de la compétence exclusive du juge. Le psychologue analyse la souffrance éthique, la dégradation objective des conditions de travail et la qualité empêchée, sans usurper le mandat judiciaire.",
        contexte: "Section 4 — Cadre juridique et déontologie",
      },
      {
        titre: "Ne jamais confondre l'Analyse des Pratiques (APP) avec la Régulation d'Équipe",
        erreurCourante: "Convoquer un manager hiérarchique dans une séance d'APP ou prétendre que l'APP sert à régler un conflit d'équipe.",
        rectificationAttendue:
          "L'APP est réservée exclusivement aux pairs de même métier sans aucun lien hiérarchique pour permettre l'exposition de la vulnérabilité professionnelle. Le traitement des conflits avec la direction relève de la Régulation d'équipe.",
        contexte: "Section 3 & Tableau des dispositifs",
      },
      {
        titre: "Proscrire l'expression « suicide réussi » et refuser la déflexion externe",
        erreurCourante: "Parler de 'suicide réussi' ou attribuer le suicide sur le lieu de travail à des causes purement conjugales ou privées.",
        rectificationAttendue:
          "Employer uniquement les termes 'suicide' ou 'tentative de suicide' (ou 'suicide blanc' selon Marie Pezé). Réinternaliser systématiquement l'analyse du travail : pourquoi l'organisation a-t-elle laissé le salarié isolé et sans ressource face à l'épreuve ?",
        contexte: "Section 4 — Clinique et vocabulaire",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. L'illusion de la « cellule d'écoute » et le secret médical des arrêts de travail]
[00:01:32] DR. PRISCA LUTUMBA : « Dans la vraie vie professionnelle, les demandes vous parviennent très souvent sous cette forme : "J'ai plusieurs arrêts maladie dans le service, mettez-moi une cellule d'écoute". En formulant cela, l'employeur cible immédiatement l'individu. Notre premier rôle de psychologue du travail est de déplacer le curseur : interroger l'organisation, les conditions réelles de l'activité, et l'écart entre le travail prescrit et le travail réel. »
[00:09:42] DR. PRISCA LUTUMBA : « Rappelez-vous que l'employeur n'a JAMAIS accès au motif médical de l'arrêt de travail : le secret médical est absolu ! Même en cas de contrôle médical patronal à domicile, le médecin contrôleur vérifie uniquement la présence du salarié et la régularité administrative, sans jamais transmettre le moindre diagnostic à l'employeur. Quand une direction vous affirme "ils sont tous en arrêt pour dépression", ce sont des suppositions managériales, pas des faits médicaux avérés. »

[2. PTO vs Cliniques du Travail du Cnam & le Réel de l'Activité selon Yves Clot]
[00:22:13] DR. PRISCA LUTUMBA : « La grande différence entre la PTO traditionnelle et les Cliniques du travail du Cnam réside dans la démarche : la PTO est hypothético-déductive et quantitative par questionnaires posés a priori ; notre approche est inductive et qualitative. Nous partons du terrain et de l'écoute du vécu des salariés pour remonter vers la conceptualisation du travail réel. »
[00:24:05] DR. PRISCA LUTUMBA : « Avec Yves Clot en PST106, nous apprenons que le réel de l'activité ne se résume pas à ce qui est réalisé sous nos yeux : il comprend aussi ce que le travailleur n'a pas pu faire, ce qu'il a été empêché de faire, ce qu'il aurait voulu faire, et ce qu'il fait pour ne pas faire ! La santé n'est pas l'absence de symptômes : elle réside dans la préservation du pouvoir d'agir et de la marge de manœuvre. »

[3. La Résonance Symbolique (Dejours) et le Tiers-Travail]
[00:39:18] DR. PRISCA LUTUMBA : « La résonance symbolique théorisée par Christophe Dejours est un point fondamental : c'est le phénomène par lequel la scène professionnelle actuelle réactive des blessures ou relations d'objet issues de la scène personnelle et familiale antérieure. Face à une salariée qui s'effondre en voyant dans sa manageuse l'incarnation de sa mère tyrannique, notre posture est de réintroduire l'altérité et le tiers-travail : "votre manageuse n'est ni votre mère ni votre sœur ; de quoi avez-vous besoin pour réaliser votre travail avec elle ?". Si elle souhaite élaborer sur son passé, nous l'orientons vers un psychologue clinicien extérieur. »

[4. Commande vs Demande & les 3 Niveaux de Prévention à l'EHPAD]
[01:00:19] DR. PRISCA LUTUMBA : « Retenez cette formule pour votre examen et votre pratique : "Analyser la demande, c'est déjà une action de transformation !". En amenant le commanditaire à expliciter et reformuler son problème, vous commencez déjà à décentrer les acteurs et à modifier les représentations de la direction. »
[01:05:17] DR. PRISCA LUTUMBA : « Pour comprendre les 3 niveaux de prévention, prenez l'exemple de l'EHPAD : 1) Prévention primaire (agir à la conception en 2020) : installer des rails lève-malade au plafond dès l'ouverture et budgéter des postes de soignants supplémentaires pour anticiper la dépendance à 4 ans ; 2) Prévention secondaire (2022) : former à la manutention douce et créer des fiches d'alerte RH face aux premières fatigues ; 3) Prévention tertiaire (2024) : intervenir en urgence après la rupture, quand un soignant à bout de nerfs en vient à séquestrer un collègue dans un cagibi ! Notre boussole est de toujours ramener l'entreprise vers la prévention primaire. »

[5. Dispositifs Collectifs d'Étayage & Pratique en Binôme]
[01:27:47] DR. PRISCA LUTUMBA : « Distinguez rigoureusement la Régulation d'équipe (où la hiérarchie peut être présente pour ajuster les règles de travail) de l'Analyse des Pratiques Professionnelles (APP), qui est un espace sacré réservé EXCLUSIVEMENT aux pairs de même métier sans aucune hiérarchie, pour y exposer leurs doutes et leur vulnérabilité professionnelle face à un tiers garant. »
[01:47:20] DR. PRISCA LUTUMBA : « En entreprise, travaillez systématiquement EN BINÔME ! Dans mon activité, y compris en libéral, je n'interviens quasiment jamais seule. Intervenir à deux (avec un autre psychologue ou un ergonome) est votre meilleure protection contre les pressions institutionnelles, la séduction managériale et le risque d'isolement. »

[6. Règles d'Or de Restitution : Bannir les Verbatims & Prudence sur le Harcèlement]
[01:51:07] DR. PRISCA LUTUMBA : « Règle d'or absolue pour vos rapports : BANISSEZ LES VERBATIMS INDIVIDUELS ! Même si vous croyez anonymiser, les tournures de phrases, les tics de langage et les revendications font immédiatement reconnaître le salarié par ses collègues ou son chef, l'exposant à des représailles directes. Un rapport de psychologue du travail doit restituer des constats collectifs objectivés et des problématiques de métier, jamais des citations identifiables. »
[01:52:40] DR. PRISCA LUTUMBA : « Prudence extrême également sur le terme "harcèlement moral" : c'est une qualification juridique qui relève de la compétence exclusive du juge ! Le médecin traitant qui délivre un arrêt libellé "harcèlement" s'expose à des poursuites disciplinaires devant l'Ordre des Médecins. Le psychologue du travail, lui, accueille la souffrance vécue et requalifie la situation en analysant la dégradation objective des conditions de travail et la qualité empêchée. »`,
    bibliographieCitee: [
      {
        titre: "La fonction psychologique du travail",
        auteur: "Yves Clot",
        annee: "1999 (PUF)",
        remarque: "Concept princeps de Réel de l'Activité (ce qui ne se fait pas, ce qui est empêché) et clinique du pouvoir d'agir.",
      },
      {
        titre: "Travail, usure mentale : essai de psychopathologie du travail",
        auteur: "Christophe Dejours",
        annee: "1993 / 2000 (Bayard)",
        remarque: "Théorisation de la résonance symbolique, de la centralité du travail dans l'identité adulte et des défenses collectives.",
      },
      {
        titre: "The Managed Heart: Commercialization of Human Feeling",
        auteur: "Arlie Russell Hochschild",
        annee: "1983 (University of California Press)",
        remarque: "L'ouvrage fondateur théorisant le Travail Émotionnel (Emotional Labor) et la façade émotionnelle contrainte.",
      },
      {
        titre: "Mesure des facteurs psychosociaux de risque au travail pour la maîtrise de leurs usages (Rapport Gollac)",
        auteur: "Michel Gollac & Marceline Bodier",
        annee: "2011 (Ministère du Travail)",
        remarque: "Rapport national intégrant les exigences émotionnelles et la souffrance éthique parmi les 6 familles de RPS.",
      },
      {
        titre: "Ils ne mouraient pas tous mais tous étaient frappés : journal d'une consultation souffrance et travail",
        auteur: "Marie Pezé",
        annee: "2008 (Pearson)",
        remarque: "Ouvrage de référence sur les consultations spécialisées, le refus de la déflexion externe et le concept de suicide blanc.",
      },
      {
        titre: "Vulnérabilités au travail : de la souffrance à la santé",
        auteur: "Dominique Lhuilier",
        annee: "2010 (Érès)",
        remarque: "Théorisation clinique du maintien dans l'emploi, du rapport à l'emploi et de l'accompagnement des transitions.",
      },
      {
        titre: "Le Travail du care",
        auteur: "Pascale Molinier",
        annee: "2013 (La Dispute)",
        remarque: "Approche clinique et féministe de l'invisibilisation des métiers du soin, de la sollicitude et du lien social.",
      },
      {
        titre: "Les mutations du travail et des organisations : impacts sur les activités et les acteurs",
        auteur: "Marc-Éric Bobillier-Chaumon",
        annee: "2021 (Dunod)",
        remarque: "Clinique des usages appliquée aux technologies numériques, à l'IA et aux environnements de travail hybrides.",
      },
      {
        titre: "Code de déontologie des psychologues",
        auteur: "Commission Nationale Consultative de Déontologie des Psychologues (CNCDP)",
        annee: "1996 (Réactualisé 2012 / 2021)",
        remarque: "Principe premier du respect inaliénable de la personne, indépendance déontologique et secret professionnel.",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 5 : POLYSÉMIE DU CONCEPT DE TRAVAIL & REGARDS CROISÉS
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s5",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 5,
    titre: "Séance 5 — Polysémie du Concept de Travail & Regards Croisés : Économie, Sociologie et Cliniques du Travail",
    sousTitre: "De la malédiction antique à l'activité réelle : confrontation des modèles PTO/RPS, dualité Dejours vs Clot, clinique des usages et soutenabilité",
    enseignant: "Dr. Prisca LUTUMBA (Psychologue clinicienne du travail, Cnam Nouvelle-Aquitaine / Dax & Bordeaux)",
    dateSeance: "10 novembre 2026",
    format: "webconference",
    dureeEnregistrement: "1 h 32 min (Webconférence interactive BigBlueButton)",
    resumeExecutif: [
      "Polysémie et historicité du concept de travail : Le travail est une construction historique et sociale non réductible à l'emploi. D'abord perçu comme châtiment servile (tripalium/ponos), il devient sous l'ère industrielle le vecteur central d'intégration (Durkheim), de salut éthique (Weber) et de réalisation humaine, tout en étant le lieu de l'extraction de la plus-value (Marx).",
      "L'invisibilisation du réel par l'économie quantitative : L'approche économique classique et contemporaine réduit le travail à un facteur marchand de production, un volume d'heures ou un capital humain individuel. Le clinicien rappelle le principe déontologique fondamental : « on ne vend pas sa personne, on monnaie sa force de travail et ses compétences ».",
      "La rupture fondatrice de l'ergonomie francophone (Ombredane & Faverge 1955) : Sortie du laboratoire pour observer le travail réel sur le terrain. L'activité réelle déborde irréductiblement la tâche prescrite pour compenser les aléas, la variabilité et les imprévus.",
      "Modèles PTO et grille RPS du Collège Gollac (2011) : Si Karasek (demande/latitude) et Siegrist (effort/récompense) mesurent les tensions, le rapport Gollac fixe les 6 facteurs cardinaux de RPS (intensité/temps, exigences émotionnelles, autonomie, rapports sociaux, conflits de valeurs, insécurité de l'emploi).",
      "La dualité fondatrice des Cliniques du Travail au Cnam : Christophe Dejours (Psychodynamique) place la focale sur le sujet, la souffrance face à la résistance du réel, l'intelligence rusée (métis/phronésis), la sublimation et la reconnaissance (jugement d'utilité et de beauté) ; tandis qu'Yves Clot (Clinique de l'activité) explore le réel de l'activité (ce qui est empêché ou contrarié), la tension Genre/Style, le développement du pouvoir d'agir et la souffrance par la qualité empêchée.",
      "Transformations digitales & Clinique des Usages (Marc-Éric Bobillier-Chaumon) : L'outil numérique ne se contente pas d'automatiser, il reconfigure les métiers, les compétences et les collectifs. « Former ne suffit pas, on n'évangélise pas une technologie » : nécessité d'analyser l'acceptation située en contexte réel face aux paradoxes technologiques.",
      "Critique de la valeur-travail et soutenabilité (Dominique Méda & André Gorz) : Remise en cause de la centralité hégémonique du travail marchand au détriment des activités de care (soin des proches, parentalité, citoyenneté). Plaidoyer pour des indicateurs de richesse humaine au-delà du PIB et pour la reconquête du temps libéré.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre Option A (Dissertation) et Option B (Étude de cas)",
      optionsAuChoix: [
        "Option A : Dissertation théorique (ex: « Discutez cette affirmation de Dr. Lutumba : 'en psychologie du travail, l'activité réelle déborde toujours la tâche prescrite' » ou « En quoi les approches de Christophe Dejours et d'Yves Clot constituent-elles deux paradigmes complémentaires mais épistémologiquement irréductibles de la souffrance au travail ? »).",
        "Option B : Étude de cas / Intervention clinique (ex: Face au déploiement d'une nouvelle technologie logicielle ou d'IA générative contestée par les salariés dans une grande organisation, élaborez la démarche du psychologue du travail en mobilisant le modèle de l'acceptation située de Marc-Éric Bobillier-Chaumon).",
      ],
      recommandationsNotation:
        "Sanction immédiate si le candidat confond Christophe Dejours et Yves Clot : ce sont des frères ennemis théoriques (l'un centré sur l'économie pulsionnelle du sujet et la reconnaissance, l'autre sur l'activité historico-culturelle et le genre de métier). Valoriser impérativement la distinction Genre vs Style (Clot), Débat de normes vs Usage de soi (Schwartz), Acceptabilité vs Acceptation située (Bobillier-Chaumon) et la critique du PIB (Dominique Méda).",
    },
    consignesOralesProf: [
      {
        titre: "Accès aux cours et textes fondamentaux sur Moodle",
        typeTravail: "lecture",
        consigneExacte:
          "Se connecter dès le mercredi midi sur l'espace Moodle PST123 pour récupérer la liste complète des textes de référence et les articles fondamentaux mis à disposition par Dr. Lutumba (textes d'Éric Hamraoui sur la philosophie du travail, Yves Schwartz sur l'Usage de soi, et extraits de Marc-Éric Bobillier-Chaumon).",
        echeance: "Avant la prochaine séance",
        modaliteRendu: "Lecture autonome sélective pour ne pas être submergé.",
        recommandationsProf: "Lire prioritairement l'article sur l'Usage de soi d'Yves Schwartz et les chapitres introductifs de Dominique Méda.",
      },
      {
        titre: "Travail Dirigé (TD) à venir sur la Conception du Travail",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Préparer les études de situations de travail qui seront déposées sur Moodle : confronter une activité réelle observée à sa description de poste formelle et repérer les compromis opératoires développés par les opérateurs.",
        echeance: "Séance 6",
        modaliteRendu: "Activité pédagogique en ligne / forum d'échange.",
        recommandationsProf: "Mobiliser la grille des 6 facteurs de RPS du rapport Gollac (2011) pour structurer l'analyse.",
      },
      {
        titre: "Veille et curiosité : Figures contemporaines du travail sur les médias scientifiques",
        typeTravail: "recherche",
        consigneExacte:
          "Écouter les conférences en ligne et interventions de Dominique Lhuilier (sur la clinique psychosociale), Éric Hamraoui (sur la résistance du corps) et Marc-Éric Bobillier-Chaumon (sur la transformation digitale).",
        echeance: "Tout au long du semestre",
        modaliteRendu: "Enrichissement personnel de la culture de métier.",
        recommandationsProf: "Retenir que les cliniciens du Cnam sont des « PTT » (psychologues tout-terrain) qui ancrent toujours leurs concepts dans l'observation de terrain.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Problématisation & Débat d'Introduction : Qu'est-ce que le Travail ?",
        points: [
          {
            titre: "Débat maïeutique sur les frontières de l'emploi",
            contenu:
              "Dr. Lutumba interroge les représentations des auditeurs : le bénévolat associatif, le soin d'un proche dépendant (care/aidant familial), l'e-sport professionnel ou l'entraînement d'un athlète sont-ils du travail ? L'analyse clinique montre que toute activité productive engage une contrainte sur le temps libre et mobilise le corps vivant, la cognition et la subjectivité, qu'elle soit monétarisée ou non.",
          },
          {
            titre: "Utilité sociale et place statutaire",
            contenu:
              "Le travail est ce qui confère une place et une visibilité dans la société. Il engage la reconnaissance d'une contribution à l'œuvre collective et structure la temporalité quotidienne du sujet.",
          },
          {
            titre: "La promesse psychosociale du travail en crise",
            contenu:
              "Concept central défendu par Dr. Lutumba : le travail est porteur d'une promesse psychosociale où le sujet vient nourrir son essence humaine, éprouver son pouvoir d'agir et créer du beau. Or, les organisations contemporaines peinent de plus en plus à honorer cette promesse, engendrant une désillusion massive.",
          },
        ],
      },
      {
        numero: "2",
        titre: "Histoire & Polysémie du Concept : Du Châtiment Antique à l'OST",
        points: [
          {
            titre: "Racines étymologiques : Tripalium, Ponos et Ergon",
            contenu:
              "Le terme 'travail' dérive du latin tripalium (instrument de torture à trois pieux). Les Grecs distinguaient ponos (la peine pénible et servile) et ergon (l'œuvre d'art et de création). De la malédiction biblique ('tu mangeras ton pain à la sueur de ton front') à la Révolution industrielle, le travail subit un basculement historique pour devenir le vecteur de la dignité et de l'émancipation citoyenne.",
          },
          {
            titre: "L'OST de Taylor (1911) et l'école des relations humaines de Mayo (1933)",
            contenu:
              "Taylor sépare radicalement la conception de l'exécution en parcellisant les tâches. L'ouvrier devient l'exécutant d'un geste chronométré. Mayo démontre ensuite que la productivité dépend au premier chef des facteurs affectifs, du sentiment d'appartenance et de l'ambiance relationnelle de groupe.",
            auteurs: ["Frederick W. Taylor", "Elton Mayo"],
          },
          {
            titre: "Georges Friedmann (1956) et Ombredane & Faverge (1955)",
            contenu:
              "Friedmann publie 'Le Travail en miettes' et fonde la sociologie du travail française en analysant la dépossession ouvrière. En 1955, Ombredane et Faverge publient 'L'Analyse du travail' : ils sortent le psychologue du laboratoire expérimental pour observer l'opérateur sur le terrain, créant l'ergonomie francophone fondée sur la dialectique prescrit/réel.",
            auteurs: ["Georges Friedmann", "André Ombredane", "Jean-Marie Faverge"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Regards Croisés : Le Travail en Économie et en Sociologie",
        points: [
          {
            titre: "L'acception économique : valeur-travail, force de travail et capital humain",
            contenu:
              "Smith fonde la valeur marchande sur le travail. Marx démontre que le salarié vend sa force de travail contre un salaire, générant une plus-value confisquée par le capital. Becker théorise le capital humain comme portefeuille individuel de compétences à valoriser.",
            auteurs: ["Adam Smith", "Karl Marx", "Gary Becker"],
          },
          {
            titre: "Règle déontologique du clinicien : 'On ne vend pas sa personne'",
            contenu:
              "Dr. Lutumba formule un principe fondamental pour la pratique du bilan et de l'accompagnement : face à un salarié qui dit 'je ne sais pas me vendre', le psychologue rectifie fermement : la personne est inestimable ; ce qu'on monnaie sur le marché, c'est sa force de travail, ses compétences et ses services.",
          },
          {
            titre: "L'acception sociologique : Durkheim, Weber et Sainsaulieu",
            contenu:
              "Durkheim montre que la division du travail produit de la solidarité organique, mais bascule dans l'anomie destructrice par défaut de régulation (ex: l'EHPAD débordé par la dépendance des résidents). Weber conçoit le travail comme vocation (Beruf) et ascétisme rationnel. Sainsaulieu explore la fabrique des identités et des contre-pouvoirs dans l'entreprise.",
            auteurs: ["Émile Durkheim", "Max Weber", "Renaud Sainsaulieu"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Où se situe la Psychologie du Travail ? L'Activité & les Modèles de RPS",
        points: [
          {
            titre: "Le cœur épistémologique : Comprendre le travail pour le transformer",
            contenu:
              "L'ergonomie et la psychologie du travail refusent de réduire le travail à des métriques quantitatives abstraites. L'activité réelle déborde toujours la tâche prescrite pour compenser l'incomplétude des procédures et la variabilité du vivant.",
          },
          {
            titre: "Modèles de stress : Hackman & Oldham, Karasek et Siegrist",
            contenu:
              "Hackman & Oldham (1976) modélisent la motivation intrinsèque (variété, identité, sens, autonomie, feedback). Karasek (1979) théorise la tension entre forte demande psychologique et faible latitude décisionnelle. Siegrist (1996) met en évidence le déséquilibre pathogène entre efforts élevés et faibles récompenses.",
            auteurs: ["J. Richard Hackman", "Robert Karasek", "Johannes Siegrist"],
          },
          {
            titre: "Les 6 facteurs de Risques Psychosociaux du Rapport Gollac (2011)",
            contenu:
              "Le rapport officiel du collège d'expertise présidé par Michel Gollac fixe la nomenclature de référence des 6 facteurs d'exposition : 1) Intensité et temps de travail, 2) Exigences émotionnelles (travail émotionnel), 3) Manque d'autonomie, 4) Mauvaise qualité des rapports sociaux, 5) Conflits de valeurs (qualité empêchée), 6) Insécurité de la situation de travail.",
            auteurs: ["Michel Gollac", "Pascale Molinier"],
          },
        ],
      },
      {
        numero: "5",
        titre: "Les Cliniques du Travail au Cnam : Dejours, Clot, Hamraoui, Schwartz & Lhuilier",
        points: [
          {
            titre: "Psychodynamique du Travail (Christophe Dejours) : Sujet, Réel et Reconnaissance",
            contenu:
              "Le travail est ce que le sujet doit mobiliser pour faire face à ce que le prescrit n'a pas prévu. Le réel se fait connaître par l'échec et la résistance du monde. Le sujet mobilise une intelligence pratique rusée (métis) et un savoir incorporé dans les sens du corps. La souffrance inévitable est sublimée par la reconnaissance : jugement d'utilité (hiérarchie/usagers) et jugement de beauté (pairs).",
            auteurs: ["Christophe Dejours"],
          },
          {
            titre: "Clinique de l'Activité (Yves Clot) : Réel de l'Activité, Genre et Style",
            contenu:
              "L'activité déborde l'action réalisée : le réel de l'activité englobe les activités empêchées, suspendues ou contrariées. Distinction fondamentale : le Genre est la mémoire impersonnelle et collective du métier ; le Style est la signature singulière par laquelle l'opérateur s'approprie ce genre. La souffrance naît de la qualité empêchée (travail ni fait ni à faire).",
            auteurs: ["Yves Clot"],
          },
          {
            titre: "Avertissement théorique formel : Dejours et Clot sont des 'frères ennemis'",
            contenu:
              "Dr. Lutumba met en garde contre tout amalgame à l'examen : Dejours est centré sur le sujet, la pulsion et l'économie psychique individuelle face aux défenses ; Clot est centré sur l'activité, le geste de métier et la dynamique collective historico-culturelle.",
          },
          {
            titre: "Philosophie Sociale (Hamraoui), Ergologie (Schwartz) et Clinique Psychosociale (Lhuilier)",
            contenu:
              "Éric Hamraoui ancre la philosophie sociale dans le corps vécu et les figures de la résistance au travail. Yves Schwartz théorise l'ergologie comme débat de normes permanent et usage de soi face aux normes antécédentes. Dominique Lhuilier pense l'unité et la diversité des cliniques et le maintien dans l'emploi.",
            auteurs: ["Éric Hamraoui", "Yves Schwartz", "Dominique Lhuilier"],
          },
        ],
      },
      {
        numero: "6",
        titre: "Le Travail Aujourd'hui : Numérique, Sens, Valeur & Soutenabilité",
        points: [
          {
            titre: "Clinique des Usages et Technologies Émergentes (Marc-Éric Bobillier-Chaumon)",
            contenu:
              "Prof. Bobillier-Chaumon (deux L à Bobillier !) démontre que la technologie ne fait pas qu'automatiser, elle reconfigure l'activité, les compétences et les collectifs. Règle d'or de Dr. Lutumba : 'former ne suffit pas, on n'évangélise pas une technologie'. Il faut dépasser l'acceptabilité a priori (modèle TAM) pour analyser l'acceptation située en situation réelle face aux paradoxes technologiques.",
            auteurs: ["Marc-Éric Bobillier-Chaumon"],
          },
          {
            titre: "Critique de la Valeur Travail et Activités de Care (Dominique Méda)",
            contenu:
              "Méda critique l'hégémonie du travail marchand comme seul vecteur de statut et de dignité sociale. Elle plaide pour la reconnaissance des activités non marchandes de care (soin des proches, bénévolat, citoyenneté), critique la métrique aveugle du PIB et montre l'aspiration massive des salariés européens à un travail utile, autonome et reconnu.",
            auteurs: ["Dominique Méda"],
          },
          {
            titre: "Métamorphoses du Travail et Reconquête du Temps (André Gorz)",
            contenu:
              "Gorz dénonce la colonisation de l'existence par la rationalité productiviste. Il appelle à repenser l'articulation travail/temps libre/autonomie et à affranchir l'homme du stakhanovisme contemporain par la réduction du temps de travail et le revenu garanti.",
            auteurs: ["André Gorz"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Confrontation des Approches Disciplinaires du Travail",
        description: "Panorama synthétique des conceptions du travail à travers les disciplines des sciences de l'homme et de la gestion",
        colonnes: ["Courant Disciplinaire", "Auteurs Majeurs", "Statut Accordé au Travail", "Angle Mort selon le Cnam"],
        lignes: [
          {
            axe: "Économie Classique & Néolibérale",
            valeurs: [
              "Smith, Ricardo, Becker",
              "Facteur de production marchand, source de valeur marchande, capital humain individuel.",
              "Invisibilisation totale du travail réel, du corps vécu et des régulations subjectives.",
            ],
          },
          {
            axe: "Critique Marxiste",
            valeurs: [
              "Karl Marx",
              "Marchandise aliénée (force de travail), extraction de la plus-value dans les rapports de production.",
              "Centré sur l'aliénation macro-structurelle sans explorer l'ingéniosité concrète de l'opérateur.",
            ],
          },
          {
            axe: "Sociologie du Travail",
            valeurs: [
              "Durkheim, Weber, Sainsaulieu",
              "Vecteur de solidarité organique, vocation éthique (Beruf), creuset des identités et du pouvoir.",
              "N'analyse pas la micro-régulation ergonomique du geste ni les conflits de l'économie pulsionnelle.",
            ],
          },
          {
            axe: "Ergonomie de l'Activité",
            valeurs: [
              "Ombredane, Faverge, Wisner",
              "Activité réelle régulatrice comblant en situation l'incomplétude constitutive du prescrit.",
              "Historiquement centrée sur l'efficacité de la tâche sans intégrer l'économie défensive du sujet.",
            ],
          },
          {
            axe: "Cliniques du Travail Cnam",
            valeurs: [
              "Dejours, Clot, Bobillier-Chaumon",
              "Épreuve du réel, santé mentale, développement du pouvoir d'agir, usage de soi face aux technologies.",
              "Démarche inductive qualitative exigeant une immersion longue sur le terrain réel ('psychologues tout-terrain').",
            ],
          },
        ],
      },
      {
        titre: "Duel Théorique au Sommet du Cnam : Dejours vs Clot (Les Frères Ennemis)",
        description: "Tableau comparatif fondamental pour l'examen distinguant la psychodynamique et la clinique de l'activité",
        colonnes: ["Critère Théorique", "Psychodynamique du Travail (Christophe Dejours)", "Clinique de l'Activité (Yves Clot)"],
        lignes: [
          {
            axe: "Filiation Épistémologique",
            valeurs: [
              "Psychanalyse freudienne, psychopathologie du travail, théorie pulsionnelle et sublimation.",
              "Psychologie historico-culturelle soviétique (Lev Vygotski, Mikhaïl Bakhtine, Alexis Leontiev).",
            ],
          },
          {
            axe: "Focale Première",
            valeurs: [
              "Le Sujet individuel : comment l'individu maintient son équilibre face à une organisation pathogène.",
              "L'Activité et le Métier : comment l'activité se développe ou se trouve contrariée par le milieu.",
            ],
          },
          {
            axe: "Conception du Réel",
            valeurs: [
              "Ce qui résiste aux savoirs et au prescrit, éprouvé intimement par l'échec et la résistance du monde.",
              "Le Réel de l'Activité : ce qui est empêché, contrarié, suspendu, ce qu'on fait pour ne pas faire.",
            ],
          },
          {
            axe: "Racine de la Souffrance",
            valeurs: [
              "Frottement inévitable avec le réel et défaut de reconnaissance sociale du don de soi.",
              "Qualité empêchée : interdiction managériale de réaliser un travail soigné selon les règles de l'art.",
            ],
          },
          {
            axe: "Ressource de Santé",
            valeurs: [
              "Sublimation de la pulsion et validation par les deux jugements de reconnaissance (utilité et beauté).",
              "Élargissement du pouvoir d'agir sur soi, sur autrui et sur le milieu ; vitalité du genre de métier.",
            ],
          },
          {
            axe: "Fonction du Collectif",
            valeurs: [
              "Rempart défensif contre la peur (stratégies collectives) et garant du jugement de beauté entre pairs.",
              "Patrimoine vivant du genre professionnel garantissant les critères partagés du travail bien fait.",
            ],
          },
          {
            axe: "Dispositif Méthodologique",
            valeurs: [
              "Espace de parole clinique fondé sur la délibération et la libre association collective.",
              "Autoconfrontations simples (face à sa propre vidéo) et croisées (confrontation de deux pairs).",
            ],
          },
        ],
      },
      {
        titre: "L'Artefact Technique au Travail : Ingénierie TAM vs Clinique des Usages",
        description: "Confrontation du modèle d'adoption technologique classique et de la clinique des usages",
        colonnes: ["Axe d'Analyse", "Modèle Ergonomique TAM (Technology Acceptance Model)", "Clinique des Usages (M.-É. Bobillier-Chaumon)"],
        lignes: [
          {
            axe: "Statut de la Technologie",
            valeurs: [
              "Outil neutre venant automatiser une suite logique de tâches prescrites préexistantes.",
              "Artefact sociotechnique puissant qui reconfigure l'activité, les compétences et les collectifs.",
            ],
          },
          {
            axe: "Concept Clé d'Adoption",
            valeurs: [
              "Acceptabilité a priori : utilité perçue et facilité d'utilisation mesurées avant déploiement.",
              "Acceptation située : processus continu et dynamique d'appropriation en contexte de travail réel.",
            ],
          },
          {
            axe: "Postulat sur l'Opérateur",
            valeurs: [
              "Utilisateur passif : il suffit de former techniquement ('évangéliser l'outil') pour qu'il adhère.",
              "Sujet situé et critique : développe des compromis opératoires, des détours d'usage ou des résistances.",
            ],
          },
          {
            axe: "Prise en Compte des Paradoxes",
            valeurs: [
              "Ignorés : les réticences sont disqualifiées en simple 'résistance au changement' individuelle.",
              "Centrale : analyse les paradoxes (gain formel de temps vs dépossession du métier et technostress).",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne jamais amalgamer la clinique de l'activité (Clot) et la psychodynamique du travail (Dejours)",
        erreurCourante: "Traiter Dejours et Clot comme des auteurs interchangeables partageant la même théorie de la souffrance.",
        rectificationAttendue:
          "Exposer rigoureusement l'irréductibilité de leurs paradigmes : Dejours s'ancre dans la psychanalyse et la théorie pulsionnelle du sujet individuel (réel, défenses, sublimation, reconnaissance), tandis que Clot s'ancre dans la psychologie historico-culturelle vygotskienne centrée sur l'activité de métier instrumentée, le genre professionnel et le pouvoir d'agir.",
        contexte: "Section 5 — Les Cliniques du travail au Cnam",
      },
      {
        titre: "Bannir l'illusion gestionnaire selon laquelle 'former suffit' pour faire adopter un outil digital ou une IA",
        erreurCourante: "Affirmer qu'un plan de formation logicielle et de conduite du changement garantit l'acceptation d'un outil.",
        rectificationAttendue:
          "Mobiliser la formule de Dr. Lutumba (« former ne suffit pas, on n'évangélise pas une technologie ») et démontrer avec Bobillier-Chaumon que l'outil doit être évalué selon son 'acceptation située' dans l'activité réelle, en mesurant ses effets sur les compétences, les collectifs et les paradoxes de dépossession du métier.",
        contexte: "Section 6 — Transformations digitales",
      },
      {
        titre: "Distinguer rigoureusement Genre professionnel et Style professionnel chez Yves Clot",
        erreurCourante: "Employer indifféremment genre et style pour désigner la manière dont une personne travaille.",
        rectificationAttendue:
          "Le Genre est le patrimoine collectif, impersonnel et transpersonnel du métier (les règles tacites partagées par les pairs qui garantissent le travail bien fait). Le Style est la réappropriation singulière, créative et subjective par laquelle chaque travailleur investit ce genre.",
        contexte: "Section 5 — Clinique de l'activité",
      },
      {
        titre: "Ne pas réduire la reconnaissance au travail chez Christophe Dejours à une gratification managériale",
        erreurCourante: "Assimiler la reconnaissance en psychodynamique aux compliments de la direction ou à une prime au mérite.",
        rectificationAttendue:
          "Démontrer la structure bipartite indispensable de la reconnaissance : 1) Le jugement d'utilité (économique, technique, managérial) porté par la hiérarchie et les usagers, et 2) Le jugement de beauté (conformité aux règles de l'art et élégance de l'œuvre) porté exclusivement par la communauté des pairs de métier.",
        contexte: "Section 5 — Psychodynamique du travail",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. Cadrage Pédagogique, Ressources Moodle & Débat Introductif sur le Travail]
[00:03:07] DR. PRISCA LUTUMBA : « Vous aurez tout de disponible demain midi sur Moodle, y compris le cours de ce soir. Je vous mettrai comme promis la liste des textes de référence et quelques textes fondamentaux en ressource. Parce que je me suis rendu compte que quand je mettais tous les textes, certains étaient tentés de tout lire et se retrouvaient submergés. Donc je préfère donner la liste sélective. »
[00:05:09] DR. PRISCA LUTUMBA : « Pourquoi est-ce important de définir la question du travail ? Si je vous pose la question suivante : le bénévolat, le soin d'un proche dépendant, un jeu vidéo professionnel ou l'entraînement d'un sportif de haut niveau : est-ce que c'est du travail d'après vous ? »
[00:06:45] AUDITEUR (OLIVIER) : « J'ai envie de dire que c'est à la fois quelque chose qui est lié à une notion de contrainte sur son temps libre, et une question de place que ça nous donne dans la société, un rapport entre l'utilité et la contrainte. »
[00:07:09] DR. PRISCA LUTUMBA : « Charlotte nous dit que ça engage physiquement et psychiquement la personne et que ça participe à créer l'identité du travailleur. On voit bien que toute activité qui produit quelque chose engage le corps et la psyché. C'est ce que j'appelle la promesse psychosociale du travail : à quel moment le travail vient nourrir l'essence de l'homme, par son pouvoir d'agir et par la beauté de ce qu'il peut créer de manière individuelle et collective. »

[2. Histoire & Polysémie : Du Tripalium aux Sciences du Travail]
[00:16:25] DR. PRISCA LUTUMBA : « Par rapport à l'OST et à la naissance des sciences du travail, on a Taylor en 1911 qui sépare radicalement la conception de l'exécution. Il découpe la tâche, chacun fait un petit bout sans voir la finalité globale, et on devient exécutant d'une tâche prescrite. Puis Mayo en 1933 introduit la dimension affective et sociale du groupe, prémices des collectifs de travail. »
[00:17:51] DR. PRISCA LUTUMBA : « Georges Friedmann en 1956 va analyser le travail en miettes et fonder la sociologie du travail française en montrant l'effet délétère de cet émiettement sur les ouvriers. Enfin en 1955, Ombredane et Faverge publient 'L'analyse du travail' : ils sortent du laboratoire pour aller analyser l'opérateur en situation réelle, posant l'acte de naissance de notre cousine, l'ergonomie de l'activité. »

[3. Le Travail en Économie et en Sociologie : Force de Travail & Dignité]
[00:22:20] DR. PRISCA LUTUMBA : « Quand quelqu'un me dit en bilan de compétences ou en reconversion 'je ne sais pas me vendre', je réponds : non, heureusement ! Chacun est inestimable. Ce qu'on monnaie sur le marché, c'est sa force de travail, sa plus-value en compétences, son savoir-faire et ses services. Ce n'est jamais sa propre personne que l'on vend. »
[00:25:32] DR. PRISCA LUTUMBA : « Pour Durkheim, la division du travail social produit de la solidarité organique, mais elle peut aussi engendrer de l'anomie si elle n'est pas régulée. C'est l'exemple typique de l'EHPAD que je vous donnais samedi : au fil des ans, le GIR des résidents s'alourdit, la charge augmente sans ajustement des effectifs, l'entraide disparaît et le collectif se dégrade faute de régulation. »
[00:27:08] DR. PRISCA LUTUMBA : « Pour Max Weber, le travail est considéré comme une vocation (Beruf), source de rationalisation de toute la conduite de vie. Et avec Renaud Sainsaulieu, le travail devient le creuset de la construction des identités culturelles et des rapports de pouvoir. »

[4. L'Analyse de l'Activité & les Modèles de Risques Psychosociaux (RPS)]
[00:38:42] DR. PRISCA LUTUMBA : « L'objectif que nous partageons en ergonomie et en psychologie du travail, c'est comprendre le travail pour le transformer, c'est-à-dire comprendre l'activité réelle face à un prescrit qui comporte toujours de l'imprévu et des aléas. »
[00:40:34] DR. PRISCA LUTUMBA : « En PTO, Karasek en 1979 regarde la tension entre forte demande psychologique et faible latitude décisionnelle. Siegrist en 1996 y adjoint le déséquilibre entre l'effort consenti et la récompense obtenue. Et en 2011, le collège d'expertise présidé par Michel Gollac fixe les 6 grands facteurs de risques psychosociaux : intensité du travail, exigences émotionnelles, autonomie, rapports sociaux, conflits de valeurs et insécurité de la situation. »

[5. Psychodynamique de Dejours vs Clinique de l'Activité de Clot : Les Frères Ennemis]
[00:47:00] DR. PRISCA LUTUMBA : « Pour Christophe Dejours, le travail est ce que le sujet doit mobiliser de sa propre personne pour combler l'écart laissé par ce que l'organisation prescrite ne prévoit pas. Le réel du travail se fait connaître au sujet par les échecs et la résistance du monde. C'est là que le sujet mobilise son intelligence pratique (métis), son savoir incorporé dans la chair et ses sens, pour sublimer la souffrance par la reconnaissance d'utilité et de beauté. »
[00:59:45] DR. PRISCA LUTUMBA : « Chez Yves Clot, l'activité est un drame : elle déborde l'action réalisée car le réel de l'activité englobe aussi ce qu'on ne fait pas, ce qu'on a voulu faire sans y parvenir ou ce qu'on fait pour ne pas faire. Clot distingue le Genre (la mémoire impersonnelle du métier partagée par les pairs) et le Style (la manière singulière et créative dont chacun retravaille ce genre). La souffrance naît de la qualité empêchée, quand on ne peut plus faire un travail de qualité. »
[01:04:28] DR. PRISCA LUTUMBA : « Lydia demande dans le chat : y a-t-il un lien entre les défenses de Dejours et le travail empêché de Clot ? Surtout pas de lien, Lydia ! Ce sont des frères ennemis théoriques ! Dejours est centré sur le sujet, la pulsion et l'équilibre individuel face aux défenses ; Clot est centré sur l'activité, le geste de métier et le collectif. »
[01:13:26] DR. PRISCA LUTUMBA : « N'oublions pas l'ergologie d'Yves Schwartz à Aix : pour lui, toute activité humaine est un débat de normes et un usage de soi, une rencontre permanente entre des normes antécédentes et des renormalisations singulières en situation. »

[6. Les Transformations Digitales & la Critique Sociétale du Travail]
[01:15:50] DR. PRISCA LUTUMBA : « Marc-Éric Bobillier-Chaumon : deux L à Bobillier ! C'est un ange, laissez-le s'envoler ! Lui analyse l'activité située face aux technologies. Les technologies ne se contentent pas d'automatiser : elles reconfigurent l'activité, les compétences et les collectifs. Former ne suffit pas, on n'évangélise pas une technologie ! Il faut dépasser l'acceptabilité technique a priori pour analyser l'acceptation située en situation réelle. »
[01:23:08] DR. PRISCA LUTUMBA : « Dominique Méda interroge la place démesurée de la valeur travail comme seul vecteur d'identité et de dignité dans les sociétés modernes. Elle plaide pour la valorisation des activités de care (soin des proches, citoyenneté), critique la métrique aveugle du PIB et montre, à partir des enquêtes européennes, que les salariés attendent de l'autonomie, de la reconnaissance et un travail utile qu'on leur refuse trop souvent. »`,
    bibliographieCitee: [
      {
        titre: "L'Analyse du travail : facteur d'économie humaine et de productivité",
        auteur: "André Ombredane & Jean-Marie Faverge",
        annee: "1955 (PUF)",
        remarque: "Texte fondateur de l'ergonomie francophone : passage de l'analyse en laboratoire à l'étude de l'opérateur en situation réelle.",
      },
      {
        titre: "Le Travail en miettes : travail et spécialisation ouvrière",
        auteur: "Georges Friedmann",
        annee: "1956 (Gallimard)",
        remarque: "Acte de fondation de la sociologie du travail française : critique des effets de l'OST et du travail parcellisé.",
      },
      {
        titre: "Travail, usure mentale : essai de psychopathologie du travail",
        auteur: "Christophe Dejours",
        annee: "1980 / 1993 (Bayard)",
        remarque: "Ouvrage princeps de la psychodynamique du travail : souffrance, défenses collectives, épreuve du réel et reconnaissance.",
      },
      {
        titre: "Le Travail sans l'homme ? Pour une psychologie des milieux de travail et de vie",
        auteur: "Yves Clot",
        annee: "1995 / 2008 (La Découverte)",
        remarque: "Clinique de l'activité, distinction tâche/activité, genre et style professionnels, réel de l'activité et pouvoir d'agir.",
      },
      {
        titre: "Le Travail, une valeur en voie de disparition ?",
        auteur: "Dominique Méda",
        annee: "1995 / 2010 (Aubier / Flammarion)",
        remarque: "Déconstruction sociologique de l'hégémonie de la valeur travail, valorisation du care et critique des indicateurs de richesse (PIB).",
      },
      {
        titre: "Le concept d'usage de soi et le débat de normes en ergologie",
        auteur: "Yves Schwartz",
        annee: "2000 (Octarès)",
        remarque: "Théorisation de l'activité productive comme négociation vitale entre normes antécédentes et renormalisations singulières.",
      },
      {
        titre: "Mesurer les facteurs psychosociaux de risque au travail pour les maîtriser (Rapport officiel)",
        auteur: "Michel Gollac & Collège d'expertise",
        annee: "2011 (Ministère du Travail)",
        remarque: "Rapport national de référence définissant les 6 grands facteurs de risques psychosociaux (RPS).",
      },
      {
        titre: "Les mutations du travail et des organisations : impacts sur les activités et les acteurs",
        auteur: "Marc-Éric Bobillier-Chaumon",
        annee: "2021 (Dunod)",
        remarque: "Clinique des usages appliquée aux technologies numériques, à l'acceptation située et aux transformations contemporaines de l'activité.",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 6 : IDENTITÉ SOCIALE & PROFESSIONNELLE (SAINSAULIEU, DUBAR, LE BIANIC, HONNETH)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s6",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 6,
    titre: "Séance 6 — Identité Sociale & Professionnelle (Sainsaulieu & Dubar), Reconnaissance (Honneth) & Histoire du Métier de Psychologue au Cnam (Le Bianic)",
    sousTitre: "Narration de soi par soi et par autrui (catégories légitimes), lutte contre l'invisibilité sociale (Honneth), sociologie historique des psychologues (Le Bianic) et fresque des modes de reconnaissance au travail",
    enseignant: "M. Éric LUCY (Psychologue clinicien, docteur en sciences de l'éducation, enseignant Cnam)",
    dateSeance: "14 novembre 2026",
    format: "presentiel",
    dureeEnregistrement: "2 h 43 min 41 s (Cours magistral en regroupement présentiel)",
    resumeExecutif: [
      "L'identité comme narration langagière et consubstantialité Social / Professionnel (Claude Dubar) : Dans la clinique du travail, les plaintes ('je ne suis pas reconnu', 'mon travail n'a plus de sens') relèvent d'enjeux identitaires. L'identité est un discours qui articule une narration de soi par soi (identité pour soi / processus biographique) et une narration de soi par les autres (identité pour autrui / processus relationnel inscrit dans des catégories légitimes instituées par les organisations). Pour Dubar, identité sociale et identité professionnelle sont consubstantielles (illustré par le cas clinique de Paul, l'ingénieur en dépression analysé par Lise Lemay).",
      "Le travail au sens durkheimien (De la division du travail social) : Même sans emploi salarié (ex. parent au foyer), tout agent social construit son identité par rapport au travail. Le passage historique de la solidarité mécanique (socialisation primaire familiale où l'on faisait 'comme papa et maman') à la solidarité organique projette l'individu dans une individualisation complexe au sein des organisations.",
      "De la raison communicationnelle (Jürgen Habermas) à la lutte pour la reconnaissance (Axel Honneth) : Au sein de l'École de Francfort, Axel Honneth objecte à son maître Habermas que les humains ne cherchent pas d'abord la raison pure dans le langage, mais la reconnaissance sociale (en s'appuyant sur Kant et Hegel) et la lutte contre l'invisibilité sociale, à travers 3 espaces d'existence : sociale, juridique (état civil, papiers, droits) et affective/langagière. En écho à François Dubet, l'injonction contemporaine au sujet capacitant ('Sois toi-même ! Sors-t'en par toi-même !') fragilise les individus privés des grands collectifs protecteurs.",
      "Sociologie historique du métier de psychologue (Thomas Le Bianic) et identité du Cnam (1794) : Fondé à la Révolution en 1794 par l'Abbé Grégoire aux côtés de l'École Normale Supérieure (savoir fondamental d'élite) et de Polytechnique (savoir technique d'État), le Cnam incarne 'le savoir pour tous'. Le métier de psychologue (~5 000 psychologues du travail, soit 15 % de la profession) est un métier d'État récent aux contours flous, né de la psychotechnique (Binet & Simon 1905, Institut de Psychologie 1921, INOP et Chaire du Cnam 1928, Licence 1944-1950) sous la double tutelle de la philosophie et de la médecine.",
      "Histoire du travail à travers les chaires du Cnam (entre aliénation et émancipation chez Marx) : De la physiologie énergétique de Jules Amar (Le Moteur humain, 1914) et de la philosophie des objets techniques de Gilbert Simondon (qui transforment l'enveloppe du moi/non-moi de Winnicott jusqu'à l'IA générative aujourd'hui), à la théorie des aptitudes de Maurice Reuchlin, à l'ingénierie ergonomique, jusqu'à la Clinique du travail (Yves Clot) et à la toute première Chaire de Travail Social en France.",
      "Renaud Sainsaulieu (L'Identité au travail, 1977) et l'émiettement identitaire : Par sa sociologie immergée en usine, Sainsaulieu montre le passage de l'acteur de masse à l'acteur stratège (Crozier & Friedberg) et 'acteur ailleurs', le primat de la socialisation secondaire, et la diversification du rapport à l'autorité et au travail prescrit (modèles affinitaire, retrait, négociateur, fusionnel, promotionnel). Illustrations cliniques : la recherche ARS sur les chargés de prévention en addictologie, le performatif meurtrier de France Télécom ('par la porte ou par la fenêtre') et la normalisation du CDD.",
      "Fresque historique des modes de reconnaissance et couple Rupture / Continuité (Dubar, Wittorski, Loi VAE 2002) : De l'époque industrielle de la 'Maison' (scierie Ferbos à Mont-de-Marsan) et de l'œuvre des compagnons jusqu'à l'ère post-Covid (télétravail) et de l'Anthropocène où la sphère privée supplante l'entreprise, les compétences s'acquièrent aussi hors du travail (Richard Wittorski). Dans l'accompagnement des reconversions, 'la tabula rasa n'existe pas' : sous l'apparente rupture se loge toujours une continuité biographique.",
    ],
    modalitesExamen: {
      session1Date: "Janvier / Février 2027",
      session2Date: "Avril 2027",
      duree: "2 à 3 heures (selon cadrage national de Maria Yaneva & Christine Lagabrielle)",
      format: "Épreuve écrite — Questions théoriques et/ou analyse clinique d'une situation professionnelle au prisme des concepts d'identité",
      optionsAuChoix: [
        "Mobiliser la boîte à outils conceptuelle de Claude Dubar (identité pour soi / pour autrui, transactions biographique et relationnelle, rupture / continuité) et de Renaud Sainsaulieu (modèles identitaires et rapport à l'autorité/prescrit) pour analyser le discours d'un salarié en souffrance ou en transition.",
      ],
      recommandationsNotation:
        "M. Éric Lucy attend que l'auditeur sache repérer dans un discours clinique (comme celui de Paul l'ingénieur) l'articulation indissociable entre identité sociale et identité professionnelle, les catégories légitimes mobilisées, la nature du rapport à l'autorité/au prescrit et la dialectique rupture/continuité.",
    },
    consignesOralesProf: [
      {
        titre: "Lecture obligatoire pour la prochaine séance : Préface de la 5e édition de « La Socialisation » (Claude Dubar)",
        typeTravail: "lecture",
        consigneExacte:
          "Lire impérativement la Préface / Introduction de la 5e édition de l'ouvrage de Claude Dubar, 'La Socialisation : Construction des identités sociales et professionnelles' (ouvrage complet mis à disposition sur Moodle dans les Documents ressources).",
        echeance: "Avant le prochain cours de M. Éric Lucy (PST123)",
        modaliteRendu: "Travail en séance sur les chapitres de Dubar (comment il mobilise Piaget, Bourdieu, Mead, Hegel et Sainsaulieu).",
        recommandationsProf:
          "Ne pas télécharger tout le dossier ZIP d'un coup, mais lire en priorité la préface de Dubar et les 2-3 textes déposés sur le forum.",
      },
      {
        titre: "Étude clinique du texte de Lise Lemay : « Paul, l'ingénieur en dépression »",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Lire les 4-5 pages du texte clinique de la psychologue du travail Lise Lemay (déposé dans le forum) consacré à Paul, ingénieur en dépression après son retour d'expatriation, et y repérer toutes les dimensions de la transaction identitaire (identité sociale vs professionnelle, perte de reconnaissance, passage du modèle fusionnel au décrochage).",
        echeance: "En cours de semestre",
        modaliteRendu: "Grille de lecture clinique personnelle pour l'examen.",
        recommandationsProf:
          "S'entraîner à écouter dans la plainte dépressive ce qui relève du désajustement entre identité pour soi et identité pour autrui.",
      },
      {
        titre: "Écoute philosophique & Ressources complémentaires (Wittorski, De Gaulejac, Le Bianic)",
        typeTravail: "recherche",
        consigneExacte:
          "Écouter l'émission de philosophie (France Culture) sur la notion d'identité et consulter selon les besoins dans les Documents ressources la conférence de Vincent de Gaulejac (en 3 parties), la vidéo de Richard Wittorski sur l'apprentissage hors travail et les articles de Thomas Le Bianic sur l'histoire des psychologues du travail.",
        echeance: "En cours de semestre",
        modaliteRendu: "Enrichissement de la culture générale et épistémologique en PST123.",
        recommandationsProf:
          "S'abonner et suivre les travaux du réseau Psy-Cnam pour construire son identité professionnelle de psychologue du travail du Cnam.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "L'Identité comme Narration Langagière, Consubstantialité Social / Professionnel (Claude Dubar) & Durkheim",
        points: [
          {
            titre: "Narration de soi par soi (Identité pour soi) et par autrui (Catégories légitimes)",
            contenu:
              "Le langage structure le sujet : l'identité est toujours une narration discursive qui articule un processus biographique ('identité pour soi' : ce que je revendique être à travers mon histoire) et un processus relationnel ('identité pour autrui' : ce que les autres disent que je suis). En écho à l'opposition antique entre Héraclite (tout bouge constamment jusqu'à la mort) et Parménide (besoin d'une permanence de l'être), cette transaction permanente exige de s'adosser à des 'catégories légitimes' instituées par des organisations (famille, école, État, Cnam, fédération sportive : on ne peut se dire judoka ceinture noire sans être inscrit au dojo).",
            auteurs: ["Claude Dubar", "Héraclite & Parménide", "M. Éric Lucy"],
            conceptsCles: ["Narration de soi", "Identité pour soi vs pour autrui", "Catégories légitimes", "Transactions identitaires"],
          },
          {
            titre: "Consubstantialité de l'identité sociale et professionnelle & Cas de Paul l'ingénieur (Lise Lemay)",
            contenu:
              "Pour Claude Dubar, il n'y a pas d'identité professionnelle sans identité sociale, et inversement. Dans le texte clinique de Lise Lemay, Paul, ingénieur brillant, avait totalement absorbé son identité sociale dans son identité professionnelle d'expatrié (missions à l'étranger, prestige). De retour sur un poste sédentaire ordinaire, il perd ce miroir valorisant, se retrouve 'désœuvré' faute d'identité sociale propre hors travail et sombre dans la dépression.",
            auteurs: ["Claude Dubar", "Lise Lemay"],
            conceptsCles: ["Consubstantialité social/professionnel", "Surinvestissement fusionnel", "Crise identitaire"],
          },
          {
            titre: "La division du travail social (Émile Durkheim) : de la solidarité mécanique à la solidarité organique",
            contenu:
              "Même une personne non salariée (ex. mère ou père au foyer) construit son identité par rapport au travail au sens d'Émile Durkheim (De la division du travail social, 1893), car tout agent social produit quelque chose pour la collectivité. Là où la solidarité mécanique d'autrefois inscrivait l'individu dans la reproduction familiale de la socialisation primaire ('faire comme papa et maman'), la solidarité organique moderne divise et complexifie le travail au sein d'organisations qui obligent chacun à s'individualiser.",
            auteurs: ["Émile Durkheim (1893)"],
            conceptsCles: ["Division du travail social", "Solidarité mécanique vs organique", "Socialisation primaire vs secondaire"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Philosophie Sociale de la Reconnaissance : De Jürgen Habermas à Axel Honneth & François Dubet",
        points: [
          {
            titre: "Jürgen Habermas et la raison communicationnelle transcendantale",
            contenu:
              "Héritier de l'École de Francfort (Horkheimer, Adorno), Jürgen Habermas demande ce qui rend les humains raisonnables et capables de bâtir une organisation éthique et politique : c'est le langage, qui nous est transcendantal (il est là avant notre naissance et après notre mort) et dont la force performative nous permet d'agir les uns sur les autres pour produire du sens commun.",
            auteurs: ["Jürgen Habermas"],
            conceptsCles: ["Agir communicationnel", "Transcendance du langage", "Raison pratique et politique"],
          },
          {
            titre: "Le retournement d'Axel Honneth : la lutte pour la reconnaissance et les 3 espaces d'existence",
            contenu:
              "Élève et successeur d'Habermas à Francfort, Axel Honneth (appuyé sur Kant et surtout Hegel) objecte que ce que cherchent les humains dans le langage n'est pas d'abord la raison pure, mais la reconnaissance sociale et la lutte contre l'invisibilité sociale. Une société qui fabrique du mépris social est une société malade. Honneth distingue 3 espaces d'existence constitutifs de l'identité : 1) L'existence sociale (place et utilité dans la société) ; 2) L'existence juridique (état civil, nom, papiers, droits garantis par l'État — d'où l'effondrement du sans-papiers ou demandeur d'asile) ; 3) L'existence affective et langagière (être parlé par autrui et parler aux autres).",
            auteurs: ["Axel Honneth", "G.W.F. Hegel", "Emmanuel Kant"],
            conceptsCles: ["Lutte pour la reconnaissance", "Mépris social & Invisibilité", "3 espaces d'existence (sociale, juridique, affective)"],
          },
          {
            titre: "François Dubet et le piège de l'injonction individualiste (« Sois toi-même ! »)",
            contenu:
              "Comme l'observe le sociologue François Dubet, les plaintes contemporaines portent moins sur les seules inégalités salariales que sur le sentiment de non-reconnaissance identitaire ('en tant que femme, minorité, migrant...'). Privés des grands collectifs protecteurs d'autrefois (classe ouvrière, syndicats), les individus — et particulièrement les adolescents — sont soumis à l'injonction écrasante et paradoxale d'être des 'sujets capacitants' ('Sois toi-même ! Sors-t'en par toi-même !').",
            auteurs: ["François Dubet", "M. Éric Lucy"],
            conceptsCles: ["Injonction à être soi-même", "Sujet capacitant", "Déni de reconnaissance"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Sociologie Historique du Métier de Psychologue (Thomas Le Bianic), Triade de 1794 & Champ de Bourdieu",
        points: [
          {
            titre: "1794 : L'Abbé Grégoire, Condorcet et la triade ENS / Polytechnique / Cnam",
            contenu:
              "En 1794, la Révolution française institue trois établissements incarnant trois rapports au savoir : 1) L'École Normale Supérieure (savoir fondamental et sciences humaines pour former l'élite) ; 2) L'École Polytechnique (savoir technique et ingénierie appliquée) ; 3) Le Cnam (éducation populaire et 'savoir pour tous', ouvert aux ouvriers et à tous les citoyens). Devenir psychologue du travail au Cnam, c'est s'inscrire dans cette catégorie légitime historique.",
            auteurs: ["Abbé Grégoire (1794)", "Condorcet", "Thomas Le Bianic"],
            conceptsCles: ["Triade républicaine de 1794", "Éducation populaire", "Identité institutionnelle du Cnam"],
          },
          {
            titre: "Les travaux de Thomas Le Bianic : genèse étatique et contours flous du métier de psychologue",
            contenu:
              "Les recherches de Thomas Le Bianic au Cnam montrent que le métier de psychologue est un métier d'État récent aux contours flous (environ 5 000 psychologues du travail en France, soit 15 % des psychologues, répartis entre insertion/secteur social plus féminisé et GRH/cabinets privés mieux rémunérés). Jalons historiques : 1) 1905 : échelle métrique de Binet & Simon pour l'école (lois Ferry) et l'industrie (naissance des psychotechniciens) ; 2) 1921 : Institut de Psychologie ; 3) 1928 : création de l'INOP, de la Chaire d'orientation professionnelle au Cnam et des conseillers d'orientation (pénurie de main-d'œuvre après 1914-1918) ; 4) 1944-1947 : création de la Licence de psychologie (sous tutelle de la philosophie), rendue obligatoire en 1950 grâce aux syndicats ; 5) 1945-1946 : essor des psychologues cliniciens (Sécurité sociale, IME/MECS) et création des psychologues scolaires (recrutés parmi les enseignants) ; 6) Années 1980 : autonomisation des psychologues du travail comme praticiens de terrain.",
            auteurs: ["Thomas Le Bianic", "Alfred Binet & Théodore Simon"],
            conceptsCles: ["Psychotechnique", "INOP (1928)", "Métier d'État aux contours flous", "Praxis appliquée"],
          },
          {
            titre: "Investissement de valeurs, Capital et Habitus dans un Champ (Pierre Bourdieu)",
            contenu:
              "Construire une identité professionnelle suppose d'investir des valeurs qui 'font capital' dans un champ social donné (concept d'habitus, d'Aristote et Mauss à Weber et Bourdieu). Bourdieu illustre comment son accent béarnais et son parler fort faisaient capital dans le Béarn, mais devenaient illégitimes à l'École Normale Supérieure. De même, revendiquer l'amour de l'argent fait capital chez les traders, mais disqualifie immédiatement en salle des profs ou en clinique.",
            auteurs: ["Pierre Bourdieu", "Aristote", "Marcel Mauss", "Max Weber"],
            conceptsCles: ["Champ social", "Capital symbolique", "Habitus", "Investissement de valeurs"],
          },
        ],
      },
      {
        numero: "4",
        titre: "L'Histoire du Travail à travers les Chaires du Cnam : Entre Aliénation et Émancipation",
        points: [
          {
            titre: "La question sociale entre émancipation et aliénation (Marx) et Jules Amar (« Le Moteur humain », 1914)",
            contenu:
              "Le Cnam s'est construit autour du traitement scientifique de la 'question sociale' : comment faire en sorte que le travail soit un vecteur d'émancipation et de prospérité nationale sans devenir une aliénation qui tue ou rend malade (Marx) ? Premier jalon majeur au Cnam : le médecin Jules Amar (Le Moteur humain, 1914), qui étudie la physiologie du geste, la dépense énergétique et la fatigue ouvrière pour fonder une 'hygiène professionnelle' adaptant le taylorisme au facteur humain.",
            auteurs: ["Karl Marx", "Jules Amar (1914)"],
            conceptsCles: ["Aliénation vs Émancipation", "Le Moteur humain", "Fatigue ouvrière & Hygiène professionnelle"],
          },
          {
            titre: "Gilbert Simondon (Les objets techniques et l'IA) & l'évolution des chaires jusqu'à Yves Clot",
            contenu:
              "Dans les années 1950, le philosophe Gilbert Simondon montre que l'objet technique (et aujourd'hui l'intelligence artificielle générative) ne se limite pas à 'augmenter' l'homme : il transforme la subjectivité même et déplace la frontière du moi / non-moi (Winnicott). Au Cnam se succèdent ensuite la psychologie différentielle et la théorie des aptitudes avec Maurice Reuchlin, l'ingénierie ergonomique (années 1970-1990), la Clinique du travail (Yves Clot : transformer le travail par la parole) et, dès les années 1980, la seule Chaire universitaire de Travail Social en France.",
            auteurs: ["Gilbert Simondon (1958)", "Donald W. Winnicott", "Maurice Reuchlin", "Yves Clot"],
            conceptsCles: ["Objet technique & Enveloppe du moi", "Théorie des aptitudes", "Clinique du travail", "Chaire de Travail Social"],
          },
        ],
      },
      {
        numero: "5",
        titre: "Renaud Sainsaulieu (« L'Identité au travail », 1977) : Modèles Identitaires, Rapport au Prescrit & Émiettement",
        points: [
          {
            titre: "De l'acteur de masse à l'acteur stratège (Crozier & Friedberg) et le primat de la socialisation secondaire",
            contenu:
              "Après avoir rappelé la filiation commune de Vincent de Gaulejac, Yves Clot, Christophe Dejours et Claude Dubar, M. Éric Lucy expose l'enquête en immersion ouvrière de Renaud Sainsaulieu dans les années 1960-1970 (choc pétrolier, désindustrialisation). Sainsaulieu démontre : 1) Le passage de l'acteur de masse à l'acteur stratège (en lien avec Michel Crozier & Erhard Friedberg) et à l''acteur ailleurs' ; 2) Le rôle décisif de la socialisation secondaire par l'entreprise, qui ne se contente plus de reproduire la socialisation primaire familiale.",
            auteurs: ["Renaud Sainsaulieu (1977)", "Michel Crozier & Erhard Friedberg", "Vincent de Gaulejac"],
            conceptsCles: ["Sociologie immergée", "Acteur de masse vs Acteur stratège", "Socialisation secondaire"],
          },
          {
            titre: "Les modèles identitaires de rapport à l'autorité et l'étude ARS sur l'addictologie",
            contenu:
              "Sainsaulieu (repris par Dubar) identifie des modèles typiques de manières d'être au travail et face à l'autorité : 1) Modèle affinitaire (petit groupe de pairs complices) ; 2) Modèle du retrait (investissement alimentaire minimaliste : 'je fais ce qu'on me demande') ; 3) Modèle négociateur (débat permanent sur le métier ou syndical) ; 4) Modèle fusionnel / unanimiste ; 5) Modèle promotionnel. M. Lucy souligne que l'autorité aujourd'hui est avant tout incarnée par le travail prescrit, les fiches de poste ('40h par jour'), Qualiopi et les KPI — comme l'a montré sa recherche pour l'ARS sur les chargés de prévention en addictologie, victimes de troubles identitaires faute de catégorie légitime et face à un prescrit paradoxal.",
            auteurs: ["Renaud Sainsaulieu", "Claude Dubar", "Pierre Bourdieu", "M. Éric Lucy"],
            conceptsCles: ["Modèles affinitaire, retrait, négociateur, fusionnel", "Rapport au prescrit & KPI", "Déprofessionnalisation"],
          },
          {
            titre: "L'identité en miettes : France Télécom (« Par la porte ou par la fenêtre ») et la normalisation du CDD",
            contenu:
              "Le New Management et ses restructurations permanentes fabriquent un émiettement identitaire. À France Télécom, la phrase performative de Didier Lombard ('ils partiront par la porte ou par la fenêtre') a anéanti la narration identitaire d'agents engagés pour le service public et le bien commun. Parallèlement, l'institutionnalisation du CDD (autrefois simple étape transitoire) comme 'identité normale au travail' a précarisé et culpabilisé les salariés les moins diplômés.",
            auteurs: ["Renaud Sainsaulieu", "M. Éric Lucy"],
            conceptsCles: ["Identité en miettes", "Violence performative (France Télécom)", "Normalisation du CDD"],
          },
        ],
      },
      {
        numero: "6",
        titre: "Fresque Historique de la Reconnaissance (De la « Maison » à l'Anthropocène) & Couple Rupture / Continuité",
        points: [
          {
            titre: "Les 5 âges de l'appartenance au travail : de la « Maison » à l'ère Post-Covid et de l'Anthropocène",
            contenu:
              "1) Époque industrielle classique : appartenance à la 'Maison' (ex. scierie Ferbos à Mont-de-Marsan garantissant statut et crédit bancaire) ou modèle de l'œuvre des compagnons ('règles de l'art'), avec le chef de chantier comme 'capitaine dans la tempête' ; 2) Années 1970 : grands groupes industriels et essor de la formation continue ; 3) Années 1980 ('années Tapie') : culte de l'entreprise performante, de l'innovateur et de la mobilité ; 4) Années 1990-2000 : normalisation des crises, des licenciements, de la sous-traitance et du CDD ; 5) Ère de l'Anthropocène et du Post-Covid (télétravail) : face au péril écologique et au recul du contrôle managérial présentiel, l'identité sociale et la sphère privée supplantent l'appartenance à l'entreprise.",
            auteurs: ["Renaud Sainsaulieu", "M. Éric Lucy"],
            conceptsCles: ["Appartenance Maison vs Entreprise performante", "Anthropocène & Télétravail", "Refuge dans la sphère privée"],
          },
          {
            titre: "Apprentissage hors travail (Richard Wittorski) et Rupture vs Continuité (Dubar, VAE 2002) : « La tabula rasa n'existe pas ! »",
            contenu:
              "Richard Wittorski démontre que les compétences et identités professionnelles s'apprennent aussi hors de l'entreprise (loisirs, vie sociale). En articulant Claude Dubar, René Kaës & Didier Anzieu (Crise, rupture et dépassement) et la loi de 2002 sur la VAE, M. Éric Lucy livre un repère clinique décisif pour accompagner les reconversions : 'La tabula rasa (table rase) n'existe pas, c'est un fantôme !' Un commercial qui se reconvertit dans le travail social ne repart pas d'une feuille blanche : il prolonge en continuité son goût de la rencontre et du dialogue avec autrui.",
            auteurs: ["Claude Dubar", "Richard Wittorski", "René Kaës & Didier Anzieu"],
            conceptsCles: ["Apprentissage hors travail (Wittorski)", "Couple Rupture / Continuité", "Loi VAE (2002)", "Mythe de la tabula rasa"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Les Deux Processus de la Transaction Identitaire selon Claude Dubar",
        description: "Architecture conceptuelle présentée par M. Éric Lucy pour analyser le discours des sujets en clinique du travail.",
        colonnes: ["Dimension", "Processus Biographique (Identité pour Soi)", "Processus Relationnel (Identité pour Autrui)"],
        lignes: [
          {
            axe: "Forme de Narration",
            valeurs: [
              "Narration de soi par soi : « Voilà qui je dis être et qui je revendique être » à travers mon histoire de vie",
              "Narration de soi par les autres : « Voilà qui l'organisation ou l'institution dit que vous êtes »",
            ],
          },
          {
            axe: "Ancrage & Légitimité",
            valeurs: [
              "Trajectoire subjective (enfance, famille, école, expériences professionnelles et hors travail) traversée par le couple Rupture / Continuité",
              "Inscription dans des catégories légitimes officielles (diplôme d'État, titre de psychologue, statut, fiche de poste, Cnam)",
            ],
          },
          {
            axe: "Pathologie en cas de désajustement",
            valeurs: [
              "Sentiment de perte de sens, d'écartèlement ou d'imposture lorsque la trajectoire est niée (ex. mythe de la tabula rasa)",
              "Sentiment d'invisibilité sociale, de mépris (Honneth) ou de déprofessionnalisation (ex. Paul l'ingénieur, chargés de prévention ARS, France Télécom)",
            ],
          },
        ],
      },
      {
        titre: "Évolution Historique des Modes d'Accès à la Reconnaissance au Travail (Sainsaulieu & Lucy)",
        description: "Synthèse de la fresque historique commentée en fin de séance par M. Éric Lucy.",
        colonnes: ["Période", "Lieu d'Appartenance & Autorité", "Rapport à l'Œuvre, Trajectoire & Vulnérabilité"],
        lignes: [
          {
            axe: "1. Époque industrielle classique",
            valeurs: [
              "La « Maison » (ex. scierie Ferbos à Mont-de-Marsan) et le Patron ; le chef de chantier « capitaine dans la tempête »",
              "Modèle de l'œuvre des compagnons ('règles de l'art') ; solidarité syndicale de masse ; emploi à vie",
            ],
          },
          {
            axe: "2. Années 1970–1980",
            valeurs: [
              "Grands groupes industriels (1970) puis modèle de l'entreprise performante et de l'entrepreneur ('années Tapie', 1980)",
              "Essor de la formation continue et de la promotion interne, puis injonction à l'innovation, à la mobilité et à la rentabilité immédiate",
            ],
          },
          {
            axe: "3. Années 1990–2000",
            valeurs: [
              "Normalisation des crises, restructurations permanentes (New Management), éclatement en sous-traitants et autorité par les KPI/prescrit",
              "Institutionnalisation du CDD comme norme ; injonction culpabilisante au 'pouvoir d'agir' ; souffrance identitaire (France Télécom)",
            ],
          },
          {
            axe: "4. Ère Anthropocène & Post-Covid",
            valeurs: [
              "Crise écologique globale et télétravail post-Covid (affaiblissement du contrôle visuel managérial)",
              "L'identité sociale et la sphère privée supplantent l'appartenance à l'entreprise ; l'œuvre devient un principe identitaire alternatif",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne jamais dissocier identité professionnelle et identité sociale chez Claude Dubar",
        erreurCourante: "Traiter l'identité professionnelle en entreprise comme une sphère hermétique coupée de la vie sociale et familiale du sujet.",
        rectificationAttendue:
          "Rappeler la thèse cardinale de Claude Dubar : 'Il n'y a pas d'identité professionnelle sans identité sociale, et inversement' — elles sont consubstantielles (et les compétences s'acquièrent aussi hors du travail selon Richard Wittorski).",
        contexte: "Introduction à La Socialisation de Claude Dubar.",
      },
      {
        titre: "Ne pas confondre Jürgen Habermas (raison communicationnelle) et Axel Honneth (lutte pour la reconnaissance)",
        erreurCourante: "Attribuer la théorie des 3 sphères de la reconnaissance et du mépris social directement à Habermas.",
        rectificationAttendue:
          "Préciser que si Habermas fonde le lien social sur la raison communicationnelle transcendantale du langage, c'est son élève Axel Honneth qui opère un déplacement décisif (via Hegel) en montrant que les humains cherchent avant tout la reconnaissance sociale (sociale, juridique, affective) contre l'invisibilité.",
        contexte: "École de Francfort et philosophie sociale de la reconnaissance.",
      },
      {
        titre: "Ne pas réduire le rapport à l'autorité à la seule figure physique du chef (N+1)",
        erreurCourante: "Croire qu'en l'absence d'un contremaître autoritaire derrière soi, il n'y a plus de problème de rapport à l'autorité.",
        rectificationAttendue:
          "Souligner avec M. Éric Lucy que dans les organisations contemporaines, l'autorité s'incarne dans le travail prescrit, les fiches de poste démesurées, les certifications qualité (Qualiopi) et les objectifs chiffrés (KPI), dont les injonctions paradoxales provoquent des troubles identitaires.",
        contexte: "Analyse clinique du travail prescrit et modèles de Sainsaulieu.",
      },
      {
        titre: "Bannir le mythe de la « tabula rasa » (table rase) dans l'accompagnement des reconversions",
        erreurCourante: "Considérer qu'un salarié en reconversion professionnelle repart de zéro sur une 'feuille blanche'.",
        rectificationAttendue:
          "Mobiliser le couple Rupture / Continuité de Claude Dubar (et l'esprit de la loi VAE de 2002) : 'la tabula rasa n'existe pas'. Le travail clinique consiste à faire émerger la continuité biographique et les dispositions transversales sous la rupture apparente.",
        contexte: "Accompagnement des trajectoires professionnelles.",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. L'Identité comme Narration Langagière, Consubstantialité (Dubar) & Division du Travail (Durkheim)]
[00:02:26] M. ÉRIC LUCY : « L'identité, en partant de Claude Dubar, c'est une narration de soi par soi — voilà ce que je revendique être — et une narration de soi par les autres qui viennent confirmer ou pas. L'identité a largement à voir avec le langage, parce que c'est toujours un discours. Et dans la clinique du travail, quand les gens parlent de leur souffrance, de leur dépression, de leur perte de sens, ce qu'il faut entendre, ce sont ces enjeux identitaires. »
[00:05:43] M. ÉRIC LUCY : « À la suite des travaux de Renaud Sainsaulieu, Claude Dubar élabore ce concept d'identité sociale et professionnelle comme deux enjeux consubstantiels : il n'y a pas d'identité sociale sans identité professionnelle, et inversement. C'est à la fois l'opposition entre Parménide et Héraclite : l'identité bouge constamment jusqu'à une demi-heure avant la mort, mais en même temps il faut une permanence et des catégories légitimes construites par des organisations — la famille, l'école, le travail, le Cnam — pour nous y inscrire. »
[00:10:51] M. ÉRIC LUCY : « Dans le texte de la psychologue du travail Lise Lemay que je vous ai mis sur le forum, Paul, ingénieur en dépression, avait totalement fusionné son identité sociale dans son identité professionnelle d'ingénieur expatrié. Quand il revient dans l'entreprise sur un autre poste, il n'a plus cet investissement total, il est complètement démuni et désœuvré du côté de son identité sociale. Et souvenez-vous qu'au sens d'Émile Durkheim (De la division du travail social), même quand on n'est pas salarié — mère ou père au foyer —, on construit son identité par rapport au travail, car tout agent social produit quelque chose dans le passage de la solidarité mécanique à la solidarité organique. »

[2. De Jürgen Habermas à Axel Honneth : La Lutte pour la Reconnaissance et les 3 Espaces d'Existence]
[00:24:42] M. ÉRIC LUCY : « Dans l'École de Francfort (Horkheimer, Adorno, Habermas, puis Axel Honneth), Habermas disait que ce qui nous rend raisonnables, c'est le langage transcendantal et l'agir communicationnel. Et son élève Axel Honneth dit à Habermas : 'Mais non ! Ce que cherchent les humains, ce n'est pas la raison, c'est la reconnaissance sociale !' L'identité, c'est la construction de la reconnaissance par soi-même et par les autres, et la lutte contre l'invisibilité sociale. Une société qui fabrique du mépris social et de l'invisibilité est une société malade. »
[00:30:11] M. ÉRIC LUCY : « Pour Axel Honneth (en s'appuyant sur Kant et Hegel), il y a trois espaces à l'existence et à la reconnaissance : une existence sociale, une existence juridique — avoir un état civil, un nom, des papiers (voyez ce que produit le fait de ne plus avoir de papiers chez le demandeur d'asile) —, et une existence affective et langagière : qu'on nous parle et qu'on parle aux autres. Et comme le dit François Dubet, aujourd'hui l'individualisation forcenée et l'injonction à être un 'sujet capacitant' ('Sois toi-même ! Sors-t'en par toi-même !') coincent les gens dans un sentiment terrible de non-reconnaissance. »

[3. Sociologie Historique des Psychologues (Thomas Le Bianic), 1794 & Champ de Bourdieu]
[00:33:29] M. ÉRIC LUCY : « Psychologue du travail au Cnam, ce n'est pas pareil qu'à l'université ! En 1794, l'esprit révolutionnaire (avec l'Abbé Grégoire et Condorcet) crée trois institutions : Normale Sup pour le savoir fondamental et les élites, Polytechnique pour le savoir appliqué et les techniciens, et le Cnam pour le savoir pour tous — même les ouvriers pouvaient venir s'y former. Votre identité pour autrui s'inscrit dans cette catégorie légitime historique. »
[00:45:05] M. ÉRIC LUCY : « Comme le montrent les recherches de Thomas Le Bianic au Cnam, le métier de psychologue est un métier d'État aux contours flous (environ 5 000 psychologues du travail aujourd'hui, soit 15 % des effectifs). Il naît au début du XXe siècle sous la double tutelle de la philosophie et de la médecine, avec les psychotechniciens et l'échelle de Binet et Simon (1905) pour orienter les enfants à l'école et sélectionner dans l'industrie, puis l'Institut de Psychologie en 1921, l'INOP et la Chaire du Cnam en 1928 (après la saignée de 14-18), la Licence de psychologie en 1944-1947 rendue obligatoire en 1950 grâce aux syndicats, et les psychologues scolaires en 1946. »
[01:18:33] M. ÉRIC LUCY : « Construire une identité professionnelle, c'est investir des valeurs au sens de Pierre Bourdieu : qu'est-ce qui fait capital dans un champ donné ? Bourdieu raconte que dans le Béarn, parler fort avec l'accent béarnais, c'était un capital ; mais quand il arrive à l'École Normale Supérieure, ce n'est plus du tout un capital, il fait tout pour perdre son accent ! C'est la notion d'habitus (reprise d'Aristote, Mauss et Weber). »

[4. Histoire du Travail au Cnam (Jules Amar, Gilbert Simondon, Maurice Reuchlin, Yves Clot)]
[01:35:50] M. ÉRIC LUCY : « Toute l'histoire du Cnam tient ensemble le paradoxe marxien du travail entre émancipation et aliénation en traitant la question sociale scientifiquement. Le premier grand directeur de laboratoire moderne au Cnam, le médecin Jules Amar, écrit Le Moteur humain (1914) : il étudie la dépense énergétique et la fatigue ouvrière pour créer une hygiène professionnelle et une chaire d'ergonomie — favoriser la prospérité de la nation sans froisser les patrons ni tuer les ouvriers ! Et dans les années 1950, Gilbert Simondon montre que l'objet technique (comme l'IA générative aujourd'hui) ne fait pas qu'augmenter l'humain : il transforme notre subjectivité et l'enveloppe du moi / non-moi (Winnicott). »

[5. Renaud Sainsaulieu, le Rapport au Prescrit (Addictologie ARS) & France Télécom]
[01:55:16] M. ÉRIC LUCY : « Dans les années 1960-1970, Renaud Sainsaulieu se fait embaucher comme ouvrier à l'usine pour observer les manières d'être au travail. Il montre qu'avec la désindustrialisation, on passe de l'acteur de masse à l'acteur stratège (comme chez Crozier et Friedberg) et à l'acteur ailleurs, que la socialisation secondaire prime désormais sur la socialisation primaire, et que le rapport à l'autorité se divise en modèles identitaires : l'affinitaire, le retrait, le négociateur, le fusionnel, le promotionnel. »
[02:08:01] M. ÉRIC LUCY : « L'autorité aujourd'hui, ce n'est plus seulement le N+1 : c'est le rapport entre le travail réel et le travail prescrit, les fiches de poste de 40 heures par jour, Qualiopi, les KPI ! Dans notre recherche commandée par l'ARS sur les chargés de prévention des risques en addictologie, ils déprimaient et souffraient de troubles identitaires : pas de titre ni de catégorie légitime de métier, et une injonction paradoxale permanente ('fais comme tu veux, mais pourquoi n'as-tu pas fait ce qui était prescrit ?'). Et en 1999-2007 à France Télécom, la phrase performative 'ils partiront par la porte ou par la fenêtre' a fracassé la narration identitaire d'agents qui vivaient pour le service public et le bien commun. »

[6. De la « Maison » à l'Anthropocène & Le Couple Rupture / Continuité (« Pas de Tabula Rasa »)]
[02:27:22] M. ÉRIC LUCY : « À l'époque industrielle, à Mont-de-Marsan, quand quelqu'un disait 'je travaille à la scierie chez Ferbos', c'était l'appartenance à la Maison : ça suffisait pour avoir une identité sociale et un crédit à la banque. Puis on est passé aux grands groupes des années 70 avec la formation continue (et Richard Wittorski montre qu'on apprend aussi le métier hors de l'entreprise), à l'entreprise performante des années 80, à la normalisation des crises et du CDD dans les années 90, et aujourd'hui, avec l'Anthropocène et l'après-Covid (le télétravail), l'identité sociale et la sphère privée supplantent l'identité professionnelle. »
[02:40:21] M. ÉRIC LUCY : « Enfin, ce qu'apporte Claude Dubar sur les trajectoires (en écho à Crise, rupture et dépassement de Kaës et Anzieu et à la loi sur la VAE de 2002), c'est de repérer ce qui fait rupture et continuité. Quand les gens parlent de reconversion professionnelle, la tabula rasa — la table rase —, ça n'existe pas, c'est un fantôme ! Il y a toujours une continuité : quand un commercial vient me voir pour devenir travailleur social, ce qui lui plaisait dans le commerce, c'était d'aller vers les gens et de discuter. Vous ne repartez jamais d'une feuille blanche ! »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Exhaustive — PST123 Cours 6 (M. Éric Lucy — Identité sociale et professionnelle : Sainsaulieu, Dubar, Honneth & Le Bianic)",
        auteur: "M. Éric Lucy (Synthèse structurée CNAM)",
        annee: "14 novembre 2026",
        remarque: "Document PDF de synthèse académique complète du Cours 6 de PST123 (7 pages) : concepts de Dubar et Sainsaulieu, reconnaissance chez Honneth, sociologie historique de Le Bianic, tableaux comparatifs et verbatims d'examen.",
        url: "/docs/PST123_Cours_6_Synthese_Lucy.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 6 (M. Éric Lucy)",
        auteur: "M. Éric Lucy",
        annee: "14 novembre 2026",
        remarque: "Transcription intégrale nettoyée et horodatée des 2h43m41s de cours (44 pages, 306 séquences SRT).",
        url: "/docs/PST123_Cours_6_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "La Socialisation : Construction des identités sociales et professionnelles (5e édition)",
        auteur: "Claude Dubar",
        annee: "1991 / 2015 (Armand Colin)",
        remarque: "Ouvrage cardinal du cours PST123 : consubstantialité de l'identité sociale et professionnelle, double transaction (biographique / relationnelle) et couple rupture / continuité.",
      },
      {
        titre: "L'Identité au travail : Les effets culturels de l'organisation",
        auteur: "Renaud Sainsaulieu",
        annee: "1977 (Presses de Sciences Po)",
        remarque: "Enquête fondatrice en immersion ouvrière : socialisation secondaire d'entreprise et typologie des modèles identitaires (fusionnel, négociateur, affinitaire, retrait).",
      },
      {
        titre: "La Lutte pour la reconnaissance (suivi de La Société du mépris)",
        auteur: "Axel Honneth",
        annee: "1992 / 2006 (La Découverte)",
        remarque: "Déplacement de l'agir communicationnel d'Habermas vers la quête de reconnaissance sociale (affective, juridique, sociale) et la lutte contre l'invisibilité.",
      },
      {
        titre: "Les « ingénieurs des âmes » : Savoirs académiques, professionnalisation et pratiques des psychologues du travail de l'entre-deux-guerres à nos jours",
        auteur: "Thomas Le Bianic",
        annee: "2005 / 2013 (Thèse Cnam / Travail et Emploi)",
        remarque: "Recherche de référence sur la genèse étatique du métier de psychologue, la psychotechnique, l'INOP (1928) et l'histoire du Cnam.",
      },
      {
        titre: "Le Moteur humain et les bases scientifiques du travail professionnel",
        auteur: "Jules Amar",
        annee: "1914 (Dunod)",
        remarque: "Premier grand jalon de la physiologie ergonomique au Cnam : étude énergétique du geste, de la fatigue ouvrière et de l'hygiène professionnelle.",
      },
      {
        titre: "Du mode d'existence des objets techniques",
        auteur: "Gilbert Simondon",
        annee: "1958 (Aubier)",
        remarque: "Analyse philosophique de la manière dont les objets techniques transforment l'enveloppe de la subjectivité humaine.",
      },
      {
        titre: "Professionnalisation et développement professionnel (Apprentissage hors travail)",
        auteur: "Richard Wittorski",
        annee: "2007 (L'Harmattan)",
        remarque: "Démonstration de la construction des compétences et des transformations identitaires dans et hors de l'entreprise.",
      },
    ],
  },
  {
    id: "pst123-s7",
    moduleKey: "pst123",
    moduleLabel: "PST123 — Identité sociale et professionnelle",
    numeroSeance: 7,
    titre: "Méthodes de Recueil de Données & Posture Clinique du Psychologue du Travail",
    sousTitre:
      "Classe inversée : analyse documentaire & RH (RSU), observation du travail, entretiens (semi-directif, explicitation de Vermersch, collectif), instruction au sosie & autoconfrontation simple/croisée",
    enseignant: "Dr. Prisca LUTUMBA & Auditeurs Cnam",
    dateSeance: "Jeudi 19 novembre 2026 (18h00 – 20h00)",
    format: "webconference",
    dureeEnregistrement: "1 h 53 min 46 s (228 séquences SRT)",
    resumeExecutif: [
      "Format classe inversée préparant aux Activités Distantes (AD), à PST116 (Sébastien Ladré), à PST124 et au Mémoire : les groupes d'auditeurs exposent 4 familles de méthodes suivies des recadrages cliniques et déontologiques du Dr. Lutumba.",
      "Analyse documentaire & données RH (Christine, Fabienne / RSU en mairie) : ne jamais réclamer tous les documents d'entrée au moment de la demande. Problématiser d'abord la demande, puis solliciter les pièces utiles pour aller « interroger les chiffres » (absentéisme, turnover, RSU) sur le terrain.",
      "Observation du travail (Céline Brodbeck, Géraldine, Guillemette) : bannir le lexique behavioriste (« comportement ») au profit de l'attitude, de l'action et de l'activité ; assumer d'être un « intrus » déclenchant un dialogue intérieur et trianguler les méthodes (Béatrice Cahour) en commençant par une note d'étonnements.",
      "Entretiens (Jennifer, Julie, Charlotte) : préférer « critères de sélection sur base du volontariat » à « recrutement » (et sans ligne hiérarchique). Sur Vermersch, il ne s'agit pas de contrôler autrui mais de maîtriser le CONCEPT de subjectivité d'autrui (viser le « comment », jamais le « pourquoi »). Tenir un contrat de communication en groupe et ramener les plaintes (~15 min max) aux conflits de critères de qualité du travail.",
      "Instruction au sosie & Autoconfrontation (Marie-Céline, Lydia, Marie-Ève) : Yves Clot (« l'intervention prévaut sur la recherche »), médiation dialogique par la retranscription confiée à l'entretenu, et architecture en 3 tamis de l'autoconfrontation (choix souverain → simple → croisée en co-analyse → collectif).",
      "Vigilance critique sur les sources scientifiques (Marie-Ève & Dr. Lutumba) : ne jamais importer une critique (ex. Nicole Boubée en SIC ou Ericsson & Simon sur Think Aloud vs Think After) sans situer l'obédience disciplinaire de l'auteur. Filmer reste pleinement une observation directe.",
    ],
    consignesOralesProf: [
      {
        titre: "Partage des fiches de groupe sur Moodle (méthodes déjà exposées uniquement)",
        typeTravail: "recherche",
        consigneExacte:
          "Les supports produits par les 4 groupes ayant présenté leurs travaux (Analyse documentaire, Observation, Entretiens, Instruction au sosie & Autoconfrontation) peuvent être partagés sur Moodle pour l'ensemble de la promotion. Les travaux des groupes non encore passés ne sont partagés qu'après leur présentation orale ou accord explicite des auteurs.",
        echeance: "Immédiatement après la séance 7",
        modaliteRendu: "Dépôt des synthèses sur l'espace Moodle PST123",
        recommandationsProf:
          "Vérifier systématiquement la discipline d'origine (obédience théorique) des auteurs cités avant de rédiger vos fiches ou vos Activités Distantes.",
      },
      {
        titre: "Traitement des méthodes de recueil restantes en fin de semestre",
        typeTravail: "lecture",
        consigneExacte:
          "Les méthodes non abordées faute de temps lors de cette séance (notamment les questionnaires, échelles psychométriques et autres outils quantitatifs/hybrides) seront exposées et discutées lors de la dernière heure en fin de semestre ou sur un prochain créneau dédié.",
        echeance: "Dernière heure / Prochaine séance dédiée",
        modaliteRendu: "Préparation collective maintenue par les groupes non encore passés",
        recommandationsProf:
          "Conserver la grille d'analyse : objet visé, déroulement concret, forces cliniques, limites et posture du psychologue du travail.",
      },
      {
        titre: "Réinvestissement direct en PST116, PST124 et Mémoire",
        typeTravail: "memoire",
        consigneExacte:
          "S'approprier la triangulation des méthodes (Cahour) et se préparer à éprouver l'instruction au sosie en situation réelle avec Sébastien Ladré en PST116 (incluant le principe clinique de laisser la retranscription à l'entretenu).",
        echeance: "Continu sur S1/S2",
        modaliteRendu: "Mise en pratique clinique et dossiers d'intervention",
        recommandationsProf:
          "Toujours privilégier la transformation du travail (« l'intervention prévaut sur la recherche », Yves Clot) et garantir un cadre déontologique basé sur le volontariat et l'absence de ligne hiérarchique.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "L'Analyse Documentaire & Données Secondaires RH (RSU, Indicateurs)",
        points: [
          {
            titre: "Exposé Groupe 1 (Christine) & Cas RSU (Fabienne) : Démarche & Limites",
            contenu:
              "Exploration des données internes (absentéisme, turnover, indicateurs RH, Rapports Sociaux Uniques / RSU en mairie) et des bases académiques (INRS, ANACT / ARACT Guadeloupe, thèse de Daouda, texte de Weissbrodt, Persée, Google Scholar) selon une démarche en 5 étapes (cadrer, collecter, vérifier/trier, analyser, restituer). Limites intrinsèques : données hétérogènes ou influencées par l'émetteur, biais de mesure, confusion corrélation / causalité et silence sur l'activité réelle.",
            auteurs: ["INRS", "ANACT / ARACT", "Weissbrodt", "Daouda"],
            conceptsCles: ["RSU (Rapport Social Unique)", "Données secondaires RH", "Corrélation ≠ causalité"],
          },
          {
            titre: "Reprise du Dr. Lutumba : Problématiser d'abord, puis « interroger les chiffres »",
            contenu:
              "Règle d'or chronologique en intervention : ne jamais réclamer toute la documentation RH dès la première réunion d'analyse de la demande. Il faut d'abord comprendre la demande et la problématiser (quel service, quelle population, quelle période ?), puis solliciter uniquement les pièces pertinentes. Les chiffres ne font jamais diagnostic à eux seuls : ils servent d'indicateurs d'entrée pour aller interroger ces données sur le terrain avec les travailleurs.",
            auteurs: ["Dr. Prisca Lutumba"],
            conceptsCles: ["Problématisation de la demande", "Interroger les chiffres", "Passage au travail réel"],
          },
        ],
      },
      {
        numero: "2",
        titre: "L'Observation du Travail & Posture Épistémologique Cnam",
        points: [
          {
            titre: "Exposé Groupe 2 (Céline Brodbeck, Géraldine, Guillemette) : Grilles, Couplage & Éthique",
            contenu:
              "Distinction entre observation directe/indirecte, participante/non-participante, systématique (grille préconstruite — ex. étude INRS / congrès SELF sur 75 entretiens et grille à 27 catégories construite après pré-observation) et non-systématique (ouverte). Géraldine souligne la nécessité de coupler l'observation directe avec des entretiens pour saisir les arbitrages invisibles ; Guillemette rappelle l'exigence d'un consentement libre, éclairé et écrit ainsi que la vigilance sur les biais inter-observateurs.",
            auteurs: ["Congrès SELF / INRS (Valérie)"],
            conceptsCles: ["Observation systématique vs non-systématique", "Pré-observation", "Consentement écrit libre et éclairé"],
          },
          {
            titre: "Recadrage Clinique Cnam : Activité vs Comportement, l'« Intrus » & Triangulation",
            contenu:
              "Le Dr. Lutumba proscrit le terme behavioriste de « comportement » au profit d'attitude, d'action, d'activité et de développement. L'observateur n'est jamais « neutre » : c'est un « intrus » assumé dont la présence modifie la situation et génère un dialogue intérieur chez le travailleur — matériau clinique précieux qu'il s'agit de trianguler (Béatrice Cahour) avec trois temps de verbalisation (spontanée, simultanée, a posteriori). Démarrer par une note d'étonnements ouverte avant toute grille fermée, selon le principe d'Yves Clot (PST106 / PST124) : « l'intervention prévaut sur la recherche ».",
            auteurs: ["Béatrice Cahour", "Yves Clot"],
            conceptsCles: ["L'intrus assumé", "Triangulation des méthodes", "Note d'étonnements", "Verbalisation spontanée / simultanée / a posteriori"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Les Entretiens : Semi-directif, Explicitation (Vermersch) & Collectif",
        points: [
          {
            titre: "Exposé Groupe 3 (Jennifer, Julie) & Cas Clinique en Service d'Enfants Autistes",
            contenu:
              "Articulation des trois modalités : semi-directif (Paillé / Pain ; pré-test du guide, contexte, analyse), entretien d'explicitation (Pierre Vermersch : accès descriptif aux actes effectivement mis en œuvre, prises d'information et buts via le « comment » plutôt que le « pourquoi » justificatif — 3 buts : s'informer, s'auto-informer, former ; prolongé par Béatrice Cahour en explicitation confrontante) et entretien collectif (Duchesne & Haegel : gestion du temps et asymétries de parole). Jennifer illustre par un diagnostic complet : pré-observation thématique large → entretiens individuels semi-directifs libérant la parole sur les souffrances tues en groupe → ateliers collectifs par axe d'intervention.",
            auteurs: ["Pierre Vermersch", "Sophie Duchesne & Florence Haegel", "Béatrice Cahour", "Pierre Paillé"],
            conceptsCles: ["Entretien d'explicitation (comment vs pourquoi)", "Explicitation confrontante", "Entretien collectif"],
          },
          {
            titre: "Clarifications Déontologiques : Subjectivité d'Autrui, Cadre & Conflits de Critères",
            contenu:
              "Dr. Lutumba rectifie une lecture littérale de Vermersch (relevée par Julie et Othello) : on ne « maîtrise » (contrôle) jamais l'autre, on maîtrise le CONCEPT de subjectivité d'autrui afin d'accueillir chaque détail sensitif du vécu (« un détail n'est jamais un détail »). En sélection des participants, proscrire le mot « recrutement » : poser des critères basés sur le volontariat et sans ligne hiérarchique (N+1). Peu importe l'étiquette (entretien collectif vs atelier) : tout collectif autour d'une table est un espace dialogique où l'intervenante tient un contrat de communication sécure, accorde ~15 min max aux tensions puis ramène au travail réel en transformant les conflits interpersonnels en conflits de critères de qualité du travail.",
            auteurs: ["Dr. Prisca Lutumba"],
            conceptsCles: ["Concept de subjectivité d'autrui", "Absence de ligne hiérarchique", "Contrat de communication", "Conflit de critères de qualité"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Clinique de l'Activité : Instruction au Sosie & Autoconfrontation Simple/Croisée",
        points: [
          {
            titre: "Exposés Groupe 4 (Marie-Céline, Lydia) : Sosie, Trompettiste & Protocole Filmé",
            contenu:
              "Instruction au sosie (Clot, Vygotski, Léontiev, Bakhtine, Canguilhem ; François & Simonet ; exemple du trompettiste d'orchestre) : rendre visibles les compétences incorporées et l'écart entre activité réalisée et réel de l'activité (ce qui est empêché ou cherché sans y parvenir). En PST116 avec Sébastien Ladré, la retranscription laissée à l'entretenu devient une trace médiatrice réflexive. L'autoconfrontation simple puis croisée (exposée par Lydia d'après Nicole Boubée) suit 3 tamis sur des cas vécus (résident sur rail en EHPAD, plombier autour d'un cumulus) : choix souverain de la séquence → tamis 1 (simple avec psy) → tamis 2 (croisée entre pairs générant la co-analyse observateur/observé) → tamis 3 (débat collectif).",
            auteurs: ["Yves Clot", "Lev Vygotski", "Mikhaïl Bakhtine", "Georges Canguilhem", "Sébastien Ladré"],
            conceptsCles: ["Instruction au sosie", "Réel de l'activité", "3 tamis de l'autoconfrontation", "Co-analyse", "Trace écrite médiatrice"],
          },
          {
            titre: "Vigilance Épistémologique sur les Sources (Marie-Ève, Charlotte & Dr. Lutumba)",
            contenu:
              "Face aux critiques recensées dans l'article de Nicole Boubée (lourdeur selon Françoise Darses, éthique et impossibilité d'anonymat selon Pierre Falzon, coût film+entretien selon Guérin, rejet behavioriste d'Anderson & Toulmin, Think Aloud vs Think After chez Ericsson & Simon, ethnométhodologie de Blanchet & Gotman), Marie-Ève rappelle l'exigence de vérifier l'obédience de chaque auteur (Boubée étant MCF en Sciences de l'Info-Com à Toulouse 2 / LERAS). Le Dr. Lutumba valide : remettre chaque critique dans son paradigme (quantitatif/expérimental vs clinique qualitatif) et rappeler que filmer constitue bien une observation directe (non participante).",
            auteurs: ["Nicole Boubée", "Françoise Darses", "Pierre Falzon", "Ericsson & Simon", "Blanchet & Gotman"],
            conceptsCles: ["Obédience disciplinaire des sources", "Think Aloud vs Think After", "Qualitatif clinique vs quantitatif expérimental"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Tableau Comparatif des 6 Méthodes de Recueil de Données en Clinique du Travail",
        description: "Comparaison synthétique pour orienter la méthodologie d'intervention en AD, PST116/PST124 et Mémoire",
        colonnes: ["Méthode", "Ce qu'elle saisit", "Conditions & forces", "Vigilance & Règle Cnam (Lutumba)"],
        lignes: [
          {
            axe: "Analyse documentaire RH (RSU, indicateurs)",
            valeurs: [
              "Absentéisme, turnover, AT, registres, contexte macro",
              "Cadre les zones d'alerte quantitatives en 5 étapes",
              "Problématiser la demande AVANT de réclamer les docs ; corrélation ≠ causalité ; interroger les chiffres avec les acteurs.",
            ],
          },
          {
            axe: "Observation directe (libre ou outillée)",
            valeurs: [
              "Gestes situés, rythmes, interruptions, milieu réel",
              "Évite le discours général ; débuter par une note d'étonnements",
              "Rejeter « comportement » (parler d'activité/attitude) ; assumer d'être un « intrus » ; trianguler (Cahour).",
            ],
          },
          {
            axe: "Entretien semi-directif",
            valeurs: [
              "Vécu subjectif, souffrances tues en groupe, parcours",
              "Guide thématique pré-testé, cadre individuel confidentiel",
              "Critères de sélection sur volontariat (pas de « recrutement ») et sans ligne hiérarchique (N+1).",
            ],
          },
          {
            axe: "Entretien d'explicitation (Vermersch)",
            valeurs: [
              "Action singulière vécue : prises d'info, gestes, buts",
              "3 buts : s'informer, s'auto-informer, former (comment vs pourquoi)",
              "Maîtriser le CONCEPT de subjectivité d'autrui (ne jamais contrôler l'autre) ; « un détail n'est jamais un détail ».",
            ],
          },
          {
            axe: "Entretien collectif / Atelier (Duchesne & Haegel)",
            valeurs: [
              "Controverses de métier, règles collectives, pistes d'action",
              "Espace dialogique structuré au service d'un COPIL",
              "Contrat de communication sécure + sas de ~15 min face aux revendications puis retour aux conflits de critères de qualité.",
            ],
          },
          {
            axe: "Instruction au sosie & Autoconfrontation (Clot)",
            valeurs: [
              "Réel de l'activité (empêché, arbitré) et développement du genre",
              "3 tamis (simple → croisée en co-analyse → collectif) + trace écrite",
              "Choix souverain de la séquence par les travailleurs ; filmer = observation directe ; situer l'obédience de toute critique externe (Boubée).",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Réclamer toutes les données RH avant l'analyse de la demande",
        erreurCourante:
          "Demander d'emblée au commanditaire le RSU, les bilans d'absentéisme et tous les indicateurs RH pour « poser un pré-diagnostic chiffré ».",
        rectificationAttendue:
          "En posture Cnam, on problématise d'abord la demande avec le commanditaire (quel service, quelle population, quelle temporalité), puis on réclame les seuls documents pertinents pour aller ensuite interroger ces chiffres sur le terrain.",
        contexte: "PST123 Cours 7 — RSU & Indicateurs RH (Christine, Fabienne & Dr. Lutumba)",
      },
      {
        titre: "Lexique expérimental (« comportement », « neutre », « recrutement »)",
        erreurCourante:
          "Écrire dans une copie ou une AD que le psychologue du travail « recrute des sujets », « observe leurs comportements de manière neutre » et « élimine les biais ».",
        rectificationAttendue:
          "Utiliser le lexique clinique du Cnam : critères de sélection sur base du volontariat (sans ligne hiérarchique), analyse de l'attitude/action/activité/développement, et assumer d'être un « intrus » dont la présence génère un dialogue intérieur exploité cliniquement.",
        contexte: "PST123 Cours 7 — Observation & Posture clinique (Dr. Lutumba)",
      },
      {
        titre: "Contresens sur la « maîtrise de la subjectivité d'autrui » (Vermersch)",
        erreurCourante:
          "Comprendre la formule de Vermersch comme la capacité du psychologue à maîtriser ou diriger la subjectivité de la personne entretenue.",
        rectificationAttendue:
          "On ne contrôle jamais la subjectivité d'autrui : il s'agit de maîtriser le CONCEPT de subjectivité d'autrui afin de pratiquer une écoute supra-active respectueuse de son altérité et de son vécu sensitif (le « comment » plutôt que le « pourquoi »).",
        contexte: "PST123 Cours 7 — Entretien d'explicitation (Julie, Othello & Dr. Lutumba)",
      },
      {
        titre: "Importer des critiques anti-autoconfrontation hors contexte disciplinaire",
        erreurCourante:
          "Conclure à l'invalidité scientifique de l'autoconfrontation à partir d'un article de psychologie cognitive (Think Aloud vs Think After) ou de SIC sans le contextualiser.",
        rectificationAttendue:
          "Toujours identifier l'obédience théorique de l'auteur (ex. Nicole Boubée en SIC, Ericsson & Simon en cognition expérimentale) : l'autoconfrontation vise la co-analyse qualitative et la transformation de l'activité, et filmer relève pleinement d'une observation directe.",
        contexte: "PST123 Cours 7 — Autoconfrontation (Lydia, Marie-Ève & Dr. Lutumba)",
      },
    ],
    transcriptionIntegraleVerbatim: `— TRANSCRIPTION SÉLECTIVE DES VERBATIMS D'OR & REPÈRES HORODATÉS (1h53m46s · 228 séquences SRT) —

[1. Analyse Documentaire & Usage Clinique des Chiffres RH]
[00:18:10] DR. LUTUMBA : « Lorsqu'il y a analyse de la demande, ne demandez pas d'entrée tous les documents. On comprend d'abord la demande, on la problématise (quel service, quelle population, quelle période), et ensuite on va chercher les documents qui ont du sens par rapport à la problématique. Ces chiffres-là doivent simplement vous donner un aperçu et vous amener à vous poser des questions : on va aller interroger les chiffres avec les acteurs sur le terrain. »

[2. Observation, « Intrus », Lexique Clinique & Primat de l'Intervention]
[00:39:15] DR. LUTUMBA : « Dans nos démarches en psychologie du travail au Cnam, on ne parle pas de comportements : ce terme renvoie au behaviorisme stimulus-réponse. On va plutôt parler d'attitude, d'action, d'activité ou de développement. »
[00:40:08] DR. LUTUMBA : « On n'est pas neutres. On sait qu'on est un "intrus", et on en fait quelque chose : notre présence entraîne chez la personne un dialogue intérieur dont elle fait quelque chose. C'est pour cela qu'on croise les méthodes — ce que Béatrice Cahour appelle trianguler les méthodes — et qu'on préfère commencer par une note d'étonnements ouverte plutôt que d'enfermer d'emblée le réel dans une grille préétablie. Comme le dit Yves Clot, l'intervention prévaut sur la recherche. »

[3. Entretiens, Subjectivité, Contrat de Communication & Conflits de Critères]
[01:12:44] DR. LUTUMBA : « Attention au terme chez Vermersch : ce n'est pas maîtriser la subjectivité de l'autre — sinon on n'est plus dans l'écoute de son vécu — c'est maîtriser le concept de subjectivité d'autrui. Pas de détail avec moi : un détail n'est jamais un détail. Et on ne parle pas de recrutement : on pose des critères de sélection sur la base du volontariat, sans la ligne hiérarchique. »
[01:16:30] DR. LUTUMBA : « En tant que psychologue du travail, on n'est pas experts du métier des autres, mais on a l'expertise de notre méthode et l'obligation déontologique de tenir un cadre sécure. Quand la tension monte en entretien collectif, je pose un contrat de communication (confidentialité, respect), je laisse un petit quart d'heure borné puis je ramène tout au travail réel : transformer le conflit de personnes en conflit de critères de qualité du travail pour nourrir le COPIL. »

[4. Instruction au Sosie, Autoconfrontation en 3 Tamis & Critique des Sources]
[01:40:16] MARIE-ÈVE & DR. LUTUMBA : « L'autrice citée est Nicole Boubée, maîtresse de conférences en sciences de l'information et de la communication (Toulouse 2 / LERAS). Merci d'avoir précisé l'importance de regarder de quelle obédience sont les auteurs : on peut entendre une critique expérimentale ou d'info-com, à condition de la remettre dans son contexte épistémologique. »
[01:44:07] DR. LUTUMBA : « Pour l'instruction au sosie — que vous vivrez en PST116 avec Sébastien Ladré — on laisse aujourd'hui la retranscription à la main de l'entretenu : la trace écrite devient à son tour un outil de médiation dialogique et réflexif. »
[01:47:26] DR. LUTUMBA : « En autoconfrontation (vécue par exemple sur le transfert d'un résident sur rail en EHPAD ou un plombier autour d'un cumulus), les participants choisissent eux-mêmes la séquence filmée. Premier tamis : l'autoconfrontation simple permet au sujet un premier filtre réflexif devant son image avec le psychologue. Deuxième tamis : l'autoconfrontation croisée face au pair installe la co-analyse observateur/observé ("Regarde, tu te mets en contrainte avec ton dos"). Troisième tamis : remise en débat dans le collectif. Et contrairement à ce que dit l'article, filmer reste bien une observation directe — mais non participante. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 7 (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba & Auditeurs Cnam",
        annee: "19 novembre 2026",
        remarque:
          "Document PDF Bento complet en 4 pages : analyse documentaire RH (RSU), observation, boussole lexicale Cnam, entretiens (Vermersch, Duchesne & Haegel), sosie, autoconfrontation en 3 tamis, tableau comparatif et verbatims horodatés.",
        url: "/docs/PST123_Cours_7_Synthese_Lutumba.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 7 (Dr. Prisca Lutumba)",
        auteur: "Dr. Prisca Lutumba & Auditeurs Cnam",
        annee: "19 novembre 2026",
        remarque:
          "Retranscription intégrale épurée des 228 séquences SRT (1h53m46s, 19 pages) structurée en 5 chapitres chronologiques.",
        url: "/docs/PST123_Cours_7_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "L'entretien d'explicitation",
        auteur: "Pierre Vermersch",
        annee: "1994 / 2019 (ESF Sciences Humaines)",
        remarque:
          "Méthode d'entretien centrée sur la verbalisation fine de l'action singulière vécue (le « comment » plutôt que le « pourquoi »), articulée à la maîtrise du concept de subjectivité d'autrui.",
      },
      {
        titre: "L'entretien collectif (Coll. L'enquête et ses méthodes)",
        auteur: "Sophie Duchesne & Florence Haegel",
        annee: "2004 / 2008 (Armand Colin)",
        remarque:
          "Référence méthodologique citée sur l'organisation, la régulation de la parole et l'analyse des espaces dialogiques collectifs.",
      },
      {
        titre: "Travail et pouvoir d'agir / Clinique de l'activité (Sosie & Autoconfrontation)",
        auteur: "Yves Clot",
        annee: "2008 (PUF)",
        remarque:
          "Cadre théorique de l'instruction au sosie, de l'autoconfrontation simple/croisée et du principe directeur : « l'intervention prévaut sur la recherche ».",
      },
      {
        titre: "Triangulation des méthodes et explicitation confrontante",
        auteur: "Béatrice Cahour",
        annee: "Travaux en psychologie ergonomique et clinique",
        remarque:
          "Mobilisée par le Dr. Lutumba sur le croisement méthodologique (triangulation) et le prolongement dialogique de l'entretien d'explicitation de Vermersch.",
      },
      {
        titre: "L'autoconfrontation croisée comme méthode de recueil de données en recherche d'information",
        auteur: "Nicole Boubée",
        annee: "Travaux SIC (Toulouse 2 / LERAS)",
        remarque:
          "Article analysé en classe inversée ; support d'un exercice de vigilance critique sur l'obédience disciplinaire des critiques méthodologiques (Darses, Falzon, Guérin, Ericsson & Simon, Blanchet & Gotman).",
      },
    ],
  },
  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 8 : PARADOXES DE L'IDENTITÉ & BOÎTE À OUTILS DE CLAUDE DUBAR
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s8",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 8,
    titre: "Séance 8 — Paradoxes de l'Identité & Architecture Conceptuelle de Claude Dubar (Vade-mecum)",
    sousTitre: "Reprise AD (Élise Marrou), 3 étages de la fusée Dubar, Piaget/Simondon/Vergnaud, Durkheim/Rousseau/Arendt, Weber, Glissant, Identités mémorielles, Bourdieu & Habermas",
    enseignant: "M. Éric LUCY (Enseignant PST123 & PST108, Cnam Nouvelle-Aquitaine)",
    dateSeance: "28 novembre 2026",
    format: "presentiel",
    dureeEnregistrement: "2 h 55 min (Regroupement présentiel — Salle 5 Michel Valton · 327 § parlés)",
    resumeExecutif: [
      "Pas de théorie générale unique de l'identité, mais une boîte à outils pluridisciplinaire : M. Éric Lucy suit pas à pas l'ordre logique de La socialisation de Claude Dubar (condensé dans le Vade-mecum) en partant des constantes dégagées lors de la reprise de l'Activité Distante (émission philosophique avec Élise Marrou et contributions forum de Christine, Céline, Maria, Sarah et Mansour).",
      "Constantes & paradoxes de l'identité : un effort permanent (« souci de soi » de Foucault, gnôthi seauton), un « équilibre dans le déséquilibre » comme la marche (Héraclite vs Parménide, potentiel de repos ≠ ataraxie = la mort), une frontière moi/non-moi (Winnicott, vrai/faux self, stade du miroir de Lacan), une identité quantifiable instituée par l'État (« les cartes de Josette », ETP, processus d'État chez Bourdieu), une trajectoire mémorielle sans tabula rasa (Dark City, I'm Your Man, Alzheimer) et le risque d'enfermement dans la contre-identité communautaire.",
      "Les 3 étages de la « fusée Dubar » : 1) Dualité identité pour autrui / identité pour soi ; 2) Actes d'attribution (identité sociale virtuelle : ce que permet un diplôme) vs actes d'appartenance ; 3) Transaction objective (externe) vs transaction subjective (identités héritées vs visées : continuité-reproduction vs rupture-production).",
      "Pilier 1 — Jean Piaget, Technique (Simondon) & Geste (Vergnaud) : contre une lecture purement soumise aux institutions (Durkheim), Dubar mobilise l'assimilation, l'accommodation, l'équilibration majorante et les stades cognitifs (jusqu'à la remédiation cognitive des identités via la symbolisation/Fort-Da). Gilbert Simondon (et Anne Sauvagnargues) montre que l'objet technique et l'IA reconfigurent nos « allures de vie », tandis que Gérard Vergnaud (cas de la pompe à eau) et la balayeuse de l'Opéra (Les Pieds sur terre) prouvent la limite du prescrit face au geste proprioceptif.",
      "Piliers 2 & 3 — Durkheim, Rousseau (Céline Spector), Croyance/Illusio & Culture/Éducation : entre loi et esprit de la loi (Montesquieu), l'indicible de ce qui fait « peuple » ou groupe (Spector sur Du contrat social) conduit Durkheim à la croyance (« accepter sans avoir à démontrer »), directement reliée à l'illusio de Bourdieu (accepter d'entrer dans le jeu). L'éducation (Durkheim à Bordeaux, école-sas et autorité augere d'Hannah Arendt) et la formation hors-travail (Richard Wittorski) organisent ces transactions.",
      "Autorité (Max Weber), Créolisation (Édouard Glissant) & Identités mémorielles : les 3 types purs de domination légitime (bureaucratique, traditionnelle, charismatique — idéaux-types toujours mixtes) éclairent les modèles de Sainsaulieu/Dubar (le Retrait attend l'administratif ; le Négociateur investit traditionnel et charismatique) et les figures d'expert. Glissant pose l'hybridité structurelle de toute identité, tandis que les rites mémoriaux (Soldat inconnu, mémoire d'un drame en entreprise) font tenir intelligible et sensible, verbalisent le trauma (Freud) et réinstituent le protocole de pouvoir.",
      "Piliers 4 & 5 — Bourdieu & Habermas/Honneth + Consigne Webconf : socialisation comme lutte de distinction dans un champ (dispositions, capital, habitus, hexis corporelle) et identité comme narration raisonnable (agir communicationnel d'Habermas : stratégie, normes, présentation de soi, finalité) tendue vers des espaces de reconnaissance (Honneth). Travail à préparer pour la webconférence d'1h00 : écouter l'épisode de 27 min de Les Pieds sur terre (cadre avant/après Covid) et déposer son analyse Dubar sur le forum.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre Option A (Dissertation) et Option B (Étude de cas)",
      optionsAuChoix: [
        "Option A (Dissertation) : Mobiliser l'architecture pluridisciplinaire de Claude Dubar (Vade-mecum) pour problématiser une tension identitaire au travail (singulier/commun, héritage/rupture, croyance/illusio, autorité wébérienne, technique/geste).",
        "Option B (Étude de cas clinique) : Analyser un récit de déconstruction/reconstruction identitaire (sur le modèle de l'exercice Les Pieds sur terre — cadre avant/après Covid) en articulant les 3 étages de la fusée Dubar, Piaget (assimilation/accommodation), Weber, Sainsaulieu, Bourdieu et Habermas.",
      ],
      recommandationsNotation:
        "M. Éric Lucy attend l'usage souple et rigoureux d'une boîte à outils conceptuelle (et jamais d'un plaquage rigide ou d'une « théorie générale unique »). Seront sanctionnés : la confusion entre crise-rupture et pathologie, le mythe de la tabula rasa, la confusion entre faux self adaptatif et hypocrisie, ou l'oubli du caractère mixte des idéaux-types de Weber et de la dimension corporelle/technique du métier (Vergnaud, Simondon).",
    },
    consignesOralesProf: [
      {
        titre: "Écoute & Analyse Dubar — Les Pieds sur terre : « L'entreprise du monde d'après : la révolte des cadres »",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Écouter l'épisode de 27 minutes de France Culture (Les Pieds sur terre) — « L'entreprise du monde d'après : la révolte des cadres » (témoignage de Marc, auditeur financier dans un grand cabinet post-confinement). Protocole en 4 étapes du support du 28/11 : 1) Classer les données biographiques de Marc en actes d'appartenance puis d'attribution ; 2) Évaluer sa trajectoire selon continuité/reproduction vs rupture/production ; 3) Formuler des hypothèses sur les modèles identitaires (retrait, fusionnel, etc.) d'après ses investissements, valeurs et savoirs ; 4) Développer une analyse des enjeux de reconnaissance avec Axel Honneth (invisibilités figuratives et effectives). Poster ses réponses sur le forum Moodle.",
        echeance: "Avant la prochaine webconférence d'1h00 (1er décembre 2026)",
        modaliteRendu: "Post sur le forum Moodle afin de démarrer directement les échanges collectifs sans consommer les 27 minutes d'écoute en séance.",
        recommandationsProf:
          "L'exercice sera mis en regard d'un test comparatif réalisé par une collègue du groupe A ayant soumis le Vade-mecum de Dubar et l'épisode à l'IA Claude : l'objectif est d'exercer votre propre jugement critique de clinicien.",
      },
      {
        titre: "Support officiel du 28/11/2026, AD du 19/11 & Préface 5e éd. de Claude Dubar",
        typeTravail: "lecture",
        consigneExacte:
          "S'appuyer sur le polycopié officiel de M. Lucy (Support du cours du 28 novembre 2026) et les références clés ciblées : Gilbert Simondon (1958) ; Gérard Vergnaud (Enfance 2011/1, « La pensée est un geste ») ; Colette Chiland (2004, Piaget) ; Bernard Douet (Journal des psychologues 2014/7, remédiation cognitive) ; Céline Spector (Études philosophiques 2018/4, Durkheim lecteur de Rousseau) ; Philippe Steiner (2012) & Giovanni Paoletti (2012) ; Max Weber (trad. É. Kauffmann, Sociologie 2014/3) ; Alain Ménil (Rue Descartes 2009/4, créolisation) ; Philippe Mesnard (Rue Descartes 2009/4, identités mémorielles) ; Paul-Laurent Assoun (2009, identification) ; Charles Gardou (2016, handicap) ; Préface 5e éd. de La socialisation (Dubar) et support AD 19/11 (Sainsaulieu 1999 : acteur de masse → stratège → ailleurs).",
        echeance: "Continu jusqu'à l'examen de février 2027",
        modaliteRendu: "Appropriation personnelle pour étayer la copie d'examen (Option A ou B).",
        recommandationsProf:
          "Le texte de Max Weber fait une quinzaine de pages mais « c'est comme l'équation d'Einstein » : un incontournable absolu pour décoder le rapport à l'autorité au travail.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Reprise de l'AD (Élise Marrou) : Constantes & Paradoxes Fondateurs de l'Identité",
        points: [
          {
            titre: "Travail identitaire, Souci de soi (Foucault), Limites (Winnicott) & Stigmate (Goffman)",
            contenu:
              "Revenant sur les contributions forum (Christine, Céline, Maria), M. Lucy dégage les constantes de l'identité : un effort permanent de remise en cause que Michel Foucault éclaire par le gnôthi seauton (« connais-toi toi-même ») et le souci de soi antique (préalable à la reconnaissance d'autrui, jamais simple hédonisme) ; l'impossibilité d'une identité pour soi sans identité pour autrui (2e étage de la fusée Dubar, où la crise est une rupture-suture non pathologique) ; la construction des frontières moi/non-moi (Winnicott, corps social vs psychose) ; et la négociation du stigmate (Erving Goffman, retournement du stigmate, refus du raccourci essentialiste et des stéréotypes, tandis que rejeter tout regard d'autrui conduit au délire ou au dandysme d'Oscar Wilde). Comme la marche (Héraclite vs Parménide) ou le potentiel de repos nerveux (homéostasie ≠ ataraxie = la mort), l'identité est un équilibre instable fragilisé par les réorganisations incessantes.",
            auteurs: ["Élise Marrou", "Michel Foucault", "Donald Winnicott", "Erving Goffman", "Héraclite & Parménide"],
            conceptsCles: ["Souci de soi (gnôthi seauton)", "Rupture-suture", "Stigmate & essentialisation", "Équilibre dans le déséquilibre (homéostasie ≠ ataraxie)"],
          },
          {
            titre: "Conscience de soi, Droit, « Cartes de Josette », État (Bourdieu) & Dialectique Maître-Esclave",
            contenu:
              "Avec les contributions de Sarah et Mansour, M. Lucy relie conscience de soi proprioceptive (test de la tache dans le miroir) et catégories juridiques légitimes : le statut de « personne » est historique (rivières jugées au Moyen Âge, inscription récente des enfants mort-nés à l'état civil). L'identité quantifiable (« les cartes de Josette » : permis, carte vitale, ou les ETP en ressources humaines — « on numérote des cas, on nomme des personnes ») relève du processus d'État (Pierre Bourdieu) qui nous institue tout en offrant une anonymisation protectrice de la vie privée. Enfin, de la dialectique du maître et de l'esclave (Hegel) à La Leçon d'Ionesco et au Ménon de Platon, toute contrainte prescrite échoue sans autocontrainte ni engagement de l'identité revendiquée.",
            auteurs: ["Pierre Bourdieu", "G.W.F. Hegel", "Eugène Ionesco", "Platon"],
            conceptsCles: ["Catégories légitimes (personne)", "Identité quantifiable (ETP / cartes de Josette)", "Processus d'État", "Contrainte → autocontrainte"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Trajectoire, Mémoire, Identification, Faux-Self & Enjeu Communautaire",
        points: [
          {
            titre: "Ipséité, 3e Étage Dubar, Identification (Assoun), Faux-Self (Winnicott) & Stade du Miroir (Lacan)",
            contenu:
              "Autour des constantes singulier/commun (ipséité, unicité, idiosyncrasie) et changement/immuabilité (morceau de cire de Descartes), le 3e étage de la fusée Dubar articule identités héritées et identités visées selon deux dynamiques : continuité-reproduction ou rupture-production. En psychanalyse, on parle d'identification (Paul-Laurent Assoun 2009 : idéal du moi, ambivalence, incorporation œdipienne) plutôt que d'identité ; Milan Kundera (L'Identité) et Michel Foucault (Herculine Barbin, parrêsia) explorent la fragilité des masques. Donald Winnicott montre que le faux self adaptatif (savoir « mentir » socialement) est un réservoir protecteur du vrai self — clé de lecture du modèle du Retrait (Sainsaulieu) — tandis que Jacques Lacan (stade du miroir) rappelle le rôle instituant du tiers qui nomme l'image (« c'est toi »).",
            auteurs: ["Claude Dubar", "René Descartes", "Paul-Laurent Assoun (2009)", "Milan Kundera", "Michel Foucault", "Donald Winnicott", "Jacques Lacan"],
            conceptsCles: ["Continuité-reproduction vs rupture-production", "Ipséité / unicité / idiosyncrasie", "Vrai self / faux self", "Stade du miroir & rôle du tiers"],
          },
          {
            titre: "Fonction Vitale de la Mémoire & Ambiguïté de la Revendication Communautaire",
            contenu:
              "La trajectoire ne tient que par la mémoire : les films Dark City et I'm Your Man (la chercheuse amoureuse du robot porteur de ses souvenirs d'enfance), le cas clinique de la mère atteinte d'Alzheimer (sa fille contrainte de « jouer la mère » pour ne pas la heurter) et la clinique des addictions et traumas prouvent qu'il n'y a pas de tabula rasa (« je tourne la page, c'est un mythe »). Parallèlement, la réduction des grands groupes (Durkheim) et l'instabilité moderne renforcent l'enjeu communautaire comme rempart de narration et rapport de force dominant/dominé — mais avec le piège d'une contre-identité enfermante dont le sujet peine à sortir (femmes victimes de violences conjugales, handicap).",
            auteurs: ["Émile Durkheim"],
            conceptsCles: ["Fonction structurante de la mémoire", "Mythe de la tabula rasa", "Enjeu communautaire", "Contre-identité enfermante"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Pilier 1 de Dubar : Jean Piaget, Technique (Simondon) & Geste Incorporé (Vergnaud)",
        points: [
          {
            titre: "Piaget chez Dubar : Assimilation, Accommodation, Équilibration Majorante & Remédiation Cognitive",
            contenu:
              "Pour dépasser le seul primat de la soumission aux institutions chez Durkheim (socialisation primaire/secondaire, solidarités mécanique/organique, typologie du suicide), Claude Dubar ouvre son ouvrage par Jean Piaget car le sujet vivant construit activement son identité par assimilation (des attributions du milieu) et accommodation (production de neuf), jusqu'à l'équilibration majorante (gain créatif comparable à l'espace potentiel de Winnicott). Les transactions mobilisent les fonctions cognitives et les stades piagétiens (sensori-moteur → préopératoire → opératoire → hypothético-déductif permettant la narration spéculative), avec régressions possibles au sensori-moteur en cas de fatigue, dépression, outil nouveau ou discipline rigide (exemple du CRS). Les 3 temps de Piaget (1. symbolisation freudienne du Fort-Da ; 2. stades cognitifs ; 3. assimilation/accommodation) fondent la remédiation cognitive des identités.",
            auteurs: ["Claude Dubar", "Jean Piaget", "Sigmund Freud", "Donald Winnicott", "Renaud Sainsaulieu"],
            conceptsCles: ["Assimilation & accommodation", "Équilibration majorante", "Stades cognitifs & régression sensori-motrice", "Symbolisation (Fort-Da) & remédiation cognitive"],
          },
          {
            titre: "Objet Technique (Simondon), Intelligence de la Main (Vergnaud) & Style Singulier",
            contenu:
              "Prolongeant le geste et la proprioception, Gilbert Simondon (Du mode d'existence des objets techniques, 1958, commenté par Anne Sauvagnargues) montre que la technique (outil, imprimerie, machine, IA et intelligence distribuée) ne s'ajoute pas à un humain préexistant : elle transforme de l'intérieur nos « allures de vie » (Canguilhem) et notre identité au travail. Le cas du technicien de pompes à eau hospitalisé (Gérard Vergnaud) prouve qu'on ne peut tout transmettre par écrit tant le métier engage l'intelligence corporelle de la main (limite absolue de l'interchangeabilité). L'épisode de Les Pieds sur terre sur la balayeuse devant l'Opéra de Paris (« comme une princesse ») face aux QCM d'embauche confirme qu'il subsiste toujours du style singulier dans le prescrit.",
            auteurs: ["Gilbert Simondon", "Anne Sauvagnargues", "Gérard Vergnaud", "Georges Canguilhem"],
            conceptsCles: ["Mode d'existence des objets techniques", "Intelligence distribuée & IA", "Geste proprioceptif (intelligence de la main)", "Limite du prescrit & style singulier"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Piliers 2 à 5 : Durkheim/Rousseau, Éducation (Arendt/Wittorski), Weber, Glissant, Bourdieu & Habermas",
        points: [
          {
            titre: "Durkheim, Montesquieu, Céline Spector (Rousseau), Croyance / Illusio & Éducation (Arendt, Wittorski)",
            contenu:
              "De sa thèse sur La division du travail social à sa thèse latine sur Montesquieu (loi prescrite vs esprit de la loi), Durkheim interroge ce qui fait contrainte. La lecture de Rousseau (Du contrat social, ch. V) par Céline Spector met en lumière l'indicible de ce qui fait « peuple » ou groupe, conduisant Durkheim à étudier la religion et la croyance : croire, c'est accepter une attribution ou une institution sans être obligé de la démontrer — mécanisme exact de l'illusio de Pierre Bourdieu (ludo : consentir à entrer dans le jeu identitaire). Côté anthropologie et culture, l'éducation vise chez Durkheim (Éducation et sociologie, Bordeaux) à transmettre les valeurs de l'ancienne génération sans écraser les singularités ; Hannah Arendt (La Crise de la culture) fait de l'école un sas protégé et définit l'autorité (augere) ni comme force ni comme persuasion argumentée ; Richard Wittorski rappelle que la formation des identités se joue aussi à la machine à café et dans les sociabilités hors-travail.",
            auteurs: ["Émile Durkheim", "Céline Spector", "Jean-Jacques Rousseau", "Montesquieu", "Hannah Arendt", "Richard Wittorski"],
            conceptsCles: ["Croyance (accepter sans démontrer)", "Illusio (entrer dans le jeu)", "École-sas & autorité (augere)", "Formation formelle et hors-travail"],
          },
          {
            titre: "Domination (Weber), Créolisation (Glissant), Identités Mémorielles, Bourdieu & Habermas/Honneth",
            contenu:
              "Max Weber distingue 3 idéaux-types purs de domination légitime — bureaucratique/administrative (règles du jeu, Wittgenstein), traditionnelle et charismatique (attribuée par croyance, symétrique du bouc émissaire) — toujours mixtes au travail. Le rapport à l'autorité révèle l'identité professionnelle (le Retrait n'attend que l'administratif ; le Négociateur investit le traditionnel et le charismatique ; l'expert manuel incarne le traditionnel, le « capitaine dans la tempête » le charismatique ; l'ubérisation soumet au client et à la performance). Avec Édouard Glissant, toute culture et toute identité est créolisée/hybride. Les rites mémoriaux (Soldat inconnu, mémoire d'un suicide ou de pompiers morts en entreprise) articulent intelligible et sensible, verbalisent le trauma (Freud), clivent victimes/bourreaux et réinstituent l'ordre protocolaire d'État (Bourdieu). Enfin, Bourdieu (champs, capital, habitus, hexis corporelle) et Habermas/Honneth (agir communicationnel, normes langagières, présentation de soi, finalité, espaces de reconnaissance) bouclent l'édifice de Dubar.",
            auteurs: ["Max Weber", "Ludwig Wittgenstein", "Édouard Glissant", "Pierre Bourdieu", "Jürgen Habermas", "Axel Honneth"],
            conceptsCles: ["3 types purs de domination légitime", "Créolisation / hybridité identitaire", "Identités mémorielles (intelligible vs sensible)", "Champs, habitus & hexis corporelle", "Agir communicationnel & reconnaissance"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Les 3 Étages de la « Fusée » de Claude Dubar (Vade-mecum)",
        description: "Modèle structural d'analyse des transactions identitaires au travail présenté et appliqué par M. Éric Lucy",
        colonnes: ["Étage", "Axe Relationnel (Synchronique · Pour autrui)", "Axe Biographique (Diachronique · Pour soi)"],
        lignes: [
          {
            axe: "1er étage (Dualité)",
            valeurs: [
              "Identité pour autrui : catégories légitimes, statuts, fiche de poste, jugement des pairs et de l'institution",
              "Identité pour soi : narration subjective, valeurs revendiquées, perception intime de son parcours",
            ],
          },
          {
            axe: "2e étage (Actes)",
            valeurs: [
              "Actes d'attribution : assignation institutionnelle et identité sociale virtuelle (ce qu'un diplôme permet virtuellement)",
              "Actes d'appartenance : revendication active d'un groupe, d'un métier ou d'une trajectoire choisie",
            ],
          },
          {
            axe: "3e étage (Transactions)",
            valeurs: [
              "Transaction objective (externe) : négociation entre identités attribuées et revendiquées dans les rapports de force",
              "Transaction subjective (interne) : arbitrage entre identités héritées et visées (continuité-reproduction vs rupture-production)",
            ],
          },
        ],
      },
      {
        titre: "Les 5 Piliers de la Boîte à Outils de Claude Dubar (Synthèse PST123 C8)",
        description: "Tableau opératoire reliant chaque discipline mobilisée par Dubar et M. Lucy à son usage clinique sur une étude de cas",
        colonnes: ["Pilier", "Auteurs clés", "Concepts pivots", "Usage clinique en étude de cas"],
        lignes: [
          {
            axe: "1. Psychologie cognitive & technique",
            valeurs: [
              "Piaget, Freud, Winnicott, Simondon, Vergnaud",
              "Assimilation, accommodation, équilibration majorante, Fort-Da, objet technique, geste proprioceptif",
              "Lire une adaptation/reconversion ou une régression sensori-motrice ; pratiquer la remédiation cognitive des identités ; ne jamais réduire le métier à la fiche de poste.",
            ],
          },
          {
            axe: "2. Sociologie des institutions",
            valeurs: [
              "Durkheim, Montesquieu, Rousseau (C. Spector)",
              "Contraintes institutionnelles, solidarités, contrat social, croyance (accepter sans démontrer)",
              "Repérer l'effritement de la croyance organisationnelle (perte d'illusio) et l'écart entre la lettre de la règle et son esprit.",
            ],
          },
          {
            axe: "3. Anthropologie, culture & autorité",
            valeurs: [
              "Weber, Arendt, Wittorski, Glissant, Goffman",
              "3 dominations légitimes (idéaux-types), école-sas, formation hors-travail, créolisation, identités mémorielles",
              "Diagnostiquer l'identité professionnelle par le type d'autorité acceptée (retrait vs négociateur), les rites mémoriaux et l'hybridité biographique.",
            ],
          },
          {
            axe: "4. Sociologie des champs",
            valeurs: [
              "Pierre Bourdieu, Renaud Sainsaulieu",
              "Processus d'État, champ, dispositions, capital, habitus, hexis corporelle, illusio",
              "Situer les transactions dans les rapports dominant/dominé et identifier quelles dispositions font capital dans l'entreprise.",
            ],
          },
          {
            axe: "5. Philosophie du langage & reconnaissance",
            valeurs: [
              "Jürgen Habermas, Axel Honneth, Michel Foucault",
              "Agir communicationnel, normes langagières, présentation de soi, finalité, espaces de reconnaissance, souci de soi",
              "Analyser le discours identitaire (narration pour soi / pour autrui) comme une quête raisonnable de reconnaissance sociale située.",
            ],
          },
        ],
      },
      {
        titre: "Matrice Complète du Vade-mecum de Dubar : Les 5 Modèles Identitaires × Indicateurs (Support officiel M. Lucy)",
        description: "Tableau extrait du Vade-mecum officiel remis en cours (Catégories d'analyse de l'identité — Dubar) + 4 styles identitaires (bloquée, menacée, incertaine, constituée)",
        colonnes: ["Modèle identitaire", "Accès au pouvoir / fonctions", "Normes relationnelles", "Valeurs & Figure d'autorité"],
        lignes: [
          {
            axe: "1. Retrait (individualiste)",
            valeurs: [
              "Hors-travail (investissement dans la vie privée / non-travail)",
              "Individualisme, respect strict des consignes, évitement des responsabilités",
              "Économiques (salaire, stabilité) · Autorité : personne du chef / administrative (Weber)",
            ],
          },
          {
            axe: "2. Fusionnel (unanimisme)",
            valeurs: [
              "Non-accès au pouvoir dans aucun des champs",
              "Unanimisme, solidarité d'entraide, conformisme fort au collectif",
              "Statutaires (groupe) · Autorité : la règle",
            ],
          },
          {
            axe: "3. Négociateur",
            valeurs: [
              "Investissement fort dans le travail",
              "Solidarité et rivalité démocratique, recherche de compromis",
              "Créativité · Autorité : l'expertise (traditionnelle & charismatique)",
            ],
          },
          {
            axe: "4. Affinitaire",
            valeurs: [
              "Investissement ciblé dans le travail (réseau / mobilité)",
              "Séparatisme, alliances stratégiques choisies, adaptabilité",
              "Les personnes (collègues et réseau électif)",
            ],
          },
          {
            axe: "5. Promotionnel",
            valeurs: [
              "Investissement fort dans le travail (carrière / ascension)",
              "Intégration et soumission, proactivité et visibilité",
              "Mixte (accomplissement, ascension) · Autorité : la règle + personne du manager",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Chercher une « théorie générale » figée ou croire à une tabula rasa",
        erreurCourante:
          "Présenter l'identité comme un trait de personnalité stable ou affirmer qu'un salarié en reconversion « repart de zéro » en tournant la page de son passé.",
        rectificationAttendue:
          "Il n'existe pas de théorie générale de l'identité mais une boîte à outils pluridisciplinaire (Dubar). L'identité est un équilibre instable dans le déséquilibre, qui ne tient que par la trajectoire et la mémoire (héritages + visées : pas de tabula rasa).",
        contexte: "PST123 Cours 8 — Constantes identitaires & Mémoire (M. Lucy)",
      },
      {
        titre: "Pathologiser la « crise » chez Dubar ou moraliser le « faux self » chez Winnicott",
        erreurCourante:
          "Définir la crise identitaire comme une maladie psychiatrique ou réduire le faux self de Winnicott à de l'hypocrisie condamnable.",
        rectificationAttendue:
          "Chez Dubar, la crise est une rupture-suture normale inhérente aux transactions ; chez Winnicott, disposer d'un faux self (réservoir de masques sociaux, savoir « mentir » socialement) est un signe de santé psychique protégeant le vrai self (cf. modèle du Retrait).",
        contexte: "PST123 Cours 8 — Reprise AD, Winnicott & Dubar (M. Lucy)",
      },
      {
        titre: "Isoler les 3 types de domination de Weber comme des catégories pures réelles",
        erreurCourante:
          "Classer un manager comme « purement bureaucratique » ou « purement charismatique » en oubliant le statut d'idéal-type.",
        rectificationAttendue:
          "Les 3 types purs de domination légitime de Max Weber (bureaucratique, traditionnel, charismatique) sont des idéaux-types théoriques toujours combinés au travail ; c'est le dosage attendu par le salarié (ex. Retrait vs Négociateur) qui éclaire son identité professionnelle.",
        contexte: "PST123 Cours 8 — Max Weber & Sainsaulieu/Dubar (M. Lucy)",
      },
      {
        titre: "Croire que le travail prescrit épuise le métier et rend les travailleurs interchangeables",
        erreurCourante:
          "Supposer qu'une fiche de poste détaillée ou une passation orale suffit à transférer intégralement une compétence technique.",
        rectificationAttendue:
          "Comme le prouvent Gérard Vergnaud (cas du réparateur de pompe à eau) et Gilbert Simondon (intégration de l'objet technique), l'identité professionnelle comporte toujours une part corporelle proprioceptive (« intelligence de la main ») et un style singulier irréductibles au prescrit.",
        contexte: "PST123 Cours 8 — Simondon, Vergnaud & Balayeuse de l'Opéra (M. Lucy)",
      },
    ],
    transcriptionIntegraleVerbatim: `— TRANSCRIPTION SÉLECTIVE DES VERBATIMS D'OR & REPÈRES HORODATÉS (2h55 · 327 § parlés) —

[1. Effort Identitaire, Déséquilibre Dynamique & Quantification RH]
[00:26:24] M. ÉRIC LUCY : « Mais c'est constamment du déséquilibre ce machin ! C'est comme la marche, c'est un équilibre dans le déséquilibre. Le système nerveux revient toujours à un potentiel de repos — mais le potentiel de repos, ce n'est pas l'ataraxie : l'ataraxie, c'est la mort ! »
[00:39:05] M. ÉRIC LUCY : « On dit toujours qu'on numérote des cas, on nomme des personnes. Dans les organisations au travail, en ressources humaines, on passe son temps à quantifier : j'en ai 2 ETP, j'en ai 15… Certes, Josette a un permis de conduire et une carte vitale, mais on ne peut jamais réduire Josette à ses cartes. »

[2. Faux-Self, Mémoire & Rejet de la Tabula Rasa]
[01:06:19] M. ÉRIC LUCY : « En psychiatrie, un enfant ou un ado qui ne sait pas mentir, c'est un signe de mauvaise santé ! Chez Winnicott, le faux self est un réservoir de masques sociaux indispensables pour protéger des espaces de vrai self — c'est ce qui éclaire aussi le modèle du Retrait au travail. »
[01:18:48] M. ÉRIC LUCY : « L'identité ne tient que par la trajectoire et donc la mémoire de l'identité. Les violences, les traumatismes, si on les nie, si on n'en fait pas mémoire, on a des problèmes d'identité. Il n'y a pas de tabula rasa : "je tourne la page", c'est un mythe. »

[3. Piaget, Simondon & Vergnaud : Constructivisme, Technique & Intelligence de la Main]
[01:33:11] M. ÉRIC LUCY : « Chez Piaget, il y a cette idée que l'individu construit quelque chose — ce qu'il n'y a pas chez Durkheim. Dubar traduit ses transactions identitaires par l'assimilation, l'accommodation et l'équilibration majorante : comme du vivant qui fait quelque chose des lois du milieu et produit du neuf. »
[01:50:50] M. ÉRIC LUCY : « Gilbert Simondon nous aide à penser ça : on n'a pas une identité humaine d'un côté et des outils qu'on rajoute de l'autre. De la préhistoire à l'imprimerie, de la machine à l'IA, chaque objet technique reconfigure complètement nos allures de vie et nos identités au travail. »
[01:55:21] M. ÉRIC LUCY : « Dans l'exemple du réparateur de pompe à eau de Gérard Vergnaud, le collègue note toutes les consignes à l'hôpital, revient, et ça ne marche pas : parce qu'on ne peut pas tout mettre dans un discours ni dans une fiche de poste. Il y a du corporel, du proprioceptif, l'intelligence de la main — et donc une limite absolue à l'interchangeabilité. »

[4. Durkheim, Croyance / Illusio, Weber, Glissant & Identités Mémorielles]
[02:14:00] M. ÉRIC LUCY : « Le propre de la croyance chez Durkheim, c'est d'accepter quelque chose sans être obligé de devoir le démontrer. Bourdieu dira entrer dans l'illusio — de ludo, le jeu : il y a toujours dans la transaction identitaire le fait d'accepter d'entrer dans le jeu. »
[02:28:00] M. ÉRIC LUCY : « Les trois types purs de la domination légitime de Max Weber, c'est 15 pages, c'est comme l'équation d'Einstein ! Bureaucratique, traditionnel, charismatique : dans la vie au travail, ce sont des idéaux-types toujours mixtes. Ce qu'un salarié raconte du chef à qui il accepte de se soumettre dit directement quelque chose de son identité professionnelle. »
[02:40:09] M. ÉRIC LUCY : « Dans la lignée d'Édouard Glissant, il n'y a pas de culture ni d'identité pure ou fermée : toute identité est toujours créolisée, toujours hybride. Et les identités mémorielles (comme la tombe du Soldat inconnu ou la mémoire d'un drame en entreprise) servent à verbaliser l'ineffable du trauma pour faire tenir ensemble l'intelligible et le sensible tout en réinstituant le protocole de pouvoir. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 8 (M. Éric Lucy) [Enrichie Vade-mecum & Sources]",
        auteur: "M. Éric Lucy (Plateforme PST)",
        annee: "28 novembre 2026",
        remarque:
          "Document PDF Bento complet en 5 pages : reprise AD (Élise Marrou), 3 étages de la fusée Dubar, Piaget/Simondon/Vergnaud, Durkheim/Spector/Arendt/Wittorski, Weber, Glissant, identités mémorielles, Bourdieu, Habermas, et Page 5 dédiée au Vade-mecum intégral (5 modèles × indicateurs, 4 styles identitaires) et aux 5 sources exactes.",
        url: "/docs/PST123_Cours_8_Synthese_Lucy.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 8 (M. Éric Lucy)",
        auteur: "M. Éric Lucy",
        annee: "28 novembre 2026",
        remarque:
          "Retranscription intégrale épurée des 327 séquences parlées (2 h 55, 26 pages) structurée en 6 chapitres chronologiques.",
        url: "/docs/PST123_Cours_8_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "La socialisation & Vade-mecum « Catégories d'analyse des formes des stratégies identitaires »",
        auteur: "Claude Dubar (support M. Éric Lucy)",
        annee: "1991 / 2015 (Armand Colin)",
        remarque:
          "Vade-mecum officiel : processus relationnels/biographiques, identités virtuelles/réelles, issues de transaction (promotion interne, conversion externe, blocage interne, exclusion externe), 5 modèles × indicateurs, 4 savoirs, 4 styles identitaires (bloquée, menacée, incertaine, constituée) et algorithme de Bourdieu (Manet, Seuil 2013, p. 451).",
      },
      {
        titre: "Épistémologie et psychologie génétiques (chap. 10) & Remédiation cognitive : un complément aux pratiques en psychologie ?",
        auteur: "Colette Chiland / Bernard Douet (Paris-Descartes)",
        annee: "Ressources officielles PST123 (18 p. & 6 p.)",
        remarque:
          "Textes exacts cités par M. Lucy sur les 3 temps de la pensée de Jean Piaget et l'usage de la remédiation cognitive dans la décomposition des transactions identitaires.",
      },
      {
        titre: "Comprendre la transmission au travail",
        auteur: "Richard Wittorski",
        annee: "Ressource officielle PST123 (20 p.)",
        remarque:
          "Étude des espaces formels, informels (machine à café) et hors-travail de régulation et de transmission des identités professionnelles.",
      },
      {
        titre: "Du mode d'existence des objets techniques",
        auteur: "Gilbert Simondon (commenté par Anne Sauvagnargues)",
        annee: "1958 (Aubier)",
        remarque:
          "Texte PDF proposé sur Moodle pour penser l'intégration de la technique (outil, machine, IA) dans la constitution même de l'identité au travail.",
      },
      {
        titre: "Les trois types purs de la domination légitime (trad. Élisabeth Kauffmann)",
        auteur: "Max Weber",
        annee: "1922 / Sociologie 2014/3, vol. 5, p. 291–302",
        remarque:
          "Texte fondateur comparé à « l'équation d'Einstein » par M. Lucy : idéaux-types bureaucratique, traditionnel et charismatique croisés aux formes identitaires de Sainsaulieu/Dubar.",
      },
      {
        titre: "Séminaires sur le concept de champ, 1972–1975 (intro. Patrick Champagne) & Manet, Une révolution symbolique",
        auteur: "Pierre Bourdieu",
        annee: "ARSS 2013/5, n° 200, p. 4–37 / Seuil 2013, p. 451",
        remarque:
          "Ressource officielle sur la théorie des champs et source exacte de l'algorithme (Dispositions + Capital) × Champ = Habitus figurant dans le Vade-mecum de M. Lucy.",
      },
      {
        titre: "Rousseau : les paradoxes de l'autonomie démocratique / Durkheim lecteur du Contrat social",
        auteur: "Céline Spector",
        annee: "Travaux philosophiques (Texte Moodle)",
        remarque:
          "Analyse du passage de Rousseau (ce qui fait « peuple » / groupe) à la sociologie durkheimienne de la croyance.",
      },
      {
        titre: "Éducation et sociologie & La Crise de la culture (Qu'est-ce que l'autorité ?)",
        auteur: "Émile Durkheim / Hannah Arendt",
        annee: "1922 / 1961",
        remarque:
          "Tension entre transmission culturelle et singularité ; école-sas protégée et définition de l'autorité (augere ≠ force ni persuasion).",
      },
      {
        titre: "L'Identité (roman) & Les Pieds sur terre (France Culture)",
        auteur: "Milan Kundera / Sonia Kronlund (France Culture)",
        annee: "1997 / Émissions radio",
        remarque:
          "Illustration littéraire des masques identitaires (Kundera) et récits radiophoniques mobilisés en cours (balayeuse de l'Opéra) et en exercice webconf (cadre avant/après Covid).",
      },
    ],
  },
  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 9 : ATELIER CLINIQUE « MARC VERRET » (VADE-MECUM DUBAR, IA & KUNDERA)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s9",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 9,
    titre: "Séance 9 — Atelier Clinique « Marc Verret » (La Révolte des Cadres) : Application du Vade-mecum de Dubar, IA & Kundera",
    sousTitre: "Webconférence d'étude de cas (Les Pieds sur terre — EY), attribution vs appartenance, débat Fusionnel vs Retrait, synchronique vs diachronique, Honneth/Habermas & note Kundera",
    enseignant: "M. Éric LUCY & Auditeurs (Webconférence BigBlueButton, Cnam Nouvelle-Aquitaine)",
    dateSeance: "1er décembre 2026",
    format: "webconference",
    dureeEnregistrement: "1 h 08 min 35 s (147 séquences SRT)",
    resumeExecutif: [
      "Expérimentation pédagogique avec l'IA Claude (Lydia) & primat du cadre conceptuel : en injectant la retranscription de l'émission Les Pieds sur terre (« L'entreprise du monde d'après : la révolte des cadres », reportage de Sophie Simoneau sur Marc Verret chez Ernst & Young), le support du 28/11, le Vade-mecum et la Préface 5e éd. de Dubar, l'IA produit une analyse de 15 pages impressionnante mais qui exige vérification des guillemets (témoin vs journaliste) et discussion clinique humaine (« Tout est dans le prompt et le cadre conceptuel »).",
      "4 précautions cliniques avant toute étude de cas (Option B) : 1) L'analyse porte sur un récit (narration de soi par soi), jamais sur une « vérité » absolue ; 2) Un récit médiatisé est monté et public, et Marc parle en représentant syndical dans un après-coup stratégique (Habermas) ; 3) L'identité pour autrui n'est accessible qu'à travers son récit reconstruit (sauf les questions de la journaliste) ; 4) Primat des catégories indigènes (nominalisme, Demazière & Dubar 1997 : « usine numérique », « câlinothérapie », « insider/outsider », « modèle darwinien »).",
      "Clarification décisive sur les actes d'attribution (question de Julie) : raisonner par généalogie des catégories légitimes instituées (délégation institutionnelle chez Bourdieu) — admission à Paris-Dauphine, diplôme Bac+5, recrutement chez EY, grille salariale, label Best Place to Work — sans oublier les non-attributions (« pas de problème », 30 € de carte transport retenus), les attributions paradoxantes (mails « droit à la déconnexion » vs appel à minuit) et la puissance du non-dit (« l'attribution la plus puissante n'est jamais formulée »).",
      "Débat clinique n° 1 — Retrait ou Fusionnel ? (Fabienne, auditrice & M. Lucy) : en bouclant le reportage sur le slogan d'EY (« Building a better working world ») pour en faire son programme syndical et en choisissant de rester dans le cabinet, Marc n'est pas en Retrait (travail alimentaire désinvesti) mais maintient un attachement fusionnel converti en lutte interne — ce qui amène M. Lucy à réviser publiquement son hypothèse initiale (« la clinique n'est pas une science exacte »).",
      "Débat clinique n° 2 — Continuité ET Rupture (axe diachronique vs axe synchronique) : en diachronique, continuité-reproduction (héritage familial CSP+ et gaullisme social, maintien chez EY) ; en synchronique, rupture-production (mini burn-out, Covid, refus de la norme tacite de démission qui fait tourner le modèle économique du cabinet, et entrée de la CGT où l'identité sociale prime sur la seule identité professionnelle).",
      "Diagnostic final par les 6 indicateurs du Vade-mecum : passage du modèle promotionnel (intégration et soumission à la pyramide) au modèle négociateur (solidarité et rivalité démocratique) mâtiné de fusionnel et d'affinitaire, en convertissant son habitus de cadre Dauphine en capital syndical → style d'identité menacée (crainte du déclassement / « monde d'après » pire).",
      "Prolongements des supports du 01/12 : dénis juridique et d'estime sociale (Honneth), visibilité connectée créant des « outsiders » (Becker 1963), 4 actions d'Habermas, division du travail contrainte (Durkheim) et fiche dédiée de M. Lucy sur Milan Kundera (L'Identité, 1998 : Chantal & Jean-Marc, faux self de Winnicott et « regard-abri ») rappelant la part de l'intime et du sensible.",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (Session 1 Cnam)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures",
      format: "Épreuve sur table sans documents — Choix entre Option A (Dissertation) et Option B (Étude de cas)",
      optionsAuChoix: [
        "Option B (Étude de cas clinique — modèle direct de la séance 9) : À partir d'un récit professionnel (type Marc Verret), poser les 4 précautions cliniques, relever les catégories indigènes, classer actes d'attribution/non-attribution et actes d'appartenance, dialectiser synchronique/diachronique, diagnostiquer les modèles et le style identitaire, et prolonger avec Honneth/Habermas/Bourdieu.",
      ],
      recommandationsNotation:
        "M. Lucy valorise la nuance clinique et l'argumentation située : savoir montrer qu'un salarié peut articuler continuité diachronique et rupture synchronique, distinguer Retrait et militantisme interne fusionnel/négociateur, inclure les institutions et le non-dit dans les attributions, et ne jamais oublier le contexte d'énonciation du récit.",
    },
    consignesOralesProf: [
      {
        titre: "Poursuivre les échanges libres sur le forum autour du cas Marc Verret (pas d'AD comptabilisée)",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Lire l'analyse complète de référence (15 pages) déposée dans le support de la webconférence du 1er décembre (ainsi que la note sur Milan Kundera) et partager sur le forum Moodle ses questions, critiques ou approfondissements sur le cas Marc Verret avant la rentrée de janvier 2027.",
        echeance: "Prochaine webconférence PST123 (Janvier 2027)",
        modaliteRendu: "Contribution libre sur le forum Moodle (non comptabilisée comme AD obligatoire).",
        recommandationsProf:
          "M. Lucy reprendra le cas Marc en janvier 2027 pour approfondir plus spécifiquement les volets Axel Honneth (reconnaissance & invisibilités), Jürgen Habermas (agir communicationnel) et Pierre Bourdieu (et réfléchit à transmettre l'analyse à Marc Verret).",
      },
      {
        titre: "Lecture littéraire recommandée : Milan Kundera, L'Identité (1998) + fiche Kundera.docx",
        typeTravail: "lecture",
        consigneExacte:
          "Lire la note de M. Lucy (Kundera.docx, appuyée sur François Ricard, NRF n° 540, 1998, p. 220) et le court roman L'Identité (Folio Gallimard) pour saisir comment les transactions entre identité pour soi, identité pour autrui, faux self (Winnicott) et « regard-abri » opèrent aussi dans la sphère intime et corporelle.",
        echeance: "Continu jusqu'à l'examen de février 2027",
        modaliteRendu: "Appropriation personnelle pour nuancer la part de l'intime et du sensible en copie.",
        recommandationsProf:
          "Excellent contrepoint au récit syndical public de Marc Verret pour montrer ce que la scène publique laisse hors-champ.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Expérimentation IA (Lydia), 4 Précautions Cliniques & Clarification Attribution / Appartenance",
        points: [
          {
            titre: "Usage critique de l'IA Claude & méthode du cadre conceptuel",
            contenu:
              "À la demande de M. Lucy, Lydia a soumis à Claude la transcription de l'émission Les Pieds sur terre (reportage de Sophie Simoneau, 2021, sur Marc Verret chez EY), le support du 28/11, le Vade-mecum recto-verso et la Préface 5e éd. de Dubar, puis vérifié le rendu (complété hors-corpus par l'entretien 2024 de Marc dans Welcome to the Jungle). M. Lucy salue la puissance de l'outil (« tout est dans le prompt et le cadre conceptuel ») tout en pointant ses limites : exiger des guillemets stricts distinguant paroles du témoin et questions de la journaliste, et maintenir le primat de l'interprétation clinique humaine.",
            auteurs: ["Claude Dubar"],
            conceptsCles: ["Cadre conceptuel & prompt", "Relecture critique", "Limites cliniques de l'IA"],
          },
          {
            titre: "4 précautions méthodologiques & généalogie des actes d'attribution (Question de Julie)",
            contenu:
              "Avant de coder un cas, 4 précautions s'imposent : 1) On analyse un récit (narration de soi), pas une « vérité » brute ; 2) Un récit public/monté comporte une part stratégique en après-coup (Marc parle en syndicaliste — Habermas ; en consultation, le patient parle depuis sa place de « sujet en souffrance ») ; 3) L'identité pour autrui est filtrée par le narrateur (sauf les questions de la journaliste) ; 4) Primat des catégories indigènes (position nominaliste, Demazière & Dubar 1997 : « usine numérique », « câlinothérapie », « insider/outsider », « modèle darwinien »). Répondant à Julie, M. Lucy clarifie l'acte d'attribution : remonter la généalogie des catégories légitimes instituées (délégation institutionnelle, Bourdieu) — admission à Paris-Dauphine, diplôme Bac+5, recrutement chez EY, grille de salaire, label Best Place to Work.",
            auteurs: ["Didier Demazière & Claude Dubar (1997)", "Pierre Bourdieu", "Jürgen Habermas"],
            conceptsCles: ["Nominalisme & catégories indigènes", "Récit monté / après-coup stratégique", "Généalogie des catégories légitimes", "Délégation institutionnelle"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Cartographie du Cas Marc Verret : Non-Dit, Paradoxes, Appartenance & Écart Goffman/Dubar",
        points: [
          {
            titre: "Attributions positives, conflictuelles, paradoxantes & puissance du non-dit",
            contenu:
              "Après l'attribution valorisante initiale (Dauphine, EY, salaire élevé, slogan « Building a better working world » / Best Place to Work — dont M. Lucy interroge la sincérité pragmatique face au « business is business » de Bourdieu), surviennent les attributions conflictuelles (journées 9h–23h, appel de la manager un mardi à minuit, mauvaise évaluation post-arrêt, pyramide à 20–30 % de turnover), les non-attributions (« pas de problème » de la direction = « circulez, il n'y a rien à voir » ; 30 € retenus sur la carte transport Covid) et les attributions paradoxantes (mails « droit à la déconnexion » vécus comme de la « câlinothérapie »). Découverte majeure saluée par M. Lucy : « l'attribution la plus puissante, c'est celle qui n'est jamais formulée » (la pression par le non-dit).",
            auteurs: ["Claude Dubar", "Pierre Bourdieu"],
            conceptsCles: ["Marque employeur & identité proposée", "Identité non attribuée", "Attributions paradoxantes (câlinothérapie)", "Puissance du non-dit"],
          },
          {
            titre: "Actes d'appartenance, créolisation paradoxale & écart identité virtuelle / réelle (Goffman)",
            contenu:
              "Du côté de l'identité pour soi : ancien croyant désillusionné (perte de la croyance durkheimienne / illusio), identité prédicative de soi (revenir après son burn-out pour ne pas « abdiquer »), construction d'une appartenance communautaire (« nous, cadres du XXIe siècle, nos usines sont chez nous ») et appartenance politique revendiquée de droite gaulliste sociale (UMP/LR, dénégation « je ne suis pas gauchiste », référence à la participation de De Gaulle face à Pompidou). L'écart — repris par Dubar à Erving Goffman (Stigmate) — entre l'identité sociale virtuelle (cadre comblé, disponible, connecté) et l'identité sociale réelle (cadre épuisé, lésé, militant) constitue le moteur de sa trajectoire.",
            auteurs: ["Erving Goffman", "Émile Durkheim", "Claude Dubar"],
            conceptsCles: ["Ancien croyant désillusionné", "Identité communautaire des cadres", "Créolisation paradoxale", "Identité sociale virtuelle vs réelle"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Les 2 Grands Débats Cliniques : Retrait vs Fusionnel & Synchronique vs Diachronique",
        points: [
          {
            titre: "Débat 1 : La boucle du slogan EY — pourquoi Marc n'est pas en Retrait (Fabienne & M. Lucy)",
            contenu:
              "Contre l'hypothèse initiale de M. Lucy évoquant un basculement en Retrait, Fabienne et une auditrice démontrent que Marc opère une boucle en reprenant à la fin le slogan « Building a better working world » comme son propre programme syndical : le Retrait suppose un travail purement alimentaire désinvesti, alors que rester chez EY pour se battre de l'intérieur prouve le maintien d'un investissement fusionnel fort, simplement converti. M. Lucy révise son analyse (« Effectivement, je change d'avis — la clinique n'est pas une science exacte ») : Marc passe de l'intégration/soumission promotionnelle à une posture négociatrice + fusionnelle/affinitaire.",
            auteurs: ["Renaud Sainsaulieu", "Claude Dubar"],
            conceptsCles: ["Retrait vs investissement fusionnel", "Boucle du slogan", "Soumission promotionnelle → négociation démocratique"],
          },
          {
            titre: "Débat 2 : Continuité-reproduction (diachronique) ET Rupture-production (synchronique)",
            contenu:
              "Une trajectoire n'est jamais tout d'un bloc : sur l'axe diachronique, Marc reste en continuité-reproduction (il demeure chez EY après son arrêt et prolonge l'héritage familial du gaullisme social — parallèle avec la mission historique du Cnam) ; sur l'axe synchronique, il opère une rupture-production nette (double choc burn-out + Covid, refus de la norme économique tacite d'EY selon laquelle les salariés épuisés doivent démissionner, et implantation inédite de la CGT, où l'identité sociale reprend le pas sur la seule identité professionnelle). Diagnostic final du Vade-mecum : style d'identité menacée (crainte du déclassement et d'un « monde d'après » pire), avec reconversion de son habitus de cadre en capital syndical.",
            auteurs: ["Claude Dubar", "Pierre Bourdieu"],
            conceptsCles: ["Continuité-reproduction (diachronique)", "Rupture-production (synchronique)", "Conversion de l'habitus en capital syndical", "Style d'identité menacée"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Prolongements des Supports : Honneth, Becker, Habermas, Durkheim & Note sur Milan Kundera",
        points: [
          {
            titre: "Reconnaissance (Honneth), Outsiders (Becker), Agir communicationnel (Habermas) & Durkheim",
            contenu:
              "Le rapport de référence (pp. 11–14) prolonge l'analyse sur 3 grilles : 1) Axel Honneth — déni juridique (48 h, frais télétravail, participation) et social (évaluation, primes −1/3 vs dividendes), le label devenant une « agression » collective ; invisibilité effective (ras-le-bol silencieux, peur d'être « blacklisté ») vs figurative (la norme de connexion tardive en télétravail fabrique des déviants « outsiders » selon Howard Becker 1963 ; figure de Narcisse contemplant son label) ; 2) Jürgen Habermas — 4 actions opposant la campagne métro/mails non appliqués/vide dramatique d'EY au témoignage radio et aux images vécues de Marc ; 3) Émile Durkheim — « division du travail contrainte » faisant des salariés des « doubles perdants ».",
            auteurs: ["Axel Honneth", "Howard Becker (1963)", "Jürgen Habermas", "Émile Durkheim"],
            conceptsCles: ["Déni juridique & estime sociale", "Invisibilité effective vs figurative", "Norme de connexion & Outsiders", "Division du travail contrainte"],
          },
          {
            titre: "La part de l'intime et du sensible : Fiche de M. Lucy sur Milan Kundera (L'Identité, 1998)",
            contenu:
              "Pour contrebalancer le récit syndical public, M. Lucy joint une note sur L'Identité de Milan Kundera (cycle français, 1998, commenté par François Ricard, NRF n° 540, p. 220). À travers Chantal et Jean-Marc (leitmotive du rêve, du cri, de la salive, du rouge, de la ménopause comme catégorie légitime et des lettres anonymes), Kundera montre que les transactions intimes reflètent les transactions professionnelles : vouloir fuir à la fois identités héritées et attribuées mène à la multiplication invivable des visages et faux self (Winnicott). Le regard de l'amant forme le « regard-abri », la « maison » fragile hors de laquelle l'identité s'effondre jusqu'à l'oubli de son propre nom.",
            auteurs: ["Milan Kundera (1998)", "François Ricard (1998)", "Donald Winnicott"],
            conceptsCles: ["Transactions intimes vs professionnelles", "Refus des identités héritées/attribuées", "Faux self", "Le regard-abri (coquille de l'identité)"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Grille Diagnostique Complète du Cas Marc Verret (6 Indicateurs du Vade-mecum — Modèle Option B)",
        description: "Synthèse opératoire de l'évolution identitaire de Marc Verret (Ernst & Young) avant et après le burn-out / Covid",
        colonnes: ["Indicateur Vade-mecum", "Phase 1 : Avant-Covid (Adhésion)", "Phase 2 : Post-Burn-out & Covid (Révolte)", "Modèle / Diagnostic"],
        lignes: [
          {
            axe: "1. Investissement dans le travail",
            valeurs: [
              "Très fort (9h–23h, fierté EY, ascension rapide)",
              "Toujours fort : il reste et investit le syndicalisme interne (non-retrait)",
              "Promotionnel → Négociateur / Fusionnel",
            ],
          },
          {
            axe: "2. Normes & Autorité",
            valeurs: [
              "Intégration et soumission à la pyramide et aux normes implicites",
              "Solidarité et rivalité démocratique : refuse la soumission sans négociation (48 h)",
              "Soumission → Négociation démocratique",
            ],
          },
          {
            axe: "3. Valeurs issues du travail",
            valeurs: [
              "Argent, prestige, entreprise performante et créatrice de valeur",
              "Expertise, dignité humaine, juste partage de la valeur, camaraderie professionnelle",
              "Négociateur + Affinitaire / Fusionnel",
            ],
          },
          {
            axe: "4. Savoirs mobilisés",
            valeurs: [
              "Savoirs théoriques et professionnels élevés (Paris-Dauphine, audit)",
              "Savoirs élevés et transférables mis au service de la critique économique et syndicale",
              "Capital d'expertise (Négociateur)",
            ],
          },
          {
            axe: "5. Champ & Habitus (Bourdieu)",
            valeurs: [
              "Habitus de cadre CSP+ facilitant l'illusio et la loyauté polie",
              "Réinvestissement de son habitus de cadre comme capital reconnu dans le mandat syndical",
              "Conversion du capital dans le champ",
            ],
          },
          {
            axe: "6. Trajectoire & Style identitaire",
            valeurs: [
              "Continuité-reproduction (héritage CSP+ → carrière valorisée)",
              "Identité bloquée dans la pyramide + crainte d'un « monde d'après » pire / déclassement",
              "Style : Identité menacée (en reconversion négociatrice)",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Confondre Retrait et militantisme syndical interne",
        erreurCourante:
          "Classer Marc Verret dans le modèle du Retrait sous prétexte qu'il critique violemment son entreprise et prend ses distances avec la direction.",
        rectificationAttendue:
          "Le Retrait désigne un travail purement alimentaire désinvesti au profit du hors-travail. En restant chez EY après son burn-out et en reprenant en boucle le slogan du cabinet pour se battre sur les conditions de travail, Marc reste fortement investi (fusionnel converti en négociateur).",
        contexte: "PST123 Cours 9 — Débat Fabienne / auditrice & révision de M. Lucy (00:34:28 & 01:02:15)",
      },
      {
        titre: "Oublier les institutions et le non-dit dans les actes d'attribution",
        erreurCourante:
          "Ne relever dans les actes d'attribution que les compliments ou reproches verbaux explicites d'un manager.",
        rectificationAttendue:
          "Tout diplôme (Paris-Dauphine), contrat d'embauche (EY), niveau de salaire ou label employeur constitue un acte d'attribution institutionnel (délégation, Bourdieu). De plus, le silence hiérarchique (« pas de problème ») et la pression implicite sont des non-attributions majeures (« l'attribution la plus puissante n'est jamais formulée »).",
        contexte: "PST123 Cours 9 — Question de Julie (00:16:05) & Analyse du non-dit (00:43:13)",
      },
      {
        titre: "Opposer mécaniquement continuité et rupture sans distinguer les deux axes temporels",
        erreurCourante:
          "Affirmer qu'une trajectoire est exclusivement soit en continuité-reproduction, soit en rupture-production.",
        rectificationAttendue:
          "Croiser l'axe diachronique (continuité-reproduction : héritage gaulliste social, maintien dans le cabinet) et l'axe synchronique (rupture-production : choc burn-out/Covid, refus de la norme tacite de démission, implantation de la CGT).",
        contexte: "PST123 Cours 9 — Débat continuité / rupture (00:55:53 → 00:58:11)",
      },
      {
        titre: "Prendre un témoignage public ou un entretien comme une vérité brute hors contexte",
        erreurCourante:
          "Analyser les propos d'un salarié à la radio ou en consultation sans questionner le dispositif d'énonciation.",
        rectificationAttendue:
          "Toute analyse clinique porte sur un récit situé (narration de soi) : montage journalistique, posture stratégique en après-coup de porte-parole syndical (Habermas), et attributions filtrées par le témoin.",
        contexte: "PST123 Cours 9 — 4 précautions méthodologiques (00:23:32 → 00:27:26)",
      },
    ],
    transcriptionIntegraleVerbatim: `— TRANSCRIPTION SÉLECTIVE DES VERBATIMS D'OR & REPÈRES HORODATÉS (1h08m35s · 147 séquences SRT) —

[1. Expérimentation IA, Cadre Conceptuel & Clarification des Actes d'Attribution]
[00:05:33] M. ÉRIC LUCY : « L'IA, tout est dans le prompt : si on lui dit "fais-moi l'analyse identitaire" sans aucune catégorie conceptuelle, ça ne fonctionne pas. Il faut un bon cadre théorique — autrement on peut partir en vacances, à la retraite ou au chômage ! »
[00:18:09] M. ÉRIC LUCY (réponse à Julie) : « Dans l'analyse d'un acte d'attribution, c'est ce qu'une catégorie légitime, une organisation ou une institution — par délégation dirait Bourdieu — nous attribue : entrer à Dauphine, décrocher un diplôme reconnu, être embauché cadre dans un grand groupe avec une grille de salaire. »

[2. Posture Clinique face au Récit, Après-Coup Stratégique & Non-Dit]
[00:23:32] M. ÉRIC LUCY : « L'analyse porte sur un récit, elle dégage des formes identitaires, pas une vérité de Marc. La journaliste a sélectionné et ordonné la parole, et Marc parle in fine en représentant syndical devant un public : il y a une part stratégique et de l'après-coup — exactement comme quelqu'un qui vient voir un psychologue en parlant depuis sa place de sujet en souffrance. »
[00:43:13] M. ÉRIC LUCY : « Les unes proposent une identité valorisante qui fonctionne comme une injonction paradoxante ; les autres n'attribuent pas, elles taisent la surcharge. "L'attribution la plus puissante, c'est celle qui n'est jamais formulée" : on ne l'avait jamais mis en exergue ainsi les années précédentes ! »

[3. Écart Goffman/Dubar, Débat Retrait vs Fusionnel & Axes Diachronique/Synchronique]
[00:51:52] M. ÉRIC LUCY : « Dubar reprend à Goffman (Stigmate) la distinction entre identité sociale virtuelle attribuée — le cadre comblé, disponible et connecté — et identité sociale réelle revendiquée — le cadre épuisé, lésé et devenu militant. C'est l'écart entre les deux tableaux qui est le moteur de la trajectoire. »
[00:56:25] M. ÉRIC LUCY : « Si on reprend synchronique et diachronique : de manière synchronique il y a rupture-production — notamment en restant après son burn-out contre la norme tacite du cabinet et en faisant entrer la CGT — mais de manière diachronique il y a continuité-reproduction avec son héritage gaulliste social. »
[01:02:15] M. ÉRIC LUCY : « La clinique n'est pas une science exacte : j'avais dit retrait, vous et Claude dites non-retrait. Effectivement, je change d'avis ! Ce qui change, c'est le rapport à l'autorité : il passe d'une intégration-soumission promotionnelle à une solidarité-rivalité démocratique de négociateur, en réinvestissant son habitus de cadre comme capital dans son mandat syndical. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 9 (M. Éric Lucy)",
        auteur: "M. Éric Lucy & Auditeurs Cnam (Plateforme PST)",
        annee: "1er décembre 2026",
        remarque:
          "Document PDF Bento complet en 4 pages : atelier Marc Verret (EY), 4 précautions cliniques, clarification attribution/appartenance, débats Retrait vs Fusionnel & synchronique/diachronique, Honneth/Becker/Habermas, fiche Kundera et tableau diagnostique des 6 indicateurs.",
        url: "/docs/PST123_Cours_9_Synthese_Lucy.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 9 (M. Éric Lucy)",
        auteur: "M. Éric Lucy & Auditeurs Cnam",
        annee: "1er décembre 2026",
        remarque:
          "Retranscription intégrale épurée des 147 séquences SRT (1h08m35s) structurée en 5 chapitres chronologiques.",
        url: "/docs/PST123_Cours_9_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "L'entreprise du monde d'après : la révolte des cadres (Les Pieds sur terre)",
        auteur: "Sophie Simoneau (prod. Sonia Kronlund — France Culture)",
        annee: "2021 (27 min)",
        remarque:
          "Témoignage radiophonique de Marc Verret (auditeur financier chez Ernst & Young) servant de corpus clinique central aux séances 8 et 9.",
      },
      {
        titre: "Marc, un cadre de l'audit en révolte : analyse des formes identitaires (Support 01/12)",
        auteur: "Lydia (auditrice Cnam) avec l'IA Claude — validé et discuté par M. Éric Lucy",
        annee: "29 novembre 2026 (15 pages PDF)",
        remarque:
          "Analyse complète du cas Marc Verret structurée selon le Vade-mecum de Dubar, Honneth, Becker, Habermas et Durkheim, commentée en direct durant la webconférence.",
      },
      {
        titre: "L'Identité & « Le regard des amants » (Fiche Kundera.docx)",
        auteur: "Milan Kundera (1998, Folio Gallimard) / François Ricard (NRF n° 540, p. 209–220)",
        annee: "1998 / 2000",
        remarque:
          "Note rédigée par M. Lucy illustrant les transactions intimes (Chantal & Jean-Marc), le faux self (Winnicott) et le « regard-abri ».",
      },
      {
        titre: "Analyser les entretiens biographiques : l'exemple de récits d'insertion",
        auteur: "Didier Demazière & Claude Dubar",
        annee: "1997 (Nathan)",
        remarque:
          "Référence méthodologique sur la posture nominaliste et le primat des catégories indigènes avant l'application de la grille théorique.",
      },
      {
        titre: "Stigmate (1963) & Outsiders (1963)",
        auteur: "Erving Goffman / Howard S. Becker",
        annee: "1963 (Trad. Minuit 1975 / Métailié 1985)",
        remarque:
          "Sources mobilisées pour l'écart identité sociale virtuelle vs réelle (Goffman) et la fabrique des « outsiders » par la norme de connexion tardive (Becker).",
      },
    ],
  },
  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 10 : LE PSYCHOLOGUE, LE TRAVAIL ET L'EMPLOI (M. VALLS)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s10",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 10,
    titre: "Séance 10 — Le Psychologue, le Travail et l'Emploi : Castel, Biais de Recrutement, Eymard-Duvernay, Contexte & Systémique",
    sousTitre:
      "1re séance du cycle psychosocial de M. Francis Valls (Avant / Pendant / Après l'embauche) : méthode d'examen en 3 temps, Robert Castel, norme d'internalité, Didier Demazière, 4 cadrans d'Eymard-Duvernay, enquête EHPAD GRH/ASH, Milgram, Kitty Genovese et approche systémique",
    enseignant: "M. Francis VALLS (Psychosociologue, intervenant IRTS Talence & Cnam Nouvelle-Aquitaine)",
    dateSeance: "Samedi 5 décembre 2026 (09h00 – 12h00)",
    format: "presentiel",
    dureeEnregistrement: "2 h 32 min 34 s (Regroupement présentiel — Salle 5 Michel Valton · 270 § utiles)",
    resumeExecutif: [
      "Cadrage du cycle PST123 (Avant / Pendant / Après l'embauche) & méthode d'examen Valls en 3 temps : toute épreuve porte sur une situation vécue/observée en présentiel ou forum à analyser en (1) resituant l'auteur (~1/3), (2) décryptant la situation par ses concepts et (3) ouvrant sur un autre auteur + intérêts/limites professionnels. Suite du cycle : Beauvois & Joule (engagement) puis Crozier & Friedberg (analyse stratégique).",
      "Socio-histoire du salariat — Robert Castel (Les Métamorphoses de la question sociale, 1995) : traversée des 3 époques (Pré-industrielle : vagabonds, tri vrais/faux pauvres [écho MNA], Grand Renfermement, corporatisme ; Industrielle : paupérisme de masse, lutte des classes, logique assurantielle / CDI ; Post-industrielle : chocs pétroliers, lutte des places, logique assistancielle / État stratège, réseau comme compétence) et 4 concepts fondateurs : précariat, désaffiliation (processus réversible ≠ exclusion ; voisin cadre de 55 ans → inexistence sociale / Honneth / Ralph Ellison), individualisme négatif et critique de l'« inemployable » (employabilité toujours transitive).",
      "Biais d'évaluation (un biais = norme sociale répétée, ex. biais de confirmation) : test en salle sur un poste de manutentionnaire-magasinier (10 voix pour B interne vs 7 pour A externe) révélant la norme d'internalité (Nicole Dubois / Beauvois). L'internalité ne garantit rien sur le poste (« l'employeur embauche, les collègues intègrent ») ; le vrai indicateur de santé d'une entreprise est sa capacité à anticiper l'arrivée d'un nouveau (témoignage émouvant de la stagiaire IRTS de 19 ans devant son tiroir étiqueté).",
      "Didier Demazière (Le Chômage en crise, 1992) & Erreur fondamentale d'attribution (Lee Ross) : entre 1982 et 1990, face à la raréfaction des offres, les grilles ANPE basculent de critères positifs d'appariement vers des manques centrés sur la personne (grille finalement refusée par les agents car trop inductrice). L'oubli du contexte transforme l'intermédiaire en « psychologue sans titre » ; alerte sur les questionnaires inducteurs créant des injonctions paradoxales (« Je vous écoute » les yeux sur sa grille, écho à Claire Bretécher).",
      "« Évaluer l'évaluateur » (François Eymard-Duvernay, CEE) & Enquête EHPAD (M. Valls) : matrice à 4 cadrans non étanches (Institution [CAPES], Marché [patron « bras droit » vs contre-exemple déontologique d'une auditrice en cabinet], Réseau [garant], Face-à-face [rugby]) montrant que le candidat retenu dépend du cadre de l'évaluateur. En 3 EHPAD, la comparaison entre la vision lisse/prescrite des GRH et le vécu morcelé de 25 ASH (serpillière vs chute) suscite 3 réactions opposées (réflexivité / défense méthodologique / déni → rupture de collaboration).",
      "Primat des variables contextuelles & Approche systémique : démontré par Stanley Milgram (soumission à l'autorité : 63 % à 450 V vs 37 % résistants / La Boétie ; chute à ~30 % dès qu'on varie le contexte ; reprise TV par J.-L. Beauvois) et Kitty Genovese / Latané & Darley (effet spectateur / dilution de responsabilité ; 38 témoins ; scripts d'urgence). Synthèse finale à porosité permanente : approche centrée sur le sujet (Freud, chronologique, symptôme, neutralité) vs systémique (Kurt Lewin, échiquier de Bateson, ici et maintenant, stigmate, interventionnisme, double bind & injonction paradoxale « Soyez spontané ! » de Watzlawick). Conclusion : « Il n'y a pas d'engagement sans choix. »",
    ],
    modalitesExamen: {
      session1Date: "10 février 2027 (Session 1 Cnam — PST123)",
      session2Date: "Avril 2027 (Rattrapage)",
      duree: "2 heures / 3 heures selon sujet (cf. cadrage UE)",
      format: "Analyse d'une situation vécue/observée en présentiel et/ou en forum à l'aune d'un auteur du cycle (Castel, Biais/Eymard-Duvernay, Beauvois/Joule ou Crozier/Friedberg)",
      optionsAuChoix: [
        "Temps 1 (~1/3 de la copie) : Resituer l'auteur (contexte historique, spécificités, méthodologie).",
        "Temps 2 (cœur de la copie) : Faire des liens rigoureux entre les concepts/démarche de l'auteur et la situation décrite.",
        "Temps 3 (ouverture professionnelle) : Mobiliser un autre éclairage théorique + analyser les intérêts et limites pour la pratique professionnelle.",
      ],
      recommandationsNotation:
        "M. Francis Valls valorise la capacité à décentrer le regard des explications personnologiques vers les variables contextuelles, normatives et systémiques, tout en montrant comment « boucler la boucle » sur son utilité métier.",
    },
    consignesOralesProf: [
      {
        titre: "Supports de cours & Exercice expérimental sur le forum PST123",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Consulter les documents envoyés par M. Valls sur le forum (tableau Robert Castel, matrice François Eymard-Duvernay, références sur Kitty Genovese / Nicole Dubois) et réaliser l'exercice expérimental proposé sur les mécanismes de prise de décision et la norme d'internalité en situation de problème / recrutement.",
        echeance: "Activités Distantes des 17 décembre 2026 et 7 janvier 2027",
        modaliteRendu: "Participation et échanges argumentés sur le forum PST123",
        recommandationsProf:
          "L'épreuve d'examen pouvant directement porter sur une situation travaillée en forum, il est essentiel de s'approprier cet exercice et de continuer à débattre de façon critique (« continuez à nous contredire »).",
      },
      {
        titre: "Préparation de la 2e séance présentielle de M. Valls (Pendant & Après l'embauche)",
        typeTravail: "lecture",
        consigneExacte:
          "Préparer les deux volets suivants du cycle : 1) Les Théories de l'engagement (Jean-Léon Beauvois & Robert-Vincent Joule) appliquées aux situations de travail ; 2) L'Analyse stratégique des organisations (Michel Crozier & Erhard Friedberg) sur les jeux de pouvoir et les places en post-embauche.",
        echeance: "Pour le samedi 16 janvier 2027 (09h00–12h00, Salle 5)",
        modaliteRendu: "Lecture préparatoire libre",
        recommandationsProf:
          "Garder en tête le fil conducteur de clôture : pas d'engagement sans liberté de choix, et toujours interroger les zones d'incertitude et les marges d'action dans l'organisation.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Cadrage Socio-Historique : Robert Castel, Les Métamorphoses de la question sociale (1995)",
        points: [
          {
            titre: "Concordance des temps & 3 grandes époques du travail et des politiques sociales",
            contenu:
              "À travers la dialectique des métamorphoses (« le pareil et le différent ») et la « concordance des temps » (France Culture), Robert Castel éclaire le présent par le passé : toujours le centre s'inquiète de sa périphérie lorsqu'elle devient menaçante. (1) Société pré-industrielle : hantise des vagabonds (Sans toit ni loi d'Agnès Varda / Sandrine Bonnaire ; Victor Hugo), tri entre « vrais » et « faux » pauvres (écho actuel au contrôle de l'âge des Mineurs Non Accompagnés [MNA]), Grand Renfermement (léproseries vidées, Foucault), travail indigne au jour la journée (dockers des quais de Bordeaux) et corporatisme fermé (Le Parfum de Patrick Süskind). (2) Société industrielle & salariale : paupérisme de masse (« classes laborieuses, classes dangereuses »), accidents sans assurance (L'Assommoir de Zola), libération du travail, classe ouvrière soudée par la lutte des classes, puis conquête de la logique assurantielle / État-providence (statut protecteur, norme du CDI temps plein : 8 flux sur 10). (3) Société post-industrielle (chocs pétroliers 1973–74) : bascule de la lutte des classes à la lutte des places (l'adversaire devient le collègue), bascule assurantiel → assistanciel (RMI voté à 100 % → RSA à contreparties sans offres ; État stratège par publics ciblés), inversion des flux URSSAF/DARES (8/10 en CDD/précaire), ubérisation et montée du partenariat/réseau devenu une compétence vitale (contraste 1973–76 vs 2007 à l'IRTS).",
            auteurs: ["Robert Castel (1995)", "Michel Foucault", "Émile Zola", "Agnès Varda", "Patrick Süskind"],
            conceptsCles: ["Métamorphoses / Concordance des temps", "Lutte des classes → Lutte des places", "Logique assurantielle vs assistancielle", "État stratège & Réseau"],
          },
          {
            titre: "Les 4 concepts fondateurs : Précariat, Désaffiliation, Individualisme négatif & Critique de l'« inemployable »",
            contenu:
              "1) Précariat : activités atypiques, aléatoires et faiblement protectrices durablement installées à côté du CDI (ex. 80 % des jeunes diplômés IRTS choisissant l'intérim pour le salaire/liberté ; agence intérim finançant une formation en langue des signes — vraie langue, jamais « langage »). 2) Désaffiliation ≠ Exclusion : « exclu » fige un état mécanique (in/out) alors que la désaffiliation désigne un processus réversible de double décrochage (précarité du travail + fragilité des supports de proximité). Illustration clinique : le voisin cadre supérieur de 55 ans licencié pour âge qui simule pendant 3 mois son départ au bureau dans un parking → divorce, isolement, dépression → inexistence sociale (écho à l'invisibilité sociale d'Axel Honneth et à L'Homme invisible de Ralph Ellison). 3) Individualisme négatif (ou par défaut) : dans une société enjoignant de se réaliser soi-même, l'absence de supports inflige une double peine économique ET normative. 4) Critique de l'« inemployable » : terme qui endogénise un fait de marché ; l'employabilité n'est jamais intransitive (personnelle) mais transitive (relative à un contexte). Principe métier : « agir sur le contexte pour agir indirectement sur le sujet ».",
            auteurs: ["Robert Castel (1995)", "Axel Honneth", "Ralph Ellison"],
            conceptsCles: ["Précariat", "Désaffiliation ≠ Exclusion", "Individualisme négatif", "Transitivité de l'employabilité / Endogénisation"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Biais dans l'Évaluation d'Autrui : Norme d'Internalité & Erreur Fondamentale d'Attribution",
        points: [
          {
            titre: "Test en salle (Candidat A vs B) : Norme d'internalité & véritable indicateur de santé d'une organisation",
            contenu:
              "Un biais n'est pas une simple erreur individuelle : répété systématiquement dans des contextes différents, il révèle une norme sociale partagée (comme le biais de confirmation dans les débats Covid). Lors de la mise en situation de recrutement d'un manutentionnaire-magasinier (2 candidats à cursus/expérience équivalents), le groupe choisit majoritairement B (10 voix) plutôt que A (7 voix) : B tient un discours interne (« c'est ma responsabilité ») conforme à la norme d'internalité (Nicole Dubois / Jean-Léon Beauvois), norme de désirabilité sociale qui ne garantit rien sur l'adaptation réelle au poste. Plus encore, un discours ultra-interne peut gêner l'intégration ouvrière : « C'est l'employeur qui embauche, mais ce sont les collègues qui intègrent. » Le vrai indicateur de santé d'une entreprise est sa capacité à anticiper la venue d'un nouveau (et ritualiser les départs) — illustré par la stagiaire IRTS de 19 ans émue aux larmes parce qu'un mail avait annoncé son arrivée et qu'un tiroir portait déjà son prénom.",
            auteurs: ["Nicole Dubois (1994)", "Jean-Léon Beauvois"],
            conceptsCles: ["Biais = Norme sociale", "Biais de confirmation", "Norme d'internalité", "Indicateur de santé organisationnelle"],
          },
          {
            titre: "Didier Demazière (Le Chômage en crise, 1992), Erreur fondamentale d'attribution & Questionnaires inducteurs",
            contenu:
              "Dans Le Chômage en crise (crise des représentations lorsque le chômage touche tout le monde), Didier Demazière analyse l'évolution des grilles d'évaluation ANPE (1982 → 1987 → 1990) : d'abord centrées sur des critères positifs d'appariement poste/candidat (« bonne formation », « bonne expérience » : 25 % → 17 % → 0 %), elles basculent en 1990 vers des formulations purement négatives centrées sur la personne (« manque d'autonomie », « problèmes personnels »), grille que les agents finiront par rejeter car trop inductrice. C'est l'erreur fondamentale d'attribution (Lee Ross) : sous l'impuissance du marché et la brièveté des entretiens, l'agent efface le contexte et glisse vers un « psychologue sans titre ». M. Valls illustre aussi le piège des questionnaires inducteurs par son souvenir de sortie de Master 2 : dire « Je vous écoute » tout en remplissant une grille codée sans regarder la personne produit une injonction paradoxale qui fait fuir les usagers (écho à la BD de Claire Bretécher : « Nathalie, va jouer ! … Reviens ! … Arrête de me coller ! »).",
            auteurs: ["Didier Demazière (1992)", "Lee Ross", "Claire Bretécher"],
            conceptsCles: ["Erreur fondamentale d'attribution", "Effacement du contexte", "Questionnaires inducteurs", "Injonction paradoxale"],
          },
        ],
      },
      {
        numero: "3",
        titre: "« Évaluer l'Évaluateur » (Eymard-Duvernay) & Enquête de Terrain EHPAD (GRH vs ASH)",
        points: [
          {
            titre: "Les 4 cadrans de recrutement de François Eymard-Duvernay (non étanches) & débat déontologique",
            contenu:
              "Dans Les Intermédiaires du marché du travail / Façons de recruter (CEE), François Eymard-Duvernay montre que les critères retenus dépendent de la place et du cadre de référence de l'intermédiaire, selon 2 axes (Individualisé ↔ Collectif × Planifié/à distance ↔ Négocié/proximité) : (1) Institution (collectif + planifié) : concours, diplômes (ex. CAPES d'histoire-géo ne vérifiant pas la capacité d'interface pédagogique, contrairement aux 3 ans d'École Normale de 1965) ; (2) Marché (individualisé + planifié) : logique adéquationniste et commande client (risque du patron familial de 70 ans excluant femmes et +50 ans dans le huis clos, nuancé par le témoignage d'une auditrice en cabinet exerçant déontologiquement : clause anti-discrimination, analyse du management/turnover et préconisations d'intégration → vraies marges de manœuvre) ; (3) Réseau (collectif + négocié) : recommandation locale, garant (stage PJJ, références), fort pouvoir discrétionnaire ; (4) Face-à-face (individualisé + négocié) : rencontre située, feeling (match de rugby contre l'Argentine), piège du discours formaté qui sonne faux. Les 4 cadrans ne sont jamais étanches.",
            auteurs: ["François Eymard-Duvernay & Emmanuelle Marchal (CEE)"],
            conceptsCles: ["Évaluer l'évaluateur", "4 cadrans (Institution / Marché / Réseau / Face-à-face)", "Logique adéquationniste", "Marges déontologiques"],
          },
          {
            titre: "Enquête en 3 EHPAD : vision « lisse » des GRH vs travail réel « haché » de 25 ASH",
            contenu:
              "Confronté à un fort turnover malgré une forte envie de travailler comme ASH, M. Valls compare les histogrammes de tâches décrits par 3 GRH (vision lisse, harmonieuse et prescrite depuis le bureau : « je ne comprends pas qu'elles se plaignent ») et par 25 ASH (vécu haché et stressant : interrompre la serpillière pour raccompagner un résident sur le carrelage mouillé afin d'éviter une fracture du col du fémur — travail réel qui sauve l'image de l'EHPAD mais vaut des reproches sur le retard). La restitution provoque 3 postures opposées chez les 3 GRH : (1) ouverture réflexive (« 3 mois enfermée dans mon bureau, je vais aller voir ») ; (2) défense méthodologique (« intéressant, mais méthodologie discutable ») ; (3) déni/défiance (« ne les écoutez pas, elles racontent n'importe quoi ») conduisant l'association à rompre la collaboration pour ne pas « envoyer les candidats au casse-pipe ».",
            auteurs: ["M. Francis Valls (enquête associative de terrain)"],
            conceptsCles: ["Travail prescrit lisse vs Travail réel morcelé", "3 postures managériales face au réel", "Éthique du placement"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Primat des Variables Situationnelles (Milgram, Genovese) & Approche Systémique",
        points: [
          {
            titre: "Soumission à l'autorité (Milgram / Beauvois) & Effet spectateur (Kitty Genovese / Latané & Darley)",
            contenu:
              "Deux expérimentations phares prouvent que les variables situationnelles expliquent davantage les conduites que les variables personnologiques : 1) Stanley Milgram (1961–1963, éclairant le procès Eichmann : « j'ai peut-être mal géré les wagons », simple maillon d'une chaîne segmentée qui déresponsabilise) — contre 1–2 % prédits par les psychiatres, 63 % administrent jusqu'à 450 V sous l'injonction de l'autorité scientifique en blouse blanche (37 % résistent tôt, écho à Étienne de La Boétie). Varier le contexte (voir la victime, lieu banalisé, contradiction entre 2 scientifiques) fait chuter la soumission à ~30 % voire 0 %. Les figures d'autorité évoluent historiquement : Science (1950–60) → Télévision (reprise par Jean-Léon Beauvois, Le Jeu de la Mort, 2010) → enjeux actuels (La Vague, scission d'un CODIR municipal). 2) Effet spectateur (Kitty Genovese, 1964) : contre la condamnation morale jugeante de la presse (film 38 témoins de Lucas Belvaux / Yvan Attal), Latané & Darley (et Nicole Dubois) montrent la dilution de responsabilité par l'effet du nombre (« Un témoin qui se tait c'est un salaud ; 38, ça devient tout le monde »). Ouverture sur les scripts d'urgence (« Conversations fatales ») glissant d'une logique de service vers une logique de dispute.",
            auteurs: ["Stanley Milgram (1974)", "Jean-Léon Beauvois (2010)", "Étienne de La Boétie", "Bibb Latané & John Darley", "Nicole Dubois"],
            conceptsCles: ["Soumission à l'autorité (63 % → 30 %)", "Segmentation & déresponsabilisation", "Effet spectateur / Dilution de responsabilité", "Scripts d'urgence"],
          },
          {
            titre: "Tableau final à porosité permanente : Approche Sujet vs Approche Systémique (Lewin, Bateson, Watzlawick)",
            contenu:
              "M. Valls clôture par deux grilles complémentaires dont on traverse constamment la frontière : l'approche centrée sur le sujet (Freud : histoire singulière, logique chronologique visant « qu'est-ce que vous faites de ce qu'on a fait de vous ? », lecture par symptôme, neutralité bienveillante, transfert) et l'approche interactionniste/systémique : Kurt Lewin (un groupe n'est pas la somme des parties mais le système de relations entre elles), Gregory Bateson (ici et maintenant, métaphore de l'échiquier où tout est observable sans retracer tous les coups — le psychosociologue est un opticien ; équilibre familial précaire couple → parents → retour de « Tanguy » ; double bind de la mère en salle d'attente demandant un bisou tout en reculant), stigmate organisationnel, posture interventionniste, et Paul Watzlawick (injonction paradoxale : « Soyez spontané ! », Comment réussir à échouer). Conclusion-pont vers Beauvois & Joule : « Il n'y a pas d'engagement sans choix. »",
            auteurs: ["Sigmund Freud", "Kurt Lewin", "Gregory Bateson", "Paul Watzlawick"],
            conceptsCles: ["Système ≠ somme des parties (Lewin)", "Métaphore de l'échiquier (Bateson)", "Symptôme vs Stigmate", "Double bind & Injonction paradoxale", "Pas d'engagement sans choix"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Tableau 1 — Les 3 Époques de la Question Sociale selon Robert Castel (Synthèse M. Valls)",
        colonnes: ["Menace périphérique", "Politiques sociales & Travail", "Acteurs & Références"],
        lignes: [
          {
            axe: "1. Pré-industrielle (Moyen-Âge → XVIIIe s.)",
            valeurs: [
              "Vagabonds & indigents inquiétant le centre.",
              "Tri vrais/faux pauvres (écho MNA), Grand Renfermement (Foucault), travail forcé/journalier et corporatisme fermé.",
              "Église (aumône), riches donateurs · Victor Hugo, Agnès Varda (Sans toit ni loi), P. Süskind (Le Parfum).",
            ],
          },
          {
            axe: "2. Industrielle & Salariale (XIXe s. → 1973)",
            valeurs: [
              "Paupérisme de masse (« classes laborieuses, classes dangereuses »).",
              "Fin des corporations, lutte des classes, conquête de la logique assurantielle (État-providence, CDI temps plein : 8 flux/10).",
              "Réformateurs sociaux, libéraux, syndicats · Émile Zola (L'Assommoir).",
            ],
          },
          {
            axe: "3. Post-industrielle (1974 → aujourd'hui)",
            valeurs: [
              "Précariat, travailleurs pauvres, « inemployables ».",
              "Lutte des places (adversaire = collègue), logique assistancielle (RMI/RSA), État stratège, 8 flux/10 en CDD/précaire, ubérisation.",
              "Alliance travail social + insertion, partenariat & réseau devenus compétences vitales (contraste 1973 vs 2007).",
            ],
          },
        ],
      },
      {
        titre: "Tableau 2 — Approche Centrée sur le Sujet vs Approche Systémique / Interactionniste (Porosité permanente)",
        colonnes: ["Approche centrée sur le Sujet (Clinique / Freud)", "Approche Systémique & Interactionniste (Lewin · Palo Alto)"],
        lignes: [
          {
            axe: "Objet & Logique temporelle",
            valeurs: [
              "Le sujet et son histoire familiale ; logique chronologique (le passé explique le présent).",
              "Interdépendances du système (Lewin) ; ici et maintenant (métaphore de l'échiquier de Bateson, équilibre précaire).",
            ],
          },
          {
            axe: "Lecture du malaise & Posture",
            valeurs: [
              "Symptôme d'un mal-être profond ; neutralité bienveillante en retrait.",
              "Stigmate/signe d'un dysfonctionnement organisationnel ; posture interventionniste (proposer des options).",
            ],
          },
          {
            axe: "Concepts clés",
            valeurs: [
              "Inconscient, pulsions, transfert / contre-transfert.",
              "Ici et maintenant, double bind (mère/bébé), injonction paradoxale (« Soyez spontané ! », Watzlawick).",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Désaffiliation (processus) vs Exclusion (état) & Transitivité de l'employabilité",
        erreurCourante:
          "Employer « exclusion » ou « inemployable » comme des caractéristiques intrinsèques et figées de la personne sans emploi.",
        rectificationAttendue:
          "Avec Robert Castel (1995), parler de désaffiliation (processus réversible sur lequel agir) et rappeler que l'employabilité est toujours transitive (relative à un marché/contexte), refusant l'endogénisation.",
        contexte: "PST123 Cours 10 — Cadrage socio-historique Robert Castel (00:14:48 → 00:55:41)",
      },
      {
        titre: "Norme d'internalité ≠ garantie d'adaptation au poste",
        erreurCourante:
          "Penser qu'un candidat tenant un discours interne (« c'est ma faute ») sera un meilleur salarié qu'un candidat évoquant le contexte.",
        rectificationAttendue:
          "La norme d'internalité (Dubois / Beauvois) n'est qu'une norme de désirabilité sociale ; l'adaptation dépend avant tout du contexte d'accueil et d'intégration par les collègues (« l'employeur embauche, les collègues intègrent »).",
        contexte: "PST123 Cours 10 — Test recrutement Candidat A vs B (01:05:39 → 01:12:37)",
      },
      {
        titre: "Expliquer Milgram ou Kitty Genovese par la personnalité (Erreur fondamentale)",
        erreurCourante:
          "Attribuer la soumission à 450 V ou la passivité des 38 témoins à des « psychopathes », à la « lâcheté » ou au manque d'empathie individuelle.",
        rectificationAttendue:
          "Déjouer l'erreur fondamentale d'attribution : Milgram (63 % → ~30 % selon le contexte) et Latané & Darley (effet du nombre / dilution de responsabilité) démontrent le primat des variables situationnelles.",
        contexte: "PST123 Cours 10 — Expérimentations psychosociales (01:58:54 → 02:21:43)",
      },
      {
        titre: "Porosité des grilles (Eymard-Duvernay & Sujet vs Système)",
        erreurCourante:
          "Présenter les 4 cadrans de recrutement comme 4 cases étanches ou opposer de façon dogmatique approche sujet et approche systémique.",
        rectificationAttendue:
          "Souligner la non-étanchéité des cadrans d'Eymard-Duvernay (souvent combinés dans un même recrutement) et la circulation permanente entre regard clinique sur le sujet et regard systémique sur les interactions.",
        contexte: "PST123 Cours 10 — Eymard-Duvernay & Synthèse finale (01:51:11 & 02:21:43)",
      },
    ],
    transcriptionIntegraleVerbatim: `— TRANSCRIPTION SÉLECTIVE DES VERBATIMS D'OR & REPÈRES HORODATÉS (2h32m34s · 270 séquences utiles) —

[1. Méthodologie Examen & Boussole Métier (Robert Castel)]
[00:02:10] M. FRANCIS VALLS : « Pour l'examen, toujours une situation vue en présentiel et/ou en forum, en trois temps : resituer l'auteur (environ un tiers), faire les liens entre ses concepts et la situation, puis ouvrir sur un autre auteur et les intérêts et limites professionnelles. »
[00:15:33] M. FRANCIS VALLS : « Castel préfère "désaffiliation" à "exclusion" : exclu, c'est binaire, in/out, comme un attribut définitif. La désaffiliation, c'est un processus — et si on le repère, on peut intervenir avant qu'il ne soit trop tard. »
[00:54:07] M. FRANCIS VALLS : « "Inemployable", c'est un terrible néologisme qui endogénise tout sur la personne. L'employabilité n'est jamais intransitive, elle est toujours transitive, relative à un contexte. Nous ne sommes pas des psychologues des profondeurs : j'agis sur le contexte pour agir indirectement sur le sujet. »

[2. Norme d'Internalité, Accueil & Erreur Fondamentale (Demazière)]
[01:08:07] M. FRANCIS VALLS : « La préférence pour le candidat interne relève de la désirabilité sociale et ne nous garantit rien sur l'après. C'est l'employeur qui embauche, mais ce sont les collègues qui intègrent. Le vrai indicateur de santé d'une entreprise, c'est sa capacité à anticiper la venue d'un nouveau comme à ritualiser le départ des anciens. »
[01:11:08] M. FRANCIS VALLS : « Cette stagiaire de 19 ans avait les larmes aux yeux : quand elle est arrivée, un mail l'avait annoncée à l'équipe et, au vestiaire, il y avait un tiroir avec son prénom. La question de la reconnaissance commence là. »
[01:20:57] M. FRANCIS VALLS : « Chez Demazière, au fur et à mesure que le chômage échappe aux agents ANPE, on se rabat sur la personne : c'est l'erreur fondamentale d'attribution. On oublie le contexte et on glisse de médiateur emploi vers un psychologue sans titre ni fonction. »

[3. Eymard-Duvernay & Enquête EHPAD (GRH vs ASH)]
[01:49:21] M. FRANCIS VALLS : « Votre témoignage en cabinet prouve qu'il existe de vraies marges de manœuvre déontologiques : même en logique de marché, en interrogeant le contexte et l'intégration, on n'est pas prisonnier d'un cadre — et les quatre cadrans d'Eymard-Duvernay ne sont pas étanches. »
[01:55:17] M. FRANCIS VALLS : « Les GRH décrivaient depuis leur bureau un travail d'ASH lisse et prescrit ; les 25 ASH vivaient un travail haché où l'on pose sa serpillière pour éviter qu'une résidente ne se casse le fémur. Face au troisième directeur qui nous a dit "ne les écoutez pas", nous avons cessé d'y envoyer des candidats au casse-pipe. »

[4. Milgram, Kitty Genovese, Systémique & Choix]
[02:05:22] M. FRANCIS VALLS : « Chez Milgram, en faisant varier le contexte, le taux de jusqu'au-boutistes chute du simple au double (63 % à 30 %). Les variables situationnelles sont plus explicatives que les variables personnologiques — et c'est là que nous avons le plus de marge de manœuvre. »
[02:17:27] M. FRANCIS VALLS : « Un témoin qui se tait, c'est un salaud ; 38 témoins, ça devient tout le monde ! L'hypothèse de l'effet du nombre et de la dilution de responsabilité a l'immense avantage de ne pas être jugeante. »
[02:26:33] M. FRANCIS VALLS : « Avec l'échiquier de Bateson, tout est sur place ici et maintenant : le psychosociologue est un opticien qui observe la disposition des pièces. »
[02:31:20] M. FRANCIS VALLS : « Méfions-nous des injonctions paradoxales qui empêchent l'autre de choisir ("Soyez spontané !"). Nous devons toujours proposer le choix, parce qu'il n'y a pas d'engagement sans choix — y compris le choix d'arrêter. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 10 (M. Francis Valls)",
        auteur: "M. Francis Valls & Auditeurs Cnam (Plateforme PST)",
        annee: "5 décembre 2026",
        remarque:
          "Document PDF Bento complet en 5 pages : méthode d'examen Valls en 3 temps, tableau socio-historique et 4 concepts de Robert Castel, norme d'internalité (test A/B), Demazière & erreur fondamentale, 4 cadrans d'Eymard-Duvernay, enquête EHPAD GRH/ASH, Milgram, Kitty Genovese et tableau Sujet vs Systémique.",
        url: "/docs/PST123_Cours_10_Synthese_Valls.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 10 (M. Francis Valls)",
        auteur: "M. Francis Valls & Auditeurs Cnam",
        annee: "5 décembre 2026",
        remarque:
          "Retranscription intégrale épurée des 270 séquences utiles (2h32m34s, 23 pages) structurée en 6 chapitres chronologiques.",
        url: "/docs/PST123_Cours_10_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "Les Métamorphoses de la question sociale. Une chronique du salariat",
        auteur: "Robert Castel",
        annee: "1995 (Fayard / Folio Essais)",
        remarque:
          "Ouvrage de cadrage socio-historique du cours : 3 époques du travail, précariat, désaffiliation, individualisme négatif et critique de l'« inemployable ».",
      },
      {
        titre: "Le Chômage en crise ? La négociation des identités des chômeurs de longue durée",
        auteur: "Didier Demazière",
        annee: "1992 (Presses Universitaires de Lille)",
        remarque:
          "Enquête sur l'évolution des grilles d'évaluation ANPE (1982–1990) illustrant la bascule vers l'erreur fondamentale d'attribution.",
      },
      {
        titre: "Façons de recruter / Les Intermédiaires du marché du travail",
        auteur: "François Eymard-Duvernay & Emmanuelle Marchal (CEE)",
        annee: "1997 (Métailié)",
        remarque:
          "Modèle « Évaluer l'évaluateur » et matrice des 4 cadrans non étanches de recrutement (Institution, Marché, Réseau, Face-à-face).",
      },
      {
        titre: "Soumission à l'autorité & La Norme d'internalité",
        auteur: "Stanley Milgram (1974) / Nicole Dubois (1994) / Jean-Léon Beauvois (2010)",
        annee: "1974 / 1994 / 2010",
        remarque:
          "Références expérimentales phares prouvant le poids déterminant des variables contextuelles (soumission, effet spectateur, norme d'internalité, Le Jeu de la Mort).",
      },
      {
        titre: "Faites vous-même votre malheur / Vers une écologie de l'esprit",
        auteur: "Paul Watzlawick / Gregory Bateson / Kurt Lewin",
        annee: "École de Palo Alto & Dynamique de groupe",
        remarque:
          "Fondements de l'approche systémique : système ≠ somme des parties (Lewin), métaphore de l'échiquier et double bind (Bateson), injonction paradoxale (« Soyez spontané ! », Watzlawick).",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PST123 — SÉANCE 11 : ORIENTATION PROFESSIONNELLE (PR. CHRISTINE LAGABRIELLE) & AD SÉLECTION / ÉVALUATION FORMATION
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: "pst123-s11",
    moduleKey: "pst123",
    moduleLabel: "PST123",
    numeroSeance: 11,
    titre: "Séance 11 — L'Orientation Professionnelle (Différentialisme & Développement), AD Sélection Professionnelle & Évaluation de Formation",
    sousTitre: "Grands secteurs d'intervention des psychologues : Parsons, INOP, Vouillot, Anne Roe (cas Robert), RIASEC de Holland, Gottfredson, Ginzberg, Dumora, Super + supports AD Laberon (2005) & Gilibert/Gillet (2010)",
    enseignant: "Pr. Christine LAGABRIELLE (Professeure des Universités, Psychologie du travail et des organisations, Cnam Nouvelle-Aquitaine)",
    dateSeance: "8 décembre 2026",
    format: "webconference",
    dureeEnregistrement: "1 h 33 min 51 s (Webconférence BigBlueButton · 195 séquences + 3 PDF ressources AD)",
    resumeExecutif: [
      "Cadrage du bloc Lagabrielle (1/2) & Activités Distantes Sélection professionnelle : intervenant sur les grands secteurs d'intervention des psychologues (suite au découpage du Dr. Prisca Lutumba), Pr. Christine Lagabrielle traite l'orientation professionnelle en direct et renvoie en AD au diaporama Sélection professionnelle (inspiré de Sonia Laberon, De Boeck) et à l'étude Laberon, Lagabrielle & Vonthron (2005) afin d'alerter contre l'automatisme psychométrique (« on ne dégaine pas un test de personnalité pour recruter un maçon ! »).",
      "Missions, lieux et repères historiques de l'orientation : pratique massive tout au long de la vie (bilan/VAE/inaptitude, reconversion/CEP, insertion/maintien, auto-orientation — en distinguant problème de métier vs conditions d'emploi/structure), appuyée sur Olry-Louis, Guillon & Loarer (2013) et Valérie Cohen-Scali (2021). Filiation : Frank Parsons (1909, Triade de l'appariement), lois 1919–1922 et INOP (1928 : Piéron, Fontègne, Laugier) dans un enjeu social/hygiéniste, double naissance 1956–1957 (Anne Roe différentialiste vs Donald Super développemental — opposés théoriquement, complémentaires en pratique) et 5 phases jusqu'au Life Design (Savickas, Guichard) et aux turning points (Everett Hughes).",
      "Approches différentielles (4 familles de variables) : 1) Sociologiques / Genre (Françoise Vouillot : 1/2 devrait changer de métier pour la mixité ; la féminisation tire les salaires vers le bas ; vigilance anti-stéréotypes ; tokenisme) ; 2) Éducatives / Relations familiales précoces (Anne Roe, 1956 : clinicienne, Harvard, cas clinique de « Robert » demandant « n'importe quoi, pourvu que je travaille seul et que j'aie la paix » ; débat critique sur le déterminisme) ; 3) Psychologiques (John L. Holland — modèle hexagonal RIASEC couplant 6 types de personnalité et 6 environnements ; étude de Pr. Lagabrielle montrant que même en crise/chômage on choisit sa formation via ses intérêts) ; 4) Sociocognitives (Linda Gottfredson, années 1980 : 6 facteurs étagés, carte cognitive Prestige × Sexe, circonscription et compromis).",
      "Approches développementales : modèle d'Eli Ginzberg (1950 : choix fantaisistes < 11 ans, provisoires 11–17 ans [intérêts → capacités → valeurs → transition], réalistes > 17 ans [exploration → cristallisation → spécification]), étude quasi-expérimentale marquante de Bernadette Dumora (Bordeaux : à bulletin identique ~9/20 sous le prénom mixte « Dominique », le garçon favorisé passe en 2nde générale et le garçon populaire part en lycée professionnel), et modèle de Donald Super (1957–1980 : 4 stades Exploration → Établissement → Maintien → Désengagement réactivés lors de Life Events, critique de la linéarité, maturité vocationnelle, adaptabilité de carrière et Arc-en-ciel du cours de la vie).",
      "Synthèse des supports AD — Sélection professionnelle (Diaporama 9 slides & Laberon, Lagabrielle, Vonthron 2005) : double visée diagnostic/pronostic (Karnas, 2002), 4 piliers légaux (pertinence L. 1221-6, non-discrimination L. 1132-1, transparence, confidentialité), procédure Sonia Laberon en 5 phases (Analyse → Stratégie → Évaluation → Sélection → Concrétisation/Intégration Lacaze & Perrot 2010), hiérarchie métrologique (aptitudes/Facteur G .45–.54, mises en situation .37–.54, entretien structuré .33–.63 vs graphologie .00–.09) et constat empirique accablant sur 327 recruteurs vs 318 bilans de compétences (82,8 % de graphologie pour cadres dont 76,3 % de recruteurs formés en psychologie !).",
      "Prolongement ressource jointe — Évaluation de formation (Gilibert & Gillet, 2010) : 80 % des entreprises se limitent aux happy sheets alors qu'Alliger & Janak (1994) prouvent une indépendance quasi totale entre satisfaction, apprentissage (r = 0,07) et transfert (r = 0,05) ; comparaison Kirkpatrick, CIRO/ROI, Kraiger et synthèse Beech & Leather (2006 : à chaud / à froid, avant/après + groupe témoin) ; et pont magistral avec M. Valls (Cours 10) sur le risque de biais dispositionnalisant (erreur fondamentale) et d'effet internalisant sans pouvoir prédictif.",
    ],
    modalitesExamen: {
      session1Date: "Janvier / Février 2027 (épreuve écrite PST123 de 3 heures)",
      session2Date: "Avril 2027",
      duree: "3 heures (coordination en cours entre Lutumba, Lucy, Valls et Lagabrielle)",
      format: "Format précis à confirmer par l'équipe pédagogique — piste logique évoquée en séance (01:30:53) : 3 petites questions par grande thématique",
      optionsAuChoix: [
        "Thématique 1 pressentie : Début du cours / outils d'investigation (Dr. Prisca Lutumba).",
        "Thématique 2 pressentie : Identité professionnelle / petite étude de cas (M. Éric Lucy).",
        "Thématique 3 pressentie : Grands secteurs d'intervention (orientation, sélection, formation, emploi) à visée pratique solidement fondée sur la théorie (Pr. Lagabrielle / M. Valls).",
      ],
      recommandationsNotation:
        "Pr. Lagabrielle précise qu'elle va se coordonner rapidement avec ses collègues (l'année précédente comptait 3 questions). Quel que soit le sujet sur les secteurs, articuler rigoureusement cadres théoriques (auteurs, modèles, validité empirique) et vigilance clinique/déontologique de terrain.",
    },
    consignesOralesProf: [
      {
        titre: "AD pour vendredi 11 décembre — Inventaire des Préoccupations de Carrière (Dupont, Gingras & Tétreau)",
        typeTravail: "exercice_ad",
        consigneExacte:
          "Passer personnellement l'Inventaire des Préoccupations de Carrière (Dupont, Gingras & Tétreau, issu du modèle développemental de Donald Super) déposé sur l'ENF/Moodle afin de repérer sa propre position dans les stades et préoccupations de carrière, et en débattre collectivement lors de la webconférence du vendredi 11 décembre (Cours 12).",
        echeance: "Vendredi 11 décembre 2026 (Séance 12 — Pr. Lagabrielle)",
        modaliteRendu: "Auto-passation personnelle + restitution et discussion en séance 12.",
        recommandationsProf:
          "Profiter de la situation concrète de formation/reconversion au Cnam pour éprouver de l'intérieur un outil issu de l'approche développementale de Super.",
      },
      {
        titre: "AD Sélection professionnelle — Diaporama 9 slides (Laberon) & Article Laberon, Lagabrielle & Vonthron (2005)",
        typeTravail: "lecture",
        consigneExacte:
          "Étudier le diaporama déposé sur l'ENF (« Sélection professionnelle », inspiré de l'ouvrage de référence de Sonia Laberon, De Boeck) ainsi que l'article de Laberon, Lagabrielle & Vonthron (2005, PTO, 11, 3–14) comparant les pratiques d'évaluation en recrutement et en bilan de compétences.",
        echeance: "En autonomie (Activités Distantes — Décembre 2026)",
        modaliteRendu: "Assimilation des 5 phases du recrutement, du cadre légal (L. 1221-6, L. 1132-1) et des validités métrologiques (Tab. 1.2).",
        recommandationsProf:
          "Rester précautionneux face aux outils : ne jamais généraliser aveuglément un test de personnalité ou des méthodes sans validité (graphologie) dans un moment crucial pour la personne qui cherche un emploi.",
      },
      {
        titre: "Ressource complémentaire secteur Formation — Gilibert & Gillet (2010)",
        typeTravail: "lecture",
        consigneExacte:
          "Lire la revue de question de Daniel Gilibert & Isabelle Gillet (2010, Pratiques Psychologiques, 16, 217–238) sur les modèles conceptuels individuels et sociaux en évaluation de formation (Kirkpatrick, CIRO/ROI, Kraiger, Beech & Leather, erreur fondamentale et effet internalisant).",
        echeance: "En autonomie pour l'examen PST123",
        modaliteRendu: "Fichage et mise en lien avec les biais d'évaluation vus avec M. Francis Valls (Cours 10).",
        recommandationsProf:
          "Relier systématiquement l'évaluation de formation aux enjeux psychosociaux (éviter la vision dispositionnalisante et intégrer les points de vue pluriels des acteurs).",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Secteur de l'Orientation Professionnelle : Missions, Ouvrages Clés & Repères Historiques (1909–2026)",
        points: [
          {
            titre: "Missions diversifiées, lieux d'exercice & nuance clinique majeure",
            contenu:
              "Alors que les recherches sur le recrutement reculent numériquement dans les congrès AIPTLF au profit de la santé au travail, l'orientation professionnelle mobilise un très grand nombre de psychologues (associations, cabinets privés, France Travail, missions locales ; plus rarement en service RH interne). Elle couvre 4 missions tout au long de la vie : (1) bilan & évaluation (BC, VAE, formation, aptitude/inaptitude), (2) reconversion & mobilité (reclassement, CEP), (3) insertion & maintien (CLD, usure, handicap, déqualification), (4) aide à l'auto-orientation. Nuance clinique clé : une demande de reconversion chez une personne en souffrance révèle souvent que ce sont les conditions d'emploi ou la structure qui posent problème, et non le métier lui-même.",
            auteurs: ["Isabelle Olry-Louis, Vincent Guillon & Even Loarer (2013)", "Valérie Cohen-Scali (2021)", "Pr. Christine Lagabrielle"],
            conceptsCles: ["Orientation tout au long de la vie", "CEP / Bilan / VAE", "Conditions d'emploi vs changement de métier", "Compétence à s'orienter"],
          },
          {
            titre: "De Frank Parsons (1909) et l'INOP (1928) aux 5 phases jusqu'au Life Design",
            contenu:
              "Frank Parsons (1909) fonde le modèle de l'appariement avec la Triade de Parsons : (1) connaissance de soi, (2) connaissance du monde professionnel, (3) raisonnement éclairé. En France, les lois de 1919–1922 puis l'INOP (1928 : Piéron, Fontègne, Laugier) lient l'orientation à un enjeu social, économique et hygiéniste (rendement, sécurité, cadrage social, lutte contre la crise de l'apprentissage). Dans les années 1950 naissent parallèlement deux paradigmes — Anne Roe (1956, différentialiste) et Donald Super (1957, développemental) — opposés théoriquement mais complémentaires en pratique (réponse à Céline). Les pratiques évoluent en 5 phases : (1) diffusion d'informations → (2) expertise psychométrique/bilan → (3) counseling (Carl Rogers) → (4) ADVP (Québec) → (5) Life Design / récit de soi (Mark Savickas, Jean Guichard) face aux conjonctures négatives depuis 1990 (plans sociaux, carrières horizontales/en spirale/en étoile et turning points d'Everett Hughes).",
            auteurs: ["Frank Parsons (1909)", "Henri Piéron, Julien Fontègne & Henri Laugier (1928)", "Carl Rogers", "Mark Savickas & Jean Guichard", "Everett Hughes"],
            conceptsCles: ["Triade de Parsons", "INOP (1928) & hygiénisme", "ADVP", "Life Design / Récit de soi", "Turning points"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Les Approches Différentielles de l'Orientation : 4 Familles de Variables (Vouillot, Roe, Holland, Gottfredson)",
        points: [
          {
            titre: "Variables sociologiques (Françoise Vouillot) & Tokenisme",
            contenu:
              "Pour atteindre une mixité professionnelle parfaite, 1 personne sur 2 devrait changer de métier. Françoise Vouillot démontre que les orientations sexuées masquent de profondes inégalités sociales et salariales : dès qu'une profession se féminise, ses salaires tendent à baisser. Exigence lexicale : dire « métiers majoritairement occupés par des femmes » (et non « métiers de femmes »). Pr. Lagabrielle met aussi en garde contre le tokenisme : biais stratégique consistant à exhiber 3 femmes alibis dans une grande école masculine pour prétendre que la filière est ouverte à tous.",
            auteurs: ["Françoise Vouillot"],
            conceptsCles: ["Orientation sexuée", "Dévalorisation salariale", "Tokenisme", "Vigilance anti-stéréotypes"],
          },
          {
            titre: "Variables éducatives — Anne Roe (1956) & Cas clinique de « Robert »",
            contenu:
              "Psychologue clinicienne et professeure à Harvard, Anne Roe relie choix de métier, premières satisfactions/frustrations, besoins et attitudes parentales (enfants acceptés vs évités) qui canalisent l'énergie psychique. Cas de « Robert » (20 ans) : 3 frères aînés brillants ; naissance imprévue et déception des parents qui voulaient une fille → sentiment d'être de trop et manque d'amour → quitte école et foyer à 16 ans comme manœuvre → au chômage, dit à l'officier de placement : « N'importe quoi, pourvu que je travaille seul et que j'aie la paix ! ». Débat en salle (Mansour, Céline, Fabienne, David) : risque de déterminisme et frontière très fine entre héritage sociologique/culturel et vécu subjectif intrafamilial.",
            auteurs: ["Anne Roe (1956)"],
            conceptsCles: ["Relations familiales précoces", "Enfants acceptés vs évités", "Cas clinique de Robert", "Déterminisme vs vécu subjectif"],
          },
          {
            titre: "Variables psychologiques (Holland — RIASEC) & sociocognitives (Gottfredson)",
            contenu:
              "Dans une perspective adéquationniste, John L. Holland couple 6 types de personnalité (intérêts professionnels) à 6 environnements de travail (hexagone RIASEC : Réaliste, Investigateur, Artistique, Social [psychologue praticien S/I], Entreprenant, Conventionnel), mesurés par l'Inventaire des Préférences Vocationnelles. L'étude de Pr. Lagabrielle (avec une doctorante) confirme que même en situation de crise/chômage, les personnes en reconversion continuent majoritairement à choisir leur formation selon leurs intérêts RIASEC. Dans les années 1980, Linda Gottfredson articule 6 facteurs (sexe, classe sociale, niveau intellectuel + intérêts, compétences, valeurs) dans une carte cognitive des professions (Prestige × Sexe) guidant la circonscription (élimination progressive des métiers incompatibles avec l'image de soi) et le compromis.",
            auteurs: ["John L. Holland", "Linda Gottfredson (1981)"],
            conceptsCles: ["Modèle hexagonal RIASEC", "Congruence personne-environnement", "Carte cognitive Prestige × Sexe", "Circonscription & Compromis"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Les Approches Développementales : Eli Ginzberg, Étude Bernadette Dumora & Donald Super",
        points: [
          {
            titre: "Eli Ginzberg (1950) & Étude quasi-expérimentale de Bernadette Dumora",
            contenu:
              "Eli Ginzberg modélise la genèse continue du choix de métier en 3 périodes : (1) Choix fantaisistes (< 11 ans : plaisir immédiat à 4–5 ans [Jacques Martin], lien choix-conséquence à 9–10 ans, évasion grandiose à 10–11 ans) ; (2) Choix provisoires (11–17 ans : intérêts → capacités au collège → valeurs → transition à 17 ans, cible historique de l'ADVP) ; (3) Choix réalistes (> 17 ans : exploration → cristallisation → spécification). Pr. Lagabrielle illustre le poids précoce du milieu social par l'étude quasi-expérimentale de Bernadette Dumora (Université de Bordeaux) : à bulletin scolaire strictement identique (~9/20) en fin de 3e sous le prénom mixte « Dominique », le garçon de parents cadres/médecins passe en seconde générale tandis que le garçon de milieu populaire est orienté en lycée professionnel.",
            auteurs: ["Eli Ginzberg (1950)", "Bernadette Dumora"],
            conceptsCles: ["Choix fantaisistes / provisoires / réalistes", "Étude quasi-expérimentale « Dominique »", "Inégalités sociales d'orientation"],
          },
          {
            titre: "Donald Super (1957–1980) : Stades, Critique de la linéarité, Maturité, Adaptabilité & Arc-en-ciel",
            contenu:
              "Donald Super structure le développement vocationnel en 4 grands stades (× 3 sous-stades) : Exploration → Établissement → Maintien → Désengagement, réactivés tout au long de la vie lors d'événements marquants (Life Events). Critique contemporaine majeure : le modèle initial est trop linéaire ; aujourd'hui, un sujet peut s'établir, se désengager vite et revenir plusieurs fois en exploration. Deux concepts centraux — maturité vocationnelle (préparation à la décision) et adaptabilité de carrière (faire face aux exigences changeantes en équilibrant ses rôles) — s'articulent dans l'Arc-en-ciel du cours de la vie (Life-Career Rainbow). L'AD pour le Cours 12 consiste à remplir l'Inventaire des Préoccupations de Carrière (Dupont, Gingras & Tétreau).",
            auteurs: ["Donald Super (1957, 1980)", "Dupont, Gingras & Tétreau"],
            conceptsCles: ["4 stades de carrière & Life Events", "Critique de la linéarité", "Maturité vocationnelle & Adaptabilité", "Arc-en-ciel du cours de la vie"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Activités Distantes — Sélection Professionnelle (Diaporama Lagabrielle / Laberon & Étude 2005)",
        points: [
          {
            titre: "Définition (Karnas), Cadre légal (Code du travail) & Procédure en 5 phases (Sonia Laberon)",
            contenu:
              "Le psychologue en recrutement (souvent en cabinet ou libéral) est garant de la rigueur métrologique et de l'équité. Pour Karnas (2002), la sélection combine diagnostic (critères évalués pour eux-mêmes) et pronostic (adaptation au poste et potentialités). Quatre obligations légales s'imposent : pertinence (art. L. 1221-6), non-discrimination (art. L. 1132-1), transparence préalable et confidentialité. Sonia Laberon (De Boeck) modélise 5 phases : (1) Analyse du besoin et du poste (PAQ de McCormick, incidents critiques de Flanagan 1954, OptimHom d'Ernoult 2001) → prédicteurs (Peretti) ; (2) Stratégie/sourcing ; (3) Évaluation ; (4) Sélection/embauche ; (5) Concrétisation et Intégration (Lacaze & Perrot, 2010 — phase souvent négligée mais décisive).",
            auteurs: ["Sonia Laberon (De Boeck)", "Guy Karnas (2002)", "John C. Flanagan (1954)", "Delphine Lacaze & Serge Perrot (2010)"],
            conceptsCles: ["Diagnostic vs Pronostic", "Art. L. 1221-6 & L. 1132-1", "Procédure en 5 phases", "Analyse du poste (PAQ / Incidents critiques)"],
          },
          {
            titre: "Qualités métrologiques (Tab. 1.2) & Alerte empirique (Laberon, Lagabrielle & Vonthron, 2005)",
            contenu:
              "Les méta-analyses synthétisées par Laberon (Tab. 1.2) établissent la supériorité prédictive des tests d'aptitudes/Facteur G (.45–.54), des mises en situation/assessment centers (.37–.54) et de l'entretien structuré (.33–.63, Balicco 1997), contre une validité faible des entretiens non structurés et références (.10–.38) et nulle de la graphologie (.00–.09). Or l'étude comparative de Laberon, Lagabrielle & Vonthron (2005, PTO — 327 recruteurs vs 318 bilans de compétences) révèle que malgré des finalités opposées (Lemoine, 2002 : réciprocité vs expertise dissymétrique), les praticiens sur-utilisent les mêmes outils génériques : 93,4 % de tests de personnalité en BC, 95,1 % de références, et 82,8 % de graphologie pour les cadres (dont 76,3 % chez les recruteurs formés en psychologie !), tandis que les mises en situation restent rares en BC (17,9 %).",
            auteurs: ["Sonia Laberon, Christine Lagabrielle & Anne-Marie Vonthron (2005)", "Christian Balicco (1997)", "Claude Lemoine (2002)"],
            conceptsCles: ["Fidélité inter-évaluateurs & Validité prédictive", "Sur-utilisation des tests de personnalité", "Scandale empirique de la graphologie (82,8 %)", "Relation de réciprocité vs expertise"],
          },
        ],
      },
      {
        numero: "5",
        titre: "Ressource Jointe — Évaluation de Formation (Gilibert & Gillet, 2010) & Pont Psychosocial",
        points: [
          {
            titre: "Limites des happy sheets & 4 grands modèles d'évaluation (Kirkpatrick, CIRO, Kraiger, Beech & Leather)",
            contenu:
              "80 % des entreprises évaluant une formation se limitent à la satisfaction à chaud (happy sheets) et 2,5 % au ROI. Pourtant, Alliger & Janak (1994) montrent que les 4 niveaux de Kirkpatrick (Réaction, Apprentissage, Comportement, Résultats) sont quasi indépendants : la satisfaction ne prédit ni l'apprentissage (r = 0,07) ni le transfert (r = 0,05), alors qu'Arthur et al. (2003) montrent que l'apprentissage est le niveau le plus sensible. Les modèles suivants enrichissent le cadre : CIRO (Warr, Bird & Rackham, 1970 : Contexte, Input, Réactions, Output) + ROI (Hamblin/Phillips, coût horaire fragile ×37) ; Kraiger, Ford & Salas (1993 : acquis cognitifs, conatifs, affectifs) ; et synthèse intégrative de Beech & Leather (2006 : 5 niveaux articulant mesures à chaud et à froid, avant/après et groupe témoin, Spector 2006).",
            auteurs: ["Daniel Gilibert & Isabelle Gillet (2010)", "Donald L. Kirkpatrick (1959, 2007)", "Alliger & Janak (1994)", "Kurt Kraiger et al. (1993)", "Beech & Leather (2006)"],
            conceptsCles: ["Happy sheets (r = 0,07)", "Modèle Kirkpatrick (4 niveaux)", "CIRO & ROI", "Mesures à chaud vs à froid"],
          },
          {
            titre: "Discussion psychosociale (Erreur fondamentale, Effet internalisant & Évaluation circulaire) — Pont avec M. Valls",
            contenu:
              "En écho direct au Cours 10 de M. Francis Valls, Gilibert & Gillet (2010) dénoncent la dérive dispositionnalisante (erreur fondamentale d'attribution) des évaluations centrées uniquement sur les variables individuelles du stagiaire (motivation, SEP, personnalité), qui occultent l'environnement organisationnel (Castra, 1994/2003 ; Hertenstein, 2001). Les formations exercent surtout un effet internalisant (Beauvois & Le Poultier, 1986 ; Dubois, 1988) qui augmente satisfaction et sentiment de contrôle sans prédire réussite aux examens ni insertion (Gilibert et al., 2008). Solution : reconnaître la pluralité des buts des acteurs (stagiaires, commanditaires, prestataires — Michalski & Cousins, 2001) par une évaluation circulaire (Dejean, 2002) médiatisée par un psychologue du travail extérieur.",
            auteurs: ["Daniel Gilibert & Isabelle Gillet (2010)", "Denis Castra (1994, 2003)", "Jean-Léon Beauvois & François Le Poultier (1986)", "Michalski & Cousins (2001)", "Dejean (2002)"],
            conceptsCles: ["Vision dispositionnalisante / Erreur fondamentale", "Effet internalisant sans pouvoir prédictif", "Pluralité des enjeux d'acteurs", "Évaluation circulaire"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Modèle Typologique Hexagonal RIASEC (John L. Holland — Perspective Adéquationniste)",
        description: "Couplage de 6 types de personnalité (intérêts professionnels) à 6 environnements de travail congruents (Cours 11, 00:50:19 → 01:03:39).",
        colonnes: ["Type RIASEC", "Activités privilégiées & Aptitudes", "Traits / Valeurs & Aversions / Exemples"],
        lignes: [
          {
            axe: "R — Réaliste",
            valeurs: [
              "Manipulation d'objets, d'outils et de machines ; aptitudes manuelles, mécaniques et techniques.",
              "Sens pratique, persévérance (valeurs argent/statut). Évite le Social (pôle opposé). Ex. technicien, artisan, maçon.",
            ],
          },
          {
            axe: "I — Investigateur",
            valeurs: [
              "Goût pour la recherche physique, biologique ou culturelle ; analyse scientifique, mathématiques.",
              "Érudit, curieux, sens critique, indépendant. Évite persuasif, social, répétitif. Ex. chercheur, scientifique.",
            ],
          },
          {
            axe: "A — Artistique",
            valeurs: [
              "Activités libres, non systématiques, créatives (musique, écriture, langage, création).",
              "Expressif, original, intuitif, non conformiste. Évite l'ordonné / Réaliste (y serait malheureux).",
            ],
          },
          {
            axe: "S — Social",
            valeurs: [
              "Travailler avec autrui dans une visée éducative, d'aide ou curative ; relations interpersonnelles.",
              "Serviable, empathique, généreux, idéaliste, coopératif. Évite le Réaliste. Ex. psychologue praticien (S/I), enseignant.",
            ],
          },
          {
            axe: "E — Entreprenant",
            valeurs: [
              "Interaction avec autrui orientée vers le gain économique : persuader, convaincre, diriger, manager.",
              "Charismatique, sociable, ambitieux, extraverti, optimiste. Aversion pour le purement analytique. Ex. commercial, manager.",
            ],
          },
          {
            axe: "C — Conventionnel",
            valeurs: [
              "Manipulation structurée de données, dossiers, classification, chiffres et bureautique.",
              "Conformiste, ordonné, consciencieux, efficace, rigoureux. Moins tourné vers l'expression libre. Ex. comptable, administratif.",
            ],
          },
        ],
      },
      {
        titre: "Qualités Métrologiques en Sélection (Laberon, Tab. 1.2) vs Réalité Empirique (Laberon et al., 2005)",
        description: "Confrontation des validités scientifiques prédictives et des pratiques réelles observées auprès de 327 recruteurs et 318 bilans de compétences.",
        colonnes: ["Méthode d'évaluation", "Fidélité & Validité prédictive (Tab. 1.2)", "Constat empirique & préconisation clinique"],
        lignes: [
          {
            axe: "Tests d'aptitudes / Facteur G",
            valeurs: [
              "Fidélité très élevée (.61–.98) · Validité très élevée (.45–.54).",
              "Excellents prédicteurs quel que soit le poste (Salgado, 2001) ; utilisés à 84 % en BC et 82,7 % chez les recruteurs psy.",
            ],
          },
          {
            axe: "Mises en situation / Assessment centers",
            valeurs: [
              "Fidélité élevée (.60–.99) · Validité élevée (.37–.54).",
              "Parmi les plus valides, mais méthodologie lourde : très rares en BC (17,9 %) et ciblées surtout sur les ouvriers (67,9 %).",
            ],
          },
          {
            axe: "Entretien structuré vs non structuré",
            valeurs: [
              "Structuré : .33–.63 (Balicco, 1997) vs Non structuré : .10–.38.",
              "Outil universel (100 % recrutement / 97,2 % BC) : plus il est structuré et ancré dans l'analyse du poste, plus sa validité monte.",
            ],
          },
          {
            axe: "Questionnaires de personnalité",
            valeurs: [
              "Fidélité élevée (.51–.91) · Validité modérée (.11–.40).",
              "Sur-utilisés (93,4 % BC ; 73,9 % cadres vs 45,6 % ouvriers) : à associer à d'autres outils, jamais en réflexe mécanique (« pas pour un maçon ! »).",
            ],
          },
          {
            axe: "Références & Graphologie / Projectifs",
            valeurs: [
              "Références : faible (.10–.26) · Graphologie : très faible / nulle (.00–.09).",
              "Scandale déontologique : 95,1 % de références et 82,8 % de graphologie pour les cadres (dont 76,3 % de recruteurs psy !) malgré validité nulle.",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne pas opposer de façon absolue approches différentielles et développementales",
        erreurCourante:
          "Présenter les approches différentielles (Roe, Holland) et développementales (Ginzberg, Super) comme deux camps irréconciliables s'excluant mutuellement.",
        rectificationAttendue:
          "Nuancer avec Pr. Lagabrielle (réponse à Céline, 00:24:08) : elles s'opposent sur le plan théorique (différences individuelles/adaptation vs processus temporel par stades), mais fournissent des informations très complémentaires dans la pratique d'orientation.",
        contexte: "PST123 Cours 11 — Repères historiques Roe (1956) vs Super (1957)",
      },
      {
        titre: "Critiquer la linéarité initiale du modèle de Donald Super",
        erreurCourante:
          "Décrire les 4 stades de Super (Exploration → Établissement → Maintien → Désengagement) comme un escalator chronologique irréversible lié à l'âge.",
        rectificationAttendue:
          "Souligner la critique contemporaine : face aux carrières atypiques (horizontales, en spirale, en étoile) et aux turning points (Hughes), un adulte peut s'établir, se désengager vite et revenir plusieurs fois en exploration (recyclage des stades et Life Events).",
        contexte: "PST123 Cours 11 — Modèle de Donald Super (01:25:28 → 01:29:00)",
      },
      {
        titre: "Bannir l'automatisme psychométrique et la graphologie en recrutement",
        erreurCourante:
          "Croire que faire passer systématiquement un test de personnalité ou une analyse graphologique professionnalise un recrutement.",
        rectificationAttendue:
          "Appuyer la critique sur Laberon, Lagabrielle & Vonthron (2005) et Tab. 1.2 : choisir des méthodes à haute validité prédictive adaptées à l'analyse préalable du poste (tests d'aptitudes, entretien structuré, mises en situation), dans le respect de L. 1221-6 et L. 1132-1.",
        contexte: "PST123 Cours 11 — Ouverture (00:02:49) & AD Sélection professionnelle",
      },
      {
        titre: "Dépasser les happy sheets et éviter le biais dispositionnalisant en évaluation de formation",
        erreurCourante:
          "Évaluer l'efficacité d'une formation uniquement par la satisfaction des stagiaires à la sortie ou mesurer uniquement leur motivation individuelle.",
        rectificationAttendue:
          "Citer Alliger & Janak (1994 : r = 0,07 satisfaction/apprentissage) et Beech & Leather (2006 : mesures à chaud et à froid, avant/après + groupe témoin), tout en évitant l'erreur fondamentale et l'effet internalisant dénoncés par Gilibert & Gillet (2010).",
        contexte: "PST123 Cours 11 — Ressource Gilibert & Gillet (2010) en pont avec M. Valls",
      },
    ],
    transcriptionIntegraleVerbatim: `— TRANSCRIPTION SÉLECTIVE DES VERBATIMS D'OR & REPÈRES HORODATÉS (1h33m51s · 195 séquences) —

[1. Alerte Clinique sur les Outils de Sélection & Secteur de l'Orientation]
[00:02:49] PR. CHRISTINE LAGABRIELLE : « On entend beaucoup les psychologues praticiens dire qu'il faut personnaliser la relation et l'investigation psychologique, et puis l'étude a montré qu'on utilisait, quel que soit le champ, des méthodes qu'on connaissait et qui n'étaient pas forcément les plus adaptées. Je ne suis pas sûre qu'un test de personnalité soit la première chose à dégainer si on veut recruter un maçon, par exemple. Il faut être précautionneux dans ces moments cruciaux pour les personnes qui cherchent un emploi. »
[00:15:58] PR. CHRISTINE LAGABRIELLE : « Parfois, ce n'est pas l'emploi qui est problématique, mais les conditions d'emploi ou la structure dans laquelle se déploie cet emploi : en recevant des personnes en souffrance qui veulent changer de métier, on se rend compte que c'est plutôt un changement de structure ou d'entreprise qu'il faudrait plutôt qu'un changement de métier. »

[2. Repères Historiques, Complémentarité Paradigmatique & Turning Points]
[00:17:26] PR. CHRISTINE LAGABRIELLE : « Frank Parsons en 1909, c'est le nom que vous devez connaître parce que c'est le père de la psychologie de l'orientation, avec le fameux modèle de l'appariement et sa triade : connaissance de soi, connaissance du monde professionnel et raisonnement éclairé. »
[00:24:08] PR. CHRISTINE LAGABRIELLE (réponse à Céline) : « Est-ce que les approches différentialiste (Roe) et développementale (Super) s'opposent ou sont complémentaires ? On peut répondre les deux : théoriquement elles s'opposent, mais dans la pratique elles apportent des informations très complémentaires — un test d'un côté, l'inventaire des préoccupations de carrière de l'autre. »
[00:35:14] PR. CHRISTINE LAGABRIELLE : « Aujourd'hui on parle de carrières horizontales, en spirale, en étoile, ou avec des turning points — des bifurcations à angle droit, dont Everett Hughes a parlé. »

[3. Approches Différentielles : Vouillot, Tokenisme, Cas « Robert » (Roe), RIASEC & Gottfredson]
[00:37:41] PR. CHRISTINE LAGABRIELLE : « Quand des femmes investissent une profession, on voit cette profession baisser en salaire. Et si on ne veut pas transmettre du stéréotype, il ne faut pas dire "métiers de femmes", mais "métiers majoritairement occupés par des femmes". »
[00:41:33] PR. CHRISTINE LAGABRIELLE (cas de « Robert », Anne Roe) : « Devant l'officier de placement, Robert a cette expression spontanée : "N'importe quoi, pourvu que je travaille seul et que j'aie la paix." La préférence de Robert serait-elle reliée à la relation qu'il a eue avec ses parents ? »
[00:49:20] PR. CHRISTINE LAGABRIELLE : « Le tokenisme, c'est quand il y a trois femmes dans une grande école où il n'y a que des hommes et qu'on dit : "Vous voyez, c'est ouvert à tous !" Il faut se méfier des petites minorités utilisées stratégiquement pour faire croire à un principe qui n'existe pas. »
[00:50:19] PR. CHRISTINE LAGABRIELLE : « Avec une thésarde, on avait testé si les personnes en situation de crise ou de chômage qui se reconvertissent choisissent leur formation selon le contexte ou selon leurs intérêts RIASEC : nous avions montré qu'elles continuaient majoritairement à choisir via leurs intérêts. »

[4. Approches Développementales (Dumora, Super) & Éclairage Examen PST123]
[01:22:39] PR. CHRISTINE LAGABRIELLE (étude Bernadette Dumora) : « Même bulletin scolaire limite à neuf et quelques en fin de troisième, on changeait juste le sexe ("Dominique") et la profession des parents : le garçon de milieu social favorisé passait en seconde générale, alors que le garçon de milieu populaire avec les mêmes résultats était orienté vers le lycée professionnel. »
[01:26:37] PR. CHRISTINE LAGABRIELLE : « Le modèle initial de Super est une perspective complètement linéaire ; or aujourd'hui on remet en question cette linéarité : je peux être en exploration, essayer de m'établir, revenir dans l'exploration et me désengager très vite. »
[01:31:51] PR. CHRISTINE LAGABRIELLE (réponse à Céline sur l'examen PST123, 3h) : « Je dois me coordonner avec Prisca, Éric et Francis, donc je n'ai pas encore la réponse définitive. Ce qui aurait le plus de sens serait trois petites questions par thématique : une sur les débuts du cours / outils, une sur l'identité professionnelle (peut-être une petite étude de cas), et une sur les secteurs d'intervention à visée pratique fondée sur la théorie. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 11 (Pr. Christine Lagabrielle)",
        auteur: "Pr. Christine Lagabrielle & Auditeurs Cnam (Plateforme PST)",
        annee: "8 décembre 2026",
        remarque:
          "Synthèse Bento haute rigueur en 5 pages équilibrées : orientation professionnelle (missions, Parsons, INOP, 5 phases, Vouillot, Roe/Robert, Holland RIASEC, Gottfredson, Ginzberg, Dumora, Super, débats en salle), AD Sélection professionnelle (diaporama Laberon + étude 2005) et ressource Évaluation de formation (Gilibert & Gillet, 2010).",
        url: "/docs/PST123_Cours_11_Synthese_Lagabrielle.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 11 (Pr. Christine Lagabrielle)",
        auteur: "Pr. Christine Lagabrielle & Auditeurs Cnam",
        annee: "8 décembre 2026",
        remarque:
          "Retranscription intégrale épurée des 195 séquences SRT (1h33m51s, 14 pages) structurée en 5 chapitres chronologiques.",
        url: "/docs/PST123_Cours_11_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "Psychologie du conseil en orientation",
        auteur: "Isabelle Olry-Louis, Vincent Guillon & Even Loarer (dir.)",
        annee: "2013 (De Boeck)",
        remarque:
          "1er ouvrage de référence recommandé en séance : très pratique par publics (salariés faiblement qualifiés, handicap, VAE/portfolio, transitions adolescentes).",
      },
      {
        titre: "Psychologie de l'orientation tout au long de la vie : défis contemporains et nouvelles perspectives",
        auteur: "Valérie Cohen-Scali (dir., Cnam INETOP)",
        annee: "2021 (Dunod)",
        remarque:
          "2e manuel recommandé en séance : créativité, sens de la vie et du travail, compétence à s'orienter, développement humain durable.",
      },
      {
        titre: "Psychologie et recrutement : modèles, pratiques et normativités",
        auteur: "Sonia Laberon (dir.)",
        annee: "De Boeck (Support AD Diaporama 9 slides)",
        remarque:
          "Ouvrage de référence ayant inspiré le diaporama officiel Sélection professionnelle (procédure en 5 phases, cadre légal, tableau 1.2 des qualités métrologiques).",
      },
      {
        titre: "Examen des pratiques d'évaluation en recrutement et en bilan de compétences",
        auteur: "Sonia Laberon, Christine Lagabrielle & Anne-Marie Vonthron",
        annee: "2005 (Psychologie du Travail et des Organisations, 11, 3–14)",
        remarque:
          "Article AD officiel comparant 327 recruteurs et 318 bilans de compétences : alerte contre la généralisation des tests de personnalité et l'usage massif de la graphologie chez les cadres.",
      },
      {
        titre: "Revue des modèles en évaluation de formation : approches conceptuelles individuelles et sociales",
        auteur: "Daniel Gilibert & Isabelle Gillet",
        annee: "2010 (Pratiques Psychologiques, 16, 217–238)",
        remarque:
          "Ressource jointe : critique des happy sheets (Alliger & Janak, 1994), modèles Kirkpatrick/CIRO/Kraiger/Beech & Leather et mise en garde psychosociale contre l'erreur fondamentale et l'effet internalisant.",
      },
    ],
  },
  {
    id: "pst123-s12",
    moduleKey: "pst123",
    moduleLabel: "PST123 — Le psychologue, le travail et l'emploi",
    numeroSeance: 12,
    titre: "Modèles Déterministes Adultes (Super/IPCA, Levinson, Riverin-Simard) & Dispositifs d'Orientation (KSAOs, ADVP, BC, Entretiens, Récits de Vie)",
    sousTitre:
      "Secteur Orientation professionnelle (2/2) : cadrage examen 3 questions (Prisca Lutumba), débriefing AD IPCA, modèles déterministes vs transitions/chaos (Gingras 2005), KSAOs/Facteur G, ADVP, Bilan de compétences (Gaudron & Croity-Belz 2005), posture « Tenir conseil » (Lhotellier 2004) et récits de vie",
    enseignant: "Pr. Christine LAGABRIELLE (Professeure de Psychologie du Travail)",
    dateSeance: "Vendredi 11 décembre 2026 (18h00 – 19h30)",
    format: "webconference",
    dureeEnregistrement: "1 h 38 min 31 s (205 séquences SRT)",
    resumeExecutif: [
      "Organisation & confirmation examen PST123 : Dr. Prisca Lutumba reprend la coordination générale de l'UE ; accord de principe (soumis aux collègues) pour 3 questions correspondant aux 3 grandes sections du programme (métier/outils, identité, grands secteurs).",
      "Débriefing AD IPCA & Modèles déterministes de Donald Super : Inventaire des Préoccupations de Carrière (Dupont, Gingras & Tétreau, 1991 ; adapté de l'ACCI 1988 : 60 items en 4 stades × 3 sous-stades + item 61 sur le changement → minicycles ; étalonnage AFPA N = 1 414). Mise en garde contre la lecture littérale des scores via le cas clinique en direct de Mansour (ESN anglo-saxonne : score « désengagement » traduisant une quête d'innovation/sens vers RH/QVT) et référence à Évelyne Fouquereau (transition retraite, ateliers Gaz de Bordeaux).",
      "Levinson, Neugarten, Riverin-Simard & 3e approche (Transitions / Chaos de carrière) : Daniel Levinson (40 hommes, The Seasons of a Man's Life, alternance stabilité/transitions), Bernice Neugarten (mitan de vie 40–45 ans & frises), Danielle Riverin-Simard (786 adultes québécois, 3 temporalités présent/−5 ans/+5 ans, voyage interplanétaire) ; sortie contemporaine des âges vers les événements/transitions et le chaos vocationnel (réussite devenue subjective) — enrichi par Marcelle Gingras (2005 : 10 facteurs de Niles, Savickas, Hall, Gysbers, Vondracek, Patton & McMahon).",
      "Dispositif 1 — Approche prédictive (Paradigme Prédicteur–Critère / KSAOs) : 4 familles de prédicteurs — Personnalité (Holland, Big Five/OCEAN, Jean-Luc Bernaud), Intérêts (Dewey/Claparède, Vrignaud/Bernaud, André Botteman & l'anecdote de la mobylette en mission locale ; valeurs Schwartz/Perron), Compétences (Chomsky 1972, Gilbert, Le Boterf, Parlier, EVECOS ; actualisées en situation ; vigilance sur soft skills/habiletés) et Aptitudes cognitives (mémoire, logique, célérité perceptive, cubes de Kohs → Facteur G = prédicteur le plus robuste ; IPV).",
      "Dispositif 2 — Méthode ADVP (Pelletier, Bujold & Noiseux, Univ. Laval) : Passage d'une logique diagnostique à une logique éducative sur temps long (dès le collège vs urgence Parcoursup) en 4 étapes non linéaires : Exploration (enquêtes métiers, photolangage), Cristallisation (tri/gril des réalités familiales), Spécification (tamis du marché/faisabilité : cas pilote myope & étudiante aveugle guide touristique) et Réalisation.",
      "Dispositif 3 — Bilan de Compétences (Loi 1991, Claude Lemoine) & 14 processus psychologiques (Gaudron & Croity-Belz, 2005) : 3 phases (Préliminaire : volontariat strict, analyse demande, contrat/confidentialité ; Investigation : parcours, tests avec accord dont QMA d'Aubret, analyse conjointe ; Conclusion : synthèse écrite valorisante + axes de progrès). Revue empirique complète : rapport à soi (Lévy-Leboyer, SEP/agentivité Bandura & François, norme d'internalité Beauvois/Castra, emprise analytique Lemoine, double transaction Dubar, Aubret) et milieu social (Revuz, Pralong/Clot, système des activités Curie, Vonthron & Lagabrielle 2003 sur l'ACCI, Saint-Jean/Mias, Castra & Valls, 4 stades inconscients Clavier).",
      "Dispositif 4 — Typologie des Entretiens, « Tenir conseil » (Lhotellier, 2004) & Récits de vie : 6 formats (non directif Rogers, semi-directif, directif/structuré le plus valide scientifiquement, conseil/CEP, explicitation Vermersch pour VAE, positionnement AFPA vs Poitou-Charentes). Alexandre Lhotellier (2004) réfute la prescription experte (Piéron 1954) : « tenir conseil = délibérer pour agir » (3 axes : communication dialogique, travail du temps, travail du sens). Récits de vie en 6 étapes (Ricœur, Daniel Bertaux, Voyer pour les intermittents ; parallèle avec Yves Clot sur le non-dit → plusieurs séances) et métaphore de la « trousse à outils ».",
    ],
    modalitesExamen: {
      session1Date: "Février 2027 (épreuve globale PST123 de 3h00)",
      session2Date: "Session 2 selon calendrier officiel Cnam",
      duree: "3 heures (piste confirmée : 3 questions sur les 3 grandes sections du programme)",
      format: "Coordination reprise par Dr. Prisca Lutumba ; accord de principe avec Pr. Lagabrielle pour 3 questions couvrant (1) Métier & outils, (2) Identité, (3) Grands secteurs (Orientation, Sélection, Formation)",
      optionsAuChoix: [
        "Articuler les 3 approches de l'orientation (Différentielle · Développementale déterministe · Transitionnelle/Systémique) avec des preuves empiriques (Dumora, Vonthron & Lagabrielle 2003, Laberon 2005, Gilibert & Gillet 2010).",
        "Confronter logique diagnostique/prescriptive (Piéron 1954, tests prédictifs KSAOs/Facteur G) et logique éducative/dialogique (ADVP, Bilan de compétences, Tenir conseil de Lhotellier, récits de vie).",
      ],
      recommandationsNotation:
        "Confirmation officielle à venir par mail de Dr. Prisca Lutumba. En copie, distinguer rigoureusement tests et questionnaires, adopter une posture critique sur la norme d'internalité et ne jamais interpréter un score psychométrique de manière mécanique sans analyse clinique.",
    },
    consignesOralesProf: [
      {
        titre: "Lecture d'approfondissement : Marcelle Gingras (2005) sur l'orientation tout au long de la vie",
        typeTravail: "lecture",
        consigneExacte:
          "Lire l'article déposé sur Moodle de Marcelle Gingras (2005), « L'orientation tout au long de la vie : une réalité incontournable du développement de carrière des adultes » (PTO, 11, pp. 115–128), en complément du modèle de Super, de l'Arc-en-ciel et des approches systémiques (Gysbers, Vondracek, Patton & McMahon).",
        echeance: "Avant l'examen PST123 (Février 2027)",
        modaliteRendu: "Lecture de consolidation du bloc Orientation",
        recommandationsProf:
          "Retenir les schémas de l'Arc-en-ciel de Super et la théorie des systèmes de Patton & McMahon ainsi que le passage aux approches constructivistes.",
      },
      {
        titre: "Ressources complémentaires déposées : Gaudron & Croity-Belz (2005) & Lhotellier (2004)",
        typeTravail: "lecture",
        consigneExacte:
          "Mobiliser les deux articles joints sur le bilan de compétences (Gaudron & Croity-Belz, 2005 — incluant l'étude Vonthron & Lagabrielle 2003) et sur la posture de conseil (Alexandre Lhotellier, 2004 — « Tenir conseil n'est pas donner des conseils »). Possibilité de demander par mail à Pr. Lagabrielle son diaporama dédié aux modèles des transitions.",
        echeance: "Révision continue Semestre 1",
        modaliteRendu: "Appui bibliographique pour la copie d'examen PST123",
        recommandationsProf:
          "Approfondir la notion de position de parole incarnée (entretien d'explicitation de Vermersch) et l'ouvrage de Daniel Bertaux sur le récit de vie.",
      },
    ],
    syntheseSections: [
      {
        numero: "1",
        titre: "Modèles déterministes adultes & Débriefing de l'AD IPCA (Super, Levinson, Neugarten, Riverin-Simard)",
        points: [
          {
            titre: "L'IPCA (Dupont, Gingras & Tétreau, 1991) et les 4 stades / 12 sous-stades de Donald Super",
            contenu:
              "Issu de l'ACCI (Super, Thompson & Lindeman, 1988), l'IPCA (60 items en 4 stades × 3 sous-stades de 5 items [scores 5–25 par étape, 15–75 par stade, total 60–300 ; étalonnage N = 1 414 AFPA] + item 61 sur le changement) opérationnalise Exploration (cristallisation, spécification, actualisation), Établissement (stabilisation, consolidation, avancement), Maintien (holding, updating, innovation) et Désengagement (ralentissement, planification retraite — Évelyne Fouquereau / Gaz de Bordeaux —, vie de retraité). L'item 61 active les minicycles de reconversion ; l'Arc-en-ciel (9 rôles) rappelle l'interaction permanente avec le hors-travail.",
            auteurs: ["Donald Super (1957–1996)", "Dupont, Gingras & Tétreau (1991)", "Évelyne Fouquereau"],
            conceptsCles: ["IPCA / ACCI", "Modèles déterministes", "Minicycles", "Holding / Updating / Innovation", "Arc-en-ciel"],
          },
          {
            titre: "Lecture clinique d'un profil IPCA : le cas en direct de Mansour (ESN anglo-saxonne)",
            contenu:
              "Cadre dans une grande ESN anglo-saxonne (imputabilité à la minute, périmètre réducteur, virages à 90° entre projets), Mansour obtient un score élevé en « désengagement » et souhaite glisser vers les RH / QVT. Pr. Lagabrielle illustre le danger d'une lecture mécanique : il ne s'agit pas d'un ralentissement de fin de carrière, mais d'une quête de sens, de renouvellement et d'innovation (minicycle). De même, le score total (question de Céline) reflète l'intensité globale des préoccupations de carrière.",
            conceptsCles: ["Interprétation clinique des scores", "Cas Mansour (ESN)", "Score total de préoccupations"],
          },
          {
            titre: "Levinson (1978), Neugarten, Riverin-Simard (1984) & 3e approche (Transitions / Chaos)",
            contenu:
              "Daniel Levinson (40 hommes de 4 professions interviewés 10–20h, The Seasons of a Man's Life + ouvrage posthume sur les femmes) modélise une alternance stabilité/transitions (22, 40–45, 65 ans) et rompt avec l'« âge adulte étalon » figé. Bernice Neugarten étudie le mitan de vie (40–45 ans) et les frises d'événements. Danielle Riverin-Simard (786 adultes québécois, 3 temporalités : présent/−5 ans/+5 ans) développe la métaphore des 3 planètes (école, travail, retraite) et les phases construites par les questions (23–27 atterrissage, 28–32 chemin prometteur, 33–37 course occupationnelle, 48–52 modification de trajectoire). Aujourd'hui émerge une 3e approche : événements/transitions comme moteur et chaos de carrière (réussite devenue subjective ; Miller & Form 1951 en précurseurs).",
            auteurs: ["Daniel Levinson (1978)", "Bernice Neugarten", "Danielle Riverin-Simard (1984)", "Miller & Form (1951)"],
            conceptsCles: ["Saisons de la vie", "Mitan de vie", "Voyage interplanétaire", "Approche transitionnelle", "Chaos de carrière"],
          },
        ],
      },
      {
        numero: "2",
        titre: "Enrichissement Ressource — Marcelle Gingras (2005) : L'orientation tout au long de la vie",
        points: [
          {
            titre: "Mutations contemporaines & redéfinition de la carrière adulte",
            contenu:
              "Dans PTO (2005, pp. 115–128), Marcelle Gingras synthétise le « chaos vocationnel » (Riverin-Simard, 1998), l'« immaturité de la vie adulte » (Boutinet, 1998), les 10 facteurs de Niles et al. (2002 : technologie, nouveau contrat social, carrières éclatées/protéiformes, jusqu'à 7 changements d'emploi), l'adaptabilité (Savickas, 1997) et la formule de Hall et al. (1996) : « The career is dead — Long live the career » (progression d'expériences et d'apprentissages tout au long de la vie ; Watts, 2001).",
            auteurs: ["Marcelle Gingras (2005)", "Niles et al. (2002)", "Mark Savickas (1997)", "Hall et al. (1996)", "Boutinet (1998)"],
            conceptsCles: ["Chaos vocationnel", "Carrière protéiforme", "Adaptabilité à la carrière"],
          },
          {
            titre: "Les 4 grands modèles adultes : Super, Gysbers, Vondracek & Patton–McMahon",
            contenu:
              "Gingras compare (1) Life-span, life-space de Super et al. (1996) ; (2) Life-career development holistique de Gysbers et al. (2000 : rôles, cadres, événements → aller au-delà de la demande explicite) ; (3) Approche contextuelle développementale de Vondracek et al. (1983, 1986 : intégration multi-niveaux, interaction dynamique, agent actif, facteur chance/probabilité) ; (4) Théorie des systèmes de Patton & McMahon (1999 : système individuel + contextuel social & sociétal + processus récurrent non linéaire, changement, chance) ouvrant sur le counseling constructiviste (Collin & Watts) et les 5 piliers européens (CEDEFOP, OCDE, AIOSP).",
            auteurs: ["Gysbers et al. (2000)", "Vondracek et al. (1983, 1986)", "Patton & McMahon (1999)", "Collin & Watts"],
            conceptsCles: ["Life-career development", "Approche contextuelle développementale", "Théorie des systèmes", "Facteur chance", "Constructivisme"],
          },
        ],
      },
      {
        numero: "3",
        titre: "Dispositifs (1 & 2) : Approche prédictive (KSAOs / Facteur G) & Méthode éducative ADVP",
        points: [
          {
            titre: "Paradigme Prédicteur–Critère : Personnalité, Intérêts, Compétences & Facteur G",
            contenu:
              "Dans le paradigme prédicteur–critère (KSAOs : Knowledge, Skills, Abilities, Other factors), on distingue tests (intelligence/aptitudes : mémoire, logique, célérité perceptive, verbal, cubes de Kohs → Facteur G = prédicteur le plus robuste de la performance ; IPV pour commerciaux) et questionnaires/échelles : personnalité (types Holland, traits Big Five/OCEAN, Jean-Luc Bernaud — corrélations variables), intérêts (Dewey & Claparède, Vrignaud & Bernaud, André Botteman « un jeune qui répare sa mobylette a des intérêts » — très prédictifs de la satisfaction et réussite), valeurs (Schwartz, Perron). Les compétences (Chomsky 1972, Gilbert, Le Boterf, Parlier, EVECOS) s'actualisent en situation ; rester critique face aux modes lexicales (soft skills, habiletés).",
            auteurs: ["Jean-Luc Bernaud", "Dewey & Claparède", "Pierre Vrignaud", "André Botteman", "Noam Chomsky", "Patrick Gilbert", "Guy Le Boterf"],
            conceptsCles: ["Paradigme prédicteur–critère (KSAOs)", "Big Five (OCEAN)", "Intérêts professionnels", "Cubes de Kohs & Facteur G", "Compétence en situation"],
          },
          {
            titre: "La méthode ADVP (Pelletier, Bujold & Noiseux, Univ. Laval) : 4 étapes éducatives",
            contenu:
              "Activation du Développement Vocationnel et Personnel : bascule d'une logique diagnostique vers une logique éducative sur temps long (dès le collège vs Parcoursup), centrée sur l'implication du sujet responsable de ses choix. 4 étapes avec allers-retours : (1) Exploration (curiosité, enquêtes métiers, photolangage) ; (2) Cristallisation (tri rationnel au gril des aptitudes et réalités familiales) ; (3) Spécification (tamis du marché et faisabilité : cas pilote myope, étudiante aveugle guide touristique) ; (4) Réalisation (plans d'action opératoires).",
            auteurs: ["Denis Pelletier", "Charles Bujold", "Gilles Noiseux"],
            conceptsCles: ["ADVP", "Logique éducative vs diagnostique", "Photolangage", "4 étapes ADVP"],
          },
        ],
      },
      {
        numero: "4",
        titre: "Dispositif (3) : Bilan de Compétences (Lemoine) & 14 Processus Psychologiques (Gaudron & Croity-Belz, 2005)",
        points: [
          {
            titre: "Cadre légal (Loi 1991) et les 3 phases cliniques du Bilan de compétences",
            contenu:
              "Inscrit au Code du travail en 1991 (décret 1992 ; Claude Lemoine, 2002/2005), le BC rend l'adulte actif et autonome en 3 phases : (1) Préliminaire (confiance, vérification du volontariat/volitif, analyse de la demande, contrat & confidentialité stricte du compte rendu vis-à-vis de l'employeur) ; (2) Investigation (parcours autobiographique, acquis, tests/questionnaires avec accord dont QMA d'Aubret chez ECPA/EAP, enquêtes — résultats analysés conjointement pour la réflexivité) ; (3) Conclusion (synthèse écrite valorisante + axes de progrès, difficultés traitées à l'oral, projet et plan d'action).",
            auteurs: ["Claude Lemoine (2002, 2005)", "Jacques Aubret"],
            conceptsCles: ["Loi 1991 Bilan de compétences", "3 phases du BC", "Analyse conjointe", "Confidentialité du compte rendu"],
          },
          {
            titre: "Les 14 processus psychologiques en jeu (Gaudron & Croity-Belz, 2005, PTO, pp. 101–114)",
            contenu:
              "Versant Rapport à soi (7) : image/estime de soi (Super, Lévy-Leboyer), SEP/agentivité (Bandura, SCCT Lent, François & Langelier), LOC et critique de la norme d'internalité (Rotter, Beauvois 1984, Michel 1993, risque excluant Castra 1996), autoconnaissance & emprise analytique (Lemoine : sujet analyste et non objet ; échelle EAAC), double transaction identitaire (Dubar 1991/1999), traitement de l'information (Wheeler & Janis, critique essentialiste Boursier), portefeuille de compétences (Aubret, 4 niveaux). Versant Milieu social (7) : rapport subjectif au travail (Revuz : Avoir/Être/Être avec/Faire & 3 opacités), signification des compétences (Pralong/Clot), système des activités & intersignification (Roques & Pailler, Curie, Malrieu), préoccupations de carrière (étude Vonthron & Lagabrielle 2003 via ACCI : baisse de l'exploration, maintien/établissement premiers), implication systémique (Saint-Jean/Mias : sens–contrôle–repères), conduites actives (Castra & Valls 1997, Ferrieux, Doutre) et 4 stades transférentiels inconscients (Clavier 2002).",
            auteurs: ["J.-P. Gaudron & S. Croity-Belz (2005)", "A.-M. Vonthron & C. Lagabrielle (2003)", "Jean-Léon Beauvois (1984)", "Claude Dubar (1991)", "Christine Revuz (1993)", "Clavier (2002)"],
            conceptsCles: ["Emprise analytique", "Norme d'internalité", "Double transaction identitaire", "Système des activités", "Étude Vonthron & Lagabrielle (2003)"],
          },
        ],
      },
      {
        numero: "5",
        titre: "Dispositif (4) : Typologie des Entretiens, « Tenir Conseil » (Lhotellier, 2004) & Récits de Vie",
        points: [
          {
            titre: "Les 6 types d'entretiens en orientation et formation",
            contenu:
              "Distinction des 3 formats de directivité — non directif (Carl Rogers, écoute bienveillante), semi-directif (guide thématique du BC), directif/structuré (le plus valide scientifiquement pour le recueil standardisé) — et des 3 entretiens spécialisés : conseil/CEP, explicitation (Pierre Vermersch : parole incarnée, précieux pour la VAE) et positionnement (AFPA : évaluer niveau/aptitudes pour éviter l'échec en formation — échange avec Charlotte, contre-exemple Poitou-Charentes / Ségolène Royal centré sur la motivation + pré-formation, et distinction apportée par Mansour avec le positionnement réglementaire de certification).",
            auteurs: ["Carl Rogers", "Pierre Vermersch"],
            conceptsCles: ["Non directif / Semi-directif / Directif", "Entretien d'explicitation (VAE)", "Entretien de positionnement (AFPA)"],
          },
          {
            titre: "Alexandre Lhotellier (2004) : « Tenir conseil n'est pas donner des conseils »",
            contenu:
              "Rupture radicale contre les mots-valises (coaching, counselling) et contre la prescription/verdict d'expert héritée du modèle médical — critique directe d'Henri Piéron (1954, p. 367 : vouloir « faire accepter un conseil utile » augmente l'impuissance de l'autre). Conseiller = « tenir conseil, délibérer pour agir » selon 3 axes : (1) Communication dialogique (Bakhtine, Varela : confrontation de points de vue et lutte pour le sens) ; (2) Travail du temps ; (3) Travail du sens (passer de l'histoire-récit à l'histoire-problème puis à la délibération éthique pour un agir sensé autonomisant). 4 chantiers de professionnalisation (« sport de combat », « Le pire n'est pas toujours sûr »).",
            auteurs: ["Alexandre Lhotellier (2004)", "Henri Piéron (1954, critiqué)", "Mikhaïl Bakhtine", "Francisco Varela", "Bertrand de Jouvenel"],
            conceptsCles: ["Tenir conseil vs donner des conseils", "Agir sensé", "Histoire-récit → Histoire-problème", "Communication dialogique"],
          },
          {
            titre: "Les Récits de vie (Identité narrative) & Métaphore finale de la « Trousse à outils »",
            contenu:
              "Approche psychosociologique visant à « se faire soi en se racontant » (Paul Ricœur, Daniel Bertaux). Parallèle clinique de Pr. Lagabrielle avec Yves Clot : comme l'activité réelle inclut ce qu'on ne fait pas, un récit inclut ce qu'on ne dit pas ou n'a pas pu dire → nécessité de plusieurs entretiens. Démarche en 6 étapes : (1) Objectif & cadre/alliance → (2) Écoute & recueil des turning points, ruptures, réussites, rencontres saillantes → (3) Frise temporelle (Neugarten) → (4) Analyse (fils conducteurs, valeurs, récurrences) → (5) Mise en cohérence (essentielle pour les intermittents en emploi, Voyer) → (6) Élaboration du projet. Conclusion : tous ces dispositifs forment une « trousse à outils » à agencer sur mesure.",
            auteurs: ["Paul Ricœur", "Yves Clot", "Daniel Bertaux", "Bernice Neugarten", "Voyer"],
            conceptsCles: ["Récits de vie", "Identité narrative", "Frise temporelle", "Intermittence en emploi", "Trousse à outils"],
          },
        ],
      },
    ],
    tableauxComparatifs: [
      {
        titre: "Les 4 grands modèles du développement de carrière adulte (Gingras, 2005 & Cours 12)",
        colonnes: ["Modèle & Auteurs", "Concepts & Architecture clés", "Apport pour le conseil adulte"],
        lignes: [
          {
            axe: "Life-span, Life-space (Super et al., 1996)",
            valeurs: [
              "Temps (maxicycle + minicycles), espace (9 rôles), personne ; Arc-en-ciel, adaptabilité et outil ACCI/IPCA.",
              "Articuler travail et hors-travail ; accompagner les minicycles lors de reconversions ou licenciements.",
            ],
          },
          {
            axe: "Life-career development (Gysbers et al., 2000)",
            valeurs: [
              "Approche holistique (rôles, cadres, événements modulés par genre/statut) → conscience de la carrière.",
              "Répondre aux phases critiques en allant au-delà de la demande explicite vers le besoin sous-jacent.",
            ],
          },
          {
            axe: "Contextuel développemental (Vondracek et al., 1983/1986)",
            valeurs: [
              "Intégration multi-niveaux, interaction dynamique personne/milieu, agent actif et facteur chance (probabilité).",
              "Interventions multidimensionnelles alliant continuité et changement face à un milieu imprévisible.",
            ],
          },
          {
            axe: "Théorie des systèmes (Patton & McMahon, 1999)",
            valeurs: [
              "Contenu (système individuel + social + sociétal) × Processus (récurrence non linéaire, changement, chance).",
              "Ouvre vers le counseling constructiviste (Collin & Watts) : co-construire du sens à partir de l'histoire de vie.",
            ],
          },
        ],
      },
      {
        titre: "Logique diagnostique/prédictive vs Logique éducative & dialogique en orientation",
        colonnes: ["Axe d'analyse", "Approche prédictive (KSAOs / Piéron 1954)", "Approche éducative & dialogique (ADVP / BC / Lhotellier / Récits)"],
        lignes: [
          {
            axe: "Posture du psychologue",
            valeurs: [
              "Expert évaluateur mesurant des prédicteurs pour pronostiquer la réussite ou « faire accepter un conseil utile ».",
              "Tiers accompagnant qui « tient conseil » (Lhotellier) et co-analyse les matériaux avec un sujet actif et responsable.",
            ],
          },
          {
            axe: "Outils privilégiés",
            valeurs: [
              "Tests cognitifs (Facteur G, cubes de Kohs), Big Five, inventaires d'intérêts (Holland, Botteman), entretiens structurés.",
              "ADVP (enquêtes, photolangage), BC (analyse conjointe, portefeuille), explicitation (Vermersch), récits de vie & frises.",
            ],
          },
          {
            axe: "Temporalité & Finalité",
            valeurs: [
              "Temps court d'évaluation/positionnement visant la validité prédictive ou l'adéquation homme–emploi/formation.",
              "Temps long (dès le collège ou plusieurs séances) visant l'autonomisation, l'agir sensé et la mise en cohérence.",
            ],
          },
        ],
      },
    ],
    rectificationsExamen: [
      {
        titre: "Ne jamais interpréter un score IPCA mécaniquement (Cas Mansour)",
        erreurCourante: "Lire un score élevé en « désengagement » à l'IPCA comme la preuve littérale d'un ralentissement de fin de carrière.",
        rectificationAttendue:
          "Tout score d'inventaire sert de support d'échange clinique : chez Mansour (cadre en ESN anglo-saxonne ayant « fait le tour du système »), le score traduit une quête de sens, d'innovation et un minicycle de reconversion vers les RH/QVT.",
        contexte: "Débriefing en direct de l'AD IPCA avec Mansour à 00:21:54–00:23:44.",
      },
      {
        titre: "Distinguer rigoureusement Tests et Questionnaires / Échelles",
        erreurCourante: "Qualifier de « tests » les inventaires de personnalité (Big Five), d'intérêts (Holland/Botteman) ou de valeurs (Schwartz/Perron).",
        rectificationAttendue:
          "Les tests mesurent l'intelligence et les aptitudes (avec bonnes/mauvaises réponses → Facteur G, prédicteur le plus robuste) ; la personnalité, les intérêts et les valeurs se mesurent par questionnaires ou échelles (sans bonne réponse).",
        contexte: "Rappel méthodologique de Pr. Lagabrielle à 01:00:53–01:01:53.",
      },
      {
        titre: "Tenir conseil (Lhotellier) ≠ Donner des conseils (Piéron 1954)",
        erreurCourante: "Définir le conseil en orientation comme une prescription d'expert ou une recommandation que le psychologue doit « faire accepter ».",
        rectificationAttendue:
          "Avec Alexandre Lhotellier (2004), réfuter le modèle médical/prescriptif de Piéron (1954) qui accroît l'impuissance de l'autre : conseiller, c'est tenir conseil — une délibération dialogique (histoire-récit → histoire-problème) fondant un agir sensé.",
        contexte: "Ressource officielle Lhotellier (2004, pp. 1–3) articulée à l'entretien de conseil / CEP.",
      },
      {
        titre: "Vigilance critique sur la norme d'internalité en Bilan de compétences",
        erreurCourante: "Présenter l'augmentation de l'internalité en fin de bilan de compétences comme un effet univoquement positif.",
        rectificationAttendue:
          "Citer la critique psychosociale (Beauvois 1984 ; Michel 1993 ; Castra 1996 dans Gaudron & Croity-Belz 2005) : convaincre les publics en échec qu'ils sont seuls responsables de leur sort rend les pratiques de bilan potentiellement excluantes.",
        contexte: "Synthèse empirique Gaudron & Croity-Belz (2005, p. 105) sur le Locus of Control et la norme d'internalité.",
      },
      {
        titre: "Récits de vie : le non-dit exige plusieurs séances (parallèle Clot)",
        erreurCourante: "Réduire le récit de vie à un entretien unique de recueil biographique passif.",
        rectificationAttendue:
          "Comme Yves Clot le montre pour l'activité réelle, un récit comporte ce qu'on ne dit pas ou n'a pas pu dire : plusieurs séances avec alliance, frise temporelle et relecture co-construite sont nécessaires pour élaborer une cohérence.",
        contexte: "Exposé de Pr. Lagabrielle sur les récits de vie à 01:29:33–01:33:52.",
      },
    ],
    transcriptionIntegraleVerbatim: `[1. Confirmation Examen PST123 & Interprétation clinique de l'IPCA (Cas Mansour)]
[00:01:52] PR. LAGABRIELLE : « Avec Prisca [Lutumba], on a discuté des modalités d'évaluation qu'on va soumettre à tous les collègues et on était assez d'accord pour répartir les trois questions en fonction des trois grandes sections qu'on avait déterminées au départ. C'est elle qui vous avertira et vous donnera les éléments concrets sur l'examen. »
[00:23:17] PR. LAGABRIELLE : « Mansour, vous n'êtes pas forcément en période de ralentissement. Vous êtes plutôt en période de recherche de sens ou d'activité nouvelle dont vous disiez : une innovation. »

[2. Rupture des modèles adultes & Ouverture vers le chaos de carrière]
[00:33:56] PR. LAGABRIELLE : « Les premiers modèles s'intéressaient au développement de l'enfance, de l'adolescence, et puis on arrivait à l'âge adulte comme un âge étalon avec une période de stabilité. Tous ces auteurs [Super, Levinson, Neugarten], l'air de rien, ont considéré l'âge adulte comme une période de mouvement, de développement, comme les deux autres périodes. »
[00:45:14] PR. LAGABRIELLE : « Ce qui a changé avec les modèles de transition, c'est que ce n'est plus basé sur l'âge et les stades : ce sont des événements de vie et des transitions à gérer. Dans les modèles les plus récents, on parle aussi de chaos de carrière — singularité des parcours où la réussite devient plus subjective, ce n'est plus forcément l'ascension professionnelle. »

[3. Intérêts professionnels (Botteman), Compétences & Facteur G]
[00:52:57] PR. LAGABRIELLE : « André Botteman disait : il faut arrêter de dire que les jeunes n'ont pas d'intérêt pour des métiers. Si vous commencez à le questionner sur sa mobylette et le temps qu'il passe à la réparer, il y a toujours des intérêts quelque part ! Et il disait que c'était très prédictif de la satisfaction professionnelle et de la réussite professionnelle. »
[00:54:49] PR. LAGABRIELLE : « La spécificité de la compétence, ce n'est pas quelque chose d'acquis : c'est quelque chose qui est toujours en mouvement, qui s'actualise dans une situation. On n'est pas compétent en soi, on est compétent pour quelque chose dans une situation donnée. »
[00:59:30] PR. LAGABRIELLE : « On va distinguer un facteur G de fonctionnement cognitif. Et ça, par contre, c'est très prédictif : il y a vraiment un lien robuste entre le facteur général cognitif et la performance professionnelle. »

[4. Méthode ADVP & Esprit clinique du Bilan de Compétences]
[01:04:14] PR. LAGABRIELLE : « L'ADVP [Pelletier, Bujold, Noiseux], c'est le passage d'une logique diagnostique à une logique éducative. On met l'accent sur l'implication du sujet, et surtout une éducation sur un temps long : le temps de l'orientation n'est pas forcément le temps où on nous demande scolairement de choisir rapidement. »
[01:16:58] PR. LAGABRIELLE : « En bilan de compétences, les résultats aux questionnaires, aux inventaires, sont analysés conjointement : ils doivent servir à la personne à réfléchir, à alimenter sa réflexivité, à être surprise parfois et donc à échanger et à travailler sur ces résultats pour avancer. »

[5. Récits de vie : Parallèle Yves Clot & Métaphore de la « Trousse à outils »]
[01:29:33] PR. LAGABRIELLE : « Autant Clot dit que dans ce que je fais, il y a aussi ce que je ne fais pas, ce que j'ai oublié de faire, ce que je voudrais faire ; autant dans les récits individuels, il y a aussi ce que je ne dis pas, ce que j'ai oublié de dire, ce que j'aurais voulu dire mais que je n'ai pas pu dire. D'où l'intérêt de plusieurs entretiens. »
[01:36:15] PR. LAGABRIELLE : « Ce sont des méthodologies qui s'intègrent dans des dispositifs. En fait, vous avez différents outils : vous avez une trousse à outils, et vous voyez comment ça peut rentrer au mieux dans un dispositif. »`,
    bibliographieCitee: [
      {
        titre: "Synthèse Académique Bento — PST123 Cours 12 (Pr. Christine Lagabrielle · Orientation 2/2)",
        auteur: "Pr. Christine Lagabrielle & Auditeurs Cnam (Plateforme PST)",
        annee: "11 décembre 2026",
        remarque:
          "Synthèse Bento complète en 5 pages croisant la webconférence (IPCA/Super, Levinson, Neugarten, Riverin-Simard, KSAOs/Facteur G, ADVP, BC, Entretiens, Récits de vie) et les 4 ressources officielles (IPCA 1991, Gingras 2005, Gaudron & Croity-Belz 2005, Lhotellier 2004).",
        url: "/docs/PST123_Cours_12_Synthese_Lagabrielle.pdf",
      },
      {
        titre: "Transcription Intégrale Nettoyée & Horodatée — PST123 Cours 12 (Pr. Christine Lagabrielle)",
        auteur: "Pr. Christine Lagabrielle & Auditeurs Cnam",
        annee: "11 décembre 2026",
        remarque:
          "Retranscription intégrale épurée des 205 séquences SRT (1h38m31s, 13 pages) structurée en 5 chapitres chronologiques.",
        url: "/docs/PST123_Cours_12_Transcription_Complete_Nettoyee.pdf",
      },
      {
        titre: "Inventaire des Préoccupations de Carrière (IPCA — 60 items + item 61 + étalonnage AFPA)",
        auteur: "P. Dupont, M. Gingras & B. Tétreau (d'après l'ACCI de Super, Thompson & Lindeman, 1988)",
        annee: "1991 / 1994",
        remarque:
          "Support de l'Activité Distante débriefée en direct : 4 stades × 3 sous-stades, grille de calcul des scores (60–300) et étalonnage sur N = 1 414 sujets AFPA.",
      },
      {
        titre: "L'orientation tout au long de la vie : une réalité incontournable du développement de carrière des adultes",
        auteur: "Marcelle Gingras",
        annee: "2005 (Psychologie du travail et des organisations, 11, pp. 115–128)",
        remarque:
          "Ressource citée en cours : 10 facteurs de Niles, Savickas, Hall et comparaison des 4 grands modèles (Super, Gysbers, Vondracek, Patton & McMahon).",
      },
      {
        titre: "Bilan de compétences (BC) : états des recherches sur les processus psychologiques en jeu",
        auteur: "Jean-Philippe Gaudron & Sylvie Croity-Belz",
        annee: "2005 (Psychologie du travail et des organisations, 11, pp. 101–114)",
        remarque:
          "Revue empirique des 14 processus en jeu dans le BC (rapport à soi & milieu social), incluant l'étude Vonthron & Lagabrielle (2003) sur l'ACCI, Lemoine, Dubar, Beauvois/Castra, Revuz, Pralong/Clot et Clavier.",
      },
      {
        titre: "Tenir conseil n'est pas donner des conseils",
        auteur: "Alexandre Lhotellier",
        annee: "2004 (Revue Pour, GREP, n° 183, juin 2004, 3 p.)",
        remarque:
          "Texte manifeste sur la posture de conseil : critique de Piéron (1954), délibérer pour agir, 3 axes (communication dialogique, travail du temps, travail du sens) et 4 chantiers de professionnalisation.",
      },
    ],
  },
];
