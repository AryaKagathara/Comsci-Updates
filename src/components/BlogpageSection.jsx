import BlogListSection from "@/components/layout/BlogListSection";

const BlogpageSection = ({ blogs }) => {
	return (
		<>
			<div className="blog">
				<div className="container">
					<div className="blog_section">
						<div className="blogpage_wrapper">
							<h1 className="fadeInUp" style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Digital Trends, Tech Insights & Agency News</h1>
						</div>
						<div className="bloglist_section">
							<BlogListSection blogs={blogs} />
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default BlogpageSection;