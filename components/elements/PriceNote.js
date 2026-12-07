import { priceDisclaimer, thirdPartyCosts } from "@/data/site"

export const PriceNote = ({ withThirdParty = false, className = "" }) => (
	<div className={`mt-30 ${className}`}>
		<p className="text-body-text-md color-gray-500">{priceDisclaimer}</p>
		{withThirdParty && (
			<p className="text-body-text-md color-gray-500 mt-10">
				Charged separately by third parties: {thirdPartyCosts.join(", ").toLowerCase()}.
			</p>
		)}
	</div>
)

export default PriceNote
