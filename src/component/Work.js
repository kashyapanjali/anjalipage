/** @format */
import React from "react";
import "./Work.css";

const workStack = [
	"React.js",
	"Redux",
	"Node.js",
	"Express.js",
	"MongoDB",
	"Payment Gateway",
	"CSS5",
];

function Work() {
	return (
		<section className="work page-section">
			<div className="section-header">
				<p className="section-tag">Spotlight</p>
				<h1 className="section-title">
					Recent <span className="gradient-text">Work</span>
				</h1>
				<p className="section-subtitle">
					End-to-end production-focused build combining fast commerce UX,
					authentication, order tracking, and payment integration.
				</p>
			</div>

			<div className="work-container">
				<article className="work-featured-card">
					<div className="work-card-banner">
						<span className="work-badge">
							<span className="work-badge-dot" aria-hidden="true" />
							Featured Full-Stack Build
						</span>
						<span className="work-domain">Quick-Commerce • Women&apos;s Health</span>
					</div>

					<h2>NeartoWomen</h2>

					<p className="work-description">
						A secure and scalable <strong>quick-commerce</strong> platform
						exclusively for women&apos;s health products—offering menstrual care,
						supplements, skincare, fitness, and medical devices. Users can
						browse, filter, and purchase products with secure checkout and
						real-time order tracking.
					</p>

					<div className="work-stack">
						{workStack.map((tech) => (
							<span key={tech} className="tech-pill">
								{tech}
							</span>
						))}
					</div>

					<div className="work-links">
						<a
							href="https://neartowomen.netlify.app/"
							target="_blank"
							rel="noopener noreferrer"
							className="btn-primary">
							<span>Live Demo</span>
							<i className="fas fa-arrow-up-right-from-square" />
						</a>
						<a
							href="https://github.com/kashyapanjali/womenapp"
							target="_blank"
							rel="noopener noreferrer"
							className="btn-secondary">
							<i className="fab fa-github" />
							<span>Frontend Repo</span>
						</a>
						<a
							href="https://github.com/kashyapanjali/neartowomenbackend"
							target="_blank"
							rel="noopener noreferrer"
							className="btn-secondary">
							<i className="fas fa-server" />
							<span>Backend Repo</span>
						</a>
					</div>
				</article>
			</div>
		</section>
	);
}

export default Work;
