export type Locale = "ar" | "en";

const strings = {
  ar: {
    appTitle: "دليل",
    appTitleAlt: "Daleel",
    tagline: "كيف يجيب جوجل عن نفس السؤال في مصر والسعودية والإمارات والمغرب، جنبا إلى جنب",
    inputPlaceholder: "اكتب استعلاما بالعربية...",
    compareButton: "قارن",
    comparing: "جاري المقارنة...",
    suggestions: "جرّب هذه الاستعلامات",
    trackerLink: "متتبع الترتيب",
    homeLink: "المقارنة",
    budget: "الرصيد المتبقي هذا الشهر",
    budgetUnknown: "الرصيد: أضف المفتاح لعرضه",
    searches: "بحثا",
    sharedDomains: "تظهر في الأسواق الأربعة",
    uniqueTo: "حصري في",
    ads: "الإعلانات",
    noAds: "لا إعلانات",
    peopleAlsoAsk: "أسئلة يسألها الناس",
    relatedSearches: "عمليات بحث ذات صلة",
    localPack: "النتائج المحلية",
    onlyIn: "فقط في",
    organicResults: "النتائج العضوية",
    addKeyword: "أضف كلمة مفتاحية",
    keyword: "الكلمة المفتاحية",
    domain: "الدومين",
    add: "إضافة",
    check: "فحص الآن",
    checking: "جاري الفحص...",
    delete: "حذف",
    history: "السجل",
    noKeywords: "لا كلمات مفتاحية بعد. أضف كلمة ودومينا لتتبع ترتيبه في كل سوق.",
    latestPositions: "آخر مراكز",
    notFound: "خارج النتائج",
    notChecked: "لم يفحص بعد",
    position: "المركز",
    shareNote: "رابط ثابت لهذه المقارنة، شاركه كما هو",
    runAt: "تاريخ المقارنة",
    resultsFor: "نتائج",
    errorNoKey: "مفتاح SerpApi غير مضبوط. أضف SERPAPI_KEY في ملف .env ثم أعد المحاولة.",
    errorGeneric: "حدث خطأ. حاول مرة أخرى.",
    emptyQuery: "اكتب استعلاما أولا.",
    cachedNote: "النتائج مخزنة مؤقتا لمدة 24 ساعة لحماية رصيد البحث.",
    footerBuilt: "مبني على واجهة SerpApi للبحث في جوجل",
  },
  en: {
    appTitle: "Daleel",
    appTitleAlt: "دليل",
    tagline: "How Google answers the same query in Egypt, Saudi Arabia, the UAE and Morocco, side by side",
    inputPlaceholder: "Type a query in Arabic...",
    compareButton: "Compare",
    comparing: "Comparing...",
    suggestions: "Try these queries",
    trackerLink: "Rank tracker",
    homeLink: "Compare",
    budget: "Searches left this month",
    budgetUnknown: "Add the key to show budget",
    searches: "searches",
    sharedDomains: "Ranks in all four markets",
    uniqueTo: "Unique to",
    ads: "Ads",
    noAds: "No ads",
    peopleAlsoAsk: "People also ask",
    relatedSearches: "Related searches",
    localPack: "Local pack",
    onlyIn: "Only in",
    organicResults: "Organic results",
    addKeyword: "Add a keyword",
    keyword: "Keyword",
    domain: "Domain",
    add: "Add",
    check: "Check now",
    checking: "Checking...",
    delete: "Delete",
    history: "History",
    noKeywords: "No keywords yet. Add a keyword and a domain to track its rank in each market.",
    latestPositions: "Latest positions",
    notFound: "Not in results",
    notChecked: "Not checked",
    position: "Position",
    shareNote: "Stable link for this compare, share it as is",
    runAt: "Compared on",
    resultsFor: "Results for",
    errorNoKey: "SerpApi key is not set. Add SERPAPI_KEY to .env and try again.",
    errorGeneric: "Something went wrong. Try again.",
    emptyQuery: "Type a query first.",
    cachedNote: "Results are cached for 24 hours to protect the search budget.",
    footerBuilt: "Built on SerpApi's Google Search API",
  },
} as const;

export type StringKey = keyof (typeof strings)["ar"];

export function t(locale: Locale, key: StringKey): string {
  return strings[locale][key];
}

const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function formatNumber(n: number, arabicDigits: boolean): string {
  const s = String(n);
  if (!arabicDigits) return s;
  return s.replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)]);
}

export function marketName(code: string, locale: Locale): string {
  const m = { eg: ["مصر", "Egypt"], sa: ["السعودية", "Saudi Arabia"], ae: ["الإمارات", "UAE"], ma: ["المغرب", "Morocco"] }[
    code as "eg" | "sa" | "ae" | "ma"
  ];
  return locale === "ar" ? m[0] : m[1];
}
