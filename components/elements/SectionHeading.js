export const SectionHeading = ({ eyebrow, heading, text, align = "center", maxWidth = "760px" }) => (
	<div className={`row ${align === "center" ? "text-center" : ""}`}>
		<div className={align === "center" ? "col-lg-9 mx-auto" : "col-lg-8"}>
			{eyebrow && <span className="btn btn-tag mb-15">{eyebrow}</span>}
			<h2 className="text-heading-2">{heading}</h2>
			{text && (
				<p
					className="text-body-lead-large color-gray-500 mt-20"
					style={{ maxWidth, margin: align === "center" ? "20px auto 0" : undefined }}
				>
					{text}
				</p>
			)}
		</div>
	</div>
)

export default SectionHeading
