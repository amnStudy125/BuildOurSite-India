/* eslint-disable @next/next/no-img-element */
import Image from 'next/image'
import Link from "next/link"
import { site, whatsappLink, telLink } from "@/data/site"
import { solutions } from "@/data/content"

const footerServices = [
	{ name: "Websites", href: "/services/website-development" },
	{ name: "E-commerce", href: "/services/ecommerce" },
	{ name: "Custom Software", href: "/services/custom-software" },
	{ name: "AI Solutions", href: "/services/ai" },
	{ name: "Automation", href: "/services/ai-automation" },
	{ name: "SEO", href: "/services/seo" },
]

const footerCompany = [
	{ name: "About", href: "/about" },
	{ name: "Portfolio", href: "/work" },
	{ name: "Pricing", href: "/pricing" },
	{ name: "Process", href: "/process" },
	{ name: "Technology", href: "/technology" },
	{ name: "Contact", href: "/contact" },
	{ name: "FAQ", href: "/faq" },
]

const footerLegal = [
	{ name: "Privacy Policy", href: "/privacy-policy" },
	{ name: "Terms & Conditions", href: "/terms" },
	{ name: "Refund Policy", href: "/refund-policy" },
]

const Footer = () => {
	return (
		<footer className="footer mt-50">
			<div className="container">
				<div className="footer-top">
					<div className="row align-items-center">
						<div className="col-md-4 col-sm-6 text-center text-md-start">
							<Link href="/" legacyBehavior>
								<Image
									src="/assets/brand/logo-full.png"
									alt={site.name}
									width={303}
									height={48}
									style={{ height: "48px", width: "auto", objectFit: "contain" }}
								/>
							</Link>
						</div>
						<div className="col-md-8 col-sm-6 text-center text-md-end">
							<span className="color-gray-900 text-heading-6 mr-30 text-mb-sm-20">Ready to build something?</span>
							<Link href="/contact" className="btn btn-square">Start Your Project</Link>
						</div>
					</div>
				</div>

				<div className="footer-cols">
					<div className="footer-col">
						<h4 className="text-heading-5">{site.name}</h4>
						<div className="mt-20 text-body-text color-gray-600 mb-20">{site.tagline}</div>
						<div className="text-body-text color-gray-600 mb-20">
							Build better digital experiences for your business.
						</div>
						{telLink() && (
							<div className="text-body-text color-gray-600">
								<a href={telLink()}>{site.phone}</a>
							</div>
						)}
						<div className="text-body-text color-gray-600">
							<a href={`mailto:${site.email}`}>{site.email}</a>
						</div>
						{whatsappLink() && (
							<div className="text-body-text color-gray-600">
								<a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
							</div>
						)}
					</div>

					<div className="footer-col">
						<h4 className="text-heading-5">Services</h4>
						<ul className="menu-footer mt-20">
							{footerServices.map((l) => (
								<li key={l.href}><Link href={l.href}>{l.name}</Link></li>
							))}
						</ul>
					</div>

					<div className="footer-col">
						<h4 className="text-heading-5">Solutions</h4>
						<ul className="menu-footer mt-20">
							{solutions.slice(0, 5).map((s) => (
								<li key={s.slug}><Link href="/solutions">{s.name}</Link></li>
							))}
						</ul>
					</div>

					<div className="footer-col">
						<h4 className="text-heading-5">Company</h4>
						<ul className="menu-footer mt-20">
							{footerCompany.map((l) => (
								<li key={l.href}><Link href={l.href}>{l.name}</Link></li>
							))}
						</ul>
					</div>

					<div className="footer-col">
						<h4 className="text-heading-5">Legal</h4>
						<ul className="menu-footer mt-20">
							{footerLegal.map((l) => (
								<li key={l.href}><Link href={l.href}>{l.name}</Link></li>
							))}
						</ul>
					</div>
				</div>

				<div className="footer-bottom mt-50 box-shadow-2 pt-30 pb-30">
					<div className="row">
						<div className="col-lg-6 col-md-12 text-center text-lg-start">
							<span className="color-gray-500 text-body-lead">
								© {new Date().getFullYear()} {site.legalName}. All rights reserved.
							</span>
						</div>
						<div className="col-lg-6 col-md-12 text-center text-lg-end">
							<span className="color-gray-500 text-body-lead">{site.positioning}</span>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
