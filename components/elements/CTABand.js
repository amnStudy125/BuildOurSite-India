import Link from "next/link"
import { whatsappLink } from "@/data/site"
import WhatsAppButton from "@/components/elements/WhatsAppButton"

export const CTABand = ({
	heading = "Have an Idea? Let's Build It.",
	text = "Whether you need a website, an online store, custom software, an AI solution or automation, we'll help you work out what to build and how to build it.",
	primaryLabel = "Start Your Project",
	primaryHref = "/contact",
}) => (
	<section className="section-box mt-80 mb-50">
		<div className="container">
			<div className="box-newsletter bg-gray-100 border-radius-10 pt-60 pb-60 pl-40 pr-40 text-center">
				<h2 className="text-heading-2">{heading}</h2>
				<p className="text-body-lead-large color-gray-500 mt-20 mx-auto" style={{ maxWidth: "720px" }}>
					{text}
				</p>
				<div className="mt-40">
					<Link href={primaryHref} className="btn btn-default hover-up icon-arrow-right mr-15">
						{primaryLabel}
					</Link>
					<WhatsAppButton className="btn btn-border hover-up" label="WhatsApp Us" />
				</div>
			</div>
		</div>
	</section>
)

export default CTABand
