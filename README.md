# Robot Weekly · 机器人全球动态周报

具身智能与清洁机器人全球动态周报，中英双语四段式简讯，配真实新闻实拍图与权威来源链接，全部期数公开归档。

- 在线站点：https://jimmyzhu0623-blip.github.io/robot-weekly/
- 仓库：`jimmyzhu0623-blip/robot-weekly`，默认分支 `main`，GitHub Pages 入口为 `index.html`
- 最新一期：第 08 期（2026-12-23，接管后补更，覆盖 2026-11-24 至 2026-12-23）；已归档 8 期、58 条简讯、58 张实拍配图

## 更新节奏

- 每周一上午（Asia/Dubai）自动更新一期，直接发布到 `main`，不逐期确认选题；发布后汇报期号、标题与 commit 链接。
- 常规期覆盖上一期之后至发布日的最近 7 天；若距上一期超过 10 天（补更），筛选该时段最重要的动态，并在页面编录说明与 hero 文案中如实标注覆盖范围，不假装是单周。
- 每期 7 条，按重要性排名。上一期最新内容移入历史归档，页眉统计（已出期数、累计简讯、实拍配图、最新一期期号与日期）同步更新。

## 期数格式

每条简讯包含：

1. 真实媒体 / 官方渠道照片（禁止 AI 生成配图），图下注明图片说明与 Credit；
2. 中文标题、英文标题、日期与分类标签；
3. 导语 + 【背景】【进展】【影响】三段中文；
4. 英文摘要段（`lang="en"`，EN 徽标为装饰性 `aria-hidden`，正文不要再以 EN 开头）；
5. 具名来源与原文链接（新期每条必须有链接；优先官方公告、监管/交易所披露、公司官网与权威媒体原文，剔除 AI 聚合资讯站链接）。

锚点约定：每期 `id="issue-XX"`，每条 `id="issue-XX-N"`（如 `#issue-08-1`），发布新期时延续编号，不要改动往期锚点。

每期发布时必须同步更新 `<head>` 中随期变化的元信息：`<title>`（带期号与日期）、`meta description`、`og:title`、`og:description`、`twitter:title`、`twitter:description`。`canonical`、`og:url`、`theme-color` 保持不变。`og:image` 目前缺省：图片尚为内嵌 data URI，不能用作 og:image；待图片外置到 `assets/` 后补一张外置封面图。

## 图片与来源规范

- 图片入库前压缩：宽 ≤ 880px（特殊情况 ≤ 1000px），JPEG 质量约 72–80，单张尽量 ≤ 120 KB。
- 除 hero 封面外，图片一律 `loading="lazy" decoding="async"`，并带真实 `width`/`height`；`.photo img` 固定 `aspect-ratio:3/2` + `object-fit:cover` 防布局跳动，选图时注意主体不要贴边以免裁切。
- `alt` 用完整图片说明或完整标题，禁止机械截断；属性值中的引号必须转义（`&quot;`）。
- 来源链接优先 https；历史遗留的 3 条 `http://m.toutiao.com/...` 链接因抓取验证失败暂保留 http，后续核实 https 可用后再升级，不要盲目改写。

## 文件体积预算

- `index.html` 控制在约 4 MB 以内（第 08 期改进后约 3.42 MB）。图片目前以 base64 内嵌，每期约新增 0.35–0.5 MB；接近预算上限时应优先推进图片外置到 `assets/img/issue-XX/`（转 WebP + `srcset`）与按期拆页，而不是继续压缩正文。
- 仓库中另有中文名旧文件 `机器人动态周报官网.html`（停留在第 02 期），暂保留、不维护；确认无外部引用后再删除或改为跳转 stub。

## 发布与校验流程

1. 发布前核对远端 `main` 最新 commit 与本地源文件一致（blob SHA 相同），远端已变化时先同步，禁止覆盖他人更新。
2. 本地完成新一期后，按下方清单校验，再通过 GitHub connector 的 snapshot-push 流程（`push-files`）直接提交 `main`；commit message 沿用 `Update site: archive Issues 01-XX, latest Issue XX (YYYY-MM-DD)` 风格。不要使用 PAT、gh auth 或聊天中提供的凭据。
3. 提交后回读最新 commit 确认文件已更新，并打开 GitHub Pages 确认新期号可见，再向用户汇报。

### 发布前校验清单（每期必跑）

- [ ] 期号连续，最新一期 7 条，往期归档完整无丢失
- [ ] 页眉统计重算一致：期数、累计简讯、实拍配图、最新期号与日期
- [ ] `<title>` 与 description/OG/Twitter 元信息已更新为本期
- [ ] 每条简讯有具名来源与原文链接，链接为 https（已知例外见上），事件日期与数字已核对原文
- [ ] 每条配图为真实照片、带 Credit、alt 为完整说明、已压缩且带 lazy/dimensions（hero 除外）
- [ ] 英文框 `lang="en"`、EN 徽标不与正文粘连（正文不以 EN 开头）
- [ ] 本期与每条锚点 id 已添加且全站 id 无重复，站内锚点可达
- [ ] HTML 标签配平，本地抽查桌面与窄屏渲染（导航不遮挡锚点、图片裁切正常）
- [ ] `index.html` 体积在约 4 MB 预算内
- [ ] 提交后回读 commit 并验证 Pages 显示新期号
