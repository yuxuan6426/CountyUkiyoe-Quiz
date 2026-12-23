[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="One answer, one character · q01:A  +  q03:B">
</picture>

# County character quiz

Dinner is in half an hour and nobody has booked. Call a regular spot, check the budget or walk in? Pick a move to draw a character.

[Play the quiz in Chinese](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/#quiz) · [Try a scene in English](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/?lang=en) · [Meet two namesakes](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/duo/v2/?a=0005&b=2978)

## Share one phone or send an invitation

Draw six of 32 everyday dilemmas. One answer unlocks a card. You can skip a question, go back or clear a choice. At your result, choose the invitation button. Hand the device over or copy an invitation for friends. Each guest plays independently. Share the completed pair if you want both portraits visible immediately.

## Borrow the dinner scenario

Try the following from a checkout with Node.js 22 or newer. The two scores have identical votes. The last vote among the leading groups selects the group. Reversing the questions changes the draw from 95 planners to 49 connectors. No particular card is guaranteed. The last command prints relative paths only.

```sh
node tools/round.mjs options q01
node tools/round.mjs score q01:A q03:B
node tools/round.mjs score q03:B q01:A
node tools/round.mjs pair 0055 0190
```

## Build the Chinese app locally

Use Python 3.13 with a public gallery checkout at `6c4154d4f5bf903d3ce6e944507a6106e23bc854`. The [Chinese instructions](README.md#本地预览) include a shallow fetch for that revision. Supply the gallery directory and a fresh output folder.

```sh
python build.py --gallery-source .gallery-source --output dist --site-url http://127.0.0.1:8104/
python -c 'import http.server as h; from functools import partial; h.SimpleHTTPRequestHandler.extensions_map[".mjs"]="text/javascript"; h.ThreadingHTTPServer(("127.0.0.1", 8104), partial(h.SimpleHTTPRequestHandler, directory="dist")).serve_forever()'
```

Open [the local quiz](http://127.0.0.1:8104/). The `main` workflow checks both deployment targets. Only the independent `gh-pages` branch publishes the public site. See [release instructions](DEPLOY.md). The code and original questions use [AGPL-3.0-only](LICENSE). Credit the original gallery, 县城浮世绘人物图鉴 by yuxuan6426, and keep portraits unchanged and noncommercial. See [asset terms](ASSET-LICENSE.md) and [third-party notices](THIRD-PARTY-NOTICES.md).

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/CountyUkiyoe-Quiz. Read AGENTS.md, preserve local changes and run `node tools/reuse.mjs show dinner` at the root. Read q01. Keep the meaning of each action. Count the cards for A through D and name one possible A card. Cite the command and source lines. Identify anything unverified. Use public examples and four-digit IDs. Preserve question order. Do not collect real responses, send invitations or treat an example as a guaranteed draw.

Local lookup requires Node.js 22+ and works offline.

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show dinner
node tools/round.mjs options q01
```

A connects 49, B plans 95, C warms up 78 and D tries 43. Card 0055 is one possible A draw. [Inspect source](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Which group does each dinner choice lead to?

List the four actions, groups and number of possible cards in order. [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2)

### Who coordinates the night market team?

Match each action to a group in the original order. [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L3)

### What breaks a tie?

Choose A at dinner and B in the reunion chat. Reverse the order and compare. [`src/assets/quiz-core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-core.mjs#L12)

### Can I stop after one answer?

Represent a skipped choice with a dash and count valid votes. [`src/assets/quiz-entry.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-entry.mjs#L51)

### What does an invitation reveal?

Distinguish an invite, a completed pair and a historical pair. [`tools/round.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/tools/round.mjs#L46)

### How do you tell the two Lu Guofu cards apart?

Use both four-digit IDs to find the corresponding gallery profiles. [`src/assets/pair-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/pair-invite.mjs#L21)

### Where does an invitation QR code lead?

Trace the result and invitation URLs and check when the QR code is rebuilt. [`src/assets/share-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/share-invite.mjs#L270)

### How can I check all 427 portraits?

Check the published digests for the new portraits and keep the earlier eight separate. [`catalog.py`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/catalog.py#L31)

32 original scenarios and 427 characters in eight groups. New portraits use gallery snapshot 6c4154d. Eight earlier cards use 0823c12.

A party game. The draw within a group is random. Links use public card IDs. Do not use this for identification or psychological assessment.

Portraits by 县城浮世绘人物图鉴 / yuxuan6426, CC BY-NC-ND 4.0. Quiz code and original questions under AGPL-3.0-only.
