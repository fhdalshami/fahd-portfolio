const KEY = 'portfolio-language';
const translatable = new Set([
  'browser_title', 'site_name', 'hero_title', 'hero_lead', 'hero_cta1', 'hero_cta2',
  'about_p1', 'about_p2', 'contact_title', 'contact_text', 'footer_text', 'job_title',
  'company', 'card_greeting', 'location', 'title', 'subtitle', 'description',
  'link_label', 'degree', 'institution', 'name',
]);

const copy = {
  home: ['Home', 'الرئيسية'],
  themeToggle: ['Toggle light / dark mode', 'التبديل بين الوضع الفاتح والداكن'],
  menu: ['Menu', 'القائمة'],
  loadError: ['Content couldn’t be loaded. Please refresh the page.', 'تعذّر تحميل المحتوى. يرجى تحديث الصفحة.'],
  skills: ['Skills', 'المهارات'],
  name: ['Name', 'الاسم'],
  email: ['Email', 'البريد الإلكتروني'],
  message: ['Message', 'الرسالة'],
  send: ['Send message', 'إرسال الرسالة'],
  cardToggle: ['Show my card', 'عرض بطاقتي'],
  linkCV: ['Download CV', 'تنزيل السيرة الذاتية'],
  idwrap: ['Contact card', 'بطاقة التواصل'],
  cardClose: ['Close', 'إغلاق'],
  cardShare: ['Share card as image', 'مشاركة البطاقة كصورة'],
  cardSave: ['Save card as image', 'حفظ البطاقة كصورة'],
  present: ['Present', 'الآن'],
  open: ['Open', 'فتح'],
  imageSaved: ['Image saved', 'تم حفظ الصورة'],
  shareFailed: ['Could not share', 'تعذّرت مشاركة الصورة'],
  invalid: ['Please check all fields.', 'يرجى التحقق من جميع الحقول.'],
  unavailable: ['The form is not available right now.', 'نموذج التواصل غير متاح الآن.'],
  sending: ['Sending…', 'جارٍ الإرسال…'],
  sent: ['Thanks! Your message was sent.', 'شكرًا لك! تم إرسال رسالتك.'],
  failed: ['Could not send your message.', 'تعذّر إرسال رسالتك.'],
  emailInstead: [' Email me at ', ' يمكنك مراسلتي عبر '],
  copied: ['Email copied', 'تم نسخ البريد الإلكتروني'],
};

const sectionTitles = {
  about: 'نبذة عني',
  projects: 'المشاريع',
  experience: 'الخبرات',
  education: 'التعليم',
  certifications: 'الشهادات',
  contact: 'التواصل',
};

const settingsDefaults = {
  site_name: 'فهد الشامي',
  browser_title: 'فهد الشامي | مطوّر iOS و.NET',
  hero_cta1: 'الخبرات',
  hero_cta2: 'تواصل معي',
  contact_title: 'تواصل معي',
};

export const isArabic = () => document.documentElement.lang === 'ar';
export const t = (key) => copy[key][Number(isArabic())];

function localizeRow(row, defaults = {}) {
  const localized = { ...row };
  const translated = new Set();
  for (const [key, value] of Object.entries(row)) {
    const field = key.slice(0, -3);
    if (key.endsWith('_ar') && translatable.has(field) && typeof value === 'string' && value.trim()) {
      localized[field] = value;
      translated.add(field);
    }
  }
  for (const [key, value] of Object.entries(defaults)) {
    if (row[key] && !translated.has(key)) localized[key] = value;
  }
  return localized;
}

export function localizeContent(data) {
  if (!isArabic()) return data;
  return Object.fromEntries(Object.entries(data).map(([table, rows]) => {
    if (!rows) return [table, rows];
    if (table === 'settings') return [table, localizeRow(rows, settingsDefaults)];
    return [table, rows.map((row) => localizeRow(row,
      table === 'sections' && sectionTitles[row.key] ? { title: sectionTitles[row.key] } : {}))];
  }));
}

export function initLanguage(onChange) {
  const root = document.documentElement;
  const button = document.getElementById('languageToggle');

  function apply(language) {
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    button.lang = isArabic() ? 'en' : 'ar';
    button.textContent = isArabic() ? 'English' : 'العربية';
    button.setAttribute('aria-label', isArabic() ? 'Switch to English' : 'التبديل إلى العربية');
    document.querySelectorAll('[data-copy]').forEach((node) => {
      node.textContent = t(node.dataset.copy);
    });
    document.querySelectorAll('[data-copy-label]').forEach((node) => {
      const label = t(node.dataset.copyLabel);
      node.setAttribute('aria-label', label);
      if (node.hasAttribute('title')) node.title = label;
    });
    document.title = isArabic() ? settingsDefaults.browser_title : 'Portfolio';
    onChange();
  }

  let language = 'en';
  try { if (localStorage.getItem(KEY) === 'ar') language = 'ar'; } catch { /* Storage is optional. */ }
  apply(language);
  button.addEventListener('click', () => {
    const next = isArabic() ? 'en' : 'ar';
    try { localStorage.setItem(KEY, next); } catch { /* Storage is optional. */ }
    apply(next);
  });
}
