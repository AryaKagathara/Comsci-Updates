import HomeProjectBox from "@/components/HomeProjectBox";
import ProjectListSection from "@/components/layout/ProjectListSection";
import PrimaryBtn from '@/components/layout/PrimaryBtn';
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import projectsData from '../files/projects.json';

gsap.registerPlugin(ScrollTrigger);

const ProjectSection = () => {
	const sortedProjects = [...projectsData].sort((a, b) => a.id - b.id);
	const featuredProjects = sortedProjects.slice(0, 4);

	useEffect(() => {
		gsap.set(".fadeInUp", { y: "30%", opacity: 0 });
		ScrollTrigger.batch(".fadeInUp", {
			onEnter: batch => gsap.to(batch, { opacity: 1, duration: .8, delay: 0.5, stagger: 0.2, y: 0 }),
		});
	}, []);

	return (
		<div className="project">
			<div className="container">
				<div className="project_section">
					<HomeProjectBox />
					<div className="projectlist_section">
						<div className="row">
							{featuredProjects.map((project, index) => (
								<div key={project.id} className={`col-lg-6 col-md-6 ${index % 2 === 0 ? 'even' : 'odd'}`}>
									<ProjectListSection project={project} />
								</div>
							))}
						</div>
					</div>
					<div className="projectbtn_wrap">
						<PrimaryBtn name="View More Case Studies" arrow="no" link="/projects" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProjectSection;