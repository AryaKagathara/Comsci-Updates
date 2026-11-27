import Link from "next/link";
import Image from "next/image";
import PrimaryBtn from '@/components/layout/PrimaryBtn';
import industriesData from '../files/industries.json';

const IndustriesSection = () => {
    const featuredIndustries = industriesData.slice(0, 3);

    return (
        <div className="industries">
            <div className="indus_wrap">
                <h2 className="title" style={{ textTransform: 'none' }}>Industries We Partner With: Healthcare, Web3, Real Estate &amp; Beyond</h2>
                <div className="indus_section">
                    {featuredIndustries.map((industry) => (
                        <Link key={industry.id} href={`/industries/${industry.link}`} className="industries_imgtext">
                            <div className="img_box">
                                <Image
                                    src={industry.image}
                                    alt={`Software Development for ${industry.title} industry`}
                                    quality={100}
                                    width={1920}
                                    height={590}
                                    layout="responsive"
                                />
                            </div>
                            <div className="textbox">
                                <div className="img_text">
                                    <h3>{industry.title}</h3>
                                    <p><span>{industry.description}</span></p>
                                    <div className="btn_box">
                                        <strong>Learn more about {industry.title} Solutions</strong>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                    <div className="btn_wrap_block">
                        <PrimaryBtn name="View All Industries" arrow="no" link="/industries" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IndustriesSection;