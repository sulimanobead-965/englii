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
f:["Why do you think central banks do not serve ordinary customers?","How does inflation affect young people?","Is it better to save or to spend when prices are rising?","Would you trust a digital currency issued by a central bank?","What did you learn about money from this article?"]},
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
"Over time, they also became influential in social life. Neighbours, relatives and friends meet there to share family news, such as weddings, new babies and travel plans, so that no one in the community feels forgotten.",
"Young men often learn good manners at the diwaniya by watching their fathers and grandfathers: how to greet guests, how to serve coffee and how to listen with respect.",
"Most diwaniyas follow simple customs: they open on fixed evenings each week, guests are welcome without an invitation, and newcomers are greeted by the host and offered Arabic coffee.",
"Although traditional diwaniyas have mostly been for men, many women now host their own regular gatherings, adapting the custom to a changing society.",
"Some observers worry that smartphones and social media are drawing younger Kuwaitis away from face-to-face conversation. Yet the diwaniya has proved remarkably adaptable, and many now have active online group chats of their own."],
v:["institution","debate","negotiate","influential"],
q:["Is there a similar tradition in your community?","What topics do people usually discuss at gatherings you attend?","Why do face-to-face meetings remain important?","Would you feel comfortable visiting a diwaniya without an invitation?","How do people in your family spend their evenings?"],
f:["Can social media replace traditions like the diwaniya?","How should traditions change as society changes?","Would you like to host a regular gathering for your friends? Why?","What role do traditions play in national identity?","Which tradition from your culture would you like to protect?"]}];


/* ---------- lessons: history of interest & Kuwaiti law ---------- */
Object.assign(V,{
borrow:["/ˈbɑːroʊ/","v.","يقترض","to take money that you will pay back later",["I need to "," some money to buy a car."]],
lend:["/lend/","v.","يُقرض","to give money that will be paid back later",["Banks "," money to people who want to buy homes."]],
lender:["/ˈlendər/","n.","المُقرِض","a person or organization that lends money",["The "," asked for the money back after one year."]],
record:["/ˈrekərd/","n.","سجلّ","written information kept about something",["The museum keeps old ","s of the city."]],
rate:["/reɪt/","n.","نسبة، معدّل","a level of payment, often shown as a percentage",["The bank offers a low interest ","."]],
usury:["/ˈjuːʒəri/","n.","الربا","lending money at an unfair or very high rate of interest",["In the past, "," was seen as a serious sin."]],
sin:["/sɪn/","n.","خطيئة، إثم","an act that breaks a religious or moral rule"],
doctrine:["/ˈdɑːktrɪn/","n.","عقيدة، مبدأ","a set of beliefs taught by a religion or group",["The new "," was taught in every school."]],
condemn:["/kənˈdem/","v.","يُدين، يستنكر","to say strongly that something is wrong",["Many people "," the decision to close the hospital."]],
sterile:["/ˈsterəl/","adj.","عقيم، لا يُنتج","not able to produce anything",["Some thinkers believed that money was ","."]],
pawnbroker:["/ˈpɔːnbroʊkər/","n.","صاحب محل رهونات","a person who lends money in exchange for valuable items",["He left his watch with a "," for a small loan."]],
merchant:["/ˈmɜːrtʃənt/","n.","تاجر","a person who buys and sells goods",["The "," sold silk and spices."]],
credit:["/ˈkredɪt/","n.","ائتمان","an arrangement to receive goods or money now and pay later",["The shop allows customers to buy on ","."]],
currency:["/ˈkɜːrənsi/","n.","عملة","the money used in a country",["The Kuwaiti dinar is a strong ","."]],
annuity:["/əˈnuːəti/","n.","دفعة سنوية","a fixed amount of money paid every year",["After retiring, she received an "," from her company."]],
partnership:["/ˈpɑːrtnərʃɪp/","n.","شراكة","a business owned by two or more people who share profits",["The two friends formed a "," to open a café."]],
widespread:["/ˈwaɪdspred/","adj.","واسع الانتشار","happening in many places or among many people",["There is "," support for the new law."]],
moderate:["/ˈmɑːdərət/","adj.","معتدل","not too high and not too low",["The hotel charges "," prices."]],
controversy:["/ˈkɑːntrəvɜːrsi/","n.","جدل","a strong public disagreement",["The new rule caused a lot of ","."]],
liberty:["/ˈlɪbərti/","n.","حرية","the freedom to act as you choose",["Many people value personal "," above everything."]],
cap:["/kæp/","v.","يضع حداً أقصى","to set an upper limit on something",["The government decided to "," rent increases."]],
void:["/vɔɪd/","adj.","باطل","having no legal force",["The contract was declared "," by the court."]],
compensation:["/ˌkɑːmpenˈseɪʃən/","n.","تعويض","money paid to someone for loss or harm",["The workers received "," for the accident."]],
debtor:["/ˈdetər/","n.","مَدين","a person who owes money",["The "," promised to pay next month."]],
creditor:["/ˈkredɪtər/","n.","دائن","a person or company that is owed money",["The company could not pay its ","s."]],
compound:["/ˈkɑːmpaʊnd/","adj.","مركّب","calculated on the original amount and on interest already added",["With "," interest, savings grow faster over time."]],
capital:["/ˈkæpɪtəl/","n.","رأس المال","money used to start a business or lent as a loan"],
deposit:["/dɪˈpɑːzɪt/","n.","وديعة","money put into a bank account"]
});
Object.assign(F,{borrowed:"borrow",borrowing:"borrow",borrows:"borrow",lent:"lend",lending:"lend",lends:"lend",lenders:"lender",records:"record",rates:"rate",condemned:"condemn",condemns:"condemn",pawnbrokers:"pawnbroker",merchants:"merchant",partnerships:"partnership",creditors:"creditor",debtors:"debtor",prohibited:"prohibit",currencies:"currency",deposits:"deposit",annuities:"annuity",capped:"cap"});
const SRC_HIST="An original learning text based on ideas in Sidney Homer and Richard Sylla, A History of Interest Rates.";
LS.push(
{c:1,l:0,t:"What Is Interest? A Very Old Idea",src:SRC_HIST,p:[
"When you borrow money, you usually have to pay back more than you borrowed. The extra money is called interest.",
"Interest is a very old idea. Thousands of years ago, people in Mesopotamia, in what is now Iraq, borrowed grain and silver and paid back more later. We know this because they wrote it down on clay tablets.",
"Today, historians study old records of interest rates. These numbers can tell us stories about wars, trade and the rise and fall of countries.",
"In the late 1970s and early 1980s, interest rates in many countries became very high. In some countries, long-term rates were higher than at any time in hundreds of years.",
"Since then, rates have come down a lot, but they still go up and down, and every change affects families and businesses.",
"The English word interest comes from Latin. In the Middle Ages, it meant money paid to a lender because he lost something when he lent his money.",
"Another old word, usury, meant charging money for a loan. Later, it came to mean charging too much.",
"Today, interest is a normal part of banking. But for a long time, many people believed it was wrong."],
v:["borrow","lend","record","rate"],
q:["Have you ever borrowed money from a friend?","Why do you think a lender asks for extra money?","Is it easy to borrow money in your country?","Do you prefer to borrow or to save first?","What do you know about interest rates today?"],
f:["Should friends charge each other interest?","Why do you think people in the past thought interest was wrong?","What can old numbers tell us about history?","Would you lend money to someone you don't know?","What is the difference between a fair price and a high price?"]},
{c:1,l:1,t:"Usury: Why Lending for Profit Was Once a Sin",src:SRC_HIST,p:[
"For more than a thousand years, the Christian Church in Europe treated lending money at interest as a serious sin. This idea, known as the usury doctrine, shaped how people borrowed, traded and invested.",
"The ban started small. In the year 325, the Council of Nicaea, the first general council of the Church, prohibited clergy from charging usury.",
"Around the year 800, under the emperor Charlemagne, the ban was extended to everyone. Usury was defined simply as asking for more than was given.",
"In the following centuries, the rules became stricter. In 1139, the Second Lateran Council condemned usurers, and later church leaders even ruled that selling goods on credit at a higher price than the cash price was a form of usury.",
"Thinkers such as Thomas Aquinas followed the Greek philosopher Aristotle, who believed that money was sterile: unlike land or animals, it could not naturally produce more of itself. Making money from money therefore seemed unnatural.",
"The main concern was the poor. A loan was seen as help that a person owed to a neighbor in trouble, so profiting from someone's need looked cruel.",
"Importantly, the Church did not condemn all profit. Gain from work, farming, or buying and selling at fair prices was accepted. What was condemned was a fixed gain from a loan, without risk or effort.",
"Even so, the ban was never fully effective. Pawnbrokers, who often charged very high rates, continued to operate, and some rulers allowed them to work in exchange for heavy license fees."],
v:["usury","doctrine","condemn","sterile","pawnbroker"],
q:["Why do you think the Church worried about lending to the poor?","Do you agree that money is sterile? Why or why not?","What is the difference between profit from trade and profit from a loan?","Are there still rules about lending in your country?","Why might a ban like this be hard to enforce?"],
f:["Should there be a legal limit on interest rates?","Is it fair to charge a poor person interest?","How do religious values affect business today?","Are pawnshops common in your country?","What would happen if all interest were banned today?"]},
{c:1,l:1,t:"How Medieval Merchants Worked Around the Usury Ban",src:SRC_HIST,p:[
"As trade grew again in Europe after the eleventh century, merchants needed credit to buy goods, pay for ships and travel to distant markets. But openly charging interest was forbidden. The result was a series of clever financial tools.",
"One of the most important was the bill of exchange. A merchant in one city paid local money to a banker and received a written order to be paid later, in another city and in another currency.",
"Because the payment was made in a different currency, the banker could include his profit in the exchange rate. In this way, interest was hidden inside what looked like a currency deal.",
"Another tool was the census, a kind of annuity. A buyer paid a lump sum to a farmer, a noble or even a city, and in return received a yearly payment from the income of a property. It was usually seen as a sale, not a loan.",
"Partnerships, known in Latin as societas, were also accepted, because the investor shared the risk. Profit earned through risk and effort was considered fair.",
"In Italian cities such as Genoa and Florence, merchants accepted deposits and paid a share of their profits to depositors. In the fifteenth century, the famous Medici Bank was built partly on such deposits.",
"Cities also created public pawnshops called montes pietatis. The first was set up in Perugia in the 1460s to give the poor small loans for a low fee. Over time, they began to accept deposits and pay interest, much like modern savings banks.",
"Many of the banking methods we use today, from currency exchange to savings accounts, grew out of these efforts to finance trade without breaking the rules."],
v:["merchant","credit","currency","annuity","partnership"],
q:["Why did merchants need credit to trade?","How did a bill of exchange hide interest?","Which medieval tool in the article is most similar to a modern bank product?","Do you think hiding interest is honest? Why or why not?","Why was a partnership considered fair?"],
f:["Do people today still find ways around financial rules?","Should banks be allowed to make a profit from currency exchange?","What could modern Islamic banks learn from medieval Europe?","Is sharing risk a fairer way to invest?","Which financial tool would you use if you started a business?"]},
{c:1,l:2,t:"From Calvin to Bentham: How the Usury Ban Came to an End",src:SRC_HIST,p:[
"By the sixteenth century, credit on a vast scale was financing wars and trade across Europe. Interest had become widespread in practice, yet the theological debate was far from settled.",
"The Protestant Reformation changed the terms of that debate. Martin Luther at first condemned interest and the wealthy class that lived on it, but he later accepted moderate rates, arguing that lenders who took around five or six percent should not be treated as extortioners.",
"John Calvin went further. He rejected the old argument that money is sterile and maintained that scripture forbade only harmful lending, not all interest. In 1547, Geneva, under his influence, fixed the maximum legal rate at five percent.",
"In Protestant countries, the question gradually shifted from morality to economics. By the mid-seventeenth century, writers were debating how different interest rates affected trade, and John Locke argued that the price of money could not be successfully controlled by law.",
"Toward the end of the eighteenth century, the English philosopher Jeremy Bentham made the strongest case for freedom: an adult of sound mind, he argued, should be free to borrow on whatever terms he chooses.",
"The Catholic Church moved more slowly. Only between 1822 and 1836 did its Holy Office rule that interest permitted by civil law could be taken by anyone, and in 1950 Pope Pius XII openly approved of the banking system.",
"Even so, the controversy never fully disappeared. It was simply recast in modern terms: regulated rates versus free markets, and consumer protection versus individual liberty.",
"Many countries, including the United States, still cap interest rates in certain cases, while Islamic finance offers an entire system built on the prohibition of interest. The argument over what counts as a fair price for money is still with us."],
v:["widespread","moderate","controversy","liberty","cap"],
q:["Why do you think religious leaders changed their views on interest?","Do you agree with Bentham that adults should be free to borrow on any terms?","Was Calvin's five percent limit a good idea?","Should there be a limit on interest rates today?","Why did the Catholic Church change its position so slowly?"],
f:["Is it more important to protect borrowers or to protect freedom?","How do moral ideas shape economic laws?","Can a market ever set a fair price for money?","What role should religion play in modern finance?","Which argument in this article do you find most convincing?"]},
{c:1,l:2,t:"Interest and the Current Account in Kuwaiti Commercial Law",src:"An original learning text summarizing articles of the Kuwaiti Civil Code and Commercial Code as explained in Kuwaiti commercial law books. For language learning only, not legal advice.",p:[
"Kuwaiti law treats interest very differently depending on whether a transaction is civil or commercial. Understanding this difference helps explain how banks in Kuwait operate.",
"Under the Civil Code, the starting point is strict. Article 305 makes any agreement to charge interest void, whether the interest is paid for the use of money or as a penalty for late payment.",
"However, Article 306 allows a court to award fair compensation if a debtor who is able to pay still delays after being formally warned, and the creditor proves that the delay caused unusual harm.",
"Commercial law takes a different approach. Under Article 110 of the Commercial Code, when a commercial debt of a known amount is paid late, the debtor must pay legal interest of seven percent as compensation for the delay.",
"Article 111 allows the parties to agree on a different rate, but it may not exceed the rates announced by the Central Bank of Kuwait, which are set by its board with the approval of the Minister of Finance. If the agreed rate is higher, it must be reduced, and any excess that was paid must be returned.",
"The law also guards against disguised interest. Any commission or benefit the creditor demands is treated as hidden interest if, together with the agreed interest, it goes above the legal maximum, unless the creditor proves that it pays for a real service or a legitimate expense.",
"Article 115 sets two further limits: interest may not be charged on unpaid interest, known as compound interest, and the total interest collected may not be greater than the original capital, except where the law or commercial custom allows.",
"The bank current account is one of these exceptions. As a rule, payments into a current account do not produce interest unless the parties agree otherwise. In current accounts with banks, however, Article 397 permits compound interest while the account remains open, provided it is not calculated before three months have passed since the interest was entered in the account.",
"Kuwait's Court of Cassation has confirmed this reading: although compound interest is generally forbidden, the Commercial Code makes room for established banking practice in current accounts."],
v:["void","compensation","debtor","creditor","compound"],
q:["Why might the law treat civil and commercial debts differently?","What is the purpose of a legal maximum interest rate?","Why does the law treat some commissions as hidden interest?","Why is compound interest considered more dangerous for borrowers?","Why do you think bank current accounts are an exception?"],
f:["Should the law protect borrowers more than lenders?","How does Kuwaiti law compare with the laws in other countries you know?","Is a fixed legal rate of seven percent fair today?","Should ordinary people learn the basics of commercial law?","How do Islamic banks in Kuwait fit into this legal system?"]}
);



/* ---------- category: Coffee ---------- */
CAT.push(["Coffee","background:#efe4d6;color:#6b4423;","The history, types, drinks, preparation and stories of coffee."]);
Object.assign(V,{
legend:["/ˈledʒənd/","n.","أسطورة","an old story that may not be true",["There is a "," about a hidden treasure in the mountains."]],
goat:["/ɡoʊt/","n.","ماعز","an animal with horns, often kept for milk",["The farmer has ten ","s."]],
berry:["/ˈberi/","n.","ثمرة صغيرة","a small round fruit",["Coffee beans grow inside a small red ","."]],
awake:["/əˈweɪk/","adj.","مستيقظ","not sleeping",["I drank tea to stay "," during the exam."]],
spread:["/spred/","v.","ينتشر","to move to more places",["The news quickly "," across the city."]],
hospitality:["/ˌhɑːspɪˈtæləti/","n.","كرم الضيافة","being friendly and generous to guests",["Kuwaiti families are famous for their ","."]],
cardamom:["/ˈkɑːrdəməm/","n.","الهيل","a spice with a strong, sweet smell",["Arabic coffee is often made with ","."]],
pour:["/pɔːr/","v.","يصبّ","to make a liquid flow from a container",["Please "," the water slowly."]],
host:["/hoʊst/","n.","المضيف","a person who receives guests",["The "," served dates and coffee."]],
heritage:["/ˈherɪtɪdʒ/","n.","تراث","traditions and history passed down from the past",["The old market is part of the city's ","."]],
bitter:["/ˈbɪtər/","adj.","مُرّ","having a strong, sharp taste that is not sweet",["Dark chocolate can taste a little ","."]],
altitude:["/ˈæltɪtuːd/","n.","الارتفاع عن سطح البحر","height above the sea",["The plane flew at a high ","."]],
caffeine:["/kæˈfiːn/","n.","الكافيين","a substance in coffee and tea that makes you feel awake",["I try not to drink "," after 6 p.m."]],
producer:["/prəˈduːsər/","n.","منتِج","a country or company that makes or grows something",["Brazil is a major "," of sugar."]],
roast:["/roʊst/","v.","يحمّص","to cook something, such as beans, with dry heat",["They "," the beans in a large machine."]],
grind:["/ɡraɪnd/","v.","يطحن","to crush something into small pieces or powder",["I "," fresh coffee every morning."]],
pressure:["/ˈpreʃər/","n.","ضغط","the force of something pushing on something else",["The tires need more air ","."]],
foam:["/foʊm/","n.","رغوة","a mass of very small bubbles",["The cappuccino had thick milk ","."]],
steam:["/stiːm/","v.","يسخّن بالبخار","to heat something using hot water vapor",["The barista will "," the milk for your latte."]],
ban:["/bæn/","v.","يحظر","to officially stop something",["The school decided to "," phones in class."]],
insurance:["/ɪnˈʃʊrəns/","n.","تأمين","an agreement to pay for loss or damage in return for regular payments",["Car "," is required in many countries."]],
extraction:["/ɪkˈstrækʃən/","n.","استخلاص","the process of taking something out of something else",["Good "," gives coffee a balanced taste."]],
sour:["/ˈsaʊər/","adj.","حامض","having a sharp taste like a lemon",["The milk smells ","."]],
ratio:["/ˈreɪʃioʊ/","n.","نسبة","the relationship between two amounts",["The "," of students to teachers is 20 to 1."]],
immersion:["/ɪˈmɜːrʒən/","n.","غَمر","putting something completely in a liquid",["Tea is made by "," in hot water."]],
coffee:["/ˈkɔːfi/","n.","قهوة","a hot drink made from roasted, ground coffee beans"],
bean:["/biːn/","n.","حبّة (بُن)","the seed of a plant, such as coffee"]
});
Object.assign(F,{goats:"goat",berries:"berry",pours:"pour",poured:"pour",pouring:"pour",hosts:"host",producers:"producer",roasted:"roast",roasting:"roast",ground:"grind",grinding:"grind",steamed:"steam",banned:"ban",bans:"ban",ratios:"ratio",beans:"bean"});
LS.push(
{c:3,l:0,t:"The Legend of Kaldi and the Dancing Goats",p:[
"Coffee is one of the most popular drinks in the world. But where did it come from? There is a famous legend from Ethiopia, in East Africa.",
"The story says that a young man named Kaldi looked after goats. One day, he saw that his goats were full of energy. They were jumping and dancing!",
"Kaldi watched them carefully. He saw that they were eating small red berries from a bush.",
"He tried the berries himself, and he felt happy and awake too.",
"In the story, Kaldi took the berries to a holy man. The man made a drink from them and found that it helped him stay awake during long nights of prayer.",
"Nobody knows if this legend is true. But we do know that the coffee plant first grew wild in Ethiopia.",
"Later, people in Yemen started to grow coffee and make a hot drink from roasted beans. From there, coffee spread to Mecca, Cairo and Istanbul, and then to Europe and the rest of the world.",
"Today, people around the world drink more than two billion cups of coffee every day."],
v:["legend","goat","berry","awake","spread"],
q:["Do you drink coffee? When do you usually drink it?","Do you know any other legends about food or drinks?","Why do you think people like stories like this one?","How does coffee make you feel?","Have you ever tried coffee from Ethiopia or Yemen?"],
f:["Do you think the legend of Kaldi is true? Why or why not?","What other drinks help people stay awake?","Is it healthy to drink a lot of coffee?","Why do you think coffee spread so quickly around the world?","Which country do you think makes the best coffee?"]},
{c:3,l:0,t:"Arabic Coffee: A Cup of Welcome",p:[
"In Kuwait and across the Gulf, Arabic coffee, or gahwa, is much more than a drink. It is a sign of welcome and hospitality.",
"Arabic coffee is different from the coffee many people know. The beans are roasted lightly, so the coffee is light brown or golden, not black.",
"It is usually made with cardamom, and some families also add saffron or cloves. It has a strong smell and a slightly bitter taste.",
"The coffee is made in a special pot called a dallah. It is served in very small cups without handles, called finjan.",
"The host pours a little coffee into the cup. He usually holds the dallah in his left hand and gives the cup with his right hand.",
"The guest drinks the coffee and gives the cup back. To say 'no more, thank you', the guest gently shakes the cup from side to side.",
"Arabic coffee is often served with dates. It is part of weddings, holidays, family visits and the diwaniya.",
"In 2015, UNESCO added Arabic coffee to its list of the world's important cultural heritage."],
v:["hospitality","cardamom","pour","host","heritage"],
q:["Do you drink Arabic coffee at home?","What do you like to eat with your coffee?","Do you prefer Arabic coffee with cardamom or saffron?","Who usually pours the coffee in your family?","How do you show a guest that you are happy to see them?"],
f:["Why do you think coffee is a symbol of welcome in the Gulf?","Should young people learn the old coffee customs?","How is Arabic coffee different from coffee in other countries?","What other traditions are part of your heritage?","Would you teach a visitor how to drink Arabic coffee? What would you tell them?"]},
{c:3,l:1,t:"Arabica or Robusta? The Two Main Types of Coffee",p:[
"Walk into any coffee shop and you will see many names on the menu. But almost all the coffee in the world comes from just two species of plant: Arabica and Robusta.",
"Arabica is the more popular of the two, making up around 60 percent of the world's coffee. It grows best at high altitude, often between 1,000 and 2,000 meters, in cool mountain areas with plenty of rain.",
"Arabica beans are usually sweeter and softer in taste, with notes of fruit, chocolate or flowers. Because the plants are delicate and need careful farming, Arabica is generally more expensive.",
"Robusta, as its name suggests, is a tougher plant. It grows at lower altitude, handles heat better and is more resistant to disease.",
"Robusta beans contain roughly twice as much caffeine as Arabica. This gives the coffee a stronger, more bitter taste, and it is often used in instant coffee and in espresso blends to add body and a thick crema.",
"Brazil is the world's largest coffee producer and grows large amounts of both types. Vietnam is the biggest producer of Robusta, while Colombia and Ethiopia are famous for high-quality Arabica.",
"The way beans are roasted also changes the flavor. A light roast keeps more of the bean's natural taste, while a dark roast tastes smokier and more bitter.",
"So next time you order a coffee, you might ask: is it Arabica, Robusta or a blend of both?"],
v:["altitude","caffeine","bitter","producer","roast"],
q:["Do you know which type of coffee you usually drink?","Do you prefer a sweet, fruity coffee or a strong, bitter one?","Why do you think Arabica is more expensive?","How much caffeine do you have in a normal day?","Have you ever tried coffee from Brazil, Colombia or Ethiopia?"],
f:["Should coffee shops tell customers where their beans come from?","Is it worth paying more for high-quality coffee?","How might climate change affect coffee farming?","Why do you think some countries became big coffee producers?","Would you like to visit a coffee farm? Where?"]},
{c:3,l:1,t:"From Espresso to Cappuccino: A Guide to Coffee Drinks",p:[
"Most of the drinks on a café menu start with the same thing: a shot of espresso. Understanding espresso is the key to understanding everything else.",
"Espresso is made by forcing hot water through finely ground coffee at high pressure. The process takes only about 25 to 30 seconds and produces a small, strong drink with a golden foam on top, called crema.",
"The modern espresso machine was developed in Italy. In the 1940s, Achille Gaggia introduced a lever machine that created much higher pressure, giving espresso the crema we know today.",
"A cappuccino combines espresso with steamed milk and a thick layer of milk foam. Its name is said to come from the Capuchin friars, whose brown robes were a similar color to the drink.",
"A latte uses more steamed milk and only a thin layer of foam, so it is softer and milkier. A flat white, which became popular in Australia and New Zealand, is smaller than a latte and has a stronger coffee taste.",
"Not all coffee needs a machine. Turkish coffee is made by heating very finely ground coffee with water, and sometimes sugar, in a small pot called a cezve. The coffee is not filtered, so the grounds settle at the bottom of the cup.",
"Turkish coffee culture and tradition was added to UNESCO's list of intangible cultural heritage in 2013.",
"Whether you prefer a strong espresso or a creamy latte, every drink is simply a different balance of coffee, milk and water."],
v:["grind","pressure","foam","steam"],
q:["What is your favorite coffee drink? Why?","Do you prefer coffee with milk or without?","Have you ever tried Turkish coffee?","Would you like to learn how to make a cappuccino?","How often do you buy coffee from a café?"],
f:["Why do you think coffee shops have so many different drinks?","Is café coffee better than coffee made at home?","Should coffee shops offer smaller and cheaper drinks?","Which coffee drink would you recommend to a beginner?","How has coffee culture changed in your country?"]},
{c:3,l:2,t:"How Coffeehouses Changed the World",p:[
"Few drinks have shaped social and economic life as deeply as coffee, and much of that influence came not from the drink itself but from the places where people gathered to drink it.",
"By the fifteenth century, coffee was being grown and brewed in Yemen, and the port of Mocha became the center of a profitable trade. From there, coffee drinking spread to Mecca and Cairo, and coffeehouses soon appeared across the Ottoman Empire.",
"In Istanbul, coffeehouses became lively centers of conversation, music, games and news. Not everyone approved of them, and at times coffee was even banned, though never for long.",
"Coffee reached Europe through Venetian merchants in the early seventeenth century. England's first coffeehouse opened in Oxford around 1650, and within a few decades London had hundreds of them.",
"Because anyone could enter for the price of a cup and join the conversation, London coffeehouses earned the nickname 'penny universities'. Merchants, scientists and writers met there to debate ideas and exchange information.",
"Some of these gatherings grew into lasting institutions. Edward Lloyd's coffeehouse, opened in the late 1680s, became a meeting place for ship owners and investors willing to share the risks of sea voyages, and it gave rise to the famous insurance market Lloyd's of London.",
"In a similar way, traders who met at Jonathan's Coffee House helped lay the foundations of the London Stock Exchange.",
"Coffeehouses also spread news. Before newspapers were common, customers came to hear the latest reports on ships, prices and markets, and some coffeehouses kept printed news sheets for their visitors to read.",
"From Mocha to London, the coffeehouse proved to be more than a place to drink: it was an engine of trade, information and public debate."],
v:["merchant","ban","insurance","institution","debate"],
q:["Why do you think coffeehouses became places for news and debate?","Are there places in your city where people meet to discuss ideas?","Why do you think some people disapproved of coffeehouses?","How is a modern café different from an old coffeehouse?","Do you prefer to work or study in a café? Why?"],
f:["Can a meeting place really change the economy?","What plays the role of the coffeehouse today: social media, cafés or something else?","Where do people in your city go to meet friends and share news?","Which institution in this article surprised you the most?","How does the diwaniya compare with the coffeehouses of London?"]},
{c:3,l:2,t:"The Science of Brewing a Better Cup",p:[
"Brewing coffee may look simple, but every cup is the result of chemistry. When hot water meets ground coffee, it dissolves hundreds of compounds that give coffee its flavor, aroma and body. This process is called extraction.",
"The goal is balance. If too little is extracted, the coffee tastes sour and thin; if too much is extracted, it becomes harsh and bitter. Many experts aim to dissolve roughly 18 to 22 percent of the coffee's weight.",
"Grind size is one of the most powerful tools for controlling extraction. Finer particles have more surface area, so water extracts them faster, while coarser particles release their flavor more slowly.",
"That is why each brewing method needs a different grind. Espresso, which takes about half a minute, requires a very fine grind, whereas a French press, which relies on immersion for around four minutes, needs a coarse one.",
"Water temperature matters too. Most guidelines recommend water between about 90 and 96 degrees Celsius: cooler water extracts too little, while boiling water can pull out unpleasant bitterness.",
"The ratio of coffee to water shapes the strength of the cup. A common starting point for filter coffee is about one gram of coffee for every 15 to 17 grams of water, adjusted to taste.",
"Cold brew takes a completely different approach. Coarse coffee is soaked in cold water for 12 to 24 hours, producing a smooth, less acidic drink, because many bitter compounds dissolve poorly at low temperatures.",
"Even the water itself plays a role: very soft water can make coffee taste flat, while very hard water can hide its flavors. In the end, the perfect cup is a matter of personal taste, but understanding the science makes it far easier to find."],
v:["extraction","sour","grind","ratio","immersion"],
q:["How do you usually make coffee at home?","Have you ever had coffee that tasted too sour or too bitter?","Why do you think grind size matters so much?","Have you tried cold brew? Did you like it?","Would you use a scale to measure your coffee? Why or why not?"],
f:["Is making coffee more of a science or an art?","Is it worth buying expensive equipment to make coffee at home?","Why do you think specialty coffee has become so popular?","What other everyday activities involve hidden science?","If you opened a café, which brewing methods would you offer?"]}
);

/* ---------- categories: News & AI ---------- */
CAT.push(["News","background:#e6e9f5;color:#2d3a7a;","Science, space, technology and world news explained simply — never politics."],["Artificial Intelligence","background:#efe6f8;color:#5b2d86;","How AI works, how to use it well, and the latest AI news."]);

/* ---------- daily lessons (content.js) ---------- */
if(typeof EXTRA!=='undefined'){Object.assign(V,EXTRA.words||{});Object.assign(F,EXTRA.forms||{});(EXTRA.lessons||[]).forEach(l=>LS.push(l));}

/* ---------- lesson photos (img/lessons/lesson-N.jpg) ---------- */
[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99].forEach(i=>{if(LS[i]&&!LS[i].img)LS[i].img='/img/lessons/lesson-'+i+'.jpg';});
/* photo credits (free stock photos): index -> [photographer, unsplash photo id] */
const PHOTO_CREDIT={70:['Ryan Waring','164_6wVEHfI'],71:['CardMapr.nl','XH2JFgT4Abc'],72:['Kristin Whylly','Ugc7Ev16XRc'],73:['Lauren Kay','upENrpI3bAY'],74:['tanvi sharma','-4bD2p5zbdA'],75:['Jakub \u017berdzicki','IWAiMMBVY9E'],76:['Andrey Matveev','AKEMh3y86dE'],77:['Fayaz Ahmed Sunny','LlniHzPB1a8'],78:['Bernd Dittrich','l6sBLZr9mkQ'],79:['Jisu Han','-LQJ7fB9amY'],80:['Pavel Brodsky','auK19KSCKM8'],81:['Aerps.com','dg6brj2PnOg'],82:['Marija Zaric','-hE93kISEo4'],83:['Clay Banks','tgquMvhNLc4'],84:['Bern Fresen','qAWrzGCDpzM'],85:['Nathan Dumlao','ybn7jei_-i4'],86:['John Bell','70WS-H8l4tk'],87:['Ling App','p5VW_ZUon7o'],88:['Julietta Watson','1VT2qoBtc-k'],89:['Etienne Martin','2_K82gx9Uk8'],90:['montatip lilitsanong','IDHESUEbDgY'],91:['Andres Hernandez','fF9LOC5sMOQ'],92:['Callum Mullin','9nUvpp2sos4'],93:['Pinho','yjXAtMCPdGs'],94:['Paper Textures','Vq1FQ_uNppw'],95:['Tran Mau Tri Tam','QwAL909kTiY'],96:['Adam Bartoszewicz','IKAv1jMk8EA'],97:['Rachel Brenner','A1wzMskhU_c'],98:['NASA','wAkLQnT2TC0'],99:['Ice Family','fckPJQ8b6Ec']};
Object.keys(PHOTO_CREDIT).forEach(i=>{if(LS[i]&&!LS[i].cr)LS[i].cr={n:PHOTO_CREDIT[i][0],u:'https://unsplash.com/photos/'+PHOTO_CREDIT[i][1],s:'Unsplash'};});
/* picture-dictionary posters (img/posters/lesson-N.jpg) */
[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,54,55,56,57,58,60,61,62,63,64,65,67,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,85,86,87].forEach(i=>{if(LS[i]&&!LS[i].poster)LS[i].poster='/img/posters/lesson-'+i+'.jpg';});

/* ---------- app ---------- */
const ICON={
c0:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
c1:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></svg>',
c2:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
c3:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3c-.6.8-.6 1.7 0 2.5M12 3c-.6.8-.6 1.7 0 2.5"/><path d="M3 21h16"/></svg>',
c4:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12h7M7 15h4"/></svg>',
c5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 14l2-5 2 5M10.6 12.5h2.8"/></svg>',
spk:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
starOn:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/></svg>',
starOff:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9z"/></svg>',
x:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
stop:'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h14v14H5z"/></svg>'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let fav=[],savedL=[];
let st={view:'home',cat:-1,lvl:-1,id:0,playing:false};
function save(){}
function say(w){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=0.85;s.speak(u);}catch(e){}}
function hush(){try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){}}
function key(w){const c=w.toLowerCase().replace(/[^a-z'-]/g,'').replace(/^['-]+|['-]+$/g,'').replace(/'s$/,'');return V[c]?c:F[c];}
function tog(k){if(!AUTH.user){needLogin('save words');return;}const on=fav.includes(k);fav=on?fav.filter(x=>x!==k):[...fav,k];render();cloudWord(k,!on);}
function go(s,top){hush();Object.assign(st,{playing:false},s);const h=st.view==='lesson'?'lesson-'+st.id:st.view==='quiz'?'quiz-'+st.id:st.view==='words'?'words':st.view==='account'?'account':st.view==='home'?'':(st.cat>=0?'cat-'+st.cat:'lessons');if(h)location.hash=h;else history.replaceState(null,'',location.pathname+location.search);render();if(top)window.scrollTo(0,0);}
function play(){const s=window.speechSynthesis;if(!s)return;s.cancel();if(st.playing){st.playing=false;render();return;}const L=LS[st.id];const u=new SpeechSynthesisUtterance(L.t+'. '+L.p.join(' '));u.lang='en-US';u.rate=0.9;u.onend=()=>{st.playing=false;render();};st.playing=true;render();s.speak(u);}

const LINK_RE=/^([^a-z0-9]*)((?:[a-z0-9-]+\.)+(?:app|com|io|net))([^a-z0-9]*)$/i;
function toks(s){return s.split(' ').map(w=>{const m=w.match(LINK_RE);if(m&&m[2].toLowerCase()!=='vercel.app')return `${esc(m[1])}<a class="plink" href="https://${esc(m[2])}/" target="_blank" rel="noopener">${esc(m[2])}</a>${esc(m[3])}`;const k=key(w);if(!k)return esc(w);const on=fav.includes(k);return `<button type="button" class="w${on?' on':''}" data-tog="${k}" aria-label="${on?'Remove':'Save'} ${k}">${esc(w)}</button>`;}).join(' ');}
function badge(l){return `<span class="badge" style="${LEV[l][2]}">${LEV[l][1]}</span><span class="lvl">${LEV[l][0]}</span>`;}
function fmtDate(d){try{return new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});}catch(e){return d;}}
function arT(L){return window.LANG==='ar'&&window.AR&&window.AR.t[L.t]||'';}
function arL(L){return window.LANG==='ar'&&window.AR&&window.AR.l[L.t]||null;}
function trLine(t,c){return t?`<div class="tr${c?' '+c:''}" dir="rtl" lang="ar">${esc(t)}</div>`:'';}
function card(i,small){const L=LS[i];return `<button type="button" class="card" data-open="${i}"><span class="band${small?' sm':''}">${cover(L,i)}</span><span class="cb"><span class="ct">${esc(L.t)}</span>${arT(L)?`<span class="tr tr-c" dir="rtl" lang="ar">${esc(arT(L))}</span>`:''}${small?'':`<span class="cn">${CAT[L.c][0]}${L.d?' · '+fmtDate(L.d):''}</span>`}<span class="bl">${badge(L.l)}</span></span></button>`;}
function wordRow(k){const e=V[k];return `<div class="fr"><button type="button" class="spk round" data-say="${k}" aria-label="Play pronunciation">${ICON.spk}</button><div class="fm"><div class="fl"><span class="vw">${k}</span><b class="ipa">${e[0]}</b><span class="pos sm">${POS[e[1]]||e[1]}</span></div><div class="def">${esc(e[3])}</div><div class="ar" dir="rtl">${esc(e[2])}</div></div><button type="button" class="icon" data-tog="${k}" aria-label="Remove from My Words">${ICON.x}</button></div>`;}

function viewList(){
 const idx=LS.map((x,i)=>i).filter(i=>SHOW(i)&&(st.cat<0||LS[i].c===st.cat)&&(st.lvl<0||LS[i].l===st.lvl)).sort((x,y)=>((LS[y].d||'')+String(y).padStart(5,'0'))<((LS[x].d||'')+String(x).padStart(5,'0'))?-1:1);
 const filters=[['All levels',-1]].concat(LEV.map((l,i)=>[l[0],i])).map(([n,i])=>`<button type="button" class="pill${i===st.lvl?' on':''}" data-lvl="${i}">${n}</button>`).join('');
 return `<section class="box head"><div class="crumb">Lessons</div><h1>${st.cat<0?'All Lessons':CAT[st.cat][0]}</h1><p class="sub">${st.cat<0?'Success stories, banks and finance, and world cultures.':CAT[st.cat][2]}</p><div class="pills" role="group" aria-label="Level">${filters}</div></section>
 ${idx.length?'':'<p class="sub pad">No lessons match this filter yet.</p>'}<div class="grid">${idx.map(i=>card(i)).join('')}</div>`;
}
function viewWords(){
 if(!AUTH.user)return `<section class="box ex"><div class="exn">Saved vocabulary</div><h1>My Words</h1><p class="sub">Sign in to save words and lessons. Your list is kept safely in the cloud, so you can use it on any device.</p><button type="button" class="call-b go" data-account>Sign in or create an account</button></section>`;
 const ls=savedL.map(t=>LS.findIndex(L=>L.t===t)).filter(i=>i>=0&&SHOW(i));
 return `<section class="box ex"><div class="exn">Saved lessons</div><h1>My Lessons <span class="cnt">(${ls.length})</span></h1>${ls.length?`<div class="sl">${ls.map(i=>`<button type="button" class="sl-i" data-open="${i}"><span class="sl-t">${esc(LS[i].t)}</span><span class="sl-c">${CAT[LS[i].c][0]} · ${LEV[LS[i].l][0]}</span></button>`).join('')}</div>`:'<p class="sub">No saved lessons yet. Tap the bookmark icon on any lesson.</p>'}</section>
 <section class="box ex"><div class="exn">Saved vocabulary</div><h1>My Words <span class="cnt">(${fav.length})</span></h1>${fav.length?`<div class="tbl">${fav.filter(k=>V[k]).map(wordRow).join('')}</div>`:'<p class="sub">Your list is empty. Tap any dotted word in a lesson to save it.</p>'}</section>`;
}
function viewAccount(){
 if(AUTH.user){const nm=uName(),av=uAvatar();return `<section class="box ex"><div class="exn">Account</div><h1>${nm?'Hello, '+esc(nm):'You are signed in'}</h1>
 <div class="av-row">${av?`<img class="av" src="${esc(av)}" alt="Your photo">`:`<span class="av" aria-hidden="true">${esc((nm||AUTH.user.email||'?')[0].toUpperCase())}</span>`}<div><label class="call-b ghost sm filebtn">${av?'Change photo':'Add a photo'}<input id="avfile" type="file" accept="image/*"></label><div class="call-s" id="avstatus" role="status"></div></div></div>
 <form id="namef" class="login"><label class="call-l" for="uname">Your name</label><input id="uname" class="call-in" type="text" maxlength="40" autocomplete="name" value="${esc(nm)}" placeholder="Your name"><div class="call-btns"><button type="submit" class="call-b go">Save name</button></div></form>
 <p class="sub">${esc(AUTH.user.email||'')} · ${fav.length} saved words · ${savedL.length} saved lessons</p><div class="call-btns"><button type="button" class="call-b go" data-words>Open My Words</button><button type="button" class="call-b ghost" data-signout>Sign out</button></div></section>`;}
 if(AUTH.recovery)return `<section class="box ex"><div class="exn">Account</div><h1>Choose a new password</h1><form id="newpassf" class="login"><label class="call-l" for="newpass">New password</label><input id="newpass" class="call-in" type="password" required minlength="6" autocomplete="new-password"><div class="call-btns"><button type="submit" class="call-b go">Save password</button></div></form><div class="call-s" id="loginstatus" role="status"></div></section>`;
 const up=AUTH.mode==='signup';
 return `<section class="box ex"><div class="exn">Account</div><h1>${up?'Create your account':'Sign in to englii'}</h1><p class="sub">${up?'Choose an email and a password. You will be signed in straight away.':'Sign in with your email and password.'}</p>

 <form id="loginf" class="login"><label class="call-l" for="loginemail">Email</label><input id="loginemail" class="call-in" type="email" required autocomplete="email" inputmode="email" placeholder="you@example.com">
 <label class="call-l" for="loginpass" style="margin-top:12px">Password</label><input id="loginpass" class="call-in" type="password" required minlength="6" autocomplete="${up?'new-password':'current-password'}" placeholder="${up?'At least 6 characters':''}">
 <div class="call-btns"><button type="submit" class="call-b go">${up?'Create account':'Sign in'}</button></div></form>
 <div class="call-s" id="loginstatus" role="status">${AUTH.ready?'':'Loading…'}</div>
 <div class="call-btns"><button type="button" class="call-b ghost" data-authmode="${up?'signin':'signup'}">${up?'I already have an account':'New here? Create an account'}</button>${up?'':'<button type="button" class="linkbtn" data-forgot>Forgot password?</button>'}</div></section>`;
}
function dataChart(C){const W=640,H=300,L=52,R=16,T=34,B=46,iw=W-L-R,ih=H-T-B,n=C.y.length,u=C.u||'';const lo=C.min!=null?C.min:Math.min(0,...C.y),hi=Math.max(...C.y);const step=(()=>{const r=(hi-lo)/4||1,p=Math.pow(10,Math.floor(Math.log10(r)));return [1,2,2.5,5,10].map(m=>m*p).find(s=>s>=r);})();const top=Math.ceil(hi/step)*step,bot=Math.floor(lo/step)*step,Y=v=>T+ih-(v-bot)/(top-bot||1)*ih,fmt=v=>(Math.round(v*10000)/10000).toLocaleString('en-US',{maximumFractionDigits:4})+u;let g='';for(let v=bot;v<=top+1e-9;v+=step)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="cg${v===0?' c0':''}"/><text x="${L-8}" y="${Y(v)+4}" class="cy">${fmt(v)}</text>`;const bw=iw/n;let m='';if(C.type==='line'){const pts=C.y.map((v,i)=>[L+bw*i+bw/2,Y(v)]);m=`<polyline class="cl" points="${pts.map(p=>p.join(',')).join(' ')}"/>`+pts.map((p,i)=>`<circle class="cd" cx="${p[0]}" cy="${p[1]}" r="5"/><text class="cv" x="${p[0]}" y="${p[1]-12}">${fmt(C.y[i])}</text>`).join('');}else{m=C.y.map((v,i)=>{const x=L+bw*i+bw*0.18,w=bw*0.64,y0=Y(bot>0?bot:0),y1=Y(v);return `<rect class="cb${v<0?' neg':''}" x="${x}" y="${Math.min(y0,y1)}" width="${w}" height="${Math.max(1,Math.abs(y1-y0))}" rx="3"/><text class="cv" x="${x+w/2}" y="${v<0?y1+16:y1-8}">${fmt(v)}</text>`;}).join('');}const xl=C.x.map((x,i)=>`<text class="cx" x="${L+bw*i+bw/2}" y="${H-B+20}">${esc(x)}</text>`).join('');return `<figure class="dt dc"><figcaption class="dtt">${esc(C.t)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(C.t)}">${g}${m}${xl}</svg>${C.n?`<div class="dtn">${esc(C.n)}</div>`:''}</figure>`;}
function dataTable(T){const cls=c=>/^\+/.test(c)?' up':/^[−-]\d/.test(c)?' down':'';return `<figure class="dt"><figcaption class="dtt">${esc(T.t)}</figcaption><div class="dts"><table><thead><tr>${T.h.map((h,i)=>`<th scope="col" class="${i&&T.r.every(r=>/^[−+\-]?[\d.,]+%?$/.test(String(r[i]))||r[i]==='')?'n':'t'}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.r.map(r=>`<tr>${r.map((c,i)=>`<td class="${i?(/^[−+\-]?[\d.,]+%?$/.test(String(c))?'n':'t'):'k'}${cls(String(c))}">${esc(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${T.n?`<div class="dtn">${esc(T.n)}</div>`:''}</figure>`;}
function exHead(n,t,hint){return `<div class="exn">Exercise ${n}</div><h2>${t}</h2><div class="hint">${hint}</div>`;}
function viewLesson(){
 const L=LS[st.id];
 const vocab=L.v.map(k=>{const e=V[k];const on=fav.includes(k);const x=e[4]||['',''];return `<div class="vr"><div class="vl"><div class="vh"><span class="vw">${k}</span><button type="button" class="spk" data-say="${k}" aria-label="Play pronunciation">${ICON.spk}</button></div><div class="vh"><span class="pos">${POS[e[1]]||e[1]}</span><button type="button" class="icon star${on?' on':''}" data-tog="${k}" aria-label="${on?'Remove from':'Save to'} My Words">${on?ICON.starOn:ICON.starOff}</button></div></div><div class="vd"><div class="def"><b class="ipa">${e[0]}</b> ${esc(e[3])}</div><div class="ar" dir="rtl">${esc(e[2])}</div><div class="exs">${esc(x[0])}<b>${k}</b>${esc(x[1])}</div></div></div>`;}).join('');
 const A=arL(L);
 const qs=(a,t)=>a.map((s,i)=>`<div class="q"><span>${i+1}.</span><div>${toks(s)}</div></div>${trLine(t&&t[i],'tr-q')}`).join('');
 const rel=LS.map((x,i)=>i).filter(i=>i!==st.id&&SHOW(i)&&LS[i].c===L.c);
 return `<section class="box head hero"><div class="hm"><div class="crumb"><button type="button" class="lk" data-home>Lessons</button> / <button type="button" class="lk" data-cat="${L.c}">${CAT[L.c][0]}</button></div><h1>${esc(L.t)}</h1>${trLine(arT(L),'tr-h')}${L.d?`<div class="date">${fmtDate(L.d)}</div>`:''}<div class="bl">${badge(L.l)}</div><div class="share-row"><button type="button" class="sh-btn" data-share aria-label="Share this lesson"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></button><button type="button" class="sh-btn" data-copy aria-label="Copy lesson link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg></button><button type="button" class="sh-btn${savedL.includes(L.t)?' sh-on':''}" data-savelesson aria-label="Save this lesson" aria-pressed="${savedL.includes(L.t)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="${savedL.includes(L.t)?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button><button type="button" class="sh-btn sh-call" data-callopen aria-label="Video call with a teacher"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/></svg></button></div></div>${L.imgFull?`<div class="pic pic-full"><img src="${L.imgFull}" alt=""></div>`:`<div class="pic">${cover(L,'p'+st.id)}${L.cr?`<p class="pic-cr">Photo: <a href="${esc(L.cr.u)}" target="_blank" rel="noopener">${esc(L.cr.n)}</a> / ${esc(L.cr.s)}</p>`:''}</div>`}</section>${callPanel(L)}
 <section class="box ex">${exHead(1,'Vocabulary','Repeat each word, definition, and example sentence. Tap the star to save a word.')}<div class="tbl">${vocab}</div></section>
 ${L.poster?`<section class="box poster"><div class="exn">Picture Dictionary</div><p class="sub">Look at the picture and say each word aloud. Tap the poster to open it in full size.</p><a href="${L.poster}" target="_blank" rel="noopener" aria-label="Open the picture dictionary poster in full size"><img ${POSTER_SEEN.has(L.poster)?'src':'data-psrc'}="${L.poster.replace('/posters/','/posters/w/').replace(/\.jpg$/,'.webp')}" alt="Picture dictionary poster: ${esc(L.t)}" width="900" height="1125" decoding="async"></a></section>`:''}
 <section class="box ex">${exHead(2,'Article','Read the article aloud. Tap any dotted word to save it to My Words.')}<div class="player"><button type="button" class="playb" data-play aria-label="${st.playing?'Stop':'Listen to the article'}">${st.playing?ICON.stop:ICON.play}</button><div><div class="pl1">AI Generated Audio</div><div class="pl2">${st.playing?'Stop':'Listen to the article'}</div></div><div class="track"></div></div><div class="at">${esc(L.t)}</div>${trLine(arT(L),'tr-h')}${L.p.map((p,k)=>`<p class="para">${toks(p)}</p>`+trLine(A&&A.p&&A.p[k],'tr-p')+(L.pics||[]).filter(x=>x[1]===k).map(x=>`<figure class="lpic"><img src="${x[0]}" alt="${esc(x[2]||'')}" loading="lazy">${x[2]?`<figcaption>${esc(x[2])}</figcaption>`:''}</figure>`).join('')).join('')}${(L.tb||[]).map(dataTable).join('')}${(L.ch||[]).map(dataChart).join('')}</section>
 ${L.ex&&L.ex.length?`<section class="box ex">${exHead(3,'Practice Problems','Solve each problem on paper, then tap “Show answer” to check your work.')}${L.ex.map((p,i)=>`<div class="pb"><div class="q"><span>${i+1}.</span><div>${toks(p.q)}</div></div><details class="ans"><summary>Show answer</summary><div>${p.a.split('\n').map(s=>`<p>${esc(s)}</p>`).join('')}</div></details></div>`).join('')}</section>`:''}
 <section class="box ex">${exHead(L.ex&&L.ex.length?4:3,'Discussion','Have a discussion based on the following questions.')}${qs(L.q,A&&A.q)}</section>
 <section class="box ex">${exHead(L.ex&&L.ex.length?5:4,'Further Discussion','Have a discussion based on the following questions.')}${qs(L.f,A&&A.f)}</section>
 <section class="box quizcta"><div><div class="exn">Check yourself</div><h2 class="qz-h">Take the lesson quiz</h2><p class="sub">Short questions on the words and the article. About 3 minutes.</p></div><button type="button" class="call-b go" data-quiz>Start quiz</button></section>
 <section class="src"><div class="srct">Source</div><p>${esc(L.src||'An original learning text based on general, publicly known information.')}</p></section>
 <h2 class="rh">Related Lessons</h2><div class="grid">${rel.map(i=>card(i,true)).join('')}</div>`;
}

const TILE_IMG=["/cat-success.png","/cat-finance.png","/cat-cultures.png","/cat-coffee.png","/cat-news.png","/cat-ai.png"];
const TILE=[["Success","linear-gradient(160deg,#e9f6e4,#cfe8c4)","#3f6b2f"],["Finance","linear-gradient(160deg,#e5eefb,#c7daf5)","#244f86"],["Cultures","linear-gradient(160deg,#fbeee0,#f2d6b8)","#8a4f1c"],["Coffee","linear-gradient(160deg,#f3e8dc,#e2cbb0)","#5f3b1c"],["News","linear-gradient(160deg,#eef1fb,#cfd6f0)","#2d3a7a"],["AI","linear-gradient(160deg,#f5eefc,#dccaf0)","#5b2d86"]];
const SHOW=i=>!!LS[i]&&!LS[i].hide;
function newestIdx(){return LS.map((x,i)=>i).filter(SHOW).sort((x,y)=>((LS[y].d||'')+String(y).padStart(5,'0'))<((LS[x].d||'')+String(x).padStart(5,'0'))?-1:1);}
const IC_SEARCH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
const IC_HOME='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>';
const IC_BOOK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>';
const IC_CHAT='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>';
function searchHits(q){q=q.trim().toLowerCase();if(q.length<2)return [];return newestIdx().filter(i=>{const L=LS[i];return L.t.toLowerCase().includes(q)||CAT[L.c][0].toLowerCase().includes(q)||L.v.some(w=>w.includes(q));}).slice(0,6);}
function renderHits(q){const box=document.getElementById('hres');if(!box)return;const h=searchHits(q);if(q.trim().length<2){box.hidden=true;box.innerHTML='';return;}box.hidden=false;box.innerHTML=h.length?h.map(i=>`<button type="button" class="hit" data-open="${i}"><span class="hit-t">${esc(LS[i].t)}</span><span class="hit-c">${CAT[LS[i].c][0]} · ${LEV[LS[i].l][0]}</span></button>`).join(''):`<div class="hit-none">No lessons found</div>`;}
function viewHome(){
 const CTINT=['#e3f6e8','#e1edfb','#fde5da','#f3ebe1','#dfe3fb','#ece2fb'];
 const tiles=CAT.map((c,i)=>{const n=LS.filter(L=>L.c===i&&!L.hide).length;const t=TILE[i]||[c[0],'#eef2f7','#334'];return `<button type="button" class="ccard" data-cat="${i}" aria-label="${t[0]}, ${n} lessons"><span class="ccard-top" style="background:${CTINT[i]||'#eef2f7'}">${TILE_IMG[i]?`<img src="${TILE_IMG[i]}" alt="" width="92" height="92" draggable="false">`:`<span class="tile-ic" style="background:${t[1]};color:${t[2]}">${ICON['c'+i]}</span>`}</span><span class="ccard-b"><span class="ccard-n">${t[0]}</span><span class="ccard-c">${n} lessons</span></span></button>`;}).join('');
 const dots=CAT.map((c,i)=>`<span class="cdot${i?'':' on'}"></span>`).join('');
 const lat=newestIdx().slice(0,6);
 const latest=lat.map((li,k)=>{const T=LS[li];return `<button type="button" class="today" data-open="${li}"><span class="today-pic">${cover(T,'today'+k)}</span><span class="today-b"><span class="today-k">${k?'New':"Today's lesson"} · ${(TILE[T.c]||CAT[T.c])[0]}</span><span class="today-t">${esc(T.t)}</span>${arT(T)?`<span class="tr tr-c" dir="rtl" lang="ar">${esc(arT(T))}</span>`:''}<span class="today-l">${LEV[T.l][0]}</span></span></button>`;}).join('');
 const ldots=lat.map((x,k)=>`<span class="cdot${k?'':' on'}"></span>`).join('');
 return `<section class="home">
 <div class="home-top"><button type="button" class="round-btn rb-lang" data-lang aria-label="${window.LANG==='ar'?'English':'العربية'}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/></svg></button><button type="button" class="round-btn" data-words aria-label="My Words">${ICON.starOn}${fav.length?`<span class="rb-n">${fav.length}</span>`:''}</button><button type="button" class="round-btn" data-all aria-label="All lessons"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button><button type="button" class="round-btn" data-account aria-label="${AUTH.user?'Account':'Sign in'}">${uAvatar()?`<img class="av-sm" src="${esc(uAvatar())}" alt="">`:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'}</button></div>
 <div class="hs"><label class="sr-only" for="hsearch">Search lessons</label><span class="hs-ic">${IC_SEARCH}</span><input id="hsearch" class="hs-in" type="search" placeholder="Search ${LS.filter(L=>!L.hide).length} lessons" autocomplete="off" enterkeyhint="search"><div id="hres" class="hres" hidden></div></div>
 <div class="home-hero"><img class="home-banner" src="/home-logo.webp" alt="englii" width="608" height="640"><h1 class="sr-only">englii — learn English every day</h1></div>
 <nav class="les-row hrow" aria-label="Latest lessons">${latest}</nav>
 <div class="cdots" aria-hidden="true">${ldots}</div>
 <nav class="cat-row hrow" aria-label="Categories">${tiles}</nav>
 <div class="cdots" aria-hidden="true">${dots}</div>
 </section>`;
}
document.addEventListener('input',e=>{if(e.target.id==='hsearch')renderHits(e.target.value);});
/* category row: mouse drag to scroll, dots follow */
(()=>{let d=null,moved=false;
 document.addEventListener('pointerdown',e=>{const r=e.target.closest&&e.target.closest('.hrow');moved=false;if(!r||e.pointerType!=='mouse')return;d={r,x:e.clientX,s:r.scrollLeft};r.classList.add('drag');});
 document.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5)moved=true;d.r.scrollLeft=d.s-dx;});
 const end=()=>{if(!d)return;d.r.classList.remove('drag');d=null;};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
 document.addEventListener('click',e=>{if(moved&&e.target.closest&&e.target.closest('.hrow')){e.preventDefault();e.stopPropagation();moved=false;}},true);
 document.addEventListener('scroll',e=>{const r=e.target;if(!r.classList||!r.classList.contains('hrow'))return;const c=r.firstElementChild;if(!c)return;const step=c.offsetWidth+12;const max=r.scrollWidth-r.clientWidth;const n=r.children.length;const sl=Math.abs(r.scrollLeft);let i=Math.round(sl/step);if(sl>=max-4)i=n-1;const dd=r.nextElementSibling;if(!dd||!dd.classList.contains('cdots'))return;[...dd.children].forEach((x,k)=>x.classList.toggle('on',k===i));},true);
})();
function lessonUrl(){return location.origin+'/#lesson-'+st.id;}
function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('on'),2200);}
async function copyLesson(){const u=lessonUrl();try{await navigator.clipboard.writeText(u);}catch(e){const a=document.createElement('textarea');a.value=u;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(_){}a.remove();}toast('Link copied');}
async function shareLesson(){const L=LS[st.id];const data={title:L.t+' · englii',text:'Read this English lesson on englii: '+L.t,url:lessonUrl()};if(navigator.share){try{await navigator.share(data);}catch(e){}}else copyLesson();}
const CALL={room:null,host:true,api:null,open:false};
(function(){const m=location.search.match(/[?&]call=(englii-[a-zA-Z0-9-]{4,64})/);if(m){CALL.room=m[1];CALL.host=false;CALL.open=true;}})();
function callLink(){return location.origin+'/?call='+CALL.room+'#lesson-'+st.id;}
function callPanel(L){if(!CALL.open)return '';const nm=(()=>{try{return localStorage.getItem('englii-name')||'';}catch(e){return '';}})();
 return `<section class="box callbox" id="callbox" aria-label="Video call"><div class="call-h"><h2 class="call-t">${CALL.host?'Video call with your teacher':'You are invited to a video lesson'}</h2><button type="button" class="call-x" data-callclose aria-label="Close video call"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <p class="call-p">${CALL.host?'Invite your teacher, then start the call. You will both see this lesson while you talk.':'Type your name and join. The camera and microphone will ask for permission.'}</p>
 <label class="call-l" for="callname">Your name</label><input id="callname" class="call-in" type="text" maxlength="40" autocomplete="name" value="${esc(nm)}" placeholder="${CALL.host?'Student':'Teacher'}">
 <div class="call-btns">${CALL.host?`<button type="button" class="call-b wa-b" data-callinvite>Invite teacher on WhatsApp</button><button type="button" class="call-b ghost" data-callcopy>Copy invite link</button>`:''}<button type="button" class="call-b go" data-callstart>${CALL.host?'Start call':'Join call'}</button></div>
 <div class="call-s" id="callstatus" role="status"></div><div class="call-v" id="callv" hidden></div></section>`;}
function callOpen(){if(!CALL.room){CALL.room='englii-'+st.id+'-'+Math.random().toString(36).slice(2,8);CALL.host=true;}CALL.open=true;render();setTimeout(()=>{const b=document.getElementById('callbox');if(b)b.scrollIntoView({behavior:'smooth',block:'start'});},50);}
function callClose(){if(CALL.api){try{CALL.api.dispose();}catch(e){}CALL.api=null;}CALL.open=false;if(location.search){history.replaceState(null,'',location.pathname+location.hash);}if(!CALL.host)CALL.room=null;render();}
function callName(){const i=document.getElementById('callname');const v=(i&&i.value.trim())||(CALL.host?'Student':'Teacher');try{localStorage.setItem('englii-name',v);}catch(e){}return v;}
function callInvite(){callName();const L=LS[st.id];window.open('https://wa.me/?text='+encodeURIComponent('Hello! Please join my englii video lesson "'+L.t+'": '+callLink()),'_blank','noopener');toast('Invite ready to send');}
async function callCopy(){const u=callLink();try{await navigator.clipboard.writeText(u);}catch(e){}toast('Invite link copied');}
function loadScript(src){return new Promise((ok,no)=>{if(window.JitsiMeetExternalAPI)return ok();const s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
async function callStart(){const st_=document.getElementById('callstatus'),v=document.getElementById('callv');const say=t=>{if(st_)st_.textContent=t;};
 if(CALL.api)return;say('Connecting…');const name=callName();
 try{const r=await fetch('/api/call-token?room='+encodeURIComponent(CALL.room)+'&name='+encodeURIComponent(name)+'&host='+(CALL.host?1:0),{cache:'no-store'});const d=await r.json().catch(()=>({}));
  if(!r.ok){say(d.error==='not_configured'?'Video calls are not switched on yet. The site owner needs to add the call service keys.':'Sorry, the call could not start. Please try again.');return;}
  await loadScript('https://8x8.vc/'+d.appId+'/external_api.js');
  v.hidden=false;v.innerHTML='';
  CALL.api=new JitsiMeetExternalAPI('8x8.vc',{roomName:d.appId+'/'+CALL.room,jwt:d.jwt,parentNode:v,width:'100%',height:'100%',userInfo:{displayName:name},configOverwrite:{prejoinConfig:{enabled:false},disableDeepLinking:true},interfaceConfigOverwrite:{MOBILE_APP_PROMO:false}});
  CALL.api.addListener('readyToClose',callClose);say(CALL.host?'Call started. Your teacher can join with the invite link.':'You joined the call.');
 }catch(e){say('Sorry, the call could not start. Please check your connection and try again.');}}
const AUTH={user:null,ready:false,sb:null,mode:'signin',recovery:false};
if(/type=recovery/.test(location.hash))AUTH.recovery=true;
const SB_URL='https://soipvmsxuxodeyfvheqq.supabase.co',SB_KEY='sb_publishable_0IdsJvs4cV0ZgvLnNiBV5g_xioli8ES';
function needLogin(what){toast('Sign in to '+what);go({view:'account'},true);}
async function loadCloud(){if(!AUTH.user||!AUTH.sb)return;const [w,l]=await Promise.all([AUTH.sb.from('saved_words').select('word').order('created_at'),AUTH.sb.from('saved_lessons').select('lesson_key').order('created_at',{ascending:false})]);if(!w.error)fav=w.data.map(r=>r.word);if(!l.error)savedL=l.data.map(r=>r.lesson_key);
 try{const old=JSON.parse(localStorage.getItem('englii-words')||'null');if(Array.isArray(old)&&old.length){const add=old.filter(k=>V[k]&&!fav.includes(k));if(add.length){await AUTH.sb.from('saved_words').upsert(add.map(word=>({word})),{onConflict:'user_id,word',ignoreDuplicates:true});fav=fav.concat(add);}localStorage.removeItem('englii-words');}}catch(e){}
 render();}
async function cloudWord(k,on){const r=on?await AUTH.sb.from('saved_words').upsert({word:k},{onConflict:'user_id,word',ignoreDuplicates:true}):await AUTH.sb.from('saved_words').delete().eq('word',k);if(r.error){toast('Could not save. Please try again.');loadCloud();}}
async function togLesson(){if(!AUTH.user){needLogin('save lessons');return;}const t=LS[st.id].t,on=savedL.includes(t);savedL=on?savedL.filter(x=>x!==t):[t,...savedL];render();toast(on?'Removed from My Lessons':'Saved to My Lessons');const r=on?await AUTH.sb.from('saved_lessons').delete().eq('lesson_key',t):await AUTH.sb.from('saved_lessons').upsert({lesson_key:t},{onConflict:'user_id,lesson_key',ignoreDuplicates:true});if(r.error){toast('Could not save. Please try again.');loadCloud();}}
async function doLogin(email,pass){const s=document.getElementById('loginstatus');const say=t=>{if(s)s.textContent=t;};if(!AUTH.sb){say('Sign-in is not available right now. Please check your connection.');return;}
 say(AUTH.mode==='signup'?'Creating your account…':'Signing in…');
 if(AUTH.mode==='signup'){const {data,error}=await AUTH.sb.auth.signUp({email,password:pass,options:{emailRedirectTo:location.origin+'/'}});if(error){say(error.message.includes('registered')?'This email already has an account. Please sign in.':'Sorry: '+error.message);return;}if(!data.session)say('Account created. Please check your email once to confirm it, then sign in.');}
 else{const {error}=await AUTH.sb.auth.signInWithPassword({email,password:pass});if(error)say(/invalid/i.test(error.message)?'Wrong email or password.':/confirm/i.test(error.message)?'Please confirm your email first, then sign in.':'Sorry: '+error.message);}}
async function google(){if(!AUTH.sb){toast('Sign-in is not available right now');return;}const {error}=await AUTH.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}});if(error){const s=document.getElementById('loginstatus');if(s)s.textContent='Google sign-in is not ready yet: '+error.message;}}
async function forgot(){const v=(document.getElementById('loginemail')||{}).value;const s=document.getElementById('loginstatus');if(!v){if(s)s.textContent='Write your email in the Email box above, then tap "Forgot password?" again.';const f=document.getElementById('loginemail');if(f)f.focus();return;}if(s)s.textContent='Sending…';const {error}=await AUTH.sb.auth.resetPasswordForEmail(v.trim(),{redirectTo:location.origin+'/#account'});if(s)s.textContent=error?'Sorry: '+error.message:'We sent you an email with a link to choose a new password.';}
function uName(){const m=(AUTH.user&&AUTH.user.user_metadata)||{};return m.full_name||'';}
function uAvatar(){const m=(AUTH.user&&AUTH.user.user_metadata)||{};return m.avatar_url||'';}
function acctLabel(){const l=document.getElementById('acctl');if(l)l.textContent=AUTH.user?(uName()||'Account'):'Sign in';const b=document.querySelector('.acct');if(b){const sv=b.querySelector('svg'),im=b.querySelector('img');const av=uAvatar();if(av){if(!im){const i=document.createElement('img');i.className='av-sm';i.alt='';b.insertBefore(i,b.firstChild);}b.querySelector('img').src=av;if(sv)sv.style.display='none';}else{if(im)im.remove();if(sv)sv.style.display='';}}}
function shrink(file){return new Promise((ok,no)=>{const img=new Image();img.onload=()=>{const S=320,c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');const m=Math.min(img.width,img.height);x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);c.toBlob(b=>b?ok(b):no(new Error('resize')),'image/jpeg',0.85);URL.revokeObjectURL(img.src);};img.onerror=()=>no(new Error('read'));img.src=URL.createObjectURL(file);});}
async function uploadAvatar(file){const s=document.getElementById('avstatus');const say=t=>{if(s)s.textContent=t;};if(!file||!/^image\//.test(file.type)){say('Please choose a photo.');return;}say('Uploading…');try{const blob=await shrink(file);const path=AUTH.user.id+'/avatar-'+Date.now()+'.jpg';const up=await AUTH.sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(up.error)throw up.error;const url=AUTH.sb.storage.from('avatars').getPublicUrl(path).data.publicUrl;const old=uAvatar();const {data,error}=await AUTH.sb.auth.updateUser({data:{avatar_url:url}});if(error)throw error;AUTH.user=data.user;const m=old.split('/avatars/')[1];if(m&&m.startsWith(AUTH.user.id+'/'))AUTH.sb.storage.from('avatars').remove([m]);acctLabel();render();toast('Photo saved');}catch(e){say('Sorry, the photo could not be saved. Please try again.');}}
async function saveName(v){const {data,error}=await AUTH.sb.auth.updateUser({data:{full_name:v.trim().slice(0,40)}});if(error){toast('Could not save your name');return;}AUTH.user=data.user;acctLabel();render();toast('Name saved');}
function initAuth(){if(!window.supabase||!window.supabase.createClient){AUTH.ready=true;render();return;}AUTH.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,detectSessionInUrl:true}});
 AUTH.sb.auth.onAuthStateChange((ev,session)=>{if(ev==='PASSWORD_RECOVERY'){AUTH.recovery=true;setTimeout(()=>go({view:'account'},true),0);}const was=AUTH.user&&AUTH.user.id;AUTH.user=session?session.user:null;AUTH.ready=true;acctLabel();if(AUTH.user&&AUTH.user.id!==was){loadCloud();if(ev==='SIGNED_IN'&&st.view==='account'&&!AUTH.recovery)go({view:'words'},true);}else if(!AUTH.user){fav=[];savedL=[];render();}else render();});}
window.addEventListener('load',initAuth);
document.addEventListener('change',e=>{if(e.target.id==='avfile'&&e.target.files[0])uploadAvatar(e.target.files[0]);});
document.addEventListener('submit',async e=>{if(e.target.id==='namef'){e.preventDefault();saveName(document.getElementById('uname').value);return;}if(e.target.id==='loginf'){e.preventDefault();const v=document.getElementById('loginemail').value.trim(),p=document.getElementById('loginpass').value;if(v&&p)doLogin(v,p);}else if(e.target.id==='newpassf'){e.preventDefault();const p=document.getElementById('newpass').value;const {error}=await AUTH.sb.auth.updateUser({password:p});const s=document.getElementById('loginstatus');if(error){if(s)s.textContent='Sorry: '+error.message;}else{AUTH.recovery=false;toast('Password saved');go({view:'words'},true);}}});
let QZ=null;
const shuf=x=>{const a=x.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function pool(ex,n){return shuf(Object.keys(V).filter(k=>!ex.includes(k)&&V[k][3])).slice(0,n);}
function quizNew(id){const L=LS[id],ws=L.v.filter(k=>V[k]&&V[k][3]),qs=[];
 ws.forEach((k,i)=>{const e=V[k];const t=i%3;
  if(t===1&&e[4]&&e[4][0]!==undefined){const opts=shuf([k,...shuf(ws.filter(x=>x!==k)).slice(0,2),...pool(ws,1)]).slice(0,4);if(!opts.includes(k))opts[0]=k;qs.push({type:'fill',word:k,before:e[4][0],after:e[4][1],opts:shuf(opts)});}
  else if(t===2){const opts=shuf([k,...shuf(ws.filter(x=>x!==k)).slice(0,2),...pool(ws,1)]);qs.push({type:'listen',word:k,opts});}
  else{const opts=shuf([e[3],...pool(ws,3).map(x=>V[x][3])]);qs.push({type:'def',word:k,opts,answer:e[3]});}});
 if(ws.length>=3){const m=ws.slice(0,5);qs.push({type:'match',words:shuf(m),defs:shuf(m),sel:null,done:[],miss:0});}
 const P=L.p;if(P.length>=4){const idx=[0,Math.floor(P.length/3),Math.floor(2*P.length/3),P.length-1];const items=idx.map(i=>P[i].split(/(?<=[.!?])\s+/)[0]);let cur=shuf(items.map((_,i)=>i));if(cur.every((v,i)=>v===i))cur=[1,0,2,3];qs.push({type:'order',items,cur,checked:false});}
 QZ={id,qs,i:0,picked:null,score:0,wrong:[],done:false,saved:false};}
function qAns(q){return q.type==='def'?q.answer:q.word;}
function quizPick(v){const q=QZ.qs[QZ.i];if(QZ.picked!==null)return;QZ.picked=v;if(v===qAns(q))QZ.score++;else QZ.wrong.push(q.word);render();}
function quizNext(){QZ.i++;QZ.picked=null;if(QZ.i>=QZ.qs.length){QZ.done=true;quizSave();}render();window.scrollTo(0,0);}
function matchTap(kind,k){const q=QZ.qs[QZ.i];if(q.done.includes(k))return;if(kind==='w'){q.sel=k;q.bad=null;}else if(q.sel){if(q.sel===k){q.done.push(k);q.sel=null;if(q.done.length===q.words.length){QZ.picked='ok';if(!q.miss)QZ.score++;}}else{q.miss++;q.bad=k;if(!QZ.wrong.includes(q.sel))QZ.wrong.push(q.sel);q.sel=null;}}render();}
function orderMove(i,d){const q=QZ.qs[QZ.i];if(q.checked)return;const j=i+d;if(j<0||j>=q.cur.length)return;[q.cur[i],q.cur[j]]=[q.cur[j],q.cur[i]];render();}
function orderCheck(){const q=QZ.qs[QZ.i];q.checked=true;const ok=q.cur.every((v,i)=>v===i);QZ.picked=ok?'ok':'bad';if(ok)QZ.score++;render();}
async function quizSave(){if(QZ.saved||!AUTH.user||!AUTH.sb)return;QZ.saved=true;await AUTH.sb.from('quiz_results').insert({lesson_key:LS[QZ.id].t,score:QZ.score,total:QZ.qs.length});const add=[...new Set(QZ.wrong)].filter(k=>V[k]&&!fav.includes(k));if(add.length){fav=fav.concat(add);await AUTH.sb.from('saved_words').upsert(add.map(word=>({word})),{onConflict:'user_id,word',ignoreDuplicates:true});render();}}
function viewQuiz(){if(!QZ||QZ.id!==st.id)quizNew(st.id);const L=LS[st.id],n=QZ.qs.length;
 const top=`<div class="qz-top"><button type="button" class="call-x" data-quizexit aria-label="Close quiz">${'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button><div class="qz-bar"><div style="width:${Math.round((QZ.done?n:QZ.i)/n*100)}%"></div></div><span class="qz-n">${Math.min(QZ.i+1,n)} / ${n}</span></div>`;
 if(QZ.done){const uniq=[...new Set(QZ.wrong)].filter(k=>V[k]);const pct=Math.round(QZ.score/n*100);
  return `<section class="box qz">${top}<div class="exn">Quiz complete</div><h1 class="qz-q">${pct>=80?'Excellent work!':pct>=50?'Good effort!':'Keep practising!'}</h1><div class="qz-res"><div class="qz-ring" style="background:conic-gradient(#1f7a45 0 ${pct}%,#e3e9f2 ${pct}% 100%)"><span>${QZ.score}/${n}</span></div><div><b>${esc(L.t)}</b><p class="sub">${AUTH.user?'Your result is saved to your account.':'Sign in to save your results and practise words.'}</p></div></div>
  ${uniq.length?`<div class="qz-wr"><div class="exn">Words to practise${AUTH.user?' · added to My Words':''}</div>${uniq.map(k=>`<div class="qz-wrow"><b>${k}</b><span>${esc(V[k][3])}</span></div>`).join('')}</div>`:''}
  <div class="call-btns"><button type="button" class="call-b ghost" data-quizagain>Try again</button><button type="button" class="call-b go" data-open="${st.id}">Back to the lesson</button>${AUTH.user?'':'<button type="button" class="call-b ghost" data-account>Sign in</button>'}</div></section>`;}
 const q=QZ.qs[QZ.i],ans=qAns(q),p=QZ.picked;
 const optBtn=(v,label)=>{let c='qz-o';if(p!==null){if(v===ans)c+=' ok';else if(v===p)c+=' bad';}return `<button type="button" class="${c}" data-qpick="${esc(v)}" ${p!==null?'aria-disabled="true"':''}><span>${esc(label)}</span>${p!==null&&v===ans?'<em>Correct</em>':p!==null&&v===p?'<em>Your answer</em>':''}</button>`;};
 let body='',kick='',h='';
 if(q.type==='def'){kick='Vocabulary · definition';h='Choose the correct definition.';body=`<div class="qz-card"><div class="qz-word">${q.word}</div><div class="qz-ipa">${V[q.word][0]} · ${POS[V[q.word][1]]||V[q.word][1]}</div><button type="button" class="call-b ghost sm" data-say="${q.word}">Listen</button></div><div class="qz-opts">${q.opts.map(o=>optBtn(o,o)).join('')}</div>`;}
 else if(q.type==='fill'){kick='Vocabulary · fill in the blank';h='Choose the word that completes the sentence.';body=`<div class="qz-card qz-sent">${esc(q.before)}<span class="qz-blank${p!==null?' on':''}">${p!==null?q.word:'&nbsp;'}</span>${esc(q.after)}</div><div class="qz-opts g2">${q.opts.map(o=>optBtn(o,o)).join('')}</div>`;}
 else if(q.type==='listen'){kick='Vocabulary · listening';h='Listen and choose the word you hear.';body=`<div class="qz-play"><button type="button" class="qz-big" data-say="${q.word}" aria-label="Play the word"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg></button><span class="sub">Tap to listen</span></div><div class="qz-opts">${q.opts.map(o=>optBtn(o,o)).join('')}</div>`;}
 else if(q.type==='match'){kick='Vocabulary · matching';h='Tap a word, then tap its definition.';body=`<div class="qz-match"><div class="qz-col">${q.words.map(k=>`<button type="button" class="qz-m${q.done.includes(k)?' ok':q.sel===k?' sel':''}" data-qm="w:${k}">${k}</button>`).join('')}</div><div class="qz-col">${q.defs.map(k=>`<button type="button" class="qz-m d${q.done.includes(k)?' ok':q.bad===k?' bad':''}" data-qm="d:${k}">${esc(V[k][3])}</button>`).join('')}</div></div><p class="sub">${q.done.length} of ${q.words.length} matched.</p>`;}
 else if(q.type==='order'){kick='Article · order the events';h='Put these sentences in the order they appear in the article.';body=`<div class="qz-ord">${q.cur.map((v,i)=>`<div class="qz-oi${q.checked?(v===i?' ok':' bad'):''}"><span class="qz-num">${i+1}</span><span class="qz-ot">${esc(q.items[v])}</span>${q.checked?'':`<span class="qz-mv"><button type="button" data-qup="${i}" aria-label="Move up" ${i===0?'disabled':''}>▲</button><button type="button" data-qdown="${i}" aria-label="Move down" ${i===q.cur.length-1?'disabled':''}>▼</button></span>`}</div>`).join('')}</div>${q.checked&&QZ.picked==='bad'?`<p class="sub">Correct order:</p><ol class="qz-key">${q.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}`;}
 let fb='';if(p!==null&&q.type!=='match'&&q.type!=='order'){const ok=p===ans;fb=`<div class="qz-fb ${ok?'ok':'bad'}">${ok?'Correct! ':'Not quite. '}<b>${q.word}</b>: ${esc(V[q.word][3])}</div>`;}
 if(q.type==='order'&&q.checked)fb=`<div class="qz-fb ${QZ.picked==='ok'?'ok':'bad'}">${QZ.picked==='ok'?'Correct! That is the right order.':'Not quite. Look at the correct order above.'}</div>`;
 const cta=q.type==='order'&&!q.checked?`<button type="button" class="call-b go wide" data-qcheck>Check</button>`:p!==null?`<button type="button" class="call-b go wide" data-qnext>${QZ.i===n-1?'See my result':'Next question'}</button>`:'';
 return `<section class="box qz">${top}<div class="exn">${kick}</div><h1 class="qz-q">${h}</h1>${body}${fb}${cta}</section>`;}
const POSTER_SEEN=new Set();let posterIO=null;
function loadPosters(){const imgs=document.querySelectorAll('img[data-psrc]');if(!imgs.length)return;const show=im=>{im.src=im.dataset.psrc;im.removeAttribute('data-psrc');const a=im.closest('a');if(a)POSTER_SEEN.add(a.getAttribute('href'));};if(!('IntersectionObserver' in window)){imgs.forEach(show);return;}if(posterIO)posterIO.disconnect();posterIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){posterIO.unobserve(e.target);show(e.target);}}),{rootMargin:'300px 0px'});imgs.forEach(im=>posterIO.observe(im));}
function render(){
 const tabs=[['All Lessons',-1]].concat(CAT.map((c,i)=>[c[0],i])).map(([n,i])=>{const on=(st.view==='list'&&i===st.cat)||(st.view==='lesson'&&i===LS[st.id].c);return `<button type="button" class="tab${on?' on':''}" data-cat="${i}">${n}</button>`;}).join('');
 document.getElementById('tabs').innerHTML=tabs;
 document.getElementById('favc').textContent=fav.length;
 document.body.classList.toggle('is-home',st.view==='home');
 document.getElementById('main').innerHTML=st.view==='home'?viewHome():st.view==='lesson'?viewLesson():st.view==='words'?viewWords():st.view==='account'?viewAccount():st.view==='quiz'?viewQuiz():viewList();
 loadPosters();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tog!==undefined)tog(d.tog);
 else if(d.say!==undefined)say(d.say);
 else if(d.open!==undefined)go({view:'lesson',id:+d.open},true);
 else if(d.cat!==undefined)go({view:'list',cat:+d.cat},true);
 else if(d.lvl!==undefined){st.lvl=+d.lvl;render();}
 else if(d.home!==undefined)go({view:'home'},true);
 else if(d.all!==undefined)go({view:'list',cat:-1},true);
 else if(d.words!==undefined)go({view:'words'},true);
 else if(d.play!==undefined)play();
 else if(d.share!==undefined)shareLesson();
 else if(d.copy!==undefined)copyLesson();
 else if(d.quiz!==undefined){quizNew(st.id);go({view:'quiz'},true);}
 else if(d.quizexit!==undefined)go({view:'lesson'},true);
 else if(d.quizagain!==undefined){quizNew(st.id);render();window.scrollTo(0,0);}
 else if(d.qpick!==undefined)quizPick(d.qpick);
 else if(d.qnext!==undefined)quizNext();
 else if(d.qcheck!==undefined)orderCheck();
 else if(d.qup!==undefined)orderMove(+d.qup,-1);
 else if(d.qdown!==undefined)orderMove(+d.qdown,1);
 else if(d.qm!==undefined){const [t,...r]=d.qm.split(':');matchTap(t,r.join(':'));}
 else if(d.savelesson!==undefined)togLesson();
 else if(d.account!==undefined)go({view:'account'},true);
 else if(d.authmode!==undefined){AUTH.mode=d.authmode;render();}
 else if(d.forgot!==undefined)forgot();
 else if(d.google!==undefined)google();
 else if(d.signout!==undefined){AUTH.sb&&AUTH.sb.auth.signOut();toast('Signed out');go({view:'home'},true);}
 else if(d.callopen!==undefined)callOpen();
 else if(d.callclose!==undefined)callClose();
 else if(d.callinvite!==undefined)callInvite();
 else if(d.callcopy!==undefined)callCopy();
 else if(d.callstart!==undefined)callStart();
});
function fromHash(){const h=location.hash.slice(1);let m;if(AUTH.recovery||/access_token=|error_description=/.test(h)){st.view='account';return;}if((m=h.match(/^lesson-(\d+)$/))&&SHOW(+m[1]))Object.assign(st,{view:'lesson',id:+m[1]});else if((m=h.match(/^quiz-(\d+)$/))&&SHOW(+m[1])){Object.assign(st,{view:'quiz',id:+m[1]});if(!QZ||QZ.id!==+m[1])quizNew(+m[1]);}else if(h==='words')st.view='words';else if(h==='account')st.view='account';else if((m=h.match(/^cat-(\d)$/))&&CAT[+m[1]])Object.assign(st,{view:'list',cat:+m[1]});else if(h==='lessons')Object.assign(st,{view:'list',cat:-1});else Object.assign(st,{view:'home'});}
window.addEventListener('hashchange',()=>{hush();if(CALL.api){try{CALL.api.dispose();}catch(e){}CALL.api=null;}CALL.open=false;st.playing=false;fromHash();render();});
fromHash();render();

/* ---------- app install & offline ---------- */
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});let reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloaded)return;reloaded=true;location.reload();});});}
let deferredInstall=null;const installBtn=document.getElementById('install');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;if(installBtn)installBtn.hidden=false;});
if(installBtn)installBtn.addEventListener('click',async()=>{if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice;}catch(e){}deferredInstall=null;installBtn.hidden=true;});
window.addEventListener('appinstalled',()=>{if(installBtn)installBtn.hidden=true;});

/* ---------- WhatsApp contact ---------- */
function updateWa(){const a=document.getElementById('wa');if(!a)return;if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){a.href='whatsapp://';a.removeAttribute('target');}else a.href='https://web.whatsapp.com/';}
const _render=render;render=function(){_render();updateWa();};updateWa();

if(CALL.open)setTimeout(()=>{const b=document.getElementById('callbox');if(b)b.scrollIntoView({block:'start'});},400);

/* contact window */
(function(){
  var d=document.getElementById('mailbox'),b=document.getElementById('mailbtn'),f=document.getElementById('mailform');
  if(!d||!b||!f)return;
  var st=f.querySelector('.mbox-st'),send=f.querySelector('.mbox-send');
  function say(t,c){st.textContent=t;st.className='mbox-st'+(c?' '+c:'');}
  b.addEventListener('click',function(){say('');if(d.showModal)d.showModal();else d.setAttribute('open','');var n=f.elements.name;setTimeout(function(){n.focus();},50);});
  f.querySelector('[data-mclose]').addEventListener('click',function(){d.close?d.close():d.removeAttribute('open');});
  d.addEventListener('click',function(e){if(e.target===d)d.close();});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var em=f.elements.email.value.trim(),msg=f.elements.message.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){say('Please enter a valid email.','err');f.elements.email.focus();return;}
    if(msg.length<2){say('Please write a message.','err');f.elements.message.focus();return;}
    send.disabled=true;say('Sending…');
    fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.elements.name.value,email:em,message:msg,website:f.elements.website.value})})
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .then(function(){say('Thank you! Your message was sent.','ok');f.reset();setTimeout(function(){if(d.open)d.close();},1800);})
      .catch(function(){st.className='mbox-st err';st.innerHTML='Sorry, it could not be sent. Please email <a href="mailto:info@englii.app">info@englii.app</a>.';})
      .then(function(){send.disabled=false;});
  });
})();
