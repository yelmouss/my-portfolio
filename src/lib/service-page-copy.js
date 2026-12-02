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
  ar: [
    {
      title: "تحديد المستخدمين والأولويات",
      paragraphs: [
        "يبدأ المشروع بالأشخاص الذين سيستخدمون الحل والمهام التي يحتاجون إلى إنجازها. نحدد الفئات المعنية والخطوات الحالية والصعوبات والبيانات المستخدمة وقيود النشاط. يساعد ذلك على التمييز بين القواعد الضرورية وتفضيلات الواجهة وتحديد نطاق أولي واقعي. كما نأخذ في الحسبان حالات الخطأ والصلاحيات المطلوبة والاعتماد على الأدوات القائمة. توصف النتيجة المنتظرة بطريقة يمكن ملاحظتها حتى تظل قرارات التصميم والاختبار مرتبطة بالحاجة الأصلية ولا تتوسع إلى وظائف غير ضرورية.",
      ],
    },
    {
      title: "تصميم تجربة واضحة وسهلة الوصول",
      paragraphs: [
        "يؤثر تنظيم المعلومات وتسميات الأزرار والرسائل بعد تنفيذ الإجراء ومسارات التنقل في سهولة استخدام المنتج. تساعد النماذج الأولية على فحص هذه الاختيارات قبل تنفيذ جميع الوظائف. ونراعي الشاشات المستهدفة واستخدام لوحة المفاتيح وتقنيات المساعدة والمحتوى الذي قد يتغير لاحقًا. لا تضاف الحركة أو التأثيرات البصرية إلا إذا ساعدت على فهم حالة النظام. كما تقلل الأنماط المتناسقة بين الصفحات الأخطاء وتسهل على المستخدمين الجدد تعلم طريقة العمل.",
      ],
    },
    {
      title: "الإطلاق والتعلم والتحسين",
      paragraphs: [
        "يتقدم التطوير عبر خطوات قابلة للتحقق: ننفذ الوظائف ذات الأولوية ونختبرها ونراجعها قبل توسيع النطاق. تشمل الاختبارات المسارات المعتادة والمدخلات غير الصالحة والصلاحيات وأخطاء الخدمات الخارجية. وقبل الإطلاق نراجع المحتوى والروابط والعرض على الهاتف والأداء ومتطلبات النشر. بعد التسليم تساعد الملاحظات والاستخدام الفعلي على اختيار التحسينات التالية. كما نوضح التوثيق والصلاحيات والنسخ الاحتياطية ومسؤوليات الصيانة حتى يستمر الحل في التطور مع الحفاظ على هدفه الأساسي.",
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
    ar: [
      {
        title: "متى يكون تطبيق الويب المخصص مناسبًا؟",
        paragraphs: [
          "يكون تطبيق الويب مناسبًا عندما يحتاج عدة أشخاص إلى استخدام المعلومات نفسها أو اتباع قواعد عمل دقيقة أو تنفيذ عمليات يصعب ضبطها داخل ملفات متفرقة. يمكنه جمع المتابعة أو توجيه طلب أو تنظيم الملفات أو عرض معلومات مختلفة بحسب مسؤولية كل مستخدم. ولا يقتصر الأمر على نقل جدول بيانات إلى المتصفح؛ بل ينبغي فهم القرارات في كل خطوة وعمليات التحقق والاستثناءات التي يجب التعامل معها. يساعد هذا الفهم على تحديد ما إذا كان التطوير المخصص ضروريًا أو أن أداة قائمة تلبي الحاجة.",
        ],
      },
      {
        title: "تحديد نطاق قابل للتنفيذ",
        paragraphs: [
          "يبنى النطاق على مسارات الاستخدام ذات الأولوية والنتائج المطلوبة. نوضح لكل وظيفة من يستطيع استخدامها والمعلومات التي تحتاجها والنتيجة التي تنتجها وما يحدث عند وقوع خطأ. وتحدد الأدوار والموافقات وقواعد الاحتفاظ بالبيانات قبل تحويلها إلى واجهات ومنطق يعمل على الخادم. يمكن أن يغطي الإصدار الأول سير العمل الأهم ثم تضاف الوظائف الثانوية بعد تلقي الملاحظات. يقلل هذا التقسيم خطر تراكم الخيارات قبل التأكد من أنها تحل مشكلة يومية حقيقية.",
        ],
      },
      {
        title: "تنظيم البيانات والصلاحيات",
        paragraphs: [
          "ينبغي أن يسهل التطبيق العثور على المعلومات وأن يمنع الوصول غير الضروري إليها. نصمم بنية البيانات والبحث والتصفية والسجل معًا حتى يفهم المستخدم مصدر الملف وحالته. وتتحقق صلاحيات العمليات الحساسة على الخادم، لا بمجرد إخفاء الأزرار. تتطلب البيانات الشخصية أو السرية جمع الحد الأدنى المناسب وتحديد مدة الاحتفاظ وضبط الوصول. كما يجب أن توضح التكاملات مع الأدوات الأخرى ما يحدث عند تعطل خدمة أو عدم اكتمال المزامنة.",
        ],
      },
      {
        title: "تحسين المهام اليومية",
        paragraphs: [
          "يقضي المستخدمون وقتًا أكبر غالبًا في المهام المتكررة من الوظائف الاستعراضية. تساعد التعليمات الواضحة والقيم الافتراضية الحذرة والتحقق في الوقت المناسب والتأكيد الصريح على تقليل أخطاء النماذج. ينبغي أن تعرض لوحة المتابعة المعلومات اللازمة لاتخاذ القرار بدلًا من جمع مؤشرات لا استخدام محددًا لها. ونراعي الأجهزة التي يستخدمها الفريق بالفعل. كما تعد حالات التحميل والنتائج الفارغة والأخطاء أجزاء طبيعية من الاستخدام، ويجب تصميمها حتى لا يبقى المستخدم عالقًا دون معرفة الخطوة التالية.",
        ],
      },
      {
        title: "الاستعداد لصيانة التطبيق",
        paragraphs: [
          "يستمر التطبيق في التغير بعد إطلاقه؛ فقواعد العمل تتطور والاعتماديات تحتاج إلى تحديث ويصل مستخدمون جدد. تجعل اختبارات المسارات الأساسية والصلاحيات تعديل النظام أقل مخاطرة. تساعد السجلات على تشخيص الأعطال لكنها لا ينبغي أن تكشف كلمات المرور أو الرموز أو بيانات شخصية لا حاجة لها. وتحدد النسخ الاحتياطية وطريقة الاستعادة وفق أهمية البيانات. يوثق المشروع القرارات الأساسية والصلاحيات والعمليات المعتادة. تتيح هذه القاعدة تطوير المنتج تدريجيًا بدل البدء من جديد عند ظهور الحاجة التالية.",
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
    ar: [
      {
        title: "تنسيق مسارات متعددة في منصة واحدة",
        paragraphs: [
          "تجمع منصة الويب غالبًا فئات مختلفة من المستخدمين: الزوار والعملاء والفرق الداخلية والشركاء والمديرين. ينبغي لكل فئة العثور على المعلومات والإجراءات المناسبة لدورها دون أن تربكها وظائف لا تحتاج إليها. يبدأ التصميم برسم مسارات الاستخدام ونقاط التسليم بين الأشخاص. نحدد أين ينشئ مستخدم معلومة وأين يراجعها شخص آخر ومتى ينبغي للنظام إرسال إشعار أو حفظ سجل. تساعد هذه الصورة المشتركة على بناء تنقل متناسق بدل مجموعة صفحات منفصلة.",
        ],
      },
      {
        title: "تحديد الحسابات والأدوار والمحتوى",
        paragraphs: [
          "تشكل الحسابات والصلاحيات جزءًا أساسيًا من البوابات المهنية. ينبغي تحديد من يستطيع عرض كل نوع من المحتوى أو إنشاؤه أو تعديله أو اعتماده أو حذفه، وكيف تتغير الصلاحيات عند تغير الفريق. يجب فصل المساحات الخاصة عن المعلومات العامة والتحقق من الإجراءات الحساسة على الخادم. كما تؤثر الإشعارات والدعوات واستعادة الحساب في ثقة المستخدم. وينبغي أن يكون نموذج الصلاحيات واضحًا للمديرين ودقيقًا بما يكفي لمنع الوصول إلى معلومات خارج المسؤولية.",
        ],
      },
      {
        title: "ربط الأدوات مع الحفاظ على اتساق البيانات",
        paragraphs: [
          "قد تتبادل المنصة البيانات مع نظام لإدارة العملاء أو خدمة دفع أو أداة إدارية أو واجهة أعمال. قبل تنفيذ التكامل نحدد التطبيق الذي يمثل المصدر المعتمد والبيانات المتبادلة وموعد المزامنة وطريقة إظهار الأخطاء. تبقى أسرار الوصول على الخادم وتوضح رسائل الخطأ المشكلة دون كشف معلومات حساسة. ويأخذ التكامل الموثوق في الحسبان التكرار وبطء الاستجابة والانقطاع المؤقت. يقلل هذا التحضير حالات التعارض التي يصعب على الفرق تشخيصها.",
        ],
      },
      {
        title: "تسهيل استكشاف المساحات والمعلومات",
        paragraphs: [
          "عندما تحتوي المنصة على محتوى كثير، يصبح البحث والتصفية والتصنيف بأهمية الصفحات نفسها. ينبغي أن تطابق الكلمات المستخدمة مصطلحات الأشخاص، وأن تعرض النتائج الحالة أو التاريخ عندما يساعد ذلك على الاختيار. يجب أن تعمل الواجهات على الهاتف والكمبيوتر لأن أعضاء الفريق لا يعملون دائمًا في المكان نفسه. كما يستفيد قسم الإدارة من تقديم الإجراءات المتكررة أولًا وطلب التأكيد قبل التغيير الذي يصعب التراجع عنه.",
        ],
      },
      {
        title: "تهيئة منصة قابلة للنمو",
        paragraphs: [
          "يعتمد تطور المنصة على عدد المستخدمين وحجم المحتوى والقواعد التي تتغير. ينبغي أن تسمح البنية بتعديل الوظائف دون جعل كل تحديث مخاطرة. تتحقق اختبارات مركزة من الصلاحيات والتكاملات والمسارات الرئيسية، وتساعد المراقبة المناسبة على اكتشاف المشكلات بعد الإطلاق. ومن المهم تحديد طريقة التعامل مع الحسابات غير النشطة والاحتفاظ بالبيانات والنسخ الاحتياطية والاستعادة. يدعم هذا النهج النمو دون فرض تعقيد أكبر من الحاجة منذ البداية.",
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
    ar: [
      {
        title: "ابدأ بالمواقف التي يفيد فيها الهاتف",
        paragraphs: [
          "يكون تطبيق الهاتف مفيدًا عندما يحتاج المستخدم إلى وظيفة أثناء التنقل أو معلومة في وقت محدد أو مهمة تعتمد على الجهاز. ينبغي فهم السياق: مدة الاستخدام وجودة الشبكة وحجم الشاشة وطريقة الإدخال والانقطاعات المحتملة. تلبي صفحة ويب متجاوبة بعض الاحتياجات بشكل أفضل، بينما تبرر حالات أخرى تثبيت تطبيق، مثل العمل دون اتصال أو استخدام إمكانات محددة للجهاز. يساعد هذا التمييز على عدم طلب تثبيت برنامج عندما يكون المتصفح كافيًا.",
        ],
      },
      {
        title: "اختيار المسارات والأجهزة المستهدفة",
        paragraphs: [
          "يتحدد نطاق تطبيق الهاتف وفق المهام ذات الأولوية والأجهزة المستخدمة فعليًا. ينبغي أن تكون المسارات مختصرة وأن يظهر ترتيب المعلومات بوضوح وأن يسهل لمس عناصر التحكم. وتناسب النماذج لوحة مفاتيح الهاتف ولا تطلب إلا المعلومات الضرورية. كما نراعي اختلاف أنظمة التشغيل وحجم الشاشة والصلاحيات التي يمنحها المستخدم واحتياجات الوصول. يساعد النموذج الأولي على عدة أحجام في اكتشاف الصعوبات قبل تنفيذ التطبيق كاملًا.",
        ],
      },
      {
        title: "التعامل مع الشبكة والإشعارات والبيانات",
        paragraphs: [
          "قد يكون اتصال الهاتف بطيئًا أو ينقطع أثناء تنفيذ عملية. ينبغي أن يوضح التطبيق ما إذا كانت العملية قد حُفظت أو ما زالت قيد الانتظار أو تحتاج إلى إعادة، دون إظهار تأكيد غير صحيح. تفيد الإشعارات عندما تقدم معلومة متوقعة ويظل المستخدم قادرًا على ضبط تفضيلاته. ولا تجمع بيانات الموقع أو جهات الاتصال أو غيرها من البيانات الحساسة إلا لحاجة واضحة مع شرحها. تطلب الصلاحيات في الوقت المناسب وتحفظ البيانات المحلية بما يناسب حساسيتها.",
        ],
      },
      {
        title: "تجربة سريعة وسهلة الوصول",
        paragraphs: [
          "تعتمد سرعة التطبيق على حجم الشاشات وطلبات الشبكة والعمل المنفذ على الجهاز. ينبغي أن تبقى الوظائف الأساسية قابلة للاستخدام دون انتظار محتوى ثانوي. ونفحص التباين وحجم مناطق اللمس والتسميات وإمكانية الاستخدام مع تقنيات المساعدة أثناء التصميم. كما ينبغي احترام تفضيل تقليل الحركة وعدم السماح للرسوم بإخفاء إجراء. يكشف الاختبار على أجهزة واتصالات مختلفة مشكلات قد لا تظهر عند استخدام هاتف حديث واحد.",
        ],
      },
      {
        title: "الاستعداد للتحديثات والدعم",
        paragraphs: [
          "يحتاج تطبيق الهاتف إلى صيانة مستمرة؛ تتغير أنظمة التشغيل وتتطور المكتبات ويظهر للمستخدمين حالات جديدة. يقلل تتبع الإصدارات ومعالجة الأخطاء واختبار الوظائف بعد التغيير من مخاطر التحديث. ينبغي تحديد طريقة مزامنة البيانات وما يحدث عند انقطاع الاتصال وكيف يستعيد المستخدم حسابه. توضح ملاحظات الإصدار وتعليمات الدعم التغييرات. كما ينبغي أن تراعي خطة التسليم طريقة توزيع التطبيق ومسؤوليات إدارته.",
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
    ar: [
      {
        title: "مراعاة ظروف أجهزة العمل",
        paragraphs: [
          "قد يناسب برنامج سطح المكتب الفرق التي تعمل لساعات على جهاز واحد أو تتعامل مع ملفات كبيرة أو تحتاج إلى تكامل محلي أو تعمل ضمن شبكة مضبوطة. ينبغي تحديد أنظمة التشغيل المستهدفة وحقوق التثبيت والأجهزة المطلوبة وسياسات الأمان في المؤسسة. وإذا احتاج المستخدمون إلى الأداة من مواقع مختلفة، فيجب توضيح طريقة مزامنة البيانات والمهام المتاحة دون اتصال. تساعد هذه الظروف على اختيار البنية قبل تحديد التقنية.",
        ],
      },
      {
        title: "تسهيل العمليات المتكررة",
        paragraphs: [
          "تستخدم برامج سطح المكتب غالبًا لإنجاز أعمال متكررة ومفصلة. ينبغي أن يسمح التنقل بالانتقال بين الملفات والعثور على الإجراء وفهم التغييرات بسرعة. قد تساعد اختصارات لوحة المفاتيح المستخدمين الدائمين، مع إبقاء الوظائف واضحة للمستخدم الجديد. ويقتصر طلب التأكيد على العمليات ذات الأثر المهم، وقد تحتاج التغييرات الحساسة إلى سجل مراجعة. كما تختبر الواجهة مع أحجام بيانات ودقة شاشة قريبة من الاستخدام الفعلي.",
        ],
      },
      {
        title: "إدارة الملفات والتكاملات المحلية",
        paragraphs: [
          "ينبغي تحديد الوصول إلى نظام الملفات والطابعات ومحركات التخزين والبرامج الأخرى بدقة. يطلب التطبيق الصلاحيات الضرورية فقط ويوضح العمليات المهمة ويحمي المعلومات المؤقتة. تتحقق عمليات الاستيراد والتصدير من التنسيق وتبين الصفوف غير الصالحة وتتجنب استبدال البيانات دون تحذير. كما ينبغي أن تكون التكاملات المحلية مفهومة لفريق الدعم وأن توثق اعتمادياتها. تجعل هذه الإجراءات تبادل البيانات أكثر قابلية للتوقع وتسهل تشخيص الأخطاء.",
        ],
      },
      {
        title: "توزيع الإصدارات وحماية الأجهزة",
        paragraphs: [
          "يتطلب توزيع برنامج سطح المكتب التثبيت والتهيئة والتحديث وقد يخضع لقيود بيئة العمل. ينبغي تحديد من يستطيع تثبيت الإصدار وكيف يتم الإعلان عن التحديثات وطريقة الرجوع إلى نسخة مستقرة عند فشل التحديث. ولا ينبغي تضمين الأسرار داخل البرنامج، كما يجب تقليل الوصول إلى الخدمات. ويفحص التوافق مع أدوات الحماية المعتمدة قبل الإطلاق لتجنب اكتشاف عائق النشر في وقت متأخر.",
        ],
      },
      {
        title: "ضمان الاستمرارية والصيانة",
        paragraphs: [
          "قد يحتاج برنامج المكتب إلى الاستمرار عند انقطاع الشبكة أو خدمة خارجية مؤقتًا. يجب وضع قواعد واضحة للنسخ الاحتياطي والتعارض والاستعادة للبيانات المحلية والمتزامنة. تشمل الاختبارات أنظمة التشغيل المدعومة والتثبيت ومسارات الاستخدام الأساسية. وتساعد الوثائق الفريق على العثور على السجلات والإبلاغ عن مشكلة وإرسال معلومات تشخيصية مفيدة دون كشف بيانات حساسة. يهيئ ذلك البرنامج للاستمرار مع التحديثات وتغيير الأجهزة.",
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
  ar: {
    "applications-sur-mesure": [
      {
        title: "توضيح قواعد العمل",
        paragraphs: [
          "تكون البرمجيات المخصصة مفيدة عندما تعكس طريقة اتخاذ القرارات فعليًا. فقد يحتاج الطلب إلى اعتماد من دور معين أو معلومات إضافية من شخص آخر أو توضيح سبب عدم إمكانية المتابعة. نحدد هذه القواعد مع الأشخاص المسؤولين عن العملية ونعرضها بوضوح في الواجهة، حتى لا يعتمد العمل على معرفة غير مكتوبة لدى موظف واحد. ينبغي أن تكون القواعد محددة بما يكفي لاختبارها ومفهومة للأشخاص الذين سيصونون النظام. وعندما تتغير العملية، يمكن تحديث التطبيق بطريقة مدروسة بدل تراكم استثناءات يصعب تفسيرها.",
        ],
      },
      {
        title: "قياس النتائج ومراجعة التحسينات",
        paragraphs: [
          "بعد إطلاق التطبيق، تساعد مؤشرات محددة على فهم ما إذا كان الحل يسهل العمل فعلًا. قد تشمل المؤشرات مدة إنجاز مهمة أو عدد الطلبات التي تحتاج إلى تصحيح أو الوقت اللازم للعثور على ملف. ينبغي اختيار القياس وفق هدف واضح وجمع أقل قدر مناسب من البيانات، مع احترام الخصوصية وشرح طريقة استخدامها. ولا تكفي الأرقام وحدها؛ فملاحظات المستخدمين تكشف أسباب الصعوبات التي لا تظهر في الإحصاءات. تراجع النتائج دوريًا لتحديد التغييرات الأكثر فائدة، ثم تختبر هذه التغييرات قبل تعميمها. بهذه الطريقة يصبح التطوير المستمر مرتبطًا بالأثر بدل إضافة وظائف بلا أولوية.",
        ],
      },
      {
        title: "متابعة الطلب من بدايته إلى نهايته",
        paragraphs: [
          "قد يبدأ سير العمل بإرسال طلب ثم ينتقل إلى المراجعة والاعتماد والتنفيذ والإغلاق. ينبغي أن توضح الواجهة حالة كل خطوة والمسؤول عنها وما إذا كان هناك إجراء مطلوب من المستخدم. ويساعد حفظ سجل للتغييرات على فهم ما حدث عند اختلاف المعلومات أو تأخر المعالجة، مع قصر الاطلاع عليه على من يحتاج إليه. كما ينبغي تحديد طريقة التعامل مع الطلبات المكررة والملفات الناقصة والتراجع عن تعديل غير مقصود. تجعل هذه القواعد المتابعة أوضح للفريق وتقلل الاعتماد على الرسائل المتفرقة أو الذاكرة الشخصية.",
        ],
      },
      {
        title: "تنسيق المراجعة والنشر",
        paragraphs: [
          "تحتاج المنصة المهنية إلى طريقة واضحة لمراجعة المعلومات قبل إتاحتها للآخرين. نحدد من يكتب المحتوى ومن يراجعه ومن يملك قرار النشر، مع إظهار حالة كل عنصر وتاريخ آخر تعديل. ينبغي أن تتيح الواجهة تصحيح الأخطاء بسرعة وأن تحتفظ بما يكفي من السجل لمعرفة سبب التغيير. ويمكن أن تختلف القواعد بحسب نوع المحتوى أو المؤسسة، لكن يجب ألا تصبح معقدة لدرجة تمنع الفريق من إنجاز العمل. كما تفيد التنبيهات عند انتظار موافقة أو اقتراب موعد مراجعة، بشرط أن ترتبط بإجراء واضح وألا تتحول إلى رسائل متكررة بلا فائدة.",
        ],
      },
    ],
    "plateformes-web": [
      {
        title: "بناء الثقة بين الفرق والمؤسسات",
        paragraphs: [
          "عندما تخدم البوابة أكثر من فريق أو مؤسسة، يصبح الفصل بين سجلاتهم أمرًا أساسيًا. ينبغي أن توضح المنصة مساحة العمل الحالية وأن تتحقق من الوصول عند كل طلب للمعلومات أو تعديلها. كما تحتاج الدعوات وتغيير الأدوار واستعادة الحساب إلى خطوات متوقعة، خصوصًا عندما لا يكون المدير متاحًا يوميًا. وينبغي تحديد مالك للمحتوى المشترك وطريقة لتحديثه حتى لا يعتمد المستخدمون على تعليمات قديمة. تبدو هذه التفاصيل أصغر من الوظائف الرئيسية لكنها تؤثر في ثقة الناس بالمنصة وقدرتهم على التعاون بأمان.",
        ],
      },
      {
        title: "إتاحة المعلومات وفق سياق المستخدم",
        paragraphs: [
          "تختلف المعلومات التي يحتاج إليها المدير عن تلك التي يحتاج إليها العميل أو الشريك. يمكن للمنصة أن تعرض لكل شخص مساحة مناسبة مع الحفاظ على مصدر واحد للبيانات وتجنب تكرار النسخ. ينبغي أن تساعد التسميات والتصنيفات ونتائج البحث على فهم السياق، وأن توضح عند الحاجة تاريخ التحديث أو الجهة المسؤولة. كما يجب أن تظل المعلومات المهمة قابلة للوصول على الهاتف وألا تعتمد على لون أو حركة وحدهما لتوضيح الحالة. توازن هذه القرارات بين سهولة الاستخدام وحماية البيانات، وتساعد الأشخاص على الوصول إلى ما يحتاجونه دون كشف ما لا يدخل في صلاحياتهم.",
        ],
      },
      {
        title: "تنظيم دورة حياة المحتوى",
        paragraphs: [
          "تحتاج المعلومات المنشورة في المنصة إلى دورة واضحة تبدأ بالإنشاء ثم المراجعة والاعتماد والتحديث أو الأرشفة. ينبغي أن يعرف المحرر ما الحقول المطلوبة ومن يملك صلاحية النشر وكيف يصحح خطأ بعد النشر. وتساعد حالة المسودة والتاريخ واسم المسؤول على تقليل الالتباس بين النسخ المختلفة. أما المحتوى الذي يتغير بمرور الوقت فيحتاج إلى مراجعة دورية حتى لا تبقى تعليمات أو أسعار أو مواعيد قديمة. وعند توفر عدة لغات، ينبغي تحديد العلاقة بين الترجمات وكيفية التصرف عندما لا تكون إحدى اللغات جاهزة بعد.",
        ],
      },
    ],
    "application-mobile": [
      {
        title: "احترام انتباه المستخدم وتحكمه",
        paragraphs: [
          "يتنافس تطبيق الهاتف مع المقاطعات والبطارية المحدودة وانتباه المستخدم. ينبغي أن يكون لكل إشعار هدف واضح وأن يصل في وقت مناسب وأن يفتح شاشة مرتبطة به. ويجب تمكين الأشخاص من ضبط الإشعارات وفهم سبب طلب صلاحية حساسة. ولا تجمع المنصة الموقع أو معلومات الجهاز لمجرد توفرها في النظام. تساعد النصوص المختصرة والمقروءة والتأكيد الواضح على تنفيذ المهام عبر شاشة صغيرة. وإذا استغرقت المهمة وقتًا أطول، ينبغي توضيح التقدم والسماح بالعودة دون فقدان العمل. تدعم هذه الاختيارات سهولة الاستخدام والثقة في الوقت نفسه.",
        ],
      },
      {
        title: "إتمام المهمة من أول استخدام",
        paragraphs: [
          "ينبغي أن يشرح مسار الهاتف ما يستطيع الشخص إنجازه قبل مطالبته بإنشاء حساب أو تقديم معلومات اختيارية. وإذا كان تسجيل الدخول ضروريًا، فيجب التفكير في استعادة الحساب وتغيير الجهاز إلى جانب الجلسة الأولى. تحتاج الإجراءات المهمة إلى تأكيد واضح، وينبغي أن يتمكن المستخدم من مراجعة المعلومات قبل إرسالها. وعندما تعتمد المهمة على خدمة عبر الإنترنت، يوضح التطبيق الفرق بين انقطاع مؤقت ورفض الطلب ويقترح طريقة آمنة للمتابعة. تساعد مراجعة هذه الحالات مبكرًا على جعل المنتج موثوقًا لمن يستخدمه في جلسات قصيرة أو ظروف متغيرة.",
        ],
      },
      {
        title: "التعامل مع اختلاف ظروف الاستخدام",
        paragraphs: [
          "يختلف استخدام الهاتف بين شخص وآخر وبين اتصال سريع وآخر ضعيف. لذلك ينبغي أن تظهر الوظائف الأساسية بوضوح وأن تبقى النصوص مقروءة وأن تتناسب عناصر اللمس مع أحجام الشاشات المختلفة. إذا احتاج التطبيق إلى تحميل صور أو ملفات كبيرة، فمن المفيد توضيح الحجم والتقدم وإتاحة الإلغاء عندما يكون ذلك آمنًا. كما يجب اختبار التطبيق مع إعدادات اللغة والمنطقة واتجاه الكتابة من اليمين إلى اليسار، وليس باللغة الافتراضية فقط. تساعد مراجعة هذه الحالات على جعل التجربة متسقة للأشخاص الذين يستخدمون الهاتف في العمل أو أثناء التنقل.",
        ],
      },
      {
        title: "مراجعة الاستخدام بعد الإطلاق",
        paragraphs: [
          "بعد الإطلاق، تساعد الملاحظات على اكتشاف الخطوات التي تسبب ارتباكًا أو تتطلب وقتًا أطول من المتوقع. يمكن جمع الملاحظات من خلال دعم المستخدمين أو مقابلات قصيرة أو مؤشرات استخدام محدودة، مع توضيح سبب جمع البيانات واحترام الخصوصية. ينبغي ألا تتحول التحليلات إلى تتبع غير ضروري للأشخاص؛ يكفي قياس ما يجيب عن سؤال محدد حول نجاح المسار. بعد تحديد المشكلة، يمكن اختبار تحسين صغير ومقارنة أثره قبل تعميمه. كما تراجع متطلبات تحديث التطبيق مع تغير أنظمة التشغيل والأجهزة حتى تستمر الوظائف الأساسية في العمل.",
        ],
      },
    ],
    "application-desktop": [
      {
        title: "ملاءمة التوزيع لبيئة المؤسسة",
        paragraphs: [
          "يعمل برنامج سطح المكتب ضمن بيئة تشمل أجهزة مُدارة وحسابات مستخدمين وإجراءات دعم. قبل التسليم، نحدد ما إذا كان التثبيت يتم لكل مستخدم أو بواسطة مدير، وإصدارات نظام التشغيل المطلوبة، وما إذا كانت التحديثات تحتاج إلى اعتماد. ينبغي أن توضح رسائل الخطأ المشكلة لفريق الدعم دون كشف بيانات خاصة. وإذا استُخدمت إصدارات متعددة في الوقت نفسه، فيجب التخطيط للتوافق وترحيل البيانات. تساعد ملاحظات الإصدار الواضحة المستخدمين على فهم التغييرات، كما يقلل خيار الرجوع إلى إصدار سابق من التعطيل إذا تعارض تحديث مع سياسة الأجهزة.",
        ],
      },
      {
        title: "تسهيل العمل على بيانات كثيرة",
        paragraphs: [
          "توفر شاشات الكمبيوتر مساحة لعرض معلومات مفصلة، لكن إظهار كل الحقول دفعة واحدة قد يجعل العمل أبطأ. ينبغي تنظيم التفاصيل المتصلة وإبقاء المهمة الحالية واضحة وتمييز الإجراءات التي لا يمكن التراجع عنها من الخطوات المعتادة. يساعد البحث والتنقل بلوحة المفاتيح من يتعاملون مع عدد كبير من الملفات، بينما تفيد التسميات الواضحة المستخدمين العرضيين. وإذا امتدت العملية عبر عدة خطوات، فمن الأفضل الحفاظ على المعلومات المدخلة عند الانتقال بين الشاشات وبيان ما لم يكتمل بعد. تختبر هذه التفاصيل باستخدام مسارات عمل وبيانات واقعية.",
        ],
      },
      {
        title: "التوافق مع بيئة العمل",
        paragraphs: [
          "قبل اعتماد برنامج على أجهزة المؤسسة، من المهم فهم طريقة إدارة الأجهزة والقيود التي تفرضها فرق تقنية المعلومات. قد تشمل المتطلبات صلاحيات مستخدم محدودة أو شهادات تثبيت أو قواعد لمكان حفظ الملفات. نراجع هذه المتطلبات مبكرًا ونوثق الإعدادات الضرورية حتى لا يتوقف النشر بسبب تفصيل ظهر في النهاية. كما ينبغي اختبار البرنامج بعد التثبيت على حساب مستخدم عادي، لا على حساب المدير فقط. وتساعد تعليمات تشغيل مختصرة على تدريب الفريق والإبلاغ عن المشكلات مع إرفاق معلومات مفيدة دون إرسال ملفات أو بيانات خاصة.",
        ],
      },
      {
        title: "تخطيط التحديث دون تعطيل العمل",
        paragraphs: [
          "تحتاج التحديثات إلى وقت مناسب وطريقة واضحة لإبلاغ المستخدمين بما سيتغير. إذا كان البرنامج يتعامل مع بيانات محفوظة محليًا، فينبغي الحفاظ عليها والتحقق من توافقها مع الإصدار الجديد قبل إتمام الترقية. وعند ظهور مشكلة، يحتاج الفريق إلى معرفة كيفية جمع سجل تشخيصي آمن ومن يمكنه التدخل. يمكن اختبار التحديث على مجموعة صغيرة من الأجهزة أولًا عندما تسمح بيئة العمل بذلك. ويساعد توثيق الخطوات والنسخ المدعومة على جعل الصيانة متوقعة، وعلى تقليل فترات التوقف عند تحديث النظام أو أجهزة المستخدمين.",
        ],
      },
    ],
  },
};

export function getServicePageContent(slug, locale) {
  return [...shared[locale], ...pages[slug][locale], ...(additional[locale][slug] || [])];
}
