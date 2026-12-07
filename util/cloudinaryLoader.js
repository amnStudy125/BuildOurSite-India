// next/image custom loader: serves every /assets/... raster image from Cloudinary.
// Falls back to the local file if NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME isn't set,
// so the site never breaks before the upload has been run.
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const FOLDER = "buildoursite"

export function cdn(src, width) {
	if (!CLOUD || !src || !src.startsWith("/assets/") || /\.svg$/i.test(src)) return src
	const id = src.replace(/^\//, "").replace(/^assets\//, "").replace(/\.[a-z0-9]+$/i, "")
	const t = ["f_auto", "q_auto", width ? `c_limit,w_${width}` : null].filter(Boolean).join(",")
	return `https://res.cloudinary.com/${CLOUD}/image/upload/${t}/${FOLDER}/${id}`
}

export default function cloudinaryLoader({ src, width, quality }) {
	if (!CLOUD || !src.startsWith("/assets/")) return src
	const base = cdn(src, width)
	return quality ? base.replace("q_auto", `q_${quality}`) : base
}
