/* Bloom Cafe — booking dialog
   Vanilla JavaScript is used only for the native <dialog> and the
   background inert state. The form is a front-end mockup; no data is sent. */

(() => {
  const dialog = document.getElementById('booking');
  const page = document.getElementById('page');
  const openButton = document.querySelector('[data-booking-open]');
  const form = document.getElementById('booking-form');
  const status = document.getElementById('booking-status');

  if (!dialog || !page || !openButton || !form || !status) {
    return;
  }

  if (typeof dialog.showModal !== 'function') {
    return;
  }

  const closeButtons = dialog.querySelectorAll('[data-booking-close]');
  let trigger = null;

  function hasInvalidFields() {
    return Array.from(form.elements).some((field) => {
      return field.willValidate && !field.validity.valid;
    });
  }

  function hasUserInvalidField() {
    try {
      return Boolean(form.querySelector(':user-invalid'));
    } catch (error) {
      return hasInvalidFields();
    }
  }

  function openDialog() {
    if (dialog.open) {
      return;
    }

    trigger = openButton;
    page.inert = true;
    document.body.classList.add('dialog-open');
    status.textContent = hasUserInvalidField()
      ? 'Please check the highlighted fields.'
      : 'Fields marked * are required.';

    try {
      dialog.showModal();
      dialog.scrollTop = 0;
    } catch (error) {
      page.inert = false;
      document.body.classList.remove('dialog-open');
    }
  }

  function closeDialog() {
    if (dialog.open) {
      dialog.close();
    }
  }

  openButton.addEventListener('click', openDialog);

  closeButtons.forEach((button) => {
    button.addEventListener('click', closeDialog);
  });

  dialog.addEventListener('close', () => {
    page.inert = false;
    document.body.classList.remove('dialog-open');

    if (trigger) {
      trigger.focus();
      trigger = null;
    }
  });

  form.addEventListener('invalid', (event) => {
    status.textContent = 'Please check the highlighted fields.';

    if (event.target instanceof HTMLElement) {
      event.target.setAttribute('aria-invalid', 'true');
    }
  }, true);

  form.addEventListener('input', (event) => {
    const field = event.target;

    if (!(field instanceof HTMLElement)) {
      return;
    }

    if (field.validity.valid) {
      field.removeAttribute('aria-invalid');
    }

    if (hasUserInvalidField()) {
      status.textContent = 'Please check the highlighted fields.';
    } else if (hasInvalidFields()) {
      status.textContent = 'Complete the required fields. No data will be sent.';
    } else {
      status.textContent = 'All required fields look complete. No data will be sent.';
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      return;
    }

    status.textContent = 'No data was sent. This form is a front-end mockup.';
  });
})();
