const shared = {
  fr: [
    {
      title: "Cadrer les usages et les priorités",
      paragraphs: [
        "Un projet commence par les personnes qui utiliseront la solution et les tâches qu'elles doivent accomplir. Nous clarifions les profils concernés, les étapes actuelles, les irritants, les données manipulées et les contraintes de l'activité. Cette analyse permet de distinguer les règles indispensables des préférences d'interface et de définir un premier périmètre réaliste. Elle prend aussi en compte les situations d'erreur, les accès nécessaires et les dépendances avec les outils déjà utilisés. Le résultat attendu est décrit de façon observable afin que les décisions de conception et les tests restent liés au besoin initial.",
      ],
    },
    {
      title: "Concevoir une expérience claire et accessible",
      paragraphs: [
        "La structure de l'information, les libellés, les retours après une action et les chemins de navigation déterminent si un outil est facile à prendre en main. Les maquettes et prototypes servent à vérifier ces choix avant d'investir dans toutes les fonctionnalités. L'interface est pensée pour les écrans visés, les personnes qui utilisent un clavier ou un lecteur d'écran et les contenus qui évolueront. Une animation ou un effet visuel n'est ajouté que s'il aide à comprendre l'état du système. La cohérence entre les pages limite les erreurs et facilite l'apprentissage par les nouveaux utilisateurs.",
      ],
    },
    {
      title: "Livrer, mesurer et faire évoluer",
      paragraphs: [
        "Le développement avance par étapes vérifiables : les fonctions prioritaires sont réalisées, testées et présentées avant d'élargir le périmètre. Les tests portent sur les parcours normaux, les entrées invalides, les permissions et les erreurs des services externes. Avant la mise en ligne, nous vérifions les contenus, les liens, l'affichage sur mobile, la performance et les conditions de déploiement. Après livraison, les retours et les usages observés aident à choisir les améliorations. La documentation, les accès, les sauvegardes et les responsabilités de maintenance sont clarifiés pour que la solution puisse continuer à évoluer.",
      ],
    },
  ],
  en: [
    {
      title: "Define users and priorities",
      paragraphs: [
        "A project starts with the people who will use the solution and the tasks they need to complete. We clarify the user groups, current steps, friction points, data involved and business constraints. This separates essential rules from interface preferences and helps define a realistic first scope. It also considers error cases, required access and dependencies on existing tools. The intended outcome is described in observable terms so that design decisions and tests remain connected to the original need rather than expanding into unrelated features.",
      ],
    },
    {
      title: "Design a clear and accessible experience",
      paragraphs: [
        "Information structure, labels, feedback after an action and navigation paths all affect how easily people can use a product. Wireframes and prototypes help check those choices before investing in every feature. The interface is considered across target screens, keyboard use, assistive technology and content that will change over time. Animation or visual effects are used only when they help explain the system's state. Consistent patterns across pages reduce mistakes and make it easier for new users to learn the product.",
      ],
    },
    {
      title: "Deliver, learn and improve",
      paragraphs: [
        "Development moves through verifiable steps: priority features are built, tested and reviewed before the scope grows. Tests cover expected journeys, invalid input, permissions and failures from external services. Before launch, we check content, links, mobile layouts, performance and deployment requirements. After delivery, feedback and observed usage help determine what to improve next. Documentation, access, backups and maintenance responsibilities are clarified so the solution can continue to evolve without losing sight of its original purpose.",
      ],
    },
  ],
  it: [
    {
      title: "Definire utenti e priorità",
      paragraphs: [
        "Un progetto inizia dalle persone che utilizzeranno la soluzione e dalle attività che devono completare. Chiariamo i gruppi di utenti, i passaggi attuali, i punti critici, i dati coinvolti e i vincoli aziendali. Questo separa le regole essenziali dalle preferenze d'interfaccia e aiuta a definire un primo ambito realistico. Considera inoltre i casi d'errore, gli accessi necessari e le dipendenze dagli strumenti già in uso, descrivendo il risultato atteso in modo verificabile affinché progettazione e test restino legati al bisogno iniziale.",
      ],
    },
    {
      title: "Progettare un'esperienza chiara e accessibile",
      paragraphs: [
        "La struttura delle informazioni, le etichette, i riscontri dopo un'azione e i percorsi di navigazione determinano la facilità d'uso di un prodotto. Wireframe e prototipi aiutano a verificare queste scelte prima di investire in ogni funzionalità. L'interfaccia è pensata per gli schermi previsti, l'uso da tastiera, le tecnologie assistive e i contenuti che cambieranno nel tempo. Animazioni o effetti visivi vengono usati solo quando chiariscono lo stato del sistema, mentre la coerenza tra le pagine riduce gli errori.",
      ],
    },
    {
      title: "Rilasciare, verificare e migliorare",
      paragraphs: [
        "Lo sviluppo procede per passaggi verificabili: le funzionalità prioritarie vengono realizzate, testate e riviste prima di ampliare l'ambito. I test coprono i percorsi attesi, gli input non validi, i permessi e gli errori dei servizi esterni. Prima del lancio controlliamo contenuti, link, layout mobile, prestazioni e requisiti di deploy. Dopo la consegna, feedback e utilizzo reale guidano i miglioramenti successivi, con documentazione, accessi e backup definiti fin dall'inizio.",
      ],
    },
  ],
};

const pages = {
  "applications-sur-mesure": {
    fr: [
      {
        title: "Quand une application web sur mesure est-elle pertinente ?",
        paragraphs: [
          "Une application web devient pertinente lorsque plusieurs personnes doivent consulter ou modifier les mêmes informations, suivre des règles métier précises ou réaliser des opérations qui seraient fragiles dans des fichiers dispersés. Elle peut centraliser un suivi, guider une demande, organiser des dossiers ou donner à différents profils une vue adaptée à leurs responsabilités. Le besoin ne se résume pas à reproduire un tableur dans un navigateur : il faut comprendre les décisions prises à chaque étape, les contrôles nécessaires et les exceptions à traiter. Cette compréhension détermine si un outil spécifique est justifié ou si une solution existante suffit.",
        ],
      },
      {
        title: "Définir un périmètre qui peut être livré",
        paragraphs: [
          "Le périmètre est construit à partir des parcours prioritaires et des résultats attendus. Pour chaque fonction, nous précisons qui peut l'utiliser, quelles informations elle demande, ce qu'elle produit et ce qui arrive en cas d'erreur. Les rôles, les validations et les règles de conservation des données sont définis avant d'être transformés en écrans et en logique serveur. Une première version peut couvrir le flux le plus important, puis intégrer des fonctions secondaires après retour d'expérience. Ce découpage limite le risque d'accumuler des options avant de savoir si elles résolvent réellement le problème quotidien.",
        ],
      },
      {
        title: "Structurer les données et les permissions",
        paragraphs: [
          "Une application métier doit rendre les informations faciles à retrouver tout en empêchant les accès qui ne sont pas nécessaires. Le modèle de données, la recherche, les filtres et l'historique sont pensés ensemble afin que les utilisateurs comprennent la source et l'état d'un dossier. Les autorisations sont vérifiées côté serveur pour chaque opération sensible, pas seulement en masquant des boutons. Les données personnelles ou confidentielles nécessitent une collecte limitée, une durée de conservation cohérente et des accès maîtrisés. Les intégrations avec d'autres outils doivent également préciser les responsabilités en cas d'indisponibilité ou de synchronisation incomplète.",
        ],
      },
      {
        title: "Soigner les parcours quotidiens",
        paragraphs: [
          "Les utilisateurs passent souvent plus de temps dans les actions répétées que dans les fonctions spectaculaires. Des formulaires avec des consignes compréhensibles, des valeurs par défaut prudentes, une validation au bon moment et une confirmation explicite réduisent les erreurs. Les tableaux de bord doivent montrer les informations nécessaires à une décision, sans multiplier les indicateurs qui n'ont pas d'usage défini. L'affichage s'adapte aux appareils réellement utilisés par l'équipe. Les états de chargement, les résultats vides et les erreurs sont conçus comme des parties normales du parcours, afin que personne ne reste bloqué sans savoir quoi faire.",
        ],
      },
      {
        title: "Préparer une application maintenable",
        paragraphs: [
          "Une application continue de vivre après sa mise en ligne : les règles métier évoluent, les dépendances sont mises à jour et de nouveaux utilisateurs arrivent. Les tests des parcours essentiels et des permissions rendent les modifications moins risquées. Les journaux aident à comprendre un incident, mais ne doivent pas exposer de mots de passe, de jetons ou de données personnelles inutiles. Les sauvegardes et les procédures de restauration sont définies selon l'importance des données. La documentation indique les choix structurants, les accès nécessaires et les opérations courantes. Cette base permet de faire évoluer le produit progressivement au lieu de recommencer lors du prochain besoin.",
        ],
      },
    ],
    en: [
      {
        title: "When is a custom web application appropriate?",
        paragraphs: [
          "A web application can be appropriate when several people need to work with the same information, follow specific business rules or complete operations that are fragile in scattered files. It might centralise tracking, guide a request, organise records or give each role a view that fits its responsibilities. The problem is not simply to recreate a spreadsheet in a browser: we need to understand the decisions made at each step, the checks required and the exceptions to handle. That understanding helps determine whether custom software is justified or an existing product is enough.",
        ],
      },
      {
        title: "Define a scope that can be delivered",
        paragraphs: [
          "Scope is shaped around priority journeys and expected outcomes. For each feature, we clarify who can use it, what information it needs, what it produces and what happens when something goes wrong. Roles, approvals and data-retention rules are defined before they become screens and server-side behaviour. A first release can cover the most important workflow, with secondary features considered after feedback. This reduces the risk of accumulating options before knowing whether they solve a real day-to-day problem.",
        ],
      },
      {
        title: "Structure data and permissions",
        paragraphs: [
          "A business application should make information easy to find while preventing unnecessary access. Data models, search, filters and history are designed together so people can understand the source and status of a record. Permissions for sensitive operations are checked on the server, not only by hiding buttons. Personal or confidential data calls for limited collection, appropriate retention and controlled access. Integrations with other tools should also define what happens when a service is unavailable or a synchronisation is incomplete.",
        ],
      },
      {
        title: "Improve everyday journeys",
        paragraphs: [
          "People often spend more time on repeated tasks than on impressive one-off features. Forms with clear instructions, cautious defaults, timely validation and explicit confirmation can prevent mistakes. Dashboards should present information needed for a decision rather than multiplying metrics without a defined use. Layouts should fit the devices the team actually uses. Loading states, empty results and errors are normal parts of a journey, so they should be designed to prevent people from getting stuck without knowing what to do next.",
        ],
      },
      {
        title: "Plan for maintainable software",
        paragraphs: [
          "An application keeps changing after launch: business rules evolve, dependencies need updates and new users arrive. Tests for essential journeys and permissions make changes less risky. Logs help diagnose incidents but should not expose passwords, tokens or unnecessary personal data. Backups and restoration procedures should reflect how important the data is. Documentation records key decisions, required access and routine operations. This foundation makes it possible to improve the product gradually instead of starting again when the next need appears.",
        ],
      },
    ],
    it: [
      {
        title: "Quando è adatta un'applicazione web su misura?",
        paragraphs: [
          "Un'applicazione web è indicata quando più persone devono consultare o aggiornare le stesse informazioni, seguire regole aziendali precise o svolgere operazioni fragili su file sparsi. Può centralizzare il monitoraggio, guidare una richiesta, organizzare pratiche o offrire a ciascun ruolo una vista dedicata alle sue responsabilità. Non si tratta semplicemente di replicare un foglio di calcolo nel browser, ma di comprendere decisioni, controlli ed eccezioni di ogni passaggio per capire se serve uno strumento dedicato.",
        ],
      },
      {
        title: "Definire un ambito rilasciabile",
        paragraphs: [
          "L'ambito si costruisce attorno ai percorsi prioritari e ai risultati attesi. Per ogni funzionalità chiariamo chi può usarla, quali dati richiede, cosa produce e come gestisce gli errori. Ruoli, approvazioni e regole di conservazione dei dati vengono definiti prima di diventare schermate e logica server. Una prima versione può coprire il flusso principale, integrando le funzioni secondarie dopo i primi riscontri concreti.",
        ],
      },
      {
        title: "Strutturare dati e permessi",
        paragraphs: [
          "Un'applicazione aziendale deve rendere le informazioni facili da trovare impedendo al contempo gli accessi non necessari. Modelli dati, ricerca, filtri e cronologia sono progettati insieme per chiarire origine e stato di ogni elemento. I permessi delle operazioni sensibili vengono verificati lato server, non solo nascondendo pulsanti, e le integrazioni definiscono come comportarsi quando un servizio esterno non risponde.",
        ],
      },
      {
        title: "Curare i percorsi quotidiani",
        paragraphs: [
          "Gli utenti trascorrono più tempo nelle attività ripetitive che nelle funzioni accessorie. Moduli con indicazioni chiare, valori predefiniti prudenti, convalide tempestive e conferme esplicite riducono gli errori. Le dashboard dovrebbero mostrare solo le metriche utili alle decisioni, su tutti i dispositivi usati dal team, progettando stati di caricamento, elenchi vuoti ed errori affinché nessuno resti bloccato.",
        ],
      },
      {
        title: "Progettare un software manutenibile",
        paragraphs: [
          "Un'applicazione continua a evolvere dopo il lancio: le regole aziendali cambiano, le dipendenze si aggiornano e arrivano nuovi utenti. I test sui percorsi principali e sui permessi rendono più sicure le modifiche. I log aiutano a diagnosticare i problemi senza esporre credenziali o dati personali superflui, mentre backup, ripristino e documentazione chiara permettono di far crescere il prodotto nel tempo.",
        ],
      },
    ],
  },
  "plateformes-web": {
    fr: [
      {
        title: "Organiser plusieurs parcours dans une même plateforme",
        paragraphs: [
          "Une plateforme web relie souvent plusieurs types d'utilisateurs : visiteurs, clients, équipes internes, partenaires ou administrateurs. Chacun doit trouver les actions et informations correspondant à son rôle sans être noyé dans des fonctions inutiles. La conception commence par une cartographie des parcours et des échanges entre ces profils. On identifie les étapes où une personne crée une information, où une autre la vérifie et où le système doit notifier ou conserver une trace. Cette vue d'ensemble permet de construire une navigation cohérente plutôt qu'une collection de pages indépendantes.",
        ],
      },
      {
        title: "Définir les comptes, rôles et contenus",
        paragraphs: [
          "Les comptes et les permissions sont au cœur des portails professionnels. Il faut définir qui peut consulter, créer, modifier, valider ou supprimer chaque type de contenu, et comment ces droits évoluent si une équipe change. Les espaces privés doivent rester distincts des contenus publics et les actions sensibles doivent être vérifiées sur le serveur. Les notifications, invitations et procédures de récupération de compte ont aussi un impact sur la confiance. Le modèle doit rester simple à expliquer aux administrateurs et suffisamment précis pour éviter qu'un utilisateur voie ou modifie des données hors de son périmètre.",
        ],
      },
      {
        title: "Connecter les outils sans perdre la cohérence",
        paragraphs: [
          "Une plateforme peut échanger avec un CRM, un service de paiement, un outil de gestion ou une API métier. Avant de réaliser une intégration, nous identifions quelle application est la source de vérité, quelles données circulent, à quel moment la synchronisation se produit et comment les échecs sont signalés. Les secrets d'accès restent côté serveur et les erreurs doivent être explicites sans exposer de détails sensibles. Une intégration robuste prévoit les doublons, les délais de réponse et les interruptions temporaires. Cette préparation évite des états contradictoires difficiles à diagnostiquer pour les équipes.",
        ],
      },
      {
        title: "Rendre les espaces et les informations faciles à parcourir",
        paragraphs: [
          "Quand une plateforme contient de nombreux contenus, la recherche, les filtres et les catégories deviennent aussi importants que les pages elles-mêmes. Les termes utilisés doivent correspondre au vocabulaire des personnes, et les résultats doivent indiquer leur statut ou leur date lorsque cela aide à choisir. Les interfaces doivent fonctionner sur téléphone comme sur ordinateur, car les membres d'une équipe ne travaillent pas toujours au même endroit. Les tableaux d'administration gagnent à présenter les actions fréquentes en priorité et à demander une confirmation lorsqu'une modification est difficile à annuler.",
        ],
      },
      {
        title: "Prévoir une plateforme capable de grandir",
        paragraphs: [
          "L'évolution d'une plateforme dépend du nombre d'utilisateurs, du volume de contenus et des règles qui changent. La structure doit permettre de faire évoluer les fonctions sans rendre chaque modification risquée. Des tests ciblés vérifient les permissions, les intégrations et les parcours principaux ; une surveillance adaptée aide à repérer les erreurs après le lancement. Il faut également définir la gestion des comptes inactifs, la conservation des données, les sauvegardes et les procédures de reprise. Cette approche soutient la croissance sans imposer d'emblée une complexité disproportionnée.",
        ],
      },
    ],
    en: [
      {
        title: "Coordinate several journeys in one platform",
        paragraphs: [
          "A web platform often connects different user groups: visitors, customers, internal teams, partners or administrators. Each group should find the actions and information relevant to its role without being overwhelmed by unrelated features. Design begins by mapping journeys and the hand-offs between people. We identify where someone creates information, where another person reviews it and where the system should notify or keep a record. This shared view helps create coherent navigation rather than a collection of disconnected pages.",
        ],
      },
      {
        title: "Define accounts, roles and content",
        paragraphs: [
          "Accounts and permissions are central to professional portals. Decide who can view, create, edit, approve or remove each type of content, and how those rights change when a team changes. Private areas must remain separate from public information, and sensitive actions must be checked on the server. Notifications, invitations and account recovery also affect trust. The permission model should be easy for administrators to explain and precise enough to prevent people from seeing or changing information outside their responsibilities.",
        ],
      },
      {
        title: "Connect tools without losing consistency",
        paragraphs: [
          "A platform may exchange information with a CRM, payment provider, management tool or business API. Before building an integration, identify which application is the source of truth, what data moves, when synchronisation happens and how failures are reported. Access secrets stay on the server, and error messages should be clear without exposing sensitive details. A resilient integration considers duplicates, slow responses and temporary outages. This preparation prevents conflicting states that are difficult for teams to diagnose.",
        ],
      },
      {
        title: "Make spaces and information easy to navigate",
        paragraphs: [
          "When a platform contains substantial content, search, filters and categories matter as much as individual pages. Terms should match users' vocabulary, and results should show status or date when that helps people choose. Interfaces should work on phones as well as computers because teams do not always work in one place. Administration tables should prioritise frequent actions and ask for confirmation when a change is difficult to reverse.",
        ],
      },
      {
        title: "Prepare a platform that can grow",
        paragraphs: [
          "A platform's evolution depends on user numbers, content volume and changing rules. Its structure should allow features to change without making every update risky. Focused tests cover permissions, integrations and key journeys; suitable monitoring helps identify problems after launch. Decide how inactive accounts, data retention, backups and recovery procedures will be handled. This approach supports growth without introducing disproportionate complexity at the start.",
        ],
      },
    ],
    it: [
      {
        title: "Coordinare più percorsi in un'unica piattaforma",
        paragraphs: [
          "Una piattaforma web mette in relazione diversi gruppi di utenti: visitatori, clienti, team interni, partner o amministratori. Ciascuno deve trovare azioni e informazioni adatte al proprio ruolo senza essere sommerso da funzioni inutili. La progettazione parte dalla mappatura dei percorsi e dei passaggi tra le persone, individuando dove si creano i dati, chi li verifica e quando inviare notifiche, per creare una navigazione coerente.",
        ],
      },
      {
        title: "Definire account, ruoli e contenuti",
        paragraphs: [
          "Account e permessi sono al centro dei portali professionali. Occorre stabilire chi può visualizzare, creare, modificare, approvare o rimuovere ciascun tipo di contenuto e come cambiano i diritti quando varia il team. Le aree riservate restano separate dalle informazioni pubbliche e le azioni sensibili vanno verificate sul server, insieme a inviti, notifiche e procedure chiare di recupero account.",
        ],
      },
      {
        title: "Collegare gli strumenti senza perdere coerenza",
        paragraphs: [
          "Una piattaforma può scambiare dati con un CRM, un sistema di pagamento, uno strumento gestionale o un'API aziendale. Prima dell'integrazione definiamo quale applicazione è la fonte autorevole, quali dati circolano, quando avviene la sincronizzazione e come vengono segnalati gli errori. Le credenziali restano sul server e il sistema prevede duplicati, risposte lente e interruzioni temporanee.",
        ],
      },
      {
        title: "Rendere spazi e informazioni facili da consultare",
        paragraphs: [
          "Quando una piattaforma contiene molti contenuti, ricerca, filtri e categorie diventano essenziali quanto le singole pagine. I termini devono riflettere il linguaggio degli utenti e i risultati devono indicare stato o data quando aiuta a scegliere. Le interfacce devono funzionare bene sia su smartphone sia su desktop e le tabelle di gestione devono richiedere conferma per le azioni difficili da annullare.",
        ],
      },
      {
        title: "Preparare una piattaforma pronta a crescere",
        paragraphs: [
          "L'evoluzione di una piattaforma dipende dal numero di utenti, dal volume dei contenuti e dalle regole che cambiano nel tempo. La struttura deve consentire modifiche senza rendere rischioso ogni aggiornamento. Test mirati su permessi e integrazioni, monitoraggio adeguato e regole chiare per account inattivi, conservazione dati e backup sostengono la crescita senza complessità inutili.",
        ],
      },
    ],
  },
  "application-mobile": {
    fr: [
      {
        title: "Partir des situations où le téléphone est utile",
        paragraphs: [
          "Une application mobile est pertinente lorsque les utilisateurs ont besoin d'accéder à une fonction en déplacement, de recevoir une information au bon moment ou d'effectuer une tâche liée à l'appareil. Il faut observer le contexte : durée d'utilisation, qualité du réseau, taille de l'écran, saisie possible et fréquence des interruptions. Certaines fonctions sont mieux servies par un site web responsive ; d'autres justifient une application installée, par exemple pour des interactions hors ligne ou des capacités matérielles précises. Cette distinction évite de demander une installation lorsque le navigateur répond déjà au besoin.",
        ],
      },
      {
        title: "Choisir les parcours et les appareils visés",
        paragraphs: [
          "Le périmètre mobile est défini autour des tâches prioritaires et des appareils réellement utilisés. Les parcours doivent rester courts, avec une hiérarchie visuelle lisible et des commandes faciles à toucher. Les formulaires sont adaptés au clavier du téléphone et ne demandent que les informations nécessaires. Il faut aussi tenir compte des différences entre systèmes, des tailles d'écran, des permissions accordées et des habitudes d'accessibilité. Un prototype sur plusieurs formats aide à repérer les difficultés avant d'investir dans une implémentation complète.",
        ],
      },
      {
        title: "Gérer le réseau, les notifications et les données",
        paragraphs: [
          "Les connexions mobiles peuvent être lentes ou disparaître au cours d'une action. L'application doit indiquer si une opération est enregistrée, en attente ou à reprendre, sans donner une fausse confirmation. Les notifications ne sont utiles que si elles apportent une information attendue et si l'utilisateur garde le contrôle de ses préférences. La collecte de localisation, de contacts ou d'autres données sensibles doit répondre à un besoin explicite et être expliquée. Les permissions sont demandées au moment pertinent, et les données locales sont protégées selon leur sensibilité.",
        ],
      },
      {
        title: "Maintenir une expérience rapide et accessible",
        paragraphs: [
          "La réactivité d'une application dépend du poids des écrans, des appels réseau et du travail réalisé sur l'appareil. Les fonctions essentielles doivent rester utilisables sans attendre le chargement de contenus secondaires. Le contraste, la taille des zones tactiles, les libellés accessibles et la compatibilité avec les outils d'assistance sont vérifiés dès la conception. Les animations doivent respecter les préférences de réduction du mouvement et ne pas masquer une action. Tester sur des appareils et des conditions réseau variés révèle des problèmes qu'un seul téléphone récent ne permettrait pas de voir.",
        ],
      },
      {
        title: "Préparer les mises à jour et le suivi",
        paragraphs: [
          "Une application mobile doit être maintenue sur la durée : les systèmes changent, les bibliothèques évoluent et les utilisateurs signalent de nouveaux cas. Le suivi des versions, la gestion des erreurs et les tests de régression réduisent le risque lors d'une mise à jour. Il faut définir comment les données sont synchronisées, ce qui arrive lors d'une déconnexion et comment l'utilisateur récupère son compte. Les notes de version et les consignes d'assistance rendent les changements compréhensibles. Le plan de livraison tient compte du processus de distribution et des responsabilités d'administration.",
        ],
      },
    ],
    en: [
      {
        title: "Start with situations where mobile helps",
        paragraphs: [
          "A mobile application is useful when people need a feature while travelling, timely information or a task connected to the device. Consider the context: session length, network quality, screen size, available input and interruptions. Some needs are better served by a responsive website; others justify an installed app, for example when offline interaction or specific device capabilities are essential. This distinction avoids asking people to install software when a browser already solves the problem.",
        ],
      },
      {
        title: "Choose journeys and target devices",
        paragraphs: [
          "Mobile scope is defined around priority tasks and the devices people actually use. Journeys should be concise, with a clear visual hierarchy and controls that are easy to tap. Forms should work well with a phone keyboard and request only necessary information. Consider operating-system differences, screen sizes, granted permissions and accessibility habits. A prototype on several formats helps uncover friction before investing in a complete implementation.",
        ],
      },
      {
        title: "Handle networks, notifications and data",
        paragraphs: [
          "Mobile connections can be slow or disappear during an action. The app should show whether an operation is saved, pending or needs to be retried, without giving false confirmation. Notifications help only when they provide expected information and users remain in control of their preferences. Location, contacts or other sensitive data should be collected only for a clear purpose and explained. Ask for permissions when they are relevant, and protect locally stored data according to its sensitivity.",
        ],
      },
      {
        title: "Keep the experience fast and accessible",
        paragraphs: [
          "Application responsiveness depends on screen weight, network requests and work performed on the device. Essential features should remain usable without waiting for secondary content. Contrast, touch-target size, accessible labels and assistive-technology support should be checked during design. Animation should respect reduced-motion preferences and never obscure an action. Testing across devices and network conditions reveals issues that a single recent phone would not expose.",
        ],
      },
      {
        title: "Plan updates and ongoing support",
        paragraphs: [
          "A mobile application needs ongoing maintenance: operating systems change, libraries evolve and users report new cases. Version tracking, error handling and regression tests reduce the risks of updates. Decide how data is synchronised, what happens offline and how people recover an account. Release notes and support guidance make changes understandable. Delivery planning should also account for the distribution process and the responsibilities involved in managing the application.",
        ],
      },
    ],
    it: [
      {
        title: "Partire dalle situazioni in cui il mobile è davvero utile",
        paragraphs: [
          "Un'applicazione mobile è indicata quando le persone hanno bisogno di accedere a una funzione in mobilità, ricevere informazioni puntuali o svolgere attività legate al dispositivo. Occorre osservare durata d'uso, qualità della rete, dimensione dello schermo e interruzioni frequenti. Alcune esigenze sono servite meglio da un sito responsive; altre giustificano un'app installata, evitando di chiedere l'installazione quando il browser basta già.",
        ],
      },
      {
        title: "Scegliere percorsi e dispositivi di destinazione",
        paragraphs: [
          "L'ambito mobile si definisce attorno alle attività prioritarie e ai dispositivi realmente usati. I percorsi devono restare brevi, con gerarchia visiva chiara e comandi facili da toccare. I moduli sono ottimizzati per la tastiera dello smartphone e richiedono solo i dati necessari, tenendo conto di differenze tra sistemi operativi, permessi concessi e abitudini di accessibilità.",
        ],
      },
      {
        title: "Gestire rete, notifiche e dati",
        paragraphs: [
          "Le connessioni mobili possono essere lente o interrompersi durante un'operazione. L'app deve indicare se un'azione è salvata, in attesa o da riprovare, senza dare false conferme. Le notifiche sono utili solo quando portano informazioni attese e l'utente mantiene il controllo delle preferenze; i permessi sensibili vengono chiesti solo quando servono e spiegati con chiarezza.",
        ],
      },
      {
        title: "Mantenere un'esperienza veloce e accessibile",
        paragraphs: [
          "La reattività dipende dal peso delle schermate, dalle richieste di rete e dal lavoro eseguito sul dispositivo. Le funzioni principali devono restare utilizzabili senza attendere contenuti secondari. Contrasto, dimensione delle aree tattili, etichette accessibili e preferenze di riduzione del movimento vengono verificati su più dispositivi e condizioni di rete reali.",
        ],
      },
      {
        title: "Pianificare aggiornamenti e supporto",
        paragraphs: [
          "Un'app mobile richiede manutenzione nel tempo: sistemi operativi e librerie evolvono e gli utenti segnalano nuovi casi. Tracciamento delle versioni, gestione degli errori e test di regressione riducono i rischi a ogni rilascio. È importante definire sincronizzazione dei dati, comportamento offline, recupero dell'account e processo di distribuzione.",
        ],
      },
    ],
  },
  "application-desktop": {
    fr: [
      {
        title: "Répondre aux contraintes du poste de travail",
        paragraphs: [
          "Un logiciel desktop peut être adapté lorsque les équipes travaillent longtemps sur un poste, manipulent des fichiers volumineux, ont besoin d'une intégration locale ou utilisent un environnement réseau contrôlé. Le projet doit préciser les systèmes visés, les droits d'installation, les périphériques nécessaires et les politiques de sécurité de l'organisation. Si les utilisateurs doivent accéder au même outil depuis plusieurs lieux, il faut aussi décider comment les données sont synchronisées et quelles opérations restent possibles hors connexion. Ces contraintes orientent l'architecture avant le choix de la technologie.",
        ],
      },
      {
        title: "Simplifier les opérations répétées",
        paragraphs: [
          "Les logiciels de bureau sont souvent utilisés pour des tâches fréquentes et détaillées. La navigation doit permettre de passer rapidement d'un dossier à l'autre, de retrouver une action et de comprendre les changements effectués. Les raccourcis clavier peuvent aider les utilisateurs réguliers, mais les actions doivent rester découvrables pour les nouveaux. Les confirmations sont réservées aux opérations qui ont une conséquence importante, et les modifications sensibles peuvent nécessiter un historique. L'interface est testée avec les volumes de données réalistes et la résolution d'écran prévue.",
        ],
      },
      {
        title: "Gérer les fichiers et les intégrations locales",
        paragraphs: [
          "L'accès au système de fichiers, aux imprimantes, aux lecteurs ou à d'autres applications doit être défini précisément. L'application demande uniquement les permissions nécessaires, explique les opérations importantes et protège les informations temporaires. Les imports et exports valident le format, signalent les lignes non conformes et évitent d'écraser des données sans avertissement. Une intégration locale doit rester compréhensible pour l'équipe de support et documenter ses dépendances. Ces précautions rendent les échanges de données plus prévisibles et facilitent le diagnostic en cas d'incident.",
        ],
      },
      {
        title: "Distribuer les versions et protéger les postes",
        paragraphs: [
          "La distribution d'un logiciel implique l'installation, la configuration, les mises à jour et parfois des restrictions imposées par l'environnement professionnel. Il faut déterminer qui peut installer une version, comment les mises à jour sont annoncées et comment revenir à un état stable si elles échouent. Les secrets ne doivent pas être intégrés au programme et les accès aux services doivent être limités. La compatibilité avec les outils de sécurité de l'organisation se vérifie avant la mise en production, afin d'éviter de découvrir tardivement un blocage de déploiement.",
        ],
      },
      {
        title: "Assurer la continuité et la maintenance",
        paragraphs: [
          "Un outil de bureau doit rester utilisable lorsque le réseau ou un service externe est momentanément indisponible, si le métier l'exige. Les données locales et synchronisées doivent avoir des règles claires de sauvegarde, de conflit et de restauration. Des tests couvrent les différentes versions de système d'exploitation, l'installation et les principaux parcours. La documentation permet à l'équipe de savoir où trouver les journaux, comment signaler un problème et quelles informations joindre sans divulguer de données sensibles. Cette préparation aide à maintenir le logiciel au fil des mises à jour et des changements d'équipement.",
        ],
      },
    ],
    en: [
      {
        title: "Fit the constraints of the workstation",
        paragraphs: [
          "Desktop software can be suitable when teams spend long periods at a workstation, handle large files, need local integrations or operate within a controlled network. The project should identify target operating systems, installation rights, required devices and the organisation's security policies. If users need the same tool in several locations, decide how data is synchronised and which tasks remain available offline. These constraints should guide the architecture before a technology is selected.",
        ],
      },
      {
        title: "Make repeated operations easier",
        paragraphs: [
          "Desktop products are often used for frequent, detailed work. Navigation should make it quick to move between records, find an action and understand what changed. Keyboard shortcuts can help experienced users, while actions should remain discoverable for new ones. Confirmation is reserved for consequential operations, and sensitive changes may need an audit history. Test the interface with realistic data volumes and the screen resolutions people will use.",
        ],
      },
      {
        title: "Handle files and local integrations",
        paragraphs: [
          "Access to the file system, printers, drives or other applications should be defined precisely. The software requests only necessary permissions, explains important operations and protects temporary information. Imports and exports validate formats, report invalid rows and avoid overwriting data without warning. Local integrations should be understandable to the support team and document their dependencies. These safeguards make data exchange predictable and help diagnose problems when something goes wrong.",
        ],
      },
      {
        title: "Distribute versions and protect workstations",
        paragraphs: [
          "Distributing desktop software involves installation, configuration, updates and sometimes restrictions from a managed environment. Decide who can install a release, how updates are announced and how to return to a stable version if an update fails. Secrets should never be embedded in the application, and access to services should be limited. Compatibility with organisational security tools should be checked before release to avoid discovering a deployment blocker too late.",
        ],
      },
      {
        title: "Support continuity and maintenance",
        paragraphs: [
          "A desktop tool may need to keep working when a network or external service is temporarily unavailable. Local and synchronised data need clear rules for backup, conflicts and restoration. Tests cover supported operating systems, installation and the main journeys. Documentation helps a team find logs, report a problem and provide useful diagnostic details without disclosing sensitive data. This preparation supports the software through future updates and changes in equipment.",
        ],
      },
    ],
    it: [
      {
        title: "Adattarsi ai vincoli della postazione di lavoro",
        paragraphs: [
          "Un software desktop è adatto quando i team lavorano a lungo su una postazione, gestiscono file voluminosi, richiedono integrazioni locali o operano in una rete controllata. Il progetto definisce sistemi operativi supportati, diritti di installazione, periferiche necessarie e politiche di sicurezza, chiarendo come vengono sincronizzati i dati e quali operazioni restano disponibili offline.",
        ],
      },
      {
        title: "Semplificare le operazioni ripetitive",
        paragraphs: [
          "I software desktop sono spesso utilizzati per attività frequenti e dettagliate. La navigazione deve permettere di spostarsi rapidamente tra le schede, trovare subito un'azione e capire cosa è cambiato. Le scorciatoie da tastiera aiutano chi usa lo strumento ogni giorno mantenendo al contempo azioni chiare per i nuovi utenti, con conferme riservate alle operazioni più delicate.",
        ],
      },
      {
        title: "Gestire file e integrazioni locali",
        paragraphs: [
          "L'accesso a file system, stampanti, unità o altre applicazioni va definito con precisione. Il software richiede solo i permessi indispensabili, spiega le operazioni critiche e protegge i file temporanei. Importazioni ed esportazioni convalidano i formati, segnalano le righe non valide ed evitano sovrascritture accidentali, documentando le dipendenze per il supporto.",
        ],
      },
      {
        title: "Distribuire le versioni e proteggere i dispositivi",
        paragraphs: [
          "La distribuzione di un software desktop comprende installazione, configurazione, aggiornamenti e possibili restrizioni aziendali. Occorre definire chi può installare un rilascio, come vengono comunicati gli aggiornamenti e come tornare a una versione stabile in caso di problemi, evitando di inserire segreti nell'applicazione e verificando la compatibilità con gli strumenti di sicurezza.",
        ],
      },
      {
        title: "Garantire continuità e manutenzione",
        paragraphs: [
          "Uno strumento desktop deve poter continuare a funzionare se la rete o un servizio esterno sono temporaneamente non disponibili. I dati locali e sincronizzati richiedono regole chiare di backup, risoluzione dei conflitti e ripristino. Test sui sistemi supportati e documentazione diagnostica aiutano il team nel tempo.",
        ],
      },
    ],
  },
};

const additional = {
  fr: {
    "application-desktop": [
      {
        title: "Vérifier la compatibilité avant le déploiement",
        paragraphs: [
          "Les systèmes et les règles d'installation doivent être validés avec l'équipe avant la livraison.",
        ],
      },
    ],
    "applications-sur-mesure": [],
    "plateformes-web": [],
    "application-mobile": [],
  },
  en: {
    "applications-sur-mesure": [
      {
        title: "Make business rules explicit",
        paragraphs: [
          "Custom software is most useful when it reflects how decisions are actually made. A request may need approval from one role, additional information from another, or a clear reason when it cannot proceed. We identify these rules with the people who own the process and make them visible in the interface. This avoids relying on informal knowledge held by one team member. Rules should be specific enough to test, but also understandable to the people who need to maintain them. When a process changes, the application can then be updated deliberately instead of accumulating exceptions that are difficult to explain.",
        ],
      },
    ],
    "plateformes-web": [
      {
        title: "Build trust across organisations",
        paragraphs: [
          "When a portal serves more than one team or organisation, boundaries between their records matter. The platform should make it clear which workspace a person is using and should check access whenever data is requested or changed. Invitations, role changes and account recovery need predictable steps, especially when an administrator is not available every day. Shared content should have an owner and an update process so that users do not rely on outdated instructions. These details may seem smaller than the main feature set, but they influence whether people trust the platform and can collaborate through it safely.",
        ],
      },
      {
        title: "Keep publishing workflows understandable",
        paragraphs: [
          "A platform's content has a lifecycle: it is drafted, reviewed, approved, updated and sometimes archived. Editors should know which fields are required, who can publish and how to correct an error after release. Draft states, dates and clear ownership reduce confusion between versions. Content that changes over time needs periodic review so that instructions, prices or schedules do not become misleading. With several languages, define how translations relate to one another and what visitors see when one version is not ready. These decisions make the platform easier to administer as its content grows.",
        ],
      },
    ],
    "application-mobile": [
      {
        title: "Respect the user's attention and control",
        paragraphs: [
          "A mobile product competes with interruptions, limited battery and the user's attention. Each notification should have a clear purpose, arrive at a useful time and lead to a relevant screen. People should be able to change notification preferences and understand why sensitive permissions are requested. The application should not collect location or device information merely because the operating system makes it available. Short, readable content and clear confirmation make actions easier on a small screen. Where a task takes longer, the interface should explain progress and allow the user to return without losing work. These choices support confidence as well as usability.",
        ],
      },
      {
        title: "Support a complete task from first use",
        paragraphs: [
          "A mobile journey should explain what a person can do before asking them to create an account or provide optional details. If sign-in is necessary, recovery and changes of device should be considered alongside the first session. Important actions need clear confirmation, and a person should be able to review information before submitting it. When a task depends on a web service, the app should distinguish a temporary connection problem from a rejected request and offer a safe way to continue. Reviewing these cases early makes the product more dependable for people who use it in short sessions or in changing conditions.",
        ],
      },
    ],
    "application-desktop": [
      {
        title: "Fit deployment to the organisation",
        paragraphs: [
          "Desktop software is used within a wider environment of managed devices, user accounts and support procedures. Before delivery, identify whether installation is performed by each person or by an administrator, which operating-system versions must be supported and whether updates need approval. The application should communicate failures in a way that helps support staff investigate without exposing private data. If several versions may be used at once, compatibility and data migration need a plan. Clear release notes help users understand what changed, while a rollback option can reduce disruption if a new release conflicts with a workstation policy.",
        ],
      },
      {
        title: "Make large and detailed work manageable",
        paragraphs: [
          "Desktop screens offer room for dense information, but showing every field at once can make work harder rather than faster. The interface should group related details, keep the current task visible and make destructive actions distinct from routine ones. Search and keyboard navigation can help people who manage many records, while clear labels support occasional users. Where a process takes several steps, preserve entered information when the user moves between views and explain what remains incomplete. These practical details should be tested with representative workflows and realistic data, not only with empty demonstration screens.",
        ],
      },
    ],
  },
  it: {
    "applications-sur-mesure": [
      {
        title: "Rendere esplicite le regole di business",
        paragraphs: [
          "Il software su misura è più efficace quando riflette il modo in cui vengono prese realmente le decisioni. Una richiesta può richiedere l'approvazione di un ruolo, dati aggiuntivi da un altro o una motivazione chiara quando non può proseguire. Identifichiamo queste regole con chi gestisce il processo e le rendiamo visibili nell'interfaccia, così da poterle testare e aggiornare in modo trasparente senza accumulare eccezioni difficili da spiegare.",
        ],
      },
      {
        title: "Misurare i risultati e pianificare i miglioramenti",
        paragraphs: [
          "Dopo il rilascio, indicatori mirati aiutano a capire se la soluzione semplifica davvero il lavoro quotidiano: tempi di completamento, richieste da correggere o rapidità nel trovare una pratica. I dati vanno raccolti nel minimo indispensabile e affiancati dai riscontri diretti degli utenti, così da orientare l'evoluzione continua verso le priorità più utili.",
        ],
      },
      {
        title: "Seguire ogni richiesta dall'inizio alla chiusura",
        paragraphs: [
          "Un flusso operativo può iniziare con l'invio di una richiesta e passare per verifica, approvazione, esecuzione e chiusura. L'interfaccia deve mostrare chiaramente lo stato di ogni fase e il responsabile dell'azione successiva, mantenendo uno storico tracciabile delle modifiche e regole chiare per duplicati o dati mancanti.",
        ],
      },
      {
        title: "Coordinare revisione e pubblicazione",
        paragraphs: [
          "Un'applicazione aziendale necessita di procedure chiare per verificare le informazioni prima di renderle disponibili. Definiamo chi redige, chi revisiona e chi approva la pubblicazione, con stati evidenti, cronologia essenziale e notifiche collegate ad azioni concrete.",
        ],
      },
    ],
    "plateformes-web": [
      {
        title: "Costruire fiducia tra team e organizzazioni",
        paragraphs: [
          "Quando un portale serve più team o organizzazioni, la separazione tra i rispettivi dati è fondamentale. La piattaforma deve mostrare chiaramente in quale area di lavoro si sta operando e verificare i permessi a ogni lettura o modifica, garantendo procedure affidabili per inviti, cambi di ruolo e recupero account.",
        ],
      },
      {
        title: "Offrire informazioni adatte al contesto dell'utente",
        paragraphs: [
          "Le informazioni utili a un amministratore differiscono da quelle necessarie a un cliente o a un partner. La piattaforma può offrire a ciascuno una vista mirata mantenendo un'unica fonte dati autorevole, con etichette chiare, date di aggiornamento leggibili e piena usabilità anche su dispositivi mobili.",
        ],
      },
      {
        title: "Mantenere comprensibili i flussi editoriali",
        paragraphs: [
          "I contenuti pubblicati seguono un ciclo di vita preciso: bozza, revisione, approvazione, aggiornamento ed eventuale archiviazione. Chi pubblica deve sapere quali campi sono obbligatori e come correggere un errore dopo il rilascio, gestendo in modo ordinato anche gli aggiornamenti nelle diverse lingue.",
        ],
      },
    ],
    "application-mobile": [
      {
        title: "Rispettare l'attenzione e il controllo dell'utente",
        paragraphs: [
          "Un'app mobile compete con interruzioni, batteria limitata e attenzione ridotta. Ogni notifica deve avere uno scopo chiaro, arrivare al momento giusto e portare a una schermata pertinente, lasciando all'utente il pieno controllo delle preferenze e spiegando sempre il motivo di eventuali permessi sensibili.",
        ],
      },
      {
        title: "Supportare un'attività completa fin dal primo utilizzo",
        paragraphs: [
          "Il percorso mobile deve chiarire cosa può fare l'utente prima di chiedere la registrazione o dati facoltativi. Quando l'accesso è necessario, recupero credenziali e cambio dispositivo vanno previsti fin dall'inizio, distinguendo chiaramente tra errori temporanei di rete e richieste non valide.",
        ],
      },
      {
        title: "Adattarsi a condizioni d'uso diverse",
        paragraphs: [
          "L'uso su smartphone cambia da persona a persona e tra connessioni veloci e reti deboli. Le funzioni essenziali devono rimanere leggibili e accessibili con aree tattili adeguate, mostrando stato e avanzamento durante il caricamento di file o immagini e testando i percorsi nelle diverse lingue supportate.",
        ],
      },
      {
        title: "Analizzare l'utilizzo dopo il rilascio",
        paragraphs: [
          "Dopo il lancio, il feedback degli utenti aiuta a individuare i passaggi che creano esitazioni o richiedono troppo tempo. Misurazioni mirate e rispettose della privacy consentono di verificare piccoli miglioramenti prima di estenderli e di mantenere l'app compatibile con i nuovi sistemi operativi.",
        ],
      },
    ],
    "application-desktop": [
      {
        title: "Adattare il deploy all'organizzazione",
        paragraphs: [
          "Il software desktop opera spesso in un contesto con dispositivi gestiti, account aziendali e procedure di supporto. Prima della consegna chiariamo modalità di installazione, versioni supportate, approvazione degli aggiornamenti e possibilità di ripristino a una versione stabile in caso di conflitti.",
        ],
      },
      {
        title: "Rendere gestibile il lavoro su molti dati",
        paragraphs: [
          "Gli schermi desktop permettono viste dense di informazioni, ma mostrare troppi campi insieme rallenta il lavoro. Raggruppiamo i dettagli correlati, manteniamo visibile l'attività corrente e separiamo le azioni distruttive da quelle ordinarie, preservando i dati inseriti nei flussi in più fasi.",
        ],
      },
      {
        title: "Garantire la compatibilità con l'ambiente operativo",
        paragraphs: [
          "Prima dell'adozione su postazioni aziendali verifichiamo permessi utente standard, certificati, percorsi di salvataggio e regole IT, testando l'applicazione anche con account non amministratore e fornendo istruzioni essenziali per il supporto.",
        ],
      },
      {
        title: "Pianificare gli aggiornamenti senza bloccare il lavoro",
        paragraphs: [
          "Gli aggiornamenti richiedono finestre adeguate e comunicazioni chiare su ciò che cambia. I dati salvati localmente vanno preservati verificandone la compatibilità prima della migrazione, con procedure sicure di diagnostica e rilascio graduale.",
        ],
      },
    ],
  },
};

export function getServicePageContent(slug, locale) {
  const safeLocale = shared[locale] ? locale : "fr";
  return [...shared[safeLocale], ...(pages[slug]?.[safeLocale] || pages[slug].fr), ...(additional[safeLocale]?.[slug] || [])];
}
