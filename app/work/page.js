import Image from "next/image"
import Link from "next/link"
import Layout from "@/components/layout/Layout"
import PortfolioGrid from "@/components/elements/PortfolioGrid"
import { whatsappLink } from "@/data/site"
import WhatsAppButton from "@/components/elements/WhatsAppButton"

export const metadata = {
	title: "Portfolio — Our Work",
	description:
		"Live client projects and concept builds: e-commerce stores, an EdTech platform, an AI SaaS product, plus concepts for restaurants, diagnostics, real estate and retail.",
	alternates: { canonical: "/work" },
}

export default function WorkPage() {
	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot mb-15 wow animate__animated animate__fadeInUp">
									Portfolio
								</span>
								<h1 className="text-display-3 wow animate__animated animate__fadeInUp">
									Our Work
								</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-40 pr-40 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									Live client projects you can open and use, alongside concept builds designed around Indian business problems. Every card is labelled so you know exactly what you&apos;re looking at.
								</p>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								<div className="banner-imgs wow animate__animated animate__fadeIn" data-wow-delay=".2s">
									<Image
										src="/assets/imgs/bos/hero-work.webp"
										alt="Build Our Site India Portfolio"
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

			<section className="section-box mt-30 mb-50">
				<div className="container">
					<PortfolioGrid />
				</div>
			</section>

			{/* Honesty note */}
			<section className="section-box mb-50">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto">
							<div className="bg-gray-100 border-radius-10 p-40">
								<h4 className="text-heading-5">About these projects</h4>
								<p className="text-body-text color-gray-600 mt-15">
									Projects marked as client work are live sites and products our team has built — open
									them and see for yourself. Concept builds are labelled as such: work we designed to
									demonstrate a specific capability, not a client engagement. We don&apos;t publish
									traffic or revenue figures we can&apos;t back up.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Closing CTA */}
			<section className="section-box mt-50 mb-50">
				<div className="container">
					<div className="box-newsletter bg-green-900 pattern-white">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot color-white mb-15">Ready when you are</span>
								<h2 className="text-heading-2 color-white">
									Want your project on this page next?
								</h2>
								<p className="text-body-lead color-white mt-20">
									Tell us what you&apos;re building. We&apos;ll come back with a written scope and a
									rupee price within one business day.
								</p>
							</div>
							<div className="col-lg-5 text-lg-end">
								<Link href="/contact" className="btn btn-white hover-up icon-arrow-right mr-15">
									Get a Quote
								</Link>
								<WhatsAppButton className="btn btn-white hover-up" label="WhatsApp Us" message={"Hi, I saw your portfolio and want to discuss a project."} />
							</div>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}
