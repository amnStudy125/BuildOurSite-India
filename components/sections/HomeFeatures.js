import Icon from "@/components/elements/Icon"

const features = [
	{ icon: "palette", title: "Free homepage design first", text: "We design your homepage with your real name and services, so you judge the work before you pay anything." },
	{ icon: "fileCheck", title: "Written estimate before you commit", text: "Scope, timeline and cost, phase by phase, after a short call. It only changes if the scope does." },
	{ icon: "key", title: "You own the code", text: "Code, domain and hosting in your name. No lock-in, no platform fees, nothing held back." },
	{ icon: "user", title: "One team, start to finish", text: "Design, development, SEO and support from the same team. No hand-offs between agencies, and no chasing three vendors." },
	{ icon: "search", title: "Built for Google and AI search", text: "Page speed, schema, sitemap and metadata wired in from day one, not bolted on later." },
	{ icon: "phone", title: "Made for phones first", text: "Most Indian customers arrive on a mobile. Every layout is designed and tested for that screen first." },
]

export default function HomeFeatures() {
	return (
		<section className="section-box mt-80">
			<div className="container">
				<div className="row">
					<div className="col-lg-8 mx-auto text-center">
						<span className="tag-1 mb-15">Why Build Our Site</span>
						<h2 className="text-heading-2">Technology that works for your business.</h2>
						<p className="text-body-lead-large color-gray-500 mt-20">
							Not a brochure site that sits there looking pretty. Every project is built to load fast,
							be found, and bring in enquiries.
						</p>
					</div>
				</div>
				<div className="bos-feature-grid mt-50">
					{features.map((f) => (
						<div className="bos-feature" key={f.title}>
							<span className="bos-feature-icon"><Icon name={f.icon} size={26} /></span>
							<h3 className="text-heading-6 color-gray-900">{f.title}</h3>
							<p className="text-body-text color-gray-600">{f.text}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
