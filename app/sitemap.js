import { site } from "@/data/site"
import { services } from "@/data/services"
import { projects } from "@/data/portfolio"

const staticRoutes = [
	{ path: "", priority: 1.0 },
	{ path: "/services", priority: 0.9 },
	{ path: "/pricing", priority: 0.9 },
	{ path: "/industries", priority: 0.8 },
	{ path: "/solutions", priority: 0.8 },
	{ path: "/work", priority: 0.6 },
	{ path: "/about", priority: 0.6 },
	{ path: "/process", priority: 0.6 },
	{ path: "/technology", priority: 0.5 },
	{ path: "/faq", priority: 0.7 },
	{ path: "/contact", priority: 0.9 },
	{ path: "/privacy-policy", priority: 0.2 },
	{ path: "/terms", priority: 0.2 },
	{ path: "/refund-policy", priority: 0.2 },
]

export default function sitemap() {
	const now = new Date()

	return [
		...staticRoutes.map((r) => ({
			url: `${site.url}${r.path}`,
			lastModified: now,
			changeFrequency: "monthly",
			priority: r.priority,
		})),
		...services.map((s) => ({
			url: `${site.url}/services/${s.slug}`,
			lastModified: now,
			changeFrequency: "monthly",
			priority: 0.8,
		})),
		...projects.map((p) => ({
			url: `${site.url}/work/${p.slug}`,
			lastModified: now,
			changeFrequency: "monthly",
			priority: 0.7,
		})),
	]
}
