import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import CTABand from "@/components/elements/CTABand"
import FaqAccordion from "@/components/elements/FaqAccordion"
import { faqs } from "@/data/content"

export const metadata = {
	title: "FAQ — Costs, Timelines and What's Included",
	description:
		"How much a website costs in India, how long it takes, what's included, hosting, SEO, AI integration and custom software — answered plainly.",
	alternates: { canonical: "/faq" },
}

const faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: faqs.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: { "@type": "Answer", text: f.a },
	})),
}

export default function FaqPage() {
	return (
		<Layout>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<PageHero
				eyebrow="FAQ"
				heading="Questions People Ask Before Starting"
				text="If yours isn't here, message us. We'll answer without turning it into a sales call."
			/>

			<section className="section-box mt-30 mb-50">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto">
							<FaqAccordion items={faqs} />
						</div>
					</div>
				</div>
			</section>

			<CTABand />
		</Layout>
	)
}
