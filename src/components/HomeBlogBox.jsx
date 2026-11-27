import ContentBox from "@/components/layout/ContentBox";
import Link from 'next/link';

const HomeBlogBox = () => {
	return (
		<>
			<div className="blog_text fadeInUp">
				<ContentBox title="Insights, Strategy &amp; Perspectives from Comsci" />
				<div className='fadeInUp learn_btn_3'>
                          <Link href="/blogs">Explore All Insights</Link>
                </div>
			</div>
		</>
	)
}

export default HomeBlogBox;