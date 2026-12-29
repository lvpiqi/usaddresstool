import type { BlogPost, BlogRelatedLink } from "./blog";
import {
  getBlogPath,
  getCountryPath,
  getFormatPath,
  getHomePath,
  getTaxFreePath,
  type Locale,
  type LocalizedText
} from "./site";

const text = (zh: string, en: string, ja: string): LocalizedText => ({ zh, en, ja });

const localizedPath = (builder: (locale: Locale) => string): LocalizedText => ({
  zh: builder("zh"),
  en: builder("en"),
  ja: builder("ja")
});

const relatedLink = (
  label: LocalizedText,
  description: LocalizedText,
  builder: (locale: Locale) => string
): BlogRelatedLink => ({
  label,
  description,
  path: localizedPath(builder)
});

const anchor = (
  label: LocalizedText,
  builder: (locale: Locale) => string
): LocalizedText => ({
  zh: `<a class="text-link" href="${builder("zh")}">${label.zh}</a>`,
  en: `<a class="text-link" href="${builder("en")}">${label.en}</a>`,
  ja: `<a class="text-link" href="${builder("ja")}">${label.ja}</a>`
});

const twGenLink = anchor(
  text("台湾地址生成器", "Taiwan Address Generator", "台湾住所ジェネレーター"),
  (l) => getCountryPath(l, "tw")
);
const twFmtLink = anchor(
  text("台湾地址格式说明页", "Taiwan Address Format Page", "台湾住所形式ページ"),
  (l) => getFormatPath(l, "tw")
);
const sgGenLink = anchor(
  text("新加坡地址生成器", "Singapore Address Generator", "シンガポール住所ジェネレーター"),
  (l) => getCountryPath(l, "sg")
);
const sgFmtLink = anchor(
  text("新加坡地址格式说明页", "Singapore Address Format Page", "シンガポール住所形式ページ"),
  (l) => getFormatPath(l, "sg")
);
const auGenLink = anchor(
  text("澳大利亚地址生成器", "Australia Address Generator", "オーストラリア住所ジェネレーター"),
  (l) => getCountryPath(l, "au")
);
const auFmtLink = anchor(
  text("澳大利亚地址格式说明页", "Australia Address Format Page", "オーストラリア住所形式ページ"),
  (l) => getFormatPath(l, "au")
);
const deGenLink = anchor(
  text("德国地址生成器", "Germany Address Generator", "ドイツ住所ジェネレーター"),
  (l) => getCountryPath(l, "de")
);
const deFmtLink = anchor(
  text("德国地址格式说明页", "Germany Address Format Page", "ドイツ住所形式ページ"),
  (l) => getFormatPath(l, "de")
);
const usHomeLink = anchor(
  text("美国地址生成器", "US Address Generator", "米国住所ジェネレーター"),
  (l) => getHomePath(l)
);
const taxFreeLink = anchor(
  text("美国免税州地址生成器", "US Tax-Free Address Generator", "米国免税州住所ジェネレーター"),
  (l) => getTaxFreePath(l)
);
const zipGuideLink = anchor(
  text("ZIP Code 与 Postal Code 区别指南", "ZIP Code vs Postal Code Guide", "ZIP CodeとPostal Codeの違いガイド"),
  (l) => getBlogPath(l, "zip-vs-postal-code")
);

export const batch1BlogPosts: BlogPost[] = [
  /* ===================== 1. TAIWAN ===================== */
  {
    slug: "taiwan-address-format-guide",
    publishedAt: "2026-12-29",
    heroImage: "/images/blog/tw-address-comparison.svg",
    title: text(
      "台湾地址怎么写？3+3 邮递区号、中文与英文地址写法与表单填写指南",
      "Taiwan Address Format Guide: 3+3 Postal Code, English Order & Form Fields",
      "台湾住所の書き方ガイド：3+3郵便番号・英語表記・国際フォーム入力方法"
    ),
    description: text(
      "详解台湾地址的中文由大到小与英文由小到大顺序、中华邮政 3 码与 3+3 码邮递区号规则、路/段/巷/弄英文缩写对照及国际电商表单完整填法。",
      "Learn how to write Taiwan addresses in Traditional Chinese and English, understand 3-digit vs 3+3 postal codes, standard street abbreviations (Sec., Ln., Aly., No.), and map fields cleanly into international forms.",
      "台湾住所の繁体字（大→小）と英語（小→大）の語順、3桁・3+3桁郵便番号ルール、道路略称、海外通販フォーム入力手順を実例付きで詳しく解説します。"
    ),
    toolCta: relatedLink(
      text("台湾地址生成器（支持繁體/英文一键切换）", "Taiwan Address Generator (Chinese & English)", "台湾住所ジェネレーター（繁体字・英語切替）"),
      text("按台北、新北、台中、高雄等县市生成含邮递区号与手机号的规范台湾地址，支持一键切英文。", "Generate structured Taiwan addresses with 3/5/6-digit postal codes and instant Chinese/English toggle.", "台北・新北・台中・高雄などの構造化台湾住所を即生成し、繁体字と英語をワンクリック切替できます。"),
      (l) => getCountryPath(l, "tw")
    ),
    sections: [
      {
        id: "tw-order",
        heading: text(
          "台湾地址标准结构：中文由大到小 vs 英文由小到大",
          "Taiwan Address Order: Big-to-Small in Chinese vs Small-to-Big in English",
          "台湾住所の基本順序：繁体字（大→小）と英語（小→大）の違い"
        ),
        paragraphs: {
          zh: [
            `填写台湾地址时，最核心的区别在于<strong>语言不同、书写顺序完全相反</strong>。本地中文表单与中华邮政寄件统一采用「由大到小」：<code>邮递区号 + 县市 + 乡镇市区 + 路/街 + 段 + 巷 + 弄 + 号 + 楼</code>；而海外电商、信用卡账单或国际快递要求填写英文时，则要严格反转为「由小到大」，把门牌号与路名放在最前面，把县市、邮递区号与 <code>Taiwan</code> 放在最后。`,
            `如果你正在做跨境表单验证或需要即时参考格式，可以直接打开 ${twGenLink.zh}，默认生成繁体中文真实门牌格式，点击结果区的「切换英文」即可 0 延迟对照英文写法。`
          ],
          en: [
            `Taiwan addresses reverse completely depending on language. In Traditional Chinese (used for domestic shipping and local sites), the order runs from largest unit to smallest: <code>Postal Code + City/County + District + Road/Street + Section + Lane + Alley + Number + Floor</code>. In English (required by overseas stores, Stripe/PayPal billing, and international couriers), the order flips from smallest unit to largest, ending with City/County, Postal Code, and <code>Taiwan</code>.`,
            `To inspect bilingual pairs side by side while testing checkout forms, open the ${twGenLink.en} and switch any generated Taiwan record between Traditional Chinese and English in one click.`
          ],
          ja: [
            `台湾の住所は言語によって語順が真逆になります。繁体字では日本と同様に「郵便番号 → 県市 → 区 → 路/街・段・巷・弄・号」の大きい順で書きますが、海外ECや国際配送の英語表記では「号・路・段 → 区 → 県市 → 郵便番号 → Taiwan」の小さい順に反転させます。`,
            `実際のフォーム確認では ${twGenLink.ja} を使うと、繁体字と英語表記の対応をワンクリックで確認できます。`
          ]
        },
        image: {
          src: "/images/blog/tw-address-comparison.svg",
          alt: text(
            "台湾地址中文由大到小与英文由小到大顺序及 3+3 邮递区号结构对比图",
            "Visual comparison of Taiwan address order in Chinese vs English and 3+3 postal code breakdown",
            "台湾住所の繁体字と英語の語順比較および3+3桁郵便番号の構造図"
          ),
          caption: text(
            "图 1：台湾地址中英文写法顺序对照与 3+3 邮递区号结构拆解",
            "Figure 1: Side-by-side Taiwan Chinese vs English address order and 3+3 postal code structure",
            "図1：台湾住所の繁体字・英語の語順比較と3+3桁郵便番号の内訳"
          )
        }
      },
      {
        id: "tw-postcode",
        heading: text(
          "台湾邮递区号怎么填？3 码、3+2 码与 3+3 码规则对照",
          "Taiwan Postal Codes Explained: 3-Digit, 3+2, and 3+3 Rules",
          "台湾の郵便番号ルール：3桁・3+2桁・3+3桁の使い分け"
        ),
        paragraphs: {
          zh: [
            `中华邮政自 2020 年起全面推行<strong>「3+3 码（6 位）邮递区号」</strong>，用来取代旧版 3+2 码（5 位）。不过在日常网站填表里，<strong>前 3 码决定行政区（如信义区 110、大安区 106、西屯区 407）</strong>，后 3 码代表更精细的投递路段。`,
            `不同网站的校验规则差异很大：部分旧系统只接受 3 码或 5 码，而较新的物流和跨境支付系统支持 6 码（3+3）。填表时如果 6 码被提示「邮编格式错误」，只需保留前 3 码（或核对表内对应 5 码）即可顺利通过，绝不要在前面乱补 0。若要系统对比各国邮编位数与字段命名差异，可延伸阅读 ${zipGuideLink.zh}。`
          ],
          en: [
            `Chunghwa Post rolled out the <strong>3+3 (6-digit) postal code</strong> system in 2020 to replace legacy 3+2 (5-digit) codes. The <strong>first 3 digits identify the township or urban district</strong> (for example, <code>110</code> for Xinyi District or <code>106</code> for Da'an District), while the trailing 3 digits pinpoint the exact delivery segment.`,
            `International checkout validators vary widely: older forms sometimes cap Taiwan ZIP fields at 3 or 5 digits, whereas newer carriers accept 6 digits. If a 6-digit code is rejected, trim it cleanly to the 3-digit district prefix—never pad leading zeros. For a broader look at how global postal inputs differ from US ZIP fields, see our ${zipGuideLink.en}.`
          ],
          ja: [
            `中華郵政は2020年から従来の3+2桁（5桁）に代わり<strong>3+3桁（6桁）郵便番号</strong>を導入しています。先頭3桁が行政区（信義区110、大安区106など）を表し、後ろ3桁が配達区域を示します。`,
            `海外サイトによっては3桁または5桁までしか受け付けないフォームもあるため、6桁がエラーになる場合は先頭3桁のみ入力するのが最も安全です。各国の郵便番号仕様の違いは ${zipGuideLink.ja} でも整理しています。`
          ]
        },
        table: {
          headers: {
            zh: ["主要县市", "英文名称", "常见 3 码区间", "代表区域示例"],
            en: ["City / County", "English Name", "3-Digit Range", "Sample Districts"],
            ja: ["主要県市", "英語表記", "3桁番号帯", "代表エリア例"]
          },
          rows: {
            zh: [
              ["臺北市", "Taipei City", "100 – 116", "中正区 100 · 大安区 106 · 信义区 110 · 士林区 111"],
              ["新北市", "New Taipei City", "207 – 253", "板桥区 220 · 中和区 235 · 新庄区 242 · 淡水区 251"],
              ["桃園市", "Taoyuan City", "320 – 338", "中坜区 320 · 桃园区 330 · 龟山区 333"],
              ["臺中市", "Taichung City", "400 – 439", "西区 403 · 北区 404 · 西屯区 407 · 南屯区 408"],
              ["臺南市", "Tainan City", "700 – 745", "中西区 700 · 东区 701 · 安平区 708 · 永康区 710"],
              ["高雄市", "Kaohsiung City", "800 – 852", "新兴区 800 · 苓雅区 802 · 左营区 813 · 凤山区 830"]
            ],
            en: [
              ["Taipei City", "Taipei City", "100 – 116", "Zhongzheng 100, Da'an 106, Xinyi 110, Shilin 111"],
              ["New Taipei City", "New Taipei City", "207 – 253", "Banqiao 220, Zhonghe 235, Xinzhuang 242, Tamsui 251"],
              ["Taoyuan City", "Taoyuan City", "320 – 338", "Zhongli 320, Taoyuan 330, Guishan 333"],
              ["Taichung City", "Taichung City", "400 – 439", "West 403, North 404, Xitun 407, Nantun 408"],
              ["Tainan City", "Tainan City", "700 – 745", "West Central 700, East 701, Anping 708, Yongkang 710"],
              ["Kaohsiung City", "Kaohsiung City", "800 – 852", "Xinxing 800, Lingya 802, Zuoying 813, Fengshan 830"]
            ],
            ja: [
              ["台北市", "Taipei City", "100 – 116", "中正区 100・大安区 106・信義区 110・士林区 111"],
              ["新北市", "New Taipei City", "207 – 253", "板橋区 220・中和区 235・新荘区 242・淡水区 251"],
              ["桃園市", "Taoyuan City", "320 – 338", "中壢区 320・桃園区 330・亀山区 333"],
              ["台中市", "Taichung City", "400 – 439", "西区 403・北区 404・西屯区 407・南屯区 408"],
              ["台南市", "Tainan City", "700 – 745", "中西区 700・東区 701・安平区 708・永康区 710"],
              ["高雄市", "Kaohsiung City", "800 – 852", "新興区 800・苓雅区 802・左営区 813・鳳山区 830"]
            ]
          }
        }
      },
      {
        id: "tw-abbreviations",
        heading: text(
          "台湾英文地址路名缩写与楼层写法（Sec. / Ln. / Aly. / No. / F）",
          "Standard English Street Abbreviations in Taiwan (Sec., Ln., Aly., No., F)",
          "台湾英語住所の標準略称（Sec. / Ln. / Aly. / No. / F）"
        ),
        paragraphs: {
          zh: [
            `台湾街道层级的细分程度比欧美国家更高，常见「路 + 段 + 巷 + 弄 + 号 + 楼 + 室」多达 7 层。翻译为英文时必须严格遵循中华邮政的通用缩写与从细到粗排序，否则国际快递分拣很容易出错。`,
            `特别注意<strong>「之几」（例如 148-43 号 或 10 樓之 2）</strong>：楼层之几写作 <code>10F.-2</code> 或 <code>10F-2</code>，门牌之几直接用连字符写成 <code>No. 148-43</code>；地下层写作 <code>B1</code>。`
          ],
          en: [
            `Taiwanese urban addresses can include up to seven granular layers (Road, Section, Lane, Alley, Number, Floor, Room). Standard Chunghwa Post abbreviations keep the English line concise while remaining unambiguous to customs and carriers.`,
            `Pay special attention to sub-numbers (「之」): write sub-floor units as <code>10F.-2</code> (or <code>10F-2</code>), hyphenated door numbers as <code>No. 148-43</code>, and basement levels as <code>B1</code>.`
          ],
          ja: [
            `台湾の都市部住所は「路・段・巷・弄・号・楼・室」と細かく分かれるため、英語変換時は中華郵政の標準略称を使い、細かい単位から順に並べます。`,
            `枝番（「之」）は「10楼之2」なら <code>10F-2</code>、番地の枝番は <code>No. 148-43</code> のようにハイフンで表記します。`
          ]
        },
        bullets: {
          zh: [
            "路 / 街 / 大道：Road (Rd.) / Street (St.) / Boulevard (Blvd.)",
            "段（如复兴南路二段）：Section → Sec. 2, Fuxing S. Rd.",
            "巷 / 弄：Lane (Ln.) / Alley (Aly.)，写在门牌号之后、主干道之前",
            "号 / 楼 / 室：No. / F (或 Fl.) / Rm.，例如 5F., No. 273",
            "区 / 乡 / 镇：District (Dist.) / Township"
          ],
          en: [
            "Road / Street / Boulevard: Rd. / St. / Blvd.",
            "Section (段): Sec. (e.g., Sec. 2, Fuxing S. Rd.)",
            "Lane (巷) & Alley (弄): Ln. & Aly., placed after No. and before the main road",
            "Number / Floor / Room: No. / F (or Fl.) / Rm. (e.g., 5F., No. 273)",
            "District / Township: Dist. / Township"
          ],
          ja: [
            "路 / 街 / 大道：Rd. / St. / Blvd.",
            "段：Sec.（例：Sec. 2, Fuxing S. Rd.）",
            "巷 / 弄：Ln. / Aly.（No.の後、大通り名の前に配置）",
            "号 / 楼 / 室：No. / F / Rm.（例：5F., No. 273）",
            "区 / 郷鎮：Dist. / Township"
          ]
        }
      },
      {
        id: "tw-form-mapping",
        heading: text(
          "国际电商与海外网站台湾地址表单字段对照表",
          "How to Fill International Checkout Forms with a Taiwan Address",
          "海外EC・英語フォームへの台湾住所入力マッピング表"
        ),
        paragraphs: {
          zh: [
            `使用 Amazon、Shopify、Apple、PayPal 或海外 SaaS 服务时，通常需要把一条台湾地址拆进 5–6 个独立输入框。下面以 <code>106 臺北市大安區復興南路二段273號</code> 为例，给出最稳妥的字段拆分方案；更多格式细节也可查阅 ${twFmtLink.zh}。如果同套结账表单还需要一并测试北美主流程，可配合 ${usHomeLink.zh} 或 ${taxFreeLink.zh} 对照验证州/省必填逻辑。`
          ],
          en: [
            `Checkout forms on Amazon, Shopify, Apple, or SaaS billing portals split an address into 5–6 fields. Below is the cleanest way to map <code>106 臺北市大安區復興南路二段273號</code> into standard English inputs (also see the ${twFmtLink.en}). If your QA suite tests US billing flows alongside Taiwan, compare state-field validation with the ${usHomeLink.en} or ${taxFreeLink.en}.`
          ],
          ja: [
            `AmazonやShopifyなどの海外フォームでは住所を5〜6項目に分けて入力します。<code>106 臺北市大安區復興南路二段273號</code> を例にした安全な入力対応表です（詳細は ${twFmtLink.ja} も参照）。米国向けフォームと並行検証する場合は ${usHomeLink.ja} や ${taxFreeLink.ja} とも見比べられます。`
          ]
        },
        table: {
          headers: {
            zh: ["国际表单字段", "填写规则", "英文示例", "中文表单示例"],
            en: ["Form Field", "What to Enter", "English Example", "Chinese Example"],
            ja: ["フォーム項目", "入力ルール", "英語入力例", "繁体字入力例"]
          },
          rows: {
            zh: [
              ["Country / Region", "选择 Taiwan", "Taiwan", "台灣"],
              ["Address Line 1", "号、巷、弄、段、路名", "No. 273, Sec. 2, Fuxing S. Rd.", "復興南路二段273號"],
              ["Address Line 2", "楼层、室号或区名（可选）", "Da'an Dist.", "大安區"],
              ["City", "填直辖市或县市名", "Taipei City", "臺北市"],
              ["State / Province", "若非必填可留空，必填则同 City", "Taipei", "臺北市"],
              ["Postal / ZIP Code", "填 3 码、5 码或 3+3 码", "106", "106"]
            ],
            en: [
              ["Country / Region", "Select Taiwan", "Taiwan", "台灣"],
              ["Address Line 1", "Door number, lane/alley, section, road", "No. 273, Sec. 2, Fuxing S. Rd.", "復興南路二段273號"],
              ["Address Line 2", "Floor/room or district (optional)", "Da'an Dist.", "大安區"],
              ["City", "Municipality or county name", "Taipei City", "臺北市"],
              ["State / Province", "Leave blank if optional, else repeat City", "Taipei", "臺北市"],
              ["Postal / ZIP Code", "3-digit, 5-digit, or 6-digit code", "106", "106"]
            ],
            ja: [
              ["Country / Region", "Taiwan を選択", "Taiwan", "台灣"],
              ["Address Line 1", "号・巷・弄・段・路名", "No. 273, Sec. 2, Fuxing S. Rd.", "復興南路二段273號"],
              ["Address Line 2", "階数・部屋番号または区名", "Da'an Dist.", "大安區"],
              ["City", "直轄市または県市名", "Taipei City", "臺北市"],
              ["State / Province", "任意なら空欄、必須なら市名", "Taipei", "臺北市"],
              ["Postal / ZIP Code", "3桁・5桁・6桁のいずれか", "106", "106"]
            ]
          }
        }
      },
      {
        id: "tw-samples",
        heading: text(
          "台北、新北、台中、高雄 4 个代表性中英双语地址样例",
          "4 Real-Format Bilingual Taiwan Address Examples (Taipei, New Taipei, Taichung, Kaohsiung)",
          "台北・新北・台中・高雄の4都市 繁体字＆英語住所サンプル"
        ),
        paragraphs: {
          zh: [
            `以下 4 组样例覆盖台湾北中南四大主要都会区，均符合本地真实街道与邮递区号配对规则，可用于表单验证、地址解析与 UI 排版测试：`
          ],
          en: [
            `These four examples span northern, central, and southern Taiwan with authentic road names and matching postal codes for UI and form-validation testing:`
          ],
          ja: [
            `台湾の北・中・南部を代表する4都市の実在道路形式サンプルです。UI表示テストやバリデーション検証にご活用ください。`
          ]
        },
        codeBlock: text(
          `【台北 · 台北市大安区】\n中文：106 臺北市大安區復興南路二段273號\n英文：No. 273, Sec. 2, Fuxing S. Rd., Da'an Dist., Taipei City 106, Taiwan\n\n【新北 · 新北市板桥区】\n中文：220 新北市板橋區縣民大道二段7號\n英文：No. 7, Sec. 2, Xianmin Blvd., Banqiao Dist., New Taipei City 220, Taiwan\n\n【台中 · 台中市西屯区】\n中文：40762 臺中市西屯區西屯路三段148-43號\n英文：No. 148-43, Sec. 3, Xitun Rd., Xitun Dist., Taichung City 40762, Taiwan\n\n【高雄 · 高雄市左营区】\n中文：813 高雄市左營區博愛二路777號\n英文：No. 777, Bo'ai 2nd Rd., Zuoying Dist., Kaohsiung City 813, Taiwan`,
          `[Taipei — Da'an Dist.]\nZH: 106 臺北市大安區復興南路二段273號\nEN: No. 273, Sec. 2, Fuxing S. Rd., Da'an Dist., Taipei City 106, Taiwan\n\n[New Taipei — Banqiao Dist.]\nZH: 220 新北市板橋區縣民大道二段7號\nEN: No. 7, Sec. 2, Xianmin Blvd., Banqiao Dist., New Taipei City 220, Taiwan\n\n[Taichung — Xitun Dist.]\nZH: 40762 臺中市西屯區西屯路三段148-43號\nEN: No. 148-43, Sec. 3, Xitun Rd., Xitun Dist., Taichung City 40762, Taiwan\n\n[Kaohsiung — Zuoying Dist.]\nZH: 813 高雄市左營區博愛二路777號\nEN: No. 777, Bo'ai 2nd Rd., Zuoying Dist., Kaohsiung City 813, Taiwan`,
          `【台北・大安区】\n繁体字：106 臺北市大安區復興南路二段273號\n英語　：No. 273, Sec. 2, Fuxing S. Rd., Da'an Dist., Taipei City 106, Taiwan\n\n【新北・板橋区】\n繁体字：220 新北市板橋區縣民大道二段7號\n英語　：No. 7, Sec. 2, Xianmin Blvd., Banqiao Dist., New Taipei City 220, Taiwan\n\n【台中・西屯区】\n繁体字：40762 臺中市西屯區西屯路三段148-43號\n英語　：No. 148-43, Sec. 3, Xitun Rd., Xitun Dist., Taichung City 40762, Taiwan\n\n【高雄・左営区】\n繁体字：813 高雄市左營區博愛二路777號\n英語　：No. 777, Bo'ai 2nd Rd., Zuoying Dist., Kaohsiung City 813, Taiwan`
        )
      },
      {
        id: "tw-pitfalls",
        heading: text(
          "填写台湾地址最容易踩的 5 个常见错误",
          "5 Common Mistakes When Entering a Taiwan Address",
          "台湾住所入力でよくある5つのミス"
        ),
        paragraphs: {
          zh: [
            `在实际表单测试和跨境收货中，绝大多数报错都集中在下面这几个细节：`
          ],
          en: [
            `Most validation errors and delivery delays stem from five recurring pitfalls:`
          ],
          ja: [
            `海外サイトでのエラーや配送遅延の多くは、次の5点に集中しています。`
          ]
        },
        bullets: {
          zh: [
            "中英文顺序混写：英文表单里把 Taipei City 写在第一行、门牌号写在最后，会导致海外系统地址校验失败。",
            "硬凑 5 位邮编在前面补 0：把台北 106 写成 00106 是错误的，3 码或查准 3+3 码（6 位）才是规范写法。",
            "漏写「段（Sec.）」：台湾主干道常跨越多个行政区（如忠孝东路一段到七段），漏写段数极易定位错区。",
            "区名与市名重复或遗漏：台北市与新北市相邻且部分路名相似，英文栏务必同时写明 Dist. 与 City。",
            "手机号多写前导 0：国际格式带 +886 时须去掉本地 09xx 的 0，写为 +886 912-345-678。"
          ],
          en: [
            "Mixing Chinese order into English fields: putting Taipei City in Address Line 1 breaks automated address parsers.",
            "Padding zeros onto 3-digit codes: never write 00106 for 106; use 3 digits or the true 5/6-digit code.",
            "Dropping the Section (Sec.): major avenues run across several districts, so omitting Sec. points to the wrong area.",
            "Omitting District: always pair Dist. with City (e.g., Xinyi Dist., Taipei City).",
            "Keeping the leading 0 in +886 numbers: drop the domestic 0 from 09xx and format as +886 912-345-678."
          ],
          ja: [
            "英語フォームに繁体字順のまま入力してしまう（番地・路名を先頭に置く必要あり）。",
            "3桁郵便番号の前に 0 を足して5桁化する誤り（106 は 106 または正しい5/6桁を使う）。",
            "「段（Sec.）」の省略：同じ通り名でも段が違うと別の区になるケースが多い。",
            "区名（Dist.）の記入漏れ：市名とセットで明記する。",
            "国際電話番号 +886 の直後に 0 を残してしまう（09xx → +886 9xx が正解）。"
          ]
        },
        callout: text(
          "提示：在开发多语言表单校验时，建议对台湾邮编使用正则 ^\\d{3}(\\d{2,3})?$，即可同时兼容 3 码、旧 5 码与现行 3+3（6 码）。",
          "Developer tip: validate Taiwan postal codes with ^\\d{3}(\\d{2,3})?$ to accept 3-digit, legacy 5-digit, and modern 3+3 (6-digit) codes cleanly.",
          "開発者向けヒント：台湾郵便番号の正規表現は ^\\d{3}(\\d{2,3})?$ にすると3桁・5桁・6桁すべてに対応できます。"
        )
      }
    ],
    faqs: [
      {
        question: text("台湾邮递区号填 3 码还是 6 码（3+3）？", "Should I enter 3 digits or 6 digits (3+3) for a Taiwan postal code?", "台湾の郵便番号は3桁と6桁（3+3）のどちらを入力すべきですか？"),
        answer: text("海外电商填 3 码最通用且极少报错；台湾本地网站与现代物流推荐填完整的 3+3（6 码），如果遇到旧表单限制 5 位则填 3+2 码或 3 码。", "3 digits is the most universally accepted fallback on overseas forms; local Taiwan sites and modern carriers accept the full 6-digit (3+3) code.", "海外通販では3桁が最もエラーが少なく汎用的です。台湾国内サイトや最新配送システムでは6桁（3+3）が推奨されます。")
      },
      {
        question: text("台湾英文地址里的「段、巷、弄」分别怎么缩写？", "How do I abbreviate Section, Lane, and Alley in English?", "台湾英語住所の「段・巷・弄」はどう略しますか？"),
        answer: text("段写 Sec.，巷写 Ln.，弄写 Aly.，号写 No.，楼写 F。例如「復興南路二段273號5樓」英文写作 5F., No. 273, Sec. 2, Fuxing S. Rd.。", "Use Sec. for Section (段), Ln. for Lane (巷), Aly. for Alley (弄), No. for Number (号), and F for Floor (楼).", "段は Sec.、巷は Ln.、弄は Aly.、号は No.、楼は F と略記します。")
      },
      {
        question: text("国际表单要求必填 State / Province，台湾应该填什么？", "What should I put in a required State/Province field for Taiwan?", "State / Province が必須の海外フォームでは台湾は何を入力しますか？"),
        answer: text("非必填时建议留空；如果系统强制必填，直接填写对应的直辖市或县市英文名即可（如 Taipei、Taichung、Kaohsiung），不要写不存在的省名。", "Leave it blank when optional; if required, repeat the city or county name (such as Taipei, Taichung, or Kaohsiung).", "任意なら空欄、必須なら Taipei や Taichung などの県市名をそのまま入力します。")
      },
      {
        question: text("台湾手机号国际格式怎么写？", "How is a Taiwan mobile phone number formatted internationally?", "台湾の携帯電話番号の国際表記は？"),
        answer: text("台湾国家区号为 +886，本地手机号以 09 开头共 10 位；写国际格式时去掉首位的 0，格式为 +886 9XX-XXX-XXX。", "Taiwan's country code is +886. Drop the leading 0 from the 10-digit 09xx mobile number to write +886 9XX-XXX-XXX.", "国番号は +886 です。09から始まる10桁番号の先頭0を省き、+886 9XX-XXX-XXX と書きます。")
      },
      {
        question: text("可以在哪里快速获取中英文对照的规范台湾测试地址？", "Where can I generate bilingual Taiwan test addresses quickly?", "繁体字と英語対応の台湾テスト住所はどこで生成できますか？"),
        answer: text("可直接使用本站台湾地址生成器，支持按六大都会区筛选，默认输出繁体中文并支持一键 0 延迟切换英文。", "Use the Taiwan Address Generator on US Address Tool to filter by major municipalities and toggle between Traditional Chinese and English instantly.", "当サイトの台湾住所ジェネレーターで主要都市別に生成でき、繁体字と英語をワンクリックで切り替えられます。")
      }
    ],
    relatedLinks: [
      relatedLink(
        text("台湾地址生成器", "Taiwan Address Generator", "台湾住所ジェネレーター"),
        text("在线生成含 3/5/6 位邮递区号的繁英双语台湾地址。", "Generate bilingual Taiwan addresses with 3/5/6-digit postal codes.", "繁体字・英語切替対応の台湾住所を即座に生成します。"),
        (l) => getCountryPath(l, "tw")
      ),
      relatedLink(
        text("新加坡地址填写指南", "Singapore Address Format Guide", "シンガポール住所の書き方"),
        text("对比同属亚太高频跨境地区的新加坡 6 位邮编与 Block/Unit 规则。", "Compare with Singapore's 6-digit postal code and Block/Unit rules.", "同じアジア圏のシンガポール6桁郵便番号ルールを比較できます。"),
        (l) => getBlogPath(l, "singapore-address-format-guide")
      ),
      relatedLink(
        text("日本地址格式指南", "Japan Address Format Guide", "日本の住所フォーマット解説"),
        text("延伸对比同属东亚「由大到小」与英文反转顺序的日本地址规则。", "Compare Taiwan with Japan's prefecture-first order and English reversal rules.", "同じ東アジアの大きい順・英語反転ルールを持つ日本住所も比較できます。"),
        (l) => getBlogPath(l, "japan-address-format")
      )
    ]
  },

  /* ===================== 2. SINGAPORE ===================== */
  {
    slug: "singapore-address-format-guide",
    publishedAt: "2026-12-29",
    heroImage: "/images/blog/sg-address-comparison.svg",
    title: text(
      "新加坡地址怎么写？6 位邮编、Block/Unit 门牌格式与国际表单填写指南",
      "Singapore Address Format Guide: 6-Digit Postal Code, Block/Unit & Form Fields",
      "シンガポール住所の書き方ガイド：6桁郵便番号・Block/Unit・国際フォーム入力"
    ),
    description: text(
      "全面解析新加坡地址为什么没有州/省、6 位 Postal Code 的 Sector 分区规律、Blk 栋号与 #Floor-Unit 单元号写法，以及国际电商表单必填栏位对照表。",
      "Understand Singapore's city-state address structure, 6-digit postal code sector rules, HDB Block and #Floor-Unit notation, and how to fill State/City fields on international checkout forms.",
      "都市国家シンガポールの住所構造、6桁郵便番号のセクター規則、Blk棟番号と#階-部屋番号の読み方、海外通販フォームの入力方法を実例付きで解説します。"
    ),
    toolCta: relatedLink(
      text("新加坡地址生成器（6 位真实邮编）", "Singapore Address Generator (6-Digit Postal Code)", "シンガポール住所ジェネレーター（6桁郵便番号）"),
      text("按中区、东区、北区、东北区、西区在线生成规范新加坡地址与 +65 手机号格式。", "Generate real-format Singapore addresses across all 5 regions with valid 6-digit postal codes and +65 phone format.", "5エリア別に実在形式のシンガポール住所・6桁郵便番号・+65電話番号をオンライン生成できます。"),
      (l) => getCountryPath(l, "sg")
    ),
    sections: [
      {
        id: "sg-structure",
        heading: text(
          "新加坡地址为什么没有「省/州」？标准 3 行结构解析",
          "Why Singapore Has No State Field: The Standard 3-Line Structure",
          "シンガポール住所に州・都道府県がない理由と基本3行構造"
        ),
        paragraphs: {
          zh: [
            `新加坡是高度集约的城邦国家，<strong>全国只有一个城市层级，不存在省（Province）或州（State）</strong>。新加坡邮政（SingPost）采用极为高效的「建筑级 6 位邮编」制度，绝大部分地址只需 2–3 行即可精准定位到具体楼栋与单元：`,
            `第一行写 <code>栋号（Blk）+ 街道名</code>，第二行写 <code>#楼层-单元号</code>（商铺/写字楼可附大厦名称），最后一行固定为 <code>Singapore + 6 位数字邮编</code>。需要直接测试各区真实门牌样式时，可打开 ${sgGenLink.zh} 一键生成并复制。`
          ],
          en: [
            `Because Singapore is a compact city-state, <strong>there is no state, province, or prefecture tier</strong>. SingPost's building-level 6-digit postal code system lets almost any address resolve in just two or three crisp lines.`,
            `Line 1 holds the <code>Block (Blk) or house number + street name</code>, Line 2 holds <code>#Floor-Unit</code> (and optional building name), and the final line is always <code>Singapore + 6-digit Postal Code</code>. You can inspect live regional samples directly in the ${sgGenLink.en}.`
          ],
          ja: [
            `シンガポールは都市国家のため、<strong>州や都道府県に相当する階層がありません</strong>。SingPostの建物単位6桁郵便番号により、わずか2〜3行で正確に建物を特定できます。`,
            `1行目に棟番号と通り名、2行目に <code>#階-部屋番号</code>（任意でビル名）、最終行に <code>Singapore + 6桁郵便番号</code> を記載します。実例確認には ${sgGenLink.ja} をご活用ください。`
          ]
        },
        image: {
          src: "/images/blog/sg-address-comparison.svg",
          alt: text(
            "新加坡 6 位邮编 Sector 分区拆解与 Block/Unit 国际表单栏位对照图",
            "Diagram showing Singapore 6-digit postal code sector breakdown and international checkout form field mapping",
            "シンガポール6桁郵便番号のセクター内訳と海外フォーム入力対応図"
          ),
          caption: text(
            "图 1：新加坡 6 位邮编一楼一码规律与国际表单字段填写对照",
            "Figure 1: Singapore 6-digit postal code breakdown and international form mapping",
            "図1：シンガポール6桁郵便番号の構造と海外フォーム入力マッピング"
          )
        }
      },
      {
        id: "sg-postcode",
        heading: text(
          "新加坡 6 位邮政编码（Postal Code）规则与 Sector 分区表",
          "Singapore 6-Digit Postal Code Rules & Sector Table",
          "シンガポール6桁郵便番号のルールとセクター一覧表"
        ),
        paragraphs: {
          zh: [
            `新加坡 6 位邮编是全球最精密的编码体系之一，采用<strong>「2 位区域码（Postal Sector）+ 4 位投递点（Delivery Point）」</strong>结构，几乎做到<strong>一栋楼一个专属邮编</strong>。`,
            `尤其有趣的是组屋（HDB）编码规律：如果栋号是 <code>Blk 266</code>，邮编后三位往往就是 <code>266</code>（例如 <code>540266</code>）。此外，中央商业区（01–08）以 <strong>0 开头</strong>，在 Excel 或表单里务必作为文本保留前导 0，切勿存成 5 位数字。想进一步对比新加坡 6 位 Postal Code 与美国 5 位 ZIP Code 的表单差异，可查看 ${zipGuideLink.zh}。`
          ],
          en: [
            `Singapore's 6-digit code consists of a <strong>2-digit Postal Sector (01–82) plus a 4-digit Delivery Point</strong>, effectively assigning almost every commercial tower or HDB block its own unique code.`,
            `For many HDB blocks, the final three digits even mirror the block number (for example, <code>Blk 266</code> pairs with <code>540266</code>). Crucially, Central Business District codes (<code>01xxxx–08xxxx</code>) begin with a <strong>leading zero</strong>—always store postal codes as strings so Excel or numeric inputs never strip the <code>0</code>. See our ${zipGuideLink.en} to compare Singapore's 6-digit code against US 5-digit ZIP fields.`
          ],
          ja: [
            `シンガポールの6桁郵便番号は<strong>先頭2桁のセクター番号（01〜82）＋後ろ4桁の建物コード</strong>で構成され、ほぼ1棟ごとに固有番号が割り当てられています。`,
            `特に中心部（01〜08）は<strong>0始まり</strong>のため、システムや表計算ソフトで数値扱いして先頭の0が消えないよう文字列として扱うことが重要です。米国5桁ZIPとの仕様差は ${zipGuideLink.ja} で詳しく解説しています。`
          ]
        },
        table: {
          headers: {
            zh: ["前 2 位 Sector", "所属大片区", "代表地标与街道", "6 位邮编示例"],
            en: ["2-Digit Sector", "Region", "Key Landmarks / Streets", "Sample Code"],
            ja: ["先頭2桁", "エリア", "主な地名・通り", "郵便番号例"]
          },
          rows: {
            zh: [
              ["01 – 08", "中区 CBD", "莱佛士坊、滨海湾、丹戎巴葛、牛车水", "058416 / 082001"],
              ["13 – 16", "中南/西南", "纬壹科技城、女皇镇、红山", "138617 / 159964"],
              ["22 – 23", "中区核心商圈", "乌节路 Orchard Road、索美塞", "238839 / 238871"],
              ["38 – 46", "东区", "芽笼、巴耶利峇、勿洛、马林百列", "409051 / 467360"],
              ["52 – 56", "东北/东部", "淡滨尼、盛港、榜鹅、宏茂桥", "529510 / 540266"],
              ["60 – 68", "西区", "裕廊东、金文泰、蔡厝港、武吉巴督", "608549 / 689715"],
              ["72 – 76", "北区", "兀兰、义顺、三巴旺", "730900 / 768019"]
            ],
            en: [
              ["01 – 08", "Central CBD", "Raffles Place, Marina Bay, Tanjong Pagar, Chinatown", "058416 / 082001"],
              ["13 – 16", "Central South", "one-north, Queenstown, Bukit Merah", "138617 / 159964"],
              ["22 – 23", "Orchard Core", "Orchard Road, Somerset, River Valley", "238839 / 238871"],
              ["38 – 46", "East Region", "Geylang, Paya Lebar, Bedok, Marine Parade", "409051 / 467360"],
              ["52 – 56", "North-East / East", "Tampines, Sengkang, Punggol, Ang Mo Kio", "529510 / 540266"],
              ["60 – 68", "West Region", "Jurong East, Clementi, Choa Chu Kang, Bukit Batok", "608549 / 689715"],
              ["72 – 76", "North Region", "Woodlands, Yishun, Sembawang", "730900 / 768019"]
            ],
            ja: [
              ["01 – 08", "中心部 CBD", "ラッフルズ・プレイス、マリーナベイ、タンジョン・パガー", "058416 / 082001"],
              ["13 – 16", "中南部", "ワン・ノース、クイーンズタウン", "138617 / 159964"],
              ["22 – 23", "オーチャード", "オーチャード・ロード、サマセット", "238839 / 238871"],
              ["38 – 46", "東部", "ゲイラン、パヤ・レバー、ベドック", "409051 / 467360"],
              ["52 – 56", "北東・東部", "タンピネス、センカン、アン・モ・キオ", "529510 / 540266"],
              ["60 – 68", "西部", "ジュロン・イースト、クレメンティ", "608549 / 689715"],
              ["72 – 76", "北部", "ウッドランズ、イーシュン", "730900 / 768019"]
            ]
          }
        }
      },
      {
        id: "sg-block-unit",
        heading: text(
          "Blk（Block 栋号）与 #Floor-Unit（楼层-单元号）怎么读、怎么填？",
          "Reading & Writing Blk (Block) and #Floor-Unit Notation",
          "Blk（棟番号）と #階-部屋番号（#Floor-Unit）の読み方と書き方"
        ),
        paragraphs: {
          zh: [
            `新加坡绝大多数居民楼（HDB 组屋与公寓 Condo）及商业综合体都会在地址里使用 <strong><code>#XX-YYY</code></strong> 记法：<code>#</code> 后第一组 2 位数字是<strong>楼层</strong>，连字符后的数字是<strong>单元/房间号</strong>。地下楼层则以 <code>#B1-12</code>（地下一层 12 号铺）表示。`,
            `如果目标网站禁止输入特殊符号 <code>#</code>，可以安全改写为 <code>Unit 08-142</code> 或 <code>Level 08 Unit 142</code>，当地快递员与系统都能准确识别。`
          ],
          en: [
            `Most HDB flats, condominiums, and shopping malls in Singapore use the compact <strong><code>#XX-YYY</code></strong> format: the first two digits after <code>#</code> indicate the <strong>floor level</strong>, and the digits after the hyphen indicate the <strong>unit number</strong>. Basements use <code>#B1-12</code>.`,
            `If a legacy website blocks the <code>#</code> symbol in Address Line 2, rewrite it cleanly as <code>Unit 08-142</code>—both SingPost and couriers parse it without issue.`
          ],
          ja: [
            `シンガポールの住宅や商業施設では <strong><code>#XX-YYY</code></strong> 表記が標準です。<code>#</code> の後ろが階数、ハイフンの後ろが部屋番号を表し、地下1階は <code>#B1-12</code> のように書きます。`,
            `フォームで <code>#</code> 記号が入力不可の場合は <code>Unit 08-142</code> と書き換えれば問題なく通ります。`
          ]
        }
      },
      {
        id: "sg-street-suffixes",
        heading: text(
          "新加坡常见街道后缀（Rd / Ave / Lorong / Jalan）速查与表单建议",
          "Common Singapore Street Suffixes (Rd, Ave, Lorong, Jalan) & Validation Tips",
          "シンガポール特有の英語・マレー語通り名略称（Rd / Lorong / Jalan）早見表"
        ),
        paragraphs: {
          zh: [
            `新加坡作为多元文化城邦，街道命名同时融合了<strong>英文通名</strong>与<strong>马来语地名词</strong>。在阅读当地地址或填写国际电商表单时，认清常见缩写与马来语前缀能有效避免拼写错误、重复缩写或误判成城市名。`,
            `一般来说，如果表单长度充足，<strong>优先使用官方完整拼写</strong>（如 <code>Orchard Road</code>、<code>Tampines Avenue 4</code>）；只有遇到字数上限（常见 35 字符以内）时，再采用新加坡邮政认可的标准缩写。`
          ],
          en: [
            `Singapore street names blend <strong>English road types</strong> with traditional <strong>Malay geographic prefixes</strong>. Knowing both conventions prevents misspellings, accidental word duplication, or mistaking a road prefix for a district name.`,
            `Whenever the checkout form has enough room, enter the <strong>full official spelling</strong> (such as <code>Orchard Road</code> or <code>Tampines Avenue 4</code>); switch to SingPost-recognized abbreviations only when a form enforces tight character limits (often 35 characters per line).`
          ],
          ja: [
            `シンガポールの通り名には<strong>英語の道路種別</strong>と<strong>マレー語由来の接頭辞</strong>が混在します。両方の略称パターンを知っておくと、綴りミスや入力欄の誤分類を防げます。`,
            `文字数制限に余裕があるフォームでは<strong>正式表記</strong>（<code>Orchard Road</code> など）を使い、35文字制限などがある場合にのみ標準略称へ短縮するのが安全です。`
          ]
        },
        bullets: {
          zh: [
            "Road (Rd) / Avenue (Ave) / Street (St) / Drive (Dr)：最常见干道与组屋区道路，数字紧跟其后（如 Ang Mo Kio Ave 3、Bedok North St 1）。",
            "Walk / Link / Bow / Close / Rise / Crescent (Cres)：新镇住宅区高频后缀，例如 Compassvale Bow、Sengkang East Way，一般保留全拼。",
            "Lorong (Lor)：马来语「巷 / 小路」，常带编号（如 Lorong 6 Toa Payoh、Geylang Lorong 22），切勿误删数字。",
            "Jalan (Jln)：马来语「路 / 大街」，写在路名最前面（如 Jalan Besar、Jalan Bukit Merah），不要再在末尾多加 Road。",
            "Bukit (Bt) / Kampong (Kg) / Tanjong (Tg)：分别意为「山丘 / 村落 / 海岬」（如 Bukit Timah Road、Tanjong Pagar Road），属于正式地名组成部分。"
          ],
          en: [
            "Road (Rd) / Avenue (Ave) / Street (St) / Drive (Dr): core thoroughfares and HDB grids, often numbered (e.g., Ang Mo Kio Ave 3, Bedok North St 1).",
            "Walk / Link / Bow / Close / Rise / Crescent (Cres): common residential estate suffixes (e.g., Compassvale Bow, Fusionopolis Way)—usually kept spelled out.",
            "Lorong (Lor): Malay for lane/alley, frequently numbered (e.g., Lorong 6 Toa Payoh)—always keep the lane number intact.",
            "Jalan (Jln): Malay for road/street, placed at the start of the name (e.g., Jalan Besar)—never append an extra 'Road' at the end.",
            "Bukit (Bt) / Kampong (Kg) / Tanjong (Tg): Malay prefixes meaning hill, village, and cape (e.g., Tanjong Pagar Road)—part of the official street name."
          ],
          ja: [
            "Road (Rd) / Avenue (Ave) / Street (St) / Drive (Dr)：幹線道路や団地通り。番号付き（Ang Mo Kio Ave 3 など）が多い。",
            "Walk / Link / Bow / Close / Crescent (Cres)：住宅地区でよく使われる語尾（例：Compassvale Bow）。基本は省略せず記載。",
            "Lorong (Lor)：マレー語で「路地・小道」（例：Lorong 6 Toa Payoh）。番号を省かないこと。",
            "Jalan (Jln)：マレー語で「通り」（例：Jalan Besar）。語頭に入るため末尾に Road を重複させない。",
            "Bukit (Bt) / Kampong (Kg) / Tanjong (Tg)：丘・村・岬を表す公式地名の一部（例：Tanjong Pagar Road）。"
          ]
        },
        callout: text(
          "开发校验提示：校验新加坡邮编请严格使用正则 ^\\d{6}$（保留字符串前导 0），并对 Address Line 1 允许英文、数字、空格及 - / # 字符，避免拦截合法的 Blk 与 #楼层-单元号写法。",
          "Developer tip: validate Singapore postal codes as strings with ^\\d{6}$ (preserving leading zeros) and allow alphanumeric characters plus spaces, hyphens, slashes, and # in address lines.",
          "開発者向けヒント：シンガポール郵便番号は文字列型で ^\\d{6}$ を検証し、住所欄には英数字とスペース・ハイフン・# 記号を許可しておくと実運用エラーを防げます。"
        )
      },
      {
        id: "sg-form-mapping",
        heading: text(
          "国际网站遇到必填 City / State 时，新加坡地址怎么填？",
          "Mapping a Singapore Address Into Required City & State Form Fields",
          "City / State 必須の海外フォームでのシンガポール住所入力表"
        ),
        paragraphs: {
          zh: [
            `海外电商或账单系统往往按美国模板设计，硬性要求填写 <code>City</code> 甚至 <code>State / Province</code>（这也是很多站同时需要做 ${usHomeLink.zh} 与 ${taxFreeLink.zh} 表单兼容测试的原因）。针对新加坡地址，最通用、过审率最高的拆法如下（更多细节见 ${sgFmtLink.zh}）：`
          ],
          en: [
            `Many checkout forms follow US templates with mandatory <code>City</code> or <code>State</code> inputs (which is why QA teams often test Singapore alongside the ${usHomeLink.en} and ${taxFreeLink.en}). Use the mapping below for highest compatibility (see also the ${sgFmtLink.en}):`
          ],
          ja: [
            `米国仕様の海外フォームでは City や State が必須になることが多いため、QA検証では ${usHomeLink.ja} や ${taxFreeLink.ja} と並べて確認されるケースが一般的です。シンガポール住所で最もエラーが出にくい入力対応は次の通りです（${sgFmtLink.ja} も参照）。`
          ]
        },
        table: {
          headers: {
            zh: ["表单栏位", "推荐填法", "完整示例"],
            en: ["Form Field", "Recommended Value", "Example"],
            ja: ["フォーム項目", "推奨入力", "入力例"]
          },
          rows: {
            zh: [
              ["Country / Region", "选择 Singapore", "Singapore"],
              ["Address Line 1", "栋号/门牌号 + 街道名", "390 Orchard Road"],
              ["Address Line 2", "楼层与单元号 / 大厦名（可选）", "#05-12 Palais Renaissance"],
              ["City", "固定填 Singapore", "Singapore"],
              ["State / Province", "非必填留空；若必填则填 Singapore", "Singapore"],
              ["Postal Code", "固定 6 位纯数字（保留首位 0）", "238871"]
            ],
            en: [
              ["Country / Region", "Select Singapore", "Singapore"],
              ["Address Line 1", "Block or street number + road name", "390 Orchard Road"],
              ["Address Line 2", "Floor-unit and/or building name (optional)", "#05-12 Palais Renaissance"],
              ["City", "Always enter Singapore", "Singapore"],
              ["State / Province", "Leave blank if optional, else Singapore", "Singapore"],
              ["Postal Code", "Exact 6 digits (keep leading zero)", "238871"]
            ],
            ja: [
              ["Country / Region", "Singapore を選択", "Singapore"],
              ["Address Line 1", "棟番号/番地 + 通り名", "390 Orchard Road"],
              ["Address Line 2", "階・部屋番号 / ビル名（任意）", "#05-12 Palais Renaissance"],
              ["City", "常に Singapore と入力", "Singapore"],
              ["State / Province", "任意なら空欄、必須なら Singapore", "Singapore"],
              ["Postal Code", "6桁の数字（先頭0を保持）", "238871"]
            ]
          }
        }
      },
      {
        id: "sg-samples",
        heading: text(
          "新加坡 4 大区域真实格式地址样例（中区 / 乌节 / 东北 / 西区）",
          "4 Real-Format Singapore Address Examples Across Regions",
          "シンガポール4エリアの実在形式住所サンプル"
        ),
        paragraphs: {
          zh: [
            `以下 4 条样例覆盖市中心 0 开头邮编、核心商圈与住宅区，可直接用于电商结账与地址校验测试：`
          ],
          en: [
            `These four examples cover leading-zero CBD codes, Orchard commercial addresses, and suburban estates:`
          ],
          ja: [
            `0始まりのCBDエリアから商業地区・住宅エリアまで網羅した4つの実例です。`
          ]
        },
        codeBlock: text(
          `【中区 CBD · 0 开头邮编】\n1 Tanjong Pagar Road, Singapore 082001\n\n【乌节商圈 · 商办】\n390 Orchard Road, Singapore 238871\n\n【东北区 · 盛港组屋】\n266 Compassvale Bow, Singapore 540266\n\n【中南科技区 · 纬壹】\n1 Fusionopolis Way, Singapore 138632`,
          `[Central CBD — Leading-Zero Code]\n1 Tanjong Pagar Road, Singapore 082001\n\n[Orchard Commercial]\n390 Orchard Road, Singapore 238871\n\n[North-East — Sengkang]\n266 Compassvale Bow, Singapore 540266\n\n[one-north Tech Hub]\n1 Fusionopolis Way, Singapore 138632`,
          `【中心部 CBD・0始まり】\n1 Tanjong Pagar Road, Singapore 082001\n\n【オーチャード商業地区】\n390 Orchard Road, Singapore 238871\n\n【北東部・センカン】\n266 Compassvale Bow, Singapore 540266\n\n【ワン・ノース】\n1 Fusionopolis Way, Singapore 138632`
        )
      },
      {
        id: "sg-pitfalls",
        heading: text(
          "新加坡地址与电话填写 4 大避坑要点",
          "4 Key Pitfalls to Avoid with Singapore Addresses & Phone Numbers",
          "シンガポール住所・電話番号で避けたい4つの落とし穴"
        ),
        paragraphs: {
          zh: [
            `测试新加坡结账与风控表单时，注意以下 4 个高频细节：`
          ],
          en: [
            `Watch out for these four recurring edge cases when testing Singapore forms:`
          ],
          ja: [
            `フォーム検証や実利用で失敗しやすい4つのポイントです。`
          ]
        },
        bullets: {
          zh: [
            "0 开头邮编被截断：058416 变成 58416 会直接校验失败，前端输入类型应用 text + inputmode=\"numeric\"。",
            "硬写「Central Region」到邮寄地址里：新加坡官方邮寄地址不写片区名，只写街道 + Singapore + 6 位邮编。",
            "手机号首位号段错填：新加坡 +65 号码为 8 位，手机号固定以 8（81–88）或 9（90–98）开头，固话以 6 开头。",
            "把门牌号和楼层号合并乱写：街道门牌在 Line 1，#楼层-单元号放在 Line 2 最清晰。"
          ],
          en: [
            "Stripping leading zeros: 058416 truncated to 58416 fails validation—use text inputs with inputmode=\"numeric\".",
            "Inserting planning region names: official SingPost addresses omit region labels and end with Singapore + 6 digits.",
            "Wrong +65 phone prefixes: Singapore numbers are 8 digits—mobiles start with 8 (81–88) or 9 (90–98), landlines with 6.",
            "Merging street and unit numbers poorly: keep street/block in Line 1 and #Floor-Unit in Line 2."
          ],
          ja: [
            "0始まり郵便番号の欠落（058416 → 58416 にならないよう文字列型で保持）。",
            "不要な行政区名の追加：公式表記は通り名＋Singapore＋6桁番号のみ。",
            "+65 電話番号のプレフィックス誤り：携帯は8桁で8または9始まり、固定は6始まり。",
            "番地と部屋番号の混在：通り名は1行目、#階-部屋番号は2行目に分ける。"
          ]
        }
      }
    ],
    faqs: [
      {
        question: text("新加坡地址的邮编是几位？有没有字母？", "How many digits is a Singapore postal code, and does it contain letters?", "シンガポールの郵便番号は何桁ですか？英字は含まれますか？"),
        answer: text("新加坡邮编固定为 6 位纯数字（不含字母），范围从 01xxxx 到 82xxxx，0 开头必须保留前导 0。", "Singapore postal codes are strictly 6 numeric digits with no letters (01xxxx–82xxxx), and leading zeros must be preserved.", "英字を含まない完全な6桁数字（01xxxx〜82xxxx）で、先頭の0も必ず残します。")
      },
      {
        question: text("国际表单一定要填 State / Province，新加坡填什么？", "What do I enter in a required State/Province field for Singapore?", "State/Province 必須のサイトでシンガポールは何と入力しますか？"),
        answer: text("直接填 Singapore 即可；如果页面有下拉选项且包含 Central/East 等分区，选对应区，否则统一填 Singapore 最安全。", "Enter Singapore. It is universally accepted by international payment and shipping validators.", "そのまま Singapore と入力するのが最も確実です。")
      },
      {
        question: text("地址里的 #08-142 是什么意思？", "What does #08-142 mean in a Singapore address?", "住所にある #08-142 とは何の意味ですか？"),
        answer: text("表示第 8 层、第 142 号单元（#楼层-单元号）。如果表单不接受 # 符号，可以改写成 Unit 08-142。", "It means 8th floor, unit 142 (#Floor-Unit). If a form rejects #, write Unit 08-142.", "8階の142号室（#階-部屋番号）を意味します。# が使えないフォームでは Unit 08-142 と書きます。")
      },
      {
        question: text("新加坡手机号码有几位？怎么加国际区号？", "How many digits is a Singapore mobile number with +65?", "シンガポールの携帯番号は何桁ですか？"),
        answer: text("新加坡国家区号是 +65，本地号码共 8 位，手机号以 8 或 9 开头，国际写法为 +65 8XXX XXXX 或 +65 9XXX XXXX。", "Singapore numbers are 8 digits after +65, with mobile numbers starting with 8 or 9 (e.g., +65 8640 7487).", "国番号 +65 の後ろに8桁（携帯は8または9始まり）を続けます（例：+65 8640 7487）。")
      },
      {
        question: text("新加坡地址需要写中文吗？", "Should Singapore addresses be written in Chinese or English?", "シンガポール住所は英語と中国語のどちらで書きますか？"),
        answer: text("新加坡官方邮政、银行与所有国际网站统一使用英文地址，不需要也不建议写成中文。", "Official postal, banking, and e-commerce systems in Singapore all use English addresses.", "公式郵便・銀行・ECサイトすべて英語表記が標準です。")
      }
    ],
    relatedLinks: [
      relatedLink(
        text("新加坡地址生成器", "Singapore Address Generator", "シンガポール住所ジェネレーター"),
        text("在线生成含 6 位真实邮编与 +65 号码的新加坡地址。", "Generate real-format Singapore addresses with 6-digit postal codes.", "6桁郵便番号付きのシンガポール住所を即座に生成します。"),
        (l) => getCountryPath(l, "sg")
      ),
      relatedLink(
        text("台湾地址填写指南", "Taiwan Address Format Guide", "台湾住所の書き方ガイド"),
        text("对比台湾 3+3 邮递区号、路/段/巷/弄缩写与中英文顺序。", "Compare Singapore with Taiwan's 3+3 postal code and bilingual address order.", "台湾の3+3桁郵便番号や繁体字・英語表記ルールと比較できます。"),
        (l) => getBlogPath(l, "taiwan-address-format-guide")
      ),
      relatedLink(
        text("澳大利亚地址填写指南", "Australia Address Format Guide", "オーストラリア住所の書き方"),
        text("继续了解澳洲 Suburb、州缩写与 4 位邮编写法。", "Explore Australia's Suburb, State abbreviation, and 4-digit postcode rules.", "オーストラリアのSuburb・州略称・4桁郵便番号ガイドも確認できます。"),
        (l) => getBlogPath(l, "australia-address-format-guide")
      )
    ]
  },

  /* ===================== 3. AUSTRALIA ===================== */
  {
    slug: "australia-address-format-guide",
    publishedAt: "2026-12-29",
    heroImage: "/images/blog/au-address-comparison.svg",
    title: text(
      "澳大利亚地址怎么写？Suburb、州缩写、4 位邮编与 Unit 表单填写指南",
      "Australia Address Format Guide: Suburb, State Codes, 4-Digit Postcode & Unit",
      "オーストラリア住所の書き方ガイド：Suburb・州略称・4桁郵便番号・Unit表記"
    ),
    description: text(
      "系统讲解澳大利亚地址格式、Suburb 与 City 的区别、6 州 2 领地官方缩写与 4 位 Postcode 号段对照表、Unit 斜杠写法以及国际网站表单填写全流程。",
      "Complete guide to Australian address format: Suburb vs City, all 8 state & territory codes with 4-digit postcode ranges, Unit/Street slash notation, and international checkout form mapping.",
      "オーストラリア住所の書き方を徹底解説。SuburbとCityの違い、全8州・準州の略称と4桁郵便番号帯、Unitスラッシュ表記、海外フォーム入力例をまとめました。"
    ),
    toolCta: relatedLink(
      text("澳大利亚地址生成器（支持 8 州/领地筛选）", "Australia Address Generator (All 8 States & Territories)", "オーストラリア住所ジェネレーター（全8州・準州対応）"),
      text("一键生成含 Suburb、州缩写（NSW/VIC/QLD 等）、4 位邮编与 +61 手机格式的澳洲地址。", "Generate structured Australian addresses with Suburb, State code, 4-digit Postcode, and +61 mobile format.", "Suburb・州略称・4桁郵便番号・+61携帯形式を含むオーストラリア住所を即座に生成します。"),
      (l) => getCountryPath(l, "au")
    ),
    sections: [
      {
        id: "au-order",
        heading: text(
          "澳大利亚地址标准顺序：Suburb + 州缩写 + 4 位邮编",
          "Standard Australian Address Order: Suburb + State Code + 4-Digit Postcode",
          "オーストラリア住所の基本順序：Suburb ＋ 州略称 ＋ 4桁郵便番号"
        ),
        paragraphs: {
          zh: [
            `很多习惯使用 ${usHomeLink.zh} 填写美式表单的人，第一次写澳大利亚地址最容易犯的错，就是把「City」填成大都会名字（如 Sydney），或者在城市和州之间多加逗号、甚至把 4 位邮编误补成 5 位。`
          ,
            `按澳大利亚邮政（Australia Post）规范，澳洲地址的核心行格式为：<strong><code>Suburb（郊区/片区名） + 州缩写（2–3 位大写） + 4 位 Postcode</code></strong>，三者之间以空格分隔且通常<strong>不加逗号</strong>（例如 <code>Norman Park QLD 4170</code>）。想直接对比不同州的完整门牌样例，可打开 ${auGenLink.zh} 按州筛选查看。`
          ],
          en: [
            `People used to the ${usHomeLink.en} and US checkout templates often stumble on Australian forms by writing a metro name like Sydney instead of the exact <strong>Suburb</strong>, or by expecting a 5-digit ZIP code.`,
            `Under Australia Post standards, the locality line follows <strong><code>SUBURB STATE POSTCODE</code></strong>—a specific suburb name, a 2- or 3-letter uppercase state/territory abbreviation, and a <strong>4-digit postcode</strong> separated by spaces without commas (e.g., <code>Norman Park QLD 4170</code>). You can test live state-filtered samples anytime in the ${auGenLink.en}.`
          ],
          ja: [
            `${usHomeLink.ja} のような米国形式に慣れていると、オーストラリア住所で大都市名（Sydneyなど）を入れてしまいがちですが、オーストラリア郵便（Australia Post）の標準では具体的な<strong>Suburb（地区名）</strong>を使い、<code>Suburb 州略称 4桁郵便番号</code>（例：<code>Norman Park QLD 4170</code>）のようにカンマなしのスペース区切りで記載します。`,
            `州ごとの実例は ${auGenLink.ja} から州フィルター付きですぐに確認できます。`
          ]
        },
        image: {
          src: "/images/blog/au-address-comparison.svg",
          alt: text(
            "澳大利亚地址与美国地址格式对比图及澳洲 6 州 2 领地 4 位邮编范围速查",
            "Comparison diagram of Australian vs US address formats plus all 8 Australian state abbreviations and 4-digit postcode ranges",
            "オーストラリア住所と米国住所の比較図および全8州・準州の4桁郵便番号一覧"
          ),
          caption: text(
            "图 1：澳大利亚地址 vs 美国地址结构对比与 6 州 2 领地邮编段速查",
            "Figure 1: Australian vs US address format comparison and 4-digit postcode ranges by state",
            "図1：オーストラリア住所と米国住所の比較・州別4桁郵便番号早見表"
          )
        }
      },
      {
        id: "au-states-postcodes",
        heading: text(
          "澳洲 6 州 2 领地官方缩写与 4 位 Postcode 号段完整对照表",
          "All 8 Australian States & Territories: Abbreviations & 4-Digit Postcode Ranges",
          "オーストラリア6州2準州の公式略称と4桁郵便番号レンジ一覧"
        ),
        paragraphs: {
          zh: [
            `澳大利亚共 6 个州与 2 个领地，每个州的 4 位邮编首位数字几乎一一对应，校验非常清晰。需要特别留心的是<strong>北领地（NT）邮编以 <code>08xx</code> 开头</strong>，同样必须保留首位 0；而首都领地（ACT）嵌在新南威尔士州内部，邮编以 <code>26xx</code> 与 <code>29xx</code> 为主。如果你同时对接欧美多国表单，也可结合 ${zipGuideLink.zh} 快速核对 4 位 Postcode 与 5 位 ZIP 的校验差异。`
          ],
          en: [
            `Australia's six states and two territories map cleanly to distinct 4-digit postcode prefixes. Watch out for the <strong>Northern Territory (NT)</strong>, whose postcodes begin with a leading zero (<code>0800–0899</code>), and the <strong>ACT</strong> (Canberra), which sits inside NSW's 2xxx range (<code>2600–2618</code>, <code>2900–2920</code>). If you maintain multi-country checkout validators, compare 4-digit postcodes against 5-digit ZIP rules in our ${zipGuideLink.en}.`
          ],
          ja: [
            `オーストラリアの6州2準州は4桁郵便番号の先頭桁とほぼ対応しています。<strong>北部準州（NT）は <code>0800–0899</code> の0始まり</strong>のため、先頭0を落とさないよう注意が必要です。4桁Postcodeと米国5桁ZIPの違いは ${zipGuideLink.ja} も参考にしてください。`
          ]
        },
        table: {
          headers: {
            zh: ["州 / 领地中文名", "英文全称", "官方缩写", "4 位邮编区间", "首府城市"],
            en: ["State / Territory", "Official Code", "4-Digit Postcode Range", "Capital City"],
            ja: ["州・準州名", "略称", "4桁郵便番号帯", "州都"]
          },
          rows: {
            zh: [
              ["新南威尔士州", "New South Wales", "NSW", "2000 – 2599, 2619 – 2899", "悉尼 Sydney"],
              ["维多利亚州", "Victoria", "VIC", "3000 – 3999", "墨尔本 Melbourne"],
              ["昆士兰州", "Queensland", "QLD", "4000 – 4999", "布里斯班 Brisbane"],
              ["南澳大利亚州", "South Australia", "SA", "5000 – 5799", "阿德莱德 Adelaide"],
              ["西澳大利亚州", "Western Australia", "WA", "6000 – 6797", "珀斯 Perth"],
              ["塔斯马尼亚州", "Tasmania", "TAS", "7000 – 7799", "霍巴特 Hobart"],
              ["首都领地", "Australian Capital Territory", "ACT", "2600 – 2618, 2900 – 2920", "堪培拉 Canberra"],
              ["北领地", "Northern Territory", "NT", "0800 – 0899（保留前导 0）", "达尔文 Darwin"]
            ],
            en: [
              ["New South Wales", "NSW", "2000 – 2599, 2619 – 2899", "Sydney"],
              ["Victoria", "VIC", "3000 – 3999", "Melbourne"],
              ["Queensland", "QLD", "4000 – 4999", "Brisbane"],
              ["South Australia", "SA", "5000 – 5799", "Adelaide"],
              ["Western Australia", "WA", "6000 – 6797", "Perth"],
              ["Tasmania", "TAS", "7000 – 7799", "Hobart"],
              ["Australian Capital Territory", "ACT", "2600 – 2618, 2900 – 2920", "Canberra"],
              ["Northern Territory", "NT", "0800 – 0899 (keep leading 0)", "Darwin"]
            ],
            ja: [
              ["ニューサウスウェールズ州", "NSW", "2000 – 2599, 2619 – 2899", "シドニー"],
              ["ビクトリア州", "VIC", "3000 – 3999", "メルボルン"],
              ["クイーンズランド州", "QLD", "4000 – 4999", "ブリスベン"],
              ["南オーストラリア州", "SA", "5000 – 5799", "アデレード"],
              ["西オーストラリア州", "WA", "6000 – 6797", "パース"],
              ["タスマニア州", "TAS", "7000 – 7799", "ホバート"],
              ["オーストラリア首都特別地域", "ACT", "2600 – 2618, 2900 – 2920", "キャンベラ"],
              ["北部準州", "NT", "0800 – 0899（先頭0保持）", "ダーウィン"]
            ]
          }
        }
      },
      {
        id: "au-unit-slash",
        heading: text(
          "澳洲特有的 Unit / Level 斜杠写法（4/112）怎么读与拆分？",
          "Understanding Australian Unit / Street Slash Notation (e.g., 4/112)",
          "オーストラリア特有の Unit スラッシュ表記（4/112）の読み方"
        ),
        paragraphs: {
          zh: [
            `公寓、联排别墅或商铺在澳洲最常见的写法是<strong>斜杠合写</strong>：例如 <code>4/112 Bennetts Road</code> 或 <code>Unit 4, 112 Bennetts Road</code>。<strong>斜杠前面的 <code>4</code> 是单元/公寓号，斜杠后面的 <code>112</code> 才是街道门牌号</strong>。`,
            `如果写字楼带楼层和室号，则常见 <code>Suite 302, Level 3, 200 George Street</code>。在国际表单里如果 <code>Address Line 1</code> 不接受斜杠 <code>/</code>，可以拆成 Line 1 填 <code>112 Bennetts Road</code>、Line 2 填 <code>Unit 4</code>。`
          ],
          en: [
            `Apartments, townhouses, and shops in Australia frequently use compact <strong>slash notation</strong> such as <code>4/112 Bennetts Road</code>. The number <strong>before the slash (<code>4</code>) is the unit/apartment</strong>, and the number <strong>after the slash (<code>112</code>) is the street number</strong>.`,
            `Office suites often read <code>Suite 302, Level 3, 200 George Street</code>. If a form rejects slashes, put <code>112 Bennetts Road</code> in Address Line 1 and <code>Unit 4</code> in Address Line 2.`
          ],
          ja: [
            `アパートやオフィスでは <code>4/112 Bennetts Road</code> のような<strong>スラッシュ表記</strong>が一般的です。スラッシュの<strong>前（4）が部屋番号</strong>、<strong>後ろ（112）が番地</strong>を表します。`,
            `フォームでスラッシュが使えない場合は、1行目に <code>112 Bennetts Road</code>、2行目に <code>Unit 4</code> と分けて入力します。`
          ]
        }
      },
      {
        id: "au-form-mapping",
        heading: text(
          "国际电商与网站表单澳大利亚地址字段对照表",
          "Mapping an Australian Address Into International Form Fields",
          "海外通販フォームへのオーストラリア住所入力マッピング表"
        ),
        paragraphs: {
          zh: [
            `在填写国际电商或支付表单时，最关键的一步是把 <strong>Suburb 填进 City 栏</strong>，把 2–3 位州缩写选进 State 栏（详情也可参考 ${auFmtLink.zh}）：`
          ],
          en: [
            `The #1 rule for international forms is to put the <strong>Suburb into the City field</strong> and select the 2–3 letter State code (see also the ${auFmtLink.en}):`
          ],
          ja: [
            `海外フォーム入力で最も重要なのは、<strong>City欄に大都市名ではなく Suburb を入れること</strong>です（${auFmtLink.ja} も参照）。`
          ]
        },
        table: {
          headers: {
            zh: ["表单字段", "澳洲对应填法", "填写示例"],
            en: ["Form Field", "Australian Mapping", "Example"],
            ja: ["フォーム項目", "オーストラリア対応", "入力例"]
          },
          rows: {
            zh: [
              ["Country / Region", "选择 Australia", "Australia"],
              ["Address Line 1", "门牌号 + 街道名（可含 Unit 4/）", "112 Bennetts Road"],
              ["Address Line 2", "Unit / Apartment / Level（若未写在 Line 1）", "Unit 4"],
              ["City / Suburb", "填具体 Suburb（郊区名）", "Norman Park"],
              ["State / Territory", "填官方缩写或对应全称", "QLD (Queensland)"],
              ["Postcode / ZIP", "4 位纯数字", "4170"]
            ],
            en: [
              ["Country / Region", "Select Australia", "Australia"],
              ["Address Line 1", "Street number + street name (or Unit 4/112 ...)", "112 Bennetts Road"],
              ["Address Line 2", "Unit / Apt / Level (if split from Line 1)", "Unit 4"],
              ["City / Suburb", "Exact Suburb name", "Norman Park"],
              ["State / Territory", "2–3 letter state/territory code", "QLD"],
              ["Postcode / ZIP", "Exact 4 numeric digits", "4170"]
            ],
            ja: [
              ["Country / Region", "Australia を選択", "Australia"],
              ["Address Line 1", "番地 + 通り名", "112 Bennetts Road"],
              ["Address Line 2", "Unit / Level（必要な場合）", "Unit 4"],
              ["City / Suburb", "具体的な Suburb 名", "Norman Park"],
              ["State / Territory", "州・準州の公式略称", "QLD"],
              ["Postcode / ZIP", "4桁の数字", "4170"]
            ]
          }
        }
      },
      {
        id: "au-samples",
        heading: text(
          "悉尼、墨尔本、布里斯班、阿德莱德 4 个规范地址样例",
          "4 Real-Format Australian Address Examples (NSW, VIC, QLD, SA)",
          "シドニー・メルボルン・ブリスベン・アデレードの4都市住所サンプル"
        ),
        paragraphs: {
          zh: [
            `以下 4 条跨州真实格式地址可直接用于校验 Suburb、州缩写与 4 位邮编联动逻辑：`
          ],
          en: [
            `Use these four cross-state real-format samples to verify Suburb, State abbreviation, and 4-digit Postcode matching:`
          ],
          ja: [
            `Suburb・州略称・4桁郵便番号の整合性チェックに使える4州のサンプルです。`
          ]
        },
        codeBlock: text(
          `【新南威尔士州 · NSW】\n87 Flushcombe Road, Blacktown, NSW 2148, Australia\n\n【维多利亚州 · VIC】\n289 Flinders Lane, Melbourne, VIC 3000, Australia\n\n【昆士兰州 · QLD】\n112 Bennetts Road, Norman Park, QLD 4170, Australia\n\n【南澳大利亚州 · SA】\n247 Grange Road, Findon, SA 5023, Australia`,
          `[New South Wales — NSW]\n87 Flushcombe Road, Blacktown, NSW 2148, Australia\n\n[Victoria — VIC]\n289 Flinders Lane, Melbourne, VIC 3000, Australia\n\n[Queensland — QLD]\n112 Bennetts Road, Norman Park, QLD 4170, Australia\n\n[South Australia — SA]\n247 Grange Road, Findon, SA 5023, Australia`,
          `【NSW】\n87 Flushcombe Road, Blacktown, NSW 2148, Australia\n\n【VIC】\n289 Flinders Lane, Melbourne, VIC 3000, Australia\n\n【QLD】\n112 Bennetts Road, Norman Park, QLD 4170, Australia\n\n【SA】\n247 Grange Road, Findon, SA 5023, Australia`
        )
      },
      {
        id: "au-pitfalls",
        heading: text(
          "澳大利亚地址与 +61 电话填写常见误区",
          "Common Australian Address & +61 Phone Formatting Pitfalls",
          "オーストラリア住所・+61電話番号のよくある注意点"
        ),
        paragraphs: {
          zh: [
            `做电商结账测试或海淘下单时，避免踩以下 4 个常见坑：`
          ],
          en: [
            `Avoid these four frequent mistakes on Australian checkout forms:`
          ],
          ja: [
            `オーストラリア向けフォーム入力で特に多い4つの注意点です。`
          ]
        },
        bullets: {
          zh: [
            "City 栏只填 Sydney / Melbourne 却配了郊区邮编（如 2148）：应当填对应的 Suburb（Blacktown），否则地址校验系统会提示邮编与城市不匹配。",
            "州缩写与邮编首位不一致：例如把 NSW 配 3000（VIC 号段）会被支付网关直接拦截。",
            "北领地 0800 丢失前导 0：0800 不能写成 800。",
            "+61 手机多写前导 0：澳洲本地手机以 04xx 开头共 10 位，加国际区号 +61 后须去掉 0，写作 +61 4XX XXX XXX。"
          ],
          en: [
            "Putting Sydney in City with a suburban postcode like 2148: use the matching Suburb (Blacktown) so automated validators pass.",
            "Mismatching State and Postcode prefix: pairing NSW with 3000 (VIC) triggers checkout rejection.",
            "Stripping the leading zero on NT codes: 0800 must stay 4 digits.",
            "Keeping the leading 0 in +61 mobiles: drop the domestic 0 from 04xx and format as +61 4XX XXX XXX."
          ],
          ja: [
            "郊外の郵便番号（2148など）に大都市名 Sydney を合わせてしまい不一致エラーになる（正しくは Blacktown）。",
            "州略称と郵便番号の先頭桁が一致していない。",
            "北部準州 NT（0800など）の先頭0が欠落している。",
            "+61 の直後に 04xx の 0 を残してしまう（+61 4XX XXX XXX が正解）。"
          ]
        }
      }
    ],
    faqs: [
      {
        question: text("澳大利亚邮编是几位数字？", "How many digits is an Australian postcode?", "オーストラリアの郵便番号は何桁ですか？"),
        answer: text("固定为 4 位纯数字（0800–7999），不含字母。北领地（NT）以 0 开头，填写时必须保留前导 0。", "Australian postcodes are always 4 numeric digits (0800–7999) with no letters; NT codes start with a leading zero.", "英字なしの4桁数字（0800〜7999）です。北部準州は0始まりをそのまま残します。")
      },
      {
        question: text("澳大利亚表单里的 Suburb 和 City 有什么区别？", "What is the difference between Suburb and City in Australia?", "オーストラリア住所の Suburb と City の違いは何ですか？"),
        answer: text("在澳洲，邮编直接绑定到具体 Suburb（如 Blacktown、Norman Park），而不是笼统的大都市（Sydney、Brisbane）。只要表单只有 City 栏，直接填 Suburb 即可。", "Australian postcodes map directly to specific Suburbs (like Norman Park or Blacktown) rather than metro names. Enter your Suburb in the City field.", "オーストラリアでは郵便番号が大都市ではなく具体的な Suburb（地区名）に紐付くため、City欄には Suburb を入力します。")
      },
      {
        question: text("澳洲地址里的 4/112 Bennetts Rd 是几号？", "In 4/112 Bennetts Rd, which number is the unit and which is the street number?", "4/112 Bennetts Rd はどちらが部屋番号ですか？"),
        answer: text("斜杠前的 4 是公寓/单元号（Unit 4），斜杠后的 112 才是街道门牌号。", "4 (before the slash) is Unit 4, and 112 (after the slash) is the street number.", "スラッシュ前の 4 が部屋番号（Unit 4）、後ろの 112 が番地です。")
      },
      {
        question: text("澳大利亚手机号码 +61 怎么写？", "How should an Australian +61 mobile number be written?", "オーストラリアの携帯番号 +61 の書き方は？"),
        answer: text("澳洲本地手机为 04XX XXX XXX，写国际格式时去掉首位 0，变为 +61 4XX XXX XXX（如 +61 421 756 518）。", "Drop the domestic leading 0 from 04XX XXX XXX to format as +61 4XX XXX XXX.", "国内表記 04XX XXX XXX の先頭0を省き、+61 4XX XXX XXX と書きます。")
      },
      {
        question: text("州缩写和邮编之间需要加逗号吗？", "Should there be a comma between the Suburb, State, and Postcode?", "Suburb・州略称・郵便番号の間にカンマは必要ですか？"),
        answer: text("按 Australia Post 标准格式，三者用空格隔开且不加逗号（如 Norman Park QLD 4170）；在英文行内展示时加逗号也不会影响快递识别。", "Australia Post prefers spaces with no commas (Norman Park QLD 4170), though commas are tolerated on web forms.", "Australia Postの標準はカンマなしのスペース区切り（Norman Park QLD 4170）です。")
      }
    ],
    relatedLinks: [
      relatedLink(
        text("澳大利亚地址生成器", "Australia Address Generator", "オーストラリア住所ジェネレーター"),
        text("按 NSW / VIC / QLD / WA 等 8 州领地一键生成规范澳洲地址。", "Generate Australian addresses across all 8 states & territories.", "全8州・準州別にオーストラリア住所を即座に生成できます。"),
        (l) => getCountryPath(l, "au")
      ),
      relatedLink(
        text("英国地址格式指南", "UK Address Format Guide", "イギリス住所の書き方ガイド"),
        text("对比同属英联邦的英国 Post Town、字母数字邮编与澳洲 4 位邮编差异。", "Compare Australia's 4-digit postcodes with UK Post Towns and alphanumeric postcodes.", "同じ英連邦のイギリス住所・英数字郵便番号との違いを比較できます。"),
        (l) => getBlogPath(l, "uk-address-format-guide")
      ),
      relatedLink(
        text("德国地址填写指南", "Germany Address Format Guide", "ドイツ住所の書き方"),
        text("对比欧洲大陆代表——德国门牌后置与 5 位 PLZ 规则。", "Compare with Germany's street-before-number and 5-digit PLZ rules.", "番地後置・5桁PLZのドイツ住所ルールとも比較できます。"),
        (l) => getBlogPath(l, "germany-address-format-guide")
      )
    ]
  },

  /* ===================== 4. GERMANY ===================== */
  {
    slug: "germany-address-format-guide",
    publishedAt: "2026-12-29",
    heroImage: "/images/blog/de-address-comparison.svg",
    title: text(
      "德国地址怎么写？门牌号后置、5 位 PLZ 邮编与国际表单填写指南",
      "Germany Address Format Guide: Street Number Order, 5-Digit PLZ & Form Fields",
      "ドイツ住所の書き方ガイド：番地後置・5桁PLZ郵便番号・国際フォーム入力"
    ),
    description: text(
      "深入解析德国地址为什么门牌号写在街道后、5 位 PLZ 邮编写在城市前、德语变音字母（ä/ö/ü/ß）国际表单转写规则、主要城市邮编段及电商填表对照表。",
      "Learn German DIN 5008 address rules: why house numbers follow the street name, 5-digit PLZ placement before the city, ASCII fallback for ä/ö/ü/ß, and how to fill international checkout forms.",
      "ドイツ住所のDIN 5008規則を徹底解説。番地後置・5桁PLZ前置の語順、ウムラウト（ä/ö/ü/ß）の英語フォーム変換ルール、主要都市のPLZ一覧と入力表をまとめました。"
    ),
    toolCta: relatedLink(
      text("德国地址生成器（5 位 PLZ + 联邦州筛选）", "Germany Address Generator (5-Digit PLZ & Federal States)", "ドイツ住所ジェネレーター（5桁PLZ・連邦州対応）"),
      text("按柏林、汉堡、巴伐利亚、北威州等联邦州在线生成门牌后置的规范德国地址。", "Generate DIN-compliant German addresses with 5-digit PLZ and +49 mobile format across major federal states.", "ベルリン・ハンブルク・バイエルンなど主要州の5桁PLZ付きドイツ住所をオンライン生成できます。"),
      (l) => getCountryPath(l, "de")
    ),
    sections: [
      {
        id: "de-order",
        heading: text(
          "德国地址两大核心区别：门牌号后置 + 5 位 PLZ 邮编前置",
          "Two Golden Rules of German Addresses: Number After Street & PLZ Before City",
          "ドイツ住所の2大ルール：番地は通り名の後ろ、5桁PLZは都市名の前"
        ),
        paragraphs: {
          zh: [
            `和美、英、澳、加等英语国家截然不同（可对比 ${usHomeLink.zh} 的美式写法），德国邮政（Deutsche Post / DIN 5008 标准）的地址写法有两条必须牢记的铁律：<strong>第一，门牌号紧跟在街道名后面</strong>（写作 <code>Stresemannstraße 349</code>，而不是 <code>349 Stresemannstraße</code>）；<strong>第二，5 位邮政编码（PLZ）写在城市名前面</strong>，中间空一格且不加逗号（写作 <code>22761 Hamburg</code>）。`,
            `另外，德国本土寄件一般<strong>不需要写联邦州（Bundesland）名称</strong>，仅靠「街道 + 门牌号」与「5 位 PLZ + 城市」两行就能精准送达。你可以在 ${deGenLink.zh} 中按联邦州筛选，直接观察各城市真实门牌结构。`
          ],
          en: [
            `Unlike the US, UK, Canada, or Australia (compare with the ${usHomeLink.en}), German addresses (Deutsche Post / DIN 5008) flip two positions at once: <strong>first, the house number comes AFTER the street name</strong> (<code>Stresemannstraße 349</code>, never <code>349 Stresemannstraße</code>); <strong>second, the 5-digit postal code (PLZ) comes BEFORE the city</strong> separated by a single space with no comma (<code>22761 Hamburg</code>).`,
            `Domestic German mail also omits the federal state (Bundesland). To inspect real street and PLZ pairs across Berlin, Munich, Hamburg, and Cologne, try the ${deGenLink.en}.`
          ],
          ja: [
            `${usHomeLink.ja} のような英語圏の語順と大きく異なり、ドイツ住所（DIN 5008規格）では<strong>番地を通り名の後ろ</strong>に置き（<code>Stresemannstraße 349</code>）、<strong>5桁郵便番号（PLZ）を都市名の前</strong>にスペース区切りで書きます（<code>22761 Hamburg</code>）。`,
            `通常のドイツ宛て郵便では連邦州名の記載は不要です。各都市の実例は ${deGenLink.ja} で確認できます。`
          ]
        },
        image: {
          src: "/images/blog/de-address-comparison.svg",
          alt: text(
            "德国地址门牌后置与 5 位 PLZ 前置 vs 英语国家顺序对比及德语变音字符转换图",
            "Comparison diagram of German street-before-number and PLZ-before-city address order vs English countries, plus umlaut ASCII rules",
            "ドイツ住所（番地後置・PLZ前置）と英語圏住所の比較およびウムラウト変換図"
          ),
          caption: text(
            "图 1：德国地址顺序 vs 英语国家顺序对比，以及 ä/ö/ü/ß 转写规则",
            "Figure 1: German vs English-speaking country address order and ASCII fallback rules for ä/ö/ü/ß",
            "図1：ドイツ住所と英語圏の語順比較および特殊文字（ä/ö/ü/ß）変換ルール"
          )
        }
      },
      {
        id: "de-plz",
        heading: text(
          "德国 5 位邮政编码（PLZ）区域分布与主要城市对照表",
          "German 5-Digit PLZ (Postleitzahl) Zones & Major Cities Table",
          "ドイツ5桁郵便番号（PLZ）の地域分布と主要都市一覧表"
        ),
        paragraphs: {
          zh: [
            `德国自 1993 年统一推行 5 位纯数字 <strong>PLZ（Postleitzahl）</strong>，首位数字 <code>0–9</code> 对应全国 10 大邮区。需要格外注意：<strong>东部 0 邮区（如德累斯顿 <code>01067</code>、莱比锡 <code>04109</code>）以 0 开头</strong>，千万不要丢失前导 0。尽管德国 PLZ 与美国 ZIP 同样是 5 位数字，但在标签命名和城市前后位置上完全不同，可参考 ${zipGuideLink.zh} 了解跨国表单字段差异。`
          ],
          en: [
            `Since 1993, Germany has used a 5-digit numeric <strong>PLZ (Postleitzahl)</strong> where the first digit (<code>0–9</code>) divides the country into ten postal zones. Zone <code>0</code> (including Dresden <code>01067</code> and Leipzig <code>04109</code>) starts with a <strong>leading zero</strong> that must never be dropped. Even though German PLZ and US ZIP codes both use 5 digits, their placement and field labels differ—see our ${zipGuideLink.en} for cross-country validation notes.`
          ],
          ja: [
            `ドイツは1993年から5桁の数字郵便番号<strong>PLZ（Postleitzahl）</strong>を採用しています。先頭1桁（0〜9）が地域ゾーンを表し、東部の0ゾーン（ドレスデン <code>01067</code> など）は先頭0を保持する必要があります。同じ5桁でも米国ZIPとは表記位置やラベルが異なるため、詳細は ${zipGuideLink.ja} もご覧ください。`
          ]
        },
        table: {
          headers: {
            zh: ["PLZ 首位", "覆盖主要地区", "代表城市与邮编段", "所属联邦州示例"],
            en: ["Leading Digit", "Major Regions", "Representative Cities & PLZ", "Federal States"],
            ja: ["先頭1桁", "主な地域", "代表都市とPLZ帯", "主な連邦州"]
          },
          rows: {
            zh: [
              ["0", "德国东部", "德累斯顿 01xxx · 莱比锡 04xxx", "萨克森州 Sachsen"],
              ["1", "柏林及东北部", "柏林 10xxx–14xxx", "柏林 Berlin / 勃兰登堡"],
              ["2", "北部沿海", "汉堡 20xxx–22xxx · 不来梅 28xxx", "汉堡 Hamburg / 下萨克森"],
              ["4 – 5", "西部鲁尔/莱茵", "杜塞尔多夫 40xxx · 科隆 50xxx–51xxx", "北威州 NRW"],
              ["6", "中西部金融圈", "法兰克福 60xxx · 威斯巴登 65xxx", "黑森州 Hessen"],
              ["7", "西南部工业区", "斯图加特 70xxx · 卡尔斯鲁厄 76xxx", "巴符州 Baden-Württemberg"],
              ["8 – 9", "南部巴伐利亚", "慕尼黑 80xxx–81xxx · 纽伦堡 90xxx", "巴伐利亚州 Bayern"]
            ],
            en: [
              ["0", "Eastern Germany", "Dresden 01xxx, Leipzig 04xxx", "Saxony (Sachsen)"],
              ["1", "Berlin & North-East", "Berlin 10xxx–14xxx", "Berlin, Brandenburg"],
              ["2", "Northern Coast", "Hamburg 20xxx–22xxx, Bremen 28xxx", "Hamburg, Lower Saxony"],
              ["4 – 5", "Rhine-Ruhr West", "Düsseldorf 40xxx, Cologne (Köln) 50xxx–51xxx", "North Rhine-Westphalia"],
              ["6", "Central-West", "Frankfurt am Main 60xxx, Wiesbaden 65xxx", "Hesse (Hessen)"],
              ["7", "South-West", "Stuttgart 70xxx, Karlsruhe 76xxx", "Baden-Württemberg"],
              ["8 – 9", "Southern Bavaria", "Munich (München) 80xxx–81xxx, Nuremberg 90xxx", "Bavaria (Bayern)"]
            ],
            ja: [
              ["0", "東部", "ドレスデン 01xxx・ライプツィヒ 04xxx", "ザクセン州"],
              ["1", "ベルリン周辺", "ベルリン 10xxx–14xxx", "ベルリン・ブランデンブルク"],
              ["2", "北部沿岸", "ハンブルク 20xxx–22xxx・ブレーメン 28xxx", "ハンブルク・ニーダーザクセン"],
              ["4 – 5", "西部ライン・ルール", "デュッセルドルフ 40xxx・ケルン 50xxx–51xxx", "ノルトライン＝ヴェストファーレン"],
              ["6", "中西部", "フランクフルト 60xxx", "ヘッセン州"],
              ["7", "南西部", "シュトゥットガルト 70xxx", "バーデン＝ヴュルテンベルク"],
              ["8 – 9", "南部バイエルン", "ミュンヘン 80xxx–81xxx・ニュルンベルク 90xxx", "バイエルン州"]
            ]
          }
        }
      },
      {
        id: "de-umlauts",
        heading: text(
          "Straße / 变音字母（ä/ö/ü/ß）在国际表单里怎么写？",
          "Handling Straße and Umlauts (ä, ö, ü, ß) in International Forms",
          "Straße やウムラウト（ä/ö/ü/ß）を英語フォームで入力するルール"
        ),
        paragraphs: {
          zh: [
            `德国街道名中频繁出现 <code>Straße</code>（街道）、<code>Platz</code>（广场）、<code>Allee</code>（林荫道）以及德语特殊字符 <code>ä、ö、ü、ß</code>。当国外网站仅支持纯英文字母（ASCII）时，<strong>千万不要直接把变音符号删掉变成 a/o/u</strong>，而是要按德语官方转写规则展开：`
          ],
          en: [
            `German street and city names frequently contain <code>ä, ö, ü, ß</code> (for example, <code>Straße</code>, <code>Köln</code>, <code>München</code>). When an ASCII-only international form rejects diacritics, <strong>do not simply strip the dots</strong>—use standard German transliteration:`
          ],
          ja: [
            `ドイツ語住所には <code>ä, ö, ü, ß</code> が頻繁に登場します。英数字（ASCII）のみのフォームで入力できない場合は、点を省くのではなくドイツ語公式の変換ルールを使います。`
          ]
        },
        bullets: {
          zh: [
            "ß → ss：Stresemannstraße → Stresemannstrasse（或缩写为 Stresemannstr.）",
            "ä → ae：Bäckerstraße → Baeckerstrasse",
            "ö → oe：Köln → Koeln（英文界面也可直接写 Cologne）",
            "ü → ue：München → Muenchen（英文界面也可写 Munich）",
            "带字母的门牌号（如 4c、12a）：紧跟数字书写，例如 Im Mediapark 4c"
          ],
          en: [
            "ß → ss: Stresemannstraße → Stresemannstrasse (or abbreviated Stresemannstr.)",
            "ä → ae: Bäckerstraße → Baeckerstrasse",
            "ö → oe: Köln → Koeln (or English exonym Cologne)",
            "ü → ue: München → Muenchen (or English exonym Munich)",
            "Alphanumeric house numbers (e.g., 4c, 12a): keep attached right after the street, e.g. Im Mediapark 4c"
          ],
          ja: [
            "ß → ss：Stresemannstraße → Stresemannstrasse（略称 Stresemannstr.）",
            "ä → ae：Bäckerstraße → Baeckerstrasse",
            "ö → oe：Köln → Koeln（英語表記 Cologne も可）",
            "ü → ue：München → Muenchen（英語表記 Munich も可）",
            "英字付き番地（4c など）：Im Mediapark 4c のように通り名の後ろに続けて記載"
          ]
        }
      },
      {
        id: "de-form-mapping",
        heading: text(
          "德国本土表单 vs 英文国际网站字段填写对照表",
          "German Local Forms vs International English Checkout Field Mapping",
          "ドイツ国内フォーム vs 英語国際フォームの入力対応表"
        ),
        paragraphs: {
          zh: [
            `德国本土网站通常会把「街道」和「门牌号」拆成两个输入框（<code>Straße</code> + <code>Hausnummer</code>），而美式国际电商往往只有一个 <code>Address Line 1</code>。下面对照表帮你一次搞定两种表单（亦可见 ${deFmtLink.zh}）：`
          ],
          en: [
            `German local sites usually split <code>Straße</code> and <code>Hausnummer</code> into separate boxes, while US/global checkouts combine them in <code>Address Line 1</code>. Use the table below for both layouts (see also the ${deFmtLink.en}):`
          ],
          ja: [
            `ドイツのサイトでは通り名（Straße）と番地（Hausnummer）が別欄になっていることが多い一方、英語圏フォームでは1行にまとめます。両方の対応表です（${deFmtLink.ja} も参照）。`
          ]
        },
        table: {
          headers: {
            zh: ["英文国际表单字段", "德国本土表单名称", "规范填写示例"],
            en: ["English Form Field", "German Local Label", "Example Value"],
            ja: ["英語フォーム項目", "ドイツ語フォーム項目", "入力例"]
          },
          rows: {
            zh: [
              ["Country", "Land", "Germany (Deutschland)"],
              ["Address Line 1", "Straße + Hausnummer", "Stresemannstraße 349（拆栏则分填）"],
              ["Address Line 2", "Adresszusatz（可选）", "c/o 或楼层/公司名（无则留空）"],
              ["Postal Code / ZIP", "PLZ (Postleitzahl)", "22761"],
              ["City", "Ort / Stadt", "Hamburg"],
              ["State（若必填）", "Bundesland（通常选填）", "Hamburg / Bayern / Berlin"]
            ],
            en: [
              ["Country", "Land", "Germany (Deutschland)"],
              ["Address Line 1", "Straße + Hausnummer", "Stresemannstraße 349 (split if 2 inputs)"],
              ["Address Line 2", "Adresszusatz (optional)", "c/o, floor, or company name"],
              ["Postal Code / ZIP", "PLZ (Postleitzahl)", "22761"],
              ["City", "Ort / Stadt", "Hamburg"],
              ["State (if required)", "Bundesland (usually optional)", "Hamburg / Bavaria / Berlin"]
            ],
            ja: [
              ["Country", "Land", "Germany (Deutschland)"],
              ["Address Line 1", "Straße + Hausnummer", "Stresemannstraße 349（分離時は分けて入力）"],
              ["Address Line 2", "Adresszusatz（任意）", "会社名・c/o 等（不要なら空欄）"],
              ["Postal Code / ZIP", "PLZ (Postleitzahl)", "22761"],
              ["City", "Ort / Stadt", "Hamburg"],
              ["State（必須時）", "Bundesland（通常任意）", "Hamburg / Bayern / Berlin"]
            ]
          }
        }
      },
      {
        id: "de-samples",
        heading: text(
          "柏林、汉堡、科隆、慕尼黑 4 个德国真实格式地址样例",
          "4 Real-Format German Address Examples (Berlin, Hamburg, Cologne, Munich)",
          "ベルリン・ハンブルク・ケルン・ミュンヘンの4都市ドイツ住所サンプル"
        ),
        paragraphs: {
          zh: [
            `以下 4 条跨州真实门牌样例展示了德国常见街道后缀（Straße / Allee）与 5 位 PLZ 组合：`
          ],
          en: [
            `These four real-format German samples illustrate DIN street-before-number ordering and 5-digit PLZ placement:`
          ],
          ja: [
            `DIN規格の番地後置・5桁PLZ前置を満たすドイツ主要4都市のサンプルです。`
          ]
        },
        codeBlock: text(
          `【柏林 · Berlin】\nLehrter Straße 35, 10557 Berlin, Germany\n\n【汉堡 · Hamburg】\nStresemannstraße 349, 22761 Hamburg, Germany\n\n【科隆 · 北威州 NRW】\nIm Mediapark 4c, 50670 Köln, Germany\n\n【慕尼黑 · 巴伐利亚州 Bayern】\nMaximilianstraße 11, 80539 München, Germany`,
          `[Berlin]\nLehrter Straße 35, 10557 Berlin, Germany\n\n[Hamburg]\nStresemannstraße 349, 22761 Hamburg, Germany\n\n[Cologne — NRW]\nIm Mediapark 4c, 50670 Köln, Germany\n\n[Munich — Bavaria]\nMaximilianstraße 11, 80539 München, Germany`,
          `【ベルリン】\nLehrter Straße 35, 10557 Berlin, Germany\n\n【ハンブルク】\nStresemannstraße 349, 22761 Hamburg, Germany\n\n【ケルン】\nIm Mediapark 4c, 50670 Köln, Germany\n\n【ミュンヘン】\nMaximilianstraße 11, 80539 München, Germany`
        )
      },
      {
        id: "de-pitfalls",
        heading: text(
          "德国地址与 +49 电话填写 5 大常见错误",
          "5 Common Mistakes with German Addresses & +49 Phone Numbers",
          "ドイツ住所・+49電話番号でよくある5つのミス"
        ),
        paragraphs: {
          zh: [
            `跨境发货或测试德国电商结账时，最容易触发报错的 5 个问题如下：`
          ],
          en: [
            `Watch out for these five frequent issues when testing German checkout flows:`
          ],
          ja: [
            `ドイツ向けECやフォームテストで起こりやすい5つのエラー要因です。`
          ]
        },
        bullets: {
          zh: [
            "按美式习惯把门牌号写在街道前面（如 349 Stresemannstraße），德国本土地址库会直接判无效。",
            "德国双输入框表单把街道和门牌全塞进 Straße 栏、把 Hausnummer 留空导致无法提交。",
            "东部 0 开头 PLZ（如 01067）丢失首位 0 变成 4 位。",
            "把 Str. 写成英文 St.：在德国「St.」通常代表「Sankt（圣）」（如 St. Pauli），街道缩写必须用 Str.。",
            "+49 手机保留本地前导 0：德国手机以 015x/016x/017x 开头，写国际格式须去掉 0，如 +49 176 86064826。"
          ],
          en: [
            "Putting the house number before the street (349 Stresemannstraße) causes German address lookup failures.",
            "Leaving Hausnummer blank on split German forms by putting the entire line into Straße.",
            "Dropping leading zeros on Zone-0 postcodes (e.g., 01067).",
            "Abbreviating Straße as St.: in German, St. means Sankt (Saint), so always abbreviate Straße as Str.",
            "Keeping the domestic leading 0 after +49: drop 0 from 015x/016x/017x to write +49 176 86064826."
          ],
          ja: [
            "米国式に番地を通り名の前に書いてしまい、ドイツの住所検索で弾かれる。",
            "Straße と Hausnummer が分かれたフォームで Hausnummer を空欄にしてしまう。",
            "0始まりPLZ（01067など）の先頭0が消える。",
            "Straße を St. と略してしまう（ドイツ語で St. は Sankt を意味するため Str. が正解）。",
            "+49 の直後に国内用の 0 を残してしまう（0176 → +49 176 が正解）。"
          ]
        },
        callout: text(
          "提示：在德国寄送公寓包裹时，收件人姓氏必须与门铃/信箱上的姓氏一致；若借用他人住址，务必在 Address Line 2 加上 c/o（转交）+ 户主姓氏。",
          "Delivery note: in Germany, courier deliveries match the recipient's surname against the building doorbell/mailbox—add c/o [Name] in Line 2 if the name is not on the bell.",
          "配送メモ：ドイツではポストや呼び鈴の苗字と受取人名が一致している必要があるため、別名義宛ての場合は2行目に c/o [苗字] を入れます。"
        )
      }
    ],
    faqs: [
      {
        question: text("德国地址门牌号一定要写在街道名后面吗？", "Does the house number always go after the street name in Germany?", "ドイツ住所の番地は必ず通り名の後ろに書きますか？"),
        answer: text("是的。德国标准地址规定「街道名 + 空格 + 门牌号」（如 Lehrter Straße 35），与英美国家的门牌前置正好相反。", "Yes. German DIN 5008 standards always place the house number after the street name (e.g., Lehrter Straße 35).", "はい。DIN 5008規格により、常に「通り名＋半角スペース＋番地」（例：Lehrter Straße 35）の順で書きます。")
      },
      {
        question: text("德国邮编 PLZ 是几位？", "How many digits is a German PLZ postal code?", "ドイツの郵便番号（PLZ）は何桁ですか？"),
        answer: text("固定为 5 位纯数字（01001–99998），书写时放在城市名之前、中间空一格（如 10557 Berlin）。", "German PLZ codes are strictly 5 numeric digits (01001–99998), written directly before the city name (e.g., 10557 Berlin).", "5桁の数字（01001〜99998）で、都市名の直前にスペース区切りで記載します。")
      },
      {
        question: text("英文网站打不出 ß、ä、ö、ü 怎么办？", "What if a website does not accept ß, ä, ö, or ü?", "英語サイトで ß や ä/ö/ü が入力できない場合はどうすればいいですか？"),
        answer: text("按德语标准转写为 ss、ae、oe、ue（如 Straße→Strasse、Köln→Koeln、München→Muenchen），切忌直接去掉变音点。", "Transliterate ß→ss, ä→ae, ö→oe, and ü→ue (Straße→Strasse, Köln→Koeln, München→Muenchen).", "公式ルールに従い ß→ss、ä→ae、ö→oe、ü→ue に変換します（例：Straße→Strasse、Köln→Koeln）。")
      },
      {
        question: text("德国地址里为什么把「街道」缩写成 Str. 而不是 St.？", "Why is Straße abbreviated Str. instead of St. in Germany?", "ドイツでは通りを St. ではなく Str. と略すのはなぜですか？"),
        answer: text("因为德语里 St. 是 Sankt（圣，如 St. Pauli）的缩写，不是 Street；Straße 的规范缩写是 Str.。", "In German, St. stands for Sankt (Saint), whereas Straße is always abbreviated Str.", "ドイツ語では St. が Sankt（聖〜）を意味するため、Straße は必ず Str. と略します。")
      },
      {
        question: text("德国手机号 +49 格式怎么写？", "How do I format a German +49 mobile phone number?", "ドイツの携帯電話番号 +49 の書き方は？"),
        answer: text("去掉本地 015x / 016x / 017x 的首位 0，加上国际区号 +49，格式如 +49 176 86064826。", "Drop the domestic leading 0 from 015x/016x/017x and prefix +49, e.g. +49 176 86064826.", "国内表記 015x/016x/017x の先頭0を省き、+49 176 86064826 のように記載します。")
      }
    ],
    relatedLinks: [
      relatedLink(
        text("德国地址生成器", "Germany Address Generator", "ドイツ住所ジェネレーター"),
        text("在线生成符合 DIN 规范、含 5 位 PLZ 的德国地址。", "Generate DIN-compliant German addresses with 5-digit PLZ.", "5桁PLZ付きのドイツ住所をオンライン生成できます。"),
        (l) => getCountryPath(l, "de")
      ),
      relatedLink(
        text("澳大利亚地址填写指南", "Australia Address Format Guide", "オーストラリア住所の書き方"),
        text("双向对比澳洲门牌前置 + 4 位邮编与德国门牌后置 + 5 位 PLZ 写法。", "Compare Germany's street-before-number PLZ rules with Australia's Suburb and 4-digit postcodes.", "ドイツの番地後置・5桁PLZとオーストラリアのSuburb・4桁郵便番号を比較できます。"),
        (l) => getBlogPath(l, "australia-address-format-guide")
      ),
      relatedLink(
        text("英国地址格式指南", "UK Address Format Guide", "イギリス住所の書き方ガイド"),
        text("对比同属欧洲高频跨境市场的英国地址结构与邮编规则。", "Compare Germany with the UK's Post Town and alphanumeric postcode conventions.", "同じ欧州主要市場であるイギリス住所・郵便番号ルールとも比較できます。"),
        (l) => getBlogPath(l, "uk-address-format-guide")
      )
    ]
  }
];
