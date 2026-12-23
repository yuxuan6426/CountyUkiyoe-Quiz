# CountyUkiyoe-Quiz · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/?lang=en) · [JSON](../agent.json)

32 original scenarios and 427 characters in eight groups. New portraits use gallery snapshot 6c4154d. Eight earlier cards use 0823c12.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 22+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search dinner
node tools/reuse.mjs show dinner
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## dinner · Which group does each dinner choice lead to?

Read q01. Keep the meaning of each action. Count the cards for A through D and name one possible A card.

```sh
node tools/reuse.mjs show dinner
```

List the four actions, groups and number of possible cards in order. [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2)

A connects 49, B plans 95, C warms up 78 and D tries 43. Card 0055 is one possible A draw.

Verify at the root

```sh
node tools/round.mjs options q01
```


## lights · Who coordinates the night market team?

Read q02, list each group and its size, and explain why C means coordination. Focus on the game rules.

```sh
node tools/reuse.mjs show lights
```

Match each action to a group in the original order. [`src/questions.json`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L3)

A fixes 29, B observes 48, C coordinates 19 and D sets boundaries 66. C splits the work of minding the stall, borrowing a lamp and rearranging it.

Verify at the root

```sh
node tools/round.mjs options q02
```


## tie · What breaks a tie?

Run the demo. Compare counts, winning groups and candidate counts for next and swapped. Explain why skipped questions add no votes.

```sh
node tools/reuse.mjs show tie
```

Choose A at dinner and B in the reunion chat. Reverse the order and compare. [`src/assets/quiz-core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-core.mjs#L12)

Each group gets one vote. Planning last leaves 95 possible draws. Connecting last leaves 49.

Verify at the root

```sh
node tools/round.mjs demo
```


## skip · Can I stop after one answer?

Leave q02 blank and answer A for q01. Clear q01 too and explain when a draw is possible.

```sh
node tools/reuse.mjs show skip
```

Represent a skipped choice with a dash and count valid votes. [`src/assets/quiz-entry.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/quiz-entry.mjs#L51)

One vote selects the connector group. All blank gives no group and disables the draw.

Verify at the root

```sh
node tools/round.mjs score q02:- q01:A
```


## invite · What does an invitation reveal?

Compare the paths for host 0055 and guest 0190. List the visible IDs and what stays out of each link.

```sh
node tools/reuse.mjs show invite
```

Distinguish an invite, a completed pair and a historical pair. [`tools/round.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/tools/round.mjs#L46)

?with=0055#quiz has only the host. duo/v2/?a=0055&b=0190 shows both. Neither includes answers.

Verify at the root

```sh
node tools/round.mjs pair 0055 0190
```


## names · How do you tell the two Lu Guofu cards apart?

Build a pair link for 0005 and 2978. Explain the order and how the IDs distinguish namesakes. Check for an old pair.

```sh
node tools/reuse.mjs show names
```

Use both four-digit IDs to find the corresponding gallery profiles. [`src/assets/pair-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/pair-invite.mjs#L21)

Host 0005 and guest 2978 share the name 县城陆国富. No v1 entry exists.

Verify at the root

```sh
node tools/round.mjs pair 0005 2978
```


## poster · Where does an invitation QR code lead?

Compare the URL and QR source of an invite poster and a result poster. Use public IDs, without sending anything.

```sh
node tools/reuse.mjs show poster
```

Trace the result and invitation URLs and check when the QR code is rebuilt. [`src/assets/share-invite.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/assets/share-invite.mjs#L270)

Invitation QR codes are rebuilt from data.invite. A result poster points to its original card without another round.


## portraits · How can I check all 427 portraits?

Find the new portrait manifest, snapshot and change-detection test. Distinguish the fixture from the full build.

```sh
node tools/reuse.mjs show portraits
```

Check the published digests for the new portraits and keep the earlier eight separate. [`catalog.py`](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/catalog.py#L31)

The build compares new portrait bytes with src/portrait-sha256.json for 6c4154d. Older ones use src/deck.json.

## Scope and maintenance

Use public examples and four-digit IDs. Preserve question order. Do not collect real responses, send invitations or treat an example as a guaranteed draw. A party game. The draw within a group is random. Links use public card IDs. Do not use this for identification or psychological assessment.

Publish from the independent gh-pages branch. Follow DEPLOY.md to check both builds, historical URLs, poster destinations and portraits.

Portraits by 县城浮世绘人物图鉴 / yuxuan6426, CC BY-NC-ND 4.0. Quiz code and original questions under AGPL-3.0-only.
