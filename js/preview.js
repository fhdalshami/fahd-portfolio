/* Let the extracted portfolio show its bilingual introduction when opened from disk. */
if (location.protocol === 'file:') {
  const root = document.documentElement;
  const toggle = document.getElementById('languageToggle');

  function showLanguage(language) {
    const arabic = language === 'ar';
    root.lang = language;
    root.dir = arabic ? 'rtl' : 'ltr';
    toggle.lang = arabic ? 'en' : 'ar';
    toggle.textContent = arabic ? 'English' : 'العربية';
    toggle.setAttribute('aria-label', arabic ? 'Switch to English' : 'التبديل إلى العربية');
    document.title = arabic ? 'فهد الشامي | مطوّر iOS و.NET' : 'Fahd Al-Shami | Portfolio';
  }

  let language = 'en';
  try { if (localStorage.getItem('portfolio-language') === 'ar') language = 'ar'; } catch {}
  showLanguage(language);
  document.body.classList.remove('is-loading');
  document.querySelector('.navbar-toggler').classList.add('d-none');
  toggle.addEventListener('click', () => {
    const next = root.lang === 'ar' ? 'en' : 'ar';
    showLanguage(next);
    try { localStorage.setItem('portfolio-language', next); } catch {}
  });
}
