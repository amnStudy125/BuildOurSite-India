import LegalPage from "@/components/elements/LegalPage"

export const metadata = {
	title: "Privacy Policy",
	description: "How Build Our Site collects, uses and protects your personal information.",
	alternates: { canonical: "/privacy-policy" },
}

const sections = [
	{
		heading: "What this policy covers",
		paragraphs: [
			"This policy explains what personal information Build Our Site collects through buildoursite.in, why we collect it and what we do with it. It applies to visitors to this website and to people who contact us about a project.",
		],
	},
	{
		heading: "Information we collect",
		bullets: [
			"Details you give us in a form, email, call or WhatsApp message: your name, business name, email address, phone number and whatever you tell us about your project.",
			"Basic usage information: pages visited, approximate location (city level), device and browser type, collected through analytics tools when they are enabled.",
			"Project information you share once we start working together, such as content, logins to third-party services and business documents.",
		],
	},
	{
		heading: "How we use it",
		bullets: [
			"To reply to your enquiry and prepare a design, plan or estimate.",
			"To deliver and support the work you have hired us for.",
			"To send invoices and keep the records we are required to keep.",
			"To understand how the website is used so we can improve it.",
		],
		paragraphs: ["We do not sell your personal information, and we do not send marketing messages unless you have asked for them."],
	},
	{
		heading: "Who we share it with",
		paragraphs: [
			"We share information only with service providers that help us run the business, and only as far as they need it. These include our form delivery, email, website hosting, image hosting, analytics and payment providers. We may also disclose information where the law requires it.",
		],
	},
	{
		heading: "Cookies and analytics",
		paragraphs: [
			"This website uses a small number of cookies needed for it to work. If analytics are enabled, they use cookies to count visits and understand which pages are useful. You can block cookies in your browser settings; the site will still work.",
		],
	},
	{
		heading: "How long we keep it",
		paragraphs: [
			"Enquiries that do not become projects are kept for up to 24 months. Client and billing records are kept for as long as tax and accounting law requires. You can ask us to delete your information sooner, and we will unless we are legally required to keep it.",
		],
	},
	{
		heading: "Your rights",
		paragraphs: [
			"You can ask us for a copy of the personal information we hold about you, ask us to correct it, ask us to delete it, or withdraw consent you have given. Email us and we will respond within a reasonable time. These rights are in line with India's Digital Personal Data Protection Act, 2023.",
		],
	},
	{
		heading: "Security",
		paragraphs: [
			"We use reasonable technical and organisational measures to protect your information, including encrypted connections and restricted access. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
		],
	},
	{
		heading: "Changes to this policy",
		paragraphs: ["If we change this policy we will update this page and the date at the top."],
	},
]

export default function Page() {
	return (
		<LegalPage
			heading="Privacy Policy"
			intro="What we collect, why we collect it, and the choices you have."
			updated="14 November 2026"
			sections={sections}
		/>
	)
}
