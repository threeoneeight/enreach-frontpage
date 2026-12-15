// De drie voorbeelden als HTML-animatie. Teksten per taal, tijden in seconden.
// L = links (zonder AI), R = rechts (AI Agent). Volgorde van de teksten volgt TIMING.
var TIMING = {
  L: [["user", 1.3], ["grey", 3.3], ["user", 5.3], ["warn", 6.8], ["user", 8.5], ["warn", 9.9]],
  R: [
    [["user", 1.3], ["chip", 2.3], ["ai", 3.5], ["user", 6.5], ["card", 7.6], ["ai", 8.7], ["user", 10.1]],
    [["user", 1.3], ["chip", 2.3], ["ai", 3.5], ["user", 6.5], ["card", 7.6], ["ai", 8.7], ["user", 10.1]],
    [["user", 1.3], ["chip", 2.3], ["ai", 3.5], ["card", 5.5], ["user", 7.0], ["ai", 8.1], ["user", 9.6]]
  ],
  result: 11.2, caption: 13.2, outro: 18.2, list: 18.7, tag: 21.2, end: 25
};
var BADGE = ["1·2·3", "•••", "?"];
var EXAMPLES = {
  nl: { agent: "AI Agent", grip: "Grip op het gesprek", scenes: [
    { left: ["Keuzemenu Bot", "Vaste flow"], role: "Organisch gesprek",
      L: ["Ik probeer al de hele ochtend iemand te bereiken over de planning van onze livegang. Kan iemand mij terugbellen?", "Kies een optie:\n1 · Verkoop\n2 · Support\n3 · Overig", "Welke is voor de planning?", "Sorry, dat begreep ik niet. Kies 1, 2 of 3.", "Medewerker!!", "Alle medewerkers zijn in gesprek. Wachttijd: 14 minuten."],
      R: ["Afdeling bepalen: Projecten", "Ik begrijp dat je al de hele ochtend probeert iemand te bereiken, dat is vervelend. Ik maak een terugbelnotitie voor een collega van Projecten. Wat zijn je voor- en achternaam, bedrijfsnaam en telefoonnummer?", "Mark Jansen, Jansen Logistiek,\n06 12345678", { title: "Terugbelnotitie", rows: [["Afdeling", "Projecten"], ["Onderwerp", "Planning livegang"], ["Terugbellen", "06 12345678"]], foot: "Klaargezet in de Inbox" }, "Staat genoteerd. Een collega van Projecten belt je terug op 06 12345678.", "Fijn, dank je."],
      result: ["Klant haakt af", "Terugbelnotitie geregeld"], list: ["Moeizaam bij afwijkende vragen", "Organische gesprekken", "Direct antwoord uit gevoede kennis", "Eén platform, geen losse tools"], tag: "Wie vasthoudt aan vaste paden, verliest grip op de klant." },
    { left: ["Antwoordapparaat", "Vaste melding, 20:15 uur"], role: "Ook buiten kantooruren",
      L: ["Ik wil graag een demo van jullie AI-oplossingen. Kan iemand mij daarover bellen?", "Wij zijn gesloten.\nMa t/m vr · 09:00 – 17:00", "Kan ik iets achterlaten?", "Bel morgen terug tijdens kantooruren.", "Dan kijk ik verder", "Dit gesprek is beëindigd."],
      R: ["Buiten openingstijden", "Een demo plant een collega van Sales graag met je in. Collega's zijn bereikbaar op werkdagen van 9:00 tot 17:00 uur, dus ik maak een terugbelnotitie voor Sales. Wat zijn je voor- en achternaam, bedrijfsnaam en telefoonnummer?", "Sanne de Wit, Bakkerij De Wit,\n06 12345678", { title: "Terugbelnotitie", rows: [["Afdeling", "Sales"], ["Onderwerp", "Demo AI-oplossingen"], ["Naam", "Sanne de Wit"]], foot: "Klaargezet in de Inbox" }, "Staat genoteerd. Een collega van Sales belt je terug op 06 12345678 om de demo in te plannen.", "Fijn, bedankt."],
      result: ["Aanvraag gemist", "Aanvraag binnen"], list: ["Gesloten is gesloten", "Ook ’s avonds antwoord", "Elke aanvraag genoteerd", "Collega’s starten met context"], tag: "Klanten stoppen niet met vragen om vijf uur." },
    { left: ["Losse kanalen", "Telkens opnieuw"], role: "Chat, WhatsApp en telefoon",
      L: ["Mijn toestel geeft een foutmelding. Kan ik jullie een foto sturen?", "Foto’s kunnen niet in deze chat. Mail de helpdesk.", "Moet ik dan alles opnieuw uitleggen?", "Vermeld je vraag en klantnummer in de mail.", "Laat maar", "Reactietijd: 2 werkdagen."],
      R: ["Overstap naar WhatsApp", "Ik begrijp dat je toestel een foutmelding geeft, dat is vervelend. Een foto stuur je het makkelijkst via WhatsApp.", { title: "Verder op WhatsApp", rows: [["Van", "Websitechat"], ["Naar", "WhatsApp"], ["Vraag", "Foutmelding toestel"]], foot: "Scan de QR-code, je vraag staat al klaar" }, "Mijn toestel geeft een foutmelding.\nFoto verstuurd", "Dank je voor de foto. Welk toestel gebruik je, en sinds wanneer zie je deze melding?", "Een Yealink T54W, sinds vanochtend."],
      result: ["Klant begint opnieuw", "Gesprek loopt door"], list: ["Telkens opnieuw uitleggen", "Chat, WhatsApp en telefoon", "Je vraag verhuist mee", "Eén AI Agent, één gesprek"], tag: "De klant kiest het kanaal, het gesprek loopt door." }
  ] },
  en: { agent: "AI Agent", grip: "Grip on the conversation", scenes: [
    { left: ["Menu bot", "Fixed flow"], role: "Natural conversation",
      L: ["I've been trying all morning to reach someone about the schedule for our go-live. Can someone call me back?", "Choose an option:\n1 · Sales\n2 · Support\n3 · Other", "Which one is for the schedule?", "Sorry, I didn't understand. Choose 1, 2 or 3.", "Agent!!", "All agents are busy. Waiting time: 14 minutes."],
      R: ["Finding the right team: Projects", "I understand you've been trying to reach someone all morning, that's frustrating. I'll create a callback note for a colleague from Projects. What are your first and last name, company name and phone number?", "Mark Jansen, Jansen Logistiek,\n06 12345678", { title: "Callback note", rows: [["Team", "Projects"], ["Subject", "Go-live schedule"], ["Call back", "06 12345678"]], foot: "Ready in the Inbox" }, "All noted. A colleague from Projects will call you back on 06 12345678.", "Good, thank you."],
      result: ["Customer gives up", "Callback arranged"], list: ["Stuck on unusual questions", "Natural conversations", "Instant answers from your knowledge", "One platform, no separate tools"], tag: "Stick to fixed paths and you lose your grip on the customer." },
    { left: ["Answering machine", "Fixed message, 8:15 pm"], role: "Outside office hours too",
      L: ["I'd like a demo of your AI solutions. Can someone call me about that?", "We are closed.\nMon to Fri · 09:00 – 17:00", "Can I leave a message?", "Call back tomorrow during office hours.", "I'll look elsewhere", "This conversation has ended."],
      R: ["Outside opening hours", "A colleague from Sales will be happy to schedule a demo with you. Colleagues are available on working days from 9:00 to 17:00, so I'll create a callback note for Sales. What are your first and last name, company name and phone number?", "Sanne de Wit, Bakkerij De Wit,\n06 12345678", { title: "Callback note", rows: [["Team", "Sales"], ["Subject", "AI solutions demo"], ["Name", "Sanne de Wit"]], foot: "Ready in the Inbox" }, "All noted. A colleague from Sales will call you back on 06 12345678 to schedule the demo.", "Good, thanks."],
      result: ["Request missed", "Request received"], list: ["Closed means closed", "Answers in the evening too", "Every request noted", "Colleagues start with context"], tag: "Customers don't stop asking at five o'clock." },
    { left: ["Separate channels", "Starting over every time"], role: "Chat, WhatsApp and phone",
      L: ["My phone shows an error message. Can I send you a photo?", "Photos aren't possible in this chat. Email the help desk.", "Do I have to explain everything again?", "Include your question and customer number in the email.", "Never mind", "Response time: 2 working days."],
      R: ["Switching to WhatsApp", "I understand your phone is showing an error message, that's frustrating. The easiest way to send a photo is on WhatsApp.", { title: "Continue on WhatsApp", rows: [["From", "Website chat"], ["To", "WhatsApp"], ["Question", "Phone error message"]], foot: "Scan the QR code, your question is ready" }, "My phone shows an error message.\nPhoto sent", "Thank you for the photo. Which phone do you use, and since when have you seen this message?", "A Yealink T54W, since this morning."],
      result: ["Customer starts over", "Conversation continues"], list: ["Explaining it all over again", "Chat, WhatsApp and phone", "Your question moves with you", "One assistant, one conversation"], tag: "The customer picks the channel, the conversation carries on." }
  ] },
  es: { agent: "Agente de IA", grip: "Control de la conversación", scenes: [
    { left: ["Bot de menú", "Flujo fijo"], role: "Conversación natural",
      L: ["Llevo toda la mañana intentando hablar con alguien sobre la planificación de nuestra puesta en marcha. ¿Puede llamarme alguien?", "Elige una opción:\n1 · Ventas\n2 · Soporte\n3 · Otros", "¿Cuál es para la planificación?", "Lo siento, no te he entendido. Elige 1, 2 o 3.", "¡¡Un agente!!", "Todos los agentes están ocupados. Espera: 14 minutos."],
      R: ["Departamento: Proyectos", "Entiendo que llevas toda la mañana intentando hablar con alguien, es molesto. Preparo una nota de llamada para un compañero de Proyectos. ¿Me das tu nombre y apellidos, empresa y número de teléfono?", "Mark Jansen, Jansen Logistiek,\n06 12345678", { title: "Nota de llamada", rows: [["Equipo", "Proyectos"], ["Asunto", "Puesta en marcha"], ["Llamar a", "06 12345678"]], foot: "Listo en el Inbox" }, "Anotado. Un compañero de Proyectos te llamará al 06 12345678.", "Bien, gracias."],
      result: ["El cliente abandona", "Llamada gestionada"], list: ["Se atasca con preguntas distintas", "Conversaciones naturales", "Respuesta directa desde tu información", "Una plataforma, sin herramientas sueltas"], tag: "Quien se aferra a caminos fijos pierde el control del cliente." },
    { left: ["Contestador", "Mensaje fijo, 20:15 h"], role: "También fuera de horario",
      L: ["Me gustaría una demo de vuestras soluciones de IA. ¿Puede llamarme alguien?", "Estamos cerrados.\nLun a vie · 09:00 – 17:00", "¿Puedo dejar un mensaje?", "Llama mañana en horario de oficina.", "Entonces busco en otro sitio", "Esta conversación ha finalizado."],
      R: ["Fuera de horario", "Un compañero de Ventas estará encantado de planificar una demo contigo. El equipo está disponible en días laborables de 9:00 a 17:00, así que preparo una nota de llamada para Ventas. ¿Me das tu nombre y apellidos, empresa y número de teléfono?", "Sanne de Wit, Bakkerij De Wit,\n06 12345678", { title: "Nota de llamada", rows: [["Equipo", "Ventas"], ["Asunto", "Demo soluciones de IA"], ["Nombre", "Sanne de Wit"]], foot: "Listo en el Inbox" }, "Anotado. Un compañero de Ventas te llamará al 06 12345678 para planificar la demo.", "Bien, gracias."],
      result: ["Solicitud perdida", "Solicitud recibida"], list: ["Cerrado es cerrado", "Respuesta también por la noche", "Cada solicitud anotada", "El equipo empieza con contexto"], tag: "Los clientes no dejan de preguntar a las cinco." },
    { left: ["Canales sueltos", "Siempre desde cero"], role: "Chat, WhatsApp y teléfono",
      L: ["Mi teléfono muestra un error. ¿Puedo enviaros una foto?", "En este chat no se admiten fotos. Escribe a soporte por correo.", "¿Tengo que explicarlo todo otra vez?", "Indica tu pregunta y número de cliente en el correo.", "Déjalo", "Tiempo de respuesta: 2 días laborables."],
      R: ["Cambio a WhatsApp", "Entiendo que tu teléfono muestra un error, es molesto. Lo más fácil es enviar la foto por WhatsApp.", { title: "Continuar en WhatsApp", rows: [["De", "Chat web"], ["A", "WhatsApp"], ["Pregunta", "Error del teléfono"]], foot: "Escanea el código QR, tu pregunta ya está lista" }, "Mi teléfono muestra un error.\nFoto enviada", "Gracias por la foto. ¿Qué teléfono usas y desde cuándo ves este error?", "Un Yealink T54W, desde esta mañana."],
      result: ["El cliente empieza de cero", "La conversación continúa"], list: ["Explicarlo todo otra vez", "Chat, WhatsApp y teléfono", "Tu pregunta va contigo", "Un asistente, una conversación"], tag: "El cliente elige el canal, la conversación continúa." }
  ] },
  de: { agent: "KI-Agent", grip: "Gespräch im Griff", scenes: [
    { left: ["Menü-Bot", "Fester Ablauf"], role: "Natürliches Gespräch",
      L: ["Ich versuche schon den ganzen Morgen, jemanden wegen der Planung unseres Go-live zu erreichen. Kann mich jemand zurückrufen?", "Wählen Sie eine Option:\n1 · Vertrieb\n2 · Support\n3 · Sonstiges", "Welche ist für die Planung?", "Das habe ich nicht verstanden. Wählen Sie 1, 2 oder 3.", "Mitarbeiter!!", "Alle Mitarbeiter sind im Gespräch. Wartezeit: 14 Minuten."],
      R: ["Abteilung ermitteln: Projekte", "Ich verstehe, dass Sie schon den ganzen Morgen versuchen, jemanden zu erreichen. Das ist ärgerlich. Ich erstelle eine Rückrufnotiz für das Team Projekte. Wie lauten Ihr Vor- und Nachname, Ihre Firma und Ihre Telefonnummer?", "Mark Jansen, Jansen Logistiek,\n06 12345678", { title: "Rückrufnotiz", rows: [["Abteilung", "Projekte"], ["Betreff", "Planung Go-live"], ["Rückruf", "06 12345678"]], foot: "Liegt in der Inbox bereit" }, "Ist notiert. Das Team Projekte ruft Sie unter 06 12345678 zurück.", "Gut, danke."],
      result: ["Kunde springt ab", "Rückruf veranlasst"], list: ["Überfordert bei anderen Fragen", "Natürliche Gespräche", "Sofort Antwort aus Ihrem Wissen", "Eine Plattform, keine Einzellösungen"], tag: "Wer an festen Pfaden festhält, verliert den Kunden." },
    { left: ["Anrufbeantworter", "Feste Ansage, 20:15 Uhr"], role: "Auch außerhalb der Bürozeiten",
      L: ["Ich hätte gerne eine Demo Ihrer KI-Lösungen. Kann mich dazu jemand anrufen?", "Wir haben geschlossen.\nMo bis Fr · 09:00 – 17:00", "Kann ich etwas hinterlassen?", "Rufen Sie morgen zu den Bürozeiten an.", "Dann suche ich weiter", "Dieses Gespräch wurde beendet."],
      R: ["Außerhalb der Öffnungszeiten", "Eine Demo plant der Vertrieb gerne mit Ihnen. Das Team ist werktags von 9:00 bis 17:00 Uhr erreichbar, deshalb erstelle ich eine Rückrufnotiz für den Vertrieb. Wie lauten Ihr Vor- und Nachname, Ihre Firma und Ihre Telefonnummer?", "Sanne de Wit, Bakkerij De Wit,\n06 12345678", { title: "Rückrufnotiz", rows: [["Abteilung", "Vertrieb"], ["Betreff", "Demo KI-Lösungen"], ["Name", "Sanne de Wit"]], foot: "Liegt in der Inbox bereit" }, "Ist notiert. Der Vertrieb ruft Sie unter 06 12345678 zurück, um die Demo zu planen.", "Gut, vielen Dank."],
      result: ["Anfrage verpasst", "Anfrage eingegangen"], list: ["Geschlossen ist geschlossen", "Auch abends eine Antwort", "Jede Anfrage notiert", "Das Team startet mit Kontext"], tag: "Kunden hören um fünf Uhr nicht auf zu fragen." },
    { left: ["Getrennte Kanäle", "Jedes Mal von vorn"], role: "Chat, WhatsApp und Telefon",
      L: ["Mein Telefon zeigt eine Fehlermeldung. Kann ich Ihnen ein Foto schicken?", "Fotos sind in diesem Chat nicht möglich. Mailen Sie dem Helpdesk.", "Muss ich dann alles noch einmal erklären?", "Geben Sie Frage und Kundennummer in der Mail an.", "Schon gut", "Reaktionszeit: 2 Werktage."],
      R: ["Wechsel zu WhatsApp", "Ich verstehe, dass Ihr Telefon eine Fehlermeldung zeigt. Das ist ärgerlich. Ein Foto senden Sie am einfachsten per WhatsApp.", { title: "Weiter auf WhatsApp", rows: [["Von", "Website-Chat"], ["Zu", "WhatsApp"], ["Frage", "Fehlermeldung Telefon"]], foot: "QR-Code scannen, Ihre Frage steht schon bereit" }, "Mein Telefon zeigt eine Fehlermeldung.\nFoto gesendet", "Danke für das Foto. Welches Telefon nutzen Sie, und seit wann sehen Sie diese Meldung?", "Ein Yealink T54W, seit heute Morgen."],
      result: ["Kunde beginnt von vorn", "Gespräch geht weiter"], list: ["Alles noch einmal erklären", "Chat, WhatsApp und Telefon", "Ihre Frage zieht mit um", "Ein Assistent, ein Gespräch"], tag: "Der Kunde wählt den Kanal, das Gespräch geht weiter." }
  ] },
  fr: { agent: "Agent IA", grip: "Maîtrise de la conversation", scenes: [
    { left: ["Bot à menu", "Parcours fixe"], role: "Conversation naturelle",
      L: ["J'essaie depuis ce matin de joindre quelqu'un au sujet du planning de notre mise en service. Peut-on me rappeler ?", "Choisissez une option :\n1 · Ventes\n2 · Support\n3 · Autre", "Laquelle est pour le planning ?", "Désolé, je n'ai pas compris. Choisissez 1, 2 ou 3.", "Un conseiller !!", "Tous les conseillers sont occupés. Attente : 14 minutes."],
      R: ["Service concerné : Projets", "Je comprends que vous essayez de joindre quelqu'un depuis ce matin, c'est ennuyeux. Je crée une note de rappel pour un collègue du service Projets. Quels sont vos prénom et nom, votre entreprise et votre numéro de téléphone ?", "Mark Jansen, Jansen Logistiek,\n06 12345678", { title: "Note de rappel", rows: [["Service", "Projets"], ["Sujet", "Planning mise en service"], ["Rappeler", "06 12345678"]], foot: "Prêt dans l'Inbox" }, "C'est noté. Un collègue du service Projets vous rappellera au 06 12345678.", "Très bien, merci."],
      result: ["Le client abandonne", "Rappel organisé"], list: ["Bloqué par les questions inhabituelles", "Conversations naturelles", "Réponse directe depuis vos connaissances", "Une plateforme, pas d'outils isolés"], tag: "À trop suivre des parcours fixes, on perd le client." },
    { left: ["Répondeur", "Message fixe, 20 h 15"], role: "Même hors des heures de bureau",
      L: ["Je souhaite une démo de vos solutions d'IA. Quelqu'un peut-il m'appeler à ce sujet ?", "Nous sommes fermés.\nLun à ven · 09h00 – 17h00", "Puis-je laisser un message ?", "Rappelez demain pendant les heures de bureau.", "Je vais voir ailleurs", "Cette conversation est terminée."],
      R: ["Hors des heures d'ouverture", "Un collègue des Ventes planifiera volontiers une démo avec vous. L'équipe est joignable les jours ouvrés de 9h00 à 17h00, je crée donc une note de rappel pour les Ventes. Quels sont vos prénom et nom, votre entreprise et votre numéro de téléphone ?", "Sanne de Wit, Bakkerij De Wit,\n06 12345678", { title: "Note de rappel", rows: [["Service", "Ventes"], ["Sujet", "Démo solutions d'IA"], ["Nom", "Sanne de Wit"]], foot: "Prêt dans l'Inbox" }, "C'est noté. Un collègue des Ventes vous rappellera au 06 12345678 pour planifier la démo.", "Très bien, merci."],
      result: ["Demande manquée", "Demande reçue"], list: ["Fermé, c'est fermé", "Une réponse même le soir", "Chaque demande est notée", "L'équipe démarre avec le contexte"], tag: "Les clients ne cessent pas de poser des questions à 17 heures." },
    { left: ["Canaux séparés", "Tout recommencer"], role: "Chat, WhatsApp et téléphone",
      L: ["Mon téléphone affiche une erreur. Puis-je vous envoyer une photo ?", "Pas de photos dans ce chat. Écrivez au support par e-mail.", "Dois-je tout réexpliquer ?", "Indiquez votre question et numéro de client dans l'e-mail.", "Laissez tomber", "Délai de réponse : 2 jours ouvrés."],
      R: ["Passage à WhatsApp", "Je comprends que votre téléphone affiche une erreur, c'est ennuyeux. Le plus simple est d'envoyer la photo sur WhatsApp.", { title: "Suite sur WhatsApp", rows: [["De", "Chat du site"], ["Vers", "WhatsApp"], ["Question", "Erreur du téléphone"]], foot: "Scannez le code QR, votre question est déjà prête" }, "Mon téléphone affiche une erreur.\nPhoto envoyée", "Merci pour la photo. Quel téléphone utilisez-vous, et depuis quand voyez-vous cette erreur ?", "Un Yealink T54W, depuis ce matin."],
      result: ["Le client recommence", "La conversation continue"], list: ["Tout réexpliquer à chaque fois", "Chat, WhatsApp et téléphone", "Votre question vous suit", "Un assistant, une conversation"], tag: "Le client choisit le canal, la conversation continue." }
  ] }
};

(function () {
  var data = EXAMPLES[LANG], slider = document.querySelector(".slides"), figures = slider.querySelectorAll("figure");
  var steps = document.querySelectorAll("[data-step]"), count = document.getElementById("slide-count");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Op een smal scherm spelen de twee gesprekken na elkaar in plaats van naast elkaar.
  var narrow = matchMedia("(max-width: 760px)"), SWITCH = 17, SKIP = 4.4;
  if (calm) slider.classList.add("still");

  function el(parent, cls, text, tag) {
    var node = document.createElement(tag || "div");
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return parent.appendChild(node);
  }
  // Elk onderdeel met data-at verschijnt op dat moment; de ruimte is vooraf gereserveerd, zodat niets verspringt.
  function at(node, time) { node.dataset.at = time; return node; }

  function panel(scene, side, index) {
    var s = data.scenes[index], ai = side === "R", col = el(scene, "col"), box = el(col, "panel " + (ai ? "ai-side" : "old-side"));
    var head = el(box, "p-head"), texts = ai ? [s.L[0]].concat(s.R) : s.L, body, timing = ai ? TIMING.R[index] : TIMING.L;
    el(head, "badge", ai ? data.agent.indexOf("KI") === 0 ? "KI" : data.agent.indexOf("IA") > 0 ? "IA" : "AI" : BADGE[index]).setAttribute("aria-hidden", "true");
    var names = el(head);
    el(names, "p-name", ai ? data.agent : s.left[0]);
    el(names, "p-role", ai ? s.role : s.left[1]);
    var meter = el(head, "meter"), label = el(meter, "m-label");
    el(label, "", data.grip, "span");
    var value = el(label, "", "100%", "b"), bar = el(el(meter, "m-track"), ai ? "m-bar" : "m-bar low");
    body = el(box, "p-body");
    timing.forEach(function (step, i) {
      var type = step[0], time = step[1], row = el(body, "row r-" + type), node, text = texts[i];
      if (type === "card") {
        node = at(el(row, "card"), time);
        el(node, "c-title", text.title);
        var grid = el(node, "c-grid");
        text.rows.forEach(function (r) { var line = el(grid, "c-row"); el(line, "", r[0], "span"); el(line, "", r[1], "span"); });
        el(node, "c-foot", "✓ " + text.foot);
      } else node = at(el(row, type === "chip" ? "chip" : "msg", text), time);
      if (!ai && type !== "user") {
        var dots = el(row, "dots"); dots.setAttribute("aria-hidden", "true");
        dots.dataset.at = time - 1; dots.dataset.until = time;
        el(dots, "", "", "i"); el(dots, "", "", "i"); el(dots, "", "", "i");
      }
    });
    at(el(box, "result", (ai ? "✓  " : "✕  ") + s.result[ai ? 1 : 0]), TIMING.result);
    return { value: value, bar: bar, box: box, col: col };
  }

  var ICON = { no: "M6 6l12 12M18 6L6 18", yes: "M5 13l4.5 4.5L19 7.5" };
  function outro(scene, s) {
    var o = at(el(scene, "outro"), TIMING.outro), list = el(o, "o-list", undefined, "ul");
    s.list.forEach(function (text, i) {
      var li = at(el(list, i ? "" : "no", undefined, "li"), TIMING.list + i * 0.6);
      li.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (i ? ICON.yes : ICON.no) + '"/></svg>');
      el(li, "", text, "span");
    });
    at(el(o, "o-tag", s.tag, "p"), TIMING.tag);
  }

  // Grip van de linkerkant zakt bij elk vastgelopen antwoord.
  var DROP = [[3.3, 100], [5.3, 82], [6.8, 62], [8.5, 38], [9.9, 16], [11.3, 4]];
  function grip(t) {
    for (var i = DROP.length - 1; i >= 0; i--) if (t >= DROP[i][0]) {
      var a = DROP[i], b = DROP[i + 1];
      return b ? a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]) : a[1];
    }
    return 100;
  }

  var players = Array.prototype.map.call(figures, function (figure, index) {
    var scene = figure.querySelector(".scene"), left = panel(scene, "L", index);
    panel(scene, "R", index);
    // De zin bij het voorbeeld verschijnt op de plek van de linkerkant, die dan vervaagt.
    var caption = figure.querySelector("figcaption");
    at(el(left.col, "caption", caption.textContent, "p"), TIMING.caption);
    caption.remove();
    outro(scene, data.scenes[index]);
    var parts = Array.prototype.map.call(scene.querySelectorAll("[data-at]"), function (n) {
      return { left: left.col.contains(n), outro: !!n.closest(".outro"), node: n, from: Number(n.dataset.at), until: n.dataset.until ? Number(n.dataset.until) : Infinity };
    });
    var player = { t: 0, draw: function (t) {
      player.t = t;
      var right = narrow.matches && !calm ? t - SWITCH : t;
      scene.classList.toggle("second", right >= 0);
      parts.forEach(function (p) {
        var time = p.left ? t : p.outro && right !== t ? right + SKIP : right; // smal: geen pauze voor het eindscherm
        p.node.classList.toggle("on", time >= p.from && time < p.until);
      });
      var g = Math.round(grip(t));
      left.value.textContent = g + "%";
      left.bar.style.transform = "scaleX(" + g / 100 + ")";
      left.box.classList.toggle("lost", t >= TIMING.result + 0.4);
      left.box.classList.toggle("gone", t >= TIMING.caption);
      scene.classList.toggle("ending", (right !== t ? right + SKIP : t) >= TIMING.outro);
    } };
    player.draw(calm ? TIMING.caption - 0.1 : 0);
    return player;
  });

  // Afspelen: alleen het voorbeeld dat in beeld is, en het begint daarna opnieuw.
  var current = 0, target = null, inView = false, last = 0;
  if (!calm) {
    new IntersectionObserver(function (entries) { inView = entries[entries.length - 1].isIntersecting; }, { threshold: 0.35 }).observe(slider);
    requestAnimationFrame(function frame(now) {
      var step = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (inView) { var p = players[current]; p.draw(p.t + step >= TIMING.end + (narrow.matches ? SWITCH - SKIP : 0) ? 0 : p.t + step); }
      requestAnimationFrame(frame);
    });
  }

  function slideWidth() { return figures[1].offsetLeft - figures[0].offsetLeft; }
  function show(index) {
    if (index !== current && !calm) players[index].draw(0);
    current = index;
    count.textContent = index + 1 + " / " + figures.length;
    steps[0].disabled = index === 0;
    steps[1].disabled = index === figures.length - 1;
  }
  function go(index) {
    if (index < 0 || index >= figures.length) return;
    target = index;
    show(index);
    slider.scrollTo({ left: index * slideWidth(), behavior: calm ? "auto" : "smooth" });
  }
  steps.forEach(function (b) { b.addEventListener("click", function () { go(current + Number(b.dataset.step)); }); });
  slider.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(current + (e.key === "ArrowRight" ? 1 : -1));
  });
  var settle;
  slider.addEventListener("scroll", function () {
    clearTimeout(settle);
    settle = setTimeout(function () {
      var index = Math.round(slider.scrollLeft / slideWidth());
      if (target !== null && index !== target) return; // nog onderweg na een klik
      target = null;
      if (index !== current) show(index);
    }, 140);
  });
  ["pointerdown", "touchstart", "wheel"].forEach(function (type) {
    slider.addEventListener(type, function () { target = null; }, { passive: true });
  });
  show(0);
  window.examples = { players: players, go: go, state: function () { return { current: current, t: players[current].t, inView: inView }; } };
})();
