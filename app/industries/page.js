import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import CTABand from "@/components/elements/CTABand"
import PriceNote from "@/components/elements/PriceNote"
import { industries } from "@/data/industries"
import { formatINR } from "@/data/pricing"

export const metadata = {
	title: "Industries We Build For",
	description:
		"Websites, software and automation built around the way your industry actually works — restaurants, healthcare, real estate, retail, manufacturing and more.",
	alternates: { canonical: "/industries" },
}

export default function IndustriesPage() {
	return (
		<Layout>
			<PageHero
				eyebrow="Industries"
				heading="Technology Built Around Your Industry."
				text="A clinic and a manufacturer both need a website. They do not need the same website, the same forms, or the same automation."
				primaryCta={{ label: "Get a Free Quote", href: "/contact" }}
			/>

			<section className="section-box mt-30">
				<div className="container">
					<div className="row">
						{industries.map((i) => (
							<div className="col-lg-4 col-md-6 mb-30" key={i.slug}>
								<div className="card-grid-style-3 box-hover-shadow">
									<h4 className="text-heading-4">{i.name}</h4>
									<p className="text-body-text color-gray-600 mt-15">{i.summary}</p>
									<div className="block-pricing mt-20"><ul className="list-package-feature">
										{i.whatWeBuild.slice(0, 3).map((w) => (
											<li className="text-body-text color-gray-600" key={w}>{w}</li>
										))}
									</ul></div>
									<div className="mt-20 text-body-text-md color-gray-500">
										Typically from{" "}
										<span className="color-gray-900">{formatINR(i.startingPrice)}</span>
									</div>
								</div>
							</div>
						))}
					</div>
					<PriceNote withThirdParty />
				</div>
			</section>

			<CTABand
				heading="Don't see your industry?"
				text="The list isn't exhaustive. If your business has a repetitive process or a customer journey, there's something here worth building."
				primaryLabel="Tell Us About It"
			/>
		</Layout>
	)
}
