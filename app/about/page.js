import Image from "next/image"
import Link from "next/link"
import Layout from "@/components/layout/Layout"
import Icon from "@/components/elements/Icon"
import StartProject from "@/components/sections/StartProject"
import { site } from "@/data/site"
import { values } from "@/data/content"
import { projects } from "@/data/portfolio"

export const metadata = {
	title: "About Us — A Bengaluru Team Building Websites, Software & AI",
	description:
		"Build Our Site is a Bengaluru-based team that designs, builds and supports websites, online stores, custom software and AI automation for businesses across India.",
	alternates: { canonical: "/about" },
}

const steps = [
	{ icon: "phone", title: "A short call", text: "You tell us what the business does and what you need. We ask the questions that decide scope and budget." },
	{ icon: "palette", title: "A free homepage design", text: "After the call we design your homepage with your real name and services, so you judge our work before paying anything." },
	{ icon: "fileCheck", title: "A written plan and estimate", text: "Scope, timeline and cost, phase by phase. The price only changes if the scope does." },
	{ icon: "key", title: "Build, launch and hand over", text: "You follow progress on a live link, then receive the code, domain and hosting in your name. SEO and support continue after launch." },
]

const whatWeDo = [
	{ icon: "globe", title: "Websites", text: "Business websites and landing pages that load fast on phones and are set up to be found on Google." },
	{ icon: "cart", title: "Online stores", text: "Stores you own, with UPI and card checkout and your own admin dashboard." },
	{ icon: "layout", title: "Custom software", text: "Portals, booking systems, dashboards and internal tools that replace spreadsheets and WhatsApp groups." },
	{ icon: "bot", title: "AI & automation", text: "WhatsApp automation, AI chatbots and automatic follow-ups built on the tools you already use." },
	{ icon: "search", title: "SEO & AI search", text: "Technical SEO, Google Business Profile and content, so customers and AI assistants can find you." },
	{ icon: "heart", title: "Care & support", text: "Updates, backups, monitoring and small changes after launch. We don't disappear at go-live." },
]

export default function AboutPage() {
	const clientWork = projects.filter((p) => !p.concept)

	return (
		<Layout>
			{/* ---------- HERO ---------- */}
			<section className="section-box">
				<div className="banner-hero banner-1">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-lg-7">
								<span className="tag-dot mb-15">About Us</span>
								<h1 className="text-display-3">
									One team for your website, software and
									<span className="color-green-900"> everything after launch.</span>
								</h1>
								<p className="text-body-lead-large color-gray-500 mt-40 pr-40">
									Build Our Site is a Bengaluru-based team that designs, builds and supports
									websites, online stores, custom software and AI automation for businesses
									across India.
								</p>
								<div className="mt-40">
									<Link href="/contact" className="btn btn-black mr-15 mb-10">Start my project</Link>
									<Link href="/work" className="btn btn-default mb-10">See our work</Link>
								</div>
							</div>
							<div className="col-lg-5 d-none d-lg-block">
								<div className="banner-imgs">
									<Image
										src="/assets/imgs/bos/hero-about.webp"
										alt="The Build Our Site team at work in Bengaluru"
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

			{/* ---------- STORY ---------- */}
			<section className="section-box mt-50">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto">
							<h2 className="text-heading-2">Why we exist</h2>
							<p className="text-body-lead-large color-gray-600 mt-25">
								Many Indian businesses still run on phone calls, paper registers and WhatsApp
								messages. Going digital shouldn&apos;t mean hiring five different vendors.
							</p>
							<p className="text-body-lead color-gray-600 mt-25">
								Most businesses end up with a website from one company, billing software from
								another and a marketing agency somewhere else, and nothing talks to anything.
								Every handover loses something. We do the design, the build, the SEO and the
								support as one team, so there is one plan and one place to call.
							</p>
							<p className="text-body-lead color-gray-600 mt-25">
								We keep the starting price accessible on purpose. A clinic or restaurant that
								begins with a ₹19,999 website and grows into online booking, WhatsApp automation
								and custom software over a few years is a better outcome for everyone than a
								project that never starts because the first quote was too high.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- WHAT WE DO ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<span className="tag-1 mb-15">What we do</span>
							<h2 className="text-heading-2">From design to SEO, under one roof</h2>
						</div>
					</div>
					<div className="bos-feature-grid mt-50">
						{whatWeDo.map((f) => (
							<div className="bos-feature" key={f.title}>
								<span className="bos-feature-icon"><Icon name={f.icon} size={26} /></span>
								<h3 className="text-heading-6 color-gray-900">{f.title}</h3>
								<p className="text-body-text color-gray-600">{f.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- HOW WE WORK ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<span className="tag-1 mb-15">How we work</span>
							<h2 className="text-heading-2">You see the design before you pay</h2>
						</div>
					</div>
					<div className="bos-steps mt-50">
						{steps.map((st, i) => (
							<div className="bos-step" key={st.title}>
								<span className="bos-step-num">{i + 1}</span>
								<h3 className="text-heading-6 color-gray-900">{st.title}</h3>
								<p className="text-body-text color-gray-600">{st.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* ---------- PROOF ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="bos-tab-panel">
						<div className="row align-items-center">
							<div className="col-lg-5 mb-30 mb-lg-0">
								<h2 className="text-heading-3">Work you can open and check</h2>
								<p className="text-body-lead color-gray-600 mt-15">
									We&apos;d rather show live sites than make claims. These are running right now.
								</p>
								<Link href="/work" className="btn btn-black mt-20">See the full portfolio</Link>
							</div>
							<div className="col-lg-7">
								<div className="bos-ind-grid">
									{clientWork.map((p) => (
										<Link href={`/work/${p.slug}`} className="bos-ind" key={p.slug}>
											<span className="bos-ind-icon">{p.initials}</span>
											<span className="bos-ind-name">
												{p.name}
												<small className="d-block color-gray-500">{p.categoryLabel}</small>
											</span>
										</Link>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- VALUES ---------- */}
			<section className="section-box mt-80">
				<div className="container">
					<div className="row">
						<div className="col-lg-8 mx-auto text-center">
							<h2 className="text-heading-2">What we hold to</h2>
						</div>
					</div>
					<div className="bos-feature-grid mt-50">
						{values.map((v) => (
							<div className="bos-feature" key={v.name}>
								<h3 className="text-heading-6 color-gray-900">{v.name}</h3>
								<p className="text-body-text color-gray-600">{v.text}</p>
							</div>
						))}
						<div className="bos-feature bos-feature-dark">
							<h3 className="text-heading-6">Based in {site.address.city}. Working across India.</h3>
							<p className="text-body-text">
								Delhi, Mumbai, Chennai, Surat or anywhere else — calls, WhatsApp and a live
								progress link keep you in the loop wherever you are.
							</p>
						</div>
					</div>
				</div>
			</section>

			<StartProject />
		</Layout>
	)
}
