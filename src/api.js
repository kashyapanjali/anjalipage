import axios from "axios";

const hostname = typeof window !== "undefined" ? window.location.hostname : "";
const isLocal =
	process.env.NODE_ENV === "development" ||
	hostname === "localhost" ||
	hostname === "127.0.0.1" ||
	hostname.startsWith("192.168.") ||
	hostname.startsWith("10.") ||
	hostname.startsWith("172.") ||
	hostname.endsWith(".local");

export const SERVER_URL =
	process.env.REACT_APP_SERVER_URL ||
	(isLocal
		? `http://${hostname && hostname !== "" ? hostname : "localhost"}:5000`
		: "https://anjalipagebackend.onrender.com");

export const API_BASE_URL = `${SERVER_URL}/api/users`;

// Fetch portfolio data
export const fetchPortfolio = async () => {
	try {
		const response = await axios.get(`${API_BASE_URL}/portfolio`);
		return response.data;
	} catch (error) {
		console.error("Error fetching portfolio:", error);
		return null;
	}
};
