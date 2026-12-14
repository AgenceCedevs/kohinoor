import barlowUrl from "@fontsource/barlow/files/barlow-latin-400-normal.woff2?url";
import type { ReactElement } from "react";
import React from "react";
import { preload } from "react-dom";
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

preload(barlowUrl, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

// Retire les balises SEO statiques ou prérendues : React les recrée.
for (const element of document.head.querySelectorAll('title, meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"]')) {
	element.remove();
}

createRoot(rootElement).render(app);
