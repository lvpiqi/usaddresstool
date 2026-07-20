import type { Locale, LocalizedList, LocalizedText } from "./site";

export interface TaxFreeStateInfo {
  slug: string;
  code: string;
  name: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  intro: LocalizedText;
  cardDescription: LocalizedText;
  taxNote: LocalizedText;
  cityExamples: string[];
  coverage: {
    cityCount: string;
    streetCount: string;
    zipCount: string;
  };
  formatNotes: LocalizedList;
  useCases: LocalizedList;
}

const text = (zh: string, en: string, ja: string): LocalizedText => ({ zh, en, ja });

const list = (zh: string[], en: string[], ja: string[]): LocalizedList => ({
  zh,
  en,
  ja
});

export const taxFreeStates: TaxFreeStateInfo[] = [
  {
    slug: "alaska",
    code: "AK",
    name: text("阿拉斯加州", "Alaska", "アラスカ州"),
    title: text(
      "阿拉斯加免税州地址生成器",
      "Alaska Tax-Free Address Generator",
      "アラスカ州免税住所ジェネレーター"
    ),
    description: text(
      "生成 Alaska (AK) 真实街道地址示例，适合免税州结账、价格展示和表单测试；注意部分地方可能有地方销售税。",
      "Generate Alaska (AK) real-street address examples for tax-free-state checkout, pricing, and form testing. Local sales tax may still apply.",
      "Alaska (AK) の実在通りベースの住所例を生成し、免税州のチェックアウト、価格表示、フォーム検証に使えます。一部地域では地方売上税がかかる場合があります。"
    ),
    intro: text(
      "此页固定到 Alaska (AK)，生成结果会优先使用阿拉斯加州的城市、街道和 ZIP Code 地址池。",
      "This page is locked to Alaska (AK), so generated results use the Alaska city, street, and ZIP-code pool.",
      "このページは Alaska (AK) に固定され、アラスカ州の都市、通り、ZIP Code の住所プールから生成します。"
    ),
    cardDescription: text(
      "适合需要 Alaska 免税州地址样本的测试流程。",
      "For workflows that specifically need Alaska tax-free-state address samples.",
      "Alaska の免税州住所サンプルが必要なテストに向いています。"
    ),
    taxNote: text(
      "Alaska 没有州级销售税，但部分城市或地方可能有地方销售税。",
      "Alaska has no statewide sales tax, but some local jurisdictions may charge local sales tax.",
      "Alaska には州レベルの売上税はありませんが、一部地域では地方売上税がかかる場合があります。"
    ),
    cityExamples: ["Anchorage", "Fairbanks", "Juneau"],
    coverage: { cityCount: "3", streetCount: "48", zipCount: "20" },
    formatNotes: list(
      [
        "当前地址池覆盖 Anchorage、Fairbanks、Juneau 等城市样本。",
        "结果保留州代码 AK、城市、街道和 ZIP Code，方便复制到表单字段。",
        "门牌号允许按 seed 生成变体，用来增加同一州内的测试样本数量。"
      ],
      [
        "The current pool includes city examples such as Anchorage, Fairbanks, and Juneau.",
        "Results keep AK, city, street, and ZIP-code fields visible for field-level copy.",
        "House numbers can vary by seed to create more usable samples inside the same state."
      ],
      [
        "現在のプールには Anchorage、Fairbanks、Juneau などの都市例があります。",
        "AK、都市、通り、ZIP Code を分けて表示し、フォーム項目へコピーしやすくしています。",
        "同じ州内でサンプルを増やすため、seed による番地バリエーションを使います。"
      ]
    ),
    useCases: list(
      ["Alaska 结账税费场景演示", "免税州价格提示测试", "AK 州地址字段填表验证"],
      ["Alaska checkout tax-note demos", "Tax-free-state pricing UI checks", "AK state form-field validation"],
      ["Alaska のチェックアウト税表示デモ", "免税州の価格表示確認", "AK 州住所フィールド検証"]
    )
  },
  {
    slug: "delaware",
    code: "DE",
    name: text("特拉华州", "Delaware", "デラウェア州"),
    title: text(
      "特拉华免税州地址生成器",
      "Delaware Tax-Free Address Generator",
      "デラウェア州免税住所ジェネレーター"
    ),
    description: text(
      "生成 Delaware (DE) 真实街道地址示例，适合免税结账测试、价格展示和州别对比演示。",
      "Generate Delaware (DE) real-street address examples for tax-free checkout testing, pricing screens, and state comparison demos.",
      "Delaware (DE) の実在通りベースの住所例を生成し、免税チェックアウト、価格表示、州比較デモに使えます。"
    ),
    intro: text(
      "此页固定到 Delaware (DE)，不用在 50 州里反复选择，打开后直接生成特拉华州地址样本。",
      "This page is locked to Delaware (DE), so you do not need to select it again from all 50 states.",
      "このページは Delaware (DE) に固定され、50 州の中から選び直さずにデラウェア州住所を生成できます。"
    ),
    cardDescription: text(
      "适合需要 Delaware 免税州地址样本的结账和注册测试。",
      "For checkout and sign-up tests that need Delaware tax-free-state address samples.",
      "Delaware の免税州住所が必要なチェックアウトや登録テストに向いています。"
    ),
    taxNote: text(
      "Delaware 是无州级销售税州，适合做免税州流程对比。",
      "Delaware has no statewide sales tax and is useful for tax-free-state flow comparisons.",
      "Delaware は州レベルの売上税がない州で、免税州フロー比較に使いやすいです。"
    ),
    cityExamples: ["Dover", "Georgetown", "Newark", "Wilmington"],
    coverage: { cityCount: "4", streetCount: "50", zipCount: "16" },
    formatNotes: list(
      [
        "当前地址池覆盖 Dover、Georgetown、Newark、Wilmington 等城市样本。",
        "结果会保留 DE、城市、街道、ZIP Code 和完整地址字段。",
        "门牌号允许按 seed 生成变体，避免同一州样本过少。"
      ],
      [
        "The current pool includes Dover, Georgetown, Newark, and Wilmington examples.",
        "Results keep DE, city, street, ZIP code, and full-address fields visible.",
        "House numbers can vary by seed so the state page does not run out of useful samples too quickly."
      ],
      [
        "現在のプールには Dover、Georgetown、Newark、Wilmington の都市例があります。",
        "DE、都市、通り、ZIP Code、完全住所を分けて表示します。",
        "同じ州のサンプル不足を避けるため、seed による番地バリエーションを使います。"
      ]
    ),
    useCases: list(
      ["Delaware 免税州结账演示", "DE 州注册表单测试", "无州级销售税价格文案验证"],
      ["Delaware tax-free checkout demos", "DE state sign-up form testing", "No-statewide-sales-tax pricing copy checks"],
      ["Delaware の免税州チェックアウトデモ", "DE 州登録フォーム検証", "州レベル売上税なしの価格文言確認"]
    )
  },
  {
    slug: "montana",
    code: "MT",
    name: text("蒙大拿州", "Montana", "モンタナ州"),
    title: text(
      "蒙大拿免税州地址生成器",
      "Montana Tax-Free Address Generator",
      "モンタナ州免税住所ジェネレーター"
    ),
    description: text(
      "生成 Montana (MT) 真实街道地址示例，适合免税州地址测试、价格页演示和州筛选验证。",
      "Generate Montana (MT) real-street address examples for tax-free-state testing, pricing-page demos, and state-filter checks.",
      "Montana (MT) の実在通りベースの住所例を生成し、免税州テスト、価格ページデモ、州フィルター確認に使えます。"
    ),
    intro: text(
      "此页固定到 Montana (MT)，生成结果会保持蒙大拿州代码、城市、街道和 ZIP Code 的对应关系。",
      "This page is locked to Montana (MT), keeping the state code, city, street, and ZIP code aligned.",
      "このページは Montana (MT) に固定され、州コード、都市、通り、ZIP Code の対応を保ちます。"
    ),
    cardDescription: text(
      "适合需要 Montana 免税州地址样本的多城市测试。",
      "For multi-city tests that need Montana tax-free-state address samples.",
      "Montana の免税州住所を複数都市で確認したいテストに向いています。"
    ),
    taxNote: text(
      "Montana 是无州级销售税州，适合做州别价格和结账提示测试。",
      "Montana has no statewide sales tax and works well for state-based pricing and checkout-note tests.",
      "Montana は州レベルの売上税がなく、州別価格やチェックアウト表示の確認に向いています。"
    ),
    cityExamples: ["Billings", "Bozeman", "Great Falls", "Helena", "Missoula"],
    coverage: { cityCount: "9", streetCount: "50", zipCount: "21" },
    formatNotes: list(
      [
        "当前地址池覆盖 Billings、Bozeman、Great Falls、Helena、Missoula 等城市样本。",
        "Montana 样本城市更多，适合做同一免税州内的多城市对比。",
        "门牌号变体保留，生成时仍会围绕真实街道和 ZIP Code 输出。"
      ],
      [
        "The current pool includes Billings, Bozeman, Great Falls, Helena, Missoula, and more.",
        "Montana has broader city coverage in this pool, which helps same-state multi-city comparisons.",
        "House-number variants stay tied to real street and ZIP-code seeds."
      ],
      [
        "現在のプールには Billings、Bozeman、Great Falls、Helena、Missoula などがあります。",
        "Montana は都市カバレッジが広めなので、同じ免税州内の都市比較に向いています。",
        "番地バリエーションは、実在通りと ZIP Code の種データに沿って生成されます。"
      ]
    ),
    useCases: list(
      ["Montana 多城市地址测试", "MT 州价格显示演示", "免税州表单字段复制"],
      ["Montana multi-city address tests", "MT state pricing demos", "Tax-free-state field copy workflows"],
      ["Montana の複数都市住所テスト", "MT 州価格表示デモ", "免税州フィールドコピー"]
    )
  },
  {
    slug: "new-hampshire",
    code: "NH",
    name: text("新罕布什尔州", "New Hampshire", "ニューハンプシャー州"),
    title: text(
      "新罕布什尔免税州地址生成器",
      "New Hampshire Tax-Free Address Generator",
      "ニューハンプシャー州免税住所ジェネレーター"
    ),
    description: text(
      "生成 New Hampshire (NH) 真实街道地址示例，适合免税州结账、注册表单和州别对比测试。",
      "Generate New Hampshire (NH) real-street address examples for tax-free-state checkout, sign-up forms, and state comparisons.",
      "New Hampshire (NH) の実在通りベースの住所例を生成し、免税州チェックアウト、登録フォーム、州比較に使えます。"
    ),
    intro: text(
      "此页固定到 New Hampshire (NH)，适合快速生成新罕布什尔州免税场景地址样本。",
      "This page is locked to New Hampshire (NH) for fast tax-free-state address samples.",
      "このページは New Hampshire (NH) に固定され、免税州住所サンプルをすばやく生成できます。"
    ),
    cardDescription: text(
      "适合需要 New Hampshire 地址的免税州流程验证。",
      "For tax-free-state flow checks that need New Hampshire address samples.",
      "New Hampshire の住所が必要な免税州フロー検証に向いています。"
    ),
    taxNote: text(
      "New Hampshire 是无州级销售税州，适合做结账页税费提示测试。",
      "New Hampshire has no statewide sales tax and is useful for checkout tax-note testing.",
      "New Hampshire は州レベルの売上税がなく、チェックアウト時の税表示確認に使いやすいです。"
    ),
    cityExamples: ["Concord", "Manchester", "Nashua", "Portsmouth"],
    coverage: { cityCount: "9", streetCount: "50", zipCount: "15" },
    formatNotes: list(
      [
        "当前地址池覆盖 Concord、Manchester、Nashua、Portsmouth 等城市样本。",
        "结果固定输出 NH 州相关字段，适合做注册和结账流程复测。",
        "门牌号变体不会改变州、城市、ZIP Code 的基础对应关系。"
      ],
      [
        "The current pool includes Concord, Manchester, Nashua, Portsmouth, and more.",
        "Results stay in NH, which makes repeat tests across sign-up and checkout flows easier.",
        "House-number variants do not change the underlying state, city, and ZIP-code relationship."
      ],
      [
        "現在のプールには Concord、Manchester、Nashua、Portsmouth などがあります。",
        "結果は NH に固定されるため、登録やチェックアウトの再テストに使いやすいです。",
        "番地バリエーションは、州、都市、ZIP Code の基本対応を変えません。"
      ]
    ),
    useCases: list(
      ["NH 州注册表单测试", "New Hampshire 结账演示", "免税州价格提示复测"],
      ["NH sign-up form testing", "New Hampshire checkout demos", "Tax-free-state pricing-note retests"],
      ["NH 州登録フォーム検証", "New Hampshire チェックアウトデモ", "免税州価格表示の再確認"]
    )
  },
  {
    slug: "oregon",
    code: "OR",
    name: text("俄勒冈州", "Oregon", "オレゴン州"),
    title: text(
      "俄勒冈免税州地址生成器",
      "Oregon Tax-Free Address Generator",
      "オレゴン州免税住所ジェネレーター"
    ),
    description: text(
      "生成 Oregon (OR) 真实街道地址示例，适合免税州地址生成、Portland 等城市样本和结账测试。",
      "Generate Oregon (OR) real-street address examples for tax-free-state address generation, Portland samples, and checkout testing.",
      "Oregon (OR) の実在通りベースの住所例を生成し、免税州住所生成、Portland などの都市サンプル、チェックアウト検証に使えます。"
    ),
    intro: text(
      "此页固定到 Oregon (OR)，生成结果会优先使用俄勒冈州城市、街道和 ZIP Code 地址池。",
      "This page is locked to Oregon (OR), so generated results use the Oregon city, street, and ZIP-code pool.",
      "このページは Oregon (OR) に固定され、オレゴン州の都市、通り、ZIP Code の住所プールから生成します。"
    ),
    cardDescription: text(
      "适合需要 Oregon 或 Portland 方向免税州地址样本的测试。",
      "For tests that need Oregon or Portland-oriented tax-free-state address samples.",
      "Oregon や Portland 系の免税州住所サンプルが必要なテストに向いています。"
    ),
    taxNote: text(
      "Oregon 是无州级销售税州，是免税州地址搜索里常见的高意图页面。",
      "Oregon has no statewide sales tax and is a common high-intent tax-free address page.",
      "Oregon は州レベルの売上税がなく、免税州住所検索で需要の高いページです。"
    ),
    cityExamples: ["Bend", "Corvallis", "Portland", "Salem"],
    coverage: { cityCount: "6", streetCount: "50", zipCount: "28" },
    formatNotes: list(
      [
        "当前地址池覆盖 Bend、Corvallis、Portland、Salem 等城市样本。",
        "Oregon 页面适合承接 Oregon tax free address 和 Portland 地址测试长尾需求。",
        "门牌号变体保留，便于同一城市或街道下生成更多可用样本。"
      ],
      [
        "The current pool includes Bend, Corvallis, Portland, Salem, and more.",
        "The Oregon page is a good fit for Oregon tax-free address and Portland address testing long-tail intent.",
        "House-number variants help create more usable samples from the same city or street seed."
      ],
      [
        "現在のプールには Bend、Corvallis、Portland、Salem などがあります。",
        "Oregon ページは Oregon tax-free address や Portland 住所テスト系の長尾意図に合います。",
        "番地バリエーションにより、同じ都市や通りから使いやすいサンプルを増やせます。"
      ]
    ),
    useCases: list(
      ["Oregon 免税州地址生成", "Portland 方向地址样本测试", "OR 州结账流程验证"],
      ["Oregon tax-free address generation", "Portland-oriented address sample testing", "OR checkout-flow validation"],
      ["Oregon 免税州住所生成", "Portland 系住所サンプル検証", "OR 州チェックアウトフロー確認"]
    )
  }
];

export function getTaxFreeStateBySlug(slug: string) {
  return taxFreeStates.find((state) => state.slug === slug);
}

export function getTaxFreeStateGeneratorLabels(locale: Locale, state: TaxFreeStateInfo) {
  return {
    title: state.title[locale],
    description: state.description[locale],
    regionLabel: {
      zh: "当前免税州",
      en: "Current tax-free state",
      ja: "現在の免税州"
    }[locale],
    regionAll: state.name[locale],
    generate: {
      zh: `生成${state.name.zh}地址`,
      en: `Generate ${state.name.en} address`,
      ja: `${state.name.ja}住所を生成`
    }[locale],
    resultTitle: {
      zh: `${state.name.zh}地址结果`,
      en: `${state.name.en} address result`,
      ja: `${state.name.ja}住所結果`
    }[locale],
    emptyHint: {
      zh: `此页已固定为 ${state.name.zh} (${state.code})，点击生成即可输出该州地址。`,
      en: `This page is locked to ${state.name.en} (${state.code}). Click generate to create a state-specific result.`,
      ja: `このページは ${state.name.ja} (${state.code}) に固定されています。生成をクリックしてください。`
    }[locale]
  };
}
