// Zero-dependency blog content. Posts are structured data rendered by the
// /blog routes with plain JSX, so there is no MDX build step or extra package.
// Every post targets a query a US/UK creator actually searches, and links back
// to the most relevant product/landing page.

export type BlogLink = { label: string; href: string };

export type BlogCta = {
  heading: string;
  body: string;
  label: string;
  href: string;
  note?: string;
};

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: BlogLink[];
  /** Contextual conversion card rendered after the section. */
  cta?: BlogCta;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  readingMinutes: number;
  tag: string;
  related: string;
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "link-in-bio-vs-creator-os",
    title: "Link-in-bio vs a full creator platform: what actually grows your business",
    description:
      "A link-in-bio page gets people to your links. A creator platform gets them to pay, book and subscribe. Here is how to decide what you really need.",
    date: "2026-10-20",
    readingMinutes: 5,
    tag: "Strategy",
    related: "/linktree-alternative",
    sections: [
      {
        paragraphs: [
          "Most creators start with a link-in-bio because it is the fastest way to point an audience somewhere. It works — until you need that audience to do something more than tap a link.",
          "The moment you sell a product, run a course, take bookings or build an email list, a link-in-bio tool becomes a bottleneck. You end up stitching three or four services together and losing track of what actually converts.",
        ],
      },
      {
        heading: "What a link-in-bio is good at",
        paragraphs: [],
        bullets: [
          "One tidy page that holds all your links",
          "A simple, familiar destination for social bios",
          "Very fast to set up and free to start",
        ],
      },
      {
        heading: "Where it runs out of road",
        paragraphs: [],
        bullets: [
          "Selling digital products usually needs a separate store tool",
          "Courses, bookings and email are not included",
          "Analytics stop at clicks — they cannot tell you what made money",
          "Leads live in someone else's tool, not your list",
        ],
      },
      {
        heading: "What to look for instead",
        paragraphs: [
          "If you are earning — or plan to — look for a platform where the bio page, store, courses, bookings, email and analytics are the same product with the same login. That is the difference between a link hub and a business.",
          "You should not have to pay for five subscriptions to run one creator business, and you especially should not have to give up ownership of your audience to do it.",
        ],
      },
      {
        heading: "The practical test",
        paragraphs: [
          "Ask one question: can a follower go from your page to paying you, booking you and joining your list without leaving your brand? If the answer is no, you have outgrown a link-in-bio tool.",
        ],
      },
    ],
  },
  {
    slug: "how-to-sell-digital-products-without-a-developer",
    title: "How to sell digital products without a developer",
    description:
      "A step-by-step path to listing, pricing and selling your first digital product as a creator — with the tools that handle checkout, receipts and delivery for you.",
    date: "2026-10-22",
    readingMinutes: 6,
    tag: "Monetization",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Selling a digital product is one of the fastest ways for a creator to earn. The good news: you do not need a developer, a designer or a checkout built from scratch.",
          "Here is the whole job, in order, and what you actually need at each step.",
        ],
      },
      {
        heading: "1. Pick something small and specific",
        paragraphs: [
          "Your first product should solve one problem for one person. A template, a checklist, a presets pack, a short guide. Small products ship faster and tell you what your audience will pay for.",
        ],
      },
      {
        heading: "2. Choose a store that already handles payments",
        paragraphs: [
          "You want a hosted store with secure checkout and automatic receipts, so you never touch card data and every buyer gets proof of purchase. Look for one that lives on your own branded page, not buried in a marketplace.",
        ],
        links: [
          { label: "Best Platforms to Sell Digital Products in the UK (2026)", href: "/blog/best-platforms-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "3. Price it so it can grow",
        paragraphs: [
          "Start low enough to remove hesitation — often under $20 — and raise it once you have testimonials. You can always create a bigger product later; you cannot un-launch a price you never tested.",
        ],
      },
      {
        heading: "4. Share one link everywhere",
        paragraphs: [
          "Send every channel to a single bio page where people can browse and buy. Fewer links means fewer places for a buyer to get lost.",
        ],
      },
      {
        heading: "5. Watch what sells, then double down",
        paragraphs: [
          "Use first-party analytics to see which traffic source and which product actually convert. Then make more of the thing that worked.",
        ],
      },
    ],
  },
  {
    slug: "creator-tool-stack-2026",
    title: "The 2026 creator tool stack: what you actually need (and what you can drop)",
    description:
      "Creators are paying for more tools than they use. Here is a lean 2026 stack that covers bio, store, courses, bookings, email and analytics without the bloat.",
    date: "2026-10-24",
    readingMinutes: 5,
    tag: "Tools",
    related: "/all-in-one-creator-platform",
    sections: [
      {
        paragraphs: [
          "The average creator pays for a link-in-bio tool, a store, a course platform, a scheduler, an email tool and an analytics dashboard — and still has no idea which channel makes money.",
          "You do not need six logins. You need one place where the audience, the content and the revenue meet.",
        ],
      },
      {
        heading: "What to keep",
        paragraphs: [],
        bullets: [
          "One bio page that is your home base",
          "One store with checkout and receipts",
          "One course and booking system for services",
          "One email list you own",
          "One analytics view across all of it",
        ],
      },
      {
        heading: "What to drop",
        paragraphs: [],
        bullets: [
          "Duplicate schedulers that each cost a subscription",
          "Marketplace-only stores that keep your customer data",
          "Analytics tools that stop at clicks and never reach revenue",
        ],
      },
      {
        heading: "The rule that keeps the stack small",
        paragraphs: [
          "Everything should share one login, one brand and one source of truth for leads and revenue. If a tool cannot pass data to the next, it is creating work instead of removing it.",
        ],
        links: [
          { label: "Payhip vs Gumroad vs Beacons vs CreatorOS: Which is Best for UK Creators?", href: "/blog/payhip-vs-gumroad-vs-beacons-vs-creatoros" },
        ],
      },
    ],
  },
  {
    slug: "how-to-monetize-a-podcast",
    title: "How to monetize a podcast without waiting for a sponsor",
    description:
      "Sponsors are one income stream, not the only one. Here is how podcasters turn listeners into buyers with memberships, products, bookings and a list they own.",
    date: "2026-10-26",
    readingMinutes: 6,
    tag: "Monetization",
    related: "/podcast-monetization",
    sections: [
      {
        paragraphs: [
          "Most podcasters chase sponsors first and wait months for a deal that pays less than they hoped. The faster path is to sell something directly to the listeners you already have.",
          "Your audience is warmed up by your voice every episode. That trust converts far better than a cold ad — you just need somewhere to send them.",
        ],
      },
      {
        heading: "The income streams that do not need a sponsor",
        paragraphs: [],
        bullets: [
          "A membership or paid bonus feed for superfans",
          "Digital products: transcripts, guides, presets, templates",
          "A course built from your best episodes",
          "Paid booking for coaching or consulting calls",
          "Affiliate links for the gear and tools you already mention",
        ],
      },
      {
        heading: "Give every episode a destination",
        paragraphs: [
          "A shout-out with no link is a dead end. Send listeners to one page where they can subscribe, buy, book or join your list — and say it out loud in the episode and in the show notes.",
          "That single destination should carry your brand, not a marketplace that keeps the customer relationship for itself.",
        ],
      },
      {
        heading: "Own the list, not just the feed",
        paragraphs: [
          "Algorithms and platforms change; your email list does not. Offer a free download or bonus episode in exchange for an email, then sell to that list when you launch.",
        ],
      },
      {
        heading: "Measure what pays",
        paragraphs: [
          "Track which episode, which link and which call to action actually produced revenue. Double down on the format that converts instead of guessing.",
        ],
      },
    ],
  },
  {
    slug: "how-to-take-bookings-as-a-coach",
    title: "How to take bookings as a coach or consultant",
    description:
      "A simple system for coaches to show availability, take paid bookings and follow up — without juggling a scheduler, a payment link and a spreadsheet.",
    date: "2026-10-16",
    readingMinutes: 5,
    tag: "Services",
    related: "/coach-booking",
    sections: [
      {
        paragraphs: [
          "Coaches lose bookings in the gap between wanting a session and paying for one. Every extra step — a form, a separate payment link, a back-and-forth email — is a place a client drops off.",
          "The fix is to make booking and paying the same action, on a page that already has your credibility on it.",
        ],
      },
      {
        heading: "What a booking flow needs",
        paragraphs: [],
        bullets: [
          "Your availability, shown honestly and in the client's time zone",
          "Payment taken at the moment of booking, not after",
          "A confirmation and reminder that sends itself",
          "A record of who booked, what they paid and what is next",
        ],
      },
      {
        heading: "Put bookings next to everything else",
        paragraphs: [
          "Clients often discover you through a product, a podcast or social, then decide to book. If booking lives on a separate tool, you split that journey in two.",
          "Keep your bio page, products and bookings together so a follower can move from free to paid without leaving your brand.",
        ],
      },
      {
        heading: "Reduce no-shows",
        paragraphs: [
          "Taking payment up front, sending a reminder and asking for a short intake note all raise show-up rates. A paid booking is a committed booking.",
        ],
      },
      {
        heading: "Turn one session into a relationship",
        paragraphs: [
          "After the call, invite the client onto your email list and point them to the next step — a package, a course or a recurring slot. Bookings are the start of revenue, not the end.",
        ],
      },
    ],
  },
  {
    slug: "build-an-email-list-you-own",
    title: "How to build an email list you actually own",
    description:
      "Social followers are rented; an email list is owned. Here is how creators capture leads from their bio page, store and bookings — and keep them in one place.",
    date: "2026-10-17",
    readingMinutes: 5,
    tag: "Audience",
    related: "/linktree-alternative",
    sections: [
      {
        paragraphs: [
          "A follower on a social platform can disappear with a policy change or a bad month in the algorithm. An email list is the one audience asset you control.",
          "The good news is you do not need a separate email tool bolted onto three others — you need to capture the emails your audience already wants to give you.",
        ],
      },
      {
        heading: "Give people a reason to subscribe",
        paragraphs: [],
        bullets: [
          "A lead magnet: a checklist, a template, a mini-guide",
          "Early access to a product or a new episode",
          "A discount on their first purchase",
          "A heads-up when bookings open",
        ],
      },
      {
        heading: "Capture everywhere your audience is",
        paragraphs: [
          "Your bio page, your store checkout and your booking form are all natural points to grow the list. Someone who already bought or booked is the warmest subscriber you will ever get.",
          "Collect them into one list rather than scattering contacts across a store tool, a scheduler and a form builder.",
        ],
      },
      {
        heading: "One list beats five exports",
        paragraphs: [
          "When your store, courses, bookings and email share one login, every new buyer and booker joins the same audience. That is what makes the next launch easier than the last.",
        ],
      },
      {
        heading: "Respect the inbox",
        paragraphs: [
          "Send useful, infrequent emails. A small list that trusts you will out-earn a big list that ignores you every time.",
        ],
      },
    ],
  },
  {
    slug: "how-to-price-a-digital-product",
    title: "How to price your first digital product",
    description:
      "Pricing a digital product feels like guesswork. Here is a simple framework for setting, testing and raising prices as a creator without leaving money on the table.",
    date: "2026-10-18",
    readingMinutes: 5,
    tag: "Monetization",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "The most common pricing mistake is not charging too much — it is charging too little and never testing. A price you can change is a hypothesis; a price you never touch is a guess.",
          "Here is how to set a first price, then let real buyers tell you what to do next.",
        ],
      },
      {
        heading: "Start from the outcome, not the effort",
        paragraphs: [
          "Buyers pay for a result, not for how long you spent making the file. A one-page template that saves a freelancer five hours is worth more than a 40-page ebook that saves them nothing.",
        ],
      },
      {
        heading: "Use tiers when you can",
        paragraphs: [],
        bullets: [
          "Entry price: removes hesitation, gets you testimonials",
          "Standard price: your main offer once proof exists",
          "Premium price: adds coaching, a template pack or a community",
        ],
      },
      {
        heading: "Test in steps, not leaps",
        paragraphs: [
          "Raise the price by a modest amount and watch conversion. If sales hold, raise again. If they collapse, you found your ceiling — and you still learned something useful.",
        ],
      },
      {
        heading: "Watch which channel converts",
        paragraphs: [
          "The same product can sell at different rates from a podcast, an email and social. First-party analytics tell you where a price works and where the audience is simply wrong for it.",
        ],
      },
    ],
  },
  {
    slug: "best-platforms-to-sell-digital-products-uk",
    title: "Best Platforms to Sell Digital Products in the UK (2026)",
    description:
      "Comparing the best platforms for UK creators to sell digital products in 2026. Fees, features, pros & cons, and which one is right for you.",
    date: "2026-10-19",
    readingMinutes: 8,
    tag: "Monetization",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "For UK creators, the choice of platform to sell digital products has never been more important. With marketplace fees rising and creators wanting to own their audience, more people are moving away from marketplaces like Etsy and towards platforms that let them sell from their own store.",
          "This guide compares the top platforms for UK creators in 2026, looking at fees, features, and who each one is best for.",
        ],
      },
      {
        heading: "Top platforms compared",
        paragraphs: [
          "Here's a no-fluff comparison of the platforms UK creators are actually searching for right now.",
        ],
      },
      {
        heading: "Quick comparison",
        paragraphs: [],
        bullets: [
          "CreatorOS (usecreatoros.co) - Free plan available, keep more of your profits, all-in-one (bio, store, courses, bookings, email), fully customisable storefront, ideal for building a business you own",
          "Payhip - Free plan, competitive fees, great for digital downloads, growing in popularity (+700%), less all-in-one than CreatorOS",
          "Gumroad - Free plan, easy to use, popular, but platform fees add up over time and you don't fully own your customer relationships in the same way",
          "Beacons - Freemium, best for link-in-bio, some store support but limited for a full digital product business",
          "Stan Store - Powerful features, mostly paid plans, pricier for beginners",
          "Etsy - Free to start but marketplace model means fees stack up (listing, transaction, payment processing) and you don't own your audience",
        ],
      },
      {
        heading: "Fees breakdown for UK creators",
        paragraphs: [
          "When comparing platforms, look beyond 'free to start'. Factor in transaction fees, payment processing, and what you keep.",
        ],
        bullets: [
          "CreatorOS: Focus on keeping more of your profits with an all-in-one approach (no need for 5+ subscriptions).",
          "Payhip: Transparent pricing, but features can be limited depending on plan.",
          "Gumroad: Simple fee structure, but costs can add up as you scale.",
          "Beacons: Great for free link-in-bio, store features are more limited.",
          "Etsy: Listing fees + transaction fees + payment processing fees can take a significant cut, especially for high-volume sellers.",
        ],
      },
      {
        heading: "Pros and cons",
        paragraphs: [],
        bullets: [
          "CreatorOS Pros: All-in-one, own your audience, no need to stitch tools together, built for creators. Cons: Newer platform (but growing fast).",
          "Payhip Pros: Easy to use, good for downloads, rising fast. Cons: Less all-in-one, fewer business-building tools.",
          "Gumroad Pros: Simple, well-known. Cons: Fees add up, less control over customer relationships.",
          "Beacons Pros: Great free link-in-bio. Cons: Not ideal as a full store for digital products/courses.",
          "Etsy Pros: Built-in discovery. Cons: You don't own your audience, fees stack up, harder to build a brand.",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "If you just want to test selling a PDF, Payhip or Gumroad are fine. If you want to build a real creator business you own - with your brand, your audience, your email list, courses, bookings and a store all in one place - CreatorOS is the strongest choice for UK creators in 2026.",
          "The trend is clear: creators are leaving marketplaces like Etsy (-10% search interest) in favour of platforms where they own their customer relationships.",
        ],
        links: [
          { label: "Payhip vs Gumroad vs Beacons vs CreatorOS: Which is Best for UK Creators?", href: "/blog/payhip-vs-gumroad-vs-beacons-vs-creatoros" },
        ],
      },
      {
        heading: "FAQ",
        paragraphs: [],
        bullets: [
          "Where to sell digital products for free? Many platforms offer free plans (CreatorOS, Payhip, Gumroad). Compare fees and what you actually keep.",
          "Is it better to sell on Etsy or my own website? Etsy gives discovery but you don't own your audience or full control. Selling on your own store (like CreatorOS) gives you long-term control and better margins.",
          "Do I need a developer to sell digital products in the UK? No. Modern platforms handle checkout, payments, receipts and delivery for you.",
        ],
      },
    ],
  },
  {
    slug: "payhip-vs-gumroad-vs-beacons-vs-creatoros",
    title: "Beacons vs Gumroad vs Payhip vs CreatorOS (UK Fees & Features, 2026)",
    description:
      "Beacons vs Gumroad vs Payhip vs CreatorOS for UK creators: compare fees, what you keep, ownership, and features to pick the best platform to sell digital products.",
    date: "2026-10-23",
    readingMinutes: 7,
    tag: "Tools",
    related: "/all-in-one-creator-platform",
    sections: [
      {
        paragraphs: [
          "Payhip (+700%), Gumroad (+400%) and Beacons (Breakout) are all seeing massive search growth in the UK as creators look for places to sell digital products. But which one actually helps you build a business you own?",
          "This comparison cuts through the hype and focuses on what matters: fees, customer ownership, and building beyond just a single product.",
        ],
      },
      {
        heading: "Head-to-head comparison",
        paragraphs: [],
        bullets: [
          "CreatorOS: All-in-one platform (bio page, store, courses, bookings, email, analytics). You own your brand and audience. Keep more of your profits. Best for building a long-term creator business.",
          "Payhip: Great for digital downloads, simple setup, growing fast. Good for selling files, but less comprehensive for courses, bookings, or building a full business stack.",
          "Gumroad: Very easy to use and well-known. Great for getting started, but fees add up and it's more of a store than a full business platform.",
          "Beacons: Best-in-class link-in-bio. Some monetisation features exist, but it's not primarily built for selling digital products/courses at scale.",
        ],
      },
      {
        heading: "Fees & who keeps more",
        paragraphs: [
          "For UK creators, every pound matters. The key question: after platform fees and payment processing, how much do you actually keep?",
        ],
        bullets: [
          "CreatorOS: Designed to help you keep more by replacing multiple tools (link-in-bio, store, course platform, scheduler, email tool) with one platform.",
          "Payhip: Competitive, but you'll need other tools as you grow.",
          "Gumroad: Simple fees, but they add up over time.",
          "Beacons: Mostly link-in-bio focused; monetisation features may have different fee structures.",
        ],
      },
      {
        heading: "Customer ownership & email list",
        paragraphs: [
          "This is the big one. If you don't own your customer relationships, you're building on rented land.",
        ],
        bullets: [
          "CreatorOS: Own your audience, build your email list, capture leads from bio, store and bookings all in one place.",
          "Payhip: You can collect emails, but it's not as integrated into a full business system.",
          "Gumroad: Customers exist on the platform; building a unified list across everything can be trickier.",
          "Beacons: Primarily a link hub - audience ownership is limited compared to a full platform.",
        ],
      },
      {
        heading: "Which one wins for UK creators?",
        paragraphs: [
          "For most UK creators looking to build a sustainable business: CreatorOS wins on 'owning your business'. If you just need to sell a single PDF this week, Payhip or Gumroad are quick options. If you want to grow from link-in-bio to full creator business (store + courses + bookings + email), CreatorOS is the clearest path.",
        ],
      },
      {
        heading: "Verdict",
        paragraphs: [
          "Payhip and Gumroad are great point solutions. Beacons is great for links. CreatorOS is built to be the one platform where your audience, content and revenue all meet - so you spend less time stitching tools together and more time creating.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-etsy-take-uk",
    title: "How Much Does Etsy Take From a UK Sale? (2026 Fees Breakdown)",
    description:
      "Exactly what Etsy takes from a UK sale in 2026 - listing fee, transaction fee, payment processing and the 0.48% Regulatory Operating Fee - with a worked example on a £20 digital download.",
    date: "2026-10-24",
    readingMinutes: 7,
    tag: "Monetization",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "You list a digital download at £20. It sells. Then Etsy takes its cut - and it is never just one fee.",
          "Here is the whole picture for UK sellers in 2026, with a worked example you can drop straight into a spreadsheet.",
        ],
      },
      {
        heading: "The four fees every UK sale pays",
        paragraphs: [
          "Etsy stacks four charges on the same order. Most sellers only quote the middle one, which is why their margin estimates come out too high.",
        ],
        bullets: [
          "Listing fee: £0.16 each time a listing is published or renewed. Auto-renew charges it again every four months, whether or not the item sells.",
          "Transaction fee: 6.5% of the item price, plus any shipping and gift wrap you charge.",
          "Payment processing: 4% + £0.20 per order through Etsy Payments in the UK.",
          "Regulatory Operating Fee: 0.48% of the item price plus shipping and gift wrap, charged on top of the other fees and subject to VAT where applicable.",
        ],
      },
      {
        heading: "Worked example: a £20 digital download",
        paragraphs: [
          "Take a £20 PDF with no shipping and no ads. Here is what leaves the sale.",
        ],
        bullets: [
          "Listing fee: £0.16",
          "Transaction fee at 6.5%: £1.30",
          "Payment processing at 4% + £0.20: £1.00",
          "Regulatory Operating Fee at 0.48%: £0.10",
          "Total fees: £2.56, or 12.8% of the sale",
          "You keep: £17.44",
        ],
      },
      {
        heading: "The fixed fees punish cheap products",
        paragraphs: [
          "Run the same maths on a £5 product and the percentage gets much worse: £0.91 in fees, or 18.2%. The listing fee and the £0.20 processing charge do not shrink with your price.",
          "That is why £3 to £5 digital downloads rarely work as a business on a marketplace. Either the price goes up or the volume has to be enormous.",
        ],
      },
      {
        heading: "Fee table at every price point",
        paragraphs: [
          "The percentage you lose depends on the price. Here is the same maths across the range UK digital sellers use most, with no shipping and no ads.",
        ],
        bullets: [
          "£5: £0.91 in fees, you keep £4.09 (18.2%)",
          "£12: £1.68 in fees, you keep £10.32 (14.0%)",
          "£20: £2.56 in fees, you keep £17.44 (12.8%)",
          "£35: £4.20 in fees, you keep £30.80 (12.0%)",
          "£50: £5.85 in fees, you keep £44.15 (11.7%)",
          "£100: £11.34 in fees, you keep £88.66 (11.3%)",
        ],
        links: [
          {
            label: "Run your own price through the Etsy fee calculator",
            href: "/etsy-fee-calculator",
          },
        ],
      },
      {
        heading: "The floor you can never get below",
        paragraphs: [
          "Look at the shape of those numbers: the percentage falls towards about 11% as the price rises, because only the two fixed fees (£0.16 listing and £0.20 processing) get diluted by a bigger order. The 6.5%, 4% and 0.48% move with the price and never shrink.",
          "That floor is the strongest argument for a £19 product over a £4 one. Four £5 sales earn £16.36 after fees. One £20 sale earns £17.44 from a quarter of the transactions - more money, less admin, fewer support messages.",
        ],
      },
      {
        heading: "What else can take a bite",
        paragraphs: [
          "The four headline fees are not the whole story. These are the extras that surprise sellers at the end of the month.",
        ],
        bullets: [
          "Offsite Ads: 15% of the sale when Etsy advertises your listing and the buyer clicks the ad. It drops to 12% for sellers under the $10,000 threshold, and is optional below that level.",
          "VAT on Etsy's fees: UK sellers pay 20% VAT on the fees themselves. It is reclaimable if you are VAT registered, but it is real cash flow if you are not.",
          "Currency conversion: 2.5% when your listing currency differs from your payout currency.",
          "Refunds: you return the sale price, and payment processing fees are generally not returned to you.",
        ],
      },
      {
        heading: "Why digital sellers feel it more than physical sellers",
        paragraphs: [
          "For a handmade seller, Etsy's discovery is genuine value. Buyers arrive already searching, and the marketplace fee buys access to that demand.",
          "For a digital download the maths is different. The product costs nothing to duplicate, so the only real cost is acquiring the buyer - and on a marketplace you pay to acquire the same buyer again on every repeat purchase.",
          "There is also a structural limit. Etsy's policies restrict how you can use buyer details for marketing outside Etsy, so you cannot build a list you own and email it before your next launch. The audience stays with the marketplace.",
        ],
      },
      {
        heading: "What the same £20 sale costs on your own store",
        paragraphs: [
          "Sell from your own branded page and the only unavoidable fee is your payment processor's. There is no listing fee, no transaction fee and no marketplace commission - just a small percentage plus a fixed amount per transaction.",
          "On a £20 sale that is about £0.50 through Stripe at 1.5% + 20p, or roughly £0.88 through PayPal at 2.9% + 30p. Against £2.56 on Etsy, you keep about two pounds more per order.",
          "The trade-off is honest: Etsy brings the buyers, your own store does not. You have to bring the traffic yourself through search, social, email and word of mouth. That is the work you are buying back when you skip the marketplace.",
        ],
        bullets: [
          "£20 on Etsy: you keep £17.44",
          "£20 on your own store: you keep about £19.50",
          "Difference: £2.06 per sale, or around £247 a year at ten sales a month",
        ],
        links: [
          { label: "Best Platforms to Sell Digital Products in the UK (2026)", href: "/blog/best-platforms-to-sell-digital-products-uk" },
          { label: "Sell digital products on your own branded store", href: "/sell-digital-products" },
          { label: "Payhip vs Gumroad fees: what UK creators actually keep", href: "/blog/payhip-vs-gumroad-fees-uk" },
        ],
        cta: {
          heading: "Keep the £2.06 — and the buyer's email",
          body: "CreatorOS gives you a branded store, checkout and an email list you own, with no listing, transaction or marketplace fee. Start on the free plan, connect your payment account, and keep the customer relationship Etsy cannot give you.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · UK plans from £7/month, prices include tax",
        },
      },
      {
        heading: "FAQ",
        paragraphs: [
          "These are the questions UK sellers ask most often about Etsy fees.",
        ],
        bullets: [
          "Does Etsy take 6.5% or more? 6.5% is only the transaction fee. Add payment processing at 4% + £0.20, the fixed listing fee and the 0.48% Regulatory Operating Fee, and a £20 digital sale loses roughly 13%.",
          "Is Etsy cheaper than my own store? For paid discovery, sometimes yes. For repeat sales, bundles and email marketing, your own store keeps far more.",
          "Do the numbers change? Yes. Etsy adjusts fees and thresholds regularly, so check the current UK fee schedule before you price a product. The figures here are for illustration.",
        ],
      },
    ],
  },
  {
    slug: "etsy-alternative-for-uk-creators",
    title: "The Best Etsy Alternative for UK Creators in 2026 (and When to Stay)",
    description:
      "When leaving Etsy actually pays, what you lose when you go, and a 90-day migration plan that does not cost you sales along the way.",
    date: "2026-10-25",
    readingMinutes: 8,
    tag: "Strategy",
    related: "/all-in-one-creator-platform",
    sections: [
      {
        paragraphs: [
          "Every UK creator who sells on Etsy eventually asks the same question: should I move to my own store? The honest answer depends less on fees than on where your buyers come from.",
          "This guide covers when Etsy is still the right call, what you genuinely lose by leaving, and how to migrate without a gap in income.",
        ],
      },
      {
        heading: "When Etsy is still the right answer",
        paragraphs: [
          "Etsy is not a mistake. It is a demand rental, and for some creators that rental is a bargain.",
        ],
        bullets: [
          "You sell physical or handmade goods where browsing and discovery drive the sale.",
          "You are still testing whether anyone wants the product at all.",
          "You want checkout, receipts and buyer protection handled for you from day one.",
          "You have no audience yet and no budget for ads.",
        ],
      },
      {
        heading: "The cost of staying",
        paragraphs: [
          "On a £20 digital sale, Etsy's fees land around 12.8% once listing, transaction, payment processing and the Regulatory Operating Fee are added. On a £5 download it climbs past 18%.",
          "The bigger cost is not the percentage. It is that repeat buyers cost you the full fee every time, and you cannot take the relationship with you. Five years of sales on a marketplace leaves you with a shop, not an audience.",
        ],
        links: [
          { label: "How Much Does Etsy Take From a UK Sale? (2026 Fees Breakdown)", href: "/blog/how-much-does-etsy-take-uk" },
        ],
      },
      {
        heading: "What you actually lose when you leave",
        paragraphs: [
          "Be clear-eyed about this: Etsy sends you buyers. Your own store sends you nothing on day one.",
          "Most sellers who leave without a traffic plan earn less for the first three to six months. The fee saving is real but small compared with the loss of marketplace discovery, and it takes time for search rankings, email and social to fill the gap.",
        ],
      },
      {
        heading: "What you gain",
        paragraphs: [
          "Once traffic is solved, ownership compounds in a way marketplace sales never do.",
        ],
        bullets: [
          "Full margin on every sale, including repeat purchases.",
          "An email list you own and can market to before a launch.",
          "Room for bundles, courses, bookings and subscriptions that a marketplace listing cannot hold.",
          "Your own brand, your own pricing, your own refund policy.",
          "No risk of a suspended account wiping out your entire income overnight.",
        ],
      },
      {
        heading: "Etsy versus your own store after twelve months",
        paragraphs: [
          "Numbers settle this argument faster than opinions. Say you sell 40 digital products a month at £20, which is about £800 in revenue.",
        ],
        bullets: [
          "Etsy at roughly 12.8% in fees: about £102 a month, or £1,229 a year.",
          "Your own store on a free plan: about £20 a month in processing, or £240 a year.",
          "Difference: about £989 a year, before you count repeat buyers you can email for free.",
        ],
      },
      {
        heading: "The honest counterweight",
        paragraphs: [
          "That £989 is only a saving if you can replace Etsy's discovery. If paid ads, content and outreach cost more than £989 a year to produce the same £800 a month, then Etsy is still doing its job and leaving is a pay cut dressed up as a fee cut.",
          "Run that comparison with your own numbers before you migrate. The question is never are the fees lower, it is what does a buyer cost me on each channel.",
        ],
      },
      {
        heading: "Signs you have outgrown Etsy",
        paragraphs: [
          "Most sellers wait until they are frustrated rather than until they are ready. These are the practical signals.",
        ],
        bullets: [
          "You have repeat customers and no way to email them before a launch.",
          "Most of your traffic already comes from your own social accounts, not Etsy search.",
          "You want to sell a course, a booking or a bundle that a single listing cannot hold.",
          "A fee change or an account suspension would wipe out most of your income.",
          "You have stopped raising prices because the marketplace fee makes each increase feel pointless.",
        ],
      },
      {
        heading: "Three migration mistakes to avoid",
        paragraphs: [
          "The plan below works. These are the ways sellers break it.",
        ],
        bullets: [
          "Closing the Etsy shop before the new store has traffic. Run both for at least 90 days.",
          "Copying the marketplace listing word for word. Your own store needs a page written for search and for trust, with your name and face on it.",
          "Moving every product at once. Migrate the three best sellers, learn what converts, then move the rest.",
        ],
      },
      {
        heading: "A 90-day migration plan that protects sales",
        paragraphs: [
          "The mistake is closing the Etsy shop on day one. Run both channels while you build the thing Etsy cannot give you: your own audience.",
        ],
        bullets: [
          "Days 1 to 30: build the store and move your three best-selling products across. Keep every Etsy listing live.",
          "Days 1 to 90: publish consistently on the platforms where your buyers already are - search-friendly blog posts, short video, Pinterest - and send that traffic to your own store.",
          "Throughout: build an email list from your own store with a free download, then email it before every launch.",
          "Only reduce Etsy once your own store is covering the revenue you would lose, not before.",
        ],
      },
      {
        heading: "One rule that keeps you out of trouble",
        paragraphs: [
          "Do not use Etsy to push buyers into buying elsewhere. Etsy's fee-avoidance policy covers exactly that, and accounts get closed for it.",
          "The compliant route is to build your audience off Etsy - social, search, email - and let buyers find your own store independently. Grow the audience in parallel rather than poaching the marketplace.",
        ],
      },
      {
        heading: "Which platform should you move to",
        paragraphs: [
          "If you only need a checkout for downloads, Payhip and Gumroad are quick and cheap to start. If you want the store, bio page, courses, bookings and email in one place, an all-in-one creator platform saves both subscription cost and the friction of stitching tools together.",
          "CreatorOS is built for that second case: one branded page for your audience, with a store, courses, bookings and email behind it, free to start and no card required.",
        ],
        links: [
          { label: "Payhip vs Gumroad vs Beacons vs CreatorOS: Which is Best for UK Creators?", href: "/blog/payhip-vs-gumroad-vs-beacons-vs-creatoros" },
          { label: "One platform for your whole creator business", href: "/all-in-one-creator-platform" },
        ],
      },
      {
        heading: "Verdict",
        paragraphs: [
          "Stay on Etsy while it is your only source of buyers. Move when you can point to another source - search, email or social - that already sends you sales. Leaving earlier than that is not a fee decision, it is a revenue cut.",
        ],
      },
    ],
  },
  {
    slug: "payhip-vs-gumroad-fees-uk",
    title: "Payhip vs Gumroad Fees: What UK Creators Actually Keep in 2026",
    description:
      "Payhip charges 5% on its free plan, Gumroad charges 10% + 50¢ per sale. Here is what that means on a real £20 sale, and when a monthly plan pays for itself.",
    date: "2026-10-25",
    readingMinutes: 7,
    tag: "Tools",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Payhip and Gumroad both let you sell a download in an afternoon. Their fee structures, however, are not close - and the gap widens as your revenue grows.",
          "Here are the current numbers, what they cost on a real £20 sale, and the point at which a monthly plan becomes cheaper than a percentage.",
        ],
      },
      {
        heading: "Payhip fees in 2026",
        paragraphs: [
          "Payhip charges a monthly subscription plus a transaction percentage, and payment processing is billed separately by Stripe or PayPal.",
        ],
        bullets: [
          "Free Forever: $0 per month, 5% transaction fee per sale.",
          "Plus: $29 per month, 2% transaction fee per sale.",
          "Pro: $99 per month, no Payhip transaction fee.",
          "On every plan, Stripe or PayPal still take their standard processing rate on top.",
        ],
      },
      {
        heading: "Gumroad fees in 2026",
        paragraphs: [
          "Gumroad has no monthly fee. Instead it takes a flat cut of each sale, and a much larger one when the buyer arrives through Gumroad Discover.",
        ],
        bullets: [
          "Direct sales: 10% + 50¢ per sale.",
          "Sales through Gumroad Discover: 30%.",
          "No monthly subscription and no separate processing fee line to reconcile.",
        ],
      },
      {
        heading: "A £20 sale, side by side",
        paragraphs: [
          "Assume a UK card payment through Stripe at roughly 1.5% + 20p, and a 50¢ Gumroad fixed fee converted at about £0.40. Figures are rounded for readability.",
        ],
        bullets: [
          "Payhip Free: £1.00 Payhip + £0.50 processing = £1.50 (7.5%)",
          "Payhip Plus: £0.40 Payhip + £0.50 processing = £0.90 (4.5%), plus $29 per month",
          "Payhip Pro: £0.00 Payhip + £0.50 processing = £0.50 (2.5%), plus $99 per month",
          "Gumroad: £2.00 Gumroad + £0.40 fixed = £2.40 (12%)",
        ],
      },
      {
        heading: "When the monthly fee pays for itself",
        paragraphs: [
          "Monthly plans only make sense above a revenue line. The maths is simple: divide the subscription by the percentage you save.",
        ],
        bullets: [
          "Payhip Free to Plus: saves 3%, costs $29 per month, so it wins above roughly $967 in monthly sales.",
          "Payhip Plus to Pro: saves 2% for an extra $70 per month, so it wins above roughly $3,500 in monthly sales.",
          "Payhip Free to Pro: saves 5% for $99 per month, so it wins above roughly $1,980 in monthly sales.",
          "Gumroad is the most expensive per sale at any volume, but the cheapest to abandon if a product flops.",
        ],
      },
      {
        heading: "The 30% Discover trap",
        paragraphs: [
          "Gumroad's 30% rate only applies when a buyer finds you through Gumroad Discover - but that is precisely the traffic you cannot generate yourself, so it is the sale you are most likely to need early on.",
        ],
        bullets: [
          "£20 sale direct on Gumroad: £17.60 net after 10% + 50¢.",
          "£20 sale through Discover: £14.00 net after 30%.",
          "£20 sale on Payhip Free: £18.50 net after 5% plus card processing.",
        ],
      },
      {
        heading: "What that means in practice",
        paragraphs: [
          "Thirty per cent is roughly what a marketplace charges. Discover is not a cheap growth channel - it is a marketplace wearing a different brand, and it only becomes worth it while you have no audience of your own.",
          "The moment you can send your own traffic, the same product on Payhip keeps about £4.50 more per £20 sale than Gumroad via Discover. That gap is the reason so many UK creators test on Gumroad and move once they have demand.",
        ],
      },
      {
        heading: "The monthly cost at real revenue levels",
        paragraphs: [
          "Subscriptions only look expensive in isolation. Here is what each option costs at three levels of monthly revenue, assuming a £20 average order value and UK card processing through Stripe at about 1.5% + 20p.",
        ],
        bullets: [
          "£500 a month: Payhip Free £37.50 - Payhip Plus £44.50 - Payhip Pro £88.50 - Gumroad £60",
          "£2,000 a month: Payhip Free £150 - Payhip Plus £112 - Payhip Pro £126 - Gumroad £240",
          "£5,000 a month: Payhip Free £375 - Payhip Plus £247 - Payhip Pro £201 - Gumroad £600",
        ],
      },
      {
        heading: "Two things that stand out",
        paragraphs: [
          "Gumroad is the most expensive option at every revenue level once you are selling steadily, because a flat percentage never rewards volume.",
          "Payhip Plus only beats the free plan above roughly £967 a month in sales, which is exactly the breakeven point calculated earlier in this guide. Below that, paying a subscription to save a percentage is a losing trade - and creators do it all the time because the word Pro sounds faster.",
        ],
      },
      {
        heading: "What neither fee includes",
        paragraphs: [
          "Both platforms sell you a checkout. Neither sells you a business.",
          "A bio page, a course platform, a booking calendar and an email tool are all separate subscriptions once you need them - typically another $30 to $100 per month, and another four logins to keep in sync. That cost usually dwarfs the difference between 5% and 10%.",
          "CreatorOS puts those pieces behind one branded page and one login, free to start, so a single sale does not have to pay for five tools.",
        ],
        links: [
          { label: "Payhip vs Gumroad vs Beacons vs CreatorOS: Which is Best for UK Creators?", href: "/blog/payhip-vs-gumroad-vs-beacons-vs-creatoros" },
          { label: "Best Platforms to Sell Digital Products in the UK (2026)", href: "/blog/best-platforms-to-sell-digital-products-uk" },
          { label: "How much does Etsy take from a UK sale?", href: "/blog/how-much-does-etsy-take-uk" },
          { label: "Compare CreatorOS plans", href: "/pricing" },
        ],
        cta: {
          heading: "One platform instead of five subscriptions",
          body: "CreatorOS puts the store, bio page, courses, bookings and email behind one branded page and one login. Free to start, no card required, so you can see what you keep before paying for another tool.",
          label: "Compare plans",
          href: "/pricing",
          note: "Free plan · Starter £7/month · GBP prices shown to UK visitors, tax included",
        },
      },
      {
        heading: "Verdict",
        paragraphs: [
          "Under about $1,000 a month in sales, Payhip Free beats Gumroad on fees and Gumroad beats Payhip on simplicity. Above that, Payhip Plus or Pro is clearly cheaper, and Gumroad's 10% starts to look expensive.",
          "If you plan to sell more than downloads - courses, bookings, an email list - the platform fee is the smaller decision. Choose the stack you will not have to rebuild in six months.",
        ],
      },
    ],
  },
  {
    slug: "how-to-sell-digital-products-uk",
    title: "How to Sell Digital Products in the UK (2026 Step-by-Step)",
    description:
      "A practical six-step path for UK creators: what to sell, how to price in pounds, the VAT question, delivery and refunds, and how to get the first ten buyers.",
    date: "2026-10-26",
    readingMinutes: 9,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Selling a digital product in the UK is genuinely simple to start and easy to get wrong in the details - pricing, VAT, delivery, refunds.",
          "This is the whole process, in the order you should do it. Nothing here needs a developer, a designer or an accountant on day one.",
        ],
      },
      {
        heading: "1. Pick something UK buyers already pay for",
        paragraphs: [
          "Your first product should solve one specific problem for one specific person. Broad ebooks sell badly; narrow tools sell well.",
        ],
        bullets: [
          "Templates: invoices, pitch decks, wedding stationery, social media kits.",
          "Spreadsheets and Notion systems: budgeting, freelance tracking, small business bookkeeping.",
          "Presets, fonts and design assets for other creators.",
          "Short practical guides and checklists - under 30 pages, one outcome.",
          "A recorded mini-course if you already teach this thing for free.",
        ],
      },
      {
        heading: "2. Price in pounds and know your fee floor",
        paragraphs: [
          "Price in GBP so UK buyers see the currency they think in, and work out your fees before you set the number - not after.",
          "A £5 product is rarely worth selling once fixed fees land on it. A £19 to £39 product gives you room to absorb fees, run the occasional discount and still make the sale worthwhile.",
        ],
        links: [
          { label: "How to price your first digital product", href: "/blog/how-to-price-a-digital-product" },
        ],
      },
      {
        heading: "Pricing benchmarks for UK digital products",
        paragraphs: [
          "If you have no idea where to start, these ranges reflect what UK creators charge for common formats. Treat them as a starting point, not a rule.",
        ],
        bullets: [
          "Single template or checklist: £7 to £15.",
          "Template pack or system of 5 to 20 files: £19 to £39.",
          "Recorded mini-course: £49 to £99.",
          "Live workshop with a recording: £29 to £79.",
          "Monthly membership: £9 to £29.",
        ],
      },
      {
        heading: "3. Check the VAT question before your first sale",
        paragraphs: [
          "Digital sales have their own VAT rules in the UK, and they are not the same as selling a physical item.",
          "Selling through a marketplace or platform usually means the platform handles VAT as the deemed supplier on those sales. Selling direct to consumers can put the liability on you, and the place-of-supply rules for digital services are stricter than the standard VAT threshold.",
          "This is the one step worth ten minutes with an accountant rather than a blog post. Get it right before you take money, not after. Nothing here is tax advice.",
        ],
      },
      {
        heading: "4. Set up checkout and delivery",
        paragraphs: [
          "Instant delivery is the whole appeal of a digital product, so the buying path has to be short: land on the page, pay, get the file.",
        ],
        bullets: [
          "Use a hosted checkout so you never touch card data.",
          "Deliver the file automatically by email and from an account area, so buyers can re-download.",
          "State the licence clearly: personal use, commercial use, or both.",
          "Write a refund policy that fits digital goods, and remember UK consumers normally have 14 days to cancel - that right can be lost for digital content only with explicit consent and acknowledgement at checkout.",
        ],
      },
      {
        heading: "5. Get the first ten buyers without ads",
        paragraphs: [
          "Ten sales teach you more than a month of planning. None of them need a budget.",
        ],
        bullets: [
          "Answer the question your product solves in public - Reddit, Facebook groups, forums - and link your store only where it is welcome.",
          "Post one short video a day showing the product in use, not the product page.",
          "Write the blog post that matches what buyers search, such as how much Etsy takes from a UK sale.",
          "Email or message the ten people most likely to need it, personally.",
          "Offer a launch price to the first twenty buyers and say so honestly.",
        ],
      },
      {
        heading: "6. Turn buyers into a list you own",
        paragraphs: [
          "The first sale is a transaction. The list is the business. Every buyer and every free-download subscriber should land in the same audience, so your second launch costs nothing to announce.",
          "Keep your store, courses, bookings and email on one platform where possible. Five tools means five exports and a list that never fully matches.",
        ],
        links: [
          { label: "Best Platforms to Sell Digital Products in the UK (2026)", href: "/blog/best-platforms-to-sell-digital-products-uk" },
          { label: "Start selling on CreatorOS", href: "/sell-digital-products" },
        ],
      },
      {
        heading: "A realistic first 90 days",
        paragraphs: [
          "This is the pace that produces sales without an existing audience. It assumes you already have a product and a store link.",
        ],
        bullets: [
          "Week 1: build the product and the page. One product, one checkout link, one email capture.",
          "Week 2: sell to warm contacts - your own followers, past clients, anyone who has asked you about this problem.",
          "Weeks 3 to 4: publish two short videos a week showing the product in use, plus one blog post answering the question it solves.",
          "Weeks 5 to 8: post in three communities a week where the problem is discussed, and add a free lead magnet to grow the list.",
          "Weeks 9 to 12: email the list, run one genuine launch window, then raise the price and keep selling.",
        ],
      },
      {
        heading: "Five mistakes that kill a first launch",
        paragraphs: [
          "None of these are technical. They are the reasons good products sell nothing.",
        ],
        bullets: [
          "Building for months and launching once. Ship something small in the first two weeks.",
          "Hiding the price. Buyers who cannot see it assume it is expensive.",
          "No email capture on the product page. Most visitors will not buy today, and you need a way back to them.",
          "Selling only to strangers. Your first ten buyers are usually people who already know you.",
          "Changing nothing after launch. The first ten sales are research - read the questions buyers ask before they pay.",
        ],
      },
      {
        heading: "FAQ",
        paragraphs: [
          "The three questions that come up before every first launch.",
        ],
        bullets: [
          "Do I need a company to sell digital products in the UK? No. A sole trader can sell from day one, though registering as self-employed with HMRC is required once you are trading.",
          "Can I sell digital products on Etsy? Yes, and Etsy brings buyers - but fees stack up and you do not own the customer relationship.",
          "How much does it cost to start? Under £20 for a domain, plus whatever platform you choose. CreatorOS is free to start with no card required.",
        ],
      },
    ],
  },
  {
    slug: "how-to-sell-digital-products-us",
    title: "How to Sell Digital Products in the US (2026 Step-by-Step)",
    description:
      "A practical path for US creators: what to sell, how to price in dollars, the state sales-tax question, delivery and refunds, and how to get the first ten buyers without ads.",
    date: "2026-10-30",
    readingMinutes: 9,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Selling a digital product in the US is simple to start and easy to get wrong in the details - pricing, sales tax, delivery, refunds.",
          "This is the whole process in the order you should do it. Nothing here needs a developer, a designer or an accountant on day one. It is written for a solo creator selling in dollars, not for a company with a finance team.",
        ],
      },
      {
        heading: "1. Pick something US buyers already pay for",
        paragraphs: [
          "Your first product should solve one specific problem for one specific person. Broad ebooks sell badly; narrow tools sell well.",
        ],
        bullets: [
          "Templates: resumes, pitch decks, invoices, social media kits.",
          "Spreadsheets and Notion systems: freelance tracking, budgeting, small business bookkeeping.",
          "Presets, fonts and design assets for other creators.",
          "Short practical guides and checklists - under 30 pages, one outcome.",
          "A recorded mini-course if you already teach this thing for free.",
        ],
      },
      {
        heading: "2. Price in dollars and know your fee floor",
        paragraphs: [
          "Price in USD so buyers see the currency they think in, and work out your fees before you set the number - not after.",
          "A $5 download is rarely worth selling once fixed fees land on it. A $19 to $39 product gives you room to absorb fees, run the occasional discount and still make the sale worthwhile.",
        ],
        links: [
          { label: "How to price your first digital product", href: "/blog/how-to-price-a-digital-product" },
        ],
      },
      {
        heading: "Pricing benchmarks for US digital products",
        paragraphs: [
          "If you have no idea where to start, these ranges reflect what US creators charge for common formats. Treat them as a starting point, not a rule.",
        ],
        bullets: [
          "Single template or checklist: $7 to $15.",
          "Template pack or system of 5 to 20 files: $19 to $39.",
          "Recorded mini-course: $49 to $99.",
          "Live workshop with a recording: $29 to $79.",
          "Monthly membership: $9 to $29.",
        ],
      },
      {
        heading: "3. The state sales-tax question",
        paragraphs: [
          "The US has no single national rule for digital goods. Whether a download, a course or a membership is taxable depends on the state, and states apply their own thresholds before an out-of-state seller has to register and collect.",
          "Two things make this manageable rather than scary. First, thresholds differ by state and change often, so check yours before you cross it rather than guessing. Second, if you sell through a merchant of record - a platform that is legally the seller of record - that platform collects and remits the tax on its sales, which removes most of the admin for a solo seller.",
          "Selling direct to buyers through your own Stripe or PayPal account keeps more of each sale, but the registration and filing become yours once you pass a state's threshold. This is the one step worth a short conversation with a US accountant rather than a blog post. Nothing here is tax advice.",
        ],
      },
      {
        heading: "4. Set up checkout and delivery",
        paragraphs: [
          "Instant delivery is the whole appeal of a digital product, so the buying path has to be short: land on the page, pay, get the file.",
        ],
        bullets: [
          "Use a hosted checkout so you never touch card data.",
          "Deliver the file automatically by email and from an account area, so buyers can re-download.",
          "State the licence clearly: personal use, commercial use, or both.",
          "Write a refund policy that fits digital goods. There is no single national cooling-off window for digital purchases in the US; state consumer-protection rules and card-network chargeback rules still apply, so say what you will and will not refund.",
        ],
        links: [
          { label: "Compare plans and start selling in dollars", href: "/pricing" },
        ],
        cta: {
          heading: "Checkout, delivery and your list in one place",
          body: "CreatorOS hosts the checkout, delivers files automatically, and keeps every buyer in an account area they can return to. Your store, courses, bookings and email sit behind one branded page instead of four logins.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month",
        },
      },
      {
        heading: "5. Get the first ten buyers without ads",
        paragraphs: [
          "Ten sales teach you more than a month of planning. None of them need a budget.",
        ],
        bullets: [
          "Answer the question your product solves in public - Reddit, Facebook groups, forums - and link your store only where it is welcome.",
          "Post one short video a day showing the product in use, not the product page.",
          "Write the blog post that matches what buyers search, such as how much a marketplace takes from each sale.",
          "Email or message the ten people most likely to need it, personally.",
          "Offer a launch price to the first twenty buyers and say so honestly.",
        ],
      },
      {
        heading: "6. Turn buyers into a list you own",
        paragraphs: [
          "The first sale is a transaction. The list is the business. Every buyer and every free-download subscriber should land in the same audience, so your second launch costs nothing to announce.",
          "Keep your store, courses, bookings and email on one platform where possible. Five tools means five exports and a list that never fully matches.",
        ],
        links: [
          { label: "The 2026 creator tool stack: what you actually need", href: "/blog/creator-tool-stack-2026" },
          { label: "How to build an email list you actually own", href: "/blog/build-an-email-list-you-own" },
          { label: "Start selling on CreatorOS", href: "/sell-digital-products" },
        ],
      },
      {
        heading: "A realistic first 90 days",
        paragraphs: [
          "This is the pace that produces sales without an existing audience. It assumes you already have a product and a store link.",
        ],
        bullets: [
          "Week 1: build the product and the page. One product, one checkout link, one email capture.",
          "Week 2: sell to warm contacts - your own followers, past clients, anyone who has asked you about this problem.",
          "Weeks 3 to 4: publish two short videos a week showing the product in use, plus one blog post answering the question it solves.",
          "Weeks 5 to 8: post in three communities a week where the problem is discussed, and add a free lead magnet to grow the list.",
          "Weeks 9 to 12: email the list, run one genuine launch window, then raise the price and keep selling.",
        ],
      },
      {
        heading: "Five mistakes that kill a first launch",
        paragraphs: [
          "None of these are technical. They are the reasons good products sell nothing.",
        ],
        bullets: [
          "Building for months and launching once. Ship something small in the first two weeks.",
          "Hiding the price. Buyers who cannot see it assume it is expensive.",
          "No email capture on the product page. Most visitors will not buy today, and you need a way back to them.",
          "Selling only to strangers. Your first ten buyers are usually people who already know you.",
          "Changing nothing after launch. The first ten sales are research - read the questions buyers ask before they pay.",
        ],
      },
      {
        heading: "FAQ",
        paragraphs: [
          "The three questions that come up before every first launch.",
        ],
        bullets: [
          "Do I need an LLC to sell digital products in the US? No. A sole proprietor can sell from day one. An LLC is a liability and tax decision, not a permission slip - ask an accountant if you are unsure.",
          "Can I sell digital products on Etsy or Gumroad? Yes, and they can bring buyers - but fees stack up and you do not own the customer relationship.",
          "How much does it cost to start? A domain is about $10 to $15 a year, plus whatever platform you choose. CreatorOS is free to start with no card required.",
        ],
      },
    ],
  },
  {
    slug: "how-to-sell-notion-templates",
    title: "How to Sell Notion Templates (UK & US Guide 2026)",
    description:
      "How to sell Notion templates in the UK and US: what to build, how to price them, where to sell, and how to get your first 10 buyers without ads.",
    date: "2026-11-20",
    readingMinutes: 8,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Notion templates are one of the fastest-growing digital product categories in 2026. Search interest for 'notion template' has grown 180% year over year in the UK and US, and top sellers on Gumroad and Etsy are earning four and five figures monthly from single templates.",
          "The barrier to entry is almost zero: you need a Notion account, a good idea, and a place to sell. This guide covers the whole process in the order you should do it.",
        ],
      },
      {
        heading: "What to build",
        paragraphs: [
          "The best-selling Notion templates solve one specific problem for one specific person. Vague templates like 'productivity dashboard' do not sell. Specific ones like 'freelance client tracker for designers' do.",
        ],
        bullets: [
          "Trackers: client tracker, habit tracker, finance tracker, content calendar",
          "Dashboards: business dashboard, student planner, project manager",
          "Systems: CRM, onboarding flow, SOP library, meeting notes system",
          "Templates for specific niches: real estate agent CRM, therapist session notes, teacher lesson planner",
        ],
        links: [
          { label: "How to price your first digital product", href: "/blog/how-to-price-a-digital-product" },
        ],
      },
      {
        heading: "How to price a Notion template",
        paragraphs: [
          "Notion templates typically sell between $5 and $49. The price depends on complexity, niche specificity, and whether you include support or updates.",
        ],
        bullets: [
          "$5 to $9: simple trackers and checklists (impulse buy range)",
          "$15 to $29: dashboards and systems with multiple views (sweet spot)",
          "$39 to $49: comprehensive systems with documentation, video walkthrough, and updates",
          "Bundle 3 related templates for $39 to $49 — bundles outsell singles 3 to 1",
        ],
      },
      {
        heading: "Where to sell",
        paragraphs: [
          "You have two options: marketplaces (Etsy, Gumroad, Notion's own template gallery) or your own store. Marketplaces bring discovery but take 10-30% per sale. Your own store keeps more but you bring the traffic.",
        ],
        bullets: [
          "Etsy: built-in search traffic, but 6.5% + 4% + 20p + 0.48% regulatory fee in the UK",
          "Gumroad: 10% + 50 cents per sale direct, 30% via Discover",
          "Payhip: 5% on free plan plus card processing",
          "Your own store (CreatorOS): no platform fee, you keep everything minus payment processing (~2.5%)",
        ],
        links: [
          { label: "Payhip vs Gumroad fees: what UK creators actually keep", href: "/blog/payhip-vs-gumroad-fees-uk" },
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "How to deliver a Notion template",
        paragraphs: [
          "Notion templates are delivered as a duplicate link. The buyer clicks 'Duplicate' and gets their own copy. You never send a file — the template lives in Notion.",
        ],
        bullets: [
          "Create the template in a clean Notion workspace",
          "Set sharing to 'Anyone with link can view'",
          "Copy the share link — this is what you sell",
          "Include a short setup guide (Loom video or written instructions)",
          "Add a 'How to duplicate' note in the template itself",
        ],
      },
      {
        heading: "Getting your first 10 buyers",
        paragraphs: [
          "Marketplaces like Etsy bring traffic but take a big cut. Your own store keeps more but you bring the traffic. Here is how to get the first 10 sales without ads.",
        ],
        bullets: [
          "Post in Notion communities (Reddit r/Notion, Facebook groups, Twitter/X)",
          "Create a free sample template and collect emails in exchange",
          "Write a blog post targeting 'notion template for [niche]'",
          "Share a Loom walkthrough of the template in action",
          "Offer a launch price (30-50% off) for the first 10 buyers",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
        ],
        cta: {
          heading: "Sell your Notion templates from your own store",
          body: "CreatorOS gives you a branded store, checkout, and email list you own. Sell templates, collect emails, and keep more of every sale — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "gumroad-vs-lemonsqueezy",
    title: "Gumroad vs Lemon Squeezy: Which is Better for Creators in 2026?",
    description:
      "Gumroad charges 10% + 50¢ per sale. Lemon Squeezy charges 5% + 50¢. Here is what that means on a real $20 sale, and which platform wins for US and UK creators.",
    date: "2026-11-21",
    readingMinutes: 7,
    tag: "Tools",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Gumroad and Lemon Squeezy are the two most popular platforms for selling digital products in 2026. Both let you sell a download in an afternoon. Their fee structures, however, are different — and the gap widens as your revenue grows.",
          "Here are the current numbers, what they cost on a real $20 sale, and the point at which one becomes cheaper than the other.",
        ],
      },
      {
        heading: "Gumroad fees in 2026",
        paragraphs: [
          "Gumroad charges a flat percentage plus a fixed fee per transaction. Payment processing is included in the percentage.",
        ],
        bullets: [
          "Direct sales: 10% + $0.50 per transaction",
          "Discover sales (Gumroad's marketplace): 30% per transaction",
          "No monthly fee — you only pay when you sell",
          "Payout via PayPal or bank transfer",
        ],
      },
      {
        heading: "Lemon Squeezy fees in 2026",
        paragraphs: [
          "Lemon Squeezy charges a lower percentage but the same fixed fee. It also acts as a Merchant of Record, meaning it handles sales tax for you.",
        ],
        bullets: [
          "Standard: 5% + $0.50 per transaction",
          "No monthly fee — pay per sale",
          "Merchant of Record: handles US sales tax and EU VAT automatically",
          "Payout via Stripe (direct to your bank)",
        ],
      },
      {
        heading: "What you keep on a $20 sale",
        paragraphs: [
          "The numbers tell a clear story.",
        ],
        bullets: [
          "Gumroad direct: $20 - $2.00 (10%) - $0.50 = $17.50 (you keep 87.5%)",
          "Gumroad Discover: $20 - $6.00 (30%) = $14.00 (you keep 70%)",
          "Lemon Squeezy: $20 - $1.00 (5%) - $0.50 = $18.50 (you keep 92.5%)",
          "CreatorOS (own store): $20 - $0.50 (2.5% processing) = $19.50 (you keep 97.5%)",
        ],
      },
      {
        heading: "When does a monthly plan pay for itself?",
        paragraphs: [
          "Both Gumroad and Lemon Squeezy are free to start with no monthly fee. But as revenue grows, the percentage cut becomes expensive.",
        ],
        bullets: [
          "At $500/month revenue: Gumroad takes $50 + $25 (if 50 sales) = $75. Lemon Squeezy takes $25 + $25 = $50.",
          "At $1,000/month: Gumroad takes $100 + $50 = $150. Lemon Squeezy takes $50 + $50 = $100.",
          "A platform with a flat monthly fee and lower (or zero) transaction fee becomes cheaper above roughly $500-1,000/month.",
          "CreatorOS has no platform transaction fee — you only pay payment processing (~2.5%). At $1,000/month you keep $975 vs $850 on Gumroad.",
        ],
        links: [
          { label: "Payhip vs Gumroad fees: what UK creators actually keep", href: "/blog/payhip-vs-gumroad-fees-uk" },
        ],
      },
      {
        heading: "Merchant of Record — why it matters",
        paragraphs: [
          "Lemon Squeezy acts as Merchant of Record, meaning it handles US sales tax and EU VAT for you. Gumroad does not — you are responsible for collecting and remitting sales tax yourself.",
        ],
        bullets: [
          "US sellers: Lemon Squeezy handles state sales tax automatically. Gumroad leaves it to you.",
          "UK sellers: Lemon Squeezy handles VAT. Gumroad leaves it to you.",
          "EU sellers: Lemon Squeezy handles VAT OSS. Gumroad leaves it to you.",
          "This alone can save hours of admin per month and reduce compliance risk.",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "Gumroad is the simplest starting point — zero setup, instant sell. Lemon Squeezy is better for creators who want lower fees and automatic tax handling. CreatorOS is best for creators who want to own their entire business (store, courses, bookings, email, analytics) in one place with no platform fee.",
        ],
        bullets: [
          "Choose Gumroad if: you want the simplest possible setup and do not mind the 10% cut",
          "Choose Lemon Squeezy if: you want lower fees (5%) and automatic sales tax/VAT handling",
          "Choose CreatorOS if: you want to own your audience, keep 97.5% of revenue, and run your whole business from one platform",
        ],
        links: [
          { label: "Best platforms to sell digital products in the UK", href: "/blog/best-platforms-to-sell-digital-products-uk" },
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
        ],
        cta: {
          heading: "Keep 97.5% of every sale",
          body: "CreatorOS has no platform transaction fee. You only pay payment processing (~2.5%). Sell digital products, courses, and bookings from one branded store — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "best-link-in-bio-tools-2026",
    title: "Best Link-in-Bio Tools for Creators in 2026 (UK & US)",
    description:
      "Comparing the best link-in-bio tools for creators in 2026. Linktree, Beacons, Stan Store, Bio.link, and CreatorOS — features, pricing, and which one actually helps you make money.",
    date: "2026-11-22",
    readingMinutes: 7,
    tag: "Tools",
    related: "/link-in-bio",
    sections: [
      {
        paragraphs: [
          "A link-in-bio tool is the first thing most creators set up. It is the bridge between your social media audience and everything you sell, teach, or offer. But not all link-in-bio tools are equal — some are just link lists, others are full business platforms.",
          "This guide compares the best link-in-bio tools for UK and US creators in 2026, looking at features, pricing, and who each one is best for.",
        ],
      },
      {
        heading: "Top link-in-bio tools compared",
        paragraphs: [
          "Here is a no-fluff comparison of the tools creators are actually searching for.",
        ],
      },
      {
        heading: "Quick comparison",
        paragraphs: [],
        bullets: [
          "CreatorOS (usecreatoros.co) - Free plan, bio page + store + courses + bookings + email + analytics in one. Best for creators who want to build a business, not just a link list.",
          "Linktree - Free plan, the most popular link-in-bio. Great for simple link lists. Limited store and monetisation features on free plan.",
          "Beacons - Free plan, strong link-in-bio with some monetisation (store, email). Good middle ground.",
          "Stan Store - Paid plans only ($29/mo+). Powerful store and course features, but no free tier.",
          "Bio.link - Free plan, simple and clean. Basic features, limited monetisation.",
          "Carrd - Free plan, one-page websites. Very flexible but not purpose-built for creators selling products.",
        ],
      },
      {
        heading: "Features that matter",
        paragraphs: [
          "When comparing link-in-bio tools, look beyond 'how many links can I add'. The features that actually make you money:",
        ],
        bullets: [
          "Store: Can you sell digital products, courses, or bookings directly from the bio page?",
          "Email capture: Can you collect emails and send newsletters without a separate tool?",
          "Analytics: Can you see which links get clicked, where visitors come from, and what converts?",
          "Customisation: Can you match your brand (colours, fonts, domain)?",
          "Payments: Does it handle checkout, or redirect to another site?",
        ],
      },
      {
        heading: "Pricing for UK and US creators",
        paragraphs: [
          "Pricing varies significantly. Here is what you actually pay:",
        ],
        bullets: [
          "CreatorOS: Free plan available. Paid plans from $9/mo (US) or £7/mo (UK). No transaction fees.",
          "Linktree: Free plan. Paid from $5/mo (Pro). Transaction fees on some features.",
          "Beacons: Free plan. Paid from $10/mo (Creator). Transaction fees on store sales.",
          "Stan Store: No free plan. From $29/mo. No transaction fees.",
          "Bio.link: Free plan. Paid from $5/mo. Limited features on free.",
          "Carrd: Free plan. Paid from $19/year (Pro). No built-in store or payments.",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "If you just want a simple link list, Linktree or Bio.link are fine. If you want to sell products, courses, or bookings from your bio page, you need a tool with a built-in store — not just links.",
        ],
        bullets: [
          "Choose Linktree if: you only need a link list and do not sell anything",
          "Choose Beacons if: you want a free link-in-bio with some monetisation features",
          "Choose Stan Store if: you sell courses/coaching and do not mind paying $29/mo from day one",
          "Choose CreatorOS if: you want a bio page + store + courses + bookings + email + analytics in one place, free to start",
        ],
        links: [
          { label: "Link-in-bio vs a full creator platform", href: "/blog/link-in-bio-vs-creator-os" },
          { label: "Payhip vs Gumroad vs Beacons vs CreatorOS", href: "/blog/payhip-vs-gumroad-vs-beacons-vs-creatoros" },
        ],
        cta: {
          heading: "More than a link list",
          body: "CreatorOS gives you a bio page, store, courses, bookings, email, and analytics behind one link. Start free, no card required — upgrade only when you need more.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "how-to-sell-digital-products-on-tiktok",
    title: "How to Sell Digital Products on TikTok (UK & US Guide 2026)",
    description:
      "A step-by-step guide to selling digital products on TikTok in the UK and US. Content strategy, TikTok Shop vs own store, and how to get your first 10 buyers from short-form video.",
    date: "2026-11-24",
    readingMinutes: 8,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "TikTok is the fastest-growing discovery channel for digital product sellers in 2026. The algorithm pushes content to non-followers, meaning a brand-new account with zero followers can get 10,000+ views on a single video. For creators selling templates, ebooks, presets, and courses, this is the closest thing to free distribution that exists.",
          "This guide covers the whole process: what to sell, how to content-market it, whether to use TikTok Shop or your own store, and how to convert viewers into buyers.",
        ],
      },
      {
        heading: "What sells well on TikTok",
        paragraphs: [
          "Not every digital product works on TikTok. The platform rewards visual, demonstrable products — things you can show in 15 seconds.",
        ],
        bullets: [
          "Templates: Notion templates, Canva templates, spreadsheet templates (show before/after)",
          "Presets: Lightroom presets, video LUTs (show the transformation)",
          "Ebooks and guides: show the cover + one key insight from inside",
          "Courses: teaser clips from a paid course (show the best 30 seconds)",
          "Printables: planners, wall art, checklists (show the product in use)",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
        ],
      },
      {
        heading: "Content strategy that converts",
        paragraphs: [
          "TikTok rewards consistency and hooks. The first 3 seconds determine whether someone watches or scrolls. Every video needs a hook that names a specific problem.",
        ],
        bullets: [
          "Hook formula: 'I made $X selling [product] — here's how' or 'Stop doing [common mistake]'",
          "Show, don't tell: screen-record the template in use, show the before/after, demonstrate the result",
          "Call to action in every video: 'Link in bio' or 'Comment TEMPLATE and I'll DM you the link'",
          "Post 1-2 times per day for the first 30 days (algorithm rewards consistency)",
          "Use trending sounds but keep the content educational, not just viral",
        ],
      },
      {
        heading: "TikTok Shop vs your own store",
        paragraphs: [
          "TikTok Shop lets you sell directly inside the app. Your own store (via CreatorOS, Payhip, or Gumroad) keeps more margin but requires you to drive traffic.",
        ],
        bullets: [
          "TikTok Shop: built-in discovery, impulse buys, TikTok handles checkout. Fees: 2-8% depending on category. Limited to physical + some digital products.",
          "Your own store: you own the customer, keep 97.5% (minus processing), build an email list. Requires you to drive traffic via content.",
          "Best approach: use TikTok for discovery (free distribution), link to your own store for the actual sale (keep more margin + own the customer).",
          "TikTok Shop is great for impulse buys under $15. For products over $15, your own store converts better because buyers trust a branded checkout more.",
        ],
        links: [
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "Getting your first 10 buyers from TikTok",
        paragraphs: [
          "The TikTok algorithm is the most generous of any platform — a new account can go viral. But virality does not equal sales. Here is how to convert views into buyers.",
        ],
        bullets: [
          "Pin a comment with your store link on every video",
          "Use 'Comment [KEYWORD]' CTAs — they boost engagement AND capture leads",
          "Create a free sample product (mini template, checklist) and give it away for an email",
          "Link your store in bio — not Linktree, your actual store URL",
          "Post consistently for 30 days before judging results — the algorithm needs data",
        ],
        cta: {
          heading: "Turn TikTok views into sales",
          body: "CreatorOS gives you a branded store, checkout, and email list behind one link. Sell templates, collect emails, and keep more of every sale — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "stripe-vs-paypal-for-creators",
    title: "Stripe vs PayPal Fees for Creators (US & UK, 2026)",
    description:
      "Stripe vs PayPal fees compared for creators: 2.9% + 30¢ vs 3.49% + 49¢ on a real $20 sale. See what you keep, payout differences, and which is better for US and UK digital products.",
    date: "2026-11-25",
    readingMinutes: 6,
    tag: "Tools",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Stripe and PayPal are the two most common payment processors for creators selling digital products. Both let you accept card payments. Their fee structures, however, are different — and the difference adds up fast as your revenue grows.",
          "Here are the current numbers, what they cost on a real $20 sale, and which one is better for US and UK creators.",
        ],
      },
      {
        heading: "Stripe fees in 2026",
        paragraphs: [
          "Stripe charges a percentage plus a fixed fee per transaction. There is no monthly fee.",
        ],
        bullets: [
          "US: 2.9% + $0.30 per transaction",
          "UK: 1.5% + 20p per transaction (UK cards), 2.5% + 20p (EU cards)",
          "No monthly fee, no setup fee",
          "Payout to your bank account in 2 business days (US) or 7 days (UK)",
          "Supports 135+ currencies",
        ],
      },
      {
        heading: "PayPal fees in 2026",
        paragraphs: [
          "PayPal charges a higher percentage and a higher fixed fee. It also has additional fees for international transactions and currency conversion.",
        ],
        bullets: [
          "US: 3.49% + $0.49 per transaction",
          "UK: 2.9% + 30p per transaction (domestic), 3.4% + 30p (international)",
          "No monthly fee for standard account",
          "Instant payout to PayPal balance, bank transfer takes 1-3 days",
          "Currency conversion fee: 3-4% above market rate",
        ],
      },
      {
        heading: "What you keep on a $20 sale",
        paragraphs: [
          "The numbers tell a clear story.",
        ],
        bullets: [
          "Stripe (US): $20 - $0.58 (2.9%) - $0.30 = $19.12 (you keep 95.6%)",
          "PayPal (US): $20 - $0.70 (3.49%) - $0.49 = $18.81 (you keep 94.0%)",
          "Stripe (UK, domestic card): £20 - £0.30 (1.5%) - £0.20 = £19.50 (you keep 97.5%)",
          "PayPal (UK, domestic): £20 - £0.58 (2.9%) - £0.30 = £19.12 (you keep 95.6%)",
          "Difference on $20: Stripe saves you $0.31 per sale. At 100 sales/month that is $31 — small but real.",
        ],
      },
      {
        heading: "When PayPal wins",
        paragraphs: [
          "Stripe is cheaper, but PayPal has advantages that matter for some creators.",
        ],
        bullets: [
          "Buyer trust: PayPal is recognised worldwide. Some buyers prefer paying with PayPal over entering card details.",
          "Instant payout: money lands in your PayPal balance immediately, not in 2-7 days.",
          "No bank account needed: you can receive payments with just a PayPal account.",
          "Buyer protection: PayPal offers purchase protection, which some buyers expect.",
          "International: PayPal is available in more countries than Stripe.",
        ],
      },
      {
        heading: "When Stripe wins",
        paragraphs: [
          "Stripe is the better choice for most creators in 2026.",
        ],
        bullets: [
          "Lower fees: 2.9% + 30¢ (US) vs 3.49% + 49¢ (PayPal). Saves ~$0.31 per $20 sale.",
          "Better developer experience: cleaner API, better documentation, more integrations.",
          "Merchant of Record option: platforms like Lemon Squeezy and Paddle use Stripe under the hood and handle tax for you.",
          "Subscription support: Stripe Billing is best-in-class for recurring payments.",
          "No currency conversion surcharge: Stripe converts at market rate, PayPal adds 3-4%.",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "For most creators selling digital products in the US or UK: Stripe. Lower fees, better API, no currency conversion surcharge. The only reason to use PayPal is if your buyers specifically prefer it or you need instant payout.",
        ],
        bullets: [
          "Choose Stripe if: you want lower fees, better integrations, and subscription support",
          "Choose PayPal if: your buyers prefer it, you need instant payout, or you are in a country Stripe does not support",
          "Use both if: you want to offer buyers a choice at checkout (Stripe + PayPal side by side)",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
          { label: "Best platforms to sell digital products in the UK", href: "/blog/best-platforms-to-sell-digital-products-uk" },
        ],
        cta: {
          heading: "Sell with Stripe or PayPal — your choice",
          body: "CreatorOS supports both Stripe and PayPal. Sell digital products, courses, and bookings from one store — keep more of every sale, free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "how-to-sell-canva-templates",
    title: "How to Sell Canva Templates (UK & US Guide 2026)",
    description:
      "A step-by-step guide to selling Canva templates in the UK and US. What to build, how to price, where to sell, and how to get your first 10 buyers without ads.",
    date: "2026-11-26",
    readingMinutes: 8,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Canva templates are one of the most searched digital product categories in 2026. Search interest for 'canva template' has grown 220% year over year in the UK and US, and top sellers on Etsy and Gumroad are earning four and five figures monthly from single template packs.",
          "The barrier to entry is almost zero: you need a free Canva account, a good eye for design, and a place to sell. This guide covers the whole process in the order you should do it.",
        ],
      },
      {
        heading: "What to build",
        paragraphs: [
          "The best-selling Canva templates solve one specific problem for one specific person. Vague templates like 'social media kit' do not sell. Specific ones like 'Instagram carousel templates for fitness coaches' do.",
        ],
        bullets: [
          "Social media: Instagram carousel templates, story templates, reel covers, Pinterest pins",
          "Business: pitch deck templates, invoice templates, media kit templates, resume templates",
          "Events: wedding invitation templates, party invitation templates, menu templates",
          "Education: lesson plan templates, worksheet templates, presentation templates",
          "Niche-specific: real estate listing templates, therapist intake forms, teacher planners",
        ],
        links: [
          { label: "How to price your first digital product", href: "/blog/how-to-price-a-digital-product" },
        ],
      },
      {
        heading: "How to price a Canva template",
        paragraphs: [
          "Canva templates typically sell between $3 and $39. The price depends on complexity, niche specificity, and whether you include source files or commercial use rights.",
        ],
        bullets: [
          "$3 to $7: single templates (Instagram post, story template) — impulse buy range",
          "$12 to $19: template packs (10-20 templates in one niche) — sweet spot",
          "$29 to $39: comprehensive kits with multiple formats, source files, and commercial use",
          "Bundle 3 related packs for $29 to $39 — bundles outsell singles 3 to 1",
          "Offer commercial use rights as an upsell (+$10-15) — businesses will pay for it",
        ],
      },
      {
        heading: "Where to sell",
        paragraphs: [
          "You have two options: marketplaces (Etsy, Gumroad, Creative Market) or your own store. Marketplaces bring discovery but take 10-30% per sale. Your own store keeps more but you bring the traffic.",
        ],
        bullets: [
          "Etsy: built-in search traffic, but 6.5% + 4% + 20p + 0.48% regulatory fee in the UK",
          "Gumroad: 10% + 50 cents per sale direct, 30% via Discover",
          "Creative Market: 40-50% commission (high, but premium audience)",
          "Your own store (CreatorOS): no platform fee, you keep everything minus payment processing (~2.5%)",
        ],
        links: [
          { label: "Payhip vs Gumroad fees: what UK creators actually keep", href: "/blog/payhip-vs-gumroad-fees-uk" },
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "How to deliver a Canva template",
        paragraphs: [
          "Canva templates are delivered as a template link. The buyer clicks the link, opens the template in their own Canva account, and customises it. You never send a file.",
        ],
        bullets: [
          "Create the template in Canva (free or Pro account)",
          "Click 'Share' → 'Template link' → copy the link",
          "This link is what you sell — the buyer gets their own editable copy",
          "Include a short setup guide (Loom video or written instructions)",
          "Add a 'How to use this template' page at the start of the template",
        ],
      },
      {
        heading: "Getting your first 10 buyers",
        paragraphs: [
          "Marketplaces like Etsy bring traffic but take a big cut. Your own store keeps more but you bring the traffic. Here is how to get the first 10 sales without ads.",
        ],
        bullets: [
          "Post template previews on Instagram/TikTok (show before/after transformations)",
          "Create a free sample template and collect emails in exchange",
          "Write a blog post targeting 'canva template for [niche]'",
          "Share in Canva community groups (Facebook, Reddit r/canva)",
          "Offer a launch price (30-50% off) for the first 10 buyers",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
          { label: "How to sell Notion templates", href: "/blog/how-to-sell-notion-templates" },
        ],
        cta: {
          heading: "Sell your Canva templates from your own store",
          body: "CreatorOS gives you a branded store, checkout, and email list you own. Sell templates, collect emails, and keep more of every sale — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "best-email-marketing-for-creators-2026",
    title: "Best Email Marketing for Creators in 2026 (UK & US)",
    description:
      "Comparing the best email marketing tools for creators in 2026. Mailchimp, ConvertKit, Beehiiv, Brevo, and CreatorOS — features, pricing, and which one is right for you.",
    date: "2026-11-27",
    readingMinutes: 7,
    tag: "Tools",
    related: "/email-marketing",
    sections: [
      {
        paragraphs: [
          "Email is the only channel you truly own. Instagram can change its algorithm. TikTok can ban your account. But your email list goes with you wherever you go. For creators building a business, email marketing is not optional — it is the foundation.",
          "This guide compares the best email marketing tools for UK and US creators in 2026, looking at features, pricing, and who each one is best for.",
        ],
      },
      {
        heading: "Top email tools compared",
        paragraphs: [
          "Here is a no-fluff comparison of the tools creators are actually searching for.",
        ],
      },
      {
        heading: "Quick comparison",
        paragraphs: [],
        bullets: [
          "CreatorOS (usecreatoros.co) - Email included in all plans (free tier available). Send newsletters, automations, and transactional emails. Email list is part of your creator business platform.",
          "Mailchimp - Free plan (500 contacts), paid from $13/mo. The most popular. Good for beginners, but pricing scales fast and advanced features are locked behind expensive tiers.",
          "ConvertKit (Kit) - Free plan (10,000 subscribers), paid from $25/mo. Built for creators. Great automation and tagging. Expensive as you scale.",
          "Beehiiv - Free plan (2,500 subscribers), paid from $42/mo. Newsletter-focused. Great for writers, less for product sellers.",
          "Brevo (ex-Sendinblue) - Free plan (300 emails/day), paid from $25/mo. Transactional + marketing email. Good for developers, less creator-focused.",
        ],
      },
      {
        heading: "Pricing for UK and US creators",
        paragraphs: [
          "Email pricing is where most creators get surprised. Free plans are generous, but paid plans scale with your list size.",
        ],
        bullets: [
          "CreatorOS: Email included in all plans (free tier). No per-subscriber pricing. Send to your entire list at no extra cost.",
          "Mailchimp: Free up to 500 contacts. Paid: $13/mo (500), $20/mo (1,500), $350/mo (50,000). Gets expensive fast.",
          "ConvertKit: Free up to 10,000 subscribers. Paid: $25/mo (1,000), $50/mo (3,000), $100/mo (10,000).",
          "Beehiiv: Free up to 2,500 subscribers. Paid: $42/mo (1,000), $99/mo (10,000).",
          "Brevo: Free up to 300 emails/day. Paid: $25/mo (20,000 emails). Per-email pricing, not per-subscriber.",
        ],
      },
      {
        heading: "Features that matter for creators",
        paragraphs: [
          "When comparing email tools, look beyond 'can I send a newsletter'. The features that actually help you sell:",
        ],
        bullets: [
          "Automations: Welcome sequences, abandoned cart emails, product delivery emails",
          "Segmentation: Tag subscribers by what they bought, clicked, or downloaded",
          "Integration: Does it connect to your store, courses, and bookings?",
          "Deliverability: Do your emails land in the inbox or spam?",
          "Landing pages: Can you collect emails without a separate tool?",
        ],
      },
      {
        heading: "Which one should you choose?",
        paragraphs: [
          "If email is your only need and you have a small list, Mailchimp or ConvertKit are fine. If you want email as part of a complete creator business platform (store, courses, bookings, analytics, email in one place), CreatorOS is the strongest choice.",
        ],
        bullets: [
          "Choose Mailchimp if: you want the most recognised brand and basic email marketing",
          "Choose ConvertKit if: you are a writer/newsletter creator and want powerful automations",
          "Choose Beehiiv if: you are a newsletter-first creator (Substack alternative)",
          "Choose Brevo if: you need transactional + marketing email and want per-email pricing",
          "Choose CreatorOS if: you want email included in your creator platform with no per-subscriber fees",
        ],
        links: [
          { label: "How to build an email list you actually own", href: "/blog/build-an-email-list-you-own" },
          { label: "Best platforms to sell digital products in the UK", href: "/blog/best-platforms-to-sell-digital-products-uk" },
        ],
        cta: {
          heading: "Email included. No per-subscriber fees.",
          body: "CreatorOS includes email marketing in every plan. Send newsletters, automations, and transactional emails to your entire list — no extra cost. Free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "how-to-sell-digital-products-on-instagram",
    title: "How to Sell Digital Products on Instagram (UK & US Guide 2026)",
    description:
      "A step-by-step guide to selling digital products on Instagram in the UK and US. Content strategy, Instagram Shop vs own store, DM funnels, and how to get your first 10 buyers.",
    date: "2026-11-28",
    readingMinutes: 8,
    tag: "Strategy",
    related: "/sell-digital-products",
    sections: [
      {
        paragraphs: [
          "Instagram is where your audience already is. With over 2 billion monthly active users and a built-in shopping feature, it is one of the best platforms for selling digital products — if you know how to convert followers into buyers.",
          "This guide covers the whole process: what to sell, how to content-market it, whether to use Instagram Shop or your own store, and how to get your first 10 buyers without ads.",
        ],
      },
      {
        heading: "What sells well on Instagram",
        paragraphs: [
          "Instagram is a visual platform. Products that look good in a 15-second Reel or a carousel post sell best.",
        ],
        bullets: [
          "Templates: Canva templates, Notion templates, Lightroom presets (show before/after)",
          "Digital planners and journals (show the product in use on a tablet)",
          "Ebooks and guides (show the cover + one key insight)",
          "Courses: teaser clips from a paid course (show the best 30 seconds)",
          "Printables: wall art, checklists, planners (show in a mockup)",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
        ],
      },
      {
        heading: "Content strategy that converts",
        paragraphs: [
          "Instagram rewards consistency and engagement. The algorithm pushes Reels to non-followers, meaning a brand-new account can get 10,000+ views on a single Reel. For creators selling templates, presets, and courses, this is the closest thing to free distribution that exists.",
        ],
        bullets: [
          "Hook formula: 'I made $X selling [product] — here's how' or 'Stop doing [common mistake]'",
          "Show, don't tell: screen-record the template in use, show the before/after transformation",
          "Call to action in every post: 'Link in bio' or 'DM me TEMPLATE'",
          "Post 1 Reel + 1 carousel per day for the first 30 days",
          "Use trending audio but keep the content educational, not just viral",
          "Stories: behind-the-scenes, polls, Q&A — builds trust and engagement",
        ],
      },
      {
        heading: "Instagram Shop vs your own store",
        paragraphs: [
          "Instagram Shop lets you sell directly inside the app. Your own store (via CreatorOS, Payhip, or Gumroad) keeps more margin but requires you to drive traffic.",
        ],
        bullets: [
          "Instagram Shop: built-in discovery, impulse buys, Instagram handles checkout. Fees: 5% per transaction. Limited to physical + some digital products.",
          "Your own store: you own the customer, keep 97.5% (minus processing), build an email list. Requires you to drive traffic via content.",
          "Best approach: use Instagram for discovery (free distribution), link to your own store for the actual sale (keep more margin + own the customer).",
          "Instagram Shop is great for impulse buys under $15. For products over $15, your own store converts better because buyers trust a branded checkout more.",
        ],
        links: [
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "Getting your first 10 buyers from Instagram",
        paragraphs: [
          "The Instagram algorithm is generous — a new account can go viral. But virality does not equal sales. Here is how to convert followers into buyers.",
        ],
        bullets: [
          "Pin a comment with your store link on every Reel",
          "Use 'DM me [KEYWORD]' CTAs — they boost engagement AND capture leads",
          "Create a free sample product (mini template, checklist) and give it away for an email",
          "Link your store in bio — not Linktree, your actual store URL",
          "Post consistently for 30 days before judging results — the algorithm needs data",
          "Engage with your niche: comment on 10 posts/day from potential buyers",
        ],
        cta: {
          heading: "Turn Instagram followers into buyers",
          body: "CreatorOS gives you a branded store, checkout, and email list behind one link. Sell templates, collect emails, and keep more of every sale — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "creator-economy-trends-2026",
    title: "Creator Economy Trends 2026: What's Changing and How to Adapt",
    description:
      "The biggest creator economy trends in 2026. AI tools, owned audiences, platform shifts, and what UK and US creators need to do to stay ahead.",
    date: "2026-11-28",
    readingMinutes: 7,
    tag: "Strategy",
    related: "/all-in-one-creator-platform",
    sections: [
      {
        paragraphs: [
          "The creator economy keeps growing, but the rules are changing fast. Platforms are shifting, AI is reshaping content creation, and creators who own their audience are pulling ahead of those who don't.",
          "This guide covers the biggest trends shaping the creator economy in 2026 and what UK and US creators need to do to adapt.",
        ],
      },
      {
        heading: "Trend 1: Owned audiences over platform audiences",
        paragraphs: [
          "The biggest shift in 2026 is the move from platform-dependent to platform-independent creators. Creators who built their entire business on Instagram or TikTok are realising that algorithm changes can wipe out their reach overnight.",
        ],
        bullets: [
          "An email list gives you a channel you control when an algorithm or account changes",
          "Owned audiences (email + store) make repeat launches possible without paying a marketplace fee each time",
          "Substack, Beehiiv, and newsletter-first creators are the fastest-growing segment",
          "The 'rented land' problem: if your audience lives on Instagram, Instagram owns the relationship",
        ],
        links: [
          { label: "How to build an email list you actually own", href: "/blog/build-an-email-list-you-own" },
        ],
      },
      {
        heading: "Trend 2: AI as a co-creator, not a replacement",
        paragraphs: [
          "AI tools are not replacing creators — they are making creators faster. The creators winning in 2026 use AI for ideation, drafting, and editing, but keep their voice and personality front and centre.",
        ],
        bullets: [
          "AI writing assistants: drafting blog posts, email newsletters, social captions",
          "AI video tools: auto-captions, thumbnail generation, clip repurposing",
          "AI analytics: predicting which content will perform, optimising posting times",
          "AI strategy coaches: personalised advice based on your analytics (like CreatorOS AI Coach)",
          "The risk: over-reliance on AI produces generic content. The winners use AI to amplify their unique voice.",
        ],
      },
      {
        heading: "Trend 3: Digital products over sponsorships",
        paragraphs: [
          "Sponsorship revenue is declining as brands cut budgets. Creators are shifting to digital products (templates, courses, ebooks, presets) as their primary revenue source because the margins are 90%+ and they own the customer.",
        ],
        bullets: [
          "Digital products keep more margin than sponsorship-dependent income because you own the customer and the delivery",
          "Templates (Notion, Canva) are the fastest-growing category",
          "Courses are shifting from $500+ flagship courses to $15-49 micro-courses",
          "Bundles can outperform singles by packaging related products into one outcome",
          "Subscription models (monthly template drops) are replacing one-time sales",
        ],
        links: [
          { label: "How to sell digital products in the US", href: "/blog/how-to-sell-digital-products-us" },
          { label: "How to sell digital products in the UK", href: "/blog/how-to-sell-digital-products-uk" },
        ],
      },
      {
        heading: "Trend 4: All-in-one platforms over tool stacks",
        paragraphs: [
          "Creators are tired of paying for 5-9 separate tools and stitching them together. The trend in 2026 is consolidation — one platform for bio, store, courses, bookings, email, and analytics.",
        ],
        bullets: [
          "Average creator spends $150-300/month on tools (Linktree + Gumroad + Calendly + Mailchimp + Kajabi)",
          "All-in-one platforms reduce this to $0-49/month",
          "Time saved: 5-10 hours/week of admin and tool-switching",
          "Better data: one dashboard for all metrics, not 5 separate analytics pages",
          "CreatorOS, Stan Store, and Beacons are leading the consolidation trend",
        ],
        links: [
          { label: "Link-in-bio vs a full creator platform", href: "/blog/link-in-bio-vs-creator-os" },
          { label: "Best link-in-bio tools for creators 2026", href: "/blog/best-link-in-bio-tools-2026" },
        ],
      },
      {
        heading: "Trend 5: Short-form video as the primary discovery channel",
        paragraphs: [
          "TikTok, Instagram Reels, and YouTube Shorts are the top discovery channels for creators in 2026. Long-form content (blogs, YouTube videos) is for conversion, not discovery.",
        ],
        bullets: [
          "Short-form video drives 60-80% of new audience discovery for solo creators",
          "TikTok algorithm is the most generous — new accounts can go viral with 0 followers",
          "YouTube Shorts now has 70 billion daily views (up from 50 billion in 2025)",
          "Instagram Reels reach non-followers 3-5x more than feed posts",
          "Strategy: short-form for discovery, long-form/blog for conversion, email for retention",
        ],
        links: [
          { label: "How to sell digital products on TikTok", href: "/blog/how-to-sell-digital-products-on-tiktok" },
          { label: "How to sell digital products on Instagram", href: "/blog/how-to-sell-digital-products-on-instagram" },
        ],
        cta: {
          heading: "Build your creator business for 2026",
          body: "CreatorOS puts your bio, store, courses, bookings, email, and analytics in one workspace. Own your audience, keep your revenue, and adapt to the trends that matter. Free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
  {
    slug: "creatoros-ai",
    title: "What Is CreatorOS AI? The AI Growth Coach for US & UK Creators (2026)",
    description:
      "What is CreatorOS AI? A scored growth analysis, funnel review and weekly plan built from your actual platform data. See how the AI Strategy Coach helps US and UK creators grow, at https://usecreatoros.co.",
    date: "2026-12-16",
    readingMinutes: 4,
    tag: "Strategy",
    related: "/",
    sections: [
      {
        paragraphs: [
          "CreatorOS is an all-in-one creator platform for US and UK creators: a bio page, a digital store with secure checkout, courses, bookings, email, analytics and a community, all in one place.",
          "One of its features is the AI Strategy Coach: an analysis of your platform data that returns a scored growth plan, a funnel review and a weekly plan. You can see the platform and the AI Strategy Coach at https://usecreatoros.co.",
        ],
      },
      {
        heading: "What the AI Strategy Coach does",
        paragraphs: [],
        bullets: [
          "Analyzes your actual platform data: visits, page views, link clicks, engagement and leads",
          "Returns a scored growth analysis and a funnel review",
          "Produces a weekly plan you can act on",
          "Each run uses AI credits: 10 on the Free plan, up to unlimited on Business",
          "Results are AI-generated guidance, not financial advice",
        ],
      },
      {
        heading: "What it is not",
        paragraphs: [
          "The AI Strategy Coach does not invent numbers. It works from the data CreatorOS already collects: page views, link clicks, engagement, leads and revenue.",
          "It does not replace your own judgment about what to do next, and it is not a financial or legal advisor.",
        ],
      },
      {
        heading: "How to use it",
        paragraphs: [
          "Open CreatorOS, go to the AI Strategy Coach from your dashboard, and run it. The result is a scored growth analysis, a funnel review and a weekly plan built from your actual platform data.",
        ],
        cta: {
          heading: "See the platform and the AI Strategy Coach",
          body: "All-in-one creator platform for US and UK creators: bio, store, courses, bookings, email, analytics — free to start, no card required.",
          label: "Start free — no card required",
          href: "/auth/register",
          note: "Free plan available · US plans from $9/month · UK plans from £7/month",
        },
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function sortedPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}
