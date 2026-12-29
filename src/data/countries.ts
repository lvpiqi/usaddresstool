import { auGeneratedAddresses, auGeneratedRegions } from "./au-generated";
import { caGeneratedAddresses, caGeneratedRegions } from "./ca-generated";
import { deGeneratedAddresses, deGeneratedRegions } from "./de-generated";
import { hkGeneratedAddresses, hkGeneratedRegions } from "./hk-generated";
import type { Locale, LocalizedList, LocalizedText } from "./site";
import { inGeneratedAddresses, inGeneratedRegions } from "./in-generated";
import { jpGeneratedAddresses, jpGeneratedRegions } from "./jp-generated";
import { sgGeneratedAddresses, sgGeneratedRegions } from "./sg-generated";
import { twGeneratedAddresses, twGeneratedRegions } from "./tw-generated";
import { ukGeneratedAddresses, ukGeneratedRegions } from "./uk-generated";
import { usGeneratedRegions } from "./us-generated";

export interface RegionRecord {
  code: string;
  name: LocalizedText;
}

export interface AddressRecord {
  id: string;
  regionCode: string;
  venue: LocalizedText;
  recipient: LocalizedText;
  street: string;
  streetLocalized?: LocalizedText;
  district?: string;
  districtLocalized?: LocalizedText;
  city: string;
  cityLocalized?: LocalizedText;
  postalCode: string;
  phone: string;
  email: string;
  fullAddress: LocalizedText;
  latitude: number;
  longitude: number;
}

export interface FaqRecord {
  question: LocalizedText;
  answer: LocalizedText;
}

export type CountryContinent = "na" | "apac" | "eu" | "other";

export interface CountryRecord {
  code: string;
  slug: string;
  continent?: CountryContinent;
  name: LocalizedText;
  directoryExcerpt: LocalizedText;
  heading: LocalizedText;
  metaDescription: LocalizedText;
  heroIntro: LocalizedText;
  toolSummary: LocalizedText;
  regionLabel: LocalizedText;
  formatRules: LocalizedList;
  regionNotes: LocalizedList;
  useCases: LocalizedList;
  sampleAddress: LocalizedList;
  faq: FaqRecord[];
  stats: {
    label: LocalizedText;
    value: string;
    description: LocalizedText;
  }[];
  regions: RegionRecord[];
  addresses: AddressRecord[];
  relatedPosts: string[];
}

const text = (zh: string, en: string, ja: string): LocalizedText => ({ zh, en, ja });

const list = (zh: string[], en: string[], ja: string[]): LocalizedList => ({
  zh,
  en,
  ja
});

const faq = (
  zhQuestion: string,
  zhAnswer: string,
  enQuestion: string,
  enAnswer: string,
  jaQuestion: string,
  jaAnswer: string
): FaqRecord => ({
  question: text(zhQuestion, enQuestion, jaQuestion),
  answer: text(zhAnswer, enAnswer, jaAnswer)
});

const stats = (
  zhLabel: string,
  enLabel: string,
  jaLabel: string,
  value: string,
  zhDescription: string,
  enDescription: string,
  jaDescription: string
) => ({
  label: text(zhLabel, enLabel, jaLabel),
  value,
  description: text(zhDescription, enDescription, jaDescription)
});

const address = (
  id: string,
  regionCode: string,
  venue: LocalizedText,
  street: string,
  city: string,
  postalCode: string,
  latitude: number,
  longitude: number,
  options?: {
    district?: string;
    phone?: string;
    email?: string;
    fullAddress?: LocalizedText;
  }
): AddressRecord => ({
  id,
  regionCode,
  venue,
  recipient: text("测试收件人", "Test Receiver", "テスト受取人"),
  street,
  district: options?.district,
  city,
  postalCode,
  phone: options?.phone ?? "+1 212-555-0100",
  email: options?.email ?? `${id}@example.dev`,
  fullAddress:
    options?.fullAddress ??
    text(
      `${street}, ${city}, ${postalCode}`,
      `${street}, ${city}, ${postalCode}`,
      `${street}, ${city}, ${postalCode}`
    ),
  latitude,
  longitude
});

const buildFaq = (country: LocalizedText, regionLabel: LocalizedText): FaqRecord[] => [
  faq(
    `${country.zh}页面的结果适合做什么？`,
    `更适合测试、表单验证、演示和地址格式研究。正式业务请接入你自己的地址校验与合规流程。`,
    `What is the ${country.en} page best for?`,
    `It is best for testing, form validation, demos, and address-format research. Production flows should use your own validated data layer.`,
    `${country.ja}ページはどんな用途に向いていますか？`,
    `テスト、フォーム検証、デモ、住所形式の確認に向いています。本番用途では独自の検証とコンプライアンス確認を追加してください。`
  ),
  faq(
    `可以按${regionLabel.zh}筛选吗？`,
    `可以。先选定具体${regionLabel.zh}，再生成结果，工具会优先从对应地区的数据池中抽取。`,
    `Can I filter by ${regionLabel.en.toLowerCase()}?`,
    `Yes. Choose a specific ${regionLabel.en.toLowerCase()} first and the generator will prefer results from that filtered pool.`,
    `${regionLabel.ja}で絞り込めますか？`,
    `はい。先に特定の${regionLabel.ja}を選ぶと、その地域の結果を優先して生成します。`
  ),
  faq(
    "分享和保存是怎么工作的？",
    "保存结果使用浏览器本地存储。分享链接会保留国家、地区和 seed，这样同一个结果可以再次恢复。",
    "How do save and share work?",
    "Saved items use browser storage. Share links keep the country, region, and seed so the same result can be restored.",
    "保存と共有はどう動きますか？",
    "保存した結果はブラウザ内に保持されます。共有リンクには国、地域、seed が入り、同じ結果を再表示できます。"
  )
];

const usRegions: RegionRecord[] = usGeneratedRegions.map((region) => ({
  code: region.code,
  name: text(region.name.zh, region.name.en, region.name.ja)
}));

const countries: CountryRecord[] = [
  {
    code: "US",
    slug: "us",
    continent: "na",
    name: text("美国", "United States", "米国"),
    directoryExcerpt: text(
      "首页主国家页，围绕州筛选、ZIP Code 和字段复制展开。",
      "Primary home-page country targeting state filters, ZIP codes, and reusable field output.",
      "トップページの主力国ページで、州フィルター、ZIP Code、項目コピーに焦点を当てています。"
    ),
    heading: text("美国地址生成器", "US Address Generator", "米国住所ジェネレーター"),
    metaDescription: text(
      "按州筛选生成美国地址，支持 ZIP Code、复制、保存和分享，适合测试、表单验证和演示。",
      "Generate US addresses by state with ZIP code, copy, save, and share support for testing, demos, and form validation.",
      "州で絞り込んで US 住所を生成し、ZIP Code、コピー、保存、共有に対応します。"
    ),
    heroIntro: text(
      "首页直接承接美国地址生成需求，支持按州筛选后生成结构化结果。",
      "The home page targets the core US address generator intent and supports state-based filtering before generation.",
      "トップページは US 住所生成ニーズを直接受け、州を選んで結果を生成できます。"
    ),
    toolSummary: text(
      "美国页最适合作为首页，因为搜索意图明确，且州、ZIP Code、地址字段都能自然展开成 SEO 内容。",
      "The US page works well as the home page because the intent is clear and the state-plus-ZIP structure naturally supports SEO content.",
      "US ページは検索意図が明確で、州と ZIP Code を軸に説明を広げやすいため、トップに向いています。"
    ),
    regionLabel: text("州", "State", "州"),
    formatRules: list(
      [
        "常见顺序是门牌号 + 街道、城市、州缩写、ZIP Code。",
        "州字段在多数表单里会使用两位大写缩写，例如 CA、NY、TX。",
        "ZIP Code 通常为 5 位，也可能扩展为 ZIP+4。"
      ],
      [
        "The usual order is house number plus street, city, state abbreviation, and ZIP code.",
        "Most forms expect the state as a two-letter uppercase abbreviation such as CA, NY, or TX.",
        "ZIP codes are usually 5 digits, with ZIP+4 as an optional extension."
      ],
      [
        "一般的な順序は番地と通り名、都市、州略称、ZIP Code です。",
        "多くのフォームでは州は CA、NY、TX のような 2 文字略称で入力されます。",
        "ZIP Code は通常 5 桁で、場合によっては ZIP+4 も使われます。"
      ]
    ),
    regionNotes: list(
      [
        "运行时地址池覆盖 50 个州，适合首页直接做州筛选。",
        "州名称后附简称，便于对照表单下拉框和结账页。",
        "地址池增长时应继续按州分片，便于缓存与增量更新。"
      ],
      [
        "The runtime pool covers all 50 states so the home page can support direct state filtering.",
        "State labels are paired with abbreviations, which matches common checkout and sign-up flows.",
        "As the pool grows, keeping data split by state helps caching and incremental updates."
      ],
      [
        "実行時の住所プールは 50 州をカバーしており、トップページで直接州選択ができます。",
        "州ラベルに略称を添えることで、チェックアウトや登録フォームに合わせやすくなります。",
        "データが増えても州単位で分割しておくと、キャッシュや更新が管理しやすくなります。"
      ]
    ),
    useCases: list(
      [
        "结账页与注册页表单验证",
        "数据库样例填充与演示账号",
        "地址字段排版和复制交互测试"
      ],
      [
        "Checkout and sign-up form validation",
        "Sample records for demos and databases",
        "Field-layout and copy-interaction testing"
      ],
      [
        "チェックアウトや登録フォームの検証",
        "デモ用サンプルレコードやデータ投入",
        "項目レイアウトとコピー操作の確認"
      ]
    ),
    sampleAddress: list(
      [
        "Apple Park Visitor Center",
        "10600 N Tantau Ave",
        "Cupertino, CA 95014",
        "United States"
      ],
      [
        "Apple Park Visitor Center",
        "10600 N Tantau Ave",
        "Cupertino, CA 95014",
        "United States"
      ],
      [
        "Apple Park Visitor Center",
        "10600 N Tantau Ave",
        "Cupertino, CA 95014",
        "United States"
      ]
    ),
    faq: buildFaq(text("美国", "US", "米国"), text("州", "State", "州")),
    stats: [
      stats("覆盖州数", "Regions covered", "対象州数", "50", "首页覆盖美国 50 州。", "The US page covers all 50 states.", "US ページは 50 州をカバーします。"),
      stats("字段输出", "Output mode", "出力形式", "Structured", "结果按字段拆分，复制更顺手。", "Results are split into reusable fields.", "結果は項目ごとに分かれていて再利用しやすいです。"),
      stats("关键词方向", "Keyword angle", "キーワード軸", "US / ZIP", "适合承接 US address generator 与 ZIP Code 相关搜索。", "Good for US address generator and ZIP-related searches.", "US address generator と ZIP Code 系の検索意図に向いています。")
    ],
    regions: usRegions,
    addresses: [
      address(
        "us-ca-apple-park",
        "CA",
        text("Apple Park Visitor Center", "Apple Park Visitor Center", "Apple Park Visitor Center"),
        "10600 N Tantau Ave",
        "Cupertino",
        "95014",
        37.3349,
        -122.009
      ),
      address(
        "us-wa-pike-place",
        "WA",
        text("Pike Place Market", "Pike Place Market", "Pike Place Market"),
        "85 Pike St",
        "Seattle",
        "98101",
        47.6095,
        -122.3425
      ),
      address(
        "us-tx-austin-city-hall",
        "TX",
        text("Austin City Hall", "Austin City Hall", "Austin City Hall"),
        "301 W 2nd St",
        "Austin",
        "78701",
        30.264,
        -97.7474
      ),
      address(
        "us-dc-smithsonian-castle",
        "DC",
        text("Smithsonian Castle", "Smithsonian Castle", "Smithsonian Castle"),
        "1000 Jefferson Dr SW",
        "Washington",
        "20560",
        38.8887,
        -77.026
      )
    ],
    relatedPosts: ["us-address-format", "why-real-address-data", "us-tax-free-states-intro"]
  },
  {
    code: "HK",
    slug: "hk",
    continent: "apac",
    name: text("香港", "Hong Kong", "香港"),
    directoryExcerpt: text(
      "适合展示香港地址里楼宇、街道和区域并存的结构。",
      "Useful for Hong Kong address structure with building names, streets, and area-level filtering.",
      "ビル名、通り名、区域が混在する香港住所の構造確認に向いています。"
    ),
    heading: text("香港地址生成器", "Hong Kong Address Generator", "香港住所ジェネレーター"),
    metaDescription: text(
      "生成香港地址结果，支持区域筛选、复制、保存和分享，适合测试与地址格式研究。",
      "Generate Hong Kong address results with region filtering, copy, save, and share support.",
      "地域フィルター、コピー、保存、共有に対応した香港住所ジェネレーターです。"
    ),
    heroIntro: text(
      "香港地址更强调楼宇名称、街道和区域层级，适合单独做国家页解释。",
      "Hong Kong addresses lean heavily on building names, streets, and region layers, so they deserve a dedicated page.",
      "香港住所はビル名、通り、区域の比重が高く、専用ページで説明する価値があります。"
    ),
    toolSummary: text(
      "香港页适合承接与楼宇地址、街道写法、区域筛选和分区差异相关的搜索意图。",
      "The Hong Kong page supports queries around building-based addresses, street order, regional filters, and area-level variation.",
      "香港ページはビル住所、通り表記、地域フィルター、地域差に関する検索意図を受けやすい構成です。"
    ),
    regionLabel: text("区域", "Region", "地域"),
    formatRules: list(
      [
        "香港地址常会同时出现楼宇名、街道名和区域。",
        "很多英文表单会使用英文街道与区域名称，中文界面则保留中文楼宇语义。",
        "邮编字段通常不是香港地址的重点。"
      ],
      [
        "Hong Kong addresses often combine building names, street names, and regions in one result.",
        "English forms usually prefer English street and district naming, while Chinese pages may preserve building semantics.",
        "Postal code is not usually the primary field in Hong Kong address workflows."
      ],
      [
        "香港住所では、ビル名、通り名、地域名が同時に現れることが多いです。",
        "英語フォームでは英語の通り名や地区名が使われやすく、中国語 UI ではビル名の意味も残ります。",
        "郵便番号は香港住所では中心項目にならないことが多いです。"
      ]
    ),
    regionNotes: list(
      [
        "页面按港岛、九龙、新界做筛选后，会在多个商圈和街道种子之间切换。",
        "楼宇型地址结果更适合字段复制，而不是只显示一整段文本。",
        "如果地址池扩展，建议继续按区域维护来源。"
      ],
      [
        "After filtering by Hong Kong Island, Kowloon, or the New Territories, the generator rotates across multiple districts and street seeds.",
        "Building-heavy results are easier to use when field-level copy is available.",
        "As the dataset grows, keep entries grouped by region for easier maintenance."
      ],
      [
        "香港島、九龍、新界で絞り込んだ後も、複数の地区と通り種子を切り替えて生成できます。",
        "ビル名を含む結果は、全文より項目単位でコピーできる方が使いやすくなります。",
        "データが増える場合も、地域ごとの管理を続けると運用しやすくなります。"
      ]
    ),
    useCases: list(
      ["跨境站点香港地址字段测试", "楼宇型地址展示演示", "中英双语地址版式验证"],
      ["Hong Kong form-field testing", "Building-oriented address demos", "Bilingual address layout checks"],
      ["香港向けフォーム項目テスト", "ビル中心の住所デモ", "中英併記レイアウト確認"]
    ),
    sampleAddress: list(
      ["International Finance Centre", "8 Finance St", "Central, Hong Kong"],
      ["International Finance Centre", "8 Finance St", "Central, Hong Kong"],
      ["International Finance Centre", "8 Finance St", "Central, Hong Kong"]
    ),
    faq: buildFaq(text("香港", "Hong Kong", "香港"), text("区域", "region", "地域")),
    stats: [
      stats("覆盖区域", "Regions covered", "対象地域", "3", "覆盖港岛、九龙、新界。", "Covers Hong Kong Island, Kowloon, and the New Territories.", "香港島、九龍、新界をカバーします。"),
      stats("单区域深度", "Depth per region", "地域ごとの深さ", "150+", "每个区域由多个商圈和街道种子扩展到 150+ 结果。", "Each region expands to 150+ results from multiple district and street seeds.", "各地域は複数の地区と通り種子から 150 件以上の結果に広がります。"),
      stats("结构重点", "Format focus", "形式の焦点", "Building", "楼宇名称与区域层级是主要差异点。", "Building and district structure is the main differentiator.", "ビル名と地域構造が主な違いです。")
    ],
    regions: hkGeneratedRegions,
    addresses: hkGeneratedAddresses,
    relatedPosts: ["zip-vs-postal-code", "why-real-address-data"]
  },
  {
    code: "UK",
    slug: "uk",
    continent: "eu",
    name: text("英国", "United Kingdom", "英国"),
    directoryExcerpt: text(
      "围绕 postcode、post town 与地区过滤展开的英国地址页。",
      "UK generator page centered on postcode, post town, and regional address differences.",
      "postcode、post town、地域差に焦点を当てた英国住所ページです。"
    ),
    heading: text("英国地址生成器", "UK Address Generator", "英国住所ジェネレーター"),
    metaDescription: text(
      "生成英国地址结果，支持地区筛选、postcode 结构展示、复制与分享。",
      "Generate UK addresses with regional filters, postcode structure, copy, and share support.",
      "地域フィルター、postcode 表示、コピー、共有に対応した英国住所ジェネレーターです。"
    ),
    heroIntro: text(
      "英国地址最核心的识别点通常是 postcode，而不是美国式的州加 ZIP Code。",
      "UK address workflows usually revolve around postcode first, rather than a US-style state plus ZIP structure.",
      "英国住所では、US の州 + ZIP よりも postcode が中心的な識別要素になります。"
    ),
    toolSummary: text(
      "英国页适合承接 postcode、post town、地区差异和街道写法相关搜索意图。",
      "The UK page is a good match for postcode, post-town, regional variation, and street-format queries.",
      "英国ページは postcode、post town、地域差、通り表記に関する検索意図を受けやすい構成です。"
    ),
    regionLabel: text("地区", "Region", "地域"),
    formatRules: list(
      [
        "英国地址常见元素包括门牌号或楼名、街道、post town 和 postcode。",
        "postcode 在很多表单和物流场景里是最醒目的识别字段。",
        "同一国家内部还会出现 England、Scotland、Wales、Northern Ireland 等地区差异。"
      ],
      [
        "UK addresses often include a house number or building name, street, post town, and postcode.",
        "Postcode is one of the strongest signals in UK forms and delivery-related flows.",
        "Regional differences also appear across England, Scotland, Wales, and Northern Ireland."
      ],
      [
        "英国住所には番地または建物名、通り、post town、postcode がよく含まれます。",
        "postcode は英国のフォームや配送フローで特に重要な識別要素です。",
        "England、Scotland、Wales、Northern Ireland の違いも考慮する必要があります。"
      ]
    ),
    regionNotes: list(
      [
        "页面按英国四大区域分组后，会在多个城市和街道种子之间切换。",
        "postcode 字段应与 street、town 一起展示，便于用户理解结果。",
        "如果后续扩展城市池，建议继续按区域维护。"
      ],
      [
        "After choosing a UK region, the generator rotates across multiple cities and street seeds instead of staying near one landmark.",
        "Postcode should be shown together with street and town to keep the output understandable.",
        "If the city pool grows, keeping it grouped by region will help maintenance."
      ],
      [
        "英国 4 地域で分けた後も、複数の都市と通り種子を切り替えて生成できます。",
        "postcode は street や town と一緒に見せた方が結果を理解しやすくなります。",
        "都市データを増やす場合も、地域単位で管理すると保守しやすくなります。"
      ]
    ),
    useCases: list(
      ["英国注册与配送表单测试", "Postcode 字段演示", "多国家地址页对比"],
      ["UK registration and shipping-form testing", "Postcode field demos", "Cross-country address comparison"],
      ["英国向け登録・配送フォーム検証", "postcode 項目のデモ", "複数国住所ページの比較"]
    ),
    sampleAddress: list(
      ["City Hall", "The Queen's Walk", "London SE1 2AA", "United Kingdom"],
      ["City Hall", "The Queen's Walk", "London SE1 2AA", "United Kingdom"],
      ["City Hall", "The Queen's Walk", "London SE1 2AA", "United Kingdom"]
    ),
    faq: buildFaq(text("英国", "UK", "英国"), text("地区", "region", "地域")),
    stats: [
      stats("覆盖区域", "Regions covered", "対象地域", "4", "覆盖 England、Scotland、Wales、Northern Ireland。", "Covers England, Scotland, Wales, and Northern Ireland.", "England、Scotland、Wales、Northern Ireland をカバーします。"),
      stats("单区域深度", "Depth per region", "地域ごとの深さ", "150+", "每个区域由多个城市和街道种子扩展到 150+ 结果。", "Each region expands to 150+ results from multiple city and street seeds.", "各地域は複数の都市と通り種子から 150 件以上の結果に広がります。"),
      stats("关键词角度", "Keyword angle", "キーワード軸", "Postcode", "更适合 postcode 与 UK address 相关搜索。", "Well aligned with postcode and UK address queries.", "postcode と UK address 系の検索意図に合います。")
    ],
    regions: ukGeneratedRegions,
    addresses: ukGeneratedAddresses,
    relatedPosts: ["uk-address-format-guide", "zip-vs-postal-code"]
  },
  {
    code: "JP",
    slug: "jp",
    continent: "apac",
    name: text("日本", "Japan", "日本"),
    directoryExcerpt: text(
      "强调都道府县、邮编和日文/英文地址顺序差异的日本地址页。",
      "Japan generator page focused on prefectures, postal codes, and order differences between Japanese and English layouts.",
      "都道府県、郵便番号、日本語と英語の住所順序差に焦点を当てた日本ページです。"
    ),
    heading: text("日本地址生成器", "Japan Address Generator", "日本住所ジェネレーター"),
    metaDescription: text(
      "生成日本地址结果，支持都道府县筛选、邮编展示、复制、保存和分享。",
      "Generate Japanese address results with prefecture filtering, postal-code display, copy, save, and share support.",
      "都道府県フィルター、郵便番号表示、コピー、保存、共有に対応した日本住所ジェネレーターです。"
    ),
    heroIntro: text(
      "日本地址和欧美地址顺序差异明显，因此需要独立页面解释写法与字段结构。",
      "Japanese address order differs enough from Western layouts that it deserves its own explanation page.",
      "日本住所は欧米の住所順序と差が大きいため、独立した説明ページが必要です。"
    ),
    toolSummary: text(
      "日本页适合承接都道府县、邮编、城市/区筛选和日文地址顺序相关搜索。",
      "The Japan page is a good match for prefecture, postal-code, city-or-ward filtering, and Japanese-order address queries.",
      "都道府県、郵便番号、市区フィルター、日本語順序の住所検索意図に向いています。"
    ),
    regionLabel: text("都道府县", "Prefecture", "都道府県"),
    formatRules: list(
      [
        "日本地址常会从都道府县开始，再到市区町村、街区和建筑。",
        "邮编在日文界面里通常会单独展示。",
        "英文界面往往会把顺序改得更接近国际表单。"
      ],
      [
        "Japanese addresses commonly start with prefecture, then move toward city, ward, block, and building.",
        "Postal code is usually displayed as its own field in Japanese interfaces.",
        "English layouts often reverse the order to fit international forms."
      ],
      [
        "日本住所は都道府県から始まり、市区町村、街区、建物へと続く形が一般的です。",
        "郵便番号は日本語 UI では独立した項目として表示されることが多いです。",
        "英語レイアウトでは国際フォームに合わせて順序が変わることがあります。"
      ]
    ),
    regionNotes: list(
      [
        "页面按都道府县筛选后，会在多个城市 / 区和街道种子之间切换，不再只依赖单点漂移。",
        "相同地址在英文和日文界面里的展示顺序可能不同。",
        "如果后续加入更多城市，应继续保留都道府县层级。"
      ],
      [
        "After prefecture filtering, the generator rotates across multiple cities, wards, and street seeds instead of relying on a single drifted point.",
        "The same address may appear in a different order between Japanese and English interfaces.",
        "If more cities are added later, keep the prefecture layer in place."
      ],
      [
        "都道府県で絞り込んだ後も、複数の市区と通り種子を切り替えて生成でき、単一点のずらしに依存しません。",
        "同じ住所でも、日本語 UI と英語 UI で表示順が変わることがあります。",
        "都市を増やす場合も、都道府県レイヤーを維持すると分かりやすくなります。"
      ]
    ),
    useCases: list(
      ["日本表单和地址输入测试", "多语言地址顺序演示", "邮编字段与地区字段校验"],
      ["Japanese form and address-input testing", "Multilingual address-order demos", "Postal-code and region-field validation"],
      ["日本向けフォームと住所入力テスト", "多言語の住所順序デモ", "郵便番号と地域項目の確認"]
    ),
    sampleAddress: list(
      ["〒131-0045", "東京都墨田区押上1-1-2", "Japan"],
      ["1-1-2 Oshiage, Sumida, Tokyo 131-0045", "Japan"],
      ["〒131-0045", "東京都墨田区押上1-1-2", "Japan"]
    ),
    faq: buildFaq(text("日本", "Japan", "日本"), text("都道府県", "prefecture", "都道府県")),
    stats: [
      stats("覆盖地区", "Regions covered", "対象地域", "8", "覆盖 8 个高需求都道府县示例。", "Covers eight high-demand prefectures.", "需要の高い 8 つの都道府県をカバーします。"),
      stats("单地区深度", "Depth per prefecture", "都道府県ごとの深さ", "150+", "每个都道府县由多个城市 / 区和街道种子扩展到 150+ 结果。", "Each prefecture expands to 150+ results from multiple city and street seeds.", "各都道府県は複数の市区と通り種子から 150 件以上の結果に広がります。"),
      stats("顺序差异", "Order angle", "順序の違い", "JP / EN", "同一地址可在不同语言里用不同顺序展示。", "The same address can be shown in different orders by language.", "同じ住所でも言語によって表示順が変わります。")
    ],
    regions: jpGeneratedRegions,
    addresses: jpGeneratedAddresses,
    relatedPosts: ["japan-address-format", "zip-vs-postal-code"]
  },
  {
    code: "CA",
    slug: "ca",
    continent: "na",
    name: text("加拿大", "Canada", "カナダ"),
    directoryExcerpt: text(
      "围绕 province、postal code 和单位号顺序的加拿大地址页。",
      "Canada page focused on province, postal code, and unit-order conventions.",
      "province、postal code、unit 順序に焦点を当てたカナダ住所ページです。"
    ),
    heading: text("加拿大地址生成器", "Canada Address Generator", "カナダ住所ジェネレーター"),
    metaDescription: text(
      "生成加拿大地址结果，支持省份筛选、postal code 展示、复制、保存和分享。",
      "Generate Canadian address results with province filtering, postal code display, copy, save, and share support.",
      "州フィルター、postal code 表示、コピー、保存、共有に対応したカナダ住所ジェネレーターです。"
    ),
    heroIntro: text(
      "加拿大地址看起来接近美国，但 province 与 postal code 的规则和命名值得单独解释。",
      "Canadian addresses may look US-like at first glance, but province and postal-code behavior deserves its own page.",
      "カナダ住所は US と似て見えても、province と postal code の扱いに独自性があります。"
    ),
    toolSummary: text(
      "加拿大页适合承接 province、postal code、unit number 等搜索词。",
      "The Canada page matches searches around province abbreviations, postal code format, and unit numbers.",
      "province 略称、postal code 形式、unit number に関する検索意図を受けやすいページです。"
    ),
    regionLabel: text("省份", "Province", "州"),
    formatRules: list(
      [
        "加拿大地址常见结构包括 unit、street、city、province 和 postal code。",
        "province 通常使用缩写，例如 ON、BC、QC、AB。",
        "postal code 的读法和美国 ZIP Code 不同。"
      ],
      [
        "Canadian addresses often include unit, street, city, province, and postal code.",
        "Province is usually shown as an abbreviation such as ON, BC, QC, or AB.",
        "Canadian postal codes follow a different format from US ZIP codes."
      ],
      [
        "カナダ住所には unit、street、city、province、postal code が含まれることが多いです。",
        "province は ON、BC、QC、AB のような略称で表示されるのが一般的です。",
        "カナダの postal code は US の ZIP Code と形式が異なります。"
      ]
    ),
    regionNotes: list(
      [
        "省份筛选后，会在多个城市和街道种子之间切换，更接近真实地址池分布。",
        "postal code 与 province 一起展示会更易读。",
        "如果后续增加更多城市，建议仍按省维护地址池。"
      ],
      [
        "After filtering by province, the generator rotates across multiple cities and street seeds instead of relying on one anchor point.",
        "Postal code is easiest to read when shown next to the province context.",
        "If more cities are added, keep the pool organized by province."
      ],
      [
        "province で絞り込んだ後も、複数の都市と通り種子を切り替えて生成できます。",
        "postal code は province と一緒に見せると理解しやすくなります。",
        "都市を増やす場合も、province 単位で管理すると保守しやすくなります。"
      ]
    ),
    useCases: list(
      ["加拿大地址表单演示", "多国家 postal code 对比", "省份字段和完整地址的复制测试"],
      ["Canadian form demos", "Multi-country postal-code comparison", "Province-field and full-address copy testing"],
      ["カナダ向けフォームデモ", "複数国の postal code 比較", "province 項目と完全住所のコピー確認"]
    ),
    sampleAddress: list(
      ["Toronto City Hall", "100 Queen St W", "Toronto, ON M5H 2N2", "Canada"],
      ["Toronto City Hall", "100 Queen St W", "Toronto, ON M5H 2N2", "Canada"],
      ["Toronto City Hall", "100 Queen St W", "Toronto, ON M5H 2N2", "Canada"]
    ),
    faq: buildFaq(text("加拿大", "Canada", "カナダ"), text("省份", "province", "州")),
    stats: [
      stats("覆盖省份", "Regions covered", "対象州", "4", "覆盖 4 个核心省份示例。", "Covers four core provinces.", "主要な 4 州をカバーします。"),
      stats("单省深度", "Depth per province", "州ごとの深さ", "150+", "每个省份由多个城市和街道种子扩展到 150+ 结果。", "Each province expands to 150+ results from multiple city and street seeds.", "各州は複数の都市と通り種子から 150 件以上の結果に広がります。"),
      stats("字段重点", "Field focus", "項目の焦点", "Province", "province 与 postal code 是页面核心。", "Province plus postal code is the core pairing here.", "province と postal code の組み合わせが中心です。")
    ],
    regions: caGeneratedRegions,
    addresses: caGeneratedAddresses,
    relatedPosts: ["canada-address-format-guide", "zip-vs-postal-code"]
  },
  {
    code: "IN",
    slug: "in",
    continent: "apac",
    name: text("印度", "India", "インド"),
    directoryExcerpt: text(
      "适合解释 PIN Code、state、district 和 locality 关系的印度地址页。",
      "India page focused on PIN code, state, district, and locality structure.",
      "PIN Code、state、district、locality の関係を説明するインド住所ページです。"
    ),
    heading: text("印度地址生成器", "India Address Generator", "インド住所ジェネレーター"),
    metaDescription: text(
      "生成印度地址结果，支持州筛选、PIN Code 展示、复制、保存和分享。",
      "Generate Indian address results with state filtering, PIN code output, copy, save, and share support.",
      "州フィルター、PIN Code 表示、コピー、保存、共有に対応したインド住所ジェネレーターです。"
    ),
    heroIntro: text(
      "印度地址经常同时涉及 state、district、locality 和 PIN Code，需要独立国家页解释结构。",
      "Indian addresses often depend on state, district, locality, and PIN code together, which makes a dedicated page useful.",
      "インド住所では state、district、locality、PIN Code が一緒に意味を持つため、専用ページが役立ちます。"
    ),
    toolSummary: text(
      "印度页适合承接 PIN Code、district、locality、州筛选和地址结构相关搜索。",
      "The India page is a good fit for PIN code, district, locality, state filtering, and structure-focused queries.",
      "PIN Code、district、locality、州フィルター、住所構造に関する検索意図に合うページです。"
    ),
    regionLabel: text("州", "State", "州"),
    formatRules: list(
      [
        "印度地址常包含 house/flat number、road、locality、city、district、state 和 PIN Code。",
        "PIN Code 比 postcode 或 ZIP Code 更符合印度本地表达。",
        "locality 与 landmark 在很多表单里都很重要。"
      ],
      [
        "Indian addresses often include house or flat number, road, locality, city, district, state, and PIN code.",
        "PIN code is the more natural local term for India.",
        "Locality and landmark context can matter more than many users expect."
      ],
      [
        "インド住所には house / flat number、road、locality、city、district、state、PIN Code がよく含まれます。",
        "PIN Code は postcode や ZIP Code より自然なローカル表現です。",
        "locality や landmark の情報が重要になる場面も多くあります。"
      ]
    ),
    regionNotes: list(
      [
        "州筛选后，会在多个城市、district 和街道种子之间切换。",
        "如果页面要更贴近真实表单，应同时展示 locality 或 district 字段。",
        "后续扩展时建议继续按州维护地址池。"
      ],
      [
        "After filtering by state, the generator rotates across multiple cities, districts, and street seeds.",
        "If the page should feel closer to real forms, locality or district should stay visible beside the state.",
        "As the dataset grows, keeping the pool organized by state remains the cleanest approach."
      ],
      [
        "州で絞り込んだ後も、複数の都市、district、通り種子を切り替えて生成できます。",
        "実際のフォームに近づけるなら、state と一緒に locality や district も見せる方が自然です。",
        "データが増えても、州単位で管理する形を維持するのが分かりやすいです。"
      ]
    ),
    useCases: list(
      ["印度地址输入表单测试", "PIN Code 与 state 关联验证", "多国家地址格式对比"],
      ["Indian form-field testing", "PIN-code and state association checks", "Cross-country address-format comparison"],
      ["インド向けフォーム項目テスト", "PIN Code と state の対応確認", "複数国の住所形式比較"]
    ),
    sampleAddress: list(
      ["Kartavya Path", "New Delhi, Delhi 110011", "India"],
      ["Kartavya Path", "New Delhi, Delhi 110011", "India"],
      ["Kartavya Path", "New Delhi, Delhi 110011", "India"]
    ),
    faq: buildFaq(text("印度", "India", "インド"), text("州", "state", "州")),
    stats: [
      stats("覆盖州数", "Regions covered", "対象州数", "5", "覆盖 5 个高需求州示例。", "Covers five high-demand state examples.", "需要の高い 5 州をカバーします。"),
      stats("单州深度", "Depth per state", "州ごとの深さ", "150+", "每个州由多个城市、district 和街道种子扩展到 150+ 结果。", "Each state expands to 150+ results from multiple city, district, and street seeds.", "各州は複数の都市、district、通り種子から 150 件以上の結果に広がります。"),
      stats("字段重点", "Field focus", "項目の焦点", "PIN", "PIN Code 与州字段是核心。", "PIN code and state fields are the core signals.", "PIN Code と州項目が中心です。")
    ],
    regions: inGeneratedRegions,
    addresses: inGeneratedAddresses,
    relatedPosts: ["india-address-format-guide", "why-real-address-data"]
  },
  {
    code: "TW",
    slug: "tw",
    continent: "apac",
    name: text("台湾", "Taiwan", "台湾"),
    directoryExcerpt: text(
      "支持六都筛选、邮递区号与繁英结果一键切换的台湾地址页。",
      "Taiwan address page with major city filters, postal codes, and instant Traditional Chinese / English switching.",
      "六都フィルター、郵便番号、繁体字・英語の結果切替に対応した台湾住所ページです。"
    ),
    heading: text("台湾地址生成器", "Taiwan Address Generator", "台湾住所ジェネレーター"),
    metaDescription: text(
      "生成含台湾六都真实路名、行政区与邮递区号的台湾地址，支持繁英切换、复制、保存和分享。",
      "Generate realistic Taiwan addresses with city filters, postal codes, and Traditional Chinese / English switching for QA and form validation.",
      "台湾の主要都市と郵便番号に対応した住所を生成できます。繁体字・英語切替、コピー、保存、共有に対応しています。"
    ),
    heroIntro: text(
      "台湾地址兼顾繁體中文与英文两种书写顺序，支持按六都筛选并在结果区一键切换繁英显示。",
      "Taiwan addresses follow distinct Traditional Chinese and English ordering, with city filtering and instant bilingual result switching.",
      "台湾住所は繁体字と英語で記載順序が異なるため、主要都市フィルターと結果の繁英切替を備えています。"
    ),
    toolSummary: text(
      "台湾页适合测试繁體中文与英文地址顺序差异、3/5 码邮递区号及行政区字段。",
      "The Taiwan page fits bilingual address-order testing, 3/5-digit postal validation, and district field checks.",
      "台湾ページは繁英の住所順序差、3〜5 桁郵便番号、行政区項目の検証に向いています。"
    ),
    regionLabel: text("县市", "City", "都市"),
    formatRules: list(
      [
        "繁體中文格式通常从邮递区号与县市开始，依次写行政区、路名、段数与門牌號。",
        "英文格式则从门牌号（No.）、路名、行政区、县市、邮递区号到 Taiwan 由小到大排列。",
        "前 3 码邮递区号直接对应县市与行政区，如 110 对应臺北市信義區。"
      ],
      [
        "Traditional Chinese Taiwan addresses run from postal code and city down to district, road, section, and number.",
        "English Taiwan addresses reverse that order from house number (No.) up to district, city, postal code, and Taiwan.",
        "The leading 3 digits map directly to city and district, such as 110 for Xinyi District, Taipei."
      ],
      [
        "繁体字表記は郵便番号・市・行政区・通り・段・番地の順（大から小）で記載します。",
        "英語表記は番地（No.）・通り・行政区・市・郵便番号・Taiwan の順（小から大）になります。",
        "先頭 3 桁の郵便番号が市と行政区に対応しています（例：110 は台北市信義区）。"
      ]
    ),
    regionNotes: list(
      [
        "覆盖台北、新北、台中、高雄、桃园、台南六都真实商业与公共门牌。",
        "默认输出繁體中文结果，点击结果区 English 可秒切对应官方英文路名与拼音姓名。",
        "所有地址均来自真实道路字典，无私人住宅与伪造门牌。"
      ],
      [
        "Covers real commercial and public street numbers across Taipei, New Taipei, Taichung, Kaohsiung, Taoyuan, and Tainan.",
        "Defaults to Traditional Chinese results and switches instantly to matched English road names in the result panel.",
        "Every entry uses verified bilingual street records with no synthetic house-number offsets."
      ],
      [
        "台北・新北・台中・高雄・桃園・台南の 6 直轄市にある実在の商業・公共施設の番地を収録しています。",
        "初期表示は繁体字で、結果欄の English ボタンから対応する公式英語表記へ即座に切り替えられます。",
        "すべて実在の二言語道路データに基づき、番地の擬似生成は行いません。"
      ]
    ),
    useCases: list(
      ["跨境电商与繁中/英文双语表单测试", "台湾 3/5 码邮递区号与行政区校验", "繁体与拉丁字符混排场景演示"],
      ["Bilingual Traditional Chinese / English form testing", "Taiwan 3/5-digit postal code and district checks", "Cross-border checkout demos"],
      ["繁英二言語フォームの入力検証", "台湾の郵便番号・行政区バリデーション", "越境チェックアウトのデモ"]
    ),
    sampleAddress: list(
      ["110 臺北市信義區信義路五段122號", "No. 122, Section 5, Xinyi Road", "Xinyi Dist., Taipei City 110", "Taiwan"],
      ["No. 122, Section 5, Xinyi Road", "Xinyi Dist., Taipei City 110", "Taiwan"],
      ["110 臺北市信義區信義路五段122號", "No. 122, Section 5, Xinyi Road", "Xinyi Dist., Taipei City 110, Taiwan"]
    ),
    faq: buildFaq(text("台湾", "Taiwan", "台湾"), text("县市", "city", "都市")),
    stats: [
      stats("覆盖六都", "Cities covered", "対象都市", "6", "覆盖台北、新北、台中、高雄、桃园、台南六都。", "Covers Taipei, New Taipei, Taichung, Kaohsiung, Taoyuan, and Tainan.", "台北・新北・台中・高雄・桃園・台南の 6 市をカバーします。"),
      stats("真实门牌", "Real addresses", "実在番地", "300", "全部为真实繁英双语商业与公共设施门牌。", "300 real bilingual commercial and public street records.", "すべて実在する繁英二言語の商業・公共施設データです。"),
      stats("双语结果", "Bilingual output", "二言語切替", "繁 / EN", "默认繁體中文，结果区一键 0ms 切换英文。", "Traditional Chinese default with instant English toggle.", "繁体字を初期表示し、結果欄で即座に英語へ切替可能です。")
    ],
    regions: twGeneratedRegions,
    addresses: twGeneratedAddresses,
    relatedPosts: ["taiwan-address-format-guide", "zip-vs-postal-code"]
  },
  {
    code: "SG",
    slug: "sg",
    continent: "apac",
    name: text("新加坡", "Singapore", "シンガポール"),
    directoryExcerpt: text(
      "聚焦 6 位真实 Postal Code 与五大规划分区的新加坡地址页。",
      "Singapore address page focused on accurate 6-digit postal codes and five URA regions.",
      "6 桁郵便番号と 5 地域区分に対応したシンガポール住所ページです。"
    ),
    heading: text("新加坡地址生成器", "Singapore Address Generator", "シンガポール住所ジェネレーター"),
    metaDescription: text(
      "生成带真实 6 位 Postal Code 与五大分区的新加坡地址，支持复制、保存、地图查看与分享。",
      "Generate Singapore addresses with valid 6-digit postal codes across all five regions for QA, checkout testing, and form validation.",
      "実在の 6 桁郵便番号と 5 地域フィルターに対応したシンガポール住所を生成できます。コピー・保存・共有に対応しています。"
    ),
    heroIntro: text(
      "新加坡地址结构紧凑且高度依赖 6 位 Postal Code 定位建筑，支持按五大区域筛选生成真实门牌。",
      "Singapore addresses are compact and rely heavily on 6-digit postal codes to pinpoint buildings, with filtering across five regions.",
      "シンガポール住所は 6 桁郵便番号で建物を特定する簡潔な構成で、5 地域から絞り込んで生成できます。"
    ),
    toolSummary: text(
      "新加坡页适合验证 6 位纯数字邮编规则、无州/省层级表单以及 +65 手机号格式。",
      "The Singapore page is ideal for 6-digit numeric postal rules, no-state form layouts, and +65 phone checks.",
      "6 桁郵便番号ルール、州項目のないフォーム、+65 電話番号の検証に適しています。"
    ),
    regionLabel: text("区域", "Region", "地域"),
    formatRules: list(
      [
        "新加坡标准邮编固定为 6 位数字，前 2 位对应邮区（Sector 01–82），后 4 位定位具体建筑。",
        "标准格式通常为「门牌 + 街道名，Singapore + 6 位邮编」，无需填写州或省字段。",
        "英文路名清晰统一，常与楼栋或商圈规划区配合使用。"
      ],
      [
        "Singapore postal codes are fixed at 6 digits: the first 2 digits mark the sector (01–82) and the last 4 identify the building.",
        "Standard format pairs street number and street name with 'Singapore' plus the 6-digit postal code—no state field is used.",
        "Street naming is clean English and pairs cleanly with planning-area districts."
      ],
      [
        "シンガポールの郵便番号は固定 6 桁で、先頭 2 桁がセクター（01〜82）、下 4 桁が建物を示します。",
        "基本形式は「番地・通り名, Singapore + 6 桁郵便番号」で、州項目は不要です。",
        "通り名は英語で統一されており、各地区名と組み合わせて確認できます。"
      ]
    ),
    regionNotes: list(
      [
        "覆盖中区、东区、西区、东北区与北区 5 大规划区域。",
        "300 条地址对应 300 个独立真实 6 位 Postal Code，避免邮编重复。",
        "号码段按 +65 8xxx/9xxx 本地手机号规则生成。"
      ],
      [
        "Covers Central, East, West, North-East, and North planning regions.",
        "Includes 300 real addresses mapped to 300 distinct 6-digit postal codes.",
        "Generates local +65 8xxx/9xxx mobile number formats."
      ],
      [
        "中央・東部・西部・北東部・北部の 5 地域をカバーしています。",
        "300 件すべてが異なる実在 6 桁郵便番号に対応しています。",
        "電話番号は現地携帯形式（+65 8xxx/9xxx）で生成されます。"
      ]
    ),
    useCases: list(
      ["东南亚跨境电商与 SaaS 注册表单测试", "6 位纯数字 Postal Code 校验", "无 State/Province 字段的地址布局验证"],
      ["Southeast Asia e-commerce and SaaS sign-up tests", "6-digit numeric postal code validation", "No-state address form layout checks"],
      ["東南アジア向け EC・SaaS 登録テスト", "6 桁郵便番号バリデーション", "州項目のない住所フォーム検証"]
    ),
    sampleAddress: list(
      ["391A Orchard Road", "Singapore 238873"],
      ["391A Orchard Road", "Singapore 238873"],
      ["391A Orchard Road", "Singapore 238873"]
    ),
    faq: buildFaq(text("新加坡", "Singapore", "シンガポール"), text("区域", "region", "地域")),
    stats: [
      stats("覆盖分区", "Regions covered", "対象地域", "5", "覆盖新加坡 5 大规划区域。", "Covers all five Singapore planning regions.", "シンガポールの 5 地域をすべてカバーします。"),
      stats("独立邮编", "Unique postcodes", "固有郵便番号", "300", "300 条真实商业/公共门牌，对应 300 个独立 6 位邮编。", "300 real commercial/public records with 300 distinct 6-digit postcodes.", "300 件の実在番地と 300 個の固有 6 桁郵便番号を収録。"),
      stats("字段重点", "Field focus", "項目の焦点", "6-Digit", "6 位 Postal Code 是新加坡地址核心。", "6-digit postal code precision is the key signal.", "6 桁郵便番号の正確性が中心です。")
    ],
    regions: sgGeneratedRegions,
    addresses: sgGeneratedAddresses,
    relatedPosts: ["singapore-address-format-guide", "zip-vs-postal-code"]
  },
  {
    code: "AU",
    slug: "au",
    continent: "apac",
    name: text("澳大利亚", "Australia", "オーストラリア"),
    directoryExcerpt: text(
      "支持澳洲核心州筛选、Suburb 与 4 位 Postcode 匹配的澳大利亚地址页。",
      "Australia address page with state filters, real suburbs, and state-matched 4-digit postcodes.",
      "主要州フィルター、Suburb、州と一致する 4 桁郵便番号に対応したオーストラリア住所ページです。"
    ),
    heading: text("澳大利亚地址生成器", "Australia Address Generator", "オーストラリア住所ジェネレーター"),
    metaDescription: text(
      "生成带新南威尔士、维多利亚等核心州与匹配 4 位 Postcode 的澳大利亚规范地址，支持复制、保存和分享。",
      "Generate Australian addresses by state with matching 4-digit postcodes and suburbs for QA, shipping forms, and database seeding.",
      "NSW・VIC・QLD など主要州と 4 桁郵便番号が一致するオーストラリア住所を生成できます。コピー・保存・共有に対応。"
    ),
    heroIntro: text(
      "澳大利亚地址强调 Suburb、州缩写（NSW/VIC/QLD/WA/SA）与 4 位 Postcode 号段一致，适合亚太英语表单测试。",
      "Australian addresses combine street, suburb, state abbreviation, and state-matched 4-digit postcodes for reliable form testing.",
      "オーストラリア住所は Suburb、州略称、4 桁郵便番号の整合が重要なため、州別に実在番地を生成できます。"
    ),
    toolSummary: text(
      "澳大利亚页适合校验 4 位 Postcode 与州号段联动、Suburb 字段与 +61 手机格式。",
      "The Australia page fits 4-digit state-postcode validation, suburb fields, and +61 mobile formatting.",
      "4 桁郵便番号と州の整合チェック、Suburb 項目、+61 電話番号形式の確認に適しています。"
    ),
    regionLabel: text("州", "State", "州"),
    formatRules: list(
      [
        "澳大利亚标准顺序为「门牌街道，Suburb，州缩写 + 4 位 Postcode，Australia」。",
        "4 位 Postcode 与州严格对应：NSW 为 2xxx、VIC 为 3xxx、QLD 为 4xxx、SA 为 5xxx、WA 为 6xxx。",
        "街道后通常填写具体城区 Suburb（如 Camperdown、Bondi Beach）而非泛称大都市名。"
      ],
      [
        "Standard Australian order is street, suburb, state abbreviation plus 4-digit postcode, and Australia.",
        "4-digit postcodes strictly map to states: NSW 2xxx, VIC 3xxx, QLD 4xxx, SA 5xxx, and WA 6xxx.",
        "The locality line uses the specific suburb (such as Camperdown or Bondi Beach) rather than only a metro label."
      ],
      [
        "標準順序は「番地・通り、Suburb、州略称 + 4 桁郵便番号、Australia」です。",
        "4 桁郵便番号は州ごとに決まっています（NSW 2xxx、VIC 3xxx、QLD 4xxx、SA 5xxx、WA 6xxx）。",
        "都市名欄には具体的な Suburb（地区名）を入れるのが一般的です。"
      ]
    ),
    regionNotes: list(
      [
        "覆盖新南威尔士、维多利亚、昆士兰、西澳、南澳 5 大核心州。",
        "300 条真实商业与公共门牌覆盖 300 个独立 4 位 Postcode。",
        "每条记录均校验 Postcode 与所属州号段严格一致。"
      ],
      [
        "Covers New South Wales, Victoria, Queensland, Western Australia, and South Australia.",
        "300 real commercial and public street records span 300 distinct 4-digit postcodes.",
        "Every entry is validated so the 4-digit postcode matches its state range."
      ],
      [
        "NSW・VIC・QLD・WA・SA の主要 5 州をカバーしています。",
        "300 件の実在番地で 300 個の固有 4 桁郵便番号を収録しています。",
        "全件で州と郵便番号帯の整合を検証済みです。"
      ]
    ),
    useCases: list(
      ["澳洲电商配送与账单地址测试", "州缩写与 4 位 Postcode 联动校验", "英语市场多国表单字段对比"],
      ["Australian shipping and billing form testing", "State-abbreviation and 4-digit postcode cross-checks", "Multi-country English form comparisons"],
      ["オーストラリア向け配送・請求フォーム検証", "州略称と 4 桁郵便番号の整合確認", "英語圏フォームの項目比較"]
    ),
    sampleAddress: list(
      ["38 College Street", "Sydney, NSW 2010", "Australia"],
      ["38 College Street", "Sydney, NSW 2010", "Australia"],
      ["38 College Street", "Sydney, NSW 2010", "Australia"]
    ),
    faq: buildFaq(text("澳大利亚", "Australia", "オーストラリア"), text("州", "state", "州")),
    stats: [
      stats("覆盖核心州", "States covered", "対象州", "5", "覆盖 NSW、VIC、QLD、WA、SA 五大州。", "Covers NSW, VIC, QLD, WA, and SA.", "NSW・VIC・QLD・WA・SA の 5 州をカバーします。"),
      stats("独立邮编", "Unique postcodes", "固有郵便番号", "300", "300 条真实门牌对应 300 个独立 4 位邮编。", "300 real street records with 300 unique 4-digit postcodes.", "300 件の実在番地と 300 個の固有 4 桁郵便番号を収録。"),
      stats("字段重点", "Field focus", "項目の焦点", "Suburb", "Suburb、州缩写与 4 位 Postcode 严格匹配。", "Suburb, state code, and 4-digit postcode alignment.", "Suburb・州略称・4 桁郵便番号の整合が中心です。")
    ],
    regions: auGeneratedRegions,
    addresses: auGeneratedAddresses,
    relatedPosts: ["australia-address-format-guide", "zip-vs-postal-code"]
  },
  {
    code: "DE",
    slug: "de",
    continent: "eu",
    name: text("德国", "Germany", "ドイツ"),
    directoryExcerpt: text(
      "符合德式「街名在前、门牌在后」与 5 位 PLZ 邮编规范的德国地址页。",
      "Germany address page using authentic street-before-number formatting and valid 5-digit PLZ codes.",
      "通り名の後に番地を置くドイツ標準形式と 5 桁 PLZ に対応したドイツ住所ページです。"
    ),
    heading: text("德国地址生成器", "Germany Address Generator", "ドイツ住所ジェネレーター"),
    metaDescription: text(
      "生成符合德式街道门牌顺序与 5 位 PLZ 邮编的德国规范地址，覆盖柏林、慕尼黑、科隆、法兰克福与汉堡。",
      "Generate authentic German addresses with street-plus-number order and 5-digit PLZ codes across Berlin, Bavaria, NRW, Hesse, and Hamburg.",
      "ドイツ標準の通り名＋番地形式と 5 桁 PLZ 郵便番号に対応したドイツ住所を生成できます。コピー・保存・共有に対応。"
    ),
    heroIntro: text(
      "德国地址采用「街道名 + 门牌号」及「5 位 PLZ + 城市」顺序，并含真实德语字符，适合欧洲表单与编码测试。",
      "German addresses put house numbers after street names and 5-digit PLZ codes before city names, ideal for European QA and UTF-8 testing.",
      "ドイツ住所は通り名の後ろに番地、都市名の前に 5 桁 PLZ を置くのが標準で、欧州向けフォームや文字コード検証に最適です。"
    ),
    toolSummary: text(
      "德国页适合验证欧洲 5 位 PLZ 邮编、德式街道门牌顺序以及 ä/ö/ü/ß 字符兼容性。",
      "The Germany page is built for 5-digit PLZ validation, German street ordering, and Umlaut/ß character testing.",
      "5 桁 PLZ 検証、ドイツ式通り番地順序、ä/ö/ü/ß の UTF-8 互換性テストに向いています。"
    ),
    regionLabel: text("联邦州", "State", "連邦州"),
    formatRules: list(
      [
        "德国门牌号位于街道名之后，如 Kantstraße 30、Dorotheenstraße 30。",
        "5 位邮编（PLZ）固定写在城市名之前且中间以空格分隔，如 10117 Berlin。",
        "真实德语街道与城市名包含 ä、ö、ü、ß 字符，适合提前检测表单编码兼容性。"
      ],
      [
        "German house numbers follow the street name, such as Kantstraße 30 or Dorotheenstraße 30.",
        "The 5-digit Postleitzahl (PLZ) always precedes the city name with a space, such as 10117 Berlin.",
        "Authentic names include ä, ö, ü, and ß characters, helping catch UTF-8 or regex issues early."
      ],
      [
        "番地は通り名の後ろに書きます（例：Kantstraße 30、Dorotheenstraße 30）。",
        "5 桁の郵便番号（PLZ）は必ず都市名の前に半角スペース区切りで置きます（例：10117 Berlin）。",
        "ä・ö・ü・ß を含む実在表記により、UTF-8 や入力制限の不具合を早期に確認できます。"
      ]
    ),
    regionNotes: list(
      [
        "覆盖柏林、巴伐利亚（慕尼黑/纽伦堡）、北威州（科隆/杜塞尔多夫/多特蒙德）、黑森州（法兰克福）与汉堡 5 大核心州。",
        "300 条真实商业/公共门牌对应 287 个独立 5 位 PLZ 邮编。",
        "号码段按德国 +49 手机号码规范生成，搭配德语常见姓名。"
      ],
      [
        "Covers Berlin, Bavaria (Munich/Nuremberg), North Rhine-Westphalia (Cologne/Düsseldorf/Dortmund), Hesse (Frankfurt), and Hamburg.",
        "300 real commercial/public records span 287 distinct 5-digit PLZ postal codes.",
        "Pairs authentic German names with +49 mobile formats."
      ],
      [
        "ベルリン・バイエルン・ノルトライン＝ヴェストファーレン・ヘッセン・ハンブルクの主要 5 州をカバー。",
        "300 件の実在番地に 287 個の固有 5 桁 PLZ を収録しています。",
        "ドイツの一般的な氏名と +49 携帯番号形式を組み合わせて生成します。"
      ]
    ),
    useCases: list(
      ["欧洲区电商与支付表单测试", "5 位 PLZ 邮编与德式街名顺序校验", "UTF-8 特殊字符（ä/ö/ü/ß）输入兼容性验证"],
      ["European checkout and payment form testing", "5-digit PLZ and street-plus-number validation", "UTF-8 Umlaut and ß input compatibility checks"],
      ["欧州向け EC・決済フォーム検証", "5 桁 PLZ と通り名＋番地形式の確認", "ä/ö/ü/ß など UTF-8 文字の互換テスト"]
    ),
    sampleAddress: list(
      ["Dorotheenstraße 30", "10117 Berlin", "Germany"],
      ["Dorotheenstraße 30", "10117 Berlin", "Germany"],
      ["Dorotheenstraße 30", "10117 Berlin", "Germany"]
    ),
    faq: buildFaq(text("德国", "Germany", "ドイツ"), text("联邦州", "state", "連邦州")),
    stats: [
      stats("覆盖联邦州", "States covered", "対象州", "5", "覆盖柏林、巴伐利亚、北威、黑森、汉堡 5 大核心州。", "Covers Berlin, Bavaria, NRW, Hesse, and Hamburg.", "主要 5 連邦州をカバーします。"),
      stats("独立 PLZ", "Unique PLZ", "固有 PLZ", "287", "300 条真实门牌覆盖 287 个独立 5 位 PLZ 邮编。", "300 real street records across 287 distinct 5-digit PLZ codes.", "300 件の実在番地で 287 個の固有 5 桁 PLZ を収録。"),
      stats("字段重点", "Field focus", "項目の焦点", "PLZ", "街名在前与 5 位 PLZ 在城市前是德国核心规范。", "Street-before-number and PLZ-before-city formatting.", "通り名＋番地と PLZ 先行の標準形式が中心です。")
    ],
    regions: deGeneratedRegions,
    addresses: deGeneratedAddresses,
    relatedPosts: ["germany-address-format-guide", "zip-vs-postal-code"]
  }
];

export { countries };

export function getCountryBySlug(slug: string) {
  return countries.find((country) => country.slug === slug);
}

export function getRegionName(country: CountryRecord, regionCode: string, locale: Locale) {
  return country.regions.find((region) => region.code === regionCode)?.name[locale] ?? regionCode;
}
