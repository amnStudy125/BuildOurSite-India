import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import CTABand from "@/components/elements/CTABand"
import { technology } from "@/data/content"

export const metadata = {
	title: "Technology — Modern Stack, Built to Last",
	description:
		"Next.js, React, TypeScript, Node.js, PostgreSQL, MongoDB, AWS, Vercel, OpenAI, Razorpay and Stripe — the stack behind everything we build.",
	alternates: { canonical: "/technology" },
}

export default function TechnologyPage() {
	return (
		<Layout>
			<PageHero
				eyebrow="Technology"
				heading="Modern Technology. Built to Last."
				text="We only list what we can genuinely deliver. If something isn't here, we'll tell you rather than learn on your budget."
			/>

			<section className="section-box mt-30 mb-50">
				<div className="container">
					<div className="row">
						{technology.map((t) => (
							<div className="col-lg-4 col-md-6 mb-30" key={t.group}>
								<div className="card-grid-style-3 box-hover-shadow">
									<h4 className="text-heading-4">{t.group}</h4>
									<div className="mt-20">
										{t.items.map((i) => (
											<span key={i} className="btn btn-tag mr-10 mb-10">{i}</span>
										))}
									</div>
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
