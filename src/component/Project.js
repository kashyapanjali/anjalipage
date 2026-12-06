/** @format */

import React from "react";
import "./Project.css";

const projects = [
	{
		title: "LocationAccess App",
		year: "2024",
		category: "Real-Time Security",
		icon: "fas fa-location-dot",
		link: "https://locationbuddy.netlify.app/",
		linkLabel: "Live Demo",
		stack: ["React", "JavaScript", "WebSockets", "Node.js", "Express", "MySQL"],
		description:
			"A React-based web app allowing users to share real-time location embedded in secure tokens, powered by WebSocket updates, Express/Node.js APIs, and MySQL authentication storage.",
	},
	{
		title: "Docify",
		year: "2024",
		category: "IIT ISM Hackathon • AI",
		icon: "fas fa-stethoscope",
		link: "https://github.com/PratyushPoddar07/nutrinerds",
		linkLabel: "View Repository",
		stack: ["Python", "Streamlit", "AI Chatbot", "Food Detection"],
		description:
			"Built during the IIT Dhanbad ISM Hackathon. Docify streamlines a virtual AI-powered medical assistant chatbot and photo-based food detection consultancy for practical health insights.",
	},
	{
		title: "WeatherApp",
		year: "2023",
		category: "Forecast & Recommendations",
		icon: "fas fa-cloud-sun",
		link: "https://anjali-weather-app.netlify.app/",
		linkLabel: "Live Demo",
		stack: ["React.js", "OpenWeather API", "Google OAuth", "Firebase RTDB"],
		description:
			"A weather application integrating OpenWeather API for live forecasts, Google OAuth for secure login, location-aware AI recommendations, and real-time feedback via Firebase.",
	},
];

function Project() {
	return (
		<section className="projects-page page-section">
			<div className="section-header">
				<p className="section-tag">Portfolio</p>
				<h1 className="section-title">
					Featured <span className="gradient-text">Projects</span>
				</h1>
				<p className="section-subtitle">
					Selected applications spanning real-time WebSocket systems, hackathon
					AI prototypes, and cloud-connected web apps.
				</p>
			</div>

			<div className="projects-grid">
				{projects.map((project) => (
					<article className="project-card" key={project.title}>
						<div className="project-card-top">
							<span className="project-icon">
								<i className={project.icon} />
							</span>
							<span className="project-year">{project.year}</span>
						</div>

						<span className="project-category">{project.category}</span>
						<h2>{project.title}</h2>
						<p className="project-description">{project.description}</p>

						<div className="project-stack">
							{project.stack.map((tech) => (
								<span className="tech-pill" key={tech}>
									{tech}
								</span>
							))}
						</div>

						<div className="project-footer">
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								className="project-link-btn">
								<span>{project.linkLabel}</span>
								<i className="fas fa-arrow-up-right-from-square" />
							</a>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default Project;
