import type { ReactElement } from "react";
import { Suspense } from "react";
import { Outlet } from "react-router";
import Footer from "../footer/Footer";
import Header from "../header/Header";
import LocalBusinessSchema from "../seo/LocalBusinessSchema";

function Layout(): ReactElement {
	return (
		<>
			<LocalBusinessSchema />
			<div className="app-wrapper">
				<a className="skip-link" href="#main-content">
					Aller au contenu principal
				</a>
				<Header />
				<div className="main-content">
					<Suspense fallback={null}>
						<Outlet />
					</Suspense>
				</div>
				<Footer />
			</div>
		</>
	);
}

export default Layout;
