'use client'
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Icon from "@/components/elements/Icon"
import { formatINR } from "@/data/pricing"

const tabs = [
	{
		key: "website", label: "Business website", icon: "globe",
		title: "A website that brings in calls and enquiries",
		text: "Custom designed for your business, fast on phones, and set up to be found on Google.",
		points: ["Click-to-call, WhatsApp, quote and booking forms", "SEO and Google Business Profile setup", "Edit it yourself, no developer needed"],
		goodFor: "clinics, restaurants, coaching institutes, consultants, local services, and businesses replacing an old Wix or WordPress site",
		price: 19999, href: "/services/website-development", cta: "Website development",
		image: "/assets/imgs/bos/service-business-websites.webp", badge: "New enquiry from your site",
	},
	{
		key: "store", label: "Online store", icon: "cart",
		title: "A store you own, without marketplace fees",
		text: "Sell online with a fast storefront, UPI and card checkout, and your own admin dashboard.",
		points: ["Products, stock and orders in one place", "Only standard payment gateway fees", "Your catalogue and customer data stay yours"],
		goodFor: "D2C brands, retailers, boutiques and sellers moving beyond Amazon, Flipkart or Instagram DMs",
		price: 39999, href: "/services/ecommerce", cta: "E-commerce development",
		image: "/assets/imgs/bos/service-ecommerce.webp", badge: "New order received",
	},
	{
		key: "app", label: "Web app or portal", icon: "layout",
		title: "Software that replaces spreadsheets and manual work",
		text: "Customer portals, booking systems, dashboards and internal tools, built around how your business runs.",
		points: ["Logins, roles and secure data", "Turn an AI-built prototype into a real product", "iOS and Android apps in Flutter or React Native"],
		goodFor: "growing teams, startups, distributors and service businesses outgrowing Excel and WhatsApp groups",
		price: 99999, href: "/services/custom-software", cta: "Custom software",
		image: "/assets/imgs/bos/service-custom-software.webp", badge: "Dashboard updated",
	},
	{
		key: "ai", label: "AI & automation", icon: "bot",
		title: "Routine work that runs by itself",
		text: "Instant replies to new leads, automatic reports and AI chatbots, built on the tools you already use.",
		points: ["Every enquiry answered in seconds", "Data synced between your tools", "A free automation audit to find the best first step"],
		goodFor: "businesses spending hours on follow-ups, data entry, reports and repetitive customer questions",
		price: 19999, href: "/services/ai-automation", cta: "AI & automation",
		image: "/assets/imgs/bos/service-ai-automation.webp", badge: "Lead replied in 4 seconds",
	},
]

export default function HomeServicesTabs() {
	const [active, setActive] = useState(tabs[0].key)
	const t = tabs.find((x) => x.key === active)

	return (
		<section className="section-box mt-80">
			<div className="container">
				<div className="row">
					<div className="col-lg-8 mx-auto text-center">
						<span className="tag-1 mb-15">What we build</span>
						<h2 className="text-heading-2">Pick what you need. See how it works.</h2>
					</div>
				</div>

				<div className="bos-tabs mt-40" role="tablist">
					{tabs.map((x) => (
						<button
							key={x.key}
							type="button"
							role="tab"
							aria-selected={active === x.key}
							className={`bos-tab ${active === x.key ? "is-active" : ""}`}
							onClick={() => setActive(x.key)}
						>
							<Icon name={x.icon} size={18} />
							{x.label}
						</button>
					))}
				</div>

				<div className="bos-tab-panel mt-30" role="tabpanel">
					<div className="row align-items-center">
						<div className="col-lg-6">
							<h3 className="text-heading-3 color-gray-900">{t.title}</h3>
							<p className="text-body-lead color-gray-600 mt-15">{t.text}</p>
							<ul className="bos-checks mt-25">
								{t.points.map((p) => (
									<li key={p}><span><Icon name="check" size={14} strokeWidth={3} /></span>{p}</li>
								))}
							</ul>
							<p className="text-body-text color-gray-500 mt-25">
								<strong className="color-gray-900">Good for:</strong> {t.goodFor}
							</p>
							<p className="text-body-text color-gray-500 mt-10">
								Starting from <strong className="color-gray-900">{formatINR(t.price)}</strong>
							</p>
							<div className="mt-30">
								<Link href={t.href} className="btn btn-black mr-15 mb-10">{t.cta}</Link>
								<Link href="/contact" className="btn btn-default mb-10">Start my project</Link>
							</div>
						</div>
						<div className="col-lg-6 mt-30 mt-lg-0">
							<div className="bos-tab-media">
								<Image key={t.image} src={t.image} alt={t.title} width={1200} height={900} sizes="(max-width: 992px) 100vw, 560px" />
								<span className="bos-tab-badge"><Icon name="check" size={14} strokeWidth={3} /> {t.badge}</span>
							</div>
						</div>
					</div>
				</div>

				<div className="text-center mt-40">
					<Link href="/services" className="btn btn-border hover-up icon-arrow-right">See all 15 services</Link>
				</div>
			</div>
		</section>
	)
}
