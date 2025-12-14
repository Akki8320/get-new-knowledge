const MONSTERS = [
    { name: "Slime of Ignorance", name_ja: "無知のスライム", hp: 30, sprite: "💧", xp: 10 },
    { name: "Goblin of Confusion", name_ja: "混乱のゴブリン", hp: 50, sprite: "👺", xp: 20 },
    { name: "Wolf of Wrong Facts", name_ja: "誤情報のオオカミ", hp: 80, sprite: "🐺", xp: 35 },
    { name: "Golem of Stagnation", name_ja: "停滞のゴーレム", hp: 120, sprite: "🗿", xp: 50 },
    { name: "Dragon of Knowledge", name_ja: "知識のドラゴン", hp: 200, sprite: "🐉", xp: 100 }
];

const QUEST_DATA = [
    // --- SPORTS (TENNIS) ---
    {
        id: "tennis_1",
        category: "Sports",
        category_ja: "スポーツ",
        title: "The Meaning of Love",
        title_ja: "「ラブ」の意味",
        icon: "🎾",
        fact: "In tennis, the score 'Love' means zero. It is believed to come from the French word 'l'oeuf' (the egg), representing the shape of a zero.",
        fact_ja: "テニスでは、「ラブ」というスコアはゼロを意味します。これは、ゼロの形を表すフランス語の「l'oeuf（卵）」に由来すると考えられています。",
        question: "What does the word 'Love' mean in tennis scoring?",
        question_ja: "テニスのスコアで「ラブ」は何を意味しますか？",
        answers: [
            { text: "Zero", text_ja: "ゼロ", correct: true },
            { text: "One", text_ja: "1", correct: false },
            { text: "Ten", text_ja: "10", correct: false },
            { text: "Game Over", text_ja: "ゲームオーバー", correct: false }
        ]
    },
    {
        id: "tennis_2",
        category: "Sports",
        category_ja: "スポーツ",
        title: "Grand Slam Giants",
        title_ja: "グランドスラムの巨人",
        icon: "🏆",
        fact: "The four Grand Slam tournaments are the most prestigious events in tennis: Australian Open, French Open, Wimbledon, and US Open.",
        fact_ja: "テニスの4大大会（グランドスラム）は、全豪オープン、全仏オープン、ウィンブルドン、全米オープンで、最も権威のある大会です。",
        question: "Which of these is NOT a Grand Slam tournament?",
        question_ja: "次の中でグランドスラム大会ではないものはどれですか？",
        answers: [
            { text: "Italian Open", text_ja: "イタリア国際", correct: true },
            { text: "Wimbledon", text_ja: "ウィンブルドン", correct: false },
            { text: "US Open", text_ja: "全米オープン", correct: false },
            { text: "French Open", text_ja: "全仏オープン", correct: false }
        ]
    },

    // --- TECHNOLOGY ---
    {
        id: "tech_1",
        category: "Technology",
        category_ja: "テクノロジー",
        title: "The First Coder",
        title_ja: "最初のプログラマー",
        icon: "💻",
        fact: "Ada Lovelace is considered the first computer programmer. In the 1840s, she wrote an algorithm for Charles Babbage's Analytical Engine.",
        fact_ja: "エイダ・ラブレスは最初のコンピュータプログラマーと考えられています。1840年代に、彼女はチャールズ・バベッジの解析機関のためのアルゴリズムを書きました。",
        question: "Who is considered the first computer programmer?",
        question_ja: "最初のコンピュータプログラマーと考えられているのは誰ですか？",
        answers: [
            { text: "Ada Lovelace", text_ja: "エイダ・ラブレス", correct: true },
            { text: "Alan Turing", text_ja: "アラン・チューリング", correct: false },
            { text: "Bill Gates", text_ja: "ビル・ゲイツ", correct: false },
            { text: "Steve Jobs", text_ja: "スティーブ・ジョブズ", correct: false }
        ]
    },

    // --- MUSIC ---
    {
        id: "music_1",
        category: "Music",
        category_ja: "音楽",
        title: "Deaf Genius",
        title_ja: "耳の聞こえない天才",
        icon: "🎵",
        fact: "Ludwig van Beethoven composed some of his greatest works, including his Ninth Symphony, while he was completely deaf.",
        fact_ja: "ルートヴィヒ・ヴァン・ベートーヴェンは、交響曲第9番を含む彼の最高傑作のいくつかを、完全に耳が聞こえない状態で作曲しました。",
        question: "Which composer wrote the Ninth Symphony while deaf?",
        question_ja: "耳が聞こえない状態で交響曲第9番を作曲したのは誰ですか？",
        answers: [
            { text: "Beethoven", text_ja: "ベートーヴェン", correct: true },
            { text: "Mozart", text_ja: "モーツァルト", correct: false },
            { text: "Bach", text_ja: "バッハ", correct: false },
            { text: "Chopin", text_ja: "ショパン", correct: false }
        ]
    },

    // --- EXISTING ---
    {
        id: "astro_1",
        category: "Astronomy",
        category_ja: "天文学",
        title: "The Solar King",
        title_ja: "太陽の王",
        icon: "☀️",
        fact: "The Sun is massive! It accounts for 99.86% of the total mass of the entire Solar System. Jupiter and Saturn make up most of the rest.",
        fact_ja: "太陽は巨大です！太陽系の全質量の99.86%を占めています。残りのほとんどは木星と土星です。",
        question: "What percentage of the Solar System's mass is the Sun?",
        question_ja: "太陽系の質量の何パーセントが太陽ですか？",
        answers: [
            { text: "99.86%", text_ja: "99.86%", correct: true },
            { text: "50%", text_ja: "50%", correct: false },
            { text: "75%", text_ja: "75%", correct: false },
            { text: "10%", text_ja: "10%", correct: false }
        ]
    },
    {
        id: "bio_1",
        category: "Biology",
        category_ja: "生物学",
        title: "Cell Power",
        title_ja: "細胞の力",
        icon: "🧬",
        fact: "Mitochondria are known as the 'powerhouses' of the cell because they generate most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy.",
        fact_ja: "ミトコンドリアは、細胞の化学エネルギー源として使用されるアデノシン三リン酸（ATP）の供給の大部分を生成するため、細胞の「発電所」として知られています。",
        question: "Which organelle is the 'powerhouse' of the cell?",
        question_ja: "細胞の「発電所」と呼ばれる細胞小器官はどれですか？",
        answers: [
            { text: "Mitochondria", text_ja: "ミトコンドリア", correct: true },
            { text: "Nucleus", text_ja: "核", correct: false },
            { text: "Ribosome", text_ja: "リボソーム", correct: false },
            { text: "Golgi Apparatus", text_ja: "ゴルジ体", correct: false }
        ]
    },
    {
        id: "hist_1",
        category: "History",
        category_ja: "歴史",
        title: "The Red Planet",
        title_ja: "赤い惑星",
        icon: "🏛️",
        fact: "The Romans named the fourth planet from the Sun 'Mars' after their god of war, because its reddish color reminded them of blood.",
        fact_ja: "ローマ人は、太陽から4番目の惑星を、その赤みがかった色が血を連想させたため、軍神にちなんで「火星（マーズ）」と名付けました。",
        question: "Who is the planet Mars named after?",
        question_ja: "火星（マーズ）は誰にちなんで名付けられましたか？",
        answers: [
            { text: "Roman God of War", text_ja: "ローマの軍神", correct: true },
            { text: "Greek God of Sea", text_ja: "ギリシャの海神", correct: false },
            { text: "Roman God of Love", text_ja: "ローマの愛の神", correct: false },
            { text: "Egyptian Sun God", text_ja: "エジプトの太陽神", correct: false }
        ]
    },
    {
        id: "geo_1",
        category: "Geography",
        category_ja: "地理",
        title: "Deep Waters",
        title_ja: "深い海",
        icon: "🌊",
        fact: "The Pacific Ocean is the largest and deepest of Earth's oceanic divisions. It extends from the Arctic Ocean in the north to the Southern Ocean in the south.",
        fact_ja: "太平洋は、地球の海洋区分の中で最大かつ最も深い海です。北は北極海から南は南極海まで広がっています。",
        question: "Which is the largest ocean on Earth?",
        question_ja: "地球上で最大の海はどれですか？",
        answers: [
            { text: "Pacific Ocean", text_ja: "太平洋", correct: true },
            { text: "Atlantic Ocean", text_ja: "大西洋", correct: false },
            { text: "Indian Ocean", text_ja: "インド洋", correct: false },
            { text: "Arctic Ocean", text_ja: "北極海", correct: false }
        ]
    },
    {
        id: "chem_1",
        category: "Chemistry",
        category_ja: "化学",
        title: "Golden Element",
        title_ja: "黄金の元素",
        icon: "⚗️",
        fact: "The chemical symbol for Gold is 'Au', which comes from the Latin word for gold, 'aurum'.",
        fact_ja: "金の元素記号は「Au」で、これはラテン語で金を意味する「aurum」に由来しています。",
        question: "What is the chemical symbol for Gold?",
        question_ja: "金の元素記号は何ですか？",
        answers: [
            { text: "Au", text_ja: "Au", correct: true },
            { text: "Ag", text_ja: "Ag", correct: false },
            { text: "Fe", text_ja: "Fe", correct: false },
            { text: "G", text_ja: "G", correct: false }
        ]
    },
    {
        id: "art_1",
        category: "Art",
        category_ja: "芸術",
        title: "Mysterious Smile",
        title_ja: "謎めいた微笑み",
        icon: "🎨",
        fact: "The Mona Lisa was painted by the Italian Renaissance artist Leonardo da Vinci. It has been described as 'the best known, the most visited, the most written about, the most sung about, the most parodied work of art in the world'.",
        fact_ja: "モナ・リザは、イタリア・ルネサンスの芸術家レオナルド・ダ・ヴィンチによって描かれました。「世界で最も知られ、最も見られ、最も書かれ、最も歌われ、最もパロディ化された芸術作品」と言われています。",
        question: "Who painted the Mona Lisa?",
        question_ja: "モナ・リザを描いたのは誰ですか？",
        answers: [
            { text: "Leonardo da Vinci", text_ja: "レオナルド・ダ・ヴィンチ", correct: true },
            { text: "Michelangelo", text_ja: "ミケランジェロ", correct: false },
            { text: "Raphael", text_ja: "ラファエロ", correct: false },
            { text: "Donatello", text_ja: "ドナテッロ", correct: false }
        ]
    }
];

const UI_TEXT = {
    en: {
        heroLabel: "Hero",
        lvlLabel: "Lvl",
        xpLabel: "XP",
        todayQuests: "Today's Quests",
        chooseTopic: "Choose a topic to master.",
        readyBtn: "I am Ready to Fight!",
        scribeBtn: "📜 Scribe a Scroll",
        victory: "Victory! You mastered",
        levelUp: "Level Up! You are now Level",
        scribeTitle: "Scribe a New Scroll",
        scribeDesc: "Contribute your knowledge to the academy.",
        scribeSubmit: "Enchant Scroll",
        qPlaceholder: "The Question / Challenge",
        aPlaceholder: "Correct Answer",
        w1Placeholder: "Wrong Answer 1",
        w2Placeholder: "Wrong Answer 2",
        w3Placeholder: "Wrong Answer 3"
    },
    ja: {
        heroLabel: "勇者",
        lvlLabel: "レベル",
        xpLabel: "経験値",
        todayQuests: "今日のクエスト",
        chooseTopic: "マスターするトピックを選んでください。",
        readyBtn: "戦う準備はできた！",
        scribeBtn: "📜 巻物を記す",
        victory: "勝利！マスターしました：",
        levelUp: "レベルアップ！現在のレベル：",
        scribeTitle: "新しい巻物を記す",
        scribeDesc: "アカデミーに知識を貢献しましょう。",
        scribeSubmit: "巻物に魔法をかける",
        qPlaceholder: "質問 / 課題",
        aPlaceholder: "正解",
        w1Placeholder: "不正解 1",
        w2Placeholder: "不正解 2",
        w3Placeholder: "不正解 3"
    }
};
