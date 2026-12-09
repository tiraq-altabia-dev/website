/* Tiryaq Al-Tabia — frontend app (vanilla JS, bilingual AR/EN with RTL/LTR) */
'use strict';
const T = {
  ar: { askAbout:'للاستفسار عن هذه الحالة تواصل معنا مباشرة.', stat1:'عامًا من الخبرة', stat2:'تصنيفًا', stat3:'حالة في المكتبة', stat4:'سؤالًا شائعًا', howTitle:'كيف نخدمك', how1t:'أرسل حالتك', how1d:'اكتب وصف المشكلة وبيانات التواصل عبر النموذج أو واتساب.', how2t:'نراجعها', how2d:'نراجع ما أرسلته ونقدّم معلومات واضحة بلا وعود علاجية.', how3t:'نرد عليك', how3d:'نتواصل معك مباشرة بالمعلومات المناسبة لحالتك.', ctaTitle:'عندك استفسار؟', ctaText:'تواصل معنا الآن وسنرد عليك بأقرب وقت.', sent:'تم إرسال رسالتك، شكرًا لك.', notFound:'الصفحة غير موجودة', backHome:'العودة للرئيسية', adminLogin:'دخول الإدارة', privacyDefault:'نحترم خصوصيتك. نجمع فقط الاسم ورقم الهاتف ووصف الحالة الذي ترسله لنا عبر النموذج أو واتساب بغرض الرد عليك. لا نبيع بياناتك ولا نشاركها مع أي طرف آخر إلا بموافقتك أو بما يوجبه النظام.\nلا تُنشر صور الحالات إلا بموافقة صاحبها الصريحة.\nيمكنك طلب حذف بياناتك في أي وقت عبر التواصل معنا.', termsDefault:'الموقع ليس تشخيصًا طبيًا، ولا وعدًا أو ضمانًا بأي نتيجة علاجية.\nالمنتجات والمستحضرات لا تغني عن مراجعة الطبيب، ويجب استشارته خصوصًا للحوامل والمرضعات والأطفال ومن يتناولون أدوية.\nالاستفسار والطلب يتمان عبر واتساب أو الهاتف، ولا يوجد دفع إلكتروني على الموقع.\nنحتفظ بحق تعديل المحتوى والشروط في أي وقت.', brand:'ترياق الطبيعة', home:'الرئيسية', cases:'مكتبة الحالات', products:'منتجاتنا', articles:'التوعية الصحية', experience:'الخبرات والمسيرة', faq:'الأسئلة الشائعة', about:'من نحن', admin:'لوحة التحكم', contact:'تواصل معنا',
    heroTitle:'خبرة <span class="grad">25 عامًا</span> في المستحضرات الطبيعية والطب التكميلي', heroLead:'ترياق الطبيعة نشاط متخصص يعرض الحالات التي يستقبلها ويراجعها، ومنتجاته، ومقالات التوعية الصحية — بمعلومات واضحة وبلا وعود علاجية.', badge:'خبرة عملية 25 عامًا',
    explore:'استكشف مكتبة الحالات', wa:'تواصل عبر واتساب', featuredCases:'أبرز الحالات والخدمات', featuredProducts:'منتجات مختارة', latestArticles:'أحدث المقالات التوعوية', faqPreview:'أسئلة شائعة', viewAll:'عرض الكل', details:'عرض التفاصيل',
    searchPh:'ابحث في الحالات…', allCats:'كل التصنيفات', before:'قبل', sensTitle:'صورة طبية حساسة', sensTap:'اضغط لعرض الصورة', during:'أثناء', after:'بعد', noPhotos:'لا توجد صور منشورة لهذه الحالة بعد — الصور تُنشر فقط بموافقة أصحابها.', related:'حالات ذات صلة', share:'مشاركة', askAbout:'استفسر عن هذه الحالة',
    noGuarantee:'تنبيه: عرض هذه الحالة تعريفي بالحالات التي يستقبلها النشاط ويراجعها، وليس ضمانًا لأي نتيجة علاجية.',
    name:'الاسم', phone:'رقم الهاتف', problem:'وصف المشكلة أو المقترح', sendWa:'إرسال عبر واتساب', required:'يرجى تعبئة جميع الحقول.',
    usage:'طريقة الاستخدام', uses:'الاستخدامات المعلنة', warnings:'الاحتياطات والتحذيرات', ingredients:'المكونات',
    empty:'لا يوجد محتوى منشور هنا بعد — يُدار هذا القسم من لوحة التحكم.', expTitle:'الخبرات والمسيرة المهنية', expLead:'خبرة عملية تمتد إلى 25 عامًا في المستحضرات الطبيعية والطب التكميلي.',
    login:'تسجيل الدخول', username:'اسم المستخدم', password:'كلمة المرور', logout:'خروج', dashboard:'لوحة المعلومات', save:'حفظ', add:'إضافة', edit:'تعديل', del:'حذف', cancel:'إلغاء',
    privacy:'سياسة الخصوصية', terms:'الشروط والأحكام', rights:'جميع الحقوق محفوظة', aboutLead:'نشاط متخصص في المستحضرات الطبيعية والطب التكميلي، يقوم على خبرة عملية تمتد إلى 25 عامًا.',
    reviews:'آراء وتقييمات', avgRating:'متوسط التقييم', basedOn:'بناءً على', reviewWord:'تقييم', addReview:'أضف رأيك وتقييمك', yourName:'اسمك', yourRating:'تقييمك', yourReview:'رأيك أو تجربتك', submitReview:'إرسال التقييم', reviewThanks:'شكرًا لك — استلمنا تقييمك وسيظهر بعد مراجعة الإدارة.', noReviews:'لا توجد تقييمات منشورة بعد — كن أول من يشارك رأيه.', stars:['','ضعيف','مقبول','جيد','جيد جدًا','ممتاز'] },
  en: { askAbout:'Contact us directly to ask about this case.', stat1:'years of experience', stat2:'categories', stat3:'cases in the library', stat4:'common questions', howTitle:'How we help', how1t:'Send your case', how1d:'Describe the problem and your contact details via the form or WhatsApp.', how2t:'We review it', how2d:'We review what you sent and give clear information with no treatment promises.', how3t:'We reply', how3d:'We contact you directly with information suited to your case.', ctaTitle:'Have a question?', ctaText:'Contact us now and we will reply as soon as we can.', sent:'Your message was sent, thank you.', notFound:'Page not found', backHome:'Back to home', adminLogin:'Admin login', privacyDefault:'We respect your privacy. We only collect the name, phone number and description you send us through the form or WhatsApp, in order to reply to you. We do not sell your data or share it with anyone except with your consent or where the law requires.\nCase photos are published only with the owner\'s explicit consent.\nYou can ask us to delete your data at any time.', termsDefault:'This site is not a medical diagnosis and not a promise or guarantee of any treatment result.\nProducts and preparations do not replace seeing a doctor; consult one especially if pregnant, breastfeeding, giving to children, or taking medication.\nEnquiries and orders are made via WhatsApp or phone; there is no online payment on this site.\nWe may update the content and these terms at any time.', brand:'Tiryaq Al-Tabia', home:'Home', cases:'Case Library', products:'Our Products', articles:'Health Awareness', experience:'Experience & Career', faq:'FAQ', about:'About Us', admin:'Admin Dashboard', contact:'Contact Us',
    heroTitle:'<span class="grad">25 years</span> of experience in natural preparations & complementary medicine', heroLead:'Tiryaq Al-Tabia presents the cases it receives and reviews, its products, and health-awareness articles — with clear information and no treatment promises.', badge:'25 years of hands-on experience',
    explore:'Explore the Case Library', wa:'Contact via WhatsApp', featuredCases:'Featured Cases & Services', featuredProducts:'Selected Products', latestArticles:'Latest Awareness Articles', faqPreview:'Frequently Asked Questions', viewAll:'View all', details:'View details',
    searchPh:'Search cases…', allCats:'All categories', before:'Before', sensTitle:'Sensitive medical image', sensTap:'Tap to view', during:'During', after:'After', noPhotos:'No published photos for this case yet — photos are published only with their owners’ consent.', related:'Related Cases', share:'Share', askAbout:'Ask about this case',
    noGuarantee:'Note: presenting this case introduces the conditions the practice receives and reviews; it is not a guarantee of any treatment outcome.',
    name:'Name', phone:'Phone number', problem:'Describe your problem or suggestion', sendWa:'Send via WhatsApp', required:'Please fill in all fields.',
    usage:'How to Use', uses:'Stated Uses', warnings:'Precautions & Warnings', ingredients:'Ingredients',
    empty:'Nothing published here yet — this section is managed from the admin dashboard.', expTitle:'Experience & Career', expLead:'Hands-on experience spanning 25 years in natural preparations and complementary medicine.',
    login:'Log in', username:'Username', password:'Password', logout:'Log out', dashboard:'Dashboard', save:'Save', add:'Add', edit:'Edit', del:'Delete', cancel:'Cancel',
    privacy:'Privacy Policy', terms:'Terms & Conditions', rights:'All rights reserved', aboutLead:'A practice specialized in natural preparations and complementary medicine, built on 25 years of hands-on experience.',
    reviews:'Reviews & Ratings', avgRating:'Average rating', basedOn:'Based on', reviewWord:'reviews', addReview:'Add your review & rating', yourName:'Your name', yourRating:'Your rating', yourReview:'Your opinion or experience', submitReview:'Submit review', reviewThanks:'Thank you — we received your review; it will appear after admin approval.', noReviews:'No published reviews yet — be the first to share yours.', stars:['','Poor','Fair','Good','Very good','Excellent'] }
};
let lang = (new URLSearchParams(location.search).get('lang')==='en'?'en':null) || localStorage.getItem('tt-lang') || 'ar';
let D = null; // public data
const DROP_SVG = `<svg class="dropsvg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3C887"/><stop offset="1" stop-color="#B8914A"/></linearGradient></defs><path d="M32 6C24 18 14 28 14 40a18 18 0 0 0 36 0C50 28 40 18 32 6z" fill="url(#dg)" opacity=".85"/><path d="M24 40a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
const $ = s => document.querySelector(s);
const t = k => T[lang][k] || k;
const pick = (o, base) => (o[base + (lang === 'ar' ? 'Ar' : 'En')] || o[base + 'Ar'] || o[base + 'En'] || '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.hidden=false; setTimeout(()=>el.hidden=true,2600); }
const ERRS={
  ar:{sensitive_required:'حدد هل الصورة حساسة أم لا',wrong_current_password:'كلمة المرور الحالية غير صحيحة',weak_password_min10_letters_and_digits:'كلمة المرور ضعيفة: 10 أحرف على الأقل وتتضمن حروفًا وأرقامًا',invalid_credentials:'اسم المستخدم أو كلمة المرور غير صحيحة',username_and_password_required:'أدخل اسم المستخدم وكلمة المرور',too_many_attempts:'محاولات كثيرة، انتظر قليلًا ثم أعد المحاولة',rate_limited:'محاولات كثيرة، انتظر قليلًا ثم أعد المحاولة',too_many_requests:'محاولات كثيرة، انتظر قليلًا ثم أعد المحاولة',captcha_failed:'فشل التحقق، أعد المحاولة',invalid_or_expired_link:'الرابط غير صالح أو منتهي الصلاحية',password_change_required:'يجب تغيير كلمة المرور أولًا',username_taken:'اسم المستخدم مستخدم مسبقًا',invalid_username:'اسم مستخدم غير صالح',unauthorized:'غير مصرح، سجّل الدخول من جديد',forbidden:'غير مصرح',server_error:'حدث خطأ في الخادم، أعد المحاولة',backup_failed:'فشل النسخ الاحتياطي',cannot_remove_last_admin:'لا يمكن إزالة آخر مدير',cannot_delete_self:'لا يمكنك حذف حسابك',image_too_large:'الصورة كبيرة جدًا',invalid_image:'صورة غير صالحة',invalid_role:'دور غير صالح',name_phone_text_required:'يرجى تعبئة جميع الحقول المطلوبة',name_text_rating_required:'يرجى تعبئة جميع الحقول المطلوبة',too_many_reviews:'أرسلت تقييمًا مؤخرًا، شكرًا لك',not_found:'غير موجود',method_not_allowed:'طلب غير صالح',unknown_collection:'طلب غير صالح'},
  en:{sensitive_required:'Choose whether the image is sensitive',wrong_current_password:'Current password is incorrect',weak_password_min10_letters_and_digits:'Weak password: at least 10 characters with letters and digits',invalid_credentials:'Incorrect username or password',username_and_password_required:'Enter username and password',too_many_attempts:'Too many attempts, wait a bit and retry',rate_limited:'Too many attempts, wait a bit and retry',too_many_requests:'Too many attempts, wait a bit and retry',captcha_failed:'Verification failed, retry',invalid_or_expired_link:'The link is invalid or expired',password_change_required:'You must change the password first',username_taken:'Username already taken',invalid_username:'Invalid username',unauthorized:'Not authorized, log in again',forbidden:'Not authorized',server_error:'Server error, retry',backup_failed:'Backup failed',cannot_remove_last_admin:'Cannot remove the last admin',cannot_delete_self:'You cannot delete your own account',image_too_large:'Image too large',invalid_image:'Invalid image',invalid_role:'Invalid role',name_phone_text_required:'Please fill all required fields',name_text_rating_required:'Please fill all required fields',too_many_reviews:'You submitted a review recently, thank you',not_found:'Not found',method_not_allowed:'Invalid request',unknown_collection:'Invalid request'}
};
function errMsg(code){ return (ERRS[lang]&&ERRS[lang][code]) || (code ? String(code) : (lang==='ar'?'حدث خطأ':'Error')); }
const EYE_ON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7c2 0 3.7.6 5.1 1.5M22 12s-3.5 7-10 7c-2 0-3.7-.6-5.1-1.5"/><path d="M3 3l18 18"/></svg>';
function pwInput(name,extra){ return `<span class="pw-wrap"><input name="${name}" type="password" ${extra||''}><button type="button" class="pw-eye" tabindex="-1" aria-label="show password">${EYE_ON}</button></span>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('.pw-eye'); if(!b) return; const i=b.parentElement.querySelector('input'); const show=i.type==='password'; i.type=show?'text':'password'; b.innerHTML=show?EYE_OFF:EYE_ON; b.setAttribute('aria-label',show?'hide password':'show password'); i.focus(); });
function waLink(text){ const n=(D.settings.whatsapp||'').replace(/\D/g,''); return n ? 'https://wa.me/'+n+(text?('?text='+encodeURIComponent(text)):'') : '#'; }

function applyLang(){
  document.documentElement.lang = lang; document.documentElement.dir = lang==='ar'?'rtl':'ltr';
  $('#langBtn').textContent = lang==='ar'?'EN':'عربي';
  document.querySelector('[data-i18n-brand]').textContent = t('brand');
  document.querySelectorAll('#mainNav a').forEach(a=>{ a.textContent = t(a.dataset.nav); });
  $('#headerWa').textContent = t('wa');
  renderFooter(); route();
}
function renderFooter(){
  const s=D.settings;
  const social=[['facebook','Facebook'],['instagram','Instagram'],['telegram','Telegram'],['youtube','YouTube']].filter(([k])=>s[k]).map(([k,v])=>`<a href="${esc(s[k])}" target="_blank" rel="noopener">${v}</a>`).join(' · ');
  $('#siteFooter').innerHTML=`<div class="wrap">
    <div><img src="/logo-128.webp" width="64" height="64" loading="lazy" alt="Tiryaq Al-Tabia"><p>${esc(t('aboutLead'))}</p></div>
    <div><h3 style="color:#fff">${esc(t('home'))}</h3><p><a href="/cases">${esc(t('cases'))}</a><br><a href="/products">${esc(t('products'))}</a><br><a href="/articles">${esc(t('articles'))}</a><br><a href="/faq">${esc(t('faq'))}</a><br><a href="/reviews">${esc(t('reviews'))}</a></p></div>
    <div><h3 style="color:#fff">${esc(t('contact'))}</h3><p>${s.phone?('☎ '+esc(s.phone)+'<br>'):''}${s.email?('✉ '+esc(s.email)+'<br>'):''}${social}</p></div>
    <div><h3 style="color:#fff">—</h3><p><a href="/privacy">${esc(t('privacy'))}</a><br><a href="/terms">${esc(t('terms'))}</a></p><p class="small">© ${new Date().getFullYear()} ${esc(t('brand'))} — ${esc(t('rights'))}</p><p class="dev-sig"><a href="https://wa.me/967773927887" target="_blank" rel="noopener" aria-label="WhatsApp"><span dir="ltr">&lt;/&gt; صلاح الشعيبي</span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a12 12 0 0 0 5.7 1.5c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5zM12 21.9a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 0 1 2 11.9C2 6.4 6.500 2 12 2c2.700 0 5.100 1 7 2.900a9.800 9.800 0 0 1 2.900 7c0 5.500-4.500 10-9.900 10zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.100c-.2.200-.3.200-.6.100-1.700-.8-2.800-1.500-3.900-3.400-.3-.5.3-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.500.8.600-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg></a></p></div>
  </div>`;
  const wa=$('#waFloat'); const n=(s.whatsapp||'').replace(/\D/g,''); wa.hidden=!n; wa.href=waLink(); $('#headerWa').href=waLink();
}

/* ---------- Turnstile (bot protection, only when a site key is configured) ---------- */
let tsLoading=null;
function loadTS(){ if(window.turnstile) return Promise.resolve(); if(tsLoading) return tsLoading;
  tsLoading=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async=true; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); return tsLoading; }
function attachTS(form){ const key=D&&D.config&&D.config.turnstileSiteKey; if(!form||!key||form.dataset.ts) return; form.dataset.ts='1';
  const box=document.createElement('div'); box.className='ts-box'; const btn=form.querySelector('button[type=submit],button.btn,button:not([type])'); form.insertBefore(box,btn);
  const go=()=>{ if(form._tsGo) return; form._tsGo=1; loadTS().then(()=>{ form._tsId=window.turnstile.render(box,{sitekey:key,theme:'light',language:lang==='ar'?'ar':'en'}); }).catch(()=>{}); };
  /* load the ~3.6MB challenge only when the visitor reaches or touches the form */
  form.addEventListener('focusin',go,{once:true}); form.addEventListener('pointerdown',go,{once:true});
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); go(); } },{rootMargin:'250px'}); io.observe(form); } else go(); }
function resetTS(form){ try{ if(window.turnstile&&form._tsId!==undefined) window.turnstile.reset(form._tsId); }catch(e){} }
const cfOf=f=>(new FormData(f)).get('cf-turnstile-response')||'';

/* ---------- media helpers ---------- */
function caseMedia(c){ return D.media.filter(m=>m.caseId===c.id); }
const STAGE_ORD={before:0,during:1,after:2};
function orderedMedia(c){ return caseMedia(c).slice().sort((x,y)=>(STAGE_ORD[x.stage]??1)-(STAGE_ORD[y.stage]??1)); }
function isSens(m){ return m.sensitive!==false; }
function slideHTML(m,c,big){
  const stageName={before:t('before'),during:t('during'),after:t('after')};
  const sens=isSens(m);
  return `<div class="slide${sens?' sens':''}" style="--bg:url('${esc(m.url)}')" data-cap="${esc((pick(m,'caption')||'')+(m.stageNoteAr||m.stageNoteEn?' — '+pick(m,'stageNote'):''))}"><img src="${esc(m.url)}" alt="${esc(pick(m,'caption')||pick(c,'title'))}" loading="lazy" decoding="async" data-zoom><span class="stage-chip">${esc(stageName[m.stage]||'')}</span>${sens?`<button type="button" class="sens-cover" data-reveal><b>⚠ ${esc(t('sensTitle'))}</b><span>${esc(t('sensTap'))}</span></button>`:''}</div>`;
}
function carouselHTML(c,big){
  const ms=orderedMedia(c);
  if(!ms.length) return `<div class="thumb"><svg class="dropsvg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3C887"/><stop offset="1" stop-color="#B8914A"/></linearGradient></defs><path d="M32 6C24 18 14 28 14 40a18 18 0 0 0 36 0C50 28 40 18 32 6z" fill="url(#dg)" opacity=".85"/><path d="M24 40a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></svg></div>`;
  const multi=ms.length>1;
  return `<div class="ba${big?' ba-big':''}" data-ba data-lbl='${esc(JSON.stringify(ms.map(m=>({url:m.url,captionAr:m.captionAr||'',captionEn:m.captionEn||'',s:isSens(m)}))))}'><div class="ba-track" data-track>${ms.map(m=>slideHTML(m,c,false)).join('')}</div>
  ${multi?`<button type="button" class="nav prev" data-ba-btn="-1" aria-label="prev">‹</button><button type="button" class="nav next" data-ba-btn="1" aria-label="next">›</button><div class="ba-dots">${ms.map((m,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div>`:''}</div>${big?`<p class="ba-cap" data-bacap>${esc(ms[0] ? (pick(ms[0],'caption')||'') : '')}</p>`:''}`;
}
function baIndex(tr){ const w=tr.clientWidth||1; return Math.max(0,Math.min(tr.children.length-1,Math.round(Math.abs(tr.scrollLeft)/w))); }
function baSync(tr){ const root=tr.closest('[data-ba]'); const i=baIndex(tr); root.querySelectorAll('.ba-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));
  const cap=root.parentElement.querySelector('[data-bacap]'); if(cap) cap.textContent=tr.children[i].dataset.cap||''; }
document.addEventListener('scroll',e=>{ if(e.target.matches&&e.target.matches('[data-track]')) baSync(e.target); },true);
document.addEventListener('click',e=>{
  const rv=e.target.closest('[data-reveal]');
  if(rv){ e.preventDefault(); rv.closest('.slide').classList.remove('sens'); return; }
  const btn=e.target.closest('[data-ba-btn]');
  if(btn){ const tr=btn.closest('[data-ba]').querySelector('[data-track]'); const n=tr.children.length; const i=(baIndex(tr)+Number(btn.dataset.baBtn)+n)%n;
    const el=tr.children[i]; tr.scrollTo({left:el.offsetLeft-(tr.children[0].offsetLeft),behavior:'smooth'}); }
const zm=e.target.closest('[data-zoom]');
  if(zm && !zm.closest('.slide.sens') && zm.closest('.ba-big')){ const root=zm.closest('[data-ba]'); const sl=zm.closest('.slide'); const all=JSON.parse(root.dataset.lbl); const at=Array.prototype.indexOf.call(sl.parentNode.children,sl); const list=all.filter((m,k)=>k===at||!m.s); openLB(list, list.indexOf(all[at])); return; }
  const lb=e.target.closest('[data-lightbox]');
  if(lb){ openLB(JSON.parse(lb.dataset.lightbox), Number(lb.dataset.idx||0)); }
});
let LB={list:[],i:0};
function openLB(list,i){ LB={list,i}; showLB(); $('#lightbox').hidden=false; }
function showLB(){ const m=LB.list[LB.i]; $('#lbImg').src=m.url; $('#lbCap').textContent=(m.captionAr||m.captionEn||''); }
$('#lbClose').onclick=()=>$('#lightbox').hidden=true;
$('#lbPrev').onclick=()=>{LB.i=(LB.i-1+LB.list.length)%LB.list.length;showLB();};
$('#lbNext').onclick=()=>{LB.i=(LB.i+1)%LB.list.length;showLB();};

/* ---------- views ---------- */
function caseCard(c){
  const cat=D.categories.find(x=>x.id===c.categoryId);
  return `<article class="card">${carouselHTML(c)}<div class="pad"><h3>${esc(pick(c,'title'))}</h3>
  ${cat?`<p class="faq-cat">${esc(pick(cat,'name'))}</p>`:''}<p>${esc(pick(c,'summary')||t('askAbout'))}</p>
  <p class="mt"><a class="btn small" href="/case/${esc(c.slug)}">${esc(t('details'))}</a></p></div></article>`;
}
function productCard(p){
  return `<article class="card"><div class="thumb">${p.image?`<img src="${esc(p.image)}" alt="${esc(pick(p,'name'))}" loading="lazy">`:'<svg class="dropsvg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3C887"/><stop offset="1" stop-color="#B8914A"/></linearGradient></defs><path d="M32 6C24 18 14 28 14 40a18 18 0 0 0 36 0C50 28 40 18 32 6z" fill="url(#dg)" opacity=".85"/><path d="M24 40a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></svg>'}</div>
  <div class="pad"><h3>${esc(pick(p,'name'))}</h3><p>${esc(pick(p,'summary')||pick(p,'description')||'')}</p>
  <p class="mt"><a class="btn small" href="/product/${esc(p.slug)}">${esc(t('details'))}</a></p></div></article>`;
}
function articleCard(a){
  return `<article class="card"><div class="thumb">${a.image?`<img src="${esc(a.image)}" alt="${esc(pick(a,'title'))}" loading="lazy">`:'<svg class="dropsvg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3C887"/><stop offset="1" stop-color="#B8914A"/></linearGradient></defs><path d="M32 6C24 18 14 28 14 40a18 18 0 0 0 36 0C50 28 40 18 32 6z" fill="url(#dg)" opacity=".85"/><path d="M24 40a8 8 0 0 0 8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></svg>'}</div>
  <div class="pad"><h3>${esc(pick(a,'title'))}</h3><p>${esc(pick(a,'excerpt')||'')}</p>
  <p class="mt"><a class="btn small" href="/article/${esc(a.slug)}">${esc(t('details'))}</a></p></div></article>`;
}
function faqHTML(list){ return `<div class="accordion">${list.map(f=>`<details id="faq-${f.id}"><summary>${esc(pick(f,'question'))}</summary><p class="faq-cat">${esc(pick(f,'category'))}</p><p>${esc(pick(f,'answer'))}</p></details>`).join('')}</div>`; }
function starsHTML(r){ const f=Math.round(Number(r)||0); return `<span style="color:#F5A623;font-size:18px;letter-spacing:2px">${'★'.repeat(f)}<span style="color:#E5D9CE">${'★'.repeat(5-f)}</span></span>`; }
function reviewCard(r){ return `<article class="card"><div class="pad"><div class="rowflex" style="justify-content:space-between"><h3 style="margin:0">${esc(r.name)}</h3>${starsHTML(r.rating)}</div>
  <p class="small">${esc((r.createdAt||'').slice(0,10))} · ${esc((T[lang].stars||[])[r.rating]||'')}</p><p>${esc(r.text)}</p></div></article>`; }
function reviewFormHTML(){
  return `<form class="form-grid" id="reviewForm" style="max-width:100%">
    <div class="rowflex"><label style="flex:1;min-width:200px">${esc(t('yourName'))}<input required name="name" maxlength="80"></label>
    <label>${esc(t('yourRating'))}<span id="starPick" style="font-size:28px;color:#E5D9CE;cursor:pointer;letter-spacing:4px">${[1,2,3,4,5].map(i=>`<span data-star="${i}">★</span>`).join('')}</span></label></div>
    <label>${esc(t('yourReview'))}<textarea required name="text" rows="3" maxlength="1000"></textarea></label>
    <button class="btn" type="submit">${esc(t('submitReview'))}</button><p class="small" id="reviewMsg"></p></form>`;
}
function bindReviewForm(){
  const f=$('#reviewForm'); if(!f) return; attachTS(f); let rating=5;
  const paint=()=>{ f.querySelectorAll('[data-star]').forEach(s=>{ s.style.color=Number(s.dataset.star)<=rating?'#F5A623':'#E5D9CE'; }); };
  f.querySelectorAll('[data-star]').forEach(s=>s.onclick=()=>{ rating=Number(s.dataset.star); paint(); }); paint();
  f.onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(f);
    const r=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:fd.get('name'),text:fd.get('text'),rating,cf:cfOf(f)})});
    const j=await r.json().catch(()=>({}));
    $('#reviewMsg').textContent = r.ok ? t('reviewThanks') : errMsg(j.error);
    if(r.ok) f.reset(); resetTS(f); };
}
function reviewsSectionHTML(){
  const avg=D.rating&&D.rating.count?`<p>${starsHTML(D.rating.avg)} <b>${D.rating.avg}</b> — ${esc(t('basedOn'))} ${D.rating.count} ${esc(t('reviewWord'))}</p>`:'';
  return `<h2>${esc(t('reviews'))}</h2>${avg}
  <div class="grid">${(D.reviews||[]).slice(0,6).map(reviewCard).join('')||`<div class="empty">${esc(t('noReviews'))}</div>`}</div>
  <div class="panel mt"><h3>${esc(t('addReview'))}</h3>${reviewFormHTML()}</div>`;
}
function contactFormHTML(){
  return `<form class="form-grid" id="waForm">
    <label>${esc(t('name'))}<input required name="n"></label>
    <label>${esc(t('phone'))}<input required name="p" inputmode="tel"></label>
    <label>${esc(t('problem'))}<textarea required name="d" rows="4"></textarea></label>
    <button class="btn" type="submit">${esc(t('sendWa'))}</button></form>`;
}
function bindWaForm(){
  const f=$('#waForm'); if(!f) return; attachTS(f);
  f.onsubmit=e=>{ e.preventDefault(); const fd=new FormData(f);
    const msg=`${t('name')}: ${fd.get('n')}\n${t('phone')}: ${fd.get('p')}\n${t('problem')}: ${fd.get('d')}`;
    fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:fd.get('n'),phone:fd.get('p'),text:fd.get('d'),cf:cfOf(f)})}).then(r=>{ if(r.ok){ toast(t('sent')); f.reset(); } resetTS(f); }).catch(()=>{});
    window.open(waLink(msg),'_blank'); };
}

const Views = {
  home(){
    const safe=D.cases.filter(c=>!caseMedia(c).some(isSens)); const feat=safe.filter(c=>c.featured); const showCases=(feat.length?feat:safe).slice(0,6);
    return `<section class="hero"><div><span class="badge25">✦ ${esc(t('badge'))}</span>
      <h1>${t('heroTitle')}</h1><p class="lead">${esc(t('heroLead'))}</p>
      <p class="rowflex"><a class="btn" href="/cases">${esc(t('explore'))}</a><a class="btn ghost" href="/contact">${esc(t('contact'))}</a></p></div>
      <div class="hero-art"><img src="/logo-640.webp" width="330" height="330" fetchpriority="high" alt="شعار ترياق الطبيعة — يد تلتقط قطرة"></div></section>
      <section class="stats-strip"><div><b>25</b><span>${esc(t('stat1'))}</span></div><div><b>${D.categories.length}</b><span>${esc(t('stat2'))}</span></div><div><b>${D.cases.length}</b><span>${esc(t('stat3'))}</span></div><div><b>${D.faqs.length}</b><span>${esc(t('stat4'))}</span></div></section>
      <section class="section"><h2>${esc(t('featuredCases'))}</h2><div class="grid">${showCases.map(caseCard).join('')||`<div class="empty">${esc(t('empty'))}</div>`}</div></section>
      ${D.products.length?`<section class="section"><h2>${esc(t('featuredProducts'))}</h2><div class="grid">${D.products.slice(0,3).map(productCard).join('')}</div></section>`:''}
      ${D.articles.length?`<section class="section"><h2>${esc(t('latestArticles'))}</h2><div class="grid">${D.articles.slice(0,3).map(articleCard).join('')}</div></section>`:''}
      <section class="section"><h2>${esc(t('faqPreview'))}</h2>${faqHTML(D.faqs.slice(0,4))}<p><a href="/faq">${esc(t('viewAll'))} ←</a></p></section>
      <section class="section"><h2>${esc(t('howTitle'))}</h2><div class="steps">${[1,2,3].map(i=>`<div class="step"><span class="num">${i}</span><h3>${esc(t('how'+i+'t'))}</h3><p>${esc(t('how'+i+'d'))}</p></div>`).join('')}</div></section>
      <section class="section">${reviewsSectionHTML()}</section>
      <section class="cta-band"><h2>${esc(t('ctaTitle'))}</h2><p>${esc(t('ctaText'))}</p><a class="btn" target="_blank" rel="noopener" href="${waLink()}">${esc(t('wa'))}</a></section>
      <section class="section panel"><h2>${esc(t('contact'))}</h2>${contactFormHTML()}</section>`;
  },
  cases(){
    return `<h1>${esc(t('cases'))}</h1><div class="layout-cases">
      <aside class="side" id="catSide"><button data-cat="0" class="active">${esc(t('allCats'))}</button>
      ${D.categories.map(c=>`<button data-cat="${c.id}">${esc(pick(c,'name'))}</button>`).join('')}</aside>
      <div><div class="searchbar"><input id="caseSearch" placeholder="${esc(t('searchPh'))}"></div>
      <div class="grid" id="caseGrid"></div></div></div>`;
  },
  caseDetail(c){
    const ms=caseMedia(c); const stageName={before:t('before'),during:t('during'),after:t('after')};
    const vids=D.videos.filter(v=>v.caseId===c.id);
    const rel=D.cases.filter(x=>x.categoryId===c.categoryId&&x.id!==c.id).slice(0,3);
    return `<p><a href="/cases">← ${esc(t('cases'))}</a></p><h1>${esc(pick(c,'title'))}</h1>
      <p>${esc(pick(c,'description')||pick(c,'summary')||'')}</p>
      ${ms.length?`<div class="ba-wrap">${carouselHTML(c,true)}</div>`:`<div class="empty">${esc(t('noPhotos'))}</div>`}
      ${vids.map(v=>{const m=/[?&]v=([\w-]{6,})|youtu\.be\/([\w-]{6,})/.exec(v.youtubeUrl||'');const id=m&&(m[1]||m[2]);return id?`<div class="section"><h3>${esc(pick(v,'title')||'')}</h3><div style="aspect-ratio:16/9;max-width:720px"><iframe width="100%" height="100%" src="https://www.youtube.com/embed/${id}" title="video" frameborder="0" allowfullscreen loading="lazy"></iframe></div></div>`:'';}).join('')}
      <div class="empty" style="text-align:start">${esc(t('noGuarantee'))}</div>
      <p class="rowflex mt"><a class="btn" target="_blank" rel="noopener" href="${waLink(pick(c,'title'))}">${esc(t('askAbout'))}</a>
      <button class="btn ghost" id="shareBtn">${esc(t('share'))}</button></p>
      ${rel.length?`<section class="section"><h2>${esc(t('related'))}</h2><div class="grid">${rel.map(caseCard).join('')}</div></section>`:''}`;
  },
  products(){ return `<h1>${esc(t('products'))}</h1><div class="grid">${D.products.map(productCard).join('')||`<div class="empty">${esc(t('empty'))}</div>`}</div>`; },
  productDetail(p){
    const sec=(h,v)=>v?`<h3>${esc(h)}</h3><p>${esc(v)}</p>`:'';
    return `<p><a href="/products">← ${esc(t('products'))}</a></p><h1>${esc(pick(p,'name'))}</h1>
    ${p.image?`<img src="${esc(p.image)}" alt="${esc(pick(p,'name'))}" style="max-width:420px;border-radius:18px">`:''}
    <p>${esc(pick(p,'description')||'')}</p>${sec(t('usage'),pick(p,'usage'))}${sec(t('uses'),pick(p,'uses'))}${sec(t('warnings'),pick(p,'warnings'))}${sec(t('ingredients'),pick(p,'ingredients'))}
    <p class="mt"><a class="btn" target="_blank" rel="noopener" href="${waLink(pick(p,'name'))}">${esc(t('askAbout'))}</a></p>`;
  },
  articles(){ return `<h1>${esc(t('articles'))}</h1><div class="grid">${D.articles.map(articleCard).join('')||`<div class="empty">${esc(t('empty'))}</div>`}</div>`; },
  articleDetail(a){
    return `<p><a href="/articles">← ${esc(t('articles'))}</a></p><h1>${esc(pick(a,'title'))}</h1>
    <p class="small">${esc(a.author||'')} · ${esc((a.publishedAt||a.createdAt||'').slice(0,10))}</p>
    ${a.image?`<img src="${esc(a.image)}" alt="${esc(pick(a,'title'))}" style="border-radius:18px;max-width:720px">`:''}
    <div>${esc(pick(a,'body')||'').split(/\n+/).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`;
  },
  faq(){ return `<h1>${esc(t('faq'))}</h1><div class="searchbar"><input id="faqSearch" placeholder="🔎"></div><div id="faqWrap">${faqHTML(D.faqs)}</div>`; },
  about(){ const s=D.settings; return `<h1>${esc(t('about'))}</h1><div class="hero"><div><span class="badge25">✦ ${esc(t('badge'))}</span><p class="lead">${esc(pick(s,'about')||t('aboutLead'))}</p><p class="rowflex"><a class="btn" href="/experience">${esc(t('experience'))}</a><a class="btn ghost" href="/contact">${esc(t('contact'))}</a></p></div><div class="hero-art"><img src="/logo-640.webp" width="330" height="330" alt="logo"></div></div>`; },
  experience(){
    const items=D.experience;
    return `<h1>${esc(t('expTitle'))}</h1><p class="lead">${esc(t('expLead'))}</p>
    ${items.length?`<div class="timeline">${items.map(i=>`<div class="t-item"><h3>${esc(pick(i,'title'))} ${i.year?`<span class="faq-cat">${esc(i.year)}</span>`:''}</h3><p>${esc(pick(i,'org')||'')}</p><p>${esc(pick(i,'description')||'')}</p>${i.docImage?`<img src="${esc(i.docImage)}" alt="${esc(pick(i,'title'))}" style="max-width:340px;border-radius:12px">`:''}</div>`).join('')}</div>`:`<div class="empty">${esc(t('empty'))}</div>`}`;
  },
  contact(){ return `<h1>${esc(t('contact'))}</h1>${contactFormHTML()}`; },
  reviews(){ return `<h1>${esc(t('reviews'))}</h1>${reviewsSectionHTML()}`; },
  policy(kind){ const s=D.settings; const v=pick(s,kind)||t(kind+'Default'); return `<h1>${esc(t(kind))}</h1>${v?`<div>${esc(v).split(/\n+/).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:`<div class="empty">${esc(t('empty'))}</div>`}`; }
};

function route(){
  if(location.hash.startsWith('#/')){ history.replaceState(null,'',location.hash.slice(1)); }
  const parts=location.pathname.replace(/^\/+|\/+$/g,'').split('/'); const page=parts[0]||''; let arg=''; try{ arg=decodeURIComponent(parts[1]||''); }catch(e){}
  document.querySelectorAll('#mainNav a').forEach(a=>a.classList.toggle('active',a.dataset.nav===page||(page===''&&a.dataset.nav==='home')));
  const app=$('#app');
  const AP=(document.querySelector('meta[name=x-ap]')||{}).content;
  const isAdmin=!!AP && location.pathname.replace(/\/+$/,'')===AP;
  document.body.classList.toggle('admin-mode',isAdmin);
  if(isAdmin){ Admin.render(); }
  else if(page===''||page==='home'){ app.innerHTML=Views.home(); bindWaForm(); bindReviewForm(); }
  else if(page==='reviews'){ app.innerHTML=Views.reviews(); bindReviewForm(); }
  else if(page==='cases'){ app.innerHTML=Views.cases(); bindCases(); }
  else if(page==='case'){ const c=D.cases.find(x=>x.slug===arg); app.innerHTML=c?Views.caseDetail(c):Views.cases(); if(c){ const sb=$('#shareBtn'); if(sb) sb.onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText(location.href); toast(t('share')+' ✓'); }; } bindCasesSoft(); }
  else if(page==='products'){ app.innerHTML=Views.products(); }
  else if(page==='product'){ const p=D.products.find(x=>x.slug===arg); app.innerHTML=p?Views.productDetail(p):Views.products(); }
  else if(page==='articles'){ app.innerHTML=Views.articles(); }
  else if(page==='article'){ const a=D.articles.find(x=>x.slug===arg); app.innerHTML=a?Views.articleDetail(a):Views.articles(); }
  else if(page==='faq'){ app.innerHTML=Views.faq(); const s=$('#faqSearch'); s.oninput=()=>{ const q=s.value.trim(); $('#faqWrap').innerHTML=faqHTML(D.faqs.filter(f=>!q||(pick(f,'question')+pick(f,'answer')).includes(q))); }; if(arg){ const el=document.getElementById('faq-'+arg); if(el) el.open=true; } }
  else if(page==='about'){ app.innerHTML=Views.about(); }
  else if(page==='experience'){ app.innerHTML=Views.experience(); }
  else if(page==='contact'){ app.innerHTML=Views.contact(); bindWaForm(); }
  else if(page==='privacy'){ app.innerHTML=Views.policy('privacy'); }
  else if(page==='terms'){ app.innerHTML=Views.policy('terms'); }

  else { app.innerHTML=`<div class="empty"><h1>404</h1><p>${esc(t('notFound'))}</p><a class="btn" href="/">${esc(t('backHome'))}</a></div>`; }
  const it=arg&&({case:D.cases,product:D.products,article:D.articles}[page]||[]).find(x=>x.slug===arg);
  document.title=it?(pick(it,page==='product'?'name':'title')+' | '+t('brand')):((page&&t(page)!==page?t(page)+' | ':'')+t('brand'));
  window.scrollTo(0,0);
}
function bindCasesSoft(){}
function bindCases(){
  let cat=0,q='';
  const draw=()=>{ const list=D.cases.filter(c=>(!cat||c.categoryId===cat)&&(!q||(pick(c,'title')+pick(c,'summary')).includes(q)));
    $('#caseGrid').innerHTML=list.map(caseCard).join('')||`<div class="empty">${esc(t('empty'))}</div>`; };
  $('#catSide').addEventListener('click',e=>{ const b=e.target.closest('[data-cat]'); if(!b) return;
    document.querySelectorAll('#catSide button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); cat=Number(b.dataset.cat); draw(); });
  $('#caseSearch').oninput=e=>{ q=e.target.value.trim(); draw(); };
  draw();
}

/* ---------- Admin ---------- */
const Admin = {
  token: localStorage.getItem('tt-admin-token')||'', data:null, tab:'dashboard',
  async api(path,method,body){ const r=await fetch(path,{method:method||'GET',headers:{'Content-Type':'application/json','Authorization':'Bearer '+this.token},body:body?JSON.stringify(body):undefined}); if(r.status===401){ this.token=''; localStorage.removeItem('tt-admin-token'); } return r.json(); },
  async render(){
    const app=$('#app');
    const rm=/^#reset=([a-f0-9]{64})$/.exec(location.hash); if(rm){ return this.resetForm(app,rm[1]); }
    if(!this.token){ app.innerHTML=`<h1>${esc(t('admin'))}</h1><form class="form-grid panel" id="loginForm">
      <label>${esc(t('username'))}<input name="u" required></label><label>${esc(t('password'))}${pwInput('p','required')}</label>
      <button class="btn">${esc(t('login'))}</button><p class="small" id="loginErr"></p></form>`;
      $('#loginForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target);
        const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:fd.get('u'),password:fd.get('p'),cf:cfOf(e.target)})});
        const j=await r.json(); if(!r.ok){ $('#loginErr').textContent=errMsg(j.error); resetTS(e.target); return; }
        this.token=j.token; localStorage.setItem('tt-admin-token',this.token); this.render(); };
      const L=lang==='ar';
      $('#loginForm').insertAdjacentHTML('beforeend',`<p class="small"><a href="#" id="forgotLnk">${L?'نسيت كلمة المرور؟':'Forgot password?'}</a></p>`);
      $('#forgotLnk').onclick=e=>{ e.preventDefault(); this.forgot(app); };
      attachTS($('#loginForm'));
      return; }
    this.data=await this.api('/api/admin');
    if(!this.data || this.data.error){ this.token=''; return this.render(); }
    const d=this.data;
    if(d.mustChangePassword){ return this.forceChange(app); }
    const counts={cases:d.cases.length,categories:d.categories.length,products:d.products.length,articles:d.articles.length,faqs:d.faqs.length,experience:d.experience.length,reviews:(d.reviews||[]).length,pendingReviews:(d.reviews||[]).filter(r=>!r.published).length,newMessages:(d.messages||[]).filter(m=>!m.handled).length,staff:d.staff.length};
    const tabs=[['dashboard',t('dashboard')],['categories',lang==='ar'?'التصنيفات':'Categories'],['cases',t('cases')],['products',t('products')],['articles',t('articles')],['faqs',t('faq')],['experience',t('experience')],['reviews',t('reviews')],['messages',lang==='ar'?'الرسائل':'Messages'],['staff',lang==='ar'?'الموظفون':'Staff'],['settings',lang==='ar'?'الإعدادات':'Settings'],['audit',lang==='ar'?'سجل التدقيق':'Audit Log']];
    const ROLE_TABS={admin:null,content:['dashboard','articles','faqs','experience','reviews','messages'],cases:['dashboard','categories','cases'],products:['dashboard','products','articles']};
    const allowed=ROLE_TABS[d.user.role]; const vis=allowed?tabs.filter(x=>allowed.includes(x[0])):tabs; if(!vis.some(x=>x[0]===this.tab)) this.tab='dashboard';
    app.innerHTML=`<h1>${esc(t('admin'))} <span class="small">(${esc(d.user.username)} · ${esc(d.user.role)})</span> <button class="btn small ghost" id="logoutBtn">${esc(t('logout'))}</button></h1>
    <div class="admin-shell"><aside class="admin-menu">${vis.map(([k,v])=>`<button data-tab="${k}" class="${this.tab===k?'active':''}">${esc(v)}</button>`).join('')}</aside>
    <div id="adminBody"></div></div>`;
    $('#logoutBtn').onclick=async()=>{ await this.api('/api/logout','POST',{}); this.token=''; localStorage.removeItem('tt-admin-token'); this.render(); };
    document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{ this.tab=b.dataset.tab; this.render(); });
    const body=$('#adminBody');
    if(this.tab==='dashboard'){ body.innerHTML=`<div class="stat-grid">${Object.entries(counts).map(([k,v])=>`<div class="stat"><b>${v}</b>${esc(({cases:['الحالات','Cases'],categories:['التصنيفات','Categories'],products:['المنتجات','Products'],articles:['المقالات','Articles'],faqs:['الأسئلة','FAQs'],experience:['الخبرات','Experience'],reviews:['الآراء','Reviews'],pendingReviews:['آراء بانتظار الموافقة','Pending reviews'],newMessages:['رسائل جديدة','New messages'],staff:['الموظفون','Staff']}[k]||[k,k])[lang==='ar'?0:1])}</div>`).join('')}</div>
      <div class="panel mt"><h3>${lang==='ar'?'آخر التعديلات':'Recent activity'}</h3>${d.audit.slice(0,8).map(a=>`<p class="small">${esc(a.at.slice(0,16).replace('T',' '))} — ${esc(a.actor)} · ${esc(a.action)} · ${esc(a.entity)} ${esc(a.detail||'')}</p>`).join('')}</div>`; }
    else if(this.tab==='audit'){ body.innerHTML=`<table><tr><th>time</th><th>actor</th><th>action</th><th>entity</th></tr>${d.audit.map(a=>`<tr><td>${esc(a.at.slice(0,16).replace('T',' '))}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td><td>${esc(a.entity)} ${esc(a.detail||'')}</td></tr>`).join('')}</table>`; }
    else if(this.tab==='settings'){ body.innerHTML=`<form class="form-grid panel" id="setForm">
      ${['whatsapp','phone','email','facebook','instagram','telegram','youtube'].map(k=>`<label>${k}<input name="${k}" value="${esc(d.settings[k]||'')}" dir="ltr"></label>`).join('')}
      <label>About AR<textarea name="aboutAr" rows="3">${esc(d.settings.aboutAr||'')}</textarea></label>
      <label>About EN<textarea name="aboutEn" rows="3">${esc(d.settings.aboutEn||'')}</textarea></label>
      <label>Privacy AR<textarea name="privacyAr" rows="4">${esc(d.settings.privacyAr||'')}</textarea></label>
      <label>Privacy EN<textarea name="privacyEn" rows="4">${esc(d.settings.privacyEn||'')}</textarea></label>
      <label>Terms AR<textarea name="termsAr" rows="4">${esc(d.settings.termsAr||'')}</textarea></label>
      <label>Terms EN<textarea name="termsEn" rows="4">${esc(d.settings.termsEn||'')}</textarea></label>
      <button class="btn">${esc(t('save'))}</button></form>`;
      $('#setForm').onsubmit=async e=>{ e.preventDefault(); const o={}; new FormData(e.target).forEach((v,k)=>o[k]=v); await this.api('/api/crud/settings','POST',o); toast('✓'); D=await (await fetch('/api/public')).json(); renderFooter(); }; }
    else if(this.tab==='messages'){ body.innerHTML=`<table><tr><th>#</th><th>${esc(t('name'))}</th><th>${esc(t('phone'))}</th><th>${esc(t('problem'))}</th><th></th></tr>${(d.messages||[]).slice().reverse().map(m=>`<tr><td>${m.id}</td><td>${esc(m.name)}</td><td dir="ltr">${esc(m.phone)}</td><td>${esc(m.text)}<br><span class="small">${esc((m.createdAt||'').slice(0,16).replace('T',' '))}</span></td><td class="rowflex"><button class="btn small ghost" data-h="${m.id}">${m.handled?'✓':'○'}</button><button class="btn small danger" data-dm="${m.id}">${esc(t('del'))}</button></td></tr>`).join('')||`<tr><td colspan="5">${esc(t('empty'))}</td></tr>`}</table>`;
      body.querySelectorAll('[data-h]').forEach(b=>b.onclick=async()=>{ const m=d.messages.find(x=>x.id===Number(b.dataset.h)); await this.api('/api/crud/messages/'+m.id,'POST',{handled:!m.handled}); this.render(); });
      body.querySelectorAll('[data-dm]').forEach(b=>b.onclick=async()=>{ if(!confirm('؟')) return; await this.api('/api/crud/messages/'+b.dataset.dm,'DELETE'); this.render(); }); }
    else { this.renderCrud(body); }
  },
  forgot(app){
    const L=lang==='ar';
    app.innerHTML=`<h1>${L?'استعادة كلمة المرور':'Reset password'}</h1><form class="form-grid panel" id="fpForm"><p class="small">${L?'أدخل اسم المستخدم (مدير). سيصل رابط الاستعادة إلى بريد وتلجرام المالك، صالح 30 دقيقة.':'Enter the admin username. A reset link goes to the owner email and Telegram, valid for 30 minutes.'}</p>
      <label>${esc(t('username'))}<input name="u" required></label><button class="btn">${L?'إرسال الرابط':'Send link'}</button><p class="small" id="fpMsg"></p></form>`;
    $('#fpForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target);
      const r=await fetch('/api/forgot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:fd.get('u'),cf:cfOf(e.target)})});
      const j=await r.json().catch(()=>({})); if(!r.ok){ $('#fpMsg').textContent=errMsg(j.error); resetTS(e.target); return; }
      $('#fpMsg').textContent=L?'إن كان الحساب موجودًا فقد أُرسل الرابط.':'If the account exists, the link has been sent.'; };
    attachTS($('#fpForm'));
  },
  resetForm(app,token){
    const L=lang==='ar';
    app.innerHTML=`<h1>${L?'كلمة مرور جديدة':'New password'}</h1><form class="form-grid panel" id="rsForm">
      <label>${L?'كلمة مرور جديدة (10 أحرف على الأقل، حروف وأرقام)':'New password (min 10 chars, letters and digits)'}${pwInput('n','minlength="10" required')}</label>
      <label>${L?'أعد كتابتها':'Repeat it'}${pwInput('n2','minlength="10" required')}</label>
      <button class="btn">${L?'حفظ':'Save'}</button><p class="small" id="rsMsg"></p></form>`;
    $('#rsForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target);
      if(fd.get('n')!==fd.get('n2')){ $('#rsMsg').textContent=L?'كلمتا المرور غير متطابقتين':'Passwords do not match'; return; }
      const r=await fetch('/api/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,password:fd.get('n')})});
      const j=await r.json().catch(()=>({})); if(!r.ok){ $('#rsMsg').textContent=errMsg(j.error); return; }
      history.replaceState(null,'',location.pathname); this.token=''; localStorage.removeItem('tt-admin-token'); this.render(); };
  },
  forceChange(app){
    app.innerHTML=`<h1>${esc(t('admin'))}</h1><form class="form-grid panel" id="pwForm"><p><b>${lang==='ar'?'يجب تغيير كلمة المرور الافتراضية قبل المتابعة':'You must change the default password before continuing'}</b></p>
      <label>${lang==='ar'?'كلمة المرور الحالية':'Current password'}${pwInput('c','required')}</label>
      <label>${lang==='ar'?'كلمة مرور جديدة (10 أحرف على الأقل، حروف وأرقام)':'New password (min 10 chars, letters and digits)'}${pwInput('n','minlength="10" required')}</label>
      <button class="btn">${esc(t('save'))}</button><p class="small" id="pwErr"></p></form>`;
    $('#pwForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target); const j=await this.api('/api/change-password','POST',{current:fd.get('c'),next:fd.get('n')}); if(j.error){ $('#pwErr').textContent=errMsg(j.error); return; } toast('✓'); this.render(); };
  },
  renderCrud(body){
    const d=this.data, tab=this.tab;
    const conf={
      categories:{fields:[['nameAr','اسم التصنيف عربي'],['nameEn','Category EN'],['sortOrder','ترتيب','number']],label:r=>r.nameAr},
      cases:{fields:[['titleAr','اسم الحالة عربي'],['titleEn','Case EN'],['categoryId','التصنيف','catselect'],['summaryAr','وصف مختصر عربي','ta'],['summaryEn','Summary EN','ta'],['descriptionAr','الوصف عربي','ta'],['descriptionEn','Description EN','ta'],['published','منشورة','check'],['featured','مميزة','check']],label:r=>r.titleAr,extra:'caseExtras'},
      products:{fields:[['nameAr','اسم المنتج عربي'],['nameEn','Product EN'],['image','رابط الصورة'],['descriptionAr','الوصف عربي','ta'],['descriptionEn','Description EN','ta'],['usageAr','طريقة الاستخدام عربي','ta'],['usageEn','Usage EN','ta'],['usesAr','الاستخدامات المعلنة عربي','ta'],['usesEn','Stated uses EN','ta'],['warningsAr','التحذيرات عربي','ta'],['warningsEn','Warnings EN','ta'],['ingredientsAr','المكونات عربي','ta'],['ingredientsEn','Ingredients EN','ta'],['published','منشور','check']],label:r=>r.nameAr},
      articles:{fields:[['titleAr','العنوان عربي'],['titleEn','Title EN'],['image','رابط الصورة'],['excerptAr','المختصر عربي','ta'],['excerptEn','Excerpt EN','ta'],['bodyAr','المحتوى عربي','ta'],['bodyEn','Body EN','ta'],['categoryAr','التصنيف عربي'],['author','الكاتب'],['tags','وسوم'],['published','منشور','check']],label:r=>r.titleAr},
      faqs:{fields:[['questionAr','السؤال عربي'],['questionEn','Question EN'],['answerAr','الإجابة عربي','ta'],['answerEn','Answer EN','ta'],['categoryAr','التصنيف عربي'],['categoryEn','Category EN'],['sortOrder','ترتيب','number'],['published','منشور','check']],label:r=>r.questionAr},
      experience:{fields:[['titleAr','العنوان عربي'],['titleEn','Title EN'],['orgAr','الجهة عربي'],['orgEn','Org EN'],['year','السنة'],['type','النوع: milestone/certificate/course'],['descriptionAr','الوصف عربي','ta'],['descriptionEn','Description EN','ta'],['docImage','رابط صورة الوثيقة'],['sortOrder','ترتيب','number']],label:r=>r.titleAr},
      reviews:{fields:[['name','الاسم'],['rating','التقييم 1-5','number'],['text','نص الرأي','ta'],['published','منشور (موافقة)','check']],label:r=>r.name+' ★'+r.rating},
      staff:{fields:[['username','اسم المستخدم'],['name','الاسم'],['role','الدور','roleselect'],['password','كلمة مرور جديدة (عند الإنشاء/التغيير)','pw'],['active','مفعّل','check']],label:r=>r.username}
    }[tab];
    if(!conf){ body.innerHTML=''; return; }
    const rows=d[tab]||[];
    body.innerHTML=`<div class="panel"><h3>${esc(t('add'))}</h3><form id="crudForm" class="form-grid" style="max-width:100%">
      ${conf.fields.map(([k,lbl,ty])=> ty==='check'?`<label><input type="checkbox" name="${k}" style="width:auto"> ${esc(lbl)}</label>` : ty==='ta'?`<label>${esc(lbl)}<textarea name="${k}" rows="2"></textarea></label>` : ty==='roleselect'?`<label>${esc(lbl)}<select name="${k}">${[['admin','مدير كامل'],['content','محتوى'],['cases','حالات'],['products','منتجات ومقالات']].map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>` : ty==='catselect'?`<label>${esc(lbl)}<select name="${k}" required><option value="">—</option>${d.categories.map(c=>`<option value="${c.id}">${esc(c.nameAr)}</option>`).join('')}</select></label>` : ty==='pw'?`<label>${esc(lbl)}${pwInput(k,'autocomplete="new-password"')}</label>` : `<label>${esc(lbl)}<input name="${k}" type="${ty||'text'}"></label>`).join('')}
      <button class="btn">${esc(t('save'))}</button></form></div>
      <table class="mt"><tr><th>#</th><th></th><th></th></tr>${rows.map(r=>`<tr><td>${r.id}</td><td>${esc(conf.label(r)||'')}</td><td class="rowflex"><button class="btn small ghost" data-ed="${r.id}">${esc(t('edit'))}</button><button class="btn small danger" data-del="${r.id}">${esc(t('del'))}</button></td></tr>`).join('')}</table>
      <div id="extraZone"></div>`;
    $('#crudForm').onsubmit=async e=>{ e.preventDefault(); const o={}; const fd=new FormData(e.target);
      conf.fields.forEach(([k,,ty])=>{ if(ty==='check') o[k]=fd.get(k)==='on'; else if(ty==='number'||ty==='catselect') o[k]=Number(fd.get(k)||0); else o[k]=fd.get(k)||''; });
      const id=e.target.dataset.editId; const r=await this.api('/api/crud/'+tab+(id?'/'+id:''),'POST',o);
      if(r.error){ toast(errMsg(r.error)); return; } toast('✓'); this.data=await this.api('/api/admin'); D=await (await fetch('/api/public')).json(); this.render(); };
    body.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{ if(!confirm('؟')) return; await this.api('/api/crud/'+tab+'/'+b.dataset.del,'DELETE'); this.data=await this.api('/api/admin'); D=await (await fetch('/api/public')).json(); this.render(); });
    body.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{ const r=rows.find(x=>x.id===Number(b.dataset.ed)); const f=$('#crudForm'); f.dataset.editId=r.id;
      conf.fields.forEach(([k,,ty])=>{ const inp=f.elements[k]; if(!inp) return; if(ty==='check') inp.checked=!!r[k]; else inp.value=r[k]??''; }); window.scrollTo(0,0); });
    if(tab==='cases'){ this.renderCaseExtras($('#extraZone')); }
  },
  renderCaseExtras(zone){
    const d=this.data;
    zone.innerHTML=`<div class="panel mt"><h3>صور وفيديوهات الحالات</h3>
    <form id="mediaForm" class="form-grid" style="max-width:100%">
      <label>الحالة<select name="caseId" required>${d.cases.map(c=>`<option value="${c.id}">${esc(c.titleAr)}</option>`).join('')}</select></label>
      <label>المرحلة<select name="stage"><option value="before">قبل</option><option value="during">أثناء</option><option value="after">بعد</option></select></label>
      <label>الصورة<input type="file" id="mediaFile" accept="image/*"></label>
      <label>أو رابط صورة<input name="url"></label>
      <label>وصف عربي<input name="captionAr"></label><label>Caption EN<input name="captionEn"></label>
      <label>وصف زمني عربي<input name="stageNoteAr"></label><label>Stage note EN<input name="stageNoteEn"></label>
      <label>هل الصورة حساسة؟ (إلزامي)<select name="sensitive" required><option value="">— اختر —</option><option value="yes">نعم، حساسة (تظهر مغبشة بتنبيه)</option><option value="no">لا، عادية</option></select></label>
      <label><input type="checkbox" name="consentConfirmed" style="width:auto"> توجد موافقة نشر واضحة من صاحب الصورة (إلزامي للظهور)</label>
      <label><input type="checkbox" name="isPrimary" style="width:auto"> صورة رئيسية</label>
      <button class="btn">${esc(t('save'))}</button></form>
    <form id="videoForm" class="form-grid mt" style="max-width:100%">
      <label>الحالة<select name="caseId" required>${d.cases.map(c=>`<option value="${c.id}">${esc(c.titleAr)}</option>`).join('')}</select></label>
      <label>رابط YouTube<input name="youtubeUrl" dir="ltr"></label>
      <label>عنوان عربي<input name="titleAr"></label><label>Title EN<input name="titleEn"></label>
      <button class="btn">${esc(t('save'))}</button></form>
    <table class="mt"><tr><th>#</th><th>case</th><th>stage</th><th>consent</th><th>حساسة</th><th></th></tr>
    ${d.caseMedia.map(m=>`<tr><td>${m.id}</td><td>${m.caseId}</td><td>${esc(m.stage)}</td><td>${m.consentConfirmed?'✓':'—'}</td><td>${m.sensitive===false?'لا':'نعم'}</td><td><button class="btn small danger" data-delmedia="${m.id}">${esc(t('del'))}</button></td></tr>`).join('')}</table></div>`;
    $('#mediaForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target); const o={caseId:Number(fd.get('caseId')),stage:fd.get('stage'),captionAr:fd.get('captionAr')||'',captionEn:fd.get('captionEn')||'',stageNoteAr:fd.get('stageNoteAr')||'',stageNoteEn:fd.get('stageNoteEn')||'',consentConfirmed:fd.get('consentConfirmed')==='on',isPrimary:fd.get('isPrimary')==='on',sensitive:fd.get('sensitive')==='yes',url:fd.get('url')||''};
      if(!fd.get('sensitive')){ toast('حدد هل الصورة حساسة أم لا'); return; }
      const file=$('#mediaFile').files[0];
      if(file){ const dataUrl=await new Promise(r=>{ const fr=new FileReader(); fr.onload=()=>r(fr.result); fr.readAsDataURL(file); });
        const up=await this.api('/api/upload','POST',{dataUrl}); if(up.error){ toast(errMsg(up.error)); return; } o.url=up.url; }
      if(!o.url){ toast('image required'); return; }
      const r=await this.api('/api/crud/caseMedia','POST',o); if(r.error){ toast(errMsg(r.error)); return; } toast('✓'); this.data=await this.api('/api/admin'); D=await (await fetch('/api/public')).json(); this.render(); };
    $('#videoForm').onsubmit=async e=>{ e.preventDefault(); const fd=new FormData(e.target);
      const r=await this.api('/api/crud/caseVideos','POST',{caseId:Number(fd.get('caseId')),youtubeUrl:fd.get('youtubeUrl')||'',titleAr:fd.get('titleAr')||'',titleEn:fd.get('titleEn')||''});
      if(r.error){ toast(errMsg(r.error)); return; } toast('✓'); this.data=await this.api('/api/admin'); D=await (await fetch('/api/public')).json(); this.render(); };
    zone.querySelectorAll('[data-delmedia]').forEach(b=>b.onclick=async()=>{ await this.api('/api/crud/caseMedia/'+b.dataset.delmedia,'DELETE'); this.data=await this.api('/api/admin'); D=await (await fetch('/api/public')).json(); this.render(); });
  }
};

/* ---------- boot ---------- */
$('#langBtn').onclick=()=>{ lang=lang==='ar'?'en':'ar'; localStorage.setItem('tt-lang',lang); applyLang(); };
$('#menuBtn').onclick=()=>$('#mainNav').classList.toggle('open');
$('#mainNav').addEventListener('click',()=>$('#mainNav').classList.remove('open'));
window.addEventListener('popstate',route);
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="/"]'); if(!a||a.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0) return;
  const href=a.getAttribute('href'); if(href.startsWith('//')||/\.\w{2,5}($|\?)/.test(href)||href.startsWith('/api/')||href.startsWith('/media/')) return;
  e.preventDefault(); if(href!==location.pathname+location.search) history.pushState(null,'',href); route();
});
(async()=>{ D=await (await fetch('/api/public')).json(); applyLang(); try{ const m=document.querySelector('#app'); }catch(e){} })();
