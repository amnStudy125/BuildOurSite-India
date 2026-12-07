import '../public/assets/css/vendors/animate.min.css'
import '../public/assets/css/style.css'
import '../public/assets/css/modal.css'
import "../public/assets/css/swiper-custom.css"
import "../public/assets/css/bos.css"
import { Chivo, Noto_Sans } from 'next/font/google'
import Script from 'next/script'
import { site } from '@/data/site'

// Google tag container (GTM-...). The ID is public by design, so it ships as the default;
// set NEXT_PUBLIC_GTM_ID to override it, or to an empty string to switch it off.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-KVCTR7C3'
const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION

const chivo = Chivo({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: "--chivo",
    display: 'swap',
})
const noto = Noto_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: "--noto",
    display: 'swap',
})

export const metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: `${site.name} — Websites, Software & AI for Indian Businesses`,
        template: `%s | ${site.name}`,
    },
    description: site.primaryStatement,
    keywords: [
        "website development India",
        "custom software development India",
        "AI solutions for business India",
        "e-commerce website development",
        "business automation India",
        "SEO services India",
    ],
    alternates: { canonical: "/" },
    manifest: "/site.webmanifest",
    icons: {
        icon: [
            { url: "/assets/brand/icon-192.png", sizes: "192x192", type: "image/png" },
            { url: "/assets/brand/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/assets/brand/apple-touch-icon.png", sizes: "180x180" }],
    },
    openGraph: {
        type: "website",
        locale: site.locale,
        url: site.url,
        siteName: site.name,
        title: `${site.name} — ${site.tagline}`,
        description: site.primaryStatement,
        images: [{
            url: "/assets/brand/og-image.png",
            width: 1200,
            height: 630,
            alt: `${site.name} — ${site.tagline}`,
        }],
    },
    twitter: {
        card: "summary_large_image",
        title: `${site.name} — ${site.tagline}`,
        description: site.primaryStatement,
        images: ["/assets/brand/og-image.png"],
    },
    robots: { index: true, follow: true },
    ...(GSC_TOKEN ? { verification: { google: GSC_TOKEN } } : {}),
}

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    areaServed: { "@type": "Country", name: "India" },
    priceRange: "₹₹",
    address: {
        "@type": "PostalAddress",
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        addressCountry: "IN",
    },
    knowsAbout: [
        "Web development",
        "Custom software development",
        "Artificial intelligence integration",
        "Business process automation",
        "Search engine optimisation",
        "E-commerce development",
    ],
}

export default function RootLayout({ children }) {
    return (
        <html lang="en-IN">
            <body className={`${chivo.variable} ${noto.variable}`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
                {children}
                {GTM_ID && (
                    <>
                        <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
                        <Script id="google-tag" strategy="afterInteractive">
                            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
                        </Script>
                    </>
                )}
            </body>
        </html>
    )
}
