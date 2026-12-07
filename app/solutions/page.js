import Link from "next/link"
import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import CTABand from "@/components/elements/CTABand"
import { solutions } from "@/data/content"

export const metadata = {
	title: "Solutions — Outcomes, Not Technologies",
	description:
		"Lead generation, online sales, business automation, customer support, internal operations and digital transformation for Indian businesses.",
	alternates: { canonical: "/solutions" },
}

export default function SolutionsPage() {
	return (
		<Layout>
			<PageHero
				eyebrow="Solutions"
				heading="Built Around Outcomes, Not Technologies"
				text="Nobody wakes up wanting a Next.js application. They want more leads, more sales, and fewer hours lost to work a computer should be doing."
				primaryCta={{ label: "Start Your Project", href: "/contact" }}
			/>

			<section className="section-box mt-30">
				<div className="container">
					<div className="row">
						{solutions.map((s) => (
							<div className="col-lg-6 mb-30" key={s.slug}>
								<div className="card-grid-style-3 box-hover-shadow">
									<h3 className="text-heading-3">{s.name}</h3>
									<p className="text-body-lead color-gray-600 mt-15">{s.text}</p>
									<div className="mt-25">
										{s.stack.map((t) => (
											<span
												key={t}
												className="btn btn-tag mr-10 mb-10"
											>
												{t}
											</span>
										))}
									</div>
									<Link href="/contact" className="btn btn-border hover-up mt-20">
										Discuss this
									</Link>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			<CTABand />
		</Layout>
	)
}
