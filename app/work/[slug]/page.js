import Link from "next/link"
import { notFound } from "next/navigation"
import Layout from "@/components/layout/Layout"
import { projects, getProject, screenshot } from "@/data/portfolio"
import { getService } from "@/data/services"
import { formatINR } from "@/data/pricing"
import { site, whatsappLink } from "@/data/site"
import WhatsAppButton from "@/components/elements/WhatsAppButton"

export function generateStaticParams() {
	return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
	const p = getProject(params.slug)
	if (!p) return {}
	const shot = screenshot(p.liveUrl)
	return {
		title: p.metaTitle,
		description: p.metaDescription,
		alternates: { canonical: `/work/${p.slug}` },
		openGraph: {
			type: "article",
			title: p.metaTitle,
			description: p.metaDescription,
			...(shot ? { images: [{ url: shot, width: 1200, height: 630 }] } : {}),
		},
	}
}

export default function CaseStudy({ params }) {
	const p = getProject(params.slug)
	if (!p) notFound()

	const shot = screenshot(p.liveUrl)
	const service = p.relatedService ? getService(p.relatedService) : null
	const related = projects.filter((o) => o.slug !== p.slug).slice(0, 3)

	// CreativeWork: describes the build itself, for client work and concept builds alike.
	const schema = {
		"@context": "https://schema.org",
		"@type": "CreativeWork",
		name: p.name,
		description: p.metaDescription,
		creator: { "@type": "Organization", name: site.name, url: site.url },
		about: p.categoryLabel,
		...(p.liveUrl ? { url: p.liveUrl } : {}),
	}

	return (
		<Layout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>

			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<div className="mb-15">
									<span className="btn btn-tag mr-10">{p.categoryLabel}</span>
									{p.location && <span className="text-body-small color-gray-500">📍 {p.location}</span>}
								</div>
								{p.concept && (
									<span className="tag-dot mb-15 d-block">Concept build — not a client project</span>
								)}
								<h1 className="text-display-3 wow animate__animated animate__fadeInUp">{p.name}</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-20 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									{p.tagline}
								</p>
								<div className="mt-40">
									{p.liveUrl ? (
										<a
											href={p.liveUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="btn btn-default hover-up icon-arrow-right mr-15"
										>
											Visit Live Project
										</a>
									) : (
										<span className="btn btn-tag mr-15">Demo coming soon</span>
									)}
									<Link href="/work" className="btn btn-border hover-up">
										Back to Portfolio
									</Link>
								</div>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								{shot ? (
									// eslint-disable-next-line @next/next/no-img-element
									<img
										src={shot}
										alt={`${p.name} — live website screenshot`}
										className="border-radius-10"
										style={{ width: "100%", height: "auto" }}
									/>
								) : (
									<div className="portfolio-shot-placeholder border-radius-10">
										<span className="text-display-2 color-gray-300">{p.initials}</span>
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- CHALLENGE + DETAILS ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-7 mb-30">
							<span className="tag-1 mb-15">The Challenge</span>
							<h2 className="text-heading-2 mt-15">Understanding the problem</h2>
							<p className="text-body-lead color-gray-600 mt-20">{p.challenge}</p>

							<h4 className="text-heading-5 mt-40">The Marketing Angle</h4>
							<p className="text-body-text color-gray-600 mt-15">{p.marketingAngle}</p>

							{p.sensitiveNote && (
								<div className="bg-gray-100 border-radius-10 p-30 mt-30">
									<p className="text-body-text-md color-gray-600 mb-0">
										<strong>Worth noting:</strong> {p.sensitiveNote}
									</p>
								</div>
							)}
						</div>

						<div className="col-lg-5">
							<div className="card-grid-style-3 box-hover-shadow">
								<h4 className="text-heading-5">Project Details</h4>

								<div className="mt-25">
									<span className="text-body-small color-gray-400 d-block">Timeline</span>
									<span className="text-body-text color-gray-900">{p.timeline}</span>
								</div>

								<div className="mt-25">
									<span className="text-body-small color-gray-400 d-block mb-10">
										Services Delivered
									</span>
									{p.services.map((s) => (
										<span key={s} className="btn btn-tag mr-10 mb-10">{s}</span>
									))}
								</div>

								<div className="mt-25">
									<span className="text-body-small color-gray-400 d-block mb-10">
										Technology Stack
									</span>
									{p.tech.map((t) => (
										<span key={t} className="btn btn-tag mr-10 mb-10">{t}</span>
									))}
								</div>

								{service && (
									<div className="mt-25">
										<span className="text-body-small color-gray-400 d-block">
											A build like this starts from
										</span>
										<span className="text-heading-5 color-green-900">
											{formatINR(p.startingPrice)}
										</span>
										<div className="mt-10">
											<Link href={`/services/${service.slug}`} className="text-body-small color-gray-900">
												See {service.name} →
											</Link>
										</div>
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- APPROACH ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8">
							<span className="tag-1 mb-15">Our Approach</span>
							<h2 className="text-heading-2 mt-15">How we built it</h2>
						</div>
					</div>
					<div className="row mt-50">
						{p.approach.map((a, i) => (
							<div
								className="col-lg-4 col-md-6 wow animate__animated animate__fadeInUp"
								data-wow-delay={`.${(i % 3) + 1}s`}
								key={a.step}
							>
								<div className="card-grid-style-3 box-hover-shadow">
									<span className="text-display-4 color-gray-300">{a.step}</span>
									<h4 className="text-heading-5 mt-10">{a.title}</h4>
									<p className="text-body-text color-gray-600 mt-15">{a.text}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- OUTCOME ---------- */}
			<section className="section-box mt-50">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto">
							<div className="bg-gray-100 border-radius-10 p-40">
								<h3 className="text-heading-4">{p.concept ? "What it demonstrates" : "The result"}</h3>
								<p className="text-body-lead color-gray-600 mt-15">{p.outcome}</p>
								{p.concept && (
									<p className="text-body-small color-gray-400 mt-20 mb-0">
										This is a concept build, so there are no traffic or revenue figures to report —
										we only publish those for live client projects.
									</p>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- CTA ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="box-newsletter bg-green-900 pattern-white">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<h2 className="text-heading-2 color-white">Want a site like this?</h2>
								<p className="text-body-lead color-white mt-20">
									Tell us about your business and we&apos;ll come back with a written scope and a
									rupee price — not a range.
								</p>
							</div>
							<div className="col-lg-5 text-lg-end">
								<Link href="/contact" className="btn btn-white hover-up icon-arrow-right mr-15">
									Get a Quote
								</Link>
								<WhatsAppButton className="btn btn-white hover-up" label="WhatsApp Us" message={`Hi, I'm interested in a build like ${p.name}.`} />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- RELATED ---------- */}
			<section className="section-box mt-80 mb-50">
				<div className="container">
					<div className="row align-items-end mb-40">
						<div className="col-lg-8">
							<h3 className="text-heading-3">Explore More Projects</h3>
							<p className="text-body-lead color-gray-500 mt-15">
								More client work and concept builds from our team.
							</p>
						</div>
						<div className="col-lg-4 text-lg-end">
							<Link href="/work" className="btn btn-border hover-up icon-arrow-right">
								All Projects
							</Link>
						</div>
					</div>
					<div className="row">
						{related.map((r) => {
							const rShot = screenshot(r.liveUrl)
							return (
								<div className="col-lg-4 col-md-6" key={r.slug}>
									<Link href={`/work/${r.slug}`}>
										<div className="card-grid-style-3 box-hover-shadow">
											<div className="portfolio-shot border-radius-10 mb-20">
												{rShot ? (
													// eslint-disable-next-line @next/next/no-img-element
													<img
														src={rShot}
														alt={r.name}
														loading="lazy"
														className="border-radius-10"
														style={{ width: "100%", height: "auto", display: "block" }}
													/>
												) : (
													<div className="portfolio-shot-placeholder border-radius-10">
														<span className="text-display-4 color-gray-300">{r.initials}</span>
													</div>
												)}
											</div>
											<span className="text-body-small color-gray-500">{r.categoryLabel}</span>
											<h4 className="text-heading-5 mt-10">{r.name}</h4>
											<p className="text-body-text text-desc color-gray-600 mt-15">{r.tagline}</p>
											<span className="text-body-small color-gray-900">
												Read the case study →
											</span>
										</div>
									</Link>
								</div>
							)
						})}
					</div>
				</div>
			</section>
		</Layout>
	)
}
