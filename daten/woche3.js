/* KI-Dorf Vertrieb: Häuser 11 bis 15 (Woche 3). Aufbau siehe woche1.js. */
KD.HOUSES.push(
{
  id: 'datenlager', slot: 11, name: 'Datenlager', sub: 'Daten und Lead-Enrichment', npc: 'ada', ic: 'kiste',
  look: {wall: 'stone', roof: 'roof-4', roofType: 'shed', w: 5.4, d: 3.8, kind: 'warehouse'},
  q0: {q: 'Eine Firma steht zweimal im CRM, einmal als „Nordlicht GmbH“ und einmal als „Nordlicht“. Was ist daran schlimm?', opts: ['Nichts, doppelt hält besser.', 'Zwei Leute schreiben derselben Firma, und keiner weiß vom anderen.', 'Das CRM stürzt ab.'], a: 1, why: 'Dubletten verteilen die Geschichte einer Firma auf zwei Einträge. Beim Kunden wirkt das planlos, und die Zahlen im Bericht stimmen nicht mehr.'},
  cards: [
    {k: 'Enrichment', v: 'Fehlende Angaben zu einer Firma aus anderen Quellen ergänzen. Das können Größe und Branche sein oder die eingesetzte Software.', ic: 'plus'},
    {k: 'Waterfall', v: 'Du fragst mehrere Quellen nacheinander ab. Findet die erste nichts, kommt die nächste dran. Bei einem Treffer ist Schluss, das spart Credits.', ic: 'tropfen'},
    {k: 'Datenqualität', v: 'Gute Daten sind vollständig und aktuell. Außerdem heißt dasselbe überall gleich. „DE“, „Deutschland“ und „Germany“ sind für einen Filter drei verschiedene Länder.', ic: 'tabelle'},
    {k: 'Apollo und Clay', v: 'Apollo hat einen Gratis-Plan mit begrenzten Credits. Damit suchst du im Kurs echte Firmen, die zum ICP passen. Clay kannst du 14 Tage testen, dort lässt sich ein Waterfall nachbauen.', ic: 'suche'},
    {k: 'Testdaten mit Kürzel', v: 'Ins gemeinsame HubSpot kommen nur erfundene Firmen. Dein Kürzel steht vorne im Namen, damit du deine Daten wiederfindest und niemand fremde löscht.', ic: 'etikett'}
  ],
  tasks: [
    {type: 'order', title: 'Einen Waterfall bauen', items: ['Festlegen, welche Angabe fehlt, zum Beispiel die Firmengröße.', 'Im eigenen CRM nachsehen, ob sie schon irgendwo steht.', 'Die günstigste passende Quelle abfragen.', 'Nur bei leerem Ergebnis die nächste Quelle fragen.', 'Den Treffer prüfen, mit Quelle und Datum.', 'Den Wert ins CRM schreiben.'], hint: 'Was nichts kostet, kommt zuerst. Geschrieben wird erst nach der Prüfung.', why: 'So zahlst du nur für Lücken, und im CRM landet nichts Ungeprüftes.'},
    {type: 'scenario', title: 'Zwei Quellen, zwei Antworten', steps: [
      {t: 'Quelle A sagt 180 Beschäftigte, Quelle B sagt 620. Der ICP endet bei 500.', opts: [{t: 'Den Mittelwert nehmen.', ok: false, fb: 'Der Mittelwert ist eine dritte Zahl, die niemand belegt.'}, {t: 'Die Zahl nehmen, die besser passt.', ok: false, fb: 'Damit biegst du dir den ICP zurecht.'}, {t: 'Auf der Website der Firma nachsehen und Datum mitschreiben.', ok: true, fb: 'Die Primärquelle entscheidet. Mit Datum weißt du später, wie alt die Angabe ist.'}]},
      {t: 'Beim Import nach HubSpot fehlt dein Kürzel in allen fünf Testfirmen.', opts: [{t: 'So lassen, ich erkenne sie schon.', ok: false, fb: 'Alle arbeiten im selben HubSpot. In zwei Tagen erkennt sie niemand mehr.'}, {t: 'Import abbrechen, Datei ergänzen und neu starten.', ok: true, fb: 'Vor dem Import dauert das eine Minute, danach musst du jeden Eintrag einzeln anfassen.'}]}
    ]}
  ],
  einr: {
    title: 'Zehn Test-Deals',
    checkTitle: 'Vor dem Import',
    checks: ['Alle Firmen und Personen sind erfunden.', 'Mein Kürzel steht in jedem Firmen- und Dealnamen.', 'Länder und Branchen sind einheitlich geschrieben.', 'Keine Firma kommt doppelt vor.', 'Fünf Firmen mit je zwei Deals ergeben zehn Deals.'],
    tplTitle: 'Importliste',
    tpl: 'Firmenname;Land;Beschäftigte;Branche;Kontakt;E-Mail;Dealname;Phase\n[XX] Nordlicht Test GmbH;Deutschland;240;Software;Mia Muster;[eigene Testadresse];[XX] Nordlicht Enterprise 1;Termin vereinbart\n[XX] Nordlicht Test GmbH;Deutschland;240;Software;Mia Muster;[eigene Testadresse];[XX] Nordlicht Enterprise 2;Angebot in Arbeit\n[XX] Seeblick Test AG;Schweiz;130;Logistik;Tom Test;[eigene Testadresse];[XX] Seeblick Enterprise 1;Termin vereinbart'
  }
},
{
  id: 'kontor', slot: 12, name: 'Kontor', sub: 'Automatisieren in HubSpot', npc: 'tobi', ic: 'ordner',
  look: {wall: 'wall-2', roof: 'roof-2', roofType: 'gable', emblem: 'columns', w: 5.2, kind: 'archive'},
  q0: {q: 'Ein Deal wird auf „Abschluss gewonnen“ gesetzt. Was sollte jetzt von selbst passieren?', opts: ['Der Deal wird gelöscht.', 'Das Onboarding startet.', 'Nichts, das merkt schon jemand.'], a: 1, why: 'Bei Revora fehlt ein strukturiertes Onboarding. Hier hängt der Start an einem klaren Auslöser und nicht mehr am Gedächtnis.'},
  cards: [
    {k: 'Kontakt, Firma, Deal', v: 'Der Kontakt ist ein Mensch, die Firma sein Arbeitgeber. Der Deal ist eine konkrete Verkaufschance. Nicht jeder Kontakt hat einen Deal.', ic: 'zwei'},
    {k: 'Pipeline', v: 'Die Stufen, durch die ein Deal läuft, vom ersten Termin bis zum Abschluss. Jede Stufe braucht eine klare Bedingung, sonst schiebt jeder anders.', ic: 'weg'},
    {k: 'Workflow in HubSpot', v: 'Ein Auslöser startet eine oder mehrere Aktionen. Du beginnst mit einer Vorlage und baust danach einen eigenen.', ic: 'weiche'},
    {k: 'KI in HubSpot', v: 'Breeze heißt die eingebaute KI. Über einen Konnektor kannst du HubSpot auch aus deinem KI-Chat abfragen. Was sie sehen darf, hängt an deinen Rechten im CRM.', ic: 'roboter'},
    {k: 'Erst filtern, dann einschalten', v: 'Ein neuer Workflow gilt sonst für alle im Kurs. Begrenz ihn auf dein Kürzel und teste mit einem einzigen Deal.', ic: 'lupe'}
  ],
  tasks: [
    {type: 'pairs', title: 'Auslöser und Aktion', intro: 'Welche Aktion gehört zu welchem Auslöser?', pairs: [['Abschluss gewonnen', 'Onboarding starten'], ['Firmenname fehlt', 'Aufgabe zum Ergänzen anlegen'], ['21 Tage ohne Aktivität', 'Nächste Aktion planen']]},
    {type: 'mark', title: 'Fehler im Datensatz', label: 'Fehler', intro: 'So sieht ein Export aus HubSpot aus. Jede Zeile ist ein Deal.', hint: 'Vergleich Phase, Datum und Firma.',
      items: [
        {t: 'XX Nordlicht Test GmbH, Angebot in Arbeit, 18.000 €, nächster Schritt am 14.3.', bad: false},
        {t: 'XX Seeblick Test AG, Abschluss gewonnen, 0 €, kein Abschlussdatum', bad: true, why: 'Ein gewonnener Deal ohne Betrag und Datum verfälscht jeden Bericht.'},
        {t: 'XX (ohne Firma), Termin vereinbart, 12.000 €, nächster Schritt am 11.3.', bad: true, why: 'Der Firmenname fehlt. Genau dafür legt der Workflow eine Aufgabe an.'},
        {t: 'XX Hafenkante Test BV, Termin vereinbart, 15.000 €, nächster Schritt am 12.3.', bad: false},
        {t: 'XX Nordlicht Test, Angebot in Arbeit, 18.000 €, nächster Schritt am 14.3.', bad: true, why: 'Eine Dublette zur ersten Zeile, nur mit anderem Firmennamen.'}
      ]},
    {type: 'sort', title: 'Was darf ein Workflow im CRM?', cats: ['Darf automatisch', 'Mensch entscheidet'], colors: ['g', 'r'], hint: 'Lässt es sich leicht zurücknehmen?',
      items: [
        {q: 'Eine Aufgabe für die zuständige Person anlegen', a: 0, why: 'Eine überflüssige Aufgabe ist schnell abgehakt.'},
        {q: 'Zwei Firmen zusammenführen', a: 1, why: 'Das lässt sich kaum rückgängig machen. Jemand muss prüfen, ob es wirklich dieselbe Firma ist.'},
        {q: 'Einen Deal auf „verloren“ setzen, weil 21 Tage nichts passiert ist', a: 1, why: 'Stille ist noch keine Absage. Der Workflow erinnert, der Mensch entscheidet.'},
        {q: 'Das Feld „Letzte Prüfung“ mit dem heutigen Datum füllen', a: 0, why: 'Ein Datum einzutragen ist harmlos und überall gleich.'}
      ]}
  ],
  einr: {
    title: 'Drei Workflows im Test',
    checkTitle: 'Vor dem Einschalten',
    checks: ['Der Workflow filtert auf mein Kürzel.', 'Ich habe aufgeschrieben, was passieren soll.', 'Der Test mit einem Deal hat geklappt.', 'Nach dem Test ist der Workflow wieder aus.'],
    tplTitle: 'Testprotokoll',
    tpl: 'Workflow: [XX] Onboarding bei Abschluss\nAuslöser: Phase wechselt auf „Abschluss gewonnen“\nErwartet: Aufgabe „Onboarding starten“ für [Person], fällig in 2 Tagen\nTestdeal: [Name mit Kürzel]\nTatsächlich passiert: [beobachten]\nAbweichung: [keine / welche]\nGeändert: [was]\nZweiter Test: [ok / nicht ok]\n\nWorkflow: [XX] Firmenname fehlt\nAuslöser: Feld Firmenname ist leer\nErwartet: Aufgabe „Firmenname ergänzen“\n\nWorkflow: [XX] 21 Tage still\nAuslöser: seit 21 Tagen keine Aktivität\nErwartet: Aufgabe „Nächste Aktion planen“'
  }
},
{
  id: 'post', slot: 13, name: 'Post', sub: 'Sequenzen, Personalisierung und Signale', npc: 'mira', ic: 'brief',
  look: {wall: 'wall-4', roof: 'roof-2', roofType: 'gable', emblem: 'letter', kind: 'post'},
  q0: {q: 'Welche Nachricht ist der beste Anlass, sich bei einer Firma zu melden?', opts: ['Sie hat ein schönes neues Logo.', 'Sie sucht gerade eine Leitung für Revenue Operations.', 'Es ist Montag.'], a: 1, why: 'Wer diese Stelle ausschreibt, will Ordnung in Pipeline und Forecast bringen. Das ist genau Revoras Thema.'},
  cards: [
    {k: 'Sequenz', v: 'Eine geplante Folge von Kontakten über mehrere Tage. Im Kurs baust du in Lemlist fünf Schritte. Antwortet jemand, endet die Sequenz.', ic: 'liste'},
    {k: 'Personalisierung', v: 'Ein Vorname in der Anrede ist noch keine. Personalisiert ist eine Mail, wenn der erste Satz nur für diese eine Firma stimmt.', ic: 'feder'},
    {k: 'Signal', v: 'Ein beobachtbares Ereignis, das auf Bedarf hindeutet. Starke Signale haben direkt mit deinem Angebot zu tun, zum Beispiel eine passende Stellenanzeige.', ic: 'glocke'},
    {k: 'Speed to Lead', v: 'Die Zeit zwischen Anfrage und erster Antwort. Wer selbst anfragt, denkt jetzt über das Thema nach. In drei Tagen vielleicht nicht mehr.', ic: 'uhr'},
    {k: 'Testen ohne Versand', v: 'Alle Testmails gehen an deine eigene Adresse. Echte Empfänger:innen bekommen im Kurs keine einzige Nachricht.', ic: 'schloss'}
  ],
  tasks: [
    {type: 'sort', title: 'Signale sortieren', cats: ['Stark', 'Schwach', 'Kein Anlass'], colors: ['g', 'y', 'r'], hint: 'Hat das Ereignis mit Pipeline, Forecast oder Vertrieb zu tun?',
      items: [
        {q: 'Firma schreibt drei Stellen im Vertrieb aus', a: 0, why: 'Ein wachsendes Team braucht mehr Überblick über die Pipeline.'},
        {q: 'Jemand aus der Firma hat das Preisformular auf der Website ausgefüllt', a: 0, why: 'Ein deutlicheres Interesse gibt es kaum. Hier zählt eine schnelle Antwort.'},
        {q: 'Firma eröffnet ein Büro in Amsterdam', a: 1, why: 'Wachstum kann passen. Ohne Bezug zum Vertrieb brauchst du noch einen zweiten Hinweis.'},
        {q: 'Firma feiert ihr Sommerfest', a: 2, why: 'Nett, sagt aber nichts über Bedarf.'},
        {q: 'Neue Vertriebsleitung seit zwei Wochen im Amt', a: 0, why: 'Neue Leitungen schauen sich Abläufe und Werkzeuge oft neu an.'}
      ]},
    {type: 'mark', title: 'Floskel oder Bezug?', label: 'Floskel', intro: 'Welche Sätze könnten in jeder Mail stehen?', hint: 'Tausch den Firmennamen in Gedanken aus. Stimmt der Satz dann immer noch?',
      items: [
        {t: 'Ich hoffe, diese Nachricht erreicht Sie wohlauf.', bad: true, why: 'Der Satz passt überall und bringt niemanden weiter.'},
        {t: 'Auf Ihrer Karriereseite suchen Sie seit letzter Woche eine Leitung für Revenue Operations.', bad: false, why: 'Konkret und nachprüfbar.'},
        {t: 'Wir helfen Unternehmen wie Ihrem, ihr volles Potenzial zu entfalten.', bad: true, why: 'Was genau passiert dann? Der Satz verrät es nicht.'},
        {t: 'Zu den Aufgaben gehört laut Anzeige ein Forecast über drei Länder.', bad: false, why: 'Hier hat jemand die Anzeige wirklich gelesen.'},
        {t: 'Gerne zeige ich Ihnen unsere ganzheitliche Lösung.', bad: true, why: '„Ganzheitlich“ ist ein Füllwort. Sag lieber, was du zeigen willst.'}
      ]},
    {type: 'order', title: 'Fünf Schritte in Lemlist', items: ['Tag 1: Mail mit Bezug zum Signal und einer Frage.', 'Tag 3: Kurze zweite Mail mit einem konkreten Beispiel.', 'Tag 6: Anruf mit Verweis auf die Mails.', 'Tag 9: Mail mit der Antwort auf einen typischen Einwand.', 'Tag 14: Freundliche letzte Mail, die die Tür offen lässt.'], hint: 'Der Anruf bezieht sich auf etwas, das schon angekommen ist.', why: 'Jeder Schritt bringt etwas Neues. Wer fünfmal dasselbe schreibt, landet im Papierkorb.'}
  ],
  einr: {
    title: 'Deine Sequenz',
    checkTitle: 'Vor dem Test',
    checks: ['Jede Mail nennt einen Anlass, den man nachprüfen kann.', 'Keine Mail ist länger als 120 Wörter.', 'Das Stilprofil war eingeschaltet, und ich habe selbst überarbeitet.', 'Als Empfänger steht nur meine eigene Testadresse.', 'Bei einer Antwort stoppt die Sequenz.'],
    tplTitle: 'Prompt für die erste Mail',
    tpl: 'Schreib die erste Mail einer Sequenz für die Revora GmbH.\n\nSignal: [was ist passiert, Link, Datum]\nBuyer Persona: [Funktion, größtes Problem]\nBezug zum Angebot: [warum das Signal zu Revora passt]\nStil: siehe Datei Stilprofil\n\nVorgaben\n- Der erste Satz nennt das Signal.\n- Höchstens 100 Wörter, per Sie.\n- Eine einzige Frage am Ende.\n- Keine Superlative, keine Behauptung ohne Beleg.\n\nSchreib drei Fassungen und sag bei jeder in einem Satz, worin sie sich unterscheidet.'
  }
},
{
  id: 'leuchtturm', slot: 14, name: 'Leuchtturm', sub: 'Calls und Angebote', npc: 'kito', ic: 'leuchtturm',
  look: {wall: 'paper-svg', roof: 'roof-2', roofType: 'flat', w: 3.2, d: 3, h: 1.7, kind: 'lighthouse'},
  q0: {q: 'Du hast in zehn Minuten einen Call und nur Zeit für eine Sache. Welche?', opts: ['Die ganze Website der Firma lesen.', 'Eine kurze Zusammenfassung aus dem CRM ansehen und zwei Fragen notieren.', 'Den Preis auswendig lernen.'], a: 1, why: 'Du musst wissen, was schon besprochen wurde. Zwei gute Fragen tragen das Gespräch weiter als ein Vortrag.'},
  cards: [
    {k: 'Pre-Call-Brief', v: 'Eine halbe Seite vor dem Gespräch. Wer sitzt dir gegenüber, was ist bisher passiert, und was willst du herausfinden?', ic: 'zettel'},
    {k: 'Brief aus dem CRM', v: 'Ist HubSpot über MCP oder einen Konnektor mit deinem KI-Chat verbunden, schreibt die KI den Brief aus Notizen und Deals. Was nicht im CRM steht, kann sie nicht wissen.', ic: 'werkzeug'},
    {k: 'Notiz nach dem Call', v: 'Halte fest, was die andere Person gesagt hat, und trenn davon deine eigene Vermutung. Der nächste Schritt bekommt ein Datum.', ic: 'feder'},
    {k: 'Gespräche aufzeichnen', v: 'Tools wie Gong brauchen die Zustimmung aller Beteiligten. Frag am Anfang des Gesprächs und notier die Antwort.', ic: 'welle'},
    {k: 'Angebot mit Freigabe', v: 'Die KI darf den Entwurf schreiben. Preis und Rabatt gibt ein Mensch frei, erst dann geht das Angebot raus.', ic: 'vertrag'}
  ],
  tasks: [
    {type: 'scenario', title: 'Angebot freigeben oder stoppen?', steps: [
      {t: 'Eine Anfrage lautet nur „Was kostet euer Enterprise-Paket?“. Die KI hat schon ein Angebot über 18.000 Euro entworfen.', opts: [{t: 'Freigeben, schnell ist gut.', ok: false, fb: 'Woher kommen die 18.000 Euro? Du weißt weder Teamgröße noch Bedarf.'}, {t: 'Stoppen und zuerst nachfragen.', ok: true, fb: 'Mit zwei Rückfragen bekommst du die Angaben, die ein Angebot braucht.'}]},
      {t: 'Die Vertriebsleitung entscheidet allein. 20.000 Euro sind freigegeben, und bis Quartalsende sollen verlässliche Prognosen stehen.', opts: [{t: 'Entwurf schreiben lassen und zur Prüfung weitergeben.', ok: true, fb: 'Budget, Entscheidung, Bedarf und Zeitplan sind klar. Ein Mensch prüft jetzt Preis und Inhalt.'}, {t: 'Das Angebot automatisch verschicken.', ok: false, fb: 'Auch bei klaren Angaben prüft jemand, bevor Revora sich bindet.'}, {t: 'Noch einmal alle Fragen stellen.', ok: false, fb: 'Die Antworten liegen schon vor. Wer sie erneut abfragt, wirkt unvorbereitet.'}]},
      {t: 'Im Entwurf steht ein Referenzkunde, den du nicht kennst.', opts: [{t: 'Drinlassen, die KI wird ihn irgendwo gefunden haben.', ok: false, fb: 'Erfundene Referenzen sind ein typischer Fehler, und im Angebot sind sie besonders peinlich.'}, {t: 'Streichen, bis ihn jemand im Team bestätigt.', ok: true, fb: 'Im Angebot steht nur, was Revora belegen kann.'}]}
    ]},
    {type: 'sort', title: 'Gesagt oder vermutet?', intro: 'Aus deiner Notiz nach dem Call. Was gehört wohin?', cats: ['Gesagt', 'Vermutet'], hint: 'Könntest du den Satz der anderen Person als Zitat zuschreiben?',
      items: [
        {q: '„Unser Forecast lag im letzten Quartal um ein Drittel daneben.“', a: 0, why: 'Eine Aussage, die du wörtlich notiert hast.'},
        {q: 'Wahrscheinlich hat die Geschäftsführung Druck gemacht.', a: 1, why: 'Das ist deine Deutung. Mach daraus eine Frage für das nächste Gespräch.'},
        {q: '„Vor April können wir nichts Neues einführen.“', a: 0, why: 'Ein klarer Hinweis auf den Zeitplan.'},
        {q: 'Das Budget dürfte reichen.', a: 1, why: 'Niemand hat eine Zahl genannt. Im CRM bleibt das Feld offen.'}
      ]}
  ],
  einr: {
    title: 'Vor und nach dem Call',
    checkTitle: 'Angebotsentwurf prüfen',
    checks: ['Budget, Entscheidung, Bedarf und Zeitplan sind belegt.', 'Der Preis kommt von Revora und nicht von der KI.', 'Referenzen und Zahlen sind bestätigt.', 'Eine zweite Person hat gegengelesen.', 'Die Gesprächsnotiz steht im CRM.'],
    tplTitle: 'Prompt für den Pre-Call-Brief',
    tpl: 'Lies in HubSpot den Kontakt [XX Name] mit Firma, Deals und Notizen. Schreib mir einen Pre-Call-Brief mit höchstens einer halben Seite.\n\nInhalt\n- Wer ist die Person und welche Rolle hat sie beim Kauf?\n- Was wurde bisher besprochen, mit Datum?\n- Was ist zu Budget, Entscheidung, Bedarf und Zeitplan bekannt?\n- Was ist noch offen?\n- Zwei Fragen für das Gespräch\n\nRegeln\n- Verwende nur, was in HubSpot steht. Nenn die Notiz, aus der es kommt.\n- Schreib „nicht bekannt“, wenn etwas fehlt.\n- Ändere nichts in HubSpot.'
  }
},
{
  id: 'lokschuppen', slot: 15, name: 'Lokschuppen', sub: 'Automatisieren mit Make', npc: 'tobi', ic: 'zug',
  look: {wall: 'wall-1', roof: 'roof-5', roofType: 'barrel', emblem: 'gear', kind: 'remise', w: 5, d: 3.8, h: 2.7},
  q0: {q: 'Revora tippt Anfragen aus dem Webformular von Hand ins CRM. Was machst du, bevor du Make öffnest?', opts: ['Den Ablauf aufzeichnen.', 'Alle Module ausprobieren.', 'Ein größeres Abo kaufen.'], a: 0, why: 'Wer den Ablauf nicht kennt, automatisiert das Durcheinander mit. Auf dem Papier siehst du auch, wo ein Mensch prüfen muss.'},
  cards: [
    {k: 'Automation Map', v: 'Eine Skizze des Ablaufs mit allen Schritten. Kontrollpunkte markierst du farbig. Danach baust du das Szenario genau so nach.', ic: 'karte'},
    {k: 'Szenario, Auslöser, Modul', v: 'Ein Szenario ist der ganze Ablauf in Make. Der Auslöser startet ihn, jedes Modul erledigt einen Schritt. Daten ziehst du per Klick von einem Modul ins nächste.', ic: 'zug'},
    {k: 'Filter und Router', v: 'Ein Filter lässt nur durch, was eine Bedingung erfüllt. Ein Router ist die Weiche und schickt Daten auf verschiedene Wege.', ic: 'weiche'},
    {k: 'Tally und Webhook', v: 'Dein kostenloses Tally-Formular ist die Lead-Quelle. Schickt es jemand ab, meldet ein Webhook das sofort an Make. Der Webhook ist wie eine Türklingel, niemand muss ständig nachsehen.', ic: 'glocke'},
    {k: 'Make mit HubSpot verbinden', v: 'Du fügst ein HubSpot-CRM-Modul ein und meldest dich mit deinem HubSpot-Zugang an. Make bekommt damit bestimmte Rechte. Dein Passwort bekommt es nie zu sehen.', ic: 'schloss'},
    {k: 'Dublettenprüfung', v: 'Make sucht zuerst in HubSpot nach der Mailadresse. Gibt es den Kontakt schon, wird er aktualisiert. Ein Deal entsteht heute noch nicht.', ic: 'zwei'}
  ],
  tasks: [
    {type: 'order', title: 'Den Lead-Eingang bauen', items: ['Jemand schickt das Tally-Formular ab.', 'Der Webhook startet das Szenario in Make.', 'Make sucht die Mailadresse in HubSpot.', 'Der Router trennt neue und bekannte Kontakte.', 'HubSpot legt den Kontakt an oder aktualisiert ihn.', 'Das Testpostfach bekommt eine Nachricht.'], hint: 'Gesucht wird, bevor etwas angelegt wird.', why: 'Die Suche vor dem Anlegen verhindert Dubletten. Die Nachricht am Ende zeigt dir, welcher Weg genommen wurde.'},
    {type: 'scenario', title: 'Welcher Weg im Router?', steps: [
      {t: 'Eine Anfrage kommt von einer Adresse, die schon in HubSpot steht.', opts: [{t: 'Einen zweiten Kontakt anlegen.', ok: false, fb: 'Dann liegt die Geschichte dieser Person auf zwei Einträgen.'}, {t: 'Den vorhandenen Kontakt prüfen und aktualisieren, dazu eine Warnmail ans Testpostfach.', ok: true, fb: 'Es bleibt bei einem Kontakt, und du bekommst den Fall mit.'}, {t: 'Die Anfrage verwerfen.', ok: false, fb: 'Die Person hat sich gerade wieder gemeldet. Das willst du wissen.'}]},
      {t: 'Das Feld für die Mailadresse ist leer, weil es im Formular kein Pflichtfeld ist.', opts: [{t: 'Im Formular ein Pflichtfeld daraus machen und in Make einen Filter setzen.', ok: true, fb: 'Der Fehler wird dort behoben, wo er entsteht. Der Filter fängt ab, was trotzdem durchrutscht.'}, {t: 'Eine Adresse erfinden, damit das Szenario durchläuft.', ok: false, fb: 'Dann stehen falsche Daten im CRM.'}]},
      {t: 'Das Szenario läuft. Ein Kollege möchte gleich noch einen Deal mit anlegen lassen.', opts: [{t: 'Einbauen, ein Modul mehr schadet nicht.', ok: false, fb: 'Dann hätte jede Anfrage einen Deal, auch wenn nichts dahintersteckt.'}, {t: 'Warten, bis die Qualifizierung nach BANT dazukommt.', ok: true, fb: 'Das folgt an Tag 16. Bis dahin bleibt es beim Kontakt.'}]}
    ]}
  ],
  einr: {
    title: 'Drei Testanfragen',
    checkTitle: 'Szenario prüfen',
    checks: ['Neue Adresse legt genau einen Kontakt an.', 'Bekannte Adresse legt keinen zweiten an.', 'Die Warnmail kommt im Testpostfach an.', 'Kein Deal ist entstanden.', 'Nach dem Test ist das Szenario wieder aus.'],
    tplTitle: 'Automation Map',
    tpl: 'Ablauf: Lead-Eingang [XX]\nAuslöser: Tally-Formular abgeschickt\n\nSchritt | Werkzeug | Was passiert | Kontrolle\n1 | Tally | Anfrage kommt an | Pflichtfelder gesetzt\n2 | Make Webhook | Szenario startet | Testlauf angesehen\n3 | HubSpot suchen | Mailadresse schon da? | [Person] prüft Treffer\n4a | HubSpot anlegen | neuer Kontakt mit Kürzel | genau einer\n4b | HubSpot aktualisieren | vorhandener Kontakt | Warnmail\n5 | E-Mail | Nachricht ans Testpostfach | angekommen\n\nWenn etwas schiefgeht: Szenario ausschalten, [Person] informieren'
  }
}
);
