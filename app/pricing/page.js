import Image from "next/image"
import Link from "next/link"
import Layout from "@/components/layout/Layout"
import CTABand from "@/components/elements/CTABand"
import PriceNote from "@/components/elements/PriceNote"
import PriceCards from "@/components/elements/PriceCards"
import SectionHeading from "@/components/elements/SectionHeading"
import { tiers, addons, ladder, formatINR } from "@/data/pricing"
import { thirdPartyCosts } from "@/data/site"

export const metadata = {
	title: "Pricing — Websites, Software & AI",
	description:
		"Transparent starting prices. Websites from ₹19,999, e-commerce from ₹39,999, custom software from ₹99,999 and AI solutions from ₹14,999.",
	alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot mb-15 wow animate__animated animate__fadeInUp">
									Pricing
								</span>
								<h1 className="text-display-3 wow animate__animated animate__fadeInUp">
									Simple Pricing. No Surprise Quotes.
								</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-40 pr-40 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									Four entry points instead of fifteen confusing packages. Pick the one closest to where you are and we&apos;ll scope the rest properly.
								</p>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								<div className="banner-imgs wow animate__animated animate__fadeIn" data-wow-delay=".2s">
									<Image
										src="/assets/imgs/bos/hero-pricing.webp"
										alt="Build Our Site India Pricing Plans"
										width={1600}
										height={1280}
										priority
										className="bdrd-16"
										style={{ width: "100%", height: "auto" }}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="section-box mt-30">
				<div className="container">
					<PriceCards packages={tiers} cols={4} />
					<PriceNote />
				</div>
			</section>

			{/* Add-ons */}
			<section className="section-box mt-80">
				<div className="container">
					<SectionHeading
						eyebrow="Add-ons"
						heading="Add What Your Business Needs"
						text="Bolt these onto any package. These are starting prices, not a promise for every project."
					/>
					<div className="row mt-50">
						<div className="col-lg-10 mx-auto">
							<div className="box-shadow-2 border-radius-10 p-30">
								<table className="table">
									<thead>
										<tr>
											<th className="text-body-text color-gray-500">Add-on</th>
											<th className="text-body-text color-gray-500 text-end">Starting price</th>
										</tr>
									</thead>
									<tbody>
										{addons.map((a) => (
											<tr key={a.name}>
												<td className="text-body-text color-gray-900">{a.name}</td>
												<td className="text-body-text color-gray-900 text-end">
													{formatINR(a.price)}{a.suffix || ""}
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Third-party costs */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-10 mx-auto">
							<div className="bg-gray-100 border-radius-10 p-40">
								<h4 className="text-heading-4">Costs that aren&apos;t ours</h4>
								<p className="text-body-text color-gray-600 mt-15">
									These are billed by third parties, not by us. We&apos;ll tell you what to expect
									before you commit, and you keep ownership of every account.
								</p>
								<div className="row mt-20">
									{thirdPartyCosts.map((c) => (
										<div className="col-lg-4 col-md-6 mb-10" key={c}>
											<span className="text-body-text color-gray-900">{c}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Ladder */}
			<section className="section-box mt-80">
				<div className="container">
					<SectionHeading
						eyebrow="Growth path"
						heading="Start Where You Are. Grow When You're Ready."
					/>
					<div className="row mt-50">
						{ladder.map((l) => (
							<div className="col-lg-3 col-md-6 mb-30" key={l.stage}>
								<Link href={l.href} className="d-block h-100">
									<div className="card-grid-style-3 box-hover-shadow">
										<span className="text-body-text-md color-gray-500">{l.stage}</span>
										<h5 className="text-heading-5 color-gray-900 mt-10">{l.name}</h5>
										<div className="mt-15 text-heading-6 color-gray-900">
											{formatINR(l.price)}{l.suffix || ""}
										</div>
									</div>
								</Link>
							</div>
						))}
					</div>
					<PriceNote />
				</div>
			</section>

			<CTABand
				heading="Want a number for your actual project?"
				text="Send us the scope — or just describe the problem — and we'll come back with a real figure instead of a range."
				primaryLabel="Request a Quote"
			/>
		</Layout>
	)
}
