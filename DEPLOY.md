# 隐藏属性测试部署

## GitHub Pages

GitHub Pages 只从独立分支 `gh-pages` 的根目录发布。代码分支 `main` 的 Verify quiz releases 工作流以只读权限检出固定图鉴，验证答题、海报素材、两个站点的构建与文件清单。合入代码不会覆盖线上站点。图鉴与领卡处链接随站点选择。

1. 按 [README](README.md) 检出图鉴。在代码仓库运行下列测试与构建。构建目录须为空。
2. 在单独目录检出当前 `gh-pages`，只在这个分支维护 `guide/` 下的产品页。另建干净的暂存目录，放入完整 `dist/`、已复核的 `guide/`、与代码分支一致的 `agent.json`、`llms.txt`、`llms-full.txt`。
3. 在代码仓库执行 `python tools/assemble_pages.py ../quiz-stage`（示例暂存目录）。工具核对清单、重新计算演示数据并改写首页指引。对照上一版复核差异，保留原结果地址。预览到 `/CountyUkiyoe-Quiz/`，检查两种语言、手机横向滚动、海报和邀请。将通过核验的内容提交到 `gh-pages` 根目录。保留上一个发布提交以便回退。

```sh
node --test "tests/*.test.mjs"
python -m unittest discover -s tests
python build.py --site-url https://yuxuan6426.github.io/CountyUkiyoe-Quiz/
(cd dist && sha256sum -c release.sha256)
```

## 自有服务器

用计划对外公布的 HTTPS 地址重新构建，确保海报和网页卡片指向同一个地址。

```sh
python build.py --gallery-source .gallery-source --output artifacts/wiki --site-url https://quiz.yuxuan.wiki/
```

将 `artifacts/wiki/` 的内容放到对应的静态目录。服务器需为带尾部斜杠的页面返回其 `index.html`，并可将站点的 `404.html` 配为该路径下的自定义 404。切换到域名根路径时，把 `--site-url` 改为 `https://your-host.example/`。默认领卡入口为 `https://card.yuxuan.wiki/`，另行部署时可用 `--play-url` 指定目标。

在新发布目录放置构建产物，先预览首页、`r/v2/0055/`、`duo/v2/?a=0055&b=1190`，以及已有的 `r/v1/0055/` 和 `duo/v1/0055-0055/`。切换后核验提前翻卡、好友邀请和两种海报码的回流，保留上个目录以便回退。

展示、分享预览和海报均使用对应版本随包发布的原肖像。人物链接打开在线图鉴，图鉴日后可能更新。独立域名部署的人物直达链接使用 `https://xian.yuxuan.wiki/site/character.html?card=<slug>`。
