import Image from "next/image";
import InnerImg from "@/../public/images/innerbanner-img.webp";

const InnerBanner = ({banner}) => {

	const bannerImage = banner?.image_full || InnerImg;
	const altText = banner?.title ? `${banner.title} Banner - Comsci Technologies` : "Comsci Digital Agency Inner Banner";
	return (
		<>
			<div className="innerbanner">
				<div className="banner_img">
					<Image src={bannerImage} alt={altText} quality={100} width={2000} height={2000} priority />
				</div>
			</div>
		</>
	)
}

export default InnerBanner;