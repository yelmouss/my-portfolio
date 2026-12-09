export const articles = [
  {
    slug: "preparer-projet-web",
    category: { fr: "Développement web", en: "Web development", it: "Sviluppo web" },
    sources: [
      { title: "MDN — Accessibility", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility" },
      { title: "web.dev — Learn Performance", url: "https://web.dev/learn/performance" },
    ],
    content: {
      fr: {
        title: "Préparer un projet web : du besoin à la mise en ligne",
        description: "Une méthode concrète pour définir un site ou une application avant de choisir sa technologie.",
        sections: [
          { title: "Définir le problème et les utilisateurs", paragraphs: [
            "Commencez par décrire qui utilisera le produit, dans quelle situation et ce qui lui pose problème aujourd'hui. Pour un site de services, l'objectif peut être de recevoir des demandes qualifiées ; pour une application interne, de réduire les étapes nécessaires au traitement d'un dossier.",
            "Choisissez un indicateur observable, comme le nombre de formulaires valides ou le temps nécessaire à une tâche. Une mesure n'explique pas tout : complétez-la par des retours d'utilisateurs et vérifiez que les données collectées respectent leur confidentialité.",
          ] },
          { title: "Prioriser les parcours avant les fonctionnalités", paragraphs: [
            "Écrivez les étapes d'un parcours principal : trouver une prestation, comprendre son contenu, poser une question et recevoir une confirmation. Pour chaque étape, identifiez les informations nécessaires et ce qui doit se passer en cas d'erreur.",
            "Classez ensuite les besoins en indispensables pour la première version et améliorations ultérieures. Un formulaire utilisable peut être prioritaire sur un espace client complet. Précisez aussi qui fournit les textes et images, qui valide les livrables et qui gère les accès au domaine et à l'hébergement.",
          ] },
          { title: "Choisir une solution et préparer la livraison", paragraphs: [
            "Comparez les options selon le besoin réel : un site éditorial n'a pas forcément besoin d'une application sur mesure, tandis qu'un outil avec des rôles et des règles métier complexes peut justifier un développement spécifique. Considérez le coût des mises à jour, les licences et la capacité du propriétaire à modifier le contenu.",
            "Avant la mise en ligne, testez les liens et les formulaires sur mobile et au clavier, vérifiez les messages d'erreur et mesurez le chargement sur une connexion réaliste. Prévoyez des sauvegardes, un responsable des mises à jour et une procédure de récupération ; le lancement est le début de la maintenance, pas sa fin.",
          ] },
        ],
      },
      en: {
        title: "Planning a web project: from need to launch",
        description: "A practical way to define a website or application before choosing its technology.",
        sections: [
          { title: "Define the problem and the users", paragraphs: [
            "Start by describing who will use the product, in what situation and what makes their task difficult today. A service website might aim to receive relevant enquiries; an internal application might aim to reduce the steps needed to process a case.",
            "Choose an observable measure, such as valid form submissions or time spent on a task. A metric cannot explain everything: combine it with user feedback and check that any data collection respects privacy.",
          ] },
          { title: "Prioritise journeys before features", paragraphs: [
            "Write down the steps in a primary journey: find a service, understand it, ask a question and receive confirmation. For each step, identify the information needed and what should happen when something goes wrong.",
            "Separate essentials for the first release from later improvements. A usable form may matter more than a complete customer portal. Also decide who provides text and images, approves deliverables and controls the domain and hosting accounts.",
          ] },
          { title: "Choose an approach and prepare delivery", paragraphs: [
            "Compare options against the actual need: an editorial website may not require a custom application, while a tool with roles and complex business rules might. Consider update costs, licences and the owner's ability to edit content.",
            "Before launch, test links and forms on a phone and with a keyboard, check error messages and measure loading on a realistic connection. Plan backups, assign update responsibilities and document recovery; launch is the start of maintenance, not the end.",
          ] },
        ],
      },
      it: {
        title: "Pianificare un progetto web: dal bisogno al lancio",
        description: "Un metodo pratico per definire un sito o un'applicazione prima di scegliere la tecnologia.",
        sections: [
          { title: "Definire il problema e gli utenti", paragraphs: [
            "Inizia descrivendo chi utilizzerà il prodotto, in quale situazione e cosa rende difficile la sua attività oggi. Un sito di servizi può puntare a ricevere richieste qualificate; un'applicazione interna può mirare a ridurre i passaggi necessari per gestire una pratica.",
            "Scegli un indicatore osservabile, come il numero di moduli inviati correttamente o il tempo necessario per un'attività. Una metrica non spiega tutto: affiancala ai feedback degli utenti e verifica che la raccolta dei dati rispetti la privacy.",
          ] },
          { title: "Dare priorità ai percorsi prima che alle funzionalità", paragraphs: [
            "Scrivi i passaggi del percorso principale: trovare un servizio, capirlo, fare una domanda e ricevere una conferma. Per ciascun passaggio, individua le informazioni necessarie e cosa deve succedere in caso di errore.",
            "Distingui l'essenziale per la prima versione dai miglioramenti successivi. Un modulo chiaro e utilizzabile può valere più di un'area clienti completa. Definisci anche chi fornisce testi e immagini, chi approva i rilasci e chi gestisce dominio e hosting.",
          ] },
          { title: "Scegliere l'approccio e preparare la consegna", paragraphs: [
            "Confronta le opzioni in base all'esigenza reale: un sito editoriale può non richiedere un'app su misura, mentre uno strumento con ruoli e regole aziendali complesse sì. Valuta costi di aggiornamento, licenze e facilità di gestione dei contenuti.",
            "Prima del lancio testa link e moduli su smartphone e da tastiera, verifica i messaggi di errore e misura i tempi di caricamento su una connessione realistica. Pianifica backup, responsabilità di aggiornamento e procedure di ripristino.",
          ] },
        ],
      },
    },
  },
  {
    slug: "utiliser-ia-developpement",
    category: { fr: "Intelligence artificielle", en: "Artificial intelligence", it: "Intelligenza artificiale" },
    sources: [
      { title: "OWASP — LLM Prompt Injection", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
      { title: "NIST — AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
    ],
    content: {
      fr: {
        title: "Utiliser l'IA pour développer sans perdre le contrôle",
        description: "Comment cadrer une demande, vérifier une réponse et protéger les données dans un flux de développement assisté.",
        sections: [
          { title: "Confier une tâche délimitée", paragraphs: [
            "Un assistant peut aider à expliquer un message d'erreur, proposer des cas de test ou comparer des approches. Décrivez le résultat attendu, les contraintes techniques et un exemple d'entrée et de sortie. Une demande limitée est plus facile à vérifier qu'une réécriture complète du projet.",
            "Fournissez seulement le contexte nécessaire. Ne transmettez pas de clés, de données personnelles ou de code confidentiel à un service externe sans autorisation et sans avoir vérifié ses conditions de traitement des données.",
          ] },
          { title: "Traiter la réponse comme une proposition", paragraphs: [
            "Une réponse plausible peut contenir une API inexistante, une faille ou une hypothèse incorrecte. Consultez la documentation de la version utilisée, lisez les changements et exécutez les tests pertinents. Ajoutez un cas qui reproduit le problème initial ainsi que les erreurs et limites importantes.",
            "Pour une modification de base de données, vérifiez notamment la migration, les permissions et la possibilité de retour arrière. Pour un texte produit avec l'IA, vérifiez les faits et les sources : la génération ne constitue pas une preuve d'exactitude.",
          ] },
          { title: "Garder des frontières de sécurité", paragraphs: [
            "Du contenu externe, tel qu'une page web ou un document récupéré par un assistant, peut contenir des instructions malveillantes. Traitez ce contenu comme des données non fiables, pas comme une autorisation d'exécuter des commandes ou de divulguer des informations.",
            "Limitez les droits des outils, demandez une validation humaine avant les actions sensibles et conservez un moyen d'examiner les changements. Si une suggestion échoue aux contrôles, corrigez-la ou abandonnez-la plutôt que de contourner les protections.",
          ] },
        ],
      },
      en: {
        title: "Using AI in development without losing control",
        description: "How to scope a request, verify a response and protect data in an AI-assisted workflow.",
        sections: [
          { title: "Assign a bounded task", paragraphs: [
            "An assistant can help explain an error, suggest test cases or compare approaches. Describe the expected result, technical constraints and an example input and output. A bounded request is easier to verify than rewriting an entire project.",
            "Provide only the context required. Do not send keys, personal information or confidential code to an external service without permission and without checking how the service handles data.",
          ] },
          { title: "Treat the answer as a proposal", paragraphs: [
            "A plausible answer may contain a nonexistent API, a vulnerability or a wrong assumption. Check the documentation for the version in use, read the changes and run relevant tests. Include a case reproducing the original problem and important errors and boundaries.",
            "For a database change, check the migration, permissions and rollback plan. For AI-generated text, verify facts and sources: generation is not evidence that a claim is accurate.",
          ] },
          { title: "Keep security boundaries", paragraphs: [
            "External content, such as a webpage or document retrieved by an assistant, can contain malicious instructions. Treat it as untrusted data, not permission to run commands or disclose information.",
            "Limit tool permissions, require human approval for sensitive actions and retain a way to review changes. If a suggestion fails checks, fix or discard it rather than bypassing safeguards.",
          ] },
        ],
      },
      it: {
        title: "Usare l'IA nello sviluppo senza perdere il controllo",
        description: "Come delimitare una richiesta, verificare la risposta e proteggere i dati in un flusso assistito dall'IA.",
        sections: [
          { title: "Assegnare un compito delimitato", paragraphs: [
            "Un assistente può aiutare a spiegare un errore, proporre casi di test o confrontare approcci. Descrivi il risultato atteso, i vincoli tecnici e un esempio di input e output: una richiesta circoscritta è più facile da verificare rispetto alla riscrittura dell'intero progetto.",
            "Fornisci solo il contesto necessario. Non inviare chiavi, dati personali o codice riservato a un servizio esterno senza autorizzazione e senza aver verificato le sue politiche sul trattamento dei dati.",
          ] },
          { title: "Trattare la risposta come una proposta", paragraphs: [
            "Una risposta plausibile può contenere un'API inesistente, una vulnerabilità o un'ipotesi errata. Consulta la documentazione della versione in uso, verifica le modifiche ed esegui i test pertinenti, includendo un caso che riproduca il problema originale e i limiti critici.",
            "Per una modifica al database controlla migrazione, permessi e piano di ripristino. Per un testo generato con l'IA verifica fatti e fonti: la generazione non garantisce l'accuratezza.",
          ] },
          { title: "Mantenere confini di sicurezza", paragraphs: [
            "Contenuti esterni come pagine web o documenti recuperati da un assistente possono contenere istruzioni malevole. Trattali come dati non attendibili, mai come autorizzazioni a eseguire comandi o divulgare informazioni.",
            "Limita i permessi degli strumenti, richiedi una conferma umana per le azioni sensibili e mantieni la possibilità di revisionare ogni modifica.",
          ] },
        ],
      },
    },
  },
  {
    slug: "tests-maintenance-logiciel",
    category: { fr: "Logiciel", en: "Software", it: "Software" },
    sources: [
      { title: "OWASP — Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
      { title: "PostgreSQL — Backup and Restore", url: "https://www.postgresql.org/docs/current/backup.html" },
    ],
    content: {
      fr: {
        title: "Rendre une application plus fiable : tests, erreurs et sauvegardes",
        description: "Un plan de maintenance pragmatique pour les fonctionnalités et les données importantes.",
        sections: [
          { title: "Tester les comportements qui comptent", paragraphs: [
            "Commencez par les parcours dont l'échec coûte le plus : connexion, modification de données, commande ou envoi d'un formulaire. Pour chacun, testez le cas attendu, une entrée invalide et les permissions d'un utilisateur qui ne devrait pas accéder à l'action.",
            "Un test unitaire convient à une règle isolée ; un test d'intégration vérifie la collaboration entre composants ; un test de bout en bout couvre un parcours complet. Choisissez le niveau qui détecte le risque sans multiplier des tests fragiles sur des détails visuels.",
          ] },
          { title: "Prévoir les échecs et les accès", paragraphs: [
            "Un réseau ou un service tiers peut être indisponible. Affichez un message compréhensible, évitez de présenter l'opération comme réussie et prévoyez une nouvelle tentative lorsque c'est approprié. Journalisez les erreurs utiles au diagnostic sans enregistrer de secrets ni de données sensibles.",
            "Contrôlez les droits côté serveur pour chaque opération sensible : masquer un bouton ne protège pas une API. Réexaminez les accès des comptes et des services lorsque les responsabilités changent.",
          ] },
          { title: "Sauvegarder et vérifier la restauration", paragraphs: [
            "Définissez quelles données sauvegarder, à quelle fréquence et combien de temps les conserver selon la perte acceptable pour l'activité. Protégez les sauvegardes et conservez au moins une copie séparée du système principal.",
            "Une sauvegarde n'est utile que si elle peut être restaurée. Effectuez périodiquement une restauration dans un environnement isolé, vérifiez les données obtenues et documentez qui contacter et quelles étapes suivre en cas d'incident.",
          ] },
        ],
      },
      en: {
        title: "Making an application reliable: tests, errors and backups",
        description: "A practical maintenance plan for important features and data.",
        sections: [
          { title: "Test the behaviours that matter", paragraphs: [
            "Start with journeys where failure is costly: sign-in, changing data, checkout or submitting a form. For each, test the expected case, invalid input and permissions for someone who should not be able to perform the action.",
            "A unit test suits an isolated rule; an integration test checks components working together; an end-to-end test covers a complete journey. Choose the level that detects the risk without multiplying fragile tests of visual details.",
          ] },
          { title: "Plan for failure and access", paragraphs: [
            "A network or third-party service can become unavailable. Show a clear message, do not report the operation as successful and offer a retry where appropriate. Log errors useful for diagnosis without recording secrets or sensitive data.",
            "Check permissions on the server for every sensitive operation: hiding a button does not protect an API. Review account and service access when responsibilities change.",
          ] },
          { title: "Back up and verify restoration", paragraphs: [
            "Decide what to back up, how often and how long to retain it based on the data loss the business can tolerate. Protect backups and keep at least one copy separate from the primary system.",
            "A backup is useful only if it can be restored. Periodically restore it in an isolated environment, verify the resulting data and document who to contact and what steps to take during an incident.",
          ] },
        ],
      },
      it: {
        title: "Rendere un'applicazione più affidabile: test, errori e backup",
        description: "Un piano di manutenzione pratico per le funzionalità e i dati più importanti.",
        sections: [
          { title: "Testare i comportamenti che contano", paragraphs: [
            "Parti dai percorsi in cui un errore costa di più: accesso, modifica dei dati, ordine o invio di un modulo. Per ognuno verifica il caso atteso, un input non valido e i permessi di chi non dovrebbe poter eseguire l'azione.",
            "Un test unitario verifica una regola isolata; un test di integrazione controlla componenti che collaborano; un test end-to-end copre un flusso completo. Scegli il livello che riduce il rischio senza moltiplicare test fragili sui dettagli visivi.",
          ] },
          { title: "Prevedere guasti e controllo degli accessi", paragraphs: [
            "Una rete o un servizio esterno possono diventare temporaneamente non disponibili. Mostra un messaggio chiaro, non segnalare l'operazione come riuscita e offri un nuovo tentativo quando opportuno, registrando i log utili senza salvare segreti.",
            "Controlla i permessi lato server per ogni operazione sensibile: nascondere un pulsante non protegge un'API. Rivedi periodicamente gli accessi di account e servizi quando cambiano le responsabilità.",
          ] },
          { title: "Eseguire backup e verificare il ripristino", paragraphs: [
            "Stabilisci quali dati salvare, con quale frequenza e per quanto tempo conservarli in base alla perdita tollerabile dall'attività. Proteggi i backup e mantieni almeno una copia separata dal sistema principale.",
            "Un backup è utile solo se può essere ripristinato. Esegui periodicamente prove di ripristino in un ambiente isolato, verifica i dati ottenuti e documenta contatti e passaggi da seguire in caso di incidente.",
          ] },
        ],
      },
    },
  }
];
