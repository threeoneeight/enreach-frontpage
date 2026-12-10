// Formulier 'Plan een demo'. Verzending via FormSubmit (formsubmit.co), dat de aanvraag doormailt.
(function () {
  var SERVICE = "https://formsubmit.co/ajax/";
  // Ontvanger per provincie; alles wat hier niet staat gaat naar DEFAULT_TO.
  var DEFAULT_TO = "coen.rice@enreach.com";
  var TO = { Flevoland: "walter.schleiffert@enreach.com" };
  var TEXT = {
    nl: { choose: "Kies een provincie.", slow: "Het versturen duurt wat langer dan normaal. Houd dit venster open.", required: "Vul dit veld in.", email: "Vul een geldig e-mailadres in, zoals naam@bedrijf.nl.", phone: "Vul een geldig telefoonnummer in.", send: "Verstuur aanvraag", sending: "Bezig met versturen…", failed: "Je aanvraag is niet verstuurd. Probeer het opnieuw of neem contact op via de chat.", done: "Bedankt, {naam}. We nemen contact met je op via {email} of {telefoon}." },
    en: { choose: "Choose a province.", slow: "Sending is taking longer than usual. Keep this window open.", required: "Fill in this field.", email: "Enter a valid email address, such as name@company.com.", phone: "Enter a valid phone number.", send: "Send request", sending: "Sending…", failed: "Your request was not sent. Try again or contact us through the chat.", done: "Thank you, {naam}. We will contact you at {email} or {telefoon}." },
    es: { choose: "Elige una provincia.", slow: "El envío tarda más de lo normal. Mantén esta ventana abierta.", required: "Rellena este campo.", email: "Introduce un correo válido, como nombre@empresa.es.", phone: "Introduce un número de teléfono válido.", send: "Enviar solicitud", sending: "Enviando…", failed: "Tu solicitud no se ha enviado. Inténtalo de nuevo o contáctanos por el chat.", done: "Gracias, {naam}. Nos pondremos en contacto contigo en {email} o {telefoon}." },
    de: { choose: "Wählen Sie eine Provinz.", slow: "Das Senden dauert länger als üblich. Lassen Sie dieses Fenster geöffnet.", required: "Füllen Sie dieses Feld aus.", email: "Geben Sie eine gültige E-Mail-Adresse ein, z. B. name@firma.de.", phone: "Geben Sie eine gültige Telefonnummer ein.", send: "Anfrage senden", sending: "Wird gesendet…", failed: "Ihre Anfrage wurde nicht gesendet. Versuchen Sie es erneut oder kontaktieren Sie uns im Chat.", done: "Vielen Dank, {naam}. Wir melden uns bei Ihnen unter {email} oder {telefoon}." },
    fr: { choose: "Choisissez une province.", slow: "L'envoi prend plus de temps que d'habitude. Gardez cette fenêtre ouverte.", required: "Remplissez ce champ.", email: "Saisissez une adresse e-mail valide, comme nom@entreprise.fr.", phone: "Saisissez un numéro de téléphone valide.", send: "Envoyer la demande", sending: "Envoi en cours…", failed: "Votre demande n'a pas été envoyée. Réessayez ou contactez-nous via le chat.", done: "Merci, {naam}. Nous vous contacterons à {email} ou au {telefoon}." }
  }[LANG];
  var modal = document.getElementById("demo"), form = document.getElementById("demo-form"), done = document.getElementById("demo-done");
  var submit = form.querySelector("[type=submit]"), alertBox = document.getElementById("demo-error"), wait = document.getElementById("demo-wait");
  var fields = form.querySelectorAll("input:not([name=_honey]), select, textarea"), sending = false;
  submit.textContent = TEXT.send;

  function problem(field) {
    var value = field.value.trim();
    if (!value) return field.tagName === "SELECT" ? TEXT.choose : TEXT.required;
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return TEXT.email;
    if (field.type === "tel" && (!/^[+\d][\d\s().\/-]*$/.test(value) || value.replace(/\D/g, "").length < 8)) return TEXT.phone;
    return "";
  }
  function check(field) {
    var text = problem(field), note = document.getElementById(field.id + "-error");
    note.textContent = text;
    field.setAttribute("aria-invalid", text ? "true" : "false");
    return !text;
  }
  fields.forEach(function (field) {
    field.addEventListener("input", function () { if (field.getAttribute("aria-invalid") === "true") check(field); });
  });

  document.querySelectorAll("[data-demo]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (form.hidden) { form.reset(); form.hidden = false; done.hidden = true; }
      alertBox.hidden = true;
      if (window.BotSqd) window.BotSqd.closeChat();
      modal.showModal();
    });
  });
  modal.querySelectorAll("[data-close]").forEach(function (b) {
    b.addEventListener("click", function () { modal.close(); });
  });

  function send(to, v, meantFor) {
    var mail = {
      _subject: "Demo-aanvraag " + v.provincie + ": " + v.voornaam + " " + v.achternaam + ", " + v.bedrijf,
      _template: "table", _replyto: v.email, _honey: form.elements._honey.value,
      Voornaam: v.voornaam, Achternaam: v.achternaam, Bedrijfsnaam: v.bedrijf, Provincie: v.provincie, Telefoonnummer: v.telefoon, "E-mailadres": v.email, Bericht: v.bericht,
      "Taal website": LANG
    };
    if (meantFor) mail["Bestemd voor"] = meantFor;
    return fetch(SERVICE + to, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(mail)
    }).then(function (r) { return r.json(); }).then(function (result) {
      if (String(result.success) !== "true") throw new Error(result.message);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    var wrong = Array.prototype.filter.call(fields, function (f) { return !check(f); });
    if (wrong.length) return wrong[0].focus();
    var v = {};
    fields.forEach(function (f) { v[f.name] = f.value.trim(); });
    sending = true;
    submit.disabled = true;
    submit.textContent = TEXT.sending;
    alertBox.hidden = true;
    var slow = setTimeout(function () { wait.textContent = TEXT.slow; }, 6000);
    var to = TO[v.provincie] || DEFAULT_TO;
    send(to, v).catch(function (error) {
      // Adres nog niet geactiveerd bij FormSubmit: stuur de aanvraag naar DEFAULT_TO, zodat die niet verloren gaat.
      if (to === DEFAULT_TO || !/activat/i.test(error.message)) throw error;
      return send(DEFAULT_TO, v, to);
    }).then(function () {
      document.getElementById("demo-done-text").textContent = TEXT.done.replace(/\{(\w+)\}/g, function (_, k) { return { naam: v.voornaam, email: v.email, telefoon: v.telefoon }[k]; });
      form.hidden = true;
      done.hidden = false;
      done.querySelector("h2").focus();
    }).catch(function (error) {
      console.error("Demo-aanvraag niet verstuurd:", error.message);
      alertBox.textContent = TEXT.failed;
      alertBox.hidden = false;
    }).then(function () {
      clearTimeout(slow);
      wait.textContent = "";
      sending = false;
      submit.disabled = false;
      submit.textContent = TEXT.send;
    });
  });
})();
