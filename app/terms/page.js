import LegalPage from "@/components/elements/LegalPage"

export const metadata = {
	title: "Terms & Conditions",
	description: "The terms that apply when you use buildoursite.in or hire Build Our Site for a project.",
	alternates: { canonical: "/terms" },
}

const sections = [
	{
		heading: "About these terms",
		paragraphs: [
			"These terms apply to your use of buildoursite.in and to work you hire Build Our Site to do. For each project we also send a written estimate or agreement covering scope, timeline and price. Where that document and these terms differ, the project document applies.",
		],
	},
	{
		heading: "Estimates and scope",
		bullets: [
			"Prices on this website are starting prices. Your price is set in a written estimate after we understand the project.",
			"The estimate lists what is included. Work outside that list is a change of scope and is quoted separately before we do it.",
			"Estimates are valid for 30 days unless stated otherwise.",
		],
	},
	{
		heading: "Free homepage design",
		paragraphs: [
			"After a short call we may prepare a homepage design at no charge so you can judge our work. The design remains ours until you engage us for the project. You are under no obligation to proceed.",
		],
	},
	{
		heading: "Payment",
		bullets: [
			"Projects are billed in milestones set out in the estimate, usually an advance before work starts and the balance at agreed stages.",
			"Prices are in Indian rupees. GST is added where applicable.",
			"Third-party costs such as domain names, hosting, payment gateway fees, SMS or WhatsApp charges, paid plugins and stock assets are paid by you and are not included unless the estimate says so.",
			"Work may pause if an invoice is overdue.",
		],
	},
	{
		heading: "What we need from you",
		paragraphs: [
			"Timelines depend on receiving content, feedback, approvals and access on time. You confirm that you have the right to use the text, images, logos and other material you give us.",
		],
	},
	{
		heading: "Ownership",
		paragraphs: [
			"Once the project is paid in full, you own the website or software we built for you, including its code and design. Domain names and hosting accounts are registered in your name wherever possible. Third-party and open-source components stay under their own licences. We may show the finished work in our portfolio unless you ask us in writing not to.",
		],
	},
	{
		heading: "Support and maintenance",
		paragraphs: [
			"Each project includes the post-launch support period stated in its estimate. After that, updates, backups, monitoring and changes are available under an optional care plan or at an agreed rate.",
		],
	},
	{
		heading: "Results",
		paragraphs: [
			"We build to recognised good practice for speed, security and search visibility. We cannot guarantee specific search rankings, traffic, leads or revenue, because these depend on factors outside our control.",
		],
	},
	{
		heading: "Liability",
		paragraphs: [
			"To the extent the law allows, our total liability for any claim relating to a project is limited to the amount you paid us for that project. We are not liable for indirect losses, lost profit, or failures of third-party services such as hosting, payment gateways or messaging providers.",
		],
	},
	{
		heading: "Ending a project",
		paragraphs: [
			"Either of us may end a project with written notice. Work completed up to that point is payable, and refunds are handled under our Refund Policy.",
		],
	},
	{
		heading: "Governing law",
		paragraphs: [
			"These terms are governed by the laws of India. Disputes are subject to the courts of Bengaluru, Karnataka.",
		],
	},
]

export default function Page() {
	return (
		<LegalPage
			heading="Terms & Conditions"
			intro="The terms for using this website and for working with us."
			updated="14 November 2026"
			sections={sections}
		/>
	)
}
