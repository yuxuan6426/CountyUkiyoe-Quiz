[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="答一道题，翻一张人物卡 · q01:A  +  q03:B">
</picture>

# 县城隐藏属性测试

饭局还有半小时，群里才想起订桌。你会找熟人、算预算，还是直接过去？选一个做法，翻张人物卡。

[直接答题](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/#quiz) · [先试临时饭局](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/) · [看看同名双人卡](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/duo/v2/?a=0005&b=2978)

## 朋友聚会，拿一部手机就能玩

1. 从 32 道生活题里随机抽 6 道。选过一道就能翻卡，也能跳题、回看、清除选择。关掉标签页前记得留好结果链接。
2. 想让朋友一起玩，在结果页点“邀请好友翻卡”。当面答就把手机递过去，线上邀请会生成只带发起人编号的链接和二维码。每个人都能独立作答。
3. 两个人都翻完，再用“生成分享海报”保存双人卡。朋友收到结果链接后能直接看卡。对照编号能分辨两张同名卡。

## 把饭局题借去做活动

[试试两票打平](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/?order=dinner#tie)。饭局先找熟人，同学群里再发两个时间选项。各得一票时，按题目顺序取并列最高组中最后一票。这里是“理清流程”，可能翻到该组 95 人中的任何一位。

在仓库根目录用 Node.js 22 或更新版本即可离线复算。第四条只输出路径。发布前把路径接到你使用的测评站点后面。

```sh
node tools/round.mjs options q01
node tools/round.mjs score q01:A q03:B
node tools/round.mjs score q03:B q01:A
node tools/round.mjs pair 0055 0190
```

请保留肖像署名，只原样、非商业展示。改编题目和代码见 [AGPL-3.0-only](LICENSE)，肖像与第三方组件另见[内容许可](ASSET-LICENSE.md)。

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/CountyUkiyoe-Quiz 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `node tools/reuse.mjs show dinner`。读取 q01，保留题目原意。对照分组说明 A 到 D 各自有多少人可以翻到，举一个 A 组选人例子。附上命令、源文件和行号，标明未核实项。用公开样题和四位编号，保留作答顺序。不要收集真实答卷、代发邀请或把示例卡当作确定结果。

本地检索仅需 Node.js 22+，无需联网。

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show dinner
node tools/round.mjs options q01
```

A 牵线搭桥 49，B 理清流程 95，C 暖场接话 78，D 先试再说 43。0055 是 A 的一个例子。 [查看源文件](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/blob/main/src/questions.json#L2)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 本地预览

只查题或复算无需下载图鉴。要预览全站，请在测评仓库根目录使用 Python 3.13 和 Git。首次构建时，以下命令会把一个版本的公开图鉴检出到新的 `.gallery-source/`。已有固定版本时，跳过前五行，直接给构建命令加上 `--gallery-source` 和现有路径。

```sh
git init .gallery-source
git -C .gallery-source remote add origin https://github.com/yuxuan6426/CountyUkiyoe.git
git -C .gallery-source sparse-checkout set gallery
git -C .gallery-source fetch --no-tags --depth=1 --filter=blob:none origin 6c4154d4f5bf903d3ce6e944507a6106e23bc854
git -C .gallery-source checkout --detach FETCH_HEAD
python build.py --output dist --site-url http://127.0.0.1:8104/
python -c 'import http.server as h; from functools import partial; h.SimpleHTTPRequestHandler.extensions_map[".mjs"]="text/javascript"; h.ThreadingHTTPServer(("127.0.0.1", 8104), partial(h.SimpleHTTPRequestHandler, directory="dist")).serve_forever()'
```

打开 [本地测试](http://127.0.0.1:8104/)。构建使用空目录，重新构建时为 `--output` 指定另一个空目录。已有这版公开图鉴也可通过 `--gallery-source` 传入。用 Node.js 22 或以上运行 `node --test "tests/*.test.mjs"` 验证抽题、计分、进度和双人链接。

## 发布

`main` 只测试并核对两套产物。GitHub Pages 从独立的 `gh-pages` 分支根目录发布，主页答题，`/guide/` 维护双语产品页。独立域名需另行构建。见 [部署说明](DEPLOY.md)。

新版题目和人物分组在 [题库](src/questions.json) 和 [人物分组](src/pools.json)。分组根据图鉴档案中体现的行为整理，构建会校验每位在册人物都能抽到。答题在浏览器完成，分享链接只携带结果版本和公开人物编号。v1 结果由 [旧版题库](src/deck.json) 保留。肖像来源及使用许可见 [内容许可](ASSET-LICENSE.md)。

## 部署入口

| 站点 | GitHub Pages | 独立域名 |
| --- | --- | --- |
| 县城浮世绘人物图鉴 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe/) | [Wiki](https://xian.yuxuan.wiki/) |
| 县城隐藏属性测试 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/) | [Wiki](https://quiz.yuxuan.wiki/) |
| 县城浮世绘 AI 领卡处 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/) | [Wiki](https://card.yuxuan.wiki/) |

## 目录与维护

```text
src/              题库、人物分组、模板与交互
vendor/           构建时的二维码编码器
tests/            抽题、进度、计分、原图与链接回归
tools/            计分复算、任务检索、站点组装
docs/             使用指引与开发记录
artifacts/        本地验收与发布暂存
dist/             构建输出
```

```sh
python build.py --gallery-source .gallery-source
node --test "tests/*.test.mjs"
python -m unittest discover -s tests
```

生成目录为本次构建产物。代码遵循 [代码许可](LICENSE)，图鉴原创资产适用[图文许可](ASSET-LICENSE.md)。另见 [维护代理指引](AGENTS.md)、[AI 使用指引](docs/agent-guide.md)及[安全政策](SECURITY.md)。
