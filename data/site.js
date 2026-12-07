// Single source of truth for brand + contact details.
// Based in Bengaluru. Street address, GSTIN and social links still to be added.

export const site = {
    name: "Build Our Site",
    legalName: "Build Our Site",
    tagline: "Websites. Software. AI. Automation.",
    positioning: "Websites → Software → AI → Automation → Growth",
    primaryStatement:
        "We build websites, software and AI-powered digital solutions for modern Indian businesses.",
    supportingStatement:
        "From your first website to custom software, AI automation and digital growth — we design, build and support the technology your business needs to grow.",
    description:
        "Build Our Site is a software and digital development company helping Indian businesses build, launch and improve their digital presence.",
    url: "https://buildoursite.in",
    locale: "en_IN",
    country: "India",
    currency: "INR",

    phone: "+91 99006 04665",
    whatsapp: "919900604665", // digits only, used in wa.me links
    email: "hello@buildoursite.in",
    address: {
        street: "",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "",
        country: "IN",
    },

    social: {
        linkedin: "",
        instagram: "",
        x: "",
        youtube: "",
    },
}

// Returns null while the number is still a placeholder, so CTAs can hide
// themselves rather than rendering a wa.me link that goes nowhere.
// Delete PLACEHOLDER_WHATSAPP once the real number is in.
const PLACEHOLDER_WHATSAPP = "910000000000"

export const hasWhatsapp = () =>
    Boolean(site.whatsapp) && site.whatsapp !== PLACEHOLDER_WHATSAPP

export const whatsappLink = (message = "Hi, I'd like to discuss a project.") =>
    hasWhatsapp()
        ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
        : null

// Same idea for the phone number.
const PLACEHOLDER_PHONE = "+91 00000 00000"

export const hasPhone = () => Boolean(site.phone) && site.phone !== PLACEHOLDER_PHONE

export const telLink = () =>
    hasPhone() ? `tel:${site.phone.replace(/\s/g, "")}` : null

export const trustCards = [
    {
        title: "Fast & Modern",
        text: "Built on Next.js and optimised for speed, so your pages load before visitors lose patience.",
        icon: "fi-rr-rocket-lunch",
    },
    {
        title: "Mobile First",
        text: "Most Indian customers arrive on a phone. Every layout is designed for that screen first.",
        icon: "fi-rr-mobile-notch",
    },
    {
        title: "SEO Ready",
        text: "Clean URLs, structured data, sitemaps and metadata built in from the first page.",
        icon: "fi-rr-search",
    },
    {
        title: "AI Ready",
        text: "Structured, machine-readable content so AI assistants and search engines can understand your business.",
        icon: "fi-rr-brain",
    },
    {
        title: "Secure & Scalable",
        text: "SSL, secure authentication, protected APIs and infrastructure that grows with your traffic.",
        icon: "fi-rr-shield-check",
    },
    {
        title: "Ongoing Support",
        text: "We don't disappear at launch. Maintenance, monitoring and improvements continue after go-live.",
        icon: "fi-rr-headset",
    },
]

export const brandMessage = {
    heading: "You don't need five different companies for your digital business.",
    body: "Build Our Site can build the website, the software, the AI and the automation around how your business actually works.",
}

export const priceDisclaimer =
    "Final pricing depends on project scope, functionality, integrations, content requirements and timeline."

export const thirdPartyCosts = [
    "Domain registration",
    "Hosting and cloud usage",
    "Business email",
    "Payment gateway fees",
    "WhatsApp / API charges",
    "AI model and API usage",
    "Premium plugins or third-party services",
]
