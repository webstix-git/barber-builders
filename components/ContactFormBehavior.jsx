'use client';

import { useEffect } from 'react';

export default function ContactFormBehavior() {
  useEffect(() => {
    const form = document.querySelector('.contact-form');
    if (!form) return undefined;

    const alertBox = form.querySelector('.form-alert');
    const fields = [...form.querySelectorAll('[required]')];
    let submitted = false;
    let redirectTimer;

    form.noValidate = true;

    // Service page links pass ?project=... so the matching project type is preselected.
    const project = new URLSearchParams(location.search).get('project');
    const projectSelect = form.querySelector('#project');
    if (project && projectSelect) {
      const option = [...projectSelect.options].find((o) => o.text === project);
      if (option) projectSelect.value = option.value;
    }

    const check = (field) => {
      const valid = field.checkValidity();
      if (valid) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      } else {
        field.setAttribute('aria-invalid', 'true');
        if (alertBox.id) field.setAttribute('aria-describedby', alertBox.id);
      }
      return valid;
    };

    const showAlert = (invalid) => {
      if (!invalid.length) {
        alertBox.hidden = true;
        return;
      }
      const message = 'Please fill: Name, Email, Phone number, Project Type and About Your Project.';
      // Rewriting identical text would make screen readers re-announce the alert on every keystroke.
      if (alertBox.textContent !== message) alertBox.textContent = message;
      alertBox.hidden = false;
    };

    const onSubmit = (event) => {
      submitted = true;
      const invalid = fields.filter((field) => !check(field));
      showAlert(invalid);
      if (!invalid.length) {
        // The mailto action hands the message to the email app without leaving the page, so show the thank-you page next.
        redirectTimer = setTimeout(() => {
          location.href = '/thank-you';
        }, 600);
        return;
      }
      event.preventDefault();
      invalid[0].focus({ preventScroll: true });
      alertBox.scrollIntoView({ block: 'center' });
    };

    form.addEventListener('submit', onSubmit);

    const fieldHandlers = fields.map((field) => {
      const update = () => {
        if (!submitted) return;
        check(field);
        showAlert(fields.filter((f) => !f.checkValidity()));
      };
      field.addEventListener('input', update);
      field.addEventListener('change', update);
      return () => {
        field.removeEventListener('input', update);
        field.removeEventListener('change', update);
      };
    });

    return () => {
      clearTimeout(redirectTimer);
      form.removeEventListener('submit', onSubmit);
      fieldHandlers.forEach((remove) => remove());
    };
  }, []);

  return null;
}
