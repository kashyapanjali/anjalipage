/** @format */
import React from "react";
import "./About.css";

const educationHistory = [
	{
		level: "Graduation",
		degree: "Bachelor of Technology (B.Tech)",
		institution: "Driems University, Odisha",
		period: "2022 - 2026",
		score: "CGPA: 9.12",
		link: "https://www.driems.ac.in/",
		linkLabel: "Visit University",
		featured: true,
	},
	{
		level: "Higher Secondary",
		degree: "Higher Secondary (12th)",
		institution: "Sushant Public School, Muzaffarpur (Bihar)",
		period: "2019 - 2021",
		score: "Score: 72%",
		link: "https://www.justdial.com/Muzaffarpur/Sushant-public-school-Nunfara-Piar/9999PX621-X621-220819223206-C5Z1_BZDET",
		linkLabel: "View School",
	},
	{
		level: "Secondary School",
		degree: "Secondary School (10th)",
		institution: "Sushant Public School, Muzaffarpur (Bihar)",
		period: "2017 - 2019",
		score: "Score: 79.2%",
		link: "https://www.justdial.com/Muzaffarpur/Sushant-public-school-Nunfara-Piar/9999PX621-X621-220819223206-C5Z1_BZDET",
		linkLabel: "View School",
	},
];

function About() {
	return (
		<section className="about page-section">
			<div className="section-header">
				<p className="section-tag">Background</p>
				<h1 className="section-title">
					About &amp; <span className="gradient-text">Education</span>
				</h1>
				<p className="section-subtitle">
					Building strong computer science fundamentals alongside hands-on
					full-stack web and mobile app engineering, hackathons, and production
					builds.
				</p>
			</div>

			<div className="about-layout">
				<div className="about-summary-card">
					<div className="summary-icon">
						<i className="fas fa-graduation-cap" />
					</div>
					<h2>Academic Background</h2>
					<p>
						Graduated with a B.Tech degree and a <strong>9.12 CGPA</strong> from
						Driems University, while designing and shipping full-stack web,
						mobile app, and AI projects.
					</p>
					<div className="summary-highlights">
						<span className="tech-pill">Mobile App Dev</span>
						<span className="tech-pill">Full-Stack MERN</span>
						<span className="tech-pill">Real-Time Systems</span>
					</div>
				</div>

				<div className="timeline">
					{educationHistory.map((item) => (
						<article
							key={item.degree}
							className={`timeline-item ${item.featured ? "featured" : ""}`}>
							<span className="timeline-dot" aria-hidden="true" />
							<div className="education-card">
								<div className="education-card-top">
									<span className="education-level">{item.level}</span>
									<span className="education-period">{item.period}</span>
								</div>
								<h3>{item.degree}</h3>
								<p className="education-school">{item.institution}</p>
								<div className="education-card-footer">
									<span className="score-badge">{item.score}</span>
									<a
										href={item.link}
										target="_blank"
										rel="noopener noreferrer"
										className="education-link">
										<span>{item.linkLabel}</span>
										<i className="fas fa-arrow-up-right-from-square" />
									</a>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default About;
