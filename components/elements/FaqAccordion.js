'use client'
import { useState } from "react"

export const FaqAccordion = ({ items = [] }) => {
	const [open, setOpen] = useState(0)

	return (
		<div className="accordion" id="faq-accordion">
			{items.map((item, i) => (
				<div className="accordion-item mb-15 box-shadow-2 border-radius-10" key={item.q}>
					<h5 className="accordion-header">
						<button
							type="button"
							className={`accordion-button ${open === i ? "" : "collapsed"}`}
							onClick={() => setOpen(open === i ? -1 : i)}
							aria-expanded={open === i}
						>
							{item.q}
						</button>
					</h5>
					<div className={`accordion-collapse ${open === i ? "show" : "collapse"}`}>
						<div className="accordion-body text-body-text color-gray-600">{item.a}</div>
					</div>
				</div>
			))}
		</div>
	)
}

export default FaqAccordion
