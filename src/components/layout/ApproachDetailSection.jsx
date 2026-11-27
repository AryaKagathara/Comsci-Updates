import Image from "next/image";
import quote from "@/../public/images/quote-img.svg";
import approachData from "../../files/approach.json"; // Import local JSON

const ApproachDetailSection = () => {
  return (
    <div className="approach_details">
      <div className="container">
        <div className="approach_heading" data-scroll data-scroll-speed=".2">
          <h1>
            Our Defined Process: From Brand Discovery to Production Launch
          </h1>
          <p>Great digital products come from clarity, structure, and collaboration. Every engagement at Comsci moves seamlessly from Creative Brief and brand strategy through clickable Figma prototyping, full-stack Development, WCAG accessibility testing, and post-launch optimization.</p>
        </div>
        <div className="approach_wrap">
          {approachData.map((approach, index) => (
            <div className="test_sec" data-scroll data-scroll-speed={approach.scrollSpeed} key={index}>
              <div className="appro_wrap">
                <div className="image">
                  <Image src={approach.image} alt="quote" quality={100} width={1000} height={1000} />
                </div>
                <div className="contentbox">
                  <h2>{approach.no}. {approach.quote}</h2>
                  <p>{approach.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ApproachDetailSection;