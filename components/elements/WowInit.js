'use client'
import { useEffect } from "react"

// The Agon markup is full of `wow animate__animated animate__fadeIn` classes,
// but nothing ever initialised WOW.js and animate.css was never imported —
// so the scroll animations were inert. This turns them on.
export default function WowInit() {
	useEffect(() => {
		let wow
		const run = async () => {
			const WOW = (await import("wowjs")).default
			wow = new WOW.WOW({ live: false, mobile: false, offset: 60 })
			wow.init()
		}
		run()
		return () => {
			if (wow && typeof wow.stop === "function") wow.stop()
		}
	}, [])

	return null
}
