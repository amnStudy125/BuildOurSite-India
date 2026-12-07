// Long-form content for /services/[slug].
//
// Each entry is written to answer the question a buyer actually types into Google
// or asks an AI assistant: what is it, who needs it, what does it cost in India,
// how long does it take, and what do I get. `answer` is the direct 2–3 sentence
// answer shown at the top of the page (and what AI answer engines tend to quote).
//
// Shapes:  whoFor / features / costs / faqs are arrays of [title, text] pairs.
// Prices here must match data/services.js.

export const serviceContent = {
	"website-development": {
		faqImage: "web",
		question: "What does a business website cost in India, and what do you get?",
		answer:
			"A professional business website in India costs from ₹19,999 for up to 5 pages and takes 1 to 3 weeks. Build Our Site designs and builds it on Next.js, so it loads fast on phones, is set up for Google from day one, and includes contact forms, WhatsApp chat and analytics. The code, domain and hosting stay in your name.",
		timeline: "1–3 weeks",
		bestFor: "Clinics, restaurants, consultants, local services",
		why: {
			heading: "Why your business needs its own website",
			paragraphs: [
				"Most customers in India now check a business online before they call or visit. If all they find is a Google Maps pin and an Instagram page, you look smaller than you are, and you have no control over what they see first.",
				"A website is the one place online that you own. It explains what you do, shows your work, answers the questions people ask before buying, and gives them a clear way to call, WhatsApp or book. It also gives Google and AI assistants something reliable to read when someone searches for a business like yours.",
			],
		},
		whoFor: [
			["Businesses going online for the first time", "Shops, clinics and service providers that run on phone calls and walk-ins and want enquiries to come in while they work."],
			["Businesses with an outdated site", "A slow WordPress or Wix site that looks dated on phones and has not brought an enquiry in months."],
			["Professionals who sell on trust", "Doctors, dentists, CAs, lawyers and consultants whose clients check credentials before making contact."],
			["Growing companies", "Teams that need more pages, a blog and integrations with their CRM or booking tools."],
		],
		features: [
			["Custom design, not a template", "We design around your business, your services and your customers, starting with a free homepage design after a short call."],
			["Fast on Indian mobile networks", "Built on Next.js with optimised images, so pages open quickly on a mid-range phone and a patchy 4G connection."],
			["Enquiry paths that work", "Click-to-call, WhatsApp chat, contact and booking forms, placed where people actually decide."],
			["SEO foundations included", "Clean URLs, page titles, structured data, sitemap, Google Search Console and Google Business Profile set up at launch."],
			["Easy to update", "Edit text, images and blog posts yourself on plans that include a content manager, without calling a developer."],
			["Yours to keep", "Code, domain and hosting are registered in your name. No lock-in and no platform subscription."],
		],
		costs: [
			["Number of pages", "5 pages from ₹19,999, up to 10 from ₹39,999, up to 20 from ₹69,999."],
			["Design depth", "Custom layouts, animation and premium UI/UX add design time."],
			["Content", "Writing page copy or sourcing photography is quoted if you need it."],
			["Features", "Booking, payments, a blog or CRM integration each add scope."],
			["Running costs", "Domain is roughly ₹800–1,500 a year. Hosting for most business sites is free or low-cost on modern platforms."],
		],
		faqs: [
			["How much does a business website cost in India?", "Our business websites start from ₹19,999 for up to 5 pages, ₹39,999 for up to 10 pages with a blog, and ₹69,999 for a premium site of up to 20 pages. The final price depends on pages, features and content, and is confirmed in a written estimate before you commit."],
			["How long does it take to build a website?", "Most business websites take 1 to 3 weeks from the day we have your content. A 5-page site is often ready in about a week. Larger sites with custom features take longer, and the timeline is written into your estimate."],
			["Do you use templates or WordPress?", "We build on Next.js rather than WordPress themes, because it is faster, more secure and needs no plugin updates. We reuse proven layout patterns where they help, but the design is made for your business."],
			["Will my website show up on Google?", "Every site launches with SEO foundations: fast loading, mobile-friendly pages, titles and descriptions, structured data, a sitemap and Google Search Console. Ranking for competitive searches takes ongoing SEO work, which we offer separately."],
			["Can I update the website myself?", "Yes. Plans that include a content manager let you change text, images and blog posts yourself. On smaller sites we handle changes for you under a low-cost care plan."],
			["Who owns the website after it is built?", "You do. Once the project is paid, the code and design are yours, and the domain and hosting accounts are registered in your name."],
		],
		related: ["seo", "landing-pages", "maintenance"],
		work: ["school-scout", "swarom"],
	},

	"landing-pages": {
		faqImage: "web",
		question: "What is a landing page, and when do you need one?",
		answer:
			"A landing page is a single web page built to get one action, such as a call, a form submission or a sale. Build Our Site designs and builds landing pages from ₹9,999, usually in 3 to 5 days, with fast loading, clear messaging, a lead form, WhatsApp chat and conversion tracking for your Google or Meta ads.",
		timeline: "3–5 days",
		bestFor: "Ad campaigns, launches, lead generation",
		why: {
			heading: "Why send ad traffic to a landing page",
			paragraphs: [
				"A homepage has to speak to everyone. A landing page speaks to one visitor with one need and gives them one thing to do. That focus is why paid traffic usually converts better on a dedicated page than on a general website.",
				"If you are spending on Google Ads, Meta ads or WhatsApp campaigns, the page those clicks land on decides whether the money comes back. A slow or confusing page wastes the click you just paid for.",
			],
		},
		whoFor: [
			["Businesses running ads", "Anyone paying for clicks on Google, Instagram or Facebook who needs those clicks to become enquiries."],
			["New launches", "A product, course, clinic branch or property project that needs its own page before a full website exists."],
			["Coaching and education", "Admission drives, demo-class sign-ups and webinar registrations."],
			["Service offers", "A single treatment, package or seasonal offer you want to promote on its own."],
		],
		features: [
			["One clear message", "A headline, offer and call to action written for the audience your ad targets."],
			["Built for speed", "Loads in a couple of seconds on mobile, which protects your ad quality score and your budget."],
			["Lead capture", "A short form, click-to-call and WhatsApp button, with leads sent to your email, sheet or CRM."],
			["Trust sections", "Proof points, reviews, FAQs and guarantees placed where doubts come up."],
			["Conversion tracking", "Google Analytics, Google Ads and Meta Pixel events set up so you can see cost per lead."],
			["Ready to test", "Structured so headlines and offers can be swapped later to improve results."],
		],
		costs: [
			["Single landing page", "From ₹9,999, designed and built."],
			["Copywriting", "Included at a basic level. Long-form sales copy is quoted separately."],
			["Integrations", "CRM, payment or calendar booking connections add scope."],
			["Multiple variants", "Extra versions for A/B testing are priced per page."],
			["Ad spend", "Paid to Google or Meta directly and not part of our fee."],
		],
		faqs: [
			["What is the difference between a landing page and a website?", "A website has many pages and serves many purposes. A landing page is one page with one goal, usually tied to a specific ad campaign or offer, with no menu to distract the visitor."],
			["How much does a landing page cost in India?", "Our landing pages start from ₹9,999 for design and development of one page, including a lead form, WhatsApp button and basic tracking. Extra integrations or page variants are quoted separately."],
			["How fast can you build a landing page?", "Usually 3 to 5 days once we have your offer, content and brand assets. Urgent campaign pages can sometimes be turned around faster."],
			["Do I need a landing page if I already have a website?", "If you run paid ads, yes in most cases. A page built around a single offer usually converts more visitors than a general homepage."],
			["Can you connect the form to my CRM or Google Sheet?", "Yes. Leads can go to email, Google Sheets, WhatsApp or CRMs such as Zoho and HubSpot. Simple connections are included and complex ones are quoted."],
			["Will you run my ads too?", "We build the page and the tracking. Ad management is not part of this service, but we can set up the page so your ads team or agency has everything they need."],
		],
		related: ["website-development", "seo", "ai-automation"],
		work: [],
	},

	ecommerce: {
		faqImage: "commerce",
		question: "How much does an e-commerce website cost in India?",
		answer:
			"An e-commerce website in India costs from ₹39,999 for a starter store and takes 3 to 6 weeks. Build Our Site builds stores you own outright, with a product catalogue, cart, UPI and card checkout through Razorpay, order management and an admin dashboard. You pay only standard payment gateway fees, with no marketplace commission.",
		timeline: "3–6 weeks",
		bestFor: "D2C brands, retailers, boutiques, wholesalers",
		why: {
			heading: "Why sell from your own store",
			paragraphs: [
				"Marketplaces bring traffic, but they take a commission on every order, control how your products appear and keep the customer relationship. Selling only through Instagram DMs and WhatsApp means every order is handled by hand.",
				"Your own store changes that. Customers browse, pay by UPI or card and get an order confirmation automatically. You keep the margin, the customer data and the ability to bring buyers back with offers, without paying a platform for each sale.",
			],
		},
		whoFor: [
			["D2C brands", "Fashion, jewellery, beauty, food and home brands ready to sell directly to customers."],
			["Shops moving online", "Retailers with a physical store who want orders from outside their city."],
			["Instagram and WhatsApp sellers", "Sellers who have outgrown taking orders through messages and manual payment links."],
			["Marketplace sellers", "Businesses on Amazon or Flipkart that want a channel with better margins."],
		],
		features: [
			["Product catalogue", "Categories, variants such as size and colour, stock levels and product search."],
			["UPI and card checkout", "Razorpay or another Indian gateway, with UPI, cards, net banking and cash on delivery if you need it."],
			["Order management", "An admin dashboard to see orders, update status, manage stock and download reports."],
			["Shipping and tax", "Shipping rules, GST-ready invoices and integration with courier aggregators where needed."],
			["Mobile-first storefront", "Most Indian shoppers buy on a phone, so the store is designed for that screen first."],
			["Built to be found", "Product pages structured for Google Shopping and search, with clean URLs and product schema."],
		],
		costs: [
			["Store size", "Starter store from ₹39,999, growth store from ₹69,999, custom commerce from ₹1,29,999."],
			["Number of products", "Large catalogues need bulk import and more category design."],
			["Custom features", "Personalisation, subscriptions, wholesale pricing or multi-vendor add scope."],
			["Payment gateway fees", "Charged by the gateway per transaction, typically around 2%. Paid to them, not to us."],
			["Shipping and messaging", "Courier, SMS and WhatsApp notification charges are billed by those providers."],
		],
		faqs: [
			["How much does an e-commerce website cost in India?", "Our stores start from ₹39,999 for a starter store, ₹69,999 for a growth store and ₹1,29,999 for custom commerce. The price depends on the number of products, design and features, and is fixed in a written estimate."],
			["Is it better to use Shopify or a custom store?", "Shopify is quick to start but charges a monthly fee and limits customisation. A custom store costs more upfront, has no platform subscription and can be shaped around how you sell. For small catalogues we will tell you honestly if a hosted platform suits you better."],
			["Which payment methods can my store accept?", "UPI, credit and debit cards, net banking and wallets through gateways such as Razorpay, and cash on delivery if you choose. The gateway charges a fee per transaction."],
			["How long does it take to build an online store?", "A starter store usually takes 3 to 4 weeks. Larger catalogues and custom features take 5 to 6 weeks or more. Having product photos, prices and descriptions ready speeds things up."],
			["Can I add and edit products myself?", "Yes. You get an admin dashboard to add products, change prices, manage stock and process orders without a developer."],
			["Do you handle GST invoices and shipping?", "The store can generate GST-ready invoices and connect to courier aggregators for labels and tracking. The exact setup depends on your business and is agreed in the estimate."],
		],
		related: ["whatsapp", "seo", "integrations"],
		work: ["swarom", "hs-race-gear", "mobile-armour"],
	},

	"custom-software": {
		faqImage: "software",
		question: "What is custom software, and when is it worth building?",
		answer:
			"Custom software is an application built around how your business works, instead of forcing your work into a ready-made product. Build Our Site builds CRMs, billing and inventory systems, booking systems, portals and dashboards from ₹99,999, typically in 6 to 12 weeks. You own the code and pay no per-user licence fees.",
		timeline: "6–12 weeks",
		bestFor: "Businesses outgrowing Excel and off-the-shelf tools",
		why: {
			heading: "When ready-made software stops fitting",
			paragraphs: [
				"Ready-made billing, CRM or management software works well when your process is standard. It gets expensive when it is not: you pay per user every month, work around missing features, and copy data between tools that do not talk to each other.",
				"Custom software is worth it when the workarounds cost more than the build. It follows your process, holds your data in one place, and grows with you. We scope it properly first, so you know what you are getting and what it will cost before any code is written.",
			],
		},
		whoFor: [
			["Teams running on spreadsheets", "Businesses where Excel sheets and WhatsApp groups have become the operating system."],
			["Clinics, labs and institutes", "Appointment, patient, student or report workflows that off-the-shelf products do not handle your way."],
			["Distributors and manufacturers", "Orders, stock, dealers and dispatch spread across registers and phone calls."],
			["Service companies", "Job tracking, field staff, quotations and invoicing that need to live in one system."],
		],
		features: [
			["Scoping before code", "We map your process, agree the features and give a phase-by-phase estimate before development starts."],
			["Roles and permissions", "Owners, managers and staff each see and do only what they should."],
			["Dashboards and reports", "The numbers you check every day, in one screen, exportable to Excel or PDF."],
			["Works on phone and desktop", "Staff can use it from the counter, the warehouse or the field."],
			["Connected to your tools", "Tally, payment gateways, WhatsApp, SMS and other systems you already use."],
			["Secure and backed up", "Login security, encrypted connections and regular backups as standard."],
		],
		costs: [
			["Scope", "Small internal tools start from ₹99,999. Larger systems are quoted after scoping."],
			["Number of modules", "Each module, such as billing, inventory or CRM, adds development time."],
			["Integrations", "Connections to Tally, gateways or third-party APIs are priced per integration."],
			["Data migration", "Moving existing records from Excel or old software is scoped separately."],
			["Hosting and support", "Cloud hosting is paid to the provider. Ongoing support is an optional monthly plan."],
		],
		faqs: [
			["How much does custom software cost in India?", "Small internal tools start from ₹99,999. Multi-module systems such as a CRM with billing and inventory typically run into several lakhs. We scope the project first and give a written, phase-by-phase estimate."],
			["Is custom software better than ready-made software?", "Not always. Ready-made software is cheaper and faster if your process is standard. Custom software makes sense when you need features that products lack, when per-user fees add up, or when you need several tools combined into one."],
			["How long does it take to build?", "Most projects take 6 to 12 weeks for a first working version. We build in phases, so you start using the most important parts early instead of waiting for everything."],
			["Will I own the source code?", "Yes. After payment the code is yours, hosted in accounts in your name. There are no per-user licence fees."],
			["Can it work with Tally or my existing tools?", "In most cases yes. We connect to Tally, payment gateways, WhatsApp, SMS providers and other systems through their APIs or data exports."],
			["What happens after the software is delivered?", "Each project includes a support period stated in the estimate. After that, an optional support plan covers fixes, updates, backups and new features."],
		],
		related: ["web-applications", "integrations", "cloud"],
		work: ["school-scout", "autozenlyai"],
	},

	"web-applications": {
		faqImage: "software",
		question: "What is a web application, and how is it different from a website?",
		answer:
			"A web application is software that runs in a browser and lets users log in and do things, such as book, pay, manage records or use a dashboard. A website mainly presents information. Build Our Site builds web applications, SaaS products and customer portals from ₹1,49,999, typically in 8 to 16 weeks, on Next.js, React and Node.js.",
		timeline: "8–16 weeks",
		bestFor: "Startups, SaaS products, customer portals",
		why: {
			heading: "From idea to a product people can log into",
			paragraphs: [
				"If your idea needs user accounts, payments, data and a dashboard, it is a web application. Getting a first version live quickly matters more than getting everything in, because real users will tell you what to build next.",
				"We help you cut the idea down to a first version worth launching, build it on a stack that can scale, and hand over code that another developer could pick up. If you already have a prototype from an AI builder, we can turn it into a production product.",
			],
		},
		whoFor: [
			["Founders building an MVP", "A first version to test with users or show investors."],
			["Businesses launching a portal", "Customer, dealer, patient or student portals with logins and self-service."],
			["SaaS products", "Subscription software with plans, billing and multi-user accounts."],
			["Teams with an AI-built prototype", "Projects started in a no-code or AI tool that now need to be production-ready."],
		],
		features: [
			["MVP scoping", "We separate what must be in version one from what can wait."],
			["Accounts and roles", "Sign-up, login, password reset, user roles and team accounts."],
			["Payments and subscriptions", "Razorpay or Stripe for one-off payments and recurring plans."],
			["Admin panel", "Manage users, content, plans and reports from one place."],
			["API-first build", "A clean backend that a mobile app or third-party tool can connect to later."],
			["Production foundations", "Hosting, monitoring, backups and security set up properly from the start."],
		],
		costs: [
			["Scope of version one", "Web applications start from ₹1,49,999. A lean MVP costs far less than a full product."],
			["User roles and workflows", "More user types and approval flows mean more screens and logic."],
			["Payments and billing", "Subscriptions, invoices and refunds add complexity."],
			["AI features", "AI model and API usage is charged by the provider."],
			["Cloud costs", "Hosting and database charges scale with usage and are paid to the provider."],
		],
		faqs: [
			["What is the difference between a website and a web application?", "A website presents information. A web application lets users log in and perform tasks such as booking, paying, managing data or using a dashboard. Many products combine both."],
			["How much does a web application cost in India?", "Our web applications start from ₹1,49,999. The price depends on features, user roles, integrations and design. We give a phase-by-phase estimate after a scoping call."],
			["How long does it take to build an MVP?", "A focused MVP typically takes 8 to 12 weeks. Larger products take 12 to 16 weeks or more. Building in phases gets a usable version live sooner."],
			["Which technology do you use?", "Next.js and React on the front end, Node.js on the back end, and PostgreSQL or MongoDB for data, hosted on Vercel or AWS. We choose what fits the product."],
			["Can you turn my AI-built or no-code prototype into a real product?", "Yes. We review what exists, keep what is sound and rebuild what is not, adding authentication, a proper database, security and hosting."],
			["Can a mobile app be added later?", "Yes. We build the backend so that an Android or iOS app can connect to the same data and accounts later."],
		],
		related: ["custom-software", "mobile-apps", "cloud"],
		work: ["autozenlyai", "school-scout"],
	},

	ai: {
		faqImage: "ai",
		question: "How can a small business in India use AI?",
		answer:
			"Small businesses use AI to answer customer questions, qualify leads, draft replies and documents, and search their own files. Build Our Site builds AI chatbots, AI assistants trained on your business information, and AI features inside your website or software from ₹14,999. AI model usage is billed separately by the provider.",
		timeline: "1–4 weeks",
		bestFor: "Businesses with repeated questions and manual follow-up",
		why: {
			heading: "Where AI actually earns its keep",
			paragraphs: [
				"AI is useful when it takes over work that is repetitive but still needs language: answering the same questions, sorting enquiries, summarising documents, drafting replies. It is not useful as a chatbot that repeats your homepage back to visitors.",
				"We start from a task that costs your team time every day and build AI into that workflow, with your own business information as the source, and a clear handover to a person when the AI should not answer.",
			],
		},
		whoFor: [
			["Businesses with many enquiries", "Clinics, institutes and service firms where staff answer the same questions all day."],
			["Sales teams", "Teams that need leads qualified and routed before a person spends time on them."],
			["Document-heavy work", "CA firms, legal practices and operations teams that search and summarise files."],
			["Online stores", "Stores that want product recommendations and a shopping assistant."],
		],
		features: [
			["AI chatbot on your site", "Answers questions from your own content, captures the lead and hands over to your team."],
			["Trained on your information", "Your services, prices, policies and documents are the source, so answers stay on topic."],
			["Lead qualification", "Asks the right questions, scores the enquiry and sends it to the right person."],
			["Internal assistants", "Staff can search policies, product data or past work in plain language."],
			["Human handover", "Clear rules for when the AI stops and a person takes over."],
			["Usage controls", "Limits and monitoring so AI costs stay predictable."],
		],
		costs: [
			["Simple AI chatbot", "From ₹14,999 for a website assistant trained on your content."],
			["AI packages", "AI Starter from ₹24,999, AI Business from ₹49,999, custom AI systems from ₹99,999."],
			["Data preparation", "Organising documents and content for the AI adds time if it is scattered."],
			["Integrations", "Connecting to WhatsApp, a CRM or your software is priced per integration."],
			["AI usage", "Model and API usage is charged by the provider, based on how much it is used."],
		],
		faqs: [
			["How can AI help my business?", "AI can answer common customer questions, qualify and route leads, draft replies and documents, summarise files and recommend products. The best starting point is a task your team repeats every day."],
			["How much does an AI chatbot cost in India?", "A website chatbot trained on your content starts from ₹14,999. Larger AI projects range from ₹24,999 to ₹99,999 and above. AI usage fees are billed separately by the model provider."],
			["Will the AI give wrong answers?", "AI can make mistakes. We reduce the risk by limiting it to your own information, telling it what not to answer, and handing over to a person when it is unsure. Sensitive answers such as medical or legal advice stay with your staff."],
			["Which AI models do you use?", "We work with OpenAI, Google Gemini and Anthropic Claude, and choose based on the task, language needs and cost."],
			["Can the AI reply in Hindi or other Indian languages?", "Yes. Current models handle Hindi and major Indian languages well, including mixed Hindi-English messages. We test with real examples from your customers."],
			["Is my business data safe?", "We use provider settings that keep your data out of model training where available, limit what the AI can access, and store data in accounts you control."],
		],
		related: ["ai-automation", "whatsapp", "custom-software"],
		work: ["mobile-armour", "autozenlyai"],
	},

	"ai-automation": {
		faqImage: "ai",
		question: "What is business automation, and what can be automated?",
		answer:
			"Business automation connects the tools you already use so routine steps happen without anyone doing them by hand. Typical examples are instant replies to new enquiries, follow-up reminders, invoices, daily reports and data entry between systems. Build Our Site sets up automations from ₹19,999, usually in 1 to 3 weeks.",
		timeline: "1–3 weeks",
		bestFor: "Teams spending hours on follow-ups and data entry",
		why: {
			heading: "Stop doing the same task by hand every day",
			paragraphs: [
				"A lead comes in. Someone copies it to a sheet, sends a WhatsApp message, sets a reminder, and hopes they remember to follow up. Every one of those steps can be missed on a busy day, and a missed follow-up is a lost customer.",
				"Automation makes those steps happen every time, in seconds. We map the workflow, connect your forms, sheets, CRM, WhatsApp and email, and add AI where a step needs judgement, such as sorting an enquiry or drafting a reply.",
			],
		},
		whoFor: [
			["Businesses losing leads to slow replies", "Enquiries from the website, ads or Google that sit unanswered for hours."],
			["Appointment-based businesses", "Clinics, salons and consultants who need reminders and fewer no-shows."],
			["Teams doing manual data entry", "Staff copying the same information between sheets, billing and CRM."],
			["Owners who want daily numbers", "Sales, enquiries and collections summarised automatically each morning."],
		],
		features: [
			["Instant lead response", "Every new enquiry gets a reply by WhatsApp or email within seconds and is logged."],
			["Follow-up sequences", "Reminders and messages go out on schedule until the lead replies or is closed."],
			["Appointment reminders", "Confirmation and reminder messages reduce no-shows."],
			["Data sync", "Forms, sheets, CRM and billing stay in step without copy and paste."],
			["Automatic reports", "A daily or weekly summary arrives on WhatsApp or email."],
			["Alerts when something breaks", "Failed steps are flagged so nothing fails silently."],
		],
		costs: [
			["Single workflow", "From ₹19,999 for one automation, such as lead capture to WhatsApp reply to CRM."],
			["Custom automation systems", "From ₹49,999 for several connected workflows."],
			["Number of tools", "Each system connected adds setup and testing."],
			["Tool subscriptions", "Automation platforms, CRM and messaging tools are paid to those providers."],
			["Message and AI charges", "WhatsApp, SMS and AI usage are billed by usage."],
		],
		faqs: [
			["What business tasks can be automated?", "Lead replies, follow-ups, appointment reminders, invoice and payment reminders, data entry between systems, report generation and internal notifications are the most common. If a task follows the same steps each time, it can usually be automated."],
			["How much does business automation cost in India?", "A single automated workflow starts from ₹19,999. Larger systems with several workflows start from ₹49,999. Tool subscriptions and message charges are paid to the providers."],
			["Which tools do you connect?", "Google Sheets, forms, email, WhatsApp, CRMs such as Zoho and HubSpot, payment gateways, calendars and accounting tools, plus custom software through APIs."],
			["Do I need to change the software I use now?", "Usually not. We build around the tools you already have and suggest a change only when a tool cannot be connected."],
			["What happens if an automation fails?", "Each workflow has error alerts and a log. If a step fails you are notified, and nothing is lost silently. Support plans cover monitoring and fixes."],
			["How is this different from an AI chatbot?", "A chatbot talks to people. Automation moves information between systems and triggers actions. Many projects use both: the chatbot collects the enquiry and automation handles what happens next."],
		],
		related: ["whatsapp", "ai", "integrations"],
		work: [],
	},

	whatsapp: {
		faqImage: "ai",
		question: "What is the WhatsApp Business API, and what does it cost?",
		answer:
			"The WhatsApp Business API lets a business send and receive WhatsApp messages at scale, with automated replies, chatbots, notifications and several staff on one number. Build Our Site sets it up from ₹14,999, usually in 1 to 2 weeks. Meta charges per message, and that cost is billed separately by the provider.",
		timeline: "1–2 weeks",
		bestFor: "Clinics, restaurants, stores, service businesses",
		why: {
			heading: "Your customers are already on WhatsApp",
			paragraphs: [
				"In India, customers prefer to message a business on WhatsApp over filling a form or sending an email. The WhatsApp Business app handles this for one person on one phone. It breaks down when enquiries grow and more than one staff member needs to reply.",
				"The WhatsApp Business API removes those limits. Messages can be answered automatically, routed to the right person, and triggered by events such as a booking, an order or a payment. We set it up, get your templates approved and connect it to your website and systems.",
			],
		},
		whoFor: [
			["Clinics and diagnostics", "Appointment confirmations, reminders and report-ready alerts."],
			["Restaurants and cloud kitchens", "Menu sharing, order taking and order status on WhatsApp."],
			["Online stores", "Order confirmations, shipping updates and abandoned-cart reminders."],
			["Sales and service teams", "Several staff replying from one business number with a shared inbox."],
		],
		features: [
			["API setup and verification", "Business verification, number setup and message template approval handled for you."],
			["Automated replies and chatbot", "Answers to common questions, with menus and quick replies."],
			["Notifications", "Booking, order, payment and delivery messages triggered automatically."],
			["Shared team inbox", "Multiple staff handle chats from one number, with assignment and history."],
			["Website and CRM connection", "Enquiries from forms and ads flow into WhatsApp and your records."],
			["Opt-in and compliance", "Customer consent and template rules followed so your number stays in good standing."],
		],
		costs: [
			["Setup", "From ₹14,999 for API setup, templates and basic automation."],
			["Chatbot and flows", "More conversation flows and integrations add scope."],
			["Per-message charges", "Meta charges per message, with rates that vary by message type. Billed by the provider."],
			["Platform subscription", "A WhatsApp solution provider or inbox tool may charge a monthly fee."],
			["Integrations", "Connections to your store, booking system or CRM are priced per integration."],
		],
		faqs: [
			["What is the difference between the WhatsApp Business app and the WhatsApp Business API?", "The app is free and made for one person on one phone. The API is made for businesses with volume: it supports automation, chatbots, several staff on one number and integration with your systems, and Meta charges per message."],
			["How much does the WhatsApp Business API cost in India?", "Our setup starts from ₹14,999. On top of that, Meta charges per message depending on the message type, and the solution provider may charge a monthly platform fee. We explain the expected monthly cost before you start."],
			["Can WhatsApp take bookings or orders automatically?", "Yes. A WhatsApp flow can collect details, confirm a booking or order, and pass it to your system or staff. Payment links can be included."],
			["Can I keep my existing business number?", "Usually yes. An existing number can be moved to the API, although it can no longer be used in the regular WhatsApp app at the same time."],
			["Can I send promotional messages to customers?", "Yes, to customers who have opted in, using message templates approved by Meta. Sending to people who have not agreed risks your number being restricted."],
			["How long does setup take?", "Typically 1 to 2 weeks, including Meta business verification and template approval, which depend on Meta's review times."],
		],
		related: ["ai-automation", "ai", "ecommerce"],
		work: [],
	},

	seo: {
		faqImage: "growth",
		question: "What is SEO, and how long does it take to work?",
		answer:
			"SEO is the work of making your website appear when people search Google for what you sell. It covers technical fixes, content, local listings and links. Build Our Site offers SEO from ₹14,999 for setup and ₹19,999 a month for ongoing work. Most businesses see meaningful movement in 3 to 6 months.",
		timeline: "Results in 3–6 months",
		bestFor: "Local businesses and companies that rely on enquiries",
		why: {
			heading: "Being found when customers are searching",
			paragraphs: [
				"People search before they buy. Someone typing dentist near me or website developer in Bangalore is ready to act. If your business does not appear, that enquiry goes to a competitor who does.",
				"Ads stop the day you stop paying. SEO builds an asset: pages that keep bringing visitors month after month. It takes longer to start, which is why the foundations matter and why we are clear about timelines from the first call.",
			],
		},
		whoFor: [
			["Local businesses", "Clinics, restaurants, salons and services that depend on customers nearby."],
			["Businesses with a website and no traffic", "A site that looks fine and brings no enquiries from Google."],
			["Companies paying heavily for ads", "Teams that want a steady source of leads that does not depend on ad spend."],
			["New websites", "Sites that need the technical and local foundations done properly at launch."],
		],
		features: [
			["Technical SEO", "Speed, mobile usability, indexing, sitemap, structured data and fixing crawl errors."],
			["Local SEO", "Google Business Profile setup and optimisation, local listings and review guidance."],
			["Keyword research", "What your customers actually search, with volumes for India and your city."],
			["Content", "Service pages, city pages and blog posts written to answer real search queries."],
			["On-page optimisation", "Titles, headings, internal links and image optimisation on every key page."],
			["Monthly reporting", "Rankings, traffic and enquiries, reported in plain language."],
		],
		costs: [
			["SEO Setup", "From ₹14,999, one-time: technical fixes, Search Console, Business Profile and on-page basics."],
			["SEO Growth", "From ₹19,999 a month: ongoing content, optimisation and reporting."],
			["SEO Pro", "From ₹39,999 a month: more content, more pages and competitive keywords."],
			["Competition", "Crowded markets and metro cities need more content and time."],
			["Content volume", "More pages and posts each month increases the cost and the pace of results."],
		],
		faqs: [
			["How long does SEO take to show results?", "Most businesses see meaningful movement in 3 to 6 months. Local searches with low competition can move sooner. Competitive keywords in large cities can take 6 to 12 months."],
			["How much do SEO services cost in India?", "Our one-time SEO setup starts from ₹14,999. Ongoing SEO starts from ₹19,999 a month, with a larger plan from ₹39,999 a month for competitive markets."],
			["Can you guarantee first-page rankings?", "No, and nobody honestly can. Google decides rankings, and they depend on competition and many other factors. We commit to the work, report the results, and tell you what is and is not moving."],
			["What is local SEO?", "Local SEO helps your business appear in map results and near-me searches. It centres on your Google Business Profile, reviews, consistent business details across listings and location-specific pages."],
			["Do I need SEO if I run Google Ads?", "They work well together. Ads bring traffic immediately while SEO builds traffic you do not pay for per click. Many businesses reduce ad spend as SEO grows."],
			["What is the difference between SEO and AI search optimisation?", "SEO targets Google's search results. AI search optimisation makes your business easy for assistants such as ChatGPT, Gemini and Perplexity to understand and cite. Good SEO is the base for both."],
		],
		related: ["ai-search", "website-development", "landing-pages"],
		work: [],
	},

	"ai-search": {
		faqImage: "growth",
		question: "What is AI search optimisation (AEO or GEO)?",
		answer:
			"AI search optimisation, also called answer engine optimisation (AEO) or generative engine optimisation (GEO), makes your business easy for AI assistants such as ChatGPT, Gemini and Perplexity to understand, trust and mention. Build Our Site offers it from ₹19,999, covering structured data, direct-answer content, FAQs and consistent business information across the web.",
		timeline: "2–4 weeks to set up",
		bestFor: "Businesses that want to be recommended by AI assistants",
		why: {
			heading: "People now ask AI before they search",
			paragraphs: [
				"A growing share of buyers ask an AI assistant for a recommendation instead of scrolling through search results. The assistant reads what the web says about you and decides whether to mention your business.",
				"AI assistants favour pages that answer a question directly, state facts clearly, and match what other sources say about the business. We structure your site and your presence elsewhere so those systems can read you accurately.",
			],
		},
		whoFor: [
			["Service businesses", "Clinics, agencies and consultants whose customers ask for recommendations."],
			["Local businesses", "Businesses that want to appear when someone asks an assistant for the best option nearby."],
			["Companies investing in content", "Teams that want existing content to be quoted in AI answers."],
			["New brands", "Businesses that AI assistants currently know nothing about."],
		],
		features: [
			["AI visibility check", "We test how assistants describe your business today and where they get it wrong."],
			["Direct-answer content", "Pages rewritten so each key question has a clear answer in the first lines."],
			["Structured data", "Organisation, service, FAQ and review schema so machines read your facts correctly."],
			["FAQ and comparison content", "The questions buyers ask, answered in a form AI systems can quote."],
			["Consistent business facts", "Name, address, phone, services and prices aligned across your site and listings."],
			["AI crawler access", "Robots and site settings checked so AI systems are able to read your content."],
		],
		costs: [
			["AI search setup", "From ₹19,999 for an audit, structured data and direct-answer rewrites of key pages."],
			["Number of pages", "More services and locations mean more pages to restructure."],
			["Content creation", "New FAQ, comparison and guide pages are quoted by volume."],
			["Listings clean-up", "Fixing inconsistent business details across directories adds time."],
			["Ongoing work", "Monthly monitoring and content can be combined with an SEO plan."],
		],
		faqs: [
			["What is AEO or GEO?", "AEO stands for answer engine optimisation and GEO for generative engine optimisation. Both mean preparing your content so AI assistants such as ChatGPT, Gemini and Perplexity can understand and cite your business."],
			["How is AI search optimisation different from SEO?", "SEO aims for a high position in Google's list of links. AI search optimisation aims to be included in the answer an assistant writes. It relies more on direct answers, structured data and consistent facts across sources."],
			["Can you guarantee that ChatGPT will recommend my business?", "No. Nobody controls what an AI assistant says, and anyone promising that is overselling. We improve the things that make a mention more likely and show you the before and after."],
			["How do you measure results?", "We record how assistants answer a fixed set of questions about your category before the work and again afterwards, alongside traffic from AI sources in your analytics."],
			["Do I still need SEO?", "Yes. AI assistants draw heavily on pages that already rank and are well structured. SEO is the base, and AI search optimisation builds on it."],
			["How long does it take?", "Setup takes 2 to 4 weeks. Changes in how assistants describe you appear gradually as they re-read the web, typically over the following weeks and months."],
		],
		related: ["seo", "website-development", "ai"],
		work: [],
	},

	"ui-ux-design": {
		faqImage: "web",
		question: "What is UI/UX design, and why does it matter?",
		answer:
			"UI/UX design decides how a website or app looks and how easy it is to use. UX is the structure and flow, and UI is the visual layer. Build Our Site offers UI/UX design from ₹14,999, typically in 1 to 3 weeks, delivered as clickable Figma designs your developers can build from.",
		timeline: "1–3 weeks",
		bestFor: "New products, redesigns, apps and dashboards",
		why: {
			heading: "Design decides whether people stay",
			paragraphs: [
				"Visitors judge a business in seconds. If a page is cluttered, slow to make sense of, or awkward on a phone, they leave, and no amount of traffic fixes that.",
				"Good design is not decoration. It is deciding what a visitor needs to see first, what they should do next, and removing whatever gets in the way. Designing before building is also cheaper than rebuilding after launch.",
			],
		},
		whoFor: [
			["Businesses redesigning a website", "A site that works but looks dated or confuses visitors."],
			["Founders planning a product", "An app or SaaS idea that needs screens and flows before development."],
			["Teams with developers but no designer", "In-house or outsourced developers who need designs to build from."],
			["Software with unhappy users", "Internal tools and dashboards that staff find hard to use."],
		],
		features: [
			["Discovery", "Who the users are, what they need to do, and what the business needs from them."],
			["Wireframes", "The structure of each screen agreed before visual design starts."],
			["Visual design", "Colours, typography and components that match your brand."],
			["Clickable prototype", "A Figma prototype you can tap through on a phone before anything is built."],
			["Mobile-first layouts", "Designed for phone screens first, then tablet and desktop."],
			["Developer handoff", "Specs, assets and a component library so the build matches the design."],
		],
		costs: [
			["Scope", "From ₹14,999 for a small website or a few key screens."],
			["Number of screens", "Apps and dashboards with many screens take longer."],
			["Brand work", "Logo and brand identity are separate from interface design."],
			["Research depth", "User interviews and testing add time and value on larger products."],
			["Revisions", "Two rounds are included. Further rounds are quoted."],
		],
		faqs: [
			["What is the difference between UI and UX?", "UX, or user experience, is how the product works: the structure, flow and ease of use. UI, or user interface, is how it looks: layout, colour, type and buttons. Good products need both."],
			["How much does UI/UX design cost in India?", "Our UI/UX design starts from ₹14,999 for a small website or a handful of screens. Apps and dashboards are priced by the number of screens and the depth of research."],
			["Which tools do you use?", "We design in Figma. You get a link to view, comment on and click through the prototype, and your developers get inspectable specs."],
			["Can you design only, without development?", "Yes. We deliver Figma files and a handoff your own developers can build from. We can also build it if you prefer."],
			["How many revisions are included?", "Two rounds of revisions are included at each stage. Additional rounds are quoted separately."],
			["Can you redesign my existing website or app?", "Yes. We review what exists, keep what works and redesign what does not, so the improvement is targeted."],
		],
		related: ["website-development", "web-applications", "mobile-apps"],
		work: ["hs-race-gear"],
	},

	"mobile-apps": {
		faqImage: "software",
		question: "How much does it cost to build a mobile app in India?",
		answer:
			"Building a mobile app in India costs from ₹1,49,999 for a focused first version, and complex apps typically start from ₹3,00,000. Build Our Site builds Android and iOS apps from one codebase using Flutter or React Native, typically in 10 to 16 weeks, including design, backend, testing and store submission.",
		timeline: "10–16 weeks",
		bestFor: "Startups and businesses with repeat customers",
		why: {
			heading: "When an app is the right call",
			paragraphs: [
				"An app makes sense when customers come back often, when you need phone features such as notifications, camera or location, or when staff need a tool in the field. For many businesses a fast mobile website does the job at a fraction of the cost, and we will say so.",
				"When an app is right, we build Android and iOS together from one codebase. That roughly halves the work of building two native apps and keeps both in step as you add features.",
			],
		},
		whoFor: [
			["Startups", "A product whose main experience is on the phone."],
			["Businesses with repeat orders", "Food, grocery, services and retail with customers who order again and again."],
			["Field teams", "Sales, delivery and service staff who need a tool that works on the move."],
			["Existing web products", "A web application that now needs a mobile companion."],
		],
		features: [
			["Android and iOS from one codebase", "Flutter or React Native, so both platforms ship together."],
			["App design", "Screens and flows designed for thumbs and small screens."],
			["Backend and admin panel", "The server, database and dashboard that run the app."],
			["Notifications and payments", "Push notifications, UPI and card payments, and location where needed."],
			["Testing on real devices", "Tested across common Android phones and iPhones before release."],
			["Store submission", "Play Store and App Store listing, screenshots and review handled with you."],
		],
		costs: [
			["First version", "From ₹1,49,999 for a focused app. Complex apps typically start from ₹3,00,000."],
			["Features", "Chat, live tracking, payments and offline use add significant scope."],
			["Backend", "An app that needs its own server and admin panel costs more than one using an existing backend."],
			["Store fees", "Google Play charges a one-time developer fee and Apple an annual one, paid to them."],
			["Maintenance", "Apps need updates for new OS versions. A support plan covers this."],
		],
		faqs: [
			["How much does a mobile app cost in India?", "A focused first version starts from ₹1,49,999. Apps with features such as live tracking, chat or complex payments typically start from ₹3,00,000. We scope the app and give a written estimate."],
			["Do you build for both Android and iPhone?", "Yes. We use Flutter or React Native to build both from one codebase, which costs less than two separate native apps."],
			["How long does it take to build an app?", "Typically 10 to 16 weeks for a first version, including design, development, testing and store review."],
			["Do I need an app, or is a website enough?", "If customers return often or you need notifications, camera or location, an app helps. If people mainly need information or an occasional booking, a fast mobile website is usually enough and much cheaper."],
			["Will you publish the app on the Play Store and App Store?", "Yes. We prepare the listings and submit the app from developer accounts registered in your name, so you own them."],
			["What does it cost to maintain an app?", "Apps need periodic updates for new Android and iOS versions, plus hosting for the backend. We offer a monthly support plan sized to the app."],
		],
		related: ["web-applications", "ui-ux-design", "cloud"],
		work: [],
	},

	integrations: {
		faqImage: "software",
		question: "What is an API integration, and why would a business need one?",
		answer:
			"An API integration connects two software systems so data moves between them automatically. Common examples are a payment gateway on a website, a form feeding a CRM, or orders syncing to accounting. Build Our Site builds integrations from ₹9,999 each, usually in 3 to 10 days.",
		timeline: "3–10 days each",
		bestFor: "Businesses using several tools that do not talk to each other",
		why: {
			heading: "Make your tools work together",
			paragraphs: [
				"Most businesses use several tools: a website, a payment gateway, a CRM, accounting software, WhatsApp. When they are not connected, someone copies data from one to the other, and mistakes creep in.",
				"An integration removes that step. A payment marks an invoice as paid. A form enquiry appears in the CRM. A new order reaches the courier. We build the connection, handle errors and tell you when something fails.",
			],
		},
		whoFor: [
			["Websites that need payments", "Adding Razorpay, PayU or Stripe to accept UPI and cards."],
			["Sales teams", "Website and ad leads flowing straight into the CRM."],
			["Online stores", "Orders syncing with shipping, inventory and accounting."],
			["Businesses with custom software", "Connecting in-house systems to outside services."],
		],
		features: [
			["Payment gateways", "Razorpay, PayU, Cashfree and Stripe, with UPI, cards and payment links."],
			["CRM and lead tools", "Zoho, HubSpot, Salesforce and Google Sheets."],
			["Messaging", "WhatsApp, SMS and email notifications triggered by events."],
			["Shipping and logistics", "Courier aggregators for labels, tracking and status updates."],
			["Accounting", "Invoices and payments pushed to accounting tools, including Tally workflows."],
			["Error handling", "Retries, logs and alerts so a failed sync is noticed and fixed."],
		],
		costs: [
			["Per integration", "From ₹9,999 for a standard connection such as a payment gateway."],
			["Complexity", "Two-way sync and custom data mapping take longer than a one-way push."],
			["API quality", "Well-documented services are quicker. Older systems without an API need workarounds."],
			["Provider fees", "Gateway, messaging and software subscriptions are paid to those providers."],
			["Monitoring", "Ongoing monitoring is available under a support plan."],
		],
		faqs: [
			["What is an API integration?", "An API is a way for software to talk to other software. An integration uses it to pass data between two systems automatically, such as sending a website order to your accounting tool."],
			["How much does an integration cost?", "A standard integration starts from ₹9,999. Two-way syncs, custom mapping or systems without a proper API cost more, and we quote after reviewing both systems."],
			["Which payment gateways can you integrate?", "Razorpay, PayU, Cashfree, Stripe and others. For Indian customers we usually recommend a gateway with strong UPI support."],
			["Can you connect my website to Tally?", "Often yes, through Tally's import and integration options or a connector. The right approach depends on your Tally version and what data needs to move."],
			["What if the other system has no API?", "We look at alternatives such as file exports, email parsing or automation tools. If none is reliable we will say so before you spend money."],
			["What happens if an integration breaks?", "Third-party services change. Each integration has logging and alerts, and a support plan covers fixes when a provider changes its API."],
		],
		related: ["ai-automation", "custom-software", "ecommerce"],
		work: [],
	},

	cloud: {
		faqImage: "software",
		question: "What does cloud hosting and deployment involve?",
		answer:
			"Cloud deployment is the work of putting a website or application online so it is fast, secure and stays up. It covers hosting, domain and DNS, SSL, databases, backups and monitoring. Build Our Site sets this up from ₹9,999, usually in 2 to 7 days, on Vercel, AWS or Azure, in accounts you own.",
		timeline: "2–7 days",
		bestFor: "Sites and apps that are slow, unstable or on old hosting",
		why: {
			heading: "A good build needs a good home",
			paragraphs: [
				"A site that goes down, loads slowly or has no backup costs you customers and sleep. Many businesses are still on cheap shared hosting set up years ago, with nobody sure who has the login.",
				"We move your site or application to modern cloud hosting, set up SSL, backups and monitoring, and put every account in your name. You know where things are, what they cost and who to call.",
			],
		},
		whoFor: [
			["Slow or unreliable websites", "Sites on old shared hosting that load slowly or go down."],
			["Businesses changing developers", "Projects that need to be moved into accounts the business controls."],
			["Growing applications", "Software that needs to handle more users without falling over."],
			["Teams without DevOps", "Developers who want deployments, backups and monitoring set up properly."],
		],
		features: [
			["Hosting setup or migration", "Vercel, AWS, Azure or another provider chosen to fit the project and budget."],
			["Domain, DNS and SSL", "Domain connected, HTTPS enabled and business email records configured."],
			["Automated deployments", "Changes go live through a tested pipeline, not manual uploads."],
			["Backups", "Scheduled backups of files and databases, with a tested restore."],
			["Monitoring and alerts", "Uptime and error monitoring that tells you before customers do."],
			["Cost control", "Right-sized resources and billing alerts so the cloud bill has no surprises."],
		],
		costs: [
			["Setup or migration", "From ₹9,999 for a standard website. Applications with databases cost more."],
			["Hosting fees", "Paid to the provider. Many business websites run on free or low-cost tiers."],
			["Domain", "Roughly ₹800–1,500 a year for a .in or .com, paid to the registrar."],
			["Business email", "Google Workspace or similar is charged per user per month by the provider."],
			["Ongoing management", "Monitoring and updates are available under a support plan."],
		],
		faqs: [
			["How much does website hosting cost in India?", "A typical business website can be hosted free or for a few hundred rupees a month on modern platforms. Applications with databases cost more and scale with usage. A domain is roughly ₹800 to 1,500 a year."],
			["Which hosting is best for my website?", "For most business websites built on Next.js, Vercel is fast and simple. Larger applications often suit AWS or Azure. We recommend based on traffic, budget and where your customers are."],
			["Can you move my site from my current host?", "Yes. We migrate the site, database and email records, test everything, and switch over with little or no downtime."],
			["Will the hosting account be in my name?", "Yes. Hosting, domain and related accounts are created in your name with your billing details. We work as an invited team member."],
			["Is SSL included?", "Yes. Every site we deploy runs on HTTPS with an SSL certificate that renews automatically."],
			["Do you take backups?", "Yes. We set up scheduled backups and check that a restore actually works. How often depends on how frequently your data changes."],
		],
		related: ["maintenance", "custom-software", "web-applications"],
		work: [],
	},

	maintenance: {
		faqImage: "growth",
		question: "What does website maintenance include, and what does it cost?",
		answer:
			"Website maintenance keeps a site secure, fast and up to date after launch. It covers updates, backups, uptime monitoring, security checks, bug fixes and small content changes. Build Our Site offers maintenance plans from ₹2,999 a month, with no long lock-in, for sites we built and sites built by others.",
		timeline: "Monthly plan",
		bestFor: "Any business that depends on its website",
		why: {
			heading: "A website is not finished at launch",
			paragraphs: [
				"Websites break quietly. A form stops sending, a certificate expires, a plugin goes out of date, a page slows down. Most owners find out weeks later, when a customer mentions it.",
				"A maintenance plan means someone is watching. Problems are fixed before they cost you enquiries, and small changes such as a new price, photo or staff member get done without a new project each time.",
			],
		},
		whoFor: [
			["Businesses that rely on enquiries", "Any site where a broken form or downtime means lost customers."],
			["Sites built by someone else", "Owners whose original developer is no longer available."],
			["WordPress sites", "Sites that need regular plugin, theme and security updates."],
			["Busy owners", "People who want changes made quickly without managing a developer."],
		],
		features: [
			["Updates and security", "Software, plugin and dependency updates, with security checks."],
			["Backups", "Regular backups and a tested restore."],
			["Uptime monitoring", "We are alerted if the site goes down and act on it."],
			["Content changes", "Text, images, prices and small layout changes each month."],
			["Bug fixes", "Things that stop working are fixed as part of the plan."],
			["Monthly report", "What was done, how the site performed and anything that needs a decision."],
		],
		costs: [
			["Essential", "From ₹2,999 a month: updates, backups, monitoring and small changes."],
			["Growth", "From ₹5,999 a month: more change hours and performance checks."],
			["Business", "From ₹11,999 a month: priority support and larger changes."],
			["Custom software", "Support for applications is quoted separately, based on the system."],
			["Outside the plan", "New pages and new features are quoted as small projects."],
		],
		faqs: [
			["What is included in website maintenance?", "Software updates, security checks, backups, uptime monitoring, bug fixes and a set amount of content changes each month, plus a short report of what was done."],
			["How much does website maintenance cost in India?", "Our plans start from ₹2,999 a month, with larger plans at ₹5,999 and ₹11,999 a month. Support for custom software is quoted separately."],
			["Do you maintain websites you did not build?", "Yes. We start with a review of the site and its hosting, tell you what we find, and then take it on. This includes WordPress and WooCommerce sites."],
			["Is there a lock-in period?", "No long lock-in. Plans run month to month and you can cancel future months at any time."],
			["How quickly do you respond?", "Routine changes are usually done within 1 to 2 working days. Urgent problems such as a site being down are handled first, with faster response on higher plans."],
			["Do I need a plan for a simple website?", "A simple site needs less, but it still needs backups, renewals and occasional fixes. If you prefer, we can do one-off fixes without a plan."],
		],
		related: ["cloud", "seo", "website-development"],
		work: ["banish-shoes"],
	},
}

export const getServiceContent = (slug) => serviceContent[slug] || null
