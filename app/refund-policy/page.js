import LegalPage from "@/components/elements/LegalPage"

export const metadata = {
	title: "Refund Policy",
	description: "When payments to Build Our Site can be refunded, and how to ask for a refund.",
	alternates: { canonical: "/refund-policy" },
}

const sections = [
	{
		heading: "The short version",
		paragraphs: [
			"You see a homepage design before you pay anything, and projects are billed in milestones. That means you only pay for work as it moves forward, and the cases where a refund is needed are few.",
		],
	},
	{
		heading: "Before work starts",
		paragraphs: [
			"If you cancel after paying an advance but before we have started work on the project, we refund the advance in full.",
		],
	},
	{
		heading: "After work has started",
		bullets: [
			"Completed milestones are not refundable, because the work has been done and delivered.",
			"If you cancel partway through a milestone, we charge for the work completed up to that date and refund any remaining balance of what you have paid.",
			"If we are unable to deliver what the written estimate promised, we refund the amount paid for the part that was not delivered.",
		],
	},
	{
		heading: "What cannot be refunded",
		bullets: [
			"Third-party costs already paid on your behalf: domain names, hosting, paid plugins or themes, stock assets, payment gateway or messaging charges.",
			"Monthly care, SEO or maintenance plans for a month that has already started. You can cancel future months at any time.",
			"Work delayed or abandoned because content, feedback or approvals were not provided.",
		],
	},
	{
		heading: "How to ask for a refund",
		paragraphs: [
			"Email us with your name, the project and the reason. We reply within 2 working days. Approved refunds are sent to the original payment method within 7 to 10 working days.",
		],
	},
]

export default function Page() {
	return (
		<LegalPage
			heading="Refund Policy"
			intro="When a payment can be refunded, and how to ask."
			updated="14 November 2026"
			sections={sections}
		/>
	)
}
