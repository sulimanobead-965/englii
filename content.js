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
    "margins": "margin"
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
    }
  ]
};
