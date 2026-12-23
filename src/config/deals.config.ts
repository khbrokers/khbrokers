export const dealsBookCallConfig = {
  heading: {
    before: "Unlock Full Brand Details & ",
    highlight: "Private Walkthrough",
  },
  subheading:
    "The business URL, backend overview, and deeper operational insights are disclosed during a private investor call.",
  calEmbedSlug: "khbrokers/brand-reveal",
  calPrimaryColor: "#ebdefc",
};

export const dealsHeroConfig = {
  tag: "Available Deals",
  headline: "Verified E-commerce Deals",
  highlight: "Selected by KH Brokers",
  description:
    "Each business listed below has completed our internal review and diligence process. We only present opportunities where seller intent, financial performance, and operational quality meet our standards.",
  ctaLabel: "Speak To KH Brokers",
  ctaHref: "#book-a-call",
};

export const dealsFiltersConfig = {
  refineTitle: "Refine Results",
  refineCollapsedLabel: "Refine Filter",
  priceRange: { label: "Price Range", min: 2000, max: 1500000, step: 10000 },
  annualProfit: { label: "Annual Profit (TTM)", min: 2000, max: 2000000, step: 1000 },
  annualRevenue: { label: "Annual Revenue (TTM)", min: 0, max: 10000000, step: 50000 },
  businessAge: { label: "Site Age", min: 0, max: 60, step: 3, suffix: "" },
  industryLabel: "Industry/Niche",
  recentlySoldLabel: "Recently Sold",
  niches: [
    "Automotive",
    "Business",
    "Design & Style",
    "Education",
    "Electronics",
    "Food & Beverage",
    "Health & Beauty",
    "Home & Garden",
    "Pet",
    "Sports",
    "Travel",
    "Other",
  ],
};

export const dealsFaqConfig = {
  heading: {
    before: "Frequently Asked Questions From ",
    highlight: "Buyers",
  },
  subheading: "Direct answers. No ambiguity.",
  items: [
    {
      question: "How do I get access to available deals?",
      answer: [
        "→ There are two ways.",
        "The most recommended way is to book a call and speak directly with the KH Brokers team. This allows us to understand what you're looking for and present opportunities that actually fit your criteria.",
        "Alternatively, you can access our Available Deals page. This shows our current live deal flow. New listings don't appear daily — we're selective — but this is where approved opportunities are displayed.",
        "When you sign up to view deals, you're automatically added to our private email list, where we notify buyers as soon as new opportunities become available. This ensures you get first access to deals as they're released.",
      ],
    },
    {
      question:
        "Do I need prior e-commerce experience to buy a business through KH Brokers?",
      answer: [
        "No. Most buyers we work with are entering e-commerce for the first time. We structure our process around buyer protection — not prior experience. You'll receive operator-level context, live financial walkthroughs, and structured handover support so you can make informed decisions without guessing.",
      ],
    },
    {
      question:
        "I've seen the same business listed with another broker or company — why?",
      answer: [
        "Sellers sometimes list with multiple channels. We only present businesses we've verified from raw data — rebuilt financials, reconciled payouts, and operator-level diligence. If a business appears elsewhere, our view of it is based on our own verification, not third-party claims. We do not rely on seller-prepared summaries.",
      ],
    },
    {
      question: "What happens after I buy the business?",
      answer: [
        "We provide a structured handover: documentation, transition support, and ongoing guidance. The level of involvement depends on your ownership preference — full operator, strategic partner, or passive investor. You retain 100% ownership with no equity dilution.",
      ],
    },
    {
      question:
        "How do I know I'm protected when sending a large amount of funds?",
      answer: [
        "We use escrow-based closing with buyer protection. Funds are held in a secure third-party escrow until all conditions are met and the handover is complete. We do not handle funds directly — the process is designed to protect both parties.",
      ],
    },
  ],
};

export const dealsSearchConfig = {
  placeholder: "Search by niche, keyword, or brand name...",
  submitLabel: "Submit",
  sortOptions: ["Newest", "Price: Low to High", "Price: High to Low", "Revenue"],
};

export interface DealMetric {
  label: string;
  value: string;
  icon: "revenue" | "profit" | "monthly" | "age" | "asking" | "multiple";
}

export interface DealInfoCard {
  content: string;
  hasMore?: boolean;
}

export interface HowOperatesColumn {
  title: string;
  subtitle: string;
  intro: string;
  bullets: string[];
  quote: string;
}

export interface MonthlyFinancialRow {
  month: string;
  revenue: string;
  expenses: string;
  netProfit: string;
}

export interface Deal {
  id: string;
  platform: string;
  niche: string;
  title: string;
  description: string;
  coverImage?: string;
  mobileImage?: string;
  verified: boolean;
  metrics: DealMetric[];
  askingPrice: number;
  speakHref: string;
  viewHref: string;
  /** Optional: Business Overview card content */
  businessOverview?: DealInfoCard;
  /** Optional: Why This Business Was Built */
  whyBuilt?: DealInfoCard;
  /** Optional: Revenue Model */
  revenueModel?: DealInfoCard;
  /** Optional: Why It Is Being Sold */
  whySelling?: DealInfoCard;
  /** Optional: How The Business Operates - two columns (marketingEngine, fulfilmentSupplyChain) */
  howOperatesColumns?: {
    marketingEngine: HowOperatesColumn;
    fulfilmentSupplyChain: HowOperatesColumn;
  };
  /** @deprecated Use howOperatesColumns. Kept for fallback. */
  howOperates?: DealInfoCard;
  /** Optional: Key Financial Metrics - 12 months */
  keyFinancialMetrics?: MonthlyFinancialRow[];
  /** Optional: Custom hero title (main heading) */
  heroTitle?: string;
  /** Optional: Custom hero subtitle (purple accent) */
  heroSubtitle?: string;
  /** If true, deal was sold recently (for "Recently Sold" filter) */
  recentlySold?: boolean;
  /** ISO date (YYYY-MM-DD) the deal was sold — sorts Recently Sold, newest first */
  soldDate?: string;
  /** Optional: Path to downloadable file (e.g. P&L statement PDF) in /public */
  downloadfile?: string;
}

export const mockDeals: Deal[] = [
    {
      id: "121",
      platform: "Shopify",
      niche: "Sports",
      title: "A Seven-Figure Sports Memorabilia Brand Built Around the Passion of Global Sports Fans",
      coverImage: "/assets/deals/card121.jpg",
      description: "A 3+ Year Old Proven Custom Sports Store | TTM Revenue Exceeds $1.4M  | Scaling Net Profit Of $151K | Ready For Product & Market Expansion ",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$1,393,289", icon: "revenue"},
        { label: "TTM Profit", value: "$151,515", icon: "profit" },
        { label: "Monthly Profit", value: "$12,626", icon: "monthly"},
        { label: "Site Age", value: "3+ Year", icon: "age"},
        { label: "Asking Price", value: "$129,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
      ],
      askingPrice: 129999,
      speakHref: "#book-a-call",
      viewHref: "/deals/121",
      businessOverview: {
        content:
          "Every sporting team represents a distinct audience with its own history, identity and memorable moments, creating an unusually expandable product model within the sports memorabilia and gifting market. Specialising in premium slate coasters that capture iconic sporting moments, the business has generated approximately $1.39M in revenue and $151K in profit over the previous twelve months, alongside a database of more than 38,500 customer contacts. Having successfully expanded from Australian sports into English football and American football, the brand has demonstrated its ability to adapt the same commercial concept across different sporting cultures. The recent introduction of domestic US fulfilment adds another dimension to the acquisition, creating opportunities to improve shipping economics, strengthen margins and increase penetration within the American sports market.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The original idea was to create something more meaningful than conventional sports merchandise. Established in September 2023, the business set out to preserve memorable sporting moments through products that supporters could appreciate and use in their everyday lives. Premium slate coasters became the chosen format, combining collectability, practicality and sentimental appeal at an accessible price point. The concept also introduced a second audience beyond sports enthusiasts themselves: friends, partners and family members searching for distinctive gifts. Starting with Australian AFL collections before progressing into NRL, English football and the NFL, the business demonstrated that its appeal was not confined to one sport or geographical market. Each additional team or league presents an opportunity to reach an entirely new community of supporters.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business generates revenue through direct-to-consumer sales, with Facebook and Instagram advertising connecting team-specific collections with passionate sporting audiences. Unlike conventional retailers that must continually discover unrelated products, the existing concept can be extended across new teams, historic moments and sporting competitions. The commercial calendar also provides numerous opportunities throughout the year, from championship finals and major sporting milestones to Father's Day, Christmas and birthdays. With freelance research and design capabilities already established, expanding into additional leagues does not require an internal product development department. Greater inventory availability across bestselling teams, improved domestic US shipping economics, multi-set bundles and complementary collectibles could collectively strengthen both revenue and profitability. Google Shopping, influencer partnerships and more developed email marketing offer further opportunities to diversify acquisition.",
        hasMore: true,
      },
      whySelling: {
        content:
          "Having taken the business from its Australian origins into an international sports gifting operation, the founder is now pursuing a different business model that requires their full attention. The sale comes at an interesting stage in the company's development, particularly with the American market recently established and domestic US distribution now operational. An incoming owner would inherit fully prepaid inventory, established manufacturing relationships, integrated fulfilment facilities, freelance research and design capabilities, and a substantial customer database. The most compelling aspect of the acquisition is the number of sporting audiences the business has yet to reach. Completing the NFL collection, introducing additional major leagues and extending beyond slate coasters could transform an already profitable operation into a considerably broader international sports memorabilia and gifting brand.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Fan-Driven Customer Acquisition & Repeatable Collection Development",
          intro: "The business turns sporting history into commercial opportunities by developing team-specific collections and marketing them directly to passionate supporter communities. Meta advertising drives the majority of sales, with UGC content, sporting nostalgia and gifting occasions providing a diverse range of creative angles. Product development follows an established process, with freelance researchers identifying memorable sporting moments and designers transforming them into finished collections ready for manufacturing.",
          bullets: [
            "Facebook and Instagram drive targeted customer acquisition",
            "Freelance researchers and designers support new collection development",
            "Klaviyo email marketing is managed by an external specialist",
            "A trained VA oversees customer support and warehouse communication",
            "Owner responsibilities centre on advertising, stock forecasting and commercial strategy"
          ],
          quote:
            "Each new sporting team or competition represents a potential revenue opportunity, allowing an incoming owner to continually broaden the addressable audience without fundamentally changing the operating model.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Prepaid Inventory & International Distribution Infrastructure",
          intro: "The business operates through a dual-warehouse distribution model, with bulk manufacturing in China and established fulfilment facilities in both China and Utah. The recently introduced US warehouse provides an opportunity to improve domestic delivery times, reduce shipping expenditure and strengthen margins on multi-set purchases. As of 19 December 2026, the business holds 4,865 fully prepaid slate coaster sets, representing approximately $14,243 in inventory cost and $218,925 in potential retail value.",
          bullets: [
            "Existing inventory is fully prepaid with no outstanding supplier balance",
            "Two Shopify-integrated fulfilment facilities across China and the US",
            "Manufacturing, packaging and physical dispatch are outsourced",
            "Inventory replenishment is managed according to team-specific demand",
            "Domestic US distribution supports improved shipping economics and bundle profitability"
          ],
          quote:
            "The existing distribution network gives a buyer an established platform for American market expansion, while stronger inventory forecasting across bestselling teams could help capture previously missed sales and improve profitability during major sporting and gifting occasions.",
        },
      },
      keyFinancialMetrics: [ 
        { month: "Dec 2025", revenue: "$114,490", expenses: "$90,155", netProfit: "$24,335" },
        { month: "Jan 2026", revenue: "$25,768", expenses: "$21,619", netProfit: "$4,149" },
        { month: "Feb 2026", revenue: "$39,976", expenses: "$33,917", netProfit: "$6,059" },
        { month: "Mar 2026", revenue: "$29,261", expenses: "$31,348", netProfit: "-$2,087" },
        { month: "Apr 2026", revenue: "$44,202", expenses: "$33,774", netProfit: "$10,428" },
        { month: "May 2026", revenue: "$82,308", expenses: "$59,282", netProfit: "$23,026" },
        { month: "Jun 2026", revenue: "$115,190", expenses: "$86,159", netProfit: "$29,031" },
        { month: "Jul 2026", revenue: "$20,081", expenses: "$18,515", netProfit: "$1,566" },
        { month: "Aug 2026", revenue: "$54,722", expenses: "$43,913", netProfit: "$10,809" },
        { month: "Sep 2026", revenue: "$111,462", expenses: "$99,331", netProfit: "$12,131" },
        { month: "Oct 2026", revenue: "$169,365", expenses: "$161,647", netProfit: "$7,718" },
        { month: "Nov 2026", revenue: "$586,464", expenses: "$562,114", netProfit: "$24,350" }
      ],         
      downloadfile: "/assets/deals/121PL-Nov-GDL.xlsx",
      heroTitle: "A Seven-Figure Sports Memorabilia Brand Built Around the Passion of Global Sports Fans",
      heroSubtitle: "Combining Iconic Sporting Moments, Premium Collectibles & Emotionally Driven Gifting Across Multiple International Markets.",
    },
    {
      id: "120",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Specialist Women's Footwear Business Capitalising on Demand for Contemporary Heels & Occasionwear",
      coverImage: "/assets/deals/card120.jpg",
      description: "A Young & Scaling Store Running In The U.S Market | Lifetime Revenue $70k | Lifetime Net Profit $14K | Perfect For First Time Buyers",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$70,067", icon: "revenue"},
        { label: "TTM Profit", value: "$14,346", icon: "profit" },
        { label: "Monthly Profit", value: "$3,586", icon: "monthly"},
        { label: "Site Age", value: "4 Months", icon: "age"},
        { label: "Asking Price", value: "$9,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.7x", icon: "multiple" }
      ],
      askingPrice: 9999,
      speakHref: "#book-a-call",
      viewHref: "/deals/120",
      businessOverview: {
        content:
          "This business occupies a specialised position within the US women's footwear market, offering contemporary heels, sandals and boots that combine premium aesthetics with accessible pricing. Across the latest four-month reporting period, the store generated approximately $70K in revenue and $14.3K in profit, achieving a 20% profit margin and establishing a customer database of more than 1,090 contacts. Its competitive advantage lies in a research-led approach to product selection, targeting footwear styles with demonstrated search demand rather than relying on speculative fashion trends. With Google advertising managed externally, organic search infrastructure already established and no capital committed to inventory, the business offers a lean acquisition opportunity with considerable scope to develop into a more widely recognised American footwear brand.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The concept was born from an existing women's fashion operation, where a small selection of heels and sandals consistently outperformed other products through Google Shopping. Recognising the potential to build a dedicated business around this demand, the founders conducted extensive market research, analysing more than 1,300 relevant keywords and 5,700 footwear products across 13 established US retailers. Their findings pointed towards an opportunity for sophisticated, premium-looking footwear within an accessible 70–100 price range. Rather than competing as another general fashion retailer, the business was deliberately positioned around a specialist footwear catalogue, supported by comprehensive sizing, free US shipping and responsive customer service. This focused approach allowed the founders to enter the market with a clear understanding of the products consumers were already searching for.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business captures existing purchasing intent through Google Search and Shopping campaigns, complemented by SEO-optimised product pages, collections and educational content. With advertising managed by an external media buyer, the acquisition process is already supported by specialist expertise. One of the more interesting commercial opportunities is the breadth of occasions around which footwear can be marketed, from everyday styling and professional wear to weddings, holidays and seasonal events. Dedicated bridal collections, complementary handbags and accessories could increase transaction values while encouraging additional purchases. Beyond search-driven acquisition, platforms such as Meta, Pinterest and TikTok offer considerable scope to introduce the catalogue to visually engaged fashion audiences. Strengthening email and SMS marketing could provide a further revenue stream through new collection launches, personalised recommendations and repeat-customer promotions.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owners are moving away from managing a portfolio of independent eCommerce stores in favour of concentrating their capital and attention on a single brand built around proprietary product development. Although this footwear business has been one of their more successful recent launches, it receives only a fraction of their available management resources. For an incoming owner, the acquisition presents an opportunity to enter a specialised fashion category with established supplier relationships, historical advertising data, an optimised storefront and a functioning acquisition strategy. The next stage is about taking the business beyond its predominantly Google-led beginnings, developing a stronger brand presence across social commerce, expanding into occasion-specific footwear collections and increasing the value generated from each customer, while retaining the operational advantages of its inventory-free structure.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Search-Led Footwear Acquisition & Seasonal Collection Development",
          intro: "The business captures customers at the point of active purchase intent, using Google Shopping and Search campaigns to connect specific footwear styles with consumers already looking for them. An external media buyer oversees campaign management, bidding and optimisation, removing the need for the owner to possess specialist advertising expertise. With the core acquisition infrastructure established, ongoing management requires only a few hours each week, primarily covering product selection, performance reviews and customer experience.",
          bullets: [
            "Google Shopping and Search drive the majority of customer acquisition",
            "An external media buyer manages advertising performance and optimisation",
            "SEO-optimised product pages, collections and blog content generate organic traffic",
            "An established Pinterest profile provides a foundation for social commerce expansion",
            "New footwear collections can be introduced around seasonal trends and occasions"
          ],
          quote:
            "The existing operation gives an acquirer a commercially validated starting point, with the opportunity to build additional revenue through visual advertising platforms, occasion-specific collections and stronger customer retention.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Flexible Footwear Sourcing & Capital-Efficient Distribution",
          intro: "Established footwear suppliers provide access to a broad selection of heels, sandals and boots without requiring the business to purchase merchandise in advance. Products are sourced against confirmed customer orders, allowing the catalogue to evolve alongside fashion trends without accumulating unsold stock. Suppliers manage the entire physical order process, from picking and packaging through to customer delivery, while shipment tracking is automatically synchronised with Shopify.",
          bullets: [
            "No physical inventory is currently owned or prepaid",
            "Established suppliers provide access to an extensive footwear catalogue",
            "Product preparation, packaging and shipping are fully outsourced",
            "Free US shipping and complimentary size exchanges support the customer experience",
            "Domestic US warehousing could be introduced for proven bestselling products"
          ],
          quote:
            "The absence of upfront inventory commitments gives a new owner greater flexibility to test collections, explore emerging footwear trends and allocate capital towards profitable customer acquisition rather than physical stock.",
        },
      },
      keyFinancialMetrics: [ 
        { month: "Aug 2026", revenue: "$3,988", expenses: "$3,679", netProfit: "$309" },
        { month: "Sep 2026", revenue: "$27,634", expenses: "$20,979", netProfit: "$6,655" },
        { month: "Oct 2026", revenue: "$30,253", expenses: "$24,947", netProfit: "$5,306" },
        { month: "Nov 2026", revenue: "$8,192", expenses: "$6,116", netProfit: "$2,076" }
      ],         
      downloadfile: "/assets/deals/120PL-Nov-Me.xlsx",
      heroTitle: "A Specialist Women's Footwear Business Capitalising on Demand for Contemporary Heels & Occasionwear",
      heroSubtitle: "Built Around Research-Led Product Selection, Established Google Advertising & an Expandable Footwear Catalogue.",
    },
   {
      id: "118",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Multi-Million-Dollar Jewellery Brand Built Around the Timeless Appeal of Emotional Gifting",
      coverImage: "/assets/deals/card118.jpg",
      description: "A 4+ Year Old Established Jewelry Brand Doing Over $150K Per Day | $9.9M TTM Revenue & $32M+ In Lifetime Sales | $3.4M Net Profit | One Of The Largest Brands We've Ever Listed",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$9,905,419", icon: "revenue"},
        { label: "TTM Profit", value: "$480,676", icon: "profit" },
        { label: "Monthly Profit", value: "$40,056", icon: "monthly"},
        { label: "Site Age", value: "4+ Years", icon: "age"},
        { label: "Asking Price", value: "$349,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.7x", icon: "multiple" }
      ],
      askingPrice: 349999,
      speakHref: "#book-a-call",
      viewHref: "/deals/118",
      businessOverview: {
        content:
          "Jewellery is often purchased for its appearance, but this business has achieved considerable commercial scale by focusing on the emotional significance behind the purchase. Specialising in sentimental jewellery and meaningful gifts for loved ones, the brand generated approximately $9.9M in revenue and $480K in profit over the previous twelve months, while accumulating a database of more than 611,000 customer contacts. Much of this performance has been achieved through a concentrated selection of evergreen gifting products, leaving numerous recipient categories and seasonal occasions comparatively undeveloped. With automated fulfilment, established advertising infrastructure and a dedicated customer service team, the acquisition offers an opportunity to develop an already substantial eCommerce operation into a more diversified gifting business.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Following a successful eCommerce exit in 2019, the founder returned to the industry with considerable experience in paid advertising and consumer psychology. The attraction of sentimental jewellery was its ability to connect a relatively simple physical product with a deeply personal reason to purchase. A bracelet accompanied by a meaningful message becomes more than an accessory; it represents a relationship, a memory or an expression of appreciation. This distinction shaped both the product strategy and the advertising approach, with emotional storytelling becoming central to customer acquisition. Early campaign performance exceeded the founder's expectations, validating a commercial model that could be adapted across different family relationships, personal milestones and gifting occasions without fundamentally changing the underlying business.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business converts emotionally driven purchasing decisions into direct-to-consumer jewellery sales, primarily through Facebook and Instagram advertising, with Google providing an additional acquisition channel. Products intended as gifts for sons currently account for a substantial proportion of sales, demonstrating how effectively a single recipient category can perform. Replicating this approach across daughters, spouses, partners and other family members could considerably broaden the revenue base. Dedicated collections for Mother's Day, Father's Day and Valentine's Day could also create additional trading peaks outside the established Christmas and graduation periods. Alongside catalogue expansion, the existing customer database offers opportunities for occasion-led remarketing and cross-selling. At the current revenue scale, even modest improvements in advertising efficiency and operating margins could have a meaningful impact on overall profitability.",
        hasMore: true,
      },
      whySelling: {
        content:
          "Having achieved the financial objectives that originally motivated the founder's return to eCommerce, their ambitions have evolved beyond online retail. Artificial intelligence and game development are now the areas in which they wish to invest their time and resources, making a complete exit more appealing than continuing to divide attention between unrelated industries. The acquisition is particularly interesting because the business has approached eight-figure annual revenue without fully developing many natural extensions of its core gifting proposition. An incoming owner would inherit established supplier relationships, automated order processing, advertising history, creative workflows and an experienced customer support team. The opportunity is to bring renewed commercial ambition to the business, broaden its appeal across recipient categories and build a more balanced, year-round gifting portfolio.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Emotion-Led Advertising & High-Volume Creative Production",
          intro: "The commercial engine behind the business is its ability to turn personal relationships and meaningful gifting occasions into effective advertising campaigns. Meta drives the majority of customer acquisition, supported by Google Ads, while a combination of traditional content and AI-assisted creative production enables new concepts to be developed and tested. Despite generating nearly $10M in revenue over the previous twelve months, the business maintains a relatively compact management structure, with the founder overseeing marketing and an experienced support team handling routine operations.",
          bullets: [
            "Facebook and Instagram form the primary acquisition channels",
            "AI-assisted workflows accelerate advertising creative production",
            "New jewellery designs and recipient-specific offers can be introduced regularly",
            "Customer support, returns and supplier communication are managed by the existing team",
            "Owner responsibilities centre on advertising, product launches and profitability"
          ],
          quote:
            "The opportunity for an acquirer is to replicate the existing marketing formula across a wider range of family relationships and gifting occasions, creating a more diversified portfolio of revenue-generating campaigns.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Demand-Responsive Jewellery Sourcing & Dual-Market Fulfillment",
          intro: "The business has established a supply chain capable of accommodating both consistent everyday demand and substantial seasonal increases in order volume. Most orders are processed through a dedicated sourcing agent in China, complemented by a US-based fulfilment arrangement through ShineOn. The sourcing agent adjusts available stock according to recent sales volumes and anticipated seasonal demand, while product and shipping costs are deducted from a running fulfilment balance as orders are dispatched.",
          bullets: [
            "No physical inventory is owned or prepaid by the business",
            "Established fulfilment arrangements across China and the United States",
            "Shopify orders and shipment tracking are automatically synchronised",
            "Standard delivery takes approximately 7–10 business days, with personalised orders occasionally taking longer",
            "Daily cost-of-goods reports provide detailed visibility into fulfilment expenditure"
          ],
          quote:
            "This structure is particularly valuable within the gifting market, where demand can fluctuate considerably throughout the year. Seasonal collections and new jewellery designs can be introduced without substantial upfront stock commitments, preserving capital for customer acquisition and commercial expansion.",
        },
      },
      keyFinancialMetrics: [ 
        { month: "Dec 2025", revenue: "$2,409,449", expenses: "$2,214,006", netProfit: "$195,443" },
        { month: "Jan 2026", revenue: "$952,819", expenses: "$946,362", netProfit: "$6,457" },
        { month: "Feb 2026", revenue: "$887,192", expenses: "$889,863", netProfit: "-$2,671" },
        { month: "Mar 2026", revenue: "$411,205", expenses: "$436,578", netProfit: "-$25,373" },
        { month: "Apr 2026", revenue: "$216,170", expenses: "$212,961", netProfit: "$3,209" },
        { month: "May 2026", revenue: "$418,613", expenses: "$415,323", netProfit: "$3,290" },
        { month: "Jun 2026", revenue: "$931,035", expenses: "$843,253", netProfit: "$87,782" },
        { month: "Jul 2026", revenue: "$887,162", expenses: "$838,805", netProfit: "$48,357" },
        { month: "Aug 2026", revenue: "$682,529", expenses: "$680,752", netProfit: "$1,777" },
        { month: "Sep 2026", revenue: "$589,129", expenses: "$572,134", netProfit: "$16,995" },
        { month: "Oct 2026", revenue: "$487,540", expenses: "$467,232", netProfit: "$20,308" },
        { month: "Nov 2026", revenue: "$1,032,576", expenses: "$907,474", netProfit: "$125,102"}
      ],         
      downloadfile: "/assets/deals/118PL-Nov-CT.xlsx",
      heroTitle: "A Seven-Figure Baby Care Brand Serving the Modern Parenting & Infant Wellness Market",
      heroSubtitle: "Combining Sentimental Jewellery, Proven Direct-Response Marketing & an Established Audience Across Multiple Gifting Occasions.",
    },
  {
      id: "117",
      platform: "Shopify",
      niche: "Other",
      title: "A Seven-Figure Baby Care Brand Serving the Modern Parenting & Infant Wellness Market",
      coverImage: "/assets/deals/card117.jpg",
      description: "An Approaching 1 Year Old Baby Care Brand Scaling In The U.S. Market. Lifetime Revenue Exceeds $3.2M |  Lifetime Net Profit $400k+ | Over 60K customers",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$3,256,184", icon: "revenue"},
        { label: "TTM Profit", value: "$434,136", icon: "profit" },
        { label: "Monthly Profit", value: "$39,466", icon: "monthly"},
        { label: "Site Age", value: "11 Months", icon: "age"},
        { label: "Asking Price", value: "$329,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
      ],
      askingPrice: 329999,
      speakHref: "#book-a-call",
      viewHref: "/deals/117",
      businessOverview: {
        content:
          "In a category where purchasing decisions are shaped by practicality, presentation and the changing needs of parents, this baby-care business has established a distinctive consumer offering. Across the latest eleven-month reporting period, the store generated approximately $3.26M in revenue and $434K in profit, maintaining a 13% profit margin and accumulating a database of more than 61,400 customer contacts. Its commercial appeal extends beyond the existing product range, as parents represent an audience with evolving purchasing needs throughout the early stages of childhood. Supported by established manufacturing relationships, outsourced fulfilment and an existing operational team, the business offers an acquirer meaningful commercial scale alongside the opportunity to develop a much broader parenting and baby-care brand.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The founders recognised that many everyday baby products were being sold on functionality alone, with relatively little consideration given to design, presentation or the overall purchasing experience. Their ambition was to bring a more contemporary identity to the category, offering practical products that felt thoughtfully designed, visually appealing and suitable for both personal purchases and gifting. What makes this positioning commercially interesting is that the relationship with a parent does not necessarily end after one purchase. As children grow, their needs change, creating opportunities to introduce relevant products at different stages of development. This philosophy shaped the business from the outset, with the intention of building a recognisable baby-care destination rather than relying on the temporary success of an individual product.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Paid advertising currently provides the principal source of new customer acquisition, with product demonstrations, relatable parenting content and creative testing supporting the marketing strategy. However, the considerable size of the existing audience opens up a second commercial opportunity: generating more value from customers already acquired. Introducing complementary baby-care products, coordinated bundles and age-relevant recommendations could encourage larger transactions and additional purchases over time. More developed email and SMS campaigns could support this approach, particularly around product launches, seasonal occasions and gifting periods. Beyond the existing advertising infrastructure, Google, TikTok, Pinterest, influencer partnerships and affiliate marketing provide opportunities to broaden distribution and reach parents through different stages of their purchasing journey.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The current owners have built a portfolio of eCommerce businesses and are now becoming more selective about where they commit their capital and management resources. With this operation having already achieved multi-million-dollar revenue, they believe dedicated ownership would be better suited to developing the wider opportunity within the baby-care category. An acquirer would inherit established manufacturing and logistics relationships, existing inventory, advertising assets, operational processes and a substantial customer database. The next chapter could involve developing a more comprehensive range of parenting essentials, strengthening customer relationships and introducing the brand to additional international markets. The opportunity is to build upon its existing commercial success and develop a more diversified consumer brand with multiple sources of revenue.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Parent-Focused Marketing & Scalable Brand Development",
          intro: "The marketing strategy revolves around the everyday purchasing needs of parents, using paid advertising to introduce products through relatable content and visually engaging campaigns. The owner's role is primarily to assess advertising returns, guide creative direction and identify which products and offers warrant further investment. Existing support systems and external partners absorb much of the routine workload, keeping the management structure  relatively compact despite the business's established sales volume.",
          bullets: [
            "Paid advertising forms the principal source of customer acquisition",
            "New creative concepts are tested around different parenting needs",
            "Customer enquiries, refunds and tracking requests follow established processes",
            "Owner responsibilities centre on profitability, marketing and product performance",
            "Over 61,000 customer contacts provide opportunities for retention and cross-selling"
          ],
          quote:
            "Beyond increasing advertising expenditure, a new owner can develop a deeper relationship with the existing parenting audience through relevant product launches, targeted promotions and stronger customer retention.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Established Manufacturing & Inventory-Backed Distribution",
          intro: "Production and distribution are managed through established manufacturing partners and a third-party logistics facility in China. Products are manufactured in batches according to anticipated demand, with stock positioned at the fulfilment facility for direct customer dispatch. Quality-control procedures and branded packaging are incorporated into the existing workflow, while flexible supplier payment arrangements help manage the capital required for inventory replenishment.",
          bullets: [
            "Finished inventory is stored with an established fulfilment partner",
            "Production quantities are determined by demand across individual SKUs",
            "A combination of prepaid stock and supplier payment terms supports inventory management",
            "Quality checks, packing and customer dispatch are managed externally",
            "Existing manufacturing and logistics relationships can transition to the buyer"
          ],
          quote:
            "The established infrastructure provides the capacity to introduce complementary baby-care products and accommodate higher order volumes without requiring the owner to build an internal manufacturing or distribution operation.",
        },
      },
      keyFinancialMetrics: [
        { month: "Jan 2026", revenue: "$159,834", expenses: "$126,541", netProfit: "$33,293" },
        { month: "Feb 2026", revenue: "$146,048", expenses: "$122,756", netProfit: "$23,292" },
        { month: "Mar 2026", revenue: "$220,631", expenses: "$187,091", netProfit: "$33,540" },
        { month: "Apr 2026", revenue: "$241,692", expenses: "$213,749", netProfit: "$27,943" },
        { month: "May 2026", revenue: "$301,249", expenses: "$260,335", netProfit: "$40,914" },
        { month: "Jun 2026", revenue: "$339,101", expenses: "$296,339", netProfit: "$42,762" },
        { month: "Jul 2026", revenue: "$397,461", expenses: "$330,303", netProfit: "$67,158" },
        { month: "Aug 2026", revenue: "$377,861", expenses: "$319,569", netProfit: "$58,292" },
        { month: "Sep 2026", revenue: "$342,333", expenses: "$298,238", netProfit: "$44,095" },
        { month: "Oct 2026", revenue: "$349,828", expenses: "$319,893", netProfit: "$29,935" },
        { month: "Nov 2026", revenue: "$380,146", expenses: "$347,234", netProfit: "$32,912" }
      ],         
      downloadfile: "/assets/deals/117PL-Nov-Pi.xlsx",
      heroTitle: "A Seven-Figure Baby Care Brand Serving the Modern Parenting & Infant Wellness Market",
      heroSubtitle: "Combining Premium Product Positioning, Established Customer Demand & a Scalable Direct-to-Consumer Operating Model.",
    },
    {
      id: "116",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Data-Driven European Fashion Business with Automated Product Discovery & Proven Acquisition",
      coverImage: "/assets/deals/card116.jpg",
      description: "A Fast Scaling European Store Running In 5+ Countries | Total Revenue $476K | Net Profit Exceeds $66K | Ready To Scale In The US Market",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$523,999", icon: "revenue"},
        { label: "TTM Profit", value: "$58,032", icon: "profit" },
        { label: "Monthly Profit", value: "$4,836", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: "$44,999", icon: "asking" },
        { label: "Profit Multiple", value: ".8x", icon: "multiple" }
      ],
      askingPrice: 44999,
      speakHref: "#book-a-call",
      viewHref: "/deals/116",
      businessOverview: {
        content:
          "What distinguishes this fashion business from a conventional online clothing retailer is the technology behind its product discovery and the precision with which advertising profitability is managed. Across the previous twelve months, the business generated approximately $524K in revenue and $58K in profit, accumulating a customer base of more than 15,300 buyers across Europe and the United States. Germany, France and Austria currently account for the majority of its customer base, with Pinterest driving the principal share of customer acquisition. An automated product research system, outsourced customer service and integrated fulfilment infrastructure keep the operation relatively lean. With only 7% of customers currently based in the US, the business presents an interesting acquisition opportunity for an investor looking to build upon European market demand while pursuing expansion into North America.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Fashion moves quickly, and the founders recognised that identifying the right products at the right time could be more commercially valuable than maintaining an extensive, predetermined inventory. Their approach was to combine accessible, contemporary clothing with technology capable of identifying emerging trends and introducing relevant products into the catalogue. Pinterest was chosen as the primary advertising platform because of its natural relationship with fashion inspiration, visual discovery and purchasing decisions. Equal importance was placed on the financial performance of individual products, ensuring advertising decisions were guided by contribution margins rather than revenue alone. The ambition was to create a fashion business where product selection, customer acquisition and profitability could work together within a repeatable operating model, without the inventory commitments traditionally associated with clothing retailers.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business generates sales through a Pinterest-led acquisition strategy, supported by detailed tracking of product-level profitability and break-even advertising targets. Its automated research technology continuously monitors competing fashion stores, identifies promising products and introduces relevant styles into the existing catalogue. This allows marketing investment to be concentrated on products demonstrating commercial potential without requiring extensive manual research. Beyond the current model, there is considerable room to introduce successful products across Meta, TikTok and Google Shopping. The existing database of over 15,300 customers also presents an opportunity to strengthen repeat purchasing through seasonal collections, personalised recommendations and more developed email marketing. Further improvements in supplier pricing, conversion rates and average order value could increase profitability alongside revenue growth.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owners are currently developing a separate branded eCommerce venture and have decided to release capital from this business to support its launch and expansion. Their preference is to concentrate financial resources on the new project rather than divide investment between two separate opportunities. For an incoming owner, the timing is particularly interesting because the business has achieved meaningful commercial results while remaining heavily concentrated around Pinterest and European customers. The next phase could look considerably different, with greater investment in the US market, broader advertising distribution and more attention to customer retention. With product research technology, established supplier relationships and outsourced operational functions already supporting the business, a buyer can focus on increasing its commercial reach and improving profitability rather than developing the underlying infrastructure.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Automated Product Discovery & Profitability-Driven Advertising",
          intro: "Technology plays a central role in how the business identifies and capitalises on emerging fashion trends. A proprietary research system monitors competing retailers, identifies promising products and automatically introduces relevant styles into the catalogue, considerably reducing the manual workload associated with product discovery. Pinterest advertising converts this product pipeline into sales, with individual contribution margins and break-even ROAS guiding decisions around testing, budget allocation and scaling.",
          bullets: [
           "Pinterest provides the primary source of customer acquisition",
            "Proprietary technology automates product research and catalogue additions",
            "Individual product profitability is monitored against advertising expenditure",
            "An outsourced customer service team manages enquiries, returns and refunds",
            "Owner responsibilities centre on campaign management and financial oversight"
          ],
          quote:
            "The most compelling operational opportunity lies in generating greater value from the audience already acquired, alongside continued advertising growth and the introduction of complementary skincare products.The combination of automated product discovery and detailed financial tracking gives an incoming owner a more systematic approach to scaling fashion products, with less reliance on manual research or speculative advertising decisions.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "API-Integrated Fashion Logistics & Inventory-Free Distribution",
          intro: "The physical operation is managed by a specialist fashion fulfilment partner responsible for sourcing, quality control, packaging and international delivery. An existing API integration automatically transfers Shopify orders into the fulfilment system, with tracking information subsequently synchronised back into the storefront. Detailed order-level supplier billing also provides visibility into individual product costs, allowing purchasing and advertising decisions to be made against actual margins.",
          bullets: [
            "No physical inventory is currently owned or prepaid",
            "Shopify orders and shipment tracking are automatically synchronised",
            "Product sourcing, quality control and dispatch are managed externally",
            "Detailed supplier billing supports accurate product-level profitability tracking",
            "New fashion products can be introduced without upfront stock commitments"
          ],
          quote:
            "This infrastructure allows the catalogue to evolve alongside changing fashion trends while preserving working capital for profitable advertising, international expansion and further commercial development.",
        },
      },
      keyFinancialMetrics: [
        { month: "Dec 2025", revenue: "$47,410", expenses: "$55,786", netProfit: "-$8,376" },
        { month: "Jan 2026", revenue: "$31,988", expenses: "$31,485", netProfit: "$503" },
        { month: "Feb 2026", revenue: "$23,788", expenses: "$21,302", netProfit: "$2,486" },
        { month: "Mar 2026", revenue: "$29,939", expenses: "$25,271", netProfit: "$4,668" },
        { month: "Apr 2026", revenue: "$17,885", expenses: "$19,746", netProfit: "-$1,861" },
        { month: "May 2026", revenue: "$24,364", expenses: "$20,242", netProfit: "$4,122" },
        { month: "Jun 2026", revenue: "$56,709", expenses: "$48,555", netProfit: "$8,154" },
        { month: "Jul 2026", revenue: "$66,483", expenses: "$59,182", netProfit: "$7,301" },
        { month: "Aug 2026", revenue: "$47,184", expenses: "$39,656", netProfit: "$7,528" },
        { month: "Sep 2026", revenue: "$44,854", expenses: "$39,872", netProfit: "$4,982" },
        { month: "Oct 2026", revenue: "$65,187", expenses: "$51,803", netProfit: "$13,384" },
        { month: "Nov 2026", revenue: "$68,208", expenses: "$53,067", netProfit: "$15,141" }
      ],         
      downloadfile: "/assets/deals/116PL-Nov-MK.xlsx",
      heroTitle: "A Data-Driven European Fashion Business with Automated Product Discovery & Proven Acquisition",
      heroSubtitle: "Built Around Contemporary Menswear and Womenswear, Data-Driven Advertising & a Capital-Efficient Operating Model.",
    },
  {
      id: "115",
      platform: "Shopify",
      niche: "Health & Beauty",
      title: "An Established Skincare Brand Serving Mexico’s Growing Beauty & Personal Care Market",
      coverImage: "/assets/deals/card115.jpg",
      description: "A 9 Month Old Beauty Store Scaling With Consistent Growth | Total Revenue Exceeds $625K | Net Profit Exceeds $94K | Healthy Margins & Strong Cashflow",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$625,471", icon: "revenue"},
        { label: "TTM Profit", value: "$94,154", icon: "profit" },
        { label: "Monthly Profit", value: "$10,461", icon: "monthly"},
        { label: "Site Age", value: "9 Months", icon: "age"},
        { label: "Asking Price", value: "$89,999", icon: "asking" },
        { label: "Profit Multiple", value: "1x", icon: "multiple" }
      ],
      askingPrice: 89999,
      speakHref: "#book-a-call",
      viewHref: "/deals/115",
      businessOverview: {
        content:
          "A strong understanding of Mexico's beauty consumers sits at the heart of this skincare business, which has generated approximately $625K in revenue and $94K in profit across the latest nine-month reporting period. The brand has established itself through targeted skincare products, direct-response advertising and accessible pricing, accumulating a database of more than 54,600 customer contacts. Particularly attractive from an investment perspective is the size of this audience relative to how little retention marketing has been developed. With customer support delegated, fulfilment outsourced and no capital currently tied up in inventory, the business combines an established revenue stream with considerable opportunities to increase customer lifetime value, broaden its skincare offering and reach additional Spanish-speaking markets.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Having spent several years selling beauty products in Mexico, the founders understood that successful skincare marketing requires more than simply introducing popular products to the market. Local purchasing behaviour, customer concerns, pricing expectations and the way products are presented all influence buying decisions. Through this experience, they identified a specific skincare concern around which they could develop a more focused consumer offering. The intention was to establish a recognisable beauty brand with a clear reason for customers to purchase, rather than compete as another general skincare retailer. The resulting customer base now provides an opportunity to develop a wider range of complementary products and gradually become a more comprehensive skincare destination for Mexican consumers.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Meta advertising currently drives the majority of sales, with Facebook and Instagram campaigns introducing targeted skincare offers to Mexican consumers. The next commercial opportunity, however, extends well beyond paid acquisition. A database of over 54,600 contacts provides a sizeable audience for replenishment campaigns, personalised product recommendations, new launches and promotional offers, particularly given the repeat-use nature of skincare products. Email marketing remains relatively underdeveloped, creating scope to generate additional revenue without proportionately increasing advertising expenditure. Further distribution through Amazon Mexico, Mercado Libre and TikTok Shop could introduce the products to consumers with different shopping preferences, while complementary skincare collections and bundles offer another route to increasing average order value and overall profitability.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owners have reached a point where their personal priorities and commitments to other ventures are limiting the attention they can dedicate to this business. Rather than continuing to divide their resources, they have chosen to transition ownership to someone who can make its development a greater priority. What makes the timing interesting for a buyer is the difference between what the business has already achieved and how much of its commercial potential remains unexplored. The existing customer database, advertising history, supplier arrangements and operational processes provide the resources for a more ambitious growth strategy. Dedicated ownership could bring greater emphasis to customer retention, marketplace distribution, influencer partnerships and catalogue development, with longer-term potential to replicate the Mexican model across other Latin American markets.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Targeted Skincare Marketing & Customer Base Development",
          intro: "The commercial focus is on understanding what motivates Mexican beauty consumers and translating those insights into effective advertising. Facebook and Instagram campaigns drive the majority of sales, with ongoing creative testing used to uncover new customer angles, improve conversion rates and identify opportunities for increased advertising investment. Behind the marketing activity, customer support and order fulfilment are already delegated, keeping the owner's responsibilities focused on commercial performance.",
          bullets: [
           "Facebook and Instagram form the established acquisition channels",
            "Skincare-focused creatives and promotional offers are tested regularly",
            "A virtual assistant manages customer enquiries, refunds and order updates",
            "Shopify centralises sales, order management and performance monitoring",
            "Over 54,600 customer contacts provide substantial retention marketing potential"
          ],
          quote:
            "The most compelling operational opportunity lies in generating greater value from the audience already acquired, alongside continued advertising growth and the introduction of complementary skincare products.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Established Cross-Border Logistics & Capital-Light Product Sourcing",
          intro: "The business connects its Chinese supplier directly with Mexican consumers through an established cross-border fulfilment arrangement. Once an order is received through Shopify, the supplier takes responsibility for product preparation, packaging and international dispatch, with local delivery partners completing the final stage. Products are purchased against actual customer orders, allowing the business to operate without forecasting stock requirements or committing capital to unsold inventory.",
          bullets: [
           "No physical inventory is currently owned or prepaid",
            "Established supplier relationship supports ongoing product sourcing",
            "International shipping and local Mexican delivery are outsourced",
            "Typical delivery takes approximately 11–14 days from order placement",
            "No internal warehouse, packing staff or distribution facility is required"
          ],
          quote:
            "By keeping physical operations external and purchasing products in line with demand, the business preserves capital for advertising, catalogue development and customer retention while maintaining flexibility for future Latin American expansion.",
        },
      },
      keyFinancialMetrics: [
        { month: "Mar 2026", revenue: "$1,259", expenses: "$1,710", netProfit: "-$451" },
        { month: "Apr 2026", revenue: "$32,243", expenses: "$28,662", netProfit: "$3,581" },
        { month: "May 2026", revenue: "$33,239", expenses: "$31,335", netProfit: "$1,904" },
        { month: "Jun 2026", revenue: "$28,908", expenses: "$23,323", netProfit: "$5,585" },
        { month: "Jul 2026", revenue: "$39,967", expenses: "$32,027", netProfit: "$7,940" },
        { month: "Aug 2026", revenue: "$67,145", expenses: "$55,025", netProfit: "$12,120" },
        { month: "Sep 2026", revenue: "$118,538", expenses: "$100,535", netProfit: "$18,003" },
        { month: "Oct 2026", revenue: "$104,009", expenses: "$91,487", netProfit: "$12,522" },
        { month: "Nov 2026", revenue: "$200,163", expenses: "$167,213", netProfit: "$32,950" }
      ],         
      downloadfile: "/assets/deals/115PL-Nov-AN.xlsx",
      heroTitle: "An Established Skincare Brand Serving Mexico’s Growing Beauty & Personal Care Market",
      heroSubtitle: "Built Around Targeted Skincare Solutions with Proven Customer Demand, Established Acquisition & Strong Repeat-Purchase Potential.",
    },
  {
      id: "114",
      recentlySold: true,
      soldDate: "2026-12-16",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Proven Fashion Retail Asset with Established Market Presence & Multiple Growth Opportunities",
      coverImage: "/assets/deals/card114.jpg",
      description: "A Fully Automated Fashion Store Running In The U.S Market | Total Revenue $238k | Net Profit $30k | Steady & Consistent Growth",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$238,959", icon: "revenue"},
        { label: "TTM Profit", value: "$30,025", icon: "profit" },
        { label: "Monthly Profit", value: "$2,502", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: "$29,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
      ],
      askingPrice: 29999,
      speakHref: "#book-a-call",
      viewHref: "/deals/114",
      businessOverview: {
        content:
          "Developed by an eCommerce company with six years of experience in online fashion retail, this business offers a diverse selection of menswear and womenswear through a catalogue that evolves alongside consumer preferences and seasonal demand. Over the previous twelve months, the store generated approximately $229K in revenue and $27K in profit, supported by a customer database of more than 4,900 buyers. Customer acquisition is diversified across Meta, Google and Pinterest, providing multiple established sources of traffic and sales. Combined with branded packaging, outsourced logistics and no capital currently tied up in inventory, the business presents an attractive acquisition opportunity with considerable scope to strengthen customer retention, expand the catalogue and improve operating margins.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Fashion is a market where relevance matters as much as product selection. Drawing on six years of experience within eCommerce, the founding company recognised the advantages of developing a fashion store capable of responding to changing styles without becoming dependent on a particular collection or short-lived trend. The business was structured around identifying commercially attractive products for both men and women, introducing them through an established sourcing network and using customer purchasing behaviour to guide future catalogue decisions. The company's accumulated knowledge of digital advertising, supplier management and product research helped shape the operating model, with the objective of creating a flexible and commercially sustainable online fashion business rather than pursuing a temporary product opportunity.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business reaches customers through three established advertising platforms, each serving a different role in the purchasing journey. Google captures shoppers actively searching for fashion products, while Meta and Pinterest provide visually driven environments for product discovery and collection promotion. This combination creates several opportunities to increase sales without becoming exclusively reliant on one acquisition strategy. An equally interesting opportunity sits within the existing customer database, where reactivating email marketing through seasonal campaigns, new collection announcements and personalised product recommendations could generate additional revenue. As the catalogue expands, complementary items and coordinated collections could also encourage larger purchases, while improved shipping and supplier terms offer a separate route to strengthening profitability.",
        hasMore: true,
      },
      whySelling: {
        content:
          "Having spent six years building and operating eCommerce businesses, the founding company has decided to simplify its wider portfolio and concentrate resources on a smaller selection of ventures. Maintaining several stores simultaneously limits the attention available for individual catalogue development, marketing experimentation and customer engagement. The sale creates an opportunity for a dedicated operator to bring renewed commercial focus to a business supported by established advertising accounts, an existing customer base and a functioning international supply chain. Rather than undertaking the uncertainty of launching a new fashion store, an incoming owner can concentrate on revitalising customer retention, developing stronger collections, expanding existing acquisition channels and improving the financial efficiency of the operation.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Multi-Channel Fashion Acquisition & Catalogue Development",
          intro: "The commercial strategy combines three established advertising channels, allowing the business to reach customers through both active product searches and visual fashion discovery. Google, Meta and Pinterest each contribute to acquisition, while ongoing product research ensures the catalogue remains relevant to changing styles and seasonal purchasing behaviour. Daily management is primarily concerned with identifying new product opportunities, reviewing advertising returns and maintaining the customer experience.",
          bullets: [
           "Customer acquisition is established across Meta, Google and Pinterest",
            "New fashion products are researched and introduced according to demand",
            "Advertising investment is directed towards stronger-performing products",
            "One person oversees supplier coordination and general administration",
            "Email reactivation presents an opportunity to generate further customer revenue"
          ],
          quote:
            "The combination of diversified acquisition and flexible merchandising gives a buyer several ways to increase sales, without becoming dependent on a single advertising platform or fashion collection.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Branded Fashion Fulfillment Without Inventory Commitments",
          intro: "The business works with a private third-party logistics partner in Shenzhen, China, combining the flexibility of supplier-direct fulfilment with a more considered branded customer experience. Products undergo quality checks before dispatch and are repackaged where necessary using customised bags and branded labels. This arrangement enables the business to maintain consistent product presentation without purchasing stock in advance or operating its own distribution facility.",
          bullets: [
           "No physical inventory is currently owned or prepaid",
            "Established private 3PL relationship with negotiated shipping rates",
            "Order preparation typically takes approximately 1–2 days",
            "International delivery generally takes approximately 8–12 days",
            "Quality control, branded packaging and dispatch are managed externally"
          ],
          quote:
            "The supply chain balances capital efficiency with a professional retail experience, while increasing order volumes could provide further opportunities to negotiate product and shipping costs and strengthen overall profitability.",
        },
      },
      keyFinancialMetrics: [
        { month: "Dec 2025", revenue: "$46,115", expenses: "$40,486", netProfit: "$5,629" },  
        { month: "Jan 2026", revenue: "$21,126", expenses: "$17,723", netProfit: "$3,403" },
        { month: "Feb 2026", revenue: "$13,873", expenses: "$12,570", netProfit: "$1,303" },
        { month: "Mar 2026", revenue: "$22,640", expenses: "$23,215", netProfit: "-$575" },
        { month: "Apr 2026", revenue: "$17,211", expenses: "$17,153", netProfit: "$58" },
        { month: "May 2026", revenue: "$16,458", expenses: "$15,182", netProfit: "$1,276" },
        { month: "Jun 2026", revenue: "$15,179", expenses: "$12,158", netProfit: "$3,021" },
        { month: "Jul 2026", revenue: "$13,055", expenses: "$13,054", netProfit: "$1" },
        { month: "Aug 2026", revenue: "$9,306", expenses: "$8,889", netProfit: "$417" },
        { month: "Sep 2026", revenue: "$13,627", expenses: "$10,830", netProfit: "$2,797" },
        { month: "Oct 2026", revenue: "$23,356", expenses: "$18,166", netProfit: "$5,190" },
        { month: "Nov 2026", revenue: "$27,013", expenses: "$19,508", netProfit: "$7,505" }
      ],         
      downloadfile: "/assets/deals/114PL-Nov-RR.xlsx",
      heroTitle: "A Proven Fashion Retail Asset with Established Market Presence & Multiple Growth Opportunities",
      heroSubtitle: "An Operationally Lean Fashion Business Combining Branded Customer Experiences, Outsourced Logistics & Flexible Product Sourcing.",
    },
  {
      id: "113",
      recentlySold: true,
      soldDate: "2026-12-11",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Fast-Growing Accessory Brand Built Around a Differentiated, Multi-Season Product",
      coverImage: "/assets/deals/card113.jpg",
      description: "A 6 Month Old Umbrella Store Scaling Aggressively. Total Revenue Exceeds $163k+ | Net Profit $35k+ | Month On Month Growth",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$163,879", icon: "revenue"},
        { label: "TTM Profit", value: "$35,240", icon: "profit" },
        { label: "Monthly Profit", value: "$5,873", icon: "monthly"},
        { label: "Site Age", value: "6 Months", icon: "age"},
        { label: "Asking Price", value: "$26,500", icon: "asking" },
        { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
      ],
      askingPrice: 26500,
      speakHref: "#book-a-call",
      viewHref: "/deals/113",
      businessOverview: {
        content:
          "Built around a differentiated everyday product with relevance across both rain and sun protection, this business has already demonstrated encouraging commercial traction within a short operating period. Across the latest four-month reporting window, the store generated approximately $108K in revenue and $21K in profit at a 21% margin, while operating without prepaid inventory or internal warehousing. Australia has provided the initial proof of concept, with the United States now presenting a considerably larger second market. For an acquirer, the opportunity is to take an already validated product and apply greater capital, creative output and channel diversification to an international growth strategy.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The opportunity was identified within a category where many products remain largely commoditised despite being used frequently and purchased across a broad demographic. Instead of competing with another conventional umbrella, the founders focused on improving the ownership experience through practical features including reinforced construction, automatic opening and closing, a carabiner-style handle, UPF50+ protection and reflective edging. Australia offered a particularly relevant launch market because the product could be positioned against two recurring conditions: unpredictable rainfall and high UV exposure. The objective was to prove the proposition domestically before taking the same product and acquisition framework into substantially larger international markets.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Revenue is generated through direct-to-consumer sales, with Meta advertising forming the primary acquisition engine to date. The model benefits from an asset-light structure: products are purchased from the supplier only after customer orders are received, allowing revenue to scale without requiring substantial capital to be committed to inventory beforehand. Existing advertising data and proven creative concepts provide a foundation for further spend, while the recent US launch introduces a significantly larger addressable market. Google Search and Shopping, email marketing, bundles, accessories and expansion into markets such as the UK, Canada and New Zealand provide additional routes to increase both acquisition volume and customer value.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The sale reflects portfolio allocation rather than a need to reposition or rebuild the business. The owner operates multiple eCommerce projects and has chosen to concentrate time and capital elsewhere, creating an opportunity for a buyer to acquire the business while its international expansion remains at an early stage. Product validation, supplier relationships, fulfilment processes, advertising history and creative learnings are already established. An incoming owner can therefore direct attention toward scaling rather than initial validation, with the clearest upside coming from deeper penetration of Australia, accelerating the recently entered US market, diversifying acquisition channels and extending the existing product proposition.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Creative-Led Acquisition & International Market Scaling",
          intro: "The business is operated around scaling a validated hero product rather than continually searching for entirely new offers. Owner attention is concentrated on advertising performance, creative development and deciding where additional capital should be deployed across the existing Australian market and newer international opportunities. With fulfilment already delegated to the supplier, management can remain focused on the areas most directly connected to revenue growth.",
          bullets: [
            "Meta Ads currently forms the core customer acquisition channel",
            "Existing advertising data provides a foundation for continued optimisation",
            "New hooks, formats and promotional angles can be tested against proven demand",
            "Successful campaigns can be scaled through increased advertising investment",
            "The US provides a recently validated market with significant room for further penetration"
          ],
          quote:
            "The operating model allows an incoming owner to direct the majority of their attention toward creative output, acquisition efficiency and geographic expansion rather than routine order administration.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "On-Demand Inventory & Supplier-Direct Global Fulfillment",
          intro: "The business operates through an established dropshipping structure, with products purchased only once customer demand has already been generated. Orders placed through Shopify are passed into the existing supplier network, where preparation, packaging and direct-to-customer dispatch are handled without requiring the owner to maintain physical inventory. The same infrastructure can support additional international markets, creating an operational base that can expand geographically without requiring separate warehousing in each territory.",
          bullets: [
            "No inventory is currently held or prepaid by the business",
            "Products are purchased in response to confirmed customer orders",
            "Packing, dispatch and logistics are handled externally",
            "Typical delivery is approximately 7–15 business days depending on destination",
            "The supplier can also fulfil accessories and future complementary products"
          ],
          quote:
            "This demand-led structure keeps working-capital requirements comparatively low while giving a buyer the flexibility to scale order volume, enter additional markets and broaden the product offering without first building a more capital-intensive logistics operation.",
        },
      },
      keyFinancialMetrics: [
        { month: "Jun 2026", revenue: "$12,635", expenses: "$10,776", netProfit: "$1,859" },
        { month: "Jul 2026", revenue: "$15,684", expenses: "$12,065", netProfit: "$3,619" },
        { month: "Aug 2026", revenue: "$17,168", expenses: "$12,566", netProfit: "$4,602" },
        { month: "Sep 2026", revenue: "$23,930", expenses: "$19,398", netProfit: "$4,532" },
        { month: "Oct 2026", revenue: "$39,012", expenses: "$32,117", netProfit: "$6,895" },
        { month: "Nov 2026", revenue: "$55,450", expenses: "$41,717", netProfit: "$13,733" }
      ],      
      downloadfile: "/assets/deals/113PL-Nov-IC.xlsx",
      heroTitle: "A Fast-Growing Accessory Brand Built Around a Differentiated, Multi-Season Product",
      heroSubtitle: "An asset-light model supported by validated customer demand, outsourced fulfilment and no requirement to hold prepaid inventory.",
    },
    {
      id: "111",
      platform: "Shopify",
      niche: "Design & Style ",
      title: "A Seven-Figure Fashion Brand with Proven Profitability & Significant Expansion Potential",
      coverImage: "/assets/deals/card111.jpg",
      description: "A 9 Month Old Automated Fashion Store Running In The US | Revenue $1.7m | Net Profit $233k | Team In Place With Low Maintenance Operations",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$1,758,236", icon: "revenue"},
        { label: "TTM Profit", value: "$233,718", icon: "profit" },
        { label: "Monthly Profit", value: "$25,968", icon: "monthly"},
        { label: "Site Age", value: "9 Months", icon: "age"},
        { label: "Asking Price", value: "$129,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.6x", icon: "multiple" }
      ],
      askingPrice: 129999,
      speakHref: "#book-a-call",
      viewHref: "/deals/111",
      businessOverview: {
        content:
          "With more than $1.75M in revenue and $233K in profit generated over the latest nine-month period, this online fashion business has established considerable commercial traction through a Google-led customer acquisition strategy. The store operates within the broad apparel market, offering a changing selection of fashion products that allows it to respond to emerging styles and consumer purchasing trends. Its customer database now exceeds 17,000 buyers, providing an existing audience for future product launches, promotions and retention campaigns. Unlike traditional fashion retailers, the operation does not require substantial investment in inventory or warehousing, with orders processed through an established third-party logistics partner. For an investor, the attraction lies in acquiring a seven-figure retail operation with existing search-driven demand, while Meta advertising, improved customer retention and further margin optimisation present additional opportunities to increase profitability.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The founders approached the fashion market with several years of practical eCommerce experience and a clear understanding of how to generate sales through performance-driven online retail. Rather than committing to a narrow clothing collection or building a business around a single seasonal trend, they recognised the commercial advantages of offering a wider range of products that could evolve alongside customer preferences. This approach allowed new styles to be introduced, tested and promoted according to their sales potential, creating a business less dependent on the performance of any individual product. Google advertising was selected as the primary growth channel because it provided access to consumers already searching for fashion products and demonstrating purchasing intent. The objective was to combine this acquisition strategy with dependable sourcing and outsourced logistics, establishing a profitable retail business capable of supporting a broader catalogue and higher order volumes without a corresponding increase in operational complexity.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business generates revenue through direct online clothing sales, with Google Ads responsible for attracting customers actively searching for relevant products. This provides a commercially attractive starting point, as the store can reach shoppers who are already considering a purchase rather than relying entirely on generating demand through social advertising. New fashion products can be introduced as consumer trends evolve, while existing successful products provide opportunities for continued sales and advertising investment. The next stage of growth could involve building a complementary Meta acquisition strategy, allowing the business to reach customers earlier in their purchasing journey and reduce its reliance on Google. With over 17,000 customers already acquired, there is also scope to generate additional revenue through email campaigns, repeat-purchase promotions, cross-selling and improved product recommendations. Alongside these opportunities, negotiating more competitive supplier, shipping and payment-processing costs could improve the proportion of revenue converted into profit.",
        hasMore: true,
      },
      whySelling: {
        content:
          "Building, developing and subsequently selling eCommerce businesses forms part of the founders' established investment strategy. Having successfully created the store's marketing infrastructure, supplier relationships and operating processes, they are now looking to realise the value of the business and redeploy capital into other projects. The sale is therefore consistent with their wider approach to business ownership rather than being driven by a need to change the existing operation. A buyer would inherit an established Google advertising framework, an integrated fulfilment arrangement and a sizeable customer database, with much of the initial development already completed. The opportunity moving forward is to introduce additional sources of customer acquisition, improve purchasing economics and develop a stronger retention strategy. With the underlying infrastructure already functioning, a new owner can concentrate on increasing revenue, strengthening margins and developing the business into a more diversified online fashion retailer.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Search-Driven Fashion Retail & Performance-Based Growth",
          intro: "Google advertising sits at the centre of the business's day-to-day commercial activity, attracting customers who are already searching for clothing and fashion products online. Rather than depending on constant social media content production, the store benefits from an established search advertising framework that can be monitored, refined and expanded as new products are introduced. The owner's responsibilities are largely commercial, involving advertising oversight, product selection and profitability management. Physical order processing is handled externally, allowing attention to remain on the activities that have the greatest influence on sales and margins.",
          bullets: [
            "Google Ads provides the primary source of purchase-intent customer traffic",
            "Advertising budgets and campaign profitability are reviewed regularly",
            "New fashion products can be introduced as trends and seasonal demand change",
            "Shopify management, product updates and supplier coordination form part of routine operations",
            "Email campaigns are currently sent several times per week to engage existing customers",
            "Additional marketing responsibilities can be delegated to external contractors or media buyers"

          ],
          quote:
            "The business offers an incoming owner an established customer acquisition framework with opportunities to introduce paid social advertising, improve repeat purchasing and increase profitability without substantially expanding the day-to-day operational workload.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Integrated 3PL Infrastructure & Flexible Fashion Sourcing",
          intro: "An established private fulfilment partner in Shenzhen, China, manages the physical movement of products from sourcing through to final customer delivery. The arrangement is supported by an API integration that automatically transfers orders from the storefront to the fulfilment operation, reducing manual processing and allowing the business to handle customer orders without maintaining its own warehouse. The partner also provides services beyond standard shipping, including quality control, garment resizing where required, branded repackaging and relabelling. This gives a new owner access to an existing logistics operation capable of supporting a changing fashion catalogue and potentially improving purchasing economics as sales volumes increase.",
          bullets: [
            "Shopify orders are automatically transferred through an existing API integration",
            "The private 3PL handles product preparation, quality control and dispatch",
            "Typical customer delivery takes approximately 8–12 days",
            "Warehouse processing generally requires 1–5 days depending on order volume",
            "No physical inventory is currently owned or prepaid by the business",
            "Proven best-selling products can be purchased in bulk and stored with the existing partner"
          ],
          quote:
            "For an investor, the supplier arrangement provides two important advantages: limited upfront inventory exposure under the current model and the option to improve unit economics through bulk purchasing as individual products demonstrate consistent demand. Both approaches can be supported without establishing a separate warehousing operation.",
        },
      },
      keyFinancialMetrics: [
        { month: "Mar 2026", revenue: "$1,416", expenses: "$1,517", netProfit: "-$101" },
        { month: "Apr 2026", revenue: "$29,408", expenses: "$21,645", netProfit: "$7,763" },
        { month: "May 2026", revenue: "$72,488", expenses: "$66,719", netProfit: "$5,769" },
        { month: "Jun 2026", revenue: "$122,016", expenses: "$109,825", netProfit: "$12,191" },
        { month: "Jul 2026", revenue: "$152,661", expenses: "$136,236", netProfit: "$16,425" },
        { month: "Aug 2026", revenue: "$142,583", expenses: "$127,265", netProfit: "$15,318" },
        { month: "Sep 2026", revenue: "$238,023", expenses: "$203,669", netProfit: "$34,354" },
        { month: "Oct 2026", revenue: "$465,117", expenses: "$388,151", netProfit: "$76,966" },
        { month: "Nov 2026", revenue: "$534,524", expenses: "$469,491", netProfit: "$65,033" }
      ],      
      downloadfile: "/assets/deals/111PL-Nov-LC.xlsx",
      heroTitle: "A Seven-Figure Fashion Brand with Proven Profitability & Significant Expansion Potential",
      heroSubtitle: "An Established Fashion Operation Combining High-Intent Google Traffic, Automated Fulfillment & a Scalable Product Portfolio.",
    },
  {
      id: "110",
      platform: "Shopify",
      niche: "Design & Style ",
      title: "A Korean Skincare Brand Serving the Growing Spanish-Speaking Beauty Market",
      coverImage: "/assets/deals/card110.jpg",
      description: "A 1+ Year Old Cosmetics Store Running In A Low Contested Market | Scaling Revenue Of $153k | Net Profit $26k+ | Subscription Revenue To Be Implemented",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$153,496", icon: "revenue"},
        { label: "TTM Profit", value: "$26,496", icon: "profit" },
        { label: "Monthly Profit", value: "$2,208", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: "$34,999", icon: "asking" },
        { label: "Profit Multiple", value: "1.3x", icon: "multiple" }
      ],
      askingPrice: 34999,
      speakHref: "#book-a-call",
      viewHref: "/deals/110",
      businessOverview: {
        content:
          "Korean skincare has developed into a major global beauty category, yet much of the market remains geared toward English-speaking consumers. The store addresses this gap by bringing popular Korean beauty products to Spanish-speaking shoppers, initially focusing on Mexico. Over the past twelve months, the business has generated approximately $153K in revenue and $26K in profit, while establishing a customer database exceeding 9,400 buyers. What makes the opportunity particularly interesting is the purchasing behaviour associated with skincare: customers often use several products together, replenish their favourites and gradually build more comprehensive routines. With existing subscription infrastructure, outsourced fulfilment and an established advertising strategy, the business provides an attractive entry point into a growing beauty category with considerable potential for customer retention and international expansion.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The founders recognised that the growing popularity of Korean beauty was not being matched by an equally accessible shopping experience for Spanish-speaking consumers. Although interest in Korean skincare ingredients, routines and formulations was increasing, finding suitable products accompanied by clear Spanish-language information remained a challenge for many shoppers. This brand was created to make the category easier to navigate, combining a curated product selection with an approachable shopping experience tailored to this audience. Mexico was chosen as the initial market, allowing the business to establish demand within a defined demographic before considering wider expansion. Beyond the initial product offering, the founders also recognised the commercial appeal of skincare as a category where customers naturally return for replenishment, explore complementary products and develop longer-term purchasing relationships with brands they trust.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "At the centre of the business is a direct-to-consumer skincare model supported by Meta advertising and the recurring purchasing habits associated with beauty products. Customers are acquired through targeted campaigns and introduced to Korean skincare products that can be purchased individually or incorporated into broader routines. Unlike categories dominated by occasional purchases, skincare creates opportunities to generate additional revenue from customers who have already been acquired. The existing subscription infrastructure provides a foundation for recurring orders, while product bundles, complementary treatments and replenishment campaigns offer further opportunities to increase average order value and lifetime customer value. There is also considerable scope to broaden distribution through Google Shopping, TikTok and additional Spanish-speaking markets. For an investor, the opportunity lies in developing both sides of the revenue equation: attracting more customers while generating greater long-term value from the existing database of over 9,400 buyers.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The store is being offered for sale as the owners look to simplify their wider eCommerce portfolio and dedicate more resources to other ventures. Having already established the brand, acquired customers and developed the supplier and fulfilment relationships, they believe the business has reached a point where more focused ownership could accelerate its development. The current operation includes established advertising campaigns, customer-support processes and subscription capabilities, reducing the amount of initial setup required from an acquirer. A new owner would be positioned to pursue opportunities that have not yet been fully developed, particularly expanding the Korean skincare catalogue, strengthening customer retention and introducing the brand to additional Spanish-speaking markets. The sale therefore presents an opportunity to acquire an existing beauty business with a defined customer demographic and several potential avenues for further commercial growth.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Targeted Beauty Marketing & Recurring Customer Revenue",
          intro: "The business is managed around a clearly defined audience of Spanish-speaking consumers interested in Korean skincare. Meta advertising currently drives the majority of new customer acquisition, with campaigns designed to introduce shoppers to individual products, skincare benefits and routines that encourage multi-product purchases.An established support structure handles much of the recurring workload, leaving the owner free to concentrate on improving acquisition efficiency, developing new offers and increasing the value generated from existing customers.",
          bullets: [
            "Meta advertising provides the primary source of customer acquisition",
            "New creatives, product demonstrations and educational angles can be tested regularly",
            "A virtual assistant manages customer enquiries, refunds and subscription support",
            "Existing subscription systems create opportunities for recurring purchases",
            "Product bundles, replenishment campaigns and email marketing offer further retention potential"
          ],
          quote:
            "For an incoming owner, the opportunity is to build on an established acquisition model while developing a more sophisticated customer retention strategy, turning individual skincare purchases into longer-term customer relationships.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Established Beauty Product Sourcing & Inventory-Free Fulfillment",
          intro: "The business sources its Korean skincare products through an established private supplier in China, with the entire physical order process handled externally. Products are purchased in response to customer demand rather than requiring large upfront inventory commitments, allowing the store to operate without its own warehouse or dedicated logistics staff. Orders received through Shopify are passed to the supplier for preparation, packaging and direct shipment to customers. The existing arrangement has already supported customer orders in Mexico and provides a practical foundation for introducing additional products as the catalogue develops.",
          bullets: [
            "No physical inventory is currently owned or prepaid",
            "An established private supplier manages product sourcing and fulfillment",
            "Orders are prepared, packaged and shipped directly to customers",
            "Shipment tracking is provided for delivery monitoring and customer support",
            "The existing supplier and payment arrangements can transition to the buyer",
            "Additional skincare products can be introduced without establishing separate warehousing operations"

          ],
          quote:
            "The inventory-free structure limits upfront stock commitments and allows a new owner to allocate more capital toward advertising, customer retention and catalogue expansion while maintaining an outsourced fulfillment operation.",
        },
      },
      keyFinancialMetrics: [
        { month: "Nov 2025", revenue: "$10,250", expenses: "$9,224", netProfit: "$1,026" },
        { month: "Dec 2025", revenue: "$11,654", expenses: "$9,218", netProfit: "$2,436" },
        { month: "Jan 2026", revenue: "$12,778", expenses: "$11,813", netProfit: "$965" },
        { month: "Feb 2026", revenue: "$7,926", expenses: "$7,873", netProfit: "$53" },
        { month: "Mar 2026", revenue: "$1,917", expenses: "$2,879", netProfit: "-$962" },
        { month: "Apr 2026", revenue: "$8,772", expenses: "$9,412", netProfit: "-$640" },
        { month: "May 2026", revenue: "$15,189", expenses: "$13,335", netProfit: "$1,854" },
        { month: "Jun 2026", revenue: "$17,660", expenses: "$15,813", netProfit: "$1,847" },
        { month: "Jul 2026", revenue: "$17,126", expenses: "$13,213", netProfit: "$3,913" },
        { month: "Aug 2026", revenue: "$17,512", expenses: "$13,321", netProfit: "$4,191" },
        { month: "Sep 2026", revenue: "$15,701", expenses: "$11,553", netProfit: "$4,148" },
        { month: "Oct 2026", revenue: "$11,663", expenses: "$7,052", netProfit: "$4,611" },
        { month: "Nov 2026", revenue: "$15,598", expenses: "$11,518", netProfit: "$4,080" }
      ],
      downloadfile: "/assets/deals/110PL-Nov-LS.xlsx",
      heroTitle: "A Korean Skincare Brand Serving the Growing Spanish-Speaking Beauty Market",
      heroSubtitle: "Built Around Korean Beauty Routines with Established Demand & Significant Repeat Purchase Potential",
    },
    {
      id: "109",
      platform: "Shopify",
      niche: "Design & Style ",
      title: "An Established Digital Fashion Brand with Significant Growth Potential",
      coverImage: "/assets/deals/card109.jpg",
      description: "A 1+ Year Old Fashion Store Running In Low Contested Market | Over $418k In Revenue | Net Profit Exceeds $90k | Automated Team In Place",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$418,667", icon: "revenue"},
        { label: "TTM Profit", value: "$90,235", icon: "profit" },
        { label: "Monthly Profit", value: "$7,519", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: "$49,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.6x", icon: "multiple" }
      ],
      askingPrice: 49999,
      speakHref: "#book-a-call",
      viewHref: "/deals/109",
      businessOverview: {
        content:
          "Fashion is one of the largest and most resilient eCommerce categories globally, yet brands that combine curated product selection with efficient digital marketing continue to outperform the broader market. This business has established itself by offering accessible, premium-inspired women's fashion through a streamlined direct-to-consumer model that prioritizes both customer experience and operational simplicity. Having generated more than $404K in revenue in twelve-months, the business benefits from a broad product catalogue, healthy margins, and an audience that purchases repeatedly throughout the year as wardrobes evolve seasonally. Supported by automated fulfillment, proven customer acquisition channels, and a scalable operating structure, the business presents an attractive opportunity to expand within a category that continues to experience sustained online growth.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Rather than attempting to compete with traditional fashion retailers, the founders set out to build a digital-first brand designed around how modern consumers actually discover and purchase clothing online. Social media, performance marketing, and mobile shopping have fundamentally changed buying behaviour, creating an opportunity for curated brands that move faster than conventional retail businesses. From launch, the emphasis was placed on building a recognizable identity rather than simply selling apparel. Product selection, merchandising, and branding were all developed to create a shopping experience that encourages repeat purchasing instead of one-off transactions. As the customer base expanded, the business evolved into a scalable fashion operation supported by repeatable marketing systems, reliable supplier relationships, and an operational model capable of supporting continued growth.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business generates revenue through a diversified direct-to-consumer strategy centred on digital customer acquisition and ongoing merchandising optimisation. Rather than relying on individual hero products, growth is driven by a broad catalogue that allows customers to purchase across multiple categories while increasing opportunities for cross-selling and repeat orders. Marketing efforts focus on continuously identifying high-performing creatives, refining audience targeting, and improving conversion rates across paid acquisition channels. Beyond first-time purchases, additional value is created through email marketing, promotional campaigns, seasonal launches, and expanding average order value through complementary collections. This combination of customer acquisition and retention creates a balanced commercial model with multiple opportunities for continued scaling.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owners are pursuing a sale as part of a broader strategic decision to concentrate their attention on other business interests rather than due to any operational or commercial concerns. Considerable work has already gone into establishing the brand's infrastructure, validating customer demand, and creating the systems necessary to support efficient day-to-day operations. While the business continues to perform well, there remains meaningful headroom for a dedicated operator to accelerate growth through increased advertising investment, broader product expansion, and deeper customer retention initiatives. With proven foundations already established and a scalable operating model in place, the business offers an incoming owner the opportunity to build upon existing momentum rather than starting from the ground up.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Creative-Led Growth Engine & Omnichannel Customer Acquisition",
          intro: "The business is operated through a marketing-first model where product merchandising, creative execution, and performance advertising work together to drive consistent customer acquisition. Rather than relying on individual bestsellers, new collections, seasonal campaigns, and ongoing creative refreshes keep the brand engaging while encouraging repeat visits and purchases. Marketing decisions are guided by real-time performance data, allowing resources to be concentrated on the products and campaigns delivering the strongest returns.",
          bullets: [
            "Frequent rollout of new creatives, seasonal campaigns, and product launches",
            "Meta advertising supported by audience segmentation and ongoing creative optimisation",
            "Klaviyo automations driving abandoned cart recovery, customer retention, and repeat purchases",
            "Continuous merchandising adjustments based on sales trends and campaign performance"
          ],
          quote:
            "This combination of merchandising, retention, and performance marketing creates a scalable customer acquisition system that can continue expanding alongside the brand's product catalogue.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Lean Supplier Network & Fully Outsourced Order Fulfillment",
          intro: "The operational model has been designed to remain asset-light while delivering a seamless customer experience. Products are fulfilled directly through established supplier relationships, allowing orders to move automatically from the online storefront into the fulfillment process without requiring warehouse management or inventory ownership. By outsourcing the logistics function, the business maintains operational flexibility while keeping fixed costs low.",
          bullets: [
            "Customer orders are transmitted directly from Shopify to fulfillment partners",
            "Product sourcing, packing, and shipping are managed externally through established suppliers",
            "No inventory storage, warehouse management, or internal fulfillment staff required",
            "Automated order processing enables efficient scaling without increasing operational complexity"
          ],
          quote:
            "With logistics managed through experienced fulfillment partners, the owner is free to focus on brand development, marketing, and growth initiatives rather than day-to-day operations, creating a business that is both highly transferable and well positioned for future expansion.",
        },
      },
      keyFinancialMetrics: [
        { month: "Nov 2025", revenue: "$16,226", expenses: "$9,549", netProfit: "$6,677" },
        { month: "Dec 2025", revenue: "$39,364", expenses: "$30,877", netProfit: "$8,487" },
        { month: "Jan 2026", revenue: "$21,772", expenses: "$15,103", netProfit: "$6,669" },
        { month: "Feb 2026", revenue: "$28,804", expenses: "$21,784", netProfit: "$7,020" },
        { month: "Mar 2026", revenue: "$29,362", expenses: "$24,233", netProfit: "$5,129" },
        { month: "Apr 2026", revenue: "$53,984", expenses: "$47,154", netProfit: "$6,830" },
        { month: "May 2026", revenue: "$45,462", expenses: "$38,432", netProfit: "$7,030" },
        { month: "Jun 2026", revenue: "$29,899", expenses: "$25,775", netProfit: "$4,124" },
        { month: "Jul 2026", revenue: "$29,394", expenses: "$21,200", netProfit: "$8,194" },
        { month: "Aug 2026", revenue: "$36,344", expenses: "$27,087", netProfit: "$9,257" },
        { month: "Sep 2026", revenue: "$37,863", expenses: "$26,413", netProfit: "$11,450" },
        { month: "Oct 2026", revenue: "$35,902", expenses: "$27,049", netProfit: "$8,853" },
        { month: "Nov 2026", revenue: "$30,517", expenses: "$23,325", netProfit: "$7,192" }
      ],
      downloadfile: "/assets/deals/109PL-Nov-SM.xlsx",
      heroTitle: "An Established Digital Fashion Brand with Significant Growth Potential",
      heroSubtitle: "Curated Product Selection, High-Converting Mexican Marketing, and Low-Overhead Operations",
    },
  {
      id: "107",
      platform: "Shopify",
      niche: "Pets",
      title: "A Profitable Senior Pet Wellness Brand Built Around a Highly Targeted Customer Need",
      coverImage: "/assets/deals/card107.jpg",
      description: "A 8+ Month Old Pet Health Brand In The U.S Market | Total Revenue $353k | Total Net Profit $98k | Built In Recurring Revenue Subscriptions",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$353,184", icon: "revenue"},
        { label: "TTM Profit", value: "$98,002", icon: "profit" },
        { label: "Monthly Profit", value: "$12,683", icon: "monthly"},
        { label: "Site Age", value: "8 Months", icon: "age"},
        { label: "Asking Price", value: "$59,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
      ],
      askingPrice: 59999,
      speakHref: "#book-a-call",
      viewHref: "/deals/107",
      businessOverview: {
        content:
          "Rather than operating as a broad pet-supplement retailer, this business has been built around a clearly defined customer segment: owners seeking to support the wellbeing of ageing dogs. Across the latest six-month reporting period, the business generated approximately $297K in revenue and $79K in profit at a 26% margin, while building a customer base exceeding 10,600 buyers. The operation is supported by supplier-managed fulfilment, delegated customer service and an established Meta acquisition framework. For an acquirer, the investment case extends beyond continuing to scale the existing product; the customer base provides a natural platform from which to introduce additional senior-dog wellness products, expand into new acquisition channels and develop a broader category-focused business.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "Rather than operating as a broad pet-supplement retailer, this business has been built around a clearly defined customer segment: owners seeking to support the wellbeing of ageing dogs. Across the latest six-month reporting period, the business generated approximately $297K in revenue and $79K in profit at a 26% margin, while building a customer base exceeding 10,600 buyers. The operation is supported by supplier-managed fulfilment, delegated customer service and an established Meta acquisition framework. For an acquirer, the investment case extends beyond continuing to scale the existing product; the customer base provides a natural platform from which to introduce additional senior-dog wellness products, expand into new acquisition channels and develop a broader category-focused business.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The business monetises its audience through direct-to-consumer supplement sales, with Meta currently responsible for the majority of customer acquisition. Creative testing provides the principal mechanism for growth, with UGC-style advertisements and new problem-focused angles introduced alongside proven campaigns to identify opportunities for additional spend. Multi-bottle offers, including three- and six-bottle packages, help increase transaction value beyond a single-unit purchase. The next stage of the revenue model could be materially broader: Amazon provides an additional distribution channel, Google can capture higher-intent demand, and TikTok and YouTube offer further opportunities for education-led acquisition. Most importantly, the 10,653+ customer base creates an existing audience into which complementary senior-dog products could be introduced, increasing the potential lifetime value of customers already acquired.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The sale is being driven by the founder's allocation of time and resources toward other projects rather than a requirement to restructure the underlying operation. This creates a different proposition for an incoming owner: the core commercial infrastructure is already functioning, including the product, private-label supplier, prepaid inventory, fulfilment workflow, customer-support processes, advertising history and creative production resources. The opportunity is therefore less about building the foundations and more about increasing the value extracted from them. With additional management attention, a buyer could focus on accelerating creative output, diversifying paid acquisition, establishing an Amazon presence and gradually expanding the product portfolio around the existing senior-dog customer demographic.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Direct-Response Acquisition & Focused Senior Pet Wellness",
          intro: "The business is structured around a single validated customer profile rather than continually searching for unrelated products. Owner attention is concentrated on acquiring senior-dog owners, developing new advertising angles and using performance data to determine which creative concepts deserve additional investment. Much of the recurring operational workload has already been delegated, allowing management time to remain focused on activities capable of increasing revenue.",
          bullets: [
            "Meta currently serves as the primary paid acquisition channel",
            "UGC-style video creatives are produced by an existing freelance editor",
            "New concepts are tested alongside established winning advertisements",
            "Customer service is handled by a VA using existing SOPs and templates",
            "Owner involvement centres on performance, creative direction and inventory planning",
          ],
          quote:
            "For an acquirer, the existing structure provides a functioning marketing and support engine that can be scaled through greater creative volume, additional acquisition channels and expansion of the senior-dog product portfolio.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Prepaid Inventory & Integrated Private-Label Fulfillment",
          intro: "Unlike an inventory-free dropshipping model, the business already has a meaningful quantity of finished product manufactured, prepaid and positioned with its existing fulfilment partner. Approximately 2,862 units are currently available, representing roughly $2,032 in landed inventory cost and approximately $128,760 in potential retail value at the current single-bottle selling price. Production, storage and order fulfilment are consolidated through the existing supplier relationship, creating a relatively straightforward physical operation for the incoming owner.",
          bullets: [
            "Approximately 2,862 finished units are currently available",
            "Existing inventory has been fully prepaid with no outstanding supplier balance",
            "Approximate landed cost is $0.71 per unit",
            "Orders synchronise from Shopify into the supplier's fulfilment system",
            "Picking, packing, dispatch and tracking are handled externally",
            "International fulfilment is already supported by the existing infrastructure"
          ],
          quote:
            "The existing stock position gives a buyer immediate inventory coverage while the integrated supplier setup removes the need to establish warehousing or rebuild fulfilment processes after acquisition.",
        },
      },
      keyFinancialMetrics: [
        { month: "Apr 2026", revenue: "$913", expenses: "$5,757", netProfit: "-$4,844" },
        { month: "May 2026", revenue: "$12,674", expenses: "$8,781", netProfit: "$3,893" },
        { month: "Jun 2026", revenue: "$108,842", expenses: "$66,402", netProfit: "$42,440" },
        { month: "Jul 2026", revenue: "$86,365", expenses: "$67,084", netProfit: "$19,281" },
        { month: "Aug 2026", revenue: "$52,775", expenses: "$47,416", netProfit: "$5,359" },
        { month: "Sep 2026", revenue: "$35,436", expenses: "$22,902", netProfit: "$12,534" },
        { month: "Oct 2026", revenue: "$15,250", expenses: "$5,132", netProfit: "$10,118" },
        { month: "Nov 2026", revenue: "$25,553", expenses: "$17,188", netProfit: "$8,365" }
      ],
      downloadfile: "/assets/deals/107PL-Nov-Gr.xlsx",
      heroTitle: "A Profitable Senior Pet Wellness Brand Built Around a Highly Targeted Customer Need",
      heroSubtitle: "An established operation combining strong margins, outsourced fulfilment and a clearly defined audience of dog owners.",
    },
  {
      id: "106",
      recentlySold: true,
      soldDate: "2026-11-08",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Proven Online Fashion Operation Positioned for Its Next Stage of Expansion",
      coverImage: "/assets/deals/card106.jpg",
      description: "A 1 Year Old Fashion & Accessories Brand Now Running Through Google Ads | Lifetime Revenue $314K | Lifetime Net Profit $39K | Ready For Q4 Scale",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$314,616", icon: "revenue"},
        { label: "TTM Profit", value: "$39,057", icon: "profit" },
        { label: "Monthly Profit", value: "$3,254", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: "$9,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.3x", icon: "multiple" }
      ],
      askingPrice: 9999,
      speakHref: "#book-a-call",
      viewHref: "/deals/106",
      businessOverview: {
        content:
          "Rather than relying on a fixed fashion catalogue, this business operates around a flexible product-testing model designed to respond to changing consumer demand. Over the latest 12-month period, the store generated approximately $315K in revenue and $39K in profit, while maintaining an asset-light structure with no inventory held by the owner. Products are sourced and shipped through an established private supplier, allowing capital and management attention to remain focused on identifying promising products and scaling those that demonstrate profitable demand. For an acquirer, the opportunity lies in taking an already functioning fashion operation and increasing the frequency, sophistication and scale of its product-testing engine.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The founders entered the market with previous fashion and eCommerce experience rather than approaching the category as first-time operators. Their strategy was built around the constantly changing nature of online fashion: identify styles attracting consumer attention, introduce them quickly at accessible price points and use real purchasing data to determine which products deserve greater investment. This resulted in a deliberately adaptable catalogue rather than one dependent on a narrow aesthetic or single hero product. Existing supplier relationships and knowledge of product sourcing provided the infrastructure to test this approach without requiring substantial inventory commitments upfront.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Revenue is generated through direct online fashion sales, with new products continually providing fresh opportunities to acquire customers and uncover profitable offers. The model is effectively driven by a cycle of research, launch, measurement and scale: promising products are identified from market and seasonal trends, introduced to the storefront and tested through advertising, with stronger performers receiving additional attention while weaker products can be removed quickly. Because fulfilment occurs directly through the supplier, new products can be introduced without purchasing large quantities of inventory beforehand. Greater creative output, higher testing volume and disciplined scaling of proven products provide the clearest routes to increasing revenue from the existing model.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owner is consolidating a wider portfolio of eCommerce projects and wants to direct more time toward a smaller number of businesses. As a result, this operation is being offered at a stage where its supplier network, storefront and underlying operating process are already functioning, but where additional management attention could materially increase the pace of development. A new owner would therefore inherit the existing infrastructure rather than an operation requiring reconstruction, with the ability to concentrate immediately on product discovery, advertising execution, creative testing and building a stronger portfolio of proven fashion offers.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Trend-Led Product Discovery & Performance-Based Scaling",
          intro: "The business is run around a continual cycle of identifying, testing and scaling fashion products rather than managing a fixed catalogue. Owner attention is primarily directed toward researching emerging styles, introducing promising products and reviewing sales and advertising data to determine which offers warrant further investment. With the physical order process handled externally, management can remain concentrated on commercial performance.",
          bullets: [
            "New and seasonal fashion products are researched regularly",
            "Promising products can be introduced and tested without bulk inventory purchases",
            "Performance data determines which products are retained or removed",
            "Advertising spend can be increased behind proven sellers",
            "Storefront updates and product merchandising form the main recurring tasks",
          ],
          quote:
            "The model gives an incoming owner the flexibility to continually refresh the catalogue while concentrating resources on the products demonstrating the strongest commercial potential.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Inventory-Free Sourcing & Supplier-Direct Fulfillment",
          intro: "The business operates without purchasing or warehousing inventory in advance. Once customers place orders through the storefront, the existing private supplier handles sourcing, preparation, packing and shipment directly to the end customer. This structure allows new products to be tested with limited inventory exposure while removing the operational requirements associated with running a warehouse.",
          bullets: [
            "No inventory is currently owned or prepaid",
            "Orders are fulfilled directly through the private supplier",
            "Sourcing, packing and dispatch are handled externally",
            "Tracking information is provided for customer orders",
            "The established supplier relationship can transition to the buyer"
          ],
          quote:
            "The inventory-free structure keeps working-capital requirements low and allows the product range to evolve quickly as new fashion trends and customer preferences emerge.",
        },
      },
      keyFinancialMetrics: [
        { month: "Oct 2025", revenue: "$14,456", expenses: "$11,711", netProfit: "$2,745" },
        { month: "Nov 2026", revenue: "$52,065", expenses: "$40,154", netProfit: "$11,911" },
        { month: "Dec 2026", revenue: "$64,516", expenses: "$51,538", netProfit: "$12,978" },
        { month: "Jan 2026", revenue: "$46,859", expenses: "$43,876", netProfit: "$2,983" },
        { month: "Feb 2026", revenue: "$30,583", expenses: "$29,026", netProfit: "$1,557" },
        { month: "Mar 2026", revenue: "$18,858", expenses: "$17,702", netProfit: "$1,156" },
        { month: "Apr 2026", revenue: "$18,807", expenses: "$15,635", netProfit: "$3,172" },
        { month: "May 2026", revenue: "$7,324", expenses: "$7,249", netProfit: "$75" },
        { month: "Jun 2026", revenue: "$13,616", expenses: "$11,554", netProfit: "$2,062" },
        { month: "Jul 2026", revenue: "$10,743", expenses: "$12,891", netProfit: "$2,148" },
        { month: "Aug 2026", revenue: "$18,941", expenses: "$17,296", netProfit: "$1,645" },
        { month: "Sep 2026", revenue: "$17,848", expenses: "$16,927", netProfit: "$921" }
      ],
      downloadfile: "/assets/deals/106PL-Sep-UM.xlsx",
      heroTitle: "A Proven Online Fashion Operation Positioned for Its Next Stage of Expansion",
      heroSubtitle: "A retail model supported by outsourced fulfillment, an experienced supplier network and no requirement to hold inventory.",
    },
     {
      id: "105",
      recentlySold: true,
      soldDate: "2026-12-23",
      platform: "Shopify",
      niche: "Design & Style",
      title: "A Trend-Responsive Fashion Business with an Asset-Light Operating Structure",
      coverImage: "/assets/deals/card105.jpg",
      description: "A 1+ Old Fashion Store Running In The U.S Market | Total Revenue $144K | Total Net Profit $27K | Starting To Scale Aggressively",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$287,742", icon: "revenue"},
        { label: "TTM Profit", value: "$37,550", icon: "profit" },
        { label: "Monthly Profit", value: "$2,059", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: " $29,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
      ],
      askingPrice: 29999,
      speakHref: "#book-a-call",
      viewHref: "/deals/105",
      businessOverview: {
        content:
          "This is a lean, profitable fashion eCommerce business built around a flexible product-testing model rather than the fixed costs of a traditional inventory-led retailer. Across the latest 12-month period, the business generated approximately $287K in revenue and $37.5K in profit, representing a 13% margin. Products are sourced and fulfilled directly through an established private supplier, meaning there is no capital currently tied up in inventory or requirement to operate warehousing infrastructure. For an acquirer, the investment case centres on taking an already revenue-generating operation and applying greater consistency to product discovery, advertising and catalogue development, while retaining a comparatively low-overhead operating structure.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The business was developed using the owners' previous experience in fashion eCommerce, where the ability to identify changing consumer preferences and introduce relevant products quickly can create meaningful commercial opportunities. Rather than committing significant capital to a predetermined inventory range, the model was designed around flexibility: source fashionable products at accessible price points, introduce them to the market, measure customer response and concentrate resources behind the strongest performers. This approach created a business capable of adapting its catalogue as trends and seasonal demand evolve, while the existing supplier network removed much of the infrastructure normally required to operate an online fashion retailer.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Revenue is generated through direct-to-consumer fashion sales, with product research and paid customer acquisition acting as the primary drivers of growth. The model allows new products to be introduced without purchasing large quantities of stock beforehand, creating an attractive environment for testing: weaker products can be discontinued with limited inventory exposure, while successful products can receive greater advertising investment and become more prominent within the catalogue. For a buyer, there is further upside through increasing the frequency of product testing, improving creative output, developing bundles and upsells, introducing additional acquisition channels and building stronger email-led retention. The existing supplier arrangement means these initiatives can be pursued without materially increasing the physical complexity of the operation.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owners are consolidating their attention across a wider portfolio of eCommerce businesses and believe this operation would benefit from more dedicated ownership. The decision therefore reflects resource allocation rather than a requirement to restructure the business. An acquirer would inherit an established storefront, supplier and fulfilment relationship, historical trading data, marketing assets and an existing customer base, with the underlying infrastructure already functioning. The opportunity is to apply greater focus to the commercial side of the business—particularly product selection, advertising execution, conversion optimisation and customer retention—and attempt to build materially greater scale from the platform already in place.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Trend-Led Product Testing & Lean Fashion Operations",
          intro: "TThe business operates through a flexible eCommerce model designed to keep ownership focused on the commercial decisions that drive performance. Rather than managing inventory or logistics, the owner's attention is directed toward identifying promising fashion products, introducing them to the storefront and determining which offers justify further advertising investment. Product selection and testing sit at the centre of the operating model, allowing the catalogue to adapt as consumer preferences and seasonal trends change.",
          bullets: [
            "New products are researched based on trends, demand and competitor activity",
            "Promising products can be introduced without committing capital to bulk inventory",
            "Advertising performance determines which products receive additional investment",
            "Underperforming offers can be removed quickly with limited inventory exposure",
            "Storefront optimisation, pricing and product presentation remain key owner responsibilities"

          ],
          quote:
            "For an incoming owner, the operational leverage comes from being able to concentrate on finding and scaling commercially attractive products while the physical movement of goods remains outsourced.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Inventory-Light Fulfillment with an Established Private Supplier",
          intro: "The business operates without holding physical inventory, using an established private supplier to source and fulfil products as customer orders are generated. Once a purchase is completed through the storefront, the supplier manages preparation, packaging and direct shipment to the customer, with tracking subsequently provided for order monitoring. This structure removes both the working-capital commitment of purchasing stock in advance and the infrastructure normally associated with operating a fashion business.",
          bullets: [
            "No inventory is currently held or prepaid",
            "Products are sourced as customer demand is generated",
            "Warehousing and physical inventory management are not required",
            "Packing and customer dispatch are handled by the private supplier",
            "The existing supplier relationship and fulfilment process can transition to the buyer"
          ],
          quote:
            "The result is a capital-efficient supply chain that gives a buyer the flexibility to test and rotate products without carrying substantial unsold inventory, while providing an established operational base capable of supporting additional order volume.",
        },
      },
      keyFinancialMetrics: [
        { month: "Mar 2026", revenue: "$89,723", expenses: "$79,987", netProfit: "$9,736" },
        { month: "Dec 2025", revenue: "$8,136", expenses: "$5,623", netProfit: "$2,513" },
        { month: "Jan 2026", revenue: "$10,193", expenses: "$9,860", netProfit: "$333" },
        { month: "Feb 2026", revenue: "$6,228", expenses: "$5,656", netProfit: "$572" },
        { month: "Mar 2026", revenue: "$3,587", expenses: "$4,473", netProfit: "$886" },
        { month: "Apr 2026", revenue: "$1,846", expenses: "$2,440", netProfit: "$594" },
        { month: "May 2026", revenue: "$3,061", expenses: "$1,922", netProfit: "$1,139" },
        { month: "Jun 2026", revenue: "$2,410", expenses: "$2,687", netProfit: "$277" },
        { month: "Jul 2026", revenue: "$6,718", expenses: "$6,015", netProfit: "$703" },
        { month: "Aug 2026", revenue: "$18,687", expenses: "$15,824", netProfit: "$2,863" },
        { month: "Sep 2026", revenue: "$57,675", expenses: "$43,849", netProfit: "$13,826" },
        { month: "Oct 2026", revenue: "$77,807", expenses: "$63,747", netProfit: "$14,060" },
        { month: "Nov 2026", revenue: "$91,394", expenses: "$88,096", netProfit: "$3,298" }
      ],
      downloadfile: "/assets/deals/105PL-Nov-So.xlsx",
      heroTitle: "A Trend-Responsive Fashion Business with an Asset-Light Operating Structure",
      heroSubtitle: "An established retail operation combining outsourced fulfillment, low inventory exposure and a repeatable framework for testing and scaling profitable products.",
    },
  {
      id: "104",
      platform: "Shopify",
      niche: "Health & Beauty",
      title: "An Important Consumer Safety Business Built Around a High-Urgency Household Product",
      coverImage: "/assets/deals/card104.jpg",
      description: "An 9 Month Old At Home Anti-Choking Device Brand Scaling In The U.S Market | Total Revenue $1.91M | Total Net Profit $337k | Scaling Back Up For Q4",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$1,918,349", icon: "revenue"},
        { label: "TTM Profit", value: "$337,526", icon: "profit" },
        { label: "Monthly Profit", value: "$37,502", icon: "monthly"},
        { label: "Site Age", value: "9 Months", icon: "age"},
        { label: "Asking Price", value: " $134,999", icon: "asking" },
        { label: "Profit Multiple", value: "0.3x", icon: "multiple" }
      ],
      askingPrice: 134999,
      speakHref: "#book-a-call",
      viewHref: "/deals/104",
      businessOverview: {
        content:
          "Built around a product with clear household-safety relevance, this business has achieved substantial early scale by marketing an anti-choking device directly to consumers. Across the latest seven-month reporting period, the business generated approximately $1.26M in revenue and $255K in profit, representing a 20% margin. More than 15,000 customers have already been acquired, while fulfilment, customer support and creative production operate through an established outsourced structure. With Google, email marketing and broader product expansion still relatively undeveloped, an acquirer inherits meaningful existing volume alongside several clear routes for further growth.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The opportunity came from recognising the disconnect between the seriousness of choking emergencies and the relatively limited consumer awareness surrounding anti-choking devices. Existing products were available, but the category lacked the level of digital marketing and consumer-focused positioning seen across many other household safety markets. The business was created to bridge that gap: take a straightforward emergency-use product with broad relevance and make it more visible to families and households through modern eCommerce acquisition. Rather than needing to manufacture demand around an unfamiliar problem, the proposition addresses an existing risk where greater product awareness can directly expand the addressable customer base.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "The commercial model centres on direct-to-consumer product sales, with digital advertising and creative development responsible for bringing new customers into the business. Video editors provide a continuing pipeline of advertising material, allowing different hooks, audiences and messaging angles to be tested before additional spend is committed to successful concepts. The existing anti-choking product provides the initial customer entry point, while adjacent household-safety and emergency-preparedness products represent a logical route toward increasing average order value and creating a broader catalogue. Google represents an especially interesting expansion channel because it could capture consumers already demonstrating active purchase intent, while email provides further scope to monetise existing traffic and the 15,300+ customer base.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The current owner is directing attention toward other businesses and does not have the capacity to pursue the remaining opportunities within this operation with the consistency required. The sale therefore creates an opportunity for a buyer to acquire a business that has already demonstrated meaningful commercial traction rather than an early-stage product requiring initial validation. Supplier infrastructure, fulfilment, customer service and creative support are already established, leaving the next owner able to concentrate on the areas most capable of influencing future value: broadening acquisition, developing retention, expanding the product portfolio and continuing to scale the existing offer.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Creative-Driven Acquisition & Delegated Daily Operations",
          intro: "The business has been structured so that ownership remains focused on marketing decisions rather than routine administration. Creative development and campaign performance form the core of ongoing management, with editors producing advertising content and the owner determining which concepts, audiences and campaigns warrant further investment. Customer support and physical fulfilment are already delegated, keeping the internal workload relatively compact.",
          bullets: [
            "Video editors support ongoing advertising content production",
            "A dedicated VA manages customer enquiries and routine support",
            "Owner involvement is concentrated on campaign performance and scaling decisions",
            "New hooks, audiences and creative formats can be tested continuously",
            "Google and email remain notable areas for further development",
          ],
          quote:
            "The operating structure gives an incoming owner the ability to concentrate resources on customer acquisition and expansion while the recurring support and fulfilment functions remain delegated.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Supplier-Financed Inventory & Outsourced Order Fulfillment",
          intro: "The business benefits from an established overseas supplier relationship that handles the physical fulfilment of customer orders. Approximately 2,000 units are currently available through the supplier, providing around $120,000 in potential retail value without requiring the business to prepay for that inventory. This creates an unusually capital-light stock position while maintaining access to inventory capable of supporting continued sales.",
          bullets: [
            "Approximately 2,000 units are currently available",
            "Existing inventory represents roughly $120,000 in retail value",
            "Stock held by the supplier has not been prepaid",
            "Packing and dispatch are managed externally",
            "The existing supplier relationship can transfer with the business"
          ],
          quote:
            "With inventory available but no substantial capital currently committed to purchasing it upfront, the supply chain provides a flexible foundation for scaling order volume while keeping physical operations outsourced.",
        },
      },
      keyFinancialMetrics: [
        { month: "Mar 2026", revenue: "$89,723", expenses: "$79,987", netProfit: "$9,736" },
        { month: "Apr 2026", revenue: "$658,744", expenses: "$476,748", netProfit: "$181,996" },
        { month: "May 2026", revenue: "$242,640", expenses: "$203,616", netProfit: "$39,024" },
        { month: "Jun 2026", revenue: "$0", expenses: "$2,760", netProfit: "-$2,760" },
        { month: "Jul 2026", revenue: "$0", expenses: "$2,015", netProfit: "-$2,015" },
        { month: "Aug 2026", revenue: "$0", expenses: "$1,357", netProfit: "-$1,357" },
        { month: "Sep 2026", revenue: "$264,322", expenses: "$233,781", netProfit: "$30,541" },
        { month: "Oct 2026", revenue: "$236,832", expenses: "$202,258", netProfit: "$34,574" },
        { month: "Nov 2026", revenue: "$426,088", expenses: "$378,301", netProfit: "$47,787" }
      ],
      downloadfile: "/assets/deals/104PL-Nov-Nu.xlsx",
      heroTitle: "An Important Consumer Safety Business Built Around a High-Urgency Household Product",
      heroSubtitle: "An established operation positioned around household preparedness, supported by outsourced logistics and a lean management structure.",
    },
    {
      id: "103",
      platform: "Shopify",
      niche: "Health & Beauty",
      title: "A $2M+ At-Home Wellness Business Built Around a High-Intent Consumer Need",
      coverImage: "/assets/deals/card103.jpg",
      description: "A 1+ Year Old Neck Relief Health Brand. Total Revenue $3.2M | Lifetime Net Profit $439K | Ready To Be Scaled For Q4",
      verified: true,
      metrics: [
        { label: "TTM Revenue", value: "$2,094,326", icon: "revenue"},
        { label: "TTM Profit", value: "$245,207", icon: "profit" },
        { label: "Monthly Profit", value: "$20,433", icon: "monthly"},
        { label: "Site Age", value: "1+ Year", icon: "age"},
        { label: "Asking Price", value: " $65,000", icon: "asking" },
        { label: "Profit Multiple", value: "0.2x", icon: "multiple" }
      ],
      askingPrice: 65000,
      speakHref: "#book-a-call",
      viewHref: "/deals/103",
      businessOverview: {
        content:
          "Positioned within the US at-home wellness market, this business has built meaningful scale around accessible products designed for recovery, relaxation and everyday physical comfort. The core offering combines technologies such as EMS, heat and vibration into a convenient format that customers can use without visiting a clinic or specialist facility. Across the latest 12-month period, the business generated approximately $2.09M in revenue and $267K in profit, supported by a customer database of more than 35,000 buyers. With fulfilment outsourced, customer support already handled internally and several acquisition channels still largely unexplored, the business offers an established platform with considerable scope for further development.",
        hasMore: true,
      },
      whyBuilt: {
        content:
          "The opportunity originated from observing how established categories such as nerve stimulation and muscle-relaxation devices were beginning to evolve. Rather than introducing another conventional device, the business focused on newer products combining multiple functions into a single at-home experience. The US market offered a particularly attractive audience of consumers already spending on recovery, wellness and solutions for everyday discomfort. This gave the business a clear proposition to test: take an emerging product format, position it effectively for a broad consumer audience and use eCommerce to bring it to market at scale.",
        hasMore: false,
      },
      revenueModel: {
        content:
          "Sales are generated directly through the online storefront, with paid customer acquisition and creative testing forming the commercial engine behind the business. Growth is driven by identifying effective customer avatars, advertising angles and creative concepts before directing greater spend toward the strongest performers. The existing product also provides a natural entry point into a wider wellness ecosystem, with supplements, complementary products, bundles and upsells offering opportunities to increase average customer value. Google, YouTube, influencer partnerships and affiliate marketing remain additional avenues through which the current revenue model could be broadened.",
        hasMore: true,
      },
      whySelling: {
        content:
          "The owner is currently balancing this business alongside another venture with a relatively small team, creating a practical limit on how much attention can be dedicated to each opportunity. Selling allows resources to be concentrated rather than continually divided between separate projects. For the incoming owner, the benefit is that the business has already moved beyond the groundwork: the product, supplier relationship, fulfilment process, customer-support structure and marketing assets are established. The next stage is therefore centred on increasing creative output, opening additional acquisition channels and developing the wider product opportunity rather than constructing the operating foundation from scratch.",
        hasMore: true,
      },
      howOperatesColumns: {
        marketingEngine: {
          title: "Marketing Engine",
          subtitle: "Performance Marketing & Creative-Led Wellness Acquisition",
          intro: "The business is structured around customer acquisition and marketing performance, with physical operations requiring relatively little owner involvement. Day-to-day attention is primarily directed toward developing new advertising concepts, monitoring campaign results and identifying the messaging and customer segments capable of supporting further scale. An internal support structure already handles several recurring responsibilities, allowing ownership to remain focused on commercial growth.",
          bullets: [
            "Creative concepts and advertising angles are tested regularly",
            "Campaign performance and competitor activity are continuously reviewed",
            "Existing creative assets provide a foundation for further testing",
            "Customer enquiries are handled by an internal support team",
            "Influencer and affiliate marketing remain largely undeveloped opportunities",
          ],
          quote:
            "The existing setup allows an incoming owner to spend the majority of their time on acquisition, creative strategy and scaling rather than routine administration.",
        },
        fulfilmentSupplyChain: {
          title: "Fulfilment & Supply Chain",
          subtitle: "Supplier-Held Inventory & Direct International Fulfillment",
          intro: "The physical operation is managed through an established supplier in China, where approximately 200 units are currently positioned and available for customer orders. Products can be dispatched directly from the supplier, removing the need for the owner to maintain a separate warehouse or personally manage shipments. The supplier's international shipping capabilities also provide an operational base for expansion beyond the existing US market.",
          bullets: [
            "Approximately 200 units are currently held with the supplier",
            "Inventory is ready for direct customer fulfillment",
            "The core product retails for approximately $119 per unit",
            "Warehousing and physical dispatch remain outsourced",
            "International shipping can support future geographic expansion"
          ],
          quote:
            "With inventory already positioned and logistics handled externally, the supply chain remains straightforward while retaining the flexibility to support additional markets and higher order volumes.",
        },
      },
      keyFinancialMetrics: [
        { month: "Oct 2025", revenue: "$223,538", expenses: "$192,283", netProfit: "$31,255" },
        { month: "Nov 2025", revenue: "$196,019", expenses: "$167,853", netProfit: "$28,166" },
        { month: "Dec 2025", revenue: "$293,631", expenses: "$249,966", netProfit: "$43,665" },
        { month: "Jan 2026", revenue: "$291,629", expenses: "$251,071", netProfit: "$40,558" },
        { month: "Feb 2026", revenue: "$263,491", expenses: "$228,052", netProfit: "$35,439" },
        { month: "Mar 2026", revenue: "$298,707", expenses: "$258,438", netProfit: "$40,269" },
        { month: "Apr 2026", revenue: "$90,574", expenses: "$83,308", netProfit: "$7,266" },
        { month: "May 2026", revenue: "$48,924", expenses: "$41,050", netProfit: "$7,874" },
        { month: "Jun 2026", revenue: "$139,022", expenses: "$126,238", netProfit: "$12,784" },
        { month: "Jul 2026", revenue: "$121,289", expenses: "$115,544", netProfit: "$5,745" },
        { month: "Aug 2026", revenue: "$80,972", expenses: "$79,828", netProfit: "$1,144" },
        { month: "Sep 2026", revenue: "$46,530", expenses: "$32,963", netProfit: "$13,567" },
        { month: "Oct 2026", revenue: "$58,141", expenses: "$49,411", netProfit: "$8,730" }
      ],
      downloadfile: "/assets/deals/103PL-Oct-MV.xlsx",
      heroTitle: "A $2M+ At-Home Wellness Business Built Around a High-Intent Consumer Need",
      heroSubtitle: "Combining technology-led wellness products with established customer demand, outsourced operations and a thriving marketing model.",
    },
   {
    id: "102",
    recentlySold: true,
    soldDate: "2026-12-03",
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Greatly Successful Personal Care Brand Targeting Two Proven Everyday Health Concerns",
    coverImage: "/assets/deals/card102.jpg",
    description: "A 2+ Year Old Natural Health Brand Dominating In The U.S Market. Lifetime Revenue $6.8M | Lifetime Net Profit $1.5M | 32.5% Repeat Purchases Last 90 Days.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$2,666,104", icon: "revenue"},
      { label: "TTM Profit", value: "$629,373", icon: "profit" },
      { label: "Monthly Profit", value: "$52,447", icon: "monthly"},
      { label: "Site Age", value: "1+ Year", icon: "age"},
      { label: "Asking Price", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.3x", icon: "multiple" }
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/102",
    businessOverview: {
      content:
        "Built around two highly specific personal-care needs, this business has grown by targeting customers who are actively looking for solutions rather than relying on discretionary purchasing. Its nail and gum-care products have collectively supported approximately $2.92M in revenue and $684K in profit across the latest 12-month period, alongside a customer database exceeding 160,000 buyers. The operational model remains deliberately compact, with fulfilment based in China and a small team supporting advertising, content and customer service. The opportunity for an acquirer is not simply to maintain the existing offers, but to use the audience, infrastructure and purchasing data already accumulated to develop a much broader problem-solution personal care portfolio.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "Instead of starting with a brand concept and searching for products to fit it, the business was approached from the opposite direction. The owners identified persistent consumer problems where customers already had a reason to seek out and purchase a solution. Nail care became the initial proving ground, with customer response demonstrating enough demand to justify further investment. Gum care was subsequently introduced and provided validation beyond a single offer. That progression shaped the wider strategy: build around specific problems, validate products through real customer demand, and then deepen each category with closely related solutions rather than filling the store with unrelated products.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The commercial model is centred on acquiring customers for focused personal-care offers and then creating opportunities to increase the value of those customers over time. Paid advertising and continual creative development drive new demand, while the two existing categories provide logical starting points for additional products, bundles and upsells. This becomes particularly interesting when viewed alongside the 160,000+ customer database, which gives an acquirer an existing audience to introduce future products to rather than depending exclusively on paid acquisition for every sale. Google, YouTube and AppLovin also remain potential routes for adding incremental acquisition volume alongside the current model.",
      hasMore: true,
    },
    whySelling: {
      content:
        "This business is competing internally for attention with another company in the owners' portfolio that is scaling at a considerably faster pace. Their decision is therefore one of concentration: direct capital, team resources and management time toward the opportunity they believe warrants the greatest focus, while allowing this business to continue under dedicated ownership. For an acquirer, that means stepping into an operation where product validation, fulfilment, creative processes and customer acquisition have already taken place. The next phase can instead centre on extracting more value from the existing customer base, broadening both product categories and introducing acquisition channels that the current owners have not prioritised.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Lean Personal Care Operations",
        intro: "The business runs through a compact team structure, with day-to-day attention concentrated primarily on advertising and creative performance. New content is continually developed and tested, while existing winning concepts can be refreshed and recycled to maintain a consistent acquisition pipeline. With fulfilment and most routine responsibilities already delegated, management remains focused on performance rather than operational complexity.",
        bullets: [
          "Creative testing forms the core of ongoing customer acquisition",
          "An existing team member manages marketing and content",
          "A VA supports the launching and management of advertisements",
          "Customer service currently averages approximately one ticket per day",
          "New advertising concepts are produced and tested on an ongoing basis",
        ],
        quote:
          "The lean structure gives a new owner the ability to concentrate on scaling proven offers, expanding the product range and introducing additional acquisition channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Demand-Based Inventory with Capital-Efficient Supplier Terms",
        intro: "Inventory is stored in China with the existing fulfilment partner, who manages the physical handling and dispatch of customer orders. Stock is purchased according to demand, allowing the business to support sales volume without unnecessarily committing large amounts of working capital upfront. The supplier arrangement is particularly attractive from a cash-flow perspective, with only a portion of inventory cost required initially.",
        bullets: [
          "Inventory is stored and fulfilled directly from China",
          "The supplier requires a 30% initial deposit on stock orders",
          "The remaining 70% is paid progressively as inventory sells",
          "The initial deposit is effectively returned through the inventory cycle",
          "Storage, packing and international fulfilment are handled externally"
        ],
        quote:
          "This structure combines ready-to-sell inventory with relatively low upfront capital requirements, providing a scalable supply chain without the burden of operating an internal warehouse.",
      },
    },
    keyFinancialMetrics: [
      { month: "Nov 2025", revenue: "$247,379", expenses: "$184,808", netProfit: "$62,571" },
      { month: "Dec 2025", revenue: "$123,396", expenses: "$100,102", netProfit: "$23,294" },
      { month: "Jan 2026", revenue: "$228,129", expenses: "$182,216", netProfit: "$45,913" },
      { month: "Feb 2026", revenue: "$181,501", expenses: "$133,260", netProfit: "$48,241" },
      { month: "Mar 2026", revenue: "$270,927", expenses: "$207,530", netProfit: "$63,397" },
      { month: "Apr 2026", revenue: "$330,351", expenses: "$249,137", netProfit: "$81,214" },
      { month: "May 2026", revenue: "$387,209", expenses: "$295,970", netProfit: "$91,239" },
      { month: "Jun 2026", revenue: "$353,134", expenses: "$277,535", netProfit: "$75,599" },
      { month: "Jul 2026", revenue: "$221,894", expenses: "$176,989", netProfit: "$44,905" },
      { month: "Aug 2026", revenue: "$161,543", expenses: "$121,102", netProfit: "$40,441" },
      { month: "Sep 2026", revenue: "$94,297", expenses: "$59,311", netProfit: "$34,986" },
      { month: "Oct 2026", revenue: "$66,344", expenses: "$48,771", netProfit: "$17,573" }
    ],
    downloadfile: "/assets/deals/102PL-Oct-Mu.xlsx",
    heroTitle: "A Greatly Successful Personal Care Brand Targeting Two Proven Everyday Health Concerns",
    heroSubtitle: "An established operation combining proven products, outsourced fulfilment with a substantial customer database.",
  },
   {
    id: "101",
    recentlySold: true,
    soldDate: "2026-09-15",
    platform: "Shopify",
    niche: "Design & Style",
    title: "A High-Growth Menswear Business Serving the Premium French Market",
    coverImage: "/assets/deals/card101.jpg",
    description: "A 6 Month Old Fashion Store Growing In The European Market. Total Revenue Exceeds $800K | Total Net Profit $71K | Full Team In Place Ready To Scale For Q4",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$806,882", icon: "revenue"},
      { label: "TTM Profit", value: "$71,037", icon: "profit" },
      { label: "Monthly Profit", value: "$11,839", icon: "monthly"},
      { label: "Site Age", value: "6 Months", icon: "age"},
      { label: "Asking Price", value: "$34,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.5x", icon: "multiple" }
    ],
    askingPrice: 34500,
    speakHref: "#book-a-call",
    viewHref: "/deals/101",
    businessOverview: {
      content:
        "Operating within the French men’s fashion market, this direct-to-consumer business has developed around a curated selection of refined, timeless clothing designed to remain relevant beyond short-lived fashion trends. Over the most recent six-month reporting period, the business generated $808K+ in revenue and $71K+ in profit while building a customer database of more than 13,000 buyers. Customer acquisition has been established through Google, with Pinterest recently introduced as an additional channel and Meta remaining comparatively underdeveloped. Combined with outsourced fulfillment, branded packaging, and established supplier relationships, the business provides a proven foundation with considerable room for further channel and geographic expansion.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The concept emerged from identifying demand for men’s clothing that offered a more polished and enduring alternative to rapidly changing fashion trends. The French market provided a strong starting point, with an established audience for classic menswear and consumers already accustomed to purchasing fashion online. Rather than building an oversized catalogue, the business was developed around a more considered selection of products sharing a consistent aesthetic. The initial objective was to validate customer demand, establish reliable acquisition channels, and create the foundations of a recognizable menswear proposition that could eventually be expanded into additional European markets.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer fashion sales, with Google Merchant Center and paid advertising historically forming the core of customer acquisition. The existing catalogue provides opportunities to continuously test new products and collections while using performance data to determine which styles deserve greater visibility and advertising investment. Pinterest has recently been introduced and remains at an early stage, while Meta and organic social provide additional opportunities to diversify acquisition. Further growth can also come from complementary products, stronger merchandising, improved conversion rates, and geographic expansion using the existing supplier and fulfillment infrastructure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owners are shifting their strategic focus toward opportunities in the United States and no longer want to divide resources across multiple markets and projects. The decision to sell is therefore driven by a change in direction rather than the need to rebuild the underlying business. A new owner would inherit established products, supplier and fulfillment relationships, historical performance data, existing acquisition infrastructure, and a customer base exceeding 13,000 buyers. This provides the opportunity to focus on optimizing existing channels, developing Pinterest and Meta, expanding the catalogue, and introducing the business into additional European markets.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Search-Led Acquisition & Streamlined Fashion Operations",
        intro: "The business operates with a lean structure, with the owner's attention focused primarily on customer acquisition, product selection, and commercial performance. Google Merchant Center and paid advertising have historically driven customer acquisition, while Pinterest has recently been introduced as an additional growth channel. With fulfillment handled externally, ongoing management remains centered on marketing and merchandising rather than physical operations.",
        bullets: [
          "Google is the established customer acquisition channel",
          "Pinterest provides a newer channel for further testing",
          "Product research and catalogue updates are completed periodically",
          "Shopify manages the core eCommerce storefront",
          "Customer service covers general and order-related enquiries",
        ],
        quote:
          "The streamlined structure allows a new owner to focus primarily on product selection, marketing performance, conversion optimization, and expanding into additional channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Outsourced Fulfillment & Branded Customer Experience",
        intro: "Products are handled through established supplier and third-party logistics relationships, removing the need for the owner to operate a warehouse or manage daily dispatches. Orders flow through the existing fulfillment network, where products are quality checked, packed, and shipped directly to customers. Branded packaging and customized thank-you cards are already incorporated into the process, helping maintain a consistent customer experience.",
        bullets: [
          "No inventory is currently held directly by the owner",
          "Established supplier and fulfillment relationships",
          "Quality-control procedures are already in place",
          "Branded packaging is included with customer orders",
          "Picking, packing, and dispatch are handled externally"
        ],
        quote:
          "The existing supply chain keeps physical operations largely hands-off while providing a ready-made fulfillment structure that can support further product and geographic expansion.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2026", revenue: "$49,946", expenses: "$40,900", netProfit: "$9,046" },
      { month: "May 2026", revenue: "$124,488", expenses: "$109,047", netProfit: "$15,441" },
      { month: "Jun 2026", revenue: "$151,657", expenses: "$137,661", netProfit: "$13,996" },
      { month: "Jul 2026", revenue: "$180,078", expenses: "$171,335", netProfit: "$8,743" },
      { month: "Aug 2026", revenue: "$186,144", expenses: "$173,974", netProfit: "$12,170" },
      { month: "Sep 2026", revenue: "$114,569", expenses: "$102,928", netProfit: "$11,641" }
    ],
    downloadfile: "/assets/deals/101PL-Sep-AF.xlsx",
    heroTitle: "A High-Growth Menswear Business Serving the Premium French Market",
    heroSubtitle: "A Focused Product Strategy, Established Infrastructure & Multiple Growth Channels Still Underdeveloped",
  },
  {
    id: "99",
    recentlySold:true,
    platform: "Shopify",
    niche: "Other",
    title: "A Security Brand Addressing the Growing Keyless Vehicle Theft Market",
    coverImage: "/assets/deals/card99.jpg",
    description: "An 11+ Month Old Automotive Safety Store Running In the U.S Market. Lifetime Revenue $3.6M | Lifetime Net Profit $414K | Ready For Explosive Q4 Growth",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$3,665,101", icon: "revenue"},
      { label: "TTM Profit", value: "$414,096", icon: "profit" },
      { label: "Monthly Profit", value: "$37,645", icon: "monthly"},
      { label: "Site Age", value: "11 Months", icon: "age"},
      { label: "Asking Price", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.5x", icon: "multiple" }
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/99",
    businessOverview: {
      content:
        "Operating within the automotive security market, this direct-to-consumer business addresses the growing concern around keyless vehicle theft with a simple physical security solution designed for everyday motorists. The product has gained particular relevance among owners of higher-value vehicles looking for an additional layer of protection without relying on software, batteries, or complicated installation. Across the previous 11 months, the business generated $3.66M+ in revenue and $414K+ in profit while building a customer database of more than 96,000 buyers. With proven Meta acquisition, an extensive creative library, and a lean fulfillment structure already established, the business provides a substantial platform for further expansion across products, channels, and geographic markets.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The opportunity emerged from the increasing prevalence of vehicle theft methods that exploit modern keyless-entry systems. As vehicles became more technologically advanced, methods such as relay attacks created new concerns for motorists, particularly those with higher-value cars. Rather than introducing another technology-dependent solution, the business was built around providing a straightforward physical layer of protection that could be easily understood and used by customers. Early advertising performance demonstrated that vehicle security was an active concern for a significant audience, validating both the underlying problem and the direct-to-consumer proposition built around it.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer product sales, with Meta advertising currently serving as the primary customer acquisition engine. The business has developed a substantial library of advertising creatives, supported by an editor and UGC creators who produce demonstration-led content and new variations around proven concepts. The existing customer base of more than 96,000 buyers also provides opportunities beyond initial acquisition. Email and SMS remain comparatively underdeveloped, while complementary automotive security products could introduce bundles, cross-sells, and additional purchasing opportunities. Google, TikTok, and geographic expansion provide further routes to diversify revenue beyond the existing Meta-led model.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale reflects a shift in the owner's time and attention toward several other projects rather than an issue with the underlying operation. With the product, supplier relationship, advertising infrastructure, creative strategy, and fulfillment processes already established, the business has reached a stage where further development would benefit from more dedicated ownership. A new owner would inherit a proven acquisition model, significant historical customer data, an established creative library, and a long-standing supply chain. Future growth can therefore focus on increasing creative volume, scaling successful advertising, developing additional acquisition channels, and expanding the product range within the broader automotive security category.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Marketing Oversight",
        intro: "The business operates with a relatively lean structure, with the owner's involvement focused primarily on advertising performance and growth. Meta is the main acquisition channel, supported by an extensive library of existing creatives alongside ongoing production from an editor and UGC creators. Fulfillment, order management, and customer support follow established processes, allowing day-to-day attention to remain concentrated on marketing rather than logistics.",
        bullets: [
          "Meta is the primary customer acquisition channel",
          "UGC and demonstration-led creatives support advertising",
          "An editor assists with ongoing creative production",
          "Winning concepts are developed into new variations",
          "Owner involvement is focused primarily on marketing oversight",
        ],
        quote:
          "The established infrastructure allows a new owner to focus on increasing creative output, scaling proven campaigns, and expanding into additional acquisition channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Supplier & Capital-Efficient Fulfillment",
        intro: "Products are sourced through a long-standing manufacturing relationship in China, while inventory is held at the fulfillment facility ready for customer orders. Stock does not need to be prepaid by the business, with product costs incurred only once the corresponding customer order is placed. This provides the availability benefits of stocked inventory without requiring significant capital to be committed upfront.",
        bullets: [
          "Long-standing manufacturing relationship in China",
          "Inventory is held ready for customer fulfillment",
          "Stock is not purchased or prepaid in advance",
          "Product costs are incurred in line with customer orders",
          "Supplier manages the physical product and shipping process"
        ],
        quote:
          "The existing model combines reliable product availability with limited inventory exposure, keeping the supply chain lean as order volumes scale.",
      },
    },
    keyFinancialMetrics: [
      { month: "Oct 2025", revenue: "$4,769", expenses: "$4,052", netProfit: "$717" },
      { month: "Nov 2025", revenue: "$424,627", expenses: "$351,917", netProfit: "$72,710" },
      { month: "Dec 2025", revenue: "$705,036", expenses: "$631,878", netProfit: "$73,158" },
      { month: "Jan 2026", revenue: "$532,695", expenses: "$478,394", netProfit: "$54,301" },
      { month: "Feb 2026", revenue: "$285,260", expenses: "$249,518", netProfit: "$35,742" },
      { month: "Mar 2026", revenue: "$415,560", expenses: "$375,146", netProfit: "$40,414" },
      { month: "Apr 2026", revenue: "$546,919", expenses: "$477,127", netProfit: "$69,792" },
      { month: "May 2026", revenue: "$279,954", expenses: "$257,513", netProfit: "$22,441" },
      { month: "Jun 2026", revenue: "$213,377", expenses: "$188,724", netProfit: "$24,653" },
      { month: "Jul 2026", revenue: "$136,341", expenses: "$126,988", netProfit: "$9,353" },
      { month: "Aug 2026", revenue: "$120,563", expenses: "$109,748", netProfit: "$10,815" }
    ],
    downloadfile: "/assets/deals/99PL-Aug-AA.xlsx",
    heroTitle: "A Security Brand Addressing the Growing Keyless Vehicle Theft Market",
    heroSubtitle: "Built Around a Security Solution with Proven Demand, Lean Fulfillment & Significant Expansion Potential",
  },
  {
    id: "98",
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "An Established Business Operating Within the Hearing Solutions Market",
    coverImage: "/assets/deals/card98.jpg",
    description: "A  1+ Year Old U.S Based Hearing Aid Store | TTM Net Profit $36.8k | TTM Revenue $216k | Running Low Scale | Ready For Q4 Growth",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$216,528", icon: "revenue"},
      { label: "TTM Profit", value: "$36,877", icon: "profit" },
      { label: "Monthly Profit", value: "$3,073", icon: "monthly"},
      { label: "Site Age", value: "1+ Year", icon: "age"},
      { label: "Asking Price", value: "$32,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
    ],
    askingPrice: 32500,
    speakHref: "#book-a-call",
    viewHref: "/deals/98",
    businessOverview: {
      content:
        "This direct-to-consumer business operates within the hearing solutions market, offering hearing-related products through an established eCommerce model supported by domestic US fulfillment. The business has built a customer database of more than 26,000 buyers alongside established manufacturing and supplier relationships. During the most recent twelve-month reporting period, the business generated $284K+ in revenue and $55K+ in profit. With Meta historically serving as the primary acquisition channel and several major areas of digital marketing still largely underdeveloped, the business offers an established foundation with significant scope for a new owner to modernize and expand its growth strategy.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The opportunity was identified through the founder's family experience within the hearing-aid industry. Despite significant established demand, many larger companies in the category maintained relatively limited direct-to-consumer digital presence, creating an opportunity to build a more eCommerce-focused alternative. Rather than attempting to introduce an unfamiliar product category, the business focused on bringing products with existing consumer demand into a more accessible online purchasing environment. What initially began as a test demonstrated genuine customer interest, encouraging the owner to develop the operation further. The business has since accumulated meaningful customer data, supplier experience, product knowledge, and repeat demand, creating a foundation that would take time for a newly launched store to replicate.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer sales of hearing-related products, with Meta advertising historically responsible for the majority of customer acquisition. Products are manufactured through an established supplier relationship and stocked domestically in the United States, allowing the business to combine international manufacturing with faster local fulfillment. The existing manufacturer also offers a broad catalogue of related products, providing opportunities to introduce additional models, accessories, bundles, and different price points. The database of more than 26,000 customers represents another potentially valuable growth lever, particularly as email, SMS, re-engagement, and broader retention marketing have received relatively limited attention to date.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owner's attention is increasingly required across other business interests, making it difficult to dedicate the time necessary to fully pursue the opportunities available within this business. The decision to sell is therefore based primarily on time allocation rather than a lack of opportunity within the existing operation. A buyer would inherit an established manufacturer, domestic fulfillment infrastructure, historical advertising data, and a substantial customer database. The next stage of growth could focus on areas that have historically received less attention, including Google, email marketing, SEO, TikTok, YouTube, additional products, and a more automated fulfillment structure.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Paid Acquisition & Established eCommerce Operations",
        intro: "The business operates through Shopify, with the owner's time currently spread across marketing, order management, customer service, and inventory oversight. Meta advertising has historically been the primary acquisition channel, with ongoing responsibilities including monitoring campaigns, adjusting budgets, and testing new creative concepts. Customer communication and email marketing systems are already established, while the current operating structure leaves significant opportunity for further delegation and automation.",
        bullets: [
          "Meta is the primary customer acquisition channel",
          "Campaign performance and budgets are monitored regularly",
          "New advertising creatives are tested to improve acquisition",
          "Customer service and order management follow established processes",
          "Shopify serves as the central operating platform",
        ],
        quote:
          "The existing structure gives a new owner a functioning operation while leaving clear opportunities to reduce day-to-day involvement through additional delegation and automation.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Manufacturing & US-Based Fulfillment",
        intro: "Products are manufactured in bulk through an established supplier in China before being shipped to the United States for domestic storage and fulfillment. This provides customers with faster delivery than a traditional international dropshipping model while maintaining access to the existing manufacturer's broader product catalogue. Inventory is purchased according to demand, with the current core product costing approximately $297 per pair and carrying an estimated retail value of around $920 per pair.",
        bullets: [
          "Established manufacturing relationship in China",
          "Inventory is stored and fulfilled domestically in the US",
          "Approximately $297 wholesale cost per pair",
          "Approximately $920 retail value per pair",
          "Supplier offers additional hearing-related products",
          "Future fulfillment could transition to a US 3PL or hybrid model"
        ],
        quote:
          "The established supply chain provides a strong foundation for continued domestic fulfillment while giving a buyer flexibility to expand the product range or further automate logistics.",
      },
    },
    keyFinancialMetrics: [
      { month: "Nov 2025", revenue: "$36,081", expenses: "$29,260", netProfit: "$6,821" },
      { month: "Dec 2025", revenue: "$27,303", expenses: "$22,520", netProfit: "$4,783" },
      { month: "Jan 2026", revenue: "$26,530", expenses: "$22,068", netProfit: "$4,462" },
      { month: "Feb 2026", revenue: "$18,233", expenses: "$16,452", netProfit: "$1,781" },
      { month: "Mar 2026", revenue: "$22,907", expenses: "$17,058", netProfit: "$5,849" },
      { month: "Apr 2026", revenue: "$13,171", expenses: "$10,117", netProfit: "$3,054" },
      { month: "May 2026", revenue: "$17,872", expenses: "$12,740", netProfit: "$5,132" },
      { month: "Jun 2026", revenue: "$24,441", expenses: "$21,912", netProfit: "$2,529" },
      { month: "Jul 2026", revenue: "$21,694", expenses: "$17,465", netProfit: "$4,229" },
      { month: "Aug 2026", revenue: "$17,820", expenses: "$16,550", netProfit: "$1,270" },
      { month: "Sep 2026", revenue: "$14,822", expenses: "$12,807", netProfit: "$2,015" },
      { month: "Oct 2026", revenue: "$7,180", expenses: "$6,144", netProfit: "$1,036" },
      { month: "Nov 2026", revenue: "$4,555", expenses: "$3,818", netProfit: "$737" }
    ],
    downloadfile: "/assets/deals/98PL-Nov-LE.xlsx",
    heroTitle: "An Established Business Operating Within the Hearing Solutions Market",
    heroSubtitle: "Built Around Proven Consumer Demand, Domestic US Fulfillment & a Substantial Existing Customer Base",
  },
   {
    id: "97",
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Subscription-Based Beauty Business Built Around Recurring Consumer Demand",
    coverImage: "/assets/deals/card97.jpg",
    description: "A 1 Year Old Tanning Store Running In The US Market. Total Revenue $55K | Total Net Profit $8K | Perfect Little Starter Store For Beginners",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$56,796", icon: "revenue"},
      { label: "TTM Profit", value: "$8,037", icon: "profit" },
      { label: "Monthly Profit", value: "$669", icon: "monthly"},
      { label: "Site Age", value: "1+ Years", icon: "age"},
      { label: "Asking Price", value: "$7,499", icon: "asking" },
      { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
    ],
    askingPrice: 7499,
    speakHref: "#book-a-call",
    viewHref: "/deals/97",
    businessOverview: {
      content:
        "Built within the beauty and self-care market, this direct-to-consumer business combines everyday beauty products with a subscription model designed to encourage recurring purchasing behaviour. Rather than operating as a broad beauty retailer, the store focuses on products that naturally fit into repeat-use routines, creating opportunities to generate revenue beyond the initial transaction. Across the previous 11 months, the business generated $54K+ in revenue while building a customer base of nearly 1,000 buyers. With established customer profiles, an asset-light fulfillment structure, and a proven creative approach already in place, the business provides a straightforward foundation for further acquisition and subscription growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The concept originated from a simple behaviour common within beauty and self-care: customers repeatedly use the same everyday products but often need to remember to reorder them manually. The founders saw an opportunity to make that process more convenient by combining carefully selected beauty products with a subscription-based purchasing model. Rather than competing through an extensive catalogue, the business was structured around products suited to recurring routines and replenishment. This approach creates the potential for each newly acquired customer to contribute beyond their first purchase while giving the brand a clearer position within the wider beauty market.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct product sales alongside a subscription model designed to convert suitable customers into recurring purchasers. Customer acquisition is driven through paid advertising, with native-style imagery, product photography, and video creatives used to reach customer profiles that have already demonstrated an ability to convert. The subscription structure provides an additional layer of value by allowing customer acquisition to contribute to future recurring revenue rather than relying exclusively on one-time transactions. Growth can therefore come from increasing creative output, developing additional customer avatars, scaling successful campaigns, and continuing to optimize subscription conversion and retention.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owners currently operate several other business projects, which has reduced the time and resources available to dedicate to this store. The decision to sell is therefore centered on focus and capital allocation rather than an issue with the underlying concept. Much of the initial groundwork has already been completed, including product development, customer research, supplier relationships, fulfillment infrastructure, and the subscription model. A new owner can therefore concentrate on increasing creative testing, scaling customer acquisition, and developing the recurring-revenue component rather than building the operation from the beginning.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Subscription Growth",
        intro: "The business operates with a lightweight structure, with the owner's attention focused primarily on advertising and creative performance. Existing customer profiles have already been identified, allowing new native-style images, product photography, videos, and advertising angles to be developed around audiences that have previously converted.Fulfillment is handled externally, leaving ongoing management centered on identifying winning creatives, monitoring performance, and scaling successful campaigns.",
        bullets: [
          "Paid advertising is the primary acquisition channel",
          "Proven customer profiles guide creative development",
          "Native imagery, product content, and video are used for testing",
          "Winning creatives can be scaled through increased spend",
          "Subscription purchases support recurring customer revenue",
        ],
        quote:
          "The streamlined model allows a new owner to focus primarily on creative testing, customer acquisition, and growing the existing subscription base.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Asset-Light Supplier & Direct Fulfillment Model",
        intro: "Products are sourced through an established supplier in China that also supports product customization and packaging. Customer orders are passed directly into the existing fulfillment process, with the supplier handling preparation, packing, and shipment to the end customer. No inventory is currently held by the business, keeping capital requirements and operational complexity relatively low.",
        bullets: [
          "No inventory is currently owned or prepaid",
          "Established supplier relationship in China",
          "Product customization and packaging are supported",
          "Orders are prepared and dispatched directly by the supplier",
          "No internal warehouse or fulfillment team is required"
        ],
        quote:
          "The existing supply chain provides a simple, transferable structure that can support further growth without requiring significant upfront investment in inventory.",
      },
    },
    keyFinancialMetrics: [
      { month: "Oct 2025", revenue: "$1,202", expenses: "$2,531", netProfit: "-$1,329" },
      { month: "Nov 2025", revenue: "$1,065", expenses: "$2,133", netProfit: "-$1,068" },
      { month: "Dec 2025", revenue: "$812", expenses: "$1,128", netProfit: "-$316" },
      { month: "Jan 2026", revenue: "$10,743", expenses: "$12,690", netProfit: "-$1,947" },
      { month: "Feb 2026", revenue: "$12,983", expenses: "$13,000", netProfit: "-$17" },
      { month: "Mar 2026", revenue: "$7,503", expenses: "$4,010", netProfit: "$3,493" },
      { month: "Apr 2026", revenue: "$4,836", expenses: "$1,993", netProfit: "$2,843" },
      { month: "May 2026", revenue: "$3,730", expenses: "$3,255", netProfit: "$475" },
      { month: "Jun 2026", revenue: "$5,378", expenses: "$6,171", netProfit: "-$793" },
      { month: "Jul 2026", revenue: "$3,858", expenses: "$2,126", netProfit: "$1,732" },
      { month: "Aug 2026", revenue: "$2,548", expenses: "$2,374", netProfit: "$174" },
      { month: "Sep 2026", revenue: "$1,935", expenses: "$881", netProfit: "$1,054" },
      { month: "Oct 2026", revenue: "$1,414", expenses: "$633", netProfit: "$781" },
      { month: "Nov 2026", revenue: "$1,056", expenses: "$571", netProfit: "$485" }
    ],
    downloadfile: "/assets/deals/97PL-Nov-EB.xlsx",
    heroTitle: "A Subscription-Based Beauty Business Built Around Recurring Consumer Demand",
    heroSubtitle: "Established Beauty Products, Repeat-Purchase Potential & a Lean Direct-to-Consumer Operating Model",
  },
   {
    id: "96",
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Seven-Figure Joint Comfort Brand Serving the Growing Healthy Ageing Market",
    coverImage: "/assets/deals/card96.jpg",
    description: "A Scaling 1+ Year Old Scaling Health Store | Joint Relief Creams | $2.1M+ Revenue | $350K+ Net Profit | Strong Potential to Add MRR",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$794,148", icon: "revenue"},
      { label: "TTM Profit", value: "$88,410", icon: "profit" },
      { label: "Monthly Profit", value: "$7,367", icon: "monthly"},
      { label: "Site Age", value: "1+ Year", icon: "age"},
      { label: "Asking Price", value: "$99,999", icon: "asking" },
      { label: "Profit Multiple", value: "1.1x", icon: "multiple" }
    ],
    askingPrice: 99999,
    speakHref: "#book-a-call",
    viewHref: "/deals/96",
    businessOverview: {
      content:
        "Operating within the joint comfort and healthy ageing market, this direct-to-consumer business has built a substantial customer base around products designed to support everyday comfort and mobility. The brand generated $1.1M+ in revenue and $122K+ in profit over the previous twelve months, while building a database of more than 61,000 customers. Its established core product provides a strong foundation for expansion into complementary mobility, recovery, and wellness products aimed at the same audience. With flexible manufacturing, an existing creative library, and a streamlined fulfillment structure already in place, the business offers multiple avenues for further development without requiring a new owner to rebuild the underlying operation.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The concept originated from identifying a recurring challenge among older consumers experiencing joint discomfort. Many products in the category were either positioned around short-term relief or relied on exaggerated messaging, leaving an opportunity for a more practical proposition centered on soothing, everyday support. Early customer response demonstrated genuine demand for the product and validated the audience behind it. From there, the objective developed beyond selling a single topical solution and toward establishing a focused brand around joint comfort and mobility. This positioning also creates a natural path into complementary products, as the existing customer demographic frequently seeks additional solutions for recovery, movement, and day-to-day comfort.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer product sales, with paid advertising providing the foundation for customer acquisition. The business already has an existing library of creative assets and historical campaign learnings, allowing future marketing efforts to focus on developing new angles and scaling successful concepts rather than establishing an acquisition strategy entirely from scratch. There is also significant potential to increase the value of each customer through complementary products, bundles, and upsells. With more than 61,000 customers already acquired, expanding the catalogue around mobility and recovery could provide additional monetization opportunities across the existing audience. Longer term, Google, YouTube, and Amazon offer further avenues to diversify customer acquisition beyond the current marketing structure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell reflects a shift in how the current owners are allocating their time and resources. Several other businesses within their portfolio have grown and now require greater management attention, making it increasingly difficult to dedicate the focus needed to continue developing this opportunity. The underlying business already benefits from demonstrated customer demand, an established supplier relationship, existing marketing assets, and a functioning operational structure. A new owner can therefore concentrate on the next phase of growth, particularly product customization, increased creative testing, complementary product development, higher average order values, and expansion into additional acquisition channels.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Strategic Management",
        intro: "The business operates with a lean structure, with the owner's involvement focused primarily on marketing, creative direction, and commercial decisions. An existing library of advertising assets provides the foundation for ongoing testing, while an internal media buyer currently manages campaign scheduling and day-to-day advertising activity. Customer support volumes remain manageable and post-purchase email flows are already established, keeping routine operational requirements relatively light.",
        bullets: [
          "Existing creative library supports ongoing advertising tests",
          "Media buying is currently managed by an internal team member",
          "Owner involvement focuses on strategy, offers, and scaling decisions",
          "Customer service is handled internally",
          "Post-purchase email flows are already established",
        ],
        quote:
          "The streamlined structure allows a new owner to concentrate on creative testing, product development, and scaling customer acquisition rather than routine administration.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Flexible Manufacturing & Direct-to-Customer Fulfillment",
        intro: "Fulfillment is managed through an established manufacturing and logistics partner in China, with products shipped internationally from facilities in Ningbo and Dongguan. The supplier can also support custom product development and branded packaging, providing flexibility as the business expands. Typical delivery to the UK and US takes approximately 6–9 days, while inventory can be produced according to demand rather than requiring large prepaid stock commitments.",
        bullets: [
          "Established manufacturing and logistics relationship",
          "Approximately 6–9 day delivery to the UK and US",
          "Custom products and branded packaging available",
          "Inventory can be ordered according to demand",
          "Custom production typically requires a 30% deposit"
        ],
        quote:
          "The existing supply chain combines efficient international fulfillment with flexible manufacturing, giving a new owner room to develop more differentiated products without building new logistics infrastructure.",
      },
    },
    keyFinancialMetrics: [
      { month: "Nov 2025", revenue: "$39,950", expenses: "$33,908", netProfit: "$6,042" },
      { month: "Dec 2025", revenue: "$55,755", expenses: "$53,977", netProfit: "$1,778" },
      { month: "Jan 2026", revenue: "$58,870", expenses: "$57,213", netProfit: "$1,657" },
      { month: "Feb 2026", revenue: "$53,551", expenses: "$50,455", netProfit: "$3,096" },
      { month: "Mar 2026", revenue: "$77,125", expenses: "$72,911", netProfit: "$4,214" },
      { month: "Apr 2026", revenue: "$75,044", expenses: "$76,724", netProfit: "-$1,680" },
      { month: "May 2026", revenue: "$81,837", expenses: "$67,489", netProfit: "$14,348" },
      { month: "Jun 2026", revenue: "$102,270", expenses: "$87,626", netProfit: "$14,644" },
      { month: "Jul 2026", revenue: "$80,356", expenses: "$66,155", netProfit: "$14,201" },
      { month: "Aug 2026", revenue: "$83,082", expenses: "$64,884", netProfit: "$18,198" },
      { month: "Sep 2026", revenue: "$45,095", expenses: "$36,461", netProfit: "$8,634" },
      { month: "Oct 2026", revenue: "$41,213", expenses: "$37,935", netProfit: "$3,278" }
    ],
    downloadfile: "/assets/deals/96PL-Oct-CM.xlsx",
    heroTitle: "A Seven-Figure Joint Comfort Brand Serving the Growing Healthy Ageing Market",
    heroSubtitle: "Built Around Everyday Mobility Support with Proven Customer Demand & Significant Product Expansion",
  },
   {
    id: "95",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Seven-Figure Jewellery eCommerce Business with Proven Customer Demand",
    coverImage: "/assets/deals/card95.jpg",
    description: "A 1+ Year Old Branded Jewelry Store Selling In U.S. Total Revenue $1.4M | Total Net Profit $380k | Cash Flowing For An Explosive Q4 Scale.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,024,844", icon: "revenue"},
      { label: "TTM Profit", value: "$231,380", icon: "profit" },
      { label: "Monthly Profit", value: "$19,281", icon: "monthly"},
      { label: "Site Age", value: "1+ Year", icon: "age"},
      { label: "Asking Price", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/95",
    businessOverview: {
      content:
        "A performance-driven fashion eCommerce business that has generated $511K+ in revenue and over $107K in profit during its first Positioned within the highly established fashion jewellery market, this direct-to-consumer business has built its offering around a carefully curated selection of versatile pieces designed for everyday wear. Rather than competing through an overwhelming catalogue, the store focuses on accessible designs that can transition across casual, professional, and evening settings. Over the previous twelve months, the business generated $1.02M+ in revenue and $231K+ in profit, while building a customer database of more than 32,000 buyers. With proven Meta acquisition, additional sales through Google, and a lean operational structure, the business provides an established foundation with meaningful opportunities across new channels, creative expansion, and customer retention.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The concept emerged from the founder's own experience of finding jewellery shopping unnecessarily complicated. At one end of the market were enormous catalogues requiring customers to browse through hundreds of similar products, while at the other were highly specific brands catering to relatively narrow styles. The opportunity was to create something more focused: a considered collection of jewellery that remained distinctive while being practical enough for regular wear. That philosophy shaped the product selection from the outset. Pieces were chosen for their ability to complement different outfits, occasions, and personal styles, creating a simpler purchasing experience without sacrificing variety. By prioritizing curation over catalogue size, the business developed a clear proposition for customers looking for accessible jewellery that could become part of their everyday wardrobe.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer jewellery sales, with Meta advertising currently responsible for the majority of customer acquisition. An established library of static advertisements, product imagery, UGC-style videos, and other creative formats provides the foundation for ongoing testing, with successful concepts scaled as they demonstrate profitable performance. Google Ads provides an additional source of sales, while Pinterest has previously shown encouraging results and remains comparatively underdeveloped. The business also benefits from a database of more than 32,000 customers, supported by Klaviyo email and SMS infrastructure. This creates further opportunities to generate revenue through new collections, bundles, cross-selling, repeat-purchase campaigns, and deeper customer segmentation.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is driven primarily by the owner's available time. The business is currently operated alongside a full-time role, limiting the consistency with which the owner can pursue marketing, content production, product development, and further optimization. Rather than continuing to operate a proven business as a secondary commitment, the decision has been made to transfer it to someone able to make its growth a greater priority. Much of the underlying infrastructure is already established, including the supplier relationship, customer service support, paid acquisition history, creative library, and email and SMS systems. A new owner can therefore focus on expanding what already exists, with particular opportunity across higher creative output, Google, Pinterest, TikTok, organic content, new collections, and stronger monetization of the existing customer base.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Multi-Channel Marketing",
        intro: "The business operates with a lean structure, with the owner's attention focused primarily on marketing and growth. Meta advertising is the main acquisition channel, supported by an established library of static imagery, product content, and UGC-style creatives. Google Ads also generates sales, while Pinterest has previously shown promising results. Klaviyo manages email and SMS retention, and routine customer enquiries are handled by a part-time support manager.",
        bullets: [
          "Meta is the primary customer acquisition channel",
          "Static, UGC, and product creatives are tested regularly",
          "Google Ads provides an additional source of sales",
          "Pinterest offers further scaling potential",
          "Klaviyo supports email and SMS retention",
        ],
        quote:
          "With routine management requiring approximately 30–60 minutes per day, a new owner can focus primarily on creative testing, advertising scale, and channel expansion.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Flexible Supplier Model & Lean Inventory Structure",
        intro: "Fulfillment is managed through an established supplier relationship of approximately two years. Customer orders are prepared, packaged in jewellery boxes, and dispatched directly by the supplier, keeping logistics largely hands-off for the owner. Only a small amount of inventory is owned directly, while additional stock remains with the supplier and can be accessed as required.",
        bullets: [
          "Approximately 30 prepaid units held at around $600 cost",
          "Supplier holds approximately 125 additional units",
          "Around $3,000 in supplier-held wholesale inventory",
          "Packaging and customer dispatch are handled externally",
          "No internal warehouse or fulfillment team is required"
        ],
        quote:
          "The existing structure keeps inventory exposure and operational complexity low while giving a new owner flexibility to increase stock holdings as the business grows.",
      },
    },
    keyFinancialMetrics: [
      { month: "Sep 2025", revenue: "$51,388", expenses: "$48,687", netProfit: "$2,701" },
      { month: "Oct 2025", revenue: "$21,362", expenses: "$20,144", netProfit: "$1,218" },
      { month: "Nov 2025", revenue: "$46,714", expenses: "$35,066", netProfit: "$11,648" },
      { month: "Dec 2025", revenue: "$114,178", expenses: "$83,889", netProfit: "$30,289" },
      { month: "Jan 2026", revenue: "$111,946", expenses: "$87,963", netProfit: "$23,983" },
      { month: "Feb 2026", revenue: "$83,422", expenses: "$59,253", netProfit: "$24,169" },
      { month: "Mar 2026", revenue: "$71,891", expenses: "$59,083", netProfit: "$12,808" },
      { month: "Apr 2026", revenue: "$61,956", expenses: "$50,101", netProfit: "$11,855" },
      { month: "May 2026", revenue: "$72,086", expenses: "$53,981", netProfit: "$18,105" },
      { month: "Jun 2026", revenue: "$80,162", expenses: "$63,615", netProfit: "$16,547" },
      { month: "Jul 2026", revenue: "$186,843", expenses: "$134,075", netProfit: "$52,768" },
      { month: "Aug 2026", revenue: "$122,896", expenses: "$97,607", netProfit: "$25,289" }
    ],
    downloadfile: "/assets/deals/95PL-Aug-Su.xlsx",
    heroTitle: "A Seven-Figure Jewellery eCommerce Business with Proven Customer Demand",
    heroSubtitle: "A Curated Product Strategy, Established Paid Acquisition & Significant Multi-Channel Growth Potential",
  },
    {
    id: "93",
    recentlySold: true,
    soldDate: "2026-09-30",
    platform: "Shopify",
    niche: "Electronics",
    title: "A Multi-Million Dollar Tech Accessories Business with Significant Untapped Potential",
    coverImage: "/assets/deals/card93.jpg",
    description: "A 3.5 Year Old Stable Business Selling Phone Cases & Apple Accessories. Lifetime Revenue Exceeds $6.1M | Net Profit $795K | Automated & Consistently Growing",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$2,340,562", icon: "revenue"},
      { label: "TTM Profit", value: "$346,286", icon: "profit" },
      { label: "Monthly Profit", value: "$8,857", icon: "monthly"},
      { label: "Site Age", value: "2+ Year", icon: "age"},
      { label: "Asking Price", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.6x", icon: "multiple" }
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/93",
    businessOverview: {
      content:
        "Built within the large and continually evolving consumer technology accessories market, this established business offers phone cases and complementary tech products positioned between low-cost generic alternatives and more expensive retail brands. The business has generated more than $6.1 million in gross sales since launch and produced $2.34M+ in revenue over the previous twelve months, supported by a customer database exceeding 130,000 buyers. With competitive sourcing, no prepaid inventory requirement, established Meta and Google acquisition, and a lean operating team, the business provides an experienced operator with a substantial existing platform from which to pursue further growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The original opportunity came from identifying a gap between inexpensive generic phone accessories and higher-priced premium alternatives. Customers looking for reliable cases and technology accessories were frequently faced with a trade-off between affordability and product quality, creating an opportunity to build an offering that delivered both at a more accessible price point. A trusted sourcing relationship in China provided access to established consumer electronics manufacturing capabilities while allowing product costs to remain competitive. This combination of practical product selection, broad consumer appeal, and efficient sourcing became the foundation of the business. Since launch, more than $6.1 million in gross sales have been generated, providing considerable validation of the original concept and the demand behind its product offering.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer sales across a catalogue of phone cases and technology accessories, with Meta Ads and Google Shopping forming the core of the existing acquisition mix. The breadth of the product range creates opportunities for customers to purchase additional accessories while also allowing the business to introduce new products as consumer preferences and device trends evolve. The model is further supported by email and SMS marketing through Omnisend, providing an established channel for repeat purchases, upsells, cross-sells, and new-product campaigns across a database of more than 130,000 customers. Importantly, several additional channels remain relatively undeveloped, including Amazon, eBay, Etsy, TikTok Shop, and affiliate partnerships, providing multiple routes to diversify acquisition beyond the channels already proven.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell reflects a strategic shift in the owner's wider business interests. Over the past two years, increasing attention has been directed toward digital publishing and enterprise lead generation within the personal and commercial finance sectors. As those activities have expanded, operating an eCommerce business has become less aligned with where the owner intends to allocate future time and resources. The business itself remains supported by an established supplier relationship, outsourced marketing, a lean operating structure, and proven acquisition channels. A new owner would therefore be taking over an existing operation rather than rebuilding its infrastructure, with the opportunity to focus on areas that have received comparatively less attention, particularly customer retention, marketplace expansion, TikTok Shop, affiliate acquisition, and further monetisation of the existing customer base.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Multi-Channel Acquisition & Lean Operational Structure",
        intro: "The business has been built around a streamlined operating model with most specialist functions already handled externally. Customer acquisition is driven primarily through Meta Ads and Google Shopping, while an external marketing agency manages paid campaigns, tracking, and ongoing performance optimization. This allows internal management to remain focused on oversight rather than daily campaign execution. A single team member handles the main operational responsibilities, including customer support and communication with the fulfillment partner. Omnisend supports email and SMS retention, creating opportunities for repeat purchases, cross-sells, and continued monetization of the 130,000+ customer database.",
        bullets: [
          "Meta Ads and Google Shopping are the primary acquisition channels",
          "Paid marketing and performance optimization are managed externally",
          "One team member oversees customer support and supplier communication",
          "Omnisend manages the existing email and SMS infrastructure",
          "Large existing customer database supports retention and cross-selling",
          "Day-to-day operations require a relatively lean internal structure",
        ],
        quote:
          "The existing setup gives a buyer a functioning acquisition and operational framework while leaving considerable scope to expand retention marketing, marketplaces, affiliates, and additional paid channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated, Inventory-Light Fulfillment Infrastructure",
        intro: "Fulfillment operates through a long-standing manufacturing and logistics partner in China. Shopify orders are transferred through an API-connected system into the fulfillment workflow, with order information sent to the supplier each day. The partner then prepares and dispatches orders, after which tracking details are returned and uploaded into Shopify for customer delivery updates. The business does not purchase or hold inventory in advance. Stock remains with the fulfillment partner and products are charged only after customers place orders, keeping capital requirements low while reducing exposure to slow-moving inventory.",
        bullets: [
          "No prepaid inventory or internal warehousing required",
          "Established manufacturing and fulfillment partner in China",
          "Shopify orders transferred through an integrated tracking workflow",
          "Supplier manages packing and dispatch directly",
          "Tracking information is returned and uploaded into Shopify",
          "Products can be temporarily removed when supplier inventory is unavailable"
        ],
        quote:
          "This structure allows the business to support substantial order volume without maintaining its own warehouse or committing significant capital to stock, creating a scalable and highly transferable fulfillment model.",
      },
    },
    keyFinancialMetrics: [
      { month: "Sept 2025", revenue: "$241,926", expenses: "$197,506", netProfit: "$44,420" },
      { month: "Oct 2025", revenue: "$201,464", expenses: "$168,556", netProfit: "$32,908" },
      { month: "Nov 2025", revenue: "$218,027", expenses: "$180,217", netProfit: "$37,810" },
      { month: "Dec 2025", revenue: "$304,220", expenses: "$230,605", netProfit: "$73,615" },
      { month: "Jan 2026", revenue: "$231,324", expenses: "$180,151", netProfit: "$51,173" },
      { month: "Feb 2026", revenue: "$200,212", expenses: "$179,929", netProfit: "$20,283" },
      { month: "Mar 2026", revenue: "$213,812", expenses: "$191,250", netProfit: "$22,562" },
      { month: "Apr 2026", revenue: "$175,849", expenses: "$153,022", netProfit: "$22,827" },
      { month: "May 2026", revenue: "$159,323", expenses: "$145,939", netProfit: "$13,384" },
      { month: "Jun 2026", revenue: "$131,252", expenses: "$124,227", netProfit: "$7,025" },
      { month: "Jul 2026", revenue: "$124,802", expenses: "$113,839", netProfit: "$10,963" },
      { month: "Aug 2026", revenue: "$138,351", expenses: "$129,035", netProfit: "$9,316" }
    ],
    downloadfile: "/assets/deals/93PL-Aug-MPC.xlsx",
    heroTitle: "A Multi-Million Dollar Tech Accessories Business with Significant Untapped Potential",
    heroSubtitle: "Combining Accessible Pricing, Established Sourcing & a Large Existing Customer Ecosystem",
  },
   {
    id: "92",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Scalable Beauty eCommerce Brand with a Growing Recurring Revenue Base",
    coverImage: "/assets/deals/card92.jpg",
    description: "A 1+ Year Old Skincare Store With 1K+ Monthly Subscribers. Total Revenue $541k | Total Net Profit $50K | Recurring Monthly Revenue $37K",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$541,806", icon: "revenue"},
      { label: "TTM Profit", value: "$50,795", icon: "profit" },
      { label: "Monthly Profit", value: "$4,232 ", icon: "monthly"},
      { label: "Site Age", value: "1+ Year", icon: "age"},
      { label: "Asking Price", value: "$39,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
    ],
    askingPrice: 39999,
    speakHref: "#book-a-call",
    viewHref: "/deals/92",
    businessOverview: {
      content:
        "A subscription-driven direct-to-consumer business built around a repeat-purchase product and an established performance marketing engine. Since launching in early 2025, the business has generated more than $541K in revenue while building a customer database of over 13,000 and an active subscriber base exceeding 1,000 customers. Customer acquisition has been validated primarily through Meta, while fulfillment, customer service, and other routine operational responsibilities have already been streamlined. With subscription revenue established and several major growth initiatives still relatively underdeveloped, the business offers a strong platform for a buyer looking to scale an existing consumer brand rather than build one from the ground up.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was developed after extensive research identified an underserved segment where existing competitors were not fully addressing customer expectations. Before committing capital to the launch, the owner studied competing offers, customer pain points, audience behaviour, and potential advertising angles to determine whether there was sufficient demand to support a scalable eCommerce operation. Those findings shaped everything from the product positioning and brand identity to the Shopify storefront and initial creative strategy. Meta advertising was introduced once the foundation was in place, and the resulting customer demand provided early validation of the concept. Rather than relying on assumptions, the business has continued to use customer data, creative testing, and campaign performance to guide its development, resulting in more than 13,000 customer orders and a meaningful recurring subscriber base.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business combines direct product sales with subscription revenue, creating value from both new customer acquisition and ongoing purchasing behaviour. Meta advertising currently drives the majority of new customers, with creative testing used to discover new hooks, messaging angles, and formats capable of acquiring customers profitably. The subscription component adds an important second layer to the economics. More than 1,000 active subscribers provide recurring purchasing activity beyond the initial transaction, creating an opportunity to increase lifetime customer value through stronger retention, email, SMS, and subscription optimization. With Google Ads and TikTok Shop yet to become meaningful acquisition channels, future growth does not need to rely solely on increasing Meta spend.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The business has been built alongside the owner's full-time agency commitments and has never received their undivided attention. As the agency continues to require significant involvement, the owner has decided that the business would be better placed with someone able to make its continued development a primary focus. This creates an interesting position for a buyer: the store has already demonstrated product demand, built a substantial customer base, surpassed 1,000 active subscribers, and established the operational infrastructure required to support further growth. The next phase is centered on execution rather than initial validation, with opportunities to increase creative output, improve subscriber retention, strengthen email and SMS monetization, scale existing campaigns, and progressively introduce additional acquisition channels.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition & Subscription Growth",
        intro: "The business runs with a lean operating structure, requiring approximately one hour per day from the current owner. Meta advertising is the primary acquisition channel, with the owner's main focus being the development of new hooks, scripts, and creative concepts. Static advertisements and AI-assisted UGC are tested continuously, with successful concepts scaled and weaker variations replaced. Beyond acquisition, the growing subscription base provides an additional area of focus. More than 1,000 active subscribers are already established, creating opportunities to improve retention and lifetime customer value without relying entirely on new customer acquisition.",
        bullets: [
          "Meta serves as the primary paid acquisition channel",
          "New hooks, scripts, static ads, and AI-assisted UGC are tested regularly",
          "Winning campaigns are identified and progressively scaled",
          "Klaviyo manages existing email and SMS marketing",
          "1,000+ active subscribers provide a recurring-revenue component",
          "Customer service is already handled by a dedicated operator",
        ],
        quote:
          "The structure allows a new owner to spend the majority of their time on the highest-value areas of the business: creative strategy, advertising scale, retention, and conversion optimization.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Inventory & Outsourced Fulfillment Infrastructure",
        intro: "Fulfillment is handled through an established partner in China, with inventory stored directly at the partner's warehouse. Stock is typically replenished in batches of approximately 3,000 units, providing sufficient availability to support ongoing sales without requiring the owner to manage warehousing or individual order fulfillment. The current product cost is approximately $4.20 per unit, with replenishment batches representing around $12,000 at cost. Customer deliveries generally arrive within approximately 9–10 days or less, while day-to-day communication with the fulfillment partner is handled directly through an established relationship.",
        bullets: [
          "Inventory replenished in batches of approximately 3,000 units",
          "Around $12,000 of inventory purchased per replenishment cycle",
          "Products stored and fulfilled by the existing partner in China",
          "Typical customer delivery within approximately 9–10 days or less",
          "Customer service and routine fulfillment responsibilities are already delegated",
          "Existing structure can be retained or transitioned toward a US 3PL for faster domestic delivery"
        ],
        quote:
          "For a new owner, the supply chain is already established and transferable. The current model provides a straightforward route to continued growth, while higher volumes could eventually justify domestic US inventory and fulfillment to further improve delivery speed and the overall customer experience.",
      },
    },
    keyFinancialMetrics: [
      { month: "Aug 2025", revenue: "$62,628", expenses: "$54,290", netProfit: "$8,338" },
      { month: "Sept 2025", revenue: "$68,810", expenses: "$65,213", netProfit: "$3,597" },
      { month: "Oct 2025", revenue: "$60,662", expenses: "$58,123", netProfit: "$2,539" },
      { month: "Nov 2025", revenue: "$44,666", expenses: "$38,972", netProfit: "$5,694" },
      { month: "Dec 2025", revenue: "$37,498", expenses: "$32,909", netProfit: "$4,589" },
      { month: "Jan 2026", revenue: "$49,349", expenses: "$49,703", netProfit: "-$354" },
      { month: "Feb 2026", revenue: "$45,558", expenses: "$43,358", netProfit: "$2,200" },
      { month: "Mar 2026", revenue: "$33,738", expenses: "$23,500", netProfit: "$10,238" },
      { month: "Apr 2026", revenue: "$35,709", expenses: "$33,888", netProfit: "$1,821" },
      { month: "May 2026", revenue: "$43,469", expenses: "$38,253", netProfit: "$5,216" },
      { month: "Jun 2026", revenue: "$36,837", expenses: "$34,641", netProfit: "$2,196" },
      { month: "Jul 2026", revenue: "$22,882", expenses: "$18,161", netProfit: "$4,721" }
    ],
    downloadfile: "/assets/deals/92PL-July-WO.xlsx",
    heroTitle: "A Scalable Beauty eCommerce Brand with a Growing Recurring Revenue Base",
    heroSubtitle: "13,000+ Customer Orders with an Established Acquisition Model and Significant Retention Upside",
  },
   {
    id: "90",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A High-Velocity Fashion eCommerce Business Built for Paid Social Scale",
    coverImage: "/assets/deals/card90.jpg",
    description: "A 5 Month Old Brand Scaling In Mens Athletic Dress Pants | Total Revenue Exceeds $469K | Total Net Profit $100k | Ready For Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$469,942", icon: "revenue"},
      { label: "TTM Profit", value: "$99,820", icon: "profit" },
      { label: "Monthly Profit", value: "$19,964", icon: "monthly"},
      { label: "Site Age", value: "5 Months", icon: "age"},
      { label: "Asking Price", value: "$49,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.5x", icon: "multiple" }
    ],
    askingPrice: 49999,
    speakHref: "#book-a-call",
    viewHref: "/deals/90",
    businessOverview: {
      content:
        "A performance-driven fashion eCommerce business that has generated $469K+ in revenue and almost $100K in profit during its first five months of reported trading. The business combines a proven product offering with paid social acquisition and an asset-light fulfillment structure, resulting in average monthly revenue of approximately $94K while requiring no investment in inventory or warehousing. With more than 7,400 customers already acquired and significant opportunity remaining across creative testing, conversion optimization, and advertising scale, the business offers a compelling foundation for an operator looking to acquire an established fashion store with meaningful early traction.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business began as an opportunity to apply an established eCommerce playbook within the fashion market. Rather than entering with a complex catalogue or inventory-heavy model, the owner focused on identifying products capable of performing through paid advertising and building the store around measurable customer demand. Fashion represented a relatively new category for the owner, making the initial objective as much about validating the market as building a scalable operation. That validation arrived quickly. Products gained traction through paid acquisition, the store developed a substantial customer base, and the model demonstrated its ability to generate profitable sales at meaningful volume. With the commercial concept now proven, the opportunity has evolved from an early-stage experiment into an established eCommerce asset where the next phase is centered on optimization and scale.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through direct-to-consumer fashion sales, with Meta advertising acting as the primary engine for customer acquisition. The model is deliberately straightforward: new creative concepts are introduced into the advertising account, performance is measured, and successful advertisements can then receive greater budget allocation. This creative-led approach has already supported substantial sales without requiring the business to purchase inventory in advance. Importantly, there is still considerable optimization potential within the existing model. Increasing weekly creative output across UGC, static imagery, native-style advertisements, and other proven formats provides one route to higher acquisition volume. At the same time, systematic testing of landing pages, offers, imagery, layouts, and messaging creates an opportunity to extract more revenue from the traffic already being purchased. These two growth levers give a new owner the ability to work on both sides of the equation: acquiring more customers and converting a greater percentage of existing traffic.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is primarily a consequence of the owner's attention moving toward another venture, rather than a deterioration in the underlying business. The store has continued trading despite receiving less time and optimization than the owner believes is required to realize its full potential. Continuing to operate it alongside a newer priority would mean leaving many of the identified growth initiatives unexplored. A buyer therefore inherits a business where the fundamental model has already been demonstrated, rather than having to establish demand from the beginning. The supplier relationship, fulfillment workflow, advertising history, customer base, and existing creative learnings are already in place. For an owner prepared to bring greater consistency to creative production, advertising management, and conversion-rate optimization, there is a clear opportunity to build upon an operation that has already achieved significant early scale.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Customer Acquisition & Performance Marketing",
        intro: "The business operates with a lean structure, allowing the owner's attention to remain focused primarily on customer acquisition and growth. Meta advertising is the main sales driver, with new creative concepts tested regularly and winning advertisements scaled once they demonstrate profitable performance. Creative output is the key ongoing growth activity, with scope to increase testing across UGC, static imagery, native-style content, and variations of previously successful concepts.",
        bullets: [
          "Meta advertising is the primary acquisition channel",
          "New creatives are tested consistently to identify additional winners",
          "Successful campaigns are scaled through increased budgets",
          "Landing pages, offers, imagery, and layouts can be continuously tested",
          "Owner involvement is focused mainly on marketing and optimization",
        ],
        quote:
          "The existing acquisition model is already proven, giving a new owner the opportunity to focus on increasing creative volume, improving conversion rates, and scaling what is already working.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Asset-Light Supplier Model with No Inventory Requirement",
        intro: "Fulfillment is intentionally straightforward. An established supplier is connected directly to the store and receives customer order information as purchases are made. The supplier then handles preparation and dispatch, removing the need for the owner to manage individual shipments or internal logistics. Rather than purchasing stock upfront, the supplier invoices the business weekly for orders already fulfilled. This keeps working capital requirements low and eliminates the need for warehousing.",
        bullets: [
          "No inventory is currently owned or prepaid",
          "Products are supplied against customer orders",
          "Fulfillment and dispatch are managed by the supplier",
          "Supplier costs are invoiced weekly",
          "No warehouse or internal fulfillment team is required",
        ],
        quote:
          "This structure keeps operations lightweight and allows capital and management attention to remain concentrated on advertising, creative production, and growth.",
      },
    },
    keyFinancialMetrics: [
      { month: "Mar 2026", revenue: "$21,607", expenses: "$13,918", netProfit: "$7,689" },
      { month: "Apr 2026", revenue: "$124,541", expenses: "$92,040", netProfit: "$32,501" },
      { month: "May 2026", revenue: "$139,454", expenses: "$106,451", netProfit: "$33,003" },
      { month: "June 2026", revenue: "$91,597", expenses: "$76,027", netProfit: "$15,570" },
      { month: "Jul 2026", revenue: "$92,743", expenses: "$81,686", netProfit: "$11,057" }
    ],
    downloadfile: "/assets/deals/90PL-Jul-WS.xlsx",
    heroTitle: "A High-Velocity Fashion eCommerce Business Built for Paid Social Scale",
    heroSubtitle: "Proven Paid Acquisition, Asset-Light Fulfillment & a Clear Creative-Led Scaling Strategy",
  },
   {
    id: "89",
    recentlySold: true,
    soldDate: "2026-09-29",
    platform: "Shopify",
    niche: "Pets",
    title: "A Subscription-Driven Pet Wellness Brand Serving the Growing Cat Health Market",
    coverImage: "/assets/deals/card89.jpg",
    description: "A 1+ Year Old Pet Store Scaling Aggressively. Total Revenue $880k | Total Net Profit $252k | Over 900 Active Monthly Subscribers Through A Repeat-Purchase Model",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$981,898", icon: "revenue"},
      { label: "TTM Profit", value: "$272,219", icon: "profit" },
      { label: "Monthly Profit", value: "$22,684", icon: "monthly"},
      { label: "Site Age", value: "1 Year", icon: "age"},
      { label: "Asking Price", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" }
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/89",
    businessOverview: {
      content:
        "Operating at the intersection of pet wellness and recurring-revenue eCommerce, this direct-to-consumer business has established a strong position within the Spanish cat care market. Its core offering centers on branded cat hydration products, supported by replacement filters that create a natural repeat-purchase cycle beyond the initial product sale. Over the previous twelve months, the business generated $888K+ in revenue and $252K+ in profit, while building a base of more than 950 active subscribers. With the model already validated in Spain and selected Spanish-speaking markets, the next stage of growth lies in expanding a proven concept across larger international pet care markets.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The opportunity originated from a simple but important challenge faced by cat owners: encouraging cats to drink enough water. Hydration plays an important role in feline wellbeing, yet cats naturally tend to have a relatively low thirst drive. The founders identified an opportunity to address this concern with a product that owners could easily incorporate into their pets' everyday routine, creating a purchase driven by genuine care rather than novelty. Instead of immediately building a broad pet catalogue, the business concentrated on validating one core product and developing a profitable acquisition system around it. Once demand was established, complementary replacement filters were introduced, adding a recurring element to the model and creating an ongoing relationship with customers after the initial fountain purchase. That focused strategy has grown into a specialized cat wellness business with a substantial repeat-customer base, more than 950 active subscribers, and a model that has already demonstrated its ability to scale profitably.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The economics of the business extend beyond the initial sale of its branded cat water fountain. Customers enter through the core hydration product, while replacement filters provide an ongoing consumable requirement and form the foundation of the subscription model. With 950+ customers currently subscribed, a meaningful portion of the customer base continues generating revenue after its first transaction, creating a valuable retention layer alongside new customer acquisition. Paid advertising currently drives the majority of customer acquisition, with Meta serving as the primary channel. This leaves several major channels—including Google, Amazon, and broader organic search—largely undeveloped. The existing model can also support additional complementary pet wellness products, bundles, and upsells, providing opportunities to increase both average order value and lifetime customer value without changing the fundamental operating structure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is driven by the team's business model and allocation of resources rather than a lack of opportunity within the company. The owners specialize in identifying eCommerce opportunities, validating products through paid acquisition, and scaling businesses through their early growth stages. With several ventures being managed simultaneously, they have reached the point where taking this business substantially further would require a level of dedicated attention that sits outside their preferred strategy. For a new owner, much of the early-stage risk has already been addressed: the core product is validated, customer acquisition has proven profitable, supplier and fulfillment relationships are established, and a recurring customer base is already producing subscription revenue. The next chapter is therefore less about proving the concept and more about expanding it into larger European markets, the United States, additional acquisition channels, and a broader pet care portfolio.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Customer Acquisition & Recurring Revenue Strategy",
        intro: "The business is structured around a focused customer acquisition model, with Meta advertising currently responsible for the majority of new customer growth. Marketing is built around the importance of feline hydration and the practical benefits of the core water fountain, giving the business a clear problem-solution angle rather than relying on generic pet product advertising. New creatives, offers, and messaging angles are tested regularly, with successful campaigns scaled once they demonstrate consistent profitability.An important part of the model begins after the initial purchase. Replacement filters create an ongoing requirement for existing customers, while the subscription offering converts a portion of those buyers into recurring revenue. With more than 950 active subscribers already established, retention and subscription growth provide an additional lever alongside continued customer acquisition.",
        bullets: [
          "Meta Ads currently serves as the primary paid acquisition channel",
          "Creative testing focuses on feline hydration, product benefits, and different customer motivations",
          "More than 950 active subscribers provide an established recurring-revenue component",
          "Replacement filters encourage repeat purchasing beyond the initial fountain sale",
          "Email marketing supports retention, subscription growth, and repeat customer monetization",
          "Existing acquisition systems can be adapted for new geographic markets and additional pet products"
        ],
        quote:
          "The result is a model where growth does not depend exclusively on continually finding first-time customers. New customer acquisition feeds an expanding base of fountain owners, creating further opportunities for subscriptions, replacement filters, complementary products, and higher lifetime customer value.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Branded Product Experience with an Asset-Light Supply Chain",
        intro: "Despite offering a fully branded customer experience, the business maintains the capital efficiency of a supplier-managed fulfillment model. The core fountain is produced with custom branding and packaging, allowing customers to receive a cohesive consumer product rather than an unbranded item, while the supplier remains responsible for inventory ownership and fulfillment. Orders placed through the online store are integrated into the existing fulfillment workflow, with the supplier handling preparation, packaging, and shipment directly to customers. European deliveries generally take approximately 3–7 business days. Replacement filters are managed through the same established supply chain, supporting both one-time purchases and the recurring subscription base without requiring the owner to operate a warehouse.",
        bullets: [
          "Supplier owns and manages inventory, with products purchased as customer orders are placed",
          "Core fountain features custom branding and dedicated consumer packaging",
          "Established fulfillment workflows are already integrated with the online store",
          "Typical European delivery times are approximately 3–7 business days",
          "Replacement filters support recurring subscription and repeat-purchase demand",
          "No warehouse infrastructure or significant inventory investment is currently required"
        ],
        quote:
          "From an ownership perspective, the supply chain remains relatively hands-off. The principal responsibilities are monitoring performance, maintaining supplier communication, and ensuring customer service and fulfillment standards remain consistent. For a buyer looking to scale further, the existing structure can be retained for its capital efficiency or gradually developed through larger purchasing volumes, improved supplier terms, regional inventory, or third-party logistics as order volume increases.",
      },
    },
    keyFinancialMetrics: [
      { month: "Sept 2025", revenue: "$17,289", expenses: "$11,452", netProfit: "$5,837"},
      { month: "Oct 2025", revenue: "$79,843", expenses: "$49,414", netProfit: "$30,429" },
      { month: "Nov 2025", revenue: "$68,600", expenses: "$46,471", netProfit: "$22,129" },
      { month: "Dec 2025", revenue: "$81,765", expenses: "$55,396", netProfit: "$26,369" },
      { month: "Jan 2026", revenue: "$51,216", expenses: "$35,886", netProfit: "$15,330" },
      { month: "Feb 2026", revenue: "$69,902", expenses: "$48,411", netProfit: "$21,491" },
      { month: "Mar 2026", revenue: "$68,001", expenses: "$50,535", netProfit: "$17,466" },
      { month: "Apr 2026", revenue: "$99,243", expenses: "$73,236", netProfit: "$26,007" },
      { month: "May 2026", revenue: "$141,167", expenses: "$107,609", netProfit: "$33,558" },
      { month: "June 2026", revenue: "$115,566", expenses: "$87,623", netProfit: "$27,943" },
      { month: "Jul 2026", revenue: "$94,000", expenses: "$68,787", netProfit: "$25,213" },
      { month: "Aug 2026", revenue: "$95,306", expenses: "$74,859", netProfit: "$20,447" },
    ],
    downloadfile: "/assets/deals/89PL-Aug-CV.xlsx",
    heroTitle: "A Subscription-Driven Pet Wellness Brand Serving the Growing Cat Health Market",
    heroSubtitle: "Proven Customer Acquisition, 950+ Active Subscribers & a Scalable Repeat-Purchase Model",
  },
  {
    id: "88",
    recentlySold: true,
    platform: "Shopify",
    niche: "Pets",
    title: "A Premium Appliance Care Brand Built Around Recurring Consumer Demand",
    coverImage: "/assets/deals/card88.jpg",
    description: "A 5 Month Old Pet Store Scaling In Non Contested Market | Total Revenue $215K | Total Net Profit $61K | Ready To Scale Into New Markets & SKUs",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$215,845", icon: "revenue"},
      { label: "TTM Profit", value: "$61,672", icon: "profit" },
      { label: "Monthly Profit", value: "$15,418", icon: "monthly"},
      { label: "Site Age", value: "4 Months", icon: "age"},
      { label: "Asking Price", value: "$49,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.8x", icon: "multiple" }
    ],
    askingPrice: 49999,
    speakHref: "#book-a-call",
    viewHref: "/deals/88",
    businessOverview: {
      content:
        "Positioned within the growing home care market, this direct-to-consumer brand specializes in premium washing machine cleaning solutions designed to help households maintain cleaner, more hygienic appliances. Built around a simple yet essential consumer need, the business generated over $215,000 in revenue during the previous four months, delivering impressive profitability through an asset-light operating model and efficient customer acquisition strategy. With a product that naturally lends itself to repeat purchases, subscription sales, and strong customer lifetime value, the business has established a scalable foundation within a category driven by everyday necessity rather than changing consumer trends.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was founded after recognising a significant gap within the home cleaning market. While millions of households rely on washing machines every day, routine maintenance is often overlooked despite the build-up of detergent residue, mould, bacteria, and unpleasant odours that can affect both appliance performance and laundry hygiene. The founders saw an opportunity to educate consumers while introducing a simple, effective solution that could become part of a regular household cleaning routine. Rather than launching another generic cleaning product, the vision was to create a trusted consumer brand with premium presentation, clear educational messaging, and products designed to encourage repeat purchasing. By combining an everyday household necessity with strong branding and a subscription-friendly model, the business has built a platform capable of supporting long-term customer retention and future product expansion.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business generates revenue through a direct-to-consumer eCommerce model, with customers purchasing premium washing machine cleaning products directly through the Shopify store. The consumable nature of the product encourages repeat orders, creating opportunities to increase customer lifetime value through subscriptions, retention marketing, and repeat purchase campaigns rather than relying solely on acquiring new customers. Growth is driven primarily through Meta advertising supported by ongoing creative testing and campaign optimisation, while automated email marketing helps recover abandoned carts, re-engage previous customers, and promote repeat purchases. As awareness around appliance hygiene continues to grow, the business is well positioned to expand its customer base while introducing complementary home maintenance products that can further increase average order value and recurring revenue.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owner has chosen to sell as part of a broader capital allocation strategy, allowing them to focus their time, financial resources, and management attention on larger ventures within their portfolio. Rather than dividing attention across multiple businesses, they believe this brand offers greater long-term potential under an owner who can dedicate their full focus to accelerating its growth. The business already benefits from documented systems, reliable supplier relationships, efficient fulfillment processes, and proven customer acquisition channels. With its operational foundations firmly established and multiple avenues for expansion still available, the business presents an attractive opportunity for an investor or operator looking to scale an established brand in the recurring home care sector.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance Marketing & Subscription-Focused Growth Engine",
        intro: "The business has been intentionally designed as a lean, scalable eCommerce operation where the majority of management time is dedicated to growth rather than administration. Customer acquisition is driven primarily through Meta advertising, with ongoing creative testing, campaign optimisation, and performance analysis used to scale profitable campaigns. As a consumable household product, the business also benefits from natural repeat purchase behaviour, allowing retention marketing to play an increasingly important role in long-term profitability.",
        bullets: [
          "Meta advertising campaigns supported by continuous testing of new creatives, messaging, and customer acquisition angles",
          "Automated email marketing flows designed to recover abandoned carts, encourage repeat purchases, and improve customer lifetime value",
          "Streamlined operational workflows covering customer support, supplier communication, and order management",
          "Strategic focus on scaling profitable campaigns while expanding subscriptions, retention initiatives, and complementary product offerings"
        ],
        quote:
          "With documented processes and a marketing-led operating model, the business requires relatively little day-to-day administration, allowing a new owner to focus primarily on scaling revenue and maximising customer lifetime value.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Asset-Light Fulfillment Model with Established Supplier Partnerships",
        intro: "The business operates through a highly efficient fulfillment structure that minimizes working capital requirements while maintaining reliable product availability. A long-standing manufacturing and sourcing partner oversees private-label production, quality control, packaging, inventory management, and international shipping, enabling the business to operate without holding its own inventory.",
        bullets: [
          "Inventory owned and managed by the supplier, eliminating warehouse and stockholding costs",
          "Daily order processing with tracking information automatically uploaded to customers",
          "Established manufacturing partner responsible for production, packaging, quality assurance, and logistics",
          "Documented operating procedures covering supplier communication, order management, and customer support"
        ],
        quote:
          "This asset-light supply chain provides a highly transferable operating model with low operational complexity, strong cash efficiency, and the infrastructure needed to support future growth without significant additional overhead.",
      },
    },
    keyFinancialMetrics: [
      { month: "Mar 2026", revenue: "$40,057", expenses: "$30,693", netProfit: "$9,364" },
      { month: "Apr 2026", revenue: "$49,757", expenses: "$36,214", netProfit: "$13,543" },
      { month: "May 2026", revenue: "$45,344", expenses: "$35,754", netProfit: "$9,590" },
      { month: "June 2026", revenue: "$80,687", expenses: "$51,512", netProfit: "$29,175" }
    ],
    downloadfile: "/assets/deals/88PL-Jun-RD.xlsx",
    heroTitle: "A Premium Appliance Care Brand Built Around Recurring Consumer Demand",
    heroSubtitle: "Essential Home Maintenance Products, Efficient Operations & Multiple Expansion Opportunities",
  },
   {
    id: "87",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Consumer Health Brand Serving the Growing At-Home Pain Relief Market",
    coverImage: "/assets/deals/card87.avif",
    description: "A Small Dropshipping Store In The Maternity Niche. Total Revenue $100K+ | Total Net Profit $20K | Small Scale & Ready To Scale",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$112,783", icon: "revenue" },
      { label: "TTM Profit", value: "$23,420", icon: "profit" },
      { label: "Monthly Profit", value: "$7,806", icon: "monthly" },
      { label: "Site Age", value: "3 Months", icon: "age" },
      { label: "Asking Price", value: "$4,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.2x", icon: "multiple" }
    ],
    askingPrice: 4999,
    speakHref: "#book-a-call",
    viewHref: "/deals/87",
    businessOverview: {
      content:
        "Operating within the rapidly expanding health and wellness sector, this direct-to-consumer business focuses on one of Europe's largest and most persistent consumer health categories: back pain, muscle recovery, and at-home physical therapy. Built around premium recovery devices designed to help improve mobility and reduce everyday discomfort, the business generated more than $112K in revenue within just three months while maintaining a strong 21% profit margin. With validated demand across Germany, Austria, and Switzerland, an established acquisition strategy, and a streamlined operating model, the business is well positioned to capitalize on the growing consumer preference for convenient, non-invasive pain relief solutions.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was founded to serve a rapidly growing audience seeking practical alternatives to expensive clinical treatments and temporary pain management solutions. As more consumers looked for convenient ways to manage chronic back pain, muscle tension, and mobility issues from home, it became evident that many products on the market lacked both premium branding and consumer trust. This created an opportunity to build a specialist brand focused on quality, education, and delivering genuine value within an evergreen health category. Rather than relying on a single standalone product, the strategy was to establish a broader recovery brand capable of expanding into complementary wellness and rehabilitation products over time. Educational resources, bundled digital content, and strong customer messaging were incorporated from the outset to strengthen perceived value and improve customer confidence. By operating within a category supported by long-term demographic trends and growing health awareness, the business has established a solid foundation for continued expansion.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer eCommerce model driven by performance marketing and educational customer acquisition. Paid Meta advertising currently serves as the primary growth engine, with campaigns focused on demonstrating product benefits, explaining the causes of common pain conditions, and showcasing practical at-home recovery solutions. This problem-solving approach allows the business to attract highly motivated customers actively searching for effective pain relief products. Beyond new customer acquisition, the business has significant opportunities to increase lifetime customer value through email marketing, complementary recovery products, accessories, and future product launches targeting adjacent health concerns. Existing advertising assets, documented creative testing, and validated customer demand provide a scalable platform for growth, while additional acquisition channels such as Google Shopping offer clear potential to accelerate revenue further.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is driven by the owner's decision to focus on a larger business opportunity within the United States rather than any operational or financial concerns. Having successfully validated the product offering, supplier relationships, marketing strategy, and fulfillment systems, the owner believes the business is now ideally positioned for someone who can dedicate their full attention to scaling the next stage of growth. For a buyer, this represents an opportunity to acquire a business that has already moved beyond the high-risk startup phase. Proven advertising campaigns, established supplier partnerships, documented operating procedures, and strong early traction provide a solid foundation from which a new owner can focus on expanding marketing, broadening the product portfolio, and growing market share within the thriving at-home pain relief and recovery sector.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance Marketing Built Around Consumer Education & Problem-Solution Messaging",
        intro: "Customer acquisition is centered on educating consumers rather than relying on aggressive promotional campaigns. Marketing highlights the causes of everyday back pain, the advantages of at-home recovery, and the practical benefits of non-invasive therapy products, helping build trust before purchase. By addressing a widespread health concern with informative content and compelling product demonstrations, the business consistently attracts highly qualified customers across German-speaking markets.",
        bullets: [
          "Continuous testing of educational creatives, customer testimonials, and demonstration videos",
          "Meta advertising campaigns optimized through ongoing audience segmentation and performance analysis",
          "Extensive creative library with more than 60 proven advertising assets included in the sale",
          "Documented campaign structure and marketing processes that enable straightforward scaling"
        ],
        quote:
          "With validated advertising, proven creative concepts, and a customer acquisition strategy built around education and trust, the business offers a highly transferable growth engine that a new owner can expand with confidence.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Supplier Partnership & Streamlined Managed Fulfillment",
        intro: "The operational infrastructure has been designed to remain lean while delivering a dependable customer experience. Rather than managing inventory or warehouse operations internally, the business works with an experienced fulfillment partner that oversees sourcing, quality control, packing, and international shipping. This managed approach minimizes operational overhead while allowing the owner to focus almost entirely on marketing and business development.",
        bullets: [
          "Orders are automatically transmitted to the fulfillment partner following purchase",
          "Sourcing, quality inspections, packing, and shipping are managed through an established supplier relationship",
          "Approximately 400 units are readily available through the supplier to support ongoing order volume",
          "Customer support processes are documented and supported by standardized response templates"
        ],
        quote:
          "By combining a reliable fulfillment infrastructure with documented operating procedures and minimal day-to-day administration, the business provides a scalable, low-complexity operating model that can transition smoothly to new ownership while supporting future growth.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2026", revenue: "$35,292", expenses: "$26,831", netProfit: "$8,461" },
      { month: "May 2026", revenue: "$76,224", expenses: "$61,136", netProfit: "$15,088" },
      { month: "June 2026", revenue: "$1,267", expenses: "$1,396", netProfit: "-$129" }
    ],
    downloadfile: "/assets/deals/87PL-Jun-Ve.xlsx",
    heroTitle: "A Consumer Health Brand Serving the Growing At-Home Pain Relief Market",
    heroSubtitle: "Built Around Premium Products, Proven Customer Demand, and a Scalable Direct-to-Consumer Model",
  },
  {
    id: "84",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Spanish Brand Positioned in the High-Growth At-Home Beauty Market",
    coverImage: "/assets/deals/card84.jpg",
    description: "A 6 Month Old Beauty Store Selling The Hero Leg Shaver. Total Revenue $138K | Total Net Profit Exceeds $33K | Priced Incredibly Competitive",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$138,606", icon: "revenue" },
      { label: "TTM Profit", value: "$33,755", icon: "profit" },
      { label: "Monthly Profit", value: "$5,625", icon: "monthly" },
      { label: "Site Age", value: "6 Months", icon: "age" },
      { label: "Asking Price", value: "$22,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" }
    ],
    askingPrice: 22500,
    speakHref: "#book-a-call",
    viewHref: "/deals/84",
    businessOverview: {
      content:
        "A direct-to-consumer beauty brand operating within Spain's rapidly growing at-home beauty and personal care market. Built around a product category benefiting from strong consumer demand, repeat purchasing behaviour, and broad appeal, the business has generated more than $138K in revenue within its first six months while maintaining an impressive 24% profit margin. Combining efficient customer acquisition with a lean dropshipping model, the business has established reliable supplier relationships, streamlined operations, and a scalable marketing foundation. With opportunities to expand the product range, enter additional European markets, and diversify acquisition channels, the business is well positioned for continued long-term growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was launched to capitalize on the increasing shift toward convenient, at-home beauty solutions as consumers looked for alternatives to expensive salon treatments. Growing demand for self-care products that deliver professional-looking results from home created an attractive opportunity to build a focused eCommerce brand serving a large and engaged audience. Rather than becoming another general beauty retailer, the strategy was to establish a specialist brand within a clearly defined product category. Emphasis was placed on strong branding, customer trust, and a seamless shopping experience from the outset, creating a business capable of building long-term customer relationships rather than relying solely on one-time purchases. The result is a scalable brand positioned within a resilient consumer market supported by ongoing beauty trends and repeat demand.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer eCommerce model that combines performance marketing with customer retention initiatives. Customer acquisition is led primarily through Meta advertising, supported by organic social media activity, email marketing, SMS campaigns, and post-purchase upsell sequences designed to maximize customer lifetime value. The model has been built to scale efficiently through continuous creative testing, audience optimization, and data-driven advertising decisions. Beyond paid acquisition, there are multiple opportunities to increase average order value through complementary products, bundles, and retention campaigns, providing a diversified revenue engine capable of supporting sustained growth without materially increasing operational complexity.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owner has chosen to sell in order to focus on expanding into larger international opportunities that require greater time and capital commitments. The decision is strategic rather than performance-driven, with the business continuing to operate profitably and benefiting from established operational systems and supplier relationships. Having already validated the product, marketing strategy, and fulfillment model, the business is well positioned for its next stage of growth. A new owner can acquire an established operation with proven foundations and concentrate on scaling advertising, broadening the product offering, and expanding into new markets rather than building the business from the ground up.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Multi-Channel Customer Acquisition & Performance Marketing Strategy",
        intro: "The business has been built around a scalable customer acquisition system that prioritizes measurable growth over broad brand awareness. Paid social advertising acts as the primary growth engine, supported by organic social content, email marketing, SMS campaigns, and post-purchase optimization that work together to maximize the value of every customer acquired. Rather than depending on a single campaign or creative, performance is continuously improved through testing, audience refinement, and data-driven decision making.",
        bullets: [
          "Continuous testing of new advertising creatives, messaging angles, and promotional offers",
          "Meta advertising supported by organic social media, email automation, and SMS marketing",
          "Ongoing optimization of customer acquisition costs through performance analytics",
          "Upsell campaigns and retention flows designed to increase customer lifetime value and repeat purchasing"
        ],
        quote:
          "This diversified marketing framework provides a strong platform for scalable growth while giving a new owner multiple levers to improve both revenue and profitability over time.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean Operating Model with Reliable Supplier Infrastructure",
        intro: "The operational side of the business has been intentionally designed to remain lightweight, allowing the owner to focus on growth rather than logistics. Customer orders are automatically transmitted to an established supplier network that manages production, packing, and shipping directly to customers, eliminating the need for warehousing or inventory management. This asset-light structure keeps overhead low while making the business straightforward to operate and scale.",
        bullets: [
          "Orders are processed automatically through the online storefront",
          "Products are fulfilled on demand by long-standing supplier partners",
          "Shipping and order tracking are integrated into the fulfillment workflow",
          "Customer support processes are streamlined with established replacement and refund procedures"
        ],
        quote:
          "With dependable supplier relationships, minimal operational complexity, and a fulfillment model that scales alongside demand, the business offers an attractive balance of efficiency, profitability, and growth potential for a new owner.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jan 2026", revenue: "$496", expenses: "$533", netProfit: "-$37" },
      { month: "Feb 2026", revenue: "$1,472", expenses: "$922", netProfit: "$550" },
      { month: "Mar 2026", revenue: "$5,713", expenses: "$3,361", netProfit: "$2,352" },
      { month: "Apr 2026", revenue: "$31,224", expenses: "$23,656", netProfit: "$7,568" },
      { month: "May 2026", revenue: "$54,889", expenses: "$45,063", netProfit: "$9,826" },
      { month: "June 2026", revenue: "$44,812", expenses: "$31,316", netProfit: "$13,496" }
    ],
    downloadfile: "/assets/deals/84PL-Jun-San.xlsx",
    heroTitle: "A Spanish Brand Positioned in the High-Growth At-Home Beauty Market",
    heroSubtitle: "Premium Consumer Branding, Efficient Operations, and Clear Opportunities for Product Expansion",
  },
   {
    id: "83",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "A Premium Cookware Brand Capitalizing on the Shift Toward Healthier Home Cooking",
    coverImage: "/assets/deals/card83.jpg",
    description: "A 1+ Year Old Brand Selling Pots & Kitchen Accessories In The U.S. Lifetime Revenue Exceeds $1.7M | Total Net Profit $162K | Ready To Expand Markets & SKUs",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,623,724", icon: "revenue" },
      { label: "TTM Profit", value: "$161,036", icon: "profit" },
      { label: "Monthly Profit", value: "$13,419", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$89,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.6x", icon: "multiple" }
    ],
    askingPrice: 89999,
    speakHref: "#book-a-call",
    viewHref: "/deals/83",
    businessOverview: {
      content:
        "Operating within the premium home and kitchen sector, this direct-to-consumer cookware business has established itself in one of the fastest-growing segments of the consumer goods market: non-toxic, high-performance cookware. Built around premium titanium cookware that offers an alternative to traditional coated pans, the business has generated more than $1.62M in annual revenue while cultivating a loyal customer base that values quality, durability, and healthier cooking solutions. With strong branding, streamlined operations, and a differentiated product offering, the business is well positioned to capitalize on the continued shift toward premium kitchen products and wellness-focused consumer spending.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was founded in response to a growing awareness surrounding the materials used in everyday cookware and the increasing consumer demand for healthier alternatives. As conversations around PFAS, chemical coatings, and long-term product safety gained momentum, it became clear that many consumers were searching for cookware that offered both peace of mind and premium cooking performance. Existing alternatives often forced buyers to compromise between convenience, durability, and health-conscious materials, creating a compelling market opportunity. Rather than competing in the crowded low-cost cookware space, the focus was on building a premium brand centered around titanium cookware and long-term customer trust. Significant attention was invested in product quality, educational marketing, and premium brand positioning, creating a business that appeals to consumers willing to invest in higher-quality kitchen essentials. This strategy has established a strong foundation within a category benefiting from powerful long-term consumer trends and increasing demand for premium home products.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer eCommerce model that combines premium product positioning with performance-driven digital marketing. Customer acquisition is supported through paid advertising, educational content, and creative campaigns that communicate the advantages of titanium cookware, allowing the business to attract consumers actively seeking healthier and longer-lasting kitchen products. The premium nature of the product category also supports attractive average order values while reinforcing brand perception. Beyond initial customer acquisition, the business benefits from numerous opportunities to increase lifetime customer value through complementary kitchen products, accessory launches, bundled offers, and continued product innovation. With proven demand, an established customer database, and a scalable marketing framework already in place, the business is positioned to continue growing efficiently while expanding its presence within the premium cookware market.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell reflects the owner's desire to focus entirely on a separate coaching business rather than any concerns regarding the performance or outlook of the company. After successfully building the brand, establishing manufacturing partnerships, and developing the operational systems required to support growth, the owner believes the business has reached a stage where it would benefit from dedicated leadership focused solely on scaling the brand further. This represents a strategic transition rather than a distressed sale. The operational foundations, supplier relationships, branding assets, and customer acquisition systems have already been established, providing a new owner with an opportunity to acquire a proven business while concentrating their efforts on expanding marketing, introducing additional product lines, and accelerating growth within a premium consumer category.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Education-Led Customer Acquisition & Premium Brand Marketing",
        intro: "Customer acquisition is built around educating consumers rather than competing on price. Marketing focuses on the growing awareness of PFAS-free cooking, premium kitchen products, and the long-term advantages of titanium cookware, helping position the business as a trusted brand within an expanding health-conscious consumer category. Rather than relying solely on promotional offers, campaigns are designed to communicate product quality, durability, and the benefits of investing in premium cookware that lasts for years.",
        bullets: [
          "Educational advertising highlighting the advantages of titanium cookware over traditional coated alternatives",
          "Continuous production and testing of customer testimonials, recipe content, demonstrations, and user-generated creatives",
          "Performance marketing optimized through ongoing creative refinement and audience analysis",
          "Premium brand positioning that supports higher perceived value and strong purchase intent"
        ],
        quote:
          "By combining educational content with data-driven advertising, the business has developed a scalable acquisition framework capable of attracting high-quality customers while strengthening long-term brand equity.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Integrated Manufacturing Partnership & Asset-Light Operations",
        intro: "The operational infrastructure has been intentionally streamlined by working with a single long-term manufacturing partner that oversees production, custom branding, packaging, and order fulfillment. This integrated approach simplifies the supply chain, ensures consistent product quality, and minimizes operational complexity as the business grows. Because manufacturing and fulfillment are centralized, the owner can remain focused on strategic growth rather than day-to-day logistics.",
        bullets: [
          "Orders are automatically transmitted from the online storefront to the manufacturing partner",
          "Custom packaging and branded product presentation are produced within the same supply chain",
          "Products are picked, packed, and shipped directly to customers through established international logistics networks",
          "No inventory storage, warehousing, or internal fulfillment team required"
        ],
        quote:
          "This lean operating model provides exceptional scalability while maintaining consistent product quality, making the business straightforward to manage and well positioned for continued expansion under new ownership.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jul 2025", revenue: "$42,812", expenses: "$46,885", netProfit: "-$4,073" },
      { month: "Aug 2025", revenue: "$78,920", expenses: "$75,461", netProfit: "$3,459" },
      { month: "Sep 2025", revenue: "$96,599", expenses: "$98,407", netProfit: "-$1,808" },
      { month: "Oct 2025", revenue: "$87,625", expenses: "$99,698", netProfit: "-$12,073" },
      { month: "Nov 2025", revenue: "$102,825", expenses: "$94,182", netProfit: "$8,643" },
      { month: "Dec 2025", revenue: "$87,228", expenses: "$91,000", netProfit: "-$3,772" },
      { month: "Jan 2026", revenue: "$285,558", expenses: "$243,124", netProfit: "$42,434" },
      { month: "Feb 2026", revenue: "$145,663", expenses: "$146,890", netProfit: "-$1,227" },
      { month: "Mar 2026", revenue: "$302,736", expenses: "$263,541", netProfit: "$39,195" },
      { month: "Apr 2026", revenue: "$192,901", expenses: "$123,310", netProfit: "$69,591" },
      { month: "May 2026", revenue: "$87,313", expenses: "$77,785", netProfit: "$9,528" },
      { month: "June 2026", revenue: "$113,544", expenses: "$102,405", netProfit: "$11,139" }
    ],
    downloadfile: "/assets/deals/83PL-Jun-TC.xlsx",
    heroTitle: "A Premium Cookware Brand Capitalizing on the Shift Toward Healthier Home Cooking",
    heroSubtitle: "Positioned Within the Fast-Growing Non-Toxic Cookware Market",
  },
  {
    id: "79",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A High-Growth Antifungal Health Brand Built Around a Proven Consumer Need",
    coverImage: "/assets/deals/card79.jpg",
    description: "A 6 Month Old Fast Growing Health & Wellness Brand. Over $570k In Revenue Generated | Total Net Profit $125k | Over $70k Per Month In Subscription Revenue",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$669,617", icon: "revenue" },
      { label: "TTM Profit", value: "$159,048", icon: "profit" },
      { label: "Monthly Profit", value: "$22,721", icon: "monthly" },
      { label: "Site Age", value: "6 Months", icon: "age" },
      { label: "Asking Price", value: "$119,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.9x", icon: "multiple" }
    ],
    askingPrice: 119999,
    speakHref: "#book-a-call",
    viewHref: "/deals/79",
    businessOverview: {
      content:
        "Operating within the fast-growing antifungal skincare and personal care market, the business has established a premium direct-to-consumer brand focused on solving a common skin health concern through education-led marketing and high-quality products. In just six months, the company has generated more than $571K in revenue by combining a validated product offering with an efficient customer acquisition strategy and streamlined fulfillment model. Supported by local inventory, established supplier relationships, and a growing customer base, the business is well positioned to capture increasing consumer demand for specialised skincare solutions.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business originated after the founder identified a successful antifungal skincare concept overseas and recognised an opportunity to introduce a stronger, more trusted alternative to the French market. Rather than replicating an existing product, the focus was placed on creating a premium brand supported by clear educational content, professional presentation, and a customer experience designed to build confidence in a category where trust plays a critical role in purchasing decisions. From the outset, the objective was to establish a recognised consumer brand rather than compete solely on price. By investing in branding, product education, and conversion-focused marketing, the business successfully differentiated itself from generic alternatives while building a loyal customer base around a product that addresses an everyday consumer need. This foundation creates a platform that can support both product line expansion and international growth.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer model supported primarily by paid digital advertising and educational marketing. Customer acquisition focuses on helping consumers understand the underlying problem, explaining how the product works, and demonstrating its benefits through informative content that builds credibility before purchase. As awareness grows, customers are guided through a streamlined purchasing journey designed to maximise conversion while creating opportunities for repeat business. Future revenue can be expanded through subscription programmes, complementary skincare products, bundled offers, and enhanced lifecycle marketing. Combined with continued optimisation of advertising performance, the business has multiple avenues to increase both average customer value and long-term profitability.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owner has chosen to sell in order to concentrate on larger opportunities requiring greater time and capital allocation rather than because of any challenges within the business itself. The difficult work of validating the product, developing the brand, establishing supplier relationships, and building a profitable acquisition engine has already been completed, creating a business with proven commercial foundations. While the company continues to perform strongly, its next phase of growth will benefit from an owner prepared to increase marketing investment, broaden the product portfolio, and expand into new geographic markets. With established systems, local fulfillment infrastructure, and significant opportunities already identified, the business presents an attractive acquisition for an investor seeking a scalable brand within the rapidly growing specialist skincare sector.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Education-Led Customer Acquisition & Performance Marketing Framework",
        intro: "Growth is driven through a digital marketing strategy that prioritises consumer education before conversion. Rather than relying on promotional messaging alone, the business focuses on helping customers understand a common skin health concern, why traditional solutions often fall short, and how the product provides an effective alternative. This consultative approach has helped build trust, improve conversion rates, and differentiate the brand within a competitive health category. Customer acquisition is supported by ongoing creative testing, audience segmentation, and continuous optimisation of advertising performance. As winning campaigns are identified, budgets are increased methodically while new concepts are introduced to maintain efficiency and unlock additional scale.",
        bullets: [
          "Educational video content and testimonials establish credibility before purchase",
          "Continuous testing of creative concepts, customer pain points, and messaging angles",
          "Performance-based budget allocation focused on the highest-converting campaigns",
          "Existing acquisition framework can be expanded across additional products and international markets"
        ],
        quote:
          "By combining educational marketing with disciplined advertising optimisation, the business has developed a repeatable customer acquisition engine capable of supporting sustained long-term growth.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Local Inventory, Streamlined Logistics & Reliable Supply Infrastructure",
        intro: "The operational side of the business has been designed to provide customers with a dependable purchasing experience while requiring minimal day-to-day owner involvement. Inventory is held through an established third-party logistics partner within France, allowing orders to be processed quickly and dispatched efficiently without the need to manage warehousing internally. The supplier relationship has been refined over time and supports reliable manufacturing, inventory replenishment, and favourable purchasing terms. Once an order is placed, fulfillment, shipping, tracking updates, and returns are managed through integrated systems, creating a scalable operational framework that can accommodate significantly higher order volumes.",
        bullets: [
          "Inventory is stored locally through an established third-party logistics partner",
          "Customer orders are automatically picked, packed, and dispatched through integrated workflows",
          "Returns are processed efficiently, with eligible inventory returned to available stock",
          "Established supplier relationships support reliable production and straightforward inventory replenishment"
        ],
        quote:
          "With local inventory, automated fulfillment, and a mature supply chain already in place, the business combines operational efficiency with an excellent customer experience, allowing a new owner to focus on scaling revenue rather than managing logistics.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jan 2026", revenue: "$9,854", expenses: "$6,506", netProfit: "$3,348" },
      { month: "Feb 2026", revenue: "$18,493 ", expenses: "$15,481", netProfit: "$3,012" },
      { month: "Mar 2026", revenue: "$103,387", expenses: "$82,357", netProfit: "$21,030" },
      { month: "Apr 2026", revenue: "$147,554", expenses: "$121,872", netProfit: "$25,682" },
      { month: "May 2026", revenue: "$170,209", expenses: "$128,887", netProfit: "$41,322" },
      { month: "June 2026", revenue: "$121,823", expenses: "$91,409", netProfit: "$30,414" },
      { month: "Jul 2026", revenue: "$98,297", expenses: "$64,057", netProfit: "$34,240" },
    ],
    downloadfile: "/assets/deals/79PL-Jul-Nal.xlsx",
    heroTitle: "A High-Growth Antifungal Health Brand Built Around a Proven Consumer Need",
    heroSubtitle: "Validated Product-Market Fit, Strong Operational Foundations, and Attractive Repeat Purchase Revenue",
  },
   {
    id: "73",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A High-Margin Wellness Brand Serving the Growing Gut Health Market",
    coverImage: "/assets/deals/card73.jpg",
    description: "A 1 Year 8 Month Old Health Supplement Store Selling In The U.S Market. Total Revenue Exceeds $600k | Total Net Profit $200k+ | Now Running Low Scale With $7k MRR",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$308,562", icon: "revenue" },
      { label: "TTM Profit", value: "$139,672", icon: "profit" },
      { label: "Monthly Profit", value: "$11,639", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$28,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.2x", icon: "multiple" }
    ],
    askingPrice: 28500,
    speakHref: "#book-a-call",
    viewHref: "/deals/73",
    businessOverview: {
      content:
        "This direct-to-consumer wellness company operates within the fast-growing digestive health and nutritional supplement market. Focused on products designed to support gut health, digestive wellbeing, and everyday wellness, the brand has generated over $308,000 in revenue while maintaining healthy profit margins. Unlike many consumer product categories that experience seasonal fluctuations, the business serves a wellness sector driven by consistent consumer demand and repeat purchasing habits. Supported by established fulfillment operations, a substantial customer base, and products that align with long-term health trends, the company is well positioned to continue scaling through a variety of customer acquisition channels.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was established in response to a growing shift in consumer behaviour toward preventative health and wellness. As awareness of digestive health, gut microbiome function, and overall wellbeing increased, consumers began actively seeking natural solutions that could complement their health goals outside traditional medical channels. Despite the growing interest in this category, many competitors offered largely undifferentiated products with limited brand identity or educational support. Rather than operating as a general supplement retailer, the business was intentionally built around a specific customer demographic facing a clearly defined challenge. By narrowing its focus, the brand developed more compelling messaging, attracted higher-quality customers, and built trust within a niche that continues to experience increasing mainstream adoption. As category awareness expanded, the business benefited from both rising market demand and strong repeat purchase behaviour, creating the foundation for a highly scalable and efficient ecommerce operation.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The company generates revenue through a direct-to-consumer ecommerce model that combines paid advertising, customer retention strategies, and educational wellness content. New customers are primarily acquired through digital marketing channels where health-conscious consumers actively research solutions, preventative products, and wellness information. Marketing activities centre on highlighting product benefits through informative content, customer testimonials, and targeted advertising campaigns aimed at highly relevant audiences. The business also benefits from recurring customer demand, allowing many buyers to make repeat purchases beyond their initial order. Future growth is supported through ongoing optimisation of creative assets, offer testing, email marketing initiatives, and expansion into new audience segments. Additional upside opportunities include introducing subscription options, launching complementary products, strengthening retention programs, and increasing investment in proven acquisition channels. Together, these elements create a business model that balances efficient customer acquisition with strong lifetime customer value.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The owner is pursuing a sale in order to focus on other business interests and personal commitments, rather than due to any operational challenges or limitations within the company. The business already has established supplier relationships, fulfillment processes, customer acquisition systems, and operational infrastructure in place, enabling it to run efficiently with relatively minimal day-to-day oversight. While the company remains profitable and stable, there is significant potential for further growth through increased advertising investment, broader product expansion, and enhanced customer retention strategies. Rather than personally leading the next phase of development, the owner has elected to transfer the business to a buyer who can dedicate the necessary time, resources, and attention to unlocking its full potential. With proven systems, strong operational foundations, and exposure to a market supported by long-term consumer demand, the business represents an attractive acquisition opportunity for investors or operators seeking a scalable brand within the wellness sector.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Education-Based Customer Acquisition & Consumer Wellness Marketing System",
        intro: "Customer growth is driven through a combination of educational content, direct-response advertising, and targeted customer research. Rather than relying solely on promotional messaging, the business focuses on reaching consumers actively seeking solutions related to digestive wellness, gut health, and overall wellbeing. Marketing campaigns are built around identifying customer concerns, communicating product benefits clearly, and continuously refining messaging based on performance data.",
        bullets: [
          "Ongoing testing of educational creatives, customer testimonials, and problem-awareness content",
          "Multiple marketing angles targeting wellness-conscious consumers at different stages of awareness",
          "Advertising budgets allocated toward campaigns demonstrating the strongest acquisition efficiency",
          "New creative concepts introduced regularly to improve engagement and expand audience reach"
        ],
        quote:
          "This approach allows the business to consistently attract qualified customers while building a scalable acquisition framework that can evolve alongside changing consumer trends and platform dynamics.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Streamlined Logistics Network & Low-Overhead Operational Infrastructure",
        intro: "The operational side of the business has been structured for efficiency, allowing the majority of fulfillment activities to occur behind the scenes with minimal day-to-day management. Products are stored, processed, and shipped through an established fulfillment partner, creating a reliable system capable of supporting ongoing sales volume without requiring internal warehousing or logistics oversight.",
        bullets: [
          "Customers purchase directly through the branded online storefront",
          "Inventory is managed through dedicated fulfillment and logistics facilities",
          "Order processing, packing, shipment coordination, and tracking updates are handled externally"
        ],
        quote:
          "By combining outsourced fulfillment with established supplier relationships, the business maintains a lean operational model while delivering a consistent customer experience. Existing logistics workflows and fulfillment infrastructure provide a straightforward transition for a new owner while supporting future growth without significant increases in operational complexity.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jun 2025", revenue: "$64,846", expenses: "$35,652", netProfit: "$29,194" },
      { month: "Jul 2025", revenue: "$55,910", expenses: "$37,538", netProfit: "$18,372" },
      { month: "Aug 2025", revenue: "$43,529", expenses: "$24,421", netProfit: "$19,108" },
      { month: "Sep 2025", revenue: "$34,011", expenses: "$14,698", netProfit: "$19,313" },
      { month: "Oct 2025", revenue: "$27,169", expenses: "$12,568", netProfit: "$14,601" },
      { month: "Nov 2025", revenue: "$18,076", expenses: "$7,976", netProfit: "$10,100" },
      { month: "Dec 2025", revenue: "$14,115", expenses: "$5,123", netProfit: "$8,992" },
      { month: "Jan 2026", revenue: "$10,614", expenses: "$4,105", netProfit: "$6,509" },
      { month: "Feb 2026", revenue: "$8,318", expenses: "$3,333", netProfit: "$4,985" },
      { month: "Mar 2026", revenue: "$9,209", expenses: "$5,228", netProfit: "$3,981" },
      { month: "Apr 2026", revenue: "$12,143", expenses: "$8,793", netProfit: "$3,350" },
      { month: "May 2026", revenue: "$10,622", expenses: "$9,455", netProfit: "$1,167" }
    ],
    downloadfile: "/assets/deals/73PL-May-Bl.xlsx",
    heroTitle: "A High-Margin Wellness Brand Serving the Growing Gut Health Market",
    heroSubtitle: "Recurring Demand, Proven Customer Acquisition, and Strong Consumer Awareness",
  },
   {
    id: "72",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "A Modern Kitchenware Brand Capitalizing on Lifestyle Trends",
    coverImage: "/assets/deals/card72.jpg",
    description: "A 7 Month Old Store Selling Pots & Pans In The Spanish Market. Total Revenue Exceeds $340k, Total Net Profit Exceeds $70k | Ready For Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$340,260", icon: "revenue" },
      { label: "TTM Profit", value: "$71,248", icon: "profit" },
      { label: "Monthly Profit", value: "$10,178", icon: "monthly" },
      { label: "Site Age", value: "7 Months", icon: "age" },
      { label: "Asking Price", value: "$22,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.3x", icon: "multiple" }
    ],
    askingPrice: 22500,
    speakHref: "#book-a-call",
    viewHref: "/deals/72",
    businessOverview: {
      content:
        "A direct-to-consumer cookware brand operating within the rapidly expanding premium kitchen and healthy living market. Built around high-quality cookware designed for consumers seeking safer, more modern alternatives to traditional kitchen products, the business has generated more than $340K in revenue by combining premium positioning with effective direct-response marketing. As awareness around non-toxic cooking materials continues to grow, the brand has established itself within a category benefiting from strong consumer education, increasing demand, and broad household appeal. With automated operations, proven acquisition channels, and a product category suited to repeat purchases and expansion, the business is positioned for continued growth across Spain and wider European markets.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was launched after identifying a significant shift in consumer purchasing behavior within the cookware industry. More consumers were becoming conscious of the materials used in their kitchens and actively seeking products that aligned with healthier lifestyles, yet many existing brands lacked modern branding, strong online marketing, or direct-to-consumer accessibility. This created an opportunity to build a brand that combined premium cookware with a message centered around quality, health, and everyday usability. Rather than entering a crowded general home goods market, the strategy focused on serving a specific audience already looking for better alternatives. Early testing revealed strong product-market fit and positive customer response, validating the demand for premium cookware positioned around health-conscious living. As traction increased, the business evolved into a scalable eCommerce operation capable of expanding beyond individual products into a broader kitchen and lifestyle ecosystem.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer model supported primarily by Meta advertising, Google Ads, and retention-focused email marketing. Customer acquisition centers around educating consumers on product benefits while highlighting the advantages of premium cookware through targeted creative campaigns and conversion-focused sales funnels. This combination allows the business to attract both impulse buyers and high-intent customers actively researching cookware solutions. Growth is supported by ongoing creative testing, audience refinement, and funnel optimization. Once profitable campaigns are identified, advertising budgets can be scaled efficiently to increase volume while maintaining healthy margins. Additional revenue opportunities exist through product bundles, kitchen accessory cross-sells, email retention campaigns, and future category expansion. The model benefits from a broad consumer audience, repeat purchasing behavior, and multiple channels capable of supporting long-term growth.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is being driven by the owner's desire to focus resources and operational attention on other business interests rather than any limitation within the brand itself. Considerable effort has already gone into establishing supplier relationships, fulfillment systems, marketing infrastructure, and market validation, creating a strong foundation for future expansion. However, unlocking the next stage of growth will require a level of focus and execution that the current owner is unable to dedicate while managing multiple ventures. Several clear opportunities remain available, including increased advertising investment, broader product offerings, stronger retention initiatives, and expansion into additional European markets. Rather than allowing growth to progress at a slower pace, the decision has been made to transition ownership to someone positioned to fully capitalize on the brand's momentum. With proven demand, automated operations, and an attractive market backdrop, the business offers a compelling platform for a buyer seeking a scalable eCommerce opportunity with substantial upside.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Multi-Channel Acquisition Engine & Conversion-Focused Growth Strategy",
        intro: "Customer acquisition is built around a combination of paid media, search intent traffic, and retention marketing, creating a diversified framework for scalable growth. Rather than depending on a single source of customers, the business leverages multiple acquisition channels that work together to consistently generate sales while reducing reliance on any one platform.",
        bullets: [
          "Continuous testing of new advertising creatives, hooks, and product angles",
          "Meta campaigns optimized around health-conscious and home-focused audiences",
          "Google Ads targeting high-intent consumers actively researching cookware solutions",
          "Winning campaigns scaled aggressively while weaker performers are replaced quickly"
        ],
        quote:
          "This structure creates a more resilient customer acquisition system, allowing the business to capture demand across multiple touchpoints while maintaining flexibility as advertising trends evolve.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated Dropshipping Infrastructure & Scalable Supplier Network",
        intro: "Operations are designed to remain highly efficient, with fulfillment managed through an established sourcing and logistics partner. The backend infrastructure automates much of the order flow, allowing the business to operate without the complexity of inventory storage, warehousing, or large staffing requirements.",
        bullets: [
          "Customers place orders directly through the branded online storefront",
          "Order information is automatically transmitted through integrated fulfillment systems",
          "Sourcing, packaging, quality checks, and shipping are coordinated externally"
        ],
        quote:
          "The current model prioritizes scalability and operational simplicity, enabling growth without significant increases in overhead. Established supplier relationships, automated workflows, and a proven logistics structure allow the business to maintain efficiency while providing a straightforward transition for a new owner looking to scale customer acquisition rather than manage operations.",
      },
    },
    keyFinancialMetrics: [
      { month: "Nov 2025", revenue: "$1,946", expenses: "$1,385", netProfit: "$561" },
      { month: "Dec 2025", revenue: "$21,642", expenses: "$15,850", netProfit: "$5,792" },
      { month: "Jan 2026", revenue: "$132,800", expenses: "$97,230", netProfit: "$35,570" },
      { month: "Feb 2026", revenue: "$86,078", expenses: "$66,514", netProfit: "$19,564" },
      { month: "Mar 2026", revenue: "$32,636", expenses: "$29,680", netProfit: "$2,956" },
      { month: "Apr 2026", revenue: "$28,973", expenses: "$25,989", netProfit: "$2,984" },
      { month: "May 2026", revenue: "$36,185", expenses: "$32,364", netProfit: "$3,821" }
    ],
    downloadfile: "/assets/deals/72PL-May-Zen.xlsx",
    heroTitle: "A Modern Kitchenware Brand Capitalizing on Lifestyle Trends",
    heroSubtitle: "Proven Demand, Strong Margins, and Significant Growth Potential",
  },
  {
    id: "71",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "A High-Growth Relationship Brand With Proven Demand",
    coverImage: "/assets/deals/card71.jpg",
    description: "An 8 Month Old U.S Brand Selling Sexual Pillows | Total Revenue $1.2M With A NET Profit Of $145k+ | Ready To Be Scaled Into New Verticals",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,295,754", icon: "revenue" },
      { label: "TTM Profit", value: "$146,619", icon: "profit" },
      { label: "Monthly Profit", value: "$18,327", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Asking Price", value: "$84,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.5x", icon: "multiple" },
    ],
    askingPrice: 84999,
    speakHref: "#book-a-call",
    viewHref: "/deals/71",
    businessOverview: {
      content:
        "A direct-to-consumer relationship wellness brand operating within the growing intimacy, comfort, and couples lifestyle market. Built around a highly differentiated product that addresses a common need among couples, the business has generated more than $1.29M in revenue by combining strong emotional appeal with highly effective direct-response marketing. Unlike trend-driven consumer products, the offering benefits from broad demographic relevance, strong gifting potential, and a value proposition that is easy to demonstrate through content. With established supplier relationships, proven acquisition channels, and a product category supported by ongoing consumer demand, the business is well-positioned for continued growth across major English-speaking markets.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business originated from recognizing a gap between traditional bedroom accessories and the growing demand for products designed to improve comfort, connection, and overall relationship experiences. While consumers were increasingly open to investing in products that enhanced quality of life, many available solutions lacked strong branding, modern positioning, or broad mainstream appeal. This created an opportunity to introduce a product that could be marketed in a more approachable, relatable, and consumer-friendly way. Rather than competing in a crowded commodity category, the brand focused on solving a specific problem through a product that delivers an immediate and easily understood benefit. Early customer feedback and advertising performance quickly validated demand, demonstrating strong resonance across a wide audience. As momentum grew, the business evolved from a single-product concept into a scalable eCommerce operation with clear opportunities for additional product development, customer retention, and category expansion.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated primarily through a direct-to-consumer acquisition model driven by paid social advertising, influencer-style content, and conversion-focused landing pages. Customer acquisition centers around highly visual demonstrations and emotional messaging, allowing the product's benefits to be communicated quickly and effectively across digital channels. The business has achieved strong performance by continuously testing creative concepts, audience segments, and marketing angles to identify scalable campaigns. Once winning creatives are identified, advertising spend is increased systematically while maintaining profitability targets. Additional revenue opportunities exist through product bundles, upsells, complementary accessories, and retention-focused email marketing. Because the product appeals to a broad consumer audience and performs particularly well in visual advertising environments, the business benefits from multiple customer acquisition pathways and significant room for continued scaling.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is driven by the founder's personal circumstances rather than any deterioration in business performance. Following health-related challenges that reduced the time available for day-to-day involvement, the business has not received the level of strategic focus required to fully capitalize on its growth opportunities. Despite this, the underlying fundamentals remain strong, including proven demand, established supplier relationships, validated marketing systems, and a substantial customer base. The business has already completed much of the difficult groundwork required to build a successful consumer brand, creating a platform with meaningful upside for a new owner. Several expansion opportunities remain available, including increased creative output, broader international reach, enhanced retention initiatives, and additional product launches. Rather than allowing growth to remain constrained by limited owner involvement, the decision has been made to transition the business to someone positioned to dedicate the resources and attention needed to unlock its next stage of growth.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Emotion-Led Marketing System & Scalable Customer Acquisition Framework",
        intro: "Customer growth is driven through a direct-response advertising model built around emotional storytelling, product demonstrations, and highly relatable consumer pain points. Rather than relying on a single advertising angle, the business continuously tests new messaging, creative formats, and audience segments to identify the most effective pathways to purchase. This approach has enabled the brand to reach a broad consumer base while maintaining flexibility as platform trends and customer behavior evolve.",
        bullets: [
          "Ongoing rollout of fresh UGC creatives, testimonials, and demonstration content",
          "Multiple marketing angles focused on comfort, connection, gifting, and relationship enhancement",
          "Advertising spend allocated toward campaigns producing the strongest conversion performance",
          "Underperforming creatives reviewed quickly and replaced with new testing concepts"
        ],
        quote:
          "This framework allows the business to consistently uncover new customer segments while creating a repeatable acquisition engine capable of supporting continued growth across multiple channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Inventory Management & Partner-Led Fulfillment Infrastructure",
        intro: "The operational backend has been designed to remain efficient and largely hands-off, with inventory management and order fulfillment coordinated through a trusted fulfillment partner. Products are manufactured, stored, and dispatched through an established supply chain, allowing customer orders to be processed quickly without requiring significant owner involvement.",
        bullets: [
          "Customers purchase directly through the branded online storefront",
          "Inventory is maintained within the fulfillment partner's warehouse network",
          "Orders are picked, packed, and shipped through established fulfillment systems"
        ],
        quote:
          "The current structure combines operational simplicity with reliable order execution, allowing the business to maintain consistent customer service while minimizing day-to-day management requirements. Existing supplier relationships, branded packaging, and proven fulfillment processes provide a smooth transition path for a new owner while supporting future scale without substantial infrastructure investment.",
      },
    },
    keyFinancialMetrics: [
      { month: "Oct 2025", revenue: "$41,796", expenses: "$31,159", netProfit: "$10,637" },
      { month: "Nov 2025", revenue: "$126,817", expenses: "$100,812", netProfit: "$26,005" },
      { month: "Dec 2025", revenue: "$229,488", expenses: "$189,854", netProfit: "$39,634" },
      { month: "Jan 2026", revenue: "$212,488", expenses: "$180,015", netProfit: "$32,473" },
      { month: "Feb 2026", revenue: "$195,808", expenses: "$177,656", netProfit: "$18,152" },
      { month: "Mar 2026", revenue: "$161,781", expenses: "$155,011", netProfit: "$6,770" },
      { month: "Apr 2026", revenue: "$159,612", expenses: "$151,428", netProfit: "$8,184" },
      { month: "May 2026", revenue: "$167,964", expenses: "$163,200", netProfit: "$4,764" }
    ],
    downloadfile: "/assets/deals/71PL-May-LA.xlsx",
    heroTitle: "A High-Growth Relationship Brand With Proven Demand",
    heroSubtitle: "Established and Validated Product, High-Converting Creatives, and Significant Growth Potential",
  },
  {
    id: "68",
    recentlySold: true,
    platform: "Shopify",
    niche: "Automotive",
    title: "A Scalable Automotive Care Brand Built Around a Problem-Solution Product",
    coverImage: "/assets/deals/card68.jpg",
    description: "A 9+ Month Old Automotive Store Selling Restoration Products. Total Revenue Exceeds $270k With A Net Profit of $ 70k+ | Ready To Be Scaled Again",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$281,076", icon: "revenue" },
      { label: "TTM Profit", value: "$72,988", icon: "profit" },
      { label: "Monthly Profit", value: "$7,298", icon: "monthly" },
      { label: "Site Age", value: "10 Months", icon: "age" },
      { label: "Asking Price", value: "$24,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.3x", icon: "multiple" },
    ],
    askingPrice: 24999,
    speakHref: "#book-a-call",
    viewHref: "/deals/68",
    businessOverview: {
      content:
        "A direct-to-consumer restoration and maintenance brand operating within the broad leather care and surface repair market. Built around a simple solution that helps consumers restore the appearance of worn or damaged leather, the business has generated more than $278K in revenue by addressing a common problem faced by homeowners, vehicle owners, and consumers with premium personal goods. The product’s appeal stems from its ease of use, affordability, and ability to deliver visible results without professional intervention. With a branded product, established fulfillment systems, and a broad addressable market spanning multiple consumer categories, the business is positioned for continued expansion through both customer acquisition and product line growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business originated from a straightforward observation: millions of consumers own leather products, yet many believe visible scratches, scuffs, and wear are either permanent or expensive to repair. Existing solutions often required technical knowledge, specialized tools, or professional services that were inconvenient and costly for the average customer. This created an opportunity to simplify the restoration process and make leather care more accessible to a wider audience. Rather than competing in a crowded general home-care category, the brand was developed around solving a highly specific problem with a product that could demonstrate clear results quickly. By removing complexity and focusing on convenience, the business gained traction among consumers looking for practical alternatives to replacement or professional repair. As demand expanded across furniture, automotive interiors, handbags, footwear, and other leather goods, the opportunity evolved into a scalable direct-to-consumer brand capable of serving multiple customer segments through a single core solution.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business generates revenue through a direct-response eCommerce model driven primarily by digital advertising and conversion-focused marketing. Customer acquisition centers around visual demonstrations that showcase the product’s effectiveness, making it particularly well suited to paid social channels where before-and-after transformations capture attention and encourage engagement. Marketing efforts focus on continuously testing new creative concepts, customer pain points, and application use cases to uncover profitable audiences. Once successful campaigns are identified, advertising spend can be scaled efficiently due to the product’s broad applicability across several consumer markets. Additional opportunities exist through geographic expansion, complementary leather maintenance products, bundled offers, and customer retention initiatives. The straightforward value proposition allows for rapid consumer understanding, while the versatility of the product creates multiple acquisition angles that support long-term scalability without requiring a complex operational structure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is motivated by the owner’s broader business priorities rather than any limitations within the brand itself. As the founder continues to operate several eCommerce businesses simultaneously, available time and attention have become increasingly focused on other projects. Although the business remains profitable and supported by validated demand, its future growth would benefit from a more dedicated operational focus and a stronger commitment to scaling customer acquisition. Rather than allowing the business to remain a secondary priority, the decision has been made to transition ownership to someone better positioned to capitalize on the opportunities already identified. The foundation is already established through a proven product, prepaid inventory, branded packaging, and reliable supplier relationships. With additional attention directed toward creative development, market expansion, and audience diversification—particularly within automotive and furniture-related segments—the business has clear potential to grow substantially beyond its current scale.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Problem-Solution Marketing Engine & Scalable Customer Acquisition Framework",
        intro: "Customer acquisition is built around demonstrating a highly relatable consumer problem and showcasing a simple, visual solution through direct-response advertising. Rather than relying on brand awareness alone, the business focuses on educational and demonstration-based content that highlights product effectiveness across multiple use cases. This approach allows new audiences to be reached consistently while creating a repeatable framework for scaling profitable campaigns.",
        bullets: [
          "Continuous testing of new demonstration creatives and before-and-after concepts",
          "Multiple customer angles targeting furniture owners, vehicle owners, and leather goods users",
          "Advertising budgets allocated toward campaigns producing the strongest conversion metrics",
          "Underperforming creatives identified quickly and replaced with new testing iterations",
        ],
        quote:
          "This structure enables the business to remain agile across changing advertising environments while maintaining a predictable and scalable customer acquisition process capable of supporting long-term growth.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated Supplier Fulfillment & Low-Overhead Operational Infrastructure",
        intro: "The operational model has been designed for efficiency, simplicity, and minimal day-to-day management. Products are sourced through an established manufacturing and fulfillment partner in China, with systems already in place to process and ship orders directly to customers across key international markets.",
        bullets: [
          "Customers purchase directly through the branded online storefront",
          "Orders are automatically transmitted into the supplier fulfillment system",
          "Picking, packing, and shipping operations are managed externally",
        ],
        quote:
          "The current setup eliminates the need for warehousing, inventory handling, or complex logistics management while maintaining a branded customer experience through customized packaging and presentation. Established supplier relationships, prepaid inventory, and streamlined fulfillment processes allow the business to operate with low overhead, strong scalability, and a smooth transition path for a new owner seeking a highly efficient eCommerce operation.",
      },
    },
    keyFinancialMetrics: [
      { month: "Aug 2025", revenue: "$689", expenses: "$1,147", netProfit: "-$458" },
      { month: "Sep 2025", revenue: "$6,371", expenses: "$4,696", netProfit: "$1,675" },
      { month: "Oct 2025", revenue: "$5,882", expenses: "$6,256", netProfit: "-$374" },
      { month: "Nov 2025", revenue: "$26,747", expenses: "$18,612", netProfit: "$8,135" },
      { month: "Dec 2025", revenue: "$81,576", expenses: "$61,844", netProfit: "$19,732" },
      { month: "Jan 2026", revenue: "$72,607", expenses: "$50,688", netProfit: "$21,919" },
      { month: "Feb 2026", revenue: "$12,993", expenses: "$11,530", netProfit: "$1,463" },
      { month: "Mar 2026", revenue: "$49,164", expenses: "$30,854", netProfit: "$18,310" },
      { month: "Apr 2026", revenue: "$22,325", expenses: "$19,729", netProfit: "$2,596" },
      { month: "May 2026", revenue: "$2,722", expenses: "$2732", netProfit: "-$10" }
    ],
    downloadfile: "/assets/deals/68PL-May-Hei.xlsx",
    heroTitle: "A Scalable Automotive Care Brand Built Around a Problem-Solution Product",
    heroSubtitle: "Simple Product, Proven Demand, and Scalable Customer Acquisition Across Multiple Markets",
  },
  {
    id: "67",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Periodontal Health Brand Built Around Persistent Oral Care Challenges",
    coverImage: "/assets/deals/card67.jpg",
    description: "A 1+ Year Old Teeth Whitening & Accessories Brand. Total Revenue $770k+ | Total Net Profit $99k | $50k MRR From Monthly Subscriptions",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$776,738", icon: "revenue" },
      { label: "TTM Profit", value: "$99,789", icon: "profit" },
      { label: "Monthly Profit", value: "$8,315", icon: "monthly" },
      { label: "Site Age", value: "1 Year", icon: "age" },
      { label: "Asking Price", value: "$69,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" },
    ],
    askingPrice: 69999,
    speakHref: "#book-a-call",
    viewHref: "/deals/67",
    businessOverview: {
      content:
        "A direct-to-consumer oral health brand operating within the specialized periodontal care segment, a category supported by consistent consumer demand and long-term health-driven purchasing behavior. Built around a targeted solution for receding gums and gum health management, the business has generated more than $776K in revenue by combining educational marketing, strong problem-awareness positioning, and a highly engaged customer base. Unlike broad oral care brands competing across crowded product categories, the business serves a specific audience actively searching for solutions to ongoing oral health concerns. With established supplier relationships, delegated operational systems, and multiple opportunities for product line expansion, the business is positioned for continued growth within a niche that remains significantly underserved.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand was created after identifying a substantial disconnect between consumer demand and the solutions available within the periodontal health market. Millions of consumers experience gum recession and related oral health concerns, yet many existing products lacked specialization, innovation, or meaningful brand trust. Through extensive market research, supplier collaboration, and direct conversations with potential customers, it became evident that there was an opportunity to build a business focused specifically on serving this audience rather than competing within the broader oral care industry. From the beginning, the objective extended beyond launching a single product. The vision was to establish a dedicated periodontal health brand capable of supporting consumers through different stages of their oral health journey. Significant effort was invested into formulation research, supplier partnerships, and customer education to create a more focused solution for a highly specific problem. As customer demand validated the concept, the business evolved into a scalable operation with strong positioning, growing brand recognition, and substantial room for future category expansion.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business generates revenue through a direct-to-consumer acquisition model supported primarily by Google Ads and Meta advertising. Customer acquisition benefits from exceptionally high purchase intent, with many consumers actively searching for answers related to receding gums, periodontal disease, and gum health improvement. Marketing efforts focus on educational messaging, customer awareness, and solution-oriented content designed to connect directly with individuals already seeking alternatives within the category. Beyond front-end customer acquisition, additional revenue is generated through retention-focused systems managed by specialized email marketing infrastructure. The business is also well positioned to expand average order value and customer lifetime value through subscriptions, treatment bundles, replenishment programs, and complementary oral health products. Because the category addresses an ongoing consumer concern rather than a short-term trend, the model benefits from durable demand and multiple opportunities for recurring revenue growth over time.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is being driven by the scale of the opportunity ahead rather than any challenges with the business itself. Considerable groundwork has already been completed, including product development, supplier integration, fulfillment infrastructure, customer support systems, and market validation. While the business continues to perform successfully, the founder recognizes that unlocking the next stage of growth will require additional resources, operational focus, and strategic execution beyond their current priorities. Several expansion initiatives have already been identified, including broader product development, faster domestic fulfillment capabilities, larger inventory deployment, enhanced creative production, and more aggressive customer acquisition efforts. Rather than attempting to pursue these opportunities alongside other commitments, the founder believes the business is better suited to an owner capable of dedicating full attention to its continued growth. With a proven product, established systems, prepaid inventory, and a differentiated position within a growing healthcare niche, the business offers a strong foundation for a buyer looking to scale an already validated brand.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Education-Led Customer Acquisition System & Performance Marketing Infrastructure",
        intro: "Growth is driven through a customer acquisition strategy centered on education, awareness, and solution-focused marketing. Rather than relying on impulse purchases or trend-based demand, the business targets consumers actively searching for answers to ongoing oral health concerns. Marketing efforts focus on communicating product benefits clearly, building trust through educational content, and continuously refining campaigns based on customer behavior and performance data.",
        bullets: [
          "Ongoing development of new educational creatives and customer-focused messaging",
          "Multiple acquisition angles targeting gum health, oral wellness, and preventative care audiences",
          "Advertising spend concentrated on campaigns demonstrating the strongest customer acquisition efficiency",
          "Low-performing creatives and audience segments reviewed regularly and optimized rapidly",
        ],
        quote:
          "This framework allows the business to capitalize on consistent consumer demand while maintaining a scalable acquisition engine capable of supporting long-term growth across multiple marketing channels.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Inventory Position & Delegated Fulfillment Infrastructure",
        intro: "The operational backend has been built to maximize efficiency while minimizing owner involvement. Inventory is managed through an experienced sourcing and fulfillment partner, with prepaid stock already secured and systems in place to support ongoing order volume. Orders flow directly from the storefront into the fulfillment platform, creating a streamlined process that requires very little manual oversight.",
        bullets: [
          "Customers place orders directly through the branded eCommerce storefront",
          "Orders automatically sync into the fulfillment network for processing",
          "Inventory storage, order preparation, and shipment management are handled externally",
        ],
        quote:
          "The current structure combines prepaid inventory, automated order processing, and delegated fulfillment into a highly efficient operating model. Existing supplier relationships, warehouse infrastructure, and fulfillment systems provide a strong foundation for scale while reducing operational complexity. As a result, the business remains lean, easy to manage, and well-positioned for a seamless ownership transition while supporting future growth initiatives such as domestic warehousing and expanded inventory deployment.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jun 2025", revenue: "$4,351", expenses: "$5,229", netProfit: "-$878" },
      { month: "Jul 2025", revenue: "$5,738", expenses: "$5,412", netProfit: "$326" },
      { month: "Aug 2025", revenue: "$16,785", expenses: "$13,041", netProfit: "-$3,744" },
      { month: "Sep 2025", revenue: "$29,943", expenses: "$22,893", netProfit: "$7,050" },
      { month: "Oct 2025", revenue: "$76,726", expenses: "$66,807", netProfit: "$9,919" },
      { month: "Nov 2025", revenue: "$89,370", expenses: "$76,385", netProfit: "$12,985" },
      { month: "Dec 2025", revenue: "$73,012", expenses: "$57,788", netProfit: "$15,224" },
      { month: "Jan 2026", revenue: "$48,056", expenses: "$35,373", netProfit: "$12,683" },
      { month: "Feb 2026", revenue: "$36,974", expenses: "$33,339", netProfit: "$3,635" },
      { month: "Mar 2026", revenue: "$168,904", expenses: "$160,620 ", netProfit: "$8,284" },
      { month: "Apr 2026", revenue: "$154,014", expenses: "$138,687", netProfit: "$15,327" },
      { month: "May 2026", revenue: "$72,865", expenses: "$61,375", netProfit: "$11,490" }
    ],
    downloadfile: "/assets/deals/67PL-May-GS.xlsx",
    heroTitle: "A Periodontal Health Brand Built Around Persistent Oral Care Challenges",
    heroSubtitle: "Educational Marketing, Strong Consumer Intent, and Expansion Potential Across Oral Care Categories",
  },
  {
    id: "64",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Premium Watch Accessory Brand Built for the Modern Enthusiast",
    coverImage: "/assets/deals/card64.jpg",
    description: "A 1.5 Year Old Luxury Watch Case Accessory Brand | Lifetime Revenue $2.8M | Lifetime Net Profit $700k+ | Selling Due To Time Commitment & Other New Ventures",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$2,458,904", icon: "revenue" },
      { label: "TTM Profit", value: "$590,365", icon: "profit" },
      { label: "Monthly Profit", value: "$49,197", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$275,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.4x", icon: "multiple" },
    ],
    askingPrice: 275000,
    speakHref: "#book-a-call",
    viewHref: "/deals/64",
    businessOverview: {
      content:
        "A premium direct-to-consumer accessories brand operating within the growing watch, travel, and lifestyle category. Built around a compact luxury watch storage product designed for portability and presentation, the business has generated more than $2.45M in revenue by combining strong visual branding with highly profitable direct-response marketing. The product appeals to a broad demographic of watch enthusiasts, collectors, and gift buyers, benefiting from both functional utility and lifestyle-driven demand. With strong margins, lightweight operations, and a highly scalable fulfillment structure already in place, the business is positioned for continued expansion across both direct-to-consumer and retail channels.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand originated from identifying a clear gap within the watch accessories market, where many existing storage solutions lacked portability, modern design, or premium presentation. Frequent travel and everyday carry use cases exposed a demand for a more compact, aesthetically refined alternative that could protect watches without the bulk associated with traditional storage cases. Rather than competing solely on price, the business was intentionally positioned around perceived quality, elevated branding, and customer experience. Additional details such as premium packaging, travel pouches, and branded accessories helped separate the product from lower-end marketplace competitors and reinforced a stronger luxury feel. As watches and lifestyle accessories became increasingly popular among younger demographics through fashion culture and social media, the opportunity expanded beyond a simple utility product into a broader lifestyle-oriented accessories brand with strong gifting appeal and repeat customer potential.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated primarily through a direct-response eCommerce acquisition model powered by paid social advertising across Meta platforms. Customer acquisition focuses heavily on creative testing, where different visual concepts, hooks, and lifestyle angles are continuously deployed to identify high-performing campaigns and scalable audiences. Once profitable creatives are identified, advertising spend is scaled efficiently while maintaining strong contribution margins due to the product’s low landed cost and high perceived value. Additional upside exists through product bundling, upsells, gifting offers, and future category expansion into adjacent watch and travel accessories. The highly visual nature of the niche also creates strong performance across short-form content and influencer-style marketing, supporting scalable customer acquisition without requiring a large operational structure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based primarily on the founder’s need to concentrate resources and operational focus toward another business operating within a different category. While the brand continues to perform strongly and maintains healthy profitability, it is no longer receiving the level of strategic attention required to fully capitalize on its remaining growth opportunities. The watch and lifestyle accessories market continues to expand globally, particularly among younger consumers entering the enthusiast and collector space. With stronger focus placed on creative scaling, wholesale relationships, product expansion, and additional acquisition channels, the business has the potential to grow substantially beyond its current size. Rather than limiting that upside through divided attention, the founder has chosen to transition the business to a new owner positioned to continue scaling the brand with dedicated focus and long-term vision.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Driven Creative Scaling & Customer Acquisition System",
        intro: "Customer acquisition is centered around a high-efficiency advertising framework designed to continuously identify, optimize, and scale profitable creatives. Rather than relying on a small number of ads, the business maintains an active testing pipeline built around rapid iteration, performance analysis, and constant creative refreshes to sustain momentum across paid channels.",
        bullets: [
          "Continuous launch of new lifestyle-focused creatives and ad concepts",
          "Multiple positioning angles targeting gifting, travel, luxury, and collector audiences",
          "Budgets aggressively allocated toward campaigns producing strongest ROAS",
          "Underperforming creatives paused quickly to maintain operational efficiency",
        ],
        quote:
          "This approach allows the business to remain highly adaptive within a trend-sensitive consumer category while building a more consistent and scalable customer acquisition engine over time.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean Supplier Infrastructure & Streamlined Fulfillment System",
        intro: "The operational backend is intentionally structured for simplicity, scalability, and strong margin retention. Fulfillment is managed through established supplier relationships in China, with production, packaging, and shipping systems already optimized to support ongoing order volume efficiently.",
        bullets: [
          "Customers place orders directly through the online storefront",
          "Fulfillment requests are coordinated directly with the supplier network",
          "Packaging, inserts, and shipping logistics are handled externally",
        ],
        quote:
          "The current setup minimizes operational overhead while maintaining a premium customer experience through branded packaging and presentation-focused fulfillment. Strong supplier relationships and low production costs allow the business to maintain healthy margins while remaining operationally lightweight. As a result, the model is highly scalable, easy to manage, and positioned for smooth transition to a new owner without requiring a large internal team or warehousing infrastructure.",
      },
    },
    keyFinancialMetrics: [
      { month: "May 2025", revenue: "$192,220", expenses: "$164,238", netProfit: "$27,982" },
      { month: "Jun 2025", revenue: "$114,030", expenses: "$80,948", netProfit: "$33,082" },
      { month: "Jul 2025", revenue: "$175,754", expenses: "$108,466", netProfit: "$67,288" },
      { month: "Aug 2025", revenue: "$180,219", expenses: "$118,900", netProfit: "$61,319" },
      { month: "Sep 2025", revenue: "$162,094", expenses: "$119,795", netProfit: "$42,299" },
      { month: "Oct 2025", revenue: "$204,646", expenses: "$166,972", netProfit: "$37,674" },
      { month: "Nov 2025", revenue: "$385,521", expenses: "$284,101", netProfit: "$101,420" },
      { month: "Dec 2025", revenue: "$531,525", expenses: "$396,705", netProfit: "$134,820" },
      { month: "Jan 2026", revenue: "$182,216", expenses: "$164,943", netProfit: "$17,273" },
      { month: "Feb 2026", revenue: "$134,779", expenses: "$110,143", netProfit: "$24,636" },
      { month: "Mar 2026", revenue: "$102,082", expenses: "$81,420", netProfit: "$20,662" },
      { month: "Apr 2026", revenue: "$93,818", expenses: "$71,908", netProfit: "$21,910" },
    ],
    downloadfile: "/assets/deals/64PL-Apr-AV.xlsx",
    heroTitle: "A Premium Watch Accessory Brand Built for the Modern Enthusiast",
    heroSubtitle: "High-Converting Creative Strategy, Strong Branding, and Expanding Market Demand",
  },
   {
    id: "63",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Fast-Scaling Women’s Apparel Brand Built Around Comfort",
    coverImage: "/assets/deals/card63.jpg",
    description: "A 5 Month Old Store Selling Everyday Comfort Bras | Total Revenue Exceeds $150k USD | Total Net Profit $40k+ | Scaling Well In May & Ready To Expand",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$159,749", icon: "revenue" },
      { label: "TTM Profit", value: "$43,073", icon: "profit" },
      { label: "Monthly Profit", value: "$10,768", icon: "monthly" },
      { label: "Site Age", value: "4+ Months", icon: "age" },
      { label: "Asking Price", value: "$55,000", icon: "asking" },
      { label: "Profit Multiple", value: "1.3x", icon: "multiple" },
    ],
    askingPrice: 55000,
    speakHref: "#book-a-call",
    viewHref: "/deals/63",
    businessOverview: {
      content:
        "A direct-to-consumer women’s apparel brand positioned within the fast-growing comfortwear and everyday essentials category. Built around a highly marketable apparel product designed to combine comfort, convenience, and everyday versatility, the business has generated over $159K in revenue within just four months through effective direct-response advertising and lean operational execution. The brand benefits from broad consumer appeal, strong conversion performance across paid social channels, and a product category naturally aligned with repeat purchasing behavior. With lightweight operations, healthy margins, and scalable supplier systems already established, the business is well-positioned for continued growth within the women’s lifestyle and apparel market.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was launched after identifying strong consumer response toward apparel products that blend comfort, practicality, and flattering everyday wear into a single offering. As casualwear and comfort-focused fashion continued gaining momentum across social media and eCommerce, it became clear that consumers were actively searching for products that solved functional pain points without sacrificing appearance or convenience. Early product testing revealed particularly strong engagement from audiences responding to comfort-first positioning and visually demonstrative advertising creatives. Rather than building a broad fashion catalog immediately, the strategy focused on validating a single high-performing product capable of scaling efficiently through paid media. This allowed the brand to move quickly, optimize creatives aggressively, and establish traction without operational complexity. As performance improved, the opportunity expanded beyond a simple apparel test into the foundation for a broader comfortwear-focused brand with long-term expansion potential across adjacent categories and repeat customer segments.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated primarily through a direct-response eCommerce acquisition model powered by paid social advertising across Meta platforms. Customer acquisition is heavily driven by creative testing, where multiple hooks, ad formats, and messaging angles are continuously deployed to identify top-performing campaigns and profitable audience segments. Once strong-performing creatives are identified, advertising spend is scaled systematically to maximize return while maintaining operational efficiency. The product’s strong visual appeal and broad market relevance make it highly effective within short-form and feed-based advertising environments, allowing the business to convert efficiently without requiring complex education or lengthy sales funnels. Additional upside exists through offer optimization, bundle strategies, upsells, and landing page improvements designed to increase average order value and conversion rates. Overall, the business combines simple operations with scalable customer acquisition infrastructure in a category supported by ongoing consumer demand.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is driven primarily by the owner’s limited available bandwidth rather than any issues related to the business itself. While the store has demonstrated strong early performance and profitable unit economics, scaling it further would require significantly more attention toward creative production, advertising expansion, and operational optimization than the current owner is able to commit due to involvement in other ventures. The business already operates with validated products, established supplier systems, and proven advertising data, but the founder believes its long-term upside remains substantially underutilized. With stronger focus placed on scaling creatives, improving funnels, and expanding customer acquisition efforts, the brand has the potential to grow well beyond its current level. Rather than allowing growth momentum to slow because of divided priorities, the decision has been made to transition the business to a new owner positioned to fully capitalize on the opportunity and continue scaling the brand aggressively",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Customer Acquisition & Scalable Advertising Framework",
        intro: "Customer growth is driven through an active performance marketing system focused on rapid creative testing, optimization, and scaling. Rather than depending on a limited set of winning ads, the business continuously introduces fresh concepts, hooks, and visual formats designed to quickly identify profitable opportunities and sustain advertising momentum across paid channels.",
        bullets: [
          "Ongoing rollout of new comfortwear-focused creatives and ad variations",
          "Multiple messaging angles targeting convenience, comfort, confidence, and lifestyle appeal",
          "Advertising spend concentrated toward campaigns generating strongest returns",
          "Weak-performing creatives identified early and removed to protect efficiency",
        ],
        quote:
          "This structure enables the business to remain highly responsive within a fast-moving consumer category while building a more durable and repeatable acquisition engine capable of supporting long-term scale.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated Supplier Fulfillment & Low-Overhead Operations",
        intro: "The operational side of the business is intentionally streamlined to reduce complexity and maintain flexibility. Orders are automatically synced directly from Shopify into the supplier fulfillment system, allowing products to be processed and shipped with minimal manual involvement from the owner.",
        bullets: [
          "Customers complete purchases directly through the online storefront",
          "Orders are automatically routed to the connected supplier system",
          "Fulfillment, shipping, and logistics coordination are handled externally",
        ],
        quote:
          "Communication with the supplier is maintained through an organized group channel, keeping fulfillment coordination simple and efficient while allowing invoicing to remain flexible through periodic consolidated payments. Because inventory is not held locally, the business avoids warehousing costs, inventory risk, and operational bottlenecks. The result is a lean, highly scalable structure that can be managed efficiently by a single operator while remaining easy for a new owner to transition and expand.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jan 2026", revenue: "$11,538", expenses: "$8,875", netProfit: "$2,663" },
      { month: "Feb 2026", revenue: "$49,522", expenses: "$32,724", netProfit: "$16,798" },
      { month: "Mar 2026", revenue: "$57,186", expenses: "$44,939", netProfit: "$12,247" },
      { month: "Apr 2026", revenue: "$41,503", expenses: "$30,138", netProfit: "$11,365" },
    ],
    downloadfile: "/assets/deals/63PL-Apr-Com.xlsx",
    heroTitle: "A Fast-Scaling Women’s Apparel Brand Built Around Comfort",
    heroSubtitle: "Proven Product-Market Fit, Efficient Customer Acquisition, and Scalable Infrastructure",
  },
  {
    id: "62",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "An Intimate Grooming Brand With Strong Market Validation",
    coverImage: "/assets/deals/card62.jpg",
    description: "A 1 Year Old Beauty Brand In The Female Shaving Niche. Total Revenue Generated $700k+ | Total Net Profit $82k+ | Steady Growth & Ready For Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$719,208", icon: "revenue" },
      { label: "TTM Profit", value: "$82,034 ", icon: "profit" },
      { label: "Monthly Profit", value: "$6,836", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$89,999", icon: "asking" },
      { label: "Profit Multiple", value: "1.1x", icon: "multiple" },
    ],
    askingPrice: 89999,
    speakHref: "#book-a-call",
    viewHref: "/deals/62",
    businessOverview: {
      content:
        "A direct-to-consumer women’s intimate wellness brand positioned within one of the fastest-growing segments of the personal care market. Built around a premium grooming product designed specifically for female comfort and convenience, the business has generated over $719K in revenue by combining strong consumer demand with highly effective direct-response advertising. The brand benefits from clear positioning, broad market relevance, and a product category driven by repeat consumer behavior rather than short-term trends. With streamlined systems already in place and a growing customer base across the UK and Europe, the business is well-positioned for continued expansion into a broader self-care ecosystem.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was originally launched after identifying a major shift in consumer behavior within the intimate care category. Female grooming and personal wellness products were rapidly transitioning from functional purchases into premium lifestyle-driven products, yet many existing options still lacked quality branding, thoughtful positioning, and customer trust. Rather than competing as another generic grooming product, the strategy focused on building a more modern and elevated brand around comfort, confidence, and self-care. Early customer response validated the concept quickly, particularly around recurring pain points such as irritation, discomfort, and dissatisfaction with disposable alternatives. As traction grew, the opportunity expanded beyond a single hero product into the foundation for a much broader intimate wellness brand capable of supporting additional categories, repeat purchases, and long-term customer retention.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates through a scalable direct-response acquisition model, with the majority of revenue generated through Meta advertising across Facebook and Instagram. Customer acquisition is driven by ongoing creative testing, where multiple hooks, formats, and messaging angles are continuously deployed to identify the strongest-performing campaigns. Once profitable creatives are identified, campaigns are scaled aggressively while maintaining efficiency through ongoing optimization. Additional revenue is supported through retention systems already built into the backend, including Klaviyo email flows, abandoned checkout recovery, and subscription infrastructure. The category also lends itself well to strong customer lifetime value due to its repeat-use nature and expansion potential into adjacent products. Overall, the business combines high-converting acquisition with long-term brand-building opportunities in a category with durable consumer demand.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on a change in strategic focus rather than any weakness in the business itself. While the brand continues to perform well and operates with validated demand, the founder has committed to another large-scale opportunity that requires full-time involvement alongside experienced operators in a different market. As a result, the business is no longer receiving the level of focus needed to maximize its full growth potential. With stronger attention toward creative expansion, product development, and additional acquisition channels, the brand could scale substantially beyond its current position. Rather than slowing momentum through divided priorities, the decision has been made to transition the business to a new owner who can fully dedicate the resources and operational focus required to continue building the brand at scale.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Focused Acquisition Engine & Scalable Growth Infrastructure",
        intro: "Customer growth is driven through an aggressive creative testing framework built around continuous optimization and rapid market feedback. Rather than depending on a limited number of winning ads, the business operates with a constant flow of new concepts, hooks, and creative iterations designed to uncover scalable opportunities quickly.",
        bullets: [
          "Consistent rollout of new UGC concepts and ad variations",
          "Multiple positioning angles targeting different customer pain points",
          "Advertising budgets scaled toward creatives showing strongest efficiency",
          "Weak-performing campaigns identified and removed early to preserve margins",
        ],
        quote:
          "This structure allows the brand to remain adaptable within a fast-evolving consumer category while creating a more stable and repeatable acquisition system capable of supporting long-term growth.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Integrated Supplier Network & Streamlined Order Management",
        intro: "Operations are supported through an established fulfillment relationship in China, with systems already in place to manage the full post-purchase workflow efficiently. Orders sync directly from Shopify into the supplier’s fulfillment system, reducing operational friction and minimizing manual involvement.",
        bullets: [
          "Customers purchase directly through the branded storefront",
          "Orders are automatically routed into the integrated fulfillment system",
          "Packaging, processing, and shipping are coordinated externally",
        ],
        quote:
          "The current setup combines the flexibility of a lean operational model with the customer experience of a more established direct-to-consumer brand. Branded packaging and reliable fulfillment timelines help reinforce trust while keeping overhead low. As a result, the business remains highly scalable, operationally efficient, and easy for a new owner to manage or expand without requiring a large internal team.",
      },
    },
    keyFinancialMetrics: [
      { month: "May 2025", revenue: "$12,755", expenses: "$10,910", netProfit: "$1,845" },
      { month: "Jun 2025", revenue: "$60,271", expenses: "$41,177", netProfit: "$19,094" },
      { month: "Jul 2025", revenue: "$55,200", expenses: "$46,207", netProfit: "$8,993" },
      { month: "Aug 2025", revenue: "$56,537", expenses: "$51,711", netProfit: "$4,826" },
      { month: "Sep 2025", revenue: "$9,045", expenses: "$12,655", netProfit: "-$3,610" },
      { month: "Oct 2025", revenue: "$18,834", expenses: "$14,372", netProfit: "$4,462" },
      { month: "Nov 2025", revenue: "$49,506", expenses: "$45,105", netProfit: "$4,401" },
      { month: "Dec 2025", revenue: "$66,591", expenses: "$52,431", netProfit: "$14,160" },
      { month: "Jan 2026", revenue: "$125,972", expenses: "$116,969", netProfit: "$9,003" },
      { month: "Feb 2026", revenue: "$92,477", expenses: "$85,999", netProfit: "$6,478" },
      { month: "Mar 2026", revenue: "$77,792", expenses: "$75,649", netProfit: "$2,143" },
      { month: "Apr 2026", revenue: "$94,228", expenses: "$83,989", netProfit: "$10,239" },
    ],
    downloadfile: "/assets/deals/62PL-Apr-Elu.xlsx",
    heroTitle: "An Intimate Grooming Brand With Strong Market Validation",
    heroSubtitle: "Premium Positioning, Strong Customer Retention, and High-Performing Direct Response Marketing",
  },
  {
    id: "61",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Scalable Pain Relief Brand Solving a High-Demand Problem",
    coverImage: "/assets/deals/card61.jpg",
    description:
      "A 5 Month Old Health Brand Selling Back Discomfort Product. Over $200k+ Revenue Generated, Net Profit Exceeds $40k| Ready To Scale",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$217,212", icon: "revenue" },
      { label: "TTM Profit", value: "$41,757", icon: "profit" },
      { label: "Monthly Profit", value: "$10,439", icon: "monthly" },
      { label: "Site Age", value: "4 Months", icon: "age" },
      { label: "Asking Price", value: "$39,999", icon: "asking" },
      { label: "Profit Multiple", value: "1x", icon: "multiple" },
    ],
    askingPrice: 39999,
    speakHref: "#book-a-call",
    viewHref: "/deals/61",
    businessOverview: {
      content:
        "A direct-to-consumer wellness brand built around a high-demand product in the pain relief and recovery space. The business has generated over $217K in revenue by addressing a widespread and recurring problem—chronic back and nerve pain—through a practical, at-home solution. What began as a targeted product test quickly expanded as the offer demonstrated strong appeal across multiple customer groups, including individuals dealing with sciatica, muscle tension, and general mobility issues. This ability to position the product across several use cases has created a flexible and scalable marketing foundation. With steady performance and a lean operational setup, the business represents a validated entry point into a large, evergreen health market.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was created after identifying a consistent gap in the pain relief market—many existing solutions focus on temporary relief rather than addressing the underlying muscular causes of discomfort. Through research and testing, EMS (electrical muscle stimulation) technology stood out as a more targeted and effective approach. By combining this technology with strong problem-solution marketing, the product quickly resonated with consumers looking for a convenient and accessible alternative to traditional treatments. Early campaign performance validated demand, allowing the business to scale beyond its initial niche. The result is a product built around real customer pain points, repeat usability, and strong mass-market relevance.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates on a direct-response eCommerce model, with revenue primarily driven through paid social acquisition on Meta (Facebook and Instagram). Campaigns are structured around testing a wide range of creatives and messaging angles to identify what drives the strongest response from the target audience. Once high-performing campaigns are identified, budgets are scaled efficiently to drive consistent growth. The simplicity of the offer supports strong conversion rates, while additional levers such as bundles and offer optimization provide incremental upside. This model allows for rapid iteration, efficient scaling, and reliable performance without requiring complex infrastructure.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on recognizing the brand’s growth potential relative to the current owner’s experience level in scaling. While the business has achieved strong early traction, further expansion would benefit from more advanced execution across creative strategy, paid acquisition, and multi-channel growth. Rather than limiting the business’s trajectory, the owner has chosen to pass it on to someone better equipped to scale it aggressively. This creates a clear opportunity for a new owner to step into a proven, revenue-generating operation and unlock its full potential through more focused execution and strategic investment.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Data-Driven Creative Testing & Scalable Growth System",
        intro: "Customer acquisition is driven by a rapid, results-focused testing framework built to uncover and scale high-performing campaigns efficiently:",
        bullets: [
          "Consistent rollout of new ad creatives and concepts",
          "Multiple messaging angles targeting different pain points and audiences",
          "Budget quickly reallocated toward top-performing campaigns",
          "Weak-performing ads paused early to maintain efficiency",
        ],
        quote:
          "This system creates a dynamic and adaptable acquisition engine, allowing the business to sustain stable performance while minimizing reliance on one-off winning campaigns or unpredictable spikes.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Streamlined Supplier Integration & Fast Order Execution",
        intro: "Operations are supported by a dedicated supplier and agent setup that manages the full fulfillment process with speed and reliability. Order flow:",
        bullets: [
          "Customer places order through the online store",
          "Order is transmitted directly to the agent/supplier",
          "Product is processed, packed, and shipped to the end customer",
        ],
        quote:
          "This structure removes the need for in-house logistics, reduces operational complexity, and allows the business to remain lean. The result is an efficient, scalable system that can be managed with minimal oversight and transferred seamlessly to a new owner.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jan 2026", revenue: "$25,991", expenses: "$18,518", netProfit: "7,473" },
      { month: "Feb 2026", revenue: "$33,628", expenses: "$26,769", netProfit: "6,859" },
      { month: "Mar 2026", revenue: "$85,394", expenses: "$68,563", netProfit: "$16,831" },
      { month: "Apr 2026", revenue: "$72,199", expenses: "$61,605", netProfit: "$10,594" },
    ],
    downloadfile: "/assets/deals/61PL-Apr-Sly.xlsx",
    heroTitle: "A Scalable Pain Relief Brand Solving a High-Demand Problem",
    heroSubtitle: "Validated Product, Strong Direct-Response Performance, and Broad Consumer Appeal",
  },
    {
    id: "58",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A High-Converting Health Supplements Targeting Pain Points",
    coverImage: "/assets/deals/card58.jpg",
    description:
      "A 1+ Year Old Health & Wellness Subscription Brand. Total Revenue $400k+ | Total Net Profit $40k+ | Monthly Recurring Subscriptions Of $20k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$408,769", icon: "revenue" },
      { label: "TTM Profit", value: "$43,512", icon: "profit" },
      { label: "Monthly Profit", value: "$3,626", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: " $36,750", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" },
    ],
    askingPrice: 36750,
    speakHref: "#book-a-call",
    viewHref: "/deals/58",
    businessOverview: {
      content:
        "A direct-to-consumer supplement brand positioned within the high-demand digestive and liver health market, built around a single, repeat-use product with strong consumer relevance. The business has generated over $400K in revenue by combining clear problem-solution positioning with efficient paid acquisition. Its advantage lies in simplicity and focus—one core product, a defined target customer, and a model that can be scaled without adding operational complexity. The backend is lean, adaptable, and built to support fast testing and growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was launched after identifying a consistent gap in the digestive health space, where many consumers were actively seeking solutions but remained dissatisfied with existing options. Rather than competing broadly, the strategy was to introduce a product that addressed ongoing, everyday health concerns in a way that encouraged continued use. This created an opportunity to build around repeat consumption rather than one-time purchases. By focusing on real customer pain points and positioning the product as part of a daily routine, the brand was structured to benefit from retention, subscriptions, and long-term customer value from the outset.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The revenue model is centered on a straightforward but highly adaptable acquisition system. Traffic is primarily generated through paid social campaigns, where multiple creative variations are tested to uncover the most effective messaging. Once performance is identified, campaigns are scaled to drive consistent growth. This approach allows the business to remain flexible, continuously adjusting to audience behavior and platform dynamics. Additional demand is captured through search-based channels, creating a balanced funnel that combines discovery-driven traffic with high-intent conversions.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The sale is driven by a shift in focus rather than any underlying weakness in the business. While the product has proven demand and the systems are in place, the current owner is prioritizing other opportunities that require greater attention and resources. As a result, the business has not been pushed to its full potential. With increased focus—particularly in creative development and campaign scaling—there is clear room for growth. This presents a compelling opportunity for a new owner to take over an already functioning operation and elevate it to the next level.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Driven Growth & Scaling Engine",
        intro: "Customer acquisition is powered by a fast-moving creative system designed to constantly evolve with market response. Instead of relying on a single angle, the business runs a continuous pipeline of new concepts, allowing it to quickly identify what connects and double down on it.",
        bullets: [
          "Consistent rollout of new creatives and testing cycles",
          "Multiple positioning angles targeting different customer motivations",
          "Budget concentrated on campaigns showing clear traction",
          "Inefficient spend removed quickly to maintain performance",
        ],
        quote:
          "This structure keeps the brand responsive to trends and audience shifts, resulting in a more stable and repeatable growth pattern rather than unpredictable bursts.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Low-Overhead, Supplier-Led Operations",
        intro: "The operational side is built for simplicity, with a trusted supplier handling the full post-purchase workflow. From order processing to final delivery, the system runs with minimal involvement required.",
        bullets: [
          "Customers complete purchases directly through the storefront",
          "Orders are instantly routed to the supplier for processing",
          "Production, packing, and shipping are fully managed externally",
        ],
        quote:
          "By removing the need for in-house inventory or logistics, the business maintains flexibility while keeping costs low. The result is an efficient, easy-to-run model that can be scaled or handed over without operational friction.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$1,315", expenses: "$2,142", netProfit: "-$827" },
      { month: "May 2025", revenue: "$15,486", expenses: "$16,926", netProfit: "-$1,440" },
      { month: "Jun 2025", revenue: "$36,399", expenses: " $37,222", netProfit: "-$823" },
      { month: "Jul 2025", revenue: "$24,524", expenses: "$27,759", netProfit: "-$3,235" },
      { month: "Aug 2025", revenue: "$41,475", expenses: "$41,075", netProfit: "$400" },
      { month: "Sep 2025", revenue: "$66,982", expenses: "$57,472", netProfit: "$9,510" },
      { month: "Oct 2025", revenue: "$36,915", expenses: "$26,917", netProfit: "$9,998" },
      { month: "Nov 2025", revenue: "$61,442", expenses: "$57,372", netProfit: "$4,070" },
      { month: "Dec 2025", revenue: "$44,288", expenses: "$34,268", netProfit: "$10,020" },
      { month: "Jan 2026", revenue: "$33,015", expenses: "$24,295", netProfit: "$8,720" },
      { month: "Feb 2026", revenue: "$22,963", expenses: "$18,508", netProfit: "$4,455" },
      { month: "Mar 2026", revenue: "$23,965", expenses: "$21,301", netProfit: "$2,664" },
    ],
    downloadfile: "/assets/deals/58PL-Mar-NEL.xlsx",
    heroTitle: "A High-Converting Health Supplements Targeting Pain Points",
    heroSubtitle: "Repeat Purchase Behavior, Validated Demand and Efficient Acquisition Funnel",
  },
  {
    id: "57",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Fast-Growing Lash Brand Driven With Strong Demand",
    coverImage: "/assets/deals/card57.jpg",
    description:
      "A 2+ Year Old Beauty Brand | Lifetime Revenue Exceeds $1.2M USD | Lifetime Profit $150k USD | Recurring Revenue Subscribers | 45,000 Customer List",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$267,785", icon: "revenue" },
      { label: "TTM Profit", value: "$12,032", icon: "profit" },
      { label: "Monthly Profit", value: "$1,002", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$24,999", icon: "asking" },
      { label: "Profit Multiple", value: "2.0x", icon: "multiple" },
    ],
    askingPrice: 24999,
    speakHref: "#book-a-call",
    viewHref: "/deals/57",
    businessOverview: {
      content:
        "A performance-driven beauty eCommerce brand built around a single, highly marketable product in the lash and appearance enhancement space. The business has generated over $267K in revenue by combining simple product positioning with effective direct-response marketing. Its strength lies in clarity—one core offer, one clear outcome, and a model that is easy to scale without operational complexity. The infrastructure is lean, efficient, and designed for rapid iteration and growth.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The opportunity came from observing how aggressively beauty products—especially those tied to visible transformation—were gaining traction across social platforms. Rather than building a broad catalog, the focus was to capitalize on a single product that could be marketed through strong visual storytelling and outcome-based messaging. This created a setup where demand could be validated quickly, and messaging could evolve based on real-time feedback from the market.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a straightforward acquisition and conversion system. Traffic is driven primarily through paid social campaigns, where creatives are continuously tested to identify what resonates most with the target audience. Winning variations are then scaled, allowing for efficient growth without overcomplicating the strategy. Search traffic is captured through Google Ads, reinforcing the funnel by targeting users with existing purchase intent.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The business is being sold as a result of shifting priorities rather than performance limitations. While the foundation is proven and the product has demonstrated demand, the current owner has chosen not to actively scale the operation further. This creates a gap between current performance and potential, offering a buyer the chance to step in and drive growth with focused execution and renewed marketing intensity.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Led Creative Testing & Scaling System",
        intro: "Customer acquisition is driven by a dynamic, test-and-scale approach built for speed and adaptability. Rather than relying on a single winning angle, the strategy focuses on continuously feeding new creatives into the system and rapidly identifying what resonates.",
        bullets: [
          "Ongoing creative iteration and testing cycles",
          "Diverse messaging angles targeting multiple pain points",
          "Aggressive scaling of top-performing campaigns",
          "Fast cut-off of underperforming spend",
        ],
        quote:
          "This approach allows the business to stay aligned with trends and audience behavior, creating a more durable and repeatable growth model instead of relying on short-lived spikes.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Supplier-Managed Infrastructure",
        intro: "Operations are streamlined through a trusted supplier network that handles the entire post-purchase process. From inventory management to final delivery, the backend is designed to run with minimal friction.",
        bullets: [
          "Orders are placed directly by customers through the store",
          "Fulfilment is automatically triggered and processed",
          "Supplier manages production, packing, and shipping",
        ],
        quote:
          "This setup removes the need for warehousing, reduces operational overhead, and keeps the business highly flexible. The result is a low-complexity system that can be easily managed, scaled, or transferred to a new owner without disruption.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$33,371", expenses: "$37,701", netProfit: "-$4,330" },
      { month: "May 2025", revenue: "$22,879", expenses: "$25,194", netProfit: "-$2,315" },
      { month: "Jun 2025", revenue: "$16,500", expenses: "$14,325", netProfit: "$2,175" },
      { month: "Jul 2025", revenue: "$28,099", expenses: "$24,760", netProfit: "$3,339" },
      { month: "Aug 2025", revenue: "$32,736", expenses: "$28,989", netProfit: "$3,747" },
      { month: "Sep 2025", revenue: "$17,806", expenses: "$17,768", netProfit: "$38" },
      { month: "Oct 2025", revenue: "$18,166", expenses: "$17,144", netProfit: "$1,022" },
      { month: "Nov 2025", revenue: "$14,332", expenses: "$14,858", netProfit: "-$526" },
      { month: "Dec 2025", revenue: "$15,863", expenses: "$15,115", netProfit: "$748" },
      { month: "Jan 2026", revenue: "$17,875", expenses: "$18,821", netProfit: "-$946" },
      { month: "Feb 2026", revenue: "$26,178", expenses: "$23,916", netProfit: "$2,262" },
      { month: "Mar 2026", revenue: "$23,980", expenses: "$17,162", netProfit: "$6,818" },
    ],
    downloadfile: "/assets/deals/57PL-Mar-Lash.xlsx",
    heroTitle: "A Fast-Growing Lash Brand Driven With Strong Demand",
    heroSubtitle: "Validated Products, High-Converting Creatives, and Consistent Demand Signals",
  },
  {
    id: "55",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A High-Margin Health Brand for Underserved French Market",
    coverImage: "/assets/deals/card55.jpg",
    description:
      "A 1+ Year Old Health Store Operating In The French Market. Over $1.5M In Revenue With $400k+ Net Profit. Buyer Will Need New Ad Account To Run It",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,280,406", icon: "revenue" },
      { label: "TTM Profit", value: "$387,900", icon: "profit" },
      { label: "Monthly Profit", value: "$32,325", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$44,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.1x", icon: "multiple" },
    ],
    askingPrice: 44999,
    speakHref: "#book-a-call",
    viewHref: "/deals/55",
    businessOverview: {
      content:
        "A direct-to-consumer health brand operating within a high-demand, problem-solving niche in the French market. Built around a focused product offering with clear utility, the business leverages strong direct-response marketing and streamlined infrastructure to drive consistent sales. Over the trailing period, it has generated significant revenue and profit while maintaining lean operations and minimal logistical complexity—positioning it as a highly efficient, scalable digital asset.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was created to bridge the gap between professional-grade solutions and everyday consumer accessibility. While demand for effective at-home health solutions continues to rise, many offerings remain either overpriced, overly complex, or poorly positioned. This presented an opportunity to introduce a simplified, results-driven product supported by clear messaging and strong market alignment. The brand was built with scalability in mind—prioritizing conversion, usability, and repeat demand from the outset.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates on a direct-response e-commerce model, where revenue is driven primarily through paid acquisition. Traffic is generated through Meta platforms, with a structured approach to testing creatives, identifying high-performing angles, and scaling efficiently. The product’s strong appeal and clear use case support high conversion rates, while additional channels such as retargeting and email flows contribute to capturing and maximizing demand.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on a shift in focus rather than any underlying issues with the business. While performance remains strong and the foundation is well-established, scaling further requires consistent attention and execution. With priorities moving toward other opportunities, the business is being transitioned to a new owner who can fully capitalize on its existing momentum and growth potential.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Structured Creative Testing & Scaling Framework",
        intro: "The growth system is centered on:",
        bullets: [
          "Continuous product and creative validation cycles",
          "Testing multiple hooks, formats, and messaging angles per concept",
          "Aggressive capital allocation toward proven performers",
          "Fast elimination of underperforming campaigns",
        ],
        quote:
          "This approach builds a repeatable acquisition engine, enabling consistent scaling without reliance on one-off winning products.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Automated Fulfillment Infrastructure",
        intro: "The business operates through established international supplier relationships. Order flow:",
        bullets: [
          "Customer completes purchase",
          "Order is automatically routed to fulfillment partner",
          "Supplier handles production, packing, and delivery",
        ],
        quote:
          "This model removes operational complexity, reduces capital requirements, and creates a seamless, low-friction transition for a new owner while supporting scalable growth.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$229,096", expenses: "$129,074", netProfit: "$100,022" },
      { month: "May 2025", revenue: "$211,017", expenses: "$127,645", netProfit: "$83,372" },
      { month: "June 2025", revenue: "$223,824", expenses: "$146,365", netProfit: "$77,459" },
      { month: "July 2025", revenue: "$265,480", expenses: "$193,761 ", netProfit: "$71,719" },
      { month: "Aug 2025", revenue: "$145,207", expenses: "$98,522", netProfit: "$46,685" },
      { month: "Sep 2025", revenue: "$68,767", expenses: "$44,480", netProfit: "$24,287" },
      { month: "Oct 2025", revenue: "$76,122", expenses: "$55,363", netProfit: "$20,759" },
      { month: "Nov 2025", revenue: "$118,746", expenses: "$94,359", netProfit: "$24,387" },
      { month: "Dec 2025", revenue: "$69,387", expenses: "$67,903", netProfit: "$1,484" },
      { month: "Jan 2026", revenue: "$29,761", expenses: "$14,885", netProfit: "$14,876" },
      { month: "Feb 2026", revenue: "$32,829", expenses: "$22,028", netProfit: "$10,801" },
      { month: "Mar 2026", revenue: "$34,734", expenses: "$25,703", netProfit: "$9,031" },
      { month: "Apr 2026", revenue: "$4,532", expenses: "$1,492", netProfit: "$3,040" },
    ],
    downloadfile: "/assets/deals/55PL-Apr-HF.xlsx",
    heroTitle: "A High-Margin Health Brand for Underserved French Market",
    heroSubtitle: "Validated Products, Repeatable Acquisition, and Scalable Infrastructure",
  },
  {
    id: "54",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Proven Solution to a High-Frequency Consumer Problem",
    coverImage: "/assets/deals/card54.jpg",
    description:
      "Targeting Millions of Aligner, Retainer, and Dental Appliance Users. $80K+ Revenue. 25% Margins. Subscription Upside With Clear Scale Potential",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$80,563", icon: "revenue" },
      { label: "TTM Profit", value: "$20,153", icon: "profit" },
      { label: "Monthly Profit", value: "$5,038", icon: "monthly" },
      { label: "Site Age", value: "4 Months", icon: "age" },
      { label: "Asking Price", value: "$35,000", icon: "asking" },
      { label: "Profit Multiple", value: "1.5x", icon: "multiple" },
    ],
    askingPrice: 35000,
    speakHref: "#book-a-call",
    viewHref: "/deals/54",
    businessOverview: {
      content:
        "A fast-growing oral care business centered around a high-margin, problem-solving product within the dental hygiene space. The brand targets a large and expanding audience of aligner, retainer, and dental appliance users, offering a simple, effective solution that integrates easily into daily routines. The model is lean by design, with minimal operational overhead and a strong focus on performance-driven growth. In a short period, the business has generated over $80K in revenue with $20K+ in profit, maintaining healthy margins and consistent demand. The foundation is built for scalability, with clear pathways to expand both revenue and product offering without increasing complexity.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was created to address a clear gap between professional-grade dental cleaning and everyday consumer habits. While millions of people invest heavily in dental treatments, the ongoing care and maintenance of these products remains underserved, often relying on ineffective or damaging methods. By introducing a more advanced yet accessible solution, the business bridges this gap with a product that delivers both convenience and tangible value. The concept is rooted in solving a real, recurring problem, which naturally supports repeat usage and long-term customer retention. This positions the business within a growing category where awareness is still developing, creating strong upside as adoption increases.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer eCommerce model, with products sold through a streamlined online storefront. The primary driver of sales is paid acquisition, particularly through Meta advertising, where campaigns are structured around education, demonstration, and clear problem-solution messaging. In addition to one-time purchases, the business has introduced a subscription component for consumable products, creating an opportunity for recurring revenue and increased customer lifetime value. Google Ads and retargeting campaigns support demand capture and conversion optimization, while the overall model remains flexible and easy to scale as new channels are introduced.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on focus and resource allocation rather than performance. The business has reached a point where further growth requires more consistent attention across marketing, product expansion, and operational oversight. With other commitments taking priority, the current owner is unable to dedicate the level of focus needed to fully capitalize on the opportunity. Rather than limiting its trajectory, the business is being transitioned to a new owner who can scale it more aggressively. With validated demand, strong margins, and multiple growth levers already identified, the business presents a compelling opportunity for expansion under dedicated ownership.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Structured Creative Testing & Scaling Framework",
        intro: "Customer acquisition is built around a performance-driven system that prioritizes speed, clarity of messaging, and continuous iteration. Rather than relying on isolated winning creatives, the approach focuses on consistently introducing new angles tied directly to a clear, problem-solution narrative within the dental care space. The marketing system is built around:",
        bullets: [
          "Ongoing creative testing aligned with real customer pain points",
          "Multiple messaging angles targeting different use cases and audiences",
          "Fast budget allocation toward proven, high-converting campaigns",
          "Immediate optimization and removal of underperforming assets",
        ],
        quote:
          "This approach creates a scalable and repeatable growth engine, where performance improves over time as more data is collected. It reduces reliance on short-term trends and instead builds a stable foundation for consistent customer acquisition. This enables sustainable scaling driven by systemized testing rather than unpredictable creative wins.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Fully Automated Infrastructure With Built-In Flexibility",
        intro: "Operations are designed to remain lean while supporting reliable fulfillment and a strong customer experience. The business works with established third-party suppliers, allowing orders to flow seamlessly from purchase to delivery without manual involvement. The process is simple and efficient:",
        bullets: [
          "Customer places order through the storefront",
          "Order is automatically transmitted to the supplier",
          "Supplier handles production, packing, and shipping",
        ],
        quote:
          "This structure minimizes operational complexity and keeps overhead low, while maintaining consistency in delivery and product quality. The current setup also provides flexibility to evolve—whether through increased domestic inventory or faster shipping solutions—as the business scales. This model reduces operational risk, preserves capital, and allows for straightforward expansion under new ownership.",
      },
    },
    keyFinancialMetrics: [
      { month: "Dec 2025", revenue: "$646", expenses: "$266", netProfit: "$380" },
      { month: "Jan 2026", revenue: "$894", expenses: "$1,938", netProfit: "-$1,044" },
      { month: "Feb 2026", revenue: "$6,815", expenses: "$7,196", netProfit: "-$381" },
      { month: "Mar 2026", revenue: "$72,208", expenses: "$51,010", netProfit: "$21,198" },
    ],
    downloadfile: "/assets/deals/54PL-Mar-Br.xlsx",
    heroTitle: "A Proven Solution to a High-Frequency Consumer Problem",
    heroSubtitle: "Targeting Millions of Aligner, Retainer, and Dental Appliance Users",
  },
 {
    id: "50",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A High-Demand Beauty Product With Proven Demand",
    coverImage: "/assets/deals/card50.jpg",
    description:
      "Simple, High-Converting Product Backed by Repeatable Paid Acquisition. $896K Revenue. $89K Profit. Lean Model With Clear Scaling Opportunities.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$896,833", icon: "revenue" },
      { label: "TTM Profit", value: "$89,915", icon: "profit" },
      { label: "Monthly Profit", value: "$7,492", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$35,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.3x", icon: "multiple" },
    ],
    askingPrice: 30000,
    speakHref: "#book-a-call",
    viewHref: "/deals/50",
    businessOverview: {
      content:
        "This is a direct-to-consumer beauty business built around a focused, high-demand product designed to deliver visible results without unnecessary complexity. Positioned within the broader self-care market, it targets a wide audience looking for simple, non-invasive solutions that can be easily integrated into daily routines. Over the past 12 months, the business has generated consistent revenue while maintaining a lean operational structure. Growth has been driven through paid acquisition and strong product-market alignment, allowing for scale without operational friction. With automated fulfillment and minimal overhead, the business is efficient by design and well-positioned for further expansion.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business was created based on a clear consumer insight: most people want effective results, but are discouraged by expensive treatments or complicated routines that require time and consistency. Instead of competing with complexity, the product was designed around ease and practicality—something customers can realistically use and maintain. By removing friction and aligning with everyday behavior, the offering quickly resonated with a broad audience. This simplicity became the core advantage. A clear problem, a straightforward solution, and messaging that directly connects with the end user—allowing the business to validate demand early and scale through focused execution.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is driven primarily through paid social advertising, using a structured, creative-led approach to customer acquisition. Campaigns are built around testing multiple angles, hooks, and formats, then scaling the highest-performing creatives. The model is based on iteration rather than reliance on a single winning asset. New creatives are continuously introduced, performance is tracked closely, and budget is allocated dynamically. This creates a more predictable and controllable growth engine. Additional upside exists through backend improvements. Opportunities such as funnel optimization, upsells, and retention channels (email/SMS) are not fully leveraged, providing clear pathways to increase both conversion rates and overall profitability.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is driven by focus rather than necessity. The business continues to perform consistently, with a validated product and a functioning acquisition system already in place. However, unlocking the next stage of growth requires more dedicated attention across marketing, creative scaling, and expansion initiatives. With time and resources currently allocated elsewhere, it makes more sense to transition ownership. This creates an opportunity for a new operator to step into an established, revenue-generating business with strong fundamentals and clear, actionable growth levers.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Led Creative System Built for Scalable Growth",
        intro: "Customer acquisition is driven by a disciplined, data-first approach to creative testing and iteration. Rather than relying on single winning ads, the system is designed to consistently produce, validate, and scale new concepts across multiple angles and audience segments. At its core, the process focuses on:",
        bullets: [
          "Continuous introduction of new creatives and hooks",
          "Testing variations to identify high-converting messaging",
          "Rapid budget allocation toward proven performers",
          "Immediate optimization or removal of underperforming assets",
        ],
        quote:
          "This structured approach creates a repeatable acquisition engine that can be scaled with confidence. As creative volume increases, so does the ability to unlock new audiences and extend campaign longevity—reducing volatility and enabling more predictable revenue growth.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Reliable Infrastructure Designed for Scale",
        intro: "The operational backbone is built around a trusted network of fulfillment partners, enabling a streamlined, hands-off order process from purchase through delivery. Orders are automatically routed, processed, and shipped without manual intervention, allowing the business to operate efficiently at scale. The current setup prioritizes:",
        bullets: [
          "Consistent product quality through established supplier relationships",
          "Reliable processing and shipping timelines",
          "Low operational overhead with minimal day-to-day management",
        ],
        quote:
          "Importantly, the infrastructure is designed to evolve alongside growth. As volume increases, there is clear optionality to transition into faster shipping methods or localized fulfillment solutions, further improving customer experience and margins. Overall, the supply chain is stable, flexible, and built to support higher throughput without requiring operational reinvention—making it highly transferable and immediately scalable for a new owner.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$49,501", expenses: "$44,854", netProfit: "$4,647" },
      { month: "May 2025", revenue: "$79,305", expenses: "$71,841", netProfit: "$7,464" },
      { month: "Jun 2025", revenue: "$74,215", expenses: "$65,107", netProfit: "$9,108" },
      { month: "Jul 2025", revenue: "$100,152", expenses: "$90,445", netProfit: "$9,707" },
      { month: "Aug 2025", revenue: "$119,115", expenses: "$103,882", netProfit: "$15,233" },
      { month: "Sep 2025", revenue: "$96,835", expenses: "$89,880", netProfit: "$6,955" },
      { month: "Oct 2025", revenue: "$107,360", expenses: "$99,555", netProfit: "$7,805" },
      { month: "Nov 2025", revenue: "$89,857", expenses: "$76,789", netProfit: "$13,068" },
      { month: "Dec 2025", revenue: "$82,388", expenses: "$74,802", netProfit: "$7,586" },
      { month: "Jan 2026", revenue: "$76,215", expenses: "$70,356", netProfit: "$5,859" },
      { month: "Feb 2026", revenue: "$20,418", expenses: "$19,085", netProfit: "$1,333" },
      { month: "Mar 2026", revenue: "$1,472", expenses: "$322", netProfit: "$1,150" },
    ],
    downloadfile: "/assets/deals/50PL-Mar-EB.xlsx",
    heroTitle: "A High-Demand Beauty Product With Proven Demand",
    heroSubtitle: "Simple, High-Converting Product Backed by Repeatable Paid Acquisition",
  },
  {
    id: "53",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Fast-Scaling Ecommerce Brand With Proven Product Market",
    coverImage: "/assets/deals/card53.jpg",
    description:
      "An 8 Month Old Q4 Driven Kids Creativity Brand. Total Revenue $2.2M | Total Net Profit $557k | Running In The US Market. Transitioning Into A Non Seasonal Store",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "2,473,475", icon: "revenue" },
      { label: "TTM Profit", value: "$557,640", icon: "profit" },
      { label: "Monthly Profit", value: "$61,960", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Asking Price", value: "$49,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.2x", icon: "multiple" },
    ],
    askingPrice: 49999,
    speakHref: "#book-a-call",
    viewHref: "/deals/53",
    businessOverview: {
      content:
        "This is a fast-growing direct-to-consumer brand operating in the children's gifting space, built around products that are highly visual, easy to understand, and naturally shareable. The offering is designed to capture attention quickly and convert through emotional appeal rather than complexity. In under a year, the business has generated over $2.4M in revenue and more than $540K in profit, supported by strong margins and consistent performance across paid channels. The structure is lean but proven, with systems already in place to support continued scale.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The idea came from recognizing that many products in this category lacked originality and emotional pull, especially in formats that perform well online. There was an opportunity to create something that felt more engaging, giftable, and immediately appealing to both children and buyers. By focusing on products that stand out visually and connect emotionally, the brand was able to gain traction quickly. This approach made it particularly effective on social platforms, where attention and first impressions are critical.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer model, with customer acquisition driven primarily by paid social advertising. The products are positioned in a way that encourages bundling and multi-unit purchases, naturally increasing average order value. Growth comes from continuously testing new creatives and scaling what performs. Once a concept proves profitable, spend is increased while new variations are introduced to maintain performance and extend lifecycle.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The business is being sold as part of a broader shift in focus toward other projects. While the brand continues to perform well, scaling it further would require more dedicated attention across marketing, product expansion, and backend systems. Rather than stretching resources, the decision has been made to pass the business to a new owner who can focus fully on growth. With strong fundamentals already established, the next phase is execution rather than rebuilding.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Growth With Continuous Iteration",
        intro: "Growth is driven by a test-and-refine approach rather than relying on single breakout products. The focus is on identifying what captures attention quickly, then evolving those ideas into scalable campaigns. The system centers around:",
        bullets: [
          "Ongoing rollout of new creatives and concepts",
          "Refining top-performing angles instead of restarting",
          "Increasing spend on proven campaigns at the right time",
          "Removing underperformers early to maintain efficiency",
        ],
        quote:
          "This creates a compounding effect where performance improves through iteration, resulting in more consistent and predictable growth over time.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Flexible, Scalable Supplier Infrastructure",
        intro: "The business operates with a hybrid fulfillment setup built around established supplier relationships in China. Orders are processed automatically and handled end-to-end by the supplier, minimizing operational involvement. Order flow:",
        bullets: [
          "Customer completes purchase",
          "Order is routed directly to the supplier",
          "Supplier manages production, packing, and shipping",
        ],
        quote:
          "Inventory is strategically held to support faster delivery in key markets, improving customer experience and reducing fulfillment delays. The supply chain is already optimized for both consistency and flexibility, allowing the business to scale without requiring major operational changes. This setup keeps overhead controlled while maintaining reliability, making it easy for a new owner to step in and continue scaling without disruption.",
      },
    },
    keyFinancialMetrics: [
      { month: "Aug 2025", revenue: "$5,864", expenses: "$5,135", netProfit: "$729" },
      { month: "Sep 2025", revenue: "$160,219", expenses: "$128,756", netProfit: "$31,463" },
      { month: "Oct 2025", revenue: "$319,848", expenses: "$245,605", netProfit: "$74,243" },
      { month: "Nov 2025", revenue: "$855,655", expenses: "$641,920", netProfit: "$213,735" },
      { month: "Dec 2025", revenue: "$1,001,268", expenses: "$786,732", netProfit: "$214,536" },
      { month: "Jan 2026", revenue: "$15,360", expenses: "$15,434", netProfit: "-$74" },
      { month: "Feb 2026", revenue: "$14,280", expenses: "$10,525", netProfit: "$3,755" },
      { month: "Mar 2026", revenue: "$90,971", expenses: "$72,182", netProfit: "$18,789" },
      { month: "Mar 2026", revenue: "$10,010", expenses: "$9,546", netProfit: "$464" },
    ],
    downloadfile: "/assets/deals/53PL-Apr-PB.xlsx",
    heroTitle: "A Fast-Scaling Ecommerce Brand With Proven Product Market",
    heroSubtitle: "High-Appeal Children's Creative Products Engineered for Gifting Occasions and Bundles",
  },
 {
    id: "49",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Brand Built Around Simplifying Everyday Beauty",
    coverImage: "/assets/deals/multicosmetics.jpg",
    description:
      "A 1 Year Old Beauty & Cosmetics Store Scaling In The U.S Market. Total Revenue 780k+ | Total Net Profit $125k | Recent Month On Month Profit Growth",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$614,309", icon: "revenue" },
      { label: "TTM Profit", value: "$108,528", icon: "profit" },
      { label: "Monthly Profit", value: "$9,044", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$119,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.95x", icon: "multiple" },
    ],
    askingPrice: 119999,
    speakHref: "#book-a-call",
    viewHref: "/deals/49",
    businessOverview: {
      content:
        "This is a beauty brand built around simplifying everyday routines through multi-functional, easy-to-use products. Rather than competing on complexity, the brand focuses on convenience-driven solutions that deliver results without requiring time-intensive processes. Over the past 11 months, the business has scaled to over $700K in revenue and $125K+ in net profit, supported by strong product-market fit and consistent paid acquisition performance. The model is lean, with no inventory held, and built to scale efficiently without operational friction.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand was created after identifying a clear gap in the market for beauty products that prioritize simplicity and efficiency. Many existing solutions required multiple steps or long routines, which created friction for everyday users. The goal was to develop products that combine functionality into a single, streamlined experience. This positioning resonated quickly with customers, particularly those looking for practical, time-saving solutions. From the beginning, the business was designed to validate demand quickly, iterate based on performance, and scale what works.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates on a direct-to-consumer model, with products fulfilled on demand through supplier partnerships. This allows for efficient scaling without the need for upfront inventory or complex logistics. Customer acquisition is driven primarily through paid social advertising, where ongoing creative testing identifies winning hooks and angles. Once validated, campaigns are scaled to drive consistent revenue. Supporting channels such as email marketing and retargeting help maximize conversion rates and increase overall customer value.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on a change of focus toward other ventures rather than any issues with the business itself. While the brand continues to perform well, scaling it further would require more dedicated time and attention. At its current stage, the business is stable, systemized, and well-positioned for growth. Transitioning ownership allows a new operator to step in and fully capitalize on the existing foundation, rather than the business being limited by divided focus.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Driven Creative Testing & Scaling System",
        intro: "The growth model is built around continuous iteration and fast feedback loops rather than relying on one-off winning products. Performance is driven by identifying what resonates quickly, then doubling down with structured scaling. The system focuses on:",
        bullets: [
          "Consistent testing of new creatives and product angles",
          "Iterating on proven concepts rather than starting from scratch",
          "Scaling spend aggressively once performance stabilizes",
          "Cutting underperforming campaigns early to protect margins",
        ],
        quote:
          "This approach creates a more stable and repeatable acquisition engine, allowing the business to grow through refinement rather than depending on unpredictable spikes.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Automated Dropshipping Infrastructure",
        intro: "The business operates through a streamlined supplier setup, with fulfillment handled entirely by a trusted partner in China. Orders are automatically routed after purchase, removing the need for manual processing or inventory management. Order flow:",
        bullets: [
          "Customer places an order",
          "Order is automatically transmitted to the supplier",
          "Supplier handles production, packing, and delivery",
        ],
        quote:
          "The relationship with the supplier is established and reliable, with consistent delivery times and clear communication. This model keeps operations simple, minimizes upfront capital requirements, and allows the business to scale without adding operational complexity or fixed overhead.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jun 2025", revenue: "$99,345", expenses: "$94,243", netProfit: "$5,102" },
      { month: "Jul 2025", revenue: "$51,756", expenses: "$47,594", netProfit: "$4,162" },
      { month: "Aug 2025", revenue: "$21,424", expenses: "$16,849", netProfit: "$4,575" },
      { month: "Sep 2025", revenue: "$16,568", expenses: "$13,318", netProfit: "$3,250" },
      { month: "Oct 2025", revenue: "$30,702", expenses: "$21,959", netProfit: "$8,743" },
      { month: "Nov 2025", revenue: "$51,848", expenses: "$42,630", netProfit: "$9,218" },
      { month: "Dec 2025", revenue: "$60,203", expenses: "$51,580", netProfit: "$8,623" },
      { month: "Jan 2026", revenue: "$44,928", expenses: "$39,442", netProfit: "$5,486" },
      { month: "Feb 2026", revenue: "$68,765", expenses: "$47,766", netProfit: "$20,999" },
      { month: "Mar 2026", revenue: "$67,612", expenses: "$50,262", netProfit: "$17,350" },
      { month: "Apr 2026", revenue: "$51,797", expenses: "$40,206", netProfit: "$11,591" },
      { month: "May 2026", revenue: "$49,361", expenses: "$39,932", netProfit: "$9,429" }
    ],
    downloadfile: "/assets/deals/49PL-May-MC.xlsx",
    heroTitle: "A Brand Built Around Simplifying Everyday Beauty",
    heroSubtitle: "Turning time-saving makeup products into scalable, repeatable revenue",
  },
 {
    id: "47",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Recurring Revenue Brand in the Growing Wellness Market",
    coverImage: "/assets/deals/nutrively.jpg",
    description:
      "Subscription-based engine driven by liquid-format products and strong customer retention. 8-Month Brand. $1.7M+ Revenue. $400K+ Profit. Built for Scalable Growth.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,708,439", icon: "revenue" },
      { label: "TTM Profit", value: "$409,231", icon: "profit" },
      { label: "Monthly Profit", value: "$51,153", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Asking Price", value: "$285,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" },
    ],
    askingPrice: 285000,
    speakHref: "#book-a-call",
    viewHref: "/deals/47",
    businessOverview: {
      content:
        "A rapidly scaling direct-to-consumer supplement brand built around a subscription-first model. The business focuses on liquid-format products designed for ease of use, daily consumption, and strong repeat purchase behavior. In just 7 months, it has generated over $1.5M in revenue and nearly $400K in profit, demonstrating clear product-market fit and efficient customer acquisition. The operation is lean, with no inventory held and fulfillment handled entirely by a private supplier, allowing for high margins and scalable growth without operational complexity.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand was built to simplify how people approach daily health supplementation. Instead of complicated routines or hard-to-follow regimens, the focus was on creating products that are easy to use and easy to stick with. Liquid supplements were chosen intentionally for their convenience and higher adherence compared to traditional formats. From the beginning, the goal was to build a business around retention — not just acquiring customers, but keeping them through a product that naturally fits into their daily habits.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is driven primarily through a subscription-based structure, where customers are billed on a recurring basis. Paid advertising, particularly through Facebook, is used to acquire customers at scale, with funnels optimized to convert first-time buyers into long-term subscribers. This creates consistent monthly revenue and strong visibility on cash flow. Because customers continue purchasing over time, the model allows for efficient scaling by reinvesting into acquisition while increasing overall lifetime value.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on shifting priorities rather than business performance. The brand is profitable, stable, and growing, but the owner is moving focus toward other ventures that require full attention. Rather than dividing time across multiple projects, the business is being transitioned to a new owner who can fully capitalize on its current momentum. With systems already in place and a strong subscription base, the business is well positioned for continued growth under dedicated ownership.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Subscription-Focused Acquisition & Retention System",
        intro: "The marketing system is built around:",
        bullets: [
          "High-volume creative testing on Facebook",
          "Subscription-first funnels designed for retention",
          "Scaling campaigns based on CAC vs LTV performance",
          "Fast iteration on offers, hooks, and creatives",
        ],
        quote:
          "The focus is not just on acquiring customers, but on acquiring the right customers — those likely to stay subscribed and generate long-term value. This creates a compounding revenue model driven by retention, rather than relying purely on one-time purchases.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated, Branded Direct Fulfilment",
        intro: "The business operates through a private supplier based in China. Order process:",
        bullets: [
          "Customer places an order",
          "Order syncs automatically to the supplier",
          "Supplier handles production, packaging, and shipping",
        ],
        quote:
          "All products are fully branded, ensuring a consistent customer experience without requiring in-house logistics. This structure removes operational overhead, keeps the business capital-light, and allows a new owner to scale without managing inventory or fulfillment complexity.",
      },
    },
    keyFinancialMetrics: [
      { month: "Aug 2025", revenue: "$9,935", expenses: "$9,281", netProfit: "$654" },
      { month: "Sep 2025", revenue: "$178,216", expenses: "$160,916", netProfit: "$17,300" },
      { month: "Oct 2025", revenue: "$364,288", expenses: "$322,807", netProfit: "$41,481" },
      { month: "Nov 2025", revenue: "$288,526", expenses: "$175,937", netProfit: "$112,589" },
      { month: "Dec 2025", revenue: "$286,339", expenses: "$210,440", netProfit: "$75,899" },
      { month: "Jan 2026", revenue: "$226,897", expenses: "$144,762", netProfit: "$82,135" },
      { month: "Feb 2026", revenue: "$210,672", expenses: "$149,746", netProfit: "$60,926" },
      { month: "Mar 2026", revenue: "$143,566", expenses: "$125,319", netProfit: "$18,247" },
    ],
    downloadfile: "/assets/deals/PL-Feb-Nutrively.xlsx",
    heroTitle: "A Recurring Revenue Brand in the Growing Wellness Market",
    heroSubtitle: "Subscription-based engine driven by liquid-format products and strong customer retention",
  },
 {
    id: "48",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Fast-Validating Fashion Brand Built on Timeless Demand",
    coverImage: "/assets/deals/luremon.jpg",
    description:
      "Built on Proven Creative Performance and Scalable Unit Economics. $16K+ Monthly Revenue. 20% Margins. Ready to Push Further.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$83,250", icon: "revenue" },
      { label: "TTM Profit", value: "$16,903", icon: "profit" },
      { label: "Monthly Profit", value: "$3,380", icon: "monthly" },
      { label: "Site Age", value: "5 Months", icon: "age" },
      { label: "Asking Price", value: "$14,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.9x", icon: "multiple" },
    ],
    askingPrice: 14999,
    speakHref: "#book-a-call",
    viewHref: "/deals/48",
    businessOverview: {
      content:
        "This is an early-stage fashion store built around the \"old money\" / minimalist luxury aesthetic — a style that continues to perform strongly across social platforms. Instead of chasing short-lived trends, the focus is on clean, timeless pieces that consistently appeal to a broad audience. The business has been kept intentionally simple: strong product selection, clear positioning, and offers that convert without relying on heavy branding. Despite being only a few months old, it has already generated steady revenue and profit, showing clear signs of a repeatable model.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The store was created after seeing how consistently this aesthetic was gaining traction online. It's a niche where the appeal is immediate — customers understand the look, the lifestyle, and the value without needing much explanation. Rather than overcomplicating the brand, the goal was to build something that could move quickly — products that feel premium, are easy to market visually, and can plug directly into existing demand across platforms like Instagram and TikTok.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is driven primarily through paid social, with Meta used for both testing and scaling. The approach is straightforward — launch multiple creatives, identify what resonates, and increase spend on the campaigns that perform. Email marketing supports this by capturing additional value from existing customers and improving overall margins. The focus has been on consistency rather than one-off wins, building a system that can be repeated and scaled.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell comes down to focus. With multiple projects running at once, it's difficult to allocate the time needed to fully scale each one. The business is already profitable and operating smoothly, but still early in its lifecycle. It would benefit from an owner who can give it full attention and push it further, rather than keeping it as one of several competing priorities.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Testing & Scaling System",
        intro: "The marketing approach is built around:",
        bullets: [
          "Continuous product and creative testing",
          "Multiple angles per product (lifestyle, aspirational, minimal)",
          "Scaling only proven winners with clear data",
          "Cutting spend quickly on anything that underperforms",
        ],
        quote:
          "The focus is less on chasing trends and more on finding visuals that consistently resonate with the \"old money\" aesthetic — clean, premium, and instantly recognizable. This creates a steady, repeatable growth cycle instead of relying on short-lived viral products.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Flexible Supplier Model",
        intro: "The business operates through established suppliers based in China. Order process:",
        bullets: [
          "Customer places an order",
          "Order is automatically routed to the supplier",
          "Supplier handles fulfillment and delivery",
        ],
        quote:
          "For stronger-performing products, suppliers can support faster processing or reserved stock if needed, without forcing large upfront commitments. This structure keeps operations lightweight, reduces risk, and makes it easy for a new owner to scale without operational friction.",
      },
    },
    keyFinancialMetrics: [
      { month: "Nov 2025", revenue: "$3,500", expenses: "$2,891", netProfit: "$609" },
      { month: "Dec 2025", revenue: "$10,400", expenses: "$7,161", netProfit: "$3,239" },
      { month: "Jan 2026", revenue: "$12,150", expenses: "$9,566", netProfit: "$2,584" },
      { month: "Feb 2026", revenue: "$21,400", expenses: "$16,790", netProfit: "$4,610" },
      { month: "Mar 2026", revenue: "$35,800", expenses: "$29,939", netProfit: "$5,861" },
    ],
    downloadfile: "/assets/deals/PL-Feb-Luremon.xlsx",
    heroTitle: "A Fast-Validating Fashion Brand Built on Timeless Demand",
    heroSubtitle: "Built on Proven Creative Performance and Scalable Unit Economics",
  },
 {
    id: "33",
    recentlySold: true,
    soldDate: "2026-10-02",
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Fast-Growing Wellness Supplement Brand",
    coverImage: "/assets/deals/card33.jpg",
    description:
      "A 1 Year Old Supplement Health Store Running In The U.S. Total Revenue Generated +$500k | Total Net Profit $119k | Strong Monthly Subscriptions",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$463,127", icon: "revenue" },
      { label: "TTM Profit", value: "$92,622", icon: "profit" },
      { label: "Monthly Profit", value: "$7,718", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Asking Price", value: "$39,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.4x", icon: "multiple" },
    ],
    askingPrice: 39999,
    speakHref: "#book-a-call",
    viewHref: "/deals/33",
    businessOverview: {
      content:
        "A 1 year old direct-to-consumer supplement brand focused on high-demand wellness products within the U.S. market. The business centers around Shilajit, a trending health supplement with strong global demand and growing consumer awareness. Built on a lean e-commerce infrastructure, the brand has generated over $570K in revenue and $100K in net profit. With established supplier relationships, a streamlined fulfillment system, and a proven customer acquisition channel, the business operates efficiently while remaining highly scalable.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand was created after identifying a strong gap between the rapidly growing demand for Shilajit supplements and the limited marketing presence within certain social advertising channels. While most competitors focused heavily on platforms like Facebook and TikTok, Snapchat remained largely untapped within the niche. By establishing an early presence on the platform, the business was able to capture attention in a less competitive environment and scale customer acquisition efficiently.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates as a direct-to-consumer supplement store, generating revenue through online sales of Shilajit within the growing wellness market. Customer acquisition is driven primarily through Snapchat advertising, supported by structured creative testing. The store also includes a subscription model that generates recurring revenue from repeat customers.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell the business is strategic. The owners are reallocating their time and capital toward another venture within their portfolio that is currently experiencing rapid growth. While the business remains profitable with a proven acquisition model, it would benefit from an owner focused on expanding marketing channels and scaling operations further.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Snapchat-Focused Creative Testing Framework",
        intro: "The marketing system is built around:",
        bullets: [
          "Snapchat as the primary customer acquisition channel",
          "Continuous testing of new ad creatives and messaging angles",
          "Scaling advertising spend on high-performing campaigns",
          "Ongoing optimization based on performance data",
        ],
        quote:
          "This creates a scalable acquisition model built around structured testing and repeatable campaign performance.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated Logistics & Inventory Infrastructure",
        intro: "The business operates through a dedicated logistics partner based in China. Order Process:",
        bullets: [
          "Customer places order through the online store",
          "Order automatically syncs with the fulfillment system",
          " Warehouse team processes, packs, and ships the product",
        ],
        quote:
          "This structure ensures reliable fulfillment, efficient inventory management, and a streamlined operational workflow for a new owner.",
      },
    },
    keyFinancialMetrics: [
      { month: "Sep 2025", revenue: "$54,668", expenses: "$45,881", netProfit: "$8,787" },
      { month: "Oct 2025", revenue: "$52,017", expenses: "$42,026", netProfit: "$9,991" },
      { month: "Nov 2025", revenue: "$56,683", expenses: "$51,636", netProfit: "$5,047" },
      { month: "Dec 2025", revenue: "$44,546", expenses: "$28,370", netProfit: "$16,176" },
      { month: "Jan 2026", revenue: "$44,201", expenses: "$37,457", netProfit: "$6,744" },
      { month: "Feb 2026", revenue: "$34,687", expenses: "$24,945", netProfit: "$9,742" },
      { month: "Mar 2026", revenue: "$38,279", expenses: "$30,920", netProfit: "$7,359" },
      { month: "Apr 2026", revenue: "$33,969", expenses: "$27,627", netProfit: "$6,342" },
      { month: "May 2026", revenue: "$28,772", expenses: "$22,481", netProfit: "$6,291" },
      { month: "Jun 2026", revenue: "$18,568", expenses: "$10,736", netProfit: "$7,832" },
      { month: "Jul 2026", revenue: "$23,342", expenses: "$14,367", netProfit: "$8,975" },
      { month: "Aug 2026", revenue: "$17,805", expenses: "$10,064", netProfit: "$7,741" }
    ],
    downloadfile: "/assets/deals/33PL-Aug-ZH.xlsx",
    heroTitle: "A Fast-Growing Wellness Supplement Brand",
    heroSubtitle: "Health & Performance Shilajit Gummies E-Commerce Store",
  },
 {
    id: "35",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Scalable Supplement Subscription Brand",
    coverImage: "/assets/deals/card35.jpg",
    description:
      "Longevity-Focused NAD+ Gummy Business. 1 Year Old Brand. $185K Revenue. $38K Net Profit. Proven Product with Significant Room to Scale.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$185,501", icon: "revenue" },
      { label: "TTM Profit", value: "$38,240", icon: "profit" },
      { label: "Monthly Profit", value: "$3,186", icon: "monthly" },
      { label: "Site Age", value: "1 Year", icon: "age" },
      { label: "Asking Price", value: "$19,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.5x", icon: "multiple" },
    ],
    askingPrice: 19999,
    speakHref: "#book-a-call",
    viewHref: "/deals/35",
    businessOverview: {
      content:
        "A fast-growing direct-to-consumer supplement brand operating in the NAD+ and longevity space. The business focuses on delivering a simple, high-demand product in a format designed for daily use and long-term customer retention. To date, the brand has generated $182K in revenue and $36K in net profit, supported by consistent paid acquisition and repeat purchasing behavior. With lean operations and a streamlined backend, the business is structured for ease of management and efficient scaling.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The idea originated from the gap between high-cost clinical NAD+ treatments and the limited availability of accessible alternatives for everyday consumers. The goal was to reposition the product into a more convenient, affordable format without compromising on perceived value. From the outset, the brand was built to align with the growing interest in longevity, energy, and wellness. Emphasis was placed on creating a product that fits naturally into daily routines, encouraging repeat usage and building a foundation for long-term customer value.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is generated through a direct-to-consumer model, with sales driven via the online storefront. The product is designed for ongoing use, naturally encouraging repeat purchases and consistent customer lifetime value. Traffic is acquired primarily through Meta advertising, where campaigns are tested, refined, and scaled based on performance. This creates a system where growth is driven by identifying winning creatives and increasing spend on profitable campaigns, supported by returning customers.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell comes down to prioritization rather than performance. The business has established a solid base, but scaling it further requires dedicated time and focus that the current owner is unable to commit. With attention shifting toward other opportunities, the brand is being transitioned to a new owner who can fully capitalize on its existing momentum. The underlying systems and product-market fit are already in place, providing a clear path for continued growth.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Led Creative Testing & Scaling System",
        intro: "The marketing system is built around:",
        bullets: [
          "Ongoing testing of new creative concepts and messaging",
          "Exploring multiple angles to identify top-performing ads",
          "Increasing spend on campaigns that meet efficiency targets",
          "Continuously refining and cutting underperforming variations",
        ],
        quote:
          "This approach enables steady, data-driven growth without relying on one-off winning products or short-term spikes.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Integrated Supplier & Automated Order Handling",
        intro: "The business operates with a dedicated supplier managing production and fulfillment. Order Process:",
        bullets: [
          "Customer completes purchase through the store",
          "Order information is automatically sent to the supplier",
          "Supplier handles packing and direct delivery to the customer",
        ],
        quote:
          "This setup removes the need for inventory management, reduces operational involvement, and allows for smooth handover to a new owner.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$24,429", expenses: "$27,605", netProfit: "-$3,176" },
      { month: "May 2025", revenue: "$35,902", expenses: "$36,800", netProfit: "-$898" },
      { month: "Jun 2025", revenue: "$20,288", expenses: "$12,632", netProfit: "$7,656" },
      { month: "Jul 2025", revenue: "$18,502", expenses: "$13,165", netProfit: "$5,337" },
      { month: "Aug 2025", revenue: "$16,541", expenses: "$11,161", netProfit: "$5,380" },
      { month: "Sep 2025", revenue: "$17,695", expenses: "$15,242", netProfit: "$2,453" },
      { month: "Oct 2025", revenue: "$15,860", expenses: "$11,607", netProfit: "$4,253" },
      { month: "Nov 2025", revenue: "$14,439", expenses: "$9,004", netProfit: "$5,435" },
      { month: "Dec 2025", revenue: "$8,196", expenses: "$3,632", netProfit: "$4,564" },
      { month: "Jan 2026", revenue: "$6,078", expenses: "$2,986", netProfit: "$3,092" },
      { month: "Feb 2026", revenue: "$4,124", expenses: "$1,664", netProfit: "$2,460" },
      { month: "Mar 2026", revenue: "$3,447", expenses: "$1,763", netProfit: "$1,684" },
    ],
    downloadfile: "/assets/deals/35-PL-Feb-AL.xlsx",
    heroTitle: "A Scalable Supplement Subscription Brand",
    heroSubtitle: "Longevity-Focused NAD+ Gummy Business",
  },
 {
    id: "36",
    platform: "Shopify",
    niche: "Design & Style",
    title: "A Mission-Driven Ocean Lifestyle Brand",
    coverImage: "/assets/deals/card36.jpg",
    description:
      "A 2 Year Old POD Brand Selling Ocean Themed Clothing | Total Revenue Exceeds $2M | Total Net Profit $258k | Ready To Be Scaled Into New Markets",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,411,422", icon: "revenue" },
      { label: "TTM Profit", value: "$184,876", icon: "profit" },
      { label: "Monthly Profit", value: "$15,406", icon: "monthly" },
      { label: "Site Age", value: "1+ Years", icon: "age" },
      { label: "Asking Price", value: "$134,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.7x", icon: "multiple" },
    ],
    askingPrice: 134999,
    speakHref: "#book-a-call",
    viewHref: "/deals/36",
    businessOverview: {
      content:
        "A 2-year-old apparel brand centered around ocean-inspired designs and a clear environmental theme. Operating on a print-on-demand model, the business combines strong visual identity with efficient backend systems to deliver products without holding inventory. The brand has generated approximately $1.9M in revenue and $257K in net profit, supported by consistent paid acquisition and a repeatable creative strategy. With no warehousing requirements and streamlined operations, the business is built for scalability and ease of management.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The brand was created with a dual focus: building a recognizable lifestyle apparel brand while aligning with ocean conservation values. A story-led concept designed for long-term growth, centered around visual identity, customer connection, and consistent creative execution to appeal to a purpose-driven audience.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates under a print-on-demand model, where products are produced only after a customer order is placed. Traffic acquisition is primarily driven through Meta advertising (Facebook & Instagram), focused on testing new designs, scaling winning creatives, and iterating quickly. Google Ads supports retargeting and demand capture.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is strategic rather than performance-driven. After establishing product-market fit, stable operations, and consistent paid acquisition results, the current owner is reallocating focus toward other ventures. The business is being transitioned to a new owner to maintain growth momentum and avoid divided attention.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative Testing & Scaling System",
        intro: "The marketing system is built around:",
        bullets: [
          "Consistently launching new designs and testing what resonates",
          "Running multiple creative angles to find what converts best",
          "Increasing spend behind designs that show strong traction",
          "Cutting underperforming ads quickly to stay efficient",
        ],
        quote:
          "This approach allows the business to scale through repeatable winners rather than relying on one-off products.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Automated Print-On-Demand Setup",
        intro: "The business runs through established POD suppliers based in China. Order Process:",
        bullets: [
          "Customer places an order through the website",
          "Order is automatically sent to the supplier",
          "Supplier prints, packs, and ships directly to the customer",
        ],
        quote:
          "This model removes the need for inventory, keeps overhead low, and makes the business easy to operate and transfer.",
      },
    },
    keyFinancialMetrics: [
      { month: "Sep 2025", revenue: "$73,443", expenses: "$66,216", netProfit: "$7,227" },
      { month: "Oct 2025", revenue: "$84,943", expenses: "$74,828", netProfit: "$10,115" },
      { month: "Nov 2025", revenue: "$134,501", expenses: "$113,752", netProfit: "$20,749" },
      { month: "Dec 2025", revenue: "$319,268", expenses: "$282,729", netProfit: "$36,539" },
      { month: "Jan 2026", revenue: "$232,642", expenses: "$194,992", netProfit: "$37,650" },
      { month: "Feb 2026", revenue: "$64,370", expenses: "$54,000", netProfit: "$10,370" },
      { month: "Mar 2026", revenue: "$105,140", expenses: "$88,401", netProfit: "$16,739" },
      { month: "Apr 2026", revenue: "$124,390", expenses: "$103,783", netProfit: "$20,607" },
      { month: "May 2026", revenue: "$58,350", expenses: "$54,250", netProfit: "$4,100" },
      { month: "Jun 2026", revenue: "$54,219", expenses: "$50,526", netProfit: "$3,693" },
      { month: "Jul 2026", revenue: "$92,254", expenses: "$81,316", netProfit: "$10,938" },
      { month: "Aug 2026", revenue: "$67,902", expenses: "$61,753", netProfit: "$6,149" }
    ],
    downloadfile: "/assets/deals/36PL-Aug-OBP.xlsx",
    heroTitle: "A Mission-Driven Ocean Lifestyle Brand",
    heroSubtitle: "Thriving Ocean-Themed Fashion Apparel E-Commerce Business",
  },
 {
    id: "41",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden Store",
    title: "A High-Utility Kitchen Brand Built Around Proven Products",
    coverImage: "/assets/deals/card41.jpg",
    description:
      "A 1.5 Year Old Kitchen Accessories Business With Rapid Scale. Over $8.6M In Revenue Generated | Net Profit Exceeds $1.57M | Ready For International Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$7,095,432", icon: "revenue" },
      { label: "TTM Profit", value: "$1,074,689", icon: "profit" },
      { label: "Monthly Profit", value: "$89,557", icon: "monthly" },
      { label: "Site Age", value: "1+ Years", icon: "age" },
      { label: "Asking Price", value: "$625,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.8x", icon: "multiple" },
    ],
    askingPrice:  625000,
    speakHref: "#book-a-call",
    viewHref: "/deals/41",
    businessOverview: {
      content:
        "This is a fast-scaling kitchen accessories business built around highly-practical products that solves a common everyday problem. By simplifying a traditionally complex task into something safe and easy to use, the brand quickly found strong traction with a broad consumer audience. The business has grown rapidly through a clear value proposition, strong conversion rates, and efficient paid acquisition. With consistent sales, healthy margins, and reliable supplier relationships already in place, it operates as a streamlined, product-led e-commerce business.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The idea came from noticing how unnecessarily complicated many kitchen tools had become, especially for everyday users. Existing solutions often required skill, time, or confidence that the average consumer didn’t have, creating a clear gap in the market. The goal was to create a product that removed that friction — something simple, safe, and effective that anyone could use without prior experience. By focusing on ease of use and clear outcomes, the product immediately resonated with customers. Rather than building a brand around trends, the business was built around solving a real problem. That clarity is what allowed it to gain traction quickly and establish a strong foothold in the category.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "The business operates on a direct-to-consumer model, with sales driven primarily through paid advertising across Meta and Google. Each channel plays a distinct role, combining demand capture with scalable customer acquisition. Google Ads targets high-intent users actively searching for solutions, while Meta focuses on creative-driven campaigns to generate new demand and scale volume. Continuous testing of creatives and messaging allows the business to consistently identify and scale winning angles. This approach creates a balanced and repeatable system for acquiring customers, without relying on a single channel or short-term trends.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell is based on a shift in focus rather than any performance issues. The business has reached a stage where further growth will require more attention toward brand expansion, product development, and scaling operations. At the same time, the owner is moving on to new projects and does not want to divide time across multiple ventures. Rather than slowing progress, the intention is to pass the business to someone who can fully focus on taking it to the next level. With strong fundamentals already in place, this presents an opportunity for a new owner to step into a profitable, well-structured business and continue building on its existing momentum.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative Testing & Scalable Acquisition",
        intro: "Growth is driven by a structured but flexible approach to testing and scaling what performs.",
        bullets: [
          "Continuous testing of new creatives and messaging",
          "Multiple variations built around the same core product",
          "Scaling spend quickly on proven winners",
          "Cutting underperforming campaigns early",
        ],
        quote:
          "Rather than chasing trends, the focus is on refining a product that already converts well. This creates a more stable and repeatable growth pattern, built around improving performance over time instead of relying on constant product changes.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Established Supplier & Reliable Delivery",
        intro: "The supply chain is built around a long-term manufacturing partner, with fulfilment designed to stay consistent as volume increases.",
        bullets: [
          "Inventory is produced based on demand and forecasts",
          "Orders are packed and shipped directly to customers",
          "Supplier manages production, stock levels, and dispatch",
        ],
        quote:
          "This setup keeps operations straightforward while maintaining control over product quality and availability. With clear communication and predictable lead times, the business is able to scale without adding unnecessary operational complexity, making it easy for a new owner to step in and continue running it smoothly.",
      },
    },
    keyFinancialMetrics: [
      { month: "May 2025", revenue: "$307,777", expenses: "$256,127", netProfit: "$51,650" },
      { month: "Jun 2025", revenue: "$327,485", expenses: "$30,4080", netProfit: "$23,405" },
      { month: "Jul 2025", revenue: "$365,463", expenses: "$31,4159", netProfit: "$51,304" },
      { month: "Aug 2025", revenue: "$539,200", expenses: "$41,5752", netProfit: "$123,448" },
      { month: "Sep 2025", revenue: "$597,049", expenses: "$51,1193", netProfit: "$85,856" },
      { month: "Oct 2025", revenue: "$764,080", expenses: "$61,9295", netProfit: "$144,785" },
      { month: "Nov 2025", revenue: "$168,2745", expenses: "$135,0659", netProfit: "$332,086" },
      { month: "Dec 2025", revenue: "$907,624", expenses: "$81,2150", netProfit: "$95,474" },
      { month: "Jan 2026", revenue: "$595,525", expenses: "$52,7024", netProfit: "$68,501" },
      { month: "Feb 2026", revenue: "$389,163", expenses: "$39,7468", netProfit: "-$8,305" },
      { month: "Mar 2026", revenue: "$300,091", expenses: "$23,9322", netProfit: "$60,769" },
      { month: "Apr 2026", revenue: "$$319,230", expenses: "$27,3514", netProfit: "$45,716" },
    ],
    downloadfile: "/assets/deals/41PL-Apr-Nov.xlsx",
    heroTitle: "A High-Utility Kitchen Brand Built Around Proven Products",
    heroSubtitle: "Solving a Clear Consumer Need with Simple, Scalable Design",
  },
 {
    id: "43",
    recentlySold: true,
    platform: "Shopify",
    niche: "Automotive",
    title: "A Niche E-commerce Brand Serving a Dedicated Rider Market",
    coverImage: "/assets/deals/card43.jpg",
    description:
      "Premium Motorcycle Intercom Products with Proven Demand. 2.5-Year Operating History. $572K Revenue. $61K Profit. Built for Scalable Growth.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$503,321", icon: "revenue" },
      { label: "TTM Profit", value: "$57,706", icon: "profit" },
      { label: "Monthly Profit", value: "$4,808", icon: "monthly" },
      { label: "Site Age", value: "2+ Years", icon: "age" },
      { label: "Asking Price", value: "$39,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.6x", icon: "multiple" },
    ],
    askingPrice: 39999,
    speakHref: "#book-a-call",
    viewHref: "/deals/43",
    businessOverview: {
      content:
        "This is a niche e-commerce brand focused on motorcycle communication systems, built by riders who understood the gaps in the market firsthand. The product offering is centered around intercom headsets that balance functionality, reliability, and price—something that resonates strongly with everyday riders. Over the past 2.5 years, the business has grown into a recognizable brand within its space, generating over $570K in annual revenue and $61K in net profit. The setup remains lean, with no inventory held and a structure that allows the business to run efficiently without heavy operational demands.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business started from a simple observation: most intercom systems on the market were either too expensive or didn’t deliver on what riders actually needed. Being riders ourselves, we saw the opportunity to create something better positioned—practical, accessible, and built around real use cases. What began as a side project during university quickly turned into a focused effort to build a brand within a niche we genuinely understood. That foundation has shaped everything—from product selection to messaging—and is a big reason why the business has been able to find consistent traction.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is driven primarily through paid acquisition, with Meta Ads acting as the core growth channel. The approach is straightforward: test creatives, identify what resonates with riders, and scale the campaigns that perform. Because the product sits in a clear niche with strong intent, campaigns tend to convert well when positioned correctly. The model allows for ongoing optimization without overcomplicating the process, while still leaving room to expand into additional channels like Google or YouTube.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The brand is stable, operational, and still has clear growth potential, but our focus is now moving toward other ventures that require full attention. At this stage, the business would benefit from someone who can dedicate more time to scaling—whether that’s pushing marketing further, expanding the product range, or strengthening the brand. Rather than holding it back by splitting focus, we’re choosing to pass it on at a point where a new owner can take it further.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Creative-Led Acquisition Built Around Rider Psychology",
        intro: "Growth comes from understanding how riders actually think and buy, not from overcomplicated systems. The focus has always been on putting the product in front of the right audience with messaging that feels real and relevant.",
        bullets: [
          "Consistent testing of new creatives and angles",
          "Different positioning styles to match rider preferences",
          "Scaling spend behind ads that clearly convert",
          "Cutting underperforming campaigns early",
        ],
        quote:
          "Rather than relying on one breakout product or ad, the business improves performance over time by continuously refining what works and doubling down on it.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Agent-Led Sourcing with Flexible, Low-Commitment Operations",
        intro: "The supply chain is handled through a dedicated sourcing agent who works directly with manufacturers, manages production, and oversees shipping. This removes the need to deal with factories or logistics on a day-to-day basis.",
        bullets: [
          "Orders are sent directly to the agent after purchase",
          "The agent handles sourcing, packaging, and dispatch",
          "Branded packaging is arranged where needed",
          "Payment is made after fulfillment, not upfront",
        ],
        quote:
          "This setup keeps things flexible and avoids tying up cash in inventory, while still allowing the brand to maintain a more customized feel than standard dropshipping. It’s simple to manage, easy to understand, and already dialed in.",
      },
    },
    keyFinancialMetrics: [
      { month: "Apr 2025", revenue: "$84,694", expenses: "$79,210", netProfit: "$5,484" },
      { month: "May 2025", revenue: "$72,459", expenses: "$68,647", netProfit: "$3,812" },
      { month: "Jun 2025", revenue: "$58,516", expenses: "$53,218", netProfit: "$5,298" },
      { month: "Jul 2025", revenue: "$44,887", expenses: "$39,798", netProfit: "$5,089" },
      { month: "Aug 2025", revenue: "$48,534", expenses: "$39,469", netProfit: "$9,065" },
      { month: "Sep 2025", revenue: "$47,143", expenses: "$40,917", netProfit: "$6,226" },
      { month: "Oct 2025", revenue: "$36,890", expenses: "$34,415", netProfit: "$2,475" },
      { month: "Nov 2025", revenue: "$33,287", expenses: "$29,445", netProfit: "$3,842" },
      { month: "Dec 2025", revenue: "$16,398", expenses: "$11,841", netProfit: "$4,557" },
      { month: "Jan 2026", revenue: "$12,210", expenses: "$9,849", netProfit: "$2,361" },
      { month: "Feb 2026", revenue: "$15,462", expenses: "$10,711", netProfit: "$4,751" },
      { month: "Mar 2026", revenue: "$32,841", expenses: "$28,095", netProfit: "$4,746" },
    ],
    downloadfile: "/assets/deals/43-PL-Feb-RK.xlsx",
    heroTitle: "A Niche E-commerce Brand Serving a Dedicated Rider Market",
    heroSubtitle: "Premium Motorcycle Intercom Products with Proven Demand",
  },
 {
    id: "44",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "A Lean Profitable Supplements Brand for the Mexican Market",
    coverImage: "/assets/deals/card44.jpg",
    description:
      "A 10 Month Old Store Selling Supplements In The Mexican Market. Over $447k Revenue | Total Net Profit $70k | Perfect To Scale Via Product Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$458,138", icon: "revenue" },
      { label: "TTM Profit", value: "$75,403", icon: "profit" },
      { label: "Monthly Profit", value: "$6,854", icon: "monthly" },
      { label: "Site Age", value: "11 Months", icon: "age" },
      { label: "Asking Price", value: "$29,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.27x", icon: "multiple" },
    ],
    askingPrice:  29999,
    speakHref: "#book-a-call",
    viewHref: "/deals/44",
    businessOverview: {
      content:
        "This is a growing supplements brand focused on the Mexican market, where demand for accessible health products continues to increase. The business has been built around straightforward, high-converting offers rather than overcomplicated branding, allowing it to scale efficiently in a relatively underdeveloped ecommerce space. From early on, the focus has been on clarity — simple messaging, competitive pricing, and products that are easy for customers to understand and trust. This approach has allowed the business to generate consistent sales while keeping operations lean and manageable.",
      hasMore: true,
    },
    whyBuilt: {
      content:
        "The business started from recognizing how underserved the supplements market is in Mexico compared to more mature regions. While demand is clearly there, many existing brands either price themselves too high or fail to communicate their value effectively. The goal was to create something more direct — products positioned in a way that feels approachable, trustworthy, and aligned with what customers are already searching for. Instead of reinventing the category, the focus was on executing better within it.",
      hasMore: false,
    },
    revenueModel: {
      content:
        "Revenue is primarily driven through paid acquisition, with Meta Ads and Google Ads working together to capture both demand and intent. Meta is used for creative testing and scaling winning angles, while Google focuses on high-intent traffic that converts more predictably. The strategy has been less about chasing one winning product and more about maintaining consistent performance through ongoing testing and optimization. This creates a steadier revenue base and reduces reliance on short-term spikes.",
      hasMore: true,
    },
    whySelling: {
      content:
        "The decision to sell comes down to focus rather than performance. The business is stable, profitable, and running smoothly, but managing multiple projects at once limits how far each one can be pushed. At this stage, it makes more sense for the business to transition to someone who can dedicate full attention to scaling it further, rather than keeping it under a split focus where growth may slow over time.",
      hasMore: true,
    },
    howOperatesColumns: {
      marketingEngine: {
        title: "Marketing Engine",
        subtitle: "Performance-Driven Acquisition Built for an Underserved Market",
        intro: "The growth strategy is centered around simple offers and fast creative iteration:",
        bullets: [
          "Continuous testing of new angles tailored to local buying behavior",
          "Multiple creatives launched per product to identify winning messaging",
          "Rapid scaling of profitable campaigns once performance stabilizes",
          "Quick removal of underperforming ads to maintain efficiency",
        ],
        quote:
          "Because the market is less saturated than the U.S., strong creatives tend to hold performance longer, allowing campaigns to scale more predictably once a winning angle is found. This creates a more stable acquisition model with room to push spend without immediate creative fatigue.",
      },
      fulfilmentSupplyChain: {
        title: "Fulfilment & Supply Chain",
        subtitle: "Lean, Flexible Dropshipping Setup",
        intro: "The business operates through a streamlined supplier network built for consistency:",
        bullets: [
          "Orders are automatically routed to suppliers after checkout",
          "Suppliers handle packing and shipping directly to customers",
          "Tracking is generated and shared without manual involvement",
        ],
        quote:
          "Overall, the supply chain is designed for flexibility — making it easy to scale volume without increasing operational complexity.",
      },
    },
    keyFinancialMetrics: [
      { month: "Jun 2025", revenue: "$7,330", expenses: "$5,606", netProfit: "$1,724" },
      { month: "Jul 2025", revenue: "$65,661", expenses: "$53,644", netProfit: "$12,017" },
      { month: "Aug 2025", revenue: "$70,588", expenses: "$61,880", netProfit: "$8,708" },
      { month: "Sep 2025", revenue: "$100,887", expenses: "$92,133", netProfit: "$8,754" },
      { month: "Oct 2025", revenue: "$75,355", expenses: "$65,497", netProfit: "$9,858" },
      { month: "Nov 2025", revenue: "$55,028", expenses: "$3,341", netProfit: "$10,308" },
      { month: "Dec 2025", revenue: "$24,426", expenses: "$20,925", netProfit: "$3,501" },
      { month: "Jan 2026", revenue: "$20,609", expenses: "$16,589", netProfit: "$4,020" },
      { month: "Feb 2026", revenue: "$13,721", expenses: "$10,619", netProfit: "$3,102" },
      { month: "Mar 2026", revenue: "$13,511", expenses: "$7,712", netProfit: "$5,799" },
      { month: "Apr 2026", revenue: "$11,022", expenses: "$6,409", netProfit: "$4,613" },
    ],
    downloadfile: "/assets/deals/44PL-Apr-VM.xlsx",
    heroTitle: "A Lean Profitable Supplements Brand for the Mexican Market",
    heroSubtitle: "Positioned Where Demand Is Rising and Competition Is Still Inefficient",
  },
 {
    id: "26",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "Shopify | Design & Style",
    coverImage: "/assets/deals/r&b-builds.jpg",
    description:
      "An 11 Month Old Organic Dropshipping Store Selling Custom Lego Kits. Total Revenue Exceeds $70k | Net Profit $36k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$86,176", icon: "revenue" },
      { label: "TTM Profit", value: "$46,143", icon: "profit" },
      { label: "Monthly Profit", value: "$3,845", icon: "monthly" },
      { label: "Site Age", value: "11 Months", icon: "age" },
      { label: "Sold For", value: "$12,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.27x", icon: "multiple" },
    ],
    askingPrice: 12500,
    speakHref: "#book-a-call",
    viewHref: "/deals/26",
  },
 {
    id: "25",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "Shopify | Home & Garden",
    coverImage: "/assets/deals/elmbridge.jpg",
    description:
      "A 6 Month Old Dropshipping Brand In The Home Decor Niche | Total Revenue $275k | Total Profit $66k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$275,950", icon: "revenue" },
      { label: "TTM Profit", value: "$66,256", icon: "profit" },
      { label: "Monthly Profit", value: "$13,251", icon: "monthly" },
      { label: "Site Age", value: "6 Months", icon: "age" },
      { label: "Sold For", value: "$35,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.52x", icon: "multiple" },
    ],
    askingPrice: 35000,
    speakHref: "#book-a-call",
    viewHref: "/deals/25",
  },
 {
    id: "24",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "Shopify | Design & Style",
    coverImage: "/assets/deals/somnea.jpg",
    description:
      "A 10 Month Old Custom Store Selling High Quality Tank Tops For Men. Explosive Revenue Of $750k Whilst Netting $79k In Profit. Ready For Product Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$854,603", icon: "revenue" },
      { label: "TTM Profit", value: "$92,222", icon: "profit" },
      { label: "Monthly Profit", value: "$9,222", icon: "monthly" },
      { label: "Site Age", value: "10 Months", icon: "age" },
      { label: "Sold For", value: "$99,999", icon: "asking" },
      { label: "Profit Multiple", value: "1.08x", icon: "multiple" },
    ],
    askingPrice: 99999,
    speakHref: "#book-a-call",
    viewHref: "/deals/24",
  },
 {
    id: "23",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/flexwrap.jpg",
    description:
      "A 6 Month Old Health & Wellness Brand With Explosive Growth. Revenue Of $1.8m Whilst Netting $231K In Profit.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,886,676", icon: "revenue" },
      { label: "TTM Profit", value: "$231,003", icon: "profit" },
      { label: "Monthly Profit", value: "$38,500", icon: "monthly" },
      { label: "Site Age", value: "6 Months", icon: "age" },
      { label: "Sold For", value: "$199,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.86x", icon: "multiple" },
    ],
    askingPrice: 199999,
    speakHref: "#book-a-call",
    viewHref: "/deals/23",
  },
 {
    id: "22",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/veluna.jpg",
    description:
      "A 9 Month Old Health & Wellness Store Selling Back Pain Relief Products. Total Revenue Exceeds $120k Whilst Profiting $18k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$124,503", icon: "revenue" },
      { label: "TTM Profit", value: "$18,081", icon: "profit" },
      { label: "Monthly Profit", value: "$2,260", icon: "monthly" },
      { label: "Site Age", value: "9 Months", icon: "age" },
      { label: "Sold For", value: "$14,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.83x", icon: "multiple" },
    ],
    askingPrice: 14999,
    speakHref: "#book-a-call",
    viewHref: "/deals/22",
  },
 {
    id: "21",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/ethale.jpg",
    description:
      "A 1+ Year Old Subscription-Based Supplement Store With Explosive Growth. Total Revenue Exceeds $1.1M Whilst Netting $190K+. Over $150K In Monthly Subscribers.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,356,456", icon: "revenue" },
      { label: "TTM Profit", value: "$238,785", icon: "profit" },
      { label: "Monthly Profit", value: "$19,898", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Sold For", value: "$285,000", icon: "asking" },
      { label: "Profit Multiple", value: "1.19x", icon: "multiple" },
    ],
    askingPrice: 285000,
    speakHref: "#book-a-call",
    viewHref: "/deals/21",
  },
 {
    id: "20",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/wake-loop.jpg",
    description:
      "An 8 Month Old Branded Health Store Selling Sleep Enhancing Watches. Total Revenue $118k | Total Net Profit $18k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$118,722", icon: "revenue" },
      { label: "TTM Profit", value: "$18,920", icon: "profit" },
      { label: "Monthly Profit", value: "$2,365", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Sold For", value: "$12,500", icon: "asking" },
      { label: "Profit Multiple", value: "1.51x", icon: "multiple" },
    ],
    askingPrice: 12500,
    speakHref: "#book-a-call",
    viewHref: "/deals/20",
  },
 {
    id: "19",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "Shopify | Design & Style",
    coverImage: "/assets/deals/aussie tactix.jpg",
    description:
      "An 8 Month Old Fully Automated Dropshipping Clothing Store Selling In Australia. Total Revenue Exceeds $240k | Net Profit $44k | Stable & Consistent",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$322,452", icon: "revenue" },
      { label: "TTM Profit", value: "$58,999", icon: "profit" },
      { label: "Monthly Profit", value: "$7,374", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Sold For", value: "$22,500", icon: "asking" },
      { label: "Profit Multiple", value: "0.38x", icon: "multiple" },
    ],
    askingPrice: 22500,
    speakHref: "#book-a-call",
    viewHref: "/deals/19",
  },
 {
    id: "18",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "Shopify | Design & Style",
    coverImage: "/assets/deals/jouvie.jpg",
    description:
      "A 2+ Year Old Watch Store With Stable & Consistent Profits. Total Revenue $2M | Total Net Profit $270k | Perfect For First Time Buyers",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$869,291", icon: "revenue" },
      { label: "TTM Profit", value: "$113,665", icon: "profit" },
      { label: "Monthly Profit", value: "$9,472", icon: "monthly" },
      { label: "Site Age", value: "2+ Years", icon: "age" },
      { label: "Sold For", value: "$99,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.87x", icon: "multiple" },
    ],
    askingPrice: 99999,
    speakHref: "#book-a-call",
    viewHref: "/deals/18",
  },
 {
    id: "17",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/bluile.jpg",
    description:
      "A Fast-Growing Skincare Brand Built On A Proven, Custom Collagen Formula. Over $776K in sales & $137K profit With $38K+ Monthly Subscriptions",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$837,290", icon: "revenue" },
      { label: "TTM Profit", value: "$154,267", icon: "profit" },
      { label: "Monthly Profit", value: "$15,426", icon: "monthly" },
      { label: "Site Age", value: "10 Months", icon: "age" },
      { label: "Sold For", value: "$124,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.81x", icon: "multiple" },
    ],
    askingPrice: 124999,
    speakHref: "#book-a-call",
    viewHref: "/deals/17",
  },
 {
    id: "16",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/nurvate.jpg",
    description:
      "A Young & Exciting Health & Wellness Store. Total Revenue Generated $200k | Total Net Profit $29k+ | Full Team Included To Manage & Scale The Business.",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$205,720", icon: "revenue" },
      { label: "TTM Profit", value: "$29,566", icon: "profit" },
      { label: "Monthly Profit", value: "$9,855", icon: "monthly" },
      { label: "Site Age", value: "3 Months", icon: "age" },
      { label: "Sold For", value: "$29,999", icon: "asking" },
      { label: "Profit Multiple", value: "1x", icon: "multiple" },
    ],
    askingPrice: 29999,
    speakHref: "#book-a-call",
    viewHref: "/deals/16",
  },
 {
    id: "15",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "Shopify | Home & Garden",
    coverImage: "/assets/deals/solar-energy.webp",
    description:
      "An Approaching 2 Year Old Home Decor Automated Shopify Store. Total Revenue $720k | Total Net Profit $200k+. Fully Automated & Passive",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$711,631", icon: "revenue" },
      { label: "TTM Profit", value: "$193,659", icon: "profit" },
      { label: "Monthly Profit", value: "$16,138", icon: "monthly" },
      { label: "Site Age", value: "1.8 Years", icon: "age" },
      { label: "Sold For", value: "$160,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.67x", icon: "multiple" },
    ],
    askingPrice: 160000,
    speakHref: "#book-a-call",
    viewHref: "/deals/15",
  },
 {
    id: "14",
    recentlySold: true,
    platform: "Shopify",
    niche: "Home & Garden",
    title: "Shopify | Home & Garden",
    coverImage: "/assets/deals/bonco.jpeg",
    description:
      "A 1 Year Old French Dropshipping Store Selling General Products. Total Revenue Of $670k With A NET Profit Of $146k. Growing MoM & Has Stable Income",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$657,572", icon: "revenue" },
      { label: "TTM Profit", value: "$122,895", icon: "profit" },
      { label: "Monthly Profit", value: "$10,241", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Sold For", value: "$65,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.53x", icon: "multiple" },
    ],
    askingPrice: 65000,
    speakHref: "#book-a-call",
    viewHref: "/deals/14",
  },
 {
    id: "13",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/glossan.jpg",
    description:
      "A 7 Month Old Lipstick Brand Selling In The U.S Market. Total Revenue Exceeds $352k Whilst Netting $52k. Ready For New Ownership & Fresh Minds",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$395,085", icon: "revenue" },
      { label: "TTM Profit", value: "$61,039", icon: "profit" },
      { label: "Monthly Profit", value: "$8,719", icon: "monthly" },
      { label: "Site Age", value: "7 Months", icon: "age" },
      { label: "Sold For", value: "$30,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.49x", icon: "multiple" },
    ],
    askingPrice: 30000,
    speakHref: "#book-a-call",
    viewHref: "/deals/13",
  },
 {
    id: "12",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/curlic.jpg",
    description:
      "A 1 Year Old Branded Hair Care Store Selling In The U.S. Total Revenue Exceeds $660k+ | NET Profit $69k | Ready To Be Scaled Into New Product Verticals",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$732,661", icon: "revenue" },
      { label: "TTM Profit", value: "$84,107", icon: "profit" },
      { label: "Monthly Profit", value: "$7,008", icon: "monthly" },
      { label: "Site Age", value: "1+ Year", icon: "age" },
      { label: "Sold For", value: "$69,999", icon: "asking" },
      { label: "Profit Multiple", value: "0.83x", icon: "multiple" },
    ],
    askingPrice: 69999,
    speakHref: "#book-a-call",
    viewHref: "/deals/12",
  },
 {
    id: "11",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/vivo-sleep.jpg",
    description:
      "A 7 Month Old Neck Mobility Relief Brand Selling In The U.S Market. Total Sales $300k+ | Total Net Profit $81k+ | Ready To Expand",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$333,447", icon: "revenue" },
      { label: "TTM Profit", value: "$81,524", icon: "profit" },
      { label: "Monthly Profit", value: "$11,646", icon: "monthly" },
      { label: "Site Age", value: "7 Months", icon: "age" },
      { label: "Sold For", value: "$70,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.86x", icon: "multiple" },
    ],
    askingPrice: 70000,
    speakHref: "#book-a-call",
    viewHref: "/deals/11",
  },
 {
    id: "10",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/norma.jpg",
    description:
      "A 7 Month Old Fitness Store Selling Balance & Mobility Boards. Aggressive Scale As Revenue Exceeds $1.6M With A NET Profit Of $300k+",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,632,510", icon: "revenue" },
      { label: "TTM Profit", value: "$302,928", icon: "profit" },
      { label: "Monthly Profit", value: "$43,275", icon: "monthly" },
      { label: "Site Age", value: "7 Months", icon: "age" },
      { label: "Sold For", value: "$300,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.99x", icon: "multiple" },
    ],
    askingPrice: 300000,
    speakHref: "#book-a-call",
    viewHref: "/deals/10",
  },
 {
    id: "9",
    recentlySold: true,
    platform: "Shopify",
    niche: "Design & Style",
    title: "Shopify | Design & Style",
    coverImage: "/assets/deals/barestep.jpg",
    description:
      "An Approaching 3 Year Old Shoe Brand Selling In The U.S & International Markets. Total Revenue $3.4M | Net Profit $800k+ | Consistent & Stable",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$2,654,777", icon: "revenue" },
      { label: "TTM Profit", value: "$324,168", icon: "profit" },
      { label: "Monthly Profit", value: "$27,014", icon: "monthly" },
      { label: "Site Age", value: "2+ Years", icon: "age" },
      { label: "Sold For", value: "$205,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.63x", icon: "multiple" },
    ],
    askingPrice: 205000,
    speakHref: "#book-a-call",
    viewHref: "/deals/9",
  },
 {
    id: "8",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/loravey.jpg",
    description:
      "A Rapid Growing Soap Brand Combating Fungal Related Issues. Over 9,000 Customers Subscribed To Receive Monthly Soap Bars | Net Profit Exceeds $300k",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,562,260", icon: "revenue" },
      { label: "TTM Profit", value: "$312,039", icon: "profit" },
      { label: "Monthly Profit", value: "$39,004", icon: "monthly" },
      { label: "Site Age", value: "7 Months", icon: "age" },
      { label: "Sold For", value: "$350,000", icon: "asking" },
      { label: "Profit Multiple", value: "1.12x", icon: "multiple" },
    ],
    askingPrice: 350000,
    speakHref: "#book-a-call",
    viewHref: "/deals/8",
  },
 {
    id: "7",
    recentlySold: true,
    platform: "Shopify",
    niche: "Health & Beauty",
    title: "Shopify | Health & Beauty",
    coverImage: "/assets/deals/gel-cushon.jpg",
    description:
      "An 8 Month Old Health Store Selling A Natural Pain Relief Product | Explosive Revenue Of $1.9M | Total Net Profit $243k | Ready For SKU Expansion",
    verified: true,
    metrics: [
      { label: "TTM Revenue", value: "$1,894,494", icon: "revenue" },
      { label: "TTM Profit", value: "$243,075", icon: "profit" },
      { label: "Monthly Profit", value: "$30,384", icon: "monthly" },
      { label: "Site Age", value: "8 Months", icon: "age" },
      { label: "Sold For", value: "$185,000", icon: "asking" },
      { label: "Profit Multiple", value: "0.82x", icon: "multiple" },
    ],
    askingPrice: 185000,
    speakHref: "#book-a-call",
    viewHref: "/deals/7",
  },
];
