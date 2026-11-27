import Link from "next/link";
import Image from "next/image";
import defaultIndustriesData from '../files/industries.json';

const IndustriesPage = ({ industries: propIndustries }) => {
	const industries = propIndustries && propIndustries.length > 0 ? propIndustries : defaultIndustriesData;

	return (
		<>
			<div className="industries">
				<div className="indus_wrap">
					<h1 className="title">Industry-Focused Design &amp; Development Solutions</h1>
					<div className="indus_section">
						{industries.map((industry) => (
							<Link key={industry.id || industry.link} href={`/industries/${industry.link}`} className="industries_imgtext">
								<div className="img_box"> {/*This div is crucial for the sliding animation*/}
									<Image
										src={industry.image}
										alt={industry.title}
										quality={100}
										width={1920} //Adjust width if needed
										height={590} //Adjust height if needed
										layout="responsive"
									/>
								</div>
								<div className="textbox">
									<div className="img_text">
										<h5>{industry.title}</h5>
										<p><span>{industry.description}</span></p>
										<div className="btn_box">
											<strong>Learn more about {industry.title}</strong>
										</div>
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>
			</div>
		</>
	);
};

export default IndustriesPage;