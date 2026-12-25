'use strict';
/* TOUT LE TEXTE DU SITE EST ICI.
   « premier » : l'élément affiché quand on entre dans la salle (0 = le premier de la liste).
   « liens »   : les boutons sous le texte. « image » : facultative, masquée si elle ne charge pas. */
const CONTENU = {
  nom: 'Amayas Seffar',
  metier: 'Ingénieur logiciel. C, Linux et embarqué, avec des mondes en 3D à côté.',
  hommages: 'Site personnel non commercial. Les dessins sont des hommages de fan à Final Fantasy IX (Square Enix), Legacy of Kain, World of Warcraft (Blizzard), Steins;Gate et H. P. Lovecraft. Ces univers appartiennent à leurs auteurs.',

  presentation: {
    titre: 'Présentation',
    onglet: 'Moi',
    accroche: 'Je code au plus près de la machine, et je sculpte des mondes en 3D.',
    texte: [
      'Ingénieur logiciel chez atReal, diplômé d’un master en ingénierie des systèmes et logiciels. Je travaille sur l’intégration d’applications, les API et l’automatisation des tests.',
      'Ce qui m’attire le plus : la programmation système en C, Linux et le logiciel embarqué.',
      'À côté, j’explore la modélisation 3D, l’animation et l’intelligence artificielle. Je suis fan de Final Fantasy IX et je vis avec Malo, un chat roux à poil long.',
      'Je parle anglais au niveau professionnel, allemand au niveau intermédiaire, et je débute en japonais.'
    ],
    tags: ['C', 'C++', 'Linux', 'Python', 'Java', 'PHP', 'PostgreSQL', 'API REST', 'Docker', 'Jenkins'],
    /* l'adresse est coupée en deux pour gêner les robots à spam */
    courriel: ['seffaramayas30', 'gmail.com'],
    cv: 'cv/Amayas_Seffar_CV.pdf',
    contacts: [
      { nom: 'LinkedIn', valeur: 'amayas-seffar', lien: 'https://www.linkedin.com/in/amayas-seffar-76593b20a/' },
      { nom: 'GitHub', valeur: 'Seffarino', lien: 'https://github.com/Seffarino' }
    ]
  },

  projets: {
    titre: 'Projets',
    onglet: 'Projets',
    premier: 0,
    liste: [
      { nom: 'BasicOS', date: 'En cours', role: 'Projet personnel', specimen: 'noyau', texte: 'Un noyau x86-64 écrit en C, sans rien dessous : pas de bibliothèque standard, juste le code, l’édition de liens et le format ELF. Prochaine étape, le premier démarrage sous QEMU.', tags: ['C', 'Assembleur', 'x86-64', 'ELF', 'Clang et LLD'], liens: [{ nom: 'Voir le code', url: 'https://github.com/Seffarino/BasicOS' }] },
      { nom: 'Compilateur Java', date: 'Projet de master', role: 'Compilation', specimen: 'tasse', texte: 'Un compilateur et un interpréteur pour un langage proche de Java : analyse lexicale et syntaxique, vérification des types, exécution, le tout dans une interface graphique.', tags: ['Java', 'JavaCC', 'Maven', 'JavaFX'], liens: [{ nom: 'Voir le code', url: 'https://github.com/Seffarino/javavirtualmachine' }] },
      { nom: 'Automaton', date: 'Projet de licence', role: 'Théorie des langages', specimen: 'automate', texte: 'Une bibliothèque C++ pour créer et transformer des automates finis, vérifiée avec GoogleTest.', tags: ['C++', 'CMake', 'GoogleTest'], liens: [{ nom: 'Voir le code', url: 'https://github.com/Seffarino/automaton' }] },
      { nom: 'LegacyIA', date: 'Projet personnel', role: 'Intelligence artificielle', specimen: 'fossile', texte: 'Un assistant qui fouille les vieux codes pour aider à les comprendre et à les documenter. Il retrouve les bons passages avant de répondre (RAG).', tags: ['Python', 'RAG', 'Documentation'] },
      { nom: 'DPDD', date: '2021 – 2022', role: 'Projet de licence', specimen: 'danseur', texte: 'Dancing People Don’t Die : le site d’un festival associatif, avec un back-office pour que l’association gère seule ses artistes, ses billets et ses partenaires. Remis en route sous Docker en 2026.', tags: ['PHP', 'MySQL', 'JavaScript', 'Docker'], liens: [{ nom: 'Voir le code', url: 'https://github.com/Seffarino/DPDD' }] }
    ]
  },

  creations: {
    titre: 'Créations 3D',
    onglet: '3D',
    premier: 0,
    liste: [
      { nom: 'Orvane', date: 'Décembre 2026', role: 'Architecture 3D', image: 'https://raw.githubusercontent.com/Seffarino/orvane/main/art/Quartier.webp', texte: 'Les Conques, un quartier gothique vertical fait de 56 modules, que l’on visite en volant depuis le quai jusqu’aux jardins de l’évêché. Les assets sont gratuits et libres (CC0).', tags: ['Blender', 'WebGL 2', 'PBR', 'Godot'], liens: [{ nom: 'Visiter en 3D', url: 'https://seffarino.github.io/orvane/' }, { nom: 'Code et assets', url: 'https://github.com/Seffarino/orvane' }] },
      { nom: 'Cité gothique', date: 'Décembre 2026', role: 'Modélisation 3D', texte: 'Une île fortifiée assemblée avec un kit de 62 modules : bas-fonds sur pilotis, quartier marchand et cathédrale au sommet. Rendu aquarelle ou réaliste, à quatre heures du jour.', tags: ['Three.js', 'glTF', 'Low poly'], liens: [{ nom: 'Explorer la cité', url: 'https://seffarino.github.io/cite-gothique/' }, { nom: 'Code et assets', url: 'https://github.com/Seffarino/cite-gothique' }] },
      { nom: 'Le Lanternier', date: 'Décembre 2026', role: 'Sculpture procédurale', texte: 'Un vieux veilleur en bronze, sculpté uniquement avec du code : 56 formes fondues entre elles, sans un seul polygone. Créé avec l’aide d’une IA.', tags: ['Raymarching', 'SDF', 'WebGL 2'], liens: [{ nom: 'Tourner autour', url: 'https://seffarino.github.io/le-lanternier/' }, { nom: 'Voir le code', url: 'https://github.com/Seffarino/le-lanternier' }] },
      { nom: 'Sainte-Échelle', date: 'Décembre 2026', role: 'Level design 2D', image: 'https://raw.githubusercontent.com/Seffarino/sainte-echelle/main/cite/apercu_jour_demi.webp', texte: 'Un niveau de jeu vertical, de la boue des bas-fonds au portail de la cathédrale : 33 bâtiments posés avec un kit de 80 pièces, prêts pour un moteur de jeu.', tags: ['Tiled', 'Pixel art', 'Level design'], liens: [{ nom: 'Voir le niveau', url: 'https://seffarino.github.io/sainte-echelle/' }, { nom: 'Code et assets', url: 'https://github.com/Seffarino/sainte-echelle' }] },
      { nom: 'Vespera 03', date: 'Décembre 2026', role: 'Jeu et animation 3D', texte: 'Un duel entre un chevalier et un mage, à jouer dans le navigateur. Chaque coup dépend de la direction de la garde, et chaque personnage a ses propres enchaînements.', tags: ['Animation', 'Gameplay', 'WebGL 2'], liens: [{ nom: 'Jouer', url: 'https://seffarino.github.io/vespera/' }, { nom: 'Voir le code', url: 'https://github.com/Seffarino/vespera' }] }
    ]
  },

  experiences: {
    titre: 'Expériences',
    onglet: 'Expériences', menu: 'Jobs',
    premier: 0,
    liste: [
      { nom: 'Développeur logiciel', date: 'Depuis octobre 2026', role: 'atReal, Aubagne, CDI', texte: 'Je fais évoluer openADS, utilisé notamment par la Ville de Marseille et le ministère de la Culture, et son raccordement à la plateforme nationale Plat’AU. Connecteurs Python, API REST, fonctionnalités métier, et un outil en ligne de commande en phase de recette.', tags: ['Python', 'PHP', 'PostgreSQL', 'API REST', 'Jenkins'] },
      { nom: 'Stage en développement', date: 'Avril – août 2026', role: 'atReal, Aubagne', texte: 'J’ai conçu et automatisé les tests des échanges de données entre applications, dans les deux sens, puis monté leur validation continue. Des scénarios de bout en bout suivent un dossier du dépôt à la décision.', tags: ['Python', 'Playwright', 'Robot Framework', 'Jenkins'] },
      { nom: 'Stage en logiciel embarqué', date: 'Juin – septembre 2023', role: 'Kuba France, Besançon', texte: 'J’ai intégré GoogleTest à la bibliothèque C qui gère le temps dans les horodateurs, et trouvé des anomalies en poussant les cas limites. J’ai aussi participé à leur interface.', tags: ['C', 'GoogleTest', 'Jenkins', 'JavaScript'] }
    ]
  },

  diplomes: {
    titre: 'Diplômes',
    onglet: 'Diplômes',
    premier: 0,
    liste: [
      { nom: 'Master informatique', date: '2023 – 2026', role: 'Université Marie et Louis Pasteur', texte: 'Ingénierie des systèmes et logiciels : réseaux, systèmes distribués, compilation et validation. Mon compilateur Java vient de là.', tags: ['Systèmes distribués', 'Réseaux', 'Compilation'] },
      { nom: 'Semestre à Tsukuba', date: '2024', role: '筑波大学, université de Tsukuba, Japon', texte: 'Un semestre d’échange en informatique pendant le master, dans la ville des sciences japonaise, avec les deux sommets du mont Tsukuba à l’horizon.', tags: ['Mobilité internationale', 'Développement', 'Optimisation'] },
      { nom: 'Licence informatique', date: '2023', role: 'Université de Franche-Comté', texte: 'Les fondations. Deux projets de cette époque sont dans mon labo : Automaton, en C++, et DPDD, le site d’un festival associatif.', tags: ['C++', 'PHP', 'MySQL'] }
    ]
  }
};
