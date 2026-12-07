'use client'
import { useState } from "react"
import Link from "next/link"
import Icon from "@/components/elements/Icon"
import { site, whatsappLink } from "@/data/site"

// Same delivery path as ContactForm: Web3Forms, posted from the browser.
const ENDPOINT = "https://api.web3forms.com/submit"
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

const sources = [
	"Google search",
	"ChatGPT or another AI assistant",
	"Google Maps / Business Profile",
	"LinkedIn",
	"Facebook",
	"Instagram",
	"Referral from someone",
	"Other",
]

const initial = { name: "", company: "", email: "", phone: "", message: "", source: "", botcheck: "" }

export default function StartProject() {
	const [form, setForm] = useState(initial)
	const [status, setStatus] = useState({ state: "idle", message: "" })
	const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
	const wa = whatsappLink("Hi, I'd like to start a project.")

	const submit = async (e) => {
		e.preventDefault()
		if (!ACCESS_KEY) {
			setStatus({ state: "error", message: `This form isn't connected yet. Please email us at ${site.email}.` })
			return
		}
		setStatus({ state: "sending", message: "" })
		try {
			const res = await fetch(ENDPOINT, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json" },
				body: JSON.stringify({
					access_key: ACCESS_KEY,
					subject: `New project enquiry — ${form.name}`,
					from_name: "Build Our Site India",
					email: form.email,
					botcheck: form.botcheck,
					Name: form.name,
					Company: form.company || "—",
					Phone: form.phone || "—",
					Message: form.message,
					"Heard about us": form.source || "—",
					Source: "buildoursite.in — homepage",
				}),
			})
			if (res.status === 429) throw new Error("Too many submissions right now. Please try again in a minute.")
			const data = await res.json()
			if (!res.ok || !data.success) throw new Error(data?.message || "Something went wrong sending that.")
			setForm(initial)
			setStatus({ state: "sent", message: "Thanks — we've got it. We'll reply within one business day." })
		} catch (err) {
			setStatus({ state: "error", message: err.message || `Couldn't send that. Please email ${site.email}.` })
		}
	}

	return (
		<section className="section-box mt-80 mb-50" id="start">
			<div className="container">
				<div className="bos-start">
					<div className="row align-items-center">
						<div className="col-lg-5 mb-40 mb-lg-0">
							<h2 className="bos-start-title">Start your project</h2>
							<p className="bos-start-lead">
								Tell us what you want built. We reply within one business day, then design your
								homepage free so you can see the work before deciding anything.
							</p>
							<p className="bos-start-alt">
								Prefer to talk? <Link href="/contact">Get in touch</Link>
								{wa ? (
									<> or <a href={wa} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</>
								) : (
									<> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>
								)}
							</p>
						</div>
						<div className="col-lg-7">
							<form className="bos-start-form" onSubmit={submit}>
								<div className="bos-start-grid">
									<input className="form-control" name="name" value={form.name} onChange={update} required placeholder="Your name" autoComplete="name" aria-label="Your name" />
									<input className="form-control" name="company" value={form.company} onChange={update} placeholder="Company (optional)" autoComplete="organization" aria-label="Company" />
									<input className="form-control" type="email" name="email" value={form.email} onChange={update} required placeholder="Your email" autoComplete="email" aria-label="Your email" />
									<input className="form-control" type="tel" name="phone" value={form.phone} onChange={update} placeholder="Phone / WhatsApp number" autoComplete="tel" aria-label="Phone number" />
									<textarea className="form-control bos-span-2" name="message" rows={5} value={form.message} onChange={update} required placeholder="Tell us about your project — what you want to build, timeline, budget" aria-label="Project details" />
									<select className="form-control bos-span-2" name="source" value={form.source} onChange={update} aria-label="How did you hear about us?">
										<option value="">How did you hear about us? (optional)</option>
										{sources.map((s) => <option key={s} value={s}>{s}</option>)}
									</select>
								</div>
								<input type="checkbox" name="botcheck" checked={!!form.botcheck} onChange={(e) => setForm({ ...form, botcheck: e.target.checked ? "1" : "" })} tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
								<div className="bos-start-submit">
									<button type="submit" className="btn btn-black" disabled={status.state === "sending"}>
										{status.state === "sending" ? "Sending…" : "Start my project"} <Icon name="arrow" size={18} />
									</button>
									<span className="color-gray-500">We reply within one business day.</span>
								</div>
								{status.message && (
									<p className={`mt-20 mb-0 ${status.state === "error" ? "color-orange-900" : "color-green-900"}`} role="status" aria-live="polite">
										{status.message}
									</p>
								)}
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
