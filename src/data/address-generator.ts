import {
  getCountryBySlug,
  type AddressRecord,
  type CountryRecord
} from "./countries";
import {
  getRuntimeAddresses,
  materializeRuntimeAddress,
  getRuntimeRegionName,
  getRuntimeRegions,
  type GeneratorProfile
} from "./runtime-country-data";
import { locales, type Locale } from "./site";
import { usAreaCodes } from "./us-area-codes";

export type GeneratedGender = "male" | "female";

export interface GeneratedAddressRecord {
  seed: string;
  sourceEntryId?: string;
  countrySlug: string;
  countryCode: string;
  countryName: string;
  regionCode: string;
  regionName: string;
  lastName: string;
  firstName: string;
  gender: GeneratedGender;
  phone: string;
  email: string;
  street: string;
  city: string;
  district?: string;
  stateFullName: string;
  postalCode: string;
  fullAddress: string;
  latitude: number;
  longitude: number;
  displayVariants?: Record<
    "native" | "en",
    {
      lastName: string;
      firstName: string;
      genderLabel: string;
      street: string;
      city: string;
      stateFullName: string;
      fullAddress: string;
    }
  >;
}

interface NameBank {
  male: string[];
  female: string[];
  last: string[];
}

export interface GenerateAddressOptions {
  countrySlug: string;
  regionCode?: string;
  locale?: Locale;
  seed?: string;
  excludeEntryIds?: string[];
  profile?: GeneratorProfile;
}

const westernNameBank: NameBank = {
  male: ["James", "Noah", "Oliver", "Liam", "Henry", "Jack", "Ethan", "Lucas"],
  female: ["Emma", "Olivia", "Ava", "Sophia", "Amelia", "Mia", "Grace", "Chloe"],
  last: ["Smith", "Johnson", "Brown", "Miller", "Taylor", "Anderson", "Clark", "Wilson"]
};

const hongKongNameBank: NameBank = {
  male: ["Ka Ming", "Jun Ho", "Chi Wai", "Wing Lok", "Ho Yin", "Tsz Chun"],
  female: ["Mei Ling", "Siu Yan", "Wing Sze", "Hoi Lam", "Ka Yan", "Oi Kwan"],
  last: ["Chan", "Wong", "Lee", "Lam", "Cheung", "Ng", "Lau", "Chow"]
};

const japaneseNameBank: NameBank = {
  male: ["Haruto", "Sota", "Yuma", "Ren", "Kaito", "Daiki", "Minato", "Riku"],
  female: ["Yui", "Aoi", "Hina", "Mio", "Rin", "Sakura", "Hinata", "Mei"],
  last: [
    "Sato",
    "Suzuki",
    "Takahashi",
    "Tanaka",
    "Ito",
    "Yamamoto",
    "Watanabe",
    "Nakamura",
    "Kobayashi",
    "Kato"
  ]
};

const indianNameBank: NameBank = {
  male: ["Aarav", "Vihaan", "Arjun", "Rohan", "Ishaan", "Aditya"],
  female: ["Ananya", "Diya", "Priya", "Myra", "Kavya", "Aadhya"],
  last: ["Sharma", "Patel", "Singh", "Gupta", "Rao", "Kapoor"]
};

const taiwanNameBank: NameBank = {
  male: ["Chih-Ming", "Chia-Hao", "Po-Han", "Yu-Ting", "Cheng-Yu", "Wei-Ting"],
  female: ["Ya-Ting", "Yi-Chun", "Shu-Fen", "Chia-Ying", "Pei-Shan", "Yu-Hsuan"],
  last: ["Chen", "Lin", "Huang", "Chang", "Lee", "Wang", "Wu", "Liu", "Tsai", "Yang"]
};

const singaporeNameBank: NameBank = {
  male: ["Wei Ming", "Jun Jie", "Jia Wei", "Zhi Hao", "Daniel", "Ryan", "Ethan", "Marcus"],
  female: ["Shu Ting", "Hui Min", "Jia Yi", "Xin Yi", "Rachel", "Chloe", "Grace", "Michelle"],
  last: ["Tan", "Lim", "Lee", "Ng", "Ong", "Wong", "Goh", "Chua", "Koh", "Teo"]
};

const germanNameBank: NameBank = {
  male: ["Lukas", "Leon", "Maximilian", "Paul", "Jonas", "Felix", "Tim", "Niklas"],
  female: ["Hannah", "Mia", "Emma", "Sofia", "Emilia", "Lina", "Marie", "Lena"],
  last: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker"]
};

const nameBankByCountryCode: Record<string, NameBank> = {
  US: westernNameBank,
  UK: westernNameBank,
  CA: westernNameBank,
  AU: westernNameBank,
  HK: hongKongNameBank,
  TW: taiwanNameBank,
  SG: singaporeNameBank,
  DE: germanNameBank,
  JP: japaneseNameBank,
  IN: indianNameBank
};
const ukRegionAreaCodes: Record<string, string[]> = {
  ENG: ["20", "121", "161", "191", "113", "151", "117", "1223"],
  SCT: ["131", "141", "1224", "1382", "1463", "1786"],
  WLS: ["29", "1792", "1970", "1633", "1978", "1267"],
  NIR: ["28"]
};
const japanRegionAreaCodes: Record<string, string[]> = {
  TOKYO: ["3", "42"],
  KANAGAWA: ["45", "44", "46"],
  AICHI: ["52", "56"],
  OSAKA: ["6", "72"],
  KYOTO: ["75", "774"],
  HYOGO: ["78", "79"],
  HOKKAIDO: ["11", "138", "157"],
  FUKUOKA: ["92", "93", "942"]
};
const canadaRegionAreaCodes: Record<string, string[]> = {
  ON: ["226", "249", "289", "343", "365", "416", "437", "519", "613", "647", "705", "807", "905"],
  BC: ["236", "250", "604", "672", "778"],
  QC: ["367", "418", "438", "450", "514", "579", "581", "819", "873"],
  AB: ["368", "403", "587", "780", "825"]
};
const indiaRegionAreaCodes: Record<string, string[]> = {
  MH: ["22", "20", "712", "253", "251"],
  DL: ["11"],
  KA: ["80", "821", "836", "831", "820"],
  WB: ["33", "353", "341", "342", "321"],
  TS: ["40", "870", "878", "8462", "8742"]
};

export function isLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

function hashSeed(input: string) {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createSeededRandom(seed: string) {
  let state = hashSeed(seed) || 1;

  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function pickRandom<T>(items: T[], random: () => number) {
  if (!items.length) {
    return null;
  }

  const index = Math.floor(random() * items.length);
  return items[index] ?? null;
}

function createSeed() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

function sanitizeEmailPart(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "")
    .replace(/\.{2,}/g, ".");
}

function buildEmail(firstName: string, lastName: string, countrySlug: string, seed: string) {
  const first = sanitizeEmailPart(firstName) || "user";
  const last = sanitizeEmailPart(lastName) || "address";
  const token = seed.slice(0, 4).toLowerCase();

  return `${first}.${last}.${countrySlug}.${token}@example.com`;
}

function fillDigitGroup(group: string, random: () => number) {
  if (!group.length) {
    return group;
  }

  const digits = group.split("");
  const firstDigitMin = group.length > 1 ? 2 : 1;
  digits[0] = String(firstDigitMin + Math.floor(random() * (10 - firstDigitMin)));

  for (let index = 1; index < digits.length; index += 1) {
    digits[index] = String(Math.floor(random() * 10));
  }

  const nextGroup = digits.join("");

  if (nextGroup !== group) {
    return nextGroup;
  }

  const lastIndex = digits.length - 1;
  digits[lastIndex] = String((Number(digits[lastIndex]) + 1) % 10);
  return digits.join("");
}

function getFallbackPhoneTemplate(countryCode: string) {
  switch (countryCode) {
    case "US":
    case "CA":
      return "+1 212-555-0100";
    case "UK":
      return "+44 20 7000 0000";
    case "JP":
      return "+81 3-3000-0000";
    case "HK":
      return "+852 2000 0000";
    case "IN":
      return "+91 22 2000 0000";
    case "TW":
      return "+886 912-000-000";
    case "SG":
      return "+65 8100 0000";
    case "AU":
      return "+61 412 000 000";
    case "DE":
      return "+49 151 20000000";
    default:
      return "+1 212-555-0100";
  }
}

function buildUsPhone(regionCode: string | undefined, seed: string) {
  const codes = (regionCode && usAreaCodes[regionCode]) || ["212"];
  const random = createSeededRandom(`phone:us:${regionCode || "default"}:${seed}`);
  const areaCode = pickRandom(codes, random) ?? codes[0];
  const exchange = fillDigitGroup("200", random);
  const line = fillDigitGroup("0000", random);

  return `+1 ${areaCode}-${exchange}-${line}`;
}

function buildCanadaPhone(regionCode: string | undefined, seed: string) {
  const random = createSeededRandom(`phone:ca:${regionCode || "default"}:${seed}`);
  const codes = (regionCode && canadaRegionAreaCodes[regionCode]) || ["416"];
  const areaCode = pickRandom(codes, random) ?? codes[0];
  return `+1 ${areaCode}-${fillDigitGroup("200", random)}-${fillDigitGroup("0000", random)}`;
}

function buildUkPhone(regionCode: string | undefined, seed: string) {
  const random = createSeededRandom(`phone:uk:${regionCode || "default"}:${seed}`);
  const codes = (regionCode && ukRegionAreaCodes[regionCode]) || ["20"];
  const areaCode = pickRandom(codes, random) ?? codes[0];

  if (areaCode.length === 2) {
    return `+44 ${areaCode} ${fillDigitGroup("7000", random)} ${fillDigitGroup("0000", random)}`;
  }

  return `+44 ${areaCode} ${fillDigitGroup("300", random)} ${fillDigitGroup("0000", random)}`;
}

function buildJapanPhone(regionCode: string | undefined, seed: string) {
  const random = createSeededRandom(`phone:jp:${regionCode || "default"}:${seed}`);
  const codes = (regionCode && japanRegionAreaCodes[regionCode]) || ["3"];
  const areaCode = pickRandom(codes, random) ?? codes[0];
  return `+81 ${areaCode}-${fillDigitGroup("3000", random)}-${fillDigitGroup("0000", random)}`;
}

function buildHongKongPhone(seed: string) {
  const random = createSeededRandom(`phone:hk:${seed}`);
  const lead = pickRandom(["2", "3", "5", "6", "9"], random) ?? "2";
  return `+852 ${lead}${fillDigitGroup("200", random)} ${fillDigitGroup("0000", random)}`;
}

function buildIndiaPhone(regionCode: string | undefined, seed: string) {
  const random = createSeededRandom(`phone:in:${regionCode || "default"}:${seed}`);
  const codes = (regionCode && indiaRegionAreaCodes[regionCode]) || ["22"];
  const areaCode = pickRandom(codes, random) ?? codes[0];
  return `+91 ${areaCode} ${fillDigitGroup("2000", random)} ${fillDigitGroup("0000", random)}`;
}

function buildTaiwanPhone(seed: string) {
  const random = createSeededRandom(`phone:tw:${seed}`);
  const prefix = pickRandom(["910", "912", "921", "932", "952", "963", "972", "988"], random) ?? "912";
  return `+886 ${prefix}-${fillDigitGroup("200", random)}-${fillDigitGroup("000", random)}`;
}

function buildSingaporePhone(seed: string) {
  const random = createSeededRandom(`phone:sg:${seed}`);
  const prefix =
    pickRandom(["81", "82", "83", "84", "85", "86", "87", "88", "90", "91", "92", "93", "94", "96", "97", "98"], random) ??
    "81";
  return `+65 ${prefix}${fillDigitGroup("20", random)} ${fillDigitGroup("0000", random)}`;
}

function buildAustraliaPhone(seed: string) {
  const random = createSeededRandom(`phone:au:${seed}`);
  const prefix = pickRandom(["401", "412", "421", "432", "451", "478", "481"], random) ?? "412";
  return `+61 ${prefix} ${fillDigitGroup("200", random)} ${fillDigitGroup("000", random)}`;
}

function buildGermanyPhone(seed: string) {
  const random = createSeededRandom(`phone:de:${seed}`);
  const prefix = pickRandom(["151", "152", "160", "170", "171", "176"], random) ?? "151";
  return `+49 ${prefix} ${fillDigitGroup("2000", random)}${fillDigitGroup("0000", random)}`;
}

function buildPhone(
  template: string | undefined,
  countryCode: string,
  regionCode: string | undefined,
  seed: string
) {
  switch (countryCode) {
    case "US":
      return buildUsPhone(regionCode, seed);
    case "CA":
      return buildCanadaPhone(regionCode, seed);
    case "UK":
      return buildUkPhone(regionCode, seed);
    case "JP":
      return buildJapanPhone(regionCode, seed);
    case "HK":
      return buildHongKongPhone(seed);
    case "IN":
      return buildIndiaPhone(regionCode, seed);
    case "TW":
      return buildTaiwanPhone(seed);
    case "SG":
      return buildSingaporePhone(seed);
    case "AU":
      return buildAustraliaPhone(seed);
    case "DE":
      return buildGermanyPhone(seed);
    default:
      break;
  }

  const baseTemplate = template?.trim() || getFallbackPhoneTemplate(countryCode);
  const groups = baseTemplate.match(/\d+/g);

  if (!groups?.length) {
    return baseTemplate;
  }

  const keepCount = groups.length >= 3 ? 2 : 1;
  const random = createSeededRandom(`phone:${countryCode}:${seed}:${baseTemplate}`);
  const nextGroups = groups.map((group, index) =>
    index < keepCount ? group : fillDigitGroup(group, random)
  );

  let replaceIndex = 0;

  return baseTemplate.replace(/\d+/g, () => nextGroups[replaceIndex++] ?? "");
}

function getNameBank(countryCode: string) {
  return nameBankByCountryCode[countryCode] ?? westernNameBank;
}

function shouldForceEnglishResultLocale(country: CountryRecord) {
  return ["US", "CA", "UK", "IN", "SG", "AU", "DE"].includes(country.code);
}

function getLocalizedField(
  value: string,
  localized:
    | AddressRecord["streetLocalized"]
    | AddressRecord["cityLocalized"]
    | AddressRecord["districtLocalized"],
  locale: Locale,
  allowEmpty = false
) {
  const localizedValue = localized?.[locale];

  if (localizedValue === undefined) {
    return value;
  }

  if (allowEmpty) {
    return localizedValue;
  }

  return localizedValue.trim() ? localizedValue : value;
}

function getLocalizedOptionalField(
  value: string | undefined,
  localized: AddressRecord["districtLocalized"],
  locale: Locale,
  allowEmpty = false
) {
  if (value === undefined && !localized) {
    return undefined;
  }

  return getLocalizedField(value ?? "", localized, locale, allowEmpty);
}

function buildFullAddress(
  country: CountryRecord,
  entry: AddressRecord,
  regionName: string,
  locale: Locale
) {
  const countryName = country.name[locale];
  const street = getLocalizedField(entry.street, entry.streetLocalized, locale);
  const city =
    country.code === "JP"
      ? getLocalizedField(entry.city, entry.cityLocalized, locale, true)
      : getLocalizedField(entry.city, entry.cityLocalized, locale);
  const district =
    country.code === "JP"
      ? getLocalizedOptionalField(entry.district, entry.districtLocalized, locale, true)
      : getLocalizedOptionalField(entry.district, entry.districtLocalized, locale);

  switch (country.code) {
    case "HK":
      return [street, district, city].filter(Boolean).join(", ");
    case "IN": {
      const uniqueDistrict =
        district && district.toLowerCase() !== city.toLowerCase() ? district : undefined;
      return [street, uniqueDistrict, city, `${regionName} ${entry.postalCode}`, countryName]
        .filter(Boolean)
        .join(", ");
    }
    case "JP":
      if (locale === "en") {
        return [street, district, entry.city, `${regionName} ${entry.postalCode}`, countryName]
          .filter(Boolean)
          .join(", ");
      }

      return `〒${entry.postalCode} ${regionName}${city}${district ?? ""}${street}, ${countryName}`;
    case "UK":
      return [street, city, regionName, entry.postalCode, countryName]
        .filter(Boolean)
        .join(", ");
    case "SG":
      return [street, `Singapore ${entry.postalCode}`].filter(Boolean).join(", ");
    case "AU":
      return [street, city, `${entry.regionCode} ${entry.postalCode}`, countryName]
        .filter(Boolean)
        .join(", ");
    case "DE":
      return [street, `${entry.postalCode} ${city}`, countryName]
        .filter(Boolean)
        .join(", ");
    default:
      return `${street}, ${city}, ${regionName} ${entry.postalCode}, ${countryName}`;
  }
}

function resolvePool(
  country: CountryRecord,
  profile: GeneratorProfile,
  requestedRegionCode?: string,
  excludeEntryIds?: string[]
) {
  const countryPool = getRuntimeAddresses(country, profile);
  const countryRegions = getRuntimeRegions(country, profile);
  const hasRequestedRegion =
    requestedRegionCode &&
    countryRegions.some((region) => region.code === requestedRegionCode);
  const filteredByRegion = hasRequestedRegion
    ? countryPool.filter((entry) => entry.regionCode === requestedRegionCode)
    : countryPool;
  const excludeSet = new Set((excludeEntryIds ?? []).filter(Boolean));
  const filtered =
    excludeSet.size > 0 && filteredByRegion.length > excludeSet.size
      ? filteredByRegion.filter((entry) => !excludeSet.has(entry.id))
      : filteredByRegion;

  if (filtered.length) {
    return filtered;
  }

  return filteredByRegion.length ? filteredByRegion : countryPool;
}

export function generateAddress({
  countrySlug,
  regionCode,
  locale = "zh",
  seed,
  excludeEntryIds,
  profile = "default"
}: GenerateAddressOptions): GeneratedAddressRecord {
  const country = getCountryBySlug(countrySlug);

  if (!country) {
    throw new Error(`Unsupported country slug: ${countrySlug}`);
  }

  const runtimeAddresses = getRuntimeAddresses(country, profile);

  if (!runtimeAddresses.length) {
    throw new Error(`Country ${countrySlug} has no address seeds`);
  }

  const resolvedSeed = seed || createSeed();
  const random = createSeededRandom(`${countrySlug}:${regionCode || "random"}:${resolvedSeed}`);
  const pool = resolvePool(country, profile, regionCode, excludeEntryIds);
  const baseEntry = pickRandom(pool, random);

  if (!baseEntry) {
    throw new Error(`Unable to resolve an address seed for ${countrySlug}`);
  }

  const entry = materializeRuntimeAddress(
    country,
    baseEntry,
    `${profile}:${regionCode || "random"}:${resolvedSeed}`
  );

  const bank = getNameBank(country.code);
  const gender: GeneratedGender = random() > 0.5 ? "female" : "male";
  const firstName = pickRandom(bank[gender], random) ?? "Alex";
  const lastName = pickRandom(bank.last, random) ?? "Taylor";
  const resultLocale = shouldForceEnglishResultLocale(country) ? "en" : locale;
  const regionName = getRuntimeRegionName(country, entry.regionCode, resultLocale, profile);
  const phone = buildPhone(
    entry.phone,
    country.code,
    entry.regionCode,
    `${entry.id}:${resolvedSeed}`
  );
  const street = getLocalizedField(entry.street, entry.streetLocalized, resultLocale);
  const city = getLocalizedField(entry.city, entry.cityLocalized, resultLocale);
  const district = getLocalizedOptionalField(
    entry.district,
    entry.districtLocalized,
    resultLocale
  );

  const hkRegionZhHantMap: Record<string, string> = {
    HKI: "香港島",
    KOW: "九龍",
    NT: "新界"
  };
  const hkNameZhHantMap: Record<string, string> = {
    Chan: "陳",
    Wong: "黃",
    Lee: "李",
    Lam: "林",
    Cheung: "張",
    Ng: "吳",
    Lau: "劉",
    Chow: "周",
    "Ka Ming": "家明",
    "Jun Ho": "俊豪",
    "Chi Wai": "志偉",
    "Wing Lok": "永樂",
    "Ho Yin": "浩賢",
    "Tsz Chun": "子俊",
    "Mei Ling": "美玲",
    "Siu Yan": "曉欣",
    "Wing Sze": "詠詩",
    "Hoi Lam": "海嵐",
    "Ka Yan": "嘉欣",
    "Oi Kwan": "靄君"
  };

  if (country.code === "HK" || country.code === "TW" || country.code === "JP") {
    const isTw = country.code === "TW";
    const isJp = country.code === "JP";
    const twRegionZhHantMap: Record<string, string> = {
      TPE: "臺北市",
      NWT: "新北市",
      TXG: "臺中市",
      KHH: "高雄市",
      TAO: "桃園市",
      TNN: "臺南市"
    };
    const jpRegionJaMap: Record<string, string> = {
      TOKYO: "東京都",
      KANAGAWA: "神奈川県",
      AICHI: "愛知県",
      OSAKA: "大阪府",
      KYOTO: "京都府",
      HYOGO: "兵庫県",
      HOKKAIDO: "北海道",
      FUKUOKA: "福岡県"
    };
    const twNameZhHantMap: Record<string, string> = {
      Chen: "陳",
      Lin: "林",
      Huang: "黃",
      Chang: "張",
      Lee: "李",
      Wang: "王",
      Wu: "吳",
      Liu: "劉",
      Tsai: "蔡",
      Yang: "楊",
      "Chih-Ming": "志明",
      "Chia-Hao": "家豪",
      "Po-Han": "柏翰",
      "Yu-Ting": "宇廷",
      "Cheng-Yu": "承宇",
      "Wei-Ting": "威廷",
      "Ya-Ting": "雅婷",
      "Yi-Chun": "怡君",
      "Shu-Fen": "淑芬",
      "Chia-Ying": "佳穎",
      "Pei-Shan": "佩珊",
      "Yu-Hsuan": "宇軒"
    };
    const jpNameJaMap: Record<string, string> = {
      Sato: "佐藤",
      Suzuki: "鈴木",
      Takahashi: "高橋",
      Tanaka: "田中",
      Ito: "伊藤",
      Yamamoto: "山本",
      Watanabe: "渡辺",
      Nakamura: "中村",
      Kobayashi: "小林",
      Kato: "加藤",
      Haruto: "陽翔",
      Sota: "颯太",
      Yuma: "悠真",
      Ren: "蓮",
      Kaito: "海斗",
      Daiki: "大輝",
      Minato: "湊",
      Riku: "陸",
      Yui: "結衣",
      Aoi: "葵",
      Hina: "陽菜",
      Mio: "澪",
      Rin: "凛",
      Sakura: "さくら",
      Hinata: "ひなた",
      Mei: "芽依"
    };
    const regionMap = isJp ? jpRegionJaMap : isTw ? twRegionZhHantMap : hkRegionZhHantMap;
    const nameMap = isJp ? jpNameJaMap : isTw ? twNameZhHantMap : hkNameZhHantMap;
    const nativeLocale: Locale = isJp ? "ja" : "zh";
    const streetNative = getLocalizedField(entry.street, entry.streetLocalized, nativeLocale);
    const streetEn = getLocalizedField(entry.street, entry.streetLocalized, "en");
    const cityNative = getLocalizedField(entry.city, entry.cityLocalized, nativeLocale);
    const cityEn = getLocalizedField(entry.city, entry.cityLocalized, "en");
    const regionNative = regionMap[entry.regionCode] ?? regionName;
    const regionEn = getRuntimeRegionName(country, entry.regionCode, "en", profile);
    const fullNative = isJp
      ? `〒${entry.postalCode} ${regionNative}${cityNative}${streetNative}`
      : entry.fullAddress.zh ||
        (isTw
          ? `${entry.postalCode} ${regionNative}${cityNative}${streetNative}`
          : `${regionNative}${cityNative}${streetNative}`);
    const fullEn =
      entry.fullAddress.en ||
      (isJp
        ? [streetEn, cityEn, `${regionEn} ${entry.postalCode}`, "Japan"].filter(Boolean).join(", ")
        : isTw
          ? [streetEn, cityEn, `${regionEn} ${entry.postalCode}`, "Taiwan"].filter(Boolean).join(", ")
          : [streetEn, cityEn, regionEn, "Hong Kong"].filter(Boolean).join(", "));
    const lastNameNative = nameMap[lastName] ?? lastName;
    const firstNameNative = nameMap[firstName] ?? firstName;
    const genderNative = gender === "female" ? "女" : "男";
    const genderEn = gender === "female" ? "Female" : "Male";

    return {
      seed: resolvedSeed,
      sourceEntryId: entry.id,
      countrySlug: country.slug,
      countryCode: country.code,
      countryName: country.name[resultLocale],
      regionCode: entry.regionCode,
      regionName: regionNative,
      lastName: lastNameNative,
      firstName: firstNameNative,
      gender,
      phone,
      email: buildEmail(firstName, lastName, country.slug, resolvedSeed),
      street: streetNative,
      city: cityNative,
      district: cityNative,
      stateFullName: regionNative,
      postalCode: entry.postalCode,
      fullAddress: fullNative,
      latitude: entry.latitude,
      longitude: entry.longitude,
      displayVariants: {
        native: {
          lastName: lastNameNative,
          firstName: firstNameNative,
          genderLabel: genderNative,
          street: streetNative,
          city: cityNative,
          stateFullName: regionNative,
          fullAddress: fullNative
        },
        en: {
          lastName,
          firstName,
          genderLabel: genderEn,
          street: streetEn,
          city: cityEn,
          stateFullName: regionEn,
          fullAddress: fullEn
        }
      }
    };
  }

  return {
    seed: resolvedSeed,
    sourceEntryId: entry.id,
    countrySlug: country.slug,
    countryCode: country.code,
    countryName: country.name[resultLocale],
    regionCode: entry.regionCode,
    regionName,
    lastName,
    firstName,
    gender,
    phone,
    email: buildEmail(firstName, lastName, country.slug, resolvedSeed),
    street,
    city,
    district,
    stateFullName: regionName,
    postalCode: entry.postalCode,
    fullAddress: buildFullAddress(country, entry, regionName, resultLocale),
    latitude: entry.latitude,
    longitude: entry.longitude
  };
}
