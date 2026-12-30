/* Daily lessons for englii.
   The daily scheduled task APPENDS new lessons to the end of EXTRA.lessons (never reorders or deletes:
   lesson links use their position). See AUTOMATION.md for the format. Run `node scripts/validate.js` before pushing. */
const EXTRA = {
  "words": {
    "carpenter": [
      "/ˈkɑːrpəntər/",
      "n.",
      "نجّار",
      "a person whose job is to make and repair things made of wood",
      [
        "My uncle is a skilled ",
        " who builds kitchen cabinets."
      ]
    ],
    "workshop": [
      "/ˈwɜːrkʃɑːp/",
      "n.",
      "ورشة",
      "a room or building where things are made or repaired by hand or with tools",
      [
        "He spends every weekend fixing old chairs in his ",
        "."
      ]
    ],
    "patent": [
      "/ˈpætənt/",
      "n.",
      "براءة اختراع",
      "an official right that stops other people from copying an invention for a period of time",
      [
        "The engineer applied for a ",
        " to protect her new design."
      ]
    ],
    "generation": [
      "/ˌdʒenəˈreɪʃən/",
      "n.",
      "جيل",
      "all the people in a family or society who were born at about the same time",
      [
        "The house has belonged to our family for more than one ",
        "."
      ]
    ],
    "survive": [
      "/sərˈvaɪv/",
      "v.",
      "ينجو؛ يصمد",
      "to continue to live or exist, especially after a difficult time",
      [
        "Only strong companies can ",
        " a long economic crisis."
      ]
    ],
    "factory": [
      "/ˈfæktəri/",
      "n.",
      "مصنع",
      "a building where people and machines make goods in large numbers",
      [
        "The new car ",
        " employs more than two thousand workers."
      ]
    ],
    "peg": [
      "/peɡ/",
      "n.",
      "ربط (سعر العملة)",
      "an arrangement that keeps a currency at a fixed value against another currency",
      [
        "The country kept its ",
        " to the dollar for many years."
      ]
    ],
    "benchmark": [
      "/ˈbentʃmɑːrk/",
      "n.",
      "معيار؛ سعر مرجعي",
      "a standard or main rate that other things are measured against or based on",
      [
        "Many loan rates rise when the central bank raises its ",
        " rate."
      ]
    ],
    "unanimous": [
      "/juˈnænɪməs/",
      "adj.",
      "بالإجماع",
      "agreed by every person in a group",
      [
        "The board's decision was ",
        ", so nobody voted against it."
      ]
    ],
    "flexibility": [
      "/ˌfleksəˈbɪləti/",
      "n.",
      "مرونة",
      "the ability to change or adapt easily to new conditions",
      [
        "Working from home gives her more ",
        " in her daily schedule."
      ]
    ],
    "celebrate": [
      "/ˈselɪbreɪt/",
      "v.",
      "يحتفل",
      "to do something special and happy for an important day or event",
      [
        "We ",
        " my sister's birthday with a big cake."
      ]
    ],
    "flag": [
      "/flæɡ/",
      "n.",
      "علم",
      "a piece of cloth with colors and shapes that is a sign of a country",
      [
        "The children waved a small ",
        " at the parade."
      ]
    ],
    "festival": [
      "/ˈfestɪvəl/",
      "n.",
      "مهرجان",
      "a special event with music, food, shows or games, often held every year",
      [
        "Our town has a food ",
        " every summer."
      ]
    ],
    "falcon": [
      "/ˈfælkən/",
      "n.",
      "صقر",
      "a strong, fast bird that hunts other animals",
      [
        "The ",
        " flew high above the desert."
      ]
    ],
    "weave": [
      "/wiːv/",
      "v.",
      "ينسج",
      "to make cloth by crossing threads over and under each other",
      [
        "My grandmother can ",
        " a carpet by hand."
      ]
    ],
    "port": [
      "/pɔːrt/",
      "n.",
      "ميناء",
      "a town or place by the sea where ships load and unload goods",
      [
        "The ship stayed in the ",
        " for three days before sailing again."
      ]
    ],
    "monopoly": [
      "/məˈnɑːpəli/",
      "n.",
      "احتكار",
      "complete control of the trade in a product, so no one else can sell it",
      [
        "For many years, one company had a ",
        " on train travel in the country."
      ]
    ],
    "decline": [
      "/dɪˈklaɪn/",
      "v.",
      "يتراجع",
      "to become smaller, weaker or less important",
      [
        "Sales began to ",
        " after the new shop opened next door."
      ]
    ],
    "compete": [
      "/kəmˈpiːt/",
      "v.",
      "ينافس",
      "to try to be more successful than others who are doing the same thing",
      [
        "Small cafés must ",
        " with large coffee chains for customers."
      ]
    ],
    "flavor": [
      "/ˈfleɪvər/",
      "n.",
      "نكهة",
      "the special taste of a food or drink",
      [
        "I love the sweet ",
        " of fresh strawberries."
      ]
    ],
    "solstice": [
      "/ˈsɑːlstɪs/",
      "n.",
      "الانقلاب الشمسي",
      "the day of the year with the longest or the shortest daylight",
      [
        "The summer ",
        " is in June."
      ]
    ],
    "tilt": [
      "/tɪlt/",
      "v.",
      "يميل",
      "to lean or move to one side",
      [
        "Please don't ",
        " your chair back."
      ]
    ],
    "daylight": [
      "/ˈdeɪlaɪt/",
      "n.",
      "ضوء النهار",
      "natural light from the Sun during the day",
      [
        "In winter we have less ",
        "."
      ]
    ],
    "lean": [
      "/liːn/",
      "v.",
      "يميل، ينحني",
      "to bend or slope in one direction",
      [
        "The old tree began to ",
        " to the left."
      ]
    ],
    "monument": [
      "/ˈmɑːnjumənt/",
      "n.",
      "معلم أثري، نُصب",
      "an old building or structure that is important in history",
      [
        "The city has many old ",
        "s."
      ]
    ],
    "satellite": [
      "/ˈsætəlaɪt/",
      "n.",
      "قمر صناعي",
      "a machine sent into space to travel around the Earth",
      [
        "Our TV signal comes from a ",
        "."
      ]
    ],
    "orbit": [
      "/ˈɔːrbɪt/",
      "n.",
      "مدار",
      "the curved path of something moving around a planet or star",
      [
        "The Moon takes about a month to complete its ",
        "."
      ]
    ],
    "instrument": [
      "/ˈɪnstrəmənt/",
      "n.",
      "جهاز قياس",
      "a tool used to measure or observe something",
      [
        "The pilot checked every ",
        " before take-off."
      ]
    ],
    "forecaster": [
      "/ˈfɔːrkæstər/",
      "n.",
      "خبير الأرصاد",
      "a person who says what the weather will be",
      [
        "The ",
        " said it would rain tomorrow."
      ]
    ],
    "extreme": [
      "/ɪkˈstriːm/",
      "adj.",
      "شديد، قاسٍ",
      "very great or very strong",
      [
        "The desert has ",
        " heat in summer."
      ]
    ],
    "technology": [
      "/tekˈnɑːlədʒi/",
      "n.",
      "تقنية",
      "scientific knowledge used to make useful machines and tools",
      [
        "New ",
        " has changed the way we shop."
      ]
    ],
    "recognize": [
      "/ˈrekəɡnaɪz/",
      "v.",
      "يتعرّف على",
      "to know who or what someone or something is",
      [
        "I didn't ",
        " him with his new haircut."
      ]
    ],
    "pattern": [
      "/ˈpætərn/",
      "n.",
      "نمط",
      "a regular way in which something happens or is repeated",
      [
        "Scientists study the ",
        " of the weather."
      ]
    ],
    "mistake": [
      "/mɪˈsteɪk/",
      "n.",
      "خطأ",
      "something that is wrong",
      [
        "I made a ",
        " in my homework."
      ]
    ],
    "tool": [
      "/tuːl/",
      "n.",
      "أداة",
      "something you use to help you do a job",
      [
        "A dictionary is a useful ",
        " for students."
      ]
    ],
    "predict": [
      "/prɪˈdɪkt/",
      "v.",
      "يتنبأ",
      "to say what will happen in the future",
      [
        "It is hard to ",
        " the weather a month ahead."
      ]
    ],
    "train": [
      "/treɪn/",
      "v.",
      "يُدرّب",
      "to teach a person, animal or computer a skill",
      [
        "They ",
        " new staff for two weeks."
      ]
    ],
    "token": [
      "/ˈtoʊkən/",
      "n.",
      "وحدة نصية",
      "a small piece of text that an AI model reads or writes",
      [
        "The model wrote the word one ",
        " at a time."
      ]
    ],
    "feedback": [
      "/ˈfiːdbæk/",
      "n.",
      "ملاحظات، تقييم",
      "comments about how good or bad something is",
      [
        "My teacher gave me helpful ",
        " on my essay."
      ]
    ],
    "convincing": [
      "/kənˈvɪnsɪŋ/",
      "adj.",
      "مقنع",
      "making you believe that something is true",
      [
        "She gave a ",
        " reason for being late."
      ]
    ],
    "bias": [
      "/ˈbaɪəs/",
      "n.",
      "تحيّز",
      "an unfair preference for or against something",
      [
        "The judges tried to avoid any ",
        "."
      ]
    ],
    "transparency": [
      "/trænsˈpærənsi/",
      "n.",
      "الشفافية",
      "being open and easy to understand",
      [
        "Customers want more ",
        " about prices."
      ]
    ],
    "reliable": [
      "/rɪˈlaɪəbəl/",
      "adj.",
      "موثوق",
      "able to be trusted",
      [
        "This is a ",
        " car that rarely breaks down."
      ]
    ],
    "inevitably": [
      "/ɪnˈevɪtəbli/",
      "adv.",
      "حتماً",
      "in a way that cannot be avoided",
      [
        "Prices ",
        " rise when demand grows."
      ]
    ],
    "consequence": [
      "/ˈkɑːnsəkwens/",
      "n.",
      "عاقبة، نتيجة",
      "a result of an action",
      [
        "Every decision has a ",
        "."
      ]
    ],
    "passion": [
      "/ˈpæʃn/",
      "n.",
      "شغف",
      "a very strong interest in or love for something",
      [
        "Her ",
        " for music started when she was a child."
      ]
    ],
    "repository": [
      "/rɪˈpɒzətri/",
      "n.",
      "مستودع (للكود)",
      "a place where the files and history of a software project are stored",
      [
        "Every change is saved in the project's ",
        "."
      ]
    ],
    "deploy": [
      "/dɪˈplɔɪ/",
      "v.",
      "ينشر (موقعاً أو تطبيقاً)",
      "to put a website or app online so people can use it",
      [
        "The team will ",
        " the new version tonight."
      ]
    ],
    "connector": [
      "/kəˈnektə(r)/",
      "n.",
      "موصّل",
      "a link that lets one program read from and work inside another",
      [
        "With a ",
        ", the assistant can open my files directly."
      ]
    ],
    "iterate": [
      "/ˈɪtəreɪt/",
      "v.",
      "يكرّر ويحسّن",
      "to repeat a process many times, improving the result each time",
      [
        "Good designers ",
        " until the product feels right."
      ]
    ],
    "veto": [
      "/ˈviːtəʊ/",
      "n.",
      "حق النقض (الفيتو)",
      "the right to stop a decision even if others agree with it",
      [
        "The manager used her ",
        " to block the plan."
      ]
    ],
    "safeguard": [
      "/ˈseɪfɡɑːd/",
      "n.",
      "ضمانة، وسيلة حماية",
      "something that protects against harm or loss",
      [
        "A strong password is a simple ",
        "."
      ]
    ],
    "volatile": [
      "/ˈvɒlətaɪl/",
      "adj.",
      "متقلّب",
      "likely to change suddenly and by large amounts",
      [
        "Prices in a ",
        " market can fall very quickly."
      ]
    ],
    "discipline": [
      "/ˈdɪsəplɪn/",
      "n.",
      "انضباط",
      "the ability to follow rules and a plan, even when it is hard",
      [
        "Saving money takes ",
        " and patience."
      ]
    ],
    "momentum": [
      "/məˈmentəm/",
      "n.",
      "زخم",
      "the force that keeps something moving in the same direction",
      [
        "The coin's price gained ",
        " after the news."
      ]
    ],
    "venture": [
      "/ˈventʃə/",
      "n.",
      "مشروع تجاري جديد (فيه مخاطرة)",
      "a new business activity that may or may not succeed",
      [
        "Opening a food truck was her first business ",
        ", and it went very well."
      ]
    ],
    "engineer": [
      "/ˌendʒɪˈnɪə/",
      "n.",
      "مهندس",
      "a person who designs, builds or repairs machines and systems",
      [
        "The ",
        " fixed the broken machine in less than an hour."
      ]
    ],
    "handheld": [
      "/ˈhændheld/",
      "adj.",
      "محمول باليد",
      "small enough to be held and used in your hands",
      [
        "My brother plays on a ",
        " game during long car trips."
      ]
    ],
    "console": [
      "/ˈkɒnsəʊl/",
      "n.",
      "جهاز ألعاب فيديو",
      "a machine for playing video games, usually connected to a television",
      [
        "We connected the new game ",
        " to the TV in the living room."
      ]
    ],
    "reinvent": [
      "/ˌriːɪnˈvent/",
      "v.",
      "يعيد ابتكار؛ يغيّر نفسه كليًا",
      "to change something or yourself so much that it seems completely new",
      [
        "After twenty years, the old bakery decided to ",
        " itself as a modern café."
      ]
    ],
    "dissent": [
      "/dɪˈsent/",
      "v.",
      "يعترض / يخالف الرأي",
      "to disagree with a decision that most others support",
      [
        "Most of the team agreed, but two members chose to ",
        " and voted no."
      ]
    ],
    "cumulative": [
      "/ˈkjuːmjələtɪv/",
      "adj.",
      "تراكمي",
      "growing bigger as more and more is added over time",
      [
        "Small daily savings have a large ",
        " effect after many years."
      ]
    ],
    "accommodative": [
      "/əˈkɒmədeɪtɪv/",
      "adj.",
      "تيسيري / داعم (في السياسة النقدية)",
      "making money easy and cheap to borrow in order to support the economy",
      [
        "Low interest rates are a sign of an ",
        " policy by the central bank."
      ]
    ],
    "mortgage": [
      "/ˈmɔːɡɪdʒ/",
      "n.",
      "قرض عقاري / رهن عقاري",
      "a long-term loan used to buy a house or flat",
      [
        "They took out a twenty-year ",
        " to buy their first home."
      ]
    ],
    "gradual": [
      "/ˈɡrædʒuəl/",
      "adj.",
      "تدريجي",
      "happening slowly, in small steps, over a period of time",
      [
        "The company made a ",
        " move to its new office over three months."
      ]
    ],
    "pomegranate": [
      "/ˈpɒmɪɡrænɪt/",
      "n.",
      "رُمّان",
      "a round red fruit with many small sweet seeds inside",
      [
        "My grandmother cut a big red ",
        " and gave everyone a spoon."
      ]
    ],
    "seed": [
      "/siːd/",
      "n.",
      "بِذرة؛ حبّة",
      "a small hard part of a plant or fruit that a new plant can grow from",
      [
        "A watermelon has many small black ",
        " inside."
      ]
    ],
    "nut": [
      "/nʌt/",
      "n.",
      "حبّة من المكسّرات (كالجوز واللوز)",
      "a dry fruit with a hard shell, such as an almond or a walnut",
      [
        "A walnut is a kind of ",
        " with a hard shell."
      ]
    ],
    "poem": [
      "/ˈpəʊɪm/",
      "n.",
      "قصيدة",
      "a piece of writing with short lines, often about feelings, with a nice sound",
      [
        "The teacher asked us to write a short ",
        " about the sea."
      ]
    ],
    "wish": [
      "/wɪʃ/",
      "n.",
      "أُمنية",
      "something that you hope will happen",
      [
        "She closed her eyes and made a ",
        " before she blew out the candles on her cake."
      ]
    ],
    "candle": [
      "/ˈkændl/",
      "n.",
      "شمعة",
      "a stick of wax that gives light when you burn the string in the middle",
      [
        "We lit a ",
        " when the lights went off."
      ]
    ],
    "forecast": [
      "/ˈfɔːkɑːst/",
      "v.",
      "يتوقّع؛ يتنبّأ",
      "to say what you think will happen in the future, using information you have",
      [
        "Experts ",
        " a warm and sunny summer this year."
      ]
    ],
    "harvest": [
      "/ˈhɑːvɪst/",
      "n.",
      "المحصول؛ الحصاد",
      "the crops that are collected from the fields in one season",
      [
        "The farmers were happy because this year's ",
        " was very large."
      ]
    ],
    "consumption": [
      "/kənˈsʌmpʃən/",
      "n.",
      "الاستهلاك",
      "the amount of something that people use, eat or drink",
      [
        "Water ",
        " goes up in the hot summer months."
      ]
    ],
    "warehouse": [
      "/ˈweəhaʊs/",
      "n.",
      "مستودع؛ مخزن",
      "a large building where goods are stored before they are sold",
      [
        "The boxes of rice are kept in a ",
        " near the port."
      ]
    ],
    "supply": [
      "/səˈplaɪ/",
      "n.",
      "العرض؛ الكمية المتوفّرة",
      "the amount of something that is available to buy or use",
      [
        "When the ",
        " of fresh fruit is low, the price goes up."
      ]
    ],
    "wound": [
      "/wuːnd/",
      "n.",
      "جُرح",
      "an injury where the skin or body is cut or broken",
      [
        "The nurse cleaned the ",
        " on his knee and covered it with a bandage."
      ]
    ],
    "raid": [
      "/reɪd/",
      "n.",
      "غارة؛ هجوم مفاجئ",
      "a sudden attack on a place or group",
      [
        "The wolves made a night ",
        " on the farmer's sheep."
      ]
    ],
    "colony": [
      "/ˈkɒləni/",
      "n.",
      "مستعمرة (من الحيوانات أو الحشرات)",
      "a large group of the same kind of animals or insects living together",
      [
        "A single bee ",
        " can hold tens of thousands of bees."
      ]
    ],
    "secretion": [
      "/sɪˈkriːʃən/",
      "n.",
      "إفراز",
      "a liquid that a part of a plant or animal's body produces",
      [
        "Some frogs protect themselves with a poisonous ",
        " on their skin."
      ]
    ],
    "cooperation": [
      "/kəʊˌɒpəˈreɪʃən/",
      "n.",
      "تعاون",
      "working together with others to reach a shared goal",
      [
        "The project was finished early thanks to the ",
        " of the whole team."
      ]
    ],
    "prompt": [
      "/prɒmpt/",
      "n.",
      "موجِّه؛ طلب أو تعليمات مكتوبة تُعطى للذكاء الاصطناعي",
      "the message or question you type to tell an AI tool what you want",
      [
        "I typed a short ",
        " and the chatbot wrote a poem for me."
      ]
    ],
    "specific": [
      "/spəˈsɪfɪk/",
      "adj.",
      "محدَّد؛ دقيق",
      "clear and exact, with details",
      [
        "Please give me a ",
        " time for the meeting, not just \"in the afternoon\"."
      ]
    ],
    "context": [
      "/ˈkɒntekst/",
      "n.",
      "السياق؛ المعلومات الخلفية",
      "the background facts that help someone understand a situation",
      [
        "Without any ",
        ", it is hard to know what her message really means."
      ]
    ],
    "format": [
      "/ˈfɔːmæt/",
      "n.",
      "الشكل؛ التنسيق",
      "the way something is arranged or shown, for example as a list or a table",
      [
        "My teacher wants the report in a simple ",
        ", with a title and three short parts."
      ]
    ],
    "instruction": [
      "/ɪnˈstrʌkʃən/",
      "n.",
      "تعليمات؛ إرشاد",
      "words that tell someone what to do or how to do something",
      [
        "Read each ",
        " carefully before you start the test."
      ]
    ],
    "improve": [
      "/ɪmˈpruːv/",
      "v.",
      "يُحسِّن",
      "to make something better",
      [
        "Reading every day can ",
        " your English very quickly."
      ]
    ],
    "margin": [
      "/ˈmɑːdʒɪn/",
      "n.",
      "هامش (الربح أو الفائدة)",
      "an extra amount added on top of a basic price or rate",
      [
        "The bank adds a small ",
        " to the central bank's rate."
      ]
    ],
    "principal": [
      "/ˈprɪnsəpl/",
      "n.",
      "أصل القرض (المبلغ الأساسي)",
      "the original amount of money that is borrowed, not including interest",
      [
        "Each payment reduces the ",
        " a little and pays some interest."
      ]
    ],
    "repay": [
      "/rɪˈpeɪ/",
      "v.",
      "يسدّد",
      "to pay back money that you have borrowed",
      [
        "She plans to ",
        " the loan in ten years."
      ]
    ],
    "review": [
      "/rɪˈvjuː/",
      "v.",
      "يراجع",
      "to look at something again carefully, often in order to change it",
      [
        "The company will ",
        " its prices at the end of the year."
      ]
    ],
    "treasury": [
      "/ˈtreʒəri/",
      "n.",
      "الخزينة (في البنك)",
      "the department of a bank that manages its cash, investments and currency deals",
      [
        "The bank's ",
        " lends its spare cash to other banks every day."
      ]
    ],
    "liquidity": [
      "/lɪˈkwɪdəti/",
      "n.",
      "السيولة",
      "how easily money is available or something can be turned into cash",
      [
        "Banks must keep enough ",
        " to pay their customers on time."
      ]
    ],
    "counterparty": [
      "/ˈkaʊntəpɑːti/",
      "n.",
      "الطرف المقابل (في الصفقة)",
      "the other person or company in a financial deal",
      [
        "Before the trade, the dealer checked the ",
        "'s credit rating."
      ]
    ],
    "maturity": [
      "/məˈtʃʊərəti/",
      "n.",
      "تاريخ الاستحقاق",
      "the date when a loan, deposit or bond must be paid back",
      [
        "The deposit will be returned with profit at ",
        "."
      ]
    ],
    "surplus": [
      "/ˈsɜːpləs/",
      "n.",
      "فائض",
      "an amount that is more than what is needed",
      [
        "The company invested its cash ",
        " in short-term deposits."
      ]
    ],
    "regime": [
      "/reɪˈʒiːm/",
      "n.",
      "نظام (سعر الصرف)",
      "a system or set of rules for managing something, such as exchange rates",
      [
        "Under a floating ",
        ", the currency's price changes every day."
      ]
    ],
    "fluctuate": [
      "/ˈflʌktʃueɪt/",
      "v.",
      "يتذبذب؛ يتقلّب",
      "to go up and down in amount or value",
      [
        "Fruit prices ",
        " during the year."
      ]
    ],
    "reserve": [
      "/rɪˈzɜːv/",
      "n.",
      "احتياطي",
      "a supply of money or something else kept for future use",
      [
        "The central bank keeps foreign currency in ",
        " to defend the peg."
      ]
    ],
    "depreciation": [
      "/dɪˌpriːʃiˈeɪʃn/",
      "n.",
      "انخفاض قيمة العملة",
      "a fall in the value of a currency compared with other currencies",
      [
        "The ",
        " of the currency made imported cars more expensive."
      ]
    ],
    "reciprocal": [
      "/rɪˈsɪprəkl/",
      "n.",
      "المقلوب (رياضياً)",
      "the number you get when you divide 1 by another number",
      [
        "The ",
        " of 4 is 0.25."
      ]
    ],
    "bid": [
      "/bɪd/",
      "n.",
      "سعر الشراء (العرض للشراء)",
      "the price at which a dealer is ready to buy",
      [
        "The dealer's ",
        " for the dollar was 1.3023."
      ]
    ],
    "quote": [
      "/kwəʊt/",
      "n.",
      "تسعيرة",
      "a price that a dealer gives for buying or selling something",
      [
        "She asked three banks for a ",
        " before changing her money."
      ]
    ],
    "pip": [
      "/pɪp/",
      "n.",
      "نقطة سعرية (في سوق العملات)",
      "the smallest standard change in a currency price, usually 0.0001",
      [
        "The price moved by just one ",
        " after the news."
      ]
    ],
    "volatility": [
      "/ˌvɒləˈtɪləti/",
      "n.",
      "التقلّب",
      "how quickly and how much a price goes up and down",
      [
        "High ",
        " makes traders more careful."
      ]
    ],
    "derive": [
      "/dɪˈraɪv/",
      "v.",
      "يستنتج؛ يشتقّ",
      "to get something, such as a number, from another source",
      [
        "You can ",
        " the cross rate from two dollar prices."
      ]
    ],
    "forward": [
      "/ˈfɔːwəd/",
      "adj.",
      "آجل",
      "agreed now but carried out on a later date",
      [
        "The company signed a ",
        " contract to buy euros in three months."
      ]
    ],
    "differential": [
      "/ˌdɪfəˈrenʃl/",
      "n.",
      "فارق",
      "a difference between two amounts, such as two interest rates",
      [
        "The interest rate ",
        " between the two currencies is 2%."
      ]
    ],
    "hedge": [
      "/hedʒ/",
      "v.",
      "يتحوّط",
      "to protect yourself against a possible loss",
      [
        "Importers often ",
        " their currency risk with forward deals."
      ]
    ],
    "negotiable": [
      "/nɪˈɡəʊʃiəbl/",
      "adj.",
      "قابل للتداول",
      "able to be sold or passed to another person before it is due",
      [
        "A certificate of deposit is a ",
        " instrument."
      ]
    ],
    "yield": [
      "/jiːld/",
      "n.",
      "العائد",
      "the profit you get from an investment, shown as a percentage",
      [
        "The bond offers a ",
        " of 4% a year."
      ]
    ],
    "equivalent": [
      "/ɪˈkwɪvələnt/",
      "adj.",
      "مكافئ؛ معادل",
      "equal in value, amount or meaning",
      [
        "A monthly rate of 1% is not ",
        " to 12% paid once a year."
      ]
    ],
    "frequency": [
      "/ˈfriːkwənsi/",
      "n.",
      "تكرار؛ عدد مرات الدفع",
      "how often something happens",
      [
        "The ",
        " of profit payments is twice a year."
      ]
    ],
    "agent": [
      "/ˈeɪdʒənt/",
      "n.",
      "وكيل",
      "a person or company that acts for someone else",
      [
        "The bank acts as an ",
        " to invest the customer's money."
      ]
    ],
    "commodity": [
      "/kəˈmɒdəti/",
      "n.",
      "سلعة",
      "a basic product, such as metal or oil, that is bought and sold",
      [
        "Copper is a ",
        " traded on international markets."
      ]
    ],
    "broker": [
      "/ˈbrəʊkə(r)/",
      "n.",
      "وسيط",
      "a person or company that buys and sells for others",
      [
        "The ",
        " sold the metal within minutes."
      ]
    ],
    "certificate": [
      "/səˈtɪfɪkət/",
      "n.",
      "شهادة؛ صك",
      "an official document that shows ownership or a fact",
      [
        "Each ",
        " gives its holder a share of the assets."
      ]
    ],
    "lease": [
      "/liːs/",
      "v.",
      "يؤجّر",
      "to let someone use something for a period in return for rent",
      [
        "The company decided to ",
        " the building instead of buying it."
      ]
    ],
    "mismatch": [
      "/ˈmɪsmætʃ/",
      "n.",
      "عدم تطابق؛ فجوة",
      "a situation in which two things do not match",
      [
        "There is a ",
        " between when the money is due and when it arrives."
      ]
    ],
    "bucket": [
      "/ˈbʌkɪt/",
      "n.",
      "شريحة زمنية (في التقارير المالية)",
      "a group into which items are sorted, for example by time period",
      [
        "All deposits due within a week go into the first ",
        "."
      ]
    ],
    "utilization": [
      "/ˌjuːtəlaɪˈzeɪʃn/",
      "n.",
      "نسبة الاستخدام",
      "how much of something available is actually being used",
      [
        "The ",
        " of the credit line reached 90%."
      ]
    ],
    "limit": [
      "/ˈlɪmɪt/",
      "n.",
      "حدّ؛ سقف",
      "the greatest amount that is allowed",
      [
        "The bank stayed within its lending ",
        "."
      ]
    ],
    "pigment": [
      "/ˈpɪɡmənt/",
      "n.",
      "صبغة؛ مادة ملوّنة",
      "a powder or substance that gives color to paint, ink or other materials",
      [
        "The artist mixed a blue ",
        " with oil to make her own paint."
      ]
    ],
    "wax": [
      "/wæks/",
      "n.",
      "شمع",
      "a soft substance that melts easily, used to make candles, crayons and polish",
      [
        "The candle was made from natural ",
        " and burned slowly."
      ]
    ],
    "coin": [
      "/kɔɪn/",
      "v.",
      "يبتكر أو يصوغ (كلمة أو عبارة جديدة)",
      "to invent a new word or phrase that other people then start to use",
      [
        "A young writer was the first to ",
        " the word that everyone now uses."
      ]
    ],
    "retire": [
      "/rɪˈtaɪɚ/",
      "v.",
      "يسحب (منتجًا) من الاستخدام؛ يتقاعد",
      "to stop using or making something; also, to stop working because of age",
      [
        "The airline decided to ",
        " its oldest planes next year."
      ]
    ],
    "shareholder": [
      "/ˈʃɛrˌhoʊldɚ/",
      "n.",
      "مساهم",
      "a person or company that owns shares in a business",
      [
        "Every ",
        " can vote at the yearly meeting."
      ]
    ],
    "acquire": [
      "/əˈkwaɪɚ/",
      "v.",
      "يستحوذ على",
      "to buy or get control of something, such as a company",
      [
        "The large firm plans to ",
        " a small tech company next year."
      ]
    ],
    "swap": [
      "/swɑp/",
      "n.",
      "مبادلة",
      "an exchange where you give one thing and get another thing back",
      [
        "The two friends made a ",
        " and traded their books."
      ]
    ],
    "merger": [
      "/ˈmɝdʒɚ/",
      "n.",
      "اندماج",
      "the joining of two companies into one",
      [
        "After the ",
        ", the two shops used one name."
      ]
    ],
    "approval": [
      "/əˈpruvəl/",
      "n.",
      "موافقة",
      "official permission or agreement to do something",
      [
        "You need your manager's ",
        " before you take a holiday."
      ]
    ],
    "dumpling": [
      "/ˈdʌmplɪŋ/",
      "n.",
      "عجينة صغيرة محشوة تُسلق أو تُطهى على البخار (دامبلنغ)",
      "a small piece of dough, often filled with meat or vegetables, that is boiled or steamed",
      [
        "My grandmother folded each ",
        " by hand before dinner."
      ]
    ],
    "symbolize": [
      "/ˈsɪmbəˌlaɪz/",
      "v.",
      "يرمز إلى",
      "to be a sign that represents an idea or quality",
      [
        "In many cultures, a white dove is used to ",
        " peace."
      ]
    ],
    "reunion": [
      "/riˈjunjən/",
      "n.",
      "لمّ الشمل؛ اجتماع بعد فراق",
      "a meeting of people who have not been together for some time",
      [
        "The whole family flew home for a big ",
        " in the summer."
      ]
    ],
    "porridge": [
      "/ˈpɔrɪdʒ/",
      "n.",
      "عصيدة",
      "a soft, thick food made by boiling grains or beans in water or milk",
      [
        "On cold mornings, he likes a warm bowl of ",
        " with honey."
      ]
    ],
    "ceremony": [
      "/ˈsɛrəˌmoʊni/",
      "n.",
      "مراسم؛ طقس احتفالي",
      "a formal event done in a fixed, traditional way",
      [
        "The wedding ",
        " took place in a beautiful garden."
      ]
    ],
    "aroma": [
      "/əˈroʊmə/",
      "n.",
      "رائحة زكية",
      "a strong, pleasant smell, often from food or drink",
      [
        "The ",
        " of fresh bread filled the kitchen."
      ]
    ],
    "sediment": [
      "/ˈsɛdəmənt/",
      "n.",
      "رواسب؛ ثُفل",
      "small solid pieces that sink to the bottom of a liquid",
      [
        "Let the tea rest so the ",
        " can settle at the bottom of the pot."
      ]
    ],
    "ritual": [
      "/ˈrɪtʃuəl/",
      "n.",
      "طقس؛ عادة متّبعة",
      "a set of actions that people repeat in the same way, often for a special meaning",
      [
        "Reading a story before bed is a nightly ",
        " in our house."
      ]
    ],
    "blessing": [
      "/ˈblɛsɪŋ/",
      "n.",
      "بركة؛ نعمة",
      "something good that brings happiness or luck",
      [
        "Good health is a real ",
        " that we should not take for granted."
      ]
    ],
    "rocket": [
      "/ˈrɑkɪt/",
      "n.",
      "صاروخ",
      "a long vehicle with powerful engines that flies into space",
      [
        "The ",
        " flew high into the night sky."
      ]
    ],
    "booster": [
      "/ˈbustɚ/",
      "n.",
      "معزِّز (المرحلة الأولى من الصاروخ)",
      "the large bottom part of a rocket that pushes it up at the start",
      [
        "After a few minutes, the ",
        " fell away from the rocket."
      ]
    ],
    "launch": [
      "/lɔntʃ/",
      "n.",
      "إطلاق",
      "the moment when a rocket or spacecraft is sent into the air",
      [
        "Thousands of people came to watch the ",
        " of the new spacecraft."
      ]
    ],
    "tower": [
      "/ˈtaʊɚ/",
      "n.",
      "برج",
      "a tall, narrow building or structure",
      [
        "You can see the whole city from the top of the ",
        "."
      ]
    ],
    "dictate": [
      "/ˈdɪkteɪt/",
      "v.",
      "يُملي",
      "to say words aloud so that a person or machine can write them down",
      [
        "My phone lets me ",
        " a message while I am driving."
      ]
    ],
    "shortcut": [
      "/ˈʃɔrtˌkʌt/",
      "n.",
      "اختصار (على لوحة المفاتيح)",
      "a key or group of keys that does a task quickly on a computer",
      [
        "Press the ",
        " to save your work in one second."
      ]
    ],
    "cursor": [
      "/ˈkɝsɚ/",
      "n.",
      "المؤشر (على الشاشة)",
      "the small moving line or arrow on a screen that shows where you are typing or pointing",
      [
        "Move the ",
        " to the end of the sentence before you type."
      ]
    ],
    "draft": [
      "/dræft/",
      "v.",
      "يكتب مسودة",
      "to write the first version of something that you may change later",
      [
        "She asked her assistant to ",
        " a short letter to the school."
      ]
    ],
    "translation": [
      "/trænsˈleɪʃən/",
      "n.",
      "ترجمة",
      "words that have been changed from one language into another",
      [
        "The English ",
        " of the menu helped the tourists order food."
      ]
    ],
    "beta": [
      "/ˈbeɪtə/",
      "n.",
      "نسخة تجريبية",
      "an early test version of a product that people can try before it is finished",
      [
        "The new game is still in ",
        ", so it has a few bugs."
      ]
    ],
    "candy": [
      "/ˈkændi/",
      "n.",
      "حلوى؛ سكاكر",
      "a sweet food made with sugar or chocolate",
      [
        "The children shared a bag of ",
        " after school."
      ]
    ],
    "fail": [
      "/feɪl/",
      "v.",
      "يفشل؛ يُخفق",
      "to not succeed in something you try to do",
      [
        "If you ",
        " the first time, you can try again."
      ]
    ],
    "caramel": [
      "/ˈkærəmel/",
      "n.",
      "كراميل",
      "a soft brown sweet made by cooking sugar with butter and milk",
      [
        "She put warm ",
        " on top of the ice cream."
      ]
    ],
    "wrapper": [
      "/ˈræpər/",
      "n.",
      "غلاف (ورقة تغليف)",
      "a piece of paper or plastic that covers something you buy, like a sweet",
      [
        "Please put the ",
        " in the bin."
      ]
    ],
    "orphan": [
      "/ˈɔːrfən/",
      "n.",
      "يتيم",
      "a child whose mother and father have died",
      [
        "The kind family took care of the young ",
        " for many years."
      ]
    ],
    "hike": [
      "/haɪk/",
      "n.",
      "زيادة (حادّة في الأسعار أو الفائدة)",
      "a rise in a price, tax or interest rate",
      [
        "The shop announced a price ",
        " on bread and milk."
      ]
    ],
    "committee": [
      "/kəˈmɪti/",
      "n.",
      "لجنة",
      "a small group of people chosen to make decisions or plans for a larger group",
      [
        "The school ",
        " chose the date for the sports day."
      ]
    ],
    "wholesale": [
      "/ˈhoʊlseɪl/",
      "adj.",
      "بالجملة",
      "sold in large amounts to shops or companies, not directly to the public",
      [
        "Restaurants buy vegetables at ",
        " prices from the market."
      ]
    ],
    "peak": [
      "/piːk/",
      "v.",
      "يبلغ الذروة؛ يصل إلى أعلى مستوى",
      "to reach the highest point or level",
      [
        "Traffic on this road tends to ",
        " at eight in the morning."
      ]
    ],
    "renew": [
      "/rɪˈnuː/",
      "v.",
      "يجدّد",
      "to make an agreement, document or contract continue for a new period",
      [
        "You must ",
        " your passport before it runs out."
      ]
    ],
    "carve": [
      "/kɑːrv/",
      "v.",
      "ينحت؛ يقطع بشكل فني",
      "to cut a hard material carefully to make a shape or pattern",
      [
        "My grandfather liked to ",
        " small birds out of old pieces of wood."
      ]
    ],
    "vendor": [
      "/ˈvendər/",
      "n.",
      "بائع (خاصة في السوق أو الشارع)",
      "a person who sells things, often from a small stall in a market or street",
      [
        "The fruit ",
        " gave us an extra orange for free."
      ]
    ],
    "intricate": [
      "/ˈɪntrɪkət/",
      "adj.",
      "دقيق ومعقّد التفاصيل",
      "having many small parts or details arranged in a complicated way",
      [
        "She wore a dress with an ",
        " pattern of gold thread."
      ]
    ],
    "spectator": [
      "/spekˈteɪtə(r)/",
      "n.",
      "متفرّج",
      "a person who watches a sports event or show",
      [
        "Thousands of ",
        " filled the stadium."
      ]
    ],
    "wilt": [
      "/wɪlt/",
      "v.",
      "يذبل",
      "(of a plant or flower) to become weak and start to bend or droop",
      [
        "The roses began to ",
        " because nobody gave them water."
      ]
    ],
    "champion": [
      "/ˈtʃæmpiən/",
      "n.",
      "بطل؛ بطلة",
      "a person who wins first place in a competition",
      [
        "She trained for years to become a chess ",
        "."
      ]
    ],
    "competition": [
      "/ˌkɒmpəˈtɪʃən/",
      "n.",
      "مسابقة؛ منافسة",
      "an event where people try to win by being the best",
      [
        "My brother entered a cooking ",
        " at his school."
      ]
    ],
    "judge": [
      "/dʒʌdʒ/",
      "n.",
      "حَكَم؛ عضو لجنة التحكيم",
      "a person who decides who wins a competition",
      [
        "The ",
        " smiled after she tasted my cake."
      ]
    ],
    "filter": [
      "/ˈfɪltər/",
      "n.",
      "مِصفاة؛ فلتر",
      "a thing that lets liquid pass through but stops small pieces",
      [
        "Put a new paper ",
        " in the coffee machine."
      ]
    ],
    "region": [
      "/ˈriːdʒən/",
      "n.",
      "منطقة؛ إقليم",
      "a large area of a country",
      [
        "This ",
        " is famous for its dates."
      ]
    ],
    "contrail": [
      "/ˈkɒntreɪl/",
      "n.",
      "أثر التكاثف (الخط الأبيض خلف الطائرة)",
      "a long white line of ice cloud that forms behind a plane flying high in the sky",
      [
        "We watched a ",
        " slowly spread across the blue sky."
      ]
    ],
    "exhaust": [
      "/ɪɡˈzɔːst/",
      "n.",
      "عادم (غازات العادم)",
      "the hot gas that comes out of an engine after it burns fuel",
      [
        "The old bus left a cloud of black ",
        " behind it."
      ]
    ],
    "humidity": [
      "/hjuːˈmɪdəti/",
      "n.",
      "رطوبة",
      "the amount of water in the air",
      [
        "In summer the ",
        " near the sea makes the heat feel worse."
      ]
    ],
    "trap": [
      "/træp/",
      "v.",
      "يحبس؛ يحتجز",
      "to keep something in a place so that it cannot get out",
      [
        "Thick curtains help ",
        " warm air inside the room."
      ]
    ],
    "truncate": [
      "/trʌŋˈkeɪt/",
      "v.",
      "يقتطع؛ يبتر",
      "to make something shorter by cutting off part of it",
      [
        "The website will ",
        " any comment that is longer than 500 characters."
      ]
    ],
    "retain": [
      "/rɪˈteɪn/",
      "v.",
      "يحتفظ بـ",
      "to keep or continue to have something",
      [
        "Reading a word aloud several times helps students ",
        " it."
      ]
    ],
    "persistent": [
      "/pərˈsɪstənt/",
      "adj.",
      "دائم؛ مستمر",
      "continuing to exist for a long time instead of disappearing",
      [
        "The app keeps a ",
        " list of your favorite songs, even after you close it."
      ]
    ],
    "summarize": [
      "/ˈsʌməraɪz/",
      "v.",
      "يلخّص",
      "to give the main points of something in a short form",
      [
        "Can you ",
        " the meeting in three sentences for the team?"
      ]
    ],
    "inventory": [
      "/ˈɪnvənˌtɔːri/",
      "n.",
      "المخزون",
      "all the goods that a shop or company has in stock",
      [
        "The shop counts its whole ",
        " at the end of every year."
      ]
    ],
    "debt": [
      "/dɛt/",
      "n.",
      "دَين",
      "money that you owe to another person or company",
      [
        "He worked two jobs to pay off his ",
        " quickly."
      ]
    ],
    "invent": [
      "/ɪnˈvɛnt/",
      "v.",
      "يخترع",
      "to make or think of something new that did not exist before",
      [
        "Who was the first person to ",
        " the telephone?"
      ]
    ],
    "ornament": [
      "/ˈɔːrnəmənt/",
      "n.",
      "زينة؛ حِلية",
      "a small object used to decorate a room, tree or other place",
      [
        "She hung a silver ",
        " above the window."
      ]
    ],
    "slogan": [
      "/ˈsloʊɡən/",
      "n.",
      "شعار (إعلاني)",
      "a short, easy-to-remember phrase used in advertising",
      [
        "The new juice brand needs a catchy ",
        " for its ads."
      ]
    ],
    "salary": [
      "/ˈsæləri/",
      "n.",
      "راتب",
      "a fixed amount of money that a worker is paid every month",
      [
        "She saves part of her ",
        " every month."
      ]
    ],
    "verify": [
      "/ˈvɛrəfaɪ/",
      "v.",
      "يتحقق من",
      "to check that something is true or correct",
      [
        "Please ",
        " your email address before you log in."
      ]
    ],
    "threshold": [
      "/ˈθrɛʃhoʊld/",
      "n.",
      "عتبة؛ حدّ معيّن",
      "the level or amount at which something starts to happen or apply",
      [
        "Orders above the ",
        " of KD 10 get free delivery."
      ]
    ],
    "withdrawal": [
      "/wɪðˈdrɔːəl/",
      "n.",
      "سحب (نقود)",
      "the act of taking money out of a bank account",
      [
        "He made a small ",
        " from the cash machine."
      ]
    ],
    "authentication": [
      "/ɔːˌθɛntɪˈkeɪʃən/",
      "n.",
      "مصادقة؛ التحقق من الهوية",
      "the process of proving who you are, for example with a password or a code",
      [
        "The app uses face ",
        " to keep your account safe."
      ]
    ],
    "consent": [
      "/kənˈsɛnt/",
      "n.",
      "موافقة",
      "permission for something to happen",
      [
        "The doctor asked for the patient's ",
        " before the test."
      ]
    ],
    "flood": [
      "/flʌd/",
      "n.",
      "فيضان",
      "a large amount of water that covers land; also a very large amount of something that comes at once",
      [
        "After the heavy rain, there was a ",
        " in the street."
      ]
    ],
    "gift": [
      "/ɡɪft/",
      "n.",
      "هدية",
      "something you give to someone, often on a special day",
      [
        "She gave her mother a beautiful ",
        " for her birthday."
      ]
    ],
    "catalogue": [
      "/ˈkætəlɔːɡ/",
      "n.",
      "كتالوج؛ دليل منتجات",
      "a list or small book that shows things you can buy or choose",
      [
        "We looked at the furniture ",
        " and chose a new table."
      ]
    ],
    "publisher": [
      "/ˈpʌblɪʃər/",
      "n.",
      "ناشر؛ دار نشر",
      "a person or company that makes books, magazines or newspapers and sells them",
      [
        "The ",
        " will print the new novel next month."
      ]
    ],
    "powder": [
      "/ˈpaʊdər/",
      "n.",
      "مسحوق؛ بودرة",
      "a dry substance made of very small pieces, like dust or flour",
      [
        "She mixed the cocoa ",
        " with warm milk."
      ]
    ],
    "settle": [
      "/ˈsɛtl̩/",
      "v.",
      "يستقر؛ يترسّب",
      "to move down and stay at the bottom of a liquid or on a surface",
      [
        "Wait a few minutes and let the sand ",
        " before you drink the water."
      ]
    ],
    "stale": [
      "/steɪl/",
      "adj.",
      "بائت؛ فقد طزاجته",
      "no longer fresh, so it tastes or smells less good",
      [
        "The bread was hard and ",
        " because it was three days old."
      ]
    ],
    "milestone": [
      "/ˈmaɪlˌstoʊn/",
      "n.",
      "مَعْلَم بارز / إنجاز مهم",
      "an important event or stage in the progress of something",
      [
        "Finishing her first marathon was a big ",
        " in my sister's life."
      ]
    ],
    "glitch": [
      "/ɡlɪtʃ/",
      "n.",
      "خلل فني بسيط",
      "a small, sudden problem that stops a machine or system from working properly",
      [
        "A ",
        " in the app stopped customers from paying for a few hours."
      ]
    ],
    "interruption": [
      "/ˌɪntəˈrʌpʃən/",
      "n.",
      "انقطاع / مقاطعة",
      "a time when something stops for a while before it continues",
      [
        "The football match continued after a short ",
        " because of heavy rain."
      ]
    ],
    "resume": [
      "/rɪˈzuːm/",
      "v.",
      "يستأنف",
      "to start doing something again after stopping for a time",
      [
        "Classes will ",
        " on Sunday after the holiday."
      ]
    ],
    "transmit": [
      "/trænsˈmɪt/",
      "v.",
      "يبثّ / يُرسِل",
      "to send a signal, message or information from one place to another",
      [
        "The radio station can ",
        " its programs to cities far away."
      ]
    ],
    "assistant": [
      "/əˈsɪstənt/",
      "n.",
      "مساعد",
      "a person or program that helps someone do jobs",
      [
        "My phone's voice ",
        " reminds me about my meetings."
      ]
    ],
    "update": [
      "/ˈʌpdeɪt/",
      "n.",
      "تحديث",
      "a new version of software that adds or fixes things",
      [
        "Please install the ",
        " so the app works better."
      ]
    ],
    "feature": [
      "/ˈfiːtʃər/",
      "n.",
      "ميزة؛ خاصية",
      "a useful part or thing that something can do",
      [
        "The best ",
        " of this camera is its night mode."
      ]
    ],
    "battery": [
      "/ˈbætəri/",
      "n.",
      "بطارية",
      "a thing that stores power for a phone, car or toy",
      [
        "My phone ",
        " is almost empty, so I need to charge it."
      ]
    ],
    "signal": [
      "/ˈsɪɡnəl/",
      "n.",
      "إشارة (اتصال)",
      "the radio waves that let a phone connect to the network",
      [
        "There is no phone ",
        " inside the old tunnel."
      ]
    ],
    "trophy": [
      "/ˈtrəʊfi/",
      "n.",
      "كأس، جائزة",
      "a cup or other prize given to the winner of a competition",
      [
        "The captain lifted the ",
        " above his head."
      ]
    ],
    "penalty": [
      "/ˈpenəlti/",
      "n.",
      "ركلة جزاء",
      "a free kick at goal given when a player is fouled inside the box",
      [
        "He scored the ",
        " with a low shot."
      ]
    ],
    "crossbar": [
      "/ˈkrɒsbɑː(r)/",
      "n.",
      "العارضة",
      "the bar that joins the two posts at the top of a goal",
      [
        "The ball hit the ",
        " and bounced out."
      ]
    ],
    "substitute": [
      "/ˈsʌbstɪtjuːt/",
      "n.",
      "لاعب بديل",
      "a player who comes onto the field to replace another player",
      [
        "The coach sent on a ",
        " in the second half."
      ]
    ],
    "assist": [
      "/əˈsɪst/",
      "n.",
      "تمريرة حاسمة",
      "a pass that helps a teammate to score a goal",
      [
        "He made an ",
        " for the first goal."
      ]
    ],
    "apprenticeship": [
      "/əˈprentɪʃɪp/",
      "n.",
      "تدريب مهني",
      "a period of time when a young person learns a skill by working for an expert",
      [
        "After a three-year ",
        " with a baker, Sami opened his own bakery."
      ]
    ],
    "seamstress": [
      "/ˈsemstrəs/",
      "n.",
      "خيّاطة",
      "a woman whose job is sewing clothes or other things made of cloth",
      [
        "The ",
        " made my sister a beautiful dress for the wedding."
      ]
    ],
    "nephew": [
      "/ˈnefjuː/",
      "n.",
      "ابن الأخ أو ابن الأخت",
      "the son of your brother or sister",
      [
        "My uncle took his young ",
        " to the zoo for his birthday."
      ]
    ],
    "plush": [
      "/plʌʃ/",
      "n.",
      "قماش القطيفة (البلَش)",
      "a soft cloth with a thick, deep surface, often used for toys",
      [
        "The little rabbit was made of pink ",
        " and felt very soft."
      ]
    ],
    "trademark": [
      "/ˈtreɪdmɑːk/",
      "n.",
      "علامة تجارية",
      "a name, symbol or design that a company uses to show its products and that others may not copy",
      [
        "The apple shape is a famous ",
        " that people recognize everywhere."
      ]
    ],
    "retail": [
      "/ˈriːteɪl/",
      "n.",
      "البيع بالتجزئة",
      "the selling of goods to ordinary people for their own use",
      [
        "She works in ",
        " and sells shoes in a big mall."
      ]
    ],
    "shopper": [
      "/ˈʃɒpə(r)/",
      "n.",
      "متسوّق",
      "a person who is buying things in shops or online",
      [
        "Every ",
        " at the mall got a small gift at the door."
      ]
    ],
    "category": [
      "/ˈkætəɡəri/",
      "n.",
      "فئة؛ صنف",
      "a group of things that are the same type",
      [
        "Toys are the most popular ",
        " in this shop."
      ]
    ],
    "electronics": [
      "/ɪˌlekˈtrɒnɪks/",
      "n.",
      "الأجهزة الإلكترونية",
      "devices such as phones, computers and televisions",
      [
        "My brother bought a new laptop in the ",
        " section."
      ]
    ],
    "preliminary": [
      "/prɪˈlɪmɪnəri/",
      "adj.",
      "أوّلي؛ مبدئي",
      "early and not yet final; it may change later",
      [
        "These are only ",
        " results, so wait for the final report."
      ]
    ],
    "overhear": [
      "/ˌəʊvəˈhɪə/",
      "v.",
      "يسمع (شيئاً) مصادفةً",
      "to hear what other people are saying without them knowing or without trying to",
      [
        "In a small café, it is easy to ",
        " other people's conversations."
      ]
    ],
    "queue": [
      "/kjuː/",
      "n.",
      "طابور",
      "a line of people waiting for something",
      [
        "There was a long ",
        " outside the new bakery this morning."
      ]
    ],
    "sponge": [
      "/spʌndʒ/",
      "n.",
      "كعكة إسفنجية (وتعني أيضاً الإسفنج)",
      "a soft, light cake made with eggs, sugar and flour; also a soft material that holds water",
      [
        "My grandmother baked a lemon ",
        " for my birthday."
      ]
    ],
    "prosperity": [
      "/prɒˈsperəti/",
      "n.",
      "الرخاء؛ الازدهار",
      "a state of having enough money and living a successful, comfortable life",
      [
        "The new port brought jobs and ",
        " to the small town."
      ]
    ],
    "romantic": [
      "/rəʊˈmæntɪk/",
      "adj.",
      "رومانسي",
      "connected with love, or making people think of love",
      [
        "They had a ",
        " dinner by the sea."
      ]
    ],
    "debut": [
      "/ˈdeɪbjuː/",
      "n.",
      "الظهور الأول",
      "the first time a person or company appears or performs in public or in a new place",
      [
        "The young chef made her ",
        " at a small café in her home town."
      ]
    ],
    "outlet": [
      "/ˈaʊtlet/",
      "n.",
      "فرع (منفذ بيع)",
      "a shop or place where a company sells its products",
      [
        "The coffee chain opened a new ",
        " inside the shopping mall."
      ]
    ],
    "flagship": [
      "/ˈflæɡʃɪp/",
      "n.",
      "المتجر الرئيسي",
      "the biggest or most important shop of a company, used to show off its brand",
      [
        "The coffee brand opened a huge ",
        " on the city's main street."
      ]
    ],
    "franchise": [
      "/ˈfræntʃaɪz/",
      "n.",
      "امتياز تجاري",
      "an arrangement that lets someone run a business using a company's name and products in return for a fee",
      [
        "He paid a large fee to open a burger ",
        " in his neighbourhood."
      ]
    ],
    "expansion": [
      "/ɪkˈspænʃn/",
      "n.",
      "توسّع",
      "the process of becoming bigger or reaching more places",
      [
        "The company's quick ",
        " into new cities surprised its rivals."
      ]
    ],
    "genome": [
      "/ˈdʒiːnəʊm/",
      "n.",
      "الجينوم (المادة الوراثية الكاملة)",
      "the complete set of genetic instructions in a living thing",
      [
        "Scientists read the ",
        " of the rice plant to help farmers grow better crops."
      ]
    ],
    "cell": [
      "/sel/",
      "n.",
      "خلية",
      "the smallest living part of a plant or animal",
      [
        "You need a microscope to see a single ",
        " from your skin."
      ]
    ],
    "parasite": [
      "/ˈpærəsaɪt/",
      "n.",
      "طفيلي (كائن يعيش على كائن آخر)",
      "a plant or animal that lives on or in another living thing and takes what it needs from it",
      [
        "The vet found a tiny ",
        " living in the dog's fur."
      ]
    ],
    "sequence": [
      "/ˈsiːkwəns/",
      "v.",
      "يحدّد التسلسل (الجيني)",
      "to find the exact order of the parts in DNA",
      [
        "The laboratory can now ",
        " a small virus in just one day."
      ]
    ],
    "sensitive": [
      "/ˈsensətɪv/",
      "adj.",
      "حسّاس",
      "private or secret, and likely to cause problems if other people see it",
      [
        "Never send ",
        " documents by email without a password."
      ]
    ],
    "confidential": [
      "/ˌkɒnfɪˈdenʃl/",
      "adj.",
      "سرّي",
      "meant to be kept secret and not shared with others",
      [
        "The doctor keeps every patient's file ",
        "."
      ]
    ],
    "reviewer": [
      "/rɪˈvjuːə(r)/",
      "n.",
      "مُراجِع",
      "a person whose job is to check or examine something carefully",
      [
        "A ",
        " read the article before it was published."
      ]
    ],
    "permanent": [
      "/ˈpɜːmənənt/",
      "adj.",
      "دائم",
      "lasting for a very long time or forever",
      [
        "After two years of short contracts, she finally got a ",
        " job."
      ]
    ],
    "habit": [
      "/ˈhæbɪt/",
      "n.",
      "عادة",
      "something you do often and regularly, often without thinking",
      [
        "Reading for ten minutes before bed is a good ",
        "."
      ]
    ],
    "coach": [
      "/koʊtʃ/",
      "n.",
      "مُدرِّب",
      "a person who trains a sports player or a team",
      [
        "Our football ",
        " told us to run every morning."
      ]
    ],
    "athlete": [
      "/ˈæθ.liːt/",
      "n.",
      "رياضي",
      "a person who is good at sports and trains to compete",
      [
        "The young ",
        " won three races this year."
      ]
    ],
    "logo": [
      "/ˈloʊ.ɡoʊ/",
      "n.",
      "شعار (علامة الشركة)",
      "a small picture or design that a company uses as its sign",
      [
        "You can see the bank's ",
        " on every card."
      ]
    ],
    "sole": [
      "/soʊl/",
      "n.",
      "نعل (الحذاء)",
      "the bottom part of a shoe that touches the ground",
      [
        "The ",
        " of my old shoe has a small hole."
      ]
    ],
    "employee": [
      "/ɪmˈplɔɪ.iː/",
      "n.",
      "موظف",
      "a person who works for a company and gets paid by it",
      [
        "Every new ",
        " gets a short training on the first day."
      ]
    ],
    "paperwork": [
      "/ˈpeɪpəwɜːk/",
      "n.",
      "الأوراق والمعاملات الورقية",
      "the forms and documents you must fill in or prepare for an official task",
      [
        "Moving to a new flat took a week because of all the ",
        "."
      ]
    ],
    "pilot": [
      "/ˈpaɪlət/",
      "n.",
      "تجربة أولية؛ مشروع تجريبي",
      "a small first test of a new system or idea before it is used widely",
      [
        "The school ran a three-month ",
        " of the new timetable before using it for every class."
      ]
    ],
    "identity": [
      "/aɪˈdentəti/",
      "n.",
      "هوية",
      "who a person is, often shown by an official card or document",
      [
        "The airport officer looked at my passport to check my ",
        "."
      ]
    ],
    "duplicate": [
      "/ˈdjuːplɪkət/",
      "adj.",
      "مكرَّر؛ مزدوج",
      "exactly the same as something else, so it is done or made twice",
      [
        "The shop removed the ",
        " charge from my card after I complained."
      ]
    ],
    "streamline": [
      "/ˈstriːmlaɪn/",
      "v.",
      "يبسّط ويسرّع (إجراءً أو عملية)",
      "to make a process simpler and faster by removing unnecessary steps",
      [
        "The clinic used an app to ",
        " its booking system."
      ]
    ],
    "troupe": [
      "/truːp/",
      "n.",
      "فرقة (من المؤدّين)",
      "a group of dancers, actors or other performers who work and perform together",
      [
        "The dance ",
        " practised every evening before the festival."
      ]
    ],
    "elaborate": [
      "/ɪˈlæbərət/",
      "adj.",
      "متقَن ومفصَّل",
      "made with many careful details and parts; not simple",
      [
        "She baked an ",
        " cake with three layers and sugar flowers."
      ]
    ],
    "rehearsal": [
      "/rɪˈhɜːsl/",
      "n.",
      "بروفة؛ تمرين قبل العرض",
      "a practice of a performance before the real show",
      [
        "The band had one last ",
        " the night before the concert."
      ]
    ],
    "onlooker": [
      "/ˈɒnlʊkə/",
      "n.",
      "متفرّج",
      "a person who watches something happen without taking part in it",
      [
        "Every ",
        " clapped when the young drummer finished his solo."
      ]
    ],
    "stove": [
      "/stoʊv/",
      "n.",
      "موقد؛ طبّاخ",
      "a kitchen machine with a hot top where you cook food in pots and pans",
      [
        "My mother puts the soup on the ",
        " and waits for it to get hot."
      ]
    ],
    "chamber": [
      "/ˈtʃeɪmbər/",
      "n.",
      "حُجرة؛ تجويف",
      "a closed space inside a machine or object",
      [
        "The water stays in the bottom ",
        " until it gets hot."
      ]
    ],
    "gurgle": [
      "/ˈɡɜːrɡəl/",
      "v.",
      "يُقرقر؛ يُصدر صوت قرقرة",
      "to make a low, bubbling sound like water moving",
      [
        "The pipe in the old house began to ",
        " when we turned on the tap."
      ]
    ],
    "aluminium": [
      "/ˌæljəˈmɪniəm/",
      "n.",
      "ألومنيوم",
      "a light, silver-colored metal that is used to make pans, cans and windows",
      [
        "These soft drink cans are made of ",
        ", so they are very light."
      ]
    ],
    "waste": [
      "/weɪst/",
      "n.",
      "نفايات؛ مخلّفات",
      "things that people throw away because they no longer need them",
      [
        "The restaurant sorts its kitchen ",
        " into food scraps, paper and glass."
      ]
    ],
    "bacteria": [
      "/bækˈtɪəriə/",
      "n.",
      "بكتيريا (جراثيم)",
      "very small living things made of one cell; some cause illness, others are useful",
      [
        "Yoghurt is made when friendly ",
        " change the milk."
      ]
    ],
    "nutrient": [
      "/ˈnjuːtriənt/",
      "n.",
      "مادة مغذّية",
      "a substance in food that a living thing needs to grow and stay healthy",
      [
        "Spinach contains iron, an important ",
        " for our blood."
      ]
    ],
    "ingredient": [
      "/ɪnˈɡriːdiənt/",
      "n.",
      "مكوِّن (من مكوّنات الطعام)",
      "one of the things you mix together to make a food or dish",
      [
        "Flour is the main ",
        " in this bread."
      ]
    ],
    "purify": [
      "/ˈpjʊərɪfaɪ/",
      "v.",
      "يُنقّي؛ يُطهّر",
      "to remove dirty or harmful things from something so it becomes clean",
      [
        "The camp uses a small filter to ",
        " water from the river."
      ]
    ],
    "edible": [
      "/ˈedəbl/",
      "adj.",
      "صالح للأكل",
      "safe and suitable to eat",
      [
        "Some flowers on the cake were real and ",
        ", so the children ate them."
      ]
    ],
    "productivity": [
      "/ˌprɒdʌkˈtɪvəti/",
      "n.",
      "الإنتاجية",
      "how much useful work a person or tool helps you get done",
      [
        "Turning off phone alerts boosted her ",
        " at work."
      ]
    ],
    "protocol": [
      "/ˈprəʊtəkɒl/",
      "n.",
      "بروتوكول؛ مجموعة قواعد للتواصل",
      "a set of rules that controls how computers or programs share information",
      [
        "The printer and the laptop use the same wireless ",
        " to communicate."
      ]
    ],
    "cautious": [
      "/ˈkɔːʃəs/",
      "adj.",
      "حذِر",
      "careful to avoid risks or mistakes",
      [
        "Be ",
        " when you open links from strangers."
      ]
    ],
    "default": [
      "/dɪˈfɔːlt/",
      "n.",
      "الإعداد الافتراضي",
      "the setting a device or program uses unless you change it",
      [
        "The camera saves photos in colour by ",
        ", but you can choose black and white."
      ]
    ],
    "revoke": [
      "/rɪˈvəʊk/",
      "v.",
      "يُلغي؛ يسحب (إذنًا)",
      "to officially take back a permission or right",
      [
        "If you no longer trust the game, you can ",
        " its access to your contacts."
      ]
    ],
    "prototype": [
      "/ˈproʊtəˌtaɪp/",
      "n.",
      "نموذج أولي",
      "an early test version of a product, made before the final one",
      [
        "The team built a simple ",
        " of the new phone to test the idea."
      ]
    ],
    "suction": [
      "/ˈsʌkʃən/",
      "n.",
      "قوة الشفط",
      "the force that pulls air or liquid into a space",
      [
        "The pump uses strong ",
        " to pull water out of the well."
      ]
    ],
    "clog": [
      "/klɑɡ/",
      "v.",
      "يسدّ / ينسدّ",
      "to block something so that air or liquid cannot pass through",
      [
        "Hair and soap can ",
        " the pipe under the sink."
      ]
    ],
    "reject": [
      "/rɪˈdʒɛkt/",
      "v.",
      "يرفض",
      "to say no to an offer, idea or request",
      [
        "The manager may ",
        " my plan if it costs too much."
      ]
    ],
    "transparent": [
      "/trænsˈpɛrənt/",
      "adj.",
      "شفاف",
      "clear enough that you can see through it",
      [
        "She keeps her pens in a ",
        " box so she can find them quickly."
      ]
    ],
    "persistence": [
      "/pərˈsɪstəns/",
      "n.",
      "المثابرة",
      "continuing to try hard even when something is difficult",
      [
        "With ",
        " and daily practice, he finally passed his driving test."
      ]
    ],
    "corridor": [
      "/ˈkɔrɪdər/",
      "n.",
      "ممر؛ نطاق (نطاق أسعار الفائدة)",
      "a range between an upper and a lower limit; also a long narrow passage",
      [
        "The central bank keeps market rates inside a narrow ",
        ", between a ceiling and a floor."
      ]
    ],
    "premature": [
      "/ˌpriməˈtʃʊr/",
      "adj.",
      "سابق لأوانه",
      "happening or done too early, before the right time",
      [
        "It is ",
        " to celebrate before the final results are known."
      ]
    ],
    "revive": [
      "/rɪˈvaɪv/",
      "v.",
      "يُنعش؛ يُحيي",
      "to make something active, strong or popular again",
      [
        "The town hopes a new market will ",
        " its quiet old streets."
      ]
    ],
    "grape": [
      "/ɡreɪp/",
      "n.",
      "حبة عنب",
      "a small round green or purple fruit that grows in bunches",
      [
        "She put one sweet ",
        " in her mouth."
      ]
    ],
    "chime": [
      "/tʃaɪm/",
      "n.",
      "دقّة (رنّة) الجرس أو الساعة",
      "a ringing sound made by a bell or a clock",
      [
        "We heard the first ",
        " of the old clock and stood up."
      ]
    ],
    "midnight": [
      "/ˈmɪdnaɪt/",
      "n.",
      "منتصف الليل",
      "twelve o'clock at night",
      [
        "The children were still awake at ",
        "."
      ]
    ],
    "luck": [
      "/lʌk/",
      "n.",
      "حظ",
      "good or bad things that happen by chance",
      [
        "Good ",
        " on your test tomorrow!"
      ]
    ],
    "cheer": [
      "/tʃɪr/",
      "v.",
      "يهتف (فرحًا)",
      "to shout because you are happy or excited",
      [
        "The fans began to ",
        " when the team won."
      ]
    ],
    "capsule": [
      "/ˈkæpsəl/",
      "n.",
      "كبسولة",
      "a small closed container that holds a measured amount of something",
      [
        "She put a coffee ",
        " into the machine and pressed the button."
      ]
    ],
    "shrinkflation": [
      "/ʃrɪŋkˈfleɪʃən/",
      "n.",
      "تقليص كمية المنتج مع بقاء سعره كما هو (التضخم الخفي)",
      "when a product gets smaller but its price stays the same",
      [
        "The chocolate bar looks much smaller now, and people are calling it ",
        "."
      ]
    ],
    "complain": [
      "/kəmˈpleɪn/",
      "v.",
      "يشتكي؛ يتذمّر",
      "to say that you are unhappy or not satisfied with something",
      [
        "My little brother likes to ",
        " when his tea is too sweet."
      ]
    ],
    "backlash": [
      "/ˈbækˌlæʃ/",
      "n.",
      "ردّ فعل غاضب واسع",
      "a strong angry reaction from many people against a change",
      [
        "The new parking rules caused a ",
        " from people who live in the area."
      ]
    ],
    "recipe": [
      "/ˈrɛsəpi/",
      "n.",
      "وصفة (طبخ أو تحضير)",
      "a set of instructions for making a food or drink",
      [
        "My grandmother never wrote down her ",
        " for date cookies."
      ]
    ],
    "loyal": [
      "/ˈlɔɪəl/",
      "adj.",
      "وفيّ؛ مُخلص",
      "always supporting the same person, group or brand",
      [
        "He is a ",
        " customer who has bought bread from this bakery for ten years."
      ]
    ],
    "pupil": [
      "/ˈpjupəl/",
      "n.",
      "بؤبؤ العين",
      "the small black circle or opening in the middle of the eye that lets light in",
      [
        "In a dark room, the ",
        " of your eye becomes larger to let in more light."
      ]
    ],
    "nocturnal": [
      "/nɑkˈtɝnəl/",
      "adj.",
      "ليليّ (ينشط في الليل)",
      "active mainly at night rather than during the day",
      [
        "Owls are ",
        " birds that hunt while most animals are asleep."
      ]
    ],
    "predator": [
      "/ˈprɛdətɚ/",
      "n.",
      "حيوان مفترس",
      "an animal that hunts, kills and eats other animals",
      [
        "The lion is the top ",
        " in many parts of Africa."
      ]
    ],
    "ambush": [
      "/ˈæmbʊʃ/",
      "n.",
      "كمين",
      "a surprise attack by someone or something that has been waiting in a hidden place",
      [
        "The crocodile lay still in the river, ready for an ",
        " when the zebras came to drink."
      ]
    ],
    "peripheral": [
      "/pəˈrɪfərəl/",
      "adj.",
      "طَرَفيّ؛ جانبي (عند الحديث عن الرؤية)",
      "at or near the edge of something, such as the outer part of what you can see",
      [
        "Good ",
        " vision helps football players notice teammates running beside them."
      ]
    ],
    "dim": [
      "/dɪm/",
      "adj.",
      "خافت؛ معتم قليلاً",
      "not bright; having only a little light",
      [
        "It is hard to read a book in such ",
        " light, so please turn on the lamp."
      ]
    ],
    "noise": [
      "/nɔɪz/",
      "n.",
      "تشويش (نقاط عشوائية في الصورة)",
      "random dots or marks that hide a clear picture or sound",
      [
        "The old photo had so much ",
        " that I could not see the faces."
      ]
    ],
    "guess": [
      "/ɡɛs/",
      "v.",
      "يخمّن",
      "to give an answer when you are not sure it is right",
      [
        "Can you ",
        " how old my grandfather is?"
      ]
    ],
    "remove": [
      "/rɪˈmuv/",
      "v.",
      "يُزيل",
      "to take something away from a place",
      [
        "Please ",
        " your shoes before you come inside."
      ]
    ],
    "random": [
      "/ˈrændəm/",
      "adj.",
      "عشوائي",
      "happening or chosen without any plan or order",
      [
        "The teacher picked a ",
        " student to read first."
      ]
    ],
    "detail": [
      "/dɪˈteɪl/",
      "n.",
      "تفصيل",
      "a small part or fact that you notice in something",
      [
        "I love the small ",
        " on this old wooden door."
      ]
    ],
    "erase": [
      "/ɪˈreɪs/",
      "v.",
      "يمحو",
      "to remove writing or a mark so it cannot be seen",
      [
        "She used an eraser to ",
        " the wrong answer."
      ]
    ],
    "puncture": [
      "/ˈpʌŋktʃər/",
      "n.",
      "ثقب (في الإطار)",
      "a small hole made by a sharp object, especially in a tyre",
      [
        "We had a ",
        " on the way home, so Dad changed the wheel."
      ]
    ],
    "detachable": [
      "/dɪˈtætʃəbəl/",
      "adj.",
      "قابل للفصل",
      "able to be removed from the thing it is fixed to",
      [
        "My jacket has a ",
        " hood that I take off in summer."
      ]
    ],
    "mascot": [
      "/ˈmæskɑt/",
      "n.",
      "تميمة؛ شخصية رمزية",
      "a person, animal or figure that represents a team, event or company",
      [
        "The football club's ",
        " is a big smiling lion."
      ]
    ],
    "anonymous": [
      "/əˈnɑnəməs/",
      "adj.",
      "مجهول الهوية",
      "with a name that is not known or not made public",
      [
        "An ",
        " visitor left a kind note for the teacher."
      ]
    ],
    "inspector": [
      "/ɪnˈspɛktər/",
      "n.",
      "مفتّش",
      "a person whose job is to check that something is done properly",
      [
        "The ",
        " checked every room in the new hotel."
      ]
    ],
    "durable": [
      "/ˈdʊrəbəl/",
      "adj.",
      "متين؛ يدوم طويلاً",
      "able to last a long time without breaking or wearing out",
      [
        "These ",
        " boots lasted me five winters."
      ]
    ],
    "transaction": [
      "/trænˈzækʃən/",
      "n.",
      "معاملة (عملية مالية)",
      "one act of paying, buying, selling or moving money",
      [
        "She checked her phone to see the last ",
        " on her bank account."
      ]
    ],
    "terminal": [
      "/ˈtɝmənəl/",
      "n.",
      "جهاز الدفع (جهاز نقاط البيع)",
      "a small machine in a shop that takes card payments",
      [
        "The cashier said the card ",
        " was not working, so I paid in cash."
      ]
    ],
    "instant": [
      "/ˈɪnstənt/",
      "adj.",
      "فوري",
      "happening at once, with no waiting",
      [
        "The bank sends an ",
        " message to my phone after every payment."
      ]
    ],
    "average": [
      "/ˈævərɪdʒ/",
      "n.",
      "متوسط؛ معدّل",
      "the usual or middle amount, found by adding numbers and dividing by how many there are",
      [
        "On ",
        ", my family spends ten dinars a day on food."
      ]
    ],
    "debit": [
      "/ˈdɛbɪt/",
      "adj.",
      "مدين (بطاقة السحب المباشر من الحساب)",
      "taking money straight from your own bank account",
      [
        "He paid for the shoes with his ",
        " card, not his credit card."
      ]
    ],
    "dough": [
      "/doʊ/",
      "n.",
      "عجين؛ عجينة",
      "a thick, soft mixture of flour and water used to make bread or cakes",
      [
        "She pressed the ",
        " flat with her hands before baking it."
      ]
    ],
    "fry": [
      "/fraɪ/",
      "v.",
      "يقلي",
      "to cook food in hot oil or fat",
      [
        "My uncle likes to ",
        " fish and potatoes on Friday evenings."
      ]
    ],
    "crispy": [
      "/ˈkrɪspi/",
      "adj.",
      "مقرمش",
      "hard and dry in a pleasant way, making a light sound when you bite it",
      [
        "The bread was soft inside with a ",
        " crust on top."
      ]
    ],
    "sprinkle": [
      "/ˈsprɪŋkəl/",
      "v.",
      "يرشّ",
      "to drop small amounts of something, like sugar or salt, over a surface",
      [
        "Please ",
        " a little salt on the salad before you serve it."
      ]
    ],
    "stall": [
      "/stɔl/",
      "n.",
      "كشك / بسطة",
      "a small shop or table, often outdoors, where things are sold",
      [
        "We bought fresh dates from a ",
        " at the weekend market."
      ]
    ],
    "batter": [
      "/ˈbætər/",
      "n.",
      "خليط سائل (من الطحين والبيض والحليب)",
      "a liquid mixture of flour, eggs and milk used for cooking",
      [
        "He dipped the vegetables in ",
        " and cooked them until they were golden."
      ]
    ],
    "soak": [
      "/soʊk/",
      "v.",
      "يَنقَع",
      "to leave something in a liquid so that it becomes completely wet",
      [
        "Before cooking, she likes to ",
        " the rice in cold water for half an hour."
      ]
    ],
    "solvent": [
      "/ˈsɑːlvənt/",
      "n.",
      "مُذيب",
      "a liquid that can dissolve another substance",
      [
        "The painter cleaned his brushes with a special ",
        " to remove the oil paint."
      ]
    ],
    "dissolve": [
      "/dɪˈzɑːlv/",
      "v.",
      "يُذيب؛ يَذوب",
      "to mix completely into a liquid and become part of it",
      [
        "Stir the tea until the sugar starts to ",
        " completely."
      ]
    ],
    "charcoal": [
      "/ˈtʃɑːrkoʊl/",
      "n.",
      "الفحم النباتي",
      "a black material made by burning wood slowly, used as fuel or in filters",
      [
        "My uncle grills the meat over ",
        " because he loves the smoky taste."
      ]
    ],
    "shipment": [
      "/ˈʃɪpmənt/",
      "n.",
      "شُحنة",
      "a quantity of goods sent together from one place to another",
      [
        "The shop is waiting for a new ",
        " of phones to arrive next week."
      ]
    ],
    "absorb": [
      "/əbˈzɔːrb/",
      "v.",
      "يَمتَص",
      "to take in a liquid, gas or other substance",
      [
        "A thick towel can ",
        " a lot of water very quickly."
      ]
    ],
    "yacht": [
      "/jɑːt/",
      "n.",
      "يخت",
      "a boat with sails or an engine, used for racing or for fun",
      [
        "We watched a white ",
        " sail slowly past the beach."
      ]
    ],
    "harbour": [
      "/ˈhɑːrbər/",
      "n.",
      "ميناء؛ مرفأ",
      "a safe area of water near land where boats and ships stay",
      [
        "The fishing boats came back to the ",
        " before the storm."
      ]
    ],
    "crew": [
      "/kruː/",
      "n.",
      "طاقم",
      "the group of people who work together on a boat, ship or plane",
      [
        "The ",
        " cleaned the deck after the long trip."
      ]
    ],
    "strait": [
      "/streɪt/",
      "n.",
      "مضيق",
      "a narrow area of sea between two pieces of land",
      [
        "The ferry crosses the ",
        " in about two hours."
      ]
    ],
    "fleet": [
      "/fliːt/",
      "n.",
      "أسطول",
      "a group of boats, ships or cars that move or work together",
      [
        "The whole ",
        " of small boats left the port at sunrise."
      ]
    ],
    "encrypt": [
      "/ɪnˈkrɪpt/",
      "v.",
      "يُشفِّر",
      "to change information into a secret code so that other people cannot read it",
      [
        "The bank will ",
        " your password before it is stored."
      ]
    ],
    "layout": [
      "/ˈleɪˌaʊt/",
      "n.",
      "التنسيق؛ تخطيط الصفحة",
      "the way text, pictures and other parts are arranged on a page",
      [
        "I like the clean ",
        " of this magazine."
      ]
    ],
    "dictation": [
      "/dɪkˈteɪʃən/",
      "n.",
      "الإملاء الصوتي",
      "speaking words aloud so that a person or machine can write them down",
      [
        "My phone's ",
        " feature writes my messages while I drive."
      ]
    ],
    "alternative": [
      "/ɔlˈtɝnətɪv/",
      "n.",
      "بديل",
      "another thing that you can choose instead of something else",
      [
        "Walking is a healthy ",
        " to taking the car."
      ]
    ],
    "accurate": [
      "/ˈækjərət/",
      "adj.",
      "دقيق",
      "correct and without mistakes",
      [
        "The new clock is more ",
        " than my old watch."
      ]
    ],
    "formal": [
      "/ˈfɔrməl/",
      "adj.",
      "رسمي",
      "serious and polite, used in official or important situations",
      [
        "Please write a ",
        " email to the manager."
      ]
    ],
    "wallpaper": [
      "/ˈwɔːlˌpeɪpər/",
      "n.",
      "ورق الجدران",
      "thick paper with colours or patterns that people stick on the walls of a room",
      [
        "We chose blue ",
        " with small flowers for the bedroom."
      ]
    ],
    "soot": [
      "/sʊt/",
      "n.",
      "السُّخام",
      "black powder that smoke leaves behind when coal or wood burns",
      [
        "The old fireplace was covered in black ",
        ", so we cleaned it carefully."
      ]
    ],
    "cleaner": [
      "/ˈkliːnər/",
      "n.",
      "مادة تنظيف",
      "a product that you use to remove dirt from something",
      [
        "She sprayed some glass ",
        " on the window and wiped it."
      ]
    ],
    "putty": [
      "/ˈpʌti/",
      "n.",
      "معجون",
      "a soft material that you can press and shape with your fingers",
      [
        "My little brother pressed the ",
        " into the shape of a small car."
      ]
    ],
    "shape": [
      "/ʃeɪp/",
      "n.",
      "شكل",
      "the form of something, for example round, square or long",
      [
        "The cake was in the ",
        " of a big red heart."
      ]
    ],
    "licence": [
      "/ˈlaɪsəns/",
      "n.",
      "ترخيص",
      "an official document or permission that allows you to do something",
      [
        "The new café could not open until it received a ",
        " from the city."
      ]
    ],
    "branch": [
      "/brɑːntʃ/",
      "n.",
      "فرع",
      "one office or shop that is part of a larger company or bank",
      [
        "My bank opened a new ",
        " near the shopping mall last month."
      ]
    ],
    "multinational": [
      "/ˌmʌltiˈnæʃənl/",
      "adj.",
      "متعدد الجنسيات",
      "working in or involving many different countries",
      [
        "She works for a ",
        " company with offices in twelve countries."
      ]
    ],
    "expand": [
      "/ɪkˈspænd/",
      "v.",
      "يوسّع",
      "to become bigger or to make something bigger",
      [
        "The small bakery plans to ",
        " and open two more shops next year."
      ]
    ],
    "thorough": [
      "/ˈθʌrə/",
      "adj.",
      "شامل؛ دقيق",
      "done completely and carefully, without missing any part",
      [
        "After the trip, the mechanic gave the car a ",
        " check before we drove it again."
      ]
    ],
    "scrub": [
      "/skrʌb/",
      "v.",
      "يفرك؛ ينظّف بالفرك",
      "to clean something by rubbing it hard, often with a brush",
      [
        "My brother had to ",
        " the pan for ten minutes to remove the burnt rice."
      ]
    ],
    "clutter": [
      "/ˈklʌtər/",
      "n.",
      "فوضى؛ أشياء متراكمة",
      "a lot of things lying around in an untidy way",
      [
        "She removed the ",
        " from her desk so she could finally find her pens."
      ]
    ],
    "buckwheat": [
      "/ˈbʌkwiːt/",
      "n.",
      "الحنطة السوداء",
      "a plant whose small seeds are made into flour for noodles, pancakes and bread",
      [
        "These dark pancakes are made with ",
        " flour instead of white flour."
      ]
    ],
    "longevity": [
      "/lɒnˈdʒevəti/",
      "n.",
      "طول العمر",
      "living for a long time",
      [
        "Doctors say that daily walking may help with good health and ",
        "."
      ]
    ],
    "misfortune": [
      "/mɪsˈfɔːtʃuːn/",
      "n.",
      "سوء الحظ؛ مصيبة",
      "bad luck, or an unlucky event",
      [
        "Losing his wallet on the first day of the holiday was a real ",
        "."
      ]
    ],
    "weather": [
      "/ˈweðər/",
      "n.",
      "الطقس",
      "the conditions in the air outside, like sun, rain, wind or heat",
      [
        "The ",
        " is sunny and warm today, so let's go to the beach."
      ]
    ],
    "dry": [
      "/draɪ/",
      "adj.",
      "جافّ",
      "with no water or very little water",
      [
        "After three months with no rain, the garden was very ",
        "."
      ]
    ],
    "soil": [
      "/sɔɪl/",
      "n.",
      "التربة",
      "the top layer of the ground where plants grow",
      [
        "My grandfather puts good ",
        " in the pots before he plants the seeds."
      ]
    ],
    "trader": [
      "/ˈtreɪdər/",
      "n.",
      "تاجر؛ متداول",
      "a person who buys and sells things, like goods or shares, to make money",
      [
        "The ",
        " bought a lot of tea when the price was low."
      ]
    ],
    "jump": [
      "/dʒʌmp/",
      "v.",
      "يقفز؛ يرتفع فجأة",
      "to go up suddenly and by a large amount; to push yourself up into the air with your legs",
      [
        "Prices at the market often ",
        " before the holidays."
      ]
    ],
    "grandmaster": [
      "/ˈɡrænˌmæstər/",
      "n.",
      "أستاذ دولي كبير (لقب في الشطرنج)",
      "the highest title a chess player can earn",
      [
        "She became a ",
        " at the age of only seventeen."
      ]
    ],
    "tournament": [
      "/ˈtʊənəmənt/",
      "n.",
      "بطولة",
      "a competition with many players or teams and several games or rounds",
      [
        "Our school is holding a football ",
        " next month."
      ]
    ],
    "unbeaten": [
      "/ʌnˈbiːtn/",
      "adj.",
      "لم يُهزم",
      "not having lost any game or match",
      [
        "The team stayed ",
        " for the whole season."
      ]
    ],
    "outright": [
      "/ˈaʊtraɪt/",
      "adv.",
      "منفردًا؛ بشكل قاطع",
      "completely and clearly, without sharing with anyone else",
      [
        "Nobody else had as many votes, so she won the prize ",
        "."
      ]
    ],
    "opponent": [
      "/əˈpəʊnənt/",
      "n.",
      "خصم",
      "a person you play or compete against",
      [
        "He shook hands with his ",
        " before the match began."
      ]
    ],
    "prize": [
      "/praɪz/",
      "n.",
      "جائزة",
      "money or a thing given to someone who wins a competition",
      [
        "The first ",
        " in the drawing contest was a new tablet."
      ]
    ],
    "recommend": [
      "/ˌrekəˈmend/",
      "v.",
      "يوصي / يقترح",
      "to suggest that someone might like or should try something",
      [
        "My friend loves this café, so she wanted to ",
        " it to everyone at work."
      ]
    ],
    "candidate": [
      "/ˈkændɪdət/",
      "n.",
      "مرشَّح / خيار محتمل",
      "a person or thing that might be chosen from a group",
      [
        "Out of fifty phones in the shop, only one ",
        " had everything I wanted."
      ]
    ],
    "enormous": [
      "/ɪˈnɔːməs/",
      "adj.",
      "هائل / ضخم جدًا",
      "extremely large in size or amount",
      [
        "The new library has an ",
        " collection of books in many languages."
      ]
    ],
    "narrow": [
      "/ˈnærəʊ/",
      "v.",
      "يُضيِّق / يحصر",
      "to make a list or choice smaller by removing some options",
      [
        "We looked at ten flats and then tried to ",
        " our choice down to two."
      ]
    ],
    "precise": [
      "/prɪˈsaɪs/",
      "adj.",
      "دقيق",
      "very exact and correct in every detail",
      [
        "The recipe gives a ",
        " amount of sugar, so measure it carefully."
      ]
    ],
    "adhesive": [
      "/ədˈhiːsɪv/",
      "n.",
      "مادة لاصقة",
      "a substance such as glue that makes things stick together",
      [
        "You need a strong ",
        " to fix the broken handle."
      ]
    ],
    "colleague": [
      "/ˈkɑːliːɡ/",
      "n.",
      "زميل في العمل",
      "a person you work with",
      [
        "My ",
        " helped me finish the report on time."
      ]
    ],
    "scrap": [
      "/skræp/",
      "adj.",
      "مُتبقٍّ؛ مُهمَل (مثل ورق المسودّة)",
      "left over and not needed for its first use",
      [
        "She wrote the phone number on a piece of ",
        " paper."
      ]
    ],
    "bookmark": [
      "/ˈbʊkmɑːrk/",
      "n.",
      "فاصل الكتاب",
      "a thin piece of paper or card that you put in a book to mark your page",
      [
        "He put a ",
        " in his novel before going to sleep."
      ]
    ],
    "sample": [
      "/ˈsæmpəl/",
      "n.",
      "عيّنة",
      "a small amount of a product that people can try, often for free",
      [
        "The shop gave us a free ",
        " of the new juice."
      ]
    ],
    "explicit": [
      "/ɪkˈsplɪsɪt/",
      "adj.",
      "صريح؛ واضح",
      "stated clearly and directly, with nothing left unclear",
      [
        "The teacher gave ",
        " instructions about how long the essay should be."
      ]
    ],
    "credential": [
      "/krəˈdenʃəl/",
      "n.",
      "بيانات الدخول (اسم المستخدم وكلمة المرور)؛ مؤهّل",
      "information such as a username and password that proves who you are when you log in",
      [
        "Each employee receives a login ",
        " that only they should know."
      ]
    ],
    "framework": [
      "/ˈfreɪmwɜːrk/",
      "n.",
      "إطار (تنظيمي)",
      "a set of rules and ideas that controls how something is done",
      [
        "The new ",
        " explains what companies can and cannot do with customer data."
      ]
    ],
    "permission": [
      "/pərˈmɪʃən/",
      "n.",
      "إذن؛ تصريح",
      "the act of allowing someone to do something",
      [
        "You need your parents' ",
        " to join the school trip."
      ]
    ],
    "coal": [
      "/koʊl/",
      "n.",
      "فحم حجري",
      "a hard black material from the ground that people burn for heat",
      [
        "In winter, they put more ",
        " on the fire."
      ]
    ],
    "pastry": [
      "/ˈpeɪstri/",
      "n.",
      "عجينة الفطائر المخبوزة",
      "a mix of flour, fat and water that is baked to cover pies and cakes",
      [
        "The apple pie had a golden ",
        " on top."
      ]
    ],
    "warmth": [
      "/wɔːrmθ/",
      "n.",
      "دفء",
      "the feeling of being warm",
      [
        "We sat near the heater for ",
        " on the cold night."
      ]
    ],
    "wealth": [
      "/welθ/",
      "n.",
      "ثروة؛ غنى",
      "a large amount of money or valuable things",
      [
        "He worked hard all his life to build his ",
        "."
      ]
    ],
    "plunger": [
      "/ˈplʌndʒər/",
      "n.",
      "مكبس",
      "a part that you push down inside a container, often with a handle",
      [
        "Push the ",
        " down slowly so the grounds stay at the bottom."
      ]
    ],
    "inventor": [
      "/ɪnˈventər/",
      "n.",
      "مخترع",
      "a person who creates or designs something new for the first time",
      [
        "The young ",
        " showed her new machine at the science fair."
      ]
    ],
    "coarse": [
      "/kɔːrs/",
      "adj.",
      "خشن؛ غير ناعم",
      "made of large pieces; not fine or smooth",
      [
        "The beach was covered in ",
        " sand and small stones."
      ]
    ],
    "steep": [
      "/stiːp/",
      "v.",
      "ينقع",
      "to leave something in hot water so its flavour goes into the water",
      [
        "Let the tea leaves ",
        " for three minutes before you drink it."
      ]
    ],
    "mesh": [
      "/meʃ/",
      "n.",
      "شبكة (من سلك أو نسيج)",
      "a material made of threads or wires with small holes between them",
      [
        "The window has a metal ",
        " to keep insects out."
      ]
    ],
    "spacewalk": [
      "/ˈspeɪswɔːk/",
      "n.",
      "سير في الفضاء",
      "a period when an astronaut leaves a spacecraft and works outside it in space",
      [
        "During the ",
        ", the astronaut fixed a camera on the outside of the station."
      ]
    ],
    "circulate": [
      "/ˈsɜːrkjəleɪt/",
      "v.",
      "يُدَوِّر؛ يجعله يدور (في دائرة)",
      "to move or make something move around a closed system or area",
      [
        "A small fan helps to ",
        " the cool air around the room."
      ]
    ],
    "backup": [
      "/ˈbækʌp/",
      "n.",
      "نظام احتياطي؛ بديل",
      "something extra that you can use if the main thing stops working",
      [
        "Always keep a ",
        " of your photos in case your phone breaks."
      ]
    ],
    "stubborn": [
      "/ˈstʌbərn/",
      "adj.",
      "عنيد؛ يصعب التخلص منه",
      "difficult to move, change or remove",
      [
        "I needed hot water and soap to clean the ",
        " stain on my shirt."
      ]
    ],
    "spare": [
      "/sper/",
      "adj.",
      "احتياطي؛ إضافي",
      "kept as an extra one, so you can use it if another breaks or is lost",
      [
        "My father always carries a ",
        " tyre in the back of the car."
      ]
    ],
    "restore": [
      "/rɪˈstɔːr/",
      "v.",
      "يُعيد (إلى حالته السابقة)",
      "to bring something back to the way it was before",
      [
        "Workers came quickly to ",
        " the electricity after the storm."
      ]
    ],
    "schedule": [
      "/ˈskedʒuːl/",
      "n.",
      "جدول مواعيد",
      "a plan or list of the things you will do and when you will do them",
      [
        "I added the meeting to my ",
        " for Monday."
      ]
    ],
    "swipe": [
      "/swaɪp/",
      "v.",
      "يمرّر (إصبعه على الشاشة)",
      "to move your finger quickly across a phone or tablet screen",
      [
        "To see the next photo, ",
        " left on the screen."
      ]
    ],
    "transfer": [
      "/trænsˈfɜːr/",
      "v.",
      "يحوّل (مالاً)",
      "to move something, such as money, from one place or person to another",
      [
        "My father will ",
        " some money to my bank account."
      ]
    ],
    "confirm": [
      "/kənˈfɜːrm/",
      "v.",
      "يؤكّد",
      "to say or show that something is correct or that you agree to it",
      [
        "Please call the hotel to ",
        " your room."
      ]
    ]
  },
  "forms": {
    "generations": "generation",
    "flags": "flag",
    "falcons": "falcon",
    "weaving": "weave",
    "ports": "port",
    "tilted": "tilt",
    "leans": "lean",
    "monuments": "monument",
    "satellites": "satellite",
    "instruments": "instrument",
    "forecasters": "forecaster",
    "recognizes": "recognize",
    "patterns": "pattern",
    "mistakes": "mistake",
    "tools": "tool",
    "predicts": "predict",
    "predicting": "predict",
    "trained": "train",
    "training": "train",
    "tokens": "token",
    "consequences": "consequence",
    "repositories": "repository",
    "deployed": "deploy",
    "deploys": "deploy",
    "connectors": "connector",
    "iterating": "iterate",
    "safeguards": "safeguard",
    "passions": "passion",
    "ventures": "venture",
    "dissented": "dissent",
    "mortgages": "mortgage",
    "pomegranates": "pomegranate",
    "seeds": "seed",
    "nuts": "nut",
    "poems": "poem",
    "candles": "candle",
    "forecasts": "forecast",
    "warehouses": "warehouse",
    "harvests": "harvest",
    "wounds": "wound",
    "wounded": "wound",
    "raids": "raid",
    "raiding": "raid",
    "colonies": "colony",
    "survived": "survive",
    "instructions": "instruction",
    "repays": "repay",
    "repaid": "repay",
    "repayments": "repay",
    "reviews": "review",
    "reviewed": "review",
    "margins": "margin",
    "counterparties": "counterparty",
    "maturities": "maturity",
    "surpluses": "surplus",
    "regimes": "regime",
    "fluctuates": "fluctuate",
    "fluctuating": "fluctuate",
    "reserves": "reserve",
    "bids": "bid",
    "quotes": "quote",
    "quoted": "quote",
    "pips": "pip",
    "derived": "derive",
    "differentials": "differential",
    "hedging": "hedge",
    "yields": "yield",
    "agents": "agent",
    "commodities": "commodity",
    "brokers": "broker",
    "certificates": "certificate",
    "leases": "lease",
    "mismatches": "mismatch",
    "buckets": "bucket",
    "limits": "limit",
    "frequencies": "frequency",
    "pigments": "pigment",
    "coined": "coin",
    "retired": "retire",
    "shareholders": "shareholder",
    "dumplings": "dumpling",
    "launched": "launch",
    "rockets": "rocket",
    "failed": "fail",
    "carved": "carve",
    "carving": "carve",
    "vendors": "vendor",
    "spectators": "spectator",
    "wilting": "wilt",
    "judges": "judge",
    "contrails": "contrail",
    "predicted": "predict",
    "truncated": "truncate",
    "summarized": "summarize",
    "invented": "invent",
    "ornaments": "ornament",
    "thresholds": "threshold",
    "publishers": "publisher",
    "gifts": "gift",
    "transmitting": "transmit",
    "features": "feature",
    "penalties": "penalty",
    "trophies": "trophy",
    "substitutes": "substitute",
    "assists": "assist",
    "seamstresses": "seamstress",
    "nephews": "nephew",
    "shoppers": "shopper",
    "categories": "category",
    "overheard": "overhear",
    "outlets": "outlet",
    "sequenced": "sequence",
    "assembled": "assemble",
    "reviewers": "reviewer",
    "inventing": "invent",
    "rehearsals": "rehearsal",
    "nutrients": "nutrient",
    "ingredients": "ingredient",
    "purified": "purify",
    "bacterium": "bacteria",
    "prototypes": "prototype",
    "clogged": "clog",
    "rejected": "reject",
    "grapes": "grape",
    "chimes": "chime",
    "cheers": "cheer",
    "capsules": "capsule",
    "pupils": "pupil",
    "predators": "predator",
    "guesses": "guess",
    "removes": "remove",
    "erases": "erase",
    "punctures": "puncture",
    "inspectors": "inspector",
    "transactions": "transaction",
    "terminals": "terminal",
    "fried": "fry",
    "stalls": "stall",
    "soaked": "soak",
    "dissolved": "dissolve",
    "absorbs": "absorb",
    "yachts": "yacht",
    "encrypted": "encrypt",
    "jumped": "jump",
    "traders": "trader",
    "narrows": "narrow",
    "signals": "signal",
    "candidates": "candidate",
    "colleagues": "colleague",
    "samples": "sample",
    "credentials": "credential",
    "inventors": "inventor",
    "spacewalks": "spacewalk",
    "circulates": "circulate",
    "restored": "restore"
  },
  "lessons": [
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
    },
    {
      "c": 4,
      "l": 0,
      "d": "2026-12-18",
      "a": [
        "sun",
        "globe"
      ],
      "t": "The Shortest Day of the Year Is Almost Here",
      "src": "Based on information from EarthSky, Royal Museums Greenwich and In-The-Sky.org.",
      "p": [
        "On Monday, 21 December 2026, people in the north of the world will have the shortest day of the year. This day is called the winter solstice.",
        "Why does this happen? The Earth is tilted. It does not stand straight as it moves around the Sun.",
        "In December, the north part of the Earth leans away from the Sun. So the Sun stays low in the sky, and there are only a few hours of daylight.",
        "In Kuwait, the Sun rises later and sets earlier in December than in summer. The nights are long and cool, and many people enjoy sitting outside in the evening.",
        "In the south of the world, it is the opposite. In Australia and South Africa, 21 December is the longest day of the year, and it is summer there.",
        "After the solstice, the days slowly get longer again. Every day, there are a few more minutes of sunlight.",
        "Long ago, people in many cultures watched the Sun carefully. Some old stone monuments, like Stonehenge in England, line up with the Sun at the winter solstice.",
        "The solstice is also a good time to look at the night sky. Long, dark nights are perfect for watching the stars and the Moon."
      ],
      "v": [
        "solstice",
        "tilt",
        "daylight",
        "lean",
        "monument"
      ],
      "q": [
        "What is the weather like in your country in December?",
        "Do you prefer long days or long nights? Why?",
        "What time does the Sun set where you live now?",
        "Have you ever watched a sunrise or a sunset on purpose?",
        "What do you like to do on long winter evenings?"
      ],
      "f": [
        "Why do you think people long ago watched the Sun so carefully?",
        "How do short days change people's moods and habits?",
        "Would you like to visit a country where it is summer in December?",
        "Have you ever seen a famous old monument? Which one?",
        "How can long winter nights help us learn about the sky?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-18",
      "a": [
        "satellite",
        "globe"
      ],
      "t": "A New Weather Satellite Joins Europe's Eyes in the Sky",
      "src": "Based on an Airbus press release (15 December 2026), Astronomy magazine's weekly launch schedule and information from the European Space Agency.",
      "p": [
        "Europe's newest weather satellite, MetOp-SG B1, was scheduled to lift off on 17 December 2026 on an Ariane 6 rocket from Europe's spaceport in Kourou, French Guiana.",
        "The satellite was built by Airbus and developed under the lead of the European Space Agency for EUMETSAT, the European organization that runs weather satellites. It weighs about four tonnes.",
        "MetOp-SG B1 is the second satellite in a new series called MetOp Second Generation. The first one, MetOp-SG A1, went into orbit in August 2025.",
        "The two satellites are designed to work as a pair. They fly in a polar orbit about 800 kilometers above the Earth, passing near the North and South Poles, so together they can observe the whole planet.",
        "Each type carries different instruments. The B satellites use microwave instruments, which can see through clouds. One measures the speed and direction of winds over the oceans, another measures rain and sea ice, and a third studies the ice inside clouds.",
        "This information goes into the computer models that forecasters use to predict the weather. Better data can mean earlier warnings about storms, heavy rain and other extreme weather.",
        "The full program includes six satellites, launched in pairs over the coming years, and is planned to provide data until 2049. Each satellite is expected to work for at least seven and a half years.",
        "More than 110 companies from 16 European countries and Canada helped to build the satellites, showing how many different skills are needed for a single space project."
      ],
      "v": [
        "satellite",
        "orbit",
        "instrument",
        "forecaster",
        "extreme"
      ],
      "q": [
        "How do you usually check the weather forecast?",
        "Why do you think satellites need to see through clouds?",
        "How can weather information help people in your country?",
        "Would you like to watch a rocket launch? Why or why not?",
        "Which kind of extreme weather worries you the most?"
      ],
      "f": [
        "Why is it useful for many companies to work together on one big project?",
        "How accurate are weather forecasts where you live?",
        "What other jobs do satellites do for us every day?",
        "Is it worth spending a lot of money on space projects?",
        "How might better forecasts help farmers and fishermen?"
      ]
    },
    {
      "c": 5,
      "l": 0,
      "d": "2026-12-18",
      "a": [
        "robot",
        "chip"
      ],
      "t": "What Is Artificial Intelligence?",
      "src": "An original learning text based on widely known facts about the history of artificial intelligence.",
      "p": [
        "Artificial intelligence, or AI, is technology that helps computers do things that usually need human thinking. For example, AI can understand speech, recognize faces in photos and translate languages.",
        "You probably use AI every day. When your phone suggests the next word in a message, or a map app finds the fastest road, AI is helping you.",
        "AI learns from examples. To teach a computer to recognize cats, people show it thousands of photos of cats. Slowly, the computer learns the patterns.",
        "The name artificial intelligence is not new. Scientists first used it in the 1950s, at a meeting in the United States.",
        "In 1997, a computer called Deep Blue beat the world chess champion, Garry Kasparov. Many people were surprised that a machine could win.",
        "Today, there are AI chatbots that can answer questions, write stories and help students practice English.",
        "But AI is not perfect. It can make mistakes, and sometimes it gives a wrong answer that sounds right. That is why people should always check important information.",
        "AI is a powerful tool. If we use it carefully, it can save us time and help us learn new things."
      ],
      "v": [
        "technology",
        "recognize",
        "pattern",
        "mistake",
        "tool"
      ],
      "q": [
        "Which apps on your phone use AI?",
        "Have you ever talked to an AI chatbot? What did you ask?",
        "How does AI help you in your daily life?",
        "Can AI help you learn English? How?",
        "Have you ever seen AI make a mistake?"
      ],
      "f": [
        "Do you think AI will change the way people work?",
        "What jobs do you think AI cannot do?",
        "Should students use AI for their homework? Why or why not?",
        "How can we check if an AI answer is correct?",
        "What would you like AI to help you with in the future?"
      ]
    },
    {
      "c": 5,
      "l": 1,
      "d": "2026-12-18",
      "a": [
        "bubbles",
        "chip"
      ],
      "t": "How Do AI Chatbots Write Their Answers?",
      "src": "An original learning text based on general, publicly available explanations of how large language models work.",
      "p": [
        "Since late 2022, when ChatGPT was released to the public, AI chatbots have become part of everyday life for millions of people. They can write emails, explain homework and hold surprisingly natural conversations.",
        "Most of these chatbots are built on large language models. A language model is a computer program trained to predict which word is likely to come next in a piece of text.",
        "During training, the model reads an enormous amount of text from books, websites and other sources. It does not simply memorize everything; instead, it learns patterns in how words, sentences and ideas usually fit together.",
        "When you type a question, the model breaks your words into small pieces called tokens. It then builds its answer one token at a time, each time choosing a likely next piece based on everything written so far.",
        "After this first stage, developers usually train the model further using feedback from people, who compare and rate its answers. This helps the chatbot become more helpful, polite and safe.",
        "Because the model is predicting likely words rather than looking up facts in a database, it can sometimes produce answers that sound convincing but are wrong. Experts call these mistakes hallucinations.",
        "Some chatbots can now search the web or read documents that users share, which helps them give more up-to-date and accurate answers.",
        "Understanding how chatbots work helps us use them wisely: they are excellent assistants for drafting and explaining ideas, but important facts should still be checked."
      ],
      "v": [
        "predict",
        "train",
        "token",
        "feedback",
        "convincing"
      ],
      "q": [
        "How often do you use an AI chatbot?",
        "What do you usually ask a chatbot to help you with?",
        "Why do you think chatbots sometimes give wrong answers?",
        "Have you ever checked an answer a chatbot gave you? How?",
        "Does talking to a chatbot feel natural to you?"
      ],
      "f": [
        "Should schools teach students how to use AI chatbots?",
        "Is it acceptable to use a chatbot to write an email for you?",
        "How might chatbots change the way people learn languages?",
        "What kind of feedback would you give a chatbot to improve it?",
        "Will people trust chatbots more or less in the future?"
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-18",
      "a": [
        "robot",
        "scales"
      ],
      "t": "Can We Trust AI? Errors, Bias and the Human in the Loop",
      "src": "An original learning text based on general, publicly known research on AI reliability and fairness.",
      "p": [
        "As artificial intelligence moves from research labs into hospitals, banks and classrooms, a practical question has become urgent: how much should we trust what these systems tell us?",
        "One challenge is that modern AI models are trained on vast collections of data, and they inevitably absorb the patterns in that data, including its gaps and imbalances. If a system learns mostly from one kind of example, it may perform worse for people or situations that were underrepresented. This problem is usually called bias.",
        "A well-known illustration comes from research on facial recognition, which found that some early commercial systems were noticeably less accurate for certain groups of people than for others. Findings like these pushed developers to test their systems more carefully across different populations.",
        "A second challenge is transparency. Large neural networks contain billions of adjustable values, which makes it difficult, even for their designers, to explain exactly why a particular answer was produced.",
        "Language models add a third difficulty: they can generate fluent, confident text that is simply incorrect. In high-stakes areas such as medicine or finance, an unchecked error can have serious consequences.",
        "For these reasons, many organizations adopt a 'human in the loop' approach, in which AI drafts, sorts or recommends, but a qualified person reviews the output before an important decision is made.",
        "Researchers are also developing techniques to make AI more reliable, such as testing systems against deliberately difficult cases, measuring how often they are wrong, and training models to admit uncertainty instead of guessing.",
        "Ultimately, trust in AI is not a simple yes-or-no question. Like trust in a new colleague, it should be earned gradually, matched to the task, and constantly checked against the evidence."
      ],
      "v": [
        "bias",
        "inevitably",
        "transparency",
        "consequence",
        "reliable"
      ],
      "q": [
        "In which areas of life would you be comfortable letting AI make suggestions?",
        "Why might an AI system work better for some people than for others?",
        "Why is it difficult to explain how a large AI model reaches an answer?",
        "Have you ever trusted an answer that later turned out to be wrong?",
        "What does 'human in the loop' mean in your own words?"
      ],
      "f": [
        "Should important decisions ever be made by AI alone?",
        "How can ordinary users protect themselves from AI errors?",
        "Is it more important for AI to be accurate or to be explainable?",
        "How would you decide whether an AI tool is reliable enough for your work?",
        "Will people become too dependent on AI in the next ten years?"
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-18",
      "a": [
        "robot",
        "tablet"
      ],
      "t": "From Ideas to Apps: How I Build with AI",
      "src": "Written by Sulaiman about his own projects; facts from the projects' public pages and GitHub repositories.",
      "p": [
        "My name is Sulaiman. I am not a professional programmer, but I have always had a passion for technology. When AI tools became able to write real, working code, I saw a chance to turn ideas I had carried for years into apps that people can actually use.",
        "My first big project was Mashro3i (mashro3i.app), an app for following the costs of building a house. It keeps a table of costs by category, a budget with obligations to contractors and suppliers, what has been paid and what is still due, and reports with 3D charts that can be exported to PDF or Excel. AI can even read an invoice from a simple photo. I built it with Lovable, which also gave me its domain.",
        "AIMIN (aimin.app) is a library of decisions, academic studies and legal research. You can upload PDF or Word files, and the app pulls out the text and the decisions inside them automatically. It has a smart search that understands meaning, not just keywords, plus an articles section, a forum and email alerts. It was also built with Lovable, and its domain came from Lovable too.",
        "I also enjoy building games. Tycoon (kuwait-tycoon.vercel.app) is a board game like Monopoly, set on a map of Kuwait. Players choose a Kuwaiti character such as the falconer, the pearl diver or the coffee maker, and an electronic draw replaces the dice. They buy areas, build from houses up to malls, and can play online with friends using an invite code. Claude wrote it. Al-Muhafiz (almohafez.vercel.app) is a 3D city-builder like SimCity: you lay roads, plan homes and shops, supply power and desalinated water, and face sandstorms and blackouts. Its first version was made with Grok's app builder. Finally, englii (englii.vercel.app), the site you are reading now, helps people learn English every day.",
        "How do these projects go online? I describe the idea in plain words and attach a picture of a design I like. Then I ask for three different designs and pick one. The code goes into a GitHub repository, which saves every change, so nothing is ever lost. I link the repository to Vercel once, and after that every update is deployed automatically in about a minute, on a free vercel.app address. Each site can also be installed on a phone like an app.",
        "From experience, Claude is the best programmer: it writes the code, tests it, finds its own mistakes and publishes the result. For visual work I use other tools. Gemini, Grok and ChatGPT are stronger at images, icons, banners and video, and many icons on this site came from them. For sound I use ElevenLabs. I write a script, choose a voice from its library or use a copy of my own voice in my Kuwaiti dialect, and add vowel marks to difficult words so they are pronounced correctly. It can even turn a still photo into a talking video.",
        "The most powerful step was building a connector for Mashro3i and AIMIN. A connector lets Claude work inside the app directly. I copy its link from the app's settings page and add it to Claude as a custom connector. After that, I hardly open the apps. For Mashro3i, I send a photo of an invoice and say \"add it\", and Claude reads the amount, date and item, chooses the category and records it. I can also ask it to log a payment or tell me how much is left to pay.",
        "For AIMIN, I manage the whole site from a conversation, as if I had an editorial team. I ask Claude to assign agents: one writes an article, another adds a group of decisions, another improves the wording, and an independent reviewer checks the sources before anything is published. The app stores the data, and Claude becomes the place where I work.",
        "A few skills make all of this possible: scheduled tasks that run by themselves every morning, agents that share a big job, connectors to my services, and saved skills for repeated work such as video editing. My advice is simple: be specific, send examples, set clear rules, iterate, and always review the result. AI makes mistakes, but with a human checking its work, one person can build what used to need a whole team."
      ],
      "v": [
        "passion",
        "repository",
        "deploy",
        "connector",
        "iterate"
      ],
      "q": [
        "What is Sulaiman's passion, and how did AI help him follow it?",
        "What can people do with Mashro3i and AIMIN?",
        "How is Tycoon different from a normal Monopoly game?",
        "Why does Sulaiman use different AI tools for code, images and sound?",
        "How does a connector change the way Sulaiman uses his apps?"
      ],
      "f": [
        "Do you have an idea for an app? What would it do?",
        "Would you trust an AI to add invoices or articles for you? Why or why not?",
        "Why is it important to review the work that AI produces?",
        "Which AI tools have you used, and what were they good at?",
        "Do you think one person with AI can really replace a team? Explain."
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-18",
      "a": [
        "robot",
        "chart"
      ],
      "t": "Building a Team of AI Trading Agents",
      "src": "Written by Sulaiman about his own projects; facts from the projects' public pages and GitHub repositories.",
      "p": [
        "One of my most exciting experiments was building a small \"company\" of AI agents that trade cryptocurrencies on an exchange. My goal was not quick profit. I wanted to find out whether agents could follow a disciplined, well-documented process. I used only a very small amount of money, and this is a learning project, not investment advice.",
        "I began with a simple program that traded a single coin using moving averages and the RSI indicator. Before risking money, I tested it on past data with different settings and time frames. The results were losing ones, and that taught me my first lesson: test before you trade.",
        "Next, the program learned to scan the 30 most liquid coins, look for \"momentum breakouts\" and enter the strongest ones. I gave it strict limits: a small number of trades with small amounts, a maximum daily loss and a maximum holding time.",
        "Running it on my own computer took several careful steps. I installed Python on my Mac and learned to start the program with simple commands in Terminal. In my exchange account I created an API key with trading permission only, and I switched off withdrawals, so even if the key leaked, nobody could take the money out. The key lives in a private file on my computer; it is never uploaded to GitHub or sent in a chat. The program first runs in a practice mode with pretend orders and real prices. Because it stops when the computer sleeps, I start it with a command that keeps the Mac awake, keep the charger plugged in and the lid open, and added a script that restarts it automatically. I also moved the stop-loss order onto the exchange itself, an important safeguard that protects every trade even if my computer is switched off.",
        "Then I replaced the single program with a team of six agents: breakout, market, trend, volume, momentum and risk. A coin could be bought only after a clear breakout and votes from at least three of four agents, and the market agent had a veto whenever Bitcoin fell sharply. Later I added committees and an investment manager I named Abdulmohsen, who stated his view of the market with a confidence level and made the final call.",
        "The records were honest with me. Most trades ended at the stop-loss, and the average trade was a small loss. So instead of patching the system, I changed the policy completely. In the \"momentum rotation\" policy, the team meets every four hours. One agent ranks coins by their seven-day performance, a gatekeeper removes stablecoins and newly listed coins, and a market watcher blocks all buying while Bitcoin is below its 20-day average. A risk officer manages trailing stops and a safety switch that halts everything if the portfolio falls too far from its peak.",
        "In the current version, 17 agents watch a basket of 30 coins every minute, and each has a name and a speciality: trend readers, momentum meters, liquidity scouts, a market guard, a breakout hunter and analysts for indicators such as MACD, Bollinger Bands and ADX. Abdulmohsen's role has now passed to me as team leader with the final decision. Responsibilities are clearly separated: decision-holders can approve a purchase, advisers only give their opinion, and selling agents specialise in taking profit. A dashboard shows each agent's opinion, how often it agreed or refused, and the disagreements in each meeting.",
        "A scheduled task reads the logs every hour and sends me a short report: Is the program running? What did the team decide? Which trades and errors happened?",
        "What did I learn? Clear roles, written rules and automatic risk limits matter more than the smartest predictions. Changing a policy based on the records is better than holding on to it. Agents can be disciplined, but crypto markets are volatile and impossible to predict."
      ],
      "v": [
        "momentum",
        "veto",
        "safeguard",
        "discipline",
        "volatile"
      ],
      "q": [
        "Why did Sulaiman test his first program on past data before using real money?",
        "Why did he switch off withdrawals on his API key?",
        "What steps did he take to keep the program running on his Mac?",
        "What was the market agent's veto, and why was it useful?",
        "Why did he change the policy instead of patching the old system?"
      ],
      "f": [
        "Why do you think clear roles are important in a team, human or AI?",
        "Would you let AI agents manage your money? Why or why not?",
        "What safeguards do you use to protect your accounts online?",
        "Is discipline more important than intelligence when making decisions? Explain.",
        "Why are some markets so volatile?"
      ]
    },
    {
      "c": 0,
      "l": 1,
      "d": "2026-12-21",
      "a": [
        "tablet",
        "chip"
      ],
      "t": "Nintendo: From Playing Cards to Video Game Consoles",
      "src": "Based on Nintendo's official company history page and Wikipedia's History of Nintendo article.",
      "p": [
        "In 1889, a craftsman named Fusajiro Yamauchi opened a small shop in Kyoto, Japan. He made hanafuda, colourful playing cards painted with flowers and plants. Few people could have guessed that his little business would one day become Nintendo, one of the most famous names in video games.",
        "Yamauchi's cards were made by hand, and people in Kyoto liked to play with them. In 1902, the company became the first in Japan to make Western-style playing cards, the kind with hearts, spades, diamonds and clubs. For more than half a century, cards were the heart of the business.",
        "Later leaders tried many new ventures to help the company grow. In the 1960s, for example, Nintendo ran a taxi company and even sold instant rice. Most of these ideas did not last, but they showed that the company was willing to experiment.",
        "A turning point came thanks to a young engineer named Gunpei Yokoi. He built a toy arm that could stretch out and grab things, and in 1966 Nintendo sold it as the Ultra Hand. It was a hit, and Yokoi moved on to designing new products.",
        "In 1980, Yokoi created Game & Watch, a series of small handheld games with simple screens. Together, they sold more than 40 million units around the world. A year later, the designer Shigeru Miyamoto made the arcade game Donkey Kong, which introduced the character who later became Mario.",
        "In 1983, Nintendo launched the Family Computer in Japan. Two years later, the same machine began to appear in North America as the Nintendo Entertainment System. The game Super Mario Bros., released in 1985, sold about 40 million copies and helped make home video games popular again.",
        "The company kept surprising players. The Game Boy, released in 1989 with the puzzle game Tetris, let people play anywhere. The Wii, from 2006, invited whole families to play by moving their arms. The Switch, launched in 2017, could be used as a home console or carried around. In 2025, the Switch 2 followed.",
        "Nintendo's story shows that a company can reinvent itself many times without forgetting what it does best. From paper cards to digital worlds, its main product has always been the same: fun."
      ],
      "v": [
        "venture",
        "engineer",
        "handheld",
        "console",
        "reinvent"
      ],
      "q": [
        "What did Fusajiro Yamauchi make when he started his business in 1889?",
        "What kind of cards did the company begin making in 1902?",
        "Name two unusual ventures Nintendo tried in the 1960s.",
        "How did the engineer Gunpei Yokoi help change the company?",
        "Which character first appeared in the game Donkey Kong?"
      ],
      "f": [
        "Why do you think most of Nintendo's 1960s ventures did not last?",
        "Is it a good idea for a company to try products far away from its main business? Why or why not?",
        "Which Nintendo product or game do you know best, and what do you think of it?",
        "Do you prefer playing games on a handheld device or on a home console? Explain your choice.",
        "Can you think of another company that reinvented itself? How did it change?"
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "bank",
        "chart"
      ],
      "t": "Japan Lifts Interest Rates to a 31-Year High",
      "src": "Based on reporting by Al Jazeera and Stock Analysis, and the Bank of Japan's official statement.",
      "p": [
        "On Friday, 18 December 2026, the Bank of Japan raised its benchmark interest rate from 1.25 per cent to 1.5 per cent. The new rate takes effect today, 21 December. It is the highest level in Japan since 1995, more than thirty years ago, and the news was followed closely by banks and markets around the world.",
        "For decades Japan was an unusual case. After an asset bubble burst in the early 1990s, prices barely rose and sometimes even fell. To encourage people and firms to spend, the central bank kept rates extremely low, and for several years it even used a negative rate of minus 0.1 per cent, which in effect charged banks for parking spare money with it.",
        "That era ended in March 2024, when the bank made its first increase in 17 years. Since then it has moved in small, gradual steps. This year alone it raised rates in June, from 0.75 to 1 per cent, and again in September, to 1.25 per cent. December's move is the seventh increase since early 2024.",
        "Why act now? The main reason is inflation. Core consumer prices, which leave out fresh food, rose 2.6 per cent in November compared with a year earlier, up from 2.2 per cent in October. That is above the bank's 2 per cent target. Energy prices have climbed, a weak yen makes imported goods more expensive, and growing global demand linked to artificial intelligence is supporting the economy.",
        "The decision was not unanimous. Seven board members voted for the hike, but two dissented and wanted to keep the rate at 1.25 per cent. One wanted more time to study the delayed effects of past increases; the other pointed to greater uncertainty and wished to assess their cumulative effect first. Their caution is understandable: the economy shrank at an annual rate of 0.8 per cent in the July to September quarter.",
        "Even at 1.5 per cent, the bank describes financial conditions as still accommodative. In other words, once rising prices are taken into account, borrowing remains fairly cheap, so the economy is still being supported rather than held back.",
        "What does this mean for ordinary people? In general, when a central bank raises its rate, commercial banks soon follow. Savers may receive slightly better returns on their deposits, while families with variable-rate mortgages, whose payments move with market rates, may have to pay more each month. Companies also face higher costs when they borrow in order to expand.",
        "The bank has signalled that it expects to keep raising rates if the economy and prices develop as it forecasts, although it will keep a close eye on risks such as movements in exchange rates. Some economists expect the next step, to 1.75 per cent, as early as April 2027, while others believe further increases will become increasingly difficult.",
        "Japan's experience is a useful reminder that setting interest rates is a balancing act. Raise them too quickly and growth may stall; raise them too slowly and inflation can settle in. Central banks everywhere, including those in the Gulf, face the same delicate trade-off."
      ],
      "v": [
        "dissent",
        "cumulative",
        "accommodative",
        "mortgage",
        "gradual",
        "benchmark"
      ],
      "q": [
        "What did the Bank of Japan decide on 18 December 2026?",
        "Why did Japan keep interest rates so low, and even negative, for so many years?",
        "Which reasons did the bank have for raising rates this time?",
        "Why did two board members vote against the increase?",
        "How can a higher interest rate affect savers and people with mortgages?"
      ],
      "f": [
        "Do you think it is better for a central bank to raise rates in small, gradual steps or in big jumps? Why?",
        "Why might a weak currency make prices rise inside a country?",
        "If you were a saver, how would higher interest rates change your plans?",
        "Why is it useful for a central bank board to have members who dissent?",
        "Can you think of other situations in daily life that are a 'balancing act' like setting interest rates?"
      ]
    },
    {
      "c": 2,
      "l": 0,
      "d": "2026-12-21",
      "a": [
        "house",
        "book"
      ],
      "hide": true,
      "t": "Yalda Night: Pomegranates, Poems and Family",
      "src": "Based on information from The Canadian Encyclopedia and the Remitly culture blog.",
      "p": [
        "Tonight, many families have a special party. It is called Yalda Night, or Shab-e Yalda. In 2026, it starts on the evening of Monday, 21 December.",
        "Yalda is the longest night of the year. People in Iran and in many Persian-speaking homes around the world celebrate it. They stay together and wait for the morning light.",
        "Families often meet at the home of the oldest person, like a grandmother or a grandfather. Children, parents and cousins sit together. They talk, laugh and share a big meal.",
        "The table is full of red fruit. Pomegranates are very popular. People open them and eat the small, sweet seeds. Many families also cut a big watermelon. It is a bright, happy colour for a dark winter night.",
        "There are also bowls of nuts and dried fruit. This mix is called ajil. It has almonds, walnuts, figs and raisins. People believe these foods bring a good and happy year.",
        "Poetry is part of the night too. Many families read poems by Hafez, a famous Persian poet. A person makes a wish and opens the book at a random page. Then an older person reads the poem aloud.",
        "People stay awake until late at night. Some light candles. Others play games, tell stories or listen to music. Family members who live far away often join by phone or video call.",
        "Yalda is a simple tradition. It is about light, good food and time with the people you love."
      ],
      "v": [
        "pomegranate",
        "seed",
        "nut",
        "poem",
        "wish",
        "candle"
      ],
      "q": [
        "What is Yalda Night, and when is it in 2026?",
        "Where do families usually meet on Yalda Night?",
        "Which fruits do people eat on this night?",
        "What is ajil, and what is in it?",
        "What do families do with the poems of Hafez?"
      ],
      "f": [
        "Do you have a family night like Yalda in your culture? What happens on it?",
        "Who is the oldest person in your family? Do people often visit their home?",
        "Do you like pomegranates or watermelon? When do you usually eat them?",
        "If you opened a book of poems and made a wish, what would you wish for?",
        "Why do you think people like to stay together on a long, dark night?"
      ]
    },
    {
      "c": 3,
      "l": 1,
      "d": "2026-12-21",
      "a": [
        "beans",
        "chart"
      ],
      "t": "Record Coffee Harvests Push Prices Down",
      "src": "Based on reporting by Comunicaffe, Coffee Geography Magazine, Perfect Daily Grind and the StoneX daily coffee report, using the USDA's December coffee market report.",
      "p": [
        "This week brought big news for coffee lovers. On 16 December, the US Department of Agriculture (USDA) published its twice-yearly report on the world coffee market. It forecasts that farmers will grow a record 191.6 million bags of coffee in the 2026/27 season. Each bag holds 60 kilograms of green, unroasted beans, and the total is about six percent more than last season.",
        "Brazil, the biggest coffee producer in the world, leads the increase. The USDA expects a record 72.5 million bags there, about 15 percent more than a year ago. Most of the growth comes from arabica, the mild and sweet bean that many cafés prefer. Brazil's arabica crop could jump by almost 30 percent.",
        "Vietnam, the largest grower of robusta, also expects a record of 33.2 million bags. Robusta is a stronger, more bitter bean that is often used in instant coffee and espresso blends. Colombia and Ethiopia are forecast to grow more coffee too. Indonesia is an exception: too much rain in southern Sumatra is expected to make its harvest smaller.",
        "People around the world are drinking more coffee, especially in the United States and Europe. Total consumption is forecast to reach a record 179.3 million bags. However, production is rising even faster, so the amount of coffee kept in warehouses should grow to about 25.4 million bags by the end of the season.",
        "How do these numbers affect prices? Traders buy and sell coffee through futures, which are contracts for delivery at a later date. When they expect more supply, prices usually go down. In the week to 18 December, robusta futures for March fell almost eight percent, to around 2,650 dollars a tonne, their lowest level in three years.",
        "Arabica is traded in New York and is priced in cents per pound. On 16 December, arabica for March delivery closed at about 2.73 dollars per pound. That is still expensive compared with a few years ago, but it is far below the record prices reached in early 2025.",
        "The weather can still change the story. Some experts in Vietnam warn that El Niño, a natural weather pattern, could bring less rain to the Central Highlands before the coffee trees flower between February and April. A dry flowering season could reduce the 2027 harvest and push prices up again.",
        "So will your morning cup become cheaper? In the European Union, coffee prices for shoppers in October were 1.9 percent lower than a year earlier. Changes are slow, because roasters often buy beans months in advance. Still, if the big harvests arrive as expected, coffee drinkers may slowly start to feel the difference."
      ],
      "v": [
        "forecast",
        "harvest",
        "consumption",
        "warehouse",
        "supply"
      ],
      "q": [
        "How many cups of coffee do you drink in a normal day?",
        "Which country is expected to produce the most coffee in the 2026/27 season?",
        "What is the difference between arabica and robusta beans, according to the lesson?",
        "Why do coffee prices usually fall when traders expect more supply?",
        "Have you noticed any change in the price of coffee in your local café or shop?"
      ],
      "f": [
        "Why do you think people in many countries are drinking more coffee than before?",
        "How can weather in one country change the price of coffee all over the world?",
        "If coffee beans become cheaper, should cafés lower their prices? Why or why not?",
        "Would you prefer to buy coffee from a big farm or from a small farmer? Explain your choice.",
        "What other foods or drinks can become more expensive or cheaper because of the weather?"
      ]
    },
    {
      "c": 4,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "globe",
        "mountain"
      ],
      "t": "Army Ants Give First Aid in the Middle of a Raid",
      "src": "Based on a University of Würzburg news release published on EurekAlert! and reporting by Popular Science.",
      "p": [
        "Scientists have discovered that army ants in the rainforests of Costa Rica give first aid to injured nestmates while a raid is still going on. The study, by researchers at the University of Würzburg in Germany, appeared in the journal PNAS on 16 December, and the university shared the findings with the public two days later.",
        "Army ants of the species Eciton burchellii live in enormous colonies that can contain more than a million workers. Instead of staying in one permanent nest, they hunt in huge groups, sweeping across the forest floor and attacking other insects. Hundreds of thousands of workers may take part in a single raid.",
        "Such hunting is dangerous work. According to the researchers, roughly one in nine raiding workers ends up with an open wound, which adds up to about 100,000 injured ants in a typical colony. Without help, many of these wounds would become infected.",
        "The team, led by PhD student Juan José Lagos-Oviedo, studied the ants at La Selva Biological Station, in the lowland rainforest of Costa Rica, watching closely how they respond. They found that a wounded ant signals for help by curling its abdomen under its body and opening its jaws wide.",
        "Care then happens in two stages. First, right at the scene, nestmates lick the wound for several minutes, even while the raid continues around them. Later, back at the bivouac, a temporary nest the ants build from their own bodies, workers apply an antimicrobial secretion from a special gland to the injury.",
        "The treatment works remarkably well. Infected ants that received care survived at about the same rate as ants whose wounds were never infected, while untreated ants with infections died. Interestingly, the smallest workers make up only around 20 percent of a raid but carry out roughly 80 percent of the wound care.",
        "Why do army ants need on-the-spot first aid? Earlier research described wound care in an African ant, Megaponera analis, whose raids usually last less than half an hour, so injured ants can wait until they get home. Army ant raids, by contrast, can continue for twelve hours or more, which gives an untreated injury plenty of time to turn deadly.",
        "Using mathematical models, the researchers estimated that without this care, a colony's growth rate would be about 32 percent lower. Healed workers return to later raids, so every rescued ant helps the whole society thrive and saves the colony the cost of raising a replacement.",
        "The authors say they are the first to describe this kind of on-site care in animals, and their results challenge the old idea that caring for the injured only pays off in small colonies. Their work is a reminder that even tiny creatures can show surprisingly sophisticated forms of cooperation."
      ],
      "v": [
        "wound",
        "raid",
        "colony",
        "secretion",
        "survive",
        "cooperation"
      ],
      "q": [
        "Where did the researchers carry out their fieldwork, and which ant species did they study?",
        "How does a wounded army ant signal that it needs help?",
        "What are the two stages of care that injured ants receive?",
        "Why do army ants need first aid during a raid, while Megaponera analis ants can wait until they get home?",
        "According to the scientists' models, how would a colony be affected if there were no wound care?"
      ],
      "f": [
        "Why do you think the smallest workers do most of the wound care instead of the large soldiers?",
        "Can you think of other animals that help injured or sick members of their group?",
        "What can humans learn from the way ant colonies cooperate?",
        "Why might behaviours like this be hard for scientists to notice and study in the wild?",
        "Would you enjoy spending months in a rainforest observing insects? Why or why not?"
      ]
    },
    {
      "c": 5,
      "l": 0,
      "d": "2026-12-21",
      "a": [
        "robot",
        "tablet"
      ],
      "t": "How to Write a Good Prompt for AI",
      "src": "Based on the official prompting guides from Anthropic (Claude) and Google Workspace (Gemini).",
      "p": [
        "When you use an AI chatbot, you type a message to it. This message is called a prompt. A good prompt helps the AI give you a better answer. A weak prompt often gets a weak answer.",
        "First, be clear and specific. Do not just write \"Tell me about coffee.\" Say what you really want. For example, write: \"Give me five easy facts about coffee for a ten-year-old child.\"",
        "Second, give context. Context is the background information. Tell the AI who you are and why you need the answer. Anthropic, the company that makes Claude, says we can think of the AI as a smart new worker. It is clever, but it does not know your situation yet.",
        "Third, ask for a format. Do you want a list, a table, a short email or one paragraph? Say it in your prompt. You can also say how long the answer should be.",
        "Google's guide for its Gemini tools gives a simple plan with four parts. The first part is a role for the AI, like \"You are a friendly teacher.\" The other parts are the task, the context and the format. You do not always need all four, but they make a good checklist.",
        "You can also show an example. If you want a certain style, paste a short sample into your prompt. The AI can then follow the same style and shape.",
        "Next, talk with the AI. Your first prompt does not need to be perfect. Read the answer, and then add new instructions to improve it. For example, you can write \"Make it shorter\" or \"Use simpler words.\"",
        "Finally, always check the answer. AI tools can make mistakes. Google's guide says you should review the result carefully before you use it."
      ],
      "v": [
        "prompt",
        "specific",
        "context",
        "format",
        "instruction",
        "improve"
      ],
      "q": [
        "Have you ever used an AI chatbot? What did you ask it?",
        "Why does a specific prompt usually get a better answer than a short, general one?",
        "What context would you give an AI if you asked it to help you plan a trip?",
        "Which format do you like best for answers: a list, a table or a paragraph? Why?",
        "Why is it a good idea to check an AI answer before you use it?"
      ],
      "f": [
        "Write a weak prompt and then a better version of it. What did you change?",
        "Is writing a good prompt like explaining a task to a new person at work? How is it the same or different?",
        "What role would you give an AI to help you practise English, and why?",
        "Do you think people will need to learn prompt writing at school in the future? Why or why not?",
        "When should you not use AI for a task, even with a very good prompt?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-21",
      "a": [
        "house",
        "bank"
      ],
      "t": "New Home Loan Rules in Kuwait: How Much Will You Really Pay?",
      "src": "Based on reporting by Al-Rai and Argaam on the Central Bank of Kuwait's decision (20 December 2026), and loan examples from an analysis by Ashraf Al-Qattan, checked with our own calculations.",
      "p": [
        "On Sunday, 20 December 2026, new rules from the Central Bank of Kuwait were published in the official gazette. They set the highest interest rate that lenders may charge on a new kind of home loan for Kuwaiti families who are waiting for housing support. Many families want to understand what these rules mean for their monthly budget.",
        "The rate is built from two parts. The first is the central bank's discount rate, which is 4% today. The second is a margin, the extra amount a lender adds on top. For this new home finance, the margin can be no more than 2 percentage points, so the maximum rate is now 6% a year. For ordinary consumer and housing loans, the margin can be up to 3 points, which means a maximum of 7%. Banks are free to offer lower rates.",
        "The rate is fixed, but not forever. Every five years, the lender reviews it and moves it to the rate in force at that time. However, a single review cannot change the rate by more than 2 percentage points, up or down.",
        "How much does such a loan cost? Imagine a family borrows 100,000 dinars for 25 years at 6%. The monthly installment would be about 644 dinars. By the end, the family would pay back around 193,000 dinars in total: the 100,000-dinar principal plus roughly 93,000 dinars of interest.",
        "The early years are surprising. Interest is charged on the amount still owed, and at the start that amount is very large. After five years, the family would have paid about 38,700 dinars, but only about 10,000 dinars of that would reduce the debt. Around 74% would go to interest.",
        "Now look at the first review. If the rate falls to 4%, the installment for the remaining 20 years drops to about 545 dinars. If it rises to 8%, the installment climbs to about 752 dinars, or roughly 108 dinars more each month.",
        "There is also good news for borrowers. If someone repays all or part of the loan early, they do not pay future interest on the amount they have repaid. Islamic banks work differently: in a murabaha contract, the profit is agreed at the start and stays the same, but details for these new 25-year products have not been announced yet.",
        "Several details are still missing, such as the maximum loan amounts and the share of a salary that can go to repayments. Until they are published, the examples above remain rough estimates that leave out fees and grace periods. Still, they show why borrowers should compare the total cost of a loan, not just the first installment."
      ],
      "v": [
        "margin",
        "installment",
        "principal",
        "repay",
        "review"
      ],
      "q": [
        "Which two parts make up the maximum interest rate on the new home loans?",
        "What is the highest rate allowed for the new home finance, and for ordinary housing loans?",
        "How often is the interest rate reviewed, and what is the largest change allowed at each review?",
        "Why does most of the money paid in the first five years go to interest?",
        "What happens to future interest if a borrower repays part of the loan early?"
      ],
      "f": [
        "Why do you think the rules allow a lower margin for this new home finance?",
        "Would you prefer a rate that is reviewed every five years or a profit that never changes? Why?",
        "Why is it important to look at the total cost of a loan and not only the monthly installment?",
        "How could a change of 108 dinars a month affect a family's budget?",
        "What questions should a family ask a bank before signing a loan that lasts 25 years?"
      ],
      "tb": [
        {
          "t": "Total cost of a 25-year loan at 6%",
          "h": [
            "Loan",
            "Monthly installment",
            "Total interest",
            "Total repaid"
          ],
          "r": [
            [
              "50,000",
              "322",
              "46,645",
              "96,645"
            ],
            [
              "100,000",
              "644",
              "93,290",
              "193,290"
            ],
            [
              "150,000",
              "966",
              "139,936",
              "289,936"
            ]
          ],
          "n": "Amounts in Kuwaiti dinars. Rough examples with no fees or grace period; they are not official loan limits."
        },
        {
          "t": "A 100,000-dinar loan after the first 5 years",
          "h": [
            "Total paid",
            "Interest (74%)",
            "Principal (26%)",
            "Principal still owed"
          ],
          "r": [
            [
              "38,658",
              "28,590",
              "10,068",
              "89,932"
            ]
          ]
        },
        {
          "t": "Monthly installment after the 5-year review",
          "h": [
            "New rate",
            "Monthly installment",
            "Change per month"
          ],
          "r": [
            [
              "4%",
              "545",
              "−99"
            ],
            [
              "6%",
              "644",
              "0"
            ],
            [
              "8%",
              "752",
              "+108"
            ]
          ],
          "n": "Conventional banks; the installment is recalculated for the remaining 20 years."
        }
      ]
    },
    {
      "c": 1,
      "l": 1,
      "d": "2026-12-21",
      "a": [
        "bank",
        "coins"
      ],
      "t": "Treasury in Islamic Banks (1): The Bank's Money Engine",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "Every bank has a department that customers rarely see but that touches almost every dinar the bank holds. It is called the treasury. Its main job is to make sure the bank always has enough cash to meet its obligations, while putting any surplus money to work safely.",
        "In this short series, we follow a training course on treasury in Islamic banks and turn its main ideas into simple lessons, tables and practice problems.",
        "A treasury works in three main markets. In the foreign exchange market, it buys and sells currencies. In the capital market, it deals in long-term instruments such as shares, bonds and their Islamic version, sukuk. In the money market, it borrows and lends for short periods, from one night to just under a year.",
        "Islamic banks start from a particular view of money. In conventional economics, money can be traded as a product and can earn money by itself through interest. In Islamic economics, money is a tool for trade: profit should come from real trade, leasing or partnership, not from lending money alone.",
        "This idea shapes the instruments that an Islamic treasury uses. Instead of interest-bearing loans, it uses contracts such as wakala, in which the bank invests money as an agent, and commodity murabaha, in which goods are bought and sold at a known profit.",
        "Who does a treasury deal with? Mainly other banks, other financial institutions, large companies and wealthy individuals. Each trading partner is called a counterparty, and the treasury must judge how reliable each one is before dealing with it.",
        "Every money market deal has the same basic details: the counterparty, the instrument, and whether the bank is accepting money (borrowing) or placing it (lending). It also records the trade date, the value date when money actually moves, the maturity date when it comes back, and the rate of profit.",
        "The treasury's balancing act is simple to describe but hard to do. Too much idle cash means lost profit; too little liquidity means the bank cannot pay its customers on time. The coming lessons explain the tools that help it find the right balance."
      ],
      "v": [
        "treasury",
        "liquidity",
        "counterparty",
        "maturity",
        "surplus"
      ],
      "q": [
        "What is the main job of a bank's treasury?",
        "What are the three markets in which a treasury works?",
        "How is money viewed differently in conventional and Islamic economics?",
        "What is a counterparty?",
        "What details does every money market deal record?"
      ],
      "f": [
        "Why do you think customers rarely see the treasury department?",
        "Why is it risky for a bank to keep too much cash, and also too little?",
        "Why must a treasury check the reliability of each counterparty?",
        "Which of the three markets sounds most interesting to you, and why?",
        "How does a family manage its own 'treasury' at home?"
      ],
      "tb": [
        {
          "t": "The three markets of a bank treasury",
          "h": [
            "Market",
            "What is traded",
            "Typical term",
            "Islamic examples"
          ],
          "r": [
            [
              "Foreign exchange",
              "Currencies",
              "Spot (2 days) or forward",
              "Spot deals, wa'ad forwards"
            ],
            [
              "Capital market",
              "Shares, bonds, sukuk",
              "More than 1 year",
              "Sovereign and corporate sukuk"
            ],
            [
              "Money market",
              "Short-term funds",
              "Overnight to under 1 year",
              "Wakala, commodity murabaha"
            ]
          ]
        },
        {
          "t": "The details of every money market deal",
          "h": [
            "Item",
            "Example"
          ],
          "r": [
            [
              "Counterparty",
              "Bank A"
            ],
            [
              "Instrument",
              "Wakala"
            ],
            [
              "Type",
              "Placement (the bank lends)"
            ],
            [
              "Trade date",
              "21 January"
            ],
            [
              "Value date",
              "21 January"
            ],
            [
              "Maturity date",
              "21 February (31 days)"
            ],
            [
              "Rate of profit",
              "1.5% a year"
            ]
          ]
        }
      ],
      "ex": [
        {
          "q": "A treasury places KWD 1,000,000 with another bank for 31 days at an expected profit rate of 1.5% a year. Using a 365-day year, how much profit will it receive?",
          "a": "Profit = 1,000,000 × 1.5% × 31 / 365\nProfit = KWD 1,273.97"
        },
        {
          "q": "In the same deal, is the treasury accepting or placing money? Which date tells it when the money comes back?",
          "a": "It is placing money (lending its surplus).\nThe money comes back on the maturity date (21 February)."
        },
        {
          "q": "Name the three markets a treasury works in, and give one instrument from each.",
          "a": "Foreign exchange: a spot currency deal.\nCapital market: sukuk.\nMoney market: wakala or commodity murabaha."
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "globe",
        "coins"
      ],
      "t": "Treasury in Islamic Banks (2): Exchange Rate Regimes and Currency Quotes",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "Foreign exchange simply means swapping one currency for another. Because one currency is always valued against another, prices are always quoted in pairs, such as USD/KWD or GBP/USD. Before a treasury can trade, it needs to understand how each currency's price is set.",
        "There are two broad regimes. Under a fixed regime, the exchange rate is not allowed to fluctuate freely; it is tied to a standard such as gold or the US dollar. To defend that price, the central bank must hold sufficient foreign currency reserves, and any official change is called a revaluation (up) or a devaluation (down).",
        "Under a floating regime, the rate moves with supply and demand in the market, and the central bank does not need to intervene. When a floating currency rises, we speak of appreciation; when it falls, depreciation.",
        "In practice, many arrangements sit between these extremes. Several Gulf currencies, including the Omani rial, the Bahraini dinar, the UAE dirham and the Qatari riyal, are pegged to the US dollar alone. The Kuwaiti dinar is instead pegged to a basket, a weighted mix of major currencies. At the other end, the US dollar, the euro, the British pound and the Japanese yen float independently.",
        "What moves exchange rates? Analysts usually separate two groups of factors. Fundamental factors include the balance of payments, economic growth, monetary policy and interest rates. Technical factors come from price charts themselves, such as moving averages and levels of support and resistance.",
        "Quotes can be written in two ways. A direct quote shows one unit of foreign currency in terms of the home currency; in Kuwait, for example, 1 USD = 0.30760 KWD. An indirect quote shows one unit of the home currency in foreign terms; in the United Kingdom, 1 GBP = 1.1731 USD.",
        "A useful rule of thumb is that an indirect quote is simply the reciprocal of the direct one. If one dollar costs 0.30760 dinars, then one dinar buys 1 ÷ 0.30760, or about 3.2510 dollars.",
        "To avoid confusion, most markets quote currencies against one US dollar. The main exceptions are the euro, the pound, the Australian dollar and the New Zealand dollar, which are quoted as EUR/USD, GBP/USD, AUD/USD and NZD/USD.",
        "The basket helps explain why USD/KWD moves only within a narrow range. In the course's five-year chart, from 2017 to 2022, the rate never went below 0.29767 or above 0.30990 dinars per dollar, a difference of only about 4%."
      ],
      "v": [
        "regime",
        "fluctuate",
        "reserve",
        "depreciation",
        "reciprocal"
      ],
      "q": [
        "Why are currencies always quoted in pairs?",
        "What is the main difference between a fixed and a floating regime?",
        "Why does a central bank with a fixed rate need large reserves?",
        "How is the Kuwaiti dinar's arrangement different from the Omani rial's?",
        "What is the difference between a direct and an indirect quote?"
      ],
      "f": [
        "What are the advantages of a stable exchange rate for a trading economy?",
        "Why might a country prefer a basket of currencies to a single peg?",
        "Which fundamental factor do you think moves currencies most? Explain.",
        "Do you think technical charts can really predict prices? Why or why not?",
        "How does a change in exchange rates affect travellers and shoppers?"
      ],
      "tb": [
        {
          "t": "Fixed and floating exchange rate regimes",
          "h": [
            "Feature",
            "Fixed regime",
            "Floating regime"
          ],
          "r": [
            [
              "Can the rate fluctuate?",
              "No",
              "Yes"
            ],
            [
              "Price set by",
              "A standard (gold, USD, a basket)",
              "Supply and demand"
            ],
            [
              "Central bank",
              "Needs large FX reserves",
              "No need to intervene"
            ],
            [
              "Change is called",
              "Revaluation / devaluation",
              "Appreciation / depreciation"
            ]
          ]
        },
        {
          "t": "Examples of exchange rate arrangements",
          "h": [
            "Arrangement",
            "Examples"
          ],
          "r": [
            [
              "Pegged to one currency",
              "OMR, BHD, AED, QAR (to USD)"
            ],
            [
              "Pegged to a basket",
              "KWD"
            ],
            [
              "Independent floating",
              "USD, EUR, GBP, JPY"
            ]
          ]
        }
      ],
      "ch": [
        {
          "t": "USD/KWD, 2017–2022 (dinars per dollar)",
          "type": "bar",
          "x": [
            "Low",
            "Average",
            "High",
            "Aug 2022"
          ],
          "y": [
            0.29767,
            0.30347,
            0.3099,
            0.30765
          ],
          "min": 0.29,
          "n": "From the five-year chart in the course (August 2017 to August 2022)."
        }
      ],
      "ex": [
        {
          "q": "In Kuwait, 1 USD = 0.30760 KWD. How many US dollars does one Kuwaiti dinar buy?",
          "a": "1 ÷ 0.30760 = 3.2510\nOne dinar buys about 3.2510 US dollars."
        },
        {
          "q": "In the UK, 1 GBP = 1.1731 USD. Write the reciprocal quote: how many pounds does one dollar buy?",
          "a": "1 ÷ 1.1731 = 0.8524\nOne dollar buys about 0.8524 pounds."
        },
        {
          "q": "Between 2017 and 2022, USD/KWD moved between 0.29767 and 0.30990. By what percentage is the high above the low?",
          "a": "(0.30990 − 0.29767) ÷ 0.29767 × 100\n= 0.01223 ÷ 0.29767 × 100 ≈ 4.11%"
        },
        {
          "q": "A floating currency falls from 1.20 to 1.14 against the dollar. Is this appreciation or depreciation, and by how much in percent?",
          "a": "It is depreciation.\n(1.20 − 1.14) ÷ 1.20 × 100 = 5%"
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "chart",
        "coins"
      ],
      "t": "Treasury in Islamic Banks (3): Bid, Offer and the Spread",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "When a dealer gives a currency price, it always contains two numbers. Take the quote USD/CAD 1.3023 / 1.3043. The first number is the bid and the second is the offer, also called the ask. The gap between them is the spread, and it is how the dealer earns a living.",
        "In this pair, the US dollar is the base currency and the Canadian dollar is the quoted, or second, currency. The price tells us how many Canadian dollars one US dollar is worth.",
        "The quoter, meaning the bank that gives the price, is ready to buy the base currency at the bid and sell it at the offer. So at 1.3023 it buys US dollars and pays Canadian dollars, and at 1.3043 it sells US dollars and receives Canadian dollars.",
        "The spread here is 1.3043 − 1.3023 = 0.0020, or 20 points. In the currency market, the smallest standard step is called a pip, so dealers say the spread is 20 pips.",
        "Dealers rarely repeat the whole price. The first part, 1.30, is the big figure, which everyone in the market already knows. The last two digits, 23 and 43, are the small figures. So when a dealer simply says \"23/43\", the full price is understood to be 1.3023 / 1.3043.",
        "The same logic works for every pair. For USD/JPY at 137.52 / 137.76, the quoter buys dollars and sells yen at 137.52, and sells dollars and buys yen at 137.76. For EUR/GBP at 0.84790 / 0.85000, it buys euros at the bid and sells them at the offer.",
        "Why are some spreads wide and others narrow? The course lists six reasons: the liquidity of the pair, its volatility, the counterparty, the dealer's current position, the dealer's views on where the market is going, and the size of the deal.",
        "A simple way to avoid mistakes is to remember that the quoter always wins the spread. Whoever asks for the price buys at the higher number and sells at the lower one, so the price the customer gets is always the one that is less favourable to the customer.",
        "This simple rule is the foundation for everything that follows, from cross rates to forward prices."
      ],
      "v": [
        "bid",
        "quote",
        "pip",
        "volatility"
      ],
      "q": [
        "In the quote USD/CAD 1.3023 / 1.3043, which number is the bid and which is the offer?",
        "Which currency is the base currency in USD/JPY?",
        "How large is the spread in the USD/CAD example, in pips?",
        "What do dealers mean when they say only \"23/43\"?",
        "Name three things that can make a spread wider."
      ],
      "f": [
        "Why do you think the spread is wider for a less liquid currency?",
        "Have you ever exchanged money while travelling? Did you notice a buying and a selling rate?",
        "Why might a dealer change the spread when the market is very volatile?",
        "Is it fair that the customer always gets the less favourable price? Explain.",
        "How could technology make spreads smaller for ordinary customers?"
      ],
      "tb": [
        {
          "t": "Reading a two-way price",
          "h": [
            "Pair",
            "Bid",
            "Offer",
            "At the bid, the quoter…",
            "At the offer, the quoter…"
          ],
          "r": [
            [
              "USD/CAD",
              "1.3023",
              "1.3043",
              "buys USD, sells CAD",
              "sells USD, buys CAD"
            ],
            [
              "USD/JPY",
              "137.52",
              "137.76",
              "buys USD, sells JPY",
              "sells USD, buys JPY"
            ],
            [
              "EUR/GBP",
              "0.84790",
              "0.85000",
              "buys EUR, sells GBP",
              "sells EUR, buys GBP"
            ]
          ]
        }
      ],
      "ch": [
        {
          "t": "Spreads in the course's example quotes (pips)",
          "type": "bar",
          "x": [
            "USD/CHF",
            "GBP/USD",
            "USD/CAD",
            "EUR/GBP",
            "USD/JPY"
          ],
          "y": [
            10,
            10,
            20,
            21,
            24
          ],
          "n": "Spread = offer − bid. For yen pairs, one pip is 0.01; for the others, 0.0001."
        }
      ],
      "ex": [
        {
          "q": "You are quoted GBP/USD 1.1740/50, GBP/CHF 1.1340/50, CHF/JPY 142.60/70 and USD/CHF 0.9660/70. At what rate does the quoter buy USD against CHF?",
          "a": "USD is the base currency in USD/CHF, and the quoter buys the base at the bid.\nAnswer: 0.9660"
        },
        {
          "q": "Using the same quotes, at what rate does the quoter sell USD against GBP?",
          "a": "In GBP/USD, selling USD means buying GBP, the base currency, so the quoter uses the bid.\nAnswer: 1.1740"
        },
        {
          "q": "At what rate do you buy CHF against JPY?",
          "a": "CHF is the base in CHF/JPY. You buy the base, so the quoter sells it to you at the offer.\nAnswer: 142.70"
        },
        {
          "q": "At what rate do you sell JPY against CHF?",
          "a": "Selling JPY for CHF means buying CHF, the base currency, so again you pay the offer.\nAnswer: 142.70"
        },
        {
          "q": "A dealer buys USD 1,000,000 at 1.3023 and sells the same amount at 1.3043. What is the profit, and in which currency?",
          "a": "1,000,000 × (1.3043 − 1.3023) = 1,000,000 × 0.0020\nProfit = CAD 2,000"
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "globe",
        "chart"
      ],
      "t": "Treasury in Islamic Banks (4): Cross Rates and Forward Prices",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "Most currencies are quoted against the US dollar. A price between two currencies that does not include the dollar, such as Swiss francs against Japanese yen, is called a cross rate. It can be derived from two dollar quotes that share a common currency.",
        "Suppose USD/CHF is 0.9660 / 0.9670 and USD/JPY is 137.52 / 137.76. To find the CHF/JPY bid, the quoter must buy francs and sell yen. Through the dollar, that means selling dollars for francs at 0.9670 and buying dollars with yen at 137.52. So the bid is 137.52 ÷ 0.9670 = 142.21 yen per franc.",
        "For the offer, the steps are reversed: 137.76 ÷ 0.9660 = 142.61. The cross rate is therefore 142.21 / 142.61. The course sums up the method in a short rule: when the common currency is the base in both quotes, or the quoted currency in both, cross the numbers and divide; when it is the base in one and the quoted currency in the other, multiply.",
        "Time adds a second layer. A spot deal normally settles two working days after the trade, while a forward deal settles later, sometimes years later. Forward prices are not forecasts of where the spot rate will be; they are calculated from today's spot rate and the interest rate differential between the two currencies.",
        "The logic is that there is no free lunch, because time has a value. If a bank agrees today to buy dollars in one month, it can protect itself by selling dollars now, borrowing them for a month and lending the francs it receives. The net cost of that borrowing and lending must be built into the forward price.",
        "The formula is: forward = spot × (1 + quoted-currency rate × days/basis) ÷ (1 + base-currency rate × days/basis).",
        "In the course example, spot USD/CHF is 0.9660 / 0.9670, one-month dollar rates are 3.0% to 3.5%, franc rates are 1.0% to 1.5%, and the month has 31 days. The forward bid is 0.9660 × (1 + 1.0% × 31/365) ÷ (1 + 3.5% × 31/365) = 0.96395, about 20 pips below spot.",
        "The rule to remember is that the currency with the higher interest rate trades at a lower forward price. Because dollar rates are higher than franc rates here, the forward USD/CHF price falls further below spot as the period gets longer.",
        "For Islamic banks, a conventional forward contract raises concerns about deferred exchange of currencies. To hedge, they commonly use a wa'ad, a binding promise to exchange currencies on a future date at an agreed rate, or an exchange of deposits structured as a currency swap."
      ],
      "v": [
        "derive",
        "forward",
        "differential",
        "hedge"
      ],
      "q": [
        "What is a cross rate?",
        "How is the CHF/JPY bid calculated from USD/CHF and USD/JPY?",
        "When should you multiply instead of divide to find a cross rate?",
        "Why are forward prices not forecasts of the future spot rate?",
        "Which tool do Islamic banks commonly use instead of a conventional forward?"
      ],
      "f": [
        "Why do you think most currencies are quoted against the US dollar?",
        "Can you explain the idea of \"no free lunch\" in your own words?",
        "Why would a company want to fix an exchange rate months in advance?",
        "What risks does a bank face if it does not hedge its currency positions?",
        "Why is it useful for students to practise these calculations by hand?"
      ],
      "tb": [
        {
          "t": "Cross-rate rule",
          "h": [
            "Where is the common currency?",
            "Example",
            "Method"
          ],
          "r": [
            [
              "Base in both quotes",
              "USD/CHF and USD/JPY",
              "Cross and divide"
            ],
            [
              "Quoted in both quotes",
              "EUR/USD and GBP/USD",
              "Cross and divide"
            ],
            [
              "Base in one, quoted in the other",
              "EUR/USD and USD/JPY",
              "Multiply"
            ]
          ]
        },
        {
          "t": "One-month forward USD/CHF (31 days)",
          "h": [
            "",
            "Spot",
            "Rates used",
            "Forward",
            "Forward points"
          ],
          "r": [
            [
              "Bid",
              "0.9660",
              "CHF 1.0%, USD 3.5%",
              "0.96395",
              "−20.45"
            ],
            [
              "Offer",
              "0.9670",
              "CHF 1.5%, USD 3.0%",
              "0.96577",
              "−12.29"
            ]
          ]
        }
      ],
      "ch": [
        {
          "t": "Forward USD/CHF bid falls as time passes",
          "type": "line",
          "x": [
            "Spot",
            "1M",
            "3M",
            "6M",
            "1Y"
          ],
          "y": [
            0.966,
            0.964,
            0.96,
            0.9542,
            0.9427
          ],
          "min": 0.94,
          "n": "Calculated with the same rates (USD 3.5%, CHF 1.0%) for 31, 91, 182 and 365 days."
        }
      ],
      "ex": [
        {
          "q": "USD/CHF is 0.9660 / 0.9670 and USD/JPY is 137.52 / 137.76. Calculate the CHF/JPY bid.",
          "a": "Bid = 137.52 ÷ 0.9670 = 142.21 yen per franc"
        },
        {
          "q": "Using the same quotes, calculate the CHF/JPY offer.",
          "a": "Offer = 137.76 ÷ 0.9660 = 142.61 yen per franc\nCross rate: 142.21 / 142.61"
        },
        {
          "q": "Calculate the one-month forward USD/CHF offer: spot offer 0.9670, CHF rate 1.5%, USD rate 3.0%, 31 days, 365-day basis.",
          "a": "0.9670 × (1 + 0.015 × 31/365) ÷ (1 + 0.030 × 31/365)\n= 0.9670 × 1.001274 ÷ 1.002548 = 0.96577\nForward points = 0.96577 − 0.9670 ≈ −12.3 pips"
        },
        {
          "q": "The base currency has a higher interest rate than the quoted currency. Will the forward price be above or below spot?",
          "a": "Below spot. The currency with the higher interest rate trades at a lower forward price."
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "chart",
        "bank"
      ],
      "t": "Treasury in Islamic Banks (5): The Money Market and the Value of Time",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "The money market is the part of the financial market where instruments with very short maturities and high liquidity are traded. Banks, companies and investors use it to borrow and lend for periods from one night to just under a year.",
        "At its heart, it moves funds between those with a surplus and those with a deficit. It is mostly a wholesale market with very large deals, and prices are usually two-way, with a bid and an offer. Some instruments are negotiable, meaning they can be sold to someone else before maturity, while others, such as interbank deposits, cannot.",
        "Interbank deposits are unsecured, so rates are tiered according to the borrower's credit quality. Domestic deposits tend to be less liquid, carry wider spreads and must meet local reserve requirements, while euromarket deposits, held outside the currency's home country, are very liquid with narrower spreads.",
        "Every deal rests on the time value of money. With simple interest, the future value is FV = PV × (1 + R × d/B), where R is the yearly rate, d the number of days and B the year basis of 360 or 365 days, depending on the currency.",
        "When profit is reinvested, it compounds. If the period is split into shorter steps, each step earns profit on the profit already earned, so FV = PV × (1 + R × d/B) raised to the number of periods. A deposit compounded every 90 days therefore grows a little faster than one paid at simple interest.",
        "Because rates can be quoted with different frequencies, the treasury often needs equivalent rates. The key principle is that two rates are equivalent when they produce the same future value. For example, 10% paid every six months is equivalent to 10.25% paid once a year.",
        "Returns are measured in three common ways: the holding period return, or the total gain over the deal; the annual percentage return, which scales that gain to a year; and the effective annual return, which also includes compounding.",
        "Interest rates also differ by maturity. Plotting them gives a yield curve. In the course's example of Kuwaiti dinar deposit rates, the curve rises from 1.56% overnight to 3.19% for one year, because lenders usually want more profit for tying up money longer.",
        "Islamic banks follow the same mathematics, but they describe the return as a profit rate and earn it through Shariah-compliant contracts, which the next lesson explains."
      ],
      "v": [
        "negotiable",
        "yield",
        "equivalent",
        "frequency"
      ],
      "q": [
        "What kinds of instruments are traded in the money market?",
        "What does it mean that an instrument is negotiable?",
        "How do domestic and euromarket interbank deposits differ?",
        "What is the difference between simple and compound interest?",
        "Why does the example yield curve slope upwards?"
      ],
      "f": [
        "Why do you think the money market is mainly a wholesale market?",
        "When would a bank choose a short deposit instead of a long one?",
        "Why is it important to compare rates on the same basis and frequency?",
        "How does compounding affect a family's savings over many years?",
        "What could make a yield curve slope downwards instead of upwards?"
      ],
      "tb": [
        {
          "t": "Money market instruments compared",
          "h": [
            "Instrument",
            "Form",
            "Maturity",
            "Main attraction"
          ],
          "r": [
            [
              "Interbank deposits",
              "Interest-bearing",
              "Overnight to 12 months",
              "Covers short-term funding needs"
            ],
            [
              "Certificates of deposit",
              "Interest-bearing",
              "7 days to 1 year",
              "Bank funding; liquid for investors"
            ],
            [
              "Treasury bills",
              "Discount",
              "Up to 1 year",
              "Safe and liquid"
            ],
            [
              "Bankers' acceptances",
              "Discount",
              "Up to 6 months",
              "Relatively safe, low cost"
            ],
            [
              "Commercial paper",
              "Discount",
              "30 to 270 days",
              "Cheaper than bank borrowing"
            ],
            [
              "Repos",
              "Interest or discount",
              "Overnight to 12 months",
              "Secured and liquid"
            ]
          ]
        },
        {
          "t": "Domestic and euromarket interbank deposits",
          "h": [
            "Feature",
            "Domestic",
            "Euromarket"
          ],
          "r": [
            [
              "Liquidity",
              "Less liquid",
              "Very liquid"
            ],
            [
              "Spread",
              "Wider",
              "Narrower"
            ],
            [
              "Reserve requirements",
              "Yes",
              "No"
            ],
            [
              "Settlement",
              "Can be same day",
              "Usually two working days"
            ]
          ]
        }
      ],
      "ch": [
        {
          "t": "Example KWD deposit curve (% a year)",
          "type": "line",
          "x": [
            "O/N",
            "1W",
            "1M",
            "3M",
            "6M",
            "1Y"
          ],
          "y": [
            1.56,
            2.03,
            2.31,
            2.63,
            2.88,
            3.19
          ],
          "u": "%",
          "n": "Rates from the course example (2022), shown to illustrate the shape of a yield curve."
        }
      ],
      "ex": [
        {
          "q": "A bank deposits KWD 2,000,000 for 90 days at 2.63% simple interest on a 365-day basis. What is the future value?",
          "a": "FV = 2,000,000 × (1 + 0.0263 × 90/365)\n= 2,000,000 × 1.0064849 = KWD 2,012,969.86\nProfit = KWD 12,969.86"
        },
        {
          "q": "USD 1,000,000 is invested for 360 days at 3% a year, compounded every 90 days (360-day basis). What is the future value, and how much more is it than simple interest?",
          "a": "Each period: 1 + 0.03 × 90/360 = 1.0075; there are 4 periods.\nFV = 1,000,000 × 1.0075⁴ = USD 1,030,339.10\nSimple interest gives 1,030,000, so compounding adds USD 339.10."
        },
        {
          "q": "An investment pays 10% a year with profit paid every six months. What is the equivalent rate paid once a year?",
          "a": "(1 + 0.10/2)² − 1 = 1.1025 − 1 = 0.1025\nEquivalent annual rate = 10.25%"
        },
        {
          "q": "What is the quarterly rate that is equivalent to 5% paid semi-annually?",
          "a": "(1 + R/4)⁴ = (1 + 0.05/2)²\nR = 4 × ((1.025)^(1/2) − 1) = 4.969% a year, paid quarterly"
        },
        {
          "q": "USD is invested for 120 days at 3% (360-day basis), compounded every 40 days. What is the effective annual rate?",
          "a": "FV for 120 days = (1 + 0.03 × 40/360)³ = 1.0100334\nEAR = (1.0100334^(365/120) − 1) × 100 = 3.083% a year\nOn an ACT/360 basis: 3.083 × 360/365 = 3.041%"
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "scales",
        "scroll"
      ],
      "t": "Treasury in Islamic Banks (6): Wakala, Commodity Murabaha and Sukuk",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "An Islamic treasury needs the same things as any other: a safe place for spare cash and a quick way to raise funds. It meets these needs with contracts built on agency, trade and ownership rather than interest. The course highlights four main tools: wakala investment agreements, commodity murabaha, sukuk issued by the International Islamic Liquidity Management Corporation (IILM) and sukuk issued by the Islamic Development Bank.",
        "In a wakala agreement, a customer appoints the bank as its agent to invest money. The customer, called the muwakkil, provides the funds with investment instructions, and the bank, the wakil, invests them for an agreed period and charges an agency fee.",
        "When the investment matures, the customer receives the capital plus the expected profit agreed at the start. If the realized profit is higher than that expectation, the extra is usually kept by the bank as an incentive, under the terms of the agreement.",
        "Commodity murabaha uses real goods, usually metals traded in international markets. In the first step, the bank buys a commodity from a broker and becomes its owner. It then sells the commodity to the customer at cost plus a known profit, with payment deferred, which creates a debt.",
        "If the customer needs cash rather than metal, it can appoint the bank as its agent to sell the commodity immediately to a second broker. The broker pays at once, the bank passes the cash to the customer, and the customer repays the deferred price later. This version is known as tawarruq, and it is widely used to manage short-term liquidity.",
        "Sukuk are certificates that represent ownership of assets. In a common ijara structure, a special purpose vehicle buys assets from the originator, leases them back and passes the rental income to the sukuk holders. At maturity, the originator buys the assets back, and the investors receive their capital.",
        "Sukuk can be issued by governments or companies, can pay a fixed or a floating return, and can repay the capital all at once, known as a bullet, or gradually, known as amortizing. Treasuries use them both as liquidity tools and as investments.",
        "Each tool must be judged on three points: counterparty risk, how it appears on the balance sheet, and how complex it is to process and settle. A wakala is simple to process, a commodity murabaha needs brokers and several documents, and sukuk require a market where they can be traded."
      ],
      "v": [
        "agent",
        "commodity",
        "broker",
        "certificate",
        "lease"
      ],
      "q": [
        "What is the role of the bank in a wakala agreement?",
        "What happens to profit above the expected rate in a wakala?",
        "How does a commodity murabaha create a debt?",
        "What is tawarruq, and why do treasuries use it?",
        "What do sukuk holders own in an ijara structure?"
      ],
      "f": [
        "Why do you think Islamic banks use real commodities in murabaha deals?",
        "Which tool seems simplest to you, and which seems most complex? Why?",
        "What risks might a customer face in a wakala agreement?",
        "Why is a market for trading sukuk important for liquidity?",
        "How might technology make commodity murabaha faster to process?"
      ],
      "tb": [
        {
          "t": "Islamic money market tools compared",
          "h": [
            "Tool",
            "Basis",
            "How the return is earned",
            "Typical use"
          ],
          "r": [
            [
              "Wakala",
              "Agency",
              "Profit from the invested funds, minus the bank's fee",
              "Placing and accepting short-term funds"
            ],
            [
              "Commodity murabaha",
              "Sale at cost plus profit",
              "Agreed mark-up on a commodity sale",
              "Short-term funding and placement"
            ],
            [
              "Sukuk (ijara)",
              "Ownership of leased assets",
              "Rental income",
              "Liquidity buffer or investment"
            ]
          ]
        },
        {
          "t": "The seven steps of a commodity murabaha",
          "h": [
            "Step",
            "What happens"
          ],
          "r": [
            [
              "1",
              "The bank buys a commodity from Broker A and pays for it"
            ],
            [
              "2",
              "The bank sells it to the customer at cost plus profit, on deferred payment"
            ],
            [
              "3",
              "The customer asks the bank, as its agent, to sell the commodity"
            ],
            [
              "4",
              "The bank sells it to Broker B"
            ],
            [
              "5",
              "Broker B pays immediately and takes ownership"
            ],
            [
              "6",
              "The bank passes the cash to the customer"
            ],
            [
              "7",
              "The customer pays the deferred price at maturity"
            ]
          ]
        }
      ],
      "ex": [
        {
          "q": "A customer places KWD 1,000,000 with a bank under a wakala for 90 days at an expected profit rate of 1.625% a year (365-day basis). How much expected profit will the customer receive?",
          "a": "1,000,000 × 1.625% × 90/365 = KWD 4,006.85"
        },
        {
          "q": "In the same wakala, the investment actually earns 2.0% a year. How much extra profit is there, and who usually keeps it?",
          "a": "Realized profit = 1,000,000 × 2.0% × 90/365 = KWD 4,931.51\nExtra = 4,931.51 − 4,006.85 = KWD 924.66, usually kept by the bank as an incentive under the agreement."
        },
        {
          "q": "A bank buys metal for KWD 500,000 and sells it to a customer at cost plus a profit of 1.5% a year for 31 days (365-day basis). What is the deferred sale price?",
          "a": "500,000 × (1 + 0.015 × 31/365) = KWD 500,636.99\nProfit = KWD 636.99"
        },
        {
          "q": "A 100 million ijara sukuk pays a fixed rental return of 4% a year in two equal payments. How much does each payment total?",
          "a": "100,000,000 × 4% ÷ 2 = 2,000,000 every six months"
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-21",
      "a": [
        "scales",
        "bank"
      ],
      "t": "Treasury in Islamic Banks (7): Financing Limits and Liquidity Gaps",
      "src": "Based on the course \"Introduction to Treasury in Islamic Banks\" (Institute of Banking Studies, Kuwait, October 2022, presented by Meshal Alsaleh). Worked examples were recalculated by englii; rates and prices are teaching examples, not current market data.",
      "p": [
        "A bank's biggest promise is that depositors can get their money back when it is due. Two simple tools help the treasury keep that promise: a maximum financing limit and a maturity mismatch, or gap, report.",
        "The financing limit links lending to stable sources of funds. In the course example, each type of deposit is multiplied by a deployment percentage to find how much of it may be used for financing. Customer deposits and deposits from non-bank institutions count at 90%, while deposits from other banks count at 0%.",
        "With KWD 135 million of government deposits, 465 million of private sector deposits and 70 million from non-bank financial institutions, the bank may finance up to 603 million. Its actual financing assets are 542.05 million, so it still has a surplus capacity of 60.95 million, and its utilization is 89.9%.",
        "The second tool looks at timing. Assets and liabilities are sorted into maturity buckets: up to 7 days, 7 days to 1 month, 1 to 3 months, 3 to 6 months, 6 months to 1 year, and over 1 year.",
        "For each bucket, the gap is assets minus liabilities. A positive gap means more money is coming in than going out during that period; a negative gap means the bank must find funds from elsewhere. Adding the gaps from the shortest bucket onwards gives the cumulative gap.",
        "Dividing the cumulative gap by total liabilities shows its size in percentage terms. In the course example, the cumulative gap for each short-term bucket is compared with a limit that becomes looser as the period gets longer: −10% for up to 7 days, −20% to 1 month, −30% to 3 months and −40% to 6 months.",
        "In our worked example, the cumulative gap moves from +0.92% in the first week to −7.34% by the one-year bucket. Every figure stays well inside its limit, so the bank's short-term position looks comfortable.",
        "Banks prepare this report for all currencies together and also separately for dinars and for foreign currencies, because a surplus in one currency cannot always be used to cover a shortage in another.",
        "Taken together, these two reports turn a vague question, \"Are we liquid enough?\", into clear numbers that the treasury can watch every day."
      ],
      "v": [
        "mismatch",
        "bucket",
        "utilization",
        "limit"
      ],
      "q": [
        "What are the two tools that help a treasury manage liquidity?",
        "Why do deposits from other banks count at 0% in the financing limit?",
        "How is utilization calculated?",
        "What does a negative gap in a maturity bucket mean?",
        "Why are gap reports also prepared separately for each currency?"
      ],
      "f": [
        "Why is it dangerous for a bank to finance long-term assets with short-term deposits?",
        "Why do you think the limits become looser for longer periods?",
        "What could a bank do if its one-month gap went beyond the limit?",
        "How is a household budget similar to a liquidity gap report?",
        "Which of these two tools do you find easier to understand, and why?"
      ],
      "tb": [
        {
          "t": "Maximum financing limit (KWD)",
          "h": [
            "Source of funds",
            "Balance",
            "Deployment",
            "Allowed financing"
          ],
          "r": [
            [
              "Government deposits",
              "135,000,000",
              "90%",
              "121,500,000"
            ],
            [
              "Private sector deposits",
              "465,000,000",
              "90%",
              "418,500,000"
            ],
            [
              "Non-bank FI deposits",
              "70,000,000",
              "90%",
              "63,000,000"
            ],
            [
              "Deposits from banks",
              "95,000,000",
              "0%",
              "0"
            ],
            [
              "Total",
              "765,000,000",
              "",
              "603,000,000"
            ]
          ],
          "n": "Actual financing assets: 542,050,000. Surplus capacity: 60,950,000. Utilization: 89.9%."
        },
        {
          "t": "Liquidity gap report (KWD million)",
          "h": [
            "Bucket",
            "Assets",
            "Liabilities",
            "Gap",
            "Cumulative gap",
            "Cumulative %"
          ],
          "r": [
            [
              "Up to 7 days",
              "150",
              "140",
              "+10",
              "+10",
              "+0.92%"
            ],
            [
              "7 days–1 month",
              "160",
              "150",
              "+10",
              "+20",
              "+1.83%"
            ],
            [
              "1–3 months",
              "230",
              "250",
              "−20",
              "0",
              "0.00%"
            ],
            [
              "3–6 months",
              "180",
              "200",
              "−20",
              "−20",
              "−1.83%"
            ],
            [
              "6 months–1 year",
              "40",
              "100",
              "−60",
              "−80",
              "−7.34%"
            ],
            [
              "Over 1 year",
              "400",
              "250",
              "+150",
              "+70",
              "+6.42%"
            ]
          ],
          "n": "Worked example. Cumulative % = cumulative gap ÷ total liabilities (1,090)."
        }
      ],
      "ch": [
        {
          "t": "Cumulative gap as % of total liabilities",
          "type": "bar",
          "x": [
            "7D",
            "1M",
            "3M",
            "6M",
            "1Y",
            "1Y+"
          ],
          "y": [
            0.92,
            1.83,
            0,
            -1.83,
            -7.34,
            6.42
          ],
          "u": "%",
          "n": "Limits in the course example: −10% (7 days), −20% (1 month), −30% (3 months), −40% (6 months)."
        }
      ],
      "ex": [
        {
          "q": "A bank has KWD 200 million of private sector deposits and KWD 50 million of deposits from other banks. With deployment rates of 90% and 0%, what is its maximum financing?",
          "a": "200,000,000 × 90% + 50,000,000 × 0% = KWD 180,000,000"
        },
        {
          "q": "The same bank has financing assets of KWD 162 million. What is its utilization, and how much capacity is left?",
          "a": "Utilization = 162 ÷ 180 = 90%\nRemaining capacity = 180 − 162 = KWD 18 million"
        },
        {
          "q": "In the 3–6 month bucket, assets are 180 and liabilities are 200. The cumulative gap before this bucket is 0. What are the gap and the new cumulative gap?",
          "a": "Gap = 180 − 200 = −20\nCumulative gap = 0 + (−20) = −20"
        },
        {
          "q": "Total liabilities are 1,090 and the cumulative gap at one month is −250. The limit is −20%. Is the bank within the limit?",
          "a": "−250 ÷ 1,090 = −22.9%\nThis is beyond the −20% limit, so the bank would need to raise or extend funding."
        }
      ]
    },
    {
      "c": 0,
      "l": 2,
      "d": "2026-12-22",
      "a": [
        "box",
        "gear"
      ],
      "t": "Crayola: How Barn Paint and Chalk Led to a Box of Crayons",
      "src": "Based on reporting by Smithsonian Magazine, the Lemelson-MIT Program and Crayola.",
      "p": [
        "Every December, millions of children unwrap a box of crayons as a holiday gift, and very often the name on the box is Crayola. Yet the company behind those bright sticks of color did not begin with children in mind at all. Its story starts with barn paint, factory soot and a former teacher with a gift for words.",
        "In the late 1800s, two partners, Edwin Binney and C. Harold Smith, ran a small business called Binney & Smith. They made industrial colors, such as red paint for farm barns and black pigments. Their deep black powder, known as carbon black, was so good that it won a gold medal at the 1900 Paris Exposition, and it later became an important ingredient in car tires.",
        "Over time, the partners moved closer to the classroom. They began making slate pencils for pupils, and in 1902 they launched a chalk that produced almost no dust, which went on to win a gold medal at the 1904 World's Fair in St. Louis. Teachers liked it because it kept their rooms and clothes much cleaner.",
        "By selling chalk and pencils to schools, the company learned about a problem. Good colored crayons existed, but they were made for artists, and they were far too expensive for ordinary schools. Children needed something that was safe, cheap and strong enough to survive small, busy hands.",
        "The company's mill near Easton, Pennsylvania, already made a rough black marking crayon for industry by mixing carbon black with wax. Binney & Smith used this know-how to create a cleaner, safer version in many colors. In 1903, the first box appeared: eight crayons in red, orange, yellow, green, blue, violet, brown and black, sold for just a nickel, or five cents.",
        "The product also needed a memorable name. Alice Binney, Edwin's wife and a former schoolteacher, coined the word Crayola. She joined craie, the French word for chalk, with an ending suggesting something oily, so the name roughly means oily chalk.",
        "The affordable box was an almost instant hit, and the range kept growing. A box of 48 colors arrived in 1949, followed in 1958 by the famous box of 64, which had a sharpener built into the back. Fluorescent colors were added in 1972, and a Big Box of 96 crayons came out in 1993.",
        "Customers grew surprisingly attached to particular shades. When the company retired eight older colors in 1990 to make room for brighter ones, fans complained so loudly that the old colors returned in a special collection later that year. In 1996, the factory celebrated its 100 billionth crayon.",
        "More than 600 different shades have been made since that first nickel box, and today billions of crayons are sold every year in dozens of countries. Crayola's story shows that success does not always come from a brand-new invention. Sometimes it comes from listening to customers and using skills you already have to solve a simple, everyday problem."
      ],
      "v": [
        "pigment",
        "wax",
        "coin",
        "affordable",
        "retire"
      ],
      "q": [
        "Which products did Binney & Smith make before it made crayons?",
        "What problem did the company's salesmen notice when they visited schools?",
        "What colors were in the first Crayola box, and how much did it cost?",
        "Where does the name Crayola come from, and who created it?",
        "What happened when the company retired eight colors in 1990?"
      ],
      "f": [
        "Did you use Crayola or other crayons as a child? What do you remember about them?",
        "Why do you think people feel such a strong attachment to certain colors or old products?",
        "Can you think of another company that succeeded by using skills it already had in a new way?",
        "How important is a good product name? Think of a name you find especially memorable.",
        "If you could name a new crayon color, what would you call it and why?"
      ]
    },
    {
      "c": 1,
      "l": 0,
      "d": "2026-12-22",
      "a": [
        "bank",
        "coins"
      ],
      "t": "Two Islamic Banks in Dubai Plan to Become One",
      "src": "Based on reporting by TradeArabia and Gulf News.",
      "p": [
        "On Saturday, December 19, 2026, a big bank in Dubai held an important meeting. The bank is Dubai Islamic Bank, or DIB. At the meeting, its shareholders said yes to a big plan. DIB wants to acquire another bank called Emirates Islamic.",
        "What is a shareholder? A shareholder is a person or a company that owns a small part of a business. Each small part is called a share. Shareholders usually vote on very big changes.",
        "Today, Emirates Islamic belongs to a larger bank called Emirates NBD. Under the plan, DIB will take all of Emirates Islamic. But DIB will not pay for it with cash.",
        "Instead, the deal is a share swap. In a swap, you give one thing and you get something else back. Emirates NBD will give all its Emirates Islamic shares to DIB. In return, it will get about 3.5 billion new DIB shares.",
        "For every one share of Emirates Islamic, Emirates NBD gets 0.642 of a new DIB share. After the deal, Emirates NBD will own about 32.5% of DIB.",
        "When two companies become one, people often call it a merger. A bigger bank can serve more customers. DIB says that, after the deal, the group will be the second-largest listed Islamic banking group in the world by size. Listed means its shares are sold on a stock market.",
        "The deal is not finished yet. It still needs approval from the UAE's central bank and from the Capital Market Authority. These groups watch over banks and markets. No finish date has been announced.",
        "This news shows two ways a bank can grow. It can grow slowly by finding new customers. Or it can grow quickly by joining with another bank."
      ],
      "tb": [
        {
          "t": "The Deal in Numbers",
          "h": [
            "Item",
            "Number"
          ],
          "r": [
            [
              "Part of Emirates Islamic DIB will own",
              "100%"
            ],
            [
              "New DIB shares for each Emirates Islamic share",
              "0.642"
            ],
            [
              "New DIB shares for Emirates NBD",
              "about 3.5 billion"
            ],
            [
              "Emirates NBD's part of DIB after the deal",
              "32.5%"
            ],
            [
              "DIB's share capital before → after",
              "AED 7.24 billion → AED 10.73 billion"
            ]
          ],
          "n": "The deal still needs approval before it is complete."
        }
      ],
      "v": [
        "shareholder",
        "acquire",
        "swap",
        "merger",
        "approval"
      ],
      "q": [
        "What did DIB's shareholders say yes to on December 19?",
        "What is a shareholder, in your own words?",
        "How will DIB pay for Emirates Islamic?",
        "What does a share swap mean?",
        "Who still needs to give approval before the deal is finished?"
      ],
      "f": [
        "Do you know any banks in Kuwait or the Gulf that joined together? What happened?",
        "Why do you think a bank might prefer a share swap instead of paying cash?",
        "Is it better for a bank to grow slowly or quickly? Why?",
        "Would you like to bank with a very big bank or a small bank? Why?",
        "How might customers feel when their bank becomes part of another bank?"
      ]
    },
    {
      "c": 2,
      "l": 1,
      "d": "2026-12-22",
      "a": [
        "globe",
        "jar"
      ],
      "t": "Dongzhi: Dumplings and Sweet Rice Balls on the Longest Night",
      "src": "Based on reporting by China Highlights, Office Holidays and Wikipedia.",
      "p": [
        "Today, 22 December 2026, millions of families in China and other parts of East Asia are celebrating Dongzhi. The name is often translated as \"the arrival of winter\", and the festival falls on the winter solstice, the shortest day and longest night of the year in the northern half of the world.",
        "For many people, Dongzhi feels like a small new year. It is a time to go home, sit around a warm table and spend the evening with parents, grandparents and children. In fact, some older people say they become one year older after the Dongzhi meal, not at the start of the new year.",
        "Food is at the centre of the day, and what people eat depends on where they live. In northern China, where winters are very cold, families eat dumplings. Making them is a group activity: one person rolls the dough, another adds the meat or vegetable filling, and everyone helps to fold and pinch the edges.",
        "An old saying in the north tells people to eat dumplings on Dongzhi so that their ears will not freeze. Some dumplings are even shaped a little like ears. Hot mutton soup is another popular dish on this cold night.",
        "In southern China, the favourite food is tangyuan. These are small, round balls made from sticky rice flour and cooked in a sweet soup. Some are plain and white, while others are filled with black sesame, red bean or peanut paste.",
        "The round shape of tangyuan is important. A circle has no beginning and no end, so the balls symbolize a complete family. The name also sounds similar to the Chinese word for reunion, which makes them a perfect dish for a family evening. In some homes, every person must eat at least one.",
        "Neighbouring places have their own customs. In Taiwan, families eat tangyuan and steam layered rice cakes shaped like animals such as chickens, ducks and sheep. In Korea, the day is sometimes called \"little new year\", and people eat a red bean porridge with small rice balls inside.",
        "In northern China, Dongzhi also starts a fun winter countdown. People divide the next 81 days into nine periods of nine days. When the last period ends, spring is expected. Until then, the warm kitchen, the shared dumplings and the bowls of sweet soup help everyone through the coldest weeks."
      ],
      "v": [
        "solstice",
        "dumpling",
        "symbolize",
        "reunion",
        "porridge"
      ],
      "q": [
        "What does the name Dongzhi mean, and why does the festival fall on 22 December this year?",
        "Why do some older people say they become one year older at Dongzhi?",
        "How is the Dongzhi food in northern China different from the food in southern China?",
        "What does the round shape of tangyuan symbolize?",
        "What do people in Korea eat on this day?"
      ],
      "f": [
        "Do you have a special dish that your family makes together? Who does each job?",
        "Why do you think round shapes are often linked with family and togetherness?",
        "Is there a time of year when your family always gathers? What do you do?",
        "How do people in your country stay warm and happy during the cold months?",
        "Would you like to try making dumplings or tangyuan? Which one, and why?"
      ]
    },
    {
      "c": 3,
      "l": 2,
      "d": "2026-12-22",
      "a": [
        "beans",
        "cup"
      ],
      "t": "Three Cups and a Blessing: The Ethiopian Coffee Ceremony",
      "src": "Based on reporting by Barista Magazine and Atlas Obscura.",
      "p": [
        "In many Ethiopian homes, coffee is not something people grab in a paper cup and drink on the way to work. Instead, it is the centre of a slow, friendly ceremony that can last around two hours. Families often hold it to welcome guests, and some households prepare it more than once a day.",
        "The ceremony usually begins before any coffee appears. The host, traditionally a woman of the house, spreads fresh grass and flowers on the floor and lights incense such as frankincense. The sweet smoke fills the room and tells everyone that something special is about to happen.",
        "Next comes the roasting. The host washes raw green beans and shakes them in a flat iron pan over a small fire. Slowly they turn brown, then dark and shiny as their oils rise to the surface. When they start to crack, the host carries the hot pan around the room so that every guest can enjoy the rich aroma.",
        "The roasted beans are then crushed by hand with a mortar and pestle. This takes effort, but it means the coffee is as fresh as possible. The powder goes into a jebena, a clay pot with a round body and a long, thin neck, where it is boiled with water.",
        "The jebena is cleverly designed. Its narrow neck helps the drink cool a little and keeps most of the grounds at the bottom. A small bundle of grass or horsehair in the spout works as a simple filter, so very little sediment reaches the cups.",
        "Pouring is a skill in itself. The host lifts the pot high and fills a row of small cups without handles in one smooth, steady stream. Most people add a generous spoonful of sugar, and the coffee is often served with a snack such as freshly made popcorn.",
        "Guests are expected to stay for three rounds, all brewed from the same grounds. The first, called abol, is the strongest and is a time for greetings and news. The second, tona, is lighter, and the conversation becomes more relaxed. The third and mildest round is baraka, a word that means \"blessing.\"",
        "Leaving before the third cup can seem impolite, because it suggests you are turning down the blessing. For this reason, people rarely rush. The ceremony is less about the drink itself and more about the ritual of sitting together, sharing stories and showing hospitality.",
        "Arabic speakers may notice familiar ideas here. Just like serving Arabic coffee from a dallah, the Ethiopian ceremony shows that the way you offer a cup can matter as much as what is inside it."
      ],
      "v": [
        "ceremony",
        "aroma",
        "sediment",
        "ritual",
        "hospitality",
        "blessing"
      ],
      "q": [
        "Why do you think the Ethiopian coffee ceremony takes so long?",
        "What does the host do to prepare the room before the coffee is made?",
        "How does the shape of the jebena help make a better drink?",
        "What are the names of the three rounds, and how are they different?",
        "Why might it seem impolite to leave before the third cup?"
      ],
      "f": [
        "Is there a ritual in your family that is more about being together than about the food or drink?",
        "How is the Ethiopian ceremony similar to, or different from, serving Arabic coffee to guests?",
        "Would you prefer coffee prepared slowly by hand or quickly by a machine? Why?",
        "Do you think busy modern life makes traditions of hospitality harder to keep? Explain.",
        "If a visitor came to your home for the first time, how would you welcome them?"
      ]
    },
    {
      "c": 4,
      "l": 0,
      "d": "2026-12-22",
      "a": [
        "satellite",
        "globe"
      ],
      "t": "A Tall Tower Catches a Giant Rocket",
      "src": "Based on reporting by SpacePolicyOnline, Teslarati and Nacionale.",
      "p": [
        "On Monday, December 21, 2026, the company SpaceX launched its giant Starship rocket from Texas in the United States. It was the sixteenth test flight of this huge rocket.",
        "Starship has two parts. The bottom part is a big booster. It pushes the rocket up into the sky. The top part is called the Ship. It flies on into space.",
        "The launch was planned for Sunday, December 20. But workers found a fuel leak in the equipment on the ground, so the team stopped and waited one more day. On Monday afternoon, the rocket finally took off.",
        "About six and a half minutes after the launch, the booster came back to the launch site. Two big metal arms on a tall tower caught it in the air. This was the first catch for this new, bigger kind of booster.",
        "The Ship went into orbit around the Earth. It carried 24 Starlink satellites. These satellites help people get fast internet, even in places far from cities.",
        "SpaceX also wants to catch the Ship with the tower. It did this once before, on its last test flight in November. The new catch is planned for Tuesday, December 22, almost one day after the launch. The Ship can only come back if all its systems work well. If not, it will come down in the ocean.",
        "Why does SpaceX want to catch its rockets? Old rockets fall into the sea and are lost. A rocket that comes back can fly again, and this can make space travel much cheaper.",
        "If the Ship is caught too, SpaceX says it will be a first: both parts of one big space rocket will come home safely from the same flight. Many people around the world are watching and waiting."
      ],
      "v": [
        "rocket",
        "booster",
        "launch",
        "orbit",
        "tower"
      ],
      "q": [
        "When did Starship take off?",
        "What are the two parts of Starship called?",
        "Why did the team wait one more day?",
        "What caught the booster when it came back?",
        "What did the Ship carry into space?"
      ],
      "f": [
        "Would you like to watch a rocket launch? Why or why not?",
        "Why is it better to use a rocket again and again?",
        "How do satellites help us in our daily life?",
        "Would you like to travel to space one day? Where would you go?",
        "What other things do people use again instead of throwing them away?"
      ]
    },
    {
      "c": 5,
      "l": 1,
      "d": "2026-12-22",
      "a": [
        "tablet",
        "globe"
      ],
      "t": "Claude Learns to Type What You Say",
      "src": "Based on reporting by Anthropic's Claude changelog, 9to5Mac and The Neuron.",
      "p": [
        "On December 17, 2026, the AI company Anthropic added a new feature called Quick Write to its Claude desktop app. It lets people dictate text into almost any program on their computer, such as an email app, a document or a chat window. The feature is still in beta, which means it is an early test version that may change.",
        "Using it is simple. First, you turn on an option called \"Dictate anywhere\" in the app's settings. Then you hold down a shortcut key and start speaking. On a Mac, this is the right Command key, and on Windows and Linux, it is the right Ctrl key. Your words appear wherever your cursor is.",
        "Quick Write does more than copy your words. A cleanup setting, which is on by default, lets you correct yourself in the middle of a sentence. For example, if you say, \"Let's meet at 3, actually, make it 4,\" the app types only \"Let's meet at 4.\" People who want their exact words can switch this setting off.",
        "The tool can also help you write. On a Mac, holding two keys together asks Claude to draft a reply for you. You can also select some text and ask Claude to make it shorter.",
        "Anthropic also added many new languages. Dictation now works in 60 languages instead of 23, and Claude's voice mode now works in 50 languages instead of 15. However, all languages other than English are still being tested.",
        "On the same day, the company started testing live translation on iPhone and Android phones for paying users. Two people who speak different languages put one phone between them and take turns speaking. Claude shows each translation on the screen and reads it out loud.",
        "Privacy is an important question with any voice tool. Anthropic says Quick Write does not take screenshots or keep recordings of your voice. However, it does save your requests and your cleaned-up text in written form. The feature is available on both free and paid plans.",
        "For English learners, a tool like this can be useful practice. If the computer writes your sentence correctly, your pronunciation is probably clear. Still, it is wise to read the text carefully before you send it, because AI can make mistakes."
      ],
      "v": [
        "dictate",
        "shortcut",
        "cursor",
        "draft",
        "translation",
        "beta"
      ],
      "q": [
        "Have you ever used voice typing on your phone or computer? How well did it work?",
        "Is it faster for you to type or to speak? Why?",
        "What does the cleanup setting in Quick Write do?",
        "Would you prefer the app to write your exact words or a cleaned-up version? Why?",
        "How does the live translation feature help two people who speak different languages?"
      ],
      "f": [
        "Do you think voice tools will replace keyboards one day? Why or why not?",
        "Would you feel comfortable letting an app listen to your voice all day? What would worry you?",
        "How could dictation help you practise your English pronunciation?",
        "In what situations could live translation be very helpful, for example when travelling?",
        "What kinds of mistakes do you think an AI might make when it turns speech into text?"
      ]
    },
    {
      "c": 0,
      "l": 0,
      "d": "2026-12-23",
      "a": [
        "box",
        "gear"
      ],
      "t": "Hershey: How a Candy Maker Built a Chocolate Town",
      "src": "Based on reporting by History.com and Biography.com.",
      "p": [
        "Milton Hershey was born in 1857 on a farm in Pennsylvania, in the United States. His family did not have much money. He left school when he was still a young teenager.",
        "As a boy, Milton worked for a candy maker in the city of Lancaster. There, he learned how to cook sugar and make sweets. He loved the work and wanted his own shop.",
        "In 1876, he borrowed money and opened a candy shop in Philadelphia. The shop did not do well, and after a few years it closed. Milton tried again in other cities, but he failed again.",
        "Then he went back to Lancaster and started making caramel. This time, people loved his sweets. His caramel company grew fast, and by 1894 its sales were more than one million dollars a year.",
        "In 1893, Milton visited a big fair in Chicago. He saw German machines that made chocolate, and he bought some. He believed chocolate was the future.",
        "In 1900, he sold his caramel company for one million dollars. That same year, he started selling a milk chocolate bar for just five cents. Many families could buy it. In 1907, he added small chocolates called Kisses. Today, each one comes in a shiny silver wrapper.",
        "Milton built a big factory on farmland in Pennsylvania. He also built houses, shops and parks for his workers. The town took his name: Hershey.",
        "In 1909, Milton and his wife, Catherine, opened a school for orphan boys. Today, the Milton Hershey School still helps children. Milton died in 1945, but his chocolate is still everywhere."
      ],
      "v": [
        "candy",
        "fail",
        "caramel",
        "wrapper",
        "orphan"
      ],
      "q": [
        "What happened to Milton's first candy shop in Philadelphia?",
        "What sweet did Milton make in Lancaster that made his company successful?",
        "What did Milton buy at the fair in Chicago in 1893?",
        "How much did his first milk chocolate bar cost?",
        "What did Milton build for his workers, and what did he open with his wife in 1909?"
      ],
      "f": [
        "Milton failed many times before he succeeded. Why do you think he did not give up?",
        "Have you ever tried something again after you failed? What happened?",
        "Why do you think a cheap chocolate bar was a good idea for a new company?",
        "Would you like to live in a town built around one company? Why or why not?",
        "What is your favourite sweet or chocolate, and when do you usually eat it?"
      ]
    },
    {
      "c": 1,
      "l": 1,
      "d": "2026-12-23",
      "a": [
        "bank",
        "chart"
      ],
      "t": "The Bank of England Surprises Markets by Holding Rates at 4%",
      "src": "Based on reporting by ITV News and Reuters, and the Bank of England's December 2026 Monetary Policy Summary.",
      "p": [
        "On Thursday, 17 December, the Bank of England surprised many traders. It kept its main interest rate, called Bank Rate, at 4%. Most investors had expected a small hike to 4.25%, so the British pound fell after the news.",
        "The choice was very close. Nine people sit on the Bank's Monetary Policy Committee, the group that sets the rate. Five voted to hold, while four wanted a rise of a quarter of a percentage point.",
        "Why did the Bank pause? The main reason is energy. Oil and gas prices jumped earlier this year. Since November, however, Brent oil has dropped by about 23%, and wholesale gas in the UK by about 18%.",
        "Cheaper energy changed the Bank's forecast. In November, it expected inflation to climb to almost 5% next year. Now it thinks prices will peak at around 4% in mid-2027. In November, prices were 3.6% higher than a year earlier.",
        "That is still far above the Bank's 2% target, and household energy bills will rise in January. So the Bank made no promise that rates will stay the same. Its minutes say another rise is possible as soon as February.",
        "The decision matters for families with loans. Some homeowners have a tracker mortgage, whose rate follows Bank Rate, so their payments did not increase. Many others must renew fixed-rate deals soon, while average mortgage rates of close to 6% are slowly falling.",
        "Britain is not alone. In the same week, the European Central Bank raised its rate to 2.75%, while Norway and Sweden kept their rates unchanged. Each central bank studies its own prices before it acts.",
        "The next decision in London is due on 4 February 2027. Until then, the Bank will watch energy prices, wages and shop prices. Its careful choice shows that a central bank does not follow a fixed plan; it reacts to new information."
      ],
      "v": [
        "hike",
        "committee",
        "wholesale",
        "peak",
        "renew"
      ],
      "q": [
        "What did most investors expect the Bank of England to do on 17 December?",
        "How did the nine members of the Monetary Policy Committee vote?",
        "How much have oil and wholesale gas prices fallen since the Bank's November meeting?",
        "How did the Bank change its forecast for inflation in 2027?",
        "Why did homeowners with a tracker mortgage not see higher payments this month?"
      ],
      "f": [
        "Do you think it is better for a central bank to act quickly or to wait for more information? Why?",
        "How do changes in energy prices affect the prices of other things you buy?",
        "If you took a loan, would you prefer a fixed rate or a rate that moves with the central bank? Why?",
        "Why do you think a 2% inflation target is so common among central banks?",
        "Have you noticed prices changing in your country this year? Which ones?"
      ],
      "tb": [
        {
          "t": "Bank of England: Key Numbers (December 2026)",
          "h": [
            "Item",
            "Figure"
          ],
          "r": [
            [
              "Bank Rate",
              "4%"
            ],
            [
              "Committee vote (hold vs. rise)",
              "5–4"
            ],
            [
              "Inflation, November 2026",
              "3.6%"
            ],
            [
              "Inflation target",
              "2%"
            ],
            [
              "Expected inflation peak (mid-2027)",
              "about 4%"
            ],
            [
              "Fall in Brent oil since November",
              "about 23%"
            ],
            [
              "Fall in UK wholesale gas since November",
              "about 18%"
            ]
          ],
          "n": "Source: Bank of England Monetary Policy Summary, 17 December 2026."
        }
      ]
    },
    {
      "c": 2,
      "l": 2,
      "d": "2026-12-23",
      "a": [
        "globe",
        "jar"
      ],
      "hide": true,
      "t": "Night of the Radishes: Oaxaca's One-Evening Art Show",
      "src": "Based on reporting by Smithsonian Magazine and Mexico News Daily.",
      "p": [
        "Every year on December 23, the main square of Oaxaca, a city in southern Mexico, fills with an unusual kind of art. Instead of paint or stone, the artists work with radishes. The event is called Noche de Rábanos, or the Night of the Radishes, and it has become one of the most cheerful dates on the local holiday calendar.",
        "The custom grew out of the busy Christmas market. Long ago, local farmers and vendors wanted their vegetables to stand out from everyone else's. To catch the eye of shoppers, some of them carved their oversized radishes into small figures, and the idea gradually spread from stall to stall.",
        "In 1897 the city turned this market habit into an official competition, and the contest has continued ever since. That means the tradition is now well over a century old.",
        "These are not the tiny radishes you find in a salad. The city grows them specially in a field outside town, and some reach half a metre or even more in length. They are grown for show rather than for the kitchen, and the city oversees how they are planted and shared out. A few days before the contest, each competitor collects a share of the harvest.",
        "Carving them is demanding work. Artists take advantage of the bright red skin and the white flesh inside to add colour and detail, cutting away the skin in some places and leaving it in others. Competitors of every age and skill level take part, from children to experienced craftspeople. A single intricate scene can need hundreds of radishes.",
        "The finished displays show village markets, musicians, dancers, animals, Christmas scenes and moments from everyday Oaxacan life. There are traditional and free-style categories, groups for different ages, and separate sections for figures made from dried flowers and corn husks. The winning entry in each main category earns a prize of roughly 1,500 US dollars.",
        "Large crowds of spectators queue patiently to walk past the stands. Families arrive early, children point at the strangest creations, and some visitors travel long distances just to see them.",
        "There is one catch: radishes do not last. Soon after they are cut, they start wilting and losing their shape, so the whole exhibition survives for only a few hours.",
        "Perhaps that is part of the charm. Like a winter fireworks show, the Night of the Radishes is beautiful precisely because it disappears so quickly."
      ],
      "v": [
        "carve",
        "vendor",
        "intricate",
        "spectator",
        "wilt"
      ],
      "q": [
        "Why did market sellers first start carving radishes?",
        "When did the radish carving become an official competition?",
        "Where are the contest radishes grown, and how big can they get?",
        "How do artists use the colours of the radish in their work?",
        "Why can the display be seen for only a few hours?"
      ],
      "f": [
        "Is there a market or festival in your country where sellers decorate their goods to attract customers?",
        "Would you enjoy spending hours on art that disappears the same night? Why or why not?",
        "What food from your culture could be turned into an art form?",
        "Why do you think people travel long distances to see local festivals like this one?",
        "Which winter or end-of-year family tradition do you enjoy most, and why?"
      ]
    },
    {
      "c": 3,
      "l": 0,
      "d": "2026-12-23",
      "a": [
        "cup",
        "beans"
      ],
      "t": "A Colombian Coffee Farmer Becomes World AeroPress Champion",
      "src": "Based on reporting by Daily Coffee News, Agronegocios and Secret Mexico City.",
      "p": [
        "A coffee farmer from Colombia is now a world champion. Her name is Derlin Roa. She won the 2026 World AeroPress Championship in Mexico City. The final was on December 6, and coffee news websites shared more details this week.",
        "The AeroPress is a small plastic coffee maker. You put ground coffee and hot water inside it. Then you press the water through a paper filter. It is cheap, light and easy to carry.",
        "This competition is very big. The season started with nearly 8,000 people from more than 60 countries. They took part in over 230 smaller events before the world final.",
        "In the final round, everyone used the same coffee beans. The beans were a special Gesha coffee from a farmer in Mexico. The judges tasted every cup and chose the best one.",
        "Akira Kato from the United States came second. Douglas Carranza Hernández from El Salvador came third.",
        "Derlin Roa comes from Huila, a coffee region in the south of Colombia. Her father is a coffee farmer. She started working with coffee in 2014. She won the Colombian AeroPress title in 2019 and again in 2026.",
        "Today she and her husband, Diego Campos, have a coffee farm called Diamante Coffee Farm. It is near the town of Garzón, in Huila. They also run a café. Her husband is a champion too. He won the World Barista Championship in 2021.",
        "Her win shows that a coffee farmer can also make a wonderful cup. She knows coffee from the plant on the farm to the drink in your hand."
      ],
      "v": [
        "champion",
        "competition",
        "judge",
        "filter",
        "region"
      ],
      "q": [
        "Where did the 2026 World AeroPress Championship final take place?",
        "What is an AeroPress, and how do you make coffee with it?",
        "How many people started the AeroPress season, and from how many countries?",
        "Who came second and third in the final?",
        "What do Derlin Roa and her husband do in Colombia?"
      ],
      "f": [
        "Have you ever made coffee at home? What did you use?",
        "Would you like to be a judge in a coffee competition? Why or why not?",
        "Why do you think a coffee farmer can be a very good barista?",
        "Which coffee competitions or festivals would you like to visit?",
        "Is there a famous coffee shop or café in your city? What makes it special?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-23",
      "a": [
        "globe",
        "chart"
      ],
      "t": "A New Tool Predicts the White Trails Behind Planes",
      "src": "Based on reporting by the University of Exeter and Scientific Frontline.",
      "p": [
        "On a cold, clear day you may see long white lines behind planes. These lines are called contrails. On 22 December 2026, the University of Exeter in the UK said its scientists have built a new tool that can predict when these trails will form.",
        "A contrail is a thin cloud made of ice. The hot exhaust from a jet engine contains water vapour. When it meets the freezing air high above the ground, often colder than minus 40 degrees Celsius, the water quickly turns into tiny ice crystals.",
        "Most contrails disappear within minutes. But in very wet air they can stay for hours and spread into wide, thin clouds. These clouds trap heat that is leaving the Earth. Contrails are thought to cause about 57 percent of the warming effect of flying.",
        "The new model needs only two kinds of information: the humidity of the air and the air pressure, which shows how high up the air is. It does not even need to know how high the planes are flying.",
        "The team trained it with weather records and more than 50,000 contrails seen in satellite images over the United States in 2019 and 2020. The model correctly found the levels where most contrails form, near the usual altitude of passenger jets. When it predicted a contrail, it was right about 83 percent of the time.",
        "One day, airlines could move some flights a little higher or lower to avoid the wettest air. But changing a route can add 0.5 to 2 percent to a flight's time and fuel, so forecasts must be accurate.",
        "The researchers admit the tool has limits. It learned only from American data, so it must be trained again for other regions. It also predicts whether a contrail will form, not how long it will last. The lead researcher, Dr Daniel Williams, said airlines will not use it yet, but called the study a step towards that goal.",
        "The study appeared in the journal Atmospheric Chemistry and Physics. Air travel is expected to grow by about 5 percent a year, so the team hopes better forecasts will help planes leave fewer warming clouds behind."
      ],
      "v": [
        "contrail",
        "exhaust",
        "humidity",
        "trap",
        "predict",
        "altitude"
      ],
      "q": [
        "What is a contrail, and how does it form?",
        "Why are some contrails more harmful to the climate than others?",
        "What two kinds of information does the new model use?",
        "What data did the team use to train the model?",
        "Why won't airlines use the model yet?"
      ],
      "f": [
        "Have you ever noticed contrails in the sky? What did you think they were?",
        "Would you accept a slightly longer flight if it helped the climate? Why or why not?",
        "Why do you think scientists need a special model instead of a normal weather forecast?",
        "Air travel is growing quickly. What are some other ways to make flying cleaner?",
        "How do you think the weather in the Gulf might affect when contrails form?"
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-23",
      "a": [
        "robot",
        "book"
      ],
      "t": "Why Does a Chatbot Forget? Context Windows and Memory Explained",
      "src": "Based on reporting by IBM, TechTarget and Anthropic.",
      "p": [
        "Have you ever had a long chat with an AI assistant and noticed that it forgot something you said at the start? This is not rudeness. It comes from two ideas that people often confuse: the context window and memory.",
        "A chatbot does not read words the way we do. It breaks text into small pieces called tokens. A token can be a whole word, part of a word or a single character. IBM estimates that one English word equals roughly one and a half tokens, although this varies by model and language.",
        "The context window is the number of tokens a model can consider at one time. IBM describes it as the model's working memory: anything inside the window is visible, and anything outside it does not exist for the model. Your questions, its replies, uploaded files and hidden instructions all share this space.",
        "Early models handled only a few thousand tokens, while many today accept hundreds of thousands, and some go beyond a million. Even so, a very long chat can fill the window. When that happens, older parts may be truncated or summarized, so early details quietly disappear.",
        "Size is not everything. Researchers have found that models pay most attention to the beginning and end of a long text and may overlook facts buried in the middle. TechTarget adds that when information falls outside the window, answers can become incomplete or inaccurate.",
        "Memory is a separate feature. Some assistants can now retain useful facts between conversations, such as your job or a project you are working on. Anthropic says Claude keeps these as short topic files that users can read, edit or delete, and that memory can be paused or reset.",
        "This persistent memory is convenient, but think about what you share. Anthropic says sensitive topics such as health are excluded by default. Still, it is wise never to type passwords, ID numbers or private details about other people.",
        "A few habits help. Start a new chat when you change topics, put key instructions at the beginning, and repeat important details in long conversations. For a big document, ask the AI to work on one section at a time.",
        "In short, the context window is a chatbot's short-term focus, while memory is its notebook. Knowing the difference explains why AI sometimes forgets and how to keep it on track."
      ],
      "v": [
        "token",
        "context",
        "truncate",
        "retain",
        "persistent",
        "summarize"
      ],
      "q": [
        "What is a token, and roughly how many tokens does one English word use?",
        "How does IBM describe the context window, and what shares the space inside it?",
        "What can happen to the early parts of a very long conversation?",
        "Why might a model miss a fact that appears in the middle of a long text?",
        "How is memory different from the context window, and what can users do with their saved memories?"
      ],
      "f": [
        "Have you ever noticed an AI tool forgetting something you told it? What happened?",
        "Would you turn on a memory feature in a chatbot? Why or why not?",
        "What kinds of personal information do you think people should never share with an AI assistant?",
        "How is a chatbot's context window similar to or different from your own short-term memory?",
        "Which of the habits in the article could you use when you study or work with AI?"
      ]
    },
    {
      "c": 0,
      "l": 1,
      "d": "2026-12-24",
      "a": [
        "box"
      ],
      "t": "Hallmark: Two Shoeboxes, a Fire and the First Gift Wrap",
      "src": "Based on Hallmark's official company history and reporting by KCUR (Kansas City Public Radio), Mental Floss, History Nebraska, WARC and The Henry Ford museum.",
      "p": [
        "In 1910, an 18-year-old named Joyce Clyde Hall stepped off a train in Kansas City, in the American state of Missouri. He carried two shoeboxes full of picture postcards. He was so short of money that he could not pay for a horse-drawn cab to the YMCA, where he planned to stay.",
        "Hall came from the small town of Norfolk, Nebraska, where he and his brothers had started a postcard company. In Kansas City, he sold postcards wholesale to shops, and his older brother Rollie soon joined him. They called their young company Hall Brothers.",
        "Then disaster struck. On January 11, 1915, a fire destroyed their office and their whole inventory. The brothers saved only their safe, and they were left with a debt of $17,000. Instead of giving up, they took out a loan and bought an engraving company so that they could make their own designs.",
        "The brothers also began selling greeting cards that came with envelopes, such as Christmas cards and valentines. Soon they were printing their own cards, and this change gave the company a new direction for the future.",
        "One of their most famous ideas came by accident. During the busy Christmas season of 1917, their shop ran out of red, green and white tissue paper for wrapping presents. Back then, many people wrapped gifts in plain brown paper, newspaper or cloth. Rollie found some colorful French paper that was meant to line envelopes, put it next to the cash register, and it sold quickly.",
        "The brothers saw an opportunity. About two years later, they began designing and printing their own patterned gift wrap. Today, Hallmark says that this is how modern wrapping paper was invented.",
        "In 1928, the Hallmark name began to appear on the back of every card, and the company became the first card maker to advertise across the whole country. In 1944, it introduced its famous slogan about caring enough to send the very best. In 1951, it sponsored a Christmas Eve TV show that started the long-running Hallmark Hall of Fame series, and in 1954 the company changed its name to Hallmark.",
        "The holidays kept inspiring new products. In 1973, Hallmark sold its first Keepsake Ornaments: six glass balls and 12 small figures made of yarn. More than a century after it began, the company is still based in Kansas City, and its story still starts with a young man and two shoeboxes."
      ],
      "v": [
        "inventory",
        "debt",
        "invent",
        "ornament",
        "slogan"
      ],
      "q": [
        "How old was Joyce Clyde Hall when he arrived in Kansas City, and what did he bring with him?",
        "What happened to the brothers' business on January 11, 1915?",
        "What new kind of product did the brothers start selling besides postcards?",
        "How did a shortage of tissue paper in 1917 lead to modern gift wrap?",
        "What were Hallmark's first Keepsake Ornaments in 1973 made of?"
      ],
      "f": [
        "Would you keep going after losing everything in a fire, like the Hall brothers did? Why or why not?",
        "Do you prefer to send paper cards or digital messages for special occasions? Why?",
        "How do people in your family usually wrap gifts?",
        "Can you think of another great idea that came by accident?",
        "What makes a company slogan easy to remember? Share one you like."
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-24",
      "a": [
        "bank",
        "coins"
      ],
      "t": "Your Salary, Your Card: Kuwait's New Rules for Workers' Bank Accounts",
      "src": "Based on reporting by the Arab Times, Times Kuwait, Gulf News, People Matters and Wefaq Law.",
      "p": [
        "Every month, a large number of workers in Kuwait's private sector receive their salary in a bank account. On 21 December 2026, local newspapers reported new instructions from the Central Bank of Kuwait. Their aim is to make sure that the money in each salary account is controlled by the worker and by nobody else.",
        "The main rule is simple. An employer may not hold a worker's bank card, know the worker's banking passwords, or control the worker's salary. Banks, too, may not give cards, PINs or one-time passwords to employers or to any other third party.",
        "The rules also change how accounts are opened. In the past, a company representative, often called a mandoub, could handle the paperwork for many workers at once. This is no longer allowed. Banks must verify each worker's identity directly, and the phone number registered on the account must belong to the worker.",
        "New cards will be handed over in an inactive state, and only the account holder can switch them on. If a bank checks identities at a workplace, at least two bank employees must deal with the worker in person. Workers will also be able to block a card by themselves, without asking their employer.",
        "A second set of measures starts on 31 December 2026, and it uses two thresholds. It covers employees who earn KD 300 a month or less, and it applies to any withdrawal, transfer or payment of KD 25 or more. Such transactions will need two-factor authentication: the worker must confirm them with a second step, such as a code sent to their own phone. Salary deposits do not need this extra check.",
        "Banks will also watch for warning signs. One sign is when 80% or more of a salary leaves the account within 72 hours in at least two of the last three pay cycles. Another is when 50% or more is sent to the employer or a related party within 72 hours. If such signs appear, the bank must review the worker's transactions from the previous six months.",
        "These steps are part of the Kuwait Wage Protection and Payment System, or KWPS, which the central bank launched on 28 September 2026 and which some reports say will be fully in use during 2027. It is a central electronic platform that carries private-sector salaries through local banks. It follows ISO 20022, a global standard for payment messages, and it is the third system in the second phase of Kuwait's national payments project.",
        "For banks, the new rules mean more checks and more paperwork, including monthly reports to the central bank. For workers such as drivers, technicians, barbers and restaurant staff, the message is much clearer: the salary is yours, the card is yours, and your consent is needed before your money moves."
      ],
      "v": [
        "salary",
        "verify",
        "threshold",
        "withdrawal",
        "authentication",
        "consent"
      ],
      "q": [
        "What is the main aim of the new instructions from the Central Bank of Kuwait?",
        "Why is a company representative (mandoub) no longer allowed to open accounts for workers?",
        "What happens to a new bank card before the worker can use it?",
        "Which workers and which transactions are covered by the two-factor authentication rule that starts on 31 December 2026?",
        "Name one warning sign that banks will watch for in salary accounts."
      ],
      "f": [
        "How do you usually receive your salary or pocket money, and who controls it?",
        "Do you use two-factor authentication for your bank or email? Do you find it helpful or annoying?",
        "Why do you think it is important that the phone number on a bank account belongs to the account holder?",
        "Would you ever share your bank card or PIN with another person? Why or why not?",
        "What other simple steps can people take to keep their money and bank accounts safe?"
      ],
      "tb": [
        {
          "t": "Key numbers in Kuwait's new salary account rules",
          "h": [
            "Rule",
            "Number"
          ],
          "r": [
            [
              "Monthly salary covered by the two-factor rule",
              "KD 300 or less"
            ],
            [
              "Transactions that need two-factor authentication",
              "KD 25 or more"
            ],
            [
              "Start date of the two-factor rule",
              "31 December 2026"
            ],
            [
              "Warning sign: share of salary leaving the account",
              "80% or more within 72 hours"
            ],
            [
              "Warning sign: share sent to the employer",
              "50% or more within 72 hours"
            ],
            [
              "Period a bank reviews when it sees warning signs",
              "Previous 6 months"
            ],
            [
              "KWPS launch date",
              "28 September 2026"
            ]
          ],
          "n": "Figures as reported by Times Kuwait, Wefaq Law and Gulf News."
        }
      ]
    },
    {
      "c": 2,
      "l": 0,
      "d": "2026-12-24",
      "a": [
        "book",
        "globe"
      ],
      "hide": true,
      "t": "Iceland's Christmas Book Flood",
      "src": "Based on reporting by NPR, Visit Iceland and Penguin Books.",
      "p": [
        "Today is 24 December. In Iceland, families have their big Christmas celebration on this evening. Many families there have a special and quiet custom. They give each other books.",
        "People in Iceland call this custom Jólabókaflóð. In English, the name means \"the Christmas book flood\". A flood is a lot of water. Here, it means a lot of new books at the same time.",
        "The flood starts in the autumn. Publishers bring out many new books before the holidays. In the past, most books in Iceland were sold in these few months.",
        "Every year, a free catalogue of new books goes to homes across the country. It is called Bókatíðindi. Families look through it and choose gifts for each other. Many of the books are hardbacks.",
        "On the evening of 24 December, families eat a big dinner together. After dinner, they open their presents. Very often, at least one present is a book.",
        "Then the best part begins. People sit down with their new books and read late into the night. Some read by the light of a candle. Many keep a box of chocolates next to them. A popular drink is malt and appelsín, a mix of a malt drink and orange soda.",
        "Icelanders love books all year. In 2023, three out of four people aged 16 and over said they had read or listened to a book in the past twelve months.",
        "Today, people in other countries enjoy this idea too. A good book, a warm room and some chocolate can make a very happy winter evening."
      ],
      "v": [
        "flood",
        "gift",
        "catalogue",
        "publisher",
        "candle"
      ],
      "q": [
        "What does the name Jólabókaflóð mean in English?",
        "When do publishers in Iceland bring out many new books?",
        "What is Bókatíðindi, and how do families use it?",
        "What do families do after dinner on 24 December?",
        "What do people eat and drink while they read?"
      ],
      "f": [
        "Do you like to get books as gifts? Why or why not?",
        "What was the last book you read?",
        "Where and when do you like to read best?",
        "What special things does your family do on holidays?",
        "Would you like to try a book evening with your family? What would you read?"
      ]
    },
    {
      "c": 3,
      "l": 1,
      "d": "2026-12-24",
      "a": [
        "cup",
        "beans"
      ],
      "t": "Turkish Coffee: Fine Powder, Slow Heat and Thick Foam",
      "src": "Based on information from UNESCO, Food Network and Homes & Gardens.",
      "p": [
        "Turkish coffee is not made with a machine or a paper filter. Instead, it is cooked slowly in a small pot, and the result is a thick, strong drink with a soft layer of foam on top.",
        "The secret begins with the beans. They are roasted and ground into a very fine powder, almost like flour. Experts warn that pre-ground coffee can go stale, so fresh grinding is best.",
        "The coffee is made in a special pot called a cezve, sometimes also called an ibrik. It is usually made of copper and has a long handle. A small, narrow saucepan can also work.",
        "First, you pour cold water into the cezve and add the coffee. Sugar, if you want it, goes in at the start, not later. Some people also add a little cardamom for flavor.",
        "Sweetness is a personal choice, and there are special words for it. Az şekerli means a little sugar, orta şekerli means medium, and şekerli means sweet. Others prefer it with no sugar at all, so it is a good idea to ask guests how they like it before you start.",
        "Next, the pot is heated slowly on medium heat. After a few minutes, the coffee rises and a thick foam appears. The cook must watch carefully and take the pot off the heat before it boils over.",
        "The coffee is poured into small cups and left for a short time, so the grounds can settle at the bottom. It is served with a glass of water and often a sweet, such as Turkish delight. People do not drink the grounds.",
        "In 2013, UNESCO added Turkish coffee culture and tradition to its list of the world's intangible cultural heritage. It calls the drink a symbol of hospitality and friendship. Families share it at engagements and holidays, and children learn the skill by watching at home."
      ],
      "v": [
        "powder",
        "foam",
        "settle",
        "hospitality",
        "heritage",
        "stale"
      ],
      "q": [
        "How is Turkish coffee different from coffee made with a machine or a paper filter?",
        "How fine should the coffee beans be ground for Turkish coffee?",
        "What is a cezve, and what can you use if you do not have one?",
        "When should sugar be added, and what does orta şekerli mean?",
        "What did UNESCO decide in 2013, and what does the drink symbolize?"
      ],
      "f": [
        "Have you ever tried Turkish coffee? If so, how did you like it?",
        "Do you prefer your coffee without sugar, a little sweet or very sweet? Why?",
        "Which drink do people in your family usually offer to guests?",
        "Would you like to learn to make Turkish coffee at home? Why or why not?",
        "What skill did you learn in your family just by watching older relatives?"
      ]
    },
    {
      "c": 4,
      "l": 2,
      "d": "2026-12-24",
      "a": [
        "satellite",
        "globe"
      ],
      "t": "Voyager 1 Sends Science Data Home Again",
      "src": "Based on reporting by NASA, Quartz and Popular Science.",
      "p": [
        "NASA's Voyager 1, the most distant spacecraft ever built, is sending science data to Earth again. On December 22, NASA announced that the first new science data had arrived on December 19, ending a silence of more than a month.",
        "The trouble began on November 14, when the probe suddenly stopped sending both science and engineering data. It kept transmitting a simple carrier signal, which told engineers that the spacecraft was still alive, but that signal carried no useful information.",
        "Just four days later, on November 18, Voyager 1 reached an amazing milestone: it became the first spacecraft to be one light-day away from Earth. It is now about 25.9 billion kilometers from home, so a command takes a full day to reach it, and the reply needs another full day to come back.",
        "Engineers traced the glitch to the flight data subsystem, one of the probe's three onboard computers. This computer packages information before it is sent to Earth. A list of settings inside it, called state vectors, had become incorrect, although the team still does not know exactly why.",
        "Surprisingly, part of the solution came from the past. A very similar interruption happened in 1981, and records written by the mission team at that time helped today's engineers find the right fix. The mission manager said the old notes from 1981 were extremely useful.",
        "The recovery happened in careful steps. On December 8, after the computer was reset and its settings were corrected, the probe began sending engineering data about its health again. The team waited until it was confident the spacecraft was safe, and on December 17 it ordered Voyager 1 to resume sending data from its science instruments.",
        "Along with the science data, the probe sent full copies of the memory of two of its computers. Engineers are studying these readouts to discover what caused the problem in the first place. A copy of the third computer's memory is expected to follow soon.",
        "Some work is not finished yet. The clocks of two computers are probably out of step, so the team has sent a timing test to find out whether one clock must be reset. Engineers also plan to correct the timing of the stored commands that control where the spacecraft points. Both fixes are planned for the first weeks of 2027, and fine-tuning the antenna could take several months. Even so, the spacecraft can already point well enough to stay in contact with Earth.",
        "Voyager 1 was launched in 1977 and entered interstellar space in 2012. This was not its first problem: it also stopped sending data in 1981 and in 2023. NASA hopes to keep communicating with the old explorer into the 2030s, although its power supply is slowly running out."
      ],
      "v": [
        "milestone",
        "glitch",
        "interruption",
        "resume",
        "transmit",
        "instrument"
      ],
      "q": [
        "When did Voyager 1 stop sending science and engineering data, and when did new science data reach Earth?",
        "What milestone did Voyager 1 reach on November 18?",
        "Which part of the spacecraft caused the problem, and what had gone wrong inside it?",
        "How did records from 1981 help the engineers?",
        "What work is still planned for the first weeks of 2027?"
      ],
      "f": [
        "Why do you think scientists still care so much about a spacecraft launched in 1977?",
        "Have you ever fixed a problem by looking at old notes or instructions? What happened?",
        "How would you feel if you had to wait two days for every answer to a message?",
        "Would you like to work as an engineer on a space mission? Why or why not?",
        "What machine or object in your life has lasted much longer than you expected?"
      ]
    },
    {
      "c": 5,
      "l": 0,
      "d": "2026-12-24",
      "a": [
        "car",
        "robot"
      ],
      "t": "Now You Can Talk to Your Car",
      "src": "Based on reporting by Electrek, InsideEVs and TechCrunch.",
      "p": [
        "Many people talk to their phones. Now some people can also talk to their cars. On December 22, 2026, news sites reported that the American car company General Motors, or GM, had started to send a new AI helper to some of its cars.",
        "The helper is called the OnStar AI Assistant. The first car to get it is the 2027 Cadillac Lyriq. The Lyriq is an electric car.",
        "The car does not need to go to a shop. The new software comes over the internet, like an update on your phone. This is called an over-the-air update.",
        "How do drivers use it? They say \"Hey OnStar\", press a button on the steering wheel or touch a small picture on the screen. Then they can speak in normal, everyday words.",
        "The assistant can do many small jobs. It can answer questions about the car. It can explain a warning light. It can check the tire pressure. It can also tell you how far the car can go on its battery and help you plan where to charge it.",
        "The helper knows a lot about GM cars, so it can explain the car's features to the driver. GM built it with Google, and it uses Google's Gemini AI. It can also do some jobs when there is no phone signal.",
        "Drivers do not pay extra for the assistant. It comes with OnStar Basics, a plan that is part of new GM cars. Drivers can still ask to talk to a real person.",
        "Next year, GM plans to add the assistant to two big pickup trucks, the Chevrolet Silverado and the GMC Sierra. Soon, talking to your car may feel very normal."
      ],
      "v": [
        "assistant",
        "update",
        "feature",
        "battery",
        "signal"
      ],
      "q": [
        "Which company started to send the new AI helper to its cars?",
        "What is the name of the first car that gets the assistant?",
        "How does the new software get to the car?",
        "Name three jobs the assistant can do.",
        "Do drivers need to pay extra for the assistant?"
      ],
      "f": [
        "Do you talk to an AI helper on your phone? What do you ask it?",
        "Would you like to talk to your car? Why or why not?",
        "What job would you like a car assistant to do for you?",
        "Do you prefer to talk to a real person or to an AI helper? Why?",
        "What other machines at home would you like to talk to?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-24",
      "a": [
        "newspaper",
        "globe"
      ],
      "img": "/img/super-cup-trophy.jpg",
      "t": "Al-Nassr Win the Saudi Super Cup Final in Kuwait",
      "src": "Based on match reporting by Al-Anba newspaper (Kuwait), 24 December 2026: alanba.com.kw/1390681. Photos shared by Sulaiman.",
      "p": [
        "Football fans in Kuwait enjoyed a special night when the final of the Saudi Super Cup was played at Jaber Al-Ahmad International Stadium. Al-Nassr beat Al-Ahli 3-1 and lifted the trophy in front of a full stadium.",
        "The stands were packed long before kick-off. Thousands of spectators waved yellow and green flags, and the noise grew louder as the players walked out. The match was refereed by João Pinheiro from Portugal.",
        "Many important guests attended the final. They included Kuwait's Crown Prince, Sheikh Sabah Al-Khalid, and Prime Minister Sheikh Ahmad Al-Abdullah, together with Saudi Arabia's Minister of Sport, Prince Abdulaziz bin Turki, and the President of FIFA, Gianni Infantino.",
        "Al-Nassr made a fast start. In the ninth minute, João Félix passed the ball to Rakan Al-Ghamdi, who scored the first goal. It was a clever assist, and the Al-Nassr fans jumped to their feet.",
        "The first half was not easy for Al-Nassr. Angelo Gabriel was injured after 22 minutes and was replaced by a substitute, Abdullah Al-Hamdan. Sadio Mané missed a good chance against the Al-Ahli goalkeeper, Édouard Mendy, and just before half-time Cristiano Ronaldo hit the crossbar.",
        "Al-Ahli came back in the second half. In the 59th minute, Ivan Toney scored a penalty, and the score was 1-1. For a few minutes, it looked like the game could go either way.",
        "Then Al-Nassr were given a penalty of their own. Ronaldo stepped up in the 71st minute and scored to make it 2-1. A few minutes later, he left the pitch, reportedly because he was tired.",
        "Al-Nassr kept pushing, and in the 88th minute Mané scored the third goal to end Al-Ahli's hopes. Mané was named player of the match.",
        "At the end of the night, Ronaldo lifted the trophy as the fans celebrated. According to the newspaper report, it was the third Super Cup title in Al-Nassr's history, and many visitors said the stadium had looked like a football masterpiece."
      ],
      "v": [
        "trophy",
        "spectator",
        "assist",
        "substitute",
        "crossbar",
        "penalty"
      ],
      "q": [
        "Where was the Saudi Super Cup final played?",
        "Who scored Al-Nassr's first goal, and who made the assist?",
        "What happened to Angelo Gabriel in the first half?",
        "How did Al-Ahli score their goal?",
        "Who was named player of the match?"
      ],
      "f": [
        "Have you ever watched a big match in a stadium? How did it feel?",
        "Why do you think some finals are played in another country?",
        "Do you prefer watching football at home or in the stadium? Why?",
        "What makes a player a good captain?",
        "Which sport do you enjoy most, and why?"
      ],
      "pics": [
        [
          "/img/super-cup-stadium.jpg",
          1,
          "Jaber Al-Ahmad International Stadium before kick-off"
        ]
      ],
      "imgFull": "/img/super-cup-trophy-full.jpg",
      "thumb": "/img/super-cup-trophy-t.jpg"
    },
    {
      "c": 0,
      "l": 2,
      "d": "2026-12-25",
      "a": [
        "box",
        "house"
      ],
      "t": "Steiff: How a Felt Elephant Led to the Teddy Bear",
      "src": "Based on reporting by Steiff and the German Patent and Trade Mark Office.",
      "p": [
        "On Christmas morning, millions of children around the world open a present and find a soft teddy bear inside. Few of them know that one of the first teddy bears came from a small town in Germany, from a company started by a woman who could not walk.",
        "Margarete Steiff was born in 1847 in Giengen, in the south of Germany. When she was about a year and a half old, she caught polio, an illness that left her legs paralysed and made it painful for her to move her right hand. She used a wheelchair for the rest of her life. The town's high school only accepted boys, so she went to a sewing school instead and finished a tailoring apprenticeship at the age of 17.",
        "Her father set up a small sewing room for her in the family home, and with her own earnings she bought a sewing machine. In 1877 she opened a business making clothes from felt, a thick and warm material. It grew quickly, and soon she was able to employ several seamstresses.",
        "At the end of 1879, she found a pattern for a little felt elephant in a fashion magazine. She sewed it as a pincushion, a soft holder for pins and needles, but children loved to play with it. The company treats 1880 as its official founding year, and the small elephant became its first bestseller.",
        "Little by little, toys took over the business. In 1893 the toy firm was officially registered, and its products appeared for the first time at the toy fair in Leipzig, a large trade show where shop owners came to buy. At that time, Steiff had just four seamstresses and ten people who worked from home.",
        "In 1897 Margarete's nephew Richard joined the company. He loved drawing animals, and in 1902 he designed Bear 55 PB, a bear made of soft plush with arms and legs that could move. When it was shown at the Leipzig fair in 1903, an American dealer ordered 3,000 of them. This kind of toy soon became known around the world as the teddy bear.",
        "Success brought copies, so the company needed a clear sign of quality. In 1904 another nephew, Franz Steiff, came up with the \"Button in Ear\": a small button fixed to the ear of each toy. It was registered as a trademark the following year, and it is still the brand's famous mark today.",
        "Growth was remarkably fast. In 1907 Steiff produced about 1.7 million toys, including nearly 974,000 teddy bears, with around 400 employees and 1,800 home workers. Margarete Steiff died in 1909 at the age of 61, and her nephews carried on the family business.",
        "Today a museum in Giengen tells the company's story, and old Steiff bears are treasured by collectors. Margarete's life shows that a strong will and a simple idea, sewn with care, can grow into a gift that families share for generations."
      ],
      "v": [
        "apprenticeship",
        "seamstress",
        "nephew",
        "plush",
        "trademark"
      ],
      "q": [
        "What illness did Margarete Steiff have as a baby, and how did it affect her life?",
        "What kind of business did she open in 1877, and what material did she use?",
        "Where did the idea for the felt elephant come from, and what was it first used for?",
        "What was special about Bear 55 PB, and what happened when it was shown at the Leipzig fair?",
        "Why did the company create the \"Button in Ear\", and who designed it?"
      ],
      "f": [
        "Margarete Steiff turned a small sewing room into a large company. What qualities do you think helped her succeed?",
        "Many famous products, like the felt elephant, started by accident. Can you think of another product that began this way?",
        "Why do you think family members such as nephews often play a big role in family companies? What are the good and bad sides of this?",
        "Do you have a toy or gift from your childhood that you still keep? Why is it special to you?",
        "How important is a trademark or logo when you decide to buy something? Would you pay more for a famous brand?"
      ]
    },
    {
      "c": 1,
      "l": 0,
      "d": "2026-12-25",
      "a": [
        "coins",
        "chart"
      ],
      "t": "Holiday Shoppers in the US Spend More, Especially Online",
      "src": "Based on reporting by Mastercard and Reuters (Visa Retail Spend Monitor).",
      "p": [
        "Every year, many people buy gifts and food in November and December. This is the holiday shopping season. Two big card companies, Mastercard and Visa, study how much people spend. On 22 December 2026, both companies shared new numbers about shoppers in the United States.",
        "Mastercard looked at retail sales from 1 November to 20 December. Retail means selling things to normal people in shops and on websites. Its data does not include cars or petrol. Sales were 5.7% higher than at the same time last year. Mastercard said this was the best result since 2022. The numbers are preliminary, so they may change a little later.",
        "Visa also shared a report. It studies all kinds of payments, not only Visa cards. Visa looked at seven weeks from 1 November. It found that US holiday spending grew by 5%. Last year, the growth was only 2.5%.",
        "Online shopping grew the fastest. Mastercard said online sales rose 13.7%. Visa said they rose 9.8%. Many people like to shop on their phones because it is quick and easy.",
        "Sales in real shops and malls grew more slowly, by about 3%. But Visa said shops still had more than 70% of all holiday spending. Many people still enjoy visiting a shop and looking at things before they buy.",
        "Some categories did very well. In the Mastercard data, electronics and software grew 18.4%. Restaurants grew 6% and clothes grew 3%. Visa said people also spent more on furniture and on things for the home and garden.",
        "There is one important point. Prices are going up, too. The Visa report notes that inflation is about 3.7%. Mastercard's numbers are not adjusted for inflation. So part of the growth comes from higher prices, not only from people buying more things.",
        "Other countries also saw growth in the Visa report. Spending rose 4.1% in the UK and 3.5% in Canada. For banks and card companies, the holiday season is one of the busiest times of the year."
      ],
      "v": [
        "retail",
        "shopper",
        "category",
        "electronics",
        "preliminary",
        "inflation"
      ],
      "tb": [
        {
          "t": "US Holiday Sales Growth, 2026 vs 2025",
          "h": [
            "Measure",
            "Mastercard",
            "Visa"
          ],
          "r": [
            [
              "Total",
              "5.7%",
              "5%"
            ],
            [
              "Online",
              "13.7%",
              "9.8%"
            ],
            [
              "In shops",
              "2.9%",
              "3.2%"
            ]
          ],
          "n": "Mastercard: 1 Nov–20 Dec, preliminary, excludes cars and petrol. Visa: seven weeks from 1 Nov. Not adjusted for inflation."
        }
      ],
      "q": [
        "Which two companies shared holiday spending numbers on 22 December 2026?",
        "How much did US retail sales grow in the Mastercard data?",
        "Which type of shopping grew the fastest?",
        "Which category grew the most in the Mastercard data?",
        "Why is part of the growth not from people buying more things?"
      ],
      "f": [
        "Do you prefer to shop online or in a real shop? Why?",
        "What do people in your country buy most during holidays like Eid?",
        "Do you usually pay with a card, a phone or cash?",
        "Have you noticed prices going up where you live? What things cost more?",
        "Do you make a plan or a budget before a big shopping season?"
      ]
    },
    {
      "c": 2,
      "l": 1,
      "d": "2026-12-25",
      "a": [
        "box",
        "globe"
      ],
      "hide": true,
      "t": "Fried Chicken and Strawberry Cake: Christmas in Japan",
      "src": "Based on reporting by Smithsonian Magazine and Fortune, with details from the Japan National Tourism Organization.",
      "p": [
        "Today is 25 December. In many countries, families are sitting down to a big meal at home. In Japan, millions of people are also enjoying a special meal, but it looks very different: a bucket of fried chicken and a round white cake with red strawberries on top.",
        "Christmas is not a traditional festival in Japan, and for most people 25 December is a normal working day. Still, the season is full of bright street lights, music in the shops and special food. For many Japanese people, it is a fun, modern celebration rather than a family one.",
        "The chicken custom began in 1974. According to a popular story, a KFC worker in Tokyo overheard a foreign customer say that he could not find turkey in Japan, so fried chicken would have to do. The company soon started advertising with a simple message: \"Kentucky for Christmas!\" Its first Christmas meal was chicken with a bottle of wine.",
        "The idea worked better than anyone expected. Today many families order their Christmas chicken weeks or even months in advance, because without a booking they may have to wait in a long queue, sometimes for up to two hours. In 2018, KFC Japan sold about 68 million US dollars of food in just five days before Christmas, around a tenth of its sales for the whole year.",
        "The second star of the table is the Christmas cake. It is a light sponge cake covered in whipped cream, with fresh strawberries between the layers and on top. The sweets company Fujiya helped to make it popular, and in 1922 it used a cheerful message: \"Let's eat cake at Christmas!\"",
        "The cake's colours have a meaning, too. In Japan, red is thought to keep bad luck away, and white is linked to rice, so the two colours together feel lucky. In the 1950s and 1960s, as people earned more money, cakes and sweets became a sign of prosperity, and strawberries grown in greenhouses became easier to buy in winter. Later, home fridges made it easy to keep a cream cake fresh.",
        "Christmas is also a romantic time in Japan. Many young couples book a dinner at a nice restaurant and then walk together under the colourful lights in the city. Some children get a present, but most gifts are given a week later.",
        "That is because Japan's most important family holiday comes just one week later. At the New Year, called oshogatsu, families gather at home, give gifts or money and celebrate until about 4 January. So in Japan, Christmas is for chicken, cake and friends, while the New Year belongs to the family."
      ],
      "v": [
        "overhear",
        "queue",
        "sponge",
        "prosperity",
        "romantic"
      ],
      "q": [
        "What two foods do many people in Japan eat at Christmas?",
        "Is 25 December a holiday from work for most people in Japan?",
        "How did the idea of eating fried chicken at Christmas begin in 1974?",
        "Why do many families order their Christmas chicken weeks or months early?",
        "Which holiday is the most important family holiday in Japan, and what do families do then?"
      ],
      "f": [
        "Do you think an advertisement can create a real tradition? Why or why not?",
        "What special food does your family eat on an important holiday?",
        "Would you wait in a long queue for hours to get a special meal? Explain.",
        "Why do you think the colours of a food can have a meaning for people?",
        "Which do you prefer: a holiday with friends or a holiday with family? Why?"
      ]
    },
    {
      "c": 3,
      "l": 2,
      "d": "2026-12-25",
      "a": [
        "cup",
        "globe"
      ],
      "t": "Korea's Mega Coffee Opens Its First Café in New York",
      "src": "Based on reporting by Daily Coffee News and World Coffee Portal.",
      "p": [
        "A popular South Korean coffee chain has made its debut in the United States. Mega MGC Coffee, often called simply Mega Coffee, quietly opened its first American café on 10 December in Manhattan, New York. The news was reported in recent days by the trade websites Daily Coffee News and World Coffee Portal.",
        "The new shop is at 14 West 23rd Street in the Flatiron District, a busy area full of offices, stores and visitors. For now it is having a \"soft opening\", which means the café is already serving customers while the company tests and improves its service. A formal opening is expected in early 2027.",
        "At home, Mega Coffee is famous for one simple idea: big drinks at low prices. In New York, its standard cup holds 24 ounces, or roughly 700 millilitres. A hot or iced Americano costs $3.95, and a latte costs $4.95. According to World Coffee Portal, its 24-ounce iced Americano is cheaper than a much smaller 14-ounce drink at Starbucks or Dunkin'.",
        "The menu also offers flavours that many Americans may not know yet. One drink mixes coffee with misugaru, a Korean powder made from roasted grains. Customers can also order croissants filled with injeolmi cream, a taste inspired by a soft Korean rice cake covered in roasted soybean powder.",
        "The company's growth has been remarkable. Its first shop opened in Seoul in 2015. It passed 1,000 stores in South Korea in 2020 and 3,000 in 2024, and its 4,500th store opened on 1 October 2026. Today it is the country's largest coffee chain by number of outlets.",
        "Mega Coffee has also begun to grow abroad. It opened its first international shop in Mongolia in May 2024 and now has 14 locations there. In October 2026 it arrived in Cambodia with a flagship café in Phnom Penh. In Asia it has usually worked through a local partner under a master franchise agreement, but the New York café is run directly by the company itself.",
        "The American market is crowded and highly competitive. Another Korean brand, A Twosome Place, opened its first US shop in Alexandria, Virginia, in October. Two Chinese chains, Luckin Coffee and Cotti Coffee, came to New York in 2025. Each newcomer hopes that fresh flavours and lower prices will win customers from older, familiar brands.",
        "Success is not guaranteed. World Coffee Portal points out that super-sized drinks are already common in the United States, so a big cup alone may not be enough to stand out. Mega Coffee may also open franchise shops in the country later, and reports say the company is now exploring that option.",
        "For now, one café near the famous Flatiron Building is a small test of a very large plan. If New Yorkers like the price, the size and the Korean flavours, the expansion could continue across America. If not, the chain will have learned an expensive but useful lesson."
      ],
      "v": [
        "debut",
        "outlet",
        "flagship",
        "franchise",
        "expansion"
      ],
      "q": [
        "When and where did Mega Coffee open its first American café?",
        "What is a \"soft opening\", and when is the formal opening expected?",
        "How much do an Americano and a latte cost, and how big is the standard cup?",
        "Which Korean flavours appear on the New York menu?",
        "How is the New York café run differently from the company's shops in Mongolia and Cambodia?"
      ],
      "f": [
        "Would you choose a very large, cheap coffee or a smaller, more expensive one? Why?",
        "Which international café chains are popular in your country, and what makes them successful?",
        "Would you like to try coffee mixed with roasted grain powder? What unusual drinks have you tried?",
        "Why do you think so many Asian coffee chains want to open shops in New York?",
        "If you opened a café in another country, what would you change to suit local customers?"
      ]
    },
    {
      "c": 4,
      "l": 0,
      "d": "2026-12-25",
      "a": [
        "newspaper",
        "globe"
      ],
      "hide": true,
      "t": "Christmas Mistletoe Wins a World Record",
      "src": "Based on reporting by AFP and Queen Mary University of London.",
      "p": [
        "Mistletoe is a small green plant with white berries. In Britain and other parts of Europe, many people hang it in their homes at Christmas.",
        "This week, mistletoe also won a world record. On 23 December, scientists in Britain shared the news: Guinness World Records says European mistletoe has the largest genome that scientists have ever fully assembled.",
        "A genome is the full set of instructions inside a living thing. It is written in DNA, with four chemical letters. The mistletoe genome has about 94 billion letters. That is about 30 times bigger than the human genome.",
        "The DNA in one tiny mistletoe cell is very long. If you stretched it out, it would be about 60 metres long. The DNA from one human cell is only about two metres long.",
        "The old record belonged to a fish, the South American lungfish. Its genome has a few billion fewer letters than the mistletoe genome.",
        "Scientists in England and Scotland did the work. They sequenced a mistletoe plant from near Kew Gardens in London. The work is part of a big project called the Darwin Tree of Life, which began in 2019. The team first shared its results in 2025.",
        "Mistletoe is a parasite. It grows on trees and takes water from them. Only a very small part of its DNA, about two centimetres, carries instructions for making proteins. Scientists now want to know what the rest of the DNA does.",
        "The answer may help them understand how plants change over time. It may also show which plants could have problems when the world changes."
      ],
      "v": [
        "genome",
        "cell",
        "parasite",
        "sequence",
        "assemble"
      ],
      "q": [
        "When was the news about the new record shared?",
        "How many letters does the mistletoe genome have?",
        "How long would the DNA from one mistletoe cell be if you stretched it out?",
        "Which animal held the old record?",
        "Why is mistletoe called a parasite?"
      ],
      "f": [
        "Do people in your country use plants to decorate their homes for special days? Which plants?",
        "Why do you think scientists want to read the genomes of many plants and animals?",
        "Which fact in this story surprised you the most? Why?",
        "Would you like to work as a scientist in a big project like this one? Why or why not?",
        "Do you know any other plants or animals that live on other living things?"
      ]
    },
    {
      "c": 5,
      "l": 1,
      "d": "2026-12-25",
      "a": [
        "robot",
        "tablet"
      ],
      "t": "How to Protect Your Privacy When You Use AI Chatbots",
      "src": "Based on the ChatGPT Data Controls help page from OpenAI and the Gemini Apps Privacy Hub from Google.",
      "p": [
        "Many people now talk to AI chatbots every day. They ask for help with homework, emails, recipes and travel plans. But every message you type is sent to a company's computers, not kept only on your phone. So it is smart to think about privacy before you press \"send\".",
        "First, understand what happens to your words. Companies may save your chats, and some use them to train and improve future models. Google says that a small number of Gemini chats are read by human reviewers, and those reviewed chats can be kept for up to three years, even after you delete them.",
        "Second, keep sensitive information out of your prompts. Do not share passwords, bank card numbers, ID numbers or private health details. Google itself warns users to leave out any confidential details they would not like a reviewer to read. If you need help with a real document, replace names and numbers with made-up ones first.",
        "Third, check the settings. In ChatGPT, you can open Settings, then Data controls, and switch off \"Improve the model for everyone\". After that, your new chats are not used for training. OpenAI points out one catch: if you click thumbs up or thumbs down on an answer, that whole conversation may still be used.",
        "Fourth, try a temporary chat for private questions. ChatGPT's Temporary Chat does not appear in your history, does not create memories and is not used for training. However, OpenAI may keep a copy for up to 30 days for safety checks, so \"temporary\" does not mean the chat disappears at once.",
        "Fifth, clean up old chats. In Gemini, chats saved in your activity are deleted automatically after 18 months by default, and you can change this to 3 or 36 months. Turning activity off helps, but Google still keeps new chats for about two months. Deleting is useful, but it is not always permanent.",
        "At work and at school, be extra careful. Your company or university may have its own rules about which AI tools you can use and which files you can upload. A customer list or an unpublished report should never go into a free public chatbot without permission.",
        "In the end, good privacy is mostly a habit. Before you share something, ask yourself one quick question: \"Would I be comfortable if a stranger read this?\" If the answer is no, change the details or leave them out. AI tools are very useful, and a little care lets you enjoy them safely."
      ],
      "v": [
        "sensitive",
        "confidential",
        "reviewer",
        "permanent",
        "habit"
      ],
      "q": [
        "Where does a message go when you send it to an AI chatbot?",
        "According to Google, how long can chats read by human reviewers be kept?",
        "Name three kinds of information you should not share with a chatbot.",
        "Which ChatGPT setting stops your new chats from being used for training, and what is the one catch?",
        "Why does \"temporary\" not mean that a Temporary Chat disappears at once?"
      ],
      "f": [
        "What do you usually ask AI chatbots to help you with?",
        "Have you ever checked the privacy settings of an app you use? Why or why not?",
        "Should schools and companies set clear rules about using AI tools? Explain your answer.",
        "Would you be comfortable knowing that a person might read some of your chats? Why?",
        "What other everyday habits help you protect your privacy online?"
      ]
    },
    {
      "c": 0,
      "l": 0,
      "d": "2026-12-26",
      "a": [
        "box",
        "gear"
      ],
      "t": "Nike: How a Running Coach and a Waffle Iron Made a Famous Shoe",
      "src": "Based on reporting by Nike (company history pages) and Mental Floss.",
      "p": [
        "Nike is one of the biggest sports brands in the world. But the company did not start big. It started with a running coach and one of his young runners.",
        "Bill Bowerman was a coach at the University of Oregon in the United States. He wanted his runners to be faster. So he learned how to make shoes, and he made light shoes for them by hand.",
        "Phil Knight was one of his runners. In 1958, he was the first student athlete to try a pair of Bowerman's shoes. Later, Knight had a business idea. He wanted to sell good running shoes from Japan in America.",
        "In 1964, the two men started a small company called Blue Ribbon Sports. Each man put in half of the money. They sold Onitsuka Tiger shoes from Japan, and Knight sold many pairs from the back of his car.",
        "In 1971, the company needed its own shoe and its own logo. A design student, Carolyn Davidson, drew a simple curved line. Today we call it the Swoosh. She asked for only $35. An employee, Jeff Johnson, suggested the name Nike.",
        "The first shoe with the Swoosh was a black football boot called \"the Nike\". A factory in Mexico made it, and it cost $16.95 in shops.",
        "Bowerman never stopped inventing. One morning at breakfast, he looked at a waffle and had an idea. He put a special melted material into his family's waffle iron. It made a sole with a grid of little squares. This idea later led to the Waffle Trainer, a very popular shoe in 1974.",
        "Today, people all over the world know the Swoosh. The Nike story shows that a big brand can grow from a small idea, hard work and a little creativity."
      ],
      "v": [
        "coach",
        "athlete",
        "logo",
        "sole",
        "employee"
      ],
      "q": [
        "What was Bill Bowerman's job?",
        "Why did Bowerman make shoes by hand?",
        "What did Blue Ribbon Sports sell, and where did Knight sell many pairs?",
        "Who drew the Swoosh, and how much money did she ask for?",
        "How did a waffle iron help Bowerman make a new kind of shoe?"
      ],
      "f": [
        "Do you have a favourite sports brand? Why do you like it?",
        "Do you think a logo is important for a company? Why or why not?",
        "Have you ever had a good idea at home, like Bowerman at breakfast?",
        "Which sport do you like, and what shoes do you need for it?",
        "Would you like to start a small business with a friend? What would you sell?"
      ]
    },
    {
      "c": 1,
      "l": 1,
      "d": "2026-12-26",
      "a": [
        "bank",
        "tablet"
      ],
      "t": "One Check for Every Bank: Kuwait Tests a Digital Customer Platform",
      "src": "Based on reporting by Kuwait Times, ID Tech and The Edge (Kuwait), and a Central Bank of Kuwait press release.",
      "p": [
        "Anyone who has opened a bank account knows the routine. You bring your civil ID, fill in long forms and answer many questions. Then, if you open an account at a second bank, you often do the same paperwork all over again.",
        "On 21 December 2026, the Central Bank of Kuwait announced that it had started a pilot of a new national system to make this process easier. It is called the National Unified Electronic Know Your Customer platform, or e-KYC for short.",
        "\"Know your customer\" is a basic rule in banking. Before a bank gives you an account or a loan, it must verify your identity and keep your details correct and up to date. This helps banks follow the rules and keeps the financial system safe and reliable.",
        "Today, every bank collects this information on its own. The new platform aims to create one shared framework for customer data. Banks and other firms regulated by the central bank will be able to check who a customer is and update their records through it.",
        "The main goal is to cut duplicate steps, so people do not have to hand in the same documents again and again. The platform will also connect electronically with other official bodies, which should improve the quality of the data.",
        "The central bank owns the platform and all of its data. A local company, Kuwait Credit Information Network (Ci-Net), will run the technology under the bank's close supervision. Strict cybersecurity rules apply, so that private information stays safe and the service keeps working during problems.",
        "Because this is only a test, the current phase checks how well the participating institutions can share customer information, and what users think of the service. No timeline has been given for full use. Services are planned to expand step by step.",
        "If the pilot succeeds, the central bank expects banks to work more efficiently and customers to enjoy better service. It also hopes the system will streamline digital banking and give people more trust in online financial services."
      ],
      "v": [
        "paperwork",
        "pilot",
        "verify",
        "identity",
        "duplicate",
        "streamline"
      ],
      "q": [
        "What did the Central Bank of Kuwait announce on 21 December 2026?",
        "What does \"know your customer\" mean in banking?",
        "What problem is the new platform trying to solve for customers?",
        "Who owns the platform, and which company will run its technology?",
        "What is being tested during the current phase of the pilot?"
      ],
      "f": [
        "How many bank accounts do you have, and what documents did you need to open them?",
        "Do you prefer doing banking tasks online or in a branch? Why?",
        "Would you feel comfortable if your personal data were shared between banks through one platform? Why or why not?",
        "What other everyday tasks in your life involve too much paperwork?",
        "What could banks do to make you trust digital financial services more?"
      ]
    },
    {
      "c": 2,
      "l": 2,
      "d": "2026-12-26",
      "a": [
        "sun",
        "globe"
      ],
      "t": "Junkanoo: The Bahamas Dances Through Boxing Day Night",
      "src": "Based on reporting by National Geographic, The Christian Science Monitor and the Bahamas tourism board (Bahamas.com).",
      "p": [
        "While many people are fast asleep, the streets of Nassau, the capital of the Bahamas, are wide awake. In the small hours of 26 December, known as Boxing Day, the city hosts Junkanoo, a huge street parade full of colour, noise and dancing.",
        "The biggest celebration takes place on Bay Street in downtown Nassau, but people on many of the country's islands hold their own versions. A second parade follows on New Year's Day, and smaller Junkanoo events are also staged on some Saturdays in summer.",
        "The party begins in the middle of the night. According to the Bahamas tourism board, the main event gets going late on 25 December, and National Geographic reports that dancers are on the move from around 2 a.m. until long after dawn.",
        "Performers march in organised groups, and one troupe follows another along the route. A single group can include as many as 1,000 people, so the parade feels less like a show and more like a whole community on the move.",
        "The costumes are the real stars. They are elaborate creations made of brightly coloured crepe paper glued onto cardboard and supported by thin aluminium rods. Some of the largest pieces weigh more than 45 kilograms, which makes dancing in them a serious test of strength.",
        "Building these outfits takes almost the entire year. Groups save money for months and work in 'shacks', simple sheds, often behind a member's house, that are used only for making costumes. In the autumn, rehearsals begin so that everyone can learn the beat and the steps.",
        "Music drives everything. Goatskin drums pound, cowbells clang, and whistles, brass horns and rhythm sticks fill the air. When the parade starts, the dancers 'rush out' into the street, and the sound can be heard blocks away.",
        "Junkanoo is also a contest. Groups compete for prizes, and judges reward the best-dressed performers. Meanwhile, every onlooker becomes part of the scene: crowds pack the pavements, balconies and even rooftops, and many people dance where they stand.",
        "Hungry visitors do not have to go far. Food vendors along the side streets sell local favourites such as conch fritters and johnnycakes, a kind of fried cornbread. Visitors who want more than a snack can even speak to a group leader, or ask their hotel, about joining a troupe themselves."
      ],
      "v": [
        "troupe",
        "elaborate",
        "rehearsal",
        "onlooker",
        "vendor"
      ],
      "q": [
        "When and where does the biggest Junkanoo parade take place?",
        "What materials are used to make Junkanoo costumes?",
        "What is a 'shack', and why is it important to the groups?",
        "Which instruments create the sound of Junkanoo?",
        "How do onlookers take part in the celebration?"
      ],
      "f": [
        "Have you ever watched or taken part in a street parade? What was it like?",
        "Would you prefer to dance in the parade or watch it from a balcony? Why?",
        "Which traditional street food from your country would you offer visitors at a festival?",
        "Would you be willing to spend a whole year preparing for a single night? Why or why not?",
        "Do you think competitions and prizes make a festival better or worse? Explain your view."
      ]
    },
    {
      "c": 3,
      "l": 0,
      "d": "2026-12-26",
      "a": [
        "cup",
        "beans"
      ],
      "t": "The Moka Pot: Italy's Little Coffee Maker",
      "src": "Based on information from Wikipedia and Open Culture.",
      "p": [
        "Many homes in Italy have a small metal coffee pot on the kitchen stove. It is called a moka pot. People use it to make strong, dark coffee every morning.",
        "The moka pot comes from Italy. A metal company owned by Alfonso Bialetti started to sell it in 1933. The first model was called the Moka Express. Its name comes from Mokha, an old coffee port in Yemen.",
        "The pot has three parts. The bottom part is a chamber for water. In the middle, there is a small metal basket for ground coffee. The top part collects the hot coffee.",
        "How does it work? You put the pot on the stove. The water gets hot, and pressure builds inside the bottom chamber. This pressure pushes the hot water up through the coffee. Then the fresh coffee rises into the top part.",
        "When the pot is almost finished, it makes a funny noise. People say it begins to gurgle. This sound tells you to take the pot off the heat.",
        "At first, the pot did not sell well. In the 1940s, Alfonso's son Renato started big advertisements. In 1952, a drawing of a little man with a big moustache was added to the pot. Soon people all over the world knew it.",
        "The classic pot is made of aluminium, a light metal. A study from 2010 found that nine out of ten Italian families have a Bialetti moka pot.",
        "Here are some easy tips. Do not press the coffee down hard in the basket, and do not grind it too fine. Wash the aluminium pot by hand, not in a dishwasher."
      ],
      "v": [
        "stove",
        "chamber",
        "pressure",
        "gurgle",
        "aluminium"
      ],
      "q": [
        "Where is a moka pot usually put to make coffee?",
        "In which year did the Bialetti company start to sell the Moka Express?",
        "What are the three parts of a moka pot?",
        "What noise tells you that the coffee is almost ready?",
        "What did a study from 2010 find about Italian families?"
      ],
      "f": [
        "How do you usually make coffee or tea at home?",
        "Would you like to try coffee from a moka pot? Why or why not?",
        "Do you like strong coffee or light coffee?",
        "Which kitchen tool do you use every day?",
        "Is there a famous coffee pot or teapot in your culture, like the dallah?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-26",
      "a": [
        "jar",
        "glass"
      ],
      "t": "Bacteria Turn Plastic Waste into Food Ingredients",
      "src": "Based on reporting by MIT News and Interesting Engineering.",
      "p": [
        "The United States produces more than 40 million metric tons of plastic waste every year. Now a team of engineers at MIT has found a surprising use for some of it: they have turned it into food ingredients. Their study was published on December 24 in the journal Nature Chemical Engineering.",
        "The method works in two stages. First, a chemical process breaks the plastic's long chains into smaller pieces called dicarboxylic acids. The team worked with a company that recycles mixed plastics, and the researchers adapted the technique so that it produced shorter pieces.",
        "Short pieces matter because of the second stage, where tiny living cells do the work. The researchers used a soil bacterium called Acinetobacter baylyi. These bacteria naturally eat chains with six carbon atoms, and the scientists changed them so they can also eat chains with five or seven.",
        "Next, the team added new genes to the bacteria. Five genes allowed the cells to make vitamin B2. Fourteen more let them make beta-carotene, which the human body turns into vitamin A. Other changes, based on cow genes, helped the cells make building blocks for two proteins found in milk and meat.",
        "To show what is possible, the researchers mixed these nutrients with oats, sugar and other ingredients and made protein bars. However, nobody should expect to buy one soon. The bacterium is not approved as a food, so it would need careful safety tests first.",
        "There is another problem. Plastic often contains colours and heavy metals, so it would have to be purified before it could become part of any food. One idea is to heat the plastic in a machine that turns it into clean little pellets before it is fed to the bacteria.",
        "The system is not ready for large factories yet, and making the acids is expensive. The team says the process must still be proven on a much bigger scale. It may also be more useful for valuable products than for everyday meals.",
        "Even so, the researchers are hopeful. They imagine small machines at recycling plants or in disaster areas, where people urgently need food. They also want to try other kinds of waste, such as nylon and farm runoff, and to make other products, including medicines. One day, an old plastic bag might help to make something edible."
      ],
      "v": [
        "waste",
        "bacteria",
        "nutrient",
        "ingredient",
        "purify",
        "edible"
      ],
      "q": [
        "How much plastic waste does the United States produce each year?",
        "What happens to the plastic in the first stage of the process?",
        "Which nutrients did the engineered bacteria learn to make?",
        "Why can people not buy the protein bars yet?",
        "Where do the researchers imagine using this system in the future?"
      ],
      "f": [
        "How much plastic do you and your family throw away in a normal week?",
        "Would you eat a protein bar made with the help of plastic waste? Why or why not?",
        "Does your city or neighbourhood recycle plastic? How does it work?",
        "Which everyday plastic item would you most like to stop using?",
        "What other kinds of waste do you think scientists should try to turn into something useful?"
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-26",
      "a": [
        "tablet",
        "robot"
      ],
      "t": "A Popular To-Do App Lets AI Assistants Manage Your Tasks",
      "src": "Based on reporting by Neural Minute and MLQ.ai, citing Cultured Code.",
      "p": [
        "Many people keep their daily plans in a to-do app, and many now chat with AI assistants every day. Until recently, these two worlds rarely met. This week, one well-known productivity app tried to bring them together.",
        "On December 22, Cultured Code, the small company behind the app Things, released version 3.26. The update allows AI assistants such as ChatGPT and Claude to work directly with a person's task lists. Grok can also connect through the online option.",
        "The feature is built on the Model Context Protocol, usually called MCP. A protocol is a shared set of rules that lets different programs talk to each other. With MCP, a chatbot can reach outside the chat window and use another app's tools.",
        "Things offers two ways to connect. The first runs inside the Mac app and gives the assistant wide powers: it can create to-dos with notes and checklists, plan projects, set dates, mark tasks as done, read every list and even change settings.",
        "The second option works through Things Cloud, so it can be used from an iPhone, an iPad or the web. It is deliberately limited. The assistant can add new tasks and projects, but it cannot read the items you already have.",
        "Imagine finishing a long call and asking your assistant to turn the meeting notes into a tidy project with deadlines. Instead of typing each task by hand, you could review the result in a few seconds.",
        "The company is clearly cautious about privacy. Every connection is switched off by default, so nothing happens until the user turns it on. Cultured Code also warns that the AI app, and the company that runs it, will be able to see your Things data, which then becomes part of your chat history on that company's servers.",
        "Users can check their connections and revoke them at any time in their Things Cloud account settings. The developer also advises against unofficial tools that edit the app's database, saying such tools have led to damaged files and lost data.",
        "For now, the feature is a public beta open to all users, and no date has been given for a final version. It is a small step, but it shows how AI assistants are slowly becoming helpers that can act inside the apps we already use."
      ],
      "v": [
        "productivity",
        "protocol",
        "cautious",
        "default",
        "revoke",
        "beta"
      ],
      "q": [
        "What did Cultured Code release on December 22, and which AI assistants can work with it?",
        "What is the Model Context Protocol, according to the article?",
        "How is the Mac connection different from the Things Cloud connection?",
        "Why are AI connections switched off by default?",
        "What warning does the company give about unofficial tools?"
      ],
      "f": [
        "Do you use a to-do list or a planner? Is it on paper or on your phone?",
        "Would you let an AI assistant read and change your personal task lists? Why or why not?",
        "Which everyday job would you most like an AI assistant to do for you inside another app?",
        "How cautious are you when an app asks for permission to see your data?",
        "Do you think AI helpers will make people more productive, or more dependent on technology?"
      ]
    },
    {
      "c": 0,
      "l": 1,
      "d": "2026-12-27",
      "a": [
        "gear",
        "house"
      ],
      "t": "Dyson: How 5,127 Prototypes Made a Bagless Vacuum",
      "src": "Based on reporting by Dyson, London Business School and Ara.",
      "p": [
        "In 1978, a British designer named James Dyson was cleaning his home when he noticed something annoying. His vacuum cleaner was losing suction. The bag inside was full of dust, and its tiny holes were clogged, so the machine could no longer pull dirt from the floor. Most people would simply buy a new bag, but Dyson wanted to fix the problem itself.",
        "Dyson already had experience as an inventor. In 1974, he had created the Ballbarrow, a garden wheelbarrow that used a large ball instead of a wheel, so it did not sink into soft ground. Now he thought of something he had seen at a local timber mill: a cyclone, a fast spinning column of air, that could separate fine powder from the air without any filter or bag.",
        "He wondered if the same idea could work inside a small home vacuum cleaner. Working in a shed behind his house, he began to build test models. The very first one was made from cardboard and tape. Each model taught him something new, and he kept changing the design again and again.",
        "In the end, he built 5,127 prototypes over about five years. During this difficult time, he ran out of money, and his wife taught art to help support the family. Dyson later said that failure is a great teacher, because every mistake showed him what to try next.",
        "When his machine finally worked, he offered it to large vacuum companies in Britain and America. They rejected it. One reason was simple: they earned a lot of money from selling replacement bags, and a bagless machine would end that business.",
        "Success came first in Japan. In 1986, after a licensing deal, a Japanese company began selling his design as the G-Force, an expensive and stylish vacuum cleaner. The money from this license helped Dyson start his own company in Britain in 1991.",
        "In 1993, the DC01 went on sale. It had a transparent bin, so customers could see exactly how much dust the machine collected. Shoppers loved it, and by 1995, less than two years later, Dyson became the best-selling vacuum brand in the UK.",
        "Today, the company also makes hand dryers, bladeless fans, hair dryers and robot vacuums, and it sells them in dozens of countries. About half of its team are engineers and scientists. Dyson's story is a strong lesson in persistence: a good idea is often not enough without the patience to keep trying."
      ],
      "v": [
        "prototype",
        "suction",
        "clog",
        "reject",
        "transparent",
        "persistence"
      ],
      "q": [
        "What problem did James Dyson notice with his vacuum cleaner in 1978?",
        "Where did Dyson get the idea of using a cyclone instead of a bag?",
        "How many prototypes did he build, and how did his family survive during that time?",
        "Why did big vacuum companies in Britain and America reject his invention?",
        "Why do you think the transparent bin of the DC01 was popular with shoppers?"
      ],
      "f": [
        "Have you ever tried many times before you succeeded at something? What was it?",
        "Do you agree that failure is a good teacher? Why or why not?",
        "Which household machine in your home would you most like to improve, and how?",
        "Would you rather work for a big company or start your own business like Dyson? Why?",
        "Do you pay more for a product because it has a smart or new design? Give an example."
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-27",
      "a": [
        "bank",
        "chart"
      ],
      "t": "Bangladesh Cuts Its Main Interest Rate to Make Loans Cheaper",
      "src": "Based on reporting by The Business Standard, The Daily Star and The Financial Express.",
      "p": [
        "On December 23, Bangladesh Bank, the country's central bank, announced that it would cut its main interest rate, called the policy rate or repo rate, from 9.5 percent to 9 percent. The new rate will apply from January 3, 2027, and covers the first three months of the year.",
        "The policy rate is the price that commercial banks pay when they borrow money from the central bank for a short time. When this price goes down, banks can borrow more cheaply, and in theory they pass the saving on to families and companies by charging less for their loans.",
        "The bank also changed what experts call the interest rate corridor. This is a range with a ceiling and a floor. The ceiling is the rate banks pay for emergency overnight loans, and it fell by a full percentage point, from 11 percent to 10 percent. The floor, the rate banks earn when they park spare cash at the central bank, stayed at 7.5 percent. A narrower corridor keeps short-term market rates closer to the policy rate.",
        "Why cut now? Supporters hope that cheaper credit will encourage businesses to invest more and create jobs. Lending to private companies has been extremely weak. In October, private sector credit grew by only 4.48 percent from a year earlier. The central bank had hoped for growth of about 5.5 percent by June, but the slowdown has lasted for months.",
        "At the same time, prices are rising more slowly. Official data showed that inflation fell to 7.97 percent in November, down from 8.27 percent in October. It was the first time in more than four years that the figure dropped below 8 percent. Food prices rose by 6.44 percent, while non-food prices rose faster, by 9.26 percent.",
        "Not everyone is happy with the decision. Several economists called it premature. They argue that a central bank should usually keep its rate clearly above inflation, so that savers still earn a real return. With inflation close to 8 percent, a 9 percent rate leaves only a small gap.",
        "Critics also say that a lower rate may not solve the real problem. Many banks are weighed down by bad loans that borrowers cannot repay, and they can earn about 9 to 10 percent with almost no risk by buying Treasury bills and bonds. For them, lending to private firms is less attractive, whatever the policy rate is.",
        "Bankers were more positive. Some said the cut was realistic and could help the economy recover. However, they warned that deposit rates may also fall, which would hurt ordinary people who keep their savings in the bank.",
        "This was not the first move of its kind. An earlier half-point cut this year did little to revive lending. The coming months will show whether cheaper money finally encourages companies to borrow, or whether banks keep their cash in safe Treasury bills instead."
      ],
      "v": [
        "corridor",
        "credit",
        "inflation",
        "premature",
        "revive"
      ],
      "tb": [
        {
          "t": "Bangladesh Bank's interest rates (from January 3, 2027)",
          "h": [
            "Rate",
            "Before",
            "After"
          ],
          "r": [
            [
              "Policy (repo) rate",
              "9.5%",
              "9%"
            ],
            [
              "Ceiling: Standing Lending Facility",
              "11%",
              "10%"
            ],
            [
              "Floor: Standing Deposit Facility",
              "7.5%",
              "7.5%"
            ]
          ],
          "n": "Source: Bangladesh Bank decision of December 23, 2026, as reported by The Daily Star and The Business Standard."
        }
      ],
      "q": [
        "What is the new policy rate in Bangladesh, and when does it start?",
        "What is the interest rate corridor, and which part of it did not change?",
        "Why do supporters hope the rate cut will help the economy?",
        "Why do some economists think the cut is premature?",
        "Why might banks still prefer Treasury bills to lending to private companies?"
      ],
      "f": [
        "Have you ever compared interest rates before taking a loan or opening a savings account? What did you look at?",
        "If loans became cheaper in your country, would you borrow money for something? Why or why not?",
        "Do you think people should be rewarded more for saving or for spending? Explain your view.",
        "How do rising prices affect your family's monthly budget?",
        "Would you rather keep your savings in a bank, in gold, or somewhere else? Why?"
      ]
    },
    {
      "c": 2,
      "l": 0,
      "d": "2026-12-27",
      "a": [
        "globe",
        "box"
      ],
      "t": "Twelve Grapes at Midnight: Spain's Lucky New Year",
      "src": "Based on reporting by NPR and CBS News.",
      "p": [
        "In Spain, New Year's Eve has a special name: Nochevieja, or \"old night.\" At midnight, many people eat twelve grapes. It is one of the most famous traditions in the country. This year, families will do it again on the night of December 31.",
        "The rule is simple. At midnight, a big clock rings twelve times. You eat one grape with each chime. You must finish all twelve grapes before the last chime ends.",
        "Each grape stands for one month of the new year. People say that if you eat all twelve in time, you will have good luck for the whole year. Some people joke that missing a grape brings a little bad luck. But most people just laugh.",
        "The most famous clock is in Madrid, in a big square called Puerta del Sol. Many people go there to hear the bells. Many more families stay at home and watch the clock on live TV. After the grapes, some young people go out and celebrate until sunrise.",
        "Eating fast is not easy! Twelve grapes in a few seconds is a lot. Many people choose small green grapes with no seeds. Other people like grapes with seeds. They say the seeds make each bite crunchy.",
        "In the last week of December, supermarkets sell big boxes of grapes. Some shops sell small packs with exactly twelve grapes inside. You can also buy cans of peeled grapes with no seeds. These cans are very popular because the grapes are easy to eat.",
        "Nobody knows exactly how the tradition started. One story says that grape farmers in Alicante, in the east of Spain, had too many grapes in the early 1900s. So they had a smart idea. They sold them as \"lucky grapes\" for New Year's Eve.",
        "Today, the grapes are a fun family moment. People look at each other, try not to laugh and chew very fast. When the last chime rings, everyone cheers, hugs and says \"Happy New Year!\""
      ],
      "v": [
        "grape",
        "chime",
        "midnight",
        "luck",
        "seed",
        "cheer"
      ],
      "q": [
        "What do many people in Spain eat at midnight on New Year's Eve?",
        "What does each grape stand for?",
        "Where is the most famous clock in Spain?",
        "Why do some people choose small grapes with no seeds?",
        "According to one story, who started the tradition, and why?"
      ],
      "f": [
        "How does your family celebrate the start of a new year?",
        "Do you think you could eat twelve grapes in a few seconds? Why or why not?",
        "Do you prefer to celebrate at home with family or outside with many people?",
        "Is there a special food that people in your country eat for good luck?",
        "What is one thing you hope for in the new year?"
      ]
    },
    {
      "c": 3,
      "l": 1,
      "d": "2026-12-27",
      "a": [
        "espresso",
        "box"
      ],
      "t": "Smaller Capsules, Weaker Coffee? The Nespresso Shrinkflation Story",
      "src": "Based on reporting by Daily Coffee News, Fortune and Money.ca (with figures from Business Insider).",
      "p": [
        "Many coffee lovers start the day with a capsule machine. Recently, fans of Nespresso, the capsule brand owned by the Swiss food company Nestlé, began to complain that their morning coffee was not as strong as before and tasted thin. The story spread quickly online, and coffee news sites wrote about the backlash again this week.",
        "Most of the complaints first appeared on Reddit and TikTok. Some customers said a coffee they had enjoyed for years no longer tasted good. Others compared old and new boxes and noticed that the weight printed on the package was lower.",
        "Reporters then checked the numbers. According to Business Insider, a sleeve of ten Melozio capsules for Nespresso's Vertuo machines seems to have dropped from 125 grams of coffee to 108 grams. That is almost 14 percent less coffee, but the price did not go down.",
        "There is a special word for this: shrinkflation. It happens when a company keeps the price of a product the same but quietly puts less inside the package. Shoppers pay the same money for a smaller amount. In Canada, the national statistics office even counts a smaller pack at the same price as a price increase.",
        "Nespresso has confirmed that it changed some of its capsules. The company says it created a new two-step roasting process to bring out better flavors, and that coffee drinkers tested the new recipe before it reached shops. It also says customers who prefer the old taste can speak to its coffee specialists.",
        "Why would a company make this kind of change? In late 2024, when coffee beans were very expensive, Nestlé said it planned to raise prices and make some packs smaller. Arabica coffee reached a record price of about $4.41 a pound in February 2025. Since November 2026, coffee prices have been about 40 percent lower than that record, but the smaller capsules are still on the shelves.",
        "Experts say shoppers often get angrier about shrinkflation than about a simple price rise, because it feels hidden. Taste matters too: less coffee in each capsule can really change the cup. Vertuo owners also have few other choices, because their machines cannot use capsules from other brands.",
        "For now, many loyal customers are reading labels more carefully. Some compare the weight printed on each box, and others are trying different coffees. The story is a useful reminder for all of us: when you buy food or drinks, check how much is inside, not only how much it costs."
      ],
      "v": [
        "capsule",
        "shrinkflation",
        "complain",
        "backlash",
        "recipe",
        "loyal"
      ],
      "q": [
        "What did Nespresso customers complain about?",
        "Where did most of the complaints first appear, and what did some people notice on the boxes?",
        "How much coffee was in a sleeve of ten Melozio capsules before and after the change?",
        "What reason does Nespresso give for changing some of its capsules?",
        "Why do experts say shrinkflation makes shoppers angrier than a normal price rise?"
      ],
      "f": [
        "How do you usually make your coffee or tea at home?",
        "Have you ever noticed a product getting smaller while the price stayed the same? What was it?",
        "Would you prefer a company to raise its price or to make its product smaller? Why?",
        "Do you read the weight or size on a package before you buy it?",
        "Are you a loyal customer of any brand? What would make you stop buying it?"
      ]
    },
    {
      "c": 4,
      "l": 2,
      "d": "2026-12-27",
      "a": [
        "newspaper",
        "globe"
      ],
      "t": "Why Do Cats Have Slit Pupils? A Study of 721 Mammals Offers a New Answer",
      "src": "Based on reporting by Phys.org and the journal Proceedings of the Royal Society B.",
      "p": [
        "Look closely at a house cat in bright sunlight and you will see that the black centre of its eye, the pupil, has shrunk to a thin vertical line. Humans, by contrast, have round pupils. For decades, scientists have tried to explain why some mammals have slit-shaped pupils, and a new study suggests that the most popular answer may be wrong.",
        "The research appeared in the journal Proceedings of the Royal Society B on December 23, 2026, and the science news site Phys.org reported on it the following day. It was carried out by two researchers in Sydney, Australia: Jesse Parsons, an independent scientist, and John Morris of Westmead Hospital.",
        "The pair studied 721 species of land mammals. They sorted the animals' pupils into four shapes (round, vertical slit, vertically oval and horizontal) and then compared these shapes with information about each animal's diet, the way it finds food, the time of day it is active, its body size and the angle of its eye sockets.",
        "Until now, many experts believed that vertical pupils mainly helped ambush hunters, animals such as cats that wait quietly and then jump on their prey. Another common idea was that slit pupils protect sensitive eyes from strong light. The new data did not support either explanation. The researchers found no clear link to ambush hunting; in fact, only about one in five ambush predators in the study had vertical pupils.",
        "Surprisingly, slit pupils turned out to be common among plant-eaters. Koalas, chinchillas, some gerbils and bamboo rats all have them. What these animals tend to share is a small body, a habit of being active at night or at dusk, and eye sockets that point in a more upright direction.",
        "To understand why this shape might be useful, the team built a computer model of a cat's eye and traced how rays of light travel through it. When the pupil narrowed in dim, twilight-like conditions, a vertical slit let in about 11 percent more light from the sides than a round pupil did.",
        "This suggests that vertical pupils may help small nocturnal animals with peripheral vision, which means seeing what is happening to their left and right without turning their heads. For a small animal, spotting movement at the edge of its view in the dark could mean finding food or noticing danger in time.",
        "The authors are careful about their conclusions. Their idea is based on a model, not on tests with living animals, so it does not yet prove that these creatures actually see better or survive longer. The study also did not examine whether slit pupils reduce glare from the sky above.",
        "Even so, the work shows how a large comparison across hundreds of species can challenge ideas that have been repeated for years. The next step will be to test the theory in real animals, which could finally explain what that thin black line in a cat's eye is really for."
      ],
      "v": [
        "pupil",
        "nocturnal",
        "predator",
        "ambush",
        "peripheral",
        "dim"
      ],
      "q": [
        "How many mammal species did the two researchers study, and what information did they compare?",
        "What were the two older explanations for vertical pupils, and what did the new study find about them?",
        "Which kinds of animals turned out to have slit pupils most often?",
        "What did the computer model of a cat's eye show about vertical and round pupils in dim light?",
        "Why do the authors say their conclusions are not yet proven?"
      ],
      "f": [
        "Have you ever noticed the shape of an animal's pupils, for example a cat's or a goat's? What did you see?",
        "Do you think it is worth spending time and money on research about animal eyes? Why or why not?",
        "How good is your own peripheral vision? In which situations, such as driving or playing sports, is it important?",
        "The study challenged an idea that many experts had repeated for years. Can you think of something you once believed that later turned out to be wrong?",
        "If you could study any animal for a year, which one would you choose and what question would you try to answer?"
      ]
    },
    {
      "c": 5,
      "l": 0,
      "d": "2026-12-27",
      "a": [
        "robot",
        "tablet"
      ],
      "t": "How Does AI Make a Picture from Words?",
      "src": "Based on reporting by Built In and How-To Geek.",
      "p": [
        "You type a few words, like \"a cat on a red chair.\" A few seconds later, you see a new picture. Tools like Midjourney, DALL-E and Stable Diffusion can do this. But how do they work?",
        "Most of these tools use a method called \"diffusion.\" The main idea is surprising. The AI starts with noise. Noise looks like the grey dots on an old TV screen. There is no picture in it at all.",
        "First, the AI must learn. During training, it sees a very large number of real pictures. Step by step, the computer adds a little noise to each picture. In the end, the picture is only noise.",
        "Then the AI practices the opposite job. It looks at a noisy picture and guesses which part is noise. It removes a small part of the noise. It does this again and again. Slowly, it learns how to make a clear picture from a messy one.",
        "When you write a prompt, the AI begins with new random noise. It cleans the noise away in many small steps. Your words guide each step, so the dots slowly become a cat on a red chair.",
        "Because the noise is random, every picture is different. You can use the same words twice and get two new pictures. More steps usually give more detail, but they also take more time.",
        "These tools are not perfect. Sometimes a person in the picture has too many fingers. You can fix small problems with a tool called \"generative fill.\" It erases one part of the picture and makes that part again.",
        "So be patient and try different words. Describe the colors, the place and the style clearly. A good picture often needs a few tries, so do not stop after the first one."
      ],
      "v": [
        "noise",
        "guess",
        "remove",
        "random",
        "detail",
        "erase"
      ],
      "q": [
        "What method do most AI image tools use?",
        "What does noise look like, according to the article?",
        "What does the computer do to real pictures during training?",
        "Why is every new picture different, even with the same words?",
        "What can you do if a person in the picture has too many fingers?"
      ],
      "f": [
        "Have you ever made a picture with an AI tool? What did you make?",
        "What picture would you like an AI tool to make for you today?",
        "Do you think AI pictures are real art? Why or why not?",
        "Would you use an AI picture for a school project or for work? Why?",
        "Do you prefer to draw or take photos yourself, or to use AI? Why?"
      ]
    },
    {
      "c": 0,
      "l": 2,
      "d": "2026-12-28",
      "a": [
        "car",
        "book"
      ],
      "t": "Michelin: How a Punctured Bicycle Tyre Led to a Famous Guide",
      "src": "Based on reporting by the Michelin Guide, Michelin and Encyclopedia.com.",
      "p": [
        "When people hear the name Michelin, many think of two very different things: car tyres and famous restaurant awards. The link seems strange, but it makes sense once you know how a small rubber workshop in France became a global brand.",
        "The story begins in Clermont-Ferrand, where a family firm had made rubber goods such as balls and hoses since the 1830s. In the late 1880s, two brothers, André and Édouard Michelin, took charge of the struggling business and in 1889 founded Michelin et Compagnie. Surprisingly, its best seller was rubber brake pads for horse-drawn carriages.",
        "That year, a cyclist brought in a damaged air-filled tyre that was fixed firmly to its wheel. Repairing the puncture took about three hours, plus a night of drying, and the repair still failed. The brothers saw an opportunity: what if a tyre could be removed and mended in minutes?",
        "In 1891 they patented a detachable bicycle tyre that did exactly that. In a 1,200-kilometre race that autumn, their rider suffered five punctures yet won by about eight hours. By 1893, around 10,000 cyclists were riding on Michelin tyres.",
        "The brothers soon turned their attention to cars. In 1895 they announced the first air-filled car tyre and tested it in a gruelling race. Their car finished last of the nine that reached the end, but it proved the idea could work.",
        "They also understood marketing. In 1894, Édouard looked at a stack of tyres and remarked that, with arms, it would look like a man. The cartoonist O'Galop turned the idea into a drawing, and in 1898 the mascot Bibendum, better known as the Michelin Man, was unveiled.",
        "Their cleverest idea, however, was a book. In 1900, when France had fewer than 3,000 cars, they published a free guide with maps, tyre-changing tips and lists of places to eat and sleep. The logic was simple: more driving meant more worn-out tyres to replace.",
        "In 1920 the guide stopped being free, reportedly after André found copies being used to hold up a workbench in a tyre shop. Michelin also began sending anonymous inspectors to judge restaurants. The first stars appeared in 1926, and today the guide rates more than 15,000 restaurants in over 35 territories.",
        "Michelin kept innovating. Its radial tyre, patented in 1946 and put on sale in 1949, proved far more durable than older designs. From one ruined bicycle tyre, the brothers built a company that shows how solving a small, annoying problem can open the road to enormous success."
      ],
      "v": [
        "puncture",
        "detachable",
        "mascot",
        "anonymous",
        "inspector",
        "durable"
      ],
      "q": [
        "What did the Michelin family business make before the brothers took charge?",
        "What problem did the cyclist's tyre show the brothers in 1889?",
        "How did Michelin prove that its detachable tyre was useful?",
        "Why did the brothers publish a free guide in 1900, when there were very few cars in France?",
        "What changes did the guide go through from 1920 onwards?"
      ],
      "f": [
        "Can you think of a product that was invented because someone was annoyed by a small problem?",
        "Why do you think a tyre company's restaurant guide became so trusted around the world?",
        "Do you think people really value things more when they have to pay for them? Why or why not?",
        "How important is a mascot or logo to a company's success? Which mascots do you remember?",
        "If you ran a company, what free service could you offer that would also help your business grow?"
      ]
    },
    {
      "c": 1,
      "l": 0,
      "d": "2026-12-28",
      "a": [
        "coins",
        "bank"
      ],
      "t": "How Kuwait Pays: Cards, Phones and Cash in 2026",
      "src": "Based on reporting by Times Kuwait, Al-Anba and The Edge for Economic Consultancy, using data from the Central Bank of Kuwait.",
      "p": [
        "Every day, people in Kuwait pay for food, petrol, clothes and coffee. New numbers from the Central Bank of Kuwait show how they pay, from January to November 2026.",
        "In these months, people spent about 51.9 billion Kuwaiti dinars through banks. That is about 155 million dinars every day. Each day, there were about 4.6 million payments. One payment like this is called a transaction.",
        "The biggest part was shopping in stores. Every day, people paid about 52.8 million dinars with cards at shop terminals, in Kuwait and in other countries. A terminal is the small machine next to the cash desk. You tap your card on it, and it takes the money from your account.",
        "Online shopping was close behind. People paid about 46.8 million dinars a day on websites and apps.",
        "Many people also used WAMD. This is an instant payment service. With WAMD, you can send money to another person's bank account in a few seconds. You use their mobile number. Every day, people sent about 32.6 million dinars this way.",
        "Cash is still here, but it is smaller. On average, people took about 23.1 million dinars a day from ATMs. That is less than half of the money they paid in shops with cards.",
        "At the end of November, there were about 8.27 million active bank cards in Kuwait. About 6.4 million were debit cards, which use your own money. The other 1.87 million were credit cards. With these, you borrow from the bank and pay later.",
        "People also keep more money in Kuwaiti banks now. In November, deposits were about 62.6 billion dinars. That is around 6% more than one year before. The picture is clear: in Kuwait, paying with cards and phones is now much bigger than taking out cash."
      ],
      "v": [
        "transaction",
        "terminal",
        "instant",
        "average",
        "debit"
      ],
      "tb": [
        {
          "t": "How much people in Kuwait paid each day (January to November 2026)",
          "h": [
            "Way to pay",
            "Average per day (KD)"
          ],
          "r": [
            [
              "Card payments in shops",
              "52.8 million"
            ],
            [
              "Online payments",
              "46.8 million"
            ],
            [
              "WAMD instant transfers",
              "32.6 million"
            ],
            [
              "Cash from ATMs",
              "23.1 million"
            ]
          ],
          "n": "Source: Central Bank of Kuwait data, as reported by Times Kuwait and Al-Anba."
        }
      ],
      "q": [
        "How much money did people in Kuwait spend through banks every day?",
        "What is a terminal, and where can you find one?",
        "What can you do with the WAMD service?",
        "Which was bigger: money paid in shops with cards or cash taken from ATMs?",
        "What is the difference between a debit card and a credit card?"
      ],
      "f": [
        "How do you usually pay in a shop: with a card, a phone or cash?",
        "Do you shop online? What do you buy most often?",
        "Have you ever sent money to a friend with your phone? Was it easy?",
        "Do you think cash will disappear one day? Why or why not?",
        "Is it easier to spend too much money with a card than with cash? Why?"
      ]
    },
    {
      "c": 2,
      "l": 1,
      "d": "2026-12-28",
      "a": [
        "jar",
        "house"
      ],
      "t": "Oliebollen: The Sweet Dough Balls of a Dutch New Year",
      "src": "Based on reporting by SBS Food, NOS, DutchNews and I amsterdam.",
      "p": [
        "This week, in towns and cities across the Netherlands, small wooden huts are busy selling one special snack. They are called oliebollen, which means \"oil balls\" in Dutch, and for many families the last days of the year would not feel complete without them.",
        "An oliebol is a round ball of sweet dough that is fried in hot oil until it turns golden brown. The dough is made with simple things: flour, milk or water, yeast, a little sugar and salt. Many bakers also add raisins or currants, and some put in small pieces of apple.",
        "When the balls come out of the oil, they are still hot and soft inside but slightly crispy on the outside. Before eating, people sprinkle them with a thick layer of powdered sugar. Eating one without getting white sugar on your coat is almost impossible.",
        "The snack is very old. A Dutch cookbook from 1667 already had a recipe for \"oil cakes\", which were flatter than today's version and filled with raisins, apple and almonds. The round, airy oliebol that people know now became common much later, in the twentieth century.",
        "Most people buy their oliebollen from a stall on the street. These stalls appear weeks before the end of the year, and in the last days of December some popular bakers have long lines of customers waiting in the cold. Every year, newspapers and websites also publish lists of the best oliebollen, and bakers are proud when their name is on them.",
        "Next to the oliebollen, the stalls sell appelflappen. These are rings or pieces of apple covered in batter, fried in the same way and also dusted with sugar. Some families prefer to stay at home and fry both snacks together in their own kitchen.",
        "Bakers like to try new ideas, too. In Amsterdam, some stalls now sell oliebollen filled with chocolate cream, pistachio or spiced pumpkin. One modern version, sometimes called the \"Dubai bol\", is even filled with pistachio cream and crispy kanafeh, the sweet pastry loved in many Arab countries.",
        "On New Year's Eve, families and friends sit together, share a big bag of oliebollen and wait for midnight. On New Year's Day, thousands of brave people run into the cold sea or a lake for a New Year swim. For many Dutch people, these two traditions, the sweet snack and the icy swim, are the perfect way to start the year."
      ],
      "v": [
        "dough",
        "fry",
        "crispy",
        "sprinkle",
        "stall",
        "batter"
      ],
      "q": [
        "What does the word oliebollen mean in English?",
        "What simple ingredients are used to make the dough?",
        "How were the \"oil cakes\" in the 1667 cookbook different from today's oliebollen?",
        "What are appelflappen, and where can people buy them?",
        "What do thousands of Dutch people do on New Year's Day?"
      ],
      "f": [
        "Is there a special food that your family always eats at the end of the year or on a holiday?",
        "Would you prefer to buy oliebollen from a street stall or make them at home? Why?",
        "Why do you think fried and sweet foods are popular in cold winter months?",
        "Do you like it when bakers add new flavours to old traditional snacks, or do you prefer the classic version?",
        "Which sweet from your own country would you like visitors from the Netherlands to try?"
      ]
    },
    {
      "c": 3,
      "l": 2,
      "d": "2026-12-28",
      "a": [
        "beans",
        "cup"
      ],
      "t": "Decaf Coffee: How the Caffeine Comes Out",
      "src": "Based on reporting by Scientific American and Live Science.",
      "p": [
        "Many people love the taste and aroma of coffee but prefer to drink it in the evening without staying awake half the night. For them, decaffeinated coffee, usually called decaf, is the answer. Yet few drinkers stop to wonder how a natural substance that sits deep inside every bean can be taken out while the flavor stays behind.",
        "The story goes back more than a century. According to a popular account, a German coffee merchant named Ludwig Roselius received a shipment of beans in the early 1900s that had been accidentally soaked in seawater. The beans had lost much of their caffeine, but they still tasted like coffee. Roselius turned this happy accident into a method, which he patented in 1906, and his company, Kaffee HAG, made decaf a familiar product across Europe.",
        "His early process relied on benzene, a chemical that dissolved the caffeine well but is no longer used in food today. Since then, coffee makers have developed several cleaner techniques. All of them share one important rule: the work is done on green, unroasted beans, which are first moistened with water or steam so that the caffeine can move out of them more easily.",
        "The most common approach is the solvent method. The wet beans are rinsed with a liquid such as ethyl acetate, a compound that also occurs naturally in some fruits, or methylene chloride. The solvent picks up the caffeine, and the beans are then washed and steamed to remove any remaining traces before they are dried.",
        "A second approach uses only water. In the famous Swiss Water Process, which went into commercial use in the late 1970s or early 1980s, beans are first soaked in hot water to create a liquid full of coffee flavor. This liquid is passed through charcoal filters, which absorb the caffeine but let the flavor compounds through. Fresh beans are then placed in this special liquid, and their caffeine slowly moves out while their taste stays inside.",
        "The third approach is the most high-tech. A scientist named Kurt Zosel patented it in 1970. Here, carbon dioxide, the same gas found in fizzy drinks, is put under enormous pressure, roughly 250 to 300 times normal air pressure. In this state it behaves like a liquid and pulls caffeine from the beans. The equipment is expensive, but the gas can be reused again and again.",
        "No method is perfect. Depending on the technique, between about 94 and 98 percent of the caffeine is removed. In the United States, a coffee labeled decaf must have lost at least 97 percent of its original caffeine, while the European standard is even stricter. As a result, a typical cup of decaf still contains a few milligrams of caffeine, compared with roughly 80 to 100 milligrams in a regular cup.",
        "Interestingly, the caffeine that is taken out is not simply thrown away. Companies often collect it and sell it to makers of soft drinks and other products. In this way, one industry's leftover becomes another industry's ingredient.",
        "Decaf makes up about 12 percent of the coffee people drink around the world. The next time you order a cup in the evening, you might remember the long journey those beans have taken, from a soggy cargo of beans to modern machines full of water, charcoal and pressurized gas."
      ],
      "v": [
        "soak",
        "solvent",
        "dissolve",
        "charcoal",
        "shipment",
        "absorb"
      ],
      "q": [
        "According to the popular account, what happened to the shipment of beans that Ludwig Roselius received?",
        "Why are beans moistened before the caffeine is removed?",
        "How does the Swiss Water Process remove caffeine without using chemical solvents?",
        "What happens to carbon dioxide when it is put under very high pressure?",
        "What usually happens to the caffeine after it is taken out of the beans?"
      ],
      "f": [
        "Do you drink decaf coffee or tea? Why or why not?",
        "Which of the three methods described in the text sounds the most interesting to you, and why?",
        "Can you think of other famous inventions that started with an accident?",
        "Should coffee companies tell customers which decaf method they use? Explain your view.",
        "At what time of day do people in your country usually drink coffee, and does that affect their choice of drink?"
      ]
    },
    {
      "c": 4,
      "l": 0,
      "d": "2026-12-28",
      "a": [
        "ship",
        "globe"
      ],
      "t": "Big Boats Race from Sydney to Hobart",
      "src": "Based on reporting by ABC News (Australia), Taipei Times (AFP), Boating NZ and the official race website.",
      "p": [
        "A famous sailing race started in Australia on Saturday, 26 December 2026. It is the Sydney to Hobart Yacht Race. This year is the 81st race. The first race was in 1945.",
        "The boats leave from Sydney Harbour. Then they sail south along the coast to Hobart, a city on the island of Tasmania. The trip is long, and the sea can be very rough.",
        "This year, 91 yachts started the race. Some are small, and some are very big. Eight boats came from other places, like New Zealand, Hong Kong, Poland and the United States.",
        "The first day was slow. The wind was very light in the evening, and the big boats almost stopped. Then the wind came back at night, and the boats moved much faster.",
        "Four huge boats are fighting to finish first. Each one is about 30 metres long. On Monday morning, a boat called Tribeca Loyal was in front. It was about 120 nautical miles from Hobart. InfoTrack was second.",
        "Tribeca Loyal is not a new boat. It used to have the name Comanche. With that name, it was the first boat to reach Hobart five times. Now it has a new owner and a new crew.",
        "Two boats left the race early because of technical problems. The other 89 boats are still sailing. Many of the smaller boats must still cross Bass Strait. This piece of sea between Australia and Tasmania is often difficult.",
        "The leaders may reach Hobart on Monday evening, Australian time, but this is not certain yet. The race has a second prize too. Experts compare the time of every boat with its size and type, so a small boat can also win. The whole fleet will need a few more days to reach Hobart."
      ],
      "v": [
        "yacht",
        "harbour",
        "crew",
        "strait",
        "fleet"
      ],
      "q": [
        "When did the race start, and when was the first race?",
        "Where do the boats start, and where do they finish?",
        "Why was the first day of the race slow?",
        "What was the old name of Tribeca Loyal?",
        "Why did two boats leave the race early?"
      ],
      "f": [
        "Have you ever been on a boat? Did you like it?",
        "Would you like to sail on the sea for many days? Why or why not?",
        "Why do you think people enjoy dangerous sports like long sailing races?",
        "Is it fair that a small boat can win a prize against big boats? Explain your answer.",
        "What sports on the sea are popular in your country?"
      ]
    },
    {
      "c": 5,
      "l": 1,
      "d": "2026-12-28",
      "a": [
        "globe",
        "tablet"
      ],
      "t": "Proton Launches a Free AI Translator That Protects Your Privacy",
      "src": "Based on reporting by BetaNews and TechRadar, and Proton's own announcement.",
      "p": [
        "On 21 December 2026, the Swiss technology company Proton launched a new tool called Proton Translate. Proton is best known for its secure email service, Proton Mail. The new translator is free, and it works with 75 languages.",
        "Proton Translate is powered by Lumo, the company's own AI assistant. People can use it in a web browser, and they do not need an account for basic use. Proton describes it as a private alternative to popular services like Google Translate.",
        "The tool accepts several kinds of input. Users can type text, upload photos and documents, or speak into the microphone. With dictation, the tool first turns the spoken words into text and then translates them.",
        "Documents are an important part of the service. Users can upload PDF files, Word documents and PowerPoint slides. The translated file can keep its original layout, and it appears side by side with the original, so the two versions are easy to compare.",
        "There are also useful choices. A quick mode gives fast results, while a careful mode takes longer but is more accurate. Users can ask for a formal or casual style, choose a literal or natural translation, and explain who the text is for.",
        "Privacy is the main selling point. According to Proton, text is encrypted before it leaves the computer, and the reply is unlocked inside the browser. The company says it keeps no logs and never uses people's words to train its AI. Processing happens on servers in Switzerland and other parts of Europe.",
        "However, some reporters noted that Proton's AI server must still unlock and read the content in order to translate it, so users with very sensitive files should think carefully. There are limits, too: 2,000 characters per translation without an account, 5,000 with a free account and 10,000 for paying customers.",
        "Proton also released a tool for developers, so other apps can add the translator. It costs about five dollars for one million characters. Proton says it first built the translator for its own staff, because it did not want to send private work to other services."
      ],
      "v": [
        "encrypt",
        "layout",
        "dictation",
        "alternative",
        "accurate",
        "formal"
      ],
      "q": [
        "When did Proton launch Proton Translate, and how many languages does it support?",
        "What are three ways that users can give the tool something to translate?",
        "What is the difference between the quick mode and the careful mode?",
        "What does Proton say happens to users' text before it leaves the computer?",
        "Why did Proton first build the translator, according to the company?"
      ],
      "f": [
        "Which translation app or website do you use most often, and why?",
        "Would you trust an online tool to translate a private document? Why or why not?",
        "Do you think AI translators will make learning a new language less important? Explain your answer.",
        "When is a formal style better than a casual style in your own writing?",
        "How much would you pay for a translation tool that promises to keep your words private?"
      ]
    },
    {
      "c": 0,
      "l": 0,
      "d": "2026-12-29",
      "a": [
        "jar",
        "house"
      ],
      "t": "Play-Doh: How a Wallpaper Cleaner Became a Favourite Toy",
      "src": "Based on reporting by Smithsonian Magazine and The Strong National Museum of Play.",
      "p": [
        "Many children love Play-Doh. It is a soft and colorful dough. Kids press it, roll it and make it into any shape they want. But this famous toy did not start as a toy. It started as a cleaner for walls.",
        "The story begins in Cincinnati, a city in the United States. A small soap company there, called Kutol, was in trouble. In the 1930s, it began to sell a soft putty for cleaning wallpaper. The putty was made mainly from flour, water and salt.",
        "Why did people need it? Many homes used coal for heat. Burning coal made black soot, and the soot made the wallpaper dirty. People rubbed the soft putty on the walls, and the dirt came off.",
        "Then homes changed. In the 1950s, many families used oil, gas and electricity instead of coal. There was less soot, so fewer people bought the cleaner. The company was in danger again.",
        "Help came from inside the family. Kay Zufall was a teacher at a nursery school. Her brother-in-law, Joe McVicker, ran the company. Kay read that children could make things with wallpaper cleaner. She tried it with her young students, and they loved it.",
        "Kay told Joe to sell the putty as a toy. She also helped to choose a new name: Play-Doh. In 1956, the company started to sell it as a toy. At first, the dough was only white. Later, red, yellow and blue came.",
        "Sales grew fast when the toy appeared on children's TV shows. In 1965, the big food company General Mills bought it. Today the toy company Hasbro owns Play-Doh. People around the world have bought billions of cans.",
        "Play-Doh shows that a product can have a second life. When one idea stops working, a new idea can start. Sometimes the answer to a problem is already in your hands."
      ],
      "v": [
        "wallpaper",
        "soot",
        "cleaner",
        "putty",
        "shape"
      ],
      "q": [
        "What was Play-Doh first made for?",
        "What was the putty mainly made from?",
        "Why did people buy less wallpaper cleaner in the 1950s?",
        "Who was Kay Zufall, and how did she help the company?",
        "Which company owns Play-Doh today?"
      ],
      "f": [
        "Did you play with Play-Doh or a similar dough when you were a child? What did you make?",
        "Can you think of another product that people now use in a new way?",
        "Why do you think children like toys that they can shape with their hands?",
        "Have you ever found a new use for an old thing at home? Tell the story.",
        "If your business was in trouble, would you ask your family for ideas? Why or why not?"
      ]
    },
    {
      "c": 1,
      "l": 1,
      "d": "2026-12-29",
      "a": [
        "bank",
        "globe"
      ],
      "t": "Citi Gets a Licence to Return to Full Banking in Saudi Arabia",
      "src": "Based on reporting by The National and Sabq.",
      "p": [
        "Citi, one of the largest banks in the United States, has received a licence to open a full-service branch in Saudi Arabia. The bank shared the news on 23 December 2026. It means Citi will be able to offer complete banking services in the country again, 22 years after it left.",
        "Citi worked in Saudi Arabia for many years in the past. It owned part of a local bank called Samba, which was once known as the Saudi American Bank. In 2004, Citi sold its 20% share in Samba and stopped doing normal banking in the country.",
        "However, it did not disappear completely. In 2017, it got a licence from the country's capital market regulator. This allowed it to do investment banking, such as helping companies raise money by selling shares and bonds. In 2025, Citi also opened a regional headquarters in Riyadh.",
        "So what exactly is a branch? When a foreign bank opens a branch, it does not create a new, separate company. The branch is part of the parent bank, so it can depend on the bank's large global size and its network in more than 180 countries and jurisdictions.",
        "The new branch will not be for ordinary people who want a savings account or a debit card. Instead, it will serve big organisations, such as institutions and multinational companies that work in many countries. This is called corporate banking, and it is different from retail banking, which serves individual customers.",
        "These large clients need help with financing, trade and treasury. Financing means lending money for projects. Trade services help a company pay safely for goods it buys from abroad. Treasury means managing a company's cash and currencies, for example moving money between countries or changing riyals into dollars.",
        "Saudi Arabia is the biggest banking market in the Gulf, and many global banks want to expand there. Citi's head in Saudi Arabia described the licence as an important milestone for the bank in the country. The Saudi Central Bank welcomed the news and said it shows that the country's banking sector is stable and attractive.",
        "Citi has not yet said when the branch will open or where it will be. For now, the licence is only the first step. When the branch does open, large companies in Saudi Arabia will have one more international bank to choose from, and more competition can often lead to better services."
      ],
      "v": [
        "licence",
        "branch",
        "multinational",
        "retail",
        "treasury",
        "expand"
      ],
      "q": [
        "When did Citi share the news about its new licence in Saudi Arabia?",
        "Which local bank did Citi once own part of, and what happened to that share in 2004?",
        "What did Citi's 2017 licence allow it to do?",
        "Who will the new branch serve, and who will it not serve?",
        "What does the word 'treasury' mean for a company, according to the text?"
      ],
      "f": [
        "Do you know any foreign banks that work in your country? What do they offer?",
        "Would you prefer to use a local bank or an international bank? Why?",
        "Why do you think big companies need different services from ordinary customers?",
        "Have you ever needed to change money from one currency into another? How did you do it?",
        "Do you think more competition between banks is good for customers? Explain your answer."
      ]
    },
    {
      "c": 2,
      "l": 2,
      "d": "2026-12-29",
      "a": [
        "house",
        "cup"
      ],
      "t": "Toshikoshi Soba and the Big Clean: How Japan Says Goodbye to the Year",
      "src": "Based on reporting by Nippon.com and Tokyo Weekender.",
      "p": [
        "While people in many countries are planning fireworks and parties, households across Japan are getting ready for Ōmisoka, the last day of the year, which falls this Thursday, December 31. For many families, the day is less about loud celebration and more about two quiet habits: a thorough clean of the home and a warm bowl of noodles called toshikoshi soba.",
        "The cleaning is known as ōsōji, which simply means \"big cleaning.\" In the final days of December, people wipe windows, scrub kitchen floors, wash curtains and sort through crowded cupboards. The custom is thought to go back to the Edo period, which lasted from 1603 to 1868, and over the centuries it spread to ordinary homes all over the country.",
        "Ōsōji is not only practical. Clearing away a whole year of dust and clutter is a way to welcome the new year in a fresh, tidy home. Many people also say the work gives them a moment to look back on the months behind them and decide what they really want to keep, both in the house and in their lives.",
        "Once the house is clean, attention turns to the kitchen. The name toshikoshi soba means roughly \"year-crossing noodles.\" Soba are long, thin noodles made from buckwheat flour, and they are usually served either hot in a light fish-based broth or cold with a dipping sauce on the side. Popular toppings include spring onions, fish cake, seaweed and crispy tempura.",
        "Like many festive foods, these noodles carry symbolic meanings. Because they are long, they are linked to longevity, a long and healthy life. At the same time, soba breaks easily when you bite it, so eating it is said to \"cut off\" the troubles and misfortune of the old year. The buckwheat plant is also famous for being tough and able to grow in poor soil, which adds to the idea of strength.",
        "There is an even more surprising story. In the past, goldsmiths are said to have used fine soba flour to gather tiny bits of gold dust from their workshops. For this reason, some people believe that a bowl of soba at the end of December can bring wealth in the coming year. One Tokyo restaurant even serves soba decorated with gold leaf on New Year's Eve for extra luck.",
        "Historians generally believe the soba tradition began around the middle of the Edo period, possibly in Osaka, and many sources date it to the mid-to-late 1700s. Not everyone eats exactly the same dish, however. In western Japan, many families choose thick, chewy udon noodles instead of soba.",
        "Timing matters too. Most people enjoy their noodles in the evening or shortly before midnight, often with relatives at home. December 31 is reported to be the busiest day of the year for soba restaurants, and long queues outside popular shops are common. Afterwards, many families relax, watch year-end television or go out to countdown events.",
        "The calm mood continues into January. During the first three days of the new year, known as sanganichi, many households traditionally give the kitchen a rest and eat osechi, special dishes prepared in advance. In this way, the final evening of December, with a spotless house and a steaming bowl of soba, becomes a gentle bridge between one year and the next."
      ],
      "v": [
        "thorough",
        "scrub",
        "clutter",
        "buckwheat",
        "longevity",
        "misfortune"
      ],
      "q": [
        "What two quiet habits do many Japanese families focus on during Ōmisoka?",
        "What kinds of jobs do people do during ōsōji, and why is it more than just practical?",
        "What is soba made from, and in which two ways is it usually served?",
        "Why are soba noodles linked to both a long life and leaving bad luck behind?",
        "What do many families in western Japan eat instead of soba?"
      ],
      "f": [
        "Do you or your family do a big clean before a special day? What do you clean first?",
        "Which of the meanings behind toshikoshi soba do you find most interesting, and why?",
        "Is there a food that your family always eats on a particular day of the year?",
        "Do you prefer a quiet end to the year at home or a loud celebration with fireworks? Why?",
        "If you could clear away one kind of clutter from your life before the new year, what would it be?"
      ]
    },
    {
      "c": 3,
      "l": 0,
      "d": "2026-12-29",
      "a": [
        "beans",
        "chart"
      ],
      "t": "Dry Weather in Brazil Pushes Coffee Prices Up",
      "src": "Based on reporting by Reuters (via Business Recorder) and Barchart (via Startup Fortune).",
      "p": [
        "Coffee prices went up last week. The reason is the weather in Brazil. Brazil grows more coffee than any other country in the world, so its weather is very important for the price of coffee.",
        "On 23 December, the price of arabica coffee jumped by more than 5%. It reached about $2.95 for one pound of beans. A pound is about 450 grams. It was the highest price in seven weeks. The next day, the price went up a little more, to about $2.97. Then it fell a little.",
        "Why did this happen? Weather experts say the coffee areas of Brazil will be dry and hot. In the south of Minas Gerais, a big coffee region, there will be very little rain before 4 January. The temperature may go above 33°C.",
        "Coffee trees need water at this time of year. Small green coffee cherries are growing on the trees now. When there is no rain, the soil gets dry, and the cherries cannot grow well. So next year's harvest could be smaller.",
        "This news is a surprise. Brazil had a record harvest this season. The US farm department expects Brazil to grow 72.5 million bags of coffee. Each bag holds 60 kilograms. But now traders are thinking more about the dry weather than about the big harvest.",
        "Robusta is the other main type of coffee. Its price went up too. Vietnam grows the most robusta. Many farmers there are slow to sell their beans. They are waiting for higher prices. On 24 December, one ton of robusta cost about $2,887.",
        "What does this mean for people who drink coffee? Not much yet. In the United States, coffee in stores cost only 2.5% more in November than one year before.",
        "Coffee prices can go up and down very quickly. Traders look at the weather forecast for Brazil every day. Good rain in January could bring prices down again."
      ],
      "v": [
        "weather",
        "dry",
        "soil",
        "harvest",
        "trader",
        "jump"
      ],
      "q": [
        "Why is the weather in Brazil important for coffee prices?",
        "How much did the price of arabica coffee go up on 23 December?",
        "What weather do experts expect in the south of Minas Gerais before 4 January?",
        "Why do coffee trees need rain at this time of year?",
        "Why are many robusta farmers in Vietnam slow to sell their beans?"
      ],
      "f": [
        "How many cups of coffee or tea do you drink every day?",
        "Have you noticed that coffee in cafés or shops in your country is getting more expensive?",
        "Would you drink less coffee if the price went up a lot? Why or why not?",
        "How does very hot or dry weather change your daily life?",
        "Would you like to visit a coffee farm one day? Which country would you choose?"
      ]
    },
    {
      "c": 4,
      "l": 1,
      "d": "2026-12-29",
      "a": [
        "globe",
        "chart"
      ],
      "t": "A 20-Year-Old from India Wins the World Rapid Chess Title",
      "src": "Based on reporting by Chess.com and ChessBase India.",
      "p": [
        "A 20-year-old grandmaster from India is the new world champion of rapid chess. Pranav Venkatesh won the FIDE World Rapid Championship in Istanbul, Türkiye, on 28 December, and he did it without losing a single game.",
        "Rapid chess is much faster than classical chess. In this tournament, each player started with 15 minutes on the clock and got 10 extra seconds after every move. The open section had 13 rounds and was played over three days, from 26 to 28 December.",
        "Pranav finished unbeaten with 10 points out of 13. In the last round he defeated Praggnanandhaa, another strong Indian player. That win gave him the title outright, half a point ahead of everyone else, so there was no need for a tiebreak.",
        "The result surprised many chess fans. Pranav was not one of the favourites. His rating of 2594 was far lower than the ratings of many famous players in the field. For example, Magnus Carlsen of Norway, the defending champion, was rated 2792.",
        "Carlsen came very close to keeping his title. In the final round he had a winning position against Nodirbek Abdusattorov of Uzbekistan, but his opponent defended a difficult ending and saved the game with a draw. Carlsen finished second with 9.5 points, and Alexey Sarana was third on tiebreaks.",
        "Pranav, who comes from the city of Chennai, won a prize of €70,000. He is only the second Indian to win the open world rapid title. The first was the famous Viswanathan Anand, who won the title in 2003 and again in 2017.",
        "In the women's section, Lei Tingjie of China, who is 29, took the title with 9 points out of 11. She won her last four games, including the final round against Kateryna Lagno, who lost on time in a wild and complicated game. Lagno finished second and Mariya Muzychuk was third. Lei won €40,000.",
        "The players do not have long to rest. The World Blitz Championship, with even faster games, is scheduled to start in Istanbul on Tuesday, 29 December, and the final knockout games are planned for Wednesday. Together, the rapid and blitz events offer more than €1 million in prize money."
      ],
      "v": [
        "grandmaster",
        "tournament",
        "unbeaten",
        "outright",
        "opponent",
        "prize"
      ],
      "q": [
        "How old is Pranav Venkatesh, and where was the championship held?",
        "How much time did each player have in a rapid game in this tournament?",
        "Why did Pranav not need a tiebreak to win the title?",
        "What happened in Magnus Carlsen's final-round game?",
        "Who won the women's section, and how did she win her last game?"
      ],
      "f": [
        "Do you play chess or any other board game? Who taught you?",
        "Would you prefer to play a slow game or a fast game? Why?",
        "Why do you think young players can sometimes beat famous, higher-rated players?",
        "How do you usually feel when you have to do something under time pressure?",
        "Is there a skill you would like to practise until you are very good at it? What is it?"
      ]
    },
    {
      "c": 5,
      "l": 2,
      "d": "2026-12-29",
      "a": [
        "tablet",
        "gear"
      ],
      "t": "How Do Apps Know What You Want? Recommendation Systems Explained",
      "src": "Based on information from Netflix Help Center, YouTube Help and the Google for Developers machine learning course.",
      "p": [
        "Open a video app or an online shop, and the home screen often seems to read your mind. Behind it sits a recommendation system: software that predicts which items, out of a huge collection, you are most likely to enjoy. It is one of the most common uses of artificial intelligence, yet few people know how it actually works.",
        "Everything begins with data about your behaviour. Netflix says its system looks at what you watch, how you rate titles, the time of day, the devices you use and how long you keep watching. YouTube lists similar signals, including your searches, subscriptions, likes, dislikes and short satisfaction surveys.",
        "With this data, systems rely on two main methods. The first, called content-based filtering, compares items with each other. Google's online machine learning course offers an easy illustration: someone who has watched a couple of funny cat clips may then be shown clips of other sweet animals.",
        "The second method, collaborative filtering, compares people. If your taste is similar to another user's, and that person enjoyed a certain film, the system may recommend it to you, even if it looks nothing like what you usually watch. Netflix confirms that it also learns from members with similar tastes.",
        "Because the collection can be enormous, the work happens in stages. According to Google, the first stage, known as candidate generation, quickly narrows billions of YouTube videos down to a few hundred or a few thousand. A second, more precise model then scores these candidates and picks roughly ten to show you.",
        "In a final step called re-ranking, the system adjusts the list once more. It may remove things you have said you dislike, give newer content a boost, or mix in some variety so that your screen is not filled with only one kind of item.",
        "Recent activity usually matters most. Netflix explains that what you did lately counts more than what you did long ago, and that the strongest picks appear at the top of the page and at the start of each row, which is on the right for people who use Arabic. Interestingly, the company says it does not use age or gender.",
        "You can shape your own recommendations. Rating titles, pressing \"Not interested\" on YouTube or creating a separate profile for each family member gives the system clearer signals. YouTube also lets you turn off and delete your watch history; if you do, its home page stops suggesting videos until you build up enough new history.",
        "Recommendation systems save us time, but they also decide much of what we see every day. Understanding how they work helps you use them wisely, and reminds you to search for something completely new now and then."
      ],
      "v": [
        "recommend",
        "signal",
        "candidate",
        "enormous",
        "narrow",
        "precise"
      ],
      "q": [
        "What does a recommendation system try to predict?",
        "Which kinds of information does Netflix say its system uses?",
        "What is the difference between content-based filtering and collaborative filtering?",
        "What happens during candidate generation, and how many items are finally shown?",
        "Name two ways users can give a recommendation system clearer signals."
      ],
      "f": [
        "Which app gives you the best recommendations, and why do you think it works well for you?",
        "Have you ever been surprised by something an app recommended? What was it?",
        "Do you share an account or profile with family members? How does it affect what you see?",
        "Would you prefer an app that shows you new and different things, or one that shows you more of what you already like?",
        "Would you ever turn off your watch history to stop recommendations? Why or why not?"
      ]
    },
    {
      "c": 0,
      "l": 1,
      "d": "2026-12-30",
      "a": [
        "book",
        "box"
      ],
      "t": "Post-it Notes: How a Weak Glue Became a Big Success",
      "src": "Based on reporting by MNopedia (Minnesota Historical Society), the Lemelson-MIT Program and 3M's Post-it history page.",
      "p": [
        "Look around almost any office or classroom and you will probably see small yellow squares of paper stuck to walls, screens and books. Post-it Notes are one of the most famous office products in the world, but they began with a mistake.",
        "In 1968, Spencer Silver, a chemist at the American company 3M, was trying to make a very strong adhesive. Instead, he made a weak one. It was made of tiny round particles, so it could hold paper in place and then be pulled off without tearing it. It could even be used again.",
        "Silver thought his glue was special, but nobody knew what to do with it. For about five years, he showed it to colleagues and gave talks about it inside the company. Still, no one found a useful product.",
        "The answer came from another 3M worker, Art Fry. Fry sang in a choir, and the scrap paper he used to mark pages in his songbook kept falling out. In 1973, he remembered Silver's glue and realised it could make a bookmark that stayed in place but did not damage the pages.",
        "Turning the idea into a product took several more years. Two other 3M workers found a way to make the glue stay on one sheet of paper, and new machines had to be designed. The first version was called Press 'n Peel. Even the famous yellow colour was an accident: a nearby lab only had yellow scrap paper.",
        "In 1977, 3M tested the product in four cities, but the results were mixed, and the company almost gave up.",
        "Then, in 1978, 3M tried again in Boise, a city in the US state of Idaho. Workers handed out free samples so people could try the notes themselves. About 90 percent of the people who tried them said they would buy them.",
        "In 1980, Post-it Notes went on sale across the United States, and within about two years most offices could not do without them. Today they are sold in more than 150 countries, which shows that a failed experiment can become a great success."
      ],
      "v": [
        "adhesive",
        "colleague",
        "scrap",
        "bookmark",
        "sample"
      ],
      "q": [
        "What was Spencer Silver trying to make in 1968, and what did he make instead?",
        "Why did Art Fry need a better bookmark?",
        "Why are Post-it Notes usually yellow?",
        "What happened when 3M first tested the product in 1977?",
        "How did the free samples in Boise help the product succeed?"
      ],
      "f": [
        "Do you use sticky notes? What do you usually write on them?",
        "Have you ever made a mistake that later turned out to be useful? What happened?",
        "Silver waited five years for someone to find a use for his glue. Are you a patient person? Why or why not?",
        "Why do you think free samples make people more likely to buy a product?",
        "If you could invent a simple object to help with your studies or work, what would it be?"
      ],
      "tb": [
        {
          "t": "From Weak Glue to World Product",
          "h": [
            "Year",
            "Event"
          ],
          "r": [
            [
              "1968",
              "Spencer Silver makes a weak, reusable adhesive"
            ],
            [
              "1973",
              "Art Fry thinks of a bookmark that stays in place"
            ],
            [
              "1977",
              "First tests in four cities give mixed results"
            ],
            [
              "1978",
              "Free samples in Boise: about 90% would buy"
            ],
            [
              "1980",
              "Post-it Notes go on sale across the US"
            ]
          ]
        }
      ]
    },
    {
      "c": 1,
      "l": 2,
      "d": "2026-12-30",
      "a": [
        "bank",
        "tablet"
      ],
      "t": "Open Banking Explained: Letting Apps See Your Bank Account, Safely",
      "src": "Based on reporting by the Central Bank of Kuwait (via Open Banking Expo) and Which?.",
      "p": [
        "Imagine an app on your phone that shows the money in all your bank accounts on one screen, tracks what you spend on food and fuel, and helps you plan your savings. That is the promise of open banking, and in November the Central Bank of Kuwait published the final rules that will allow it in the country.",
        "Traditionally, your bank kept your account information to itself. If you wanted another company to see your transactions, there was no standard, safe way to do it. Open banking changes this by letting banks share customer data with other licensed firms, but only when the customer gives permission.",
        "Kuwait's framework names two main types of outside company. The first, an account information service provider, can read your account data, for example to show your balances or analyse your spending. The second, a payment initiation service provider, can start a payment from your account when you ask it to. Both must be authorised by the central bank.",
        "The key word is consent. Under Kuwait's rules, a bank may share your data only with your explicit consent, which means you must clearly say yes. If you do nothing, nothing is shared. The central bank first released a draft of the rules in June 2025, collected feedback, and then issued the final version.",
        "How does this work in practice? Britain, where the largest banks have been required to open up their data since 2018, offers a useful example. When you connect an app, you are sent to your own bank's login page and type your credentials there, so the app never sees your password.",
        "This is much safer than an older method called screen-scraping, in which apps asked customers to hand over their login details directly. According to the consumer group Which?, screen-scraping is now being phased out in the UK.",
        "You also stay in control afterwards. British customers can stop sharing at any time by looking for a section called 'open banking' or 'connections' in their bank's app.",
        "The possible uses are wide. Kuwait's central bank lists a single view of all your accounts, spending trackers, saving plans, help with loans and letters of guarantee, payment orders, and tools that compare banking products.",
        "Of course, sharing financial data always carries some risk, which is why the rules allow only licensed providers to take part and keep the final decision in the hands of the customer."
      ],
      "v": [
        "consent",
        "explicit",
        "credential",
        "framework",
        "permission"
      ],
      "q": [
        "What kind of information could an open banking app show you on one screen?",
        "What is the difference between an account information service provider and a payment initiation service provider?",
        "What does 'explicit consent' mean, and what happens if a customer does nothing?",
        "Why is logging in on your own bank's page safer than screen-scraping?",
        "How can customers in Britain stop an app from seeing their data?"
      ],
      "f": [
        "Would you be happy to let a budgeting app see your bank transactions? Why or why not?",
        "Which open banking service from the article would be most useful for you or your family?",
        "How do you usually keep track of your spending and savings today?",
        "What steps do you take to protect your banking passwords and personal data?",
        "Do you think open banking will make banks compete harder for customers? Explain your view."
      ]
    },
    {
      "c": 2,
      "l": 0,
      "d": "2026-12-30",
      "a": [
        "house",
        "globe"
      ],
      "t": "Hogmanay: Scotland's Lucky First Visitor",
      "src": "Based on reporting by Mental Floss and The Skinny, with information from Walkers Shortbread.",
      "p": [
        "In Scotland, the last night of the year has a special name. People call it Hogmanay. It is one of the biggest nights of the year for Scottish families and friends.",
        "At midnight, many people hold hands in a circle and sing an old Scottish song together. In Edinburgh, bright fireworks fill the sky above the old castle. In one town, people even swing big balls of fire through the streets.",
        "One famous custom starts just after midnight. It is called first-footing. The first person to step into your home in the new year is the \"first-foot.\" People believe this visitor brings good or bad luck for the whole year.",
        "The first-foot should not arrive with empty hands. In the past, a visitor often brought a piece of coal for warmth and a coin for wealth. Today, many people bring other gifts, such as special food.",
        "Shortbread is a popular gift. It is a sweet, buttery biscuit from Scotland. Another gift is black bun. This is a dark fruit cake inside a layer of pastry. Not everyone eats black bun now, but it is still a famous New Year food.",
        "In old times, families hoped their first-foot would be a tall man with dark hair. They believed he would bring good luck. A visitor with fair hair was thought to be unlucky.",
        "Sometimes guests leave a house just before midnight. Then they knock on the door again after midnight, so they can be the first-foot! On New Year's Day, many families eat a hot steak pie together.",
        "Some brave people even run into icy cold water on January 1. Hogmanay shows that the New Year is a time for visiting friends, sharing food and wishing everyone a happy year."
      ],
      "v": [
        "luck",
        "coal",
        "pastry",
        "warmth",
        "wealth"
      ],
      "q": [
        "What do people in Scotland call the last night of the year?",
        "Who is the \"first-foot\"?",
        "Why did a first-foot bring coal and a coin in the past?",
        "What is black bun?",
        "Why do some guests leave a house just before midnight?"
      ],
      "f": [
        "How does your family celebrate the start of a new year?",
        "Do people in your country bring gifts when they visit a home? What do they bring?",
        "Would you like to be the first visitor to a friend's home? Why or why not?",
        "Shortbread is a famous sweet from Scotland. What is a famous sweet from your country?",
        "Do you believe some things can bring good luck? Give an example."
      ]
    },
    {
      "c": 3,
      "l": 1,
      "d": "2026-12-30",
      "a": [
        "cup",
        "beans"
      ],
      "t": "The French Press: Simple Coffee with a Long Story",
      "src": "Based on reporting by Wikipedia and European Coffee Trip.",
      "p": [
        "The French press is one of the easiest ways to make good coffee at home. It is a glass or metal jug with a lid, a metal mesh filter and a plunger. You do not need paper filters, electricity or special skills. You only need coffee, hot water and a few minutes.",
        "The device has many names around the world. In North America people call it a French press, while in Britain it is usually a cafetière. In Australia, New Zealand and South Africa it is often called a coffee plunger.",
        "Its history began in France. In 1852, two inventors named Mayer and Delforge received a patent for an early version. Their design pressed the coffee grounds down, but the filter did not fit tightly against the sides of the jug, so some grounds could still escape into the cup.",
        "In the late 1920s, two designers from Milan, Attilio Calimani and Giulio Moneta, improved the idea. They added a spring around the filter so it pressed against the glass and sealed better. So the famous \"French\" press actually owes a lot to Italian designers.",
        "In 1958, another Italian, Faliero Bondanini, patented his own version. A French company, Martin S.A., made it and later sold it as the Chambord. In 1991 the Danish company Bodum bought Martin S.A., and the Chambord is still sold today.",
        "Making French press coffee is simple. First, grind the beans until they are coarse, like cooking salt. A common recipe uses about 30 grams of coffee for 500 millilitres of water. Heat the water to between 93 and 96°C, which is just below boiling.",
        "Next, put the coffee in the jug, pour in the water and stir gently. Put the lid on and let the coffee steep for about four minutes. Then push the plunger down slowly. The filter holds the grounds at the bottom, and the coffee stays on top.",
        "Finally, pour the coffee straight away. If it sits on the grounds for too long, it can become bitter. Fine grounds can also make it bitter and may pass through the filter. With fresh beans and a little care, the result is a rich, full-bodied cup."
      ],
      "v": [
        "plunger",
        "inventor",
        "patent",
        "coarse",
        "steep",
        "mesh"
      ],
      "q": [
        "What are the main parts of a French press?",
        "What is the French press called in Britain and in Australia?",
        "What was the problem with the 1852 design by Mayer and Delforge?",
        "How did the Italian designers improve the French press in the late 1920s?",
        "Why should you pour the coffee as soon as you finish pressing?"
      ],
      "f": [
        "Have you ever used a French press? If not, would you like to try one?",
        "Which coffee maker do you or your family use at home, and why?",
        "Do you prefer strong, full-bodied coffee or lighter coffee? Why?",
        "Many inventions are named after one country but were improved in another. Can you think of another example?",
        "If you could invent a new kitchen tool, what would it do?"
      ]
    },
    {
      "c": 4,
      "l": 2,
      "d": "2026-12-30",
      "a": [
        "satellite",
        "gear"
      ],
      "t": "Three Spacewalks Fix the Space Station's Broken Cooling Pump",
      "src": "Based on reporting by Spaceflight Now and NASA.",
      "p": [
        "Two astronauts on the International Space Station have finished a difficult repair job outside the station. After three spacewalks in six days, a broken cooling pump has been replaced, and the station's cooling system is working normally again.",
        "The station is full of computers and other electronic equipment, and all of it produces heat. To get rid of this heat, the station uses two cooling loops on its outside. In each loop, a pump circulates ammonia, a liquid coolant, through large radiators that release the heat into space.",
        "A few days before the repair began, the pump in one of these loops, known as loop B, suddenly failed. The station could still run on the other loop, but it could not cool everything. Worse, there was no backup: if the second pump had also stopped, the crew might have had to switch off much of the equipment, or even return to Earth early.",
        "NASA astronaut Anil Menon and Canadian astronaut Joshua Kutryk were given the job. Their first spacewalk, on 24 December, did not go as planned. One of the four ammonia lines attached to the pump was stubborn and would not come loose, so the broken pump had to stay where it was.",
        "On Sunday, 27 December, the pair went outside again. This time they took apart a jammed clamp that was holding a small ammonia line. Then they removed the broken pump and bolted a spare one into its place. On Earth, the pump module would weigh about 354 kilograms (780 pounds), although in orbit it simply floats.",
        "The third and final spacewalk took place on Tuesday, 29 December. It began at 7:06 in the morning, US East Coast time, and lasted 6 hours and 27 minutes. The astronauts connected four ammonia lines to the new pump and moved the old one to a storage platform outside the station.",
        "Soon afterwards, the new pump started spinning at its normal speed, and the temperatures looked good. Flight controllers declared loop B back in service, which restored the station's backup cooling. They say they will keep watching the pump's pressures and temperatures closely.",
        "The repair also added to both astronauts' records. Menon has now spent more than 52 hours outside the station over eight spacewalks, while Kutryk has completed five spacewalks totalling about 33 hours. That is more spacewalks than any other Canadian astronaut has done.",
        "In the end, a problem that began with one stuck pipe was solved through patience, careful planning and teamwork, both in orbit and on the ground."
      ],
      "v": [
        "spacewalk",
        "circulate",
        "backup",
        "stubborn",
        "spare",
        "restore"
      ],
      "q": [
        "Why does the International Space Station need a cooling system?",
        "What could have happened if the second cooling pump had also failed?",
        "Why did the first spacewalk on 24 December not go as planned?",
        "What did the astronauts do during the second spacewalk on 27 December?",
        "How did flight controllers know that the repair had been successful?"
      ],
      "f": [
        "Have you ever had to fix something that broke at a very bad time? What did you do?",
        "Why do you think it is important to have a backup for important machines, such as air conditioners in a hot summer?",
        "Would you like to do a spacewalk? Why or why not?",
        "The astronauts needed three tries to finish the job. When have you needed patience to solve a stubborn problem?",
        "How does teamwork help people at your school or workplace finish difficult tasks?"
      ]
    },
    {
      "c": 5,
      "l": 0,
      "d": "2026-12-30",
      "a": [
        "robot",
        "tablet"
      ],
      "t": "Korea's Biggest Chat App Gets an AI Helper",
      "src": "Based on reporting by Business Upturn and BigGo Finance.",
      "p": [
        "KakaoTalk is the most popular chat app in South Korea. About 50 million people use it every month. People use it to send messages, make calls and even send money.",
        "On December 29, the company Kakao started testing a new AI helper inside the app. The helper is called Hearts. It is an AI agent. This means it can do jobs for you, not only answer questions.",
        "Hearts can read your unread messages and summarize them for you. It can write a reply for you. It can also search your old chats and put plans in your schedule.",
        "You can talk to Hearts with your voice, or you can type. To open it, you swipe down with two fingers on the screen. You do not need a new app or a new password.",
        "Hearts can also help with money and gifts. It can transfer money with KakaoPay. It can choose a gift for a friend and send it with a short card.",
        "But Hearts does not act alone. Before it sends a message or moves money, it asks you to confirm. You must say yes first.",
        "Right now, only a small group of people can try Hearts. These people signed up early. Kakao plans to open it to more users little by little.",
        "The full launch is planned for the first half of 2027. Some people worry about letting AI read their private chats. Others think it will save them a lot of time."
      ],
      "v": [
        "summarize",
        "schedule",
        "swipe",
        "transfer",
        "confirm"
      ],
      "q": [
        "What is KakaoTalk, and how many people use it every month?",
        "What is the name of Kakao's new AI helper, and when did testing start?",
        "Name three things Hearts can do with your messages.",
        "How do you open Hearts inside the app?",
        "What does Hearts do before it sends a message or moves money?"
      ],
      "f": [
        "Which chat app do you use most every day? What do you use it for?",
        "Would you like an AI helper to summarize your unread messages? Why or why not?",
        "Would you let an AI send money for you if it asked you to confirm first?",
        "Do you prefer to talk to your phone or to type? Why?",
        "Is it a good idea for AI to read private chats? What are the good and bad points?"
      ]
    }
  ]
};
