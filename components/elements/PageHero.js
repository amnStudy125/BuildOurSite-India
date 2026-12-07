import Link from "next/link"

export const PageHero = ({ eyebrow, heading, text, primaryCta, secondaryCta, children }) => (
	<section className="section-box">
		<div className="banner-hero banner-head-image">
			<div className="container">
				<div className="row align-items-center">
					<div className="col-lg-9 mx-auto text-center">
						{eyebrow && (
							<span className="btn btn-tag mb-15">{eyebrow}</span>
						)}
						<h1 className="text-display-3">{heading}</h1>
						{text && (
							<p className="text-body-lead-large color-gray-500 mt-20">{text}</p>
						)}
						{(primaryCta || secondaryCta) && (
							<div className="mt-40">
								{primaryCta && (
									<Link href={primaryCta.href} className="btn btn-default hover-up icon-arrow-right mr-15">
										{primaryCta.label}
									</Link>
								)}
								{secondaryCta && (
									<Link href={secondaryCta.href} className="btn btn-border hover-up">
										{secondaryCta.label}
									</Link>
								)}
							</div>
						)}
						{children}
					</div>
				</div>
			</div>
		</div>
	</section>
)

export default PageHero
