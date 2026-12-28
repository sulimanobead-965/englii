/* englii language switch: English (default) or Arabic.
   The interface is translated here; lesson content stays in English and its Arabic
   translation (i18n/ar.js) is shown underneath by app.js. */
(function(){
const KEY='englii-lang';
let lang='en';
try{lang=localStorage.getItem(KEY)==='ar'?'ar':'en';}catch(e){}
window.LANG=lang;

const UI={
"DAILY LESSONS":"دروس يومية","Install app":"ثبّت التطبيق","My Words":"كلماتي","My Words (":"كلماتي (","Sign in":"تسجيل الدخول","Account":"الحساب",
"Lessons":"الدروس","All Lessons":"كل الدروس","All lessons":"كل الدروس","All levels":"كل المستويات","Latest lessons":"أحدث الدروس","Categories":"الأقسام","Level":"المستوى",
"Search lessons":"ابحث في الدروس","No lessons found":"لم نجد دروساً","No lessons match this filter yet.":"لا توجد دروس تطابق هذا الاختيار بعد.",
"Success Stories":"قصص النجاح","Banks & Finance":"البنوك والمال","World Cultures":"ثقافات العالم","Coffee":"القهوة","News":"أخبار","Artificial Intelligence":"الذكاء الاصطناعي",
"Success":"النجاح","Finance":"المال","Cultures":"الثقافات","AI":"الذكاء الاصطناعي",
"Stories of how famous companies began and grew.":"قصص عن بداية الشركات الشهيرة ونموها.",
"Banks, financial institutions, and how their products work.":"البنوك والمؤسسات المالية وكيف تعمل منتجاتها.",
"Customs and traditions from around the world.":"عادات وتقاليد من حول العالم.",
"The history, types, drinks, preparation and stories of coffee.":"تاريخ القهوة وأنواعها ومشروباتها وتحضيرها وقصصها.",
"Science, space, technology and world news explained simply — never politics.":"العلوم والفضاء والتقنية وأخبار العالم بشرح بسيط، بلا سياسة.",
"How AI works, how to use it well, and the latest AI news.":"كيف يعمل الذكاء الاصطناعي، وكيف تستخدمه جيداً، وآخر أخباره.",
"Success stories, banks and finance, and world cultures.":"قصص النجاح والبنوك والمال وثقافات العالم.",
"Beginner":"مبتدئ","Intermediate":"متوسط","Advanced":"متقدم",
"Noun":"اسم","Verb":"فعل","Adjective":"صفة","Adverb":"ظرف",
"Today's lesson":"درس اليوم","New":"جديد",
"Exercise":"تمرين","Exercise 1":"التمرين 1","Exercise 2":"التمرين 2","Exercise 3":"التمرين 3","Exercise 4":"التمرين 4","Exercise 5":"التمرين 5",
"Vocabulary":"المفردات","Article":"المقال","Discussion":"نقاش","Further Discussion":"نقاش إضافي","Practice Problems":"مسائل تدريبية","Picture Dictionary":"القاموس المصوّر",
"Repeat each word, definition, and example sentence. Tap the star to save a word.":"ردّد كل كلمة وتعريفها والجملة المثال. اضغط النجمة لحفظ الكلمة.",
"Read the article aloud. Tap any dotted word to save it to My Words.":"اقرأ المقال بصوت عالٍ. اضغط أي كلمة منقّطة لحفظها في كلماتي.",
"Have a discussion based on the following questions.":"ناقش الأسئلة التالية.",
"Solve each problem on paper, then tap “Show answer” to check your work.":"حلّ كل مسألة على الورق، ثم اضغط «أظهر الإجابة» للتحقق.",
"Show answer":"أظهر الإجابة",
"Look at the picture and say each word aloud. Tap the poster to open it in full size.":"انظر إلى الصورة وانطق كل كلمة بصوت عالٍ. اضغط الملصق لفتحه بالحجم الكامل.",
"AI Generated Audio":"صوت مولّد بالذكاء الاصطناعي","Listen to the article":"استمع إلى المقال","Listen":"استمع","Stop":"إيقاف",
"Check yourself":"اختبر نفسك","Take the lesson quiz":"خذ اختبار الدرس","Short questions on the words and the article. About 3 minutes.":"أسئلة قصيرة عن الكلمات والمقال. نحو 3 دقائق.","Start quiz":"ابدأ الاختبار",
"Source":"المصدر","An original learning text based on general, publicly known information.":"نص تعليمي أصلي مبني على معلومات عامة معروفة.",
"Related Lessons":"دروس ذات صلة","Photo:":"صورة:","Arabic":"العربية",
"Video call with your teacher":"مكالمة فيديو مع معلّمك","Invite your teacher, then start the call. You will both see this lesson while you talk.":"ادعُ معلّمك ثم ابدأ المكالمة. سيرى كلاكما هذا الدرس أثناء الحديث.",
"Invite teacher on WhatsApp":"ادعُ المعلّم عبر واتساب","Copy invite link":"انسخ رابط الدعوة","Start call":"ابدأ المكالمة","Join call":"انضم إلى المكالمة","Connecting…":"جارٍ الاتصال…",
"Type your name and join. The camera and microphone will ask for permission.":"اكتب اسمك وانضم. سيُطلب إذن الكاميرا والميكروفون.",
"Call started. Your teacher can join with the invite link.":"بدأت المكالمة. يمكن لمعلّمك الانضمام برابط الدعوة.",
"Sorry, the call could not start. Please check your connection and try again.":"عذراً، تعذّر بدء المكالمة. تحقق من الاتصال وحاول مرة أخرى.",
"Invite link copied":"نُسخ رابط الدعوة","Invite ready to send":"الدعوة جاهزة للإرسال","Link copied":"نُسخ الرابط",
"Choose the correct definition.":"اختر التعريف الصحيح.","Choose the word that completes the sentence.":"اختر الكلمة التي تكمل الجملة.","Listen and choose the word you hear.":"استمع واختر الكلمة التي تسمعها.",
"Tap a word, then tap its definition.":"اضغط كلمة ثم اضغط تعريفها.","Put these sentences in the order they appear in the article.":"رتّب هذه الجمل كما تظهر في المقال.",
"Check":"تحقق","Correct":"صحيح","Correct order:":"الترتيب الصحيح:","Not quite. Look at the correct order above.":"ليس تماماً. انظر إلى الترتيب الصحيح أعلاه.",
"Next question":"السؤال التالي","See my result":"اعرض نتيجتي","Quiz complete":"انتهى الاختبار","Excellent work!":"عمل ممتاز!","Good effort!":"جهد جيد!","Keep practising!":"واصل التدريب!",
"Try again":"حاول مرة أخرى","Back to the lesson":"العودة إلى الدرس","Open My Words":"افتح كلماتي","Tap to listen":"اضغط للاستماع","Move up":"إلى الأعلى","Move down":"إلى الأسفل",
"Sign in to save your results and practise words.":"سجّل الدخول لحفظ نتائجك وتدريب الكلمات.",
"Saved vocabulary":"المفردات المحفوظة","Saved lessons":"الدروس المحفوظة","My Lessons":"دروسي",
"No saved lessons yet. Tap the bookmark icon on any lesson.":"لا توجد دروس محفوظة بعد. اضغط أيقونة الحفظ في أي درس.",
"Sign in to save words":"سجّل الدخول لحفظ الكلمات",
"Sign in to save words and lessons. Your list is kept safely in the cloud, so you can use it on any device.":"سجّل الدخول لحفظ الكلمات والدروس. قائمتك محفوظة بأمان في السحابة، فتستخدمها على أي جهاز.",
"Sign in or create an account":"سجّل الدخول أو أنشئ حساباً","Sign in to englii":"تسجيل الدخول إلى englii","Sign in with your email and password.":"سجّل الدخول ببريدك وكلمة المرور.",
"Email":"البريد الإلكتروني","Password":"كلمة المرور","Forgot password?":"نسيت كلمة المرور؟","New here? Create an account":"جديد هنا؟ أنشئ حساباً",
"Create account":"إنشاء حساب","Create your account":"أنشئ حسابك","Choose an email and a password. You will be signed in straight away.":"اختر بريداً وكلمة مرور. ستدخل مباشرة.",
"Creating your account…":"جارٍ إنشاء حسابك…","Signing in…":"جارٍ تسجيل الدخول…","Sign out":"تسجيل الخروج","Signed out":"تم تسجيل الخروج",
"Account created. Please check your email once to confirm it, then sign in.":"تم إنشاء الحساب. افتح بريدك مرة لتأكيده، ثم سجّل الدخول.",
"Please confirm your email first, then sign in.":"أكّد بريدك أولاً، ثم سجّل الدخول.","This email already has an account. Please sign in.":"لهذا البريد حساب مسبقاً. سجّل الدخول.",
"Sign-in is not available right now":"تسجيل الدخول غير متاح الآن","We sent you an email with a link to choose a new password.":"أرسلنا إليك بريداً فيه رابط لاختيار كلمة مرور جديدة.",
"Choose a new password":"اختر كلمة مرور جديدة","New password":"كلمة مرور جديدة","Save password":"احفظ كلمة المرور","Password saved":"تم حفظ كلمة المرور",
"Add a photo":"أضف صورة","Change photo":"غيّر الصورة","Photo saved":"تم حفظ الصورة","Please choose a photo.":"اختر صورة من فضلك.","Uploading…":"جارٍ الرفع…",
"Sorry, the photo could not be saved. Please try again.":"عذراً، تعذّر حفظ الصورة. حاول مرة أخرى.",
"Save name":"احفظ الاسم","Name saved":"تم حفظ الاسم","Could not save your name":"تعذّر حفظ اسمك","Could not save. Please try again.":"تعذّر الحفظ. حاول مرة أخرى.",
"Saved to My Lessons":"حُفظ في دروسي","Removed from My Lessons":"أُزيل من دروسي","Student":"طالب",
"About":"من نحن","Back to lessons":"العودة إلى الدروس","Privacy":"الخصوصية","Contact":"اتصل بنا",
"Send us a message":"أرسل لنا رسالة","Your name":"اسمك","Your email":"بريدك الإلكتروني","Message":"الرسالة","Send":"إرسال","Sending…":"جارٍ الإرسال…",
"Please enter a valid email.":"أدخل بريداً صحيحاً.","Please write a message.":"اكتب رسالة من فضلك.","Thank you! Your message was sent.":"شكراً! تم إرسال رسالتك.",
"Sorry, it could not be sent. Please email":"عذراً، تعذّر الإرسال. راسلنا على",
"definition":"التعريف","listening":"الاستماع","matching":"المطابقة","order the events":"رتّب الأحداث","fill in the blank":"أكمل الفراغ","sentence":"الجملة","englii":"englii",
"How often?":"كم مرة؟","Why?":"لماذا؟","Why or why not?":"لماذا أو لماذا لا؟"
};
const ATTR={
"englii home":"الصفحة الرئيسية","Account":"الحساب","Categories":"الأقسام","Close":"إغلاق","Close quiz":"إغلاق الاختبار","Close video call":"إغلاق مكالمة الفيديو",
"Copy lesson link":"انسخ رابط الدرس","Share this lesson":"شارك هذا الدرس","Save this lesson":"احفظ هذا الدرس","Video call with a teacher":"مكالمة فيديو مع معلّم","Video call":"مكالمة فيديو",
"Follow us on Instagram":"تابعنا على انستغرام","Open WhatsApp":"افتح واتساب","Send us an email":"أرسل لنا بريداً","Site information":"معلومات الموقع","Contact us":"اتصل بنا","English":"English","العربية":"العربية",
"Listen to the article":"استمع إلى المقال","Stop":"إيقاف","Play pronunciation":"استمع للنطق","Play the word":"شغّل الكلمة","Save to My Words":"احفظ في كلماتي","Remove from My Words":"أزل من كلماتي",
"Open the picture dictionary poster in full size":"افتح ملصق القاموس المصوّر بالحجم الكامل","Latest lessons":"أحدث الدروس","All lessons":"كل الدروس","Level":"المستوى",
"Search lessons":"ابحث في الدروس","Sign in":"تسجيل الدخول","My Words":"كلماتي","Switch language":"تغيير اللغة","you@example.com":"you@example.com"
};
const MONTHS={January:'يناير',February:'فبراير',March:'مارس',April:'أبريل',May:'مايو',June:'يونيو',July:'يوليو',August:'أغسطس',September:'سبتمبر',October:'أكتوبر',November:'نوفمبر',December:'ديسمبر'};
const DATE=/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})$/;
function one(s){
  if(UI[s]!==undefined)return UI[s];
  let m;
  if((m=s.match(DATE)))return m[2]+' '+MONTHS[m[1]]+' '+m[3];
  if((m=s.match(/^(\d+) lessons?$/)))return m[1]+' '+(+m[1]>=3&&+m[1]<=10?'دروس':'درساً');
  if((m=s.match(/^Search (\d+) lessons$/)))return 'ابحث في '+m[1]+' درساً';
  if((m=s.match(/^Exercise (\d+)$/)))return 'التمرين '+m[1];
  if((m=s.match(/^Question (\d+) of (\d+)$/)))return 'السؤال '+m[1]+' من '+m[2];
  if((m=s.match(/^(\d+) of (\d+)$/)))return m[1]+' من '+m[2];
  return null;
}
function tr(s){
  const t=s.trim();if(!t||!/[A-Za-z]/.test(t))return null;
  let r=one(t);
  if(r===null&&t.indexOf(' · ')>0){const parts=t.split(' · ');const out=parts.map(p=>one(p));if(out.every(x=>x!==null))r=out.join(' · ');}
  if(r===null)return null;
  return s.replace(t,r);
}
function trAttr(v){
  if(ATTR[v]!==undefined)return ATTR[v];
  let m;
  if((m=v.match(/^Save (.+)$/)))return 'احفظ '+m[1];
  if((m=v.match(/^Remove (.+)$/)))return 'أزل '+m[1];
  if((m=v.match(/^Picture dictionary poster: (.+)$/)))return 'ملصق القاموس المصوّر: '+m[1];
  if((m=v.match(/^(.+), (\d+) lessons$/))){const c=one(m[1]);if(c)return c+'، '+one(m[2]+' lessons');}
  const r=one(v);return r;
}
/* lesson text stays English: never touch these */
const SKIP='.para,.at,.hero h1,.ct,.today-t,.hit-t,.q>div,.vw,.def,.exs,.ipa,.qz-q,.qz-word,.qz-opts,.qz-card,.qz-sent,.qz-match,.qz-ord,.qz-ot,.lpic,.dt,.pic-cr a,.src p,.tr,.ar,script,style,svg,textarea,input,[data-noi18n]';
function walk(root){
  if(window.LANG!=='ar'||!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});
  const list=[];let n;while((n=w.nextNode()))list.push(n);
  list.forEach(n=>{const r=tr(n.nodeValue);if(r!==null&&r!==n.nodeValue)n.nodeValue=r;});
  const els=root.querySelectorAll?root.querySelectorAll('[aria-label],[placeholder],[title]'):[];
  els.forEach(e=>{if(e.closest('[data-noi18n]'))return;['aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(!v||!/[A-Za-z]/.test(v))return;const r=trAttr(v);if(r&&r!==v)e.setAttribute(a,r);});});
}
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;walk(document.body);});}
function applyDir(){
  const ar=window.LANG==='ar';
  document.documentElement.lang=ar?'ar':'en';
  document.documentElement.dir=ar?'rtl':'ltr';
  document.documentElement.classList.toggle('lang-ar',ar);
  const b=document.getElementById('langbtn');
  if(b){b.querySelector('.lg-l').textContent=ar?'EN':'ع';b.setAttribute('aria-label',ar?'English':'العربية');}
}
function loadAR(cb){
  if(window.AR){cb&&cb();return;}
  const s=document.createElement('script');s.src='/i18n/ar.js?v=1';s.onload=()=>cb&&cb();s.onerror=()=>cb&&cb();document.head.appendChild(s);
}
window.I18N={
  tr,walk,
  set(l){window.LANG=l==='ar'?'ar':'en';try{localStorage.setItem(KEY,window.LANG);}catch(e){}applyDir();
    if(window.LANG!=='ar'){location.reload();return;}
    if(typeof window.render!=='function'){schedule();return;}
    loadAR(()=>{window.render();schedule();});},
  toggle(){this.set(window.LANG==='ar'?'en':'ar');}
};
function init(){
  applyDir();
  if(window.LANG==='ar'&&typeof window.render==='function')loadAR(()=>{window.render();schedule();});
  new MutationObserver(()=>{if(window.LANG==='ar')schedule();}).observe(document.body,{childList:true,subtree:true});
  schedule();
  document.addEventListener('click',e=>{if(e.target.closest('[data-lang]')){e.preventDefault();window.I18N.toggle();}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
