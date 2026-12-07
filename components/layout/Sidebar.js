'use client'
import Link from "next/link"
import { useState } from "react"
import PerfectScrollbar from 'react-perfect-scrollbar'
import 'react-perfect-scrollbar/dist/css/styles.css'
import { services } from "@/data/services"
import { industries } from "@/data/industries"
import { site, whatsappLink, telLink } from "@/data/site"

const Sidebar = ({ openClass }) => {
	const [isActive, setIsActive] = useState({ status: false, key: "" })

	const handleToggle = (key) => {
		if (isActive.key === key) setIsActive({ status: false, key: "" })
		else setIsActive({ status: true, key })
	}

	return (
		<div className={`mobile-header-active mobile-header-wrapper-style perfect-scrollbar ${openClass}`}>
			<PerfectScrollbar className="mobile-header-wrapper-inner">
				<div className="mobile-header-top">
					<div className="user-account">
						<div className="content">
							<h6 className="user-name">{site.name}</h6>
							<p className="font-xs text-muted">{site.tagline}</p>
						</div>
					</div>
				</div>
				<div className="mobile-header-content-area">
					<div className="perfect-scroll">
						<div className="mobile-menu-wrap mobile-header-border">
							<nav>
								<ul className="mobile-menu font-heading">
									<li><Link href="/">Home</Link></li>
									<li><Link href="/about">About</Link></li>

									<li className={isActive.key == 1 ? "has-children active" : "has-children"}>
										<span onClick={() => handleToggle(1)} className="menu-expand"><i className="fi-rr-angle-small-down"></i></span>
										<Link href="/services">Services</Link>
										<ul className={isActive.key == 1 ? "sub-menu d-block" : "sub-menu d-none"}>
											{services.map((s) => (
												<li key={s.slug}>
													<Link href={`/services/${s.slug}`} className="closer">{s.navLabel}</Link>
												</li>
											))}
										</ul>
									</li>

									<li className={isActive.key == 2 ? "has-children active" : "has-children"}>
										<span onClick={() => handleToggle(2)} className="menu-expand"><i className="fi-rr-angle-small-down"></i></span>
										<Link href="/industries">Industries</Link>
										<ul className={isActive.key == 2 ? "sub-menu d-block" : "sub-menu d-none"}>
											{industries.slice(0, 12).map((i) => (
												<li key={i.slug}>
													<Link href="/industries" className="closer">{i.name}</Link>
												</li>
											))}
										</ul>
									</li>

									<li><Link href="/work">Portfolio</Link></li>
									<li><Link href="/pricing">Pricing</Link></li>
									<li><Link href="/contact">Contact</Link></li>

									<li className={isActive.key == 3 ? "has-children active" : "has-children"}>
										<span onClick={() => handleToggle(3)} className="menu-expand"><i className="fi-rr-angle-small-down"></i></span>
										<Link href="/solutions">More</Link>
										<ul className={isActive.key == 3 ? "sub-menu d-block" : "sub-menu d-none"}>
											<li><Link href="/solutions" className="closer">Solutions</Link></li>
											<li><Link href="/process" className="closer">Process</Link></li>
											<li><Link href="/technology" className="closer">Technology</Link></li>
											<li><Link href="/faq" className="closer">FAQ</Link></li>
										</ul>
									</li>
								</ul>
							</nav>
						</div>
						<div className="mobile-account">
							<h6 className="mb-10">Talk to us</h6>
							<ul className="mobile-menu font-heading">
								{telLink() && <li><a href={telLink()}>{site.phone}</a></li>}
								<li><a href={`mailto:${site.email}`}>{site.email}</a></li>
								{whatsappLink() && (
									<li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
								)}
							</ul>
						</div>
						<div className="site-copyright color-gray-400">
							© {new Date().getFullYear()} {site.name}. {site.tagline}
						</div>
					</div>
				</div>
			</PerfectScrollbar>
		</div>
	)
}

export default Sidebar
