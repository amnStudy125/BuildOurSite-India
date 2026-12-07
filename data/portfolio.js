// Portfolio / case studies.
//
// Screenshots are generated automatically from the live URL via WordPress mShots —
// no image pipeline, and the card updates itself whenever the demo site changes.
//
// `liveUrl: null` means the demo isn't deployed yet. The card shows "Demo coming soon"
// instead of a dead LIVE button. Deploying a demo is a one-line change here.
//
// HONESTY RULE: `concept: true` marks our own concept builds; `concept: false` is live
// client work. Never publish invented traffic or revenue metrics for either — describe
// what was built and what it does.

export const screenshot = (url, w = 1200) =>
	url ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=${w}` : null

export const categories = [
	"All",
	"Client work",
	"Concept builds",
	"E-Commerce",
	"SaaS / AI",
	"Healthcare",
	"Hospitality",
	"Real Estate",
	"Education",
]

export const projects = [
	// ---------- Live client work ----------
	{
		slug: "swarom",
		name: "Swarom",
		category: "E-Commerce",
		categoryLabel: "Jewellery / E-Commerce",
		location: "India",
		tagline: "A personalised 925 silver jewellery store, built on Next.js",
		concept: false,
		liveUrl: "https://www.swarom.in",
		initials: "SW",
		summary:
			"A Next.js storefront for made-to-order, personalised silver jewellery — pendants, rings, bracelets and anklets.",
		metaTitle: "Swarom — Personalised Jewellery E-Commerce Store",
		metaDescription:
			"How we built the Next.js store for Swarom, a made-to-order 925 sterling silver jewellery brand with engraved and initial-led collections.",
		challenge:
			"Swarom needed a store built for a made-to-order, personalised jewellery brand — pendants, rings, bracelets and anklets, including engraved and initial-led collections — with a look and feel that matches a premium, handcrafted product.",
		marketingAngle:
			"Personalised jewellery sells on trust and presentation. The store is organised around collections rather than a flat product list, so a shopper lands on the range that fits the occasion and sees the product the way the brand wants it seen.",
		services: ["E-Commerce Build", "Product Catalogue"],
		tech: ["Next.js", "React"],
		timeline: "Recent",
		relatedService: "ecommerce",
		startingPrice: 39999,
		approach: [
			{
				step: "01",
				title: "Next.js storefront",
				text: "A fast, mobile-first storefront organised around Swarom's product categories and featured collections, including the Letters and Keepsake ranges.",
			},
			{
				step: "02",
				title: "Built around collections",
				text: "Pendants, rings, bracelets and anklets each have their own browsing path, with personalised and engraved pieces surfaced up front.",
			},
		],
		outcome:
			"Swarom now has a modern Next.js store live at swarom.in, showcasing its made-to-order silver jewellery collections.",
	},
	{
		slug: "school-scout",
		name: "School Scout",
		category: "Education",
		categoryLabel: "EdTech Platform",
		location: "India",
		tagline: "A school discovery platform for Indian parents, built to compare, not just list",
		concept: false,
		liveUrl: "https://myschoolscout.in",
		initials: "SS",
		summary:
			"A school discovery platform that lets parents search, compare side by side and shortlist with AI matching.",
		metaTitle: "School Scout — School Discovery Platform Case Study",
		metaDescription:
			"How we built School Scout, a platform helping Indian parents research and compare schools by city, board, fees and facilities, with an AI-powered matching tool.",
		challenge:
			"Choosing a school in India means wading through scattered, unverified information across dozens of tabs — board type, fees, facilities, staff ratios — with no easy way to compare options side by side. Parents needed one place to search, filter and actually compare schools, not just another directory listing.",
		marketingAngle:
			"The brief was a platform that covers multiple cities and thousands of schools, gives parents useful comparison tools, and helps narrow the decision down with data rather than guesswork.",
		services: ["Platform Build", "Search & Filters", "AI Matching Tool"],
		tech: ["Next.js", "React", "AI Matching"],
		timeline: "Ongoing",
		relatedService: "custom-software",
		startingPrice: 99999,
		approach: [
			{
				step: "01",
				title: "Search built around how parents decide",
				text: "Schools can be filtered by city, curriculum board (CBSE, ICSE, IB, Cambridge), budget and format, so parents narrow thousands of listings down to the handful that fit.",
			},
			{
				step: "02",
				title: "Side-by-side comparisons",
				text: "A comparison view puts fees, facilities, staff ratios and other criteria next to each other, replacing a dozen open tabs with one clear view.",
			},
			{
				step: "03",
				title: "AI-powered matching",
				text: "An AI matching tool takes a parent's preferences and surfaces relevant schools, alongside a board finder and an age-eligibility checker for grade placement.",
			},
			{
				step: "04",
				title: "Built to scale across cities",
				text: "The platform grows city by city — it currently covers schools across Bangalore, Mumbai, Delhi, Hyderabad and Pune — without search and comparison breaking down as the catalogue grows.",
			},
		],
		outcome:
			"School Scout gives Indian parents a single place to search, compare and shortlist schools with real filtering and AI matching — turning a scattered, stressful decision into a structured one.",
	},
	{
		slug: "hs-race-gear",
		name: "HS Race Gear",
		category: "E-Commerce",
		categoryLabel: "Motorsport / E-Commerce",
		location: "Australia",
		tagline: "A premium racing e-commerce store, built from scratch",
		concept: false,
		liveUrl: "https://www.hsracegear.com",
		initials: "HS",
		summary:
			"A premium motorsport store where shoppers inspect race wear in 3D, order made-to-measure, and pay through a checkout the brand owns.",
		metaTitle: "HS Race Gear — Racing E-Commerce Case Study",
		metaDescription:
			"How we built a premium motorsport e-commerce store for HS Race Gear: a 3D product viewer, made-to-measure order forms, full checkout and a custom admin dashboard.",
		challenge:
			"HS Race Gear sells high-end racing suits and gear where fit and finish matter enormously — customers spend serious money and need to trust exactly what they are buying. An off-the-shelf template store could not show the product the way the brand needed, and generic small / medium / large sizing does not work for made-to-measure race wear.",
		marketingAngle:
			"The brand needed a store that felt as premium as the product, let buyers inspect gear in 3D, captured precise measurements at checkout, and gave the owner a real back office to manage inventory and orders — without paying a platform a cut of every sale.",
		services: ["E-Commerce Build", "3D Product Viewer", "Custom Admin Dashboard"],
		tech: ["Next.js 15", "React 19", "Three.js", "MongoDB", "Stripe"],
		timeline: "6 weeks",
		relatedService: "ecommerce",
		startingPrice: 39999,
		approach: [
			{
				step: "01",
				title: "Interactive 3D product viewer",
				text: "A real-time 3D viewer built with Three.js lets shoppers rotate and inspect gear from every angle. It loads progressively so it stays fast on mobile connections.",
			},
			{
				step: "02",
				title: "Made-to-measure ordering",
				text: "Custom measurement forms capture the exact sizing data needed for made-to-order race wear, validated and attached directly to each order.",
			},
			{
				step: "03",
				title: "Full checkout with no platform fees",
				text: "A complete Stripe checkout handles payments, taxes and order confirmation emails. Because the store is custom-built, the brand keeps every sale beyond standard payment processing.",
			},
			{
				step: "04",
				title: "Bespoke admin dashboard",
				text: "A custom admin panel for managing products, inventory and incoming orders — one place to run the store, with no monthly subscription and full ownership of the data.",
			},
		],
		outcome:
			"A store that matches the quality of the product it sells — fast, ownable, and free of per-sale platform fees. HS Race Gear controls its own catalogue, checkout and customer data end to end.",
	},
	{
		slug: "mobile-armour",
		name: "Mobile Armour",
		category: "E-Commerce",
		categoryLabel: "Retail / E-Commerce",
		location: "Australia",
		tagline: "An AI-powered accessories store that sells smarter",
		concept: false,
		liveUrl: "https://mobilearmour.com.au",
		initials: "MA",
		summary:
			"A large phone-accessories catalogue, rebuilt so shoppers find the right product for their device quickly and check out on mobile without friction.",
		metaTitle: "Mobile Armour — AI E-Commerce Case Study",
		metaDescription:
			"How we rebuilt Mobile Armour as an AI-powered e-commerce store with product recommendations and a conversational shopping assistant.",
		challenge:
			"Mobile Armour had a working store, but a slow one — and a catalogue big enough that shoppers struggled to find the right accessory for their exact device. Every extra second of load time and every dead-end search was a lost sale.",
		marketingAngle:
			"The brief was to make the store both faster and smarter: help customers find the right product instantly, and rebuild the front end so it felt quick on the phones its customers actually shop from.",
		services: ["E-Commerce Rebuild", "AI Recommendations", "Conversational Chatbot"],
		tech: ["Next.js", "OpenAI", "Stripe", "MongoDB", "Tailwind CSS"],
		timeline: "4 weeks",
		relatedService: "ecommerce",
		startingPrice: 39999,
		approach: [
			{
				step: "01",
				title: "AI product recommendations",
				text: "Contextual recommendations surface the right accessories based on what a shopper is browsing, rather than a static related-items list.",
			},
			{
				step: "02",
				title: "Conversational shopping assistant",
				text: "A built-in chatbot answers compatibility and product questions in plain language, so customers don't need to know exact model numbers.",
			},
			{
				step: "03",
				title: "Rebuilt for speed",
				text: "A modern Next.js front end with optimised images and code-splitting makes the store quick on phones — which matters for both conversion and SEO.",
			},
			{
				step: "04",
				title: "Streamlined checkout",
				text: "A short, mobile-first checkout keeps the path from product to purchase as brief as possible.",
			},
		],
		outcome:
			"The rebuilt store loads noticeably faster on mobile, with AI matching customers to the right product — turning a big catalogue from a liability into an advantage.",
	},
	{
		slug: "autozenlyai",
		name: "AutoZenlyAI",
		category: "SaaS / AI",
		categoryLabel: "SaaS / AI Product",
		tagline: "Six AI providers behind one social-media scheduler",
		concept: false,
		liveUrl: "https://www.autozenlyai.com",
		initials: "AZ",
		summary:
			"A SaaS product that puts six AI providers behind one interface, schedules content across platforms and reports results in real time.",
		metaTitle: "AutoZenlyAI — Multi-Provider AI SaaS Case Study",
		metaDescription:
			"How we designed and built AutoZenlyAI, a social-media automation SaaS that unifies six AI providers behind a single visual scheduler with real-time analytics.",
		challenge:
			"Content teams juggle a dozen tools: one for writing, another for scheduling, another for analytics — and each AI model has its own strengths and its own dashboard. AutoZenlyAI's vision was to collapse all of that into one product.",
		marketingAngle:
			"That meant a hard engineering problem: put six different AI providers behind a single, consistent interface, schedule content reliably across multiple platforms, and show it all working in real time — as a product strangers could sign up for and trust.",
		services: ["SaaS Product Build", "Multi-LLM Integration", "Scheduling Engine"],
		tech: ["Next.js 14", "FastAPI", "Redis", "Claude", "GPT-4", "Gemini"],
		timeline: "8+ weeks",
		relatedService: "custom-software",
		startingPrice: 99999,
		approach: [
			{
				step: "01",
				title: "One interface, six AI providers",
				text: "An abstraction layer routes requests to Claude, GPT-4, Gemini, Mistral, Cohere or Groq behind a single API, so users pick the model that fits the task without leaving the app.",
			},
			{
				step: "02",
				title: "Visual scheduling engine",
				text: "A visual scheduler plans and queues content across platforms, backed by Redis for reliable job handling so posts go out when they should.",
			},
			{
				step: "03",
				title: "Real-time analytics",
				text: "Performance data streams back into the dashboard, closing the loop from generation to scheduling to results in one place.",
			},
			{
				step: "04",
				title: "Production SaaS foundations",
				text: "A FastAPI backend, authentication and team collaboration turn the concept into a real product with the structure a paying user base expects.",
			},
		],
		outcome:
			"AutoZenlyAI turned a complex, multi-model idea into a single working SaaS — shipped end to end, from architecture to a live app people can sign up for.",
	},
	{
		slug: "banish-shoes",
		name: "Banish Shoes",
		category: "E-Commerce",
		categoryLabel: "Footwear / E-Commerce",
		tagline: "A made-to-order leather footwear store on WordPress",
		concept: false,
		liveUrl: "https://banishshoes.com",
		initials: "BS",
		summary:
			"A WordPress store for made-to-order handcrafted leather footwear, with ongoing maintenance since launch.",
		metaTitle: "Banish Shoes — WordPress E-Commerce Case Study",
		metaDescription:
			"How we built and maintain the WordPress store for Banish Shoes, a made-to-order leather footwear brand, with ongoing updates and support after launch.",
		challenge:
			"Banish Shoes needed a WordPress store to sell its made-to-order handcrafted leather footwear, plus a reliable partner to keep it running and updated after launch — rather than a one-off build with no support afterwards.",
		marketingAngle:
			"Not every project needs a custom stack. WordPress and WooCommerce were the right fit here: familiar for the owner to edit, quick to launch, and easy to keep maintained.",
		services: ["WordPress Build", "E-Commerce Setup", "Maintenance & Support"],
		tech: ["WordPress", "WooCommerce"],
		timeline: "Ongoing",
		relatedService: "maintenance",
		startingPrice: 2999,
		approach: [
			{
				step: "01",
				title: "WordPress store build",
				text: "The storefront is built on WordPress and WooCommerce, set up to showcase and sell the made-to-order shoe range.",
			},
			{
				step: "02",
				title: "Ongoing maintenance",
				text: "Since launch we've continued supporting the site with updates and maintenance work as the business needs them.",
			},
		],
		outcome:
			"Banish Shoes has a working WordPress store and an ongoing maintenance relationship, with updates handled as they come up.",
	},

	// ---------- Concept builds ----------
	{
		slug: "tandoor-and-co",
		name: "Tandoor & Co.",
		category: "Hospitality",
		categoryLabel: "Restaurant / Cloud Kitchen",
		location: "Delhi NCR",
		tagline: "A restaurant site that takes orders on WhatsApp",
		concept: true,
		liveUrl: null, // Phase P2
		buildPhase: "P2",
		initials: "TC",
		summary:
			"Menu, online ordering, table reservations and a WhatsApp order flow for a multi-outlet restaurant brand.",
		metaTitle: "Tandoor & Co. — Restaurant Website Concept Build",
		metaDescription:
			"A concept build showing how an Indian restaurant brand takes orders online and over WhatsApp, with menus, table booking and outlet pages on Next.js.",
		challenge:
			"Most restaurant websites in India are a PDF menu and a phone number. Orders arrive as WhatsApp messages with no structure, the kitchen works from screenshots, and there's no record of what a customer ordered last time. Meanwhile the delivery aggregators take 20–30% of every order placed through them.",
		marketingAngle:
			"Direct ordering is the whole argument. Every order that comes through the restaurant's own site instead of an aggregator keeps the commission in the business. The site is built to make that path the easy one — menu to cart to WhatsApp confirmation in under a minute on a phone.",
		services: ["Business Website", "Online Ordering", "WhatsApp Integration", "Local SEO"],
		tech: ["Next.js", "React", "Razorpay", "WhatsApp Cloud API"],
		timeline: "2 weeks",
		relatedService: "website-development",
		startingPrice: 39999,
		approach: [
			{
				step: "01",
				title: "Menu as structured data",
				text: "The menu lives as structured data rather than a PDF, so items carry prices, dietary flags and availability — and search engines can read every dish.",
			},
			{
				step: "02",
				title: "Cart to WhatsApp handoff",
				text: "A customer builds an order on the site and it arrives in the restaurant's WhatsApp as a formatted, itemised message the kitchen can act on directly.",
			},
			{
				step: "03",
				title: "Table booking and outlets",
				text: "Reservation form with automated confirmation, plus individual outlet pages with maps and hours for local search visibility.",
			},
		],
		outcome:
			"Demonstrates a complete direct-ordering path — browse, cart, WhatsApp confirmation — that keeps aggregator commission inside the business.",
	},
	{
		slug: "sanjeevani-diagnostics",
		name: "Sanjeevani Diagnostics",
		category: "Healthcare",
		categoryLabel: "Pathology Lab / Diagnostics",
		location: "Pune, Maharashtra",
		tagline: "Home collection booking and report delivery for a diagnostics lab",
		concept: true,
		liveUrl: null, // Phase P2
		buildPhase: "P2",
		initials: "SD",
		summary:
			"Test catalogue, home sample collection booking, secure report download and automated WhatsApp reminders.",
		metaTitle: "Sanjeevani Diagnostics — Pathology Lab Website Concept Build",
		metaDescription:
			"A concept build showing how a diagnostics lab publishes its test catalogue, takes home-collection bookings and delivers reports securely.",
		challenge:
			"Diagnostic labs handle bookings over the phone, dispatch collection staff by WhatsApp, and deliver reports as unencrypted email attachments or printouts collected in person. Patients can't see which tests exist, what they cost, or what preparation each one needs, so the front desk answers the same questions all day.",
		marketingAngle:
			"A published test catalogue with prices and preparation instructions is genuinely useful to a patient and happens to be exactly what search engines index. Someone searching for a specific test with a price in their city is close to booking — this is the page that captures them.",
		services: ["Business Website", "Booking System", "Secure Report Portal", "WhatsApp Automation"],
		tech: ["Next.js", "React", "PostgreSQL", "WhatsApp Cloud API"],
		timeline: "3 weeks",
		relatedService: "custom-software",
		startingPrice: 69999,
		approach: [
			{
				step: "01",
				title: "Searchable test catalogue",
				text: "Every test published with price, sample type, reporting time and preparation instructions — searchable, filterable and individually indexable.",
			},
			{
				step: "02",
				title: "Home collection booking",
				text: "Patients pick a test, a slot and an address. The booking reaches the lab as a structured record, not a phone note, and the patient gets an automated confirmation.",
			},
			{
				step: "03",
				title: "Secure report access",
				text: "Reports delivered through an authenticated portal rather than email attachments, with WhatsApp notification when a report is ready.",
			},
		],
		outcome:
			"Demonstrates the full patient path — find a test, book collection at home, receive the report securely — without a phone call at any stage.",
		sensitiveNote:
			"Health data handling in a real build would need proper consent flows, access controls and retention policies scoped with the client.",
	},
	{
		slug: "prithvi-estates",
		name: "Prithvi Estates",
		category: "Real Estate",
		categoryLabel: "Builder / Real Estate",
		location: "Bengaluru, Karnataka",
		tagline: "Project listings with AI-qualified site-visit enquiries",
		concept: true,
		liveUrl: null,
		buildPhase: "P3",
		initials: "PE",
		summary:
			"Project pages, floor plans, site-visit booking and AI lead qualification before the sales team gets involved.",
		metaTitle: "Prithvi Estates — Real Estate Website Concept Build",
		metaDescription:
			"A concept build showing how a builder publishes projects and floor plans, books site visits and qualifies enquiries with AI before they reach sales.",
		challenge:
			"Builders depend on listing portals they don't control, paying per lead for enquiries that arrive with no context. The sales team calls everyone, most calls go nowhere, and genuinely interested buyers wait behind browsers.",
		marketingAngle:
			"Owning the project pages means owning the leads. An AI conversation ahead of the sales call establishes budget, timeline and configuration, so the team spends its day on buyers who are actually ready.",
		services: ["Professional Website", "AI Lead Qualification", "Booking System", "CRM Integration"],
		tech: ["Next.js", "React", "PostgreSQL", "OpenAI"],
		timeline: "3 weeks",
		relatedService: "ai",
		startingPrice: 69999,
		approach: [
			{
				step: "01",
				title: "Project and configuration pages",
				text: "Each project gets its own page with configurations, floor plans, pricing bands, amenities and location detail — indexable and shareable.",
			},
			{
				step: "02",
				title: "AI qualification before sales",
				text: "An assistant establishes budget, timeline, configuration and financing status conversationally, scores the lead and routes it to the right salesperson.",
			},
			{
				step: "03",
				title: "Site-visit scheduling",
				text: "Qualified buyers book a slot directly, with automated confirmation and reminders to reduce no-shows.",
			},
		],
		outcome:
			"Demonstrates a lead path that arrives at the sales team already qualified, instead of a list of phone numbers from a portal.",
	},
	{
		slug: "vidya-path-classes",
		name: "Vidya Path Classes",
		category: "Education",
		categoryLabel: "Coaching Institute",
		location: "Jaipur, Rajasthan",
		tagline: "Course pages, admissions funnel and a student portal",
		concept: true,
		liveUrl: null,
		buildPhase: "P3",
		initials: "VP",
		summary:
			"Course and batch pages, a structured admissions enquiry funnel, and a portal where students and parents track progress.",
		metaTitle: "Vidya Path Classes — Coaching Institute Website Concept Build",
		metaDescription:
			"A concept build showing how a coaching institute publishes courses and batches, runs an admissions funnel and gives students a progress portal.",
		challenge:
			"Coaching institutes run admissions through walk-ins, phone calls and WhatsApp forwards. Course details live in printed pamphlets, batch timings change without anyone being told, and parents have no way to check attendance or results between meetings.",
		marketingAngle:
			"Parents research before they enquire. Detailed course pages — syllabus, batch timings, faculty, fees, results — answer the questions that decide the enrolment, and they rank for the exam and subject searches parents actually type.",
		services: ["Professional Website", "Admissions Funnel", "Student Portal", "Content SEO"],
		tech: ["Next.js", "React", "PostgreSQL", "Authentication"],
		timeline: "3 weeks",
		relatedService: "web-applications",
		startingPrice: 99999,
		approach: [
			{
				step: "01",
				title: "Course and batch pages",
				text: "Every course published with syllabus, duration, batch timings, faculty and fee structure — the detail parents compare on.",
			},
			{
				step: "02",
				title: "Structured admissions funnel",
				text: "Enquiries capture the student's class, target exam and preferred batch, so counsellors open a conversation already knowing the context.",
			},
			{
				step: "03",
				title: "Student and parent portal",
				text: "Attendance, test scores, schedules and announcements in one place, with role-based access for students and parents.",
			},
		],
		outcome:
			"Demonstrates admissions running as a tracked funnel rather than a stack of walk-in registers.",
	},
	{
		slug: "kalaa-handloom",
		name: "Kalaa Handloom",
		category: "E-Commerce",
		categoryLabel: "D2C / Handloom",
		location: "Varanasi, Uttar Pradesh",
		tagline: "A D2C handloom store with Razorpay, COD and product SEO",
		concept: true,
		liveUrl: null,
		buildPhase: "P3",
		initials: "KH",
		summary:
			"Catalogue, filters, cart, Razorpay and cash on delivery, inventory and structured product data for search.",
		metaTitle: "Kalaa Handloom — D2C E-Commerce Concept Build",
		metaDescription:
			"A concept build showing a fast Indian D2C store with Razorpay, cash on delivery, inventory management and product schema for search visibility.",
		challenge:
			"Weaver collectives and handloom brands sell through Instagram DMs and marketplace listings, giving away margin and never owning the customer relationship. Product photography is good; the buying path is not.",
		marketingAngle:
			"Handloom buyers search by weave, region and fabric — long-tail terms marketplaces handle badly. Structured product pages with proper schema capture that intent, and a fast checkout with cash on delivery removes the two reasons Indian carts get abandoned.",
		services: ["E-Commerce Build", "Payment Integration", "Inventory", "Product SEO"],
		tech: ["Next.js", "React", "Razorpay", "PostgreSQL"],
		timeline: "3 weeks",
		relatedService: "ecommerce",
		startingPrice: 69999,
		approach: [
			{
				step: "01",
				title: "Catalogue built for how people search",
				text: "Products organised by weave, region, fabric and occasion, with filters that match the language buyers actually use.",
			},
			{
				step: "02",
				title: "Checkout that suits Indian buyers",
				text: "Razorpay for cards, UPI and netbanking, alongside cash on delivery — because removing COD removes a large share of Indian orders.",
			},
			{
				step: "03",
				title: "Product schema and performance",
				text: "Structured product data for rich results, and image handling tuned so the catalogue stays fast on a mobile connection.",
			},
		],
		outcome:
			"Demonstrates a direct-to-customer store that keeps marketplace commission and owns the customer relationship.",
	},
	{
		slug: "shopsetu",
		name: "ShopSetu",
		category: "SaaS / AI",
		categoryLabel: "Retail Operations Software",
		location: "Ahmedabad, Gujarat",
		tagline: "Inventory, billing and reporting for multi-outlet retail",
		concept: true,
		liveUrl: null,
		buildPhase: "P4",
		initials: "SS",
		summary:
			"A retail operations dashboard replacing spreadsheets — stock across outlets, billing, reporting and role-based access.",
		metaTitle: "ShopSetu — Retail Operations Software Concept Build",
		metaDescription:
			"A concept build showing custom retail operations software: multi-outlet inventory, billing, reporting and role-based access on Next.js and PostgreSQL.",
		challenge:
			"Multi-outlet retailers run on a patchwork of spreadsheets, a billing machine at each counter and a WhatsApp group for stock queries. Nobody has a current view of what's where, so stock sits in the wrong shop and reorders happen too late.",
		marketingAngle:
			"This is the upgrade path. A retailer who came to us for a website and then outgrew spreadsheets doesn't need a new vendor — the software argument is easier to make once the website relationship already exists.",
		services: ["Custom Software", "Admin Dashboard", "Reporting", "Role-Based Access"],
		tech: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
		timeline: "6 weeks",
		relatedService: "custom-software",
		startingPrice: 149999,
		approach: [
			{
				step: "01",
				title: "One stock view across outlets",
				text: "Live inventory per outlet with transfer requests, low-stock alerts and reorder points, replacing the shared spreadsheet.",
			},
			{
				step: "02",
				title: "Billing and daily reconciliation",
				text: "Counter billing that feeds the same database as inventory, so the day's sales and the day's stock movement always agree.",
			},
			{
				step: "03",
				title: "Reporting and access control",
				text: "Owner, manager and counter-staff roles see different things. Reporting answers the questions an owner actually asks on a Monday.",
			},
		],
		outcome:
			"Demonstrates the jump from spreadsheets to a single operational system, and shows the software capability behind the website business.",
	},
	{
		slug: "sahayak-ai",
		name: "Sahayak AI",
		category: "SaaS / AI",
		categoryLabel: "AI Support Assistant",
		location: "Hyderabad, Telangana",
		tagline: "An AI support assistant that answers from your own documents",
		concept: true,
		liveUrl: null,
		buildPhase: "P4",
		initials: "SA",
		summary:
			"A retrieval-based assistant trained on a business's own content, live on the website and on WhatsApp.",
		metaTitle: "Sahayak AI — AI Support Assistant Concept Build",
		metaDescription:
			"A concept build showing a retrieval-based AI assistant answering customer questions from a business's own documents, on the website and WhatsApp.",
		challenge:
			"Small teams answer the same twenty questions every day — hours, pricing, policies, availability, order status. Generic chatbots make things worse by confidently inventing answers, which costs more trust than it saves time.",
		marketingAngle:
			"The distinction that matters commercially is retrieval versus invention. This build answers only from the business's own documents and says so when it doesn't know — which is the version a business owner can actually put in front of customers.",
		services: ["AI Chatbot", "Knowledge Base", "WhatsApp Integration", "Lead Qualification"],
		tech: ["Next.js", "OpenAI", "Vector search", "WhatsApp Cloud API"],
		timeline: "3 weeks",
		relatedService: "ai",
		startingPrice: 49999,
		approach: [
			{
				step: "01",
				title: "Grounded in your own content",
				text: "The assistant retrieves from the business's documents, policies and product data. Answers cite what they came from, and it declines rather than guessing.",
			},
			{
				step: "02",
				title: "Same brain, two channels",
				text: "Website widget and WhatsApp share one knowledge base, so a customer gets the same answer wherever they ask.",
			},
			{
				step: "03",
				title: "Handoff to a human",
				text: "Anything outside the knowledge base — or any customer who asks — is escalated with the conversation history attached.",
			},
		],
		outcome:
			"Demonstrates an assistant that reduces repetitive support load without the reputational risk of a bot that invents answers.",
	},
	{
		slug: "bharat-movers",
		name: "Bharat Movers",
		category: "SaaS / AI",
		categoryLabel: "Logistics / Transport",
		location: "Nagpur, Maharashtra",
		tagline: "Shipment tracking and instant quotes for a transport operator",
		concept: true,
		liveUrl: null,
		buildPhase: "P4",
		initials: "BM",
		summary:
			"Customer-facing shipment tracking, an instant quote calculator and an internal operations dashboard.",
		metaTitle: "Bharat Movers — Logistics Software Concept Build",
		metaDescription:
			"A concept build showing shipment tracking, an instant quote calculator and an operations dashboard for an Indian transport and logistics operator.",
		challenge:
			"Transport operators field constant 'where is my consignment' calls, and quote every job by hand from a rate chart in someone's head. Both are answerable by software, and both currently consume the same person's entire day.",
		marketingAngle:
			"Self-service tracking removes the call volume, and an instant quote captures the enquiry while the customer is still deciding — instead of losing it to whoever replied first.",
		services: ["Custom Software", "Tracking Portal", "Quote Calculator", "Operations Dashboard"],
		tech: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
		timeline: "5 weeks",
		relatedService: "web-applications",
		startingPrice: 149999,
		approach: [
			{
				step: "01",
				title: "Self-service tracking",
				text: "Customers check consignment status with a reference number instead of calling, with status updates pushed over WhatsApp.",
			},
			{
				step: "02",
				title: "Instant quotes",
				text: "A calculator built on the operator's actual rate logic — distance, weight, service type — so quotes go out in seconds.",
			},
			{
				step: "03",
				title: "Operations dashboard",
				text: "Consignments, vehicles and drivers in one view, with the exception cases surfaced rather than buried.",
			},
		],
		outcome:
			"Demonstrates removing the two biggest manual time sinks in a transport business — status calls and manual quoting.",
	},
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const filterProjects = (category) => {
	if (!category || category === "All") return projects
	if (category === "Client work") return projects.filter((p) => !p.concept)
	if (category === "Concept builds") return projects.filter((p) => p.concept)
	return projects.filter((p) => p.category === category)
}
