import Image from "next/image"
import Layout from "@/components/layout/Layout"
import ContactForm from "@/components/elements/ContactForm"
import { site, whatsappLink, telLink } from "@/data/site"
import WhatsAppButton from "@/components/elements/WhatsAppButton"

export const metadata = {
	title: "Contact — Tell Us What You Want to Build",
	description:
		"Request a free consultation for your website, e-commerce store, custom software, AI solution or automation project.",
	alternates: { canonical: "/contact" },
}

export default function ContactPage() {
	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot mb-15 wow animate__animated animate__fadeInUp">
									Contact
								</span>
								<h1 className="text-display-3 wow animate__animated animate__fadeInUp">
									Tell Us What You Want to Build.
								</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-40 pr-40 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									Describe the problem in your own words. You don&apos;t need a technical spec — that&apos;s our job.
								</p>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								<div className="banner-imgs wow animate__animated animate__fadeIn" data-wow-delay=".2s">
									<Image
										src="/assets/imgs/bos/hero-contact.webp"
										alt="Contact Build Our Site India"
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

			<section className="section-box mt-30 mb-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mb-30">
							<ContactForm />
						</div>
						<div className="col-lg-4">
							<div className="bg-gray-100 border-radius-10 p-40">
								<h4 className="text-heading-4">Prefer to talk?</h4>
								<p className="text-body-text color-gray-600 mt-15">
									WhatsApp is usually the fastest way to reach us.
								</p>
								<WhatsAppButton className="btn btn-default hover-up mt-20" label="WhatsApp Us" />
								<div className="mt-30">
									{telLink() && (
										<div className="text-body-text color-gray-600">
											<a href={telLink()}>{site.phone}</a>
										</div>
									)}
									<div className="text-body-text color-gray-600">
										<a href={`mailto:${site.email}`}>{site.email}</a>
									</div>
								</div>
								<hr className="mt-30 mb-30" />
								<h5 className="text-heading-5">What happens next</h5>
								<ol className="mt-15 text-body-text color-gray-600">
									<li>We read it properly and reply within one business day.</li>
									<li>A short call to understand the business, not just the brief.</li>
									<li>A scoped proposal with a real number and a timeline.</li>
								</ol>
							</div>
						</div>
					</div>
				</div>
			</section>
		</Layout>
	)
}
