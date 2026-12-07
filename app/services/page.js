import Link from "next/link"
import Layout from "@/components/layout/Layout"
import CTABand from "@/components/elements/CTABand"
import PriceNote from "@/components/elements/PriceNote"
import { services } from "@/data/services"
import { formatINR } from "@/data/pricing"

export const metadata = {
	title: "Services — Websites, Software, AI & Automation",
	description:
		"Website development, e-commerce, custom software, web applications, AI solutions, automation, SEO and more for Indian businesses. Starting from ₹9,999.",
	alternates: { canonical: "/services" },
}

export default function ServicesPage() {
	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-8 mx-auto text-center">
								<span className="tag-dot mb-15 wow animate__animated animate__fadeInUp">
									Services
								</span>
								<h1 className="text-display-3 wow animate__animated animate__fadeInUp">
									Everything You Need to Build and Grow Online
								</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-40 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									From your first business website to custom software and AI automation, we provide the technology businesses need at every stage of growth.
								</p>
								<div className="mt-40 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
									<Link href="/contact" className="btn btn-default hover-up icon-arrow-right mr-15">
										Get a Free Quote
									</Link>
									<Link href="/pricing" className="btn btn-border hover-up">
										See Pricing
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="section-box mt-50">
				<div className="container">
					<div className="row">
						{services.map((s, i) => (
							<div className="col-lg-4 col-md-6 mb-30" key={s.slug}>
								<Link href={`/services/${s.slug}`} className="d-block h-100">
									<div className="card-grid-style-3 box-hover-shadow">
										<span className="text-body-text-md color-gray-500">
											{String(i + 1).padStart(2, "0")}
										</span>
										<h4 className="text-heading-4 color-gray-900 mt-10">{s.name}</h4>
										<p className="text-body-text color-gray-600 mt-15">{s.cardText}</p>
										<div className="mt-20 text-body-text-md color-gray-500">
											Starting from{" "}
											<span className="color-gray-900">{formatINR(s.startingPrice)}</span>
										</div>
									</div>
								</Link>
							</div>
						))}
					</div>
					<PriceNote withThirdParty />
				</div>
			</section>

			<CTABand
				heading="Not sure which one you need?"
				text="Tell us what problem you're trying to solve and we'll tell you what it actually takes to fix it — including when the answer is 'less than you think'."
				primaryLabel="Talk to Us"
			/>
		</Layout>
	)
}
