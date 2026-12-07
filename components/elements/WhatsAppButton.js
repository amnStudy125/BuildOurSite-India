import { whatsappLink } from "@/data/site"

// Renders nothing while the WhatsApp number is still a placeholder, so the
// live site never ships a wa.me link that goes nowhere. Once the real number
// is in data/site.js, every one of these appears automatically.
export default function WhatsAppButton({
	className = "btn btn-border hover-up",
	label = "WhatsApp Us",
	message,
}) {
	const href = message ? whatsappLink(message) : whatsappLink()
	if (!href) return null

	return (
		<a href={href} target="_blank" rel="noopener noreferrer" className={className}>
			{label}
		</a>
	)
}
