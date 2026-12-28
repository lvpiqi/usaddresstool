import { countries, type CountryContinent, type CountryRecord } from "./countries";
import {
  getBlogIndexPath,
  getCountriesPath,
  getCountryPath,
  getFormatIndexPath,
  getHomePath,
  getTaxFreePath,
  type Locale
} from "./site";

export interface NavRegionItem {
  href: string;
  label: string;
  badge?: string;
  badgeVariant?: "code" | "highlight";
  active: boolean;
}

export interface NavRegionGroup {
  id: CountryContinent;
  title: string;
  tag?: string;
  items: NavRegionItem[];
}

export interface NavQuickItem {
  href: string;
  label: string;
  active: boolean;
  isSaved?: boolean;
}

export const desktopPrimaryCountrySlugs = ["us", "jp", "ca"] as const;

export const continentOrder: CountryContinent[] = ["na", "apac", "eu", "other"];

const navCopyByLocale: Record<
  string,
  {
    moreDesktop: string;
    moreMobile: string;
    savedDesktop: string;
    savedMobile: string;
    taxFreeDesktop: string;
    taxFreeMobile: string;
    taxFreeBadge: string;
    primaryNav: string;
    mobileNav: string;
    languageSwitch: string;
    chooseLanguage: string;
    popularTag: string;
    quickTitle: string;
    formats: string;
    countries: string;
    blog: string;
    continents: Record<CountryContinent, string>;
  }
> = {
  zh: {
    moreDesktop: "更多地址",
    moreMobile: "更多",
    savedDesktop: "已保存",
    savedMobile: "已保存地址",
    taxFreeDesktop: "美国免税州",
    taxFreeMobile: "美国免税州",
    taxFreeBadge: "免税",
    primaryNav: "主导航",
    mobileNav: "移动端导航菜单",
    languageSwitch: "语言切换",
    chooseLanguage: "选择语言",
    popularTag: "热门",
    quickTitle: "快捷入口",
    formats: "地址格式",
    countries: "国家目录",
    blog: "博客文章",
    continents: {
      na: "北美地区",
      apac: "亚太地区",
      eu: "欧洲地区",
      other: "其他地区"
    }
  },
  en: {
    moreDesktop: "More addresses",
    moreMobile: "More",
    savedDesktop: "Saved",
    savedMobile: "Saved",
    taxFreeDesktop: "US tax-free",
    taxFreeMobile: "US Tax-Free",
    taxFreeBadge: "0% Tax",
    primaryNav: "Primary navigation",
    mobileNav: "Mobile navigation menu",
    languageSwitch: "Language switcher",
    chooseLanguage: "Language",
    popularTag: "Popular",
    quickTitle: "Quick links",
    formats: "Address formats",
    countries: "Country directory",
    blog: "Blog",
    continents: {
      na: "North America",
      apac: "Asia-Pacific",
      eu: "Europe",
      other: "Other regions"
    }
  },
  ja: {
    moreDesktop: "その他の住所",
    moreMobile: "メニュー",
    savedDesktop: "保存済み",
    savedMobile: "保存済み",
    taxFreeDesktop: "US 免税州",
    taxFreeMobile: "US 免税州",
    taxFreeBadge: "免税",
    primaryNav: "メインナビゲーション",
    mobileNav: "モバイルナビゲーション",
    languageSwitch: "言語切替",
    chooseLanguage: "言語を選択",
    popularTag: "人気",
    quickTitle: "クイックリンク",
    formats: "住所形式",
    countries: "国別ディレクトリ",
    blog: "ブログ",
    continents: {
      na: "北米",
      apac: "アジア太平洋",
      eu: "ヨーロッパ",
      other: "その他の地域"
    }
  }
};

function getNavCopy(locale: Locale) {
  return navCopyByLocale[locale] ?? navCopyByLocale.en;
}

function getCountryMobileLabel(country: CountryRecord, locale: Locale): string {
  const baseName = country.name[locale] ?? country.name.en ?? country.code;

  if (locale === "zh") {
    return baseName.endsWith("地址") ? baseName : `${baseName}地址`;
  }

  if (locale === "ja") {
    return baseName.endsWith("住所") ? baseName : `${baseName}住所`;
  }

  return baseName;
}

export function getHeaderNavigation(options: {
  locale: Locale;
  currentPath?: string;
  currentCountrySlug?: string;
  currentSpecialPage?: "tax-free";
}) {
  const { locale, currentPath = "", currentCountrySlug, currentSpecialPage } = options;
  const copy = getNavCopy(locale);

  const primaryCountryRecords = desktopPrimaryCountrySlugs
    .map((slug) => countries.find((country) => country.slug === slug))
    .filter((country): country is CountryRecord => Boolean(country));

  const primarySlugSet = new Set<string>(desktopPrimaryCountrySlugs);
  const moreDesktopCountries = countries.filter((country) => !primarySlugSet.has(country.slug));
  const moreDesktopActive =
    currentCountrySlug !== undefined && !primarySlugSet.has(currentCountrySlug);

  const groupedDesktopMore = new Map<CountryContinent, CountryRecord[]>();
  for (const continent of continentOrder) {
    groupedDesktopMore.set(continent, []);
  }
  for (const country of moreDesktopCountries) {
    const continent: CountryContinent = country.continent ?? "other";
    const bucket = groupedDesktopMore.get(continent) ?? groupedDesktopMore.get("other")!;
    bucket.push(country);
  }
  const moreDesktopGroups: NavRegionGroup[] = [];
  for (const continent of continentOrder) {
    const list = groupedDesktopMore.get(continent) ?? [];
    if (!list.length) continue;
    moreDesktopGroups.push({
      id: continent,
      title: copy.continents[continent],
      items: list.map((country) => ({
        href: getCountryPath(locale, country.slug),
        label: country.name[locale],
        badge: country.code,
        badgeVariant: "code",
        active: currentCountrySlug === country.slug
      }))
    });
  }

  // Dynamically group all countries by continent so any future country auto-fits into mobile navigation.
  const groupedCountries = new Map<CountryContinent, CountryRecord[]>();
  for (const continent of continentOrder) {
    groupedCountries.set(continent, []);
  }

  for (const country of countries) {
    const continent: CountryContinent = country.continent ?? "other";
    const bucket = groupedCountries.get(continent) ?? groupedCountries.get("other")!;
    bucket.push(country);
  }

  const mobileRegionGroups: NavRegionGroup[] = [];

  for (const continent of continentOrder) {
    const list = groupedCountries.get(continent) ?? [];
    if (!list.length) {
      continue;
    }

    const items: NavRegionItem[] = [];

    for (const country of list) {
      items.push({
        href: getCountryPath(locale, country.slug),
        label: getCountryMobileLabel(country, locale),
        badge: country.code,
        badgeVariant: "code",
        active: currentCountrySlug === country.slug
      });

      if (country.slug === "us") {
        items.push({
          href: getTaxFreePath(locale),
          label: copy.taxFreeMobile,
          badge: copy.taxFreeBadge,
          badgeVariant: "highlight",
          active: currentSpecialPage === "tax-free"
        });
      }
    }

    mobileRegionGroups.push({
      id: continent,
      title: copy.continents[continent],
      tag: continent === "na" ? copy.popularTag : undefined,
      items
    });
  }

  const normalizedPath = currentPath.endsWith("/") ? currentPath : `${currentPath}/`;
  const hasSavedSectionOnPage =
    currentCountrySlug !== undefined || currentSpecialPage !== undefined;
  const savedHref = hasSavedSectionOnPage
    ? "#saved-addresses"
    : `${getHomePath(locale)}#saved-addresses`;

  const formatIndexPath = getFormatIndexPath(locale);
  const countriesIndexPath = getCountriesPath(locale);
  const blogIndexPath = getBlogIndexPath(locale);

  const mobileQuickLinks: NavQuickItem[] = [
    {
      href: savedHref,
      label: copy.savedMobile,
      active: false,
      isSaved: true
    },
    {
      href: formatIndexPath,
      label: copy.formats,
      active: normalizedPath.startsWith(formatIndexPath)
    },
    {
      href: countriesIndexPath,
      label: copy.countries,
      active: normalizedPath === countriesIndexPath
    },
    {
      href: blogIndexPath,
      label: copy.blog,
      active: normalizedPath.startsWith(blogIndexPath)
    }
  ];

  return {
    copy,
    primaryCountryRecords,
    moreDesktopCountries,
    moreDesktopGroups,
    moreDesktopActive,
    mobileRegionGroups,
    mobileQuickLinks,
    savedHref
  };
}
