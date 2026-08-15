import PrimaryBtn from '@/components/layout/PrimaryBtn';
import ContentBox from "@/components/layout/ContentBox";

const HomeProjectBox = () => {
	return (
		<>
			<div className="project_text fadeInUp">
				<ContentBox title="Featured Client Case Studies & Software Engineering Projects" />
				<PrimaryBtn name="View All Case Studies" arrow="no" link="/projects" />
			</div>
		</>
	)
}

export default HomeProjectBox;