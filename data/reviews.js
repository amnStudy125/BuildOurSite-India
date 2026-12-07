// Client reviews.
//
// Everything here is SAMPLE TEXT for layout purposes. `sample: true` entries are
// never shown on the production site — the homepage section only renders them in
// local development. Replace each one with a real review (and set sample: false)
// and it goes live automatically.
export const reviews = [
	{
		sample: true,
		name: "Sample Client",
		business: "Dental Clinic · Bengaluru",
		text: "Sample review text. A real client quote about the clinic website and online appointment booking goes here.",
	},
	{
		sample: true,
		name: "Sample Client",
		business: "Restaurant · Chennai",
		text: "Sample review text. A real client quote about the restaurant site, QR menu and WhatsApp ordering goes here.",
	},
	{
		sample: true,
		name: "Sample Client",
		business: "Online Store · Surat",
		text: "Sample review text. A real client quote about the online store, checkout and admin dashboard goes here.",
	},
]

const isProd = process.env.NODE_ENV === "production"

// Real reviews always show. Sample ones only show in development.
export const visibleReviews = () => reviews.filter((r) => !r.sample || !isProd)
export const hasOnlySamples = () => reviews.every((r) => r.sample)
