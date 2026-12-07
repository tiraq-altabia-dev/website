// Server-side SEO: per-route title/description/canonical/hreflang/Open Graph/JSON-LD + crawlable HTML fallback.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsonLd = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const BRAND = { ar: 'ترياق الطبيعة', en: 'Tiryaq Al-Tabia' };
const PAGES = {
  '': { ar: ['ترياق الطبيعة | مستحضرات طبيعية وطب تكميلي بخبرة 25 عامًا', 'ترياق الطبيعة نشاط متخصص في المستحضرات الطبيعية والطب التكميلي بخبرة 25 عامًا. مكتبة حالات، منتجات، توعية صحية، وتواصل مباشر عبر واتساب.'], en: ['Tiryaq Al-Tabia | Natural Preparations & Complementary Medicine, 25 Years of Experience', 'Tiryaq Al-Tabia is a practice in natural preparations and complementary medicine with 25 years of hands-on experience. Case library, products, health awareness and direct WhatsApp contact.'], h1: { ar: 'خبرة 25 عامًا في المستحضرات الطبيعية والطب التكميلي', en: '25 years of experience in natural preparations and complementary medicine' } },
  cases: { ar: ['مكتبة الحالات | ترياق الطبيعة', 'تصفح مكتبة الحالات التي يستقبلها ويراجعها نشاط ترياق الطبيعة: الجروح والقرح، الحروق، الجهاز الهضمي، المفاصل، الأمراض الجلدية وغيرها.'], en: ['Case Library | Tiryaq Al-Tabia', 'Browse the library of cases received and reviewed by Tiryaq Al-Tabia: wounds and ulcers, burns, digestive, joints, skin conditions and more.'], h1: { ar: 'مكتبة الحالات', en: 'Case Library' } },
  products: { ar: ['منتجاتنا | ترياق الطبيعة', 'المستحضرات الطبيعية من ترياق الطبيعة مع طريقة الاستخدام والمكونات والاحتياطات. الاستفسار عبر واتساب.'], en: ['Our Products | Tiryaq Al-Tabia', 'Natural preparations from Tiryaq Al-Tabia with usage, ingredients and precautions. Enquire via WhatsApp.'], h1: { ar: 'منتجاتنا', en: 'Our Products' } },
  articles: { ar: ['التوعية الصحية | ترياق الطبيعة', 'مقالات توعية صحية في الطب التكميلي والمستحضرات الطبيعية من ترياق الطبيعة.'], en: ['Health Awareness | Tiryaq Al-Tabia', 'Health awareness articles on complementary medicine and natural preparations from Tiryaq Al-Tabia.'], h1: { ar: 'التوعية الصحية', en: 'Health Awareness' } },
  faq: { ar: ['الأسئلة الشائعة | ترياق الطبيعة', 'إجابات عن أكثر الأسئلة شيوعًا حول نشاط ترياق الطبيعة وخدماته وطريقة التواصل.'], en: ['FAQ | Tiryaq Al-Tabia', 'Answers to the most common questions about Tiryaq Al-Tabia, its services and how to get in touch.'], h1: { ar: 'الأسئلة الشائعة', en: 'Frequently Asked Questions' } },
  about: { ar: ['من نحن | ترياق الطبيعة', 'تعرف على ترياق الطبيعة: نشاط متخصص في المستحضرات الطبيعية والطب التكميلي بخبرة عملية تمتد 25 عامًا.'], en: ['About Us | Tiryaq Al-Tabia', 'About Tiryaq Al-Tabia: a practice specialized in natural preparations and complementary medicine with 25 years of hands-on experience.'], h1: { ar: 'من نحن', en: 'About Us' } },
  experience: { ar: ['الخبرات والمسيرة | ترياق الطبيعة', 'المسيرة المهنية والشهادات والدورات لنشاط ترياق الطبيعة.'], en: ['Experience & Career | Tiryaq Al-Tabia', 'Career milestones, certificates and courses of Tiryaq Al-Tabia.'], h1: { ar: 'الخبرات والمسيرة المهنية', en: 'Experience & Career' } },
  contact: { ar: ['تواصل معنا | ترياق الطبيعة', 'تواصل مع ترياق الطبيعة عبر واتساب أو الهاتف أو نموذج الاستفسار وسنرد عليك بأقرب وقت.'], en: ['Contact Us | Tiryaq Al-Tabia', 'Contact Tiryaq Al-Tabia via WhatsApp, phone or the enquiry form and we will reply as soon as we can.'], h1: { ar: 'تواصل معنا', en: 'Contact Us' } },
  reviews: { ar: ['آراء وتقييمات | ترياق الطبيعة', 'آراء الزوار وتقييماتهم لترياق الطبيعة، وإمكانية إضافة رأيك.'], en: ['Reviews & Ratings | Tiryaq Al-Tabia', 'Visitor reviews and ratings for Tiryaq Al-Tabia, and a form to add yours.'], h1: { ar: 'آراء وتقييمات', en: 'Reviews & Ratings' } },
  privacy: { ar: ['سياسة الخصوصية | ترياق الطبيعة', 'سياسة الخصوصية لموقع ترياق الطبيعة.'], en: ['Privacy Policy | Tiryaq Al-Tabia', 'Privacy policy of the Tiryaq Al-Tabia website.'], h1: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' } },
  terms: { ar: ['الشروط والأحكام | ترياق الطبيعة', 'الشروط والأحكام لاستخدام موقع ترياق الطبيعة.'], en: ['Terms & Conditions | Tiryaq Al-Tabia', 'Terms and conditions for using the Tiryaq Al-Tabia website.'], h1: { ar: 'الشروط والأحكام', en: 'Terms & Conditions' } },
  admin: { ar: ['لوحة التحكم | ترياق الطبيعة', 'لوحة التحكم'], en: ['Admin | Tiryaq Al-Tabia', 'Admin'], h1: { ar: 'لوحة التحكم', en: 'Admin' }, noindex: true }
};
const pick = (o, base, lang) => (o[base + (lang === 'ar' ? 'Ar' : 'En')] || o[base + 'Ar'] || o[base + 'En'] || '');
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; };

function resolve(db, pathname) {
  const parts = pathname.replace(/^\/+|\/+$/g, '').split('/');
  const [page, slug] = [parts[0] || '', parts[1]];
  if (parts.length > 2) return null;
  if (PAGES[page] && !slug) return { kind: 'page', page };
  const coll = { case: 'cases', product: 'products', article: 'articles' }[page];
  if (coll && slug) { const it = db[coll].find(x => x.slug === slug && x.published !== false); return it ? { kind: page, item: it } : null; }
  return null;
}

function build(db, route, ctx) {
  const { base, lang } = ctx; const L = lang;
  const s = db.settings || {};
  const urlFor = (p, lg) => base + p + (lg === 'en' ? '?lang=en' : '');
  let p = '', title, desc, h1, type = 'website', image = base + '/og.png', ld = [], bodyHtml = '', noindex = false, crumbs = [];
  const brand = BRAND[L];
  if (!route) { p = ctx.path; title = (L === 'ar' ? 'الصفحة غير موجودة | ' : 'Page not found | ') + brand; desc = title; h1 = L === 'ar' ? 'الصفحة غير موجودة' : 'Page not found'; noindex = true; bodyHtml = '<p><a href="/">' + esc(brand) + '</a></p>'; }
  else if (route.kind === 'page') {
    const P = PAGES[route.page]; p = route.page ? '/' + route.page : '/';
    [title, desc] = P[L]; h1 = P.h1[L]; noindex = !!P.noindex;
    if (route.page === 'about' && pick(s, 'about', L)) desc = clip(pick(s, 'about', L), 160);
    if (route.page === 'privacy' || route.page === 'terms') { const v = pick(s, route.page, L); if (v) desc = clip(v, 160); }
    if (route.page === '') {
      ld.push({ '@context': 'https://schema.org', '@type': 'Organization', name: BRAND.en, alternateName: BRAND.ar, url: base + '/', logo: base + '/logo.png', email: s.email || undefined, telephone: s.phone || undefined, sameAs: ['facebook', 'instagram', 'telegram', 'youtube'].map(k => s[k]).filter(Boolean) });
      ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: brand, url: base + '/', inLanguage: ['ar', 'en'] });
      bodyHtml = '<p>' + esc(desc) + '</p><h2>' + (L === 'ar' ? 'أقسام الموقع' : 'Site sections') + '</h2><ul>' + ['cases', 'products', 'articles', 'faq', 'about', 'experience', 'reviews', 'contact'].map(k => '<li><a href="/' + k + '">' + esc(PAGES[k].h1[L]) + '</a></li>').join('') + '</ul>';
    } else if (route.page === 'cases') {
      bodyHtml = '<p>' + esc(desc) + '</p><ul>' + db.cases.filter(c => c.published !== false).map(c => '<li><a href="/case/' + esc(c.slug) + '">' + esc(pick(c, 'title', L)) + '</a></li>').join('') + '</ul>';
    } else if (route.page === 'products') {
      bodyHtml = '<p>' + esc(desc) + '</p><ul>' + db.products.filter(c => c.published !== false).map(c => '<li><a href="/product/' + esc(c.slug) + '">' + esc(pick(c, 'name', L)) + '</a></li>').join('') + '</ul>';
    } else if (route.page === 'articles') {
      bodyHtml = '<p>' + esc(desc) + '</p><ul>' + db.articles.filter(c => c.published !== false).map(c => '<li><a href="/article/' + esc(c.slug) + '">' + esc(pick(c, 'title', L)) + '</a></li>').join('') + '</ul>';
    } else if (route.page === 'faq') {
      const f = db.faqs.filter(x => x.published !== false).sort((a, b) => a.sortOrder - b.sortOrder);
      if (f.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.map(q => ({ '@type': 'Question', name: pick(q, 'question', L), acceptedAnswer: { '@type': 'Answer', text: pick(q, 'answer', L) } })) });
      bodyHtml = f.map(q => '<h2>' + esc(pick(q, 'question', L)) + '</h2><p>' + esc(pick(q, 'answer', L)) + '</p>').join('');
    } else bodyHtml = '<p>' + esc(desc) + '</p>';
    if (route.page) crumbs = [[PAGES[route.page].h1[L], p]];
  } else {
    const it = route.item; p = '/' + route.kind + '/' + it.slug; type = route.kind === 'article' ? 'article' : 'website';
    const nameBase = route.kind === 'product' ? 'name' : 'title';
    const name = pick(it, nameBase, L);
    const text = route.kind === 'case' ? (pick(it, 'summary', L) || pick(it, 'description', L)) : route.kind === 'product' ? (pick(it, 'summary', L) || pick(it, 'description', L)) : (pick(it, 'excerpt', L) || pick(it, 'body', L));
    title = name + ' | ' + brand; h1 = name;
    desc = clip(text, 160) || (L === 'ar' ? name + ' — للاستفسار تواصل معنا مباشرة عبر واتساب.' : name + ' — contact us directly on WhatsApp for enquiries.');
    if (it.image) image = it.image.startsWith('http') ? it.image : base + it.image;
    const listP = { case: 'cases', product: 'products', article: 'articles' }[route.kind];
    crumbs = [[PAGES[listP].h1[L], '/' + listP], [name, p]];
    if (route.kind === 'article') ld.push({ '@context': 'https://schema.org', '@type': 'Article', headline: name, description: desc, image: [image], datePublished: it.createdAt || undefined, author: { '@type': 'Organization', name: BRAND.en }, publisher: { '@type': 'Organization', name: BRAND.en, logo: { '@type': 'ImageObject', url: base + '/logo.png' } }, inLanguage: L, mainEntityOfPage: base + p });
    if (route.kind === 'product') ld.push({ '@context': 'https://schema.org', '@type': 'Product', name, description: desc, image: [image], brand: { '@type': 'Brand', name: BRAND.en } });
    bodyHtml = '<p>' + esc(clip(text, 600) || desc) + '</p><p><a href="/' + listP + '">' + esc(PAGES[listP].h1[L]) + '</a></p>';
  }
  if (crumbs.length) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[BRAND[L], '/'], ...crumbs].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: base + u })) });
  const canonical = urlFor(p, L);
  const head = [
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(desc) + '">',
    noindex ? '<meta name="robots" content="noindex,nofollow">' : '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta name="google-site-verification" content="WtpTachySiDhZB0FQK1xJT5lWJu_x7-atyeC-dCRyDU">',
    '<meta name="msvalidate.01" content="6F14EA6CE00238E83B915A380FF46EAB">',
    '<link rel="canonical" href="' + esc(canonical) + '">',
    noindex ? '' : '<link rel="alternate" hreflang="ar" href="' + esc(urlFor(p, 'ar')) + '"><link rel="alternate" hreflang="en" href="' + esc(urlFor(p, 'en')) + '"><link rel="alternate" hreflang="x-default" href="' + esc(urlFor(p, 'ar')) + '">',
    '<meta property="og:site_name" content="' + esc(brand) + '"><meta property="og:type" content="' + type + '"><meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(desc) + '"><meta property="og:url" content="' + esc(canonical) + '"><meta property="og:image" content="' + esc(image) + '"><meta property="og:locale" content="' + (L === 'ar' ? 'ar_AR' : 'en_US') + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + esc(title) + '"><meta name="twitter:description" content="' + esc(desc) + '"><meta name="twitter:image" content="' + esc(image) + '">',
    ...ld.map(jsonLd)
  ].join('\n');
  return { head, body: '<div class="ssr"><h1>' + esc(h1) + '</h1>' + bodyHtml + '</div>', lang: L, status: route ? 200 : 404 };
}

function sitemap(db, base) {
  const out = []; const add = (p, lastmod, prio) => out.push('<url><loc>' + esc(base + p) + '</loc>' + (lastmod ? '<lastmod>' + lastmod.slice(0, 10) + '</lastmod>' : '') + '<xhtml:link rel="alternate" hreflang="ar" href="' + esc(base + p) + '"/><xhtml:link rel="alternate" hreflang="en" href="' + esc(base + p + '?lang=en') + '"/><priority>' + prio + '</priority></url>');
  add('/', null, '1.0');
  ['cases', 'products', 'articles', 'faq', 'about', 'experience', 'reviews', 'contact', 'privacy', 'terms'].forEach(k => add('/' + k, null, '0.7'));
  db.cases.filter(c => c.published !== false).forEach(c => add('/case/' + c.slug, c.createdAt, '0.6'));
  db.products.filter(c => c.published !== false).forEach(c => add('/product/' + c.slug, c.createdAt, '0.6'));
  db.articles.filter(c => c.published !== false).forEach(c => add('/article/' + c.slug, c.createdAt, '0.6'));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + out.join('\n') + '\n</urlset>';
}
module.exports = { resolve, build, sitemap, esc };
