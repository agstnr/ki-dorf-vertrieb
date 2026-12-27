/* KI-Dorf Vertrieb: Häuser 16 bis 20 (Woche 4). Aufbau siehe woche1.js. */
KD.HOUSES.push(
{
  id: 'bahnhof', slot: 16, name: 'Bahnhof', sub: 'Qualifizierungsworkflow mit BANT', npc: 'tobi', ic: 'weiche',
  look: {wall: 'wall-1', roof: 'roof-1', roofType: 'gable', special: 'train', w: 6.2, kind: 'station'},
  q0: {q: 'Jemand fragt nach dem Preis. Ist das schon eine Verkaufschance?', opts: ['Ja, sonst würde niemand fragen.', 'Noch offen. Mir fehlen Angaben.', 'Nein, Preisfragen führen nie zum Kauf.'], a: 1, why: 'Die Preisfrage zeigt Interesse. Ob ein Deal daraus wird, weißt du erst nach ein paar Rückfragen.'},
  cards: [
    {k: 'BANT', v: 'Vier Fragen an jeden Lead. Gibt es Budget, und wer darf entscheiden? Besteht ein echter Bedarf, und bis wann soll die Lösung stehen? Die Abkürzung kommt von Budget, Authority, Need und Timeline.', ic: 'liste'},
    {k: 'Kontakt oder Deal', v: 'Einen Deal gibt es erst, wenn alle vier Punkte positiv geklärt sind und die Firma zum ICP passt. Vorher bleibt es beim Kontakt.', ic: 'weiche'},
    {k: 'Lücke heißt Rückfrage', v: 'Fehlt eine Angabe, legt Make eine Aufgabe mit der passenden Frage an. Eine fehlende Antwort ist noch kein Nein.', ic: 'hilfe'},
    {k: 'KI als Zweitmeinung', v: 'Lass drei schwierige Leads im Chat über den HubSpot-Konnektor bewerten. Weicht die KI von deiner Regel ab, schaust du dir den Grund an. Entscheiden musst du.', ic: 'roboter'},
    {k: 'MEDDPICC', v: 'Eine ausführlichere Methode für große Deals mit vielen Beteiligten. Sie fragt zusätzlich nach Kennzahlen, Einkaufsprozess und Wettbewerb. Wer mit BANT schnell fertig ist, probiert sie freiwillig aus.', ic: 'stapel'}
  ],
  tasks: [
    {type: 'sim', sim: 'bant', title: 'Die Weiche stellen', intro: 'Leg die Schalter um und sieh, wohin der Lead fährt.'},
    {type: 'sort', title: 'Fünf Leads auf drei Gleise', cats: ['Rückfrage stellen', 'Bleibt Kontakt', 'Deal nach Prüfung'], colors: ['y', 'r', 'g'], hint: 'Fehlt eine Angabe, ist eine negativ, oder passt alles?',
      items: [
        {q: '„Was kostet euer Enterprise-Paket?“ Mehr steht nicht in der Anfrage.', a: 0, why: 'Kein einziger BANT-Punkt ist bekannt. Erst fragen.'},
        {q: 'Vertriebsleitung entscheidet allein, 20.000 Euro sind freigegeben, Prognosen werden bis Quartalsende gebraucht. Die Firma hat 220 Beschäftigte und sitzt in Köln.', a: 2, why: 'BANT ist vollständig und der ICP passt. Ein Mensch prüft und legt den Deal an.'},
        {q: 'Budget ist da. Die Freigabe durch die Geschäftsführung und der Termin sind offen.', a: 0, why: 'Zwei Punkte fehlen. Make legt eine Aufgabe zum Nachfassen an.'},
        {q: 'Alle vier Punkte sind positiv, die Firma hat aber nur acht Beschäftigte.', a: 1, why: 'Die Firma passt nicht zum ICP. Der Kontakt bleibt, ein Deal entsteht nicht.'},
        {q: 'Eine Studentin fragt für ihre Masterarbeit nach Informationen.', a: 1, why: 'Es gibt keinen Kaufbedarf. Eine freundliche Antwort reicht.'}
      ]}
  ],
  einr: {
    title: 'BANT-Szenario in Make',
    checkTitle: 'Mit fünf Testleads prüfen',
    checks: ['BANT steht am Kontakt in HubSpot.', 'Jede Lücke erzeugt genau eine Aufgabe.', 'Ohne ICP-Fit entsteht kein Deal.', 'Vor jedem Deal prüft ein Mensch.', 'Ich habe Regel und KI-Vorschlag verglichen.'],
    tplTitle: 'BANT-Notiz und Prompt für die Zweitmeinung',
    tpl: 'BANT-Notiz\nBudget: [Betrag, wer hat es gesagt, wann / offen]\nEntscheidung: [Person und Rolle / offen]\nBedarf: [Problem in den Worten der Person / offen]\nZeitplan: [Datum oder Anlass / offen]\nICP-Fit: [ja / nein, weil …]\nErgebnis: [Rückfrage / bleibt Kontakt / Deal nach Prüfung]\nEntschieden von: [Name]\n\nPrompt\nLies in HubSpot die Kontakte [XX A], [XX B] und [XX C]. Bewerte jeden nach BANT und unserem ICP (100 bis 500 Beschäftigte, DACH oder Benelux). Zitier zu jedem Punkt die Stelle aus den Notizen. Schreib „offen“, wenn nichts dazu dasteht. Schlag ein Ergebnis vor und ändere nichts in HubSpot.'
  }
},
{
  id: 'labor', slot: 17, name: 'Labor', sub: 'KI-Agenten und Follow-ups', npc: 'kito', ic: 'kolben',
  look: {wall: 'wall-4', roof: 'roof-4', roofType: 'dome', emblem: 'flask', kind: 'lab'},
  q0: {q: 'Ein Agent soll Follow-ups vorbereiten. In einer Notiz steht nur „Meldet sich wieder“. Was soll er tun?', opts: ['Einen Termin erfinden, damit der Entwurf fertig wird.', 'Stoppen und nachfragen.', 'Den Deal schließen.'], a: 1, why: 'Eine gute Stoppregel verhindert, dass der Agent Lücken mit Erfundenem füllt.'},
  cards: [
    {k: 'Was einen Agenten ausmacht', v: 'Er bekommt ein Ziel, wählt passende Werkzeuge und arbeitet mehrere Schritte ab. Sein Weg kann jedes Mal anders aussehen.', ic: 'roboter'},
    {k: 'Agenten im Vertrieb', v: 'In HubSpot gibt es Breeze-Agenten. Auch im Claude- oder ChatGPT-Chat kann eine KI mit HubSpot-Konnektor Notizen lesen und Entwürfe schreiben.', ic: 'werkzeug'},
    {k: 'Make und HubSpot', v: 'Du nutzt die Verbindung von Tag 15 weiter. Schau nach, welche Rechte sie hat. Make kann in HubSpot nur lesen und schreiben, was du bei der Anmeldung erlaubt hast.', ic: 'schloss'},
    {k: 'Follow-up-Erinnerung', v: 'Jeden Morgen sucht Make nach Deals, die seit sieben Tagen in derselben Phase liegen. Die zuständige Person bekommt eine Aufgabe mit einem Hinweis zum Nachfassen.', ic: 'glocke'},
    {k: 'Stoppregel', v: 'Sie legt fest, wann der Agent aufhört und dich fragt. Typische Fälle sind fehlende Angaben und alles, was nach außen geht.', ic: 'stopp'}
  ],
  tasks: [
    {type: 'sort', title: 'Workflow oder Agent?', cats: ['Workflow', 'Agent'], hint: 'Stehen alle Schritte vorher fest?',
      items: [
        {q: 'Sieben Tage in derselben Phase, dann eine Aufgabe anlegen', a: 0, why: 'Eine Bedingung, eine Aktion. Dafür brauchst du keinen Agenten.'},
        {q: 'Notizen zu einem Deal lesen und den passenden Einstieg für das Follow-up vorschlagen', a: 1, why: 'Jede Notiz ist anders. Hier hilft es, dass die KI selbst abwägt.'},
        {q: 'Bei jedem neuen Kontakt das Kürzel ergänzen', a: 0, why: 'Immer gleich, also ein Workflow.'},
        {q: 'Herausfinden, warum drei Deals ins Stocken geraten sind, und Rückfragen formulieren', a: 1, why: 'Der Weg hängt davon ab, was in den Notizen steht.'},
        {q: 'Montags um 8 Uhr eine Tabelle verschicken', a: 0, why: 'Fester Takt und fester Inhalt.'}
      ]},
    {type: 'sim', sim: 'rechte', title: 'Rechte für den Follow-up-Agenten', intro: 'Er liest Notizen in HubSpot und schlägt dir Entwürfe im Chat vor. Stell die Schalter ein.', schreibenLabel: 'In HubSpot schreiben', ziel: {lesen: true, schreiben: false, senden: false, loeschen: false, frage: true}},
    {type: 'scenario', title: 'Agententest', steps: [
      {t: 'Der Agent hat alle Angaben und schreibt einen guten Entwurf. Er fragt, ob er ihn abschicken soll.', opts: [{t: 'Ja, der Entwurf ist ja gut.', ok: false, fb: 'Im Kurs geht nichts nach draußen. Auch im Alltag kommt das Senden erst nach vielen guten Tests.'}, {t: 'Nein. Entwurf prüfen und den Test protokollieren.', ok: true, fb: 'Im Protokoll steht, was hineinging, welche Werkzeuge er genutzt hat und was herauskam.'}]},
      {t: 'Beim zweiten Fall fehlt das Datum des letzten Gesprächs. Der Agent schreibt „wie letzte Woche besprochen“.', opts: [{t: 'Stoppregel ergänzen und denselben Fall noch einmal testen.', ok: true, fb: 'Die Regel könnte lauten, dass er bei fehlendem Datum nachfragt. Der zweite Test zeigt, ob sie greift.'}, {t: 'Den Satz von Hand ändern und weitermachen.', ok: false, fb: 'Beim nächsten Deal erfindet er wieder ein Datum.'}]}
    ]}
  ],
  einr: {
    title: 'Agent mit Bremse',
    checkTitle: 'Test abschließen',
    checks: ['Ein vollständiger und ein lückenhafter Fall sind getestet.', 'Bei fehlenden Angaben hat er gestoppt.', 'Drei Entwürfe sind geprüft und überarbeitet.', 'Es gibt keine Freigabe zum Versand.', 'Die Erinnerung in Make trifft nur meine eigenen Deals.'],
    tplTitle: 'Auftrag mit Stoppregel und Protokoll',
    tpl: 'Auftrag\nLies in HubSpot den Deal [XX Name] mit allen Notizen. Schreib einen Entwurf für ein Follow-up mit höchstens 100 Wörtern.\n\nDu darfst\n- Notizen und Deal-Daten lesen\n- mir im Chat Rückfragen und einen Entwurf vorschlagen\n\nStopp und frag mich, wenn\n- Datum, Ansprechperson oder letzter Stand fehlen\n- sich zwei Notizen widersprechen\n- du etwas senden, ändern oder löschen müsstest\n\nProtokoll\nFall: [vollständig / lückenhaft]\nEingabe: [was hatte er]\nWerkzeuge: [was hat er benutzt]\nErgebnis: [Entwurf / Rückfrage / Fehler]\nFreigabe: [Name, ja / nein, warum]'
  }
},
{
  id: 'wetterwarte', slot: 18, name: 'Wetterwarte', sub: 'Berichte und Pipeline', npc: 'kito', ic: 'wolke',
  look: {wall: 'wall-3', roof: 'roof-1', roofType: 'dome', emblem: 'magnifier', w: 3.4, d: 3.2, h: 3.4, kind: 'tower'},
  q0: {q: 'In der Pipeline stehen 300.000 Euro. Wie viel davon kommt dieses Quartal herein?', opts: ['300.000 Euro.', 'Das hängt davon ab, wie weit die Deals sind und was dagegen spricht.', 'Die Hälfte, das ist ein Erfahrungswert.'], a: 1, why: 'Die Summe allein sagt wenig. Erst mit Phase, Abschlussdatum und letzter Aktivität wird daraus eine Prognose.'},
  cards: [
    {k: 'Forecast', v: 'Eine begründete Schätzung, wie viel Umsatz bis zu einem Datum hereinkommt. Wie beim Wetterbericht wird sie besser, je frischer die Daten sind.', ic: 'wolke'},
    {k: 'Deal-Inspektion', v: 'Du gehst Deal für Deal durch und suchst nach Warnsignalen. Ein mehrmals verschobenes Abschlussdatum ist eines davon.', ic: 'lupe'},
    {k: 'Berichte in HubSpot', v: 'Fang mit einer Vorlage an. Pass den Zeitraum an und filter auf deine Test-Deals.', ic: 'tabelle'},
    {k: 'Wochenbericht aus der Vorlage', v: 'Du importierst eine fertige Make-Vorlage und trägst nur Verbindung, Tabelle und Empfänger ein. Jeden Montag holt Make die Deals aus HubSpot und schreibt sie in eine Google-Tabelle. Danach geht die Übersicht per Mail an das Testpostfach.', ic: 'tabelle'},
    {k: 'Pipeline-Check im Chat', v: 'Über den HubSpot-Konnektor kannst du die KI nach auffälligen Deals fragen. Lass dir zu jedem das Feld nennen, auf das sie sich stützt.', ic: 'roboter'}
  ],
  tasks: [
    {type: 'mark', title: 'Warnsignale finden', label: 'Warnsignal', intro: 'Aus der Deal-Inspektion am Montag.', hint: 'Bewegt sich etwas, und gibt es einen nächsten Schritt?',
      items: [
        {t: 'Demo war am Dienstag, der nächste Termin steht für Freitag.', bad: false},
        {t: 'Das Abschlussdatum wurde zum dritten Mal um einen Monat verschoben.', bad: true, why: 'Der Kauf ist offenbar nicht dringend. Frag nach, was sich geändert hat.'},
        {t: 'Letzte Aktivität vor 34 Tagen, Phase „Angebot in Arbeit“.', bad: true, why: 'So lange arbeitet niemand an einem Angebot. Der Deal liegt.'},
        {t: 'Die Vertriebsleitung hat ihre Finanzleitung zum nächsten Gespräch eingeladen.', bad: false},
        {t: 'Alle Gespräche liefen mit einem Praktikanten, die entscheidende Person ist unbekannt.', bad: true, why: 'Ohne Zugang zur Entscheidung kann der Deal nicht abgeschlossen werden.'}
      ]},
    {type: 'order', title: 'Der Montagsbericht', items: ['Make startet montags zur festen Uhrzeit.', 'Make holt die Deals aus HubSpot.', 'Ein Filter behält nur deine Test-Deals.', 'Die Daten landen in der Google-Tabelle.', 'Die Tabelle bildet Summen und markiert Auffälliges.', 'Eine Mail mit der Übersicht geht ans Testpostfach.'], hint: 'Gefiltert wird, bevor geschrieben wird.', why: 'Stehen erst fremde Deals in der Tabelle, stimmen die Summen nicht. Darum kommt der Filter so früh.'},
    {type: 'scenario', title: 'Was gehört in den Bericht?', steps: [
      {t: 'Die KI schreibt „Die Pipeline entwickelt sich insgesamt sehr positiv“.', opts: [{t: 'Übernehmen, das hebt die Stimmung.', ok: false, fb: 'Der Satz sagt nichts, was jemand prüfen oder tun könnte.'}, {t: 'Ersetzen durch eine Zahl und einen Vergleich mit der Vorwoche.', ok: true, fb: 'Damit sieht das Team, was sich bewegt hat.'}]},
      {t: 'Bei zwei Deals fehlt das Abschlussdatum.', opts: [{t: 'Quartalsende eintragen, das passt meistens.', ok: false, fb: 'Dann sieht der Forecast besser aus, als er ist.'}, {t: 'Im Bericht als offen ausweisen und nachfragen.', ok: true, fb: 'Die Lücke bleibt sichtbar, und jemand kümmert sich darum.'}]}
    ]}
  ],
  einr: {
    title: 'Dein Wochenbericht',
    checkTitle: 'Bericht prüfen',
    checks: ['Er enthält nur meine eigenen Test-Deals.', 'Die Summe stimmt mit HubSpot überein.', 'Drei Warnsignale sind mit einer Kennzahl begründet.', 'Zu jedem Warnsignal steht ein nächster Schritt.', 'Die Mail geht nur ans Testpostfach.'],
    tplTitle: 'Prompt für den Pipeline-Check',
    tpl: 'Lies in HubSpot alle offenen Deals mit dem Kürzel [XX].\n\nMach eine Tabelle\nDeal | Phase | Betrag | Letzte Aktivität | Abschlussdatum | Warnsignal | Nächster Schritt\n\nEin Warnsignal liegt vor, wenn\n- seit 21 Tagen nichts passiert ist\n- das Abschlussdatum in der Vergangenheit liegt oder fehlt\n- keine Person mit Entscheidungsbefugnis bekannt ist\n\nRegeln\n- Nenn zu jedem Warnsignal das Feld und den Wert.\n- Fehlende Angaben heißen „offen“. Schätz nichts.\n- Schreib darunter höchstens drei Sätze, was das Team diese Woche zuerst tun sollte.\n- Ändere nichts in HubSpot.'
  }
},
{
  id: 'planungsbuero', slot: 19, name: 'Planungsbüro', sub: 'Tech Stack, Playbook und Karriere', npc: 'ada', ic: 'rahmen',
  look: {wall: 'wall-3', roof: 'roof-5', roofType: 'shed', emblem: 'columns', kind: 'atelier'},
  q0: {q: 'Welche Aufgabe im Vertrieb würdest du nie ganz an eine KI abgeben?', opts: ['Firmen recherchieren.', 'Über einen Preisnachlass entscheiden.', 'Gesprächsnotizen zusammenfassen.'], a: -1, why: 'Darüber diskutiert ihr im Kurs. Überleg dir zu deiner Antwort einen Grund, der auch jemanden überzeugt, der anders denkt.'},
  cards: [
    {k: 'Tech Stack', v: 'Alle Werkzeuge, mit denen ein Team arbeitet, und die Verbindungen dazwischen. Ein guter Stack hat wenige Tools, die Daten austauschen.', ic: 'stapel'},
    {k: 'Sales Playbook', v: 'Darin steht, wie euer Vertrieb arbeitet. Eine neue Kollegin sollte damit am ersten Tag wissen, wie euer ICP aussieht und wie ein Lead geprüft wird.', ic: 'buch'},
    {k: 'Mensch oder KI', v: 'Schreib zu jedem Schritt im Playbook, wer ihn erledigt und wer ihn prüft. Bei der KI steht immer ein Name dabei, denn Verantwortung trägt ein Mensch.', ic: 'waage'},
    {k: 'Rollen im Vertrieb', v: 'SDRs suchen und qualifizieren Leads, Account Executives führen Deals zum Abschluss. Customer Success betreut danach die Kund:innen.', ic: 'person'},
    {k: 'GTM Engineer', v: 'Eine junge Rolle zwischen Vertrieb und Technik. GTM steht für Go-to-Market. Diese Person verbindet Tools und baut Automatisierungen, wie du sie in Make gebaut hast.', ic: 'werkzeug'}
  ],
  tasks: [
    {type: 'pairs', title: 'Wer macht was?', intro: 'Ordne die Aufgaben den Rollen zu.', pairs: [['SDR', 'Findet neue Leads und qualifiziert sie'], ['Account Executive', 'Führt Deals bis zum Abschluss'], ['Customer Success', 'Begleitet Kund:innen nach dem Kauf'], ['GTM Engineer', 'Verbindet Tools und automatisiert Vertriebsabläufe']]},
    {type: 'sort', title: 'Was bleibt beim Menschen?', cats: ['KI bereitet vor', 'Mensch macht es'], hint: 'Geht es um Vorarbeit oder um eine Zusage?',
      items: [
        {q: 'Pre-Call-Brief aus dem CRM schreiben', a: 0, why: 'Die KI sammelt, du liest vor dem Gespräch drüber.'},
        {q: 'Mit einer enttäuschten Kundin telefonieren', a: 1, why: 'Hier will jemand gehört werden.'},
        {q: 'Follow-up-Entwürfe für stille Deals', a: 0, why: 'Ein Entwurf spart Zeit. Abschicken musst du ihn selbst.'},
        {q: 'Vertragsbedingungen zusagen', a: 1, why: 'Eine Zusage bindet Revora.'},
        {q: 'Den Wochenbericht zusammenstellen', a: 0, why: 'Die Zahlen kommen aus dem CRM. Was daraus folgt, bespricht das Team.'}
      ]},
    {type: 'scenario', title: 'Der Stack im Budget', steps: [
      {t: 'Dein Stack kostet 2.350 Euro im Monat. Erlaubt sind rund 2.000.', opts: [{t: 'Hoffen, dass niemand nachrechnet.', ok: false, fb: 'Das ist die erste Frage, die in der Präsentation kommt.'}, {t: 'Prüfen, welche zwei Tools dasselbe können, und eines streichen.', ok: true, fb: 'Doppelte Funktionen sind fast immer der schnellste Weg zurück ins Budget.'}, {t: 'Das CRM streichen.', ok: false, fb: 'Dann fehlt die Mitte, in der alles zusammenläuft.'}]},
      {t: 'Deine dritte Runde der Preisanfrage war doppelt so schnell wie die erste. Woran liegt es?', opts: [{t: 'Nur an den Tools.', ok: false, fb: 'Du kennst die Aufgabe inzwischen. Ein Teil der Zeit geht auf Übung zurück.'}, {t: 'An Tools und Übung. Beides getrennt aufschreiben.', ok: true, fb: 'So bleibt deine Empfehlung an Revora ehrlich.'}]}
    ]}
  ],
  einr: {
    title: 'Playbook für Revora',
    checkTitle: 'Vor der Generalprobe',
    checks: ['Jedes Tool löst ein benanntes Problem.', 'Die Summe bleibt bei rund 2.000 Euro im Monat.', 'Zu jedem Schritt steht, wer ihn erledigt und wer prüft.', 'Die drei Runden der Preisanfrage sind verglichen.', 'Meine Präsentation dauert höchstens fünf Minuten.'],
    tplTitle: 'Gerüst für das Sales Playbook',
    tpl: 'Sales Playbook Revora, Enterprise-Paket\n\n1. Für wen\nICP: [Merkmale]\nBuyer Personas: [zwei Steckbriefe]\n\n2. Ablauf\nSchritt | Werkzeug | Macht | Prüft\nFirmen finden | [Tool] | KI | [Name]\nErstkontakt | [Tool] | [Name] | [Name]\nQualifizieren nach BANT | HubSpot, Make | Make | [Name]\nAngebot | HubSpot | KI-Entwurf | [Name]\nFollow-up | Make | [Name] | [Name]\nOnboarding | HubSpot | [Name] | [Name]\n\n3. Regeln\nWas die KI nie allein tut: [Liste]\nWas nicht in KI-Tools darf: [Liste]\n\n4. Tech Stack\nTool | Problem | Kosten im Monat | Verbindung zum CRM\n\n5. Erster Schritt\nWas: [ein Satz]\nWer: [Name]\nBis: [Datum]'
  }
},
{
  id: 'festsaal', slot: 20, name: 'Festsaal', sub: 'Abschluss', npc: 'mira', ic: 'stern',
  look: {wall: 'wall-5', roof: 'roof-2', roofType: 'barrel', emblem: 'palette', w: 3.6, d: 3.2, h: 2.4, kind: 'school'},
  q0: {q: 'Du hast fünf Minuten, um Revora zu überzeugen. Womit fängst du an?', opts: ['Mit der Liste aller Tools.', 'Mit meinem Lebenslauf.', 'Mit dem Problem, das Revora gerade Geld kostet.'], a: 2, why: 'Wer das Problem kennt, hört bei der Lösung zu. Eine Tool-Liste ohne Problem ist schnell vergessen.'},
  cards: [
    {k: 'Praxisaufgabe Tech Stack', v: 'Du hast fünf Minuten für deinen Tech Stack. Zeig das Problem und das Ziel. Dann erklärst du deine Tool-Auswahl und die wichtigste Verbindung dazwischen. Zum Schluss sagst du, was Revora als Erstes tun soll.', ic: 'uhr'},
    {k: 'Der Bewertungsbogen', v: 'Fünf Kriterien mit je 0 bis 2 Punkten. Bewertet werden Tool-Überblick, Fachsprache und Zeit, Zusammenspiel, Begründung der Auswahl und die konkrete Anwendung.', ic: 'haken'},
    {k: 'Begründen statt aufzählen', v: '„Wir nehmen Make, weil Anfragen sonst liegen bleiben“ überzeugt mehr als „Make ist sehr beliebt“.', ic: 'waage'},
    {k: 'Was du mitnimmst', v: 'Dein Projekt, dein Stilprofil und deine Vorlagen bleiben dir. Such dir eine Vertriebsaufgabe aus, die du ab Montag anders machst.', ic: 'paket'}
  ],
  tasks: [
    {type: 'order', title: 'Aufbau der Präsentation', items: ['Das Problem von Revora in einem Satz.', 'Das Ziel, an dem man den Erfolg erkennt.', 'Die ausgewählten Tools mit Begründung.', 'Die wichtigste Verbindung zwischen den Tools.', 'Der erste Schritt mit Namen und Datum.'], hint: 'Erst warum, dann womit, dann wann.', why: 'Mit dem Problem am Anfang ergibt jede Entscheidung danach Sinn. Der konkrete erste Schritt bleibt hängen.'},
    {type: 'sort', title: 'Überzeugt das?', cats: ['Gute Begründung', 'Noch dünn'], colors: ['g', 'y'], hint: 'Nennt der Satz ein Problem bei Revora?',
      items: [
        {q: '„Make prüft jede Anfrage auf Dubletten, damit nicht zwei Leute derselben Firma schreiben.“', a: 0, why: 'Problem und Lösung stehen in einem Satz.'},
        {q: '„Clay ist gerade das angesagteste Tool.“', a: 1, why: 'Beliebtheit löst bei Revora kein Problem.'},
        {q: '„Wir bleiben bei HubSpot, weil es schon bezahlt ist und die Pipeline dort sichtbar wird.“', a: 0, why: 'Kosten und Nutzen sind benannt.'},
        {q: '„Mit KI wird alles schneller.“', a: 1, why: 'Was genau wird schneller, und wie viel? Hier fehlt ein Beispiel.'}
      ]}
  ],
  einr: {
    title: 'Ab Montag',
    checkTitle: 'Zum Abschluss',
    checks: ['Abschlusstest gemacht.', 'Feedbackformular ausgefüllt.', 'Meine Workflows und Szenarien sind ausgeschaltet.', 'Vorlagen, die ich behalten will, sind gesichert.', 'Ich habe eine Aufgabe ausgewählt, die ich ab jetzt mit KI mache.'],
    tplTitle: 'Karte „Mein Set-up“',
    tpl: 'Mein KI-Tool: [Name, Tarif]\nMeine Projekte: [Liste]\nMeine Skills: [Liste]\nMeine Verbindungen und ihre Rechte: [Liste]\nMeine geplanten Aufgaben: [Liste, nächster Prüftermin]\n\nDas mache ich ab jetzt mit KI: [eine Vertriebsaufgabe]\nSo prüfe ich das Ergebnis: [ein Satz]\nDas bleibt bei mir: [ein Satz]\nIn vier Wochen schaue ich nach, ob es hilft: [Datum]'
  }
}
);
KD.BYID = {};
KD.HOUSES.forEach(function (h, i) { h.idx = i; KD.BYID[h.id] = h; });
