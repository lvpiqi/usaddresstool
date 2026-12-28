import type { AddressRecord, RegionRecord } from "./countries";
import type { LocalizedText } from "./site";

export interface StreetSeed {
  slug: string;
  streetEn: string;
  streetZh?: string;
  streetJa?: string;
  venue?: LocalizedText;
}

export interface LocalitySeed {
  slug: string;
  cityEn: string;
  cityZh?: string;
  cityJa?: string;
  districtEn?: string;
  districtZh?: string;
  districtJa?: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  streets: StreetSeed[];
}

export interface RegionSeed<Code extends string = string> {
  code: Code;
  name: LocalizedText;
  localities: LocalitySeed[];
}

export type GeneratedAddressFormat = "default" | "uk" | "hk" | "india" | "sg" | "au" | "de";

const defaultRecipient = text("测试收件人", "Test Receiver", "テスト受取人");

export function text(zh: string, en: string, ja: string): LocalizedText {
  return { zh, en, ja };
}

export function localizedText(en: string, zh?: string, ja?: string): LocalizedText {
  return text(zh ?? en, en, ja ?? en);
}

export function localizedOptionalText(
  en?: string,
  zh?: string,
  ja?: string
): LocalizedText | undefined {
  if (!en && !zh && !ja) {
    return undefined;
  }

  return text(zh ?? en ?? "", en ?? zh ?? "", ja ?? en ?? zh ?? "");
}

export function street(
  slug: string,
  streetEn: string,
  streetZh?: string,
  streetJa?: string,
  venue?: LocalizedText
): StreetSeed {
  return { slug, streetEn, streetZh, streetJa, venue };
}

export function locality(
  slug: string,
  cityEn: string,
  postalCode: string,
  latitude: number,
  longitude: number,
  streets: StreetSeed[],
  options?: {
    cityZh?: string;
    cityJa?: string;
    districtEn?: string;
    districtZh?: string;
    districtJa?: string;
  }
): LocalitySeed {
  return {
    slug,
    cityEn,
    cityZh: options?.cityZh,
    cityJa: options?.cityJa,
    districtEn: options?.districtEn,
    districtZh: options?.districtZh,
    districtJa: options?.districtJa,
    postalCode,
    latitude,
    longitude,
    streets
  };
}

function buildFullAddress(
  format: GeneratedAddressFormat,
  countryLabel: LocalizedText,
  regionName: LocalizedText,
  localitySeed: LocalitySeed,
  streetSeed: StreetSeed
) {
  const streetLabel = localizedText(
    streetSeed.streetEn,
    streetSeed.streetZh,
    streetSeed.streetJa
  );
  const cityLabel = localizedText(
    localitySeed.cityEn,
    localitySeed.cityZh,
    localitySeed.cityJa
  );
  const districtLabel = localizedOptionalText(
    localitySeed.districtEn,
    localitySeed.districtZh,
    localitySeed.districtJa
  );

  switch (format) {
    case "hk":
      return text(
        [streetLabel.zh, districtLabel?.zh, cityLabel.zh].filter(Boolean).join(", "),
        [streetLabel.en, districtLabel?.en, cityLabel.en].filter(Boolean).join(", "),
        [streetLabel.ja, districtLabel?.ja, cityLabel.ja].filter(Boolean).join(", ")
      );
    case "uk":
      return text(
        [streetLabel.zh, cityLabel.zh, regionName.zh, localitySeed.postalCode, countryLabel.zh]
          .filter(Boolean)
          .join(", "),
        [streetLabel.en, cityLabel.en, regionName.en, localitySeed.postalCode, countryLabel.en]
          .filter(Boolean)
          .join(", "),
        [streetLabel.ja, cityLabel.ja, regionName.ja, localitySeed.postalCode, countryLabel.ja]
          .filter(Boolean)
          .join(", ")
      );
    case "india":
      return text(
        [
          streetLabel.zh,
          districtLabel?.zh,
          cityLabel.zh,
          `${regionName.zh} ${localitySeed.postalCode}`,
          countryLabel.zh
        ]
          .filter(Boolean)
          .join(", "),
        [
          streetLabel.en,
          districtLabel?.en,
          cityLabel.en,
          `${regionName.en} ${localitySeed.postalCode}`,
          countryLabel.en
        ]
          .filter(Boolean)
          .join(", "),
        [
          streetLabel.ja,
          districtLabel?.ja,
          cityLabel.ja,
          `${regionName.ja} ${localitySeed.postalCode}`,
          countryLabel.ja
        ]
          .filter(Boolean)
          .join(", ")
      );
    default:
      return text(
        [streetLabel.zh, cityLabel.zh, `${regionName.zh} ${localitySeed.postalCode}`, countryLabel.zh]
          .filter(Boolean)
          .join(", "),
        [streetLabel.en, cityLabel.en, `${regionName.en} ${localitySeed.postalCode}`, countryLabel.en]
          .filter(Boolean)
          .join(", "),
        [streetLabel.ja, cityLabel.ja, `${regionName.ja} ${localitySeed.postalCode}`, countryLabel.ja]
          .filter(Boolean)
          .join(", ")
      );
  }
}

function offsetCoordinate(base: number, index: number, offset: number) {
  return Number((base + index * offset).toFixed(6));
}

export function buildGeneratedCountryData<Code extends string>(
  prefix: string,
  seeds: RegionSeed<Code>[],
  options: {
    countryLabel: LocalizedText;
    defaultPhone: string;
    format?: GeneratedAddressFormat;
  }
) {
  const format = options.format ?? "default";

  const regions: RegionRecord[] = seeds.map((seed) => ({
    code: seed.code,
    name: seed.name
  }));

  const addresses: AddressRecord[] = seeds.flatMap((regionSeed) =>
    regionSeed.localities.flatMap((localitySeed) =>
      localitySeed.streets.map((streetSeed, index) => {
        const districtLocalized = localizedOptionalText(
          localitySeed.districtEn,
          localitySeed.districtZh,
          localitySeed.districtJa
        );
        const cityLocalized = localizedText(
          localitySeed.cityEn,
          localitySeed.cityZh,
          localitySeed.cityJa
        );
        const streetLocalized = localizedText(
          streetSeed.streetEn,
          streetSeed.streetZh,
          streetSeed.streetJa
        );

        return {
          id: `${prefix}-${regionSeed.code.toLowerCase()}-${localitySeed.slug}-${streetSeed.slug}`,
          regionCode: regionSeed.code,
          venue:
            streetSeed.venue ??
            localizedText(
              localitySeed.districtEn ?? localitySeed.cityEn,
              localitySeed.districtZh ?? localitySeed.cityZh,
              localitySeed.districtJa ?? localitySeed.cityJa
            ),
          recipient: defaultRecipient,
          street: streetSeed.streetEn,
          streetLocalized,
          district: localitySeed.districtEn,
          districtLocalized,
          city: localitySeed.cityEn,
          cityLocalized,
          postalCode: localitySeed.postalCode,
          phone: options.defaultPhone,
          email: `${prefix}.${regionSeed.code.toLowerCase()}.${localitySeed.slug}.${streetSeed.slug}@example.dev`,
          fullAddress: buildFullAddress(
            format,
            options.countryLabel,
            regionSeed.name,
            localitySeed,
            streetSeed
          ),
          latitude: offsetCoordinate(localitySeed.latitude, index, 0.0021),
          longitude: offsetCoordinate(localitySeed.longitude, index, 0.0025)
        };
      })
    )
  );

  return { regions, addresses };
}

export type CompactAddressTuple = readonly [
  regionCode: string,
  city: string,
  district: string,
  street: string,
  postalCode: string,
  latitude: number,
  longitude: number
];

export function buildCompactCountryAddresses(
  prefix: string,
  regions: RegionRecord[],
  tuples: readonly CompactAddressTuple[],
  options: {
    countryLabel: LocalizedText;
    defaultPhone: string;
    format?: GeneratedAddressFormat;
  }
): AddressRecord[] {
  const format = options.format ?? "default";
  const regionMap = new Map(regions.map((r) => [r.code, r.name]));

  return tuples.map(([regionCode, city, district, streetVal, postalCode, latitude, longitude], idx) => {
    const regionName = regionMap.get(regionCode) ?? text(regionCode, regionCode, regionCode);
    const districtOpt = district || undefined;

    const fullAddress = (() => {
      switch (format) {
        case "hk": {
          const en = [streetVal, districtOpt, city].filter(Boolean).join(", ");
          return text(en, en, en);
        }
        case "uk": {
          const en = [streetVal, city, regionName.en, postalCode, options.countryLabel.en]
            .filter(Boolean)
            .join(", ");
          return text(en, en, en);
        }
        case "india": {
          const uniqueDistrict =
            districtOpt && districtOpt.toLowerCase() !== city.toLowerCase()
              ? districtOpt
              : undefined;
          const en = [streetVal, uniqueDistrict, city, `${regionName.en} ${postalCode}`, options.countryLabel.en]
            .filter(Boolean)
            .join(", ");
          return text(en, en, en);
        }
        case "sg": {
          const en = [streetVal, `Singapore ${postalCode}`].filter(Boolean).join(", ");
          return text(en, en, en);
        }
        case "au": {
          const en = [streetVal, city, `${regionCode} ${postalCode}`, options.countryLabel.en]
            .filter(Boolean)
            .join(", ");
          return text(en, en, en);
        }
        case "de": {
          const en = [streetVal, `${postalCode} ${city}`, options.countryLabel.en]
            .filter(Boolean)
            .join(", ");
          return text(en, en, en);
        }
        default: {
          const en = [streetVal, city, `${regionName.en} ${postalCode}`, options.countryLabel.en]
            .filter(Boolean)
            .join(", ");
          return text(en, en, en);
        }
      }
    })();

    return {
      id: `${prefix}-${regionCode.toLowerCase()}-${String(idx + 1).padStart(3, "0")}`,
      regionCode,
      venue: localizedText(districtOpt ?? city),
      recipient: defaultRecipient,
      street: streetVal,
      district: districtOpt,
      city,
      postalCode,
      phone: options.defaultPhone,
      email: `${prefix}.${regionCode.toLowerCase()}.${idx + 1}@example.com`,
      fullAddress,
      latitude,
      longitude
    };
  });
}

export type CompactHkTuple = readonly [
  regionCode: string,
  districtEn: string,
  districtZh: string,
  streetEn: string,
  streetZh: string,
  postalCode: string,
  latitude: number,
  longitude: number
];

const hkRegionZhHant: Record<string, string> = {
  HKI: "香港島",
  KOW: "九龍",
  NT: "新界"
};

export function buildCompactHongKongAddresses(
  regions: RegionRecord[],
  tuples: readonly CompactHkTuple[]
): AddressRecord[] {
  const regionMap = new Map(regions.map((r) => [r.code, r.name]));

  return tuples.map(([regionCode, districtEn, districtZh, streetEn, streetZh, postalCode, latitude, longitude], idx) => {
    const regionName = regionMap.get(regionCode) ?? text(regionCode, regionCode, regionCode);
    const regionHant = hkRegionZhHant[regionCode] ?? regionName.zh;
    const enFull = [streetEn, districtEn, regionName.en, "Hong Kong"].filter(Boolean).join(", ");
    const zhFull = `${regionHant}${districtZh}${streetZh}`;

    return {
      id: `hk-${regionCode.toLowerCase()}-${String(idx + 1).padStart(3, "0")}`,
      regionCode,
      venue: text(districtZh, districtEn, districtZh),
      recipient: defaultRecipient,
      street: streetEn,
      streetLocalized: text(streetZh, streetEn, streetZh),
      district: districtEn,
      districtLocalized: text(districtZh, districtEn, districtZh),
      city: districtEn,
      cityLocalized: text(districtZh, districtEn, districtZh),
      postalCode,
      phone: "+852 2000 0000",
      email: `hk.${regionCode.toLowerCase()}.${idx + 1}@example.com`,
      fullAddress: text(zhFull, enFull, zhFull),
      latitude,
      longitude
    };
  });
}

export type CompactJapanTuple = readonly [
  regionCode: string,
  cityEn: string,
  cityJa: string,
  streetEn: string,
  streetJa: string,
  postalCode: string,
  latitude: number,
  longitude: number
];

const twRegionZhHant: Record<string, string> = {
  TPE: "臺北市",
  NWT: "新北市",
  TXG: "臺中市",
  KHH: "高雄市",
  TAO: "桃園市",
  TNN: "臺南市"
};

export function buildCompactTaiwanAddresses(
  regions: RegionRecord[],
  tuples: readonly CompactHkTuple[]
): AddressRecord[] {
  const regionMap = new Map(regions.map((r) => [r.code, r.name]));

  return tuples.map(([regionCode, districtEn, districtZh, streetEn, streetZh, postalCode, latitude, longitude], idx) => {
    const regionName = regionMap.get(regionCode) ?? text(regionCode, regionCode, regionCode);
    const regionHant = twRegionZhHant[regionCode] ?? regionName.zh;
    const enFull = [streetEn, districtEn, `${regionName.en} ${postalCode}`, "Taiwan"].filter(Boolean).join(", ");
    const zhFull = `${postalCode} ${regionHant}${districtZh}${streetZh}`;

    return {
      id: `tw-${regionCode.toLowerCase()}-${String(idx + 1).padStart(3, "0")}`,
      regionCode,
      venue: text(districtZh, districtEn, districtZh),
      recipient: defaultRecipient,
      street: streetEn,
      streetLocalized: text(streetZh, streetEn, streetZh),
      district: districtEn,
      districtLocalized: text(districtZh, districtEn, districtZh),
      city: districtEn,
      cityLocalized: text(districtZh, districtEn, districtZh),
      postalCode,
      phone: "+886 912-000-000",
      email: `tw.${regionCode.toLowerCase()}.${idx + 1}@example.com`,
      fullAddress: text(zhFull, enFull, zhFull),
      latitude,
      longitude
    };
  });
}

export function buildCompactJapanAddresses(
  regions: RegionRecord[],
  tuples: readonly CompactJapanTuple[]
): AddressRecord[] {
  const regionMap = new Map(regions.map((r) => [r.code, r.name]));

  return tuples.map(([regionCode, cityEn, cityJa, streetEn, streetJa, postalCode, latitude, longitude], idx) => {
    const regionName = regionMap.get(regionCode) ?? text(regionCode, regionCode, regionCode);
    const enFull = [streetEn, cityEn, `${regionName.en} ${postalCode}`, "Japan"].filter(Boolean).join(", ");
    const jaFull = `〒${postalCode} ${regionName.ja}${cityJa}${streetJa}, 日本`;

    return {
      id: `jp-${regionCode.toLowerCase()}-${String(idx + 1).padStart(3, "0")}`,
      regionCode,
      venue: text(cityJa, cityEn, cityJa),
      recipient: defaultRecipient,
      street: streetEn,
      streetLocalized: text(streetJa, streetEn, streetJa),
      city: cityEn,
      cityLocalized: text(cityJa, cityEn, cityJa),
      postalCode,
      phone: "+81 3-3000-0000",
      email: `jp.${regionCode.toLowerCase()}.${idx + 1}@example.com`,
      fullAddress: text(jaFull, enFull, jaFull),
      latitude,
      longitude
    };
  });
}
