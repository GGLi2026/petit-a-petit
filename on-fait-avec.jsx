import { useState, useRef } from "react";

// =====================
// DONNÉES DES SCÉNARIOS
// =====================

const SCENARIOS_MENU = [
  {
    id: "yasmine",
    numero: "01",
    nom: "Yasmine, animatrice",
    accroche: "« Seule avec trop d'enfants. Et si quelque chose arrive ? »",
    tags: "Parascolaire · Sécurité des bénéficiaires · Manque de remplacement",
  },
  {
    id: "sophie",
    numero: "02",
    nom: "Sophie, assistante sociale",
    accroche: "« Elle a tout compensé. On lui reproche son attitude. »",
    tags: "Service social · Injonctions paradoxales · Quand l'institution retourne la faute",
  },
  {
    id: "marco",
    numero: "03",
    nom: "Marco, infirmier",
    accroche: "« Une décision budgétaire. Personne ne leur a demandé leur avis. »",
    tags: "Addictologie · Sécurité des patient·es · Action collective",
    bientot: false,
  },
  {
    id: "nadia",
    numero: "04",
    nom: "Nadia, éducatrice spécialisée",
    accroche: "« Les enfants sont plus lourds. L'équipe s'épuise. Les gens partent. »",
    tags: "École spécialisée · Évolution du public · Tournus chronique",
    bientot: false,
  },
];

// =====================
// NŒUDS YASMINE
// =====================

const NOEUDS_YASMINE = {
  n1: {
    contexte: "Mercredi midi — Salle parascolaire, école primaire genevoise",
    sousTitre: "12h17",
    texte: [
      "Tu t'appelles **Yasmine**. Animatrice au parascolaire depuis quatre ans.",
      "Aujourd'hui tu es seule avec **28 enfants** — ta collègue Sandra est en arrêt depuis lundi. Pas de remplacement prévu.",
      "Il est 12h17. Le repas vient de se terminer.",
      "**Luca**, 6 ans, pleure dans le couloir. Il a vomi sur lui. Il faut le changer.",
      "Dans la salle : 27 autres enfants. Dont **Matteo**, qui grimpe sur une table.",
      "Tu regardes la porte. Tu regardes Luca. Tu regardes Matteo.",
    ],
    question: "Qu'est-ce que tu fais ?",
    choix: [
      { label: "Tu emmènes Luca aux toilettes. Une minute, ça va aller.", vers: "n2a" },
      { label: "Tu appelles la responsable de secteur pour demander du renfort.", vers: "n2b" },
      { label: "Tu demandes à Matteo de surveiller les autres pendant que tu t'occupes de Luca.", vers: "n2c" },
    ],
  },
  n2a: {
    reaction: "La salle ne va pas aller. En revenant, deux enfants se sont disputés. L'un a une égratignure au front. Rien de grave.\n\n*Cette fois.*",
    texte: ["Tu rentres chez toi ce soir avec cette phrase dans la tête : *« cette fois ».*"],
    separateur: true,
    contexte2: "Le vestiaire, 17h30",
    sousTitre: "Le vestiaire, 17h30",
    texte2: [
      "Fatou, une autre animatrice, enfile son manteau. Elle dit, sans te regarder :",
      "*« Tu sais que la semaine prochaine c'est pareil ? Sandra revient pas avant le 20. »*",
    ],
    question: "Qu'est-ce que tu lui réponds ?",
    choix: [
      { label: "« Je sais. On fait avec. »", vers: "n3a" },
      { label: "« Franchement, t'as pas peur qu'il arrive quelque chose à un enfant ? »", vers: "n3b" },
      { label: "« Le syndicat, tu sais ce qu'ils demandent sur les ratios ? »", vers: "n3c" },
    ],
  },
  n2b: {
    reaction: "Elle décroche après trois sonneries.\n\n*« Je sais Yasmine, mais on n'a personne. Tu gères, hein ? »*\n\nElle raccroche. Tu gères. C'est toujours toi qui gères. Luca pleure toujours dans le couloir.",
    question: "Tu dois quand même faire quelque chose.",
    choix: [
      { label: "Tu emmènes Luca aux toilettes. Une minute, ça va aller.", vers: "n2a" },
      { label: "Tu demandes à Matteo de surveiller les autres.", vers: "n2c" },
    ],
  },
  n2c: {
    reaction: "Matteo a 7 ans. Il est fier comme un paon d'être « le responsable ». Ça tient trois minutes.\n\nLuca est changé. En revenant, tu croises Fatou dans le couloir. Elle te voit. Elle sait. Elle hausse les épaules — pas par indifférence, mais parce qu'elle vit la même chose de l'autre côté du mur.",
    separateur: true,
    sousTitre: "Le vestiaire, 17h30",
    texte2: [
      "Fatou enfile son manteau. Elle dit, sans te regarder :",
      "*« Tu sais que la semaine prochaine c'est pareil ? Sandra revient pas avant le 20. »*",
    ],
    question: "Qu'est-ce que tu lui réponds ?",
    choix: [
      { label: "« Je sais. On fait avec. »", vers: "n3a" },
      { label: "« Franchement, t'as pas peur qu'il arrive quelque chose à un enfant ? »", vers: "n3b" },
      { label: "« Le syndicat, tu sais ce qu'ils demandent sur les ratios ? »", vers: "n3c" },
    ],
  },
  n3a: {
    reaction: "Elle acquiesce. Vous partez chacune de votre côté.\n\n*« On fait avec. » C'est ce que tu dis depuis deux ans. Et pendant ce temps, l'institution construit son budget sur votre capacité à faire avec.*",
    texte: [
      "La semaine suivante, Matteo fait une chute. Rien de grave. Mais tu n'étais pas là pour voir comment c'est arrivé.",
      "Tu remplis le rapport d'incident. Case après case. *Ta main tremble légèrement.*",
    ],
    question: null,
    choix: [
      { label: "Tu rentres chez toi. Tu t'en remets à la semaine prochaine.", vers: "complY-a" },
      { label: "Tu envoies un message à Fatou. Tu as besoin d'en parler.", vers: "n3b" },
    ],
  },
  n3b: {
    sousTitre: "Ce qui n'avait jamais été dit",
    reaction: "Fatou s'arrête. Elle se retourne.\n\n*« Peur ? J'y pense tous les jours. Mais qu'est-ce tu veux qu'on fasse ? »*\n\nSilence. C'est la première fois que vous en parlez vraiment — pas juste se plaindre, mais nommer ce qui est là : la peur réelle qu'un enfant se blesse et que ce soit ta faute. Alors que c'est pas ta faute.",
    texte: [
      "*« Les autres de l'équipe, elles pensent pareil ? »* tu demandes.",
      "*« Demande-leur. »*",
      "*« Y'a une AG jeudi »*, dit Fatou. *« Pour décider si on reconduit la grève. »*",
      "Tu n'avais pas prévu d'y aller.",
    ],
    question: "Est-ce que tu vas à l'AG ?",
    choix: [
      { label: "Non. T'as les enfants jeudi soir.", vers: "complY-a" },
      { label: "Tu demandes à quelqu'un de garder les enfants.", vers: "complY-b" },
      { label: "Tu envoies un message à Fatou : « Je viens. On y va ensemble ? »", vers: "complY-c" },
    ],
  },
  n3c: {
    sousTitre: "Ce que le syndicat demande",
    reaction: "Fatou lève un sourcil.\n\n*« T'as lu les revendications ? »*\n\n*« Deux animateurs minimum par groupe. Un accompagnant pour les enfants avec besoins particuliers. »*\n\n*« Ouais. Et nous on est combien aujourd'hui ? »*\n\nVous riez toutes les deux — ce rire épuisé qui n'est pas vraiment drôle.\n\n*« Y'a une AG jeudi »*, dit Fatou.",
    question: "Est-ce que tu vas à l'AG ?",
    choix: [
      { label: "Non. T'as les enfants jeudi soir.", vers: "complY-a" },
      { label: "Tu demandes à quelqu'un de garder les enfants.", vers: "complY-b" },
      { label: "Tu envoies un message à Fatou : « Je viens. On y va ensemble ? »", vers: "complY-c" },
    ],
  },
  "complY-a": {
    completion: true,
    phrase: "Yasmine rentre chez elle. La journée est finie.\n\nElle a géré — comme hier. Mais ce soir, quelque chose a été dit dans ce vestiaire qui n'existait pas avant.",
    versRessources: "fin-ya",
  },
  "complY-b": {
    completion: true,
    phrase: "Ça t'a pris dix minutes à organiser.\n\nYasmine ne savait pas que c'était possible.",
    versRessources: "fin-yb",
  },
  "complY-c": {
    completion: true,
    phrase: "Fatou répond en 30 secondes : *« Enfin. »*\n\nYasmine n'est pas encore militante.\nElle va juste à une assemblée avec une collègue.\nC'est souvent comme ça que ça commence.",
    versRessources: "fin-yc",
  },
  "fin-ya": {
    ressources: true,
    texteNommer: "Yasmine rentre chez elle. La journée est finie. Elle a géré — comme hier, comme demain probablement. Ce n'est pas de la force — c'est de l'adaptation. La nuance est importante.",
    faitReel: "Des centaines d'animateurs·trices du parascolaire genevois ont fait grève pour qu'il y ait toujours deux animateurs·trices par groupe. Pour que Matteo ait un·e accompagnant·e. Pour que Luca puisse être changé sans que 27 autres enfants soient laissés seuls.",
    question: "Y a-t-il quelqu'un dans ton équipe à qui tu n'as jamais dit que tu avais peur qu'il arrive quelque chose ?",
    versN2: "nv2-1",
  },
  "fin-yb": {
    ressources: true,
    texteNommer: "Ça t'a pris dix minutes à organiser. Tu ne savais pas que c'était possible. Yasmine n'est pas encore militante. Elle va juste à une assemblée. C'est souvent comme ça que ça commence.",
    faitReel: "Des centaines d'animateurs·trices ont fait grève — puis recommencé. L'une de leurs revendications : deux animateurs·trices minimum par groupe, toujours.",
    question: "Est-ce qu'il y a quelqu'un dans ton équipe à qui tu pourrais dire — juste dire — ce que tu as ressenti à 12h17 aujourd'hui ?",
    versN2: "nv2-1",
  },
  "fin-yc": {
    ressources: true,
    texteNommer: "Fatou répond en 30 secondes : « Enfin. » Dans ce mot il y a tout — le soulagement que quelqu'un ait fait le pas, la fatigue d'avoir attendu, l'envie que ça change.",
    faitReel: "Ces personnes ne sont pas des militant·es professionnel·les. Ce sont des Yasmine et des Fatou qui ont décidé d'aller à l'AG plutôt que de rentrer chez elles. Le syndicat, c'est ça — pas une institution au-dessus, mais des collègues qui décident ensemble.",
    question: "Y a-t-il quelqu'un dans ton équipe à qui tu pourrais écrire « je viens — on y va ensemble ? »",
    versN2: "nv2-1",
  },
  "nv2-1": {
    niveau: 2,
    contexte: "Le lendemain — Salle de pause, même école",
    sousTitre: "Deux collègues, deux blocages",
    texte: [
      "Le lendemain matin. Yasmine a parlé à deux collègues de l'AG. Elles ont réagi différemment.",
      "**Diane** : *« J'ai déjà essayé de me mobiliser il y a deux ans. Ça n'a rien changé. Je me bats plus contre des moulins à vent. »*",
      "**Priya** : *« J'aimerais bien, mais j'ai peur. Mon contrat se termine en juin. »*",
      "Deux personnes. Deux blocages très différents. Tu ne peux pas répondre la même chose aux deux.",
    ],
    question: "Par qui tu commences ?",
    choix: [
      { label: "Tu parles d'abord à Diane — le découragement, tu connais.", vers: "nv2-diane" },
      { label: "Tu parles d'abord à Priya — la peur des représailles, c'est concret.", vers: "nv2-priya" },
    ],
  },
  "nv2-diane": {
    niveau: 2,
    contexte: "Conversation avec Diane",
    sousTitre: "Le découragement",
    texte: [
      "Diane range sa veste. Elle n'a pas l'air hostile — elle a l'air fatiguée de façon différente de la fatigue ordinaire. La fatigue de quelqu'un qui a essayé.",
    ],
    question: "Qu'est-ce que tu lui dis ?",
    choix: [
      { label: "« Je comprends. Mais là c'est différent — on est plus nombreuses qu'avant. »", vers: "nv2-diane-a" },
      { label: "« C'était quoi, il y a deux ans ? Qu'est-ce qui s'est passé ? »", vers: "nv2-diane-b" },
      { label: "« T'as pas à faire grand-chose. Juste signer. Juste être comptée. »", vers: "nv2-diane-c" },
    ],
  },
  "nv2-diane-a": {
    niveau: 2,
    reaction: "Diane te regarde. *« C'est ce qu'on disait la dernière fois aussi. »*\n\nPas faux. Tu n'as pas d'argument contre ça. Et argumenter contre le découragement de quelqu'un qui a déjà essayé, c'est rarement efficace.\n\nElle prend son téléphone et sort. La conversation est finie — pour l'instant.",
    texte: ["Tu n'as pas convaincu Diane. Mais tu as essayé. Et elle sait maintenant que tu es là, que tu y crois.", "*Parfois c'est suffisant pour que quelqu'un revienne.*"],
    choix: [{ label: "Tu vas parler à Priya →", vers: "nv2-priya" }],
  },
  "nv2-diane-b": {
    niveau: 2,
    reaction: "Diane s'arrête. Personne ne lui avait posé cette question-là.\n\nElle te raconte. Une pétition, il y a deux ans. Beaucoup de bruit au début. Puis la direction avait convoqué la responsable, qui était revenue en disant que c'était « pas le bon moment ».\n\n*« Le bon moment, ça vient jamais. »*",
    texte: [
      "Tu écoutes. Tu ne cherches pas à la convaincre tout de suite.",
      "*« Ce qui était différent cette fois, »* tu dis doucement, *« c'est qu'on avait pas demandé la permission. On a juste fait la grève. »*",
      "Diane reste silencieuse. *« Je viendrai pas à l'AG. Mais si vous faites quelque chose le matin avant le service, je suis là. »*",
    ],
    choix: [{ label: "Tu vas parler à Priya →", vers: "nv2-priya" }],
  },
  "nv2-diane-c": {
    niveau: 2,
    reaction: "Diane lève les yeux. *« Juste être comptée. »* Elle répète la phrase comme si elle en vérifiait le poids.\n\n*« C'est tout ce que tu me demandes ? »*\n\n*« C'est tout. »*\n\nElle réfléchit. *« OK. Envoie-moi l'heure. »*",
    texte: ["Tu n'as pas changé ses convictions. Mais tu lui as proposé quelque chose de petit — assez petit pour ne pas faire peur, assez concret pour exister.", "*C'est souvent comme ça que ça marche.*"],
    choix: [{ label: "Tu vas parler à Priya →", vers: "nv2-priya" }],
  },
  "nv2-priya": {
    niveau: 2,
    contexte: "Conversation avec Priya",
    sousTitre: "La peur des représailles",
    texte: [
      "Priya range ses affaires lentement. Elle n'évite pas ton regard — elle a juste l'air de quelqu'un qui pèse chaque mot avant de parler.",
      "*« J'aimerais. Vraiment. Mais mon contrat... tu sais comment c'est. »*",
    ],
    question: "Qu'est-ce que tu lui réponds ?",
    choix: [
      { label: "« Je comprends. Je voulais juste que tu saches que t'es pas seule. »", vers: "nv2-priya-a" },
      { label: "« En Suisse, licencier quelqu'un pour activité syndicale c'est illégal. »", vers: "nv2-priya-b" },
      { label: "« T'as pas besoin de signer quoi que ce soit. Viens juste écouter. »", vers: "nv2-priya-c" },
    ],
  },
  "nv2-priya-a": {
    niveau: 2,
    reaction: "Priya hoche la tête. Elle a l'air soulagée que tu ne l'aies pas poussée davantage.\n\n*« Merci. »*\n\nCe n'est pas un oui. Mais ce n'est pas un non définitif non plus. Et tu viens de faire quelque chose d'important : lui dire qu'elle compte, quelle que soit sa décision.",
    choix: [{ label: "Suite →", vers: "nv2-fin" }],
  },
  "nv2-priya-b": {
    niveau: 2,
    reaction: "Priya te regarde. *« Théoriquement. Mais prouve-le si ça arrive. »*\n\nElle n'a pas tort. La protection légale existe — et elle est faible en Suisse.\n\nTu essaies autrement. *« En tout cas, t'as pas besoin de signer quoi que ce soit. Viens juste écouter. »*\n\nElle réfléchit. *« Peut-être. »*",
    choix: [{ label: "Suite →", vers: "nv2-fin" }],
  },
  "nv2-priya-c": {
    niveau: 2,
    reaction: "Priya réfléchit. *« Juste écouter. »*\n\n*« Juste écouter. »*\n\n*« OK. Mais si je pars avant la fin, tu dis rien. »*\n\n*« Promis. »*",
    texte: ["Tu lui as proposé le minimum d'engagement possible. Pas parce que tu la sous-estimes — parce que tu respectes où elle en est."],
    choix: [{ label: "Suite →", vers: "nv2-fin" }],
  },
  "nv2-fin": {
    niveau: 2,
    sousTitre: "Une conversation à la fois",
    finN2: true,
    texteNommer: "Yasmine n'a pas tout résolu. Elle n'a pas convaincu tout le monde. Elle a parlé à deux personnes, différemment, en partant de là où elles étaient.\n\nC'est exactement ça, organiser. Pas convaincre en masse — parler à des individus, une conversation à la fois.",
    faitReel: "Jane McAlevey appelle ça le « one-on-one » — la conversation individuelle comme base de toute mobilisation. On ne convainc pas les collègues en leur parlant comme à une foule. On les convainc en leur parlant comme à des personnes.",
    question: "Dans ton équipe, qui est la Diane et qui est la Priya ? Est-ce que tu leur as parlé différemment jusqu'ici ?",
    phrasePoint: "Ce que tu viens de jouer, c'est la base de toute mobilisation selon McAlevey : parler à des individus, pas à une foule.",
  },
};

// =====================
// STYLES
// =====================

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;1,8..60,300&display=swap');

  :root {
    --rouge: #D42B23;
    --rouge-sombre: #9E1F19;
    --bleu: #5BC0EB;
    --bleu-sombre: #2A8DB5;
    --bleu-pale: #EBF7FD;
    --noir: #111111;
    --gris-fonce: #2A2A2A;
    --gris: #5A5A5A;
    --gris-clair: #E8E8E8;
    --blanc: #FFFFFF;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Source Serif 4', Georgia, serif;
    background: var(--blanc);
    color: var(--noir);
    min-height: 100vh;
  }

  /* ÉCRANS */
  .ecran {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: var(--blanc);
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* BANDE TITRE */
  .bande {
    padding: 10px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .bande-bleu { background: var(--bleu); border-top: 3px solid var(--rouge); }
  .bande-rouge { background: var(--rouge); }

  .bande-texte {
    font-size: 11px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.9);
    font-family: 'Source Serif 4', serif;
    font-weight: 300;
    flex: 1;
  }

  .bande-retour {
    background: transparent;
    border: none;
    color: rgba(255,255,255,0.8);
    font-size: 18px;
    cursor: pointer;
    padding: 4px 8px;
    line-height: 1;
    flex-shrink: 0;
  }

  .bande-menu {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: rgba(255,255,255,0.85);
    font-family: 'Source Serif 4', serif;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 4px 10px;
    cursor: pointer;
    flex-shrink: 0;
  }

  /* CORPS */
  .corps {
    flex: 1;
    max-width: 620px;
    margin: 0 auto;
    width: 100%;
    padding: 44px 24px 80px;
  }

  .corps-titre {
    padding: 60px 28px 48px;
    max-width: 620px;
    margin: 0 auto;
    width: 100%;
  }

  /* TYPOGRAPHIE */
  .label {
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--bleu-sombre);
    margin-bottom: 20px;
    font-weight: 300;
  }

  .label-rouge { color: var(--rouge); }

  h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 7vw, 64px);
    line-height: 1.1;
    color: var(--noir);
    margin-bottom: 8px;
  }

  h1 em { color: var(--bleu-sombre); font-style: italic; }

  .accroche {
    font-size: clamp(15px, 2.5vw, 18px);
    color: var(--gris);
    font-weight: 300;
    font-style: italic;
    margin-bottom: 36px;
    line-height: 1.5;
  }

  .intro-bloc {
    font-size: 15px;
    line-height: 1.8;
    color: var(--gris-fonce);
    font-weight: 300;
    margin-bottom: 40px;
    padding: 20px 24px;
    border: 1px solid var(--gris-clair);
    border-left: 3px solid var(--bleu);
  }

  /* BOUTONS ACCUEIL */
  .btns-accueil {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 28px;
  }

  .btn-primaire {
    background: var(--bleu);
    color: var(--blanc);
    font-family: 'Source Serif 4', serif;
    font-size: 15px;
    font-weight: 400;
    padding: 16px 28px;
    cursor: pointer;
    border: none;
    text-align: left;
    transition: background 0.2s, transform 0.15s;
    letter-spacing: 0.3px;
  }

  .btn-primaire:hover { background: var(--bleu-sombre); transform: translateX(4px); }

  .btn-sec-rouge {
    background: transparent;
    color: var(--rouge);
    border: 1.5px solid var(--rouge);
    font-family: 'Source Serif 4', serif;
    font-size: 14px;
    font-weight: 400;
    padding: 14px 28px;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s;
  }

  .btn-sec-rouge:hover { background: var(--rouge); color: var(--blanc); }

  .btn-sec-bleu {
    background: transparent;
    color: var(--bleu-sombre);
    border: 1.5px solid var(--bleu);
    font-family: 'Source Serif 4', serif;
    font-size: 14px;
    font-weight: 400;
    padding: 14px 28px;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s;
  }

  .btn-sec-bleu:hover { background: var(--bleu); color: var(--blanc); }

  .info-bas {
    font-size: 12px;
    color: var(--gris);
    letter-spacing: 0.5px;
    padding-top: 20px;
    border-top: 1px solid var(--gris-clair);
  }

  /* MENU SCÉNARIOS */
  .carte-scenario {
    background: var(--blanc);
    border: 1.5px solid var(--gris-clair);
    padding: 20px;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.15s;
    margin-bottom: 12px;
    text-align: left;
    width: 100%;
  }

  .carte-scenario:hover { border-color: var(--bleu); transform: translateX(4px); }

  .carte-numero {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--bleu-sombre);
    margin-bottom: 8px;
    font-family: 'Source Serif 4', serif;
  }

  .carte-nom {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: var(--noir);
    margin-bottom: 6px;
  }

  .carte-accroche {
    font-size: 13px;
    color: var(--rouge);
    font-weight: 400;
    margin-bottom: 6px;
    font-style: italic;
  }

  .carte-tags {
    font-size: 12px;
    color: var(--gris);
    font-weight: 300;
  }

  .liens-bas {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }

  .lien-texte {
    background: none;
    border: none;
    color: var(--rouge);
    font-family: 'Source Serif 4', serif;
    font-size: 13px;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;
    padding: 0;
  }

  .lien-texte-bleu { color: var(--bleu-sombre); }

  /* JEU */
  .contexte {
    font-size: 11px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--bleu-sombre);
    margin-bottom: 24px;
    font-weight: 300;
  }

  .contexte::before { content: '●'; color: var(--rouge); margin-right: 8px; font-size: 8px; vertical-align: middle; }

  .sous-titre {
    font-family: 'Playfair Display', serif;
    font-size: clamp(20px, 4vw, 28px);
    color: var(--noir);
    line-height: 1.3;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 2px solid var(--rouge);
    display: inline-block;
  }

  .narratif {
    font-size: 16px;
    line-height: 1.85;
    color: var(--gris-fonce);
    font-weight: 300;
    margin-bottom: 14px;
  }

  .reaction {
    background: var(--blanc);
    border: 1px solid var(--gris-clair);
    border-left: 3px solid var(--rouge);
    padding: 20px 24px;
    margin: 28px 0;
    font-size: 15px;
    line-height: 1.8;
    color: var(--gris-fonce);
    font-weight: 300;
    white-space: pre-line;
  }

  .separateur {
    width: 36px;
    height: 2px;
    background: var(--rouge);
    margin: 36px 0;
  }

  .question {
    font-family: 'Playfair Display', serif;
    font-size: clamp(18px, 3vw, 24px);
    color: var(--noir);
    margin: 32px 0 20px;
    line-height: 1.4;
  }

  /* CHOIX */
  .choix-container { display: flex; flex-direction: column; gap: 10px; }

  .choix-btn {
    background: var(--blanc);
    border: 1.5px solid var(--gris-clair);
    color: var(--gris-fonce);
    font-family: 'Source Serif 4', serif;
    font-size: 15px;
    font-weight: 300;
    padding: 16px 20px 16px 48px;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s;
    line-height: 1.5;
    position: relative;
    width: 100%;
  }

  .choix-btn:hover { border-color: var(--bleu); background: #EBF7FD; color: var(--noir); transform: translateX(5px); }

  .choix-lettre {
    position: absolute;
    left: 16px;
    top: 16px;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    font-weight: 700;
    color: var(--rouge);
  }

  /* COMPLÉTION */
  .completion-bloc {
    text-align: center;
    padding: 60px 20px 40px;
  }

  .completion-ligne {
    width: 40px;
    height: 2px;
    background: var(--rouge);
    margin: 0 auto 32px;
  }

  .completion-titre {
    font-family: 'Playfair Display', serif;
    font-size: clamp(20px, 4vw, 28px);
    color: var(--noir);
    margin-bottom: 24px;
  }

  .completion-phrase {
    font-size: 15px;
    line-height: 1.8;
    color: var(--gris);
    font-style: italic;
    margin-bottom: 48px;
    white-space: pre-line;
  }

  .btn-completion {
    background: var(--rouge);
    color: var(--blanc);
    font-family: 'Source Serif 4', serif;
    font-size: 15px;
    padding: 16px 40px;
    cursor: pointer;
    border: none;
    transition: background 0.2s;
  }

  .btn-completion:hover { background: var(--rouge-sombre); }

  /* RESSOURCES */
  .bloc-nommer {
    font-size: 15px;
    line-height: 1.85;
    color: var(--gris-fonce);
    font-weight: 300;
    font-style: italic;
    margin-bottom: 28px;
    padding: 20px 24px;
    border-left: 3px solid var(--rouge);
    white-space: pre-line;
  }

  .bloc-reel {
    background: var(--bleu);
    padding: 24px;
    margin-bottom: 24px;
    color: var(--blanc);
  }

  .bloc-reel-label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
    margin-bottom: 12px;
  }

  .bloc-reel-texte { font-size: 14px; line-height: 1.75; font-weight: 300; }

  .bloc-question {
    background: var(--blanc);
    border: 1px solid var(--gris-clair);
    border-left: 3px solid var(--rouge);
    padding: 24px;
    margin-bottom: 24px;
  }

  .bloc-question-label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--rouge);
    margin-bottom: 12px;
  }

  .bloc-question-texte {
    font-family: 'Playfair Display', serif;
    font-size: clamp(16px, 3vw, 20px);
    color: var(--noir);
    line-height: 1.5;
  }

  .bloc-pont {
    font-size: 13px;
    color: var(--gris);
    font-style: italic;
    line-height: 1.7;
    margin-bottom: 16px;
  }

  .btn-retour-menu {
    background: transparent;
    border: none;
    color: var(--gris);
    font-family: 'Source Serif 4', serif;
    font-size: 13px;
    font-weight: 300;
    padding: 10px 0;
    cursor: pointer;
    transition: color 0.2s;
    margin-top: 16px;
    display: block;
  }

  .btn-retour-menu:hover { color: var(--noir); }

  /* BARRE PROGRESSION */
  .progression { height: 3px; background: var(--gris-clair); }
  .progression-barre { height: 100%; background: var(--rouge); transition: width 0.4s ease; }

  /* ENCARTS DÉPLIABLES */
  .encart-toggle {
    background: var(--blanc);
    border: 1px solid var(--gris-clair);
    border-left: 3px solid var(--bleu);
    padding: 14px 18px;
    cursor: pointer;
    font-family: 'Source Serif 4', serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--noir);
    text-align: left;
    width: 100%;
    margin-bottom: 4px;
    transition: background 0.2s;
  }

  .encart-toggle:hover { background: var(--bleu-pale); }
  .encart-toggle-rouge { border-left-color: var(--rouge); }

  .encart-contenu {
    padding: 20px 24px;
    border: 1px solid var(--gris-clair);
    border-top: none;
    margin-bottom: 8px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--gris-fonce);
    font-weight: 300;
  }

  /* SECTION THÉORIE */
  .section-label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--rouge);
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--rouge);
    display: block;
  }

  .section-label-bleu { color: var(--bleu-sombre); border-bottom-color: var(--bleu); }

  /* OUTILS */
  .outil-etape {
    border-left: 3px solid var(--rouge);
    padding: 16px 20px;
    margin-bottom: 12px;
    background: var(--blanc);
  }

  .outil-etape-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--rouge);
    margin-bottom: 8px;
  }

  .outil-phrase {
    font-size: 14px;
    color: var(--noir);
    font-style: italic;
    margin-top: 8px;
    padding: 10px 14px;
    background: #EBF7FD;
    border-radius: 2px;
  }

  .ref { font-size: 12px; color: var(--gris); font-style: italic; margin-top: 12px; }

  @media (max-width: 480px) {
    .corps-titre { padding: 40px 18px 36px; }
    .corps { padding: 28px 16px 60px; }
    .choix-btn { font-size: 14px; padding: 14px 14px 14px 42px; }
  }
`;

// =====================
// UTILITAIRES
// =====================

function renderMd(text) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} style={{ fontWeight: 400, color: "var(--noir)" }}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

const LETTRES = ["A", "B", "C", "D"];

// =====================
// COMPOSANTS
// =====================

function Encart({ titre, children, rouge }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div style={{ marginBottom: 8 }}>
      <button
        className={`encart-toggle ${rouge ? "encart-toggle-rouge" : ""}`}
        onClick={() => setOuvert(!ouvert)}
      >
        {ouvert ? "− " : "+ "}{titre}
      </button>
      {ouvert && <div className="encart-contenu">{children}</div>}
    </div>
  );
}

function BtnLien({ onClick, rouge, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none", border: "none",
        color: rouge ? "var(--rouge)" : "var(--bleu-sombre)",
        fontFamily: "'Source Serif 4', serif", fontSize: 13,
        cursor: "pointer", textDecoration: "underline",
        textUnderlineOffset: 3, padding: 0,
      }}
    >
      {children}
    </button>
  );
}

// =====================
// ÉCRANS THÉORIE
// =====================

function EcranTheorie({ onMenu, onOutils }) {
  return (
    <div className="ecran">
      <div className="bande bande-bleu" style={{ borderTopColor: "var(--rouge)" }}>
        <button className="bande-retour" onClick={onMenu}>←</button>
        <span className="bande-texte">Pourquoi ça arrive — comprendre les enjeux</span>
      </div>
      <div className="corps-titre">
        <span className="label label-rouge">Comprendre les enjeux</span>
        <h1>Ce qui se passe<br /><em>n'est pas un accident.</em></h1>
        <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--gris-fonce)", fontWeight: 300, marginBottom: 8 }}>
          Les situations jouées dans ce jeu sont le résultat de choix politiques qu'on peut nommer — et donc contester.
        </p>
        <p style={{ fontSize: 13, color: "var(--gris)", fontStyle: "italic", marginBottom: 36 }}>
          Pour aller plus loin sur comment agir → <BtnLien onClick={onOutils}>Outils pour agir</BtnLien>
        </p>

        <span className="section-label">Les choix politiques</span>

        <Encart rouge titre="Pourquoi les services publics sont sous pression">
          <p>À Genève, l'État a dégagé un excédent de 541 millions en 2024 — soit près de 3 milliards sur trois ans. Dans le même temps, les services publics ont subi des mesures d'austérité : gel des postes, non-remplacement des départs, ajout de tâches administratives sans moyens supplémentaires.</p>
          <p style={{ marginTop: 12 }}>Ce n'est pas une question de manque d'argent. C'est une question de priorités. Les coupes dans les services publics coexistent avec des baisses d'impôts pour les contribuables les plus aisés. Ce sont des choix. Et les choix peuvent être contestés.</p>
          <p className="ref">Sources : Comptes cantonaux genevois 2024 · Budget cantonal 2026</p>
        </Encart>

        <Encart rouge titre='Ce que "manque de ressources" veut vraiment dire'>
          <p>Quand une institution dit "on n'a pas les moyens", elle dit en réalité que ses ressources ont été allouées ailleurs. Ce n'est pas un état de nature. C'est le résultat d'une négociation budgétaire.</p>
          <p style={{ marginTop: 12 }}>Ne pas remplacer un poste absent, c'est décider que la surcharge est acceptable. Ces décisions ont des auteur·es. Et elles peuvent être remises en question.</p>
          <p className="ref">Référence : Vincent de Gaulejac, <em>La société malade de la gestion</em>, Seuil, 2005</p>
        </Encart>

        <span className="section-label" style={{ marginTop: 28 }}>La santé au travail comme enjeu collectif</span>

        <Encart rouge titre="Pourquoi on se tait — et pourquoi ce n'est pas de la faiblesse">
          <p>Le psychiatre Christophe Dejours a montré que le silence face à l'injustice au travail n'est pas de la résignation — c'est une stratégie de protection psychique. La peur isole chaque personne de la souffrance de l'autre — alors qu'elles vivent exactement la même chose.</p>
          <p style={{ marginTop: 12 }}>Nommer ensemble ce qu'on vit brise l'isolement. Et l'isolement est ce qui rend la situation tenable pour l'institution.</p>
          <p className="ref">Référence : Christophe Dejours, <em>Souffrance en France</em>, Seuil, 1998</p>
        </Encart>

        <Encart rouge titre="Le burn-out n'est pas un problème individuel">
          <p>Le burn-out, le stress chronique, l'épuisement ne sont pas des signes de fragilité individuelle. Ils sont le résultat d'une organisation du travail qui place les professionnel·les dans des situations impossibles.</p>
          <p style={{ marginTop: 12 }}>En droit suisse, l'employeur a l'obligation légale de protéger la santé physique et psychique de ses employé·es. Pour savoir ce que ça implique dans ta situation, le syndicat peut t'accompagner.</p>
          <p className="ref">Sources : SECO — Risques psychosociaux · Art. 328 CO · Art. 6 LTr</p>
        </Encart>

        <span className="section-label" style={{ marginTop: 28 }}>Face à l'abattement — "de toute façon ça sert à rien"</span>

        <Encart rouge titre="Pourquoi l'abattement n'est pas de la faiblesse">
          <p>Ce n'est pas du cynisme. C'est une conclusion rationnelle tirée d'expériences réelles. Dejours montre que cet abattement est une réponse à des années d'injustices sans réponse collective.</p>
          <p style={{ marginTop: 12 }}>Labor Notes identifie quatre mécanismes qui maintiennent cet état : la peur des représailles, le sentiment d'impuissance, la division entre collègues, la confusion et la surcharge d'information.</p>
          <p className="ref">Référence : Labor Notes, <em>Secrets of a Successful Organizer</em>, 2016</p>
        </Encart>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 36 }}>
          <button className="btn-primaire" onClick={onMenu}>Jouer un scénario →</button>
          <button className="btn-sec-bleu" onClick={onOutils}>Comment on bouge — outils pour agir →</button>
          <button className="btn-retour-menu" onClick={onMenu}>↩ Retour au menu</button>
        </div>
      </div>
    </div>
  );
}

// =====================
// ÉCRAN OUTILS
// =====================

function EcranOutils({ onMenu, onTheorie }) {

  return (
    <div className="ecran">
      <div className="bande bande-bleu" style={{ borderTopColor: "var(--rouge)" }}>
        <button className="bande-retour" onClick={onMenu}>←</button>
        <span className="bande-texte">Comment on bouge — outils pour agir</span>
      </div>
      <div className="corps-titre">
        <span className="label">Outils concrets</span>
        <h1>Comment on bouge —<br /><em>et par où on commence</em></h1>

        <p className="narratif" style={{ marginBottom: 8 }}>
          Le pouvoir d'agir se construit dans les petits gestes ordinaires : se parler entre collègues, commencer à s'organiser. Ce qui semble inévitable ne l'est pas — ça s'est construit, ça peut se défaire. Pas héroïque. Juste ensemble.
        </p>

        {/* ENCART CARE — visible, pas optionnel */}
        <div style={{
          background: "var(--bleu)",
          color: "var(--blanc)",
          padding: "20px 24px",
          marginBottom: 32,
          marginTop: 16,
        }}>
          <p style={{ fontSize: 15, fontWeight: 400, marginBottom: 8 }}>
            Tu n'as pas à tout faire. Tu n'as pas à être épuisé·e pour militer.
          </p>
          <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.7, color: "rgba(255,255,255,0.85)" }}>
            Les luttes qui tiennent dans la durée sont celles où les gens prennent soin les uns des autres — pas celles où tout repose sur une seule personne. On est plus fort à plusieurs. Ces outils sont là pour t'aider à construire ce collectif, pas pour te donner plus de travail.
          </p>
        </div>

        {/* SECTION 1 */}
        <div style={{ marginBottom: 32 }}>
          <span className="section-label section-label-bleu">1 — Dans la conversation</span>
          <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 16, lineHeight: 1.7 }}>
            Quand tu parles à un·e collègue — avant qu'il y ait un groupe, avant qu'il y ait un plan.
          </p>

          <Encart titre="Écouter plutôt que convaincre">
            <p style={{ marginBottom: 14 }}>
              L'instinct quand on veut mobiliser quelqu'un, c'est souvent de lui expliquer pourquoi il devrait agir. Ça ne fonctionne presque jamais. Ce qui fonctionne, c'est d'écouter vraiment ce qu'il vit — et de partir de là.
            </p>
            <p style={{ marginBottom: 14 }}>
              Ce n'est pas un entretien de recrutement. C'est une conversation entre deux personnes qui vivent la même situation. L'autre a quelque chose à apporter, pas juste à recevoir.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
              {[
                { label: "Écouter vraiment", texte: "Ne pas interrompre. Ne pas préparer ta réponse pendant qu'il parle. Juste laisser la personne aller jusqu'au bout.", phrase: "« Dis-moi. Qu'est-ce qui se passe exactement ? »" },
                { label: "Relier à ta propre expérience", texte: "Montrer que ce n'est pas une expérience isolée — pas pour minimiser, mais pour ne plus être seul·es.", phrase: "« Moi c'est pareil depuis des semaines. Je pensais que c'était juste moi. »" },
                { label: "Ouvrir vers les autres", texte: "Vérifier si d'autres collègues vivent la même chose, sans présupposer la réponse.", phrase: "« Tu penses que les autres de l'équipe vivent pareil ? »" },
                { label: "Proposer quelque chose de petit", texte: "Pas 'on devrait se mobiliser'. Une proposition concrète, petite, qui ne fait pas peur.", phrase: "« Est-ce que tu serais partant·e pour qu'on en parle à deux ou trois, juste pour voir si on est seul·es à penser ça ? »" },
              ].map((e, i) => (
                <div key={i} className="outil-etape">
                  <div className="outil-etape-label">{e.label}</div>
                  <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, marginBottom: 8 }}>{e.texte}</p>
                  <div className="outil-phrase">{e.phrase}</div>
                </div>
              ))}
            </div>
            <p className="ref">Inspiré de McAlevey, <em>No Shortcuts</em>, 2016</p>
          </Encart>

          <Encart titre="Quand ton collègue répond : de toute façon ça sert à rien">
            <p style={{ marginBottom: 14 }}>
              C'est la réponse la plus fréquente. Ce n'est pas du cynisme — c'est souvent le résultat d'expériences réelles où agir n'a rien changé. Ça mérite d'être pris au sérieux, pas contourné.
            </p>
            <p style={{ fontSize: 14, fontWeight: 400, color: "var(--noir)", marginBottom: 12 }}>Une approche en trois temps :</p>
            {[
              { obj: "« Le syndicat ne sert à rien »", a: "Je comprends. On a tous vécu des situations où ça n'a pas bougé.", r: "En décembre 2025, à la Ville de Genève, la grève a obtenu le rétablissement de tous les mécanismes salariaux. Ça n'était pas évident au départ.", red: "Est-ce que tu penses que ce qui se passe dans notre service en ce moment, c'est acceptable ?" },
              { obj: "« J'ai peur pour mon poste »", a: "Cette peur est légitime. Je ne veux pas minimiser ça.", r: "Ce que je te propose, c'est juste qu'on en parle à deux ou trois. Pas signer quoi que ce soit — juste voir si on est seul·es.", red: "Et si tu ne fais rien, est-ce que tu penses que la situation va s'améliorer ?" },
              { obj: "« C'est trop compliqué »", a: "T'as pas besoin de comprendre la politique. Tu comprends ce qui se passe dans ce service.", r: "Ce qu'on vit ici, c'est le résultat de décisions — pas de la fatalité.", red: "Ce que tu vis au travail en ce moment — est-ce que c'est normal ?" },
            ].map((o, i) => (
              <div key={i} style={{ border: "1px solid var(--gris-clair)", borderLeft: "3px solid var(--bleu)", padding: 14, marginBottom: 10 }}>
                <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "var(--bleu-sombre)", marginBottom: 8 }}>{o.obj}</div>
                <p style={{ fontSize: 13, color: "var(--gris-fonce)", marginBottom: 4 }}><em>Affirmer :</em> « {o.a} »</p>
                <p style={{ fontSize: 13, color: "var(--gris-fonce)", marginBottom: 4 }}><em>Répondre :</em> « {o.r} »</p>
                <p style={{ fontSize: 13, color: "var(--gris-fonce)" }}><em>Rediriger :</em> « {o.red} »</p>
              </div>
            ))}
            <p className="ref">Méthode : Labor Notes, <em>Secrets of a Successful Organizer</em>, 2016</p>
          </Encart>

          <Encart titre="Par qui commencer ?">
            <p style={{ marginBottom: 14 }}>
              On ne peut pas parler à tout le monde en même temps. Et certaines personnes ont plus d'influence que d'autres — pas parce qu'elles sont plus importantes, mais parce que si elles bougent, d'autres les suivent.
            </p>
            {[
              { label: "Celle ou celui qui se plaint en privé", texte: "Qui parle souvent de ce qui ne va pas — mais jamais en réunion, jamais officiellement ? Ces personnes sont souvent les premières à approcher : elles sont déjà à moitié convaincues.", phrase: "« Je me disais que t'étais peut-être la seule à vivre ça — mais j'entends la même chose de plusieurs collègues. »" },
              { label: "Celle ou celui que tout le monde écoute", texte: "Qui, quand il ou elle parle, les autres s'arrêtent vraiment d'écouter ? Pas forcément le plus engagé — souvent quelqu'un de discret, respecté pour son sérieux. Si cette personne bouge, plusieurs suivent.", phrase: "« Ce qu'on essaie de faire, j'aurais besoin que tu sois là. »" },
              { label: "Celle ou celui qui souffre en silence", texte: "Qui a l'air épuisé·e depuis longtemps mais ne dit rien ? Parfois ce n'est pas une invitation à s'organiser — c'est juste : être vu·e.", phrase: "« Je vois que tu tiens à bout. Est-ce que ça va ? »" },
            ].map((e, i) => (
              <div key={i} className="outil-etape">
                <div className="outil-etape-label">{e.label}</div>
                <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, marginBottom: 8 }}>{e.texte}</p>
                <div className="outil-phrase">{e.phrase}</div>
              </div>
            ))}
            <p style={{ fontSize: 13, padding: "14px 16px", border: "1px solid var(--gris-clair)", marginTop: 8, color: "var(--gris-fonce)" }}>
              L'objectif n'est pas de convaincre tout le monde. C'est de faire avancer une personne d'un pas — et de recommencer.
            </p>
            <p className="ref">Inspiré de McAlevey, <em>No Shortcuts</em>, 2016 · Labor Notes, 2016</p>
          </Encart>
        </div>

        {/* SECTION 2 */}
        <div style={{ marginBottom: 32 }}>
          <span className="section-label section-label-bleu">2 — Construire le collectif</span>
          <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 16, lineHeight: 1.7 }}>
            Quand tu ne veux plus rester seul·e avec ça — et que tu sens que tu n'es pas la seule.
          </p>

          <Encart titre="Trouver deux ou trois personnes avec qui réfléchir">
            <p style={{ marginBottom: 14 }}>
              Avant de vouloir organiser quoi que ce soit, il faut trouver des gens avec qui tu peux être honnête sur ce que tu vis. Pas pour tout de suite faire quelque chose — pour ne plus être seul·e à y penser.
            </p>
            <p style={{ marginBottom: 14 }}>
              Ce ne sont pas forcément les personnes les plus engagées. Ce sont les personnes en qui tu as confiance, qui parlent franchement, qui voient ce que tu vois.
            </p>
            <div style={{ padding: "16px 20px", background: "var(--bleu-pale)", marginBottom: 14 }}>
              <p style={{ fontSize: 14, color: "var(--noir)", fontStyle: "italic" }}>
                « J'aurais envie qu'on se retrouve, pas pour une réunion officielle — juste pour parler de comment on vit le boulot en ce moment. »
              </p>
            </div>
            <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300 }}>
              Ce moment informel est souvent là que commence quelque chose. Pas parce qu'on a décidé de se mobiliser — parce qu'on a réalisé ensemble qu'on n'était pas seul·es.
            </p>
          </Encart>

          <Encart titre="Créer un moment où quelque chose peut se passer">
            <p style={{ marginBottom: 14 }}>
              La différence entre une conversation ordinaire et un moment qui crée du collectif, c'est souvent une seule question posée différemment.
            </p>
            <div style={{ borderLeft: "3px solid var(--rouge)", padding: "16px 20px", marginBottom: 14 }}>
              <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 6 }}>Plutôt que :</p>
              <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontStyle: "italic", marginBottom: 14 }}>« T'es d'accord que c'est nul ? »</p>
              <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 6 }}>Essayer :</p>
              <p style={{ fontSize: 15, color: "var(--noir)", fontStyle: "italic", fontWeight: 400 }}>
                « Qu'est-ce qui t'empêche de faire ton travail comme tu voudrais le faire en ce moment ? »
              </p>
            </div>
            <p style={{ marginBottom: 14, fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300 }}>
              Cette question ouvre quelque chose. Elle pointe vers les conditions, pas vers les personnes. Elle permet à chacun·e de parler de sa propre expérience — et de réaliser que les mots qui reviennent sont souvent les mêmes.
            </p>
            <p style={{ marginBottom: 14, fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300 }}>
              Quelqu'un note les mots qui reviennent. Pas un procès-verbal — juste une trace. Ce document devient votre mémoire collective.
            </p>
            <p className="ref">Inspiré de Coutrot et al., <em>Ré-enchanter le syndicalisme ?</em>, IRES/CGT, 2025</p>
          </Encart>

          <Encart titre="Reconnaître les signes que quelque chose se construit">
            <p style={{ marginBottom: 14 }}>
              On attend souvent une victoire, une décision, un moment officiel pour se dire que quelque chose a changé. Mais le collectif se construit avant ça — dans des moments beaucoup plus discrets.
            </p>
            {[
              "Quelqu'un en parle à un autre collègue sans qu'on le lui ait demandé.",
              "Une conversation continue après la pause, après le service.",
              "Quelqu'un dit « nous » en parlant de la situation — pas « moi » ou « eux ».",
              "Un silence dans la salle qui dit que tout le monde a reconnu quelque chose de vrai.",
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ color: "var(--rouge)", fontSize: 16, flexShrink: 0, marginTop: 2 }}>●</span>
                <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, lineHeight: 1.7 }}>{s}</p>
              </div>
            ))}
            <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, marginTop: 8, fontStyle: "italic" }}>
              Ces moments comptent, même s'ils ne ressemblent pas encore à de l'organisation.
            </p>
          </Encart>

          <Encart titre="Donner du pouvoir au groupe, pas le diriger">
            <p style={{ marginBottom: 14 }}>
              Quand un collectif commence à se former, l'instinct peut être de vouloir qu'il prenne une forme précise — une réunion formelle, une pétition, un plan d'action. Résiste à ça.
            </p>
            <p style={{ marginBottom: 14 }}>
              Ce qui tue les collectifs naissants, c'est souvent la précipitation vers la forme plutôt que vers le fond. Les gens ont besoin de sentir que c'est leur chose — pas celle de quelqu'un d'autre.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
              {[
                { label: "Poser des questions plutôt qu'apporter des solutions", texte: "« Qu'est-ce que vous pensez qu'on devrait faire ? » plutôt que « Voici ce qu'on devrait faire. »" },
                { label: "Laisser les décisions au groupe", texte: "Même petites. Surtout petites. Chaque décision collective renforce la confiance du groupe en lui-même." },
                { label: "Ne pas tout porter seul·e", texte: "Distribue. Demande à quelqu'un de noter, à quelqu'un d'autre de fixer la prochaine date. Le groupe se construit en faisant des choses ensemble, pas en regardant quelqu'un les faire." },
              ].map((e, i) => (
                <div key={i} style={{ borderLeft: "3px solid var(--bleu)", padding: "12px 16px" }}>
                  <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--bleu-sombre)", marginBottom: 6 }}>{e.label}</div>
                  <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, fontStyle: "italic" }}>{e.texte}</p>
                </div>
              ))}
            </div>
            <p className="ref">Inspiré de Bergman & Montgomery, <em>Joie Militante</em>, 2021</p>
          </Encart>

          {/* Encart praxis */}
          <div style={{ padding: "20px 24px", border: "1px solid var(--gris-clair)", borderLeft: "3px solid var(--rouge)", marginTop: 8 }}>
            <p style={{ fontSize: 14, color: "var(--noir)", fontWeight: 400, marginBottom: 8 }}>On apprend en faisant — et en se trompant</p>
            <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, lineHeight: 1.7 }}>
              Il n'y a pas de bonne façon de faire pour la première fois. Tu vas essayer quelque chose, ça va peut-être ne pas marcher comme prévu. Tu vas réfléchir à ce qui s'est passé, tu vas recommencer différemment. C'est comme ça que ça marche — pour tout le monde, y compris les militants les plus expérimentés.
            </p>
          </div>
        </div>

        {/* SECTION 3 */}
        <div style={{ marginBottom: 32 }}>
          <span className="section-label section-label-bleu">3 — Avec le syndicat</span>
          <p style={{ fontSize: 14, color: "var(--gris)", marginBottom: 16, lineHeight: 1.7 }}>
            Quand tu veux aller plus loin que ce que ton équipe peut faire seule.
          </p>

          <Encart titre="Faire le premier pas">
            <p style={{ marginBottom: 14 }}>
              Contacter le syndicat ne signifie pas déclencher une grève. Ça peut être juste une question. Savoir ce qui est possible. Comprendre ses droits.
            </p>
            {[
              "« Est-ce qu'il y a des droits syndicaux sur le remplacement en cas d'absence dans mon secteur ? »",
              "« Qu'est-ce qu'on peut faire quand une décision budgétaire affecte la sécurité des bénéficiaires ? »",
              "« On est plusieurs à vouloir parler de notre situation — comment ça fonctionne ? »",
            ].map((q, i) => (
              <p key={i} style={{ fontSize: 14, fontStyle: "italic", color: "var(--gris-fonce)", marginBottom: 8, paddingLeft: 12, borderLeft: "2px solid var(--bleu)", lineHeight: 1.6 }}>{q}</p>
            ))}
            <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300, marginTop: 14, lineHeight: 1.7 }}>
              Le syndicat, ce n'est pas une institution au-dessus. Ce sont des gens qui font le même type de métier et qui ont appris à naviguer dans ces situations. Ils peuvent t'accompagner sans que ça devienne immédiatement officiel.
            </p>
          </Encart>

          <Encart titre="Ce que le syndicat peut faire que l'équipe seule ne peut pas">
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {[
                { label: "Connaître les droits précis", texte: "Les obligations légales de l'employeur, les ratios réglementaires, les recours possibles. Des informations qui changent ce qui est négociable." },
                { label: "Protéger ceux qui prennent la parole", texte: "La protection syndicale réduit le risque individuel. On est moins vulnérable quand on n'est pas seul·e face à la hiérarchie." },
                { label: "Mettre en lien avec d'autres équipes", texte: "D'autres services vivent la même chose. Savoir qu'on n'est pas isolé change la façon dont on perçoit le problème — et ce qu'on peut en faire." },
                { label: "Appuyer une revendication collective", texte: "Transformer un problème d'équipe en revendication que l'institution doit traiter — formellement, avec des délais et des interlocuteurs." },
              ].map((e, i) => (
                <div key={i} style={{ borderLeft: "3px solid var(--rouge)", padding: "12px 16px" }}>
                  <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--rouge)", marginBottom: 6 }}>{e.label}</div>
                  <p style={{ fontSize: 14, color: "var(--gris-fonce)", fontWeight: 300 }}>{e.texte}</p>
                </div>
              ))}
            </div>
          </Encart>

          <div style={{ background: "var(--bleu)", padding: 24, color: "var(--blanc)", marginTop: 8 }}>
            <p style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: 12 }}>Contact direct</p>
            <p style={{ fontSize: 15, fontWeight: 400, marginBottom: 8 }}>Syndicat interprofessionnel de travailleuses et travailleurs (SIT)</p>
            <p style={{ fontSize: 13, fontWeight: 300, marginBottom: 4 }}>📍 Rue des Terreaux-du-Temple 6, 1201 Genève</p>
            <p style={{ fontSize: 13, fontWeight: 300, marginBottom: 4 }}>📞 022 818 03 00</p>
            <p style={{ fontSize: 13, fontWeight: 300, marginBottom: 16 }}>🌐 sit-syndicat.ch</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", fontStyle: "italic" }}>
              Permanences téléphoniques et sur rendez-vous. Pour les membres du secteur public, des congés syndicaux permettent de participer aux activités du SIT sur le temps de travail.
            </p>
          </div>
        </div>

        {/* ENCART RÉFÉRENCES */}
        <Encart titre="+ Pourquoi ces outils fonctionnent — les références">
          <p style={{ marginBottom: 12 }}>
            Albert Hirschman a montré que face à une situation qui se dégrade, on a trois options : partir, se taire, ou prendre la parole. La voix collective est la seule qui transforme durablement les institutions.
          </p>
          <p style={{ marginBottom: 12 }}>
            Yves Clot montre que nommer collectivement le travail tel qu'il est vraiment libère. Ça transforme la honte individuelle en problème partagé — et les problèmes partagés peuvent être traités.
          </p>
          <p style={{ marginBottom: 12 }}>
            Carla Bergman et Nick Montgomery documentent ce que ces moments produisent quand ils réussissent : de la joie — pas malgré les conditions, mais précisément parce qu'on a décidé d'agir ensemble.
          </p>
          <p className="ref">
            Hirschman, <em>Exit, Voice, Loyalty</em>, 1970 · Clot, <em>Travail et pouvoir d'agir</em>, PUF, 2008 · Bergman & Montgomery, <em>Joie Militante</em>, 2021 · McAlevey, <em>No Shortcuts</em>, 2016 · Labor Notes, <em>Secrets of a Successful Organizer</em>, 2016 · Coutrot et al., <em>Ré-enchanter le syndicalisme ?</em>, 2025
          </p>
        </Encart>

        <button className="btn-retour-menu" onClick={onMenu} style={{ marginTop: 32 }}>↩ Retour au menu</button>
      </div>
    </div>
  );
}


// =====================
// ÉCRAN JEU YASMINE
// =====================

const PROGRESSIONS_Y = {
  n1: 5, n2a: 20, n2b: 15, n2c: 22,
  n3a: 45, n3b: 55, n3c: 58,
  "complY-a": 80, "complY-b": 85, "complY-c": 90,
  "fin-ya": 90, "fin-yb": 92, "fin-yc": 95,
  "nv2-1": 5, "nv2-diane": 20, "nv2-diane-a": 40, "nv2-diane-b": 42, "nv2-diane-c": 42,
  "nv2-priya": 60, "nv2-priya-a": 80, "nv2-priya-b": 80, "nv2-priya-c": 82,
  "nv2-fin": 100,
};

const NIVEAUX_Y = {
  n1: 1, n2a: 1, n2b: 1, n2c: 1, n3a: 1, n3b: 1, n3c: 1,
  "complY-a": 1, "complY-b": 1, "complY-c": 1,
  "fin-ya": 1, "fin-yb": 1, "fin-yc": 1,
  "nv2-1": 2, "nv2-diane": 2, "nv2-diane-a": 2, "nv2-diane-b": 2, "nv2-diane-c": 2,
  "nv2-priya": 2, "nv2-priya-a": 2, "nv2-priya-b": 2, "nv2-priya-c": 2,
  "nv2-fin": 2,
};

function EcranYasmine({ onMenu, onOutils, onTheorie }) {
  const [noeudId, setNoeudId] = useState("n1");
  const [historique, setHistorique] = useState([]);
  const topRef = useRef(null);

  const scrollTop = () => {
    setTimeout(() => {
      if (topRef.current) topRef.current.scrollIntoView();
      try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch(e) {}
    }, 10);
  };

  const allerA = (id) => {
    setHistorique(h => [...h, noeudId]);
    setNoeudId(id);
    scrollTop();
  };

  const retourArriere = () => {
    if (historique.length === 0) return;
    const prev = historique[historique.length - 1];
    setHistorique(h => h.slice(0, -1));
    setNoeudId(prev);
    scrollTop();
  };

  const niveau = NIVEAUX_Y[noeudId] || 1;
  const progression = PROGRESSIONS_Y[noeudId] || 0;
  const noeud = NOEUDS_YASMINE[noeudId];

  return (
    <div className="ecran">
      <div ref={topRef} style={{ position: "absolute", top: 0 }} />
      <div className="bande bande-bleu" style={{ borderTopColor: "var(--rouge)" }}>
        {historique.length > 0 ? (
          <button className="bande-retour" onClick={retourArriere} title="Question précédente">←</button>
        ) : (
          <div style={{ width: 32 }} />
        )}
        <span className="bande-texte">On fait avec — et après ?</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: 1, marginRight: 8 }}>N.{niveau}</span>
        <button className="bande-menu" onClick={onMenu}>Menu</button>
      </div>
      <div className="progression">
        <div className="progression-barre" style={{ width: `${progression}%` }} />
      </div>
      <div className="corps">
        <NoeudJeu noeud={noeud} onChoix={allerA} niveau={niveau} progression={progression} />
        {noeud && (noeud.ressources || noeud.finN2) && (
          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 8 }}>
            <button className="btn-sec-bleu" onClick={onOutils}>Outils concrets pour agir →</button>
            <button className="btn-sec-rouge" onClick={onTheorie}>Comprendre les enjeux →</button>
            <button className="btn-retour-menu" onClick={onMenu}>↩ Choisir un autre scénario</button>
          </div>
        )}
      </div>
    </div>
  );
}

// =====================
// COMPOSANT GÉNÉRIQUE SCÉNARIO
// =====================

function EcranScenario({ noeuds, progressions, niveaux, noeudInitial, phraseN2, onMenu, onOutils, onTheorie }) {
  const [noeudId, setNoeudId] = useState(noeudInitial);
  const [historique, setHistorique] = useState([]);
  const topRef = useRef(null);

  const scrollTop = () => {
    setTimeout(() => {
      if (topRef.current) topRef.current.scrollIntoView();
      try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch(e) {}
    }, 10);
  };

  const allerA = (id) => {
    setHistorique(h => [...h, noeudId]);
    setNoeudId(id);
    scrollTop();
  };

  const retourArriere = () => {
    if (historique.length === 0) return;
    const prev = historique[historique.length - 1];
    setHistorique(h => h.slice(0, -1));
    setNoeudId(prev);
    scrollTop();
  };

  const niveau = (niveaux && niveaux[noeudId]) || 1;
  const progression = (progressions && progressions[noeudId]) || 0;
  const noeud = noeuds[noeudId];

  return (
    <div className="ecran">
      <div ref={topRef} style={{ position: "absolute", top: 0 }} />
      <div className="bande bande-bleu" style={{ borderTopColor: "var(--rouge)" }}>
        {historique.length > 0 ? (
          <button className="bande-retour" onClick={retourArriere} title="Question précédente">←</button>
        ) : (
          <div style={{ width: 32 }} />
        )}
        <span className="bande-texte">On fait avec — et après ?</span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: 1, marginRight: 8 }}>N.{niveau}</span>
        <button className="bande-menu" onClick={onMenu}>Menu</button>
      </div>
      <div className="progression">
        <div className="progression-barre" style={{ width: `${progression}%` }} />
      </div>
      <div className="corps">
        <NoeudJeu noeud={noeud} onChoix={allerA} niveau={niveau} progression={progression} />
        {noeud && (noeud.ressources || noeud.finN2) && (
          <div style={{ marginTop: 24 }}>
            {phraseN2 && noeud.finN2 && (
              <p style={{ fontSize: 13, color: "var(--gris)", fontStyle: "italic", lineHeight: 1.7, marginBottom: 16 }}>{phraseN2}</p>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <button className="btn-sec-bleu" onClick={onOutils}>Outils concrets pour agir →</button>
              <button className="btn-sec-rouge" onClick={onTheorie}>Comprendre les enjeux →</button>
              <button className="btn-retour-menu" onClick={onMenu}>↩ Choisir un autre scénario</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =====================
// DONNÉES SOPHIE
// =====================

const NOEUDS_SOPHIE = {
  s1: {
    contexte: "Lundi matin — Service social, secteur public genevois",
    sousTitre: "L'agenda impossible",
    texte: [
      "Tu t'appelles **Sophie**. Assistante sociale depuis huit ans dans le même service.",
      "Ton agenda ressemble à ça : rendez-vous toutes les **trente minutes**, de 8h à 17h. Ton chef appelle ça « optimiser le suivi ». Toi tu appelles ça voir des gens sans les voir.",
      "En parallèle, tu dois rester disponible pour les urgences. Être réactive. Flexible.",
      "*Personne n'a expliqué comment faire les deux à la fois.*",
      "Ce matin, tu apprends que **Léa**, une collègue, s'est cassé la jambe ce weekend. Absente six semaines minimum.",
      "Tu regardes son agenda. Puis le tien. *Il n'y a aucun protocole prévu pour ça.*",
    ],
    question: "Qu'est-ce que tu fais ?",
    choix: [
      { label: "Tu absorbes. Tu rappelles les bénéficiaires de Léa pour les caser dans ton agenda déjà plein.", vers: "s2a" },
      { label: "Tu signales à ton chef que le service ne peut pas absorber l'absence sans renforts.", vers: "s2b" },
      { label: "Tu en parles à Karin, l'autre collègue. Pour voir comment elle gère, elle.", vers: "s2c" },
    ],
  },
  s2a: {
    sousTitre: "Première semaine",
    reaction: "C'est un réflexe. Quelqu'un est absent, quelqu'un d'autre compense.\n\nLa première semaine, tu tiens. La deuxième, tu manges à ton bureau. La troisième, tu n'arrives plus à dormir.\n\n*Tu dis à tout le monde que ça va.*",
    choix: [{ label: "Trois semaines plus tard →", vers: "s3" }],
  },
  s2b: {
    sousTitre: "Le chef acquiesce",
    reaction: "Il dit qu'il va « voir ce qu'il peut faire ». Il ne rappelle pas.\n\n*« Voir ce qu'il peut faire » — tu connais cette formule. Elle signifie que le problème redescend vers toi.*\n\nLa première semaine, tu tiens. La deuxième, tu manges à ton bureau. La troisième, tu n'arrives plus à dormir.",
    choix: [{ label: "Trois semaines plus tard →", vers: "s3" }],
  },
  s2c: {
    sousTitre: "Karin a décidé autrement",
    reaction: "Karin a décidé de ne pas compenser. Elle garde son agenda tel quel et renvoie les urgences de Léa vers la hiérarchie.\n\n*« C'est pas notre problème à régler »*, dit-elle. *« C'est celui de l'institution. »*\n\nTu la regardes. Tu ne sais pas si elle a raison ou tort. Tu sais juste que toi, tu n'arrives pas à faire ça.\n\n*Tu absorbes quand même.*",
    choix: [{ label: "Trois semaines plus tard →", vers: "s3" }],
  },
  s3: {
    contexte: "Trois semaines plus tard",
    sousTitre: "Le bureau du chef",
    texte: [
      "Tu es dans le bureau de ton chef. Tu n'as pas demandé ce rendez-vous — c'est lui qui t'a convoquée.",
      "Tu lui dis que tu n'arrives plus à gérer la charge. Que l'absence de Léa n'a pas été remplacée.",
      "Il t'écoute. Puis il te dit que le problème, ce n'est pas la charge de travail.",
      "*C'est ta manière de communiquer. Ton attitude. Le fait que tu « prends les choses trop à cœur ».*",
    ],
    question: "Qu'est-ce qui se passe en toi dans ce bureau ?",
    choix: [
      { label: "Tu t'excuses. Tu promets de faire mieux.", vers: "s4a" },
      { label: "Tu restes silencieuse. Tu n'as plus les mots.", vers: "s4b" },
      { label: "Tu insistes. Tu essaies de ramener la conversation sur la charge de travail.", vers: "s4c" },
    ],
  },
  s4a: {
    reaction: "C'est automatique. Presque physique.\n\nTu sors du bureau avec la conviction diffuse que c'est ta faute. Que tu aurais dû mieux communiquer. Être plus—\n\n*Stop.*\n\nTu as travaillé soixante heures par semaine pendant trois semaines. Et tu sors d'un bureau en te demandant comment tu aurais pu mieux dire les choses.\n\nIl y a quelque chose qui cloche dans cette phrase.",
    choix: [{ label: "Quelques semaines plus tard →", vers: "s5" }],
  },
  s4b: {
    reaction: "Ce n'est pas de la lâcheté. C'est de l'épuisement.\n\nQuand on est à bout, les mots ne viennent plus. On sort du bureau avec un poids supplémentaire — et sans comprendre d'où il vient exactement.\n\n*La réalité que tu vis n'était pas le sujet dans ce bureau.*",
    choix: [{ label: "Quelques semaines plus tard →", vers: "s5" }],
  },
  s4c: {
    reaction: "*« Mais le problème c'est qu'on est deux pour faire le travail de trois — »*\n\nTon chef soupire. *« Sophie, on n'est pas là pour parler de ça. »*\n\nOn n'est pas là pour parler de ça.\n\n*Tu viens de comprendre quelque chose : dans ce bureau, la réalité que tu vis n'est pas le sujet.*",
    choix: [{ label: "Quelques semaines plus tard →", vers: "s5" }],
  },
  s5: {
    contexte: "Quelques semaines plus tard",
    sousTitre: "Le retournement",
    texte: [
      "Tu es en arrêt maladie. Le médecin a dit burn-out. Toi tu n'arrives pas encore à dire ce mot.",
      "Tu apprends par une collègue ce qui se passe dans le service depuis ton départ.",
      "La hiérarchie a convoqué **Karin**. On lui reproche son manque de solidarité. Le fait qu'elle n'ait pas compensé l'absence de Léa.",
      "*C'est la première fois qu'on lui dit quelque chose.*",
      "Pendant trois semaines, personne ne lui avait rien reproché. Pendant trois semaines, c'est toi qui compensais. Et maintenant que tu es en arrêt, c'est Karin qui est responsable de ce que l'institution n'a pas su gérer.",
    ],
    question: "Qu'est-ce que tu ressens en apprenant ça ?",
    choix: [
      { label: "De la colère — pour Karin.", vers: "s6a" },
      { label: "Un soulagement étrange — enfin un mot pour ce que tu as vécu.", vers: "s6b" },
      { label: "L'envie de lui écrire.", vers: "s6c" },
    ],
  },
  s6a: {
    reaction: "Elle a fait un choix que tu n'as pas pu faire. Se protéger. Ne pas compenser ce que l'institution devait gérer.\n\nEt maintenant on lui fait payer ce choix — alors qu'il était juste.\n\n*L'institution a trouvé quelqu'un à blâmer. Elle en trouve toujours un.*",
    choix: [{ label: "Suite →", vers: "complS" }],
  },
  s6b: {
    reaction: "Pendant des semaines tu t'es demandé ce que tu avais mal fait.\n\nMaintenant tu vois le mécanisme entier : quand quelqu'un compense, l'institution se tait. Quand quelqu'un se protège, l'institution condamne.\n\n*Dans les deux cas, elle ne se remet jamais en question.*",
    choix: [{ label: "Suite →", vers: "complS" }],
  },
  s6c: {
    reaction: "Pas pour analyser. Juste pour lui dire : je sais ce que tu traverses. Ce qu'on te reproche, c'est d'avoir refusé de te sacrifier à ma place.\n\n*Tu n'as pas encore la force de beaucoup de choses. Mais ça, tu peux le faire.*",
    choix: [{ label: "Suite →", vers: "complS" }],
  },
  complS: {
    completion: true,
    phrase: "Sophie est en arrêt. Le mot burn-out lui fait encore peur.\n\nMais elle vient de voir le mécanisme entier.\nEt ce qu'on voit, on peut commencer à le nommer.",
    versRessources: "fin-s",
  },
  "fin-s": {
    ressources: true,
    texteNommer: "Sophie n'a pas fait d'erreur professionnelle. Elle a fait ce que son éthique lui dictait.\n\nKarin n'a pas failli à sa solidarité. Elle a refusé de compenser ce que l'institution devait gérer.\n\nL'institution, elle, n'a jamais été convoquée dans aucun bureau.",
    faitReel: "Vincent de Gaulejac appelle ça la violence institutionnelle — pas la violence des intentions, mais celle d'une organisation qui transfère sur les individus la responsabilité de ses propres dysfonctionnements. Et qui change de coupable selon les besoins.",
    question: "Y a-t-il une situation que tu portes seul·e — et qui devrait être portée par l'institution ? Est-ce qu'il y a quelqu'un à qui tu pourrais le dire, avant que ça coûte quelque chose ?",
    versN2: "sv2-1",
  },
  "sv2-1": {
    niveau: 2,
    contexte: "Trois semaines plus tard — Appartement de Sophie",
    sousTitre: "L'idée qui germe",
    texte: [
      "Tu es en arrêt depuis trois semaines. Tu dors mieux. Pas bien — mieux.",
      "Tu envoies un message au groupe de l'équipe. Pas à la hiérarchie — à l'équipe.",
      "*« Est-ce que vous seriez partant·es pour qu'on se retrouve, informellement, pour parler du travail tel qu'il est vraiment ? Pas une réunion officielle. Juste nous. »*",
      "Trois réponses arrivent en moins d'une heure. Vous vous retrouvez chez toi un mercredi soir. Cinq personnes autour de ta table.",
    ],
    question: "Comment tu commences ?",
    choix: [
      { label: "Tu proposes que chacun·e réponde à une seule question : « Qu'est-ce qui t'empêche de faire ton travail correctement en ce moment ? »", vers: "sv2-2a" },
      { label: "Tu racontes ce que tu as vécu. Tu commences par toi.", vers: "sv2-2b" },
      { label: "Tu laisses la parole circuler librement. Sans structure.", vers: "sv2-2c" },
    ],
  },
  "sv2-2a": {
    niveau: 2,
    sousTitre: "Ce qui empêche de bien faire",
    reaction: "La question est simple. Et précisément parce qu'elle est simple, elle déplace quelque chose.\n\nKarin répond en premier. *« Le fait qu'on n'ait pas le temps de finir quoi que ce soit avant que quelque chose d'urgent arrive. »*\n\nSilence. Puis les autres parlent. Les mêmes mots reviennent : urgences, agenda impossible, pas de remplacement.\n\n*Ce n'est pas une liste de plaintes. C'est un diagnostic.*",
    choix: [{ label: "La question suivante →", vers: "sv2-3" }],
  },
  "sv2-2b": {
    niveau: 2,
    sousTitre: "Commencer par être honnête",
    reaction: "Tu parles pendant dix minutes. Tu dis tout — l'agenda de trente minutes, l'absence de Léa, la convocation, l'arrêt.\n\nQuand tu termines, Karin dit :\n\n*« Moi j'ai vécu presque la même chose il y a deux ans. Je n'en avais jamais parlé. »*\n\nEt ça commence. Parce que tu as montré que c'était possible de dire les choses vraiment.\n\n*Clot appelle ça le réel de l'activité — ce qu'on vit vraiment, pas ce qu'on est censé vivre.*",
    choix: [{ label: "La question suivante →", vers: "sv2-3" }],
  },
  "sv2-2c": {
    niveau: 2,
    sousTitre: "La conversation part dans tous les sens",
    reaction: "Les premières minutes sont difficiles — tout le monde parle en même temps, puis personne ne parle.\n\nQuelqu'un finit par dire : *« On devrait peut-être se donner une question à laquelle répondre chacun·e. »*\n\nTu proposes : *« Qu'est-ce qui t'empêche de faire ton travail correctement en ce moment ? »*\n\nEt là, ça se met en place.",
    choix: [{ label: "La question suivante →", vers: "sv2-3" }],
  },
  "sv2-3": {
    niveau: 2,
    contexte: "Une heure plus tard",
    sousTitre: "Nommer, c'est déjà quelque chose",
    texte: [
      "Vous avez parlé pendant une heure. Les mêmes problèmes sont apparus dans presque tous les témoignages.",
      "Quelqu'un dit : *« On devrait écrire ça. Pas pour se plaindre — pour avoir quelque chose de concret à montrer. »*",
      "Quelqu'un d'autre : *« À qui ? La hiérarchie va dire que c'est nos problèmes individuels. »*",
      "Silence.",
    ],
    question: "Qu'est-ce que tu proposes ?",
    choix: [
      { label: "« On écrit un document ensemble — ce qu'on a dit ce soir. Pas pour la hiérarchie. Pour nous. »", vers: "sv2-4a" },
      { label: "« On contacte le syndicat. Pas pour faire une grève — pour savoir ce qu'on peut faire. »", vers: "sv2-4b" },
      { label: "« On se revoit dans deux semaines. Et cette fois on invite les collègues qui n'étaient pas là. »", vers: "sv2-4c" },
    ],
  },
  "sv2-4a": {
    niveau: 2,
    reaction: "Quelqu'un sort son téléphone et commence à noter. Les autres corrigent, précisent, ajoutent.\n\nÀ la fin de la soirée, vous avez deux pages. Pas un rapport — une mémoire collective.\n\n*Ce document n'ira peut-être nulle part dans l'immédiat. Mais il existe. Et maintenant vous savez que vous n'êtes pas seul·es à penser ce que vous pensez.*",
    choix: [{ label: "Fin du scénario →", vers: "sv2-fin" }],
  },
  "sv2-4b": {
    niveau: 2,
    reaction: "Deux personnes hésitent. *« Je sais pas si je veux que ça devienne syndical tout de suite. »*\n\nTu réponds : *« C'est pas 'devenir syndical'. C'est juste savoir ce qu'on peut faire avec ce qu'on a. »*\n\nKarin dit qu'elle connaît quelqu'un au syndicat. Elle envoie un message ce soir-là.\n\n*Ce n'est pas une décision héroïque. C'est un message envoyé un mercredi soir depuis un appartement.*",
    choix: [{ label: "Fin du scénario →", vers: "sv2-fin" }],
  },
  "sv2-4c": {
    niveau: 2,
    reaction: "Vous finissez par dresser une liste de sept noms. Des gens qui n'avaient pas été invités parce que vous n'étiez pas sûr·es.\n\nMaintenant vous l'êtes un peu plus.\n\n*McAlevey appelle ça cartographier son lieu de travail — savoir qui est là, qui souffre en silence, qui pourrait bouger si on lui proposait quelque chose de concret.*",
    choix: [{ label: "Fin du scénario →", vers: "sv2-fin" }],
  },
  "sv2-fin": {
    niveau: 2,
    sousTitre: "Ce qui a changé ce soir",
    finN2: true,
    texteNommer: "Sophie n'a pas résolu la surcharge du service. Elle a fait quelque chose de plus petit et de plus difficile : elle a créé un espace où les gens ont pu dire la vérité sur leur travail, ensemble, sans que personne ne les juge.\n\n*C'est souvent là que ça commence.*",
    faitReel: "Coutrot et ses collègues ont documenté vingt ans d'enquêtes syndicales sur le travail réel. Leur conclusion : quand les travailleur·euses peuvent nommer collectivement ce qu'ils vivent vraiment, ils retrouvent de la fierté, sortent de la résignation — et commencent à construire des revendications pour lesquelles ils sont prêts à se mobiliser.",
    question: "Y a-t-il deux ou trois collègues à qui tu pourrais envoyer un message ce soir pour proposer de vous retrouver — juste pour parler du travail tel qu'il est vraiment ?",
    phrasePoint: "Se retrouver pour dire la vérité sur son travail, ensemble — le chercheur Coutrot a documenté ça comme le point de départ de toute revendication qui mobilise vraiment.",
  },
};

const PROGRESSIONS_S = {
  s1: 5, s2a: 18, s2b: 18, s2c: 18, s3: 40,
  s4a: 55, s4b: 55, s4c: 55, s5: 68,
  s6a: 82, s6b: 82, s6c: 82, complS: 88, "fin-s": 92,
  "sv2-1": 5, "sv2-2a": 25, "sv2-2b": 25, "sv2-2c": 25,
  "sv2-3": 55, "sv2-4a": 75, "sv2-4b": 75, "sv2-4c": 75, "sv2-fin": 100,
};

const NIVEAUX_S = {
  s1: 1, s2a: 1, s2b: 1, s2c: 1, s3: 1, s4a: 1, s4b: 1, s4c: 1,
  s5: 1, s6a: 1, s6b: 1, s6c: 1, complS: 1, "fin-s": 1,
  "sv2-1": 2, "sv2-2a": 2, "sv2-2b": 2, "sv2-2c": 2,
  "sv2-3": 2, "sv2-4a": 2, "sv2-4b": 2, "sv2-4c": 2, "sv2-fin": 2,
};

// =====================
// DONNÉES MARCO
// =====================

const NOEUDS_MARCO = {
  m1: {
    contexte: "Lundi matin — Unité de soins spécialisés en addictologie, hôpital public genevois",
    sousTitre: "Le planning",
    texte: [
      "Tu t'appelles **Marco**. Infirmier dans une unité spécialisée depuis plusieurs années. Ton service suit des personnes dépendantes — certaines viennent régulièrement depuis des mois. Elles te connaissent. Tu les connais.",
      "Ce matin, un nouveau planning apparaît. À partir du mois prochain : **un infirmier en moins par journée**.",
      "Personne n'a rien expliqué. Aucune séance d'information. Aucune consultation de l'équipe.",
    ],
    question: "Qu'est-ce que tu fais ?",
    choix: [
      { label: "Tu attends de voir. Peut-être que c'est provisoire.", vers: "m2a" },
      { label: "Tu en parles à un·e collègue. Juste pour savoir si tu as bien lu.", vers: "m2b" },
      { label: "Tu demandes immédiatement à voir ta responsable.", vers: "m2c" },
    ],
  },
  m2a: {
    reaction: "Une semaine passe. Deux. Le planning ne change pas.\n\nEntre-temps, tu as géré seul une situation qui aurait nécessité deux personnes. Ça s'est bien passé.\n\n*« Cette fois » est devenu une unité de mesure dans ce service.*",
    choix: [{ label: "Quelques jours plus tard →", vers: "m3" }],
  },
  m2b: {
    reaction: "Elle a vu le planning aussi. Elle n'a rien dit parce qu'elle pensait que tu étais au courant.\n\n*« C'est une décision de la direction ? »*\n\n*« Je sais pas. Personne nous a rien expliqué. »*\n\nCe n'est pas la première fois qu'une décision arrive sans explication. Mais c'est la première fois que ça touche directement la sécurité des patient·es.",
    choix: [{ label: "Quelques jours plus tard →", vers: "m3" }],
  },
  m2c: {
    reaction: "Elle dit que c'est « une décision budgétaire temporaire » et que « l'équipe devra s'adapter ». Avec le ton de quelqu'un qui sait que c'est insuffisant.\n\n*S'adapter comment, exactement, quand un patient en crise ne peut pas attendre ?*",
    choix: [{ label: "Quelques jours plus tard →", vers: "m3" }],
  },
  m3: {
    contexte: "La salle de pause",
    sousTitre: "Toute l'équipe, ensemble",
    texte: [
      "Quelqu'un propose d'en parler en équipe. Pas une réunion formelle — juste prendre le temps, ensemble.",
      "Vous êtes là, toute l'équipe. C'est rare d'être tous ensemble comme ça, en dehors des transmissions.",
      "Quelqu'un pose la question à voix haute : *« Vous savez ce que ça veut dire concrètement, un infirmier en moins ici ? »*",
    ],
    question: "Ce qui se passe dans cette pièce :",
    choix: [
      { label: "La conversation tourne en rond. Chacun dit ce qu'il pense, mais ça ne mène nulle part.", vers: "m4a" },
      { label: "L'équipe nomme ce que tout le monde sait : seul·es face à des situations qu'on ne devrait pas gérer seul·es.", vers: "m4b" },
    ],
  },
  m4a: {
    reaction: "C'est souvent comme ça. Pas parce que personne ne pense rien — mais parce que se plaindre ensemble n'est pas la même chose qu'agir ensemble.\n\nMais quelque chose a changé. Le problème a été dit à voix haute, collectivement.\n\nLe lendemain, quelqu'un propose d'écrire un signalement formel sur ce que ça implique pour la sécurité des patient·es.",
    choix: [
      { label: "Tu proposes que toute l'équipe signe.", vers: "m5a" },
      { label: "Tu attends de voir si quelqu'un d'autre prend l'initiative.", vers: "m5b" },
    ],
  },
  m4b: {
    reaction: "Silence. Vrai silence — pas le silence du désaccord. Celui de la reconnaissance.\n\nVous venez de mettre des mots sur quelque chose qui existait sans avoir été dit ensemble.\n\nQuelqu'un propose d'écrire un courrier au service de surveillance — pas pour se plaindre, mais pour signaler ce que ça implique pour la sécurité des patient·es.\n\n*L'équipe entière signe.*",
    choix: [{ label: "Le courrier est envoyé →", vers: "m6" }],
  },
  m5a: {
    reaction: "Vous l'écrivez ensemble en une demi-heure. Pas de jargon — des faits. Ce que ça veut dire concrètement, un infirmier en moins dans cette unité.\n\nTous les noms en bas. Pas un nom seul — toute l'équipe.\n\n*Trois noms ensemble, c'est différent d'un nom seul. Huit noms, c'est autre chose encore.*",
    choix: [{ label: "Quelques jours plus tard →", vers: "m6" }],
  },
  m5b: {
    reaction: "Personne ne prend l'initiative. La semaine passe. Le planning reste.\n\nDeux semaines plus tard, un incident se produit. Rien de grave — mais tout le monde sait que ça aurait pu l'être. Cette fois, quelqu'un propose d'écrire. Et tout le monde signe.",
    choix: [{ label: "Le courrier est parti →", vers: "m6" }],
  },
  m6: {
    contexte: "Une semaine après l'envoi du courrier",
    sousTitre: "La convocation",
    texte: [
      "La responsable convoque toute l'équipe.",
      "Le ton est clair dès le début : vous n'auriez pas dû écrire ce courrier sans passer par la hiérarchie. C'est une question de loyauté. De procédure.",
      "Tu regardes tes collègues autour de la table.",
    ],
    question: "Qu'est-ce que tu ressens dans cette pièce ?",
    choix: [
      { label: "De la honte. Peut-être qu'on a mal fait.", vers: "m7a" },
      { label: "De la colère. On a fait ce qu'il fallait faire.", vers: "m7b" },
      { label: "Du soulagement. Le courrier a atterri quelque part.", vers: "m7c" },
    ],
  },
  m7a: {
    reaction: "C'est ce que la convocation est censée produire. Et ça fonctionne — pendant quelques minutes.\n\nPuis tu te souviens de ce qui vous a poussé·es à écrire. Un patient en crise. Seul avec lui.\n\n*La honte ne dure pas longtemps quand on se souvient pourquoi on a agi.*",
    choix: [{ label: "Fin du scénario →", vers: "complM" }],
  },
  m7b: {
    reaction: "L'équipe n'a pas écrit ce courrier pour nuire à l'unité. Elle l'a écrit parce que c'est son métier de garantir la sécurité des patient·es.\n\nLa procédure interne n'avait pas fonctionné. Qu'est-ce qu'on était censé·es faire — se taire ?\n\n*Une institution qui convoque une équipe a entendu quelque chose qu'elle aurait préféré ne pas entendre.*",
    choix: [{ label: "Fin du scénario →", vers: "complM" }],
  },
  m7c: {
    reaction: "Parce que la convocation prouve que le courrier a atterri quelque part. Qu'on n'a pas crié dans le vide.\n\n*Une institution qui convoque est une institution qui a entendu quelque chose qu'elle aurait préféré ignorer.*",
    choix: [{ label: "Fin du scénario →", vers: "complM" }],
  },
  complM: {
    completion: true,
    phrase: "L'équipe a écrit un courrier. Elle a été convoquée.\nElle a tenu.\n\nCe n'est pas rien.",
    versRessources: "fin-m",
  },
  "fin-m": {
    ressources: true,
    texteNommer: "Une équipe qui écrit un courrier ensemble n'est pas une équipe qui trahit son institution. C'est une équipe qui prend au sérieux ce que son institution dit vouloir : la sécurité des patient·es.\n\nÊtre convoqué·es pour ça n'est pas une punition — c'est la preuve que la voix collective dérange davantage que le silence individuel.",
    faitReel: "Les décisions budgétaires qui réduisent l'encadrement dans les services de soins spécialisés transfèrent le risque sur les professionnel·les et sur les patient·es. Nommer ce risque collectivement — par écrit, avec tous les noms — c'est refuser que ce transfert reste invisible.",
    question: "Y a-t-il une décision qui affecte la qualité des soins dont tout le monde parle en couloir — mais que personne n'a encore mise par écrit, collectivement ?",
    versN2: "mv2-1",
  },
  "mv2-1": {
    niveau: 2,
    contexte: "Le lendemain de la convocation",
    sousTitre: "Qu'est-ce qu'on fait maintenant ?",
    texte: [
      "La convocation est passée. L'équipe est sortie de la réunion ensemble — personne n'a rétropédalé.",
      "Mais le planning n'a toujours pas changé. Et la question reste entière : on s'arrête là, ou on continue ?",
      "Dans le couloir, après la fin de service, trois collègues s'attardent.",
      "*« On fait quoi maintenant ? »*",
    ],
    question: "Qu'est-ce que tu proposes ?",
    choix: [
      { label: "« On attend leur réponse au courrier. On leur a donné dix jours. »", vers: "mv2-2a" },
      { label: "« On documente. Chaque situation difficile depuis le changement de planning, on la note. »", vers: "mv2-2b" },
      { label: "« On contacte le syndicat. Pas pour faire une grève — pour savoir ce qu'on peut faire. »", vers: "mv2-2c" },
    ],
  },
  "mv2-2a": {
    niveau: 2,
    reaction: "Dix jours passent. Pas de réponse.\n\nLes institutions répondent rarement dans les délais qu'on leur donne. Mais le silence est lui-même une réponse : ils espèrent que vous allez passer à autre chose.\n\n*Est-ce que vous passez à autre chose ?*",
    choix: [
      { label: "Non. On documente ce qui se passe.", vers: "mv2-2b" },
      { label: "On contacte le syndicat pour savoir quoi faire du silence.", vers: "mv2-2c" },
    ],
  },
  "mv2-2b": {
    niveau: 2,
    reaction: "Vous créez un document partagé. Chaque fois qu'une situation aurait nécessité deux infirmiers et qu'il n'y en avait qu'un, quelqu'un note : date, heure, ce qui s'est passé.\n\nAu bout de trois semaines, vous avez onze entrées.\n\n*Ce n'est plus une opinion. C'est un dossier.*",
    choix: [{ label: "Fin du scénario →", vers: "mv2-fin" }],
  },
  "mv2-2c": {
    niveau: 2,
    reaction: "Un·e secrétaire syndical·e vient vous rencontrer. Dans la salle de pause, après le service.\n\nElle vous écoute. Elle pose des questions précises : est-ce que vous avez documenté des incidents ? Quel est le ratio légal minimal ?\n\n*Vous réalisez que vous avez des droits que vous ne connaissiez pas. Et que votre courrier était un premier pas — pas le dernier.*",
    choix: [{ label: "Fin du scénario →", vers: "mv2-fin" }],
  },
  "mv2-fin": {
    niveau: 2,
    sousTitre: "La voix collective, ça s'entretient",
    finN2: true,
    texteNommer: "Marco et son équipe n'ont pas obtenu de victoire immédiate. Mais ils ont fait quelque chose que beaucoup d'équipes ne font pas : ils ont tenu ensemble après la convocation.\n\n*C'est exactement là que la plupart des mobilisations s'arrêtent — ou continuent.*",
    faitReel: "Labor Notes, revue militante américaine de formation syndicale, documente depuis 40 ans une constante : les équipes qui tiennent après la première pression sont celles qui ont pris le temps de décider ensemble de la prochaine étape. Une date. Une action. Un document.",
    question: "Dans ton équipe, est-ce qu'il y a quelque chose qui mériterait d'être documenté — pas pour se plaindre, mais pour ne plus laisser le risque rester invisible ?",
    phrasePoint: "Tenir ensemble après la première pression — Labor Notes, revue militante de formation syndicale, le documente depuis 40 ans comme le moment décisif.",
  },
};

const PROGRESSIONS_M = {
  m1: 5, m2a: 18, m2b: 18, m2c: 18, m3: 35,
  m4a: 50, m4b: 52, m5a: 62, m5b: 62, m6: 72,
  m7a: 85, m7b: 85, m7c: 85, complM: 90, "fin-m": 94,
  "mv2-1": 5, "mv2-2a": 30, "mv2-2b": 65, "mv2-2c": 65, "mv2-fin": 100,
};

const NIVEAUX_M = {
  m1: 1, m2a: 1, m2b: 1, m2c: 1, m3: 1, m4a: 1, m4b: 1,
  m5a: 1, m5b: 1, m6: 1, m7a: 1, m7b: 1, m7c: 1, complM: 1, "fin-m": 1,
  "mv2-1": 2, "mv2-2a": 2, "mv2-2b": 2, "mv2-2c": 2, "mv2-fin": 2,
};

// =====================
// DONNÉES NADIA
// =====================

const NOEUDS_NADIA = {
  na1: {
    contexte: "Mardi matin — École spécialisée, canton de Genève",
    sousTitre: "Avant que les enfants arrivent",
    texte: [
      "Tu t'appelles **Nadia**. Éducatrice spécialisée depuis onze ans dans la même institution. Tu as connu l'école avant le changement de loi.",
      "Depuis ce changement, le profil des enfants a évolué — les situations sont plus complexes, les familles traversent des crises plus lourdes. L'encadrement, lui, n'a pas bougé.",
      "Ce matin, tu arrives avec un **dossier d'observation de douze pages** à rendre pour vendredi. Pour l'administration cantonale. Pas pour l'enfant — pour l'administration.",
      "Dans vingt minutes, tu accueilles un groupe de six enfants. Dont un qui a fait une crise violente hier.",
    ],
    question: "Qu'est-ce que tu fais ?",
    choix: [
      { label: "Tu commences le dossier. Quinze minutes, tu abats quatre pages.", vers: "na2a" },
      { label: "Tu laisses le dossier et tu prépares l'accueil du groupe.", vers: "na2b" },
      { label: "Tu envoies un message à ta collègue Iris : « Comment tu gères, toi ? »", vers: "na2c" },
    ],
  },
  na2a: {
    reaction: "Les enfants arrivent. Tu poses le stylo. Le soir, tu reprends. Comme hier. Comme avant-hier.\n\n*Tu as arrêté de compter les heures supplémentaires il y a longtemps — ça ne changeait rien, alors autant ne pas savoir.*",
    choix: [{ label: "La pause de l'après-midi →", vers: "na3" }],
  },
  na2b: {
    reaction: "La journée se passe. Intensément — comme d'habitude. L'enfant qui avait fait une crise hier est calme.\n\nLe soir, le dossier est toujours là.\n\n*C'est pour ça que tu es là. Pas pour remplir des cases.*",
    choix: [{ label: "La pause de l'après-midi →", vers: "na3" }],
  },
  na2c: {
    reaction: "*« Je gère pas »*, répond Iris. *« Je fais semblant. »*\n\nC'est la réponse la plus honnête que tu aies reçue depuis longtemps.",
    choix: [{ label: "La pause de l'après-midi →", vers: "na3" }],
  },
  na3: {
    contexte: "15h30 — Salle du personnel",
    sousTitre: "Mehdi part en juin",
    texte: [
      "Temps de pause. Vous êtes plusieurs dans la salle du personnel. Quelqu'un a apporté des gâteaux.",
      "Iris dit, entre deux bouchées : *« Vous savez que Mehdi part en juin ? »*",
      "Mehdi. Deux ans dans l'équipe. Quelqu'un de bien. Quelqu'un qui connaissait les enfants.",
      "Silence.",
      "*« C'est le troisième depuis janvier »*, dit quelqu'un d'autre.",
    ],
    question: "Qu'est-ce qui se dit dans cette pièce ?",
    choix: [
      { label: "Rien de plus. On soupire. On finit les gâteaux. On repart.", vers: "na4a" },
      { label: "Quelqu'un nomme ce que tout le monde pense.", vers: "na4b" },
      { label: "Tu dis quelque chose — pas forcément les bons mots, mais quelque chose.", vers: "na4c" },
    ],
  },
  na4a: {
    reaction: "C'est comme ça depuis deux ans. Les gens partent, on forme les nouveaux, on repart.\n\nMais quelque chose se perd à chaque départ — pas juste une personne, mais tout ce qu'elle savait sur les enfants. Tout ce qui ne s'écrit pas dans un dossier de douze pages.\n\n*Le tournus est devenu le rythme normal de l'institution. Et personne ne le remet en question officiellement.*",
    choix: [{ label: "Quelques semaines plus tard →", vers: "na5" }],
  },
  na4b: {
    reaction: "*« On forme des gens pour qu'ils partent au bout de deux ans. Parce que personne ne tient plus longtemps dans ces conditions. »*\n\nSilence. Pas le silence du désaccord — celui de la reconnaissance.\n\n*« Et pendant ce temps on nous demande de remplir des grilles d'évaluation qui servent à personne ici. »*\n\nTu penses aux douze pages sur ton bureau. Tu penses à l'enfant qui avait fait une crise hier. Ces deux choses ne sont pas séparées.",
    choix: [{ label: "Quelques semaines plus tard →", vers: "na5" }],
  },
  na4c: {
    reaction: "*« Moi je sais plus quoi dire aux nouveaux quand ils arrivent. Je peux pas leur promettre que ça va aller. »*\n\nIris te regarde. Elle hoche la tête.\n\n*« On leur dit la vérité alors. C'est tout ce qu'on peut faire. »*\n\nCe n'est pas une solution. Mais c'est un début — nommer honnêtement ce qui se passe.",
    choix: [{ label: "Quelques semaines plus tard →", vers: "na5" }],
  },
  na5: {
    contexte: "Quelques semaines plus tard",
    sousTitre: "Se retrouver en dehors",
    texte: [
      "Après la pause, quelqu'un propose quelque chose d'inhabituel.",
      "Pas une réunion formelle. Pas un courrier à la direction. Juste se retrouver en dehors des heures, sans ordre du jour, pour parler de ce que le métier est devenu.",
      "*« Le syndicat organise ce genre d'espaces »*, dit Iris. *« Pour parler du travail tel qu'il est vraiment. »*",
    ],
    question: "Qu'est-ce que tu réponds ?",
    choix: [
      { label: "« J'ai pas le temps en ce moment. »", vers: "na6a" },
      { label: "« Je savais pas que ça existait. »", vers: "na6b" },
      { label: "« Qui d'autre viendrait ? »", vers: "na6c" },
    ],
  },
  na6a: {
    reaction: "C'est vrai. Tu n'as pas le temps.\n\n*C'est aussi exactement pour ça que tu devrais y aller.*\n\nLe manque de temps n'est pas un obstacle à la mobilisation — c'est souvent la raison principale pour laquelle elle est nécessaire.",
    choix: [{ label: "Fin du scénario →", vers: "complN" }],
  },
  na6b: {
    reaction: "Ça existe. Et ce que vous venez de faire dans cette salle de pause — nommer ensemble ce qui se passe — c'est exactement ce que ces espaces permettent de faire, avec des gens qui ont des outils pour aller plus loin.",
    choix: [{ label: "Fin du scénario →", vers: "complN" }],
  },
  na6c: {
    reaction: "Iris regarde autour de la table.\n\nTrois mains se lèvent. Dont la tienne, sans que tu aies décidé de la lever.",
    choix: [{ label: "Fin du scénario →", vers: "complN" }],
  },
  complN: {
    completion: true,
    phrase: "Nadia a toujours ses douze pages à rendre vendredi.\nMehdi part quand même en juin.\n\nMais quelque chose a été dit dans cette salle de pause\nqui n'existait pas avant.",
    versRessources: "fin-n",
  },
  "fin-n": {
    ressources: true,
    texteNommer: "Nadia connaît son métier. Elle sait ce qu'un enfant en difficulté a besoin — du temps, de la continuité, quelqu'un qui le connaît vraiment.\n\nLe tournus n'est pas un problème de personnes. C'est la conséquence prévisible d'un système qui épuise les professionnel·les plus vite qu'il ne les forme.",
    faitReel: "Le changement de loi sur l'enseignement spécialisé a modifié le profil des enfants accueillis sans prévoir les ressources correspondantes. Chaque départ emporte deux ans de connaissance des enfants — une connaissance qui ne figure dans aucune grille d'évaluation.",
    question: "Y a-t-il un·e collègue qui est là depuis longtemps, qui voit ce que tu vois, et à qui tu n'as jamais vraiment dit ce que tu penses du travail tel qu'il est devenu ?",
    versN2: "nv2-na1",
  },
  "nv2-na1": {
    niveau: 2,
    contexte: "Deux semaines plus tard — Même institution",
    sousTitre: "Rendre le tournus visible",
    texte: [
      "Vous vous êtes retrouvé·es. Cinq personnes de l'équipe, un soir après le service.",
      "Quelqu'un a apporté une liste : tous les départs depuis trois ans. Noms, durée dans l'institution, raison officielle.",
      "Onze personnes en trois ans. Dans une équipe de quinze.",
      "*Dit comme ça, ça prend une autre dimension.*",
    ],
    question: "Qu'est-ce qu'on fait de cette liste ?",
    choix: [
      { label: "On la garde pour nous. Pour ne plus oublier ce qu'on sait.", vers: "nv2-na2a" },
      { label: "On contacte les ancien·nes collègues pour savoir pourquoi ils·elles sont parti·es vraiment.", vers: "nv2-na2b" },
      { label: "On la présente à la direction — avec une demande de réunion pour en parler.", vers: "nv2-na2c" },
    ],
  },
  "nv2-na2a": {
    niveau: 2,
    reaction: "Ce document devient votre mémoire collective. Chaque nouvelle personne qui arrive dans l'équipe le voit.\n\nEt chaque départ qui s'ajoute n'est plus une surprise individuelle — c'est un fait parmi d'autres faits.\n\n*Rendre visible ce qui est invisible, c'est le premier acte politique d'une équipe qui décide de ne plus se taire.*",
    choix: [{ label: "Fin du scénario →", vers: "nv2-na-fin" }],
  },
  "nv2-na2b": {
    niveau: 2,
    reaction: "Vous envoyez des messages à sept ancien·nes collègues. Cinq répondent.\n\nLes raisons officielles étaient : « opportunité professionnelle », « raisons personnelles ».\n\nLes raisons réelles : épuisement, sentiment d'inutilité face aux enfants qu'on ne peut pas vraiment aider, dossiers administratifs qui prennent le dessus sur le soin.\n\n*C'est la même chose. Dit cinq fois.*",
    choix: [{ label: "Fin du scénario →", vers: "nv2-na-fin" }],
  },
  "nv2-na2c": {
    niveau: 2,
    reaction: "La direction accepte la réunion. Elle arrive avec des chiffres sur le budget et une présentation sur les « défis du secteur ».\n\nVous arrivez avec votre liste et cinq témoignages d'ancien·nes collègues.\n\nLa réunion ne règle rien. Mais quelque chose a changé : vous n'êtes plus des individus qui se plaignent. Vous êtes une équipe qui documente.\n\n*Ce n'est pas la même chose.*",
    choix: [{ label: "Fin du scénario →", vers: "nv2-na-fin" }],
  },
  "nv2-na-fin": {
    niveau: 2,
    sousTitre: "Une équipe qui documente",
    finN2: true,
    texteNommer: "Nadia et son équipe n'ont pas arrêté le tournus. Elles ont transformé une accumulation de départs individuels en problème collectif documenté.\n\n*C'est la différence entre se plaindre et construire un dossier. Entre subir et nommer.*",
    faitReel: "Coutrot et ses collègues montrent que les revendications qui mobilisent vraiment sont celles que les travailleur·euses ont construites elles-mêmes, à partir de leur expérience réelle. Documenter le tournus ensemble, c'est déjà construire la revendication.",
    question: "Si tu faisais la liste des collègues qui sont parti·es de ton service ces trois dernières années — qu'est-ce que cette liste dirait sur les conditions de travail ?",
    phrasePoint: "Nommer ensemble ce qu'on vit vraiment au travail — c'est le point de départ de toute revendication qui mobilise vraiment, selon le chercheur Coutrot.",
  },
};

const PROGRESSIONS_N = {
  na1: 5, na2a: 18, na2b: 18, na2c: 20, na3: 38,
  na4a: 52, na4b: 55, na4c: 52, na5: 68,
  na6a: 82, na6b: 82, na6c: 85, complN: 90, "fin-n": 94,
  "nv2-na1": 5, "nv2-na2a": 50, "nv2-na2b": 50, "nv2-na2c": 50, "nv2-na-fin": 100,
};

const NIVEAUX_N = {
  na1: 1, na2a: 1, na2b: 1, na2c: 1, na3: 1, na4a: 1, na4b: 1, na4c: 1,
  na5: 1, na6a: 1, na6b: 1, na6c: 1, complN: 1, "fin-n": 1,
  "nv2-na1": 2, "nv2-na2a": 2, "nv2-na2b": 2, "nv2-na2c": 2, "nv2-na-fin": 2,
};


// =====================
// APP PRINCIPALE
// =====================

export default function App() {
  const [ecran, setEcran] = useState("accueil");
  const topRef = useRef(null);

  const aller = (e) => {
    setEcran(e);
    setTimeout(() => {
      if (topRef.current) topRef.current.scrollIntoView();
      try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch(e) {}
    }, 10);
  };

  return (
    <>
      <div ref={topRef} style={{ position: "absolute", top: 0 }} />
      <style>{styles}</style>
      {ecran === "theorie" && <EcranTheorie onMenu={() => aller("menu")} onOutils={() => aller("outils")} />}
      {ecran === "outils" && <EcranOutils onMenu={() => aller("menu")} onTheorie={() => aller("theorie")} />}
      {ecran === "yasmine" && <EcranYasmine onMenu={() => aller("menu")} onOutils={() => aller("outils")} onTheorie={() => aller("theorie")} />}
      {ecran === "sophie" && <EcranScenario noeuds={NOEUDS_SOPHIE} progressions={PROGRESSIONS_S} niveaux={NIVEAUX_S} noeudInitial="s1" phraseN2="Se retrouver pour dire la vérité sur son travail, ensemble — le chercheur Coutrot a documenté ça comme le point de départ de toute revendication qui mobilise vraiment." onMenu={() => aller("menu")} onOutils={() => aller("outils")} onTheorie={() => aller("theorie")} />}
      {ecran === "marco" && <EcranScenario noeuds={NOEUDS_MARCO} progressions={PROGRESSIONS_M} niveaux={NIVEAUX_M} noeudInitial="m1" phraseN2="Tenir ensemble après la première pression — Labor Notes, revue militante de formation syndicale, le documente depuis 40 ans comme le moment décisif." onMenu={() => aller("menu")} onOutils={() => aller("outils")} onTheorie={() => aller("theorie")} />}
      {ecran === "nadia" && <EcranScenario noeuds={NOEUDS_NADIA} progressions={PROGRESSIONS_N} niveaux={NIVEAUX_N} noeudInitial="na1" phraseN2="Nommer ensemble ce qu'on vit vraiment au travail — c'est le point de départ de toute revendication qui mobilise vraiment, selon le chercheur Coutrot." onMenu={() => aller("menu")} onOutils={() => aller("outils")} onTheorie={() => aller("theorie")} />}
      {ecran === "menu" && (
        <div className="ecran">
          <div className="bande bande-bleu" style={{ borderTopColor: "var(--rouge)" }}>
            <button className="bande-retour" onClick={() => aller("accueil")}>←</button>
            <span className="bande-texte">Choisir un scénario</span>
          </div>
          <div className="corps-titre">
            <span className="label">De quoi parle ton quotidien ?</span>
            <h1>Choisis<br /><em>ta situation</em></h1>
            <p style={{ fontSize: 14, color: "var(--gris)", fontStyle: "italic", marginBottom: 32 }}>Les prénoms changent. Les situations, tu les connais.</p>
            {SCENARIOS_MENU.map(s => (
              <button
                key={s.id}
                className="carte-scenario"
                onClick={() => aller(s.id)}
              >
                <div className="carte-numero">Scénario {s.numero}</div>
                <div className="carte-nom">{s.nom}</div>
                <div className="carte-accroche">{s.accroche}</div>
                <div className="carte-tags">{s.tags}</div>
              </button>
            ))}
            <div className="liens-bas">
              <button className="lien-texte" onClick={() => aller("theorie")}>Pourquoi ça arrive — comprendre les enjeux →</button>
              <button className="lien-texte lien-texte-bleu" onClick={() => aller("outils")}>Comment on bouge — outils pour agir →</button>
            </div>
          </div>
        </div>
      )}
      {ecran === "accueil" && (
        <div className="ecran">
          <div className="bande bande-bleu">
            <span className="bande-texte">Jeu de mise en situation — secteur public genevois</span>
          </div>
          <div className="corps-titre">
            <span className="label">Secteur public genevois · 2026</span>
            <h1>On fait avec<em> —</em><br />et après ?</h1>
            <p className="accroche">
              Ce n'est pas que les services publics se dégradent.<br />
              C'est qu'on vous demande de faire tenir quelque chose<br />
              qui ne tient plus — et de faire comme si c'était normal.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--gris)", fontStyle: "italic", marginBottom: 24, marginTop: -8 }}>
              Ce jeu parle aussi de ce qu'on ressent quand on réalise qu'on n'est pas seul·e. Ce n'est pas rien.
            </p>
            <div className="intro-bloc">
              Ce jeu part de situations réelles vécues par des professionnel·les du secteur public genevois. Pas de bonne réponse. Pas de score. Juste des choix ordinaires — et la question de ce qu'on peut faire ensemble.
            </div>
            <div className="btns-accueil">
              <button className="btn-primaire" onClick={() => aller("menu")}>Jouer un scénario →</button>
              <button className="btn-sec-rouge" onClick={() => aller("theorie")}>Pourquoi ça arrive — comprendre les enjeux →</button>
              <button className="btn-sec-bleu" onClick={() => aller("outils")}>Comment on bouge — outils pour agir →</button>
            </div>
            <div className="info-bas">4 scénarios · 5 à 10 minutes chacun · Jouable sur téléphone</div>
          </div>
        </div>
      )}
    </>
  );
}
