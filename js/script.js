(function () {
  var TO = "ramon.tarragona@h10hotels.com";
  var CC = "gemmaespelt@h10hotels.com";

  var T = {
    en: {
      subject: "H10 cage-free egg progress report",
      body: function (name) {
        return "Dear Mr Tarragona,\n\n" +
          "In 2024, H10 Hotels committed to using 100% cage-free eggs in all its hotels worldwide by the end of 2025. Animal welfare matters to me, and I take commitments like this into account when choosing where to stay, so I would very much like to know whether H10 has met this goal.\n\n" +
          "Could you please publish a progress report, for example in your next Stay Green update?\n\n" +
          "Thank you for your time.\n\n" +
          "Kind regards,\n" + (name || "[Your name]");
      },
      nameLabel: "Your name (optional)", namePh: "e.g. Anna Schmidt",
      to: "To:", subj: "Subject:", send: "Send the email",
      copyText: "Copy email text", copyAddr: "Copy addresses",
      copiedText: "Email text copied.", copiedAddr: "Addresses copied.",
      copyFail: "Couldn't copy automatically. Please select the text and copy it by hand.",
      fallback: "Email app didn't open? Copy the addresses and the text, and paste them into a new email yourself.",
      privacy: "Nothing you type here is saved or sent anywhere. The email goes from your own account, and only if you press send.",
      title: "Ask H10 Hotels for its cage-free egg report"
    },
    es: {
      subject: "Informe de progreso de H10 sobre huevos libres de jaula",
      body: function (name) {
        return "Estimado Sr. Tarragona:\n\n" +
          "En 2024, H10 Hotels se comprometió a utilizar un 100 % de huevos de gallinas libres de jaula en todos sus hoteles del mundo antes de que finalizara 2025. El bienestar animal es importante para mí y tengo en cuenta compromisos como este a la hora de elegir dónde alojarme, por lo que me gustaría mucho saber si H10 ha cumplido este objetivo.\n\n" +
          "¿Podrían publicar un informe de progreso, por ejemplo en su próxima actualización de Stay Green?\n\n" +
          "Muchas gracias por su atención.\n\n" +
          "Un cordial saludo,\n" + (name || "[Su nombre]");
      },
      nameLabel: "Tu nombre (opcional)", namePh: "p. ej. Laura García",
      to: "Para:", subj: "Asunto:", send: "Enviar el correo",
      copyText: "Copiar el texto", copyAddr: "Copiar las direcciones",
      copiedText: "Texto copiado.", copiedAddr: "Direcciones copiadas.",
      copyFail: "No se ha podido copiar automáticamente. Selecciona el texto y cópialo a mano.",
      fallback: "¿No se abrió tu aplicación de correo? Copia las direcciones y el texto y pégalos tú en un correo nuevo.",
      privacy: "Nada de lo que escribas aquí se guarda ni se envía. El correo sale de tu propia cuenta y solo si pulsas enviar.",
      title: "Pide a H10 Hotels su informe sobre huevos libres de jaula"
    }
  };
  // German page, English email
  T.de = {
    subject: T.en.subject,
    body: T.en.body,
    nameLabel: "Dein Name (optional)", namePh: "z. B. Anna Schmidt",
    to: "An:", subj: "Betreff:", send: "E-Mail senden",
    copyText: "E-Mail-Text kopieren", copyAddr: "Adressen kopieren",
    copiedText: "E-Mail-Text kopiert.", copiedAddr: "Adressen kopiert.",
    copyFail: "Automatisches Kopieren hat nicht geklappt. Bitte markiere den Text und kopiere ihn von Hand.",
    fallback: "Mail-App hat sich nicht geöffnet? Kopiere Adressen und Text und füge sie selbst in eine neue E-Mail ein.",
    privacy: "Nichts, was du hier eingibst, wird gespeichert oder verschickt. Die E-Mail geht von deinem eigenen Konto aus, und nur, wenn du auf Senden tippst.",
    title: "Frag H10 Hotels nach seinem Käfigfrei-Bericht"
  };

  var lang = "en";
  var $ = function (id) { return document.getElementById(id); };

  function mailto() {
    var t = T[lang];
    var q = "subject=" + encodeURIComponent(t.subject) +
            "&body=" + encodeURIComponent(t.body($("name").value.trim()));
    if (CC) q += "&cc=" + encodeURIComponent(CC);
    return "mailto:" + TO + "?" + q;
  }

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    $("intro-en").hidden = lang !== "en";
    $("intro-es").hidden = lang !== "es";
    $("intro-de").hidden = lang !== "de";
    $("footer-de").hidden = lang !== "de";
    $("btn-de").setAttribute("aria-pressed", String(lang === "de"));
    $("footer-en").hidden = lang !== "en";
    $("footer-es").hidden = lang !== "es";
    $("btn-en").setAttribute("aria-pressed", String(lang === "en"));
    $("btn-es").setAttribute("aria-pressed", String(lang === "es"));
    $("name-label").textContent = t.nameLabel;
    $("name").placeholder = t.namePh;
    $("to-label").textContent = t.to;
    $("subj-label").textContent = t.subj;
    $("to-addr").textContent = TO + (CC ? " (CC: " + CC + ")" : "");
    $("subj").textContent = t.subject;
    $("body").textContent = t.body($("name").value.trim());
    $("mail").textContent = t.send;
    $("mail").href = mailto();
    $("copy-text").textContent = t.copyText;
    $("copy-addr").textContent = t.copyAddr;
    $("fallback-note").textContent = t.fallback;
    $("privacy").textContent = t.privacy;
    $("status").textContent = "";
  }

  function copy(text, okMsg) {
    var t = T[lang];
    try {
      navigator.clipboard.writeText(text).then(
        function () { $("status").textContent = okMsg; },
        function () { $("status").textContent = t.copyFail; }
      );
    } catch (e) {
      $("status").textContent = t.copyFail;
    }
  }

  $("btn-en").addEventListener("click", function () { lang = "en"; render(); });
  $("btn-es").addEventListener("click", function () { lang = "es"; render(); });
  $("btn-de").addEventListener("click", function () { lang = "de"; render(); });
  $("name").addEventListener("input", function () {
    $("body").textContent = T[lang].body($("name").value.trim());
    $("mail").href = mailto();
  });
  $("copy-text").addEventListener("click", function () {
    var t = T[lang];
    copy(t.subject + "\n\n" + t.body($("name").value.trim()), t.copiedText);
  });
  $("copy-addr").addEventListener("click", function () {
    copy(TO + (CC ? ", " + CC : ""), T[lang].copiedAddr);
  });

  render();
})();
