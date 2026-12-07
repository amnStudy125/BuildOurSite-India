'use client'
import Image from "next/image"
import Link from "next/link"
import { Autoplay, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Same card-grid-style-3 graphics as the template's testimonial slider.
// Using capability cards instead of testimonials until we have real client quotes to publish.
const data = [
	{ img: "market.svg", name: "Lead Generation", sub: "Website + CRM + WhatsApp", text: "Turn traffic into qualified enquiries that actually reach your sales team.", bg: "" },
	{ img: "social.svg", name: "Online Sales", sub: "E-commerce + payments", text: "Sell directly with payments, inventory and reporting that hold up under real volume.", bg: "bd-bg-6" },
	{ img: "cognity.svg", name: "Business Automation", sub: "Workflows + AI", text: "Remove the repetitive steps between your website, your tools and your team.", bg: "bd-bg-10" },
	{ img: "consulting.svg", name: "Customer Support", sub: "AI + WhatsApp", text: "Answer common questions instantly and escalate only what needs a human.", bg: "bd-bg-6" },
	{ img: "local.svg", name: "Internal Operations", sub: "Dashboards + database", text: "Replace scattered spreadsheets with one system your team actually uses.", bg: "" },
	{ img: "business-strategy.svg", name: "Digital Transformation", sub: "Software + cloud + AI", text: "Move the whole operation onto modern infrastructure, one phase at a time.", bg: "bd-bg-10" },
]

const SolutionsSlider = () => {
	const duplicatedData = [...data, ...data]

	return (
		<div className="box-swiper">
			<div className="swiper-container swiper-group-4">
				<Swiper
					modules={[Autoplay, Navigation]}
					slidesPerView={4}
					spaceBetween={30}
					loop={true}
					autoplay={{ delay: 2500, disableOnInteraction: false }}
					navigation={{
						prevEl: ".swiper-button-prev-4",
						nextEl: ".swiper-button-next-4",
					}}
					breakpoints={{
						0: { slidesPerView: 1 },
						768: { slidesPerView: 2 },
						1200: { slidesPerView: 4 },
					}}
					className="swiper-wrapper pb-70 pt-5"
				>
					{duplicatedData.map((item, i) => (
						<SwiperSlide key={i}>
							<div className="swiper-slide active">
								<Link href="/solutions">
									<div className={`card-grid-style-3 hover-up ${item.bg}`}>
										<div className="grid-3-img">
											<Image
												width="0"
												height="0"
												sizes="100vw"
												style={{ width: "auto", height: "auto" }}
												src={`/assets/imgs/page/homepage1/${item.img}`}
												alt={item.name}
											/>
										</div>
										<h3 className="text-heading-6 mb-5 mt-20">{item.name}</h3>
										<span className="text-body-small d-block">{item.sub}</span>
										<p className="text-body-text text-desc color-gray-500 mt-20">{item.text}</p>
									</div>
								</Link>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
			<div className="swiper-button-next swiper-button-next-4" />
			<div className="swiper-button-prev swiper-button-prev-4" />
		</div>
	)
}

export default SolutionsSlider
