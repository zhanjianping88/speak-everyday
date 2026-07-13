export const curriculum = {
  programName: "Speak Everyday",
  trackName: "核心动词 + 高频 Chunks",
  totalCoreItems: 650,
  totalVerbs: 150,
  totalChunks: 500,
  coursePlan: [
    {
      id: "verbs",
      title: "核心动词",
      count: 150,
      note: "只保留最值得反复操练的 150 个生活高频动词，优先建立表达骨架。"
    },
    {
      id: "chunks",
      title: "高频 Chunks",
      count: 500,
      note: "围绕核心动词展开 500 个固定表达，让用户直接整块开口，而不是零散背词。"
    }
  ],
  wordsPerDay: 10,
  dailyMinutes: 20,
  days: [
    {
      id: "day-1",
      dayNumber: 1,
      title: "Day 1",
      summary: "先练最常见的日常动作词，覆盖出行、拿取、制作、放置与离开等生活场景。",
      words: [
        {
          id: "take",
          word: "take",
          ipa: "/teɪk/",
          meanings: ["拿，带走", "乘坐", "花费（时间）", "接受，服用"],
          collocations: [
            { en: "take a bus", zh: "坐公交车" },
            { en: "take a taxi", zh: "打车" },
            { en: "take a shower", zh: "洗澡" },
            { en: "take a bath", zh: "泡澡" },
            { en: "take a photo", zh: "拍照" },
            { en: "take medicine", zh: "吃药" },
            { en: "take a break", zh: "休息一下" },
            { en: "take notes", zh: "记笔记" },
            { en: "take care", zh: "保重，小心" },
            { en: "take your time", zh: "慢慢来，不着急" }
          ],
          examples: [
            { en: "I take the bus to work every morning.", zh: "我每天早上坐公交车去上班。" },
            { en: "Please take your time.", zh: "请慢慢来。" },
            { en: "Can you take a photo for us?", zh: "你可以帮我们拍张照吗？" },
            { en: "She takes medicine after dinner.", zh: "她晚饭后吃药。" },
            { en: "It takes twenty minutes to get there.", zh: "到那里要二十分钟。" },
            { en: "Take this bag with you.", zh: "把这个包带上。" },
            { en: "Let's take a break after lunch.", zh: "我们午饭后休息一下吧。" },
            { en: "He takes notes in class.", zh: "他上课时记笔记。" },
            { en: "I need to take a shower now.", zh: "我现在得去洗澡。" },
            { en: "Take care on the road.", zh: "路上小心。" }
          ]
        },
        {
          id: "get",
          word: "get",
          ipa: "/ɡet/",
          meanings: ["得到", "到达", "变得", "拿到"],
          collocations: [
            { en: "get home", zh: "到家" },
            { en: "get dressed", zh: "穿好衣服" },
            { en: "get ready", zh: "准备好" },
            { en: "get a job", zh: "找到工作" },
            { en: "get a ticket", zh: "拿到票" },
            { en: "get better", zh: "好起来" },
            { en: "get married", zh: "结婚" },
            { en: "get on the bus", zh: "上公交车" },
            { en: "get off work", zh: "下班" },
            { en: "get in touch", zh: "取得联系" }
          ],
          examples: [
            { en: "What time do you get home?", zh: "你几点到家？" },
            { en: "I need to get ready now.", zh: "我现在得准备了。" },
            { en: "She gets dressed quickly.", zh: "她穿衣服很快。" },
            { en: "Did you get my message?", zh: "你收到我的消息了吗？" },
            { en: "I want to get a job in this city.", zh: "我想在这个城市找一份工作。" },
            { en: "He gets off work at six.", zh: "他六点下班。" },
            { en: "Let's get on the bus.", zh: "我们上公交车吧。" },
            { en: "I hope you get better soon.", zh: "希望你很快好起来。" },
            { en: "Can I get a glass of water?", zh: "我可以拿一杯水吗？" },
            { en: "We can get in touch later.", zh: "我们之后可以再联系。" }
          ]
        },
        {
          id: "make",
          word: "make",
          ipa: "/meɪk/",
          meanings: ["做，制作", "使，让", "安排，达成"],
          collocations: [
            { en: "make breakfast", zh: "做早餐" },
            { en: "make dinner", zh: "做晚饭" },
            { en: "make coffee", zh: "冲咖啡" },
            { en: "make a call", zh: "打电话" },
            { en: "make a plan", zh: "做计划" },
            { en: "make a mistake", zh: "犯错" },
            { en: "make money", zh: "赚钱" },
            { en: "make friends", zh: "交朋友" },
            { en: "make sure", zh: "确认，确保" },
            { en: "make time", zh: "抽出时间" }
          ],
          examples: [
            { en: "I make breakfast at home.", zh: "我在家做早餐。" },
            { en: "Can you make coffee for me?", zh: "你可以帮我冲杯咖啡吗？" },
            { en: "Let's make a plan for the trip.", zh: "我们为这次旅行做个计划吧。" },
            { en: "She made a small mistake.", zh: "她犯了一个小错。" },
            { en: "Please make sure the door is closed.", zh: "请确认门关好了。" },
            { en: "He wants to make more money.", zh: "他想赚更多钱。" },
            { en: "It is easy to make friends here.", zh: "在这里交朋友很容易。" },
            { en: "I need to make a call first.", zh: "我得先打个电话。" },
            { en: "Can we make time this weekend?", zh: "这个周末我们能抽出时间吗？" },
            { en: "This song makes me happy.", zh: "这首歌让我开心。" }
          ]
        },
        {
          id: "go",
          word: "go",
          ipa: "/ɡoʊ/",
          meanings: ["去", "走", "进行，进展"],
          collocations: [
            { en: "go home", zh: "回家" },
            { en: "go to work", zh: "去上班" },
            { en: "go shopping", zh: "去购物" },
            { en: "go out", zh: "出门" },
            { en: "go back", zh: "回去" },
            { en: "go upstairs", zh: "上楼" },
            { en: "go downstairs", zh: "下楼" },
            { en: "go for a walk", zh: "去散步" },
            { en: "go on a trip", zh: "去旅行" },
            { en: "go well", zh: "进展顺利" }
          ],
          examples: [
            { en: "I go to work at eight.", zh: "我八点去上班。" },
            { en: "Let's go home now.", zh: "我们现在回家吧。" },
            { en: "Do you want to go shopping?", zh: "你想去购物吗？" },
            { en: "She goes out with her friends on Friday.", zh: "她周五和朋友出门。" },
            { en: "Please go upstairs and wait.", zh: "请上楼等一下。" },
            { en: "We go for a walk after dinner.", zh: "我们晚饭后去散步。" },
            { en: "I need to go back to the office.", zh: "我得回办公室。" },
            { en: "How did your interview go?", zh: "你的面试进行得怎么样？" },
            { en: "The trip went very well.", zh: "这次旅行很顺利。" },
            { en: "Go straight and turn left.", zh: "直走然后左转。" }
          ]
        },
        {
          id: "come",
          word: "come",
          ipa: "/kʌm/",
          meanings: ["来", "过来", "到达"],
          collocations: [
            { en: "come home", zh: "回家，回到家里来" },
            { en: "come in", zh: "进来" },
            { en: "come back", zh: "回来" },
            { en: "come with me", zh: "跟我来" },
            { en: "come early", zh: "早点来" },
            { en: "come late", zh: "晚点来" },
            { en: "come out", zh: "出来" },
            { en: "come down", zh: "下来" },
            { en: "come up", zh: "上来" },
            { en: "come from", zh: "来自" }
          ],
          examples: [
            { en: "Can you come here for a minute?", zh: "你能过来一下吗？" },
            { en: "Please come in and sit down.", zh: "请进来坐下。" },
            { en: "What time do you come home?", zh: "你几点回家？" },
            { en: "She comes from Shanghai.", zh: "她来自上海。" },
            { en: "Come with me to the store.", zh: "跟我一起去商店吧。" },
            { en: "He will come back tomorrow.", zh: "他明天会回来。" },
            { en: "Please come early if you can.", zh: "如果可以请早点来。" },
            { en: "The sun comes out after the rain.", zh: "雨后太阳出来了。" },
            { en: "Can you come down now?", zh: "你现在能下来吗？" },
            { en: "A good idea came up in class.", zh: "课上出现了一个好主意。" }
          ]
        },
        {
          id: "have",
          word: "have",
          ipa: "/hæv/",
          meanings: ["有", "吃，喝", "进行，经历"],
          collocations: [
            { en: "have breakfast", zh: "吃早餐" },
            { en: "have lunch", zh: "吃午饭" },
            { en: "have dinner", zh: "吃晚饭" },
            { en: "have a meeting", zh: "开会" },
            { en: "have a class", zh: "上课" },
            { en: "have a rest", zh: "休息一下" },
            { en: "have fun", zh: "玩得开心" },
            { en: "have time", zh: "有时间" },
            { en: "have a problem", zh: "有问题，遇到麻烦" },
            { en: "have a good day", zh: "过得愉快" }
          ],
          examples: [
            { en: "I usually have breakfast at seven.", zh: "我通常七点吃早餐。" },
            { en: "Do you have time this afternoon?", zh: "你今天下午有时间吗？" },
            { en: "We have a meeting every Monday.", zh: "我们每周一开会。" },
            { en: "Let's have lunch together.", zh: "我们一起吃午饭吧。" },
            { en: "She has a class in the morning.", zh: "她上午有一节课。" },
            { en: "Please have a rest.", zh: "请休息一下。" },
            { en: "Did you have fun at the party?", zh: "你在派对上玩得开心吗？" },
            { en: "I have a small problem.", zh: "我有一个小问题。" },
            { en: "Have a good day at work.", zh: "祝你工作顺利。" },
            { en: "We had dinner at home.", zh: "我们在家吃了晚饭。" }
          ]
        },
        {
          id: "put",
          word: "put",
          ipa: "/pʊt/",
          meanings: ["放", "摆", "安置"],
          collocations: [
            { en: "put it here", zh: "把它放这里" },
            { en: "put on shoes", zh: "穿上鞋" },
            { en: "put on a coat", zh: "穿上外套" },
            { en: "put away", zh: "收起来" },
            { en: "put down", zh: "放下" },
            { en: "put up", zh: "挂起，贴起" },
            { en: "put in", zh: "放进去" },
            { en: "put out", zh: "熄灭" },
            { en: "put back", zh: "放回去" },
            { en: "put the phone on charge", zh: "给手机充电" }
          ],
          examples: [
            { en: "Please put your bag here.", zh: "请把你的包放这里。" },
            { en: "He puts on his shoes at the door.", zh: "他在门口穿鞋。" },
            { en: "Can you put the milk in the fridge?", zh: "你能把牛奶放进冰箱吗？" },
            { en: "I always put my keys in this box.", zh: "我总是把钥匙放在这个盒子里。" },
            { en: "Put the book back after you read it.", zh: "看完后把书放回去。" },
            { en: "She put away the clean clothes.", zh: "她把干净衣服收起来了。" },
            { en: "Please put down your name here.", zh: "请在这里写下你的名字。" },
            { en: "Can you put up this picture?", zh: "你能把这张画挂起来吗？" },
            { en: "Put out the candle before bed.", zh: "睡前把蜡烛熄灭。" },
            { en: "I need to put my phone on charge.", zh: "我得给手机充电。" }
          ]
        },
        {
          id: "keep",
          word: "keep",
          ipa: "/kiːp/",
          meanings: ["保留", "保持", "继续"],
          collocations: [
            { en: "keep going", zh: "继续下去" },
            { en: "keep calm", zh: "保持冷静" },
            { en: "keep in touch", zh: "保持联系" },
            { en: "keep a secret", zh: "保守秘密" },
            { en: "keep the change", zh: "零钱不用找了" },
            { en: "keep the door open", zh: "让门开着" },
            { en: "keep the room clean", zh: "保持房间整洁" },
            { en: "keep safe", zh: "保持安全" },
            { en: "keep warm", zh: "保暖" },
            { en: "keep an eye on", zh: "照看，留意" }
          ],
          examples: [
            { en: "Please keep the door open.", zh: "请让门开着。" },
            { en: "We should keep in touch.", zh: "我们应该保持联系。" },
            { en: "Keep going. You are doing well.", zh: "继续，你做得很好。" },
            { en: "Can you keep a secret?", zh: "你能保守秘密吗？" },
            { en: "Keep calm and take a deep breath.", zh: "保持冷静，深呼吸。" },
            { en: "Please keep the room clean.", zh: "请保持房间整洁。" },
            { en: "Keep the change.", zh: "零钱不用找了。" },
            { en: "I drink tea to keep warm.", zh: "我喝茶来保暖。" },
            { en: "Can you keep an eye on my bag?", zh: "你能帮我看一下包吗？" },
            { en: "We need to keep safe on the road.", zh: "我们在路上要注意安全。" }
          ]
        },
        {
          id: "bring",
          word: "bring",
          ipa: "/brɪŋ/",
          meanings: ["带来", "拿来", "带某人来"],
          collocations: [
            { en: "bring a friend", zh: "带一个朋友来" },
            { en: "bring food", zh: "带食物来" },
            { en: "bring water", zh: "带水来" },
            { en: "bring your ID", zh: "带上你的证件" },
            { en: "bring a bag", zh: "带一个包" },
            { en: "bring it back", zh: "把它带回来" },
            { en: "bring the kids", zh: "把孩子们带来" },
            { en: "bring good luck", zh: "带来好运" },
            { en: "bring some cash", zh: "带一些现金" },
            { en: "bring to class", zh: "带到课堂上" }
          ],
          examples: [
            { en: "Please bring your passport.", zh: "请带上你的护照。" },
            { en: "I will bring some food for lunch.", zh: "我会带一些午饭来。" },
            { en: "Can you bring a bottle of water?", zh: "你能带一瓶水吗？" },
            { en: "She brought her friend to the party.", zh: "她带朋友来参加派对了。" },
            { en: "Don't forget to bring your ID.", zh: "别忘了带证件。" },
            { en: "Can you bring it back tomorrow?", zh: "你明天能把它带回来吗？" },
            { en: "He always brings good energy.", zh: "他总是带来很好的活力。" },
            { en: "Please bring the kids at five.", zh: "请五点把孩子们带来。" },
            { en: "I need to bring my laptop to class.", zh: "我得把电脑带到课堂上。" },
            { en: "Bring some cash just in case.", zh: "以防万一带一些现金。" }
          ]
        },
        {
          id: "leave",
          word: "leave",
          ipa: "/liːv/",
          meanings: ["离开", "留下", "把……落下"],
          collocations: [
            { en: "leave home", zh: "离开家" },
            { en: "leave work", zh: "下班离开工作地点" },
            { en: "leave early", zh: "提前离开" },
            { en: "leave late", zh: "晚点离开" },
            { en: "leave a message", zh: "留言" },
            { en: "leave the door open", zh: "让门开着" },
            { en: "leave it there", zh: "把它留在那里" },
            { en: "leave for the airport", zh: "动身去机场" },
            { en: "leave something behind", zh: "把东西落下" },
            { en: "leave a tip", zh: "留小费" }
          ],
          examples: [
            { en: "What time do you leave home?", zh: "你几点出门？" },
            { en: "I have to leave work at six.", zh: "我六点得下班离开。" },
            { en: "She left a message for you.", zh: "她给你留了言。" },
            { en: "Please leave the door open.", zh: "请让门开着。" },
            { en: "We should leave early to avoid traffic.", zh: "我们应该早点出发避开堵车。" },
            { en: "I left my phone at home.", zh: "我把手机落在家里了。" },
            { en: "He will leave for the airport soon.", zh: "他很快就要动身去机场。" },
            { en: "Don't leave your bag behind.", zh: "别把包落下。" },
            { en: "You can leave it there.", zh: "你可以把它放在那里。" },
            { en: "They left a tip after dinner.", zh: "他们晚饭后留了小费。" }
          ]
        }
      ]
    },
    {
      id: "day-2",
      dayNumber: 2,
      title: "Day 2",
      summary: "继续补齐生活交流高频动作词，重点覆盖寻找、提问、联系、尝试、需求与娱乐表达。",
      words: [
        {
          id: "find",
          word: "find",
          ipa: "/faɪnd/",
          meanings: ["找到", "发现", "觉得，认为"],
          collocations: [
            { en: "find a job", zh: "找到工作" },
            { en: "find a place", zh: "找到地方" },
            { en: "find a seat", zh: "找到座位" },
            { en: "find the answer", zh: "找到答案" },
            { en: "find out", zh: "查明，弄清楚" },
            { en: "find time", zh: "抽出时间" },
            { en: "find your way", zh: "找到路" },
            { en: "find a hotel", zh: "找到酒店" },
            { en: "find it easy", zh: "觉得这很容易" },
            { en: "find a solution", zh: "找到办法" }
          ],
          examples: [
            { en: "I need to find a hotel near the station.", zh: "我得找一个车站附近的酒店。" },
            { en: "Can you help me find my phone?", zh: "你能帮我找一下手机吗？" },
            { en: "She found a seat by the window.", zh: "她找到了一个靠窗的座位。" },
            { en: "We need to find out the train time.", zh: "我们得查清楚火车时间。" },
            { en: "He found a job last month.", zh: "他上个月找到工作了。" },
            { en: "I can't find my keys.", zh: "我找不到我的钥匙。" },
            { en: "You will find your way soon.", zh: "你很快就会找到路的。" },
            { en: "I find this app very useful.", zh: "我觉得这个应用很有用。" },
            { en: "Let's find time to talk.", zh: "我们找时间聊聊吧。" },
            { en: "We found a simple solution.", zh: "我们找到了一个简单的办法。" }
          ]
        },
        {
          id: "look",
          word: "look",
          ipa: "/lʊk/",
          meanings: ["看", "看起来", "寻找"],
          collocations: [
            { en: "look at", zh: "看" },
            { en: "look for", zh: "寻找" },
            { en: "look after", zh: "照顾" },
            { en: "look like", zh: "看起来像" },
            { en: "look good", zh: "看起来不错" },
            { en: "look tired", zh: "看起来累" },
            { en: "look around", zh: "四处看看" },
            { en: "look back", zh: "回头看" },
            { en: "look up", zh: "查找；向上看" },
            { en: "look forward to", zh: "期待" }
          ],
          examples: [
            { en: "Please look at the screen.", zh: "请看屏幕。" },
            { en: "I am looking for my wallet.", zh: "我在找我的钱包。" },
            { en: "You look very happy today.", zh: "你今天看起来很开心。" },
            { en: "Can you look after my dog?", zh: "你能帮我照看一下狗吗？" },
            { en: "This place looks nice.", zh: "这个地方看起来不错。" },
            { en: "Let's look around the neighborhood.", zh: "我们四处看看这个社区吧。" },
            { en: "He looked back and smiled.", zh: "他回头笑了。" },
            { en: "I need to look up this word.", zh: "我得查一下这个词。" },
            { en: "She looks tired after work.", zh: "她下班后看起来很累。" },
            { en: "I look forward to the trip.", zh: "我期待这次旅行。" }
          ]
        },
        {
          id: "give",
          word: "give",
          ipa: "/ɡɪv/",
          meanings: ["给", "递给", "提供"],
          collocations: [
            { en: "give me a call", zh: "给我打电话" },
            { en: "give advice", zh: "给建议" },
            { en: "give a gift", zh: "送礼物" },
            { en: "give a ride", zh: "让某人搭车" },
            { en: "give a hand", zh: "帮忙" },
            { en: "give a chance", zh: "给机会" },
            { en: "give information", zh: "提供信息" },
            { en: "give support", zh: "给予支持" },
            { en: "give back", zh: "归还" },
            { en: "give up", zh: "放弃" }
          ],
          examples: [
            { en: "Can you give me a hand?", zh: "你能帮我一下吗？" },
            { en: "Please give this book to Anna.", zh: "请把这本书给安娜。" },
            { en: "He gave me a ride home.", zh: "他开车送我回家。" },
            { en: "Let me give you some advice.", zh: "让我给你一点建议。" },
            { en: "She gave him a small gift.", zh: "她送了他一个小礼物。" },
            { en: "Can you give me more information?", zh: "你能给我更多信息吗？" },
            { en: "Please give the money back.", zh: "请把钱还回去。" },
            { en: "Don't give up too soon.", zh: "别太早放弃。" },
            { en: "Our friends gave us a lot of support.", zh: "我们的朋友给了我们很多支持。" },
            { en: "This job can give you a good chance.", zh: "这份工作能给你一个好机会。" }
          ]
        },
        {
          id: "tell",
          word: "tell",
          ipa: "/tel/",
          meanings: ["告诉", "讲述", "分辨"],
          collocations: [
            { en: "tell the truth", zh: "说实话" },
            { en: "tell a story", zh: "讲故事" },
            { en: "tell me more", zh: "再多告诉我一点" },
            { en: "tell the time", zh: "看时间" },
            { en: "tell a joke", zh: "讲笑话" },
            { en: "tell the difference", zh: "分辨差别" },
            { en: "tell someone about", zh: "告诉某人关于……" },
            { en: "tell me the way", zh: "告诉我路线" },
            { en: "tell the kids", zh: "告诉孩子们" },
            { en: "tell it clearly", zh: "把它讲清楚" }
          ],
          examples: [
            { en: "Can you tell me the way to the bank?", zh: "你能告诉我去银行的路吗？" },
            { en: "Please tell the truth.", zh: "请说实话。" },
            { en: "She told us a funny story.", zh: "她给我们讲了一个有趣的故事。" },
            { en: "Tell me more about your trip.", zh: "再多告诉我一点你的旅行吧。" },
            { en: "I can't tell the difference.", zh: "我分不清差别。" },
            { en: "He told a joke at dinner.", zh: "他在晚饭时讲了个笑话。" },
            { en: "Can you tell the time?", zh: "你会看时间吗？" },
            { en: "Please tell the kids to be quiet.", zh: "请告诉孩子们安静一点。" },
            { en: "She told it very clearly.", zh: "她讲得很清楚。" },
            { en: "I need to tell my family the news.", zh: "我得把这个消息告诉家人。" }
          ]
        },
        {
          id: "ask",
          word: "ask",
          ipa: "/æsk/",
          meanings: ["问", "请求", "邀请"],
          collocations: [
            { en: "ask a question", zh: "问问题" },
            { en: "ask for help", zh: "寻求帮助" },
            { en: "ask for directions", zh: "问路" },
            { en: "ask for water", zh: "要水" },
            { en: "ask someone out", zh: "约某人出去" },
            { en: "ask again", zh: "再问一次" },
            { en: "ask around", zh: "到处打听" },
            { en: "ask politely", zh: "礼貌地询问" },
            { en: "ask for the bill", zh: "要账单" },
            { en: "ask for a day off", zh: "请一天假" }
          ],
          examples: [
            { en: "Can I ask a question?", zh: "我可以问一个问题吗？" },
            { en: "You can ask for help any time.", zh: "你随时都可以求助。" },
            { en: "We asked for directions at the station.", zh: "我们在车站问了路。" },
            { en: "Please ask politely.", zh: "请礼貌地问。" },
            { en: "I need to ask for the bill.", zh: "我得要账单了。" },
            { en: "She asked for a glass of water.", zh: "她要了一杯水。" },
            { en: "He asked for a day off next week.", zh: "他请了下周一天假。" },
            { en: "Let's ask around first.", zh: "我们先四处打听一下吧。" },
            { en: "I will ask again tomorrow.", zh: "我明天再问一次。" },
            { en: "He asked her out for coffee.", zh: "他约她出去喝咖啡。" }
          ]
        },
        {
          id: "call",
          word: "call",
          ipa: "/kɔːl/",
          meanings: ["打电话", "叫，称呼", "联系"],
          collocations: [
            { en: "call me", zh: "给我打电话" },
            { en: "call back", zh: "回电话" },
            { en: "call a taxi", zh: "叫出租车" },
            { en: "call the police", zh: "报警" },
            { en: "call for help", zh: "呼救" },
            { en: "call in sick", zh: "打电话请病假" },
            { en: "call your name", zh: "叫你的名字" },
            { en: "call it a day", zh: "今天就到这里吧" },
            { en: "call home", zh: "往家里打电话" },
            { en: "call first", zh: "先打电话" }
          ],
          examples: [
            { en: "Please call me when you arrive.", zh: "你到了以后请给我打电话。" },
            { en: "I need to call a taxi.", zh: "我得叫一辆出租车。" },
            { en: "Can you call back later?", zh: "你可以晚点回电话吗？" },
            { en: "She called home after work.", zh: "她下班后给家里打了电话。" },
            { en: "Call the police if you need help.", zh: "如果需要帮助就报警。" },
            { en: "He called in sick this morning.", zh: "他今天早上打电话请病假了。" },
            { en: "The teacher called my name.", zh: "老师叫了我的名字。" },
            { en: "Let's call it a day.", zh: "我们今天就到这里吧。" },
            { en: "Please call first before you come.", zh: "你来之前请先打电话。" },
            { en: "The baby is calling for her mom.", zh: "那个宝宝在叫妈妈。" }
          ]
        },
        {
          id: "try",
          word: "try",
          ipa: "/traɪ/",
          meanings: ["尝试", "试穿，试用", "努力"],
          collocations: [
            { en: "try again", zh: "再试一次" },
            { en: "try hard", zh: "努力尝试" },
            { en: "try it on", zh: "试穿" },
            { en: "try this", zh: "试试这个" },
            { en: "try to sleep", zh: "努力睡着" },
            { en: "try your best", zh: "尽你最大努力" },
            { en: "try a new place", zh: "试试新的地方" },
            { en: "try a different way", zh: "试试不同的方法" },
            { en: "try for a job", zh: "尝试申请工作" },
            { en: "try to understand", zh: "尽量理解" }
          ],
          examples: [
            { en: "Please try this cake.", zh: "请尝尝这个蛋糕。" },
            { en: "I will try again tomorrow.", zh: "我明天再试一次。" },
            { en: "Can I try it on?", zh: "我可以试穿一下吗？" },
            { en: "We should try a different way.", zh: "我们应该试试不同的方法。" },
            { en: "He is trying to find a job.", zh: "他正在努力找工作。" },
            { en: "Try your best and stay calm.", zh: "尽你最大努力并保持冷静。" },
            { en: "Let's try a new restaurant.", zh: "我们试试一家新餐厅吧。" },
            { en: "I try to sleep early.", zh: "我尽量早点睡。" },
            { en: "She tried to understand the rule.", zh: "她努力理解这条规则。" },
            { en: "Please try hard in class.", zh: "请在课堂上认真努力。" }
          ]
        },
        {
          id: "need",
          word: "need",
          ipa: "/niːd/",
          meanings: ["需要", "必须"],
          collocations: [
            { en: "need help", zh: "需要帮助" },
            { en: "need time", zh: "需要时间" },
            { en: "need money", zh: "需要钱" },
            { en: "need a break", zh: "需要休息一下" },
            { en: "need to go", zh: "得走了" },
            { en: "need to know", zh: "需要知道" },
            { en: "need some sleep", zh: "需要睡一会儿" },
            { en: "need a doctor", zh: "需要医生" },
            { en: "need more practice", zh: "需要更多练习" },
            { en: "need to buy", zh: "需要买" }
          ],
          examples: [
            { en: "I need more time.", zh: "我需要更多时间。" },
            { en: "Do you need help with your bags?", zh: "你搬包需要帮忙吗？" },
            { en: "We need to go now.", zh: "我们现在得走了。" },
            { en: "She needs some sleep.", zh: "她需要睡一会儿。" },
            { en: "I need to know the address.", zh: "我需要知道地址。" },
            { en: "They need a doctor right away.", zh: "他们马上需要医生。" },
            { en: "You need more practice.", zh: "你需要更多练习。" },
            { en: "I need to buy some food.", zh: "我需要买一些吃的。" },
            { en: "He needs a break after work.", zh: "他下班后需要休息一下。" },
            { en: "We need money for the trip.", zh: "这次旅行我们需要钱。" }
          ]
        },
        {
          id: "work",
          word: "work",
          ipa: "/wɜːrk/",
          meanings: ["工作", "运转", "起作用"],
          collocations: [
            { en: "work from home", zh: "在家办公" },
            { en: "work late", zh: "工作到很晚" },
            { en: "work hard", zh: "努力工作" },
            { en: "work well", zh: "运转良好；效果好" },
            { en: "work on", zh: "从事，处理" },
            { en: "work with", zh: "和……一起工作" },
            { en: "work out", zh: "解决；锻炼" },
            { en: "work part-time", zh: "做兼职" },
            { en: "work full-time", zh: "做全职" },
            { en: "work for", zh: "为……工作" }
          ],
          examples: [
            { en: "I work from home on Friday.", zh: "我周五在家办公。" },
            { en: "She works very hard.", zh: "她工作很努力。" },
            { en: "This phone does not work.", zh: "这部手机坏了，不工作。" },
            { en: "We are working on a new idea.", zh: "我们正在做一个新想法。" },
            { en: "He works with young kids.", zh: "他和小孩子一起工作。" },
            { en: "I work for a small company.", zh: "我在一家小公司上班。" },
            { en: "Let's work it out together.", zh: "我们一起把它解决掉吧。" },
            { en: "My plan worked well.", zh: "我的计划效果很好。" },
            { en: "She works part-time at a cafe.", zh: "她在咖啡馆做兼职。" },
            { en: "He had to work late yesterday.", zh: "他昨天不得不工作到很晚。" }
          ]
        },
        {
          id: "play",
          word: "play",
          ipa: "/pleɪ/",
          meanings: ["玩", "踢（球）/打（某种运动）", "播放，演奏"],
          collocations: [
            { en: "play games", zh: "玩游戏" },
            { en: "play soccer", zh: "踢足球" },
            { en: "play basketball", zh: "打篮球" },
            { en: "play music", zh: "播放音乐" },
            { en: "play the guitar", zh: "弹吉他" },
            { en: "play outside", zh: "在外面玩" },
            { en: "play with friends", zh: "和朋友一起玩" },
            { en: "play a role", zh: "起作用，扮演角色" },
            { en: "play a song", zh: "播放一首歌" },
            { en: "play after school", zh: "放学后玩" }
          ],
          examples: [
            { en: "The kids play outside every evening.", zh: "孩子们每天傍晚都在外面玩。" },
            { en: "Do you play basketball?", zh: "你打篮球吗？" },
            { en: "Please play that song again.", zh: "请再放一遍那首歌。" },
            { en: "He plays the guitar very well.", zh: "他吉他弹得很好。" },
            { en: "We sometimes play games at home.", zh: "我们有时在家玩游戏。" },
            { en: "She likes to play with her friends.", zh: "她喜欢和朋友一起玩。" },
            { en: "They play soccer after school.", zh: "他们放学后踢足球。" },
            { en: "Music plays an important role in my life.", zh: "音乐在我的生活中很重要。" },
            { en: "Can you play some soft music?", zh: "你能放点轻音乐吗？" },
            { en: "Let's go to the park and play.", zh: "我们去公园玩吧。" }
          ]
        }
      ]
    }
  ]
};
