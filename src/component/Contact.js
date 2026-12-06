/** @format */
import React from "react";
import "./Contact.css";

const contactChannels = [
	{
		title: "Email",
		value: "anjalikashyap9608@gmail.com",
		href: "mailto:anjalikashyap9608@gmail.com",
		icon: "fas fa-envelope",
		external: false,
	},
	{
		title: "Phone",
		value: "+91 9608411997",
		href: "tel:+919608411997",
		icon: "fas fa-phone",
		external: false,
	},
	{
		title: "LinkedIn",
		value: "linkedin.com/in/anjalikashyap97",
		href: "https://www.linkedin.com/in/anjalikashyap97/",
		icon: "fab fa-linkedin-in",
		external: true,
	},
	{
		title: "GitHub",
		value: "github.com/kashyapanjali",
		href: "https://github.com/kashyapanjali",
		icon: "fab fa-github",
		external: true,
	},
	{
		title: "Location",
		value: "Tangi - Cuttack, Odisha, India",
		href: null,
		icon: "fas fa-location-dot",
		external: false,
	},
];

function Contact() {
	return (
		<section id="contact" className="contact page-section">
			<div className="section-header">
				<p className="section-tag">Connect</p>
				<h1 className="section-title">
					Get in <span className="gradient-text">Touch</span>
				</h1>
				<p className="section-subtitle">
					Open to full-stack web, mobile app development, and software
					engineering roles or collaborative projects. Reach out directly through
					any channel below.
				</p>
			</div>

			<div className="contact-grid">
				{contactChannels.map((item) => (
					<article className="contact-card" key={item.title}>
						<div className="contact-icon">
							<i className={item.icon} />
						</div>
						<div className="contact-info">
							<h2>{item.title}</h2>
							{item.href ? (
								<a
									href={item.href}
									target={item.external ? "_blank" : undefined}
									rel={item.external ? "noopener noreferrer" : undefined}>
									{item.value}
								</a>
							) : (
								<p>{item.value}</p>
							)}
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default Contact;
