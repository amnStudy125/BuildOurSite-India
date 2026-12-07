/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { services, serviceIcons } from "@/data/services"
import Icon from "@/components/elements/Icon"

// Nav mirrors buildfirstsite.com so both sites feel like one brand.
const Header = ({ handleOpen, headerStyle }) => {
	const [scroll, setScroll] = useState(0)
	useEffect(() => {
		const onScroll = () => setScroll(window.scrollY > 100)
		document.addEventListener("scroll", onScroll)
		return () => document.removeEventListener("scroll", onScroll)
	}, [])

	return (
		<header className={scroll ? `${headerStyle || ""} header sticky-bar stick ` : `${headerStyle || ""} header sticky-bar`}>
			<div className="container">
				<div className="main-header">
					<div className="header-left">
						<div className="header-logo">
							<Link href="/" legacyBehavior>
								<a className="d-flex">
									{/* 727x115 master, so 45px tall = 284px wide. Transparent PNG,
									    which is why it no longer sits in a white box on the cream banner. */}
									<Image
										width={284}
										height={45}
										priority
										style={{ height: "45px", width: "auto", objectFit: "contain" }}
										alt="Build Our Site"
										src={headerStyle ? "/assets/brand/logo-full-white.png" : "/assets/brand/logo-full.png"}
									/>
								</a>
							</Link>
						</div>
						<div className="header-nav">
							<nav className="nav-main-menu d-none d-xl-block">
								<ul className="main-menu">
									<li><Link href="/">Home</Link></li>
									<li><Link href="/about">About</Link></li>

									<li className="has-children">
										<Link href="/services">Services</Link>
										<ul className="sub-menu two-col">
											{services.map((s) => (
												<li key={s.slug}>
													<Link href={`/services/${s.slug}`}>
														<span className="bos-menu-icon"><Icon name={serviceIcons[s.slug]} size={18} /></span>
														{s.navLabel}
													</Link>
												</li>
											))}
										</ul>
									</li>

									<li><Link href="/work">Portfolio</Link></li>
									<li><Link href="/pricing">Pricing</Link></li>
									<li><Link href="/contact">Contact</Link></li>
								</ul>
							</nav>
							<div className="burger-icon burger-icon-white" onClick={handleOpen}>
								<span className="burger-icon-top" /><span className="burger-icon-mid" /><span className="burger-icon-bottom" />
							</div>
						</div>
					</div>
					<div className="header-right">
						<div className="block-signin">
							<Link href="/contact" className="btn btn-default hover-up icon-arrow-right">Get a Quote</Link>
						</div>
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
