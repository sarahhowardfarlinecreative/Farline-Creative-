/* Enquiry form: checks the three required fields, then sends to the form
   service set in data-endpoint. Until that is set (or away from the real
   site), pressing Send shows the thank-you message without sending. */
{
  const form = document.getElementById('enquiry');
  if (form) {
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const done = document.getElementById('enquiry-done');
    const EMAIL = 'hello@farlinecreative.com';

    const rules = {
      name: v => v.trim() ? '' : 'Add your name so Sarah knows who to reply to.',
      email: v => {
        const t = v.trim();
        if (!t) return 'Add your email address so Sarah can reply.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? '' : 'Check your email address. It looks incomplete.';
      },
      message: v => v.trim().length >= 10 ? '' : "Tell us a little about what you're working on."
    };

    const check = name => {
      const field = form.elements[name];
      const message = rules[name](field.value);
      const error = document.getElementById('e-' + name);
      error.textContent = message;
      error.hidden = !message;
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      return !message;
    };

    Object.keys(rules).forEach(name => {
      const field = form.elements[name];
      field.addEventListener('blur', () => { if (field.value) check(name); });
      field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') check(name); });
    });

    const showDone = preview => {
      const first = form.elements.name.value.trim().split(/\s+/)[0] || '';
      done.querySelector('.who').textContent = first ? ', ' + first : '';
      done.querySelector('.preview-note').hidden = !preview;
      form.hidden = true;
      done.hidden = false;
      done.focus();
    };

    form.addEventListener('submit', async event => {
      event.preventDefault();
      status.textContent = '';
      if (form.elements._gotcha.value) return;

      const ok = Object.keys(rules).map(check).every(Boolean);
      if (!ok) {
        status.textContent = 'Some details need a look before this can send.';
        const first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }

      const endpoint = form.dataset.endpoint;
      const onSite = /(^|\.)farlinecreative\.com$|\.pages\.dev$/.test(location.hostname);
      if (!endpoint || !onSite) { showDone(true); return; }

      button.disabled = true;
      button.textContent = 'Sending…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Not sent');
        showDone(false);
      } catch (error) {
        button.disabled = false;
        button.textContent = 'Send message';
        status.textContent = "Your message didn't send. Check your connection and try again, or email " + EMAIL + '.';
      }
    });
  }
}
