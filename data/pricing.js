// Pricing page tiers, add-ons and the commercial ladder.
// Every price rendered anywhere on the site should trace back to here or data/services.js.

export const formatINR = (n) => "₹" + Number(n).toLocaleString("en-IN")

export const tiers = [
    {
        name: "Launch",
        price: 19999,
        text: "For businesses that need their first professional website.",
        features: [
            "Up to 5 pages",
            "Responsive design",
            "Contact form",
            "WhatsApp integration",
            "Basic SEO",
            "Analytics",
            "Deployment",
        ],
        cta: "Get a Quote",
    },
    {
        name: "Growth",
        price: 39999,
        popular: true,
        text: "For businesses ready to build a stronger online presence.",
        features: [
            "Up to 10 pages",
            "Custom design",
            "Advanced SEO foundation",
            "CMS",
            "Blog",
            "Analytics",
            "Google Search Console",
            "Performance optimisation",
        ],
        cta: "Get a Quote",
    },
    {
        name: "Business",
        price: 69999,
        text: "For established businesses that need depth and polish.",
        features: [
            "Up to 20 pages",
            "Premium UI/UX",
            "CMS",
            "Advanced SEO",
            "Integrations",
            "Conversion optimisation",
            "Analytics",
            "Advanced deployment",
        ],
        cta: "Get a Quote",
    },
    {
        name: "Custom",
        price: 99999,
        suffix: "+",
        text: "For software, e-commerce, AI and custom applications.",
        features: [
            "Custom functionality",
            "Database",
            "Authentication",
            "APIs",
            "Dashboards",
            "AI",
            "Automation",
            "Payments",
            "Third-party integrations",
        ],
        cta: "Talk to Us",
    },
]

export const addons = [
    { name: "Extra page", price: 1500 },
    { name: "Blog / CMS", price: 7500 },
    { name: "WhatsApp integration", price: 3999 },
    { name: "Payment gateway", price: 7500 },
    { name: "Booking system", price: 9999 },
    { name: "Basic chatbot", price: 9999 },
    { name: "AI chatbot", price: 14999, suffix: "+" },
    { name: "AI automation", price: 19999, suffix: "+" },
    { name: "Advanced SEO", price: 14999, suffix: "+" },
    { name: "E-commerce", price: 39999, suffix: "+" },
    { name: "Custom API integration", price: 9999, suffix: "+" },
    { name: "Admin dashboard", price: 19999, suffix: "+" },
    { name: "Custom software", price: 99999, suffix: "+" },
    { name: "Mobile app", price: 149999, suffix: "+" },
]

// The commercial ladder — how a customer grows with us.
export const ladder = [
    { stage: "Entry", name: "Landing page", price: 9999, href: "/services/landing-pages" },
    { stage: "Starter", name: "Business website", price: 19999, href: "/services/website-development" },
    { stage: "Growth", name: "Professional website", price: 39999, href: "/services/website-development" },
    { stage: "Premium", name: "Advanced website", price: 69999, href: "/services/website-development" },
    { stage: "Commerce", name: "E-commerce store", price: 39999, suffix: "+", href: "/services/ecommerce" },
    { stage: "Automation", name: "AI & automation", price: 19999, suffix: "+", href: "/services/ai-automation" },
    { stage: "Software", name: "Custom software", price: 99999, suffix: "+", href: "/services/custom-software" },
    { stage: "Product", name: "Web application / SaaS", price: 149999, suffix: "+", href: "/services/web-applications" },
]
