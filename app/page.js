'use client'
import Image from "next/image"
import Link from "next/link"
import Layout from "@/components/layout/Layout"
import OfferSlider from "@/components/slider/Offer"
import SolutionsSlider from "@/components/slider/Solutions"
import CounterUp from "@/components/elements/CounterUp"
import PriceNote from "@/components/elements/PriceNote"
import FaqAccordion from "@/components/elements/FaqAccordion"
import { brandMessage, whatsappLink } from "@/data/site"
import { formatINR, ladder } from "@/data/pricing"
import { process, faqs } from "@/data/content"
import { industries } from "@/data/industries"
import { projects, screenshot } from "@/data/portfolio"
import WhatsAppButton from "@/components/elements/WhatsAppButton"
import StartProject from "@/components/sections/StartProject"
import Icon from "@/components/elements/Icon"
import HomeReviews from "@/components/sections/HomeReviews"
import HomeFeatures from "@/components/sections/HomeFeatures"
import HomeServicesTabs from "@/components/sections/HomeServicesTabs"

const industryIcons = {
	restaurants: "utensils", "real-estate": "building", healthcare: "heart", education: "cap",
	finance: "chart", legal: "scale", construction: "hardhat", "home-services": "home",
	automotive: "car", retail: "bag", ecommerce: "cart", hospitality: "bed", fitness: "dumbbell",
}

export default function Home() {
	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot mb-15 wow animate__animated animate__fadeInUp">
									Websites · Software · AI · Automation
								</span>
								<h1 className="text-display-2 wow animate__animated animate__fadeInUp">
									Build Digital.
									<span className="color-green-900"> Build Better.</span>
								</h1>
								<p
									className="text-body-lead-large color-gray-500 mt-40 pr-40 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									We design and develop high-performance websites, e-commerce stores, custom
									software and AI-powered solutions for businesses across India.
								</p>
								<div className="mt-40 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
									<Link href="/contact" className="btn btn-default hover-up icon-arrow-right mr-15">
										Get a Free Quote
									</Link>
									<Link href="/services" className="btn btn-border hover-up">
										Explore Our Services
									</Link>
								</div>
								<p
									className="text-body-text-md color-gray-500 mt-30 icon-leaf wow animate__animated animate__fadeInUp"
									data-wow-delay=".3s"
								>
									Websites from {formatINR(19999)} — software, AI and automation as you grow
								</p>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								<div className="banner-imgs wow animate__animated animate__fadeIn" data-wow-delay=".2s">
									<Image
										src="/assets/imgs/bos/hero-home.webp"
										alt="Build Our Site India — websites, software and AI for Indian businesses"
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

			{/* ---------- WHAT WE BUILD (slider) ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row align-items-end">
						<div className="col-lg-8">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">What we build</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								Everything You Need to Build and Grow Online
							</h2>
						</div>
						<div className="col-lg-4 text-lg-end">
							<div className="box-button-slider-bottom">
								<div className="swiper-button-prev swiper-button-prev-5" />
								<div className="swiper-button-next swiper-button-next-5" />
							</div>
						</div>
					</div>
					<div className="mt-50 wow animate__animated animate__fadeIn" data-wow-delay=".2s">
						<OfferSlider />
					</div>
				</div>
			</section>

			{/* ---------- TRUST / FEATURES ---------- */}
			<HomeFeatures />

			{/* ---------- IMAGE + POSITIONING ---------- */}
			<section className="section-box mt-50">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-6 mb-30">
							<div className="block-video icon-pattern wow animate__animated animate__fadeIn">
								<Image
									src="/assets/imgs/bos/home-why-us.webp"
									alt="Building websites, software and AI for Indian businesses"
									width={1600}
									height={1200}
									className="bdrd-16"
									style={{ width: "100%", height: "auto" }}
								/>
							</div>
						</div>
						<div className="col-lg-6 pl-40 mb-30">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">Why us</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								{brandMessage.heading}
							</h2>
							<p
								className="text-body-lead-large color-gray-500 mt-20 wow animate__animated animate__fadeInUp"
								data-wow-delay=".2s"
							>
								{brandMessage.body}
							</p>
							<div className="row mt-40">
								<div className="col-6 mb-30 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
									<h2 className="text-display-3 color-green-900">
										<CounterUp count={15} time={3} />
									</h2>
									<p className="text-body-text color-gray-600">Services under one roof</p>
								</div>
								<div className="col-6 mb-30 wow animate__animated animate__fadeInUp" data-wow-delay=".2s">
									<h2 className="text-display-3 color-green-900">
										<CounterUp count={18} time={3} />
									</h2>
									<p className="text-body-text color-gray-600">Industries we build for</p>
								</div>
								<div className="col-6 wow animate__animated animate__fadeInUp" data-wow-delay=".3s">
									<h2 className="text-display-3 color-green-900">
										<CounterUp count={3} time={3} />
									</h2>
									<p className="text-body-text color-gray-600">Weeks to a typical launch</p>
								</div>
								<div className="col-6 wow animate__animated animate__fadeInUp" data-wow-delay=".4s">
									<h2 className="text-display-3 color-green-900">
										<CounterUp count={100} time={3} />%
									</h2>
									<p className="text-body-text color-gray-600">Ownership stays with you</p>
								</div>
							</div>
							<Link href="/about" className="btn btn-default hover-up icon-arrow-right mt-20">
								About Build Our Site
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- SERVICES (tabbed) ---------- */}
			<HomeServicesTabs />

			{/* ---------- SOLUTIONS SLIDER ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row align-items-end">
						<div className="col-lg-8">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">Solutions</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								Built Around Outcomes, Not Technologies
							</h2>
							<p
								className="text-body-lead color-gray-500 mt-20 wow animate__animated animate__fadeInUp"
								data-wow-delay=".2s"
							>
								Nobody wakes up wanting a Next.js application. They want more leads, more sales, and
								fewer hours lost to work a computer should be doing.
							</p>
						</div>
					</div>
					<div className="mt-50">
						<SolutionsSlider />
					</div>
				</div>
			</section>

			{/* ---------- COMMERCIAL LADDER (green band) ---------- */}
			<section className="section-box mt-50">
				<div className="container">
					<div className="section-green bdrd-16 pt-60 pb-60 pl-40 pr-40">
						<div className="row">
							<div className="col-lg-8 mx-auto text-center">
								<h2 className="text-heading-2 color-white wow animate__animated animate__fadeInUp">
									Start Where You Are. Grow When You&apos;re Ready.
								</h2>
								<p
									className="text-body-lead color-white mt-20 wow animate__animated animate__fadeInUp"
									data-wow-delay=".1s"
								>
									Most businesses don&apos;t need everything on day one. Here&apos;s the path we
									take clients along.
								</p>
							</div>
						</div>
						<div className="row mt-50">
							{ladder.map((l, i) => (
								<div
									className="col-lg-3 col-md-6 mb-30 wow animate__animated animate__fadeInUp"
									data-wow-delay={`.${(i % 4) + 1}s`}
									key={l.stage}
								>
									<Link href={l.href}>
										<div className="box-optimized bg-white bdrd-16 p-30 h-100">
											<span className="text-body-small color-gray-400">{l.stage}</span>
											<h4 className="text-heading-6 color-gray-900 mt-10">{l.name}</h4>
											<div className="text-heading-5 color-green-900 mt-15">
												{formatINR(l.price)}
												{l.suffix || ""}
											</div>
										</div>
									</Link>
								</div>
							))}
						</div>
					</div>
					<PriceNote withThirdParty />
				</div>
			</section>

			{/* ---------- PORTFOLIO TEASER ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row align-items-end mb-40">
						<div className="col-lg-8">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">Portfolio</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								Recent Work
							</h2>
							<p
								className="text-body-lead color-gray-500 mt-20 wow animate__animated animate__fadeInUp"
								data-wow-delay=".2s"
							>
								Live stores, platforms and products our team has designed, built and shipped — open
								to inspect.
							</p>
						</div>
						<div className="col-lg-4 text-lg-end">
							<Link href="/work" className="btn btn-border hover-up icon-arrow-right">
								View Portfolio
							</Link>
						</div>
					</div>
					<div className="row">
						{projects.slice(0, 3).map((p, i) => (
							<div
								className="col-lg-4 col-md-6 wow animate__animated animate__fadeInUp"
								data-wow-delay={`.${(i % 3) + 1}s`}
								key={p.slug}
							>
								<Link href={`/work/${p.slug}`}>
									<div className="bos-work-card">
										{p.liveUrl && (
											/* eslint-disable-next-line @next/next/no-img-element */
											<img src={screenshot(p.liveUrl, 800)} alt={`${p.name} — live website screenshot`} loading="lazy" className="bos-work-shot" />
										)}
										<span className={`bos-pill ${p.concept ? "is-muted" : ""}`}>{p.concept ? "Concept build" : "Client work"}</span>
										<h3 className="text-heading-5 color-gray-900 mt-15">{p.name}</h3>
										<span className="text-body-small d-block color-gray-500 mt-5">{p.categoryLabel}</span>
										<p className="text-body-text color-gray-600 mt-15 mb-0">{p.summary}</p>
										<span className="bos-work-link">Read the case study <Icon name="arrow" size={16} /></span>
									</div>
								</Link>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- INDUSTRIES ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-5 mb-30">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">Industries</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								Technology Built Around Your Industry.
							</h2>
							<p
								className="text-body-lead color-gray-500 mt-20 wow animate__animated animate__fadeInUp"
								data-wow-delay=".2s"
							>
								A clinic and a manufacturer both need a website. They do not need the same website,
								the same forms, or the same automation.
							</p>
							<Link href="/industries" className="btn btn-default hover-up icon-arrow-right mt-20">
								See all industries
							</Link>
						</div>
						<div className="col-lg-7">
							<div className="bos-ind-grid">
								{industries.slice(0, 12).map((ind) => (
									<Link href="/industries" className="bos-ind" key={ind.slug}>
										<span className="bos-ind-icon"><Icon name={industryIcons[ind.slug] || "building"} size={22} /></span>
										<span className="bos-ind-name">{ind.name}</span>
										<span className="bos-ind-arrow"><Icon name="arrow" size={16} /></span>
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- PROCESS ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<span className="tag-1 mb-15 wow animate__animated animate__fadeInUp">Process</span>
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp" data-wow-delay=".1s">
								From Idea to Launch.
							</h2>
						</div>
					</div>
					<div className="row mt-50">
						{process.map((p, i) => (
							<div
								className="col-lg-3 col-md-6 mb-30 wow animate__animated animate__fadeInUp"
								data-wow-delay={`.${(i % 4) + 1}s`}
								key={p.step}
							>
								<div className="p-20">
									<span className="text-display-4 color-gray-300">{p.step}</span>
									<h4 className="text-heading-5 mt-10">{p.name}</h4>
									<p className="text-body-text color-gray-600 mt-10">{p.text}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- REVIEWS (hidden in production until real ones exist) ---------- */}
			<HomeReviews />

			{/* ---------- FAQ ---------- */}
			<section className="section-box mt-50">
				<div className="container">
					<div className="row align-items-center">
						<div className="col-lg-5 mb-30">
							<div className="block-video icon-pattern wow animate__animated animate__fadeIn">
								<Image
									src="/assets/imgs/bos/home-faq.webp"
									alt="Talk to us about your project"
									width={1280}
									height={1600}
									className="bdrd-16"
									style={{ width: "100%", height: "auto" }}
								/>
							</div>
						</div>
						<div className="col-lg-7 pl-40">
							<h2 className="text-heading-2 wow animate__animated animate__fadeInUp">
								Questions people ask before starting
							</h2>
							<div className="mt-30 wow animate__animated animate__fadeIn" data-wow-delay=".1s">
								<FaqAccordion items={faqs.slice(0, 5)} />
							</div>
							<div className="mt-30">
								<Link href="/faq" className="btn btn-border hover-up icon-arrow-right mr-15">
									Read all FAQs
								</Link>
								<WhatsAppButton className="btn btn-default hover-up" label="WhatsApp Us" />
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- START YOUR PROJECT (form) ---------- */}
			<StartProject />
		</Layout>
	)
}
