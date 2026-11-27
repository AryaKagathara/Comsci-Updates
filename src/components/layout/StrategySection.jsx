import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import StrategyImg1 from '@/../public/images/strategy-img1.svg';
import StrategyImg2 from '@/../public/images/strategy-img2.svg';
import StrategyImg3 from '@/../public/images/strategy-img3.svg';
import StrategyImg4 from '@/../public/images/strategy-img4.svg';
import StrategyImg5 from '@/../public/images/strategy-img5.svg';
import ContentBox from "./ContentBox";

gsap.registerPlugin(ScrollTrigger);

const StrategySection = () => {

	useEffect(() => {
		const sections = gsap.utils.toArray(".content_box");

		sections.forEach(elem => {
			var tl = gsap.timeline({
				scrollTrigger: {
					trigger: elem,
					scrub: true,
					start: "top center",
					end: 'bottom top',
					toggleClass: 'highlight',
				},
			});
		});
		gsap.to(".timeline-line .line-fill", {
			height: '100%',
			ease: 'linear',
			scrollTrigger: {
				trigger: ".strategy_section",
				scrub: true,
				start: "top center",
				end: 'bottom center',
			}
		});
	}, []);

	return (
		<>
			<div className="strategy">
				<div className="container">
					<div className="strategy_section">
						<div className="row">
							<div className="col-lg-5">
								<div className="text_section fadeInUp">
									<h2>Our Defined &lsquo;Follow-the-Sun&rsquo; Process</h2>
								</div>
							</div>
							<div className="col-lg-6 offset-lg-1">
								<div className="strategy_step">
									<div className="step_box">
										<div className="image_content">
											<div className="img_box">
												<Image src={StrategyImg1} alt="Comsci digital strategy planning icon" quality={100} />
											</div>
											<div className="content_box">
												<span>1. Discovery &amp; Creative Brief</span>
												<p>Stakeholder alignment, audience research, and competitive market audit to define goals, KPIs, and product scope.</p>
											</div>
										</div>
										<div className="image_content">
											<div className="img_box">
												<Image src={StrategyImg2} alt="Comsci creative UX/UI design icon" quality={100} />
											</div>
											<div className="content_box">
												<span>2. Art Direction &amp; UI/UX Design</span>
												<p>User flows, wireframes, and clickable Figma prototypes crafted with bespoke visual systems and mobile-first precision.</p>
											</div>
										</div>
										<div className="image_content">
											<div className="img_box">
												<Image src={StrategyImg3} alt="Comsci agile development process icon" quality={100} />
											</div>
											<div className="content_box">
												<span>3. Full-Stack &amp; AI Development</span>
												<p>Scalable frontend, backend, mobile, and AI architecture built in Agile sprints with clean code and zero technical debt.</p>
											</div>
										</div>
										<div className="image_content">
											<div className="img_box">
												<Image src={StrategyImg4} alt="Comsci QA testing symbol" quality={100} />
											</div>
											<div className="content_box">
												<span>4. QA, Accessibility &amp; Compliance</span>
												<p>Cross-browser testing, WCAG accessibility checks, Core Web Vitals tuning, and GDPR/HIPAA/PIPEDA security validation.</p>
											</div>
										</div>
										<div className="image_content">
											<div className="img_box">
												<Image src={StrategyImg5} alt="Comsci project delivery checklist icon" quality={100} />
											</div>
											<div className="content_box">
												<span>5. Launch, Training &amp; Optimization</span>
												<p>Seamless CI/CD deployment, team walkthroughs, analytics tracking, and post-launch optimization for sustained ROI.</p>
											</div>
											<div className="timeline-line">
												<div className="line-default"></div>
												<div className="line-fill"></div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default StrategySection;