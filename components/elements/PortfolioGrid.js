'use client'
import Link from "next/link"
import { useState } from "react"
import { categories, filterProjects, screenshot } from "@/data/portfolio"

const Card = ({ p, i }) => {
	const shot = screenshot(p.liveUrl)

	return (
		<div
			className="col-lg-4 col-md-6 wow animate__animated animate__fadeInUp"
			data-wow-delay={`.${(i % 3) + 1}s`}
		>
			<div className="bos-work-card">
				{/* Screenshot — auto-generated from the live URL, placeholder until deployed */}
				<div className="portfolio-shot border-radius-10 mb-20">
					{shot ? (
						<a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={shot}
								alt={`${p.name} — live website screenshot`}
								loading="lazy"
								className="border-radius-10"
								style={{ width: "100%", height: "auto", display: "block" }}
							/>
						</a>
					) : (
						<div className="portfolio-shot-placeholder border-radius-10">
							<span className="text-display-4 color-gray-300">{p.initials}</span>
						</div>
					)}
				</div>

				<span className={`bos-pill ${p.concept ? "is-muted" : ""}`}>{p.concept ? "Concept build" : "Client work"}</span>

				<h3 className="text-heading-5 color-gray-900 mt-15">{p.name}</h3>
				<span className="text-body-small d-block color-gray-500 mt-5">{p.categoryLabel}</span>
				<p className="text-body-text text-desc color-gray-600 mt-15">{p.summary}</p>

				<div className="mt-20 mb-20">
					{p.liveUrl ? (
						<a
							href={p.liveUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-tag mr-10"
						>
							{p.concept ? "LIVE DEMO ↗" : "VISIT LIVE SITE ↗"}
						</a>
					) : (
						<span className="text-body-small color-gray-400 mr-10">Demo coming soon</span>
					)}
					<Link href={`/work/${p.slug}`} className="text-body-small color-gray-900">
						Read the case study →
					</Link>
				</div>
			</div>
		</div>
	)
}

export default function PortfolioGrid() {
	const [active, setActive] = useState("All")
	const shown = filterProjects(active)

	return (
		<>
			{/* Filter chips */}
			<div className="text-center mb-40">
				{categories.map((c) => (
					<button
						key={c}
						type="button"
						onClick={() => setActive(c)}
						className={`btn btn-tag mr-10 mb-10 ${active === c ? "btn-black" : ""}`}
						aria-pressed={active === c}
					>
						{c}
					</button>
				))}
			</div>

			<div className="row">
				{shown.map((p, i) => (
					<Card p={p} i={i} key={p.slug} />
				))}
			</div>

			{shown.length === 0 && (
				<p className="text-body-lead color-gray-500 text-center">
					Nothing in this category yet.
				</p>
			)}
		</>
	)
}
