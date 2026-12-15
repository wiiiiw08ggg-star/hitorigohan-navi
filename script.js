

const ingredientInput = document.getElementById("ingredientInput");
const addIngredientButton = document.getElementById("addIngredient");
const ingredientList = document.getElementById("ingredientList");

const shoppingInput = document.getElementById("shoppingInput");
const addShoppingButton = document.getElementById("addShopping");
const shoppingList = document.getElementById("shoppingList");

const searchButton = document.getElementById("searchRecipes");
const recipeList = document.getElementById("recipeList");

let ingredients = JSON.parse(localStorage.getItem("ingredients") || "[]");
let shoppingItems = JSON.parse(localStorage.getItem("shoppingItems") || "[]");

// レシピデータ
const recipes = [
  {
    name: "たまごチャーハン",
    ingredients: ["たまご", "ごはん", "ねぎ"],
    price: 200,
    time: 10,
    description: "卵とごはんで作れる簡単メニュー！",
    nutrition: {
  calories: 360,
  protein: 11,
  fat: 6,
  carbohydrates: 67
},
steps: [
    "卵をボウルに入れて溶く。",
    "フライパンで卵を炒める。",
    "ごはんを加えて、ほぐしながら炒める。",
    "塩こしょうで味を整えたら完成！"
]
  },
  {
    name: "オムライス",
    ingredients: ["たまご", "ごはん", "玉ねぎ", "ケチャップ"],
    price: 400,
    time: 25,
    description: "ふわふわ卵の定番メニュー！",
    nutrition: {
  calories: 460,
  protein: 12,
  fat: 11,
  carbohydrates: 73
},
steps: [
    "玉ねぎを細かく切る。",
    "フライパンで玉ねぎを炒める。",
    "ごはんとケチャップを加えて炒める。",
    "別のフライパンで溶き卵を焼く。",
    "お皿にケチャップライスを盛り、卵をのせる。",
    "ケチャップをかけたら完成！"
]  },
  {
    name: "親子丼",
    ingredients: ["鶏肉", "たまご", "玉ねぎ", "ごはん"],
    price: 400,
    time: 20,
    description: "鶏肉と卵のやさしい味わい！",
    nutrition: {
  calories: 620,
  protein: 28,
  fat: 18,
  carbohydrates: 78
},
steps: [
    "鶏肉と玉ねぎを食べやすい大きさに切る。",
    "フライパンに水と調味料を入れて温める。",
    "鶏肉と玉ねぎを加えて火を通す。",
    "溶き卵を回し入れて、ふたをする。",
    "卵にしっかり火が通ったら、ごはんにのせて完成！"
]  },
  {
    name: "牛丼",
    ingredients: ["牛肉", "玉ねぎ", "ごはん"],
    price: 500,
    time: 15,
    description: "甘辛い味付けでごはんが進む！",
    nutrition: {
  calories: 650,
  protein: 22,
  fat: 22,
  carbohydrates: 85
},
steps: [
    "玉ねぎを薄切りにする。",
    "牛肉を食べやすい大きさにする。",
    "鍋に水としょうゆ、砂糖を入れて温める。",
    "玉ねぎを加えて、やわらかくなるまで煮る。",
    "牛肉を加えて、中心までしっかり火を通す。",
    "ごはんに具材をのせたら完成！"
]  },
  {
    name: "豚丼",
    ingredients: ["豚肉", "玉ねぎ", "ごはん"],
    price: 450,
    time: 15,
    description: "豚肉を甘辛く焼いた丼！",
    nutrition: {
  calories: 630,
  protein: 21,
  fat: 23,
  carbohydrates: 82
},
steps: [
    "玉ねぎを薄切りにする。",
    "豚肉を食べやすい大きさに切る。",
    "フライパンで玉ねぎを炒める。",
    "豚肉を加えて、中心までしっかり火を通す。",
    "しょうゆ、砂糖、みりんを加えて味付けする。",
    "ごはんに具材をのせたら完成！"
]  },
  {
    name: "そぼろ丼",
    ingredients: ["ひき肉", "たまご", "ごはん"],
    price: 350,
    time: 15,
    description: "甘辛いそぼろをごはんにのせた丼！",
    nutrition: {
  calories: 580,
  protein: 24,
  fat: 16,
  carbohydrates: 78
},
steps: [
    "フライパンにひき肉を入れて炒める。",
    "ひき肉の色が変わるまで、しっかり火を通す。",
    "しょうゆ、砂糖、みりんを加えて味付けする。",
    "別のフライパンで溶き卵を炒めて、炒り卵を作る。",
    "ごはんにそぼろと炒り卵をのせる。",
    "お好みで刻みねぎをのせたら完成！"
]  },
  {
    name: "ツナマヨ丼",
    ingredients: ["ツナ", "マヨネーズ", "ごはん"],
    price: 250,
    time: 5,
    description: "混ぜるだけのお手軽丼！",
    nutrition: {
  calories: 590,
  protein: 19,
  fat: 17,
  carbohydrates: 83
},
steps: [
    "ツナ缶の油や水分を切る。",
    "ツナとマヨネーズを器に入れて混ぜる。",
    "ごはんを丼に盛る。",
    "ごはんの上にツナマヨをのせる。",
    "お好みできざみのりやねぎをのせる。",
    "完成！"
]  },
  {
    name: "納豆ごはん",
    ingredients: ["納豆", "ごはん", "ねぎ"],
    price: 150,
    time: 5,
    description: "忙しい日にもぴったり！",
    nutrition: {
  calories: 390,
  protein: 14,
  fat: 6,
  carbohydrates: 69
},
steps: [
    "納豆をパックから器に出す。",
    "付属のたれを入れてよく混ぜる。",
    "ねぎを細かく刻む。",
    "ごはんを茶碗に盛る。",
    "ごはんの上に納豆をのせる。",
    "ねぎを散らしたら完成！"
]
  },
  {
    name: "焼き鳥丼",
    ingredients: ["鶏肉", "ねぎ", "ごはん"],
    price: 400,
    time: 20,
   description: "香ばしい鶏肉の丼！",
    nutrition: {
  calories: 560,
  protein: 23,
  fat: 14,
  carbohydrates: 75
},
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "ねぎを食べやすい長さに切る。",
    "フライパンで鶏肉を焼く。",
    "鶏肉の中までしっかり火を通す。",
    "ねぎを加えて焼き、しょうゆと砂糖で味付けする。",
    "ごはんに具材をのせたら完成！"
] 
  },
  {
    name: "麻婆丼",
    ingredients: ["豆腐", "ひき肉", "ねぎ", "ごはん"],
    price: 350,
    time: 15,
    description: "ピリ辛の麻婆豆腐をごはんに！",
    nutrition: {
  calories: 590,
  protein: 22,
  fat: 18,
  carbohydrates: 78
},
steps: [
    "豆腐を食べやすい大きさに切る。",
    "ねぎを細かく刻む。",
    "フライパンでひき肉を炒め、しっかり火を通す。",
    "ねぎと豆腐を加えてやさしく混ぜる。",
    "麻婆豆腐の素を加えて、説明に従って煮込む。",
    "ごはんに麻婆豆腐をかけたら完成！"
]  },
  {
    name: "カレーライス",
    ingredients: ["じゃがいも", "にんじん", "玉ねぎ", "肉", "ごはん"],
    price: 450,
    time: 30,
    description: "みんな大好き定番カレー！",
    nutrition: {
  calories: 750,
  protein: 20,
  fat: 25,
  carbohydrates: 105
},
steps: [
    "じゃがいも、にんじん、玉ねぎを食べやすい大きさに切る。",
    "肉を食べやすい大きさに切る。",
    "鍋に油をひき、肉と野菜を炒める。",
    "水を加えて、野菜がやわらかくなるまで煮る。",
    "いったん火を止めて、カレールウを溶かす。",
    "再び弱火で、とろみがつくまで煮込む。",
    "ごはんにカレーをかけたら完成！"
]  },
  {
    name: "ドライカレー",
    ingredients: ["ひき肉", "玉ねぎ", "にんじん", "ごはん"],
    price: 400,
    time: 20,
    description: "具材を炒めて作るカレー！",
    nutrition: {
  calories: 620,
  protein: 22,
  fat: 17,
  carbohydrates: 85
},
steps: [
    "玉ねぎとにんじんを細かく刻む。",
    "フライパンでひき肉を炒める。",
    "ひき肉にしっかり火が通ったら、玉ねぎとにんじんを加える。",
    "野菜がやわらかくなるまで炒める。",
    "カレー粉とケチャップを加えて混ぜる。",
    "塩で味を整え、ごはんに盛り付けたら完成！"
]  },
  {
    name: "ガーリックライス",
    ingredients: ["ごはん", "にんにく", "ねぎ"],
    price: 200,
    time: 10,
    description: "にんにくの香りが食欲をそそる！",
    nutrition: {
  calories: 390,
  protein: 5,
  fat: 10,
  carbohydrates: 68
},
steps: [
    "にんにくを薄切りにする。",
    "ねぎを細かく刻む。",
    "フライパンに油をひき、にんにくを弱火で炒める。",
    "香りが出たらごはんを加えて炒める。",
    "ねぎを加えて混ぜる。",
    "塩こしょうで味を整えたら完成！"
]  },
  {
    name: "チキンライス",
    ingredients: ["鶏肉", "玉ねぎ", "ごはん", "ケチャップ"],
    price: 350,
    time: 15,
    description: "ケチャップ味の簡単ごはん！",
    nutrition: {
  calories: 480,
  protein: 17,
  fat: 8,
  carbohydrates: 83
},
steps: [
    "鶏肉と玉ねぎを小さく切る。",
    "フライパンで鶏肉を炒め、中心までしっかり火を通す。",
    "玉ねぎを加えて、やわらかくなるまで炒める。",
    "ごはんを加えて全体を混ぜる。",
    "ケチャップを加えて、よく炒め合わせる。",
    "塩こしょうで味を整えたら完成！"
]  },
  {
    name: "キムチチャーハン",
    ingredients: ["キムチ", "ごはん", "たまご"],
    price: 250,
    time: 10,
    description: "ピリ辛で食べごたえのある炒飯！",
    nutrition: {
  calories: 430,
  protein: 12,
  fat: 10,
  carbohydrates: 72
},
steps: [
    "キムチを食べやすい大きさに切る。",
    "卵を器に割り入れて溶く。",
    "フライパンで卵を炒める。",
    "ごはんを加えて、卵と混ぜながら炒める。",
    "キムチを加えて全体をよく混ぜる。",
    "しょうゆを少し加えて味を整えたら完成！"
]  },
  {
    name: "鮭フレーク丼",
    ingredients: ["鮭", "ごはん", "のり"],
    price: 300,
    time: 5,
    description: "鮭フレークで手軽に作れる丼！",
    nutrition: {
  calories: 470,
  protein: 18,
  fat: 9,
  carbohydrates: 75
},
steps: [
    "ごはんを丼に盛る。",
    "鮭フレークを用意する。",
    "ごはんの上に鮭フレークをのせる。",
    "刻みのりを散らす。",
    "お好みで白ごまやねぎをのせる。",
    "完成！"
]  },
  {
    name: "照り焼きチキン丼",
    ingredients: ["鶏肉", "ごはん", "キャベツ"],
    price: 450,
    time: 20,
    description: "甘辛い照り焼きチキンの丼！",
    nutrition: {
  calories: 620,
  protein: 27,
  fat: 16,
  carbohydrates: 82
},
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "キャベツを千切りにする。",
    "フライパンで鶏肉を焼く。",
    "鶏肉の中心までしっかり火を通す。",
    "しょうゆ、砂糖、みりんを加えて煮からめる。",
    "ごはんにキャベツと鶏肉をのせたら完成！"
]  },
  {
    name: "豚キムチ丼",
    ingredients: ["豚肉", "キムチ", "ごはん"],
    price: 400,
    time: 15,
    description: "豚肉とキムチの相性ばっちり！",
    nutrition: {
  calories: 650,
  protein: 25,
  fat: 22,
  carbohydrates: 80
},
steps: [
    "豚肉とキムチを食べやすい大きさにする。",
    "フライパンで豚肉を炒める。",
    "豚肉の中心までしっかり火を通す。",
    "キムチを加えて一緒に炒める。",
    "しょうゆを少し加えて味を整える。",
    "ごはんに具材をのせたら完成！"
]  },
  {
    name: "卵かけごはん",
    ingredients: ["たまご", "ごはん", "しょうゆ"],
    price: 100,
    time: 5,
    description: "シンプルで手軽なごはん！",
    nutrition: {
  calories: 350,
  protein: 11,
  fat: 7,
  carbohydrates: 62
},
steps: [
    "ごはんを茶碗に盛る。",
    "卵を別の小さな器に割り入れる。",
    "卵の状態を確認し、よく混ぜる。",
    "ごはんの上に卵をかける。",
    "しょうゆを少し加える。",
    "全体を混ぜたら完成！"
]  },
  {
    name: "野菜あんかけ丼",
    ingredients: ["にんじん", "キャベツ", "玉ねぎ", "ごはん"],
    price: 300,
    time: 20,
    description: "野菜たっぷりのあんかけ丼！",
    nutrition: {
  calories: 480,
  protein: 12,
  fat: 10,
  carbohydrates: 82
},
steps: [
    "にんじんとキャベツを食べやすい大きさに切る。",
    "玉ねぎを薄切りにする。",
    "フライパンで野菜を炒める。",
    "水、しょうゆ、鶏ガラスープの素を加えて煮る。",
    "水溶き片栗粉を少しずつ加えて、とろみをつける。",
    "ごはんに野菜あんをかけたら完成！"
]  }
,
  {
    name: "ナポリタン",
    ingredients: ["パスタ", "玉ねぎ", "ピーマン", "ウインナー", "ケチャップ"],
    price: 350,
    time: 15,
    description: "ケチャップ味の定番パスタ！",
    nutrition: {
  calories: 580,
  protein: 18,
  fat: 18,
  carbohydrates: 82
},
steps: [
    "玉ねぎとピーマンを薄切りにする。",
    "ウインナーを食べやすい大きさに切る。",
    "鍋に湯を沸かし、パスタを袋の表示時間どおりにゆでる。",
    "フライパンで玉ねぎとウインナーを炒める。",
    "ピーマンとケチャップを加えて炒める。",
    "ゆでたパスタを加えて混ぜたら完成！"
]  },
  {
    name: "カルボナーラ",
    ingredients: ["パスタ", "たまご", "ベーコン", "牛乳", "チーズ"],
    price: 400,
    time: 20,
    description: "クリーミーで人気のパスタ！",
    nutrition: {
  calories: 650,
  protein: 23,
  fat: 28,
  carbohydrates: 75
},
steps: [
    "ベーコンを食べやすい大きさに切る。",
    "卵と粉チーズをボウルで混ぜる。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンでベーコンを炒める。",
    "火を止めて、ゆでたパスタと卵液を手早く混ぜる。",
    "余熱でソースをなじませ、黒こしょうをかけたら完成！"
]  },
  {
    name: "ミートソースパスタ",
    ingredients: ["パスタ", "ひき肉", "玉ねぎ", "トマト"],
    price: 400,
    time: 25,
    description: "お肉たっぷりの定番パスタ！",
    nutrition: {
  calories: 620,
  protein: 23,
  fat: 18,
  carbohydrates: 85
},
steps: [
    "玉ねぎをみじん切りにする。",
    "鍋に湯を沸かし、パスタを袋の表示時間どおりにゆでる。",
    "フライパンでひき肉を炒め、しっかり火を通す。",
    "玉ねぎを加えて、やわらかくなるまで炒める。",
    "トマト缶とケチャップを加えて煮込む。",
    "塩こしょうで味を整える。",
    "ゆでたパスタにソースをかけたら完成！"
]  },
  {
    name: "和風きのこパスタ",
    ingredients: ["パスタ", "きのこ", "ベーコン", "しょうゆ"],
    price: 350,
    time: 15,
    description: "きのことしょうゆの和風パスタ！",
    nutrition: {
  calories: 560,
  protein: 19,
  fat: 16,
  carbohydrates: 78
},
steps: [
    "きのこを食べやすい大きさに分ける。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンに油をひき、きのこを炒める。",
    "きのこがしんなりしたら、しょうゆを加える。",
    "ゆでたパスタを加えて全体を混ぜる。",
    "お好みで刻みのりをのせたら完成！"
]  },
  {
    name: "ツナパスタ",
    ingredients: ["パスタ", "ツナ", "玉ねぎ"],
    price: 300,
    time: 15,
    description: "ツナで手軽に作れるパスタ！",
    nutrition: {
  calories: 550,
  protein: 22,
  fat: 10,
  carbohydrates: 85
},
steps: [
    "玉ねぎを薄切りにする。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンで玉ねぎを炒める。",
    "ツナを加えて軽く炒める。",
    "ゆでたパスタを加えて混ぜる。",
    "しょうゆと塩こしょうで味を整えたら完成！"
]  },
  {
    name: "ペペロンチーノ",
    ingredients: ["パスタ", "にんにく", "唐辛子", "オリーブオイル"],
    price: 250,
    time: 15,
    description: "にんにくの香りが楽しめるパスタ！",
    nutrition: {
  calories: 520,
  protein: 13,
  fat: 18,
  carbohydrates: 76
},
steps: [
    "にんにくを薄切りにする。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンにオリーブオイルとにんにくを入れて弱火で温める。",
    "唐辛子を加えて香りを出す。",
    "ゆでたパスタとゆで汁を少し加えて混ぜる。",
    "塩で味を整えたら完成！"
]  },
  {
    name: "明太子パスタ",
    ingredients: ["パスタ", "明太子", "バター", "のり"],
    price: 400,
    time: 15,
    description: "明太子とバターの人気パスタ！",
    nutrition: {
  calories: 520,
  protein: 20,
  fat: 12,
  carbohydrates: 80
},
steps: [
    "明太子の薄皮を取り、中身を器に入れる。",
    "バターと明太子を混ぜる。",
    "パスタを袋の表示時間どおりにゆでる。",
    "ゆでたパスタを熱いうちに明太子とバターに加える。",
    "全体をよく混ぜる。",
    "刻みのりをのせたら完成！"
]  },
  {
    name: "トマトパスタ",
    ingredients: ["パスタ", "トマト", "にんにく", "玉ねぎ"],
    price: 350,
    time: 20,
    description: "トマトの酸味がおいしいパスタ！",
    nutrition: {
  calories: 540,
  protein: 17,
  fat: 12,
  carbohydrates: 88
},
steps: [
    "玉ねぎとにんにくを細かく切る。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンでにんにくと玉ねぎを炒める。",
    "トマト缶を加えて煮込む。",
    "塩こしょうで味を整える。",
    "ゆでたパスタをソースに加えて混ぜたら完成！"
]  },
  {
    name: "焼きそば",
    ingredients: ["焼きそば麺", "キャベツ", "豚肉", "にんじん"],
    price: 300,
    time: 15,
    description: "ソース味の定番焼きそば！",
    nutrition: {
  calories: 550,
  protein: 18,
  fat: 18,
  carbohydrates: 75
},
steps: [
    "キャベツとにんじんを食べやすい大きさに切る。",
    "豚肉を食べやすい大きさに切る。",
    "フライパンで豚肉を炒め、しっかり火を通す。",
    "野菜を加えて炒める。",
    "焼きそばの麺を加えてほぐしながら炒める。",
    "付属のソースを加えて全体を混ぜたら完成！"
]  },
  {
    name: "塩焼きそば",
    ingredients: ["焼きそば麺", "キャベツ", "豚肉", "もやし"],
    price: 300,
    time: 15,
    description: "さっぱりした塩味の焼きそば！",
    nutrition: {
  calories: 500,
  protein: 17,
  fat: 15,
  carbohydrates: 75
},
steps: [
    "キャベツとにんじんを食べやすい大きさに切る。",
    "豚肉を食べやすい大きさに切る。",
    "フライパンで豚肉を炒め、しっかり火を通す。",
    "野菜を加えて炒める。",
    "麺を加えてほぐしながら炒める。",
    "鶏ガラスープの素と塩こしょうで味付けしたら完成！"
]  },
  {
    name: "ソース焼きうどん",
    ingredients: ["うどん", "キャベツ", "豚肉", "玉ねぎ"],
    price: 300,
    time: 15,
    description: "ソース味で食べやすいうどん！",
    nutrition: {
  calories: 520,
  protein: 16,
  fat: 17,
  carbohydrates: 75
},
steps: [
    "キャベツと玉ねぎを食べやすい大きさに切る。",
    "豚肉を食べやすい大きさに切る。",
    "フライパンで豚肉を炒め、中心までしっかり火を通す。",
    "野菜を加えて炒める。",
    "うどんを加えて、ほぐしながら炒める。",
    "ソースを加えて全体を混ぜたら完成！"
]  },
  {
    name: "釜玉うどん",
    ingredients: ["うどん", "たまご", "ねぎ", "しょうゆ"],
    price: 200,
    time: 10,
    description: "卵としょうゆをからめて食べる、簡単なうどん！",
    nutrition: {
  calories: 420,
  protein: 15,
  fat: 9,
  carbohydrates: 70
},
    steps: [
    "ねぎを細かく刻む。",
    "鍋にお湯を沸かし、うどんを袋の表示どおりに温める。",
    "うどんをざるに上げて水気を切る。",
    "器にうどんを入れ、熱いうちに卵を加えて混ぜる。",
    "しょうゆを加えて、全体によくからめる。",
    "刻んだねぎをのせたら完成！"
] },
  {
    name: "肉うどん",
    ingredients: ["うどん", "牛肉", "玉ねぎ", "ねぎ"],
    price: 400,
    time: 20,
    description: "甘辛いお肉をのせたうどん！",
    nutrition: {
  calories: 550,
  protein: 22,
  fat: 18,
  carbohydrates: 72
},
steps: [
    "牛肉と玉ねぎを食べやすい大きさに切る。",
    "鍋に水、しょうゆ、砂糖、みりんを入れて温める。",
    "玉ねぎを加えて煮る。",
    "牛肉を加えて、中心までしっかり火を通す。",
    "うどんを袋の表示どおりに温める。",
    "うどんに肉と煮汁をかけ、ねぎをのせたら完成！"
]  },
  {
    name: "きつねうどん",
    ingredients: ["うどん", "油揚げ", "ねぎ"],
    price: 250,
    time: 15,
    description: "甘く煮た油揚げのうどん！",
    nutrition: {
  calories: 430,
  protein: 14,
  fat: 10,
  carbohydrates: 70
},
steps: [
    "油揚げを食べやすい大きさに切る。",
    "鍋に水、しょうゆ、砂糖、みりんを入れて温める。",
    "油揚げを加えて、味がしみるまで煮る。",
    "うどんを袋の表示どおりに温める。",
    "器にうどんとつゆを入れる。",
    "油揚げとねぎをのせたら完成！"
]  },
  {
    name: "カレーうどん",
    ingredients: ["うどん", "カレー", "ねぎ", "玉ねぎ"],
    price: 350,
    time: 15,
    description: "カレー味のあたたかいうどん！",
    nutrition: {
  calories: 580,
  protein: 18,
  fat: 20,
  carbohydrates: 78
},
steps: [
    "玉ねぎを薄切りにする。",
    "鍋に水とめんつゆを入れて温める。",
    "玉ねぎを加えて、やわらかくなるまで煮る。",
    "カレールウを加えて溶かす。",
    "うどんを加えて、袋の表示どおりに温める。",
    "全体にカレーつゆがなじんだら完成！"
]  },
  {
    name: "冷やしそうめん",
    ingredients: ["そうめん", "ねぎ", "しょうが"],
    price: 200,
    time: 10,
    description: "暑い日にもぴったりのそうめん！",
    nutrition: {
  calories: 350,
  protein: 10,
  fat: 2,
  carbohydrates: 72
},
steps: [
    "鍋にたっぷりのお湯を沸かす。",
    "そうめんを袋の表示時間どおりにゆでる。",
    "ゆで上がったら冷水でよく冷やす。",
    "ざるに上げて水気を切る。",
    "器に盛り、めんつゆを用意する。",
    "お好みでねぎやしょうがを添えたら完成！"
]  },
  {
    name: "ラーメン風うどん",
    ingredients: ["うどん", "たまご", "ねぎ", "もやし"],
    price: 250,
    time: 15,
    description: "身近な材料で作るラーメン風うどん！",
    nutrition: {
  calories: 480,
  protein: 16,
  fat: 14,
  carbohydrates: 70
},
steps: [
    "うどんを袋の表示どおりに温める。",
    "鍋に水と鶏ガラスープの素を入れて温める。",
    "しょうゆを加えてスープを作る。",
    "もやしを加えて火を通す。",
    "器にうどんとスープを入れる。",
    "ねぎをのせたら完成！"
]  },
  {
    name: "クリームパスタ",
    ingredients: ["パスタ", "牛乳", "ベーコン", "チーズ"],
    price: 400,
    time: 20,
    description: "牛乳で作るまろやかなパスタ！",
    nutrition: {
  calories: 650,
  protein: 20,
  fat: 25,
  carbohydrates: 82
},
steps: [
    "ベーコンを食べやすい大きさに切る。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンでベーコンを炒める。",
    "牛乳を加えて温める。",
    "チーズを加えて溶かし、塩こしょうで味を整える。",
    "ゆでたパスタを加えて混ぜたら完成！"
]  },
  {
    name: "キャベツとベーコンのパスタ",
    ingredients: ["パスタ", "キャベツ", "ベーコン", "にんにく"],
    price: 350,
    time: 15,
    description: "キャベツたっぷりのパスタ！",
    nutrition: {
  calories: 570,
  protein: 19,
  fat: 18,
  carbohydrates: 80
},
steps: [
    "キャベツを食べやすい大きさに切る。",
    "ベーコンを食べやすい大きさに切る。",
    "パスタを袋の表示時間どおりにゆでる。",
    "フライパンでベーコンとにんにくを炒める。",
    "キャベツを加えて、しんなりするまで炒める。",
    "ゆでたパスタを加えて混ぜたら完成！"
]  },
  {
    name: "そばの卵とじ",
    ingredients: ["そば", "たまご", "ねぎ"],
    price: 250,
    time: 15,
    description: "卵でふんわり仕上げる温かいそば！",
    nutrition: {
  calories: 430,
  protein: 19,
  fat: 9,
  carbohydrates: 68
},
steps: [
    "ねぎを食べやすい大きさに切る。",
    "鍋に水とめんつゆを入れて温める。",
    "そばを袋の表示どおりにゆでる。",
    "つゆにねぎを加えて煮る。",
    "溶き卵を回し入れ、火が通るまで加熱する。",
    "器にそばとつゆを盛り付けたら完成！"
]  },
  {
    name: "豚の生姜焼き",
    ingredients: ["豚肉", "玉ねぎ", "しょうが"],
    price: 400,
    time: 15,
    description: "しょうがの香りが食欲をそそる！",
steps: [
    "玉ねぎを薄切りにする。",
    "豚肉を食べやすい大きさにする。",
    "しょうゆ、みりん、しょうがを混ぜてたれを作る。",
    "フライパンで豚肉を焼き、中心までしっかり火を通す。",
    "玉ねぎを加えて炒める。",
    "たれを加えて全体にからめたら完成！"
]  },
  {
    name: "鶏の照り焼き",
    ingredients: ["鶏肉", "しょうゆ", "みりん"],
    price: 400,
    time: 20,
    description: "甘辛いたれがおいしい鶏料理！",
steps: [
    "鶏肉の水分をキッチンペーパーでふき取る。",
    "鶏肉を食べやすい大きさに切る。",
    "フライパンで鶏肉を焼く。",
    "鶏肉の中心までしっかり火を通す。",
    "しょうゆ、みりん、砂糖を混ぜたたれを加える。",
    "たれを全体にからめたら完成！"
]  },
  {
    name: "ハンバーグ",
    ingredients: ["ひき肉", "玉ねぎ", "たまご", "パン粉"],
    price: 450,
    time: 30,
    description: "ふっくらジューシーな定番おかず！",
steps: [
    "玉ねぎをみじん切りにする。",
    "ひき肉、玉ねぎ、卵、パン粉をボウルに入れる。",
    "材料をよく混ぜて、小判形にまとめる。",
    "フライパンで両面に焼き色をつける。",
    "ふたをして中までしっかり火を通す。",
    "お皿に盛り付けたら完成！"
]  },
  {
    name: "肉野菜炒め",
    ingredients: ["豚肉", "キャベツ", "にんじん", "もやし"],
    price: 350,
    time: 15,
    description: "野菜もお肉も食べられる一品！",
steps: [
    "豚肉を食べやすい大きさに切る。",
    "キャベツとにんじんを切る。",
    "フライパンで豚肉を炒める。",
    "豚肉の中心までしっかり火を通す。",
    "にんじん、キャベツ、もやしを加えて炒める。",
    "塩こしょうで味を整えたら完成！"
]  },
  {
    name: "鶏そぼろ",
    ingredients: ["鶏ひき肉", "しょうゆ", "砂糖"],
    price: 300,
    time: 15,
    description: "ごはんにもよく合う甘辛そぼろ！",
steps: [
    "しょうゆと砂糖を混ぜておく。",
    "フライパンに鶏ひき肉を入れる。",
    "鶏ひき肉をほぐしながら炒め、中心まで火を通す。",
    "しょうゆと砂糖を加える。",
    "汁気が少なくなるまで炒める。",
    "器に盛り付けたら完成！"
]  },
  {
    name: "豚キムチ炒め",
    ingredients: ["豚肉", "キムチ", "玉ねぎ"],
    price: 400,
    time: 15,
    description: "ピリ辛でごはんが進む！",
steps: [
    "豚肉と玉ねぎを食べやすい大きさに切る。",
    "フライパンで豚肉を炒める。",
    "豚肉の中心までしっかり火を通す。",
    "玉ねぎを加えて炒める。",
    "キムチを加えて全体をよく混ぜる。",
    "しょうゆで味を整えたら完成！"
]
  },
  {
    name: "チキンカツ",
    ingredients: ["鶏肉", "たまご", "パン粉", "小麦粉"],
    price: 450,
    time: 25,
    description: "サクサク衣のチキンカツ！",
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "鶏肉に小麦粉を薄くまぶす。",
    "溶き卵にくぐらせ、パン粉をつける。",
    "フライパンに少量の油を入れて温める。",
    "両面を焼き、中心までしっかり火を通す。",
    "食べやすく切って、お皿に盛ったら完成！"
]  },
  {
    name: "鶏肉の塩焼き",
    ingredients: ["鶏肉", "塩", "こしょう"],
    price: 350,
    time: 20,
    description: "シンプルな味付けでおいしい！",
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "鶏肉の表面に塩とこしょうをふる。",
    "フライパンに油を少しひく。",
    "鶏肉を焼き、中心までしっかり火を通す。",
    "両面に焼き色がついたら火を止める。",
    "お皿に盛り付けたら完成！"
]  },
  {
    name: "豚肉の味噌炒め",
    ingredients: ["豚肉", "キャベツ", "みそ"],
    price: 400,
    time: 15,
    description: "味噌のコクがおいしい炒め物！",
steps: [
    "豚肉を食べやすい大きさに切る。",
    "キャベツを食べやすい大きさに切る。",
    "味噌、みりん、砂糖を混ぜてたれを作る。",
    "フライパンで豚肉を炒め、中心まで火を通す。",
    "キャベツを加えて炒め、たれを加える。",
    "全体によくからめたら完成！"
]  },
  {
    name: "肉じゃが",
    ingredients: ["豚肉", "じゃがいも", "にんじん", "玉ねぎ"],
    price: 400,
    time: 30,
    description: "じゃがいもとお肉を甘辛く煮込んだ、定番の家庭料理。",
steps: [
    "じゃがいも、にんじん、玉ねぎを食べやすい大きさに切る。",
    "鍋に油を少し入れ、牛肉または豚肉を炒める。",
    "玉ねぎ、にんじん、じゃがいもを加えて軽く炒める。",
    "水、しょうゆ、みりん、砂糖を加えて煮る。",
    "野菜がやわらかくなり、お肉にしっかり火が通ったら完成。"
]  },
  {
    name: "鶏そぼろ丼",
    ingredients: ["鶏ひき肉", "たまご", "ごはん"],
    price: 350,
    time: 15,
    description: "甘辛いそぼろをごはんにのせた、手軽などんぶり。",
steps: [
    "鶏ひき肉としょうゆ、砂糖、みりんを用意する。",
    "フライパンに鶏ひき肉を入れてほぐしながら炒める。",
    "肉にしっかり火が通ったら、しょうゆ、砂糖、みりんを加える。",
    "汁気が少なくなるまで炒め煮にする。",
    "ごはんにそぼろをのせたら完成。"
]
  },
  {
    name: "豚肉のポン酢炒め",
    ingredients: ["豚肉", "玉ねぎ", "ポン酢"],
    price: 350,
    time: 15,
    description: "ポン酢でさっぱり味付けした豚肉のおかず。",
steps: [
    "豚肉と玉ねぎを食べやすい大きさに切る。",
    "フライパンに油を少し入れ、玉ねぎを炒める。",
    "豚肉を加えて、しっかり火が通るまで炒める。",
    "ポン酢を加えて全体にからめる。",
    "味がなじんだら完成。"
]  },
  {
    name: "鶏肉のトマト煮",
    ingredients: ["鶏肉", "トマト", "玉ねぎ"],
    price: 450,
    time: 30,
    description: "トマトのうまみたっぷりの鶏肉料理。",
steps: [
    "鶏肉と玉ねぎ、トマトを食べやすい大きさに切る。",
    "フライパンに油を少し入れ、鶏肉を炒める。",
    "鶏肉に焼き色がついたら玉ねぎを加えて炒める。",
    "トマトを加えてふたをし、煮込む。",
    "鶏肉の中までしっかり火が通ったら完成。"
]
  },
  {
    name: "ミートボール",
    ingredients: ["ひき肉", "たまご", "パン粉", "ケチャップ"],
    price: 400,
    time: 25,
    description: "ケチャップ味の食べやすいミートボール。",
steps: [
    "ひき肉、卵、パン粉をボウルに入れてよく混ぜる。",
    "食べやすい大きさに丸める。",
    "フライパンに油を少し入れ、ミートボールを転がしながら焼く。",
    "ふたをして中までしっかり火を通す。",
    "ケチャップを加えて全体にからめたら完成。"
]  },
  {
    name: "鶏肉のマヨ焼き",
    ingredients: ["鶏肉", "マヨネーズ", "こしょう"],
    price: 350,
    time: 20,
    description: "マヨネーズでコクのある味わいに仕上げた鶏肉料理。",
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "鶏肉にマヨネーズとこしょうをからめる。",
    "フライパンに鶏肉を並べて焼く。",
    "裏返してふたをし、中までしっかり火を通す。",
    "全体に焼き色がついたら完成。"
]
  },
  {
    name: "豚肉とピーマン炒め",
    ingredients: ["豚肉", "ピーマン", "しょうゆ"],
    price: 350,
    time: 15,
    description: "豚肉とピーマンをしょうゆで味付けした手軽な炒め物。",
steps: [
    "豚肉とピーマンを食べやすい大きさに切る。",
    "フライパンに油を少し入れ、豚肉を炒める。",
    "豚肉にしっかり火が通ったらピーマンを加える。",
    "しょうゆを加えて全体を炒め合わせる。",
    "味がなじんだら完成。"
]  },
  {
    name: "タンドリーチキン風",
    ingredients: ["鶏肉", "ヨーグルト", "カレー粉"],
    price: 400,
    time: 25,
    description: "カレー風味のスパイシーな鶏肉料理。",
steps: [
    "鶏肉を食べやすい大きさに切る。",
    "ヨーグルトとカレー粉を混ぜ、鶏肉にからめる。",
    "少し置いて味をなじませる。",
    "フライパンに油を少し入れ、鶏肉を焼く。",
    "裏返してふたをし、中までしっかり火を通したら完成。"
]  },
  {
    name: "豚肉と白菜の蒸し煮",
    ingredients: ["豚肉", "白菜", "ポン酢"],
    price: 350,
    time: 20,
    description: "白菜の甘みを楽しめる、さっぱりした蒸し料理。",
steps: [
    "豚肉と白菜を食べやすい大きさに切る。",
    "鍋に白菜と豚肉を交互に重ねて入れる。",
    "少量の水を加えてふたをする。",
    "中火で蒸し煮にし、豚肉にしっかり火を通す。",
    "ポン酢を添えたら完成。"
]  },
  {
    name: "鶏つくね",
    ingredients: ["鶏ひき肉", "たまご", "ねぎ", "しょうゆ"],
    price: 400,
    time: 25,
    description: "ふんわりした鶏つくね。",
steps: [
    "鶏ひき肉、卵、刻んだねぎ、しょうゆをボウルに入れる。",
    "材料をよく混ぜて、食べやすい大きさに丸める。",
    "フライパンに油を少し入れ、つくねを並べて焼く。",
    "裏返してふたをし、中までしっかり火を通す。",
    "全体に焼き色がついたら完成。"
]  },
  {
    name: "豚肉のケチャップ炒め",
    ingredients: ["豚肉", "玉ねぎ", "ケチャップ"],
    price: 350,
    time: 15,
    description: "甘酸っぱい味付けで食べやすい！",
steps: [
    "玉ねぎを薄切りにする。",
    "豚肉を食べやすい大きさに切る。",
    "フライパンに油をひき、豚肉を炒める。",
    "豚肉に火が通ってきたら、玉ねぎを加えて炒める。",
    "ケチャップと少量の水を加えて、全体にからめる。",
    "玉ねぎがやわらかくなったら完成！"
],
  },
  {
    name: "野菜炒め",
    ingredients: ["キャベツ", "にんじん", "もやし", "ピーマン"],
    price: 250,
    time: 10,
   description: "キャベツやにんじん、もやしなどを使った、手軽でおいしい野菜炒め。",
steps: [
    "キャベツを食べやすい大きさに切る。",
    "にんじんを薄切りにする。",
    "ピーマンを細切りにする。",
    "フライパンに油をひき、にんじんを炒める。",
    "キャベツ、ピーマン、もやしを加えて炒める。",
    "野菜がしんなりしたら、塩こしょうやしょうゆで味を調える。",
    "お皿に盛りつけたら完成！"
]  },
  {
    name: "ほうれん草の卵炒め",
    ingredients: ["ほうれん草", "たまご"],
    price: 250,
    time: 10,
    description: "彩りもきれいな卵炒め！",
steps: [
    "ほうれん草を洗って食べやすい長さに切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、ほうれん草を炒める。",
    "溶き卵を加えて、全体を混ぜながら炒める。",
    "卵にしっかり火が通ったら完成。"
]  },
  {
    name: "ニラ玉",
    ingredients: ["ニラ", "たまご"],
    price: 200,
    time: 10,
    description: "ニラと卵のシンプルなおかず。",
steps: [
    "ニラを洗って食べやすい長さに切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、ニラを炒める。",
    "溶き卵を加えて、全体を混ぜながら炒める。",
    "卵にしっかり火が通ったら完成。"
]
  },
  {
    name: "キャベツの塩炒め",
    ingredients: ["キャベツ", "にんにく"],
    price: 150,
    time: 10,
    description: "キャベツの甘みがおいしいシンプルな炒め物！",
steps: [
    "キャベツを洗って食べやすい大きさに切る。",
    "にんにくを細かく刻む。",
    "フライパンに油を少し入れ、にんにくを炒める。",
    "キャベツを加えて、しんなりするまで炒める。",
    "塩で味を整えたら完成。"
]  },
  {
    name: "もやしの卵とじ",
    ingredients: ["もやし", "たまご", "ねぎ"],
    price: 150,
    time: 10,
    description: "身近な材料で作れる一品！",
steps: [
    "もやしを洗って水気を切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、もやしを炒める。",
    "しょうゆを少し加えて味をつける。",
    "溶き卵を加えて、卵にしっかり火が通ったら完成。"
]  },
  {
    name: "ピーマンの卵炒め",
    ingredients: ["ピーマン", "たまご"],
    price: 200,
    time: 10,
    description: "手軽に作れる彩りおかず！",
steps: [
    "ピーマンを洗って細切りにする。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、ピーマンを炒める。",
    "溶き卵を加えて、全体を混ぜながら炒める。",
    "卵にしっかり火が通ったら完成。"
]  },
  {
    name: "じゃがいものガレット",
    ingredients: ["じゃがいも", "チーズ"],
    price: 250,
    time: 15,
    description: "じゃがいもをカリッと焼いた簡単おかず。",
steps: [
    "じゃがいもの皮をむき、細切りにする。",
    "じゃがいもに塩とこしょうを混ぜる。",
    "フライパンに油を少し入れ、じゃがいもを薄く広げる。",
    "フライ返しで押さえながら、両面をこんがり焼く。",
    "中まで火が通ったら完成。"
]  },
  {
    name: "野菜オムレツ",
    ingredients: ["たまご", "玉ねぎ", "にんじん", "ピーマン"],
    price: 300,
    time: 15,
    description: "野菜を入れたふんわりオムレツ！",
steps: [
    "玉ねぎ、にんじん、ピーマンを細かく切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、野菜を炒める。",
    "溶き卵を加えて、形を整えながら焼く。",
    "卵にしっかり火が通ったら完成。"
]
  },
  {
    name: "トマトと卵の炒め物",
    ingredients: ["トマト", "たまご"],
    price: 250,
    time: 10,
    description: "トマトの酸味と卵がよく合う！",
steps: [
    "トマトを食べやすい大きさに切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、卵を炒めて一度取り出す。",
    "同じフライパンでトマトを炒める。",
    "卵を戻して混ぜ、卵にしっかり火が通ったら完成。"
]  },
  {
    name: "小松菜のおひたし",
    ingredients: ["小松菜", "しょうゆ"],
    price: 150,
    time: 10,
    description: "さっぱり食べられる副菜！",
steps: [
    "小松菜をよく洗い、食べやすい長さに切る。",
    "鍋にお湯を沸かし、小松菜をゆでる。",
    "小松菜がやわらかくなったら取り出して水気を切る。",
    "しょうゆをかけて全体になじませる。",
    "器に盛り付けたら完成。"
]  },
  {
    name: "にんじんしりしり",
    ingredients: ["にんじん", "たまご"],
    price: 150,
    time: 10,
    description: "にんじんと卵の炒め物！",
steps: [
    "にんじんを細切りにする。",
    "卵をボウルに割り入れて溶きほぐす。",
    "フライパンに油を少し入れ、にんじんを炒める。",
    "にんじんがやわらかくなったら溶き卵を加える。",
    "卵にしっかり火が通ったら完成。"
]  },
  {
    name: "キャベツの卵焼き",
    ingredients: ["キャベツ", "たまご"],
    price: 200,
    time: 10,
    description: "キャベツ入りのふんわり卵焼き！",
steps: [
    "キャベツを細かく刻む。",
    "卵をボウルに割り入れ、キャベツと混ぜる。",
    "フライパンに油を少し入れ、卵液を流し入れる。",
    "弱めの中火で形を整えながら焼く。",
    "裏返して中までしっかり火を通したら完成。"
]  },
  {
    name: "なすの味噌炒め",
    ingredients: ["なす", "みそ", "ねぎ"],
    price: 250,
    time: 15,
    description: "味噌の味がしみた野菜おかず！",
steps: [
    "なすを洗い、食べやすい大きさに切る。",
    "味噌、砂糖、少量の水を混ぜておく。",
    "フライパンに油を少し入れ、なすを炒める。",
    "なすがやわらかくなったら、ねぎと味噌だれを加える。",
    "全体に味がなじんだら完成。"
]  },
  {
    name: "ブロッコリーのチーズ焼き",
    ingredients: ["ブロッコリー", "チーズ"],
    price: 250,
    time: 15,
    description: "チーズをのせて焼く簡単料理！",
steps: [
    "ブロッコリーを小房に分けて洗う。",
    "ブロッコリーをゆでるか、電子レンジでやわらかくする。",
    "耐熱皿にブロッコリーを並べる。",
    "上からチーズをのせる。",
    "オーブントースターでチーズが溶けて焼き色がつくまで焼いたら完成。"
]  },
  {
    name: "野菜たっぷり卵焼き",
    ingredients: ["たまご", "にんじん", "ねぎ"],
    price: 250,
    time: 15,
    description: "野菜を混ぜ込んだ卵焼き！",
steps: [
    "にんじんとねぎを細かく切る。",
    "卵をボウルに割り入れ、野菜と混ぜる。",
    "フライパンに油を少し入れ、卵液を流し入れる。",
    "弱めの中火で形を整えながら焼く。",
    "裏返して中までしっかり火を通したら完成。"
]  },
  {
    name: "たまごスープ",
    ingredients: ["たまご", "ねぎ", "鶏ガラスープの素"],
    price: 150,
    time: 10,
    description: "ふんわり卵のやさしいスープ！",
steps: [
    "ねぎを細かく切る。",
    "鍋に水と鶏ガラスープの素を入れて火にかける。",
    "スープが温まったらねぎを加える。",
    "溶き卵を少しずつ流し入れて、ゆっくり混ぜる。",
    "卵にしっかり火が通ったら完成。"
]  },
  {
    name: "わかめスープ",
    ingredients: ["わかめ", "ねぎ", "鶏ガラスープの素"],
    price: 100,
    time: 5,
    description: "すぐに作れる定番スープ！",
steps: [
    "わかめを水で戻す。",
    "ねぎを細かく切る。",
    "鍋に水と鶏ガラスープの素を入れて火にかける。",
    "わかめとねぎを加えて、少し煮る。",
    "塩やしょうゆで味を整えたら完成。"
]  },
  {
    name: "野菜スープ",
    ingredients: ["キャベツ", "にんじん", "玉ねぎ"],
    price: 200,
    time: 15,
    description: "野菜をたっぷり使ったスープ！",
steps: [
    "キャベツ、にんじん、玉ねぎを食べやすい大きさに切る。",
    "鍋に水と野菜を入れて火にかける。",
    "野菜がやわらかくなるまで煮込む。",
    "コンソメを加えて味を整える。",
    "野菜にしっかり火が通ったら完成。"
]  },
  {
    name: "コンソメスープ",
    ingredients: ["玉ねぎ", "にんじん", "コンソメ"],
    price: 150,
    time: 10,
    description: "コンソメ味のシンプルスープ！",
steps: [
    "玉ねぎとにんじんを食べやすい大きさに切る。",
    "鍋に水と野菜を入れて火にかける。",
    "野菜がやわらかくなるまで煮込む。",
    "コンソメを加えて、よく混ぜる。",
    "野菜にしっかり火が通ったら完成。"
]  },
  {
    name: "豆腐とわかめの味噌汁",
    ingredients: ["豆腐", "わかめ", "みそ"],
    price: 150,
    time: 10,
    description: "ほっとする定番の味噌汁！",
steps: [
    "豆腐を食べやすい大きさに切る。",
    "わかめを水で戻しておく。",
    "鍋に水とだしを入れて火にかける。",
    "豆腐とわかめを加えて温め、味噌を溶き入れる。",
    "沸騰させないように温めたら完成。"
]  },
  {
    name: "ミネストローネ",
    ingredients: ["トマト", "玉ねぎ", "にんじん", "キャベツ"],
    price: 250,
    time: 20,
    description: "トマト味の具だくさんスープ！",
steps: [
    "トマト、玉ねぎ、にんじん、キャベツを小さく切る。",
    "鍋に少量の油を入れ、玉ねぎとにんじんを炒める。",
    "トマトとキャベツ、水を加えて煮込む。",
    "コンソメを加えて、野菜がやわらかくなるまで煮る。",
    "塩で味を整えたら完成。"
]  },
  {
    name: "コーンスープ",
    ingredients: ["コーン", "牛乳", "コンソメ"],
    price: 200,
    time: 10,
    description: "コーンの甘みがおいしいスープ！",
steps: [
    "コーンと牛乳を用意する。",
    "鍋にコーンと牛乳を入れて弱火にかける。",
    "焦げないようにゆっくり混ぜながら温める。",
    "コンソメを加えて味を整える。",
    "全体が温まったら完成。"
]  },
  {
    name: "きのこスープ",
    ingredients: ["きのこ", "玉ねぎ", "コンソメ"],
    price: 200,
    time: 15,
    description: "きのこのうまみたっぷり！",
steps: [
    "きのこを食べやすい大きさに切る。",
    "ねぎを細かく切る。",
    "鍋に水とコンソメを入れて火にかける。",
    "きのことねぎを加えて、やわらかくなるまで煮る。",
    "塩こしょうで味を整えたら完成。"
]  },
  {
    name: "白菜と卵のスープ",
    ingredients: ["白菜", "たまご", "鶏ガラスープの素"],
    price: 200,
    time: 10,
    description: "白菜と卵のあったかスープ！",
steps: [
    "白菜を食べやすい大きさに切る。",
    "卵をボウルに割り入れて溶きほぐす。",
    "鍋に水と鶏ガラスープの素を入れて火にかける。",
    "白菜を加えて、やわらかくなるまで煮る。",
    "溶き卵を加え、卵にしっかり火が通ったら完成。"
]  },
  {
    name: "じゃがいものポタージュ",
    ingredients: ["じゃがいも", "牛乳", "玉ねぎ"],
    price: 250,
    time: 20,
    description: "じゃがいものなめらかなスープ！",
steps: [
    "じゃがいもと玉ねぎの皮をむき、薄切りにする。",
    "鍋に少量の油を入れ、玉ねぎを炒める。",
    "じゃがいもと水を加え、やわらかくなるまで煮る。",
    "牛乳を加えて混ぜ、弱火で温める。",
    "塩こしょうで味を整えたら完成。"
]  },
  {
    name: "冷ややっこ",
    ingredients: ["豆腐", "ねぎ", "しょうゆ"],
    price: 100,
    time: 5,
    description: "火を使わずに作れる簡単おかず！",
steps: [
    "豆腐を食べやすい大きさに切る。",
    "ねぎを細かく刻む。",
    "豆腐を器に盛り付ける。",
    "ねぎをのせて、しょうゆをかける。",
    "お好みで薬味を添えたら完成。"
]  },
  {
    name: "納豆オムレツ",
    ingredients: ["納豆", "たまご"],
    price: 200,
    time: 10,
    description: "納豆入りのふんわりオムレツ！",
steps: [
    "納豆を付属のたれと混ぜる。",
    "卵をボウルに割り入れて溶きほぐす。",
    "溶き卵に納豆を加えて混ぜる。",
    "フライパンに油を少し入れ、卵液を流し入れる。",
    "形を整えながら焼き、卵にしっかり火が通ったら完成。"
]  },
  {
    name: "ポテトサラダ",
    ingredients: ["じゃがいも", "にんじん", "マヨネーズ"],
    price: 250,
    time: 20,
    description: "ほくほくじゃがいもの定番サラダ！",
steps: [
    "じゃがいもとにんじんを洗い、食べやすい大きさに切る。",
    "鍋でやわらかくなるまでゆでる。",
    "じゃがいもをつぶし、にんじんも混ぜる。",
    "粗熱が取れたらマヨネーズを加えて混ぜる。",
    "全体がよく混ざったら完成。"
]  },
  {
    name: "きゅうりの浅漬け",
    ingredients: ["きゅうり", "塩"],
    price: 100,
    time: 5,
    description: "さっぱり食べられる簡単副菜！",
steps: [
    "きゅうりをよく洗い、薄い輪切りにする。",
    "きゅうりに塩をふって軽く混ぜる。",
    "少し置いて水分が出たら、水気を切る。",
    "きゅうりを器に入れて味をなじませる。",
    "冷蔵庫で少し冷やしたら完成。"
]  },
  {
    name: "もやしナムル",
    ingredients: ["もやし", "ごま油", "しょうゆ"],
    price: 100,
    time: 5,
    description: "ごま油の香りがおいしい！",
steps: [
    "もやしを洗って水気を切る。",
    "もやしをゆでるか、電子レンジで加熱する。",
    "加熱したもやしの水気をしっかり切る。",
    "ごま油としょうゆを加えて混ぜる。",
    "全体に味がなじんだら完成。"
]  },
  {
    name: "だし巻き卵",
    ingredients: ["たまご", "だし"],
    price: 150,
    time: 10,
    description: "だしの風味が広がる卵料理！",
steps: [
    "卵をボウルに割り入れて溶きほぐす。",
    "だし汁としょうゆを加えて混ぜる。",
    "フライパンに油を薄くひき、卵液を少し流し入れる。",
    "固まり始めたら端から巻き、残りの卵液も少しずつ加えて焼く。",
    "卵にしっかり火が通ったら完成。"
]  },
  {
    name: "ちくわの磯辺焼き",
    ingredients: ["ちくわ", "青のり", "小麦粉"],
    price: 150,
    time: 10,
    description: "青のりの香りが楽しめる一品！",
steps: [
    "ちくわを食べやすい大きさに切る。",
    "小麦粉と水を混ぜて衣を作る。",
    "衣に青のりを加えて混ぜる。",
    "ちくわに衣をからめ、フライパンで焼く。",
    "衣に火が通り、表面がこんがりしたら完成。"
]  },
  {
    name: "豆腐ステーキ",
    ingredients: ["豆腐", "しょうゆ", "ねぎ"],
    price: 150,
    time: 15,
    description: "焼いた豆腐に味をつけたおかず！",
steps: [
    "豆腐を食べやすい厚さに切り、キッチンペーパーで水気を取る。",
    "フライパンに油を少し入れ、豆腐を並べる。",
    "両面に焼き色がつくまで焼く。",
    "しょうゆを加えて、豆腐全体に味をからめる。",
    "刻んだねぎをのせたら完成。"
]  },
  {
    name: "ツナサラダ",
    ingredients: ["ツナ", "キャベツ", "コーン"],
    price: 200,
    time: 5,
    description: "混ぜるだけの簡単サラダ！",
steps: [
    "キャベツを洗って食べやすい大きさに切る。",
    "ツナの油や水分を軽く切る。",
    "ボウルにキャベツ、ツナ、コーンを入れる。",
    "マヨネーズを加えて全体をよく混ぜる。",
    "器に盛り付けたら完成。"
]  },
  {
    name: "アボカドサラダ",
    ingredients: ["アボカド", "トマト", "レタス"],
    price: 300,
    time: 10,
    description: "彩り豊かなサラダ！",
steps: [
    "アボカドを半分に切り、種を取り除いて食べやすい大きさに切る。",
    "トマトを洗って食べやすい大きさに切る。",
    "レタスを洗い、水気を切って食べやすくちぎる。",
    "ボウルにすべての野菜を入れて、やさしく混ぜる。",
    "お好みのドレッシングをかけたら完成。"
]  },
  {
    name: "厚揚げの甘辛焼き",
    ingredients: ["厚揚げ", "しょうゆ", "みりん"],
    price: 200,
    time: 10,
    description: "甘辛い味付けのボリュームおかず！",
steps: [
    "厚揚げを食べやすい大きさに切る。",
    "フライパンに油を少し入れ、厚揚げを並べる。",
    "両面に焼き色がつくまで焼く。",
    "しょうゆとみりんを加えて全体にからめる。",
    "味がなじんだら完成。"
]  },
  {
    name: "キャベツのツナ和え",
    ingredients: ["キャベツ", "ツナ", "マヨネーズ"],
    price: 200,
    time: 10,
    description: "キャベツとツナを和えるだけ！",
steps: [
    "キャベツを洗って食べやすい大きさに切る。",
    "キャベツを電子レンジでやわらかくなるまで加熱する。",
    "加熱したキャベツの水気を切る。",
    "ツナとマヨネーズを加えて全体をよく混ぜる。",
    "器に盛り付けたら完成。"
]  },
  {
    name: "ブロッコリーのごま和え",
    ingredients: ["ブロッコリー", "ごま", "しょうゆ"],
    price: 200,
    time: 10,
    description: "ごまの風味がおいしい副菜！",
steps: [
    "ブロッコリーを小房に分けて洗う。",
    "ブロッコリーをゆでるか、電子レンジでやわらかくする。",
    "加熱したブロッコリーの水気を切る。",
    "すりごまとしょうゆを混ぜて、ブロッコリーに和える。",
    "全体に味がなじんだら完成。"
]  },
  {
    name: "ウインナーと野菜の炒め物",
    ingredients: ["ウインナー", "ピーマン", "玉ねぎ"],
    price: 250,
    time: 10,
    description: "冷蔵庫の材料で作れる炒め物！",
steps: [
    "ウインナー、ピーマン、玉ねぎを食べやすい大きさに切る。",
    "フライパンに油を少し入れ、玉ねぎを炒める。",
    "ウインナーとピーマンを加えて炒める。",
    "しょうゆと塩こしょうで味を整える。",
    "野菜に火が通ったら完成。"
]  },
  {
    name: "じゃがバター",
    ingredients: ["じゃがいも", "バター"],
    price: 150,
    time: 10,
    description: "バターの香りが楽しめる一品！",
steps: [
    "じゃがいもをよく洗い、食べやすい大きさに切る。",
    "じゃがいもを電子レンジでやわらかくなるまで加熱する。",
    "フライパンにバターを入れて溶かす。",
    "じゃがいもを加えて、全体にバターをからめる。",
    "中まで火が通っていることを確認したら完成。"
]  }];
// 作り方が登録されていないレシピにも、料理の種類に合わせて手順を表示する
function getRecipeSteps(recipe) {
  const name = recipe.name;

  if (/スープ|味噌汁|みそ汁|ポタージュ|ミネストローネ/.test(name)) {
    return [
      "材料を食べやすい大きさに切る。",
      "鍋に水やスープの材料、火の通りにくい具材を入れて温める。",
      "具材がやわらかくなるまで煮る。",
      "味を整え、器に盛りつけたら完成！"
    ];
  }

  if (/パスタ|ナポリタン|カルボナーラ|ペペロンチーノ/.test(name)) {
    return [
      "鍋に湯を沸かし、パスタを袋の表示時間を目安にゆでる。",
      "具材を食べやすい大きさに切り、フライパンで炒める。",
      "ゆでたパスタと調味料を加えて、全体をよく混ぜる。",
      "味を整えて、お皿に盛りつけたら完成！"
    ];
  }

  if (/うどん|そば|そうめん|ラーメン/.test(name)) {
    return [
      "具材を食べやすい大きさに切る。",
      "麺を袋の表示に合わせてゆでる、または温める。",
      "鍋や器にだし・つゆを用意し、具材を加えて火を通す。",
      "麺と合わせ、器に盛りつけたら完成！"
    ];
  }

  if (/丼|ごはん|チャーハン|カレーライス|ドライカレー/.test(name)) {
    return [
      "材料を食べやすい大きさに切る。",
      "フライパンや鍋で具材を炒め、必要な調味料を加える。",
      "肉や卵などを使う場合は、中までしっかり火を通す。",
      "温かいごはんにのせる、またはごはんと混ぜたら完成！"
    ];
  }

  if (/生姜焼き|照り焼き|ハンバーグ|カツ|そぼろ|肉|チキン|つくね|ミートボール/.test(name)) {
    return [
      "材料を食べやすい大きさに切る。ひき肉料理は材料と調味料をよく混ぜる。",
      "フライパンに油を少量ひき、具材を並べて中火で加熱する。",
      "裏返して反対側も焼き、肉の中心までしっかり火を通す。",
      "調味料をからめて味を整え、お皿に盛りつけたら完成！"
    ];
  }

  if (/卵|たまご|オムレツ|ニラ玉|ガレット/.test(name)) {
    return [
      "野菜などの材料を食べやすい大きさに切る。",
      "ボウルに卵を割り入れ、必要に応じて塩などを加えて溶く。",
      "フライパンで具材を炒め、卵を加えて形を整えながら加熱する。",
      "卵にしっかり火が通ったら、お皿に盛りつけて完成！"
    ];
  }

  if (/サラダ|おひたし|浅漬け|ナムル|冷ややっこ/.test(name)) {
    return [
      "野菜を洗い、食べやすい大きさに切る。",
      "必要な材料は、袋や説明に合わせてゆでるなど下ごしらえをする。",
      "調味料を加えて、全体をよく混ぜ合わせる。",
      "器に盛りつけたら完成！"
    ];
  }

  return [
    "材料を洗い、食べやすい大きさに切る。",
    "フライパンや鍋に材料を入れ、焦げないように様子を見ながら加熱する。",
    "調味料を加えて味を整え、材料にしっかり火を通す。",
    "器に盛りつけたら完成！"
  ];
}
// リスト表示
function showList(items, listElement, storageKey) {
  listElement.innerHTML = "";

  let itemDays = {};
  try {
    itemDays = JSON.parse(
      localStorage.getItem("shoppingItemDays") || "{}"
    );
  } catch (error) {
    itemDays = {};
  }

  const weekdayOrder = [
    "月曜日", "火曜日", "水曜日",
    "木曜日", "金曜日", "土曜日", "日曜日"
  ];

  function addGroup(title, groupItems) {
    if (groupItems.length === 0) return;

    const heading = document.createElement("li");
    heading.textContent = "📅 " + title;
    listElement.appendChild(heading);

    groupItems.forEach(item => {
     const li = document.createElement("li");
li.style.display = "flex";
li.style.alignItems = "center";
li.style.gap = "12px";
li.style.padding = "12px";
li.style.margin = "8px 0";
li.style.background = "#f7f7f0";
li.style.borderRadius = "12px";
li.style.listStyle = "none";
li.style.width = "100%";
li.style.boxSizing = "border-box";
if (storageKey === "shoppingItems") {
  let checkedItems = {};

  try {
    checkedItems = JSON.parse(
      localStorage.getItem("shoppingCheckedItems") || "{}"
    );
  } catch (error) {
    checkedItems = {};
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.style.width = "20px";
checkbox.style.height = "20px";
checkbox.style.flex = "0 0 20px";
checkbox.style.margin = "0";
  checkbox.checked = !!checkedItems[item];

  const itemText = document.createElement("span");
  itemText.textContent = item + " ";
itemText.style.flex = "1";
itemText.style.minWidth = "0";
itemText.style.whiteSpace = "normal";
  if (checkbox.checked) {
    itemText.style.textDecoration = "line-through";
  }

  checkbox.addEventListener("change", () => {
    checkedItems[item] = checkbox.checked;

    localStorage.setItem(
      "shoppingCheckedItems",
      JSON.stringify(checkedItems)
    );

    showList(items, listElement, storageKey);
  });

  li.appendChild(checkbox);
  li.appendChild(itemText);
} else {
  li.textContent = item + " ";
}

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "削除";
deleteButton.style.flexShrink = "0";
deleteButton.style.whiteSpace = "nowrap";
deleteButton.style.minWidth = "70px";
      deleteButton.addEventListener("click", () => {
        const index = items.indexOf(item);
        if (index !== -1) {
          items.splice(index, 1);
        }

        delete itemDays[item];

        localStorage.setItem(storageKey, JSON.stringify(items));
        localStorage.setItem(
          "shoppingItemDays",
          JSON.stringify(itemDays)
        );

        showList(items, listElement, storageKey);
      });

      li.appendChild(deleteButton);
      listElement.appendChild(li);
    });
  }

  weekdayOrder.forEach(day => {
    const groupItems = items.filter(item =>
      (itemDays[item] || []).includes(day)
    );
    addGroup(day, groupItems);
  });

  const unassignedItems = items.filter(item =>
    !(itemDays[item] || []).some(day =>
      weekdayOrder.includes(day)
    )
  );

  addGroup("曜日未設定", unassignedItems);
}
// 食材を追加
addIngredientButton.addEventListener("click", () => {
  const ingredient = ingredientInput.value.trim();

  if (!ingredient) {
    alert("食材を入力してね！");
    return;
  }

  ingredients.push(ingredient);
  localStorage.setItem("ingredients", JSON.stringify(ingredients));
  ingredientInput.value = "";
  showList(ingredients, ingredientList, "ingredients");
});

// 買い物リストに追加
addShoppingButton.addEventListener("click", () => {
  const item = shoppingInput.value.trim();

  if (!item) {
    alert("買うものを入力してね！");
    return;
  }

  shoppingItems.push(item);
  localStorage.setItem("shoppingItems", JSON.stringify(shoppingItems));
  shoppingInput.value = "";
  showList(shoppingItems, shoppingList, "shoppingItems");
});

// レシピ検索
searchButton.addEventListener("click", () => {
  const budget = Number(document.getElementById("budget").value);
  const cookTime = Number(document.getElementById("cookTime").value);
  const genre = document.getElementById("genre").value;
  recipeList.innerHTML = "";

  const matchedRecipes = recipes.filter(recipe => {
    const hasIngredient = recipe.ingredients.some(item =>
      ingredients.includes(item)
    );
  const recipeText = recipe.name + recipe.ingredients.join(" ");

let recipeGenre = "side";

if (/スープ|味噌汁|みそ汁|ポタージュ/.test(recipeText)) {
    recipeGenre = "soup";
} else if (/パスタ|うどん|そば|ラーメン|焼きそば|そうめん/.test(recipeText)) {
    recipeGenre = "noodles";
} else if (/ごはん|チャーハン|丼|おにぎり|雑炊/.test(recipeText)) {
    recipeGenre = "rice";
} else if (/鶏肉|豚肉|牛肉|ひき肉|ベーコン/.test(recipeText)) {
    recipeGenre = "meat";
} else if (/卵|たまご|キャベツ|にんじん|玉ねぎ|野菜/.test(recipeText)) {
    recipeGenre = "vegetables";
}return hasIngredient &&
    recipe.price <= budget &&
    recipe.time <= cookTime &&
    (genre === "all" || recipeGenre === genre);
});
  if (matchedRecipes.length === 0) {
    recipeList.textContent =
      "条件に合うレシピが見つからなかったよ。食材や条件を変えてみてね！";
    return;
  }

  matchedRecipes.forEach(recipe => {
    const card = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = "🍽️ " + recipe.name;

    const description = document.createElement("p");
    description.textContent = recipe.description;

    const info = document.createElement("p");
    info.textContent =
      "目安：約" + recipe.price + "円 ／ " +
      "調理時間：約" + recipe.time + "分";

    const used = document.createElement("p");
    used.textContent =
      "材料：" + recipe.ingredients.join("、");

    const shoppingButton = document.createElement("button");
    shoppingButton.textContent = "🛒 材料を買い物リストに追加";

    shoppingButton.addEventListener("click", () => {
      const missingIngredients = recipe.ingredients.filter(item =>
        !ingredients.includes(item)
      );

      if (missingIngredients.length === 0) {
        alert("必要な材料は全部登録されているよ！");
        return;
      }

      missingIngredients.forEach(item => {
        if (!shoppingItems.includes(item)) {
          shoppingItems.push(item);
        }
      });

      localStorage.setItem(
        "shoppingItems",
        JSON.stringify(shoppingItems)
      );

      showList(shoppingItems, shoppingList, "shoppingItems");
      alert("買い物リストに追加したよ！");
    });
const stepsButton = document.createElement("button");
stepsButton.textContent = "作り方を見る";

stepsButton.addEventListener("click", () => {
    const detail = document.getElementById("recipeDetail");
    const content = document.getElementById("recipeDetailContent");
    const searchSection = recipeList.closest("section");

    content.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = recipe.name;
    content.appendChild(heading);

    const ingredientsTitle = document.createElement("h3");
    ingredientsTitle.textContent = "1人分の材料";
    content.appendChild(ingredientsTitle);

    const ingredientsList = document.createElement("ul");
    getOnePersonIngredients(recipe).forEach(ingredientText => {
        const item = document.createElement("li");
        item.textContent = ingredientText;
        ingredientsList.appendChild(item);
    });
    content.appendChild(ingredientsList);
const nutritionTitle = document.createElement("h3");
nutritionTitle.textContent = "栄養情報（1人分）";
content.appendChild(nutritionTitle);

const nutritionInfo = document.createElement("ul");
nutritionInfo.style.display = "grid";
nutritionInfo.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
nutritionInfo.style.gap = "10px";
nutritionInfo.style.padding = "0";
nutritionInfo.style.listStyle = "none";
nutritionInfo.style.margin = "10px 0";
const nutrition = recipe.nutrition || {};

[
  ["カロリー", nutrition.calories, "kcal"],
  ["たんぱく質", nutrition.protein, "g"],
  ["脂質", nutrition.fat, "g"],
  ["炭水化物", nutrition.carbohydrates, "g"]
].forEach(([name, value, unit]) => {
  const item = document.createElement("li");
  item.textContent = name + "：" +
  (value !== undefined ? value + unit : "未登録");

item.style.background = "#f1f8f1";
item.style.border = "1px solid #cfe3cf";
item.style.borderRadius = "12px";
item.style.padding = "12px 8px";
item.style.textAlign = "center";
item.style.listStyle = "none";
item.style.boxSizing = "border-box";

nutritionInfo.appendChild(item);
});

content.appendChild(nutritionInfo);
    const stepsTitle = document.createElement("h3");
    stepsTitle.textContent = "作り方";
    content.appendChild(stepsTitle);

    const list = document.createElement("ol");

   (recipe.steps || getRecipeSteps(recipe)).forEach(step => {        const item = document.createElement("li");
        item.textContent = step;
        list.appendChild(item);
    });

    content.appendChild(list);

    detail.hidden = false;
    searchSection.hidden = true;

    document.getElementById("backToRecipes").onclick = () => {
        detail.hidden = true;
        searchSection.hidden = false;
    };
});

card.appendChild(stepsButton);
    card.append(title, description, info, used, shoppingButton);

    // これが抜けていたよ！
    recipeList.appendChild(card);
  });

const cards = Array.from(recipeList.children);
let visibleCount = 3;

cards.forEach((card, index) => {
  if (index >= 3) {
   card.hidden = true;
  }
});

if (cards.length > 3) {
  const moreButton = document.createElement("button");
  moreButton.textContent = "もっと見る";

  moreButton.addEventListener("click", () => {
    const nextCount = visibleCount + 3;

    cards.forEach((card, index) => {
      if (index < nextCount) {
      card.hidden = false;
      }
    });

    visibleCount = nextCount;

    if (visibleCount >= cards.length) {
      moreButton.remove();
    }
  });

  recipeList.appendChild(moreButton);
}

});


// 1人分の分量データ
const onePersonAmounts = {
  "うどん": "1玉",
  "きのこ": "50g",
  "きゅうり": "1/2本",
  "こしょう": "少々",
  "ごはん": "茶碗1杯（約180g）",
  "ごま": "小さじ1",
  "ごま油": "小さじ1",
  "しょうが": "小さじ1/2",
  "しょうゆ": "小さじ1〜大さじ1（味を見て調整）",
  "じゃがいも": "1個（約150g）",
  "そうめん": "100g",
  "そば": "1人前（約100g）",
  "たまご": "1個",
  "だし": "大さじ1",
  "ちくわ": "1本",
  "なす": "1本",
  "にんじん": "1/4本",
  "にんにく": "1/2片",
  "ねぎ": "5cm程度",
  "のり": "適量",
  "ひき肉": "80〜100g",
  "ほうれん草": "1/3束（約70g）",
  "みそ": "大さじ1",
  "みりん": "小さじ1〜大さじ1",
  "もやし": "1/2袋（約100g）",
  "わかめ": "乾燥2g",
  "アボカド": "1/2個",
  "ウインナー": "2本",
  "オリーブオイル": "大さじ1",
  "カレー": "1人分（約180g）",
  "カレー粉": "小さじ1",
  "キムチ": "50g",
  "キャベツ": "1〜2枚（約80g）",
  "ケチャップ": "大さじ1〜2",
  "コンソメ": "小さじ1（または固形1/2個）",
  "コーン": "大さじ3",
  "チーズ": "20g",
  "ツナ": "1/2缶",
  "トマト": "1/2個（またはカットトマト100g）",
  "ニラ": "1/4束",
  "バター": "10g",
  "パスタ": "100g",
  "パン粉": "大さじ2",
  "ピーマン": "1個",
  "ブロッコリー": "80g",
  "ベーコン": "1枚",
  "ポン酢": "大さじ1",
  "マヨネーズ": "大さじ1",
  "ヨーグルト": "大さじ2",
  "レタス": "2枚",
  "厚揚げ": "1/2枚",
  "唐辛子": "少々",
  "塩": "少々",
  "小松菜": "1/3束（約70g）",
  "小麦粉": "大さじ1",
  "明太子": "1/2腹",
  "油揚げ": "1/2枚",
  "焼きそば麺": "1玉",
  "牛乳": "100ml",
  "牛肉": "80〜100g",
  "玉ねぎ": "1/4個",
  "白菜": "1〜2枚（約100g）",
  "砂糖": "小さじ1",
  "納豆": "1パック",
  "肉": "80〜100g",
  "豆腐": "150g（約1/2丁）",
  "豚肉": "80〜100g",
  "青のり": "小さじ1",
  "鮭": "1切れ（約80g）",
  "鶏ひき肉": "100g",
  "鶏ガラスープの素": "小さじ1",
  "鶏肉": "100〜120g"
};


// 1人分の材料目安を表示する
function getOnePersonIngredients(recipe) {
  return recipe.ingredients.map(name => {
    const amount = onePersonAmounts[name] || "適量";
    return `${name}：${amount}`;
  });
}

// 1週間の献立機能
(function setupWeeklyMealPlan() {
  const host = document.querySelector("main") || document.body;
  const section = document.createElement("section");
  section.id = "weeklyMealPlan";
  section.className = "panel";
  section.style.margin = "20px 0";
  section.style.padding = "16px";
  section.style.border = "1px solid #ddd";
  section.style.borderRadius = "12px";

  const title = document.createElement("h2");
  title.textContent = "📅 1週間の献立";
  const note = document.createElement("p");
  note.textContent = "登録済みのレシピから、月曜日〜日曜日の献立を作るよ。";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "🎲 1週間の献立を作る";
  const shoppingButton = document.createElement("button");
shoppingButton.type = "button";
shoppingButton.textContent = "🛒 1週間分の材料を買い物リストに追加";
  const list = document.createElement("ol");
  list.id = "weeklyMealPlanList";
list.style.display = "grid";
list.style.gridTemplateColumns = "repeat(auto-fit, minmax(130px, 1fr))";
list.style.gap = "12px";
list.style.padding = "0";
list.style.listStyle = "none";
  section.append(title, note, button, shoppingButton, list);
  host.appendChild(section);

  const dayNames = ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"];

  

function showPlan(plan) {
  list.innerHTML = "";

  plan.forEach((recipeName, index) => {
    const item = document.createElement("li");
    item.style.margin = "0";
item.style.padding = "15px";
item.style.background = "#f1f8f1";
item.style.border = "1px solid #cfe3cf";
item.style.borderRadius = "12px";
item.style.minHeight = "70px";
item.style.boxSizing = "border-box";
   const dayLabel = document.createElement("div");
dayLabel.textContent = dayNames[index];
dayLabel.style.fontWeight = "bold";
dayLabel.style.marginBottom = "8px";

const recipeLabel = document.createElement("div");
recipeLabel.textContent = recipeName;

item.append(dayLabel, recipeLabel);
    item.style.cursor = "pointer";
    item.style.textDecoration = "underline";

    item.addEventListener("click", () => {
      const recipe = recipes.find(r =>
  String(r.name).trim() === String(recipeName).trim()
);

      if (!recipe) {
        alert("レシピが見つからなかったよ。");
        return;
      }

      const detail = document.getElementById("recipeDetail");
      const content = document.getElementById("recipeDetailContent");
      const searchSection = recipeList.closest("section");

      if (!detail || !content || !searchSection) {
        alert("レシピ詳細を表示できなかったよ。");
        return;
      }

      content.innerHTML = "";

      const heading = document.createElement("h2");
      heading.textContent = recipe.name;
      content.appendChild(heading);

      const ingredientsTitle = document.createElement("h3");
      ingredientsTitle.textContent = "1人分の材料";
      content.appendChild(ingredientsTitle);

      const ingredientsList = document.createElement("ul");
      getOnePersonIngredients(recipe).forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        ingredientsList.appendChild(li);
      });
      content.appendChild(ingredientsList);

      const stepsTitle = document.createElement("h3");
      stepsTitle.textContent = "作り方";
      content.appendChild(stepsTitle);

      const stepsList = document.createElement("ol");
      (recipe.steps || getRecipeSteps(recipe)).forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        stepsList.appendChild(li);
      });
      content.appendChild(stepsList);

      detail.hidden = false;
      searchSection.hidden = true;

      document.getElementById("backToRecipes").onclick = () => {
        detail.hidden = true;
        searchSection.hidden = false;
      };
    });

    list.appendChild(item);
  });
}


  let savedPlan = [];
  try {
    savedPlan = JSON.parse(localStorage.getItem("weeklyMealPlan") || "[]");
  } catch (error) {
    savedPlan = [];
  }
  if (savedPlan.length === 7) showPlan(savedPlan);
shoppingButton.addEventListener("click", () => {
  const plannedRecipes = JSON.parse(
    localStorage.getItem("weeklyMealPlan") || "[]"
  );

  if (plannedRecipes.length !== 7) {
    alert("先に1週間の献立を作ってね！");
    return;
  }
let itemDays = {};

try {
  itemDays = JSON.parse(
    localStorage.getItem("shoppingItemDays") || "{}"
  );
} catch (error) {
  itemDays = {};
}
  let addedCount = 0;

  plannedRecipes.forEach((recipeName, dayIndex) => {
  const dayName = dayNames[dayIndex];
    const recipe = recipes.find(r =>
      String(r.name).trim() === String(recipeName).trim()
    );

    if (recipe && Array.isArray(recipe.ingredients)) {
      recipe.ingredients.forEach(item => {
        if (!itemDays[item]) {
  itemDays[item] = [];
}

if (!itemDays[item].includes(dayName)) {
  itemDays[item].push(dayName);
}
        if (!shoppingItems.includes(item)) {
          shoppingItems.push(item);
          addedCount++;
        }
      });
    }
  });

  localStorage.setItem("shoppingItems", JSON.stringify(shoppingItems));
  localStorage.setItem("shoppingItemDays", JSON.stringify(itemDays));
  showList(shoppingItems, shoppingList, "shoppingItems");

  if (addedCount === 0) {
    alert("材料はすでに買い物リストに入っているよ！");
  } else {
    alert(addedCount + "個の材料を買い物リストに追加したよ！");
  }
});
  button.addEventListener("click", () => {
    const shuffled = [...recipes].sort(() => Math.random() - 0.5);
    const plan = dayNames.map((day, index) => shuffled[index % shuffled.length].name);
    localStorage.setItem("weeklyMealPlan", JSON.stringify(plan));
    showPlan(plan);
  });
    button.addEventListener("click", () => {
    const shuffled = [...recipes].sort(() => Math.random() - 0.5);
    const plan = dayNames.map((day, index) => shuffled[index % shuffled.length].recipe);
    localStorage.setItem("weeklyMealPlan", JSON.stringify(plan));
    showPlan(plan);
  });

  // ページを開いたときに保存済みのリストを表示
  showList(ingredients, ingredientList, "ingredients");
  showList(shoppingItems, shoppingList, "shoppingItems");
})();

