import { visibleReviews, hasOnlySamples } from "@/data/reviews"

export default function HomeReviews() {
	const list = visibleReviews()
	if (list.length === 0) return null

	return (
		<section className="section-box mt-80">
			<div className="container">
				<div className="row">
					<div className="col-lg-8 mx-auto text-center">
						<span className="tag-1 mb-15">Reviews</span>
						<h2 className="text-heading-2">What clients say</h2>
					</div>
				</div>
				<div className="mt-40">
					{hasOnlySamples() && (
						<div className="bos-sample-note">
							Sample reviews, visible in development only. This section is hidden on the live
							site until real reviews are added in data/reviews.js.
						</div>
					)}
					<div className="bos-review-grid">
						{list.map((r, i) => (
							<div className="bos-review" key={i}>
								<div className="bos-review-stars" aria-label="5 out of 5 stars">★★★★★</div>
								<p>&ldquo;{r.text}&rdquo;</p>
								<div className="bos-review-who">
									<span className="bos-review-avatar">{r.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
									<div>
										<strong>{r.name}</strong>
										<span>{r.business}</span>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
