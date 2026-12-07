'use client'
import { useState } from "react"
import { projectTypes, budgetRanges } from "@/data/content"
import { site } from "@/data/site"

// Web3Forms is called from the BROWSER, not from a server route.
// Their docs are explicit: "Server side usage requires paid plan + server IP
// whitelisting" — and Vercel's serverless IPs are dynamic, so whitelisting
// isn't viable. The access key is NEXT_PUBLIC by design; it's a submission
// endpoint, not a secret, and spam is handled by the botcheck field below.
//
// NOTE: this currently delivers to the inbox bound to the Australian
// Web3Forms key. Swap the key (or move to Resend) once the India inbox exists.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

const initial = {
	name: "",
	business: "",
	email: "",
	phone: "",
	projectType: "",
	budget: "",
	message: "",
	botcheck: "", // Web3Forms' own spam trap — must stay hidden
}

export default function ContactForm() {
	const [form, setForm] = useState(initial)
	const [status, setStatus] = useState({ state: "idle", message: "" })

	const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

	const submit = async (e) => {
		e.preventDefault()

		// Fail loudly rather than pretending it worked. The previous version
		// returned success with no key configured, which lost enquiries silently.
		if (!ACCESS_KEY) {
			setStatus({
				state: "error",
				message: `This form isn't connected yet. Please email us at ${site.email}.`,
			})
			return
		}

		setStatus({ state: "sending", message: "" })

		try {
			const res = await fetch(WEB3FORMS_ENDPOINT, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({
					access_key: ACCESS_KEY,
					subject: `New ${form.projectType || "project"} enquiry — ${form.name}`,
					from_name: "Build Our Site India",
					// Web3Forms uses `email` as the reply-to address
					email: form.email,
					botcheck: form.botcheck,

					// Everything below is forwarded to the inbox as-is
					Name: form.name,
					Business: form.business || "—",
					Phone: form.phone,
					"Project type": form.projectType,
					Budget: form.budget || "Not specified",
					Message: form.message,
					Source: "buildoursite.in",
				}),
			})

			if (res.status === 429) {
				throw new Error("Too many submissions right now. Please try again in a minute.")
			}

			const data = await res.json()

			if (!res.ok || !data.success) {
				throw new Error(data?.message || "Something went wrong sending that.")
			}

			setForm(initial)
			setStatus({
				state: "sent",
				message: "Thanks — we've got it. We'll reply within one business day.",
			})
		} catch (err) {
			setStatus({
				state: "error",
				message:
					err.message ||
					`Couldn't send that. Please email us at ${site.email} instead.`,
			})
		}
	}

	return (
		<form onSubmit={submit} className="box-shadow-2 border-radius-10 p-40">
			<div className="row">
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-name">Name *</label>
					<input
						id="cf-name" className="form-control" name="name" value={form.name}
						onChange={update} required placeholder="Your name" autoComplete="name"
					/>
				</div>
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-business">Business name</label>
					<input
						id="cf-business" className="form-control" name="business" value={form.business}
						onChange={update} placeholder="Your company" autoComplete="organization"
					/>
				</div>
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-email">Email *</label>
					<input
						id="cf-email" className="form-control" type="email" name="email" value={form.email}
						onChange={update} required placeholder="you@company.com" autoComplete="email"
					/>
				</div>
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-phone">Phone / WhatsApp *</label>
					<input
						id="cf-phone" className="form-control" type="tel" name="phone" value={form.phone}
						onChange={update} required placeholder="+91" autoComplete="tel"
					/>
				</div>
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-type">What do you need? *</label>
					<select
						id="cf-type" className="form-control" name="projectType" value={form.projectType}
						onChange={update} required
					>
						<option value="">Select one</option>
						{projectTypes.map((p) => <option key={p} value={p}>{p}</option>)}
					</select>
				</div>
				<div className="col-md-6 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-budget">Budget</label>
					<select
						id="cf-budget" className="form-control" name="budget" value={form.budget}
						onChange={update}
					>
						<option value="">Select a range</option>
						{budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
					</select>
				</div>
				<div className="col-12 mb-20">
					<label className="text-body-text color-gray-900" htmlFor="cf-message">
						Tell us about the project *
					</label>
					<textarea
						id="cf-message" className="form-control" name="message" rows={5} value={form.message}
						onChange={update} required
						placeholder="What are you trying to build, and what's the problem behind it?"
					/>
				</div>

				{/* Web3Forms spam trap — must stay visually hidden */}
				<input
					type="checkbox" name="botcheck" checked={!!form.botcheck}
					onChange={(e) => setForm({ ...form, botcheck: e.target.checked ? "1" : "" })}
					tabIndex="-1" autoComplete="off" aria-hidden="true"
					style={{ display: "none" }}
				/>

				<div className="col-12">
					<button
						type="submit"
						className="btn btn-default hover-up icon-arrow-right"
						disabled={status.state === "sending"}
					>
						{status.state === "sending" ? "Sending…" : "Request a Free Consultation"}
					</button>
					{status.message && (
						<p
							className={`text-body-text mt-20 ${status.state === "error" ? "color-orange-900" : "color-gray-900"}`}
							role="status"
							aria-live="polite"
						>
							{status.message}
						</p>
					)}
				</div>
			</div>
		</form>
	)
}
