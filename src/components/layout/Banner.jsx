import Image from "next/image";
import Banner from "@/../public/images/banner-bg.webp";
import mobileBanner from "@/../public/images/banner-bg-mobile.webp";
import starBadge from "@/../public/images/5-star-badge.svg";
import Link from "next/link";

const HomeBanner = () => {
	return (
		<>
			<div className="banner" data-scroll data-scroll-speed=".6">
				<div className="banner_bg_img">
					<Image src={Banner} alt="Innovative web and mobile app interfaces - Comsci Design & Development Agency" quality={100} priority />
				</div>
				<div className="mobile_banner_img">
					<Image src={mobileBanner} alt="Innovative web and mobile app interfaces - Comsci Design & Development Agency" quality={100} priority />
				</div>
				<div className="container">
					<div className="banner_textbox" data-scroll data-scroll-speed=".2">
						<h1 className="fadeInUp home_banner">A Design &amp; Development Agency Built Beyond the Status Quo</h1>
						<h2 className="fadeInUp home_banner">Comsci is a multidisciplinary digital studio partnering with ambitious startups and enterprises across the USA, UK, Europe, and Australia to craft brands and software that endure.</h2>
					</div>
				</div>
			</div>
		</>
	)
}

export default HomeBanner;