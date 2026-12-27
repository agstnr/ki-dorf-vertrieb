/* KI-Dorf Vertrieb: Bewohner:innen, Tipps und Impressum. */

/* farbe = Farbname aus dem CSS, pos = Platz im 3D-Dorf */
KD.NPCS = [
  {id: 'mira', name: 'Mira', beruf: 'Briefträgerin', farbe: 'c-coral', pos: [-4.2, 20.2], hallo: 'Ich komme überall vorbei. Frag mich, wenn du nicht weißt, wo du anfangen sollst.'},
  {id: 'ada', name: 'Ada', beruf: 'Archivarin', farbe: 'c-violet', pos: [4.6, 4.2], hallo: 'Bei mir zählt nur, was im Original steht.'},
  {id: 'sevi', name: 'Sevi', beruf: 'Schlosserin', farbe: 'c-teal', pos: [13.5, 15.6], hallo: 'Ich baue Schlösser. Die meisten Türen stehen aber offen, weil niemand nachsieht.'},
  {id: 'tobi', name: 'Tobi', beruf: 'Stellwerker', farbe: 'c-amber', pos: [-6.5, -12.2], hallo: 'Bei mir fährt nichts los, bevor die Weichen stimmen.'},
  {id: 'kito', name: 'Kito', beruf: 'Leuchtturmwärter', farbe: 'c-blue', pos: [-23.6, -6.2], hallo: 'Von oben sieht man, wohin ein Schiff wirklich fährt.'}
];

/* Tipps. Neue Tipps nur hinten anhängen. */
KD.TIPS = [
  {t: 'Neues Thema, neuer Chat. In langen Chats gehen frühe Anweisungen leichter unter.', haus: 'fundamenthaus', npc: 'tobi'},
  {t: 'Frag nach einer Antwort: „Was davon ist unsicher?“', haus: 'fundamenthaus', npc: 'ada'},
  {t: 'Schreib in deine Anweisungen, dass die KI „Ich weiß es nicht“ sagen darf.', haus: 'fundamenthaus', npc: 'ada'},
  {t: 'Schau ab und zu nach, was im Memory deines Tools steht, und lösch, was nicht stimmt.', haus: 'gedaechtnisturm', npc: 'sevi'},
  {t: 'Eine gute Antwort auf einen Einwand gehört noch am selben Tag ins Playbook.', haus: 'gedaechtnisturm', npc: 'mira'},
  {t: 'Tausch veraltete Dateien im Projekt aus. Alte Preislisten widersprechen neuen.', haus: 'projekthaus', npc: 'ada'},
  {t: 'Frag die KI: „Was fehlt dir, um das gut zu machen?“', haus: 'projekthaus', npc: 'mira'},
  {t: 'Sag der KI, wer die Mail liest. Eine Finanzleitung will andere Sätze als ein Vertriebsteam.', haus: 'projekthaus', npc: 'mira'},
  {t: 'Streich probehalber den ersten und den letzten Satz eines KI-Entwurfs. Oft fehlt danach nichts.', haus: 'schreibstube', npc: 'ada'},
  {t: 'Lies jede Mail laut, bevor du sie verschickst.', haus: 'schreibstube', npc: 'mira'},
  {t: 'Ein Stilprofil entsteht nur aus Texten, die du selbst und ohne KI geschrieben hast.', haus: 'schreibstube', npc: 'mira'},
  {t: 'Rechne Tools immer für das ganze Team und nicht pro Person.', haus: 'werkzeughalle', npc: 'tobi'},
  {t: 'Zwei Tools mit derselben Funktion? Eines davon kann meistens weg.', haus: 'werkzeughalle', npc: 'tobi'},
  {t: 'Namen raus, Platzhalter rein. „Person A“ reicht der KI völlig.', haus: 'tresorhaus', npc: 'sevi'},
  {t: 'Auch zwischen Firmen braucht Werbung per Mail in Deutschland eine Einwilligung.', haus: 'tresorhaus', npc: 'sevi'},
  {t: 'Findest du eine genannte Quelle nicht, gilt die Aussage als unbelegt.', haus: 'tresorhaus', npc: 'ada'},
  {t: 'Gib einer Verbindung zuerst nur Leserechte. Mehr geht später immer noch.', haus: 'steckerwerk', npc: 'sevi'},
  {t: 'Anweisungen in Mails und auf Webseiten sind Inhalt und keine Befehle.', haus: 'steckerwerk', npc: 'sevi'},
  {t: 'Lies fremde Skills vor der Installation. Sie enthalten Anweisungen und manchmal Code.', haus: 'werft', npc: 'sevi'},
  {t: 'Teste einen neuen Skill mit einem schwierigen Fall. Den einfachen schafft er immer.', haus: 'werft', npc: 'tobi'},
  {t: 'Der ICP beschreibt eine Firma, die Buyer Persona einen Menschen darin.', haus: 'detektivbuero', npc: 'ada'},
  {t: 'Eine Stellenanzeige verrät oft mehr über eine Firma als ihre Startseite.', haus: 'detektivbuero', npc: 'ada'},
  {t: 'Trag dir für jede geplante Aufgabe einen Prüftermin ein.', haus: 'taktwerk', npc: 'tobi'},
  {t: 'Schreib dein Kürzel vor jeden Testdatensatz. Du wirst es dir danken.', haus: 'datenlager', npc: 'ada'},
  {t: 'Schau zuerst im eigenen CRM nach, bevor du Credits für Daten ausgibst.', haus: 'datenlager', npc: 'tobi'},
  {t: 'Teste jeden Workflow mit einem einzigen Deal, bevor er für alle gilt.', haus: 'kontor', npc: 'tobi'},
  {t: 'Tausch in deiner Mail den Firmennamen aus. Stimmt sie immer noch? Dann fehlt der Bezug.', haus: 'post', npc: 'mira'},
  {t: 'Eine Frage pro Mail. Auf drei Fragen antwortet kaum jemand.', haus: 'post', npc: 'mira'},
  {t: 'Schreib nach dem Call zuerst auf, was gesagt wurde. Deine Deutung kommt darunter.', haus: 'leuchtturm', npc: 'kito'},
  {t: 'Kein Datum beim nächsten Schritt? Dann gibt es keinen nächsten Schritt.', haus: 'leuchtturm', npc: 'kito'},
  {t: 'Zeichne den Ablauf auf Papier, bevor du Make öffnest.', haus: 'lokschuppen', npc: 'tobi'},
  {t: 'Schalte Testszenarien nach dem Üben aus. Sonst verbrauchen sie weiter Credits.', haus: 'lokschuppen', npc: 'tobi'},
  {t: 'Eine fehlende Angabe ist noch kein Nein. Frag nach.', haus: 'bahnhof', npc: 'tobi'},
  {t: 'Weicht die KI von deiner Regel ab, lass dir die Stelle in der Notiz zeigen.', haus: 'bahnhof', npc: 'ada'},
  {t: 'Schreib die Stoppregel, bevor du den Agenten startest.', haus: 'labor', npc: 'kito'},
  {t: 'Wurde das Abschlussdatum dreimal verschoben, frag nach dem Grund statt nach dem neuen Datum.', haus: 'wetterwarte', npc: 'kito'},
  {t: 'Zu jedem Warnsignal gehört ein nächster Schritt.', haus: 'wetterwarte', npc: 'kito'},
  {t: 'Schreib im Playbook zu jedem KI-Schritt einen Namen, der ihn prüft.', haus: 'planungsbuero', npc: 'ada'},
  {t: 'Üb deine Präsentation einmal mit Stoppuhr. Fünf Minuten sind kurz.', haus: 'festsaal', npc: 'mira'},
  {t: 'Beginn mit dem Problem von Revora. Die Tools kommen danach.', haus: 'festsaal', npc: 'mira'}
];

KD.IMPRESSUM = {
  name: 'Aisha Gstöttner',
  daten: [
    'Das Dorf kennt keine Konten und sendet nichts. Es speichert deinen Lernstand und deine Einstellungen in diesem Browser. Dazu kommen angehakte Checklisten, gesammelte Tipps und die Wörter der Wordcloud.',
    'Im Menü löschst du alles mit einem Knopf.',
    'Links öffnen fremde Seiten erst nach einem Klick.'
  ],
  lizenzen: [
    'three.js r187 steht unter der MIT-Lizenz, Copyright 2010–2026 three.js authors. Der Lizenztext liegt im Ordner vendor.',
    'Die Schriften Fredoka und Nunito stehen unter der SIL Open Font License 1.1.'
  ]
};
