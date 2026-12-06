/** @format */
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { fetchPortfolio, SERVER_URL } from "../api";
import { io } from "socket.io-client";
import Loader from "./Loader";
import "./Home.css";

const socket = io(SERVER_URL);

const socialLinks = [
	{
		name: "GitHub",
		href: "https://github.com/kashyapanjali",
		icon: "fab fa-github",
	},
	{
		name: "LinkedIn",
		href: "https://www.linkedin.com/in/anjalikashyap97/",
		icon: "fab fa-linkedin-in",
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/anjalika_shyap/",
		icon: "fab fa-instagram",
	},
	{
		name: "X",
		href: "https://x.com/anjali801421",
		icon: "fab fa-twitter",
	},
	{
		name: "Facebook",
		href: "https://www.facebook.com/profile.php?id=61557864083972",
		icon: "fab fa-facebook-f",
	},
];

const RESUME_FILENAME = "Anjali_Kashyap_Resume.pdf";

function Home({ onScrollToSection }) {
	const [profilePic, setProfilePic] = useState(
		"https://via.placeholder.com/320",
	);
	const [resume, setResume] = useState("");
	const [loading, setLoading] = useState(true);
	const [showResumeModal, setShowResumeModal] = useState(false);
	const [downloadingResume, setDownloadingResume] = useState(false);

	useEffect(() => {
		let isMounted = true;

		const getPortfolioData = async () => {
			try {
				const data = await fetchPortfolio();
				if (!isMounted) return;
				if (data?.profilePic) {
					setProfilePic(data.profilePic);
				}
				if (data?.resume) {
					setResume(data.resume);
				}
			} finally {
				if (isMounted) setLoading(false);
			}
		};

		getPortfolioData();

		const handleRealtimeUpdate = (data) => {
			if (data.profilePic) {
				setProfilePic(data.profilePic);
			}
			if (data.resume) {
				setResume(data.resume);
			}
		};

		socket.on("portfolioUpdated", handleRealtimeUpdate);

		return () => {
			isMounted = false;
			socket.off("portfolioUpdated", handleRealtimeUpdate);
		};
	}, []);

	useEffect(() => {
		if (!showResumeModal) return undefined;

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				setShowResumeModal(false);
			}
		};

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [showResumeModal]);

	const activeResumeUrl = resume || "/Resume_Anjali.pdf";
	const embeddedResumeUrl = activeResumeUrl.includes("#")
		? activeResumeUrl
		: `${activeResumeUrl}#toolbar=0&navpanes=0`;

	const handleDownloadResume = async () => {
		try {
			setDownloadingResume(true);
			const response = await fetch(activeResumeUrl);
			if (!response.ok) throw new Error("Resume fetch failed");
			const blob = await response.blob();
			const blobUrl = window.URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = blobUrl;
			anchor.download = RESUME_FILENAME;
			document.body.appendChild(anchor);
			anchor.click();
			anchor.remove();
			window.URL.revokeObjectURL(blobUrl);
		} catch (err) {
			window.open(activeResumeUrl, "_blank", "noopener,noreferrer");
		} finally {
			setDownloadingResume(false);
		}
	};

	if (loading && !onScrollToSection) {
		return (
			<div className="home page-section">
				<Loader message="Loading portfolio..." />
			</div>
		);
	}

	return (
		<section className="home page-section">
			<div className="hero">
				<div className="hero-text">
					<div className="status-pill">
						<span className="status-dot" aria-hidden="true" />
						<span>Full Stack &amp; Mobile App Developer • B.Tech Graduate &apos;26</span>
					</div>

					<h1>
						Hi, I&apos;m <span className="gradient-text">Anjali Kashyap</span>
					</h1>

					<p className="hero-bio">
						A passionate <strong>Full Stack &amp; Mobile App Developer</strong>{" "}
						dedicated to crafting scalable web and mobile digital
						experiences—from quick-commerce platforms to AI-powered
						applications.
					</p>

					<div className="hero-actions">
						<button
							type="button"
							onClick={() => setShowResumeModal(true)}
							className="btn-primary">
							<span>View Resume</span>
							<i className="fas fa-file-pdf" />
						</button>
						{onScrollToSection ? (
							<button
								type="button"
								className="btn-secondary"
								onClick={() => onScrollToSection("project")}>
								<span>Explore Projects</span>
								<i className="fas fa-code" />
							</button>
						) : (
							<Link to="/project" className="btn-secondary">
								<span>Explore Projects</span>
								<i className="fas fa-code" />
							</Link>
						)}
					</div>

					<div className="hero-stats">
						<div className="stat-item">
							<span className="stat-value">9.12</span>
							<span className="stat-label">B.Tech CGPA</span>
						</div>
						<div className="stat-divider" aria-hidden="true" />
						<div className="stat-item">
							<span className="stat-value">4+</span>
							<span className="stat-label">Deployed Apps</span>
						</div>
						<div className="stat-divider" aria-hidden="true" />
						<div className="stat-item">
							<span className="stat-value">Web &amp; Mobile</span>
							<span className="stat-label">MERN &amp; App Dev</span>
						</div>
					</div>
				</div>

				<div className="hero-image-wrap">
					<div className="hero-image-glow" aria-hidden="true" />
					<div className="hero-image-card">
						<img
							src={profilePic || "https://via.placeholder.com/320"}
							alt="Anjali Kashyap"
							className="profile-photo"
						/>
						<div className="profile-caption">
							<span className="caption-dot" aria-hidden="true" />
							<span>Open to Opportunities</span>
						</div>
					</div>
				</div>
			</div>

			<div className="social-dock">
				<span className="social-dock-label">Connect with me</span>
				<div className="social-dock-links">
					{socialLinks.map(({ name, href, icon }) => (
						<a
							key={name}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="social-pill"
							aria-label={name}
							title={name}>
							<i className={icon} />
						</a>
					))}
				</div>
			</div>

			{onScrollToSection && (
				<button
					type="button"
					className="scroll-cue"
					onClick={() => onScrollToSection("about")}
					aria-label="Scroll down to view more sections">
					<span>Scroll to explore</span>
					<i className="fas fa-chevron-down" />
				</button>
			)}

			{showResumeModal &&
				typeof document !== "undefined" &&
				createPortal(
					<div
						className="resume-modal-backdrop"
						role="dialog"
						aria-modal="true"
						aria-labelledby="resume-modal-title"
						onClick={() => setShowResumeModal(false)}>
						<div
							className="resume-modal"
							onClick={(event) => event.stopPropagation()}>
							<div className="resume-modal-header">
								<div className="resume-modal-title-wrap">
									<span className="resume-file-badge" aria-hidden="true">
										<i className="fas fa-file-pdf" />
									</span>
									<div>
										<h2 id="resume-modal-title">{RESUME_FILENAME}</h2>
										<p>Anjali Kashyap • Full Stack &amp; Mobile App Developer</p>
									</div>
								</div>

								<div className="resume-modal-actions">
									<button
										type="button"
										className="btn-primary resume-download-btn"
										onClick={handleDownloadResume}
										disabled={downloadingResume}>
										<i className="fas fa-download" />
										<span>
											{downloadingResume ? "Downloading..." : "Download PDF"}
										</span>
									</button>

									<a
										href={activeResumeUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="resume-icon-btn"
										aria-label="Open resume in new tab"
										title="Open in new tab">
										<i className="fas fa-arrow-up-right-from-square" />
									</a>

									<button
										type="button"
										className="resume-icon-btn"
										onClick={() => setShowResumeModal(false)}
										aria-label="Close resume viewer"
										title="Close">
										<i className="fas fa-times" />
									</button>
								</div>
							</div>

							<div className="resume-modal-body">
								<iframe
									src={embeddedResumeUrl}
									title={RESUME_FILENAME}
									className="resume-iframe"
								/>
							</div>
						</div>
					</div>,
					document.body,
				)}
		</section>
	);
}

export default Home;
