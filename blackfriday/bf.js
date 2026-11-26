// Black Friday portal: send the email to Google Forms, then unlock the PDF.
(() => {
  const KEY = 'mattshoss-bf-2026';
  const form = document.getElementById('bf-form');
  const email = document.getElementById('bf-email');
  const src = document.getElementById('bf-src');
  const error = document.getElementById('bf-error');
  const gate = document.getElementById('gate');
  const unlocked = document.getElementById('unlocked');
  const page = document.querySelector('.bf-page');
  const button = form.querySelector('button');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Where the visitor came from: ?src=manychat, ?src=ig, etc. Defaults to "site".
  const params = new URLSearchParams(location.search);
  const from = (params.get('src') || params.get('utm_source') || (document.referrer.includes('mattshoss.bio') ? 'site' : 'direct')).slice(0, 40);
  src.value = from;

  const unlock = (animate) => {
    const show = () => {
      gate.hidden = true;
      unlocked.hidden = false;
      page.classList.add('is-unlocked');
      if (animate && !reduce) unlocked.classList.add('is-in');
      unlocked.focus({ preventScroll: true });
    };
    if (animate && !reduce) {
      gate.classList.add('is-leaving');
      setTimeout(show, 260);
    } else show();
  };

  // Returning visitors skip the gate.
  try { if (localStorage.getItem(KEY)) unlock(false); } catch (_) {}

  const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  email.addEventListener('input', () => {
    if (!error.hidden && valid(email.value.trim())) { error.hidden = true; email.removeAttribute('aria-invalid'); }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const value = email.value.trim();
    if (!valid(value)) {
      error.hidden = false;
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Unlocking…';
    const data = new FormData(form);
    data.set('entry.171977014', value);
    try {
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body: data });
    } catch (_) {
      // Network hiccup: fall back to a native post into the hidden frame.
      try { form.submit(); } catch (__) {}
    }
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    unlock(true);
  });
})();
