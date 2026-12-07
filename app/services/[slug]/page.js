import fs from "fs"
import path from "path"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import Layout from "@/components/layout/Layout"
import PriceNote from "@/components/elements/PriceNote"
import PriceCards from "@/components/elements/PriceCards"
import FaqAccordion from "@/components/elements/FaqAccordion"
import Icon from "@/components/elements/Icon"
import StartProject from "@/components/sections/StartProject"
import { services, getService, serviceIcons } from "@/data/services"
import { getServiceContent } from "@/data/serviceContent"
import { getProject, screenshot } from "@/data/portfolio"
import { formatINR } from "@/data/pricing"
import { site } from "@/data/site"

// One supporting photo per service family, shown beside the FAQ.
// Until a file has been imported we fall back to the service's own hero image,
// so the page never shows a broken image.
const FAQ_IMAGES = {
	web: "/assets/imgs/bos/faq-web.webp",
	commerce: "/assets/imgs/bos/faq-commerce.webp",
	software: "/assets/imgs/bos/faq-software.webp",
	ai: "/assets/imgs/bos/faq-ai.webp",
	growth: "/assets/imgs/bos/faq-growth.webp",
}
const onDisk = (src) => fs.existsSync(path.join(process.cwd(), "public", src))

const steps = [
	["A short call", "You tell us what you need. We ask the questions that decide scope and budget."],
	["A free homepage design", "For website projects we design your homepage first, so you judge the work before paying."],
	["A written plan and estimate", "Scope, timeline and cost, phase by phase. It only changes if the scope does."],
	["Build, launch and hand over", "You follow progress on a live link, then receive everything in your name."],
]

export function generateStaticParams() {
	return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }) {
	const s = getService(params.slug)
	if (!s) return {}
	return {
		title: s.metaTitle.includes(site.name) ? { absolute: s.metaTitle } : s.metaTitle,
		description: s.metaDescription,
		alternates: { canonical: `/services/${s.slug}` },
		openGraph: { title: s.metaTitle, description: s.metaDescription, images: [s.image] },
	}
}

export default function ServiceDetail({ params }) {
	const s = getService(params.slug)
	if (!s) notFound()
	const c = getServiceContent(s.slug)

	const faqs = c ? c.faqs.map(([q, a]) => ({ q, a })) : s.faq || []
	const related = (c?.related || []).map(getService).filter(Boolean)
	const work = (c?.work || []).map(getProject).filter(Boolean)
	const faqImg = c && onDisk(FAQ_IMAGES[c.faqImage]) ? FAQ_IMAGES[c.faqImage] : s.image

	const schema = [
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name: s.name,
			serviceType: s.name,
			description: c?.answer || s.metaDescription,
			url: `${site.url}/services/${s.slug}`,
			provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
			areaServed: { "@type": "Country", name: "India" },
			offers: {
				"@type": "Offer",
				price: s.startingPrice,
				priceCurrency: "INR",
				description: "Starting price. Final pricing depends on scope.",
			},
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: site.url },
				{ "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
				{ "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}` },
			],
		},
		...(faqs.length
			? [{
				"@context": "https://schema.org",
				"@type": "FAQPage",
				mainEntity: faqs.map((f) => ({
					"@type": "Question",
					name: f.q,
					acceptedAnswer: { "@type": "Answer", text: f.a },
				})),
			}]
			: []),
	]

	return (
		<Layout>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-6">
								<nav className="text-body-small color-gray-500 mb-15" aria-label="Breadcrumb">
									<Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.name}
								</nav>
								<span className="tag-dot mb-15">{s.name}</span>
								<h1 className="text-display-3">{s.heroHeading}</h1>
								<p className="text-body-lead-large color-gray-500 mt-30">{s.heroText}</p>
								<p className="text-body-text-md color-gray-500 mt-20">
									Starting from <strong className="color-gray-900">{formatINR(s.startingPrice)}</strong>
								</p>
								<div className="mt-30">
									<Link href="/contact" className="btn btn-black mr-15 mb-10">Get a free quote</Link>
									<Link href="#pricing" className="btn btn-default mb-10">See pricing</Link>
								</div>
							</div>
							<div className="col-lg-6 mt-30 mt-lg-0">
								<Image
									src={s.image}
									alt={`${s.name} by ${site.name}`}
									width={1200}
									height={900}
									priority
									sizes="(max-width: 992px) 100vw, 600px"
									className="bdrd-16"
									style={{ width: "100%", height: "auto" }}
								/>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- SHORT ANSWER ---------- */}
			{c && (
				<section className="section-box mt-50">
					<div className="container">
						<div className="bos-answer">
							<span className="bos-answer-label"><Icon name="sparkles" size={16} /> Short answer</span>
							<h2>{c.question}</h2>
							<p>{c.answer}</p>
						</div>
						<div className="bos-facts">
							<div className="bos-fact"><span><Icon name="rupee" size={16} /> Starting price</span><strong>{formatINR(s.startingPrice)}</strong></div>
							<div className="bos-fact"><span><Icon name="clock" size={16} /> Typical timeline</span><strong>{c.timeline}</strong></div>
							<div className="bos-fact"><span><Icon name="user" size={16} /> Best for</span><strong>{c.bestFor}</strong></div>
							<div className="bos-fact"><span><Icon name="key" size={16} /> Ownership</span><strong>Everything in your name</strong></div>
						</div>
					</div>
				</section>
			)}

			{/* ---------- WHY + WHO ---------- */}
			{c && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row">
							<div className="col-lg-5 mb-30 bos-prose">
								<h2 className="text-heading-2 mb-25">{c.why.heading}</h2>
								{c.why.paragraphs.map((t) => <p key={t}>{t}</p>)}
							</div>
							<div className="col-lg-7">
								<h2 className="text-heading-4 mb-20">Who this is for</h2>
								<div className="bos-two-grid">
									{c.whoFor.map(([title, text]) => (
										<div className="bos-who" key={title}>
											<span><Icon name="check" size={14} strokeWidth={3} /></span>
											<div><h3>{title}</h3><p>{text}</p></div>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>
			)}

			{/* ---------- WHAT YOU GET ---------- */}
			{c && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row">
							<div className="col-lg-8 mx-auto text-center">
								<span className="tag-1 mb-15">What you get</span>
								<h2 className="text-heading-2">What&apos;s included in {s.name.toLowerCase()}</h2>
							</div>
						</div>
						<div className="bos-feature-grid mt-50">
							{c.features.map(([title, text]) => (
								<div className="bos-feature" key={title}>
									<span className="bos-feature-icon"><Icon name={serviceIcons[s.slug]} size={26} /></span>
									<h3 className="text-heading-6 color-gray-900">{title}</h3>
									<p className="text-body-text color-gray-600">{text}</p>
								</div>
							))}
						</div>
						{(s.includes || s.tech || s.useCases) && (
							<div className="bos-chips mt-30 justify-content-center">
								{[...(s.includes || []), ...(s.useCases || []), ...(s.tech || [])].map((f) => (
									<span className="bos-chip" key={f}><Icon name="check" size={14} strokeWidth={3} /> {f}</span>
								))}
							</div>
						)}
					</div>
				</section>
			)}

			{/* ---------- AI solution blocks ---------- */}
			{s.solutions && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row">
							<div className="col-lg-8 mx-auto text-center">
								<h2 className="text-heading-2">What we actually build</h2>
							</div>
						</div>
						<div className="bos-feature-grid mt-50">
							{s.solutions.map((sol) => (
								<div className="bos-feature" key={sol.name}>
									<h3 className="text-heading-6 color-gray-900">{sol.name}</h3>
									<p className="text-body-text color-gray-600">{sol.text}</p>
									{sol.price && (
										<p className="text-body-text-md color-gray-500 mt-15 mb-0">
											Starting from <strong className="color-gray-900">{formatINR(sol.price)}</strong>
										</p>
									)}
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* ---------- Automation workflows ---------- */}
			{s.workflows && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row">
							<div className="col-lg-8 mx-auto text-center">
								<h2 className="text-heading-2">What an automation looks like</h2>
							</div>
						</div>
						<div className="bos-two-grid mt-50">
							{s.workflows.map((w) => (
								<div className="bos-feature" key={w.name}>
									<h3 className="text-heading-6 color-gray-900">{w.name}</h3>
									{w.steps.map((step, i) => (
										<div key={step} className="text-body-text color-gray-600">
											{i > 0 && <div className="color-green-900">↓</div>}
											{step}
										</div>
									))}
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* ---------- Grouped service lists (SEO) ---------- */}
			{s.groups && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="bos-feature-grid">
							{s.groups.map((g) => (
								<div className="bos-feature" key={g.name}>
									<h3 className="text-heading-6 color-gray-900">{g.name}</h3>
									{g.for && <p className="text-body-text-md color-gray-500">For {g.for.join(", ").toLowerCase()}</p>}
									<ul className="bos-checks mt-15">
										{g.items.map((i) => (
											<li key={i}><span><Icon name="check" size={14} strokeWidth={3} /></span>{i}</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* ---------- Honesty note ---------- */}
			{s.honesty && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="bos-answer">
							<h2>What we won&apos;t promise</h2>
							<p>{s.honesty}</p>
						</div>
					</div>
				</section>
			)}

			{/* ---------- PRICING ---------- */}
			<section className="section-box mt-80" id="pricing">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<span className="tag-1 mb-15">Pricing</span>
							<h2 className="text-heading-2">What {s.name.toLowerCase()} costs in India</h2>
							<p className="text-body-lead color-gray-500 mt-20">
								Starting from {formatINR(s.startingPrice)}. You get a written estimate after a short
								call, and the price only changes if the scope does.
							</p>
						</div>
					</div>

					{s.packages && <PriceCards packages={s.packages} cols={3} />}

					{c && (
						<div className="row mt-50">
							<div className="col-lg-10 mx-auto">
								<h3 className="text-heading-4 mb-20">What affects the price</h3>
								<table className="bos-table">
									<thead><tr><th>Factor</th><th>How it affects cost</th></tr></thead>
									<tbody>
										{c.costs.map(([k, v]) => (
											<tr key={k}><td>{k}</td><td>{v}</td></tr>
										))}
									</tbody>
								</table>
								{s.note && <p className="text-body-text-md color-gray-500 mt-20">{s.note}</p>}
							</div>
						</div>
					)}
					<PriceNote withThirdParty />
				</div>
			</section>

			{/* ---------- PROCESS ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<span className="tag-1 mb-15">How it works</span>
							<h2 className="text-heading-2">From first call to launch</h2>
							{c && <p className="text-body-lead color-gray-500 mt-20">Typical timeline: {c.timeline}.</p>}
						</div>
					</div>
					<div className="bos-steps mt-50">
						{steps.map(([title, text], i) => (
							<div className="bos-step" key={title}>
								<span className="bos-step-num">{i + 1}</span>
								<h3 className="text-heading-6 color-gray-900">{title}</h3>
								<p className="text-body-text color-gray-600">{text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- RELATED WORK ---------- */}
			{work.length > 0 && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row align-items-end mb-40">
							<div className="col-lg-8">
								<h2 className="text-heading-2">Work we&apos;ve shipped</h2>
								<p className="text-body-lead color-gray-500 mt-15">Live projects you can open and check.</p>
							</div>
							<div className="col-lg-4 text-lg-end">
								<Link href="/work" className="btn btn-border hover-up icon-arrow-right">View portfolio</Link>
							</div>
						</div>
						<div className="row">
							{work.map((p) => (
								<div className="col-lg-4 col-md-6" key={p.slug}>
									<Link href={`/work/${p.slug}`}>
										<div className="bos-work-card">
											{/* eslint-disable-next-line @next/next/no-img-element */}
											<img src={screenshot(p.liveUrl, 800)} alt={`${p.name} — live website screenshot`} loading="lazy" className="bos-work-shot" />
											<span className="bos-pill">Client work</span>
											<h3 className="text-heading-5 color-gray-900 mt-15">{p.name}</h3>
											<span className="text-body-small d-block color-gray-500 mt-5">{p.categoryLabel}</span>
											<p className="text-body-text color-gray-600 mt-15 mb-0">{p.summary}</p>
											<span className="bos-work-link">Read the case study <Icon name="arrow" size={16} /></span>
										</div>
									</Link>
								</div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* ---------- FAQ ---------- */}
			{faqs.length > 0 && (
				<section className="section-box mt-80">
					<div className="container">
						<div className="row">
							<div className="col-lg-4 d-none d-lg-block">
								<Image
									src={faqImg}
									alt={`Questions about ${s.name.toLowerCase()} in India`}
									width={880}
									height={1168}
									sizes="400px"
									className="bos-faq-img"
								/>
							</div>
							<div className="col-lg-8">
								<span className="tag-1 mb-15">FAQ</span>
								<h2 className="text-heading-2 mb-30">{s.name}: questions people ask</h2>
								<FaqAccordion items={faqs} />
							</div>
						</div>
					</div>
				</section>
			)}

			{/* ---------- RELATED SERVICES ---------- */}
			{related.length > 0 && (
				<section className="section-box mt-80">
					<div className="container">
						<h2 className="text-heading-3 mb-30">Often paired with</h2>
						<div className="bos-feature-grid">
							{related.map((o) => (
								<Link href={`/services/${o.slug}`} className="bos-feature d-block" key={o.slug}>
									<span className="bos-feature-icon"><Icon name={serviceIcons[o.slug]} size={26} /></span>
									<h3 className="text-heading-6 color-gray-900">{o.name}</h3>
									<p className="text-body-text color-gray-600">{o.cardText}</p>
									<span className="bos-work-link">From {formatINR(o.startingPrice)} <Icon name="arrow" size={16} /></span>
								</Link>
							))}
						</div>
					</div>
				</section>
			)}

			<StartProject />
		</Layout>
	)
}
