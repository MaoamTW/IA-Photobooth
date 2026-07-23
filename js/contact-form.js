// ============================================================
// Formulaire de contact : validation des champs, puis redirection
// vers l'application mail du visiteur avec un message pré-rempli
// contenant toutes les informations. Aucun serveur, aucun service
// externe : l'e-mail part depuis la messagerie du visiteur lui-même.
// ============================================================
(function () {
  // ⚠️ À COMPLÉTER : adresse e-mail qui doit recevoir les demandes
  // (adresse des parents). Remplacer la valeur ci-dessous puis
  // enregistrer le fichier — aucune autre modification n'est nécessaire.
  const CONTACT_EMAIL = 'contact@a-completer.fr';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const successPanel = document.getElementById('contact-success');
  const resetBtn = document.getElementById('contact-reset');
  const dateField = document.getElementById('field-event-date');
  const mailtoFallback = document.getElementById('contact-mailto-fallback');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SWITCH_DELAY = prefersReducedMotion ? 0 : 260;

  // Empêche de sélectionner une date d'événement déjà passée
  if (dateField) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dateField.min = today.toISOString().split('T')[0];
  }

  // Règles de validation par champ : renvoie un message d'erreur,
  // ou une chaîne vide si le champ est valide.
  const validators = {
    'field-first-name': function (input) {
      const value = input.value.trim();
      if (!value) return 'Merci d\u2019indiquer votre prénom.';
      if (value.length < 2) return 'Le prénom doit contenir au moins 2 caractères.';
      return '';
    },
    'field-last-name': function (input) {
      const value = input.value.trim();
      if (!value) return 'Merci d\u2019indiquer votre nom.';
      if (value.length < 2) return 'Le nom doit contenir au moins 2 caractères.';
      return '';
    },
    'field-phone': function (input) {
      const value = input.value.trim();
      if (!value) return 'Merci d\u2019indiquer un numéro de téléphone.';
      const digitsOnly = value.replace(/[\s.\-]/g, '');
      const isValidFrPhone = /^(?:\+33|0)[1-9]\d{8}$/.test(digitsOnly);
      if (!isValidFrPhone) return 'Merci de vérifier le format du numéro (ex. 06 12 34 56 78).';
      return '';
    },
    'field-email': function (input) {
      const value = input.value.trim();
      if (!value) return 'Merci d\u2019indiquer une adresse e-mail.';
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!isValidEmail) return 'Merci de vérifier le format de l\u2019adresse e-mail.';
      return '';
    },
    'field-event-date': function (input) {
      const value = input.value;
      if (!value) return 'Merci d\u2019indiquer la date de l\u2019événement.';
      const selected = new Date(value + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) return 'La date de l\u2019événement ne peut pas être dans le passé.';
      return '';
    }
  };

  function showError(input, message) {
    const field = input.closest('.form-field');
    const errorEl = document.getElementById('error-' + input.id.replace('field-', ''));
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function validateInput(input) {
    const validate = validators[input.id];
    if (!validate) return true;
    const message = validate(input);
    showError(input, message);
    return message === '';
  }

  // Validation en direct : on efface/actualise l'erreur au fur et à
  // mesure que la personne corrige un champ.
  Object.keys(validators).forEach(function (id) {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('blur', function () { validateInput(input); });
    input.addEventListener('input', function () {
      if (input.closest('.form-field').classList.contains('has-error')) {
        validateInput(input);
      }
    });
  });

  function showSuccessPanel() {
    form.classList.add('is-hiding');
    window.setTimeout(function () {
      form.hidden = true;
      form.classList.remove('is-hiding');
      if (!successPanel) return;
      successPanel.hidden = false;
      // Force le navigateur à prendre en compte l'état initial (invisible)
      // avant d'ajouter la classe qui déclenche la transition d'entrée.
      void successPanel.offsetWidth;
      successPanel.classList.add('is-visible');
      successPanel.focus();
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, SWITCH_DELAY);
  }

  function showFormAgain() {
    if (successPanel) successPanel.classList.remove('is-visible');
    window.setTimeout(function () {
      if (successPanel) successPanel.hidden = true;
      form.classList.add('is-hiding');
      form.hidden = false;
      void form.offsetWidth;
      form.classList.remove('is-hiding');
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, SWITCH_DELAY);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    let isFormValid = true;
    let firstInvalidInput = null;

    Object.keys(validators).forEach(function (id) {
      const input = document.getElementById(id);
      if (!input) return;
      const valid = validateInput(input);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidInput) firstInvalidInput = input;
      }
    });

    if (!isFormValid) {
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    // Toutes les infos du formulaire + date/heure d'envoi de la demande
    const firstName = document.getElementById('field-first-name').value.trim();
    const lastName = document.getElementById('field-last-name').value.trim();
    const phone = document.getElementById('field-phone').value.trim();
    const email = document.getElementById('field-email').value.trim();
    const eventDateValue = document.getElementById('field-event-date').value;

    const eventDateFormatted = new Date(eventDateValue + 'T00:00:00')
      .toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
    const sentAtFormatted = new Date().toLocaleString('fr-FR', {
      day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    const subject = 'Nouvelle demande de contact — ' + firstName + ' ' + lastName;
    const body = [
      'Prénom : ' + firstName,
      'Nom : ' + lastName,
      'Téléphone : ' + phone,
      'E-mail : ' + email,
      'Date de l\u2019événement : ' + eventDateFormatted,
      'Date et heure d\u2019envoi de la demande : ' + sentAtFormatted
    ].join('\n');

    const mailtoUrl = 'mailto:' + CONTACT_EMAIL
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);

    // Lien de secours, au cas où l'application mail ne s'ouvrirait pas
    // automatiquement (ex. sur certains navigateurs mobiles/webmail).
    if (mailtoFallback) mailtoFallback.href = mailtoUrl;

    window.location.href = mailtoUrl;

    showSuccessPanel();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      Object.keys(validators).forEach(function (id) {
        const input = document.getElementById(id);
        if (input) showError(input, '');
      });
      showFormAgain();
    });
  }
})();
