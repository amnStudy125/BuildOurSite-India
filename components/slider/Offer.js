'use client'
import Image from "next/image"
import Link from "next/link"
import { Autoplay, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Template graphics retained (homepage1 SVG icons) — content swapped for India.
const data = [
	{
		img: "market.svg",
		title: "Websites & E-commerce",
		text: "Fast, mobile-first sites and online stores built to convert visitors into customers.",
		href: "/services/website-development",
	},
	{
		img: "consulting.svg",
		title: "Custom Software",
		text: "CRMs, dashboards, portals and internal tools built around how your business runs.",
		href: "/services/custom-software",
	},
	{
		img: "cognity.svg",
		title: "AI & Automation",
		text: "AI assistants, lead qualification and workflows that remove repetitive manual work.",
		href: "/services/ai",
	},
]

const OfferSlider = () => {
	const duplicatedData = [...data, ...data]

	return (
		<div className="box-swiper">
			<div className="swiper-container swiper-group-4">
				<Swiper
					modules={[Autoplay, Navigation]}
					slidesPerView={3}
					spaceBetween={30}
					loop={true}
					autoplay={{ delay: 2500, disableOnInteraction: false }}
					navigation={{
						prevEl: ".swiper-button-prev-5",
						nextEl: ".swiper-button-next-5",
					}}
					breakpoints={{
						0: { slidesPerView: 1 },
						768: { slidesPerView: 2 },
						1200: { slidesPerView: 3 },
					}}
					className="swiper-wrapper pb-70 pt-5"
				>
					{duplicatedData.map((item, i) => (
						<SwiperSlide key={i}>
							<div className="swiper-slide">
								<Link href={item.href}>
									<div className="card-grid-style-2 hover-up">
										<div className="grid-2-img">
											<Image
												width="0"
												height="0"
												sizes="100vw"
												style={{ width: "auto", height: "auto" }}
												src={`/assets/imgs/page/homepage1/${item.img}`}
												alt={item.title}
											/>
										</div>
										<h3 className="text-heading-5 mt-20">{item.title}</h3>
										<p className="text-body-text color-gray-600 mt-20">{item.text}</p>
									</div>
								</Link>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	)
}

export default OfferSlider
