import Link from "next/link";
import ContentBox from "@/components/layout/ContentBox";
import Accordion from 'react-bootstrap/Accordion';

const JobpositionSection = () => {
	const contactData = require('../files/contact.json');
	return (
		<>
			<div className="jobposition">
				<div className="container">
					<div className="jobposition_section">
						<div className="text_box fadeInUp">
							<h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Careers at Comsci: Craft Work That Endures</h1>
							<div className="connect_box">
								<ContentBox text="We’re always looking for curious designers, full-stack engineers, and creative problem-solvers who care deeply about clarity, craftsmanship, and measurable impact. If you thrive in a collaborative studio shipping bespoke work for global brands, even if your ideal role isn’t listed, we’d love to hear from you." />
								<Link href={`mailto:${contactData.email}?subject=JOB - Interested to join Comsci`}>Send Your Portfolio &amp; Resume</Link>
							</div>
						</div>
						<div className="text_box fadeInUp">
							<h3>Internships &amp; Emerging Talent</h3>
							<div className="connect_box">
								<ContentBox text="Have a sharp creative mind and a drive to build real-world digital products? Our doors are open for design and Development interns eager to learn alongside senior mentors, contribute to live global projects, and grow fast." />
								<Link href={`mailto:${contactData.email}?subject=INTERN - Interested to join Comsci`}>Apply for an Internship</Link>
							</div>
						</div>
						{/* <Accordion defaultActiveKey="0">
							<Accordion.Item eventKey="0">
								<Accordion.Header>Front End Developer</Accordion.Header>
								<Accordion.Body>Bachelors degree in Computer Science, Information Technology, or a similar field.In-depth knowledge of JavaScript, CSS, HTML and front-end languages.Knowledge of REACT tools including React.js, Webpack, Enzyme, Redux, and Flux.Experience with user interface design.Knowledge of performance testing frameworks including Mocha and Jest.Experience with browser-based debugging and performance testing software.Excellent troubleshooting skills.Good project management skills.</Accordion.Body>
							</Accordion.Item>
							<Accordion.Item eventKey="1">
								<Accordion.Header>UI/UX Designer</Accordion.Header>
								<Accordion.Body>Bachelors degree in Computer Science, Information Technology, or a similar field.In-depth knowledge of JavaScript, CSS, HTML and front-end languages.Knowledge of REACT tools including React.js, Webpack, Enzyme, Redux, and Flux.Experience with user interface design.Knowledge of performance testing frameworks including Mocha and Jest.Experience with browser-based debugging and performance testing software.Excellent troubleshooting skills.Good project management skills.</Accordion.Body>
							</Accordion.Item>
							<Accordion.Item eventKey="2">
								<Accordion.Header>Backend Developer jobs</Accordion.Header>
								<Accordion.Body>Bachelors degree in Computer Science, Information Technology, or a similar field.In-depth knowledge of JavaScript, CSS, HTML and front-end languages.Knowledge of REACT tools including React.js, Webpack, Enzyme, Redux, and Flux.Experience with user interface design.Knowledge of performance testing frameworks including Mocha and Jest.Experience with browser-based debugging and performance testing software.Excellent troubleshooting skills.Good project management skills.</Accordion.Body>
							</Accordion.Item>
							<Accordion.Item eventKey="3">
								<Accordion.Header>Unity Game developer</Accordion.Header>
								<Accordion.Body>Bachelors degree in Computer Science, Information Technology, or a similar field.In-depth knowledge of JavaScript, CSS, HTML and front-end languages.Knowledge of REACT tools including React.js, Webpack, Enzyme, Redux, and Flux.Experience with user interface design.Knowledge of performance testing frameworks including Mocha and Jest.Experience with browser-based debugging and performance testing software.Excellent troubleshooting skills.Good project management skills.</Accordion.Body>
							</Accordion.Item>
							<Accordion.Item eventKey="4">
								<Accordion.Header>Business Development Manager</Accordion.Header>
								<Accordion.Body>Bachelors degree in Computer Science, Information Technology, or a similar field.In-depth knowledge of JavaScript, CSS, HTML and front-end languages.Knowledge of REACT tools including React.js, Webpack, Enzyme, Redux, and Flux.Experience with user interface design.Knowledge of performance testing frameworks including Mocha and Jest.Experience with browser-based debugging and performance testing software.Excellent troubleshooting skills.Good project management skills.</Accordion.Body>
							</Accordion.Item>
						</Accordion> */}
					</div>
				</div>
			</div>
		</>
	)
}

export default JobpositionSection;