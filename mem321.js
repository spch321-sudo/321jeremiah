/* 321聖經講義 · 記在心裡（mem321.js，耶利米書）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["神為甚麼叫耶利米不要懼怕？",8,8], cloze: ["曉得","分別你為聖","先知"],
       keys: [["召","神在他出生以前就曉得他，分別他為聖，派他作列國的先知","1:4–5"],["看","杏樹枝與燒開的鍋：神的話必成就，災禍從北方來","1:11–16"],["同","我與你同在，要拯救你","1:17–19"]],
       pic: "一個年輕人站在高處，神的手按在他的口上；他身後有一根開花的杏樹枝，前面是一座鐵柱與銅牆。" },
  2: { ask: ["神說百姓做了哪兩件惡事？",13,13], cloze: ["活水的泉源","破裂不能存水"],
       keys: [["離","離棄我這活水的泉源","2:13"],["鑿","為自己鑿出破裂不能存水的池子","2:13"],["忘","忘記了我無數的日子","2:32"]],
       pic: "一眼湧泉流著清水沒有人喝；旁邊一個人正低頭挖著一個裂開的土池，池底的水一直漏光。" },
  3: { ask: ["神向背道的兒女說，要醫治他們甚麼病？",22,22], cloze: ["背道的兒女","醫治"],
       keys: [["休","背道的以色列被休，猶大也沒有懼怕","3:8"],["歸","回來吧，承認罪孽，我必不怒目看你們","3:12–14"],["醫","我要醫治你們背道的病","3:22"]],
       pic: "一個人跪在路的盡頭，手裡捧著破碎的休書；前方有一雙張開的手，正向他伸過來。" },
  4: { ask: ["神呼籲耶路撒冷，要洗去甚麼？",14,14], cloze: ["洗去心中的惡","可以得救"],
       keys: [["割","自行割禮，將心裡的污穢除掉","4:4"],["禍","災禍與大毀滅從北方來到","4:6"],["碎","我的肺腑啊，我心疼痛","4:19"]],
       pic: "一個人雙手按著胸口，彎下身子；遠方北邊有塵土捲起，他的心像一個破裂的瓦罐。" },
  5: { ask: ["神說，若有一人行公義求誠實，祂會怎樣？",1,1], cloze: ["行公義求誠實","赦免這城"],
       keys: [["尋","在街上尋找一個行公義求誠實的人","5:1"],["誓","指著永生的耶和華起誓，卻是假的","5:2"],["聽","有眼不看，有耳不聽，現在當聽這話","5:21"]],
       pic: "一個人提著燈，在擁擠的街上一個一個照著人臉；燈光最後停在一個低頭禱告的人身上。" },
  6: { ask: ["站在路上訪問古道，哪是善道，便行在其間，會得到甚麼？",16,16], cloze: ["古道","必得安息"],
       keys: [["平","平安了！平安了！其實沒有平安","6:14"],["古","站在路上察看，訪問古道，哪是善道","6:16"],["聽","神設立守望的人，要聽角聲，他們卻不聽","6:17"]],
       pic: "一個十字路口，一邊的路牌寫著平安，路上卻有裂縫；另一邊是一條長滿青草的古道，一個人正停下腳步察看。" },
  7: { ask: ["神吩咐列祖，聽從他的話會成為怎樣的關係？",23,23], cloze: ["聽從我的話","子民"],
       keys: [["殿","不要倚靠「這些是耶和華的殿」的虛謊話","7:4"],["聽","我只吩咐他們這一件：你們當聽從我的話","7:23"],["谷","在欣嫩子谷建築陀斐特的邱壇，神說這不是他所吩咐的","7:31"]],
       pic: "聖殿的大門口寫著三個大字，一個人站在門前，手指著殿，另一隻手卻握著偷來的東西。" },
  8: { ask: ["先知問：我百姓為何不得怎樣？",22,22], cloze: ["乳香","醫生","痊癒"],
       keys: [["鳥","鸛鳥知道來去的定期，百姓卻不知道神的法則","8:7"],["痛","因我百姓的損傷，我也受了損傷","8:21"],["醫","在基列豈沒有乳香、沒有醫生呢","8:22"]],
       pic: "一隻鸛鳥飛過天空，地上一個人抱著受傷的手臂；遠處山上有一瓶乳香放在石頭上。" },
  9: { ask: ["神說，誇口的人應當因甚麼誇口？",24,24], cloze: ["認識我是耶和華","慈愛","公義"],
       keys: [["哭","但願我的頭為水，我的眼為淚的泉源","9:1"],["誇","智慧人、勇士、財主都不可誇口","9:23"],["認","誇口的只可因認識我是耶和華而誇口","9:24"]],
       pic: "三個人各自舉著智慧、力量與金子的牌子，被放在一旁；中間一個人抬頭看著天，臉上帶著微笑。" },
  10: { ask: ["耶和華是怎樣的神？",10,10], cloze: ["真神","活神","永遠的王"],
       keys: [["偶","人手造的偶像不能說話，不能行走","10:3–5"],["真","惟耶和華是真神，是活神","10:10"],["王","祂是永遠的王，大地因祂震動","10:10"]],
       pic: "一個木頭做的偶像要被人抬著走，旁邊一片曠野上，一位真正的王正站在高處，大地在祂腳下微微震動。" },
  11: { ask: ["耶利米把他的案件向誰稟明了？",20,20], cloze: ["公義判斷","肺腑心腸","案件"],
       keys: [["約","你們要聽從我的話，我作你們的神","11:4"],["羊","我卻像柔順的羊羔被牽到宰殺之地","11:19"],["案","我將我的案件向你稟明了","11:20"]],
       pic: "一隻羊羔安靜地被牽著走；牠回頭望向天上，天上有一雙看透人心的眼睛，手裡捧著一份案卷。" },
  12: { ask: ["神拔出他們以後，要怎樣對待他們？",15,15], cloze: ["憐憫他們","各歸故土"],
       keys: [["問","惡人的道路為何亨通","12:1"],["跑","與步行的人同跑尚且覺累，怎能與馬賽跑","12:5"],["歸","我拔出他們以後，必轉過來憐憫他們","12:15"]],
       pic: "一個人站在路邊，對著天空提問；他身後一匹快馬正跑過，前方有一條更長的路，盡頭有一座家園。" },
  13: { ask: ["神呼召百姓要怎樣聽？",15,15], cloze: ["側耳而聽","不要驕傲"],
       keys: [["帶","麻布腰帶藏在河邊，日久變壞毫無用","13:1–7"],["驕","不要驕傲，因為耶和華已經說了","13:15"],["聽","當聽，當側耳而聽","13:15"]],
       pic: "河邊的石頭縫裡，一條麻布腰帶已經發黑破爛；一隻手拿起它，旁邊有一條嶄新的腰帶緊貼在人的腰上。" },
  14: { ask: ["百姓說，他們本是多次怎樣，得罪了神？",7,7], cloze: ["罪孽","為你名的緣故","多次背道"],
       keys: [["旱","耶和華論到乾旱之災的話臨到耶利米","14:1"],["認","我們承認自己的罪惡，和列祖的罪孽","14:20"],["等","我們仍要等候你，因為這一切都是你所造的","14:22"]],
       pic: "龜裂的田地上，一個人跪著，雙手向天張開；遠方天邊有一小片雲，他仍然望著。" },
  15: { ask: ["耶利米怎樣對待神的言語？",16,16], cloze: ["言語","食物","歡喜快樂"],
       keys: [["糧","我得著你的言語就當食物吃了","15:16"],["歸","你若歸回，我就將你再帶來","15:19"],["牆","我必使你成為堅固的銅牆","15:20"]],
       pic: "一個人雙手捧著一卷書，像捧著一塊熱麵包，臉上有笑容；他的背後是一道厚厚的銅牆。" },
  16: { ask: ["耶利米稱耶和華是他的甚麼？",19,19], cloze: ["力量","保障","避難所"],
       keys: [["獨","不可娶妻，不可進入喪家與宴樂的家","16:2–9"],["力","耶和華啊，你是我的力量，是我的保障","16:19"],["歸","神要領以色列人從北方之地再回來","16:14–15"]],
       pic: "一個人獨自站在曠野，身旁只有一道窄門；門裡面是一座避難的高臺，上面有光。" },
  17: { ask: ["誰是鑒察人心、試驗人肺腑的？",10,10], cloze: ["醫治我","拯救我","讚美"],
       keys: [["倚","倚靠人有禍，倚靠耶和華有福","17:5–7"],["詭","人心比萬物都詭詐","17:9"],["樹","像樹栽於水旁，乾旱之年毫無掛慮","17:8"]],
       pic: "河邊一棵大樹，樹根伸進水裡，葉子青翠；樹旁有一個枯乾的沙漠灌木，孤零零立在鹼地。" },
  18: { ask: ["神說，泥在窯匠手中怎樣，以色列家在祂手中也怎樣？",6,6], cloze: ["窯匠弄泥","泥在窯匠的手中"],
       keys: [["窯","下到窯匠的家，看他轉輪做器皿","18:1–4"],["泥","泥在窯匠手中，你們在我手中也怎樣","18:6"],["轉","若轉意離開惡，神就後悔不降災","18:7–8"]],
       pic: "窯匠坐在轉輪前，一雙濕泥的手正把一個塌壞的器皿重新捏起；輪上轉著一個新的瓶口。" },
  19: { ask: ["神說，要照樣打碎甚麼？",11,11], cloze: ["打碎","窯匠的瓦器"],
       keys: [["瓶","買窯匠的瓦瓶，帶長老同去","19:1"],["谷","出去到欣嫩子谷、哈珥西的門口","19:2"],["碎","在眾人眼前打碎那瓶","19:10–11"]],
       pic: "在山谷的門口，一個人高高舉起瓦瓶，瓶子碎了一地，旁邊站著幾位年長的人，面色凝重。" },
  20: { ask: ["耶利米說，神的話像甚麼在他骨中？",9,9], cloze: ["不再提耶和華","燒著的火","含忍不住"],
       keys: [["枷","被打，被枷在殿的高門內","20:1–2"],["火","神的話像燒著的火閉塞在骨中","20:9"],["歌","要向耶和華唱歌，讚美耶和華","20:13"]],
       pic: "一個人被枷在高門口，臉上有傷，胸口卻有一團暖暖的火光，他抬頭唱歌。" },
  21: { ask: ["神說，祂把甚麼路擺在百姓面前？",8,8], cloze: ["生命的路","死亡的路"],
       keys: [["問","西底家打發人求問耶和華","21:1–2"],["路","生命的路和死亡的路擺在你們面前","21:8"],["公","每早晨要施行公平，拯救被搶奪的","21:12"]],
       pic: "一個岔路口，一條路上長著綠草，一條路上滿是荒涼的石頭；路牌下站著一個人，正在抬頭看。" },
  22: { ask: ["神說甚麼才是真正認識祂？",16,16], cloze: ["困苦和窮乏人","伸冤","認識我"],
       keys: [["樓","行不義蓋房，白白使用人的手工","22:13"],["公","施行公平和公義，就得福樂","22:15"],["認","為困苦窮乏人伸冤，認識我不在乎此嗎","22:16"]],
       pic: "一座華麗的香柏木大樓蓋在街上；樓下有一個疲累的工人沒有領到工價，另一旁一位王扶起一個窮人。" },
  23: { ask: ["神說，祂的話像甚麼？",29,29], cloze: ["火","大錘"],
       keys: [["苗","給大衛興起一個公義的苗裔","23:5–6"],["夢","說假預言的先知說：我做了夢","23:25"],["火","我的話豈不像火，又像打碎磐石的大錘","23:29"]],
       pic: "一棵新芽從舊樹墩長出，旁邊一團火正在燒著一塊岩石，岩石碎裂開來。" },
  24: { ask: ["神要賜被擄的人認識祂的甚麼？",7,7], cloze: ["認識我的心","知道我是耶和華"],
       keys: [["筐","兩筐無花果，好的極好，壞的極壞","24:1–3"],["顧","我必看顧被擄去的人，如好無花果","24:5–6"],["心","我要賜他們認識我的心","24:7"]],
       pic: "兩個竹筐放在聖殿前：一筐是紅潤的無花果，一筐是發霉的；神的手護著第一筐。" },
  25: { ask: ["神呼召各人當怎樣？",5,5], cloze: ["回頭","離開惡道","直到永遠"],
       keys: [["年","這些國民要服事巴比倫王七十年","25:11"],["杯","從我手中接這杯忿怒的酒","25:15"],["回","你們各人當回頭，離開惡道","25:5"]],
       pic: "一個沙漏放在曠野，沙一粒一粒落下；旁邊有一杯酒，一個人轉過身，面向另一條回家的路。" },
  26: { ask: ["神吩咐耶利米，說話時要怎樣？",2,2], cloze: ["一切話","一字不可刪減"],
       keys: [["話","說我所吩咐你的一切話，一字不可刪減","26:2"],["抓","祭司、先知與眾民抓住他，說：你必要死","26:8"],["護","亞希甘保護耶利米","26:24"]],
       pic: "殿的院子裡，一個人站著宣讀一卷長長的書卷；後面一群人伸手要抓他，一隻手卻護在他前面。" },
  27: { ask: ["神說祂用甚麼創造大地和地上的人民、牲畜？",5,5], cloze: ["大能","膀臂","創造大地"],
       keys: [["軛","做繩索與軛，加在自己的頸項上","27:2"],["創","我用大能和伸出來的膀臂創造大地","27:5"],["服","把頸項放在軛下，服事他，便得存活","27:12"]],
       pic: "一個人的頸項上套著木軛，抬頭望著天；天上有一隻大手，輕輕按在地球上。" },
  28: { ask: ["神說，哈拿尼雅折斷木軛，卻換了甚麼軛？",13,13], cloze: ["木軛","鐵軛"],
       keys: [["折","哈拿尼雅折斷耶利米頸上的木軛","28:10"],["換","你折斷木軛，卻換了鐵軛","28:13"],["謊","你竟使這百姓倚靠謊言","28:15"]],
       pic: "殿中一個人折斷另一人頸上的木軛，木片掉在地上；神的手卻在他們身後舉起一副鐵軛。" },
  29: { ask: ["神吩咐被擄的人，要為所住的城做甚麼？",7,7], cloze: ["求平安","禱告耶和華"],
       keys: [["蓋","蓋造房屋，栽種田園，在被擄之地好好生活","29:5"],["求","為那城求平安，為那城禱告耶和華","29:7"],["尋","專心尋求我，就必尋見","29:13"]],
       pic: "一個被擄的人在異鄉蓋房子、種菜，同時抬頭禱告；他的家旁邊，城的燈火亮著。" },
  30: { ask: ["神應許要使他們痊癒，醫好他們的甚麼？",17,17], cloze: ["痊癒","傷痕"],
       keys: [["書","將我對你說過的一切話都寫在書上","30:2"],["歸","我要使被擄的人歸回，回到列祖之地","30:3"],["醫","我必使你痊癒，醫好你的傷痕","30:17"]],
       pic: "一個人坐在桌前，把神的話一句一句寫在書卷上；窗外有一群人正沿著路走回家。" },
  31: { ask: ["神說祂以甚麼愛愛以色列？",3,3], cloze: ["永遠的愛","慈愛吸引"],
       keys: [["愛","我以永遠的愛愛你，以慈愛吸引你","31:3"],["新","要與以色列家和猶大家另立新約","31:31"],["心","將我的律法放在他們裡面，寫在他們心上","31:33"]],
       pic: "一顆心上面刻著一行小字；一隻溫柔的手正輕輕牽著一個人往前走，天空的星月亮得很穩。" },
  32: { ask: ["神自己說祂是誰，並問了甚麼？",27,27], cloze: ["凡有血氣者的神","難成的事"],
       keys: [["田","在圍城中買下亞拿突的田","32:2, 9"],["契","把契放在瓦器裡，可以存留多日","32:14"],["難","豈有我難成的事嗎","32:27"]],
       pic: "一個人在被圍困的城裡，捧著一份契約；窗外是敵人的營帳，他把契約收進瓦罐，神的手在旁邊。" },
  33: { ask: ["神說，你求告祂，祂會怎樣？",3,3], cloze: ["求告我","應允你","又大又難的事"],
       keys: [["求","你求告我，我就應允你","33:3"],["癒","使這城痊癒安舒，使人得醫治","33:6"],["苗","使大衛公義的苗裔長起來","33:15"]],
       pic: "一個人跪在窗邊，仰望著天；天上一道光落下，照在一棵新長出的小苗上。" },
  34: { ask: ["神呼籲他們回轉，各人向鄰舍宣告甚麼？",15,15], cloze: ["鄰舍","宣告自由"],
       keys: [["約","在殿中立約，要向僕婢宣告自由","34:8–10"],["悔","他們又反悔，勉強僕婢仍為僕婢","34:16"],["放","第七年要任他自由出去","34:14"]],
       pic: "殿中一份剛簽好的約，旁邊的鐵鍊被打開；轉身，同一個人又把鍊子拿回，繫在一個僕人腳上。" },
  35: { ask: ["利甲人為甚麼不喝酒？",6,6], cloze: ["警戒你們","不聽從我"],
       keys: [["酒","在殿中設擺酒碗和杯，請利甲人喝","35:5"],["聽","凡先祖所吩咐的話，我們都聽從了","35:8"],["侍","約拿達必永不缺人侍立在我面前","35:19"]],
       pic: "殿的屋子裡擺著酒杯，一群住帳棚的人搖頭，雙手護在胸前，堅定地站著。" },
  36: { ask: ["神吩咐耶利米再取一卷，要將甚麼寫在其上？",28,28], cloze: ["再取一卷","一切話"],
       keys: [["書","取一書卷，將神一切的話寫在其上","36:2"],["燒","王把書卷割破，扔在火盆中燒盡","36:23"],["再","你再取一卷，把燒掉的話再寫上","36:28"]],
       pic: "一個王把書卷扔進火盆；另一邊，兩個人在燈下低頭，重新抄寫一卷更長的書。" },
  37: { ask: ["西底家王私下問耶利米甚麼？",17,17], cloze: ["從耶和華","話臨到"],
       keys: [["拿","守門官拿住耶利米，說他投降","37:13"],["問","西底家私下問：有甚麼話臨到沒有","37:17"],["餅","每天從餅舖街取一個餅給他","37:21"]],
       pic: "牢房裡一個人坐著，窗外有一個人遞進來一個餅；他正對來訪的王低聲說話。" },
  38: { ask: ["耶利米請西底家聽從甚麼？",20,20], cloze: ["聽從","耶和華的話"],
       keys: [["坑","耶利米被下在沒有水的牢獄裡，陷在淤泥中","38:6"],["救","古實人以伯‧米勒用繩子救他上來","38:10–13"],["聽","求你聽從耶和華的話，你的命就存活","38:20"]],
       pic: "一個人被繩子從深坑裡慢慢拉上來，繩子下面墊著碎布；拉他的人臉上滿是汗。" },
  39: { ask: ["神為甚麼要搭救以伯‧米勒，使他以自己的命為掠物？",18,18], cloze: ["倒在刀下","自己的命為掠物","倚靠我"],
       keys: [["破","西底家第十一年四月初九日，城被攻破","39:2"],["護","巴比倫王吩咐：好好地看待耶利米","39:11–14"],["倚","神搭救以伯‧米勒，因他倚靠我","39:18"]],
       pic: "一座城的城牆破了一個大洞，煙塵升起；有一個人卻被人護送著，安靜地走在另一條路上。" },
  40: { ask: ["護衛長說，這禍臨到的原因是甚麼？",3,3], cloze: ["得罪耶和華","沒有聽從他的話"],
       keys: [["釋","護衛長解開耶利米手上的鍊子","40:4"],["留","耶利米留在米斯巴，在基大利那裡住","40:5–6"],["回","猶大人從各處回來，積蓄酒和夏天的果子","40:12"]],
       pic: "一個人手上的鐵鍊被解開，掉在地上；他轉身，面向一片有葡萄與果子的田園。" },
  41: { ask: ["約哈難為甚麼想往埃及去？",18,18], cloze: ["懼怕","迦勒底人"],
       keys: [["殺","以實瑪利用刀殺了基大利","41:2"],["擄","以實瑪利把米斯巴剩下的人擄去","41:10"],["懼","約哈難懼怕迦勒底人","41:18"]],
       pic: "一張宴席桌旁，一把倒下的椅子；遠處一群人背著行李，慌張地往南走。" },
  42: { ask: ["神說，他們若仍住在這地，祂要怎樣？",10,10], cloze: ["建立你們","必不拆毀","栽植你們"],
       keys: [["求","請你為我們禱告耶和華，指示當走的路","42:2–3"],["聽","好是歹，我們都必聽從","42:6"],["警","不要進入埃及去，我今日警教你們了","42:19"]],
       pic: "一群人圍著一位先知，高舉雙手說「我們必聽從」；他們身後，有一條通往南方的路，被畫上了警示的線。" },
  43: { ask: ["43:7 說，他們被帶入埃及，是因為甚麼？",7,7], cloze: ["不聽從","耶和華的話"],
       keys: [["謊","你說謊言！耶和華並沒有差遣你","43:2"],["帶","他們把剩下的猶大人都帶入埃及","43:5–7"],["聽","這是因他們不聽從耶和華的話","43:7"]],
       pic: "一群人背著行李，怒氣沖沖地往埃及走；有一個人被他們帶著，回頭望著留在身後的家園。" },
  44: { ask: ["神說，他們必知道甚麼？",28,28], cloze: ["誰的話","立得住"],
       keys: [["天","向天后燒香、澆奠祭","44:17"],["缺","停止燒香後，我們倒缺乏一切","44:18"],["立","必知道是誰的話立得住","44:28"]],
       pic: "一群人圍著一堆火燒香，旁邊一卷書卷輕輕放在石頭上，字跡清楚，沒有被風吹散。" },
  45: { ask: ["神應許巴錄，無論往哪裡去，會使他怎樣？",5,5], cloze: ["自己的命","掠物"],
       keys: [["嘆","哀哉！我因唉哼而困乏，不得安歇","45:3"],["謀","你為自己圖謀大事嗎？不要圖謀","45:5"],["命","無論往哪裡去，必使你以自己的命為掠物","45:5"]],
       pic: "一個書記員疲累地坐在燈下，筆放在桌上；神的手輕輕按在他的肩膀上，桌上放著一個小小的包袱。" },
  46: { ask: ["神對祂的僕人雅各說，為甚麼不要懼怕？",28,28], cloze: ["不要懼怕","與你同在"],
       keys: [["敗","埃及的軍隊在迦基米施被打敗","46:2"],["僕","我的僕人雅各啊，不要懼怕","46:27"],["同","因我與你同在","46:28"]],
       pic: "河邊一支軍隊散亂地敗退，旁邊一個人穩穩站著，抬頭看見天上有一隻手，輕輕按在他的肩上。" },
  47: { ask: ["先知對耶和華的刀劍問了甚麼？",6,6], cloze: ["刀劍","止息"],
       keys: [["水","有水從北方發起，成為漲溢的河","47:2"],["手","為父的手就發軟，不回頭看顧兒女","47:3"],["劍","耶和華的刀劍哪，你到幾時才止息呢","47:6"]],
       pic: "一道洪水從北方湧來；岸邊一個人高舉著一把仍在鞘外的劍，仰頭問天。" },
  48: { ask: ["神說，到末後祂還要使被擄的摩押人怎樣？",47,47], cloze: ["末後","歸回"],
       keys: [["荒","尼波有禍了，變為荒場","48:1"],["恃","倚靠自己所做的和自己的財寶","48:7"],["歸","到末後，我還要使被擄的摩押人歸回","48:47"]],
       pic: "一座空蕩蕩的山城；城外的路上，一群背著行李的人，正慢慢地走回來。" },
  49: { ask: ["神對孤兒、寡婦說了甚麼？",11,11], cloze: ["孤兒","寡婦","倚靠我"],
       keys: [["歸","被擄的亞捫人和以攔人，末後要歸回","49:6、39"],["智","論以東：提幔中再沒有智慧嗎","49:7"],["孤","你撇下孤兒，我必保全他們的命","49:11"]],
       pic: "一位年長的婦人牽著一個孩子站在城門口；兩個人身後，天上一隻溫柔的手護著他們。" },
  50: { ask: ["經上說，他們的救贖主是怎樣的？",34,34], cloze: ["救贖主","大有能力"],
       keys: [["同","以色列人和猶大人同來，尋求耶和華","50:4"],["羊","我的百姓作了迷失的羊","50:6"],["贖","他們的救贖主大有能力","50:34"]],
       pic: "一群迷路的羊慢慢聚集，沿著小路往同一個方向走；前面有一位牧人伸出手。" },
  51: { ask: ["神對祂的百姓說，要怎樣？",45,45], cloze: ["從其中出去","拯救自己","烈怒"],
       keys: [["逃","從巴比倫中逃奔，各救自己的性命","51:6"],["杯","巴比倫素來是耶和華手中的金杯","51:7"],["沉","把石頭拴在書上，扔進河裡，說巴比倫必如此沉下去","51:63–64"]],
       pic: "一個人從一座燈火通明的大城走出，手裡抱著書卷；身後一塊大石頭，沉入一條大河。" },
  52: { ask: ["巴比倫王在約雅斤被擄後三十七年，對他做了甚麼？",31,31], cloze: ["抬頭","出監"],
       keys: [["破","城被攻破，殿與城被焚燒拆毀","52:6–14"],["留","護衛長留下民中最窮的，修理葡萄園","52:16"],["抬","使猶大王約雅斤抬頭，提他出監","52:31"]],
       pic: "一座被焚的城，煙塵升起；遠處一座大城的牢門打開，一個人抬起頭，穿著新的衣服。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^耶/, '耶利米書 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '耶利米書 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【耶利米書 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321耶利米書講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
