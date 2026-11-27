import ContentBox from "@/components/layout/ContentBox";
import Accordion from 'react-bootstrap/Accordion';
// Remove the import of the general faqs.json unless needed as a fallback somewhere else
// import faqsData from '../../files/faqs.json';

// Accept props: faqs, title, text
const Faqsection = ({ faqs, title = "Comsci Agency FAQ", text = "Answers to common questions about our creative process, technical capabilities, timelines, and partnership model.", isFaqPage = false }) => {

	// Ensure faqs is an array before mapping
	const faqList = Array.isArray(faqs) ? faqs : [];

	// Don't render the component if there are no FAQs
	if (faqList.length === 0) {
		return null;
	}

	return (
		<>
			{/* Keep the outer structure if needed for styling */}
			<div className="faq">
				<div className="container">
					<div className="faq_section">
						{/* Conditionally render the text box only if title or text is provided */}
						{(title || text) && (
							<div className="text_box fadeInUp">
								{isFaqPage ? (
									<>
										<h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#000000' }}>{title}</h1>
										{text && <p>{text}</p>}
									</>
								) : (
									<ContentBox title={title} text={text} />
								)}
							</div>
						)}
						<Accordion defaultActiveKey="0">
							{/* Map over the passed 'faqs' prop */}
							{faqList.map((faq, index) => (
								// Ensure eventKey is a string for React Bootstrap
								<Accordion.Item eventKey={index.toString()} key={index}>
									<Accordion.Header>{faq.question}</Accordion.Header>
									<Accordion.Body>
										{/* You might want to sanitize or allow specific HTML if needed */}
										{faq.answer}
									</Accordion.Body>
								</Accordion.Item>
							))}
						</Accordion>
					</div>
				</div>
			</div>
		</>
	)
}

export default Faqsection;