#!/usr/bin/env node
/**
 * Upload every image the site uses to Cloudinary.
 *
 *   node scripts/upload-cloudinary.mjs            # upload
 *   node scripts/upload-cloudinary.mjs --dry-run  # list only
 *
 * Reads CLOUDINARY_* from .env. Scans app/, components/, data/, util/ for
 * "/assets/...(png|jpg|jpeg|webp|gif|avif)" references and uploads each file as
 *   buildoursite/<path under /assets, no extension>
 * e.g. /assets/imgs/bos/hero-home.webp -> buildoursite/imgs/bos/hero-home
 * Safe to re-run (overwrites). SVGs, favicons and CSS theme images stay local.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs"
import { createHash } from "node:crypto"
import { join, dirname, extname } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const DRY = process.argv.includes("--dry-run")
const FOLDER = "buildoursite"

// --- env
const env = { ...process.env }
const envPath = join(ROOT, ".env")
if (existsSync(envPath)) {
	for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
		const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
		if (m && !(m[1] in env && env[m[1]])) env[m[1]] = m[2].replace(/^["']|["']$/g, "")
	}
}
const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = env
if (!DRY && !(cloud && key && secret)) {
	console.error("Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env")
	process.exit(1)
}

// --- collect referenced images
const RE = /\/assets\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|gif|avif)/g
const found = new Set()
function walk(dir) {
	for (const f of readdirSync(dir)) {
		const p = join(dir, f)
		if (statSync(p).isDirectory()) walk(p)
		else if (/\.(js|jsx|json)$/.test(f)) for (const m of readFileSync(p, "utf8").matchAll(RE)) found.add(m[0])
	}
}
for (const d of ["app", "components", "data", "util"]) if (existsSync(join(ROOT, d))) walk(join(ROOT, d))

const files = [...found].sort()
const missing = files.filter((s) => !existsSync(join(ROOT, "public", s)))
const todo = files.filter((s) => !missing.includes(s))
console.log(`${files.length} referenced, ${todo.length} on disk${missing.length ? `, ${missing.length} missing` : ""}`)
missing.forEach((s) => console.log("  ✗ not on disk:", s))
if (DRY) {
	todo.forEach((s) => console.log("  ·", s))
	process.exit(0)
}

// --- upload
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif" }
async function upload(src) {
	const id = src.replace(/^\/assets\//, "").replace(/\.[a-z0-9]+$/i, "")
	const public_id = `${FOLDER}/${id}`
	const timestamp = Math.floor(Date.now() / 1000)
	const toSign = `overwrite=true&public_id=${public_id}&timestamp=${timestamp}`
	const signature = createHash("sha1").update(toSign + secret).digest("hex")
	const buf = readFileSync(join(ROOT, "public", src))
	const fd = new FormData()
	fd.append("file", new Blob([buf], { type: MIME[extname(src).toLowerCase()] }), src.split("/").pop())
	fd.append("public_id", public_id)
	fd.append("overwrite", "true")
	fd.append("api_key", key)
	fd.append("timestamp", String(timestamp))
	fd.append("signature", signature)
	const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: fd })
	const j = await res.json()
	if (!res.ok) throw new Error(j?.error?.message || res.statusText)
	return { public_id, kb: Math.round(buf.length / 1024), url: j.secure_url }
}

let ok = 0, bad = 0, i = 0
async function worker() {
	while (i < todo.length) {
		const src = todo[i++]
		try {
			const r = await upload(src)
			ok++
			console.log(`  ✓ ${r.public_id}  ${r.kb}KB`)
		} catch (e) {
			bad++
			console.log(`  ✗ ${src}  ${e.message}`)
		}
	}
}
await Promise.all(Array.from({ length: 4 }, worker))
console.log(`\n${ok} uploaded, ${bad} failed → https://res.cloudinary.com/${cloud}/image/upload/${FOLDER}/`)
process.exit(bad ? 1 : 0)
