window.COURSE = {
  "title": [
    "县城隐藏属性测试",
    "County character quiz"
  ],
  "kicker": [
    "县城浮世绘 · 翻卡局",
    "County portraits · Quiz"
  ],
  "lead": [
    "饭局还有半小时，群里才想起订桌。你会找熟人、算预算，还是直接过去？选一个做法，翻张人物卡。",
    "Dinner is in half an hour and nobody has booked. Call a regular spot, check the budget or walk in? Pick a move to draw a character."
  ],
  "heading": [
    "把这道题带回去",
    "Reuse a question"
  ],
  "search": [
    "试着查“平票”“邀请”或“海报”。每一项都能找到原始文件、可运行的命令和预期结果。",
    "Look up a tie, an invitation or a poster. Each task includes a source, a local command and a result to check."
  ],
  "placeholder": [
    "平票、海报、0055…",
    "tie, poster, 0055…"
  ],
  "sourceTitle": [
    "题目和画像从哪来",
    "Where the cards come from"
  ],
  "source": [
    "32 道原创生活题，8 组共 427 位图鉴人物。新版肖像取自图鉴快照 6c4154d，旧版 8 张卡沿用 0823c12。",
    "32 original scenarios and 427 characters in eight groups. New portraits use gallery snapshot 6c4154d. Eight earlier cards use 0823c12."
  ],
  "rights": [
    "肖像原图 · 县城浮世绘人物图鉴 / yuxuan6426 · CC BY-NC-ND 4.0。测评代码与原创题目采用 AGPL-3.0-only。",
    "Portraits by 县城浮世绘人物图鉴 / yuxuan6426, CC BY-NC-ND 4.0. Quiz code and original questions under AGPL-3.0-only."
  ],
  "limits": [
    "这是一款聚会游戏。同组里随机翻卡，朋友只能从链接看到公开的卡号。请勿用它推断真实身份或做心理评估。",
    "A party game. The draw within a group is random. Links use public card IDs. Do not use this for identification or psychological assessment."
  ],
  "guard": [
    "用公开样题和四位编号，保留作答顺序。不要收集真实答卷、代发邀请或把示例卡当作确定结果。",
    "Use public examples and four-digit IDs. Preserve question order. Do not collect real responses, send invitations or treat an example as a guaranteed draw."
  ],
  "name": "县城翻卡局",
  "repo": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz",
  "drill": false,
  "first": "dinner",
  "runtime": "Node.js 22+",
  "docs": [
    "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/README.md",
    "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/DEPLOY.md",
  "assets": [
    [
      "agent.json",
      "../agent.json"
    ],
    [
      "llms.txt",
      "../llms.txt"
    ],
    [
      "llms-full.txt",
      "../llms-full.txt"
    ]
  ]
};
// Quiz replay
window.PRODUCT_DATA = {"dinner": {"id": "q01", "scene": "临时饭局", "title": "约好六点半吃饭，群里到六点才开始问去哪。你先做什么？", "choices": [{"letter": "A", "label": "问熟悉的店主今晚哪桌能坐下。", "style": "connect", "candidates": 49}, {"letter": "B", "label": "数人数，把距离和预算列清楚。", "style": "plan", "candidates": 95}, {"letter": "C", "label": "先发个定位和一句玩笑，让潜水的人冒头。", "style": "warm", "candidates": 78}, {"letter": "D", "label": "挑家眼熟的走过去，真满了再换。", "style": "try", "candidates": 43}]}, "reunion": {"id": "q03", "scene": "同学群里", "title": "老同学突然提议周末碰面，群里一下热闹起来。你做什么？", "choices": [{"letter": "A", "label": "翻张合照出来，先把人都逗出来。", "style": "warm", "candidates": 78}, {"letter": "B", "label": "发两个时间选项，让大家点一下。", "style": "plan", "candidates": 95}, {"letter": "C", "label": "私聊几位平时很少看群的同学。", "style": "connect", "candidates": 49}, {"letter": "D", "label": "先问清大概几点结束，再决定能不能去。", "style": "boundary", "candidates": 66}]}, "first": {"answered": 1, "counts": {"connect": 1}, "style": "connect", "tied": false, "candidates": 49}, "next": {"answered": 2, "counts": {"connect": 1, "plan": 1}, "style": "plan", "tied": true, "candidates": 95}, "swapped": {"answered": 2, "counts": {"plan": 1, "connect": 1}, "style": "connect", "tied": true, "candidates": 49}, "links": {"host": "r/v2/0055/", "guest": "r/v2/0190/", "invitation": "?with=0055#quiz", "result": "duo/v2/?a=0055&b=0190", "archive": "duo/v1/0055-0190/"}, "lights": {"id": "q02", "scene": "夜市点灯", "title": "大家的夜摊支好了，灯串有两盏不亮。你会？", "choices": [{"letter": "A", "label": "沿着插头和接线一段段查。", "style": "fix", "candidates": 29}, {"letter": "B", "label": "看看哪一段和别人的接法不一样。", "style": "observe", "candidates": 48}, {"letter": "C", "label": "让一个人看摊，另一个人借灯，我来换位置。", "style": "coordinate", "candidates": 19}, {"letter": "D", "label": "先把有问题的灯串收好，只用确定安全的。", "style": "boundary", "candidates": 66}]}, "names": {"host": "r/v2/0005/", "guest": "r/v2/2978/", "invitation": "?with=0005#quiz", "result": "duo/v2/?a=0005&b=2978", "archive": null}, "roles": {"connect": {"id": "0055", "name": "县城人脉哥", "group": "牵线搭桥", "count": 49}, "plan": {"id": "0190", "name": "县城公文包", "group": "理清流程", "count": 95}, "warm": {"id": "1105", "name": "县城气氛哥", "group": "暖场接话", "count": 78}, "try": {"id": "0223", "name": "县城露营客", "group": "先试再说", "count": 43}, "fix": {"id": "0206", "name": "县城烤冷面摊主", "group": "动手解决", "count": 29}, "observe": {"id": "1144", "name": "县城知情熟人", "group": "观察线索", "count": 48}, "coordinate": {"id": "1156", "name": "县城红事白事主理人", "group": "现场协调", "count": 19}, "boundary": {"id": "1053", "name": "县城扫地僧", "group": "守住分寸", "count": 66}}};
