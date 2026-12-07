import Image from "next/image"
import Layout from "@/components/layout/Layout"
import PageHero from "@/components/elements/PageHero"
import CTABand from "@/components/elements/CTABand"
import { process } from "@/data/content"

export const metadata = {
	title: "Our Process — From Idea to Launch",
	description:
		"Discover, plan, design, build, test, launch and grow. How a project runs from first conversation to live product.",
	alternates: { canonical: "/process" },
}

export default function ProcessPage() {
	return (
		<Layout>
			<PageHero
				eyebrow="Process"
				heading="From Idea to Launch."
				text="Seven stages. You know what's happening at each one, and what we need from you."
			/>

			<section className="section-box mt-30">
				<div className="container">
					<Image
						src="/assets/imgs/bos/process-build-launch.webp"
						alt="Our build process from discovery to growth"
						width={1600}
						height={1000}
						className="border-radius-10"
						style={{ width: "100%", height: "auto" }}
					/>
				</div>
			</section>

			<section className="section-box mt-80 mb-50">
				<div className="container">
					<div className="row">
						{process.map((p) => (
							<div className="col-lg-6 mb-40" key={p.step}>
								<div className="d-flex">
									<span className="text-display-4 color-gray-300 mr-20">{p.step}</span>
									<div>
										<h4 className="text-heading-4">{p.name}</h4>
										<p className="text-body-text color-gray-600 mt-10">{p.text}</p>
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
