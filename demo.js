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

  // Eigen keuzelijst in de stijl van de site. De gewone <select> blijft (onzichtbaar) de waarde bewaren.
  form.querySelectorAll("select").forEach(function (select) {
    var label = form.querySelector('label[for="' + select.id + '"]'), options = Array.prototype.slice.call(select.options, 1);
    var box = document.createElement("div"), button = document.createElement("button"), list = document.createElement("ul");
    var active = 0, typed = "", typedAt = 0;
    label.id = select.id + "-label";
    box.className = "pick";
    button.type = "button";
    button.id = select.id + "-button";
    list.id = select.id + "-list";
    list.hidden = true;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-labelledby", label.id);
    Object.entries({ role: "combobox", "aria-haspopup": "listbox", "aria-expanded": "false", "aria-controls": list.id, "aria-labelledby": label.id + " " + button.id, "aria-describedby": select.id + "-error", "aria-required": "true" }).forEach(function (a) { button.setAttribute(a[0], a[1]); });
    var items = options.map(function (option, i) {
      var item = document.createElement("li");
      item.id = select.id + "-" + i;
      item.textContent = option.textContent;
      item.setAttribute("role", "option");
      item.addEventListener("click", function () { choose(i); });
      item.addEventListener("pointermove", function () { if (active !== i) mark(i); });
      return list.appendChild(item);
    });
    select.before(box);
    box.append(button, list, select);
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");

    function sync() {
      var index = select.selectedIndex - 1;
      button.textContent = select.options[Math.max(select.selectedIndex, 0)].textContent;
      button.classList.toggle("empty", index < 0);
      items.forEach(function (item, i) { item.setAttribute("aria-selected", i === index ? "true" : "false"); });
    }
    function mark(i, scroll) {
      active = Math.max(0, Math.min(items.length - 1, i));
      items.forEach(function (item, n) { item.classList.toggle("active", n === active); });
      button.setAttribute("aria-activedescendant", items[active].id);
      if (scroll) items[active].scrollIntoView({ block: "nearest" });
    }
    function toggle(open) {
      list.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      if (open) { mark(Math.max(select.selectedIndex - 1, 0), true); list.scrollIntoView({ block: "nearest" }); }
      else button.removeAttribute("aria-activedescendant");
    }
    function choose(i) {
      select.selectedIndex = i + 1;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      sync();
      toggle(false);
      button.focus();
    }
    button.addEventListener("click", function () { toggle(list.hidden); });
    button.addEventListener("keydown", function (e) {
      var open = !list.hidden, move = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 }[e.key];
      if (move !== undefined) { e.preventDefault(); if (open) mark(move, true); else toggle(true); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (open) choose(active); else toggle(true); }
      else if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); toggle(false); }
      else if (e.key === "Tab" && open) choose(active);
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typed = (Date.now() - typedAt < 700 ? typed : "") + e.key.toLowerCase();
        typedAt = Date.now();
        var hit = items.findIndex(function (item) { return item.textContent.toLowerCase().indexOf(typed) === 0; });
        if (!open) toggle(true);
        if (hit >= 0) mark(hit, true);
      }
    });
    list.addEventListener("pointerdown", function (e) { e.preventDefault(); }); // houd de focus op de knop
    button.addEventListener("blur", function () { toggle(false); });
    select.addEventListener("focus", function () { button.focus(); }); // label of foutmelding wijst naar de select
    new MutationObserver(function () { button.setAttribute("aria-invalid", select.getAttribute("aria-invalid") || "false"); }).observe(select, { attributes: true, attributeFilter: ["aria-invalid"] });
    form.addEventListener("reset", function () { setTimeout(sync); });
    sync();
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
