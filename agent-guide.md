# 县城隐藏属性测试 AI 使用指引

测评入口是 https://yuxuan6426.github.io/CountyUkiyoe-Quiz/。每轮随机抽题，可以提前翻卡。邀请链接只携带发起人的公开人物编号，同一链接可给多名好友独立答题。人物详情跳转到 https://yuxuan6426.github.io/CountyUkiyoe/ 内的对应卡片。

依据公开档案区分故事描述、资料来源与推断。维护代码可从仓库的 `AGENTS.md` 开始。用户可自行决定何时复制分享链接及发给谁。


## 重放一轮

在源代码仓库用 Node.js 22 以上版本运行 `node tools/round.mjs options q01` 读取临时饭局题。用 `node tools/round.mjs score q01:A q03:B` 复核两票平手的例子。两组各一票，按题目先后取并列最高分里最后一票，落在理清流程组，共 95 人。用 `q02:-` 表示跳过。输出不能断定当时翻到了谁。

`node tools/round.mjs pair 0055 0190` 只生成相对于测评入口的路径。邀请可以转发给不同的人，双人结果是已知两张卡。旧版双人卡以编号排序，不能据此推断发起方。使用四位编号区分同名人物。只使用公开示例，勿替用户发送邀请或收集答题记录。

## English

Start at https://yuxuan6426.github.io/CountyUkiyoe-Quiz/ and open a portrait to visit its public entry on https://yuxuan6426.github.io/CountyUkiyoe/. Run `node tools/round.mjs demo` from a checkout for an offline example. A tie follows the last vote among the leading groups. The draw is random within that group. Preserve four-digit IDs and the inviter's position in new pair links. A v1 pair is sorted. Do not infer a player's identity or send an invitation for them.
