/** @format */
import React, { useEffect, useState } from "react";
import Home from "./Home";
import About from "./About";
import Work from "./Work";
import Skill from "./Skill";
import Project from "./Project";
import Certificate from "./Certificate";
import Contact from "./Contact";
import "./LandingPage.css";

function LandingPage() {
	const [showScrollTop, setShowScrollTop] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setShowScrollTop(window.scrollY > 420);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const scrollToSection = (sectionId) => {
		const target = document.getElementById(sectionId);
		if (target) {
			target.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	return (
		<div className="landing-stack">
			<div id="home" data-section="home" className="landing-band">
				<Home onScrollToSection={scrollToSection} />
			</div>

			<div id="about" data-section="about" className="landing-band">
				<About />
			</div>

			<div id="work" data-section="work" className="landing-band">
				<Work />
			</div>

			<div id="skills" data-section="skills" className="landing-band">
				<Skill />
			</div>

			<div id="project" data-section="project" className="landing-band">
				<Project />
			</div>

			<div id="certificate" data-section="certificate" className="landing-band">
				<Certificate />
			</div>

			<div id="contact" data-section="contact" className="landing-band">
				<Contact />
			</div>

			<button
				type="button"
				className={`scroll-top-btn ${showScrollTop ? "visible" : ""}`}
				onClick={scrollToTop}
				aria-label="Scroll back to top"
				title="Back to top">
				<i className="fas fa-arrow-up" />
			</button>
		</div>
	);
}

export default LandingPage;
