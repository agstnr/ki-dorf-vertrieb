/* KI-Dorf Vertrieb: Zusätzliche Inhalte der Bibliothek. Anleitungen, Set-up-Vorlage, Skill-Liste, Links. */

/* Anleitungen: t = Titel, tarif = wer es nutzen kann, steps = Schritte, tipp = Hinweis, link = Hilfeseite, haus = passendes Haus */
KD.ANLEITUNGEN = [
  {t: 'Training mit deinen Chats ausschalten', haus: 'tresorhaus', tarif: 'Free, Pro und Max. Bei Team und Enterprise regelt das die Organisation.',
    steps: ['Unten links auf deinen Namen klicken und „Settings“ (Einstellungen) öffnen.', 'Den Bereich „Privacy“ wählen. Direkt geht es über claude.ai/settings/data-privacy-controls.', 'Den Schalter bei „Help Improve our AI models“ ausschalten.'],
    tipp: 'Das gilt nur für neue Chats. Was schon zum Training verwendet wurde, bleibt drin.', link: 'https://privacy.claude.com/en/articles/12109829'},
  {t: 'Grundregeln für alle Chats eintragen', haus: 'gedaechtnisturm', tarif: 'Alle Tarife.',
    steps: ['Unten links auf deine Initialen klicken und „Settings“ öffnen.', '„Your Claude“ wählen (ältere Ansicht: „Account“).', 'Unter „Instructions“ deine Grundregeln einfügen. Die Vorlage steht unter „Set-up-Vorlage“.', 'Mit einer echten Frage testen, ob Claude sich daran hält.'],
    tipp: 'Diese Regeln gelten in jedem Chat. Was nur für ein Vorhaben gilt, gehört in die Anweisung eines Projekts.', link: 'https://support.claude.com/en/articles/10185728'},
  {t: 'Ein Projekt anlegen', haus: 'projekthaus', tarif: 'Alle Tarife. Im kostenlosen Tarif sind es höchstens fünf Projekte.',
    steps: ['Vorher Aufgabe und Ziel des Projekts in zwei Sätzen aufschreiben.', 'In der Seitenleiste „Projects“ öffnen und „New project“ wählen. Dem Projekt einen klaren Namen geben.', 'Die Projektanweisung eintragen (Vorlage im Projekthaus). Rein gehören Rolle, Produkt, Stil und Grenzen.', 'Wenige aktuelle Dateien hochladen. Nichts, was laut Datenschutz-Ampel rot ist.', 'Einen Testchat mit einer echten Aufgabe führen.', 'Die Anweisung danach nachschärfen.'],
    tipp: 'Veraltete oder widersprüchliche Dateien machen die Antworten schlechter. Lieber wenige, aktuelle.', link: 'https://support.claude.com/en/articles/9517075'},
  {t: 'Memory ansehen und aufräumen', haus: 'gedaechtnisturm', tarif: 'Alle Tarife. Bei Team und Enterprise entscheidet die Organisation, ob Memory an ist.',
    steps: ['„Settings“ öffnen und „Your Claude“ wählen (ältere Ansicht: „Memory“).', 'Neben „Your memory“ auf „Manage“ klicken.', 'Unter „Topics“ jedes Thema öffnen und lesen.', 'Falsches mit dem Stift-Symbol ändern, Unpassendes mit „Delete“ löschen.', 'Im Chat testen: Claude bitten, sich etwas zu merken. Danach nachsehen, ob der Eintrag stimmt.'],
    tipp: 'Für einen einzelnen Chat schaltest du Memory vor der ersten Nachricht über „+“ und dann „Memory“ ab. „Pause memory“ hält alles an, „Reset memory“ löscht alles endgültig.', link: 'https://support.claude.com/en/articles/11817273'},
  {t: 'Skills einschalten', haus: 'werft', tarif: 'Alle Tarife. Bei Team und Enterprise muss die Organisation Skills freigeben.',
    steps: ['„Settings“ öffnen und „Capabilities“ wählen.', 'Prüfen, ob „Code execution and file creation“ eingeschaltet ist (manchmal heißt es „Create and edit files“). Ohne das laufen keine Skills.', '„Customize“ und dann „Skills“ öffnen.', 'Die Skills, die du nutzen willst, mit dem Schalter einschalten. Die Dokument-Skills für Word, Excel, PowerPoint und PDF sind schon da.'],
    tipp: 'Claude setzt eingeschaltete Skills von selbst ein, wenn sie zur Aufgabe passen.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen Skill hochladen (zum Beispiel den Humanizer)', haus: 'werft', tarif: 'Alle Tarife, Code-Ausführung muss an sein.',
    steps: ['Den Skill als ZIP-Datei herunterladen. Im Ordner muss eine Datei SKILL.md liegen.', '„Customize“ und dann „Skills“ öffnen.', 'Auf „+“ klicken, dann „+ Create skill“ und „Upload a skill“.', 'Die ZIP-Datei auswählen.', 'Den neuen Skill in der Liste suchen und einschalten.', 'Testen: einen Text einfügen und Claude bitten, ihn mit dem Skill zu überarbeiten.'],
    tipp: 'Eigene Skills bleiben privat, bis du sie teilst. Fremde Skills nur aus Quellen installieren, denen du vertraust, und vorher lesen, was drinsteht.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen eigenen Skill bauen lassen', haus: 'werft', tarif: 'Alle Tarife, Code-Ausführung muss an sein.',
    steps: ['Eine Aufgabe wählen, die du jede Woche gleich erledigst.', 'Weg A: Claude im Chat beschreiben, was der Skill können soll, und ihn bauen lassen.', 'Weg B: Die Aufgabe einmal mit Claude im Chat durchspielen und danach sagen „Mach daraus einen Skill“.', 'Die Beschreibung prüfen. Wann soll der Skill dran sein und was darf er nicht?', 'An einer zweiten, echten Aufgabe testen und nachschärfen.'],
    tipp: 'Weg A passt, wenn du den Ablauf schon genau kennst. Weg B passt, wenn er sich erst beim Tun zeigt.', link: 'https://support.claude.com/en/articles/12512180'},
  {t: 'Einen Konnektor verbinden', haus: 'steckerwerk', tarif: 'Konnektoren aus dem Verzeichnis gibt es in allen Tarifen. Bei Team und Enterprise gibt die Organisation sie zuerst frei.',
    steps: ['„Customize“ und dann „Connectors“ öffnen. Im Chat geht es auch über „+“, dann „Connectors“ und „Manage connectors“.', 'Auf „+“ neben „Connectors“ klicken und den gewünschten Dienst wählen, etwa Kalender oder Ablage.', 'Beschreibung und Rechte lesen, dann „Connect“ wählen.', 'Beim Dienst anmelden und nur die Rechte geben, die du wirklich brauchst.', 'Im Chat über „+“ und „Connectors“ einschalten, welche Verbindungen dieser Chat nutzen darf.'],
    tipp: 'So wenige Verbindungen wie nötig. Senden und Löschen soll das Tool nur nach deiner Bestätigung dürfen.', link: 'https://support.claude.com/en/articles/11176164'},
  {t: 'Claude in Chrome installieren', haus: 'detektivbuero', tarif: 'Bezahlte Tarife (Pro, Max, Ultra, Team, Enterprise). Nur Google Chrome am Computer.',
    steps: ['Vorher klären, ob deine IT die Erweiterung erlaubt.', 'In Google Chrome die Hilfeseite unten öffnen und von dort den Eintrag im Chrome Web Store aufrufen.', 'Auf „Add to Chrome“ klicken und mit dem Claude-Konto anmelden.', 'Die Erweiterung anheften. Dafür auf das Puzzle-Symbol und dann auf die Stecknadel neben „Claude“ klicken.', 'Die Rechte bestätigen. Danach öffnet das Claude-Symbol in der Leiste die Seitenleiste.'],
    tipp: 'Nicht in Bank-, Zahlungs- oder Gesundheitsportalen angemeldet arbeiten lassen. Senden, Kaufen und Löschen bestätigst du selbst.', link: 'https://support.claude.com/en/articles/12012173'},
  {t: 'Mit Dateien auf dem Computer arbeiten (Cowork)', haus: 'detektivbuero', tarif: 'Bezahlte Tarife. Claude Desktop für Windows und macOS.',
    steps: ['Claude Desktop von claude.com/download installieren und anmelden.', 'Von dem Ordner, den Claude bearbeiten soll, eine Kopie anlegen. Das Original bleibt unberührt.', 'Im Eingabefeld „Cowork“ wählen und die Aufgabe beschreiben. Wenn Claude fragt, nur den Kopie-Ordner verbinden.', 'Im Eingabefeld den Modus „Manually approve“ wählen. Dann fragt Claude vor jeder Aktion.', 'Erst eine Liste der geplanten Änderungen verlangen, dann freigeben.', 'Ergebnis mit dem Original vergleichen.'],
    tipp: 'Vor dem endgültigen Löschen fragt Claude nach. Wähle „Allow“ nur, wenn du sicher bist.', link: 'https://support.claude.com/en/articles/13345190'},
  {t: 'Eine geplante Aufgabe anlegen', haus: 'taktwerk', tarif: 'Bezahlte Tarife.',
    steps: ['In der Seitenleiste „Scheduled“ öffnen. Fehlt der Eintrag, geht es über claude.ai/scheduled-task.', 'Auf „New task“ klicken und „Set up manually“ wählen.', 'Name, Auftrag (Prompt) und Häufigkeit eintragen. Die Vorlage im Taktwerk hilft dabei.', 'Beim Genehmigungsmodus so wenig erlauben wie möglich. Entwürfe statt Senden.', 'Speichern und einen Testlauf ansehen.', 'Nach einer Woche prüfen, ob die Aufgabe wirklich hilft.'],
    tipp: 'Geplante Aufgaben laufen auf den Servern von Anthropic weiter, auch wenn dein Computer aus ist. Mit lokalem Ordner laufen sie nur, solange der Computer an ist.', link: 'https://support.claude.com/en/articles/13854387'},
  {t: 'Etwas von GitHub prüfen, bevor du es installierst', haus: 'werft', tarif: 'Für alle, ohne Konto.',
    steps: ['Das Repository öffnen und die Datei README lesen. Was tut es?', 'Die Datei LICENSE ansehen. Was darfst du damit?', 'Prüfen, wann die letzte Änderung war und wer dahintersteht.', 'Den Inhalt von Claude erklären lassen, vor allem nachgeladene Skripte.', 'Auf Dienstgeräten vorher die IT fragen.'],
    tipp: 'Für Skills reicht oft „Code“ und dann „Download ZIP“ auf der Seite des Repositorys. Die ZIP-Datei lädst du dann wie oben beschrieben hoch.', link: 'https://docs.github.com/de/repositories/working-with-files/using-files/downloading-source-code-archives'},
  {t: 'HubSpot mit Claude verbinden', haus: 'steckerwerk', tarif: 'Für den HubSpot-Konnektor braucht Claude im Kurs ein bezahltes Abo.',
    steps: ['„Customize“ und dann „Connectors“ öffnen.', 'Auf „+“ klicken und HubSpot suchen.', '„Connect“ wählen und dich mit deinem HubSpot-Zugang anmelden.', 'Die Rechte lesen und das Kurskonto auswählen.', 'Im Chat testen: „Lies meine Deals mit dem Kürzel [XX] und ändere nichts.“'],
    tipp: 'Die KI sieht höchstens das, was du selbst in HubSpot sehen darfst. Schreibzugriffe lässt du dir jedes Mal zur Bestätigung vorlegen.', link: 'https://support.claude.com/en/articles/11176164'},
  {t: 'Tally mit Make verbinden', haus: 'lokschuppen', tarif: 'Gratis-Pläne von Tally und Make reichen.',
    steps: ['In Tally das Formular „Demo anfragen“ bauen und veröffentlichen.', 'In Make ein neues Szenario anlegen und das Modul „Tally“ suchen.', 'Den Auslöser „Watch New Responses“ wählen und eine Verbindung anlegen.', 'Beim Feld „Form ID“ dein Formular auswählen.', '„Run once“ klicken und eine Testantwort abschicken.', 'Prüfen, ob alle Felder angekommen sind.'],
    tipp: 'Schalt das Szenario erst ein, wenn der Testlauf stimmt.', link: 'https://tally.so/help/make-integration'},
  {t: 'Make mit HubSpot verbinden', haus: 'lokschuppen', tarif: 'Die Make-App muss im HubSpot-Konto der School freigegeben sein.',
    steps: ['Im Szenario ein Modul „HubSpot CRM“ hinzufügen.', 'Bei der Verbindung auf „Add“ klicken und einen Namen mit deinem Kürzel vergeben.', 'Mit deinem HubSpot-Zugang anmelden und das Kurskonto auswählen.', 'Die Rechte lesen und den Zugriff erlauben.', 'Mit einer Suche nach deiner eigenen Testadresse prüfen, ob die Verbindung steht.'],
    tipp: 'An Tag 17 nutzt du dieselbe Verbindung für die Follow-up-Erinnerung.', link: 'https://apps.make.com/hubspotcrm'}
];

/* Set-up-Vorlage für Teilnehmende */
KD.SETUP = {
  intro: 'Damit richtest du dein eigenes Set-up ein. Es besteht aus festen Grundregeln und einem Skill für Recherche mit Quellen. Dazu kommt eine Prüfliste.',
  bausteine: [
    ['Grundregeln', 'Dauerhafte Anweisungen, die in jedem Chat gelten', '„Nenne immer die Quelle. Sag, wenn du etwas nicht weißt.“'],
    ['Skill', 'Wiederverwendbare Arbeitsanweisung für eine bestimmte Aufgabe', 'Skill „Recherche mit Quellen“'],
    ['Konnektor', 'Verbindung zwischen dem KI-Tool und einer App', 'Zugriff auf HubSpot oder den Kalender'],
    ['Plug-in', 'Paket, das mehrere Skills und Verbindungen bündelt', 'Paket für einen Arbeitsbereich, etwa Vertrieb']
  ],
  regelnHinweis: 'Eckige Klammern anpassen und den Text in die dauerhaften Anweisungen deines Tools kopieren. In Claude öffnest du dafür „Settings“, dann „Your Claude“, und trägst den Text unter „Instructions“ ein. Er gilt dann für alle Chats. Für ein einzelnes Vorhaben passt er auch in die Anweisung eines Projekts.',
  regeln: 'Ich arbeite als [Funktion] im B2B-SaaS-Vertrieb bei [Firma]. Antworte auf Deutsch, sachlich und kurz.\n\nQuellen\n- Nenne zu jeder fachlichen Aussage eine Quelle mit Titel, Herausgeber, Datum und Link.\n- Nutze bevorzugt Primärquellen wie die Website der Firma oder offizielle Stellen.\n- Gib keine Quelle an, die du nicht tatsächlich geöffnet und gelesen hast.\n\nEhrlichkeit\n- Erfinde nichts. Wenn du etwas nicht weißt oder keine Quelle findest, sag das ausdrücklich.\n- Kennzeichne Annahmen, Schätzungen und strittige Punkte als solche.\n- Zahlen immer mit Quelle und Stand.\n\nArbeitsweise\n- Frag nach, wenn die Aufgabe unklar ist, statt zu raten.\n- Sende oder veröffentliche nie etwas selbst. Leg Entwürfe an, ich gebe frei.\n- Verwende keine personenbezogenen oder vertraulichen Daten, außer ich gebe sie ausdrücklich frei.',
  skill: 'Name: Recherche mit Quellen\nWann: Wenn ich eine fachliche Frage recherchiert haben will.\n\nSchritte\n1. Kläre die Frage. Was genau, für wen, bis wann? Frag nach, wenn etwas fehlt.\n2. Such Quellen in dieser Reihenfolge: Website der Firma, offizielle Register und Stellen, seriöse Fachmedien.\n3. Öffne jede Quelle, bevor du daraus zitierst. Nenne Titel, Herausgeber, Datum und Link.\n4. Antworte in diesem Aufbau: Kurzantwort, Belege je Aussage, Unsicheres und Widersprüchliches, offene Fragen.\n5. Markiere am Ende jede Aussage ohne Beleg mit „[unbelegt]“.\n\nRegeln\n- Keine erfundenen Quellen, Zitate oder Zahlen.\n- Stand der Quellen angeben, bei Aktuellem das Datum der Abfrage.\n- Fehlt eine Quelle, sag, welche Art Quelle nötig wäre.',
  konnektoren: [
    ['HubSpot', 'Pre-Call-Brief, Pipeline-Check', 'Lesen, Schreiben nur nach Bestätigung', 'Echte Kundendaten im Kurs'],
    ['Kalender', 'Terminvorschläge, Planung', 'Lesen, Vorschläge als Entwurf', 'Vertrauliche Termine'],
    ['Postfach', 'Entwürfe schreiben, Mails sortieren', 'Lesen und Entwürfe anlegen, kein Senden', 'Postfächer mit sensiblen Inhalten'],
    ['Dokumentenablage', 'Quellen und Vorlagen einlesen', 'Nur ein ausgewählter Ordner', 'Ordner mit Personal- oder Kundendaten'],
    ['Notizen oder Aufgaben', 'Status und To-dos führen', 'Lesen und Schreiben in einem Bereich', '']
  ],
  pruefliste: ['Sind alle Quellen geöffnet und echt, und nicht bloß im Text genannt?', 'Stimmen Zahlen, Namen und Daten mit der Quelle überein?', 'Ist der Stand der Quelle aktuell genug?', 'Sind Annahmen und Unsicheres gekennzeichnet?', 'Habe ich für wichtige Aussagen eine zweite Quelle?', 'Stehen im Text oder in der Eingabe keine vertraulichen oder personenbezogenen Daten?', 'Habe ich den Text selbst gelesen und angepasst?', 'Hat jemand freigegeben, was an Kund:innen geht?']
};

/* Skill-Liste: Empfehlungen für Teilnehmende. q = Quelle/Herkunft */
KD.SKILLS = [
  {n: 'Word, Excel, PowerPoint, PDF', q: 'Anthropic, schon in Claude eingebaut', w: 'Dateien erstellen und bearbeiten. Unter „Customize“ und „Skills“ einschalten.', link: 'https://github.com/anthropics/skills', start: true},
  {n: 'humanizer-de', q: 'Aisha Gstöttner, deutsche Übersetzung des Humanizer (MIT-Lizenz)', w: 'Entfernt typische KI-Muster aus deutschen Texten, ohne Fakten zu erfinden. Du installierst ihn an Tag 4.', link: 'downloads/humanizer-de.zip', dl: true, start: true},
  {n: 'Humanizer (Englisch)', q: 'blader/humanizer auf GitHub, MIT-Lizenz', w: 'Das englische Original. Prüft Texte auf Muster aus der Wikipedia-Liste „Signs of AI writing“.', link: 'https://github.com/blader/humanizer'},
  {n: 'Recherche mit Quellen', q: 'Eigener Skill aus der Set-up-Vorlage', w: 'Legt fest, wie Claude recherchiert und Quellen angibt. Den Text findest du unter „Set-up-Vorlage“.', start: true},
  {n: 'Mein Stilprofil', q: 'Eigener Skill aus der Schreibstube', w: 'Beschreibt deinen Schreibstil, damit Texte nach dir klingen.', haus: 'schreibstube'},
  {n: 'Rückfragen zum Enterprise-Paket', q: 'Eigener Skill aus der Werft', w: 'Beantwortet Preisanfragen mit den richtigen Rückfragen. Die Vorlage steht im Haus.', haus: 'werft', start: true},
  {n: 'Beispiel-Skills von Anthropic', q: 'anthropics/skills auf GitHub', w: 'Viele Beispiele zum Anschauen und Nachbauen.', link: 'https://github.com/anthropics/skills'}
];

/* Links. g = Gruppe */
KD.LINKS = [
  {g: 'Kurs-Tools', t: 'HubSpot', u: 'https://app.hubspot.com'},
  {g: 'Kurs-Tools', t: 'Claude im Browser', u: 'https://claude.ai'},
  {g: 'Kurs-Tools', t: 'Make', u: 'https://www.make.com'},
  {g: 'Kurs-Tools', t: 'Tally', u: 'https://tally.so'},
  {g: 'Kurs-Tools', t: 'Apollo', u: 'https://www.apollo.io'},
  {g: 'Kurs-Tools', t: 'Clay', u: 'https://www.clay.com'},
  {g: 'Kurs-Tools', t: 'Lemlist', u: 'https://www.lemlist.com'},
  {g: 'Kurs-Tools', t: 'Notion', u: 'https://www.notion.com'},
  {g: 'Kurs-Tools', t: 'Composio', u: 'https://composio.dev'},
  {g: 'Kurs-Tools', t: 'GitHub', u: 'https://github.com'},
  {g: 'Kurs-Tools', t: 'Miro', u: 'https://miro.com'},
  {g: 'Hilfeseiten', t: 'Claude: Skills nutzen und hochladen', u: 'https://support.claude.com/en/articles/12512180'},
  {g: 'Hilfeseiten', t: 'Claude: Konnektoren', u: 'https://support.claude.com/en/articles/11176164'},
  {g: 'Hilfeseiten', t: 'Claude: Datenschutz-Einstellungen', u: 'https://claude.ai/settings/data-privacy-controls'},
  {g: 'Hilfeseiten', t: 'HubSpot mit ChatGPT verbinden', u: 'https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt'},
  {g: 'Hilfeseiten', t: 'Tally mit Make verbinden', u: 'https://tally.so/help/make-integration'},
  {g: 'Hilfeseiten', t: 'HubSpot-Module in Make', u: 'https://apps.make.com/hubspotcrm'},
  {g: 'Hilfeseiten', t: 'MCP erklärt', u: 'https://modelcontextprotocol.io/docs/learn/architecture'},
  {g: 'Skills', t: 'humanizer-de zum Herunterladen (ZIP)', u: 'downloads/humanizer-de.zip'},
  {g: 'Skills', t: 'Beispiel-Skills von Anthropic', u: 'https://github.com/anthropics/skills'},
  {g: 'Skills', t: 'Plug-ins von Anthropic für Büroarbeit', u: 'https://github.com/anthropics/knowledge-work-plugins'},
  {g: 'Recht', t: '§ 7 UWG', u: 'https://www.gesetze-im-internet.de/uwg_2004/__7.html'},
  {g: 'Recht', t: 'DSGVO', u: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'},
  {g: 'Recht', t: 'KI-Verordnung', u: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'}
];
