import Link from "next/link";
import React, { useState, useEffect } from "react";

const imgQty = 18;

function RandomImage(props) {
	const style = {
		width: 150,
		height: 80,
		display: 'inline-flex',
		boxSizing: 'border-box',
		backgroundImage: `url("images/clients/client-logo-${props.num}.svg")`,
		transition: 'all 1s ease-in-out'
	};

	return (
		<div href="" style={style} />
	);
}

const RendomLogo = () => {
	const [numbers, setNumbers] = useState(Array(imgQty).fill().map((_, i) => i + 1));

	useEffect(() => {
		// const interval = setInterval(() => {
		// 	setNumbers((prevNumbers) => [...prevNumbers].sort(() => Math.random() - 0.5));
		// }, 2000);

		// return () => clearInterval(interval);
	}, []);

	return (
		<>
			<div className="rendom">
				<div className="container">
					<div className="text mt-2" data-scroll data-scroll-speed=".1">
						<h2>Trusted by Global Founders &amp; Industry Leaders</h2>
						<p className="my-4">Every partnership at Comsci is built on clarity, responsiveness, and long-term value. We collaborate across overlapping business hours with teams in New York, London, Berlin, Toronto, and Sydney, combining transparent Creative Briefs, GDPR &amp; HIPAA compliance, and 100% IP ownership transfer so working with our studio feels like having an in-house product team.</p>
					</div>
					<div className="logo_section" id="ren_logo" data-scroll data-scroll-speed=".4">
						{numbers.map((num) => (
							<RandomImage key={num} num={num} />
						))}
					</div>
				</div>
			</div>
		</>
	);
};

export default RendomLogo;