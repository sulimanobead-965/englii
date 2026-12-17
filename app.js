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
{c:0,l:0,t:"Starbucks: From One Small Shop to the World",p:[
"Today, Starbucks is one of the most famous coffee companies in the world. But it did not start as a big company. It started as one small shop.",
"In 1971, three friends opened the first Starbucks shop in Seattle, a city in the United States. Two of them were teachers, and one was a writer.",
"At first, the shop did not sell cups of coffee. It only sold coffee beans and machines for making coffee at home.",
"The name Starbucks comes from a character in an old American book called Moby-Dick.",
"In 1982, a man named Howard Schultz joined the company. One year later, he visited Milan, Italy. He saw many small coffee bars there. People met their friends, talked and drank coffee together.",
"Schultz had an idea. He wanted to bring the same kind of coffee bar to America. In 1987, he bought the company.",
"After that, Starbucks grew very fast. Today, it has more than 30,000 shops in many countries, including Kuwait, and millions of customers visit every day.",
"Many people say Starbucks is a 'third place' — a place between home and work where they can relax, study or meet friends."],
v:["shop","idea","joined","customer"],
q:["Do you drink coffee? How often?","What is your favorite coffee shop? Why?","Why do people like to meet in coffee shops?","Do you have a 'third place'? Where is it?","Do you prefer coffee or tea?"],
f:["Would you like to open a coffee shop? Why or why not?","What ideas from other countries became popular in your country?","Why do you think some small businesses grow very big?","Is it better to buy coffee at a shop or make it at home?","What would you name your own coffee shop?"]},
{c:0,l:1,t:"How IKEA Turned a Simple Idea into a Global Brand",p:[
"Every year, millions of people visit IKEA stores to buy furniture, kitchen items and home decorations. But the world's largest furniture retailer began as a tiny mail-order business run by a teenager.",
"In 1943, a 17-year-old entrepreneur named Ingvar Kamprad founded the company in rural Sweden. The name IKEA comes from his initials, I.K., plus the first letters of the farm and village where he grew up, Elmtaryd and Agunnaryd.",
"At first, Kamprad sold everyday items such as pens, wallets and picture frames. He added furniture in 1948, and in 1951 he published the first IKEA catalog.",
"The company's biggest change came in the 1950s. One of its designers removed the legs from a table so that it would fit into a car. This led to the idea of flat-pack furniture: products are sold in flat boxes, and customers assemble them at home.",
"Flat boxes take up less space in trucks and warehouses, which reduces transport and storage costs. Customers also do part of the work themselves, so the company can keep its prices low.",
"In 1958, the first IKEA store opened in the Swedish town of Älmhult. The store also had a restaurant, because Kamprad reportedly believed that people make better decisions when they are not hungry.",
"Today, IKEA has hundreds of stores in dozens of countries. Many of its products still have Swedish names, and its meatballs have become almost as famous as its furniture.",
"Kamprad died in 2018 at the age of 91, but his simple idea — offering affordable, well-designed furniture to as many people as possible — still guides the company today."],
v:["entrepreneur","founded","rural","assemble","affordable"],
q:["Why do you think customers are happy to assemble products themselves?","Have you ever bought something from IKEA? What was it?","Which affordable brands do you trust?","Do you enjoy building furniture, or do you find it stressful?","Why might a company put a restaurant inside a store?"],
f:["What helps a small business grow into a global company?","Would you prefer to work for a big company or start your own business?","Is cheap furniture a good choice in the long term? Why or why not?","What product from your country could become popular around the world?","What qualities does a successful entrepreneur need?"]},
{c:0,l:2,t:"Lean Production: How Toyota Rewrote the Rules of Manufacturing",p:[
"Few companies have shaped modern manufacturing as profoundly as Toyota. Its methods, now studied in business schools worldwide, grew not from abundance but from scarcity.",
"The company's roots lie in textiles. Sakichi Toyoda invented automatic looms that stopped by themselves when a thread broke, an idea that would later become central to Toyota's philosophy. His son, Kiichiro Toyoda, used the family business as a base to launch Toyota's car company in 1937.",
"After the Second World War, Japan faced limited capital, scarce materials and a small domestic market — constraints that made the large-scale mass production used by American carmakers impractical.",
"Engineer Taiichi Ohno responded by developing what became known as the Toyota Production System. One of its core ideas, known as just-in-time, means producing only what is needed, when it is needed and in the amount needed, cutting waste and expensive stockpiles of parts.",
"Ohno reportedly drew inspiration from American supermarkets, where shelves were refilled only after customers had taken products from them.",
"A second principle, known as jidoka, involves empowering workers to stop the production line whenever they spot a defect. Rather than passing problems further down the line, teams fix them immediately and look for the underlying cause.",
"This was combined with kaizen, or continuous improvement: the belief that small changes suggested by ordinary employees can add up to major gains over time.",
"The approach, often called lean manufacturing, has since been adopted far beyond the car industry, from hospitals to software companies.",
"Yet the model has its critics. The 2011 earthquake and tsunami in Japan showed that extremely tight supply chains can be vulnerable to sudden disruptions, and Toyota later began keeping larger reserves of some critical parts, such as computer chips."],
v:["constraint","empower","defect","vulnerable"],
q:["Why might limited resources lead to better ideas?","Would you feel comfortable stopping a production line if you saw a problem?","Could lean principles work in a bank or a school? How?","What small improvements could be made in your workplace or daily routine?","Why is it important to find the root cause of a problem?"],
f:["Is efficiency always a good thing?","What happens when supply chains break down?","Should companies keep more stock even if it costs more?","Which companies today are known for innovation?","How much should ordinary employees be involved in decision-making?"]},
{c:1,l:0,t:"How a Savings Account Works",p:[
"Do you want to buy a new phone, a car or a house one day? Many people start by opening a savings account.",
"A savings account is a safe place to keep your money at a bank. You can put money in, and you can take it out when you need it.",
"It is safer than keeping a lot of cash at home. If there is a fire, or if a thief comes into your house, your money in the bank is still there.",
"Many banks give you a small amount of extra money for keeping your money with them. This is called interest.",
"Islamic banks usually do not pay interest. Instead, they share part of their profit with the people who save with them.",
"You can usually check your account on your phone. You can see how much money you have and how much it grows every month.",
"Some people put a small amount into their savings account every time they get their salary. Even a little money each month can grow into a lot over many years.",
"A savings account helps you plan for the future, like paying for a holiday, a wedding or your children's education."],
v:["account","safe","interest","future"],
q:["Do you have a savings account?","What are you saving money for?","Is it easy or hard for you to save money? Why?","Do you prefer to use cash or a bank card?","How do you check how much money you have?"],
f:["Should children learn about money at school?","What is the best way to save money each month?","Is it a good idea to keep some cash at home?","What would you do with a large amount of savings?","Who taught you about money when you were young?"]},
{c:1,l:1,t:"What Does a Central Bank Do?",p:[
"When people think of banks, they usually think of the places where they keep their savings or apply for loans. But behind these ordinary banks stands a more powerful institution: the central bank.",
"Almost every country has one. In the United States, it is the Federal Reserve, which was created in 1913. In Kuwait, it is the Central Bank of Kuwait, which began operating in 1969.",
"Unlike commercial banks, a central bank does not serve ordinary customers. Instead, it acts as a bank for the government and for other banks.",
"One of its main jobs is to keep prices stable. When inflation rises too quickly, money loses its value and daily life becomes more expensive.",
"To slow inflation, a central bank can raise interest rates. This makes borrowing more expensive and encourages people to save instead of spend. When the economy is weak, it can do the opposite: lower rates make loans cheaper and can encourage businesses to invest.",
"Central banks are also responsible for the national currency. In Kuwait, for example, the Central Bank issues the Kuwaiti dinar, whose value is linked to a basket of major world currencies.",
"Another important role is to supervise commercial banks. Central banks set rules on how much money banks must keep in reserve, and they check that banks are not taking too many risks with the money of their depositors.",
"During a financial crisis, a central bank can also lend emergency money to banks that are in trouble, helping to prevent panic and protect the wider economy."],
v:["stable","inflation","supervise","depositor"],
q:["Do you know the name of your country's central bank?","Have you noticed prices rising recently? Which ones?","Why is it important to keep prices stable?","Would higher interest rates change how you spend money?","Why do you think people sometimes panic during a financial crisis?"],
f:["Should central banks be independent from governments?","How does inflation affect young people?","Is it better to save or to spend when prices are rising?","Would you trust a digital currency issued by a central bank?","What did you learn about money from this article?"]},
{c:1,l:2,t:"Islamic Banking: Understanding Murabaha",p:[
"Islamic banking has grown from a niche sector into a significant part of the global financial system, with banks in the Gulf, Malaysia and beyond offering products designed to comply with Islamic law, or sharia.",
"In Kuwait, Kuwait Finance House, founded in 1977, was among the first Islamic banks in the region, and Islamic banks now hold a large share of the country's banking market.",
"At the heart of Islamic finance is a principle that prohibits riba, commonly translated as interest. In this view, money should not generate more money simply by being lent; profit must instead be connected to trade, real assets or shared risk.",
"To meet these requirements, banks have developed alternative structures to provide financing. One of the most widely used is murabaha, a cost-plus-profit sale.",
"Rather than lending money directly, the bank first purchases the asset — a car or a house, for example — and takes ownership of it. It then sells the asset to the customer at an agreed markup, which is disclosed in advance and paid in installments.",
"Crucially, the agreed price cannot rise if the customer pays late. In many Islamic banks, any late-payment charges are given to charity rather than kept as income.",
"Supporters argue that the model ties finance to real economic activity and makes the true cost of the deal clear from the start.",
"Critics, however, contend that the markup is often set by reference to conventional interest rates, so in practice the final cost can closely resemble a conventional loan.",
"The debate continues among scholars and bankers, but demand keeps rising, especially among customers who want their financial decisions to reflect their values."],
v:["prohibit","markup","disclosed","installment"],
q:["How is murabaha different from a normal loan?","Why is it important for banks to be clear about their costs?","Would you prefer Islamic or conventional financing? Why?","Why might a bank need to own an asset before selling it?","Do you think late-payment charges should go to charity?"],
f:["Should all banks be required to disclose their full costs?","How might Islamic finance grow in the next ten years?","Can financial products reflect personal values?","Is it important for customers to understand the rules behind the products they use?","What would you ask a bank before signing a financing contract?"]},
{c:2,l:0,t:"Tea Traditions Around the World",p:[
"Tea is one of the most popular drinks in the world. People drink it in almost every country, but each culture has its own tradition.",
"Tea first came from China thousands of years ago. Today, China still grows more tea than any other country.",
"In Britain, many people drink black tea with milk. Some people also enjoy 'afternoon tea' with small sandwiches and cakes.",
"In Morocco, people serve sweet mint tea to guests. The host often pours the tea from high above the glass to make small bubbles on top.",
"In Japan, there is a special tea ceremony. People make green tea with careful, slow steps. It is a quiet and calm moment.",
"In India, people buy hot, sweet tea with milk and spices from small shops on the street. It is called chai.",
"In Kuwait and the Gulf, people often drink tea after meals, sometimes with cardamom or saffron. They offer it to visitors as a sign of welcome.",
"Different countries, different cups — but everywhere, tea brings people together."],
v:["tradition","culture","guest","welcome"],
q:["How do you like to drink your tea?","Do you offer tea to guests at home?","Which tea tradition would you like to try?","How many cups of tea do you drink every day?","Do you prefer tea with sugar or without?"],
f:["Why are drinks important in many cultures?","What is a special tradition in your family?","What drink do you offer guests in your home?","Is it rude to refuse a drink when you visit someone?","What tradition from another country do you like?"]},
{c:2,l:1,t:"How People Greet Each Other Around the World",p:[
"A greeting is often the first thing we notice about another culture, and the rules can be surprisingly different. A gesture that feels friendly in one country may seem strange or even rude in another.",
"In Japan, people usually bow instead of shaking hands. A small bow is used with friends, while a deeper bow shows more respect, for example toward a manager or an older person.",
"In Thailand, people press their palms together near the chest and lower their head slightly. This greeting, called the wai, can also be a way of saying thank you or sorry.",
"In France, friends and family often greet each other with light kisses on the cheek, known as la bise. The number of kisses can depend on the region — two is common, but some areas use three or even four.",
"In New Zealand, the Maori greeting called the hongi involves gently pressing noses and foreheads together, a sign of sharing the breath of life.",
"In the Gulf, men commonly shake hands and may touch noses or kiss cheeks with close friends or relatives. Greetings between men and women depend on the family and the situation, and many people place a hand on their chest instead of shaking hands.",
"Eye contact matters too. In many Western countries, looking someone in the eye shows honesty, while in parts of East Asia, too much eye contact can feel uncomfortable.",
"When in doubt, travelers are usually advised to watch what local people do and follow their lead."],
v:["greeting","bow","respect","commonly"],
q:["How do you usually greet your friends?","Have you ever made a mistake when greeting someone from another culture?","Why do greetings matter so much?","How do you greet older relatives?","Which greeting in the article surprised you the most?"],
f:["Should visitors always follow local customs?","How have greetings changed in recent years?","Do you think handshakes will always be common in business?","How important is eye contact in your culture?","What advice would you give a tourist visiting your country?"]},
{c:2,l:2,t:"The Diwaniya: Kuwait's Living Room of Public Life",p:[
"In Kuwait, the diwaniya is far more than a sitting room; it is an institution where men gather in the evenings to drink tea and coffee, exchange news and debate everything from business to sport.",
"The word refers both to the gathering and to the room where it takes place, usually a reception area attached to a family home, often with its own entrance for guests.",
"Historically, diwaniyas played a practical role in a society built on pearl diving and sea trade. Merchants and community leaders used them to negotiate deals, settle disputes and organize voyages.",
"Over time, they also became influential in political life. In 1989 and 1990, for example, gatherings known as the Monday diwaniyas brought together citizens calling for the return of parliament.",
"Today, candidates in parliamentary elections routinely tour diwaniyas to meet voters, and officials often visit them to hear public opinion directly.",
"Most diwaniyas follow simple customs: they open on fixed evenings each week, guests are welcome without an invitation, and newcomers are greeted by the host and offered Arabic coffee.",
"Although traditional diwaniyas have mostly been for men, many women now host their own regular gatherings, adapting the custom to a changing society.",
"Some observers worry that smartphones and social media are drawing younger Kuwaitis away from face-to-face conversation. Yet the diwaniya has proved remarkably adaptable, and many now have active online group chats of their own."],
v:["institution","debate","negotiate","influential"],
q:["Is there a similar tradition in your community?","What topics do people usually discuss at gatherings you attend?","Why do face-to-face meetings remain important?","Would you feel comfortable visiting a diwaniya without an invitation?","How do people in your family spend their evenings?"],
f:["Can social media replace traditions like the diwaniya?","How should traditions change as society changes?","Should politicians visit people in informal settings?","What role do traditions play in national identity?","Which tradition from your culture would you like to protect?"]}];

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
function key(w){const c=w.toLowerCase().replace(/[^a-z'-]/g,'').replace(/^['-]+|['-]+$/g,'').replace(/'s$/,'');return V[c]?c:F[c];}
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
