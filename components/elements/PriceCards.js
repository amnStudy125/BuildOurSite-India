import Link from "next/link"
import { formatINR } from "@/data/pricing"

// Uses the template's real pricing markup: .block-pricing > .box-pricing-item
// with .list-package-feature (which only styles inside .block-pricing).
export const PriceCards = ({ packages = [], cta = "Get a Quote", href = "/contact", cols = 4 }) => {
	const colClass = cols === 3 ? "col-lg-4 col-md-6" : "col-lg-3 col-md-6"

	return (
		<div className="block-pricing mt-50">
			<div className="row">
				{packages.map((p, i) => (
					<div
						className={`${colClass} wow animate__animated animate__fadeInUp`}
						data-wow-delay={`.${(i % 4) + 1}s`}
						key={p.name}
					>
						<div className={`box-pricing-item ${p.popular ? "active" : ""}`}>
							<div className="box-info-price">
								<span className="text-heading-3 for-month display-month">
									{formatINR(p.price)}
									{p.suffix || ""}
								</span>
								<span className="text-month for-month text-body-small color-gray-400 display-month">
									{p.period || " starting from"}
								</span>
							</div>
							<div className="line-bd-bottom">
								<h4 className="text-heading-5 mb-15">{p.name}</h4>
								{p.text && <p className="text-body-small color-gray-400">{p.text}</p>}
							</div>
							<ul className="list-package-feature">
								{(p.features || []).map((f) => (
									<li key={f}>{f}</li>
								))}
							</ul>
							<div>
								<Link
									href={href}
									className="btn btn-black-border text-body-lead icon-arrow-right"
								>
									{p.cta || cta}
								</Link>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default PriceCards
