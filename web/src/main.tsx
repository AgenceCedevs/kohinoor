import type { ReactElement } from "react";
import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/caveat/latin-400.css";
import "./global.css";
import App from "./App";

const rootElement: HTMLElement | null = document.getElementById("root");

if (!rootElement) {
	throw new Error("Root element not found");
}

const app: ReactElement = (
	<React.StrictMode>
		<App />
	</React.StrictMode>
);

createRoot(rootElement).render(app);
