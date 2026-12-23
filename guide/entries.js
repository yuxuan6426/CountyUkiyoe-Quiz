window.ENTRIES = [
  {
    "id": "dinner",
    "title": "饭局没订桌，四个选项分别通向哪组人？",
    "en": "Which group does each dinner choice lead to?",
    "path": "src/questions.json",
    "anchor": "\"id\":\"q01\"",
    "tags": [
      "临时饭局",
      "吃饭",
      "选择",
      "题库",
      "dinner",
      "options",
      "q01"
    ],
    "evidence": [
      "按题库顺序列出四种做法、分组和可抽人数。",
      "List the four actions, groups and number of possible cards in order."
    ],
    "request": [
      "读取 q01，保留题目原意。对照分组说明 A 到 D 各自有多少人可以翻到，举一个 A 组选人例子。",
      "Read q01. Keep the meaning of each action. Count the cards for A through D and name one possible A card."
    ],
    "expected": [
      "A 牵线搭桥 49，B 理清流程 95，C 暖场接话 78，D 先试再说 43。0055 是 A 的一个例子。",
      "A connects 49, B plans 95, C warms up 78 and D tries 43. Card 0055 is one possible A draw."
    ],
    "command": "node tools/round.mjs options q01",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2",
    "lookup": "node tools/reuse.mjs show dinner"
  },
  {
    "id": "lights",
    "title": "夜市灯串没亮，谁来协调分工？",
    "en": "Who coordinates the night market team?",
    "path": "src/questions.json",
    "anchor": "\"id\":\"q02\"",
    "tags": [
      "夜市",
      "点灯",
      "分工",
      "协调",
      "现场",
      "lights",
      "coordinate",
      "q02"
    ],
    "evidence": [
      "看清四种分工对应的分组，保留四个选项顺序。",
      "Match each action to a group in the original order."
    ],
    "request": [
      "读取 q02，列出四组选项与各自的候选人数，解释为什么 C 代表现场协调。只谈游戏计分。",
      "Read q02, list each group and its size, and explain why C means coordination. Focus on the game rules."
    ],
    "expected": [
      "A 动手解决 29，B 观察线索 48，C 现场协调 19，D 守住分寸 66。C 分配看摊、借灯和调整位置三件事。",
      "A fixes 29, B observes 48, C coordinates 19 and D sets boundaries 66. C splits the work of minding the stall, borrowing a lamp and rearranging it."
    ],
    "command": "node tools/round.mjs options q02",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L3",
    "lookup": "node tools/reuse.mjs show lights"
  },
  {
    "id": "tie",
    "title": "两票打平，谁来决定？",
    "en": "What breaks a tie?",
    "path": "src/assets/quiz-core.mjs",
    "anchor": "export function scoreRound",
    "tags": [
      "平票",
      "顺序",
      "最后一票",
      "重放",
      "计分",
      "分数",
      "tie",
      "score",
      "plan",
      "connect"
    ],
    "evidence": [
      "饭局选 A，同学群选 B。交换这两道题的位置，观察最后一票。",
      "Choose A at dinner and B in the reunion chat. Reverse the order and compare."
    ],
    "request": [
      "运行演示，比对 next 和 swapped 的票数、获胜组和候选人数。解释为什么跳过题不影响计票。",
      "Run the demo. Compare counts, winning groups and candidate counts for next and swapped. Explain why skipped questions add no votes."
    ],
    "expected": [
      "两组各一票。最后投给理清流程就从 95 人中抽，反过来从牵线搭桥组的 49 人中抽。",
      "Each group gets one vote. Planning last leaves 95 possible draws. Connecting last leaves 49."
    ],
    "command": "node tools/round.mjs demo",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-core.mjs#L12",
    "lookup": "node tools/reuse.mjs show tie"
  },
  {
    "id": "skip",
    "title": "只答一道就能翻卡吗？",
    "en": "Can I stop after one answer?",
    "path": "src/assets/quiz-entry.mjs",
    "anchor": "function updateControls()",
    "tags": [
      "跳过",
      "清除",
      "撤销",
      "答题",
      "early",
      "skip",
      "undo"
    ],
    "evidence": [
      "用短横线标记没答的题，查看最终有效票数。",
      "Represent a skipped choice with a dash and count valid votes."
    ],
    "request": [
      "把 q02 留空，q01 选 A。再把 q01 清空，对照按钮何时能用。",
      "Leave q02 blank and answer A for q01. Clear q01 too and explain when a draw is possible."
    ],
    "expected": [
      "第一轮一票，牵线搭桥。全部清空后没有分组，不能翻卡。",
      "One vote selects the connector group. All blank gives no group and disables the draw."
    ],
    "command": "node tools/round.mjs score q02:- q01:A",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-entry.mjs#L51",
    "lookup": "node tools/reuse.mjs show skip"
  },
  {
    "id": "invite",
    "title": "发邀请和发结果有什么区别？",
    "en": "What does an invitation reveal?",
    "path": "tools/round.mjs",
    "anchor": "function pair(a, b)",
    "tags": [
      "邀请",
      "双人卡",
      "链接",
      "0055",
      "0190",
      "pair",
      "invite",
      "qr"
    ],
    "evidence": [
      "分别打开邀请、双人结果与旧版归档。",
      "Distinguish an invite, a completed pair and a historical pair."
    ],
    "request": [
      "比较 0055 邀请 0190 时的邀请和结果路径。指出 URL 中能看见哪些编号，哪些信息没有进入链接。",
      "Compare the paths for host 0055 and guest 0190. List the visible IDs and what stays out of each link."
    ],
    "expected": [
      "?with=0055#quiz 只有发起人。duo/v2/?a=0055&b=0190 显示双方，均不携带答案。",
      "?with=0055#quiz has only the host. duo/v2/?a=0055&b=0190 shows both. Neither includes answers."
    ],
    "command": "node tools/round.mjs pair 0055 0190",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/tools/round.mjs#L46",
    "lookup": "node tools/reuse.mjs show invite"
  },
  {
    "id": "names",
    "title": "两张陆国富怎么区分？",
    "en": "How do you tell the two Lu Guofu cards apart?",
    "path": "src/assets/pair-invite.mjs",
    "anchor": "function makeCard(id, index)",
    "tags": [
      "同名",
      "发起方",
      "应邀方",
      "陆国富",
      "0005",
      "2978",
      "namesake",
      "host"
    ],
    "evidence": [
      "用双方的四位编号定位各自的图鉴页。",
      "Use both four-digit IDs to find the corresponding gallery profiles."
    ],
    "request": [
      "构造 0005 和 2978 的双人链接，说明顺序和编号的用途。检查有没有旧版组合。",
      "Build a pair link for 0005 and 2978. Explain the order and how the IDs distinguish namesakes. Check for an old pair."
    ],
    "expected": [
      "0005 发起，2978 应邀，v1 没有这组。两张画像都叫县城陆国富。",
      "Host 0005 and guest 2978 share the name 县城陆国富. No v1 entry exists."
    ],
    "command": "node tools/round.mjs pair 0005 2978",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/pair-invite.mjs#L21",
    "lookup": "node tools/reuse.mjs show names"
  },
  {
    "id": "poster",
    "title": "邀请海报的二维码通向哪里？",
    "en": "Where does an invitation QR code lead?",
    "path": "src/assets/share-invite.mjs",
    "anchor": "openPoster({ ...data, title:",
    "tags": [
      "海报",
      "扫码",
      "二维码",
      "分享",
      "poster",
      "qr",
      "invite"
    ],
    "evidence": [
      "区分结果卡的地址和新邀请地址，检查二维码是否重新生成。",
      "Trace the result and invitation URLs and check when the QR code is rebuilt."
    ],
    "request": [
      "对照邀请海报与单人结果海报的 URL 和二维码来源。只用公开编号，不调用分享接口。",
      "Compare the URL and QR source of an invite poster and a result poster. Use public IDs, without sending anything."
    ],
    "expected": [
      "邀请海报根据 data.invite 重新生成码。单人结果海报保留原卡地址，扫码无需重答。",
      "Invitation QR codes are rebuilt from data.invite. A result poster points to its original card without another round."
    ],
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/share-invite.mjs#L270",
    "lookup": "node tools/reuse.mjs show poster",
    "command": "node tools/reuse.mjs show poster"
  },
  {
    "id": "portraits",
    "title": "怎样核对 427 张原图？",
    "en": "How can I check all 427 portraits?",
    "path": "catalog.py",
    "anchor": "def checked_portrait(",
    "tags": [
      "图鉴",
      "肖像",
      "固定版本",
      "原图",
      "portrait",
      "provenance",
      "snapshot"
    ],
    "evidence": [
      "确认每张图片与公开版本的摘要相符，分开处理旧版八张。",
      "Check the published digests for the new portraits and keep the earlier eight separate."
    ],
    "request": [
      "指出新版原图清单和固定提交，并核对检测图片变化的测试。区分测试样本与实际构建。",
      "Find the new portrait manifest, snapshot and change-detection test. Distinguish the fixture from the full build."
    ],
    "expected": [
      "新版图在构建时逐张对照 src/portrait-sha256.json 和 6c4154d。旧版沿用 src/deck.json。",
      "The build compares new portrait bytes with src/portrait-sha256.json for 6c4154d. Older ones use src/deck.json."
    ],
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/catalog.py#L31",
    "lookup": "node tools/reuse.mjs show portraits",
    "command": "node tools/reuse.mjs show portraits"
  }
];
