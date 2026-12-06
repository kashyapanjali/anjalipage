/** @format */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

const navLinks = [
	{ to: "/", sectionId: "home", label: "Home" },
	{ to: "/about", sectionId: "about", label: "About" },
	{ to: "/work", sectionId: "work", label: "Work" },
	{ to: "/skills", sectionId: "skills", label: "Skills" },
	{ to: "/project", sectionId: "project", label: "Projects" },
	{ to: "/certificate", sectionId: "certificate", label: "Certificates" },
	{ to: "/contact", sectionId: "contact", label: "Contact" },
];

function Navbar() {
	const audioCtxRef = useRef(null);
	const [soundEnabled, setSoundEnabled] = useState(true);
	const [menuOpen, setMenuOpen] = useState(false);
	const [activeSection, setActiveSection] = useState("home");
	const { theme, toggleTheme } = useTheme();
	const location = useLocation();
	const isLandingPage = location.pathname === "/";

	const playNavSound = useCallback(() => {
		if (!soundEnabled || typeof window === "undefined") return;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;

		if (!audioCtxRef.current) {
			audioCtxRef.current = new AudioCtx();
		}
		const ctx = audioCtxRef.current;

		const fireTone = () => {
			const oscillator = ctx.createOscillator();
			const gain = ctx.createGain();
			oscillator.type = "triangle";
			oscillator.frequency.setValueAtTime(560, ctx.currentTime);
			gain.gain.setValueAtTime(0.18, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);

			oscillator.connect(gain).connect(ctx.destination);
			oscillator.start();
			oscillator.stop(ctx.currentTime + 0.16);
		};

		if (ctx.state === "suspended") {
			ctx.resume().then(fireTone).catch(() => {});
		} else {
			fireTone();
		}
	}, [soundEnabled]);

	useEffect(() => {
		return () => {
			if (audioCtxRef.current) {
				audioCtxRef.current.close();
			}
		};
	}, []);

	useEffect(() => {
		if (!isLandingPage) {
			return undefined;
		}

		setActiveSection("home");
		const sections = Array.from(document.querySelectorAll("[data-section]"));
		if (!sections.length) return undefined;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const id = entry.target.getAttribute("data-section");
						if (id) setActiveSection(id);
					}
				});
			},
			{
				rootMargin: "-35% 0px -50% 0px",
				threshold: 0.01,
			},
		);

		sections.forEach((section) => observer.observe(section));

		const handleEdgeScroll = () => {
			if (window.scrollY < 80) {
				setActiveSection("home");
			} else if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 60
			) {
				setActiveSection("contact");
			}
		};

		window.addEventListener("scroll", handleEdgeScroll, { passive: true });
		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", handleEdgeScroll);
		};
	}, [isLandingPage]);

	const handleTabClick = (event, sectionId) => {
		playNavSound();
		setMenuOpen(false);

		if (isLandingPage) {
			event.preventDefault();
			setActiveSection(sectionId);
			if (sectionId === "home") {
				window.scrollTo({ top: 0, behavior: "smooth" });
			} else {
				const target = document.getElementById(sectionId);
				if (target) {
					target.scrollIntoView({ behavior: "smooth", block: "start" });
				}
			}
		} else {
			window.scrollTo({ top: 0, behavior: "auto" });
		}
	};

	const handleBrandClick = () => {
		playNavSound();
		setMenuOpen(false);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<header className="navbar-wrapper">
			<nav className="navbar" aria-label="Main navigation">
				<Link to="/" className="nav-brand" onClick={handleBrandClick}>
					<span className="nav-brand-dot" aria-hidden="true" />
					<span>AK</span>
				</Link>

				<div className={`nav-links ${menuOpen ? "open" : ""}`}>
					{navLinks.map(({ to, sectionId, label }) => (
						<NavLink
							key={to}
							to={to}
							end={to === "/"}
							className={({ isActive }) => {
								const active = isLandingPage
									? activeSection === sectionId
									: isActive;
								return `nav-link ${active ? "active" : ""}`;
							}}
							onClick={(e) => handleTabClick(e, sectionId)}>
							{label}
						</NavLink>
					))}
				</div>

				<div className="nav-actions">
					<button
						type="button"
						className="nav-icon-btn nav-theme-btn"
						onClick={() => {
							playNavSound();
							toggleTheme();
						}}
						aria-label={
							theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
						}
						title={
							theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
						}>
						<i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} />
					</button>

					<button
						type="button"
						className="nav-icon-btn"
						onClick={() => setSoundEnabled((prev) => !prev)}
						aria-label={soundEnabled ? "Mute click sound" : "Enable click sound"}
						title={soundEnabled ? "Sound On" : "Sound Off"}>
						<i
							className={`fas ${
								soundEnabled ? "fa-volume-up" : "fa-volume-mute"
							}`}
						/>
					</button>

					<NavLink
						to="/login"
						className={({ isActive }) =>
							`nav-icon-btn nav-admin-btn ${isActive ? "active" : ""}`
						}
						onClick={() => {
							playNavSound();
							setMenuOpen(false);
						}}
						aria-label="Admin Portal"
						title="Admin Portal">
						<i className="fas fa-user-shield" />
					</NavLink>

					<button
						type="button"
						className="nav-icon-btn nav-menu-toggle"
						onClick={() => setMenuOpen((prev) => !prev)}
						aria-label={menuOpen ? "Close menu" : "Open menu"}
						aria-expanded={menuOpen}>
						<i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} />
					</button>
				</div>
			</nav>
		</header>
	);
}

export default Navbar;
