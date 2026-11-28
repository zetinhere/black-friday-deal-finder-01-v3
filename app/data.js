// Price Shootout — Black Friday 2026: the deals, checked store by store.
//
// Every price below was read on 28 November 2026 from a deals roundup
// that names the store, or from the store's own listing via that roundup.
// `source` names where the price was read and `sourceDate` when that
// source reported it. Prices move fast on Black Friday — the site says
// so on every card. Nothing here is invented: where only one store was
// found, the table has one row and says so.
//
// Store links go to the store's own search for the exact product, so a
// shopper can confirm the live price before paying.

export const CHECKED_ON = "28 Nov 2026";

export const CATEGORIES = [
  "Audio",
  "Computing",
  "TV",
  "Gaming",
  "Home & Kitchen",
  "Streaming",
  "Wearables",
];

// verdict: "true-low" | "real-deal" | "thin-cut"
//   true-low  — a source calls it the lowest price ever / lowest reported,
//               or it beats every other store by a wide gap.
//   real-deal — a genuine cut (deep %, big $ saving) with no record-low claim.
//   thin-cut  — the discount is small or the same everywhere; buy only if
//               you need it now.
export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    blurb: "Apple's newest earbuds, with live translation and stronger ANC.",
    usual: 249,
    verdict: "true-low",
    evidence: "$149 at Amazon is the lowest price reported anywhere this week (9to5Toys, 23 Nov) — $31 under Walmart and Target.",
    prices: [
      { store: "Amazon", price: 149, link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "9to5Toys", sourceDate: "23 Nov 2026" },
      { store: "Walmart", price: 179, link: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3", source: "Neeshu deals roundup", sourceDate: "27 Nov 2026" },
      { store: "Target", price: 179.99, link: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 noise-cancelling headphones",
    category: "Audio",
    blurb: "Sony's former flagship over-ears — still the ANC benchmark.",
    usual: 399.99,
    verdict: "true-low",
    evidence: "The Verge (19 Nov) calls $169.99 the lowest price ever for these; Amazon still wants $198.",
    prices: [
      { store: "Best Buy", price: 169.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", source: "The Verge", sourceDate: "19 Nov 2026" },
      { store: "Amazon", price: 198, link: "https://www.amazon.com/s?k=Sony+WH-1000XM5", source: "The Verge price table", sourceDate: "19 Nov 2026" },
    ],
  },
  {
    id: "bose-qc",
    name: "Bose QuietComfort Headphones",
    category: "Audio",
    blurb: "Warm sound, excellent ANC, 24-hour battery.",
    usual: 359,
    verdict: "real-deal",
    evidence: "$167 at Amazon is 53% off list — among the best headphone deals of the sale (Running With Miles, 27 Nov).",
    prices: [
      { store: "Amazon", price: 167, link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones", source: "Running With Miles", sourceDate: "27 Nov 2026" },
      { store: "Best Buy", price: 169, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Headphones", source: "SammyGuru / Best Buy", sourceDate: "21 Nov 2026" },
    ],
  },
  {
    id: "sony-xm6",
    name: "Sony WH-1000XM6 noise-cancelling headphones",
    category: "Audio",
    blurb: "The new flagship: folding design, better ANC than the XM5.",
    usual: 459.99,
    verdict: "real-deal",
    evidence: "$112 off the brand-new flagship, the same price at both stores — the first big cut since launch.",
    prices: [
      { store: "Amazon", price: 348, link: "https://www.amazon.com/s?k=Sony+WH-1000XM6", source: "Tom's Guide headphones", sourceDate: "24 Nov 2026" },
      { store: "Best Buy", price: 348, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM6", source: "HotHardware", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "bose-qc-2",
    name: "Bose QuietComfort Headphones (2nd Gen)",
    category: "Audio",
    blurb: "The new version of Bose's flagship — released August 2026.",
    usual: 359,
    verdict: "true-low",
    evidence: "Record-low price for the new version (What Hi-Fi, 27 Nov) — $160 off a three-month-old headphone.",
    prices: [
      { store: "Amazon", price: 199, link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen", source: "What Hi-Fi", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro headphones",
    category: "Audio",
    blurb: "Over-ear Beats with ANC and USB-C audio.",
    usual: 249,
    verdict: "real-deal",
    evidence: "Roughly $140 — over 50% off, one of the most aggressive headphone cuts of Black Friday (Tom's Guide).",
    prices: [
      { store: "Amazon", price: 139, link: "https://www.amazon.com/s?k=Beats+Studio+Pro", source: "Tom's Guide headphones", sourceDate: "24 Nov 2026" },
    ],
  },
  {
    id: "macbook-air-m5",
    name: "Apple MacBook Air 13-inch (M5)",
    category: "Computing",
    blurb: "Apple's newest Air — the default laptop pick for most people.",
    usual: 1299,
    verdict: "real-deal",
    evidence: "$989 at Amazon (9to5Toys, 23 Nov) is $310 off list; Best Buy's Black Friday price is $999 — Amazon wins by $10.",
    prices: [
      { store: "Amazon", price: 989, link: "https://www.amazon.com/s?k=MacBook+Air+13+inch+M5", source: "9to5Toys", sourceDate: "23 Nov 2026" },
      { store: "Best Buy", price: 999, link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+inch+M5", source: "BeeBulletin", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14-inch 2K OLED laptop",
    category: "Computing",
    blurb: "A 2K OLED screen at a budget-laptop price.",
    usual: 799.99,
    verdict: "real-deal",
    evidence: "$350 off at Best Buy — the cheapest OLED laptop in the sale (Neeshu).",
    prices: [
      { store: "Best Buy", price: 449.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+inch+OLED", source: "Neeshu deals roundup", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "ipad-a16",
    name: "Apple iPad 11-inch (A16, 128GB)",
    category: "Computing",
    blurb: "The sweet-spot couch and travel tablet, under $400.",
    usual: 449,
    verdict: "real-deal",
    evidence: "$379 at Amazon is $70 off; Best Buy charges $399 for the same tablet — Amazon wins by $20.",
    prices: [
      { store: "Amazon", price: 379, link: "https://www.amazon.com/s?k=Apple+iPad+11+inch+A16+128GB", source: "Medium deals roundup", sourceDate: "26 Nov 2026" },
      { store: "Best Buy", price: 399, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+iPad+11+inch+A16", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "tcl-65-fire-tv",
    name: "TCL 65-inch 4K Fire TV (2026)",
    category: "TV",
    blurb: "The headline big-screen doorbuster of the sale.",
    usual: 469.99,
    verdict: "real-deal",
    evidence: "$240 off at Best Buy — BeeBulletin calls it the best TV deal live on Black Friday itself.",
    prices: [
      { store: "Best Buy", price: 229.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+4K+Fire+TV", source: "BeeBulletin", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 QLED 4K Fire TV",
    category: "TV",
    blurb: "A 98-inch screen for the price of a 65-inch one.",
    usual: 2499.99,
    verdict: "real-deal",
    evidence: "$1,700 off — the biggest dollar saving in this whole shootout (Black Friday ad scan).",
    prices: [
      { store: "Best Buy", price: 799.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+inch+QD5", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "lg-48-oled",
    name: "LG 48-inch OLED 4K Smart TV",
    category: "TV",
    blurb: "Real OLED blacks at half price.",
    usual: 1199.99,
    verdict: "real-deal",
    evidence: "50% off an OLED panel — $600 off at Best Buy (MacRumors).",
    prices: [
      { store: "Best Buy", price: 599.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48+inch+OLED+4K+TV", source: "MacRumors", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "meta-quest-3s",
    name: "Meta Quest 3S 128GB VR headset",
    category: "Gaming",
    blurb: "Standalone VR with the GOLF+ bundle included.",
    usual: 349.99,
    verdict: "true-low",
    evidence: "$199.99 at Costco beats every other store by $97 — the single biggest cross-store gap in this shootout.",
    prices: [
      { store: "Costco", price: 199.99, link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Meta+Quest+3S+128GB", source: "RetailShout / Costco", sourceDate: "27 Nov 2026" },
      { store: "Walmart", price: 297, link: "https://www.walmart.com/search?q=Meta+Quest+3S+128GB", source: "DansDeals / Walmart", sourceDate: "23 Nov 2026" },
      { store: "Amazon", price: 297, link: "https://www.amazon.com/s?k=Meta+Quest+3S+128GB", source: "Redmond Pie", sourceDate: "27 Nov 2026" },
      { store: "Target", price: 297.49, link: "https://www.target.com/s?searchTerm=Meta+Quest+3S+128GB", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    category: "Gaming",
    blurb: "Nintendo's new console with Mario Kart World in the box.",
    usual: 550,
    verdict: "thin-cut",
    evidence: "Only 9% off — a $51 saving on a $550 box, and every store charges the same $499. Buy it because you want it, not for the discount.",
    prices: [
      { store: "Walmart", price: 499, link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "DansDeals / Walmart", sourceDate: "23 Nov 2026" },
      { store: "Amazon", price: 499, link: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "DailyFoxNews / Amazon", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "dualsense",
    name: "PlayStation DualSense wireless controller",
    category: "Gaming",
    blurb: "The standard PS5 controller, in Midnight Black.",
    usual: 75,
    verdict: "real-deal",
    evidence: "28% off at $54 — the same price at Walmart and Amazon, so buy from whichever store you trust.",
    prices: [
      { store: "Walmart", price: 54, link: "https://www.walmart.com/search?q=PlayStation+DualSense+wireless+controller", source: "DansDeals / Walmart", sourceDate: "23 Nov 2026" },
      { store: "Amazon", price: 54, link: "https://www.amazon.com/s?k=PlayStation+DualSense+wireless+controller", source: "DailyFoxNews / Amazon", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "xbox-controller",
    name: "Xbox Wireless Controller (Carbon Black)",
    category: "Gaming",
    blurb: "Works with Xbox, PC and mobile.",
    usual: 70,
    verdict: "real-deal",
    evidence: "30% off at $49 — the same price at Walmart and Amazon.",
    prices: [
      { store: "Walmart", price: 49, link: "https://www.walmart.com/search?q=Xbox+wireless+controller+carbon+black", source: "DansDeals / Walmart", sourceDate: "23 Nov 2026" },
      { store: "Amazon", price: 49, link: "https://www.amazon.com/s?k=Xbox+wireless+controller+carbon+black", source: "Redmond Pie", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar cordless vacuum",
    category: "Home & Kitchen",
    blurb: "Dyson's cordless stick vacuum, more than half price.",
    usual: 599.99,
    verdict: "real-deal",
    evidence: "55% off at Amazon — $330 under list (CNN Underscored, via Neeshu).",
    prices: [
      { store: "Amazon", price: 269.95, link: "https://www.amazon.com/s?k=Dyson+V9+Motorbar+cordless+vacuum", source: "CNN Underscored", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "dyson-airwrap",
    name: "Dyson Airwrap i.d. multi-styler and dryer",
    category: "Home & Kitchen",
    blurb: "The notoriously discount-resistant hair tool, finally cut.",
    usual: 649.99,
    verdict: "real-deal",
    evidence: "$151 off — the lowest price of the year on the Airwrap (Medium deals roundup). Amazon and Costco are within a dollar of each other.",
    prices: [
      { store: "Amazon", price: 499, link: "https://www.amazon.com/s?k=Dyson+Airwrap+i.d.+multi-styler", source: "Medium deals roundup", sourceDate: "26 Nov 2026" },
      { store: "Costco", price: 499.99, link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Dyson+Airwrap+i.d.", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "shark-powerdetect",
    name: "Shark PowerDetect Speed cordless vacuum",
    category: "Home & Kitchen",
    blurb: "Shark's cordless stick with power detection.",
    usual: 499.99,
    verdict: "real-deal",
    evidence: "60% off at Best Buy — $300 under list (Neeshu).",
    prices: [
      { store: "Best Buy", price: 199.99, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+cordless+vacuum", source: "Neeshu deals roundup", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "ninja-kitchen-system",
    name: "Ninja Kitchen System with BlendSense",
    category: "Home & Kitchen",
    blurb: "Blender, food processor and smoothie cup in one system.",
    usual: 249,
    verdict: "real-deal",
    evidence: "28% off at Amazon — $70 under list (Neeshu).",
    prices: [
      { store: "Amazon", price: 179, link: "https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense", source: "Neeshu deals roundup", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "keurig-k-express",
    name: "Keurig K-Express single-serve coffee maker",
    category: "Home & Kitchen",
    blurb: "The cheapest way into pod coffee.",
    usual: 89,
    verdict: "real-deal",
    evidence: "34% off at Amazon — $30 under list (Neeshu).",
    prices: [
      { store: "Amazon", price: 59, link: "https://www.amazon.com/s?k=Keurig+K-Express+coffee+maker", source: "Neeshu deals roundup", sourceDate: "27 Nov 2026" },
    ],
  },
  {
    id: "apple-tv-plus",
    name: "Apple TV+ — 6 months",
    category: "Streaming",
    blurb: "Six months of Apple TV+ at half price. Per month, billed monthly.",
    usual: 14.99,
    verdict: "real-deal",
    evidence: "53% off for six months — $48 saved over the half year. Ends 30 Nov (Tom's Guide).",
    unit: "per month",
    prices: [
      { store: "Apple", price: 6.99, link: "https://www.apple.com/apple-tv-plus/", source: "Tom's Guide streaming", sourceDate: "23 Nov 2026" },
    ],
  },
  {
    id: "paramount-plus",
    name: "Paramount+ Premium — 2 months",
    category: "Streaming",
    blurb: "Premium (ad-free + Showtime) for two months. Per month.",
    usual: 13.99,
    verdict: "real-deal",
    evidence: "79% off for two months — $22 saved. The steepest percentage cut in this shootout (Tom's Guide).",
    unit: "per month",
    prices: [
      { store: "Paramount+", price: 2.99, link: "https://www.paramountplus.com/", source: "Tom's Guide streaming", sourceDate: "23 Nov 2026" },
    ],
  },
  {
    id: "apple-watch-s12",
    name: "Apple Watch Series 12 (GPS, 42mm)",
    category: "Wearables",
    blurb: "This year's Watch, with the S11 chip.",
    usual: 399,
    verdict: "real-deal",
    evidence: "$299 at Amazon is $100 off list — and $30 cheaper than Best Buy's $329.",
    prices: [
      { store: "Amazon", price: 299, link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
      { store: "Best Buy", price: 329, link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+Watch+Series+12+GPS+42mm", source: "Black Friday ad scan", sourceDate: "27 Nov 2026" },
    ],
  },
];
