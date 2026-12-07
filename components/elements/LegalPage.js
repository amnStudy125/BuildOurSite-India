import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import { site } from "@/data/site"

// Shared layout for privacy / terms / refund pages.
// sections: [{ heading, paragraphs?: string[], bullets?: string[] }]
export default function LegalPage({ heading, intro, updated, sections }) {
	return (
		<Layout>
			<PageHero heading={heading} text={intro} />
			<section className="section-box mt-30 mb-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto bos-legal">
							<p><strong>Last updated:</strong> {updated}</p>
							{sections.map((sec) => (
								<div key={sec.heading}>
									<h2>{sec.heading}</h2>
									{sec.paragraphs?.map((t) => <p key={t}>{t}</p>)}
									{sec.bullets && (
										<ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
									)}
								</div>
							))}
							<h2>Contact</h2>
							<p>
								Questions about this page? Email{" "}
								<a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.{" "}
								{site.name}, {site.address.city}, {site.address.state}, India.
							</p>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}
