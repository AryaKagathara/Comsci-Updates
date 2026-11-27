import Image from "next/image";
import Banner from "@/../public/images/banner-bg.webp";
import mobileBanner from "@/../public/images/banner-bg-mobile.webp";
import starBadge from "@/../public/images/vector_star.svg";
import Link from "next/link";

const HomeBanner = () => {
	return (
		<>
			<div className="banner">
				<div className="banner_bg_img">
					<Image src={Banner} alt="Innovative web and mobile app interfaces - Comsci Design & Development Agency" quality={100} priority />
				</div>
				<div className="mobile_banner_img">
					<Image src={mobileBanner} alt="Innovative web and mobile app interfaces - Comsci Design & Development Agency" quality={100} priority />
				</div>
				<div className="container">
					<div className="banner_textbox" data-scroll data-scroll-speed=".2">
						<div className="banner_badges fadeInUp">
							<div className="star-badge">
								<div className="stars">
									<Image src={starBadge} alt="Star" />
									<Image src={starBadge} alt="Star" />
									<Image src={starBadge} alt="Star" />
									<Image src={starBadge} alt="Star" />
									<Image src={starBadge} alt="Star" />
								</div>
								<span>TRUSTED 5 STAR</span>
							</div>
						</div>
						<h1 className="fadeInUp">Creative Digital Design &amp; Development Agency, Built for Global Scale.</h1>
						<h2 className="fadeInUp banner_sub_text">Comsci is a 5-star design and Development studio partnering with ambitious startups and enterprises across the USA, UK, Europe, and Australia, bringing strategy, bespoke UI/UX, brand identity, and full-stack AI software together to build distinctive digital experiences that convert.</h2>
						<div className='fadeInUp learn_btn_2'>
							<Link href="/services">Explore Our Capabilities</Link>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default HomeBanner;