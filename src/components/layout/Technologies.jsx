import Image from "next/image";
import ContentBox from "@/components/layout/ContentBox";
import technologiesData from '../../files/technologies.json';

const Technologies = () => {
  return (
    <div className="technologies">
      <div className="container">
        <div className="tech_section" data-scroll data-scroll-speed=".2">
          <div className="text_box fadeInUp">
            <ContentBox
              title="Modern Tech Stack & Software Engineering Frameworks"
              text="Our technical toolkit includes Next.js, React, Node.js, Python, Django, and PHP frameworks, alongside cross-platform mobile development tools and leading eCommerce platforms like Shopify and WordPress. This architecture guarantees fast, scalable, and secure digital products."
            />
          </div>
          <div className="technologie_images">
            <div className="row">
              {technologiesData.map((tech, index) => (
                <div className="col-xl-3 col-6 col-md-6 col-lg-4" key={index}>
                  <div className="images_box">
                    <div className="wrapper_box">
                      <div className="picture">
                        <Image
                          src={tech.image}
                          alt={tech.name}
                          quality={100}
                          width={100}
                          height={100}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technologies;