/** @format */
import React, { createContext, useContext, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "portfolio-theme";
const ThemeContext = createContext({
	theme: "dark",
	toggleTheme: () => {},
});

const getInitialTheme = () => {
	if (typeof window === "undefined") return "dark";
	try {
		const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "light" || saved === "dark") return saved;
		if (
			window.matchMedia &&
			window.matchMedia("(prefers-color-scheme: light)").matches
		) {
			return "light";
		}
	} catch (e) {
		// Ignore storage access errors
	}
	return "dark";
};

export function ThemeProvider({ children }) {
	const [theme, setTheme] = useState(getInitialTheme);

	useEffect(() => {
		const root = document.documentElement;
		root.setAttribute("data-theme", theme);
		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch (e) {
			// Ignore storage access errors
		}
		const themeMeta = document.querySelector('meta[name="theme-color"]');
		if (themeMeta) {
			themeMeta.setAttribute(
				"content",
				theme === "light" ? "#ffffff" : "#000000",
			);
		}
	}, [theme]);

	useEffect(() => {
		if (!window.matchMedia) return undefined;
		const media = window.matchMedia("(prefers-color-scheme: light)");
		const handleSystemChange = (event) => {
			try {
				if (!window.localStorage.getItem(THEME_STORAGE_KEY)) {
					setTheme(event.matches ? "light" : "dark");
				}
			} catch (e) {
				// Ignore storage access errors
			}
		};
		media.addEventListener("change", handleSystemChange);
		return () => media.removeEventListener("change", handleSystemChange);
	}, []);

	const toggleTheme = () => {
		setTheme((prev) => (prev === "dark" ? "light" : "dark"));
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	return useContext(ThemeContext);
}
