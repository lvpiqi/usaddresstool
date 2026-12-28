import type { CountryRecord } from "../data/countries";
import type { Locale, LocalizedText } from "../data/site";

interface CountryFaqEntry {
  question: LocalizedText;
  answer: LocalizedText;
}

interface CountrySeoProfile {
  generatorTitle: LocalizedText;
  generatorDescription: LocalizedText;
  formatDescription: LocalizedText;
  faq: CountryFaqEntry[];
}

const text = (zh: string, en: string, ja: string): LocalizedText => ({ zh, en, ja });

const faq = (
  zhQuestion: string,
  zhAnswer: string,
  enQuestion: string,
  enAnswer: string,
  jaQuestion: string,
  jaAnswer: string
): CountryFaqEntry => ({
  question: text(zhQuestion, enQuestion, jaQuestion),
  answer: text(zhAnswer, enAnswer, jaAnswer)
});

const countrySeoProfiles: Record<string, CountrySeoProfile> = {
  us: {
    generatorTitle: text(
      "美国地址生成器",
      "US Address Generator",
      "米国住所ジェネレーター"
    ),
    generatorDescription: text(
      "真实有效美国地址生成器，秒级生成含 ZIP 邮编的美国地址。支持州筛选、复制、保存和分享，适合软件测试、数据库填充与表单验证。",
      "Generate US addresses with state filters and ZIP codes for QA, database seeding, form validation, and demo flows. Copy-ready, shareable, and free to use.",
      "州で絞り込みながら ZIP Code 付きの米国住所を生成できます。QA、フォーム検証、データ投入、デモ向けに使いやすく、コピーと共有にも対応しています。"
    ),
    formatDescription: text(
      "查看美国地址格式、州缩写与 ZIP Code 规则，了解街道、城市、州和邮编的填写顺序，适合表单验证与地址格式研究。",
      "Learn the US address format, including street-city-state order, state abbreviations, and ZIP code rules for validation and address research.",
      "米国住所の形式、州略称、ZIP Code の扱いを確認できます。住所順序の確認やフォーム検証に向いたガイドです。"
    ),
    faq: [
      faq(
        "美国地址结果里最关键的字段是什么？",
        "美国地址最重要的组合通常是街道、城市、州缩写和 ZIP 邮编。做注册页、结账页或数据库填充时，这四个字段通常决定地址是否看起来真实可用。",
        "Which fields matter most in a US address?",
        "Street, city, state abbreviation, and ZIP code are the core US address fields. Those four fields usually decide whether the result looks usable in sign-up, checkout, or seeded test data.",
        "米国住所で特に重要な項目は何ですか？",
        "米国住所では street、city、state 略称、ZIP Code の組み合わせが中心です。登録フォームやチェックアウト画面では、この4項目が自然さを左右します。"
      ),
      faq(
        "为什么美国页要支持按州筛选？",
        "因为美国地址在表单里通常以州为主维度组织，很多测试流程也会指定某个州来验证税费、物流、地区限制或州缩写写法。",
        "Why does the US page need state filtering?",
        "US forms are commonly organized around the state field, and many QA flows need a specific state to test taxes, logistics, regional restrictions, or abbreviation handling.",
        "なぜ米国ページでは州フィルターが重要ですか？",
        "米国の住所入力は州を中心に扱うことが多く、税計算、配送、地域制限、略称表示の確認でも州指定が必要になるためです。"
      ),
      faq(
        "这个美国地址页适合哪些场景？",
        "它更适合软件测试、表单验证、演示账号、数据库样例和地址格式研究。正式业务上线前，仍应接入你自己的地址校验与风控流程。",
        "What is this US address page best suited for?",
        "It is best for software testing, form validation, demo records, seeded datasets, and address-format research. Production use should still rely on your own validation and compliance layer.",
        "この米国住所ページはどんな用途に向いていますか？",
        "ソフトウェアテスト、フォーム検証、デモ用データ、シード投入、住所形式の確認に向いています。本番運用では独自の検証とコンプライアンス対応が必要です。"
      )
    ]
  },
  hk: {
    generatorTitle: text(
      "香港地址生成器，支持地区筛选与街道格式",
      "Hong Kong Address Generator by Region",
      "香港住所ジェネレーター（地域絞り込み）"
    ),
    generatorDescription: text(
      "生成包含地区、街道与楼宇信息的香港地址，适合跨境表单测试、地址字段验证与演示场景，支持复制、保存和分享。",
      "Generate Hong Kong addresses with district, street, and building-style structure for QA, demos, and form validation. Supports region filtering, copy, save, and share.",
      "地区・通り・建物名の構成を含む香港住所を生成できます。フォーム検証、QA、デモ用に使いやすく、地域フィルターとコピー共有に対応しています。"
    ),
    formatDescription: text(
      "查看香港地址格式，重点了解楼宇名、街道顺序与区域写法，适合跨境表单验证与地址格式研究。",
      "Learn the Hong Kong address format with building names, street order, and regional naming for form validation and address research.",
      "香港住所の形式を確認し、建物名、通り順、地域表記を把握できます。フォーム検証や住所研究向けのページです。"
    ),
    faq: [
      faq(
        "香港地址为什么经常带楼宇名称？",
        "因为香港很多地址场景会同时使用楼宇名、街道名和区域名。对跨境表单来说，只显示街道往往还不够，楼宇信息也会影响地址可读性。",
        "Why do Hong Kong addresses often include building names?",
        "Many Hong Kong addresses combine building names, street names, and region names together. For cross-border forms, street-only output often feels incomplete without the building layer.",
        "香港住所に建物名が入ることが多いのはなぜですか？",
        "香港の住所は建物名、通り名、地域名を組み合わせることが多く、通りだけでは不十分に見えるケースが多いからです。"
      ),
      faq(
        "香港页的地区筛选有什么作用？",
        "地区筛选会优先在香港岛、九龙或新界等区域内切换结果，让地址更符合本地分区习惯，也更适合测试区域字段。",
        "What does region filtering do on the Hong Kong page?",
        "The filter rotates results within Hong Kong Island, Kowloon, or the New Territories so the output stays closer to local address organization and region-field testing.",
        "香港ページの地域フィルターにはどんな意味がありますか？",
        "香港島、九龍、新界などの範囲で結果を切り替えることで、現地の住所整理に近い形で地域項目を検証しやすくなります。"
      ),
      faq(
        "香港地址页更适合什么类型的测试？",
        "更适合跨境站点、账单地址表单、区域字段展示和中英文地址结构演示。尤其适合验证楼宇名与街道并存的布局。",
        "What kinds of workflows fit the Hong Kong address page best?",
        "It is a strong fit for cross-border forms, billing-address testing, region display checks, and bilingual address demos, especially when building names and street lines appear together.",
        "香港住所ページはどんな検証に向いていますか？",
        "越境サイトのフォーム、請求先住所、地域表示、日英併記の住所デモに向いています。建物名と通りを同時に扱う確認にも適しています。"
      )
    ]
  },
  uk: {
    generatorTitle: text(
      "英国地址生成器，支持 Postcode 与地区筛选",
      "UK Address Generator with Postcode",
      "英国住所ジェネレーター（postcode対応）"
    ),
    generatorDescription: text(
      "生成带 postcode、地区与街道字段的英国地址，适合注册测试、表单验证、数据库填充与演示，支持复制、保存和分享。",
      "Generate UK addresses with postcode, regional filters, and copy-ready fields for QA, sign-up testing, database seeding, and demos.",
      "postcode と地域フィルターに対応した英国住所を生成できます。登録フォーム検証、QA、データ投入、デモ用途に向いています。"
    ),
    formatDescription: text(
      "查看英国地址格式、postcode 与 post town 规则，了解英国表单常见的地址顺序与字段写法。",
      "Learn the UK address format, including postcode, post town, and field order rules for realistic form validation.",
      "英国住所の形式を確認し、postcode、post town、項目順序のルールを把握できます。実務に近いフォーム検証向けです。"
    ),
    faq: [
      faq(
        "英国地址最重要的识别字段是什么？",
        "英国地址通常更强调 postcode 和 post town。很多表单是否像真实英国地址，往往取决于 postcode 是否自然、区域是否匹配。",
        "What is the key identifying field in a UK address?",
        "UK addresses usually depend heavily on postcode and post town. Whether a result feels realistic often comes down to how natural that postcode-region pairing looks.",
        "英国住所で特に重要な識別項目は何ですか？",
        "英国住所では postcode と post town の重要度が高く、地域との組み合わせが自然かどうかで実在感が大きく変わります。"
      ),
      faq(
        "为什么英国页不能直接照抄美国页逻辑？",
        "因为英国地址并不是以州加 ZIP 的结构为核心，而是更依赖 postcode、区域和本地地址顺序，所以需要独立页面来解释和生成。",
        "Why can't the UK page simply reuse the US address logic?",
        "Because UK addresses are not centered on a state-plus-ZIP model. They lean more on postcode, regional naming, and local address order, so the page needs its own structure.",
        "なぜ英国ページは米国ページのロジックをそのまま使えないのですか？",
        "英国住所は州と ZIP を中心にした形ではなく、postcode、地域名、独自の住所順序に依存するため、専用ページとして分ける必要があります。"
      ),
      faq(
        "英国地址页适合做哪些验证？",
        "更适合注册页、账单地址页、postcode 字段校验、区域筛选测试和英国本地地址格式演示。",
        "What workflows is the UK address page good for?",
        "It is useful for sign-up forms, billing-address flows, postcode validation, regional filter testing, and UK-specific address demos.",
        "英国住所ページはどんな検証に向いていますか？",
        "登録フォーム、請求先住所、postcode 検証、地域フィルターの確認、英国向け住所デモに向いています。"
      )
    ]
  },
  jp: {
    generatorTitle: text(
      "日本地址生成器，支持都道府县与邮编",
      "Japan Address Generator by Prefecture",
      "日本住所ジェネレーター（都道府県対応）"
    ),
    generatorDescription: text(
      "生成带都道府县、城市区划与邮编字段的日本地址，适合表单测试、地址顺序验证、数据库填充与演示。",
      "Generate Japanese addresses by prefecture with postal codes and local address order for QA, demos, data seeding, and form validation.",
      "都道府県で絞り込みながら郵便番号付きの日本住所を生成できます。住所順序の確認、QA、フォーム検証、デモに適しています。"
    ),
    formatDescription: text(
      "查看日本地址格式，重点了解都道府县、邮编和日文/英文地址顺序差异，适合表单验证与地址结构研究。",
      "Learn the Japan address format with prefectures, postal codes, and the order differences between Japanese and English layouts.",
      "日本住所の形式を確認し、都道府県、郵便番号、日英で異なる住所順序を把握できます。フォーム検証や構造確認に向いています。"
    ),
    faq: [
      faq(
        "日本地址为什么需要单独讲地址顺序？",
        "因为日本地址经常从都道府县开始，再到市区町村、街区和建筑，和欧美地址顺序差异很大。做多语言表单时，这一点尤其重要。",
        "Why does Japanese address order need its own explanation?",
        "Japanese addresses often begin with prefecture and then move toward city, ward, block, and building. That order differs a lot from Western forms, especially in multilingual flows.",
        "なぜ日本住所は順序を分けて説明する必要がありますか？",
        "日本住所は都道府県から始まり、市区町村、街区、建物へ進むため、西洋式フォームと順序が大きく異なるからです。"
      ),
      faq(
        "日本页的都道府县筛选适合什么场景？",
        "适合验证都道府县字段、邮编展示、城市区划结构，以及日文地址和英文地址在同一条数据上的展示差异。",
        "What is prefecture filtering useful for on the Japan page?",
        "It helps test prefecture fields, postal-code display, city-or-ward structure, and the different ways the same address may appear in Japanese and English interfaces.",
        "日本ページの都道府県フィルターは何に役立ちますか？",
        "都道府県項目、郵便番号表示、市区町村構造、そして同じ住所の日本語・英語表示差を確認するのに役立ちます。"
      ),
      faq(
        "日本地址页主要适合哪些操作？",
        "更适合本地化表单验证、地址顺序演示、数据库填充和多语言地址格式研究。",
        "What workflows fit the Japan address page best?",
        "It is best for localized form validation, address-order demos, seeded datasets, and multilingual address-format research.",
        "日本住所ページは主にどんな用途に向いていますか？",
        "ローカライズされたフォーム検証、住所順序のデモ、データ投入、多言語の住所形式確認に向いています。"
      )
    ]
  },
  ca: {
    generatorTitle: text(
      "加拿大地址生成器，支持省份与邮编",
      "Canada Address Generator by Province",
      "カナダ住所ジェネレーター（州対応）"
    ),
    generatorDescription: text(
      "生成带省份缩写与 postal code 的加拿大地址，适合地址字段测试、数据库填充、注册流程演示与表单验证。",
      "Generate Canadian addresses by province with postal code output for QA, database seeding, demos, and form validation workflows.",
      "州で絞り込みながら postal code 付きのカナダ住所を生成できます。QA、フォーム検証、デモ、データ投入に使いやすい構成です。"
    ),
    formatDescription: text(
      "查看加拿大地址格式，重点了解省份缩写、postal code 与 unit 顺序，适合表单验证和多国家地址对照。",
      "Learn the Canada address format, including province abbreviations, postal code structure, and unit-order rules.",
      "カナダ住所の形式を確認し、州略称、postal code、unit 順序を把握できます。フォーム検証や国別比較向けです。"
    ),
    faq: [
      faq(
        "加拿大地址和美国地址最容易混淆的地方是什么？",
        "最常见的混淆点是加拿大使用 province 和 postal code，而不是美国式的 state 和 ZIP Code。表单字段名和编码格式都不一样。",
        "What gets confused most often between Canadian and US addresses?",
        "The most common confusion is that Canada uses provinces and postal codes rather than the US state-plus-ZIP pattern. Both the field naming and code format differ.",
        "カナダ住所と米国住所で混同されやすい点は何ですか？",
        "カナダでは state と ZIP ではなく province と postal code を使う点です。項目名もコード形式も異なります。"
      ),
      faq(
        "加拿大页为什么强调省份筛选？",
        "因为加拿大地址在很多业务表单里会先区分 province，再填写城市和 postal code。按省份筛选更接近真实填写路径。",
        "Why is province filtering important on the Canada page?",
        "Many Canadian forms distinguish province first and then expect city and postal code. Province-based filtering is closer to how real entry flows behave.",
        "なぜカナダページでは州フィルターが重要ですか？",
        "多くのカナダ向けフォームでは province を先に扱い、その後に city や postal code を入力するため、実際の入力動線に近いからです。"
      ),
      faq(
        "加拿大地址页适合哪些测试任务？",
        "更适合省份字段验证、postal code 规则检查、注册页演示和数据库样例填充。",
        "What kinds of tests fit the Canada address page?",
        "It is useful for province-field validation, postal-code checks, registration-flow demos, and seeded sample data.",
        "カナダ住所ページはどんな検証に向いていますか？",
        "province 項目の検証、postal code ルールの確認、登録フローのデモ、サンプルデータ投入に向いています。"
      )
    ]
  },
  in: {
    generatorTitle: text(
      "印度地址生成器，支持 PIN Code 与州筛选",
      "India Address Generator with PIN Code",
      "インド住所ジェネレーター（PIN Code対応）"
    ),
    generatorDescription: text(
      "生成带州、district、locality 与 PIN Code 的印度地址，适合本地化表单测试、数据库填充与地址结构演示。",
      "Generate Indian addresses with state filters, district or locality context, and PIN codes for QA, form validation, demos, and seeded test data.",
      "州で絞り込みながら district・locality・PIN Code を含むインド住所を生成できます。ローカル向けフォーム検証や QA に適しています。"
    ),
    formatDescription: text(
      "查看印度地址格式，重点了解州、district、locality 与 PIN Code 的关系，适合本地化表单验证与地址结构研究。",
      "Learn the India address format with state, district, locality, and PIN code relationships for realistic validation and address research.",
      "インド住所の形式を確認し、state、district、locality、PIN Code の関係を把握できます。ローカライズ検証向けです。"
    ),
    faq: [
      faq(
        "印度地址里为什么要同时关注 state、district 和 locality？",
        "因为很多印度地址并不只靠城市和邮编识别，district、locality 或 landmark 往往会决定地址是否符合本地使用习惯。",
        "Why do Indian addresses need state, district, and locality together?",
        "Many Indian addresses are not understood through city and PIN code alone. District, locality, or landmark context often makes the result feel locally realistic.",
        "なぜインド住所では state、district、locality を一緒に見る必要がありますか？",
        "インド住所は city と PIN Code だけでは不十分なことが多く、district や locality の文脈が自然さを大きく左右するためです。"
      ),
      faq(
        "印度页的州筛选适合怎么用？",
        "适合先锁定目标州，再验证 district、locality 和 PIN Code 在该州里的组合方式，这比只随机一条地址更接近真实测试流程。",
        "How should state filtering be used on the India page?",
        "Start with the target state and then validate how district, locality, and PIN code combine within that state. That is usually closer to a real test flow than a fully random result.",
        "インドページの州フィルターはどう使うのが良いですか？",
        "まず対象の州を固定し、その州の中で district、locality、PIN Code の組み合わせを確認する使い方が、実際の QA に近い方法です。"
      ),
      faq(
        "印度地址页主要适合哪些场景？",
        "更适合印度本地化表单、PIN Code 字段校验、注册地址演示和数据库样例填充。",
        "What is the India address page most useful for?",
        "It works well for localized Indian forms, PIN-code validation, registration demos, and sample dataset generation.",
        "インド住所ページはどんな場面で使いやすいですか？",
        "インド向けローカライズフォーム、PIN Code 検証、登録住所のデモ、サンプルデータ作成で使いやすいページです。"
      )
    ]
  },
  tw: {
    generatorTitle: text(
      "台湾地址生成器，支持繁英切换与邮递区号",
      "Taiwan Address Generator with Postal Code",
      "台湾住所ジェネレーター（郵便番号・繁英対応）"
    ),
    generatorDescription: text(
      "生成含台湾六都真实路名、行政区与邮递区号的台湾地址，默认繁體中文并支持一键切换英文结果，适合表单测试、跨境验证与演示。",
      "Generate realistic Taiwan addresses across major cities with postal codes, district names, and instant Traditional Chinese / English result switching for QA and form validation.",
      "台北・新北・台中・高雄などの台湾住所を郵便番号付きで生成できます。繁体字と英語の結果切替に対応し、フォーム検証やデモに最適です。"
    ),
    formatDescription: text(
      "查看台湾地址格式、邮递区号与繁英地址顺序差异，了解县市、行政区、路名段号与邮编的规范写法。",
      "Learn the Taiwan address format, postal codes, district naming, and the order differences between Traditional Chinese and English layouts.",
      "台湾住所の形式、郵便番号、行政区表記、繁体字と英語での住所順序の違いを確認できます。"
    ),
    faq: [
      faq(
        "台湾地址的繁體中文和英文顺序有什么不同？",
        "繁體中文地址按「邮递区号 → 县市 → 行政区 → 路名段号」从大到小排列；英文地址则相反，从「No. 门牌、路名、行政区、县市、邮编、Taiwan」从小到大书写。",
        "How do Traditional Chinese and English Taiwan address orders differ?",
        "Traditional Chinese Taiwan addresses run from largest to smallest (postal code, city, district, street and number), while English addresses reverse the order from house number up to city, postal code, and Taiwan.",
        "台湾住所の繁体字と英語では順序がどう違いますか？",
        "繁体字では郵便番号・市・区・通り番地の順（大から小）ですが、英語表記では番地・通り・区・市・郵便番号・Taiwan の順（小から大）になります。"
      ),
      faq(
        "台湾邮递区号 3 码和 5 码/6 码有什么区别？",
        "前 3 码对应具体县市与行政区（如 110 对应臺北市信義區），后 2 码或 3 码进一步细分投递路段。多数线上表单校验前 3 码即可识别区域。",
        "What is the difference between 3-digit and 5/6-digit Taiwan postal codes?",
        "The first 3 digits identify the city and district (such as 110 for Xinyi District, Taipei), while the trailing 2 or 3 digits narrow down the delivery route. Most web forms validate the 3-digit or 5-digit code.",
        "台湾の郵便番号で 3 桁と 5/6 桁はどう違いますか？",
        "先頭 3 桁が市と行政区を示し、続く 2〜3 桁が配達区域を細分化します。多くのオンラインフォームでは 3 桁または 5 桁が使われます。"
      ),
      faq(
        "为什么台湾地址页支持在结果区切换繁體与英文？",
        "中文表单常要求繁體中文地址，而国际电商或英文支付表单只接受拉丁字符。结果区一键切换可在同一条标准地址上同时完成两种表单测试。",
        "Why does the Taiwan page offer Traditional Chinese and English result switching?",
        "Local forms expect Traditional Chinese while international checkout or billing flows require Latin characters. Instant switching lets you test both formats from the same real address.",
        "なぜ台湾ページでは結果の繁体字・英語切替に対応していますか？",
        "現地フォームは繁体字、国際決済や英語フォームは英字入力を求めるため、同じ実在住所で両方の形式をすぐ確認できるようにしています。"
      )
    ]
  },
  sg: {
    generatorTitle: text(
      "新加坡地址生成器，支持 6 位邮编与分区筛选",
      "Singapore Address Generator with 6-Digit Postal Code",
      "シンガポール住所ジェネレーター（6桁郵便番号対応）"
    ),
    generatorDescription: text(
      "生成带真实 6 位 Postal Code 与五大分区的新加坡地址，适合跨境注册测试、结账表单验证与数据库填充，支持复制、保存与地图查看。",
      "Generate Singapore addresses with accurate 6-digit postal codes across all five regions for QA, checkout testing, database seeding, and form validation.",
      "6 桁の郵便番号と 5 地域フィルターに対応したシンガポール住所を生成できます。フォーム検証、QA、データ投入に使いやすい構成です。"
    ),
    formatDescription: text(
      "查看新加坡地址格式与 6 位邮编规则，了解街道门牌、楼宇信息与邮区前缀的对应关系。",
      "Learn the Singapore address format and 6-digit postal code structure, including sector prefixes and clean two-line layouts.",
      "シンガポール住所の形式と 6 桁郵便番号の仕組み、通り番地と区域コードの対応を確認できます。"
    ),
    faq: [
      faq(
        "新加坡 6 位邮编（Postal Code）是怎么编码的？",
        "新加坡邮编固定为 6 位纯数字：前 2 位代表邮区（Sector，范围 01–82），后 4 位精准定位到具体街道门牌或建筑，因此在表单中邮编与街道的匹配非常关键。",
        "How does Singapore's 6-digit postal code work?",
        "Singapore uses a fixed 6-digit numeric postal code: the first 2 digits identify the postal sector (01–82), and the last 4 digits pinpoint the specific building or delivery point.",
        "シンガポールの 6 桁郵便番号はどう構成されていますか？",
        "先頭 2 桁が郵便セクター（01〜82）、下 4 桁が建物や配達地点を特定する固定 6 桁の数字で構成されています。"
      ),
      faq(
        "新加坡地址里需要填写州或省（State/Province）吗？",
        "新加坡是城市国家，实际邮寄地址不包含州/省层级，通常写为「门牌街道 + Singapore + 6位邮编」。如果国际表单强制要求填写城市或地区，通常填入 Singapore 或对应分区名。",
        "Do Singapore addresses require a state or province field?",
        "Singapore is a city-state and does not use states or provinces in postal mail. Standard addresses end with 'Singapore' followed by the 6-digit postal code.",
        "シンガポール住所に州（State）は必要ですか？",
        "シンガポールは都市国家のため州・県は不要で、通常は通り番地の後に「Singapore + 6 桁郵便番号」を記載します。"
      ),
      faq(
        "新加坡地址页适合哪些测试场景？",
        "适合验证 6 位邮编正则、东南亚跨境电商结账页、无州/省字段的地址表单以及本地 +65 手机号格式测试。",
        "What workflows fit the Singapore address page best?",
        "It is ideal for testing 6-digit postal validation, Southeast Asia checkout forms, no-state address layouts, and +65 phone formatting.",
        "シンガポール住所ページはどんな検証に向いていますか？",
        "6 桁郵便番号のバリデーション、州項目のないフォーム、+65 電話番号形式、東南アジア向けチェックアウト検証に向いています。"
      )
    ]
  },
  au: {
    generatorTitle: text(
      "澳大利亚地址生成器，支持州缩写与 4 位邮编",
      "Australia Address Generator with State & Postcode",
      "オーストラリア住所ジェネレーター（州・4桁郵便番号対応）"
    ),
    generatorDescription: text(
      "生成带真实 4 位 Postcode 与新南威尔士、维多利亚等 5 大核心州的澳大利亚地址，适合注册测试、物流表单验证与演示。",
      "Generate Australian addresses by state with matching 4-digit postcodes and suburbs for QA, shipping forms, database seeding, and demos.",
      "NSW・VIC・QLD など主要州と 4 桁郵便番号が一致するオーストラリア住所を生成できます。フォーム検証や QA に最適です。"
    ),
    formatDescription: text(
      "查看澳大利亚地址格式、州缩写（NSW/VIC/QLD/WA/SA）与 4 位 Postcode 号段规则，适合表单验证与国际地址对比。",
      "Learn the Australia address format, including suburb-state-postcode order, state abbreviations, and 4-digit postcode ranges.",
      "オーストラリア住所の形式、州略称（NSW/VIC/QLD/WA/SA）、4 桁郵便番号のルールを確認できます。"
    ),
    faq: [
      faq(
        "澳大利亚 4 位邮编（Postcode）和州是怎么对应的？",
        "澳洲邮编固定为 4 位数字且与州强绑定：NSW 多为 2xxx、VIC 为 3xxx、QLD 为 4xxx、SA 为 5xxx、WA 为 6xxx。表单校验通常会检查邮编与州缩写是否一致。",
        "How do Australian 4-digit postcodes map to states?",
        "Australian postcodes are 4 digits tied to each state: NSW uses 2xxx, VIC 3xxx, QLD 4xxx, SA 5xxx, and WA 6xxx. Many forms reject mismatched state-postcode pairs.",
        "オーストラリアの 4 桁郵便番号と州はどう対応していますか？",
        "NSW は 2xxx、VIC は 3xxx、QLD は 4xxx、SA は 5xxx、WA は 6xxx のように州ごとの番号帯が決まっており、整合性チェックによく使われます。"
      ),
      faq(
        "澳大利亚地址里的 Suburb 和 City 有什么关系？",
        "在澳大利亚邮寄规范中，街道之后通常填写具体 Suburb（社区/城区名，如 Parramatta、Southbank），再接州缩写与 4 位 Postcode，这是澳洲表单和美国最大的区别之一。",
        "How is Suburb used in an Australian address?",
        "Australian addresses list the specific suburb right after the street line, followed by the state abbreviation and 4-digit postcode, rather than relying only on a broad metro name.",
        "オーストラリア住所の Suburb とは何ですか？",
        "通りの直後に都市全体ではなく具体的な Suburb（地区名）を入れ、その後に州略称と 4 桁郵便番号を続けるのがオーストラリア標準です。"
      ),
      faq(
        "澳大利亚地址页适合哪些测试？",
        "适合测试 4 位邮编与州联动校验、Suburb 字段输入、+61 手机号码格式以及亚太英语市场结账流程。",
        "What kinds of tests fit the Australia address page?",
        "It is well suited for state-postcode cross-validation, suburb field testing, +61 phone checks, and APAC English checkout flows.",
        "オーストラリア住所ページはどんなテストに向いていますか？",
        "州と 4 桁郵便番号の整合検証、Suburb 入力、+61 電話番号形式、英語圏チェックアウトの確認に向いています。"
      )
    ]
  },
  de: {
    generatorTitle: text(
      "德国地址生成器，支持 5 位 PLZ 邮编与联邦州筛选",
      "Germany Address Generator with 5-Digit PLZ",
      "ドイツ住所ジェネレーター（5桁PLZ・州対応）"
    ),
    generatorDescription: text(
      "生成符合德式「街名在前、门牌在后」规范与真实 5 位 PLZ 邮编的德国地址，覆盖柏林、慕尼黑、法兰克福与汉堡，适合欧洲表单测试。",
      "Generate authentic German addresses with street-before-number formatting and valid 5-digit PLZ postal codes across Berlin, Bavaria, NRW, Hesse, and Hamburg.",
      "通り名の後に番地を置くドイツ標準形式と 5 桁 PLZ 郵便番号に対応したドイツ住所を生成できます。欧州向けフォーム検証に最適です。"
    ),
    formatDescription: text(
      "查看德国地址格式、5 位 PLZ 邮编规则与德语街道门牌顺序，了解为什么德国邮编排在城市名之前。",
      "Learn the Germany address format, including street-plus-number order, 5-digit PLZ placement before the city, and Umlaut/ß character handling.",
      "ドイツ住所の形式、5 桁 PLZ を都市名の前に置く順序、通り名＋番地の並びや特殊文字（ä/ö/ü/ß）の扱いを確認できます。"
    ),
    faq: [
      faq(
        "德国地址和英美地址在排版上最大的区别是什么？",
        "有两点核心差异：第一，德国门牌号写在街道名后面（如 Friedrichstraße 123）；第二，5 位邮编（PLZ）写在城市名之前（如 10117 Berlin），中间不加逗号。",
        "How does a German address format differ from US or UK formats?",
        "Two key rules set German addresses apart: the house number comes after the street name (e.g., Friedrichstraße 123), and the 5-digit PLZ appears before the city name (e.g., 10117 Berlin).",
        "ドイツ住所は英米の住所形式とどこが一番違いますか？",
        "番地が通り名の後ろに来る点（例：Friedrichstraße 123）と、5 桁の郵便番号 PLZ を都市名の前に置く点（例：10117 Berlin）が大きな違いです。"
      ),
      faq(
        "德国地址里包含 ä、ö、ü、ß 字符会影响表单校验吗？",
        "真实德国街道与城市名广泛包含变音字母和 ß（如 Straße、München、Köln）。使用真实德语地址测试可以提前发现编码、正则或支付接口对 UTF-8 字符的兼容问题。",
        "Why is it useful to test German addresses containing ä, ö, ü, and ß?",
        "Real German streets and cities frequently use Umlauts and ß (Straße, München, Köln). Testing with authentic names catches UTF-8, regex, and gateway encoding bugs early.",
        "ä・ö・ü・ß を含むドイツ住所でテストする利点は何ですか？",
        "実在の通り名や都市名には変音記号や ß が多く含まれるため、入力バリデーションや決済連携の UTF-8 対応漏れを事前に検出できます。"
      ),
      faq(
        "德国 5 位 PLZ 邮编与联邦州有什么对应关系？",
        "德国 5 位 Postleitzahl（PLZ）按地理分区编号，例如柏林以 10–14 开头、汉堡以 20–22 开头、慕尼黑等巴伐利亚南部以 80–87 开头，表单校验常据此匹配地区。",
        "How do 5-digit German PLZ codes relate to states?",
        "German 5-digit PLZ prefixes map geographically—for example 10–14 for Berlin, 20–22 for Hamburg, and 80–87 for southern Bavaria—helping forms verify regional consistency.",
        "ドイツの 5 桁 PLZ は州とどう対応していますか？",
        "ベルリンは 10〜14、ハンブルクは 20〜22、バイエルン南部は 80〜87 のように地域別の番号帯が割り当てられています。"
      )
    ]
  }
};

function getFallbackFormatTitle(locale: Locale, country: CountryRecord) {
  return {
    zh: `${country.name.zh}地址格式`,
    en: `${country.name.en} Address Format`,
    ja: `${country.name.ja}の住所形式`
  }[locale];
}

export function getCountryGeneratorSeo(locale: Locale, country: CountryRecord) {
  const profile = countrySeoProfiles[country.slug];

  return {
    title: profile?.generatorTitle[locale] ?? country.heading[locale],
    description: profile?.generatorDescription[locale] ?? country.metaDescription[locale]
  };
}

export function getCountryFormatSeo(locale: Locale, country: CountryRecord) {
  const profile = countrySeoProfiles[country.slug];

  return {
    title: getFallbackFormatTitle(locale, country),
    description:
      profile?.formatDescription[locale] ??
      ({
        zh: `查看${country.name.zh}地址格式、${country.regionLabel.zh}字段写法与邮编规则。`,
        en: `Learn the ${country.name.en} address format, ${country.regionLabel.en.toLowerCase()} naming, and postal rules.`,
        ja: `${country.name.ja}の住所形式、${country.regionLabel.ja}表記、郵便番号ルールを確認できます。`
      }[locale])
  };
}

export function getCountryVisibleFaq(locale: Locale, country: CountryRecord) {
  const profile = countrySeoProfiles[country.slug];

  if (profile) {
    return profile.faq.map((item) => ({
      question: item.question[locale],
      answer: item.answer[locale]
    }));
  }

  return country.faq.map((item) => ({
    question: item.question[locale],
    answer: item.answer[locale]
  }));
}
