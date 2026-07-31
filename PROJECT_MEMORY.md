# PROJECT_MEMORY

本文件记录本项目的重要上下文、已验证事实、用户偏好、SEO 边界和后续执行方向，供后续 Codex 会话继续使用。

## 2026-07-20 项目接手与分析记录

### 项目基本信息

- 仓库：`https://github.com/lvpiqi/usaddresstool`
- 本地路径：`D:\个人项目\测试\usaddresstool-美国地址`
- 技术栈：Astro + Cloudflare Pages/Workers
- 当前主分支：`main`
- 接手时最新提交：`6a0271d Fix production sitemap domain handling`

### 已验证命令

- `npm ci --ignore-scripts --no-audit --no-fund --loglevel=warn`
- `npm run build:verify`
- `npm run build`
- Astro 开发服务本地验证：`http://127.0.0.1:4321/`
- Wrangler/Cloudflare 本地验证：`http://127.0.0.1:8787/`

构建结果：通过。

### 当前站点真实定位

用户明确纠正：本项目不是普通 fake person / fake address 站点。

核心定位是：

1. 真实地址生成
2. 美国免税州地址生成

源码中已存在免税州逻辑：

```ts
const usTaxFreeRegionCodes = ["AK", "DE", "MT", "NH", "OR"] as const;
```

对应方向：

- Alaska
- Delaware
- Montana
- New Hampshire
- Oregon

注意：内容表述应使用 `no statewide sales tax`，不要绝对写成所有地区完全免税。Alaska 可能存在 local sales tax。

### 用户 SEO 边界

用户主要要 Google 和 Bing 搜索流量。后续优化必须遵守：

- 不改已有已收录页面的 title
- 不改已有已收录页面的 meta description
- 不乱改 canonical
- 不删除已有核心 URL
- 不给正常收录页面加 noindex
- 不大范围做跳转
- 不把正文 SEO 内容改成纯 JS 渲染
- 已有页面最多追加正文模块和内链模块

用户明确说：不要闭门造车，必须参考真实 Google 搜索结果、竞品页面、关键词和工具功能。

### 已完成 BUG 修复

问题：分享短链落地到 query 参数页，例如：

```txt
/?seed=test123&region=CA
```

这会产生大量参数 URL，容易对 Google/Bing 形成重复 URL 信号。

已改为短链跳转到 hash 状态：

```txt
/#seed=test123&region=CA
```

已修改文件：

- `src/utils/share-redirect.js`
- `src/scripts/address-generator.js`

兼容性：

- 新 hash 链接可恢复结果
- 旧 query 链接仍可恢复结果

已验证：

```txt
/s/us.zd.CA.rtest123/
→ /#seed=test123&region=CA
```

浏览器验证结果：

```txt
region: CA
street: 757 Westwood Plaza
canonical: https://usaddresstool.com/
robots: index,follow,max-image-preview:large
```

回滚命令：

```bash
git checkout -- src/scripts/address-generator.js src/utils/share-redirect.js
```

### Google Search Console 截图分析结论

用户提供了 Google Search Console 表现截图。

近 3 个月大致数据：

- 点击：109
- 曝光：约 1.23 万
- CTR：约 0.9%
- 平均排名：约 36.9

结论：

- Google 已经发现站点。
- 当前不是完全没收录，而是曝光有了、排名偏低、CTR 偏低。
- 优化重点应是扩大高相关页面入口、加强工具功能、补强内链，而不是大改已有收录页面标题描述。

### 竞品分析结论

参考方向包括：

- Bugster address generator：批量生成、JSON 输出、apartment/suite、Copy All
- FakeAddressGenerator：大量州级页面和国家页
- TestingBot：Random Address Generator API 页面
- Testsigma：面向 software testing 的随机地址生成工具
- USPS 地址格式文档：适合作为 address format 内容依据
- Tax Foundation / Stripe sales tax data：适合作为 no statewide sales tax 内容依据

竞品常见功能：

- 批量生成
- Copy All
- JSON / CSV / TXT 输出
- 州/地区筛选
- API 文档
- 国家/州长尾页面
- 格式说明页
- 工具页与博客互相内链

### 重新校准后的页面策略

前一版普通州页面建议，例如 California / New York / Texas / Florida，不应作为第一阶段。

原因：

- 它们适合普通真实地址生成。
- 但不突出本项目差异化的免税地址生成。

第一阶段应优先做免税州页面。

### 第一阶段新增页面建议

优先新增：

```txt
/en/tax-free-address/delaware/
/en/tax-free-address/oregon/
/en/tax-free-address/montana/
/en/tax-free-address/new-hampshire/
/en/tax-free-address/alaska/
```

每页功能：

- 复用当前地址生成器组件
- 固定 US
- 默认选中对应免税州
- 显示 Full Address / Street / City / State / ZIP Code / Phone / Email
- 支持复制、保存、分享
- 返回 `/en/tax-free-address/`
- 链接到 `/en/address-format/us/`

每页内容结构：

- 为什么该州属于 no statewide sales tax 州
- 该州地址格式
- 该州 ZIP Code 示例
- 适合测试哪些场景
- FAQ
- 合规说明：用于测试、QA、演示、表单验证，不构成税务建议

### 免税主页面内链

已有：

```txt
/en/tax-free-address/
```

不改 title 和 description。

只追加正文模块：

```txt
Tax-Free State Address Generators
- Delaware Tax-Free Address Generator
- Oregon Tax-Free Address Generator
- New Hampshire Tax-Free Address Generator
- Montana Tax-Free Address Generator
- Alaska Tax-Free Address Generator
```

说明文字建议：

```txt
These pages focus on US states with no statewide sales tax. Alaska may still have local sales tax in some areas.
```

### 英文首页内链

已有：

```txt
/en/
```

不改 title 和 description。

只追加正文底部模块：

```txt
Real US Address Tools
- US Address Generator
- US Address Format Guide
- US ZIP Code Address Examples

Tax-Free Address Tools
- US Tax-Free Address Generator
- Delaware Tax-Free Address Generator
- Oregon Tax-Free Address Generator
- New Hampshire Tax-Free Address Generator
```

### 博客策略

现有博客：

```txt
/blog/us-address-format/
/blog/japan-address-format/
/blog/zip-vs-postal-code/
/blog/why-real-address-data/
/blog/us-tax-free-states-intro/
/blog/uk-address-format-guide/
/blog/canada-address-format-guide/
/blog/india-address-format-guide/
```

重点博客：

```txt
/en/blog/us-tax-free-states-intro/
```

应作为免税专题内容支柱，内链到：

```txt
/en/tax-free-address/
/en/tax-free-address/delaware/
/en/tax-free-address/oregon/
/en/tax-free-address/new-hampshire/
/en/tax-free-address/montana/
/en/tax-free-address/alaska/
```

建议新增博客：

```txt
/en/blog/no-sales-tax-states-address-guide/
/en/blog/delaware-vs-oregon-tax-free-address/
/en/blog/tax-free-address-for-checkout-testing/
```

新增博客用途：

- 支撑免税地址生成主题
- 给 5 个免税州页面导内链
- 覆盖 no sales tax states / tax free address / checkout testing address 等长尾词

### 第二阶段页面建议

等第一阶段免税页面有 GSC 曝光后，再做普通真实地址州页面：

```txt
/en/us-address-generator/california/
/en/us-address-generator/new-york/
/en/us-address-generator/texas/
/en/us-address-generator/florida/
```

这些页面服务普通真实美国地址生成，不作为当前第一优先级。

### 功能优化建议

符合本项目整体定位的功能：

1. 免税州筛选器
   - Delaware
   - Oregon
   - New Hampshire
   - Montana
   - Alaska

2. 批量生成
   - 1 / 5 / 10 / 20 条

3. 导出
   - Copy All
   - TXT
   - CSV
   - JSON

4. 字段增强
   - Full Address
   - Street
   - City
   - State
   - ZIP Code
   - Phone
   - Email

5. API 文档页
   - 后续可做 `/en/api/address-generator/`
   - 但第一优先级低于免税州页面

### 后续执行优先级

推荐顺序：

1. 保留现有已收录页面 title / description 不动
2. 新增 5 个免税州页面
3. 在 `/en/tax-free-address/` 追加免税州内链模块
4. 在 `/en/` 追加真实地址与免税地址入口模块
5. 更新 `/en/blog/us-tax-free-states-intro/` 的内链
6. 新增 3 篇免税相关博客
7. 再考虑批量生成和 CSV/JSON 导出
8. 最后再做普通大州真实地址页面

### 当前工作区状态提醒

当前有未提交改动：

- `src/scripts/address-generator.js`
- `src/utils/share-redirect.js`
- `PROJECT_MEMORY.md`

`dist/`、`.astro/`、`.wrangler/`、`node_modules/` 为忽略产物或依赖，不应提交。



## 2026-07-20 Tax-free state MVP implementation

### Objective

The user wants SEO-safe optimization for the current site without hurting existing Google/Bing indexed pages. The site's core positioning is:

1. real US address generation
2. US tax-free-state address generation

Do not change existing indexed page URL/title/meta description/canonical/robots unless the user explicitly approves.

### Language routing

- Default language: `zh`, path `/`
- English: `/en/`
- Japanese: `/ja/`
- No browser-language auto redirect is used.
- New official SEO pages should be created in all three languages.

### Implemented tax-free state pages

Added five state-specific tax-free generator pages in all three languages:

```txt
/tax-free-address/alaska/
/tax-free-address/delaware/
/tax-free-address/montana/
/tax-free-address/new-hampshire/
/tax-free-address/oregon/

/en/tax-free-address/alaska/
/en/tax-free-address/delaware/
/en/tax-free-address/montana/
/en/tax-free-address/new-hampshire/
/en/tax-free-address/oregon/

/ja/tax-free-address/alaska/
/ja/tax-free-address/delaware/
/ja/tax-free-address/montana/
/ja/tax-free-address/new-hampshire/
/ja/tax-free-address/oregon/
```

Each state page reuses `AddressGeneratorTool`, fixes `countrySlug="us"`, uses `profile="tax-free"`, locks the region to one state, and hides the all-state option. Existing generator behavior on old pages remains unchanged.

### Tax-free state content boundary

Use accurate wording:

- safe: `no statewide sales tax`, `real-street address examples`, `city/street/ZIP-code seed data`, `testing/demo/form validation`
- avoid: `100% USPS verified`, `guaranteed deliverable`, `guaranteed tax-free`
- Alaska must mention local sales tax may still apply.

Current tax-free state pool facts:

```txt
AK: 50 records, 3 cities, 48 streets, 20 ZIPs
DE: 50 records, 4 cities, 50 streets, 16 ZIPs
MT: 50 records, 9 cities, 50 streets, 21 ZIPs
NH: 50 records, 9 cities, 50 streets, 15 ZIPs
OR: 50 records, 6 cities, 50 streets, 28 ZIPs
```

House-number variants are intentionally allowed by seed so the state-specific pages do not run out of usable examples too quickly. They remain tied to real city/street/ZIP seed data.

### Internal link structure added

```txt
Home /, /en/, /ja/
  -> tax-free hub
  -> featured state pages: Delaware, Oregon, New Hampshire

Tax-free hub /tax-free-address/, /en/tax-free-address/, /ja/tax-free-address/
  -> Alaska
  -> Delaware
  -> Montana
  -> New Hampshire
  -> Oregon

Existing intro blog /blog/us-tax-free-states-intro/ and localized variants
  -> tax-free hub
  -> new checkout-testing blog
  -> all 5 tax-free state pages

New checkout-testing blog
  -> tax-free hub
  -> all 5 tax-free state pages
  -> US address format page
  -> existing US tax-free states intro blog
```

Homepage intentionally links only the hub plus Delaware/Oregon/New Hampshire to avoid diluting the homepage topic.

### Files added

- `src/data/tax-free-states.ts`
- `src/components/TaxFreeStatePage.astro`
- `src/pages/tax-free-address/[state].astro`
- `src/pages/en/tax-free-address/[state].astro`
- `src/pages/ja/tax-free-address/[state].astro`

### Files modified

- `.gitignore`
  - added `dist-verify/`
- `src/components/AddressGeneratorTool.astro`
  - added optional `defaultRegionCode` and `showRegionAllOption`
  - old pages default to previous behavior
- `src/scripts/address-generator.js`
  - share state can read hash first and old query second
  - page default region is used only when no shared state exists
- `src/utils/share-redirect.js`
  - share redirects now use hash state instead of crawlable query URLs
- `src/data/site.ts`
  - added `getTaxFreeStatePath(locale, stateSlug)`
- `src/utils/keywords.ts`
  - added `getTaxFreeStateKeywords(locale, state)`
  - added blog keyword set for `tax-free-address-checkout-testing`
- `src/components/TaxFreePage.astro`
  - added links to all 5 state pages
- `src/components/CountryPage.astro`
  - added tax-free hub + 3 featured state links on the US homepage
- `src/data/blog.ts`
  - added helper anchors and new blog article
  - updated `us-tax-free-states-intro` related links

### New SEO blog article

Slug:

```txt
tax-free-address-checkout-testing
```

Generated routes:

```txt
/blog/tax-free-address-checkout-testing/
/en/blog/tax-free-address-checkout-testing/
/ja/blog/tax-free-address-checkout-testing/
```

Titles:

```txt
zh: Chinese title about using tax-free-state addresses for checkout testing, pricing, tax notes, and state validation
en: Tax-Free Address for Checkout Testing: Pricing, Tax Notes, and State Validation
ja: Japanese title about using tax-free-state addresses for checkout testing, pricing, tax notes, and state validation
```

Article purpose:

- explain why checkout testing should isolate tax-free states
- explain which address fields to check: Street, City, State, ZIP Code, Full Address
- connect generation intent to the tax-free hub and single-state pages
- connect field-format intent to the US address format page
- use natural task-based internal links instead of keyword stuffing

### Verification on 2026-07-20

Command passed:

```txt
npm run build:verify
```

Build output generated all new state pages and all three localized blog URLs.

SEO/static checks passed:

```txt
Old key pages checked:
- index.html
- en/index.html
- ja/index.html
- tax-free-address/index.html
- en/tax-free-address/index.html
- ja/tax-free-address/index.html
- blog/us-tax-free-states-intro/index.html
- en/blog/us-tax-free-states-intro/index.html
- ja/blog/us-tax-free-states-intro/index.html

All old key pages kept robots=index,follow,max-image-preview:large and expected canonical URLs.
```

New blog checks:

```txt
/blog/tax-free-address-checkout-testing/: robots=index,follow,max-image-preview:large; hreflang=4; sitemap included=true
/en/blog/tax-free-address-checkout-testing/: robots=index,follow,max-image-preview:large; hreflang=4; sitemap included=true
/ja/blog/tax-free-address-checkout-testing/: robots=index,follow,max-image-preview:large; hreflang=4; sitemap included=true
```

State page checks:

```txt
15 state URLs generated.
No missing generated state page.
No mojibake found in generated state/blog HTML after correction.
```

Browser checks on local dev server `http://127.0.0.1:4321/`:

```txt
/blog/tax-free-address-checkout-testing/
- H1 matched the Chinese checkout-testing blog title.
- main related/internal links include tax-free hub, all 5 state pages, US format page, intro blog.

/en/blog/tax-free-address-checkout-testing/
- H1: Tax-Free Address for Checkout Testing: Pricing, Tax Notes, and State Validation
- hreflang count: 4

/ja/blog/tax-free-address-checkout-testing/
- H1 matched the Japanese checkout-testing blog title.
- hreflang count: 4

/tax-free-address/delaware/
- H1 matched Delaware tax-free address generator in Chinese.
- only region option: Delaware (DE) localized label.
- generated result stayed in Delaware.

/ja/tax-free-address/oregon/
- H1 matched Oregon tax-free address generator in Japanese.
- only region option: Oregon (OR) localized label.
```

### Encoding correction

During review, `src/data/tax-free-states.ts` and `src/components/TaxFreeStatePage.astro` contained mojibake Chinese/Japanese text from a previous write path. Both files were rewritten with proper UTF-8 text and revalidated with build/static/browser checks.

### Rollback

To rollback the whole SEO MVP from the current working tree:

```bash
git checkout -- .gitignore src/components/AddressGeneratorTool.astro src/components/CountryPage.astro src/components/TaxFreePage.astro src/data/blog.ts src/data/site.ts src/scripts/address-generator.js src/utils/keywords.ts src/utils/share-redirect.js
```

Then remove new files/directories on Windows PowerShell:

```powershell
Remove-Item -LiteralPath "src\components\TaxFreeStatePage.astro" -Force
Remove-Item -LiteralPath "src\data\tax-free-states.ts" -Force
Remove-Item -LiteralPath "src\pages\tax-free-address" -Recurse -Force
Remove-Item -LiteralPath "src\pages\en\tax-free-address" -Recurse -Force
Remove-Item -LiteralPath "src\pages\ja\tax-free-address" -Recurse -Force
```

To rollback only the share-link SEO bug fix:

```bash
git checkout -- src/scripts/address-generator.js src/utils/share-redirect.js
```

## 2026-07-20 Blog internal-link tightening

### Reason

The user clarified that blog internal links should be limited, preferably max 3, to avoid looking like keyword stuffing and to stay aligned with Google-style SEO quality.

### Rule going forward

For normal blog articles:

- keep article/main-content internal links at 3 or fewer;
- use links only when they match the reader's next task;
- prefer descriptive anchor text, not generic `Read more` / `????` anchor text;
- do not link every repeated keyword;
- site navigation/header/footer links are separate from article body links;
- directory or hub pages may link to more pages when the page purpose is listing tools, for example the tax-free hub listing all 5 states.

### Changes made

- `src/data/blog.ts`
  - reduced `us-tax-free-states-intro` related links from a large state list to 3 focused links:
    1. tax-free hub
    2. checkout-testing blog
    3. Delaware state page
  - reduced the new `tax-free-address-checkout-testing` article to exactly 3 main-content links:
    1. tax-free hub
    2. US address format page
    3. Delaware state page
  - removed the new article's large related-link card section.
- `src/components/BlogPostPage.astro`
  - changed related-card links from generic `Read more` / `????` anchors to the real related-page title as anchor text.
  - removed the bottom back-to-blog link from article content so blog pages can stay within the 3-link target.

### Verification

Command passed:

```txt
npm run build:verify
```

Main-content link counts after build:

```txt
/blog/tax-free-address-checkout-testing/ -> 3 links
/en/blog/tax-free-address-checkout-testing/ -> 3 links
/ja/blog/tax-free-address-checkout-testing/ -> 3 links
/blog/us-tax-free-states-intro/ -> 3 links
/en/blog/us-tax-free-states-intro/ -> 3 links
/ja/blog/us-tax-free-states-intro/ -> 3 links
```

`git diff --check` passed; only CRLF warnings from Git were shown. Local dev URL `http://127.0.0.1:4321/blog/tax-free-address-checkout-testing/` returned HTTP 200 and 3 main-content links.

### Rollback

To rollback this internal-link tightening only:

```bash
git checkout -- src/data/blog.ts src/components/BlogPostPage.astro
```

## 2026-07-20 Related-post module restored with max-3 links

### Reason

The user noticed that the related-post section disappeared after tightening blog internal links. Root cause: the new checkout-testing blog had its `relatedLinks` removed when trying to enforce a max-3 link rule. A follow-up edit also briefly inserted a duplicate `relatedLinks` key on the intro blog and created mojibake/question-mark text, which was corrected immediately.

### Final behavior

- Blog articles should keep the related-post section when it helps users continue to the next task.
- For SEO safety, keep main article links at 3 or fewer on normal blog pages.
- Prefer related-card title links with descriptive anchor text over generic `Read more` anchors.
- Move links into the related-post module instead of mixing 3 inline links plus 3 related links.

### Files changed

- `src/data/blog.ts`
  - restored `relatedLinks` for `tax-free-address-checkout-testing` with exactly 3 links: tax-free hub, Delaware state page, US address format page.
  - kept `us-tax-free-states-intro` at exactly 3 related links.
  - removed inline anchor usage from the new checkout-testing article body so the page total remains 3 main-content links.
- `src/components/BlogPostPage.astro`
  - related card title remains the link anchor; generic bottom blog link remains removed.

### Verification

Command passed:

```txt
npm run build:verify
git diff --check
```

Generated-page checks:

```txt
/blog/tax-free-address-checkout-testing/ -> main links 3; h2 includes Continue reading localized as zh.
/en/blog/tax-free-address-checkout-testing/ -> main links 3; h2 includes Continue reading.
/ja/blog/tax-free-address-checkout-testing/ -> main links 3; h2 includes Continue reading localized as ja.
/blog/us-tax-free-states-intro/ -> main links 3; h2 includes Continue reading localized as zh.
/en/blog/us-tax-free-states-intro/ -> main links 3; h2 includes Continue reading.
/ja/blog/us-tax-free-states-intro/ -> main links 3; h2 includes Continue reading localized as ja.
```

No `????????` placeholder runs remain in `src/data/blog.ts`.

## 2026-07-31 Google Ads ads.txt verification fix

### Root cause

Live home page `https://usaddresstool.com/` returned HTTP 200, so the site itself was online. The missing URL was the Google Ads verification file:

```txt
https://usaddresstool.com/ads.txt -> 404
https://usaddresstool.com/Ads.txt -> 404
```

The local desktop file `C:/Users/Administrator/Desktop/Ads.txt` and the later GitHub root upload `Ads.txt` were not part of the deployed Astro output. Astro/Cloudflare publishes static root files from `public/`, so Google must be able to read `public/ads.txt` as `https://usaddresstool.com/ads.txt`. The non-deployed root `Ads.txt` was removed to avoid future confusion.

### Change

Added:

```txt
public/ads.txt
```

Content:

```txt
google.com, pub-3454881912086347, DIRECT, f08c47fec0942fa0
```

### Verification

Ran successfully:

```txt
npm run build:verify
```

Confirmed generated file:

```txt
dist-verify/ads.txt exists and contains the expected Google ads.txt line.
```

### SEO impact

Only the root Google Ads verification file `/ads.txt` was added. No indexed page title, description, canonical, route, content, or sitemap rule was changed.
