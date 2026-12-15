/* Chris's Pool Service: site behavior.
   The two settings below are the only things you need to fill in here. */
const CONFIG = {
  // TODO: paste the Formspree endpoint, e.g. 'https://formspree.io/f/abcdefgh'
  formspreeEndpoint: '',
  // TODO: Chris's Venmo username, without the @, e.g. 'chris-hill-12'
  venmoUsername: '',
};

const PHONE = '916.225.4143';

function show(el, text) {
  el.textContent = text;
  el.classList.add('on');
}

/* Pay with Venmo */
const payBtn = document.getElementById('pay-btn');
const payMsg = document.getElementById('pay-msg');
if (CONFIG.venmoUsername) {
  payBtn.href = 'https://venmo.com/u/' + encodeURIComponent(CONFIG.venmoUsername);
  payBtn.target = '_blank';
  payBtn.rel = 'noopener';
} else {
  payBtn.addEventListener('click', function (e) {
    e.preventDefault();
    show(payMsg, 'The Venmo link is not set up yet. Call or text me at ' + PHONE + '.');
  });
}

/* Request form, delivered to Chris's email by Formspree */
const form = document.getElementById('request-form');
const formMsg = document.getElementById('request-msg');
const sendBtn = document.getElementById('r-send');

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  const name = document.getElementById('r-name');
  const phone = document.getElementById('r-phone');

  if (!name.value.trim() || !phone.value.trim()) {
    show(formMsg, 'Add your name and phone so I can reach you.');
    (name.value.trim() ? phone : name).focus();
    return;
  }
  if (!CONFIG.formspreeEndpoint) {
    show(formMsg, 'This form is not connected yet. Call or text me at ' + PHONE + '.');
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  try {
    const res = await fetch(CONFIG.formspreeEndpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error('Formspree answered ' + res.status);
    form.reset();
    show(formMsg, 'Thanks! Your request is on its way. I will get back to you to set a time.');
  } catch (err) {
    console.error(err);
    show(formMsg, 'That did not send. Please try again, or call or text me at ' + PHONE + '.');
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send request';
  }
});

/* Highlight the bottom tab for the section on screen */
const tabs = Array.from(document.querySelectorAll('.tabs a'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      tabs.forEach(function (t) {
        t.classList.toggle('on', t.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['home', 'services', 'request', 'pay'].forEach(function (id) {
    io.observe(document.getElementById(id));
  });
}

/* "Add to home screen" bar: shown only when this phone can actually install the site */
const installBar = document.getElementById('install');
const installText = document.getElementById('install-text');
const installBtn = document.getElementById('install-btn');
const alreadyInstalled = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let installPrompt = null;

// Android and desktop Chrome: the browser hands us an install prompt to trigger from a button
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  installPrompt = e;
  installText.textContent = "Keep Chris's Pool Service one tap away.";
  installBtn.hidden = false;
  installBar.hidden = false;
});
installBtn.addEventListener('click', async function () {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBar.hidden = true;
});
// iPhone and iPad have no install button, so show the two taps instead
if (!alreadyInstalled && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
  installText.textContent = "Keep Chris's Pool Service one tap away: tap Share, then Add to Home Screen.";
  installBar.hidden = false;
}

/* Service worker: lets the site install to a phone's home screen and open offline */
const onMyComputer = ['localhost', '127.0.0.1'].includes(location.hostname);
if ('serviceWorker' in navigator) {
  if (onMyComputer) {
    // While building with Live Server, switch the offline copy off so every save shows up right away
    navigator.serviceWorker.getRegistrations().then(function (regs) { regs.forEach(function (r) { r.unregister(); }); });
    if (window.caches) caches.keys().then(function (keys) { keys.forEach(function (k) { caches.delete(k); }); });
  } else {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(console.error);
    });
  }
}
