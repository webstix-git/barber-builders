'use client';

import { useEffect } from 'react';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileLoader;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileLoader) {
    turnstileLoader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SRC;
      script.async = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        turnstileLoader = undefined;
        reject(new Error('Turnstile failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileLoader;
}

export default function ContactFormBehavior() {
  useEffect(() => {
    const form = document.querySelector('.contact-form');
    if (!form) return undefined;

    const alertBox = form.querySelector('.form-alert');
    const submitBtn = form.querySelector('button[type="submit"]');
    const turnstileBox = form.querySelector('#form-turnstile');
    const fields = [...form.querySelectorAll('[required]')];
    let submitted = false;
    let sending = false;
    let widgetId;
    let disposed = false;

    form.noValidate = true;

    if (TURNSTILE_SITE_KEY && turnstileBox) {
      loadTurnstile()
        .then((turnstile) => {
          if (disposed) return;
          widgetId = turnstile.render(turnstileBox, { sitekey: TURNSTILE_SITE_KEY, theme: 'light' });
        })
        .catch(() => {});
    }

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

    const showMessage = (message) => {
      // Rewriting identical text would make screen readers re-announce the alert on every keystroke.
      if (alertBox.textContent !== message) alertBox.textContent = message;
      alertBox.hidden = false;
    };

    const getFieldLabel = (field) => {
      const label = form.querySelector(`label[for="${field.id}"]`);
      if (label) {
        return label.textContent.replace(/\*/g, '').trim();
      }
      return field.name || field.id;
    };

    const formatList = (items) => {
      if (items.length === 1) return items[0];
      return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
    };

    const showAlert = (invalid) => {
      if (!invalid.length) {
        alertBox.hidden = true;
        return;
      }
      const names = invalid.map(getFieldLabel);
      showMessage(`Please fill: ${formatList(names)}.`);
    };

    const onSubmit = async (event) => {
      event.preventDefault();
      if (sending) return;
      submitted = true;
      const invalid = fields.filter((field) => !check(field));
      showAlert(invalid);
      if (invalid.length) {
        invalid[0].focus({ preventScroll: true });
        alertBox.scrollIntoView({ block: 'center' });
        return;
      }

      const payload = Object.fromEntries(new FormData(form));
      if (TURNSTILE_SITE_KEY && !payload['cf-turnstile-response']) {
        showMessage('Please complete the security check before sending.');
        alertBox.scrollIntoView({ block: 'center' });
        return;
      }

      sending = true;
      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        location.href = '/thank-you';
      } catch {
        sending = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
        // Turnstile tokens are single-use, so a failed attempt needs a fresh challenge.
        if (widgetId !== undefined) window.turnstile?.reset(widgetId);
        showMessage("Sorry, we couldn't send your message right now. Please try again or call 715-828-7780.");
        alertBox.scrollIntoView({ block: 'center' });
      }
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
      disposed = true;
      if (widgetId !== undefined) window.turnstile?.remove(widgetId);
      form.removeEventListener('submit', onSubmit);
      fieldHandlers.forEach((remove) => remove());
    };
  }, []);

  return null;
}
