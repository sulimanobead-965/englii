const T={on:"background:#fdf0d9;border-bottom:2px solid #d18b0f;",off:"background:transparent;border-bottom:1.5px dotted #8fb3d1;",tabOn:"color:#2b7bb9;border-color:#2b7bb9;font-weight:600;",tabOff:"color:#555;border-color:transparent;",pillOn:"background:#2b7bb9;color:#fff;border-color:#2b7bb9;",pillOff:"background:#fff;color:#444;border-color:#d9d9d9;"};
const POS={"n.":"Noun","v.":"Verb","adj.":"Adjective","adv.":"Adverb"};
const LEV=[["Beginner","3","background:#e6f4e6;color:#2e6b30;"],["Intermediate","5","background:#e3f0fb;color:#1d5a8a;"],["Advanced","7","background:#fdeee0;color:#a14a0b;"]];
const CAT=[["Success Stories","background:#e6efe0;color:#4a6b3a;","Stories of how famous companies began and grew."],["Banks & Finance","background:#dfe8ef;color:#2f5876;","Banks, financial institutions, and how their products work."],["World Cultures","background:#f1e8df;color:#8a5a2b;","Customs and traditions from around the world."]];
const V={
shop:["/ʃɑːp/","n.","متجر","a place where you buy things",["There is a small "," near my house."]],
idea:["/aɪˈdiːə/","n.","فكرة","a thought or plan",["That is a great ","!"]],
joined:["/dʒɔɪnd/","v.","انضمّ","became a member of a group or company",["My brother "," the bank last year."]],
customer:["/ˈkʌstəmər/","n.","عميل، زبون","a person who buys from a shop or business",["The shop gives every "," a free coffee."]],
entrepreneur:["/ˌɑːntrəprəˈnɜːr/","n.","رائد أعمال","a person who starts a new business",["She became an "," after leaving her bank job."]],
founded:["/ˈfaʊndɪd/","v.","أسّس","started an organization or company",["Our school was "," in 1965."]],
rural:["/ˈrʊrəl/","adj.","ريفي","related to the countryside, not the city",["Many young people leave "," areas to work in cities."]],
assemble:["/əˈsembəl/","v.","يجمّع، يركّب","to put the parts of something together",["It took us two hours to "," the new desk."]],
affordable:["/əˈfɔːrdəbəl/","adj.","بسعر مناسب","cheap enough for most people to buy",["The city needs more "," housing."]],
constraint:["/kənˈstreɪnt/","n.","قيد","something that limits what you can do",["Time is our biggest "," on this project."]],
empower:["/ɪmˈpaʊər/","v.","يمكّن","to give someone the power or confidence to act",["Good managers "," their teams to make decisions."]],
defect:["/ˈdiːfekt/","n.","عيب","a fault in something",["The phone was returned because of a ","."]],
vulnerable:["/ˈvʌlnərəbəl/","adj.","معرّض للخطر","easily hurt or damaged",["Small businesses are "," during a crisis."]],
account:["/əˈkaʊnt/","n.","حساب","an arrangement to keep money in a bank",["I opened an "," at my local bank."]],
safe:["/seɪf/","adj.","آمن","not in danger",["Keep your passport in a "," place."]],
interest:["/ˈɪntrəst/","n.","فائدة","money paid for borrowing or saving money",["The bank charges "," on the loan."]],
future:["/ˈfjuːtʃər/","n.","المستقبل","the time that will come",["I want to study abroad in the ","."]],
stable:["/ˈsteɪbəl/","adj.","مستقر","not likely to change suddenly",["The country has a "," economy."]],
inflation:["/ɪnˈfleɪʃən/","n.","التضخم","a general rise in prices",["High "," makes daily life more expensive."]],
supervise:["/ˈsuːpərvaɪz/","v.","يشرف على","to watch over and make sure rules are followed",["A manager will "," the new staff."]],
depositor:["/dɪˈpɑːzɪtər/","n.","مودِع","a person who keeps money in a bank",["Every "," received a letter from the bank."]],
prohibit:["/proʊˈhɪbɪt/","v.","يحظر","to officially not allow something",["The rules "," smoking inside the building."]],
markup:["/ˈmɑːrkʌp/","n.","هامش الربح","an amount added to the cost to make a profit",["The shop adds a 20% "," to every item."]],
disclosed:["/dɪsˈkloʊzd/","v.","أُفصح عنه","made information known to others",["The company "," its yearly profits."]],
installment:["/ɪnˈstɔːlmənt/","n.","قسط","one of several payments made over time",["I pay for my car in monthly ","s."]],
tradition:["/trəˈdɪʃən/","n.","تقليد","a custom passed down over time",["Eating together on Fridays is a family ","."]],
culture:["/ˈkʌltʃər/","n.","ثقافة","the customs and beliefs of a group of people",["I love learning about Japanese ","."]],
guest:["/ɡest/","n.","ضيف","a person you invite to your home",["We had five ","s for dinner."]],
welcome:["/ˈwelkəm/","n.","ترحيب","a friendly greeting to someone who arrives",["They gave us a warm ","."]],
greeting:["/ˈɡriːtɪŋ/","n.","تحية","words or actions used when you meet someone",["Hello is a common ","."]],
bow:["/baʊ/","v.","ينحني","to bend your head or body forward",["In Japan, students "," to their teachers."]],
respect:["/rɪˈspekt/","n.","احترام","a feeling that someone is important",["We should show "," to older people."]],
commonly:["/ˈkɑːmənli/","adv.","عادةً، بشكل شائع","usually; often",["This word is "," used in business."]],
institution:["/ˌɪnstɪˈtuːʃən/","n.","مؤسسة","an important custom or organization in society",["Marriage is an old social ","."]],
debate:["/dɪˈbeɪt/","v.","يتناقش، يتجادل","to discuss different opinions",["The students will "," the topic in class."]],
negotiate:["/nɪˈɡoʊʃieɪt/","v.","يتفاوض","to discuss something to reach an agreement",["We need to "," a better price."]],
influential:["/ˌɪnfluˈenʃəl/","adj.","مؤثر","having a strong effect on people",["She is an "," writer."]],
company:["/ˈkʌmpəni/","n.","شركة","a business that sells goods or services"],
business:["/ˈbɪznəs/","n.","عمل تجاري","an organization that sells goods or services"],
price:["/praɪs/","n.","سعر","the money you pay for something"],
profit:["/ˈprɑːfɪt/","n.","ربح","money earned after costs are paid"],
loan:["/loʊn/","n.","قرض","money that is borrowed and must be paid back"],
risk:["/rɪsk/","n.","مخاطرة","the chance that something bad may happen"],
finance:["/ˈfaɪnæns/","n.","تمويل، مالية","the management of money"],
tea:["/tiː/","n.","شاي","a hot drink made from leaves"]};
const F={customers:"customer",constraints:"constraint",empowering:"empower",depositors:"depositor",prohibits:"prohibit",installments:"installment",guests:"guest",greetings:"greeting",prices:"price",financing:"finance",profits:"profit",companies:"company"};
const LS=[
{c:0,l:0,t:"Starbucks: From One Small Shop to the World",p:["Starbucks opened its first shop in Seattle, USA, in 1971. At first, it only sold coffee beans, not drinks.","In 1982, a man named Howard Schultz joined the company. He visited Italy and loved the small coffee bars there.","He wanted to bring the same idea to America. Today, Starbucks has thousands of shops in many countries, and millions of customers visit every day."],v:["shop","idea","joined","customer"],q:["Do you drink coffee? How often?","What is your favorite coffee shop?","Why do people like to meet in coffee shops?"],f:["Would you like to open a coffee shop? Why or why not?","What ideas from other countries became popular in your country?"]},
{c:0,l:1,t:"How IKEA Turned a Simple Idea into a Global Brand",p:["IKEA began in 1943, when a 17-year-old entrepreneur named Ingvar Kamprad founded a small business in rural Sweden. He sold everyday items such as pens and wallets to his neighbors.","In the 1950s, the company introduced flat-pack furniture. Customers assemble the products at home, which reduces transport and storage costs.","This simple idea allowed IKEA to offer affordable furniture and expand to dozens of countries."],v:["entrepreneur","founded","rural","assemble","affordable"],q:["Why do you think customers are happy to assemble products themselves?","Which affordable brands do you trust?","Have you ever bought something from IKEA? What was it?"],f:["What helps a small business grow into a global company?","Would you prefer to work for a big company or start your own business?"]},
{c:0,l:2,t:"Lean Production: How Toyota Rewrote the Rules of Manufacturing",p:["Founded in 1937 by Kiichiro Toyoda, Toyota emerged from post-war Japan with limited capital and scarce resources — constraints that would shape its entire philosophy.","Engineer Taiichi Ohno developed what became known as the Toyota Production System, built on two principles: producing only what is needed, when it is needed, and empowering workers to stop the line whenever they spot a defect.","The approach, often called lean manufacturing, has since been adopted far beyond the car industry, from hospitals to software companies, although critics warn that extremely tight supply chains can be vulnerable to sudden disruptions."],v:["constraint","empower","defect","vulnerable"],q:["Why might limited resources lead to better ideas?","Would you feel comfortable stopping a production line if you saw a problem?","Could lean principles work in a bank or a school?"],f:["Is efficiency always a good thing?","What happens when supply chains break down?"]},
{c:1,l:0,t:"How a Savings Account Works",p:["A savings account is a safe place to keep your money at a bank. You can put money in and take it out when you need it.","The bank gives you a small amount of extra money for keeping your money there. In many banks, this is called interest. Islamic banks usually share profit instead.","Many people use a savings account to plan for the future, like buying a car or paying for a holiday."],v:["account","safe","interest","future"],q:["Do you have a savings account?","What are you saving money for?","Is it easy or hard for you to save money?"],f:["Should children learn about money at school?","What is the best way to save money each month?"]},
{c:1,l:1,t:"What Does a Central Bank Do?",p:["Every country has a central bank, such as the Federal Reserve in the United States or the Central Bank of Kuwait. Unlike normal banks, it does not serve ordinary customers.","Its main job is to keep prices stable. When inflation rises too quickly, a central bank can raise interest rates to slow down spending and borrowing.","Central banks also supervise commercial banks to make sure they follow the rules and have enough money to protect their depositors."],v:["stable","inflation","supervise","depositor"],q:["Do you know the name of your country's central bank?","Have you noticed prices rising recently?","Why is it important to keep prices stable?"],f:["Should central banks be independent from governments?","How does inflation affect young people?"]},
{c:1,l:2,t:"Islamic Banking: Understanding Murabaha",p:["Islamic finance prohibits riba, or interest, so banks have developed alternative structures to provide financing. One of the most widely used is murabaha, a cost-plus-profit sale.","Rather than lending money directly, the bank purchases the asset — a car or a house, for example — and then sells it to the customer at an agreed markup, which is disclosed in advance and paid in installments.","Supporters argue that the model ties finance to real assets and shares risk more fairly, while critics contend that, in practice, the final cost can closely resemble a conventional loan."],v:["prohibit","markup","disclosed","installment"],q:["How is murabaha different from a normal loan?","Why is it important for banks to be clear about their costs?","Would you prefer Islamic or conventional financing? Why?"],f:["Should all banks be required to disclose their full costs?","How might Islamic finance grow in the next ten years?"]},
{c:2,l:0,t:"Tea Traditions Around the World",p:["People drink tea in almost every country, but each culture has its own tradition.","In Britain, many people enjoy tea with milk. In Morocco, people serve sweet mint tea to guests. In Japan, there is a special tea ceremony with careful, slow steps.","In Kuwait and the Gulf, people often drink tea after meals and offer it to visitors as a sign of welcome."],v:["tradition","culture","guest","welcome"],q:["How do you like to drink your tea?","Do you offer tea to guests at home?","Which tea tradition would you like to try?"],f:["Why are drinks important in many cultures?","What is a special tradition in your family?"]},
{c:2,l:1,t:"How People Greet Each Other Around the World",p:["A greeting is often the first thing we notice about another culture, and the rules can be surprisingly different.","In Japan, people usually bow instead of shaking hands, and a deeper bow shows more respect. In France, friends often greet each other with light kisses on the cheek.","In the Gulf, men commonly shake hands and may touch noses or cheeks with close friends, while greetings between men and women depend on the family and the situation."],v:["greeting","bow","respect","commonly"],q:["How do you usually greet your friends?","Have you ever made a mistake when greeting someone from another culture?","Why do greetings matter so much?"],f:["Should visitors always follow local customs?","How have greetings changed in recent years?"]},
{c:2,l:2,t:"The Diwaniya: Kuwait's Living Room of Public Life",p:["In Kuwait, the diwaniya is far more than a sitting room; it is an institution where men gather in the evenings to drink tea, exchange news and debate everything from business to sport.","Historically, these gatherings gave merchants and community leaders a space to negotiate deals and settle disputes, and they remain influential in social and political life today.","Although traditional diwaniyas have mostly been for men, many women now host their own gatherings, adapting the custom to a changing society."],v:["institution","debate","negotiate","influential"],q:["Is there a similar tradition in your community?","What topics do people usually discuss at gatherings you attend?","Why do face-to-face meetings remain important?"],f:["Can social media replace traditions like the diwaniya?","How should traditions change as society changes?"]}];

/* ---------- app ---------- */
const ICON={
c0:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
c1:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></svg>',
c2:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
spk:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
starOn:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/></svg>',
starOff:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/></svg>',
x:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
stop:'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h14v14H5z"/></svg>'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let fav=[];try{fav=JSON.parse(localStorage.getItem('englii-words')||'null')||[];}catch(e){}
let st={view:'list',cat:-1,lvl:-1,id:0,playing:false};
function save(){try{localStorage.setItem('englii-words',JSON.stringify(fav));}catch(e){}}
function say(w){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=0.85;s.speak(u);}catch(e){}}
function hush(){try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){}}
function key(w){const c=w.toLowerCase().replace(/[^a-z'-]/g,'');return V[c]?c:F[c];}
function tog(k){fav=fav.includes(k)?fav.filter(x=>x!==k):[...fav,k];save();render();}
function go(s,top){hush();Object.assign(st,{playing:false},s);location.hash=st.view==='lesson'?'lesson-'+st.id:st.view==='words'?'words':(st.cat>=0?'cat-'+st.cat:'');render();if(top)window.scrollTo(0,0);}
function play(){const s=window.speechSynthesis;if(!s)return;s.cancel();if(st.playing){st.playing=false;render();return;}const L=LS[st.id];const u=new SpeechSynthesisUtterance(L.t+'. '+L.p.join(' '));u.lang='en-US';u.rate=0.9;u.onend=()=>{st.playing=false;render();};st.playing=true;render();s.speak(u);}

function toks(s){return s.split(' ').map(w=>{const k=key(w);if(!k)return esc(w);const on=fav.includes(k);return `<button type="button" class="w${on?' on':''}" data-tog="${k}" aria-label="${on?'Remove':'Save'} ${k}">${esc(w)}</button>`;}).join(' ');}
function badge(l){return `<span class="badge" style="${LEV[l][2]}">${LEV[l][1]}</span><span class="lvl">${LEV[l][0]}</span>`;}
function card(i,small){const L=LS[i];return `<button type="button" class="card" data-open="${i}"><span class="band${small?' sm':''}" style="${CAT[L.c][1]}">${small?'':ICON['c'+L.c]}</span><span class="cb"><span class="ct">${esc(L.t)}</span>${small?'':`<span class="cn">${CAT[L.c][0]}</span>`}<span class="bl">${badge(L.l)}</span></span></button>`;}
function wordRow(k){const e=V[k];return `<div class="fr"><button type="button" class="spk round" data-say="${k}" aria-label="Play pronunciation">${ICON.spk}</button><div class="fm"><div class="fl"><span class="vw">${k}</span><b class="ipa">${e[0]}</b><span class="pos sm">${POS[e[1]]||e[1]}</span></div><div class="def">${esc(e[3])}</div><div class="ar" dir="rtl">${esc(e[2])}</div></div><button type="button" class="icon" data-tog="${k}" aria-label="Remove from My Words">${ICON.x}</button></div>`;}

function viewList(){
 const idx=LS.map((x,i)=>i).filter(i=>(st.cat<0||LS[i].c===st.cat)&&(st.lvl<0||LS[i].l===st.lvl));
 const filters=[['All levels',-1]].concat(LEV.map((l,i)=>[l[0],i])).map(([n,i])=>`<button type="button" class="pill${i===st.lvl?' on':''}" data-lvl="${i}">${n}</button>`).join('');
 return `<section class="box head"><div class="crumb">Lessons</div><h1>${st.cat<0?'All Lessons':CAT[st.cat][0]}</h1><p class="sub">${st.cat<0?'Success stories, banks and finance, and world cultures.':CAT[st.cat][2]}</p><div class="pills" role="group" aria-label="Level">${filters}</div></section>
 ${idx.length?'':'<p class="sub pad">No lessons match this filter yet.</p>'}<div class="grid">${idx.map(i=>card(i)).join('')}</div>`;
}
function viewWords(){
 return `<section class="box ex"><div class="exn">Saved vocabulary</div><h1>My Words <span class="cnt">(${fav.length})</span></h1>${fav.length?`<div class="tbl">${fav.filter(k=>V[k]).map(wordRow).join('')}</div>`:'<p class="sub">Your list is empty. Tap any dotted word in a lesson to save it.</p>'}</section>`;
}
function exHead(n,t,hint){return `<div class="exn">Exercise ${n}</div><h2>${t}</h2><div class="hint">${hint}</div>`;}
function viewLesson(){
 const L=LS[st.id];
 const vocab=L.v.map(k=>{const e=V[k];const on=fav.includes(k);const x=e[4]||['',''];return `<div class="vr"><div class="vl"><div class="vh"><span class="vw">${k}</span><button type="button" class="spk" data-say="${k}" aria-label="Play pronunciation">${ICON.spk}</button></div><div class="vh"><span class="pos">${POS[e[1]]||e[1]}</span><button type="button" class="icon star${on?' on':''}" data-tog="${k}" aria-label="${on?'Remove from':'Save to'} My Words">${on?ICON.starOn:ICON.starOff}</button></div></div><div class="vd"><div class="def"><b class="ipa">${e[0]}</b> ${esc(e[3])}</div><div class="ar" dir="rtl">${esc(e[2])}</div><div class="exs">${esc(x[0])}<b>${k}</b>${esc(x[1])}</div></div></div>`;}).join('');
 const qs=a=>a.map((s,i)=>`<div class="q"><span>${i+1}.</span><div>${toks(s)}</div></div>`).join('');
 const rel=LS.map((x,i)=>i).filter(i=>i!==st.id&&LS[i].c===L.c);
 return `<section class="box head hero"><div class="hm"><div class="crumb"><button type="button" class="lk" data-home>Lessons</button> / <button type="button" class="lk" data-cat="${L.c}">${CAT[L.c][0]}</button></div><h1>${esc(L.t)}</h1><div class="bl">${badge(L.l)}</div></div><div class="pic" style="${CAT[L.c][1]}">${ICON['c'+L.c]}</div></section>
 <section class="box ex">${exHead(1,'Vocabulary','Repeat each word, definition, and example sentence. Tap the star to save a word.')}<div class="tbl">${vocab}</div></section>
 <section class="box ex">${exHead(2,'Article','Read the article aloud. Tap any dotted word to save it to My Words.')}<div class="player"><button type="button" class="playb" data-play aria-label="${st.playing?'Stop':'Listen to the article'}">${st.playing?ICON.stop:ICON.play}</button><div><div class="pl1">AI Generated Audio</div><div class="pl2">${st.playing?'Stop':'Listen to the article'}</div></div><div class="track"></div></div><div class="at">${esc(L.t)}</div>${L.p.map(p=>`<p class="para">${toks(p)}</p>`).join('')}</section>
 <section class="box ex">${exHead(3,'Discussion','Have a discussion based on the following questions.')}${qs(L.q)}</section>
 <section class="box ex">${exHead(4,'Further Discussion','Have a discussion based on the following questions.')}${qs(L.f)}</section>
 <section class="src"><div class="srct">Source</div><p>An original learning text based on general, publicly known information.</p></section>
 <h2 class="rh">Related Lessons</h2><div class="grid">${rel.map(i=>card(i,true)).join('')}</div>`;
}
function render(){
 const tabs=[['All Lessons',-1]].concat(CAT.map((c,i)=>[c[0],i])).map(([n,i])=>{const on=(st.view==='list'&&i===st.cat)||(st.view==='lesson'&&i===LS[st.id].c);return `<button type="button" class="tab${on?' on':''}" data-cat="${i}">${n}</button>`;}).join('');
 document.getElementById('tabs').innerHTML=tabs;
 document.getElementById('favc').textContent=fav.length;
 document.getElementById('main').innerHTML=st.view==='lesson'?viewLesson():st.view==='words'?viewWords():viewList();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tog!==undefined)tog(d.tog);
 else if(d.say!==undefined)say(d.say);
 else if(d.open!==undefined)go({view:'lesson',id:+d.open},true);
 else if(d.cat!==undefined)go({view:'list',cat:+d.cat},true);
 else if(d.lvl!==undefined){st.lvl=+d.lvl;render();}
 else if(d.home!==undefined)go({view:'list',cat:-1},true);
 else if(d.words!==undefined)go({view:'words'},true);
 else if(d.play!==undefined)play();
});
function fromHash(){const h=location.hash.slice(1);let m;if((m=h.match(/^lesson-(\d+)$/))&&LS[+m[1]])Object.assign(st,{view:'lesson',id:+m[1]});else if(h==='words')st.view='words';else if((m=h.match(/^cat-(\d)$/))&&CAT[+m[1]])Object.assign(st,{view:'list',cat:+m[1]});else Object.assign(st,{view:'list',cat:-1});}
window.addEventListener('hashchange',()=>{hush();st.playing=false;fromHash();render();});
fromHash();render();
