# Builds the static About, Privacy and Contact pages (needed for ad networks).
# Run from the repo root: python3 scripts/pages.py
import re
SOC = open('index.html').read()
wa = re.search(r'(<a id="wa".*?</a>)', SOC, re.S).group(1)
ig = re.search(r'(<a id="ig".*?</a>)', SOC, re.S).group(1)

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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap">
<link rel="stylesheet" href="/style.css">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7007957380951568" crossorigin="anonymous"></script>
</head>
<body class="static">
<header class="top"><div class="bar"><a class="brand" href="/" aria-label="englii home"><img class="logo" src="/icon-192-v2.png" alt="" width="34" height="34"><span class="bn">englii</span></a><a class="sp-back" href="/">Back to lessons</a></div></header>
<main class="wrap sp">
{body}
</main>
<footer class="foot"><div class="wrap"><div class="ft-box"><div class="ft-soc">{wa}{ig}<a class="soc soc-mail" href="/contact" aria-label="Contact us"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg></a></div>
<hr class="ft-eg"><nav class="ft-links" aria-label="Site information"><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></nav></div></div></footer>
{script}
<script>(function(){{var a=document.getElementById('wa');if(a&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){{a.href='whatsapp://';a.removeAttribute('target');}}}})();</script>
</body>
</html>
'''

about = page('about', 'About', 'englii offers free, short daily English lessons with audio, vocabulary, Arabic translations and quizzes.', '''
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
''')

privacy = page('privacy', 'Privacy Policy', 'How englii collects, uses and protects your information, including cookies and advertising.', '''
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
''')

contact = page('contact', 'Contact', 'Contact englii: send a message, email info@englii.app, or reach us on Instagram.', '''
<h1>Contact us</h1>
<p>Questions, ideas for new lessons, or a problem with the site? Send us a message and we will reply by email.</p>
<form id="cform" class="sp-form" novalidate>
<label>Your name<input name="name" maxlength="80" autocomplete="name"></label>
<label>Your email<input name="email" type="email" maxlength="120" required autocomplete="email" inputmode="email"></label>
<label>Message<textarea name="message" rows="6" maxlength="4000" required></textarea></label>
<input name="website" class="mbox-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="mbox-st" role="status" aria-live="polite"></p>
<button type="submit" class="mbox-send">Send</button>
</form>
<h2>Other ways to reach us</h2>
<ul>
<li>Email: <a href="mailto:info@englii.app">info@englii.app</a></li>
<li>Instagram: <a href="https://www.instagram.com/englii.app/" rel="noopener">@englii.app</a></li>
</ul>
''', '''<script>
(function(){var f=document.getElementById('cform'),st=f.querySelector('.mbox-st'),b=f.querySelector('.mbox-send');
function say(t,c){st.textContent=t;st.className='mbox-st'+(c?' '+c:'');}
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
