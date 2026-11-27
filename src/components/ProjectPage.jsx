// 1. Import the JSON directly at the top
import projectsData from '../files/projects.json';
import ProjectListSection from "@/components/layout/ProjectListSection";
const ProjectPage = () => {
  // 2. Sort the data immediately (No useEffect or useState needed)
  // Ensure we sort a copy using [...projectsData] so we don't mutate the source
  const projects = [...projectsData].sort((a, b) => a.id - b.id);

  return (
    <>
      <div className="project">
        <div className="container">
          <div className="project_section">
            <div className="project_title fadeInUp">
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Selected Work in Branding, UI/UX, Web &amp; AI Development</h1>
            </div>
            <div className="projectlist_section">
              <div className="row">
                {/* 3. Render directly. The links will now exist in the Source Code. */}
                {projects.map((project, index) => (
                  <div key={project.id} className={`col-lg-6 col-md-6 ${index % 2 === 0 ? 'even' : 'odd'}`}>
                    <ProjectListSection project={project} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectPage;