# Builds the static About, Privacy and Contact pages (needed for ad networks).
# Run from the repo root: python3 scripts/pages.py
import re
SOC = open('index.html').read()
wa = re.search(r'(<a id="wa".*?</a>)', SOC, re.S).group(1)
ig = re.search(r'(<a id="ig".*?</a>)', SOC, re.S).group(1)

def both(en, ar):
    return f'<div class="l-en">{en}</div><div class="l-ar" dir="rtl" lang="ar">{ar}</div>'

GLOBE = '<button type="button" class="langbtn" id="langbtn" data-lang aria-label="العربية"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/></svg><span class="lg-l">ع</span></button>'

def page(slug, title, desc, body, script=''):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} — englii</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#1e3a8a">
<link rel="canonical" href="https://englii.app/{slug}">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32-v2.png">
<link rel="apple-touch-icon" href="/apple-touch-icon-v2.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600&display=swap">
<link rel="stylesheet" href="/style.css">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7007957380951568" crossorigin="anonymous"></script>
</head>
<body class="static">
<header class="top"><div class="bar"><a class="brand" href="/" aria-label="englii home"><img class="logo" src="/icon-192-v2.png" alt="" width="34" height="34"><span class="bn">englii</span></a><span class="sp-r">{GLOBE}<a class="sp-back" href="/">Back to lessons</a></span></div></header>
<main class="wrap sp">
{body}
</main>
<footer class="foot"><div class="wrap"><div class="ft-box"><div class="ft-soc">{wa}{ig}<a class="soc soc-mail" href="/contact" aria-label="Contact us"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg></a></div>
<hr class="ft-eg"><nav class="ft-links" aria-label="Site information"><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></nav></div></div></footer>
<script src="/i18n.js"></script>
{script}
<script>(function(){{var a=document.getElementById('wa');if(a&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){{a.href='whatsapp://';a.removeAttribute('target');}}}})();</script>
</body>
</html>
'''

about = page('about', 'About', 'englii offers free, short daily English lessons with audio, vocabulary, Arabic translations and quizzes.', both('''
<h1>About englii</h1>
<p>englii is a free website for learning English a little every day. Each lesson is a short, real-world article that you can read at three levels, so beginners and advanced learners can use the same topic.</p>
<h2>What is in every lesson</h2>
<ul>
<li>An article at three levels, with audio so you can hear the pronunciation.</li>
<li>Key vocabulary with clear definitions, examples and Arabic translations.</li>
<li>A short quiz to check what you understood.</li>
<li>Discussion questions, and an option to practise speaking with a partner in a video call.</li>
</ul>
<h2>Topics</h2>
<p>Lessons cover success stories, banks and finance, world cultures, coffee, news and artificial intelligence. New lessons are added regularly.</p>
<h2>Your words, saved</h2>
<p>You can save words and lessons to review later. You can use englii without an account; creating a free account lets you keep your saved items on all your devices.</p>
<h2>Get in touch</h2>
<p>We would love to hear your ideas and suggestions. Visit our <a href="/contact">contact page</a> or write to <a href="mailto:info@englii.app">info@englii.app</a>.</p>
''', '''
<h1>عن englii</h1>
<p>englii موقع مجاني لتعلّم الإنجليزية قليلاً كل يوم. كل درس مقال قصير عن موضوع من الحياة الواقعية، بمستويات مختلفة، حتى يستفيد المبتدئ والمتقدم من الموضوع نفسه.</p>
<h2>ماذا في كل درس</h2>
<ul>
<li>مقال مع تسجيل صوتي لتسمع النطق.</li>
<li>مفردات أساسية بتعريفات واضحة وأمثلة وترجمة عربية.</li>
<li>اختبار قصير لتتأكد مما فهمته.</li>
<li>أسئلة للنقاش، وإمكانية التدرّب على المحادثة مع شريك في مكالمة فيديو.</li>
</ul>
<h2>المواضيع</h2>
<p>تغطي الدروس قصص النجاح، والبنوك والمال، وثقافات العالم، والقهوة، والأخبار، والذكاء الاصطناعي. وتُضاف دروس جديدة باستمرار.</p>
<h2>كلماتك محفوظة</h2>
<p>يمكنك حفظ الكلمات والدروس لمراجعتها لاحقاً. ويمكنك استخدام englii بدون حساب، أما الحساب المجاني فيحفظ ما تختاره على كل أجهزتك.</p>
<h2>تواصل معنا</h2>
<p>يسعدنا أن نسمع أفكارك واقتراحاتك. زر <a href="/contact">صفحة التواصل</a> أو راسلنا على <a href="mailto:info@englii.app">info@englii.app</a>.</p>
''' ))

privacy = page('privacy', 'Privacy Policy', 'How englii collects, uses and protects your information, including cookies and advertising.', both('''
<h1>Privacy Policy</h1>
<p class="sp-date">Last updated: 25 December 2026</p>
<p>This policy explains what information englii (“we”, “us”) collects when you use <a href="https://englii.app/">englii.app</a>, how we use it, and the choices you have.</p>

<h2>Information we collect</h2>
<h3>Without an account</h3>
<p>You can read lessons without signing up. Your saved words and your display name for video calls are stored only on your own device (in your browser’s local storage) and are not sent to us.</p>
<h3>If you create an account</h3>
<p>When you sign up with email or with Google, we store your email address and, if you choose, a display name and a profile photo. We also store the words and lessons you save and your quiz results, so you can see them on any device. Accounts are managed by our database provider, Supabase.</p>
<h3>When you contact us</h3>
<p>If you send a message through our contact form, we receive your name (optional), your email address and your message. The message is delivered to us by email through our email provider, Resend, and we use it only to reply to you.</p>
<h3>Video calls</h3>
<p>Practice calls run on Jitsi as a Service by 8x8. The call room and the display name you enter are used to connect the call. We do not record calls.</p>
<h3>Technical information</h3>
<p>Like most websites, our hosting provider, Vercel, automatically processes basic technical data such as your IP address, browser type and the pages you request, to deliver the site and keep it secure. Fonts are loaded from Google Fonts, which receives your IP address when the page loads.</p>

<h2>Cookies and advertising</h2>
<p>englii may show advertisements to keep the lessons free. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet.</p>
<p>You can opt out of personalised advertising by visiting Google’s <a href="https://myadcenter.google.com/" rel="noopener">My Ad Center</a>, or opt out of some third-party vendors’ use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. To learn more, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>.</p>
<p>Where the law requires it, for example in the European Economic Area, the United Kingdom and Switzerland, we will ask for your consent before personalised ads or non-essential cookies are used.</p>

<h2>How we use information</h2>
<ul>
<li>To provide lessons, save your progress and keep your account working.</li>
<li>To reply to your messages.</li>
<li>To keep the site secure and fix problems.</li>
<li>To show advertising, as described above.</li>
</ul>
<p>We do not sell your personal information.</p>

<h2>Keeping and deleting your information</h2>
<p>We keep your account information while your account is active. You can ask us to delete your account and the data linked to it at any time by writing to <a href="mailto:info@englii.app">info@englii.app</a>. Data stored only on your device can be removed by clearing your browser’s site data.</p>

<h2>Children</h2>
<p>englii is a general-audience learning site and is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has given us personal information, please contact us and we will delete it.</p>

<h2>Changes to this policy</h2>
<p>We may update this policy from time to time. The date at the top shows when it last changed.</p>

<h2>Contact</h2>
<p>Questions about this policy? Write to <a href="mailto:info@englii.app">info@englii.app</a> or use our <a href="/contact">contact page</a>.</p>
''', '''
<h1>سياسة الخصوصية</h1>
<p class="sp-date">آخر تحديث: 25 ديسمبر 2026</p>
<p>توضّح هذه السياسة المعلومات التي يجمعها englii عند استخدامك <a href="https://englii.app/">englii.app</a>، وكيف نستخدمها، والخيارات المتاحة لك.</p>
<h2>المعلومات التي نجمعها</h2>
<h3>بدون حساب</h3>
<p>يمكنك قراءة الدروس دون تسجيل. وتُحفظ كلماتك المحفوظة واسمك الظاهر في مكالمات الفيديو على جهازك فقط (في التخزين المحلي للمتصفح)، ولا تُرسل إلينا.</p>
<h3>إذا أنشأت حساباً</h3>
<p>عند التسجيل بالبريد الإلكتروني أو بحساب جوجل، نحفظ بريدك الإلكتروني، وإن أردت اسماً ظاهراً وصورة شخصية. ونحفظ أيضاً الكلمات والدروس التي تحفظها ونتائج اختباراتك، لتراها على أي جهاز. وتُدار الحسابات عبر مزوّد قاعدة البيانات Supabase.</p>
<h3>عندما تتواصل معنا</h3>
<p>إذا أرسلت رسالة عبر نموذج التواصل، نستلم اسمك (اختياري) وبريدك الإلكتروني ورسالتك. تصلنا الرسالة بالبريد عبر مزوّد البريد Resend، ونستخدمها فقط للرد عليك.</p>
<h3>مكالمات الفيديو</h3>
<p>تعمل مكالمات التدريب عبر خدمة Jitsi as a Service من شركة 8x8. وتُستخدم غرفة المكالمة والاسم الذي تكتبه لتوصيل المكالمة. نحن لا نسجّل المكالمات.</p>
<h3>المعلومات التقنية</h3>
<p>كمعظم المواقع، يعالج مزوّد الاستضافة Vercel تلقائياً بيانات تقنية أساسية مثل عنوان IP ونوع المتصفح والصفحات التي تطلبها، لتقديم الموقع والحفاظ على أمانه. وتُحمَّل الخطوط من Google Fonts، التي تستلم عنوان IP عند تحميل الصفحة.</p>
<h2>ملفات تعريف الارتباط والإعلانات</h2>
<p>قد يعرض englii إعلانات ليبقى مجانياً. ويستخدم مزوّدون من أطراف ثالثة، منهم جوجل، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى. ويتيح استخدام جوجل لملفات الإعلانات لها ولشركائها عرض إعلانات لك بناءً على زيارتك لهذا الموقع أو لمواقع أخرى على الإنترنت.</p>
<p>يمكنك إيقاف الإعلانات المخصصة من <a href="https://myadcenter.google.com/" rel="noopener">مركز إعلاناتي في جوجل</a>، أو إيقاف استخدام بعض المزوّدين لملفات تعريف الارتباط للإعلانات المخصصة من <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>. ولمعرفة المزيد، اطّلع على <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">كيف تستخدم جوجل المعلومات من المواقع التي تستخدم خدماتها</a>.</p>
<p>وحيث يشترط القانون ذلك، كما في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، سنطلب موافقتك قبل استخدام الإعلانات المخصصة أو ملفات تعريف الارتباط غير الضرورية.</p>
<h2>كيف نستخدم المعلومات</h2>
<ul>
<li>لتقديم الدروس وحفظ تقدّمك وتشغيل حسابك.</li>
<li>للرد على رسائلك.</li>
<li>لحماية الموقع وإصلاح المشكلات.</li>
<li>لعرض الإعلانات، كما سبق.</li>
</ul>
<p>نحن لا نبيع معلوماتك الشخصية.</p>
<h2>الاحتفاظ بمعلوماتك وحذفها</h2>
<p>نحتفظ بمعلومات حسابك ما دام نشطاً. ويمكنك في أي وقت أن تطلب حذف حسابك والبيانات المرتبطة به بمراسلتنا على <a href="mailto:info@englii.app">info@englii.app</a>. أما البيانات المحفوظة على جهازك فقط فتُحذف بمسح بيانات الموقع من المتصفح.</p>
<h2>الأطفال</h2>
<p>englii موقع تعليمي لعموم الناس، وليس موجهاً للأطفال دون 13 عاماً. ولا نجمع عن علم معلومات شخصية من أطفال دون 13 عاماً. وإذا كنت تعتقد أن طفلاً أعطانا معلومات شخصية، تواصل معنا وسنحذفها.</p>
<h2>تغييرات هذه السياسة</h2>
<p>قد نحدّث هذه السياسة من وقت لآخر. ويُظهر التاريخ في الأعلى آخر تغيير.</p>
<h2>التواصل</h2>
<p>لديك سؤال عن هذه السياسة؟ راسلنا على <a href="mailto:info@englii.app">info@englii.app</a> أو استخدم <a href="/contact">صفحة التواصل</a>.</p>
''' ))

contact = page('contact', 'Contact', 'Contact englii: send a message, email info@englii.app, or reach us on Instagram.', both('''<h1>Contact us</h1>
<p>Questions, ideas for new lessons, or a problem with the site? Send us a message and we will reply by email.</p>
''','''<h1>اتصل بنا</h1>
<p>لديك سؤال أو فكرة لدرس جديد أو مشكلة في الموقع؟ أرسل لنا رسالة وسنرد عليك بالبريد.</p>''')+'''
<form id="cform" class="sp-form" novalidate>
<label>Your name<input name="name" maxlength="80" autocomplete="name"></label>
<label>Your email<input name="email" type="email" maxlength="120" required autocomplete="email" inputmode="email"></label>
<label>Message<textarea name="message" rows="6" maxlength="4000" required></textarea></label>
<input name="website" class="mbox-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="mbox-st" role="status" aria-live="polite"></p>
<button type="submit" class="mbox-send">Send</button>
</form>
'''+both('''<h2>Other ways to reach us</h2>
<ul>
<li>Email: <a href="mailto:info@englii.app">info@englii.app</a></li>
<li>Instagram: <a href="https://www.instagram.com/englii.app/" rel="noopener">@englii.app</a></li>
</ul>''','''<h2>طرق أخرى للتواصل</h2>
<ul>
<li>البريد الإلكتروني: <a href="mailto:info@englii.app">info@englii.app</a></li>
<li>انستغرام: <a href="https://www.instagram.com/englii.app/" rel="noopener">@englii.app</a></li>
</ul>'''), '''<script>
(function(){var f=document.getElementById('cform'),st=f.querySelector('.mbox-st'),b=f.querySelector('.mbox-send');
function say(t,c){if(window.I18N){var r=window.I18N.tr(t);if(r)t=r;}st.textContent=t;st.className='mbox-st'+(c?' '+c:'');}
f.addEventListener('submit',function(e){e.preventDefault();
var em=f.elements.email.value.trim(),msg=f.elements.message.value.trim();
if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(em)){say('Please enter a valid email.','err');f.elements.email.focus();return;}
if(msg.length<2){say('Please write a message.','err');f.elements.message.focus();return;}
b.disabled=true;say('Sending…');
fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.elements.name.value,email:em,message:msg,website:f.elements.website.value})})
.then(function(r){if(!r.ok)throw 0;say('Thank you! Your message was sent.','ok');f.reset();})
.catch(function(){st.className='mbox-st err';st.innerHTML='Sorry, it could not be sent. Please email <a href="mailto:info@englii.app">info@englii.app</a>.';})
.then(function(){b.disabled=false;});});})();
</script>''')

for name, html in (('about.html', about), ('privacy.html', privacy), ('contact.html', contact)):
    open(name, 'w').write(html)
print('ok')
