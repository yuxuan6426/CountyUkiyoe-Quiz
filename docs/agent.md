# CountyUkiyoe-Quiz · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/) · [JSON](../agent.json)

32 道原创生活题，8 组共 427 位图鉴人物。新版肖像取自图鉴快照 6c4154d，旧版 8 张卡沿用 0823c12。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 22+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search dinner
node tools/reuse.mjs show dinner
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## dinner · 饭局没订桌，四个选项分别通向哪组人？

读取 q01，保留题目原意。对照分组说明 A 到 D 各自有多少人可以翻到，举一个 A 组选人例子。

```sh
node tools/reuse.mjs show dinner
```

按题库顺序列出四种做法、分组和可抽人数。 [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2)

A 牵线搭桥 49，B 理清流程 95，C 暖场接话 78，D 先试再说 43。0055 是 A 的一个例子。

在根目录复核

```sh
node tools/round.mjs options q01
```


## lights · 夜市灯串没亮，谁来协调分工？

读取 q02，列出四组选项与各自的候选人数，解释为什么 C 代表现场协调。只谈游戏计分。

```sh
node tools/reuse.mjs show lights
```

看清四种分工对应的分组，保留四个选项顺序。 [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L3)

A 动手解决 29，B 观察线索 48，C 现场协调 19，D 守住分寸 66。C 分配看摊、借灯和调整位置三件事。

在根目录复核

```sh
node tools/round.mjs options q02
```


## tie · 两票打平，谁来决定？

运行演示，比对 next 和 swapped 的票数、获胜组和候选人数。解释为什么跳过题不影响计票。

```sh
node tools/reuse.mjs show tie
```

饭局选 A，同学群选 B。交换这两道题的位置，观察最后一票。 [`src/assets/quiz-core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-core.mjs#L12)

两组各一票。最后投给理清流程就从 95 人中抽，反过来从牵线搭桥组的 49 人中抽。

在根目录复核

```sh
node tools/round.mjs demo
```


## skip · 只答一道就能翻卡吗？

把 q02 留空，q01 选 A。再把 q01 清空，对照按钮何时能用。

```sh
node tools/reuse.mjs show skip
```

用短横线标记没答的题，查看最终有效票数。 [`src/assets/quiz-entry.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-entry.mjs#L51)

第一轮一票，牵线搭桥。全部清空后没有分组，不能翻卡。

在根目录复核

```sh
node tools/round.mjs score q02:- q01:A
```


## invite · 发邀请和发结果有什么区别？

比较 0055 邀请 0190 时的邀请和结果路径。指出 URL 中能看见哪些编号，哪些信息没有进入链接。

```sh
node tools/reuse.mjs show invite
```

分别打开邀请、双人结果与旧版归档。 [`tools/round.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/tools/round.mjs#L46)

?with=0055#quiz 只有发起人。duo/v2/?a=0055&b=0190 显示双方，均不携带答案。

在根目录复核

```sh
node tools/round.mjs pair 0055 0190
```


## names · 两张陆国富怎么区分？

构造 0005 和 2978 的双人链接，说明顺序和编号的用途。检查有没有旧版组合。

```sh
node tools/reuse.mjs show names
```

用双方的四位编号定位各自的图鉴页。 [`src/assets/pair-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/pair-invite.mjs#L21)

0005 发起，2978 应邀，v1 没有这组。两张画像都叫县城陆国富。

在根目录复核

```sh
node tools/round.mjs pair 0005 2978
```


## poster · 邀请海报的二维码通向哪里？

对照邀请海报与单人结果海报的 URL 和二维码来源。只用公开编号，不调用分享接口。

```sh
node tools/reuse.mjs show poster
```

区分结果卡的地址和新邀请地址，检查二维码是否重新生成。 [`src/assets/share-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/share-invite.mjs#L270)

邀请海报根据 data.invite 重新生成码。单人结果海报保留原卡地址，扫码无需重答。


## portraits · 怎样核对 427 张原图？

指出新版原图清单和固定提交，并核对检测图片变化的测试。区分测试样本与实际构建。

```sh
node tools/reuse.mjs show portraits
```

确认每张图片与公开版本的摘要相符，分开处理旧版八张。 [`catalog.py`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/catalog.py#L31)

新版图在构建时逐张对照 src/portrait-sha256.json 和 6c4154d。旧版沿用 src/deck.json。

## 使用范围与维护

用公开样题和四位编号，保留作答顺序。不要收集真实答卷、代发邀请或把示例卡当作确定结果。 这是一款聚会游戏。同组里随机翻卡，朋友只能从链接看到公开的卡号。请勿用它推断真实身份或做心理评估。

只从独立 gh-pages 分支发布。按 DEPLOY.md 核对两套构建、历史链接、海报回流和图鉴原图。

肖像原图 · 县城浮世绘人物图鉴 / yuxuan6426 · CC BY-NC-ND 4.0。测评代码与原创题目采用 AGPL-3.0-only。
