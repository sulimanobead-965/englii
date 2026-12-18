/* Daily lessons for englii.
   The daily scheduled task APPENDS new lessons to the end of EXTRA.lessons (never reorders or deletes:
   lesson links use their position). See AUTOMATION.md for the format. Run `node scripts/validate.js` before pushing. */
const EXTRA = {
  words: {
    "carpenter": ["/ˈkɑːrpəntər/","n.","نجّار","a person whose job is to make and repair things made of wood",["My uncle is a skilled "," who builds kitchen cabinets."]],
    "workshop": ["/ˈwɜːrkʃɑːp/","n.","ورشة","a room or building where things are made or repaired by hand or with tools",["He spends every weekend fixing old chairs in his ","."]],
    "patent": ["/ˈpætənt/","n.","براءة اختراع","an official right that stops other people from copying an invention for a period of time",["The engineer applied for a "," to protect her new design."]],
    "generation": ["/ˌdʒenəˈreɪʃən/","n.","جيل","all the people in a family or society who were born at about the same time",["The house has belonged to our family for more than one ","."]],
    "survive": ["/sərˈvaɪv/","v.","ينجو؛ يصمد","to continue to live or exist, especially after a difficult time",["Only strong companies can "," a long economic crisis."]],
    "factory": ["/ˈfæktəri/","n.","مصنع","a building where people and machines make goods in large numbers",["The new car "," employs more than two thousand workers."]],
    "peg": ["/peɡ/","n.","ربط (سعر العملة)","an arrangement that keeps a currency at a fixed value against another currency",["The country kept its "," to the dollar for many years."]],
    "benchmark": ["/ˈbentʃmɑːrk/","n.","معيار؛ سعر مرجعي","a standard or main rate that other things are measured against or based on",["Many loan rates rise when the central bank raises its "," rate."]],
    "unanimous": ["/juˈnænɪməs/","adj.","بالإجماع","agreed by every person in a group",["The board's decision was ",", so nobody voted against it."]],
    "flexibility": ["/ˌfleksəˈbɪləti/","n.","مرونة","the ability to change or adapt easily to new conditions",["Working from home gives her more "," in her daily schedule."]],
    "celebrate": ["/ˈselɪbreɪt/","v.","يحتفل","to do something special and happy for an important day or event",["We "," my sister's birthday with a big cake."]],
    "flag": ["/flæɡ/","n.","علم","a piece of cloth with colors and shapes that is a sign of a country",["The children waved a small "," at the parade."]],
    "festival": ["/ˈfestɪvəl/","n.","مهرجان","a special event with music, food, shows or games, often held every year",["Our town has a food "," every summer."]],
    "falcon": ["/ˈfælkən/","n.","صقر","a strong, fast bird that hunts other animals",["The "," flew high above the desert."]],
    "weave": ["/wiːv/","v.","ينسج","to make cloth by crossing threads over and under each other",["My grandmother can "," a carpet by hand."]],
    "port": ["/pɔːrt/","n.","ميناء","a town or place by the sea where ships load and unload goods",["The ship stayed in the "," for three days before sailing again."]],
    "monopoly": ["/məˈnɑːpəli/","n.","احتكار","complete control of the trade in a product, so no one else can sell it",["For many years, one company had a "," on train travel in the country."]],
    "decline": ["/dɪˈklaɪn/","v.","يتراجع","to become smaller, weaker or less important",["Sales began to "," after the new shop opened next door."]],
    "compete": ["/kəmˈpiːt/","v.","ينافس","to try to be more successful than others who are doing the same thing",["Small cafés must "," with large coffee chains for customers."]],
    "flavor": ["/ˈfleɪvər/","n.","نكهة","the special taste of a food or drink",["I love the sweet "," of fresh strawberries."]]
  },
  forms: {"generations":"generation","flags":"flag","falcons":"falcon","weaving":"weave","ports":"port"},
  lessons: [
    {
      "c": 0,
      "l": 1,
      "d": "2026-12-18",
      "a": [
        "box",
        "house"
      ],
      "t": "LEGO: How a Small Wooden Toy Shop Learned to Play Well",
      "src": "Based on the LEGO Group's official history pages and Wikipedia's History of Lego article.",
      "p": [
        "Almost every child in the world knows the small plastic bricks called LEGO. But the company behind them did not start in a modern factory. It began in 1932 in Billund, a small village in Denmark, in the workshop of a carpenter named Ole Kirk Christiansen.",
        "At first, Christiansen and his workers built houses and furniture for people in the area. He also made small models of ladders and ironing boards to help him design larger pieces. These little models gave him a new idea: he could make wooden toys for children.",
        "In 1934, he chose a name for his business. He joined two Danish words, \"leg godt,\" which mean \"play well.\" The short name LEGO was easy to remember, and it showed what the company wanted to give children.",
        "After the Second World War, the company started working with plastic. In 1947, it bought a machine that could shape plastic, and two years later it began selling plastic bricks that could connect. At first, many customers were not impressed, because they preferred toys made of wood or metal.",
        "The big change came in 1958. The company improved the brick by adding small tubes underneath, so the pieces locked together firmly and could also be pulled apart easily. LEGO received a patent for this design, and the brick it sells today is based on the same idea. In the same year, Ole Kirk died, and his son Godtfred, who was already running the company, continued to lead it.",
        "In 1960, a fire destroyed part of the company's woodworking factory. The next day, Godtfred decided to stop making wooden toys and to focus only on plastic bricks. In 1968, the company also opened its first LEGOLAND park in Billund, and in 1978 it introduced the famous little minifigures.",
        "Success did not last forever. In 2004, LEGO lost a lot of money. It had kept spending as if it were growing fast, and it was not creating enough new ideas. That year, Jørgen Vig Knudstorp became chief executive, the first leader from outside the family. He sold the LEGOLAND parks, cut costs and brought the company back to its classic products. By 2008, sales were growing strongly again, and the company was soon making good profits.",
        "Today, the company still belongs to the founder's family, more than ninety years and several generations later. Its story shows that a simple idea, a willingness to change and the courage to fix mistakes can help a small workshop survive for nearly a century."
      ],
      "v": [
        "carpenter",
        "workshop",
        "patent",
        "factory",
        "generation",
        "survive"
      ],
      "q": [
        "Where and when did the LEGO company begin?",
        "What did Ole Kirk Christiansen make before he started making toys?",
        "What does the name LEGO mean, and which language does it come from?",
        "Why was the year 1958 so important for the company?",
        "What problems did LEGO face in 2004, and how did its new leader respond?"
      ],
      "f": [
        "Did you play with LEGO or similar building toys as a child? What did you build?",
        "Why do you think some toys stay popular for many decades while others disappear quickly?",
        "The company stopped making wooden toys after a fire. Do you think a disaster can sometimes lead to a better decision? Give an example.",
        "Is it a good idea for a family business to hire a leader from outside the family? Why or why not?",
        "If you started a small business in your town, what would it be, and how would you choose its name?"
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-18",
      "a": [
        "bank",
        "globe"
      ],
      "t": "Why Kuwait Raised Rates More Than Its Gulf Neighbours",
      "src": "Based on reporting by Arab News, Times Kuwait and The Edge, and press releases from the US Federal Reserve and the Central Bank of Kuwait.",
      "p": [
        "On 9 December 2026, the US Federal Reserve raised its main interest rate by a quarter of a percentage point. Its target range for the federal funds rate, the rate at which American banks lend to each other overnight, moved up to between 4% and 4.25%. The decision was unanimous, with all twelve voting members in favour. In its statement, the Fed described the US economy as growing at a strong pace and said that inflation had not yet come down enough.",
        "On the same day, all six central banks of the Gulf Cooperation Council announced increases of their own, which took effect on 10 December. The speed of their reaction tells us something important about how money in the region is linked to the US dollar.",
        "Saudi Arabia, the UAE, Qatar, Bahrain and Oman each raised their key rates by exactly 0.25 points, the same step as the Fed. For example, the Saudi Central Bank lifted its repo rate, the rate it charges banks for short loans backed by securities, to 4.75%. The UAE moved its base rate to 4.15%.",
        "The reason is the currency peg. A peg is a promise to keep a currency at a fixed price against another one. The Saudi riyal, the UAE dirham and the currencies of Qatar, Bahrain and Oman are all fixed to the dollar, so their central banks usually follow the Fed. If local rates fell far below US rates, savers might move their money into dollars, and that would put pressure on the fixed exchange rate.",
        "Kuwait did something different. The Central Bank of Kuwait raised its discount rate, the benchmark rate it charges banks when it lends to them, by 0.5 points, from 3.5% to 4%. That was twice the size of the Fed's move and the largest step in the region.",
        "Kuwait has this freedom because the dinar is not tied to the dollar alone. Instead, it is managed against a basket, a mix of several major currencies whose exact weights are not made public. This arrangement gives Kuwait more flexibility to set rates according to conditions at home.",
        "In its press release, the central bank listed several aims. It wants to keep the financial system steady, help the dinar stay competitive and give people a good reason to save in the local currency. It also hopes to shield the economy from imported inflation, which happens when the prices of goods bought from abroad push up local prices, while still supporting growth.",
        "The bank's own figures give some useful background. By the end of October, cash loans to the private sector inside Kuwait had grown by 6% over one year, to about 50.7 billion dinars. Over the same period, private deposits had grown by only 0.3%, to about 40.5 billion dinars. Higher rates can encourage people to save more in dinars and to borrow a little less.",
        "For ordinary people, the effects may appear gradually. According to Times Kuwait, savers could earn more when they open or renew a time deposit, while borrowers with variable-rate loans may face higher costs. In short, a decision in Washington was followed within a day by changes in the cost of money across the whole Gulf."
      ],
      "v": [
        "peg",
        "benchmark",
        "unanimous",
        "flexibility",
        "currency",
        "inflation"
      ],
      "q": [
        "What did the US Federal Reserve decide on 9 December 2026, and why?",
        "Why did five Gulf central banks raise their rates by exactly the same amount as the Fed?",
        "What is a currency peg, in your own words?",
        "How is the Kuwaiti dinar managed differently from the Saudi riyal or the UAE dirham?",
        "What reasons did the Central Bank of Kuwait give for its larger increase?"
      ],
      "f": [
        "Do you think a fixed exchange rate is good for a country's economy? Why or why not?",
        "How might higher interest rates change the way families in your country save or borrow?",
        "Have you noticed prices of imported goods rising where you live? Which ones?",
        "Why do you think the weights in Kuwait's currency basket are kept private?",
        "If you were a central bank governor, would you prefer the stability of a peg or the flexibility of a basket? Explain."
      ]
    },
    {
      "c": 2,
      "l": 0,
      "d": "2026-12-18",
      "a": [
        "ship",
        "tent"
      ],
      "t": "Qatar National Day: Flags, Falcons and Old Traditions",
      "src": "Based on information from Visit Qatar, Qatar Living and Wikipedia.",
      "p": [
        "Today, 18 December, is Qatar National Day. People in Qatar celebrate it every year with music, food and family visits. Many streets and homes are full of maroon and white flags and decorations.",
        "Children often wear traditional clothes on this day. Many boys wear a white thobe, and many girls wear colorful dresses. Families take photos together and share them with relatives.",
        "It is a public holiday, so most people do not go to work or school. Families have time to visit relatives, share big meals and enjoy the cool winter weather.",
        "Before the big day, there is a festival called Darb Al Saai. Its name means \"the path of the messenger.\" This year, it opened on 10 December in Umm Salal, near Doha. It runs every day until 19 December. Families visit it to learn about the old way of life.",
        "At the festival, children can see camels and learn about life in the desert. At Katara Cultural Village, people can also watch falcons. Qatar has an old kind of weaving called Al Sadu, too. People weave sheep's wool and camel and goat hair to make cloth for desert life. Guests often drink Arabic coffee from a dallah, with dates.",
        "Many people enjoy a group dance called the ardah. The dancers stand in two rows that face each other. They move to the sound of drums, and people say or sing old poems.",
        "The sea is also part of the story. Before oil and gas, many people sailed in wooden boats called dhows. They went fishing, traded goods and dived for pearls.",
        "On National Day, there is a big parade on the Doha Corniche. In many years, there are also fireworks with music and lights. For many families, National Day is a happy time to be together and remember the past."
      ],
      "v": [
        "celebrate",
        "flag",
        "festival",
        "falcon",
        "weave"
      ],
      "q": [
        "What date is Qatar National Day?",
        "How do families in Qatar spend the holiday?",
        "What does the name Darb Al Saai mean?",
        "What can people see at Darb Al Saai and at Katara Cultural Village?",
        "What did people do with dhows before oil and gas?"
      ],
      "f": [
        "What is the national day of your country, and how do people celebrate it?",
        "Which tradition in this lesson would you like to see? Why?",
        "Have you ever seen a falcon or a camel up close? Describe it.",
        "Why do you think old traditions are important on a national day?",
        "What colors and symbols does your country use for celebrations?"
      ]
    },
    {
      "c": 3,
      "l": 1,
      "d": "2026-12-18",
      "a": [
        "ship",
        "beans"
      ],
      "t": "Mocha: The Yemeni Port Behind a Famous Name",
      "src": "Based on reporting by Smithsonian Magazine, JSTOR Daily and Al Arabiya, and the Wikipedia article on Mokha.",
      "p": [
        "Many people order a mocha in a café without knowing that the word is the name of a real place. Mocha, also written Mokha or al-Makha, is a small town on the Red Sea coast of Yemen. For around two hundred years, it was one of the most important coffee ports in the world.",
        "The coffee was not grown in Mocha itself. Farmers grew it in the cool mountains of inland Yemen, and some beans also came from Ethiopia. The beans were carried down to the coast, and merchants bought and sold them at Mocha, which became the main coffee market of its time.",
        "The Ottomans arrived in Yemen in 1538. At that time, Mocha was just a little village where people lived from fishing. In the years that followed, it grew into a busy trading town, and ships came from far away to buy coffee and other goods.",
        "For about two hundred years, Yemen had a monopoly on coffee. Almost all the coffee that people drank in other countries came from Yemeni farms and left through its ports. Coffee shops began opening in Europe around 1650, and demand kept rising.",
        "The town was at its busiest in the early 1700s. Trading companies from England, the Netherlands and France set up trading posts in Mocha, and in the 1730s several thousand traders from India also lived there. Ships carried sacks of beans from the town to markets across the world.",
        "Over time, however, the port began to decline. A plague killed about half of the people in the town, and coffee grown in other places, such as Java, began to compete with Yemeni beans. In the 1800s, much of the trade moved to Aden, a nearby port under British control.",
        "Even so, the name stayed. Because so much coffee had been shipped from the port, Europeans began to call Yemeni beans \"Mocha coffee.\" In the late 1600s, some European drinkers felt that this dark coffee tasted a little like chocolate, which may explain the next change in meaning.",
        "Some of the earliest recipes that use \"mocha\" for a mix of coffee and chocolate date from 1892 and 1920. Today, a café mocha usually means espresso with chocolate and milk. Meanwhile, Yemeni coffee is still exported, often under the name \"Arabian Mocha,\" and many coffee lovers value its flavor."
      ],
      "v": [
        "port",
        "merchant",
        "monopoly",
        "decline",
        "compete",
        "flavor"
      ],
      "q": [
        "Where is the town of Mocha, and what is it also called?",
        "Where was the coffee sold in Mocha actually grown?",
        "What happened to Mocha after the Ottomans arrived in 1538?",
        "Name two reasons why the port of Mocha declined.",
        "How did the word \"mocha\" come to mean a drink with chocolate?"
      ],
      "f": [
        "Did you know that \"mocha\" was the name of a place before you read this lesson? What other foods or drinks are named after places?",
        "Why do you think a single port could control so much of the world's coffee trade?",
        "What do you think happens to a town when its main business moves somewhere else?",
        "Have you ever tried Yemeni coffee or a café mocha? How would you describe the taste?",
        "Should towns like Mocha try to use their famous history to attract visitors today? Why or why not?"
      ]
    }
  ]
};
