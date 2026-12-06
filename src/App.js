/** @format */

import "./App.css";
import { ThemeProvider } from "./context/ThemeContext";
import LandingPage from "./component/LandingPage";
import About from "./component/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Work from "./component/Work";
import Skill from "./component/Skill";
import Project from "./component/Project";
import Certificate from "./component/Certificate";
import Contact from "./component/Contact";
import AdminLogin from "./component/AdminLogin";
import Admin from "./component/Admin";

function App() {
	return (
		<ThemeProvider>
			<Router>
				<div className="app-shell">
					<Navbar />
					<main className="page-main">
						<Routes>
							<Route path="/" element={<LandingPage />} />
							<Route path="/login" element={<AdminLogin />} />
							<Route path="/admin" element={<Admin />} />
							<Route path="/about" element={<About />} />
							<Route path="/work" element={<Work />} />
							<Route path="/skills" element={<Skill />} />
							<Route path="/project" element={<Project />} />
							<Route path="/certificate" element={<Certificate />} />
							<Route path="/contact" element={<Contact />} />
						</Routes>
					</main>
				</div>
			</Router>
		</ThemeProvider>
	);
}

export default App;
