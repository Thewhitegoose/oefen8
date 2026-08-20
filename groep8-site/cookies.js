// Cookie / localStorage consent banner
const COOKIE_CONSENT_KEY = 'groep8-cookie-consent';

function hasCookieConsent() {
  return localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted';
}

function acceptCookies() {
  localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
  document.getElementById('cookie-banner')?.classList.add('hidden');
}

function initCookieBanner(getText) {
  if (hasCookieConsent()) return;

  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  banner.classList.remove('hidden');
  document.getElementById('cookie-accept')?.addEventListener('click', acceptCookies);

  if (typeof getText === 'function') {
    banner.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = getText(key);
      if (text) el.textContent = text;
    });
  }
}
