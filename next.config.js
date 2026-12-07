/** @type {import('next').NextConfig} */
const nextConfig = {
	// Images are served from Cloudinary (see util/cloudinaryLoader.js).
	images: {
		loader: "custom",
		loaderFile: "./util/cloudinaryLoader.js",
	},
	// Expose the cloud name (not a secret) to the browser without a second env var.
	env: {
		NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:
			process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME || "",
	},
}

module.exports = nextConfig
