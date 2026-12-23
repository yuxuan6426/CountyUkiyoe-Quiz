# 县城隐藏属性测试维护指引

`catalog.py` 固定公开图鉴版本。保留原有结果、邀请及二维码地址。变更抽题和分享功能时，均运行测评测试并核对两个环境的站际链接。

## 构建和验收

- `python build.py --gallery-source .gallery-source`
- `node --test "tests/*.test.mjs"`
- `python -m unittest discover -s tests`
- `node tools/round.mjs demo`

`gh-pages` 根目录独立发布，`main` 仅执行测试和双环境构建。流程见 [部署说明](DEPLOY.md)。请将 `src/portrait-sha256.json` 与固定图鉴提交逐张比对。演示数据来自公开题库和分组，保留四位编号，不根据分组推测具体抽取结果。

在空目录构建，以 `release.sha256` 核对产物，并通过 HTTP 验证桌面和移动端。Pages 与 Wiki 入口分别生成本站址和站际链接。只将公开数据和列入构建规则的文件放进发布目录。许可及第三方依赖见 README。

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/guide/)

饭局还有半小时，群里才想起订桌。你会找熟人、算预算，还是直接过去？选一个做法，翻张人物卡。 用公开样题和四位编号，保留作答顺序。不要收集真实答卷、代发邀请或把示例卡当作确定结果。

- Work from the repository root. Use `node tools/reuse.mjs list` or `node tools/reuse.mjs search dinner`. Lookup requires Node.js 22+ only.
- Run `node tools/reuse.mjs show dinner` for the task “Which group does each dinner choice lead to?”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Use public examples and four-digit IDs. Preserve question order. Do not collect real responses, send invitations or treat an example as a guaranteed draw. A party game. The draw within a group is random. Links use public card IDs. Do not use this for identification or psychological assessment.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Publish from the independent gh-pages branch. Follow DEPLOY.md to check both builds, historical URLs, poster destinations and portraits.

Portraits by 县城浮世绘人物图鉴 / yuxuan6426, CC BY-NC-ND 4.0. Quiz code and original questions under AGPL-3.0-only.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/CountyUkiyoe-Quiz/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
