/* KI-Dorf Vertrieb: Dorfplatz und Häuser 1 bis 5 (Woche 1).
   Ein Haus = ein Kurstag. slot = fester Platz im Spielstand-Code, nie umnummerieren.
   q0    Einstiegsfrage vor dem Lesen, zählt nicht.
   cards Fundament: k Begriff, v Erklärung, ic Icon oder fig Infografik.
   tasks Aufgaben, Typen: sort, pairs, order, cloze, mark, build, scenario, sim. Aufbau siehe js/aufgaben.js.
   einr  Checkliste (freiwillig) und Vorlage zum Kopieren.
   Revora und alle anderen Firmen und Personen in den Aufgaben sind erfunden. */
window.KD = window.KD || {};
KD.HOUSES = [
{
  id: 'dorfplatz', slot: 0, name: 'Dorfplatz', sub: 'Einstieg und Kursplan', npc: 'mira', ic: 'karte', platz: true,
  cards: [
    {k: 'So funktioniert das Dorf', v: 'Jedes Haus gehört zu einem Kurstag. Drinnen wartet eine Einstiegsfrage, danach liest du ein paar Karten und löst Aufgaben. Mit jeder gelösten Aufgabe wächst das Haus.', ic: 'haus'},
    {k: 'Der Auftrag von Revora', v: 'Die Revora GmbH verkauft Software für Umsatzanalyse und Forecasting in DACH und Benelux. Drei Account Executives machen die Akquise nebenbei mit. Jetzt sollen sie das neue Enterprise-Paket an Firmen mit 100 bis 500 Beschäftigten verkaufen.', ic: 'vertrag'},
    {k: 'Wo es bei Revora hakt', v: 'HubSpot wird kaum genutzt, vieles steht in Google Sheets und Gmail. Niemand sieht die ganze Pipeline, und jede Ansprache entsteht neu. Für neue Tools gibt es rund 2.000 Euro im Monat.', ic: 'lupe'},
    {k: 'Die Dorfrunde', v: 'Im Briefkasten liegen Karten aus Häusern, die du schon besucht hast. Bevorzugt kommen die, bei denen du noch unsicher warst. Wiederholen mit Abstand hilft beim Behalten.', ic: 'brief'},
    {k: 'Was das Dorf speichert', v: 'Nur deinen Lernstand, und nur in diesem Browser. Mit dem Spielstand-Code nimmst du ihn auf ein anderes Gerät mit.', ic: 'schloss'}
  ],
  tasks: [],
  einr: {
    title: 'Die 20 Kurstage',
    checkTitle: 'Bevor es losgeht',
    checks: ['Ich komme in Slack und Google Drive.', 'Ich weiß, welches KI-Tool und welchen Tarif ich nutze.', 'Ich habe fünf bis zehn eigene Texte bereit, die ohne KI entstanden sind.', 'Ich kenne mein Namenskürzel für Testdaten.'],
    tplTitle: 'Kursplan',
    tpl: 'Woche 1: KI einrichten und Tools kennenlernen\n1 Willkommen und KI-Grundlagen (Fundamenthaus)\n2 Mein Set-up und Second Brain (Gedächtnisturm)\n3 Kontext, Projekte und Promptmaster (Projekthaus)\n4 KI auf mich personalisieren (Schreibstube)\n5 Tools im Vertrieb (Werkzeughalle)\n\nWoche 2: Sicher verbinden und ICP festlegen\n6 Datenschutz, Recht und Quellen (Tresorhaus)\n7 Konnektoren, MCP und API (Steckerwerk)\n8 Skills und Plug-ins (Werft)\n9 ICP, Buyer Personas und Recherche (Detektivbüro)\n10 Loops, Agenten und GitHub (Taktwerk)\n\nWoche 3: Vom Erstkontakt zum Angebot\n11 Daten und Lead-Enrichment (Datenlager)\n12 Automatisieren in HubSpot (Kontor)\n13 Sequenzen, Personalisierung und Signale (Post)\n14 Calls und Angebote (Leuchtturm)\n15 Automatisieren mit Make (Lokschuppen)\n\nWoche 4: Pipeline steuern und Entscheidungen begründen\n16 Qualifizierungsworkflow mit BANT (Bahnhof)\n17 KI-Agenten und Follow-ups (Labor)\n18 Berichte und Pipeline (Wetterwarte)\n19 Tech Stack, Playbook und Karriere (Planungsbüro)\n20 Abschluss (Festsaal)'
  }
},
{
  id: 'fundamenthaus', slot: 1, name: 'Fundamenthaus', sub: 'Willkommen und KI-Grundlagen', npc: 'ada', ic: 'bausteine',
  look: {wall: 'wall-5', roof: 'roof-1', roofType: 'gable', emblem: 'blocks', kind: 'school'},
  q0: {q: 'Eine KI nennt dir Umsatz und Mitarbeiterzahl einer Firma. Was weißt du jetzt sicher?', opts: ['Die Zahlen stimmen, sonst könnte sie sie nicht nennen.', 'Noch nichts. Die Angaben können erfunden sein.', 'Der Umsatz stimmt, nur die Mitarbeiterzahl könnte veraltet sein.'], a: 1, why: 'Ein Sprachmodell setzt wahrscheinliche Wörter aneinander. Ob die Zahl stimmt, siehst du erst an der Quelle.'},
  cards: [
    {k: 'Sprachmodell', v: 'Ein Programm, das aus sehr vielen Texten gelernt hat, welches Wort wahrscheinlich als Nächstes kommt. Stell dir eine sehr belesene Person vor, die jeden Satz flüssig fortsetzt und dabei nie nachschlägt.', fig: 'wahrscheinlich'},
    {k: 'Prompt und Kontext', v: 'Der Prompt ist dein Auftrag. Der Kontext ist alles, was das Modell dabei sieht, also auch der Chat davor und deine Dateien. Das ist wie der Zettel und die Kundenmappe, die du einer Vertretung auf den Tisch legst.', ic: 'zettel'},
    {k: 'Token und Kontextfenster', v: 'Modelle rechnen in Tokens, das sind Wortstücke. Das Kontextfenster ist die Menge, die auf einmal Platz hat. Ist es voll, fallen frühe Teile weg, wie bei einem Regal mit fester Breite.', fig: 'kontextfenster'},
    {k: 'Halluzination', v: 'Eine Antwort, die überzeugend klingt und trotzdem falsch ist. Im Vertrieb sind das oft erfundene Referenzkunden oder Preise, die es nie gab.', ic: 'lupe'},
    {k: 'Projekt, Memory, Skill, Konnektor, Plug-in', v: 'Ein Projekt ist ein Arbeitsbereich mit eigenen Anweisungen und Dateien. Memory ist das, was sich das Tool über Chats hinweg merkt. Ein Skill ist eine gespeicherte Arbeitsanweisung, ein Konnektor die Verbindung zu einer App. Ein Plug-in packt mehrere davon zusammen.', fig: 'bausatz'},
    {k: 'Human in the Loop', v: 'An wichtigen Stellen entscheidet ein Mensch. Bevor etwas zum Kunden geht oder ein Preis genannt wird, liest jemand mit und gibt frei.', ic: 'person'}
  ],
  tasks: [
    {type: 'pairs', title: 'Begriffe und Bilder', intro: 'Finde zu jedem Begriff die passende Erklärung.',
      pairs: [['Sprachmodell', 'Setzt wahrscheinliche Wörter aneinander'], ['Prompt', 'Dein Auftrag an die KI'], ['Kontext', 'Alles, was das Modell beim Antworten sieht'], ['Token', 'Ein Wortstück, in dem Modelle rechnen'], ['Modell', 'Die Variante, die deine Antwort berechnet, schnell oder gründlich'], ['Projekt', 'Arbeitsbereich mit eigenen Anweisungen und Dateien'], ['Memory', 'Was sich das Tool über Chats hinweg merkt'], ['Skill', 'Gespeicherte Arbeitsanweisung für wiederkehrende Aufgaben'], ['Konnektor', 'Verbindung zwischen KI-Tool und einer App'], ['Plug-in', 'Paket aus Skills, Konnektoren und mehr']],
      bonus: [['Kontextfenster', 'Wie viel Text auf einmal Platz hat'], ['Halluzination', 'Klingt überzeugend, ist falsch'], ['Systemprompt', 'Grundanweisung, die vor deinem Auftrag gilt'], ['Agent', 'Erledigt mehrere Schritte mit Werkzeugen']]},
    {type: 'sort', title: 'Wo entscheidet der Mensch?', intro: 'Drei Account Executives wollen Arbeit abgeben. Was darf die KI allein, wo muss jemand freigeben?', cats: ['KI darf allein', 'Mensch gibt frei'], colors: ['g', 'r'], hint: 'Verlässt etwas die Firma oder bindet es Revora?',
      items: [
        {q: 'Eine eigene Gesprächsnotiz in fünf Stichpunkte kürzen.', a: 0, why: 'Das bleibt intern, und du kannst es sofort mit deiner Notiz vergleichen.'},
        {q: 'Einem Interessenten einen Preis für das Enterprise-Paket nennen.', a: 1, why: 'Ein Preis bindet Revora. Den gibt ein Mensch frei.'},
        {q: 'Zehn Betreffzeilen zur Auswahl vorschlagen.', a: 0, why: 'Vorschläge richten keinen Schaden an. Du wählst danach selbst aus.'},
        {q: 'Eine Kundin aus der Pipeline löschen, weil sie länger nicht geantwortet hat.', a: 1, why: 'Löschen lässt sich oft nicht zurückholen. Vielleicht ist sie nur im Urlaub.'},
        {q: 'Eine Erstmail an eine fremde Firma abschicken.', a: 1, why: 'Vor dem Versand prüft jemand Inhalt und Einwilligung.'}
      ]},
    {type: 'sim', sim: 'kontext', title: 'Das Regal wird voll', intro: 'Füll das Kontextfenster und sieh, was mit der ersten Anweisung passiert.'}
  ],
  einr: {
    title: 'Dein Fundament trägt',
    checkTitle: 'Startklar mit deinem Tool',
    checks: ['Ich weiß, ob mein Tool im Web suchen kann und ob das gerade eingeschaltet ist.', 'Ich weiß, welche Modelle ich auswählen kann.', 'Bei langen Chats starte ich neu und gebe eine kurze Zusammenfassung mit.', 'Ich habe ein Lernziel für die vier Wochen notiert.'],
    tplTitle: 'Grundanweisung für dein Tool',
    tpl: 'Grundanweisung\n- Ich arbeite im B2B-SaaS-Vertrieb. Antworte auf Deutsch, kurz und konkret.\n- Wenn du etwas nicht weißt, sag das. Erfinde keine Zahlen, Preise oder Referenzkunden.\n- Kennzeichne, was Annahme ist und was belegt ist.\n- Frag nach, wenn meine Aufgabe unklar ist.\n- Verschicke nie etwas. Leg Entwürfe an, ich gebe frei.'
  }
},
{
  id: 'gedaechtnisturm', slot: 2, name: 'Gedächtnisturm', sub: 'Mein Set-up und Second Brain', npc: 'ada', ic: 'turm',
  look: {wall: 'wall-4', roof: 'roof-3', roofType: 'dome', emblem: 'clock', w: 3.2, d: 3.2, h: 4.5, kind: 'tower'},
  q0: {q: 'Du legst dir eine Ablage für Vertriebswissen an. Was gehört zuerst hinein?', opts: ['Alle Kundenlisten, damit die KI alles weiß.', 'Rolle, Ziele und Arbeitsregeln.', 'Alle Passwörter, damit nichts verloren geht.'], a: 1, why: 'Mit Rolle, Zielen und Regeln wird jede spätere Antwort besser. Kundenlisten und Passwörter gehören nicht dorthin.'},
  cards: [
    {k: 'Second Brain', v: 'Eine geordnete Ablage für Wissen, das du immer wieder brauchst. Du findest es dort wieder, und deine KI darf gezielt darauf zugreifen.', ic: 'stapel'},
    {k: 'CLAUDE.md', v: 'Eine einfache Textdatei, die Claude am Anfang liest. Darin stehen deine Rolle und deine Ziele, dazu die Regeln für die Zusammenarbeit. Andere Tools nutzen ähnliche Dateien mit anderem Namen.', ic: 'datei'},
    {k: 'Playbook', v: 'Hier hältst du fest, was funktioniert hat. Das kann ein guter Gesprächseinstieg sein oder deine Antwort auf einen Einwand. Am Ende des Kurses wird daraus das Sales Playbook für Revora.', ic: 'buch'},
    {k: 'Memory', v: 'Memory sammelt Einträge über dich, auch ohne dass du sie schreibst. Schau regelmäßig hinein und lösche, was nicht stimmt.', fig: 'memory'},
    {k: 'Zugänge absichern', v: 'Jedes Konto bekommt ein eigenes Passwort aus dem Passwortmanager und einen zweiten Faktor. Leg nur an, was du gerade brauchst. Apollo kommt an Tag 11 dazu, Make an Tag 15.', ic: 'schloss'}
  ],
  tasks: [
    {type: 'sort', title: 'Was gehört ins Second Brain?', cats: ['Hinein', 'Nur ohne Namen', 'Draußen lassen'], colors: ['g', 'y', 'r'], hint: 'Führt die Angabe zu einer Person? Und was passiert, wenn jemand Fremdes sie liest?',
      items: [
        {q: 'Produktbeschreibung des Enterprise-Pakets von der Website', a: 0, why: 'Das ist öffentlich und hilft bei fast jeder Aufgabe.'},
        {q: 'Mitschrift aus einem Kundengespräch', a: 1, why: 'Der Inhalt ist nützlich, der Name nicht nötig. Ersetz Personen und Firma durch Platzhalter.'},
        {q: 'Zugangsdaten zu HubSpot', a: 2, why: 'Passwörter gehören in den Passwortmanager und sonst nirgends hin.'},
        {q: 'Deine Regeln für gute Follow-up-Mails', a: 0, why: 'Genau dafür ist die Ablage da.'},
        {q: 'Private Notiz, dass eine Ansprechpartnerin krank ist', a: 2, why: 'Gesundheitsdaten sind besonders geschützt. Sie haben in deinen Vertriebsnotizen nichts verloren.'}
      ]},
    {type: 'cloze', title: 'Wohin damit?', intro: 'Ordne die Speicherorte zu.', text: 'Regeln, die Claude bei jeder Arbeit im Ordner lesen soll, stehen in der {0}. Eine erprobte Antwort auf „Zu teuer“ kommt ins {1}. Was sich das Tool von selbst über dich merkt, heißt {2}.', blanks: ['CLAUDE.md', 'Playbook', 'Memory'], pool: ['Kontextfenster', 'Plug-in'], hint: 'Zwei davon schreibst du selbst, einer füllt sich von allein.', why: 'CLAUDE.md und Playbook pflegst du selbst. Das Memory füllt das Tool, darum kontrollierst du es.'},
    {type: 'scenario', title: 'Set-up mit Stolpersteinen', steps: [
      {t: 'Für ein Tool sollst du bei der Anmeldung eine Kreditkarte hinterlegen, du brauchst es aber erst in Woche 3.', opts: [{t: 'Mit der Anmeldung warten.', ok: true, fb: 'Testphasen laufen ab der Anmeldung. Wer zu früh startet, steht in Woche 3 ohne Zugang da.'}, {t: 'Schnell anmelden, dann ist es erledigt.', ok: false, fb: 'Dann läuft die Testphase ab, bevor du das Tool brauchst.'}, {t: 'Die Karte einer Kollegin nehmen.', ok: false, fb: 'Fremde Zahlungsdaten sind tabu.'}]},
      {t: 'Beim Verbinden will das KI-Tool auf dein gesamtes Google Drive zugreifen.', opts: [{t: 'Zustimmen, das spart später Klicks.', ok: false, fb: 'Dann liest das Tool auch Ordner mit, die mit dem Kurs nichts zu tun haben.'}, {t: 'Prüfen, ob es mit einem eigenen Kurs-Konto oder einem einzelnen Ordner geht.', ok: true, fb: 'So bleibt privat, was privat ist. Mehr Rechte kannst du später immer noch geben.'}]}
    ]}
  ],
  einr: {
    title: 'Dein Turm steht',
    checkTitle: 'Set-up prüfen',
    checks: ['HubSpot-Zugang getestet.', 'KI-Tool, Google-Konto, Notion, Composio und GitHub angelegt.', 'Zweiter Faktor überall eingeschaltet, wo es geht.', 'Ordner für das Second Brain angelegt.', 'Memory angesehen und aufgeräumt.'],
    tplTitle: 'Erste CLAUDE.md',
    tpl: '# Über mich\nRolle: [Account Executive im B2B-SaaS-Vertrieb]\nZiel im Kurs: [ein Satz]\n\n# Womit ich arbeite\nÜbungsfirma: Revora GmbH, Software für Umsatzanalyse und Forecasting\nCRM: HubSpot\nAblage: [Ordner oder Notion-Seite]\n\n# Arbeitsregeln\n- Nur fiktive Testdaten verwenden, immer mit meinem Kürzel [XX].\n- Keine Preise, Zahlen oder Kundennamen erfinden.\n- Nachfragen, wenn eine Angabe fehlt.\n- Nichts versenden, nichts löschen. Entwürfe gebe ich selbst frei.\n\n# Stil\n[kommt an Tag 4 dazu]'
  }
},
{
  id: 'projekthaus', slot: 3, name: 'Projekthaus', sub: 'Kontext, Projekte und Promptmaster', npc: 'mira', ic: 'projekt',
  look: {wall: 'wall-2', roof: 'roof-3', roofType: 'gable', emblem: 'book', w: 4.8, kind: 'library', room: 'project'},
  q0: {q: 'Zwei Leute stellen derselben KI dieselbe Frage. Eine Antwort ist brauchbar, die andere nicht. Woran liegt das meistens?', opts: ['Am Glück.', 'Am Preis des Tarifs.', 'Am Kontext, den sie mitgegeben haben.'], a: 2, why: 'Das Modell sieht nur, was du ihm gibst. Wer Produkt und Gegenüber beschreibt, bekommt eine passendere Antwort.'},
  cards: [
    {k: 'Projektmodus', v: 'Anweisungen und Dateien gelten in jedem Chat des Projekts. Du erklärst Revora einmal statt jeden Tag neu.', fig: 'projekt'},
    {k: 'Fünf Prompt-Bausteine', v: 'Rolle und Aufgabe sagen, wer was tun soll. Der Kontext liefert die Fakten, das Format gibt die Form vor. Mit dem Prüfauftrag lässt du die KI ihre Antwort noch einmal kontrollieren.', fig: 'bausteine'},
    {k: 'Promptmaster', v: 'Ein Projekt, das dir Prompts schreibt. Du beschreibst grob, was du brauchst. Es fragt nach, was fehlt, und gibt dir einen fertigen Prompt zurück.', ic: 'zettel'},
    {k: 'Das passende Modell', v: 'Für eine kurze Mail reicht ein schnelles Modell. Bei einer Firmenanalyse mit vielen Quellen lohnt sich das gründliche.', ic: 'zahnrad'},
    {k: 'Token sparen', v: 'Neues Thema, neuer Chat. Lade nur die Seiten hoch, um die es geht, dann kommst du mit deinem Limit länger aus.', ic: 'schere'}
  ],
  tasks: [
    {type: 'build', title: 'Schwachen Prompt reparieren', weak: 'Schreib eine Mail an einen Interessenten.',
      slots: [
        {k: 'Rolle', opts: ['Du unterstützt eine Account Executive bei Revora, einem Anbieter von Software für Umsatzanalyse und Forecasting.', 'Du bist der beste Verkäufer der Welt.'], a: 0, why: 'Die Rolle sagt der KI, für welche Firma sie schreibt. Superlative helfen ihr nicht.'},
        {k: 'Aufgabe', opts: ['Schreib etwas Überzeugendes.', 'Schreib eine Antwort auf die Frage „Was kostet euer Enterprise-Paket?“.'], a: 1, why: 'Jetzt ist klar, worauf die Mail antwortet.'},
        {k: 'Kontext', opts: ['Bekannt ist nur die Preisfrage. Budget, Teamgröße und Zeitplan kennen wir nicht.', 'Du weißt ja, worum es geht.'], a: 0, why: 'Wer Lücken nennt, bekommt Rückfragen statt erfundener Angaben.'},
        {k: 'Format', opts: ['Bitte nicht zu lang.', 'Höchstens 120 Wörter, per Sie, am Ende ein Vorschlag für den nächsten Schritt.'], a: 1, why: 'Eine Zahl ist eindeutig. „Nicht zu lang“ versteht jedes Modell anders.'},
        {k: 'Prüfauftrag', opts: ['Nenne keinen Preis. Liste unter der Mail auf, welche Angaben für ein Angebot fehlen.', 'Mach keine Fehler.'], a: 0, why: 'Das lässt sich überprüfen. „Mach keine Fehler“ nicht.'}
      ],
      result: 'Eine kurze Antwortmail mit zwei oder drei Rückfragen und einem Terminvorschlag. Darunter steht, was für ein Angebot noch fehlt.',
      criteria: ['Weiß die KI, für wen sie schreibt?', 'Steht drin, was ich nicht weiß?', 'Kann ich nachprüfen, ob sie sich daran gehalten hat?']},
    {type: 'sort', title: 'Was kommt ins Revora-Projekt?', cats: ['Anweisung', 'Datei', 'Nicht ins Projekt'], hint: 'Regeln stehen in der Anweisung, Wissen in Dateien.',
      items: [
        {q: '„Antworte per Sie und in höchstens 150 Wörtern.“', a: 0, why: 'Das ist eine Regel, die für jeden Chat gilt.'},
        {q: 'Die Beschreibung des Enterprise-Pakets', a: 1, why: 'Hintergrundwissen lädst du als Datei hoch.'},
        {q: 'Die Preisliste vom vorletzten Jahr', a: 2, why: 'Veraltete Dateien widersprechen den neuen. Die KI kann nicht wissen, welche gilt.'},
        {q: '„Frag nach, wenn Budget oder Termin fehlen.“', a: 0, why: 'Auch das ist eine feste Arbeitsregel.'},
        {q: 'Export aller Kontakte mit Telefonnummern', a: 2, why: 'Personenbezogene Daten braucht die KI für diese Aufgaben nicht.'}
      ]}
  ],
  einr: {
    title: 'Dein Revora-Projekt',
    checkTitle: 'Projekt prüfen',
    checks: ['Die Anweisung nennt Produkt, Angebot und Grenzen.', 'Alle Dateien sind aktuell.', 'Ich habe dieselbe Aufgabe mit und ohne Projekt verglichen.', 'Der Promptmaster hat eine Erstmail und eine Gesprächsnotiz bestanden.'],
    tplTitle: 'Anweisung für den Promptmaster',
    tpl: 'Du hilfst mir, gute Prompts für den B2B-Vertrieb zu schreiben.\n\nSo gehst du vor\n1. Lies mein Anliegen und prüfe, ob Rolle, Aufgabe, Kontext, Format und Prüfauftrag klar sind.\n2. Stell mir höchstens drei Rückfragen zu dem, was fehlt.\n3. Schreib den fertigen Prompt in einen Block, den ich kopieren kann.\n4. Setz für alles, was sich ändert, Platzhalter in eckige Klammern.\n\nRegeln\n- Keine echten Namen oder Kontaktdaten in den Prompt.\n- Jeder Prompt verlangt, dass fehlende Angaben genannt statt erfunden werden.\n- Hintergrund ist die Revora GmbH: Software für Umsatzanalyse und Forecasting, Enterprise-Paket für Firmen mit 100 bis 500 Beschäftigten in DACH und Benelux.'
  }
},
{
  id: 'schreibstube', slot: 4, name: 'Schreibstube', sub: 'KI auf mich personalisieren', npc: 'mira', ic: 'feder',
  look: {wall: 'wall-5', roof: 'roof-4', roofType: 'gable', emblem: 'quill', kind: 'writing'},
  q0: {q: 'Du bekommst eine Mail, die mit „In der heutigen schnelllebigen Geschäftswelt“ beginnt. Was machst du?', opts: ['Weiterlesen, das klingt fachkundig.', 'Wegklicken.', 'Antworten.'], a: -1, why: 'Hier gibt es kein Richtig. Frag dich nur ehrlich, wie oft du so eine Mail zu Ende gelesen hast.'},
  cards: [
    {k: 'KI-Slop', v: 'Text, der glatt klingt und nichts sagt. Man erkennt ihn daran, dass er an jede andere Firma genauso gehen könnte.', ic: 'welle'},
    {k: 'Typische Muster', v: 'Leere Einleitungen und Aufzählungen in Dreierpacks fallen schnell auf. Auch viele Gedankenstriche und Sätze nach dem Schema „nicht nur, sondern auch“ verraten den Entwurf.', ic: 'drei'},
    {k: 'Detektoren', v: 'Programme, die KI-Texte erkennen sollen, liegen oft daneben. Verlass dich lieber auf dein eigenes Ohr und lies laut.', ic: 'lupe'},
    {k: 'Stilprofil', v: 'Eine Datei, die beschreibt, wie du schreibst. Sie entsteht aus fünf bis zehn Texten, die du selbst und ohne KI verfasst hast.', ic: 'feder'},
    {k: 'Humanizer', v: 'Ein Skill, der typische KI-Muster aus einem Text entfernt. Er macht den Entwurf natürlicher. Ob die Fakten stimmen, prüfst weiterhin du.', ic: 'schere'}
  ],
  tasks: [
    {type: 'mark', title: 'Slop in der Vertriebsmail', label: 'Slop', intro: 'Diese Mail soll an eine Vertriebsleiterin gehen.', hint: 'Welche Sätze könnten an jede Firma gehen?',
      items: [
        {t: 'In der heutigen dynamischen Geschäftswelt ist Transparenz wichtiger denn je.', bad: true, why: 'Eine leere Einleitung. Danach weiß man genauso viel wie vorher.'},
        {t: 'Sie suchen gerade zwei Leute für Ihr Vertriebsteam in Rotterdam.', bad: false, why: 'Das ist ein konkreter Bezug, den man nachprüfen kann.'},
        {t: 'Unsere innovative Lösung steigert Effizienz, Transparenz und Wachstum.', bad: true, why: 'Drei große Wörter und kein einziger Beleg.'},
        {t: 'Mit einem größeren Team wird der Forecast in der Tabelle schnell unübersichtlich.', bad: false, why: 'Der Satz benennt ein Problem, das zum Anlass passt.'},
        {t: 'Wir sind nicht nur ein Anbieter, sondern Ihr Partner auf Augenhöhe.', bad: true, why: '„Nicht nur, sondern“ ist ein beliebtes KI-Muster. Der Inhalt fehlt.'},
        {t: 'Passt Ihnen am Donnerstag ein Gespräch von 15 Minuten?', bad: false, why: 'Eine klare Frage mit klarem Aufwand.'}
      ]},
    {type: 'order', title: 'Zum Stilprofil', items: ['Fünf bis zehn eigene Texte sammeln, die ohne KI entstanden sind.', 'Namen und vertrauliche Angaben entfernen.', 'Die KI Satzbau, Wortwahl und Ton beschreiben lassen.', 'Die Beschreibung lesen und korrigieren.', 'Das Profil als Datei ins Projekt legen.', 'Mit einer Mail testen, einmal mit und einmal ohne Profil.'], hint: 'Geschützt wird, bevor etwas hochgeladen wird.', why: 'Erst sammeln und säubern, dann auswerten lassen. Der Vergleich am Ende zeigt, ob das Profil etwas bringt.'}
  ],
  einr: {
    title: 'Deine Stimme',
    checkTitle: 'Vor jeder Mail',
    checks: ['Ich habe den Text laut gelesen.', 'Der erste Satz passt nur zu dieser einen Firma.', 'Alles, was behauptet wird, stimmt.', 'Es klingt nach mir.'],
    tplTitle: 'Prompt für dein Stilprofil',
    tpl: 'Ich gebe dir [Anzahl] Texte, die ich selbst geschrieben habe. Beschreib meinen Schreibstil, damit du später so schreiben kannst.\n\nAchte auf\n- Satzlänge und Rhythmus\n- typische Wörter und Wendungen\n- Anrede und Grad der Förmlichkeit\n- wie ich anfange und wie ich aufhöre\n- was ich nie schreibe\n\nBeleg jede Beobachtung mit einem kurzen Zitat aus meinen Texten. Schreib das Ergebnis als Datei „Stilprofil“ mit höchstens einer Seite. Erfinde keine Merkmale, die du nicht belegen kannst.\n\n[Texte ohne Namen einfügen]'
  }
},
{
  id: 'werkzeughalle', slot: 5, name: 'Werkzeughalle', sub: 'Tools im Vertrieb', npc: 'tobi', ic: 'werkzeug',
  look: {wall: 'wall-4', roof: 'roof-2', roofType: 'barrel', emblem: 'gear', kind: 'workshop'},
  q0: {q: 'Revora hat 2.000 Euro im Monat für neue Tools. Womit fängst du an?', opts: ['Mit dem Tool, über das gerade alle reden.', 'Mit dem Problem, das am meisten Zeit oder Umsatz kostet.', 'Mit einem Paket, das alles kann.'], a: 1, why: 'Zuerst das Problem, dann das Werkzeug. Sonst zahlt Revora für Funktionen, die niemand nutzt.'},
  cards: [
    {k: 'Das CRM ist die Mitte', v: 'Hier stehen Kontakte, Firmen und Deals. HubSpot und Salesforce kennst du vielleicht schon, dazu kommen Pipedrive, Attio und Folk. Alle anderen Tools sollten ihre Daten hierher zurückgeben.', ic: 'kiste'},
    {k: 'Lead-Gen und Enrichment', v: 'Apollo, Cognism, Clay und Lusha helfen beim Finden von Firmen und beim Ergänzen von Daten. Je nach Tool schlägt eine KI passende Firmen vor oder fasst Webseiten zusammen.', ic: 'suche'},
    {k: 'Conversation Intelligence', v: 'Gong wertet Verkaufsgespräche aus. Du siehst zum Beispiel, wie viel du selbst geredet hast und welche Einwände kamen.', ic: 'welle'},
    {k: 'Revenue Intelligence', v: 'Hier geht es um die ganze Pipeline und den Forecast. Im Kurs steht Salesloft als Beispiel für diese Kategorie.', ic: 'tabelle'},
    {k: 'Vier Fragen an jedes Tool', v: 'Welches Problem löst es, und was kostet es für drei Personen? Danach klärst du, ob es mit HubSpot spricht und wo die Daten liegen.', ic: 'liste'}
  ],
  tasks: [
    {type: 'sort', title: 'Welches Werkzeug wofür?', cats: ['CRM', 'Lead-Gen und Enrichment', 'Gespräche und Umsatz'], hint: 'Verwaltet das Tool Kunden, findet es neue oder wertet es Gespräche und Deals aus?',
      items: [
        {q: 'HubSpot', a: 0, why: 'Bei Revora liegen dort Kontakte und Deals.'},
        {q: 'Clay', a: 1, why: 'Clay reichert Listen aus mehreren Datenquellen an.'},
        {q: 'Gong', a: 2, why: 'Gong zeichnet Gespräche auf und wertet sie aus.'},
        {q: 'Pipedrive', a: 0, why: 'Ein CRM, das stark auf die Pipeline-Ansicht setzt.'},
        {q: 'Apollo', a: 1, why: 'Damit suchst du Firmen und Ansprechpersonen.'},
        {q: 'Attio', a: 0, why: 'Auch Attio ist ein CRM.'},
        {q: 'Lusha', a: 1, why: 'Lusha liefert Kontaktdaten zu Personen und Firmen.'},
        {q: 'Salesloft', a: 2, why: 'Im Kurs das Beispiel für Revenue Intelligence.'}
      ]},
    {type: 'scenario', title: 'Einkauf für Revora', steps: [
      {t: 'Die drei Account Executives verlieren den Überblick, wer wann nachfassen soll. HubSpot ist da, wird aber kaum genutzt.', opts: [{t: 'Ein zweites CRM testen.', ok: false, fb: 'Dann gibt es zwei Orte, an denen etwas fehlen kann.'}, {t: 'Zuerst HubSpot sauber einrichten und Aufgaben dort anlegen.', ok: true, fb: 'Das Problem lässt sich mit dem vorhandenen Werkzeug lösen. Das Budget bleibt für andere Lücken frei.'}, {t: 'Ein Tool für Gesprächsanalyse kaufen.', ok: false, fb: 'Das löst ein anderes Problem.'}]},
      {t: 'Ein Enrichment-Tool gefällt dir. Es hat aber keine Verbindung zu HubSpot.', opts: [{t: 'Nach einem Weg über Make oder einen Import fragen und den Aufwand mitrechnen.', ok: true, fb: 'Erst mit dem Aufwand für die Anbindung siehst du, was das Tool wirklich kostet.'}, {t: 'Trotzdem kaufen, abtippen geht auch.', ok: false, fb: 'Abtippen kostet jede Woche Zeit und bringt Fehler ins CRM.'}]},
      {t: 'Der Anbieter speichert Daten in den USA.', opts: [{t: 'Egal, das machen alle.', ok: false, fb: 'Für personenbezogene Daten braucht Revora eine Rechtsgrundlage und einen Vertrag.'}, {t: 'Mit der zuständigen Person für Datenschutz klären, bevor Kontakte hineinkommen.', ok: true, fb: 'Bis dahin testest du mit fiktiven Daten.'}]}
    ]}
  ],
  einr: {
    title: 'Stack-Skizze, Version 1',
    checkTitle: 'Zwei Tools genauer ansehen',
    checks: ['Preis auf der Website des Anbieters nachgesehen.', 'Verbindung zu HubSpot geprüft.', 'Speicherort der Daten gefunden.', 'KI-Funktion selbst ausprobiert oder im Video angesehen.', 'Summe liegt unter 2.000 Euro im Monat.'],
    tplTitle: 'Tool-Steckbrief',
    tpl: 'Tool: [Name]\nVertriebsschritt: [z. B. Firmen finden]\nLöst bei Revora dieses Problem: [ein Satz]\nKI-Funktion: [was sie konkret tut]\nPreis für drei Personen: [Betrag, Link, abgerufen am]\nVerbindung zu HubSpot: [direkt / über Make / keine]\nDaten liegen in: [Land, Link]\nWas dagegen spricht: [ein Satz]\nEntscheidung: [ja / nein / später], weil [Grund]'
  }
}
];
