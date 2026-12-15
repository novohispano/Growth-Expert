const WHATSAPP_NUMBER = "528125678257";
const LANG_STORAGE_KEY = "growthexpert.lang";
const BROWSER_LANGUAGE = navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
const PAGE_TRANSLATIONS = window.PAGE_TRANSLATIONS || {};

const ARR_BANDS = Object.freeze({
  PRE_REVENUE: "pre-revenue",
  LT_1M: "<1m",
  BAND_1M_3M: "1m-3m",
  BAND_3M_5M: "3m-5m",
  BAND_5M_PLUS: "5m+",
});

const MISSING_I18N_KEYS = new Set();

function pageSupportsLanguage(lang) {
  if (PAGE_TRANSLATIONS && Object.keys(PAGE_TRANSLATIONS).length > 0) {
    return Boolean(PAGE_TRANSLATIONS[lang]);
  }
  return true;
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

function writeStoredLanguage(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
    /* storage unavailable — ignore */
  }
}

function resolveInitialLanguage() {
  const stored = readStoredLanguage();
  if (stored && pageSupportsLanguage(stored)) return stored;
  if (pageSupportsLanguage("es")) return "es";
  return "en";
}

const DEFAULT_LANGUAGE = resolveInitialLanguage();

const translations = {
  en: {
    "h.hero.eyebrow": "B2B technology & services · LATAM",
    "h.hero.t1": "Sales that",
    "h.hero.t2": "don't depend on you.",
    "h.hero.lede": "I'm Jorge Téllez. I find where your sales get stuck and fix it with your team. You keep a system that runs without me.",
    "h.hero.filter": "For companies already selling more than US$10,000 a month.",
    "h.hero.cta1": "Book 30 minutes",
    "h.hero.cta2": "See results",
    "h.pat.label": "Who it's for",
    "h.pat.t1": "Only the owner closes",
    "h.pat.d1": "If you're not on the call, it doesn't sell. New customers come by referral.",
    "h.pat.t2": "Price gets negotiated",
    "h.pat.d2": "Every deal has a different discount, and proposals are lost on price.",
    "h.pat.t3": "Customers don't grow",
    "h.pat.d3": "They buy once, don't renew, and nobody offers them more.",
    "h.res.eb": "Results",
    "h.res.t1": "What happened",
    "h.res.t2": "with the companies I've worked with.",
    "h.res.c1.k": "B2B HealthTech · 3 months",
    "h.res.c1.h": "Grew their B2B channel 5.5×",
    "h.res.c1.d": "Monthly B2B sales, June to September 2026, working inside their sales team.",
    "h.res.c2.k": "Virenum · IT consulting",
    "h.res.c2.h": "Tripled their monthly recurring sales",
    "h.res.c2.d": "According to their CEO, Máximo Solís, after defining their ideal customer and putting their sales process in order.",
    "h.res.before": "Before",
    "h.res.after": "After",
    "h.res.q": "“He helped us with everything from a better mindset and a better-defined ICP to an effective sales pipeline. What we've implemented has helped us 3x our MRR.”",
    "h.res.q.role": "CEO, Virenum",
    "h.res.k1": "Every case is different.",
    "h.res.k2": "I don't guarantee a sales figure.",
    "h.res.note": "HealthTech: internal data, name withheld. Virenum: figure reported by its CEO. Quote shortened.",
    "h.prog.eb": "The program",
    "h.prog.t1": "Three stages,",
    "h.prog.t2": "each with its own decision.",
    "h.prog.s1.k": "4 weeks · US$3,000",
    "h.prog.s1.t": "Diagnose",
    "h.prog.s1.a": "Where sales are lost, and why",
    "h.prog.s1.b": "What your customers and prospects think",
    "h.prog.s1.c": "A 90-day plan with a money target",
    "h.prog.s2.k": "3 months, in cycles",
    "h.prog.s2.t": "Build with you",
    "h.prog.s2.a": "The 2–3 fixes the diagnostic picks",
    "h.prog.s2.b": "Each one: build, test, measure",
    "h.prog.s2.c": "You approve every piece",
    "h.prog.s3.k": "After",
    "h.prog.s3.t": "Scale",
    "h.prog.s3.a": "Monthly results review",
    "h.prog.s3.b": "Adjustments based on closing data",
    "h.prog.s3.c": "Agreed when stage 2 ends",
    "h.prog.k1": "You can stop at the end of",
    "h.prog.k2": "any stage.",
    "h.del.eb": "What you get",
    "h.del.t1": "What stays in use,",
    "h.del.t2": "not in a presentation.",
    "h.del.lede": "El diagnóstico elige por dónde empezar. Yo construyo cada piece con tu equipo, se prueba con prospectos reales y se mide.",
    "h.del.r1": "To sell",
    "h.del.r2": "To grow",
    "h.del.1t": "Ideal customer",
    "h.del.1d": "Who to sell to and who not to, with clear criteria.",
    "h.del.2t": "Offer and price",
    "h.del.2d": "Packages, price, and how it's presented.",
    "h.del.3t": "Sales scripts",
    "h.del.3d": "Calls, proposal, and answers to objections.",
    "h.del.4t": "Follow-up",
    "h.del.4d": "What counts as an opportunity and how it's measured.",
    "h.del.5t": "New customers",
    "h.del.5d": "How to attract them and how to go find them.",
    "h.del.6t": "Current customers",
    "h.del.6d": "Sell them more, get them to renew, keep them from leaving.",
    "h.del.k1": "Your time: one weekly session and access to your data.",
    "h.del.k2": "I do the heavy lifting.",
    "h.del.note": "A menu of possible deliverables; the diagnostic sets the order. If today only you sell, I build it so someone else can.",
    "h.tes.t": "What people who have worked with Jorge say.",
    "h.ab.eb": "Who I am",
    "h.ab.t1": "Operator",
    "h.ab.t2": "before advisor.",
    "h.ab.lede": "I've been on the selling side. That's why I build, not just recommend.",
    "h.ab.1t": "Zero to US$6M",
    "h.ab.1d": "I took a B2B business from zero to US$6M in sales in two years. I've founded three companies.",
    "h.ab.2t": "Teams in LATAM",
    "h.ab.2d": "I built and led sales teams across Latin America.",
    "h.ab.3t": "15+ years",
    "h.ab.3d": "Operating and selling at technology companies.",
    "h.fit.eb1": "Who it's for",
    "h.fit.t1": "B2B companies already selling more than US$10,000 a month.",
    "h.fit.a1": "Technology or services sold to other businesses.",
    "h.fit.a2": "The owner still closes most of the sales.",
    "h.fit.a3": "Someone on your side who can own the changes.",
    "h.fit.eb2": "What it isn't",
    "h.fit.t2": "Not mentoring, fundraising advice, ads, SEO, or a new website.",
    "h.fit.b1": "Companies that don't yet sell US$10,000 a month.",
    "h.fit.b2": "Teams that want a strategy and won't implement it.",
    "h.fit.b3": "A course or a workshop: the work happens in your sales.",
    "h.end.eb": "Next step",
    "h.end.t": "Let's talk for 30 minutes.",
    "h.end.d": "You tell me how you sell today and we see whether the diagnostic makes sense for you. If I'm not a fit, I'll tell you.",
    "h.end.cta": "Book 30 minutes",
    "h.end.alt": "Or send me your numbers first ↓",
    "h.s1.n": "Stage 1",
    "h.s1.k": "4 weeks · US$3,000",
    "h.s1.t": "Diagnose",
    "h.s1.lede": "I find where sales are lost and why, with your data and your customers' voice.",
    "h.s1.a.k": "What I review",
    "h.s1.a1": "Your CRM, proposals, and won and lost deals",
    "h.s1.a2": "Conversations with your customers and prospects",
    "h.s1.a3": "How you sell today: who closes, how you quote, how you follow up",
    "h.s1.b.k": "What you get",
    "h.s1.b1": "Where sales are lost, and why",
    "h.s1.b2": "What your customers and prospects think",
    "h.s1.b3": "A 90-day plan with a money target",
    "h.s1.end": "The plan is yours, whether or not you continue with me.",
    "h.s1.link": "See the diagnostic →",
    "h.s2.n": "Stage 2",
    "h.s2.k": "3 months, in cycles",
    "h.s2.t": "Build with you",
    "h.s2.lede": "We work on the 2–3 fixes the diagnostic picks. Not ten at once.",
    "h.s2.a.k": "Each cycle",
    "h.s2.a1": "Build: I build the piece with your team",
    "h.s2.a2": "Test: it's used with real prospects",
    "h.s2.a3": "Measure: we see whether it moved sales and adjust",
    "h.s2.b.k": "How we work",
    "h.s2.b1": "You approve every piece before it's used",
    "h.s2.b2": "I work with your team, I don't replace it",
    "h.s2.b3": "If today only you sell, I build it so someone else can",
    "h.s2.end": "Price and scope are agreed when the diagnostic ends, based on what we choose to build.",
    "h.s3.n": "Stage 3",
    "h.s3.k": "After",
    "h.s3.t": "Scale",
    "h.s3.lede": "Once the pieces work, we keep them working.",
    "h.s3.a.k": "What it includes",
    "h.s3.a1": "Monthly results review",
    "h.s3.a2": "Adjustments based on closing data",
    "h.s3.a3": "Agreed when stage 2 ends",
    "h.faq.eb": "Frequently asked questions",
    "h.faq.t1": "What people ask",
    "h.faq.t2": "before booking.",
    "h.faq.q0": "What does Growth Expert do?",
    "h.faq.a0": "Growth Expert is Jorge Téllez's B2B sales consultancy. I help technology and services companies in Latin America sell without depending on the owner: I diagnose where sales are lost and build, with your team, the ideal customer profile, offer and pricing, sales scripts, and follow-up.",
    "h.faq.q1": "Who is it for?",
    "h.faq.a1": "B2B companies that already sell more than US$10,000 a month, where the owner still closes most of the sales. It isn't mentoring, fundraising advice, ads, SEO, or a new website.",
    "h.faq.q2": "How much does it cost?",
    "h.faq.a2": "The diagnostic takes 4 weeks and costs US$3,000. Price and scope for the build stage are agreed when the diagnostic ends, based on what we choose to build.",
    "h.faq.q3": "What do I get from the diagnostic?",
    "h.faq.a3": "Where sales are lost and why, what your customers and prospects think, and a 90-day plan with a money target. The plan is yours, whether or not you continue with me.",
    "h.faq.q4": "How much of my time does it take?",
    "h.faq.a4": "One weekly session and access to your data. I do the heavy lifting.",
    "h.faq.q5": "Can I stop?",
    "h.faq.a5": "Yes. Each stage ends with a decision, and you can stop at the end of any stage.",
    "h.faq.q6": "Where do you work?",
    "h.faq.a6": "Remotely, with companies in Mexico, Colombia, Argentina, and the rest of Latin America.",
    "h.faq.q7": "What results have you had?",
    "h.faq.a7": "A B2B HealthTech grew its B2B channel 5.5× in three months. Virenum, an IT consultancy, tripled its monthly recurring sales, according to its CEO. Every case is different; I don't guarantee a sales figure.",
    "nav.programs": "Programs",
    "nav.program": "The program",
    "nav.how": "How it works",
    "nav.blog": "Blog",
    "nav.menu": "Menu",
    "header.cta": "Book a call",
    "hero.eyebrow": "B2B technology & services · LATAM",
    "hero.title": "Sales that don't depend on you.",
    "hero.lede": "I find where your sales get stuck and fix it with your team. You keep a system that runs without me.",
    "hero.primaryCta": "Book 30 minutes",
    "hero.stats.weeklyLabel": "Weekly",
    "hero.stats.weekly": "One bottleneck fixed at a time",
    "hero.stats.executionLabel": "No decks",
    "hero.stats.execution": "Ship fixes inside your sales motion",
    "hero.stats.outcomeLabel": "Revenue",
    "hero.stats.outcome": "Close, pricing, expansion",
    "patterns.label": "Where revenue gets stuck",
    "patterns.title1": "Price gets negotiated on every deal",
    "patterns.text1": "Every quote starts from scratch, and the discount is what closes.",
    "patterns.title2": "Only the owner can close",
    "patterns.text2": "There's no written process, so sales never leave your calendar.",
    "patterns.title3": "Customers don't renew or grow",
    "patterns.text3": "Nobody follows up before their contract ends.",
    "testimonials.title": "What people who have worked with Jorge say.",
    "footer.programs": "The program",
    "footer.connect": "Contact",
    "footer.diagnostic": "Revenue Diagnostic",
    "explore.title": "Where to go next.",
    "explore.blog.seeAll": "See all articles →",
    "footer.tagline": "B2B revenue consulting for technology and services companies in LATAM.",
    "hero.secondaryCta": "Or send your numbers",
    "cases.title": "What changed for my two most recent clients.",
    "cases.copy": "Taken from their closing reports and later data. This is what changed during the work; their team did the execution.",
    "caseA.eyebrow": "B2B SaaS · Mexico · 90 days",
    "caseA.title": "From 113 plan codes to 3 plans with public pricing.",
    "caseA.item1": "They stopped discounting to close. Before, the median discount on custom-priced accounts was 37%.",
    "caseA.item2": "Nobody was following up on annual renewals. Of the 10 due in October, 8 renewed.",
    "caseA.item3": "Average value per new account rose 7–23% against the month before the work; the number of new accounts didn't change.",
    "caseB.eyebrow": "IT services · Mexico · 4 months",
    "caseB.title": "They stopped selling hours: three services with a list price.",
    "caseB.item1": "ICP corrected: from corporate tenders to mid-size companies where the head of IT decides.",
    "caseB.item2": "A six-step sales process and a pipeline with a dated next action on every account.",
    "caseB.item3": "Three acquisition channels designed, with their templates.",
    "cases.note": "Names withheld for confidentiality.",
    "method.step1.title": "Diagnostic · 4 weeks",
    "method.step1.copy": "I review your CRM, proposals, and won and lost deals, and talk to your team. You leave with the highest-impact lever, what to stop doing, and how to measure it.",
    "method.step2.title": "Revenue Unlock · 90-day cycles",
    "method.step2.copy": "A weekly session with your team to redesign offer and pricing, install the sales process, and work renewals before they're due.",
    "method.step3.title": "Closing report",
    "method.step3.copy": "What we found, what we decided, and what we built, written so your team keeps using it without me.",
    "keep.title": "What stays in your company when Revenue Unlock ends.",
    "keep.item1.title": "An offer with a list price",
    "keep.item1.copy": "Plans built around the job your customer does and a single discount rule, instead of quoting from scratch.",
    "keep.item2.title": "A written sales process",
    "keep.item2.copy": "Stages, a discovery script, objections, and follow-up rules anyone on your team can use.",
    "keep.item3.title": "A few numbers, each with an owner",
    "keep.item3.copy": "The metrics that change decisions, each with a source and a review date.",
    "keep.item4.title": "The closing report",
    "keep.item4.copy": "Written so you can open it in six months without having to remember anything.",
    "testimonials.quote2": "\"Jorge is more than a mentor: he combines strategic vision with practical judgment to make decisions with focus and speed.\"",
    "testimonials.quote3": "\"He has consistently made himself available to provide guidance and support, going above and beyond to help us navigate startup challenges.\"",
    "testimonials.quote5": "\"Jorge has been key to my company's growth. He doesn't just listen — he engages with strategy, bringing experience and clarity.\"",
    "about.eyebrow": "Why Jorge",
    "about.title": "Operator before advisor.",
    "about.copy": "I've been accountable for revenue at companies across the U.S., Mexico, and Latin America. I read your data and your deals with that lens, and if there's no material gain to capture, I'll tell you.",
    "about.card1.title": "Track record",
    "about.card1.lead": "Built revenue from zero and reworked pricing.",
    "about.card1.item1": "Founded three companies",
    "about.card1.item2": "$0 to ~$6M in revenue in 2 years",
    "about.card1.item3": "~$250k ARR from a product launched from scratch in 12 months",
    "about.card1.item4": "2x revenue after redesigning pricing and subscriptions",
    "about.card2.title": "Operator across the Americas",
    "about.card2.lead": "Built and led sales teams in the U.S., Mexico, and Latin America.",
    "about.card2.item1": "15+ years operating and selling at technology companies",
    "about.card2.item2": "80+ partnerships launched",
    "about.card2.item3": "350K+ developer community reach",
    "about.card2.item4": "1M+ monthly organic impressions and 70% CAC reduction",
    "about.card3.title": "What I do with your team",
    "about.card3.lead": "Weekly work on the real constraint on your revenue.",
    "about.card3.item1": "Diagnose the break: offer, pricing, sales process, or renewal",
    "about.card3.item2": "Leave every change running, with a number to measure it",
    "about.card3.item3": "Improve distribution and sharpen the business model",
    "about.card3.item4": "No website optimization theatre",
    "about.proof": "I have built multi-million-dollar partnerships across companies, governments, and non-profits, and built B2B sales teams end-to-end. BA and Master's with honors from Tec de Monterrey, executive education at Harvard Kennedy School.",
    "program.eyebrow": "What you actually get",
    "program.title": "Diagnosis first. Then the work, with your team.",
    "program.copy": "It isn't a course or a workshop. I work with your data, your deals, and your people, and every stage leaves something in use.",
    "principles.close.title": "Close",
    "principles.close.copy": "Improve win rate, unblock objections, and shorten the path to signature.",
    "principles.pricing.title": "Pricing",
    "principles.pricing.copy": "Refine packaging and pricing so each deal lands at a stronger ACV.",
    "principles.expansion.title": "Expansion",
    "principles.expansion.copy": "Create repeatable upsell motions, add-ons, and account growth triggers.",
    "context.home": "Home",
    "context.programs": "The program",
    "context.countries": "Countries",
    "context.blog": "Blog",
    "services.eyebrow": "Explore the programs",
    "services.diagnostic.title": "Revenue Diagnostic · 4 weeks · US$3,000",
    "services.diagnostic.copy": "Start here. You keep a prioritized plan, whether or not you continue with me.",
    "services.unlock.title": "Revenue Unlock Program",
    "services.unlock.copy": "Offer, pricing, sales process, and renewals, with your team",
    "related.eyebrow": "Keep moving",
    "related.countries.title": "Where this shows up",
    "related.countries.copy": "See how the same GTM bottlenecks play out across Mexico, Colombia, and Argentina.",
    "related.reading.title": "Read the playbook",
    "related.reading.copy": "A practical breakdown of founder-led sales, pipeline structure, pricing, and expansion for LATAM B2B startups.",
    "related.article": "Build a scalable B2B sales process in LATAM",
    "explore.eyebrow": "Explore Growth Expert",
    "explore.programs.copy": "Start with the Diagnostic; continue with Revenue Unlock.",
    "explore.countries.copy": "Local market context across key LATAM ecosystems.",
    "explore.blog.title": "Insights",
    "explore.blog.copy": "Practical breakdowns on B2B sales, pricing, and GTM.",
    "explore.blog.pricing": "How to define pricing for your B2B startup",
    "explore.blog.hiring": "Why your first B2B sales hire fails",
    "explore.blog.objections": "The sales objections that kill your deals",
    "explore.blog.categorization": "How to categorize B2B leads and clean up your pipeline",
    "explore.blog.icp": "How to define your B2B ICP with your first 10 customers",
    "explore.blog.discovery": "B2B discovery calls: the questions that matter",
    "explore.blog.expansion": "How to grow revenue with your current B2B customers",
    "fit.forEyebrow": "Who it is for",
    "fit.forTitle": "B2B companies already selling more than US$10,000 a month.",
    "fit.for1": "B2B SaaS or services companies with a live sales process.",
    "fit.for2": "Enough data to diagnose: CRM, proposals, and won and lost deals.",
    "fit.for3": "An owner or executive who wants to change how they sell, not just get advice.",
    "fit.notEyebrow": "Who it is not for",
    "fit.notTitle": "Companies that don't have paying customers yet.",
    "fit.not1": "No active customers and no live sales process.",
    "fit.not2": "Teams that only want strategy, with no implementation.",
    "fit.not3": "Companies that can't assign someone to own the changes.",
    "engagement.eyebrow": "How the weekly cadence works",
    "engagement.title": "Diagnose Monday. Ship by Thursday. Review against pipeline Friday.",
    "engagement.diagnose.title": "Know what's bleeding",
    "engagement.diagnose.copy": "Inside two weeks you have the diagnosis: which deals you're losing and why — pricing, close, or expansion.",
    "engagement.prioritize.title": "One bottleneck, picked",
    "engagement.prioritize.copy": "We stop chasing ten things and pick the one fix with the most revenue impact this quarter.",
    "engagement.implement.title": "Fixes ship, not slides",
    "engagement.implement.copy": "We push the change into your real sales process — pricing, talk track, comp plan, whatever it takes.",
    "engagement.review.title": "Pipeline moves",
    "engagement.review.copy": "You see the move week by week against actual deals — not a quarterly report.",
    "form.title": "Send your numbers. I'll tell you what jumps out.",
    "form.copy": "Free reaction to your numbers within one business day. No call, no presentation.",
    "form.tag1": "Takes under 2 minutes",
    "form.tag2": "Founder-friendly",
    "form.tag3": "No deck, no prep",
    "fields.arrBand": "Monthly sales (USD)",
    "fields.name": "Name",
    "fields.email": "Email",
    "fields.breakpoint": "Sales Process Breakdown",
    "arrBand.placeholder": "Select a range",
    "arrBand.preRevenue": "No paying customers yet",
    "arrBand.lt1m": "Under $10k a month",
    "arrBand.1m3m": "$10k – $50k a month",
    "arrBand.3m5m": "$50k – $200k a month",
    "arrBand.5mPlus": "Over $200k a month",
    "form.responseTime": "Jorge personally reviews each message and replies within 24 hours on weekdays.",
    "prerevenue.eyebrow": "Not yet",
    "prerevenue.title": "Thanks — Growth Expert works with companies that already have paying customers.",
    "prerevenue.copy": "You're not there yet, but these might help while you get there.",
    "prerevenue.cta": "Read the blog",
    "placeholders.name": "Your name",
    "placeholders.email": "you@company.com",
    "options.breakpointDefault": "Select the main issue",
    "options.breakpoint1": "Deals aren't moving",
    "options.breakpoint2": "Sales depend on the owner",
    "options.breakpoint3": "Long sales cycles",
    "options.breakpoint4": "Pricing leaves money on the table",
    "options.breakpoint5": "Existing customers don't buy more",
    "options.breakpoint6": "Other",
    "form.disclaimer": "On submit, WhatsApp opens with your answers. They stay in your browser history and your chat with me — don't use a shared device.",
    "form.privacyLink": "More on privacy →",
    "form.submit": "Send on WhatsApp",
    "footer.blog": "Blog",
    "footer.privacy": "Privacy",
    "message.intro": "Hi, I'd like your take on my numbers.",
    "message.arrBand": "Monthly sales",
    "message.name": "Name",
    "message.email": "Email",
    "message.breakpoint": "Sales Process Breakdown",
    "privacy.eyebrow": "Privacy",
    "privacy.title": "Privacy",
    "privacy.metaDescription": "What I collect through this site, where it goes, how long I keep it, and how to get it deleted.",
    "privacy.lede": "I'm Jorge Téllez, the only person who reads what you send through this site.",
    "privacy.collect.title": "What I collect",
    "privacy.collect.whatsapp": "The WhatsApp form (on the home page, country pages, and service pages) collects your name, email, monthly sales range, and what you say is breaking in your sales process.",
    "privacy.collect.intake": "The pre-call form collects your name, company, email, monthly sales range, sales growth range, how you charge, sales cycle, close rate, sales team size, main source of prospects, and optionally a context link and a link to your sales presentation.",
    "privacy.collect.noTracking": "I don't collect IP addresses, cookies, or analytics. There is no tracking pixel on this site.",
    "privacy.collect.purpose": "I use this data only to evaluate fit, prepare for our call, and run the engagement you booked. I don't repurpose it.",
    "privacy.destination.title": "Where it goes",
    "privacy.destination.whatsapp": "The WhatsApp form builds a WhatsApp message that arrives in my chat with you. The data lives in your browser history and our chat thread.",
    "privacy.destination.web3forms": "The pre-call form is posted through Web3Forms, a US-based form-delivery service, which forwards it straight to my email. Web3Forms acts only as transit; they don't analyze the content. Their privacy policy is here:",
    "privacy.destination.noTools": "Nothing goes to a CRM, marketing automation, or sales tool.",
    "privacy.destination.crossBorder": "By submitting either form, you consent to your data being transmitted to and stored in the United States — Web3Forms for the pre-call form, and my email provider for both forms.",
    "privacy.retention.title": "How long I keep it",
    "privacy.retention.body": "I keep your answers while we're in active conversation and for 90 days afterward in case we pick things back up. After that, I delete the thread. If you want it gone sooner, email me at",
    "privacy.retention.bodyTail": " and I'll do it within 30 days.",
    "privacy.access.title": "Who has access",
    "privacy.access.body": "Just me. I don't share identifiable intake content with collaborators, contractors, or AI tools without your written consent.",
    "privacy.rights.title": "Your rights",
    "privacy.rights.body": "You can ask me at any time for a copy of what I have, a correction, or a deletion. Write to",
    "privacy.rights.bodyTail": " and I'll respond within 30 days. This is consistent with LATAM data-protection law — LFPDPPP (Mexico), Ley 1581 (Colombia), Ley 25.326 (Argentina), Ley 19.628 (Chile), and LGPD-equivalent rights wherever you are.",
    "privacy.rights.dpa": "You can also file a complaint with your local data-protection authority — INAI (México), SIC (Colombia), AAIP (Argentina), or the equivalent in your jurisdiction.",
    "privacy.updates.title": "Updates",
    "privacy.updates.body": "When this page changes, I'll re-date it at the top. Last updated: 2026-12-05.",
  },
  es: {
    "h.hero.eyebrow": "Tecnología y servicios B2B · LATAM",
    "h.hero.t1": "Ventas que no",
    "h.hero.t2": "dependen de ti.",
    "h.hero.lede": "Soy Jorge Téllez. Encuentro dónde se atoran tus ventas y lo corrijo con tu equipo. Te queda un sistema que opera sin mí.",
    "h.hero.filter": "Para empresas que ya venden más de US$10,000 al mes.",
    "h.hero.cta1": "Agenda 30 minutos",
    "h.hero.cta2": "Ver resultados",
    "h.pat.label": "Para quién es",
    "h.pat.t1": "Solo cierra el dueño",
    "h.pat.d1": "Si tú no estás en la llamada, no se vende. Los clientes nuevos llegan por recomendación.",
    "h.pat.t2": "El precio se negocia",
    "h.pat.d2": "Cada trato es un descuento distinto, y las propuestas se pierden por precio.",
    "h.pat.t3": "Los clientes no crecen",
    "h.pat.d3": "Compran una vez, no renuevan y nadie les ofrece más.",
    "h.res.eb": "Resultados",
    "h.res.t1": "Lo que ha pasado",
    "h.res.t2": "con quienes he trabajado.",
    "h.res.c1.k": "HealthTech B2B · 3 meses",
    "h.res.c1.h": "Multiplicó 5.5× su canal B2B",
    "h.res.c1.d": "Venta B2B mensual, de junio a septiembre de 2026, trabajando dentro de su equipo comercial.",
    "h.res.c2.k": "Virenum · Consultoría de TI",
    "h.res.c2.h": "Triplicó su venta mensual recurrente",
    "h.res.c2.d": "Según su CEO, Máximo Solís, después de definir su cliente ideal y ordenar su proceso de venta.",
    "h.res.before": "Antes",
    "h.res.after": "Después",
    "h.res.q": "“Nos ayudó a tener desde un mindset y un ICP mejor identificado hasta organizar una pipeline efectiva de ventas. Lo que hemos implementado nos ayudó a tener un 3x nuestro MRR.”",
    "h.res.q.role": "CEO, Virenum",
    "h.res.k1": "Cada caso es distinto.",
    "h.res.k2": "No garantizo una cifra de ventas.",
    "h.res.note": "HealthTech: datos internos, nombre reservado. Virenum: cifra reportada por su CEO. Cita recortada.",
    "h.prog.eb": "El programa",
    "h.prog.t1": "Tres etapas,",
    "h.prog.t2": "cada una con su decisión.",
    "h.prog.s1.k": "4 semanas · US$3,000",
    "h.prog.s1.t": "Diagnosticar",
    "h.prog.s1.a": "Dónde se pierde venta, y por qué",
    "h.prog.s1.b": "Qué piensan tus clientes y prospectos",
    "h.prog.s1.c": "Plan a 90 días con meta en dinero",
    "h.prog.s2.k": "3 meses, en ciclos",
    "h.prog.s2.t": "Construir contigo",
    "h.prog.s2.a": "Las 2–3 mejoras que elige el diagnóstico",
    "h.prog.s2.b": "Cada una: construir, probar, medir",
    "h.prog.s2.c": "Tú apruebas cada pieza",
    "h.prog.s3.k": "Después",
    "h.prog.s3.t": "Escalar",
    "h.prog.s3.a": "Revisión mensual de resultados",
    "h.prog.s3.b": "Ajustes con datos de cierre",
    "h.prog.s3.c": "Se acuerda al terminar la etapa 2",
    "h.prog.k1": "Puedes parar al terminar",
    "h.prog.k2": "cualquier etapa.",
    "h.del.eb": "Lo que recibes",
    "h.del.t1": "Lo que queda en uso,",
    "h.del.t2": "no en una presentación.",
    "h.del.lede": "El diagnóstico elige por dónde empezar. Yo construyo cada pieza con tu equipo, se prueba con prospectos reales y se mide.",
    "h.del.r1": "Para vender",
    "h.del.r2": "Para crecer",
    "h.del.1t": "Cliente ideal",
    "h.del.1d": "A quién venderle y a quién no, con criterios claros.",
    "h.del.2t": "Oferta y precio",
    "h.del.2d": "Paquetes, precio y cómo se presenta.",
    "h.del.3t": "Guiones de venta",
    "h.del.3d": "Llamadas, propuesta y respuestas a objeciones.",
    "h.del.4t": "Seguimiento",
    "h.del.4d": "Qué cuenta como oportunidad y cómo se mide.",
    "h.del.5t": "Clientes nuevos",
    "h.del.5d": "Cómo atraerlos y cómo salir a buscarlos.",
    "h.del.6t": "Clientes actuales",
    "h.del.6d": "Venderles más, que renueven y que no se vayan.",
    "h.del.k1": "Tu tiempo: una sesión semanal y acceso a tus datos.",
    "h.del.k2": "El trabajo pesado lo hago yo.",
    "h.del.note": "Menú de entregables posibles; el orden lo define el diagnóstico. Si hoy solo vendes tú, lo construyo para que alguien más pueda vender.",
    "h.tes.t": "Lo que dicen quienes han trabajado con Jorge.",
    "h.ab.eb": "Quién soy",
    "h.ab.t1": "Operador",
    "h.ab.t2": "antes que asesor.",
    "h.ab.lede": "He estado del lado de quien vende. Por eso construyo, no solo recomiendo.",
    "h.ab.1t": "De cero a US$6M",
    "h.ab.1d": "Llevé un negocio B2B de cero a US$6M en ventas en dos años. He fundado tres empresas.",
    "h.ab.2t": "Equipos en LATAM",
    "h.ab.2d": "Construí y dirigí equipos de venta en Latinoamérica.",
    "h.ab.3t": "15+ años",
    "h.ab.3d": "Operando y vendiendo en empresas de tecnología.",
    "h.fit.eb1": "Para quién es",
    "h.fit.t1": "Empresas B2B que ya venden más de US$10,000 al mes.",
    "h.fit.a1": "Tecnología o servicios que venden a otras empresas.",
    "h.fit.a2": "El dueño todavía cierra la mayoría de las ventas.",
    "h.fit.a3": "Alguien de tu lado que se haga cargo de los cambios.",
    "h.fit.eb2": "Lo que no es",
    "h.fit.t2": "No es mentoría, asesoría para levantar capital, publicidad, SEO ni un sitio nuevo.",
    "h.fit.b1": "Empresas que todavía no venden US$10,000 al mes.",
    "h.fit.b2": "Equipos que quieren una estrategia y no la van a implementar.",
    "h.fit.b3": "Un curso o un taller: el trabajo pasa en tus ventas.",
    "h.end.eb": "Siguiente paso",
    "h.end.t": "Hablemos 30 minutos.",
    "h.end.d": "Me cuentas cómo vendes hoy y vemos si el diagnóstico tiene sentido para ti. Si no te sirvo, te lo digo.",
    "h.end.cta": "Agenda 30 minutos",
    "h.end.alt": "O mándame primero tus números ↓",
    "h.s1.n": "Etapa 1",
    "h.s1.k": "4 semanas · US$3,000",
    "h.s1.t": "Diagnosticar",
    "h.s1.lede": "Encuentro dónde se pierde venta y por qué, con tus datos y la voz de tus clientes.",
    "h.s1.a.k": "Qué reviso",
    "h.s1.a1": "Tu CRM, tus propuestas y las oportunidades ganadas y perdidas",
    "h.s1.a2": "Conversaciones con tus clientes y prospectos",
    "h.s1.a3": "Cómo vendes hoy: quién cierra, cómo cotizas, cómo das seguimiento",
    "h.s1.b.k": "Qué recibes",
    "h.s1.b1": "Dónde se pierde venta, y por qué",
    "h.s1.b2": "Qué piensan tus clientes y prospectos",
    "h.s1.b3": "Plan a 90 días con meta en dinero",
    "h.s1.end": "El plan es tuyo, sigas o no conmigo.",
    "h.s1.link": "Ver el diagnóstico →",
    "h.s2.n": "Etapa 2",
    "h.s2.k": "3 meses, en ciclos",
    "h.s2.t": "Construir contigo",
    "h.s2.lede": "Trabajamos las 2–3 mejoras que elige el diagnóstico. No diez a la vez.",
    "h.s2.a.k": "Cada ciclo",
    "h.s2.a1": "Construir: armo la pieza con tu equipo",
    "h.s2.a2": "Probar: se usa con prospectos reales",
    "h.s2.a3": "Medir: vemos si movió las ventas y ajustamos",
    "h.s2.b.k": "Cómo trabajamos",
    "h.s2.b1": "Tú apruebas cada pieza antes de usarla",
    "h.s2.b2": "Trabajo con tu equipo, no lo reemplazo",
    "h.s2.b3": "Si hoy solo vendes tú, lo construyo para que alguien más pueda vender",
    "h.s2.end": "El precio y el alcance se acuerdan al terminar el diagnóstico, según lo que elijamos construir.",
    "h.s3.n": "Etapa 3",
    "h.s3.k": "Después",
    "h.s3.t": "Escalar",
    "h.s3.lede": "Cuando las piezas funcionan, las mantenemos funcionando.",
    "h.s3.a.k": "Qué incluye",
    "h.s3.a1": "Revisión mensual de resultados",
    "h.s3.a2": "Ajustes con datos de cierre",
    "h.s3.a3": "Se acuerda al terminar la etapa 2",
    "h.faq.eb": "Preguntas frecuentes",
    "h.faq.t1": "Lo que me preguntan",
    "h.faq.t2": "antes de agendar.",
    "h.faq.q0": "¿Qué hace Growth Expert?",
    "h.faq.a0": "Growth Expert es la consultoría de ventas B2B de Jorge Téllez. Ayudo a empresas de tecnología y servicios en Latinoamérica a vender sin depender del dueño: diagnostico dónde se pierde venta y construyo con tu equipo el cliente ideal, la oferta y el precio, los guiones de venta y el seguimiento.",
    "h.faq.q1": "¿Para quién es?",
    "h.faq.a1": "Para empresas B2B que ya venden más de US$10,000 al mes y donde el dueño todavía cierra la mayoría de las ventas. No es mentoría, asesoría para levantar capital, publicidad, SEO ni un sitio nuevo.",
    "h.faq.q2": "¿Cuánto cuesta?",
    "h.faq.a2": "El diagnóstico dura 4 semanas y cuesta US$3,000. El precio y el alcance de la etapa de construcción se acuerdan al terminar el diagnóstico, según lo que elijamos construir.",
    "h.faq.q3": "¿Qué recibo con el diagnóstico?",
    "h.faq.a3": "Dónde se pierde venta y por qué, qué piensan tus clientes y prospectos, y un plan a 90 días con meta en dinero. El plan es tuyo, sigas o no conmigo.",
    "h.faq.q4": "¿Cuánto tiempo me toma a mí?",
    "h.faq.a4": "Una sesión semanal y acceso a tus datos. El trabajo pesado lo hago yo.",
    "h.faq.q5": "¿Puedo parar?",
    "h.faq.a5": "Sí. Cada etapa termina con una decisión y puedes parar al terminar cualquiera.",
    "h.faq.q6": "¿Dónde trabajas?",
    "h.faq.a6": "De forma remota, con empresas en México, Colombia, Argentina y el resto de Latinoamérica.",
    "h.faq.q7": "¿Qué resultados has tenido?",
    "h.faq.a7": "Una HealthTech B2B multiplicó 5.5× su canal B2B en tres meses. Virenum, consultoría de TI, triplicó su venta mensual recurrente, según su CEO. Cada caso es distinto; no garantizo una cifra de ventas.",
    "nav.programs": "Programas",
    "nav.program": "El programa",
    "nav.how": "Cómo funciona",
    "nav.blog": "Blog",
    "nav.menu": "Menú",
    "header.cta": "Agenda una llamada",
    "hero.eyebrow": "Tecnología y servicios B2B · LATAM",
    "hero.title": "Ventas que no dependen de ti.",
    "hero.lede": "Encuentro dónde se atoran tus ventas y lo corrijo con tu equipo. Te queda un sistema que opera sin mí.",
    "hero.primaryCta": "Agenda 30 minutos",
    "hero.stats.weeklyLabel": "Semanal",
    "hero.stats.weekly": "Un cuello de botella a la vez",
    "hero.stats.executionLabel": "Sin decks",
    "hero.stats.execution": "Fixes dentro de tu proceso de ventas",
    "hero.stats.outcomeLabel": "Revenue",
    "hero.stats.outcome": "Cierre, pricing, expansión",
    "patterns.label": "Dónde se atoran las ventas",
    "patterns.title1": "El precio se negocia en cada trato",
    "patterns.text1": "Cada cotización arranca de cero y lo que cierra es el descuento.",
    "patterns.title2": "Solo cierra el dueño",
    "patterns.text2": "No hay proceso escrito, así que la venta no sale de tu agenda.",
    "patterns.title3": "Los clientes no renuevan ni crecen",
    "patterns.text3": "Nadie les da seguimiento antes de que venza su contrato.",
    "testimonials.title": "Lo que dicen quienes han trabajado con Jorge.",
    "footer.programs": "El programa",
    "footer.connect": "Contacto",
    "footer.diagnostic": "Diagnóstico de Revenue",
    "explore.title": "A dónde ir después.",
    "explore.blog.seeAll": "Ver todos los artículos →",
    "footer.tagline": "Consultoría de ventas B2B para empresas de tecnología y servicios en LATAM.",
    "hero.secondaryCta": "O manda tus números",
    "cases.title": "Lo que cambió en mis dos clientes más recientes.",
    "cases.copy": "Tomado de sus reportes de cierre y de datos posteriores. Hablo de lo que cambió durante el trabajo; la ejecución fue de su equipo.",
    "caseA.eyebrow": "SaaS B2B · México · 90 días",
    "caseA.title": "De 113 códigos de plan a 3 planes con precio público.",
    "caseA.item1": "Dejaron de dar descuentos para cerrar. Antes, el descuento mediano en precios a la medida era de 37%.",
    "caseA.item2": "Nadie daba seguimiento a las renovaciones anuales. De las 10 que vencían en octubre, renovaron 8.",
    "caseA.item3": "El valor promedio por alta nueva subió entre 7% y 23% contra el mes previo al trabajo; el número de altas no cambió.",
    "caseB.eyebrow": "Servicios de TI · México · 4 meses",
    "caseB.title": "Dejaron de vender horas: tres servicios con precio de lista.",
    "caseB.item1": "Cliente ideal corregido: de licitaciones corporativas a empresas medianas donde decide el Director de Sistemas.",
    "caseB.item2": "Un proceso de venta de seis pasos y un tablero de oportunidades con próxima acción y fecha en cada cuenta.",
    "caseB.item3": "Tres canales de adquisición diseñados, con sus plantillas.",
    "cases.note": "Nombres reservados por confidencialidad.",
    "method.step1.title": "Diagnóstico · 4 semanas",
    "method.step1.copy": "Reviso tu CRM, tus propuestas y tus oportunidades ganadas y perdidas, y hablo con tu equipo. Sales con la palanca de mayor impacto, lo que dejas de hacer y cómo se mide.",
    "method.step2.title": "Revenue Unlock · ciclos de 90 días",
    "method.step2.copy": "Una sesión semanal con tu equipo para rediseñar oferta y precio, instalar el proceso de venta y trabajar las renovaciones antes de que venzan.",
    "method.step3.title": "Reporte de cierre",
    "method.step3.copy": "Lo que encontramos, lo que decidimos y lo que quedó armado, escrito para que tu equipo lo siga usando sin mí.",
    "keep.title": "Lo que queda en tu empresa al terminar Revenue Unlock.",
    "keep.item1.title": "Una oferta con precio de lista",
    "keep.item1.copy": "Planes según el trabajo que hace tu cliente y una sola regla de descuento, en lugar de cotizar desde cero.",
    "keep.item2.title": "Un proceso de venta escrito",
    "keep.item2.copy": "Etapas, guion de descubrimiento, objeciones y reglas de seguimiento que cualquiera de tu equipo puede usar.",
    "keep.item3.title": "Pocos números, cada uno con dueño",
    "keep.item3.copy": "Los indicadores que cambian decisiones, cada uno con fuente y fecha de revisión.",
    "keep.item4.title": "El reporte de cierre",
    "keep.item4.copy": "Escrito para que lo abras en seis meses y no tengas que acordarte de nada.",
    "testimonials.quote2": "\"Jorge es más que un mentor: mezcla visión estratégica con un entendimiento práctico para tomar decisiones con foco y velocidad.\"",
    "testimonials.quote3": "\"Siempre ha estado disponible para brindar guía y apoyo, y ha ido más allá para ayudarnos a navegar los retos de una startup.\"",
    "testimonials.quote5": "\"Jorge ha sido clave en el crecimiento de mi empresa. No solo escucha: se involucra en la estrategia, con experiencia y claridad.\"",
    "about.eyebrow": "Por qué Jorge",
    "about.title": "Operador antes que asesor.",
    "about.copy": "He sido responsable de las ventas en empresas de Estados Unidos, México y Latinoamérica. Leo tus datos y tus oportunidades con esos ojos, y si no hay una mejora material que capturar, te lo digo.",
    "about.card1.title": "Trayectoria",
    "about.card1.lead": "He levantado ventas desde cero y rediseñado precios.",
    "about.card1.item1": "He fundado tres empresas",
    "about.card1.item2": "De $0 a ~$6M en ventas en 2 años",
    "about.card1.item3": "~$250k ARR con un producto lanzado desde cero en 12 meses",
    "about.card1.item4": "2x revenue al rediseñar pricing y suscripciones",
    "about.card2.title": "Operador en toda América",
    "about.card2.lead": "Construí y dirigí equipos de venta en EE. UU., México y Latinoamérica.",
    "about.card2.item1": "15+ años operando y vendiendo en empresas de tecnología",
    "about.card2.item2": "80+ alianzas lanzadas",
    "about.card2.item3": "350K+ de alcance en comunidad de developers",
    "about.card2.item4": "1M+ impresiones orgánicas mensuales y 70% menos CAC",
    "about.card3.title": "Qué hago con tu equipo",
    "about.card3.lead": "Trabajo semanal sobre la restricción real de tus ventas.",
    "about.card3.item1": "Diagnosticar dónde se rompe: oferta, precio, proceso de venta o renovación",
    "about.card3.item2": "Dejar cada cambio operando, con un número para medirlo",
    "about.card3.item3": "Mejorar distribución y afinar el modelo de negocio",
    "about.card3.item4": "Nada de teatro optimizando websites",
    "about.proof": "He construido alianzas multimillonarias con empresas, gobiernos y organizaciones sin fines de lucro, y he formado equipos de ventas B2B de principio a fin. Licenciatura y maestría con mención honorífica del Tec de Monterrey, educación ejecutiva en Harvard Kennedy School.",
    "program.eyebrow": "Qué te llevas, concreto",
    "program.title": "Primero el diagnóstico. Después, el trabajo con tu equipo.",
    "program.copy": "No es un curso ni un taller. Trabajo con tus datos, tus oportunidades de venta y tu gente, y cada etapa deja algo en uso.",
    "principles.close.title": "Cierre",
    "principles.close.copy": "Sube el win rate, destraba objeciones y acorta el tiempo a la firma.",
    "principles.pricing.title": "Pricing",
    "principles.pricing.copy": "Afina packaging y pricing para que cada deal cierre con mejor ACV.",
    "principles.expansion.title": "Expansión",
    "principles.expansion.copy": "Arma motions repetibles de upsell, add-ons y crecimiento por cuenta.",
    "context.home": "Inicio",
    "context.programs": "El programa",
    "context.countries": "Países",
    "context.blog": "Blog",
    "services.eyebrow": "Explora los programas",
    "services.diagnostic.title": "Diagnóstico de Revenue · 4 semanas · US$3,000",
    "services.diagnostic.copy": "Empieza aquí. Te queda un plan priorizado, sigas o no conmigo.",
    "services.unlock.title": "Revenue Unlock Program",
    "services.unlock.copy": "Oferta, precio, proceso de venta y renovaciones, con tu equipo",
    "related.eyebrow": "Sigue avanzando",
    "related.countries.title": "Dónde se ve este problema",
    "related.countries.copy": "Mira cómo los mismos cuellos de botella de GTM aparecen en México, Colombia y Argentina.",
    "related.reading.title": "Lee el playbook",
    "related.reading.copy": "Un desglose práctico de ventas founder-led, estructura de pipeline, pricing y expansión para startups B2B en LATAM.",
    "related.article": "Cómo construir un proceso de ventas B2B escalable en LATAM",
    "explore.eyebrow": "Explora Growth Expert",
    "explore.programs.copy": "Empieza por el Diagnóstico; sigue con Revenue Unlock.",
    "explore.countries.copy": "Contexto local para México, Colombia y Argentina.",
    "explore.blog.title": "Artículos",
    "explore.blog.copy": "Guías prácticas sobre ventas B2B y precios.",
    "explore.blog.pricing": "Cómo definir el pricing de tu startup B2B",
    "explore.blog.hiring": "Por qué fracasa tu primer vendedor B2B",
    "explore.blog.objections": "Las objeciones que matan tus deals",
    "explore.blog.categorization": "No todos los leads son leads: cómo ordenar tu pipeline B2B",
    "explore.blog.icp": "Cómo definir tu ICP B2B con tus primeros 10 clientes",
    "explore.blog.discovery": "Discovery call B2B: las preguntas que importan",
    "explore.blog.expansion": "Cómo crecer revenue con tus clientes actuales en B2B",
    "fit.forEyebrow": "Para quién es",
    "fit.forTitle": "Empresas B2B que ya venden más de US$10,000 al mes.",
    "fit.for1": "SaaS o servicios B2B, con un proceso de venta en marcha.",
    "fit.for2": "Datos suficientes para diagnosticar: CRM, propuestas y oportunidades ganadas y perdidas.",
    "fit.for3": "Un dueño o director que quiere cambiar cómo vende, no solo recibir consejos.",
    "fit.notEyebrow": "Para quién NO es",
    "fit.notTitle": "Empresas que todavía no tienen clientes que paguen.",
    "fit.not1": "Sin clientes activos ni proceso de venta en marcha.",
    "fit.not2": "Equipos que solo quieren estrategia, sin implementación.",
    "fit.not3": "Empresas que no pueden asignar a alguien que ejecute los cambios.",
    "engagement.eyebrow": "Cómo funciona la cadencia semanal",
    "engagement.title": "Diagnóstico el lunes. Fix antes del jueves. Revisión contra el pipeline el viernes.",
    "engagement.diagnose.title": "Sabes qué te está sangrando",
    "engagement.diagnose.copy": "En dos semanas tienes el diagnóstico: qué deals estás perdiendo y por qué — pricing, cierre o expansión.",
    "engagement.prioritize.title": "Un cuello de botella, elegido",
    "engagement.prioritize.copy": "Dejamos de perseguir 10 cosas y elegimos el fix con más impacto en revenue este trimestre.",
    "engagement.implement.title": "Salen fixes, no slides",
    "engagement.implement.copy": "Empujamos el cambio adentro de tu proceso de ventas real — pricing, talk track, comp plan, lo que toque.",
    "engagement.review.title": "El pipeline se mueve",
    "engagement.review.copy": "Ves el movimiento semana a semana contra deals reales, no contra un reporte trimestral.",
    "form.title": "Mándame tus números. Te digo qué me hace ruido.",
    "form.copy": "Reacción a tus números, gratis, en un día hábil. Sin llamada y sin presentación.",
    "form.tag1": "Toma menos de 2 minutos",
    "form.tag2": "Founder-friendly",
    "form.tag3": "Sin deck, sin preparación",
    "fields.arrBand": "Ventas mensuales (USD)",
    "fields.name": "Nombre",
    "fields.email": "Email",
    "fields.breakpoint": "Dónde se rompe el proceso comercial",
    "arrBand.placeholder": "Selecciona un rango",
    "arrBand.preRevenue": "Todavía sin clientes que paguen",
    "arrBand.lt1m": "Menos de $10k al mes",
    "arrBand.1m3m": "$10k – $50k al mes",
    "arrBand.3m5m": "$50k – $200k al mes",
    "arrBand.5mPlus": "Más de $200k al mes",
    "form.responseTime": "Jorge revisa personalmente cada mensaje y responde en menos de 24 horas en días hábiles.",
    "prerevenue.eyebrow": "Todavía no",
    "prerevenue.title": "Gracias — Growth Expert trabaja con empresas que ya tienen clientes que pagan.",
    "prerevenue.copy": "Mientras llegas a ese punto, aquí hay algunos recursos que pueden ayudarte.",
    "prerevenue.cta": "Leer el blog",
    "placeholders.name": "Tu nombre",
    "placeholders.email": "tu@empresa.com",
    "options.breakpointDefault": "Selecciona el problema principal",
    "options.breakpoint1": "Las oportunidades no avanzan",
    "options.breakpoint2": "La venta depende del dueño",
    "options.breakpoint3": "Ciclos de venta largos",
    "options.breakpoint4": "El precio deja dinero en la mesa",
    "options.breakpoint5": "Los clientes actuales no compran más",
    "options.breakpoint6": "Otro",
    "form.disclaimer": "Al enviar, WhatsApp se abre con tus respuestas. Quedan en tu historial del navegador y en tu chat conmigo — no lo abras en un dispositivo compartido.",
    "form.privacyLink": "Más sobre privacidad →",
    "form.submit": "Mandar por WhatsApp",
    "footer.blog": "Blog",
    "footer.privacy": "Privacidad",
    "message.intro": "Hola, quiero una opinión sobre mis números.",
    "message.arrBand": "Ventas mensuales",
    "message.name": "Nombre",
    "message.email": "Email",
    "message.breakpoint": "Dónde se rompe el proceso comercial",
    "privacy.eyebrow": "Privacidad",
    "privacy.title": "Privacidad",
    "privacy.metaDescription": "Qué recolecto a través de este sitio, a dónde va, cuánto lo guardo y cómo pedir que lo borre.",
    "privacy.lede": "Soy Jorge Téllez, la única persona que lee lo que mandas por este sitio.",
    "privacy.collect.title": "Qué recolecto",
    "privacy.collect.whatsapp": "El formulario de WhatsApp (en la página de inicio, las páginas de país y las páginas de servicio) recolecta tu nombre, email, rango de ventas mensuales y lo que dices que se está rompiendo en tu proceso comercial.",
    "privacy.collect.intake": "El formulario previo a la llamada recolecta tu nombre, empresa, email, rango de ventas mensuales, rango de crecimiento de ventas, cómo cobras, ciclo de venta, tasa de cierre, tamaño del equipo comercial, fuente principal de prospectos y, opcionalmente, un link de contexto y un link a tu presentación comercial.",
    "privacy.collect.noTracking": "No recolecto direcciones IP, ni cookies, ni analytics. No hay pixel de tracking en este sitio.",
    "privacy.collect.purpose": "Uso estos datos solo para evaluar fit, preparar nuestra llamada, y correr el engagement que reservaste. No los repurpose.",
    "privacy.destination.title": "A dónde va",
    "privacy.destination.whatsapp": "El formulario de WhatsApp arma un mensaje de WhatsApp que llega a mi chat contigo. Los datos viven en tu historial del navegador y en nuestro chat.",
    "privacy.destination.web3forms": "El formulario previo a la llamada se envía vía Web3Forms, un servicio de entrega de formularios con sede en EE. UU., que lo reenvía directo a mi correo. Web3Forms actúa solo como tránsito; no analiza el contenido. Su política de privacidad está aquí:",
    "privacy.destination.noTools": "Nada va a un CRM, a una herramienta de automatización de mercadotecnia ni a una herramienta de ventas.",
    "privacy.destination.crossBorder": "Al enviar cualquier formulario, consientes que tus datos viajen y se almacenen en Estados Unidos — Web3Forms para el formulario previo a la llamada, y mi proveedor de correo para ambos formularios.",
    "privacy.retention.title": "Cuánto lo guardo",
    "privacy.retention.body": "Conservo tus respuestas mientras estamos en conversación activa y 90 días después, por si retomamos. Después borro el hilo. Si quieres que lo borre antes, escríbeme a",
    "privacy.retention.bodyTail": " y lo hago en menos de 30 días.",
    "privacy.access.title": "Quién tiene acceso",
    "privacy.access.body": "Yo solo. No comparto contenido identificable del intake con colaboradores, contratistas, ni herramientas de IA sin tu consentimiento por escrito.",
    "privacy.rights.title": "Tus derechos",
    "privacy.rights.body": "Puedes pedirme en cualquier momento una copia de lo que tengo, que lo corrija o que lo borre. Escríbeme a",
    "privacy.rights.bodyTail": " y respondo en menos de 30 días. Esto es consistente con la legislación de protección de datos en LATAM — LFPDPPP (México), Ley 1581 (Colombia), Ley 25.326 (Argentina), Ley 19.628 (Chile) y derechos equivalentes a LGPD donde estés.",
    "privacy.rights.dpa": "También puedes presentar una queja ante tu autoridad local de protección de datos — INAI (México), SIC (Colombia), AAIP (Argentina), o el equivalente en tu jurisdicción.",
    "privacy.updates.title": "Actualizaciones",
    "privacy.updates.body": "Cuando esta página cambie, vuelvo a fechar arriba. Última actualización: 2026-12-05.",
  },
};

function getDictionary(lang) {
  const baseDictionary = translations[lang] || translations.en;
  const pageDictionary = PAGE_TRANSLATIONS[lang] || {};

  return {
    ...baseDictionary,
    ...pageDictionary,
  };
}

function warnMissingKeyOnce(key, lang, fallbackAvailable) {
  const dedupeKey = `${lang}::${key}`;
  if (MISSING_I18N_KEYS.has(dedupeKey)) return;
  MISSING_I18N_KEYS.add(dedupeKey);
  if (fallbackAvailable) {
    console.warn(`[i18n] missing key "${key}" for lang "${lang}", falling back to en`);
  } else {
    console.warn(`[i18n] missing key "${key}" — undefined in all dictionaries`);
  }
}

function resolveTranslation(key, lang, dictionary) {
  if (dictionary[key] !== undefined) return dictionary[key];
  const enFallback = translations.en[key];
  if (enFallback !== undefined) {
    warnMissingKeyOnce(key, lang, true);
    return enFallback;
  }
  warnMissingKeyOnce(key, lang, false);
  return undefined;
}

function translate(lang, root) {
  const scope = root || document;
  const dictionary = getDictionary(lang);
  document.documentElement.lang = lang;

  scope.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = resolveTranslation(key, lang, dictionary);
    if (value !== undefined) {
      node.textContent = value;
    }
  });

  scope.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    const value = resolveTranslation(key, lang, dictionary);
    if (value !== undefined) {
      node.setAttribute("placeholder", value);
    }
  });

  scope.querySelectorAll("[data-quote-en]").forEach((node) => {
    const quote = lang === "es" ? node.dataset.quoteEs : node.dataset.quoteEn;
    if (quote) node.textContent = quote;
  });

  scope.querySelectorAll("[data-lang-toggle]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.langToggle === lang);
    button.setAttribute("aria-pressed", String(button.dataset.langToggle === lang));
  });
}

function initI18n(root) {
  const scope = root || document;
  const form = scope.querySelector("#whatsapp-form");
  const forcedFormLanguage = (form && form.dataset.formLanguage) || "";
  const initialLanguage = forcedFormLanguage || DEFAULT_LANGUAGE;

  scope.querySelectorAll("[data-lang-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.langToggle;
      writeStoredLanguage(lang);
      translate(lang, scope);
    });
  });

  translate(initialLanguage, scope);
}

function extractPayload(form) {
  const data = new FormData(form);
  return {
    arrBand: (data.get("arrBand") || "").toString().trim(),
    name: (data.get("name") || "").toString().trim(),
    email: (data.get("email") || "").toString().trim(),
    breakpoint: (data.get("breakpoint") || "").toString().trim(),
  };
}

function isPreRevenue(payload) {
  return payload.arrBand === ARR_BANDS.PRE_REVENUE;
}

function showPreRevenueNotice(form) {
  const preRevenueNotice = document.getElementById("prerevenue-notice");
  if (!preRevenueNotice) return;
  const formSection = form.closest(".section--form");
  const formCopyBlock = formSection ? formSection.querySelector(".form-copy") : null;

  form.hidden = true;
  if (formCopyBlock) formCopyBlock.hidden = true;
  preRevenueNotice.classList.add("is-visible");
  preRevenueNotice.scrollIntoView({ behavior: "smooth", block: "start" });
}

function isValid(payload) {
  return Boolean(payload.arrBand && payload.name && payload.email && payload.breakpoint);
}

function buildWhatsappUrl(payload, lang, form) {
  const forcedFormLanguage = (form && form.dataset.formLanguage) || "";
  const submissionLanguage = forcedFormLanguage || lang;
  const dictionary = getDictionary(submissionLanguage);
  const customIntro =
    submissionLanguage === "es"
      ? (form && (form.dataset.messageIntroEs || form.dataset.messageIntro))
      : (form && (form.dataset.messageIntroEn || form.dataset.messageIntro));

  // Map arrBand value back to localized label for the message
  const arrBandLabelMap = {
    [ARR_BANDS.PRE_REVENUE]: dictionary["arrBand.preRevenue"],
    [ARR_BANDS.LT_1M]: dictionary["arrBand.lt1m"],
    [ARR_BANDS.BAND_1M_3M]: dictionary["arrBand.1m3m"],
    [ARR_BANDS.BAND_3M_5M]: dictionary["arrBand.3m5m"],
    [ARR_BANDS.BAND_5M_PLUS]: dictionary["arrBand.5mPlus"],
  };
  const arrBandLabel = arrBandLabelMap[payload.arrBand] || payload.arrBand;

  const lines = [
    customIntro || dictionary["message.intro"],
    "",
    `${dictionary["message.arrBand"]}: ${arrBandLabel}`,
    `${dictionary["message.name"]}: ${payload.name}`,
    `${dictionary["message.email"]}: ${payload.email}`,
    `${dictionary["message.breakpoint"]}: ${payload.breakpoint}`,
  ];

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = extractPayload(form);

  if (isPreRevenue(payload)) {
    showPreRevenueNotice(form);
    return;
  }

  if (!isValid(payload)) {
    form.reportValidity();
    return;
  }

  const lang = document.documentElement.lang || "en";
  const url = buildWhatsappUrl(payload, lang, form);
  window.open(url, "_blank", "noopener,noreferrer");
}

function initForm(form) {
  form.addEventListener("submit", handleSubmit);
}

function initNav(root) {
  const scope = root || document;

  scope.querySelectorAll(".nav-dropdown").forEach((details) => {
    details.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        const summary = details.querySelector("summary");
        if (summary) summary.focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    document.querySelectorAll(".nav-dropdown").forEach((details) => {
      if (details.open && !details.contains(event.target)) {
        details.open = false;
      }
    });
  });

  const burger = scope.querySelector(".nav-burger");
  const sheet = scope.querySelector("#mobile-nav-sheet");
  if (Boolean(burger) !== Boolean(sheet)) {
    console.warn("[nav] mobile nav partially wired — burger XOR sheet present, both required");
    return;
  }
  if (burger && sheet) {
    const closeSheet = () => {
      sheet.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", () => {
      const expanded = burger.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeSheet();
      } else {
        sheet.hidden = false;
        burger.setAttribute("aria-expanded", "true");
      }
    });
    sheet.addEventListener("click", (event) => {
      if (event.target === sheet) closeSheet();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !sheet.hidden) {
        closeSheet();
        burger.focus();
      }
    });
    sheet.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeSheet);
    });
  }
}

function boot() {
  initI18n(document);
  const form = document.querySelector("#whatsapp-form");
  if (form) initForm(form);
  initNav(document);
}

boot();
