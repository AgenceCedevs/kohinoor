import { constants } from "@shared";
import type { ReactElement } from "react";
import { lazy, useEffect, useRef } from "react";
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from "react-router";
import Layout from "./components/layout/Layout";
import NotFoundPage from "./pages/notFoundPage/NotFoundPage";

const HomePage = lazy(() => import("./pages/homePage/HomePage"));
const MenuPage = lazy(() => import("./pages/menuPage/MenuPage"));

function RouteFocus(): null {
	const { pathname } = useLocation();
	const previousPathname = useRef<string>(pathname);

	useEffect(() => {
		if (previousPathname.current === pathname) {
			return;
		}
		previousPathname.current = pathname;
		document.getElementById("main-content")?.focus({ preventScroll: true });
	}, [pathname]);

	return null;
}

function HashScroll(): null {
	const { hash } = useLocation();

	useEffect(() => {
		if (!hash || hash === "#mentions-legales" || hash === "#cgu") {
			return undefined;
		}
		const id = decodeURIComponent(hash.slice(1));
		let attempts = 0;
		let frame = 0;
		const scrollToTarget = (): void => {
			const target = document.getElementById(id);
			if (target) {
				target.scrollIntoView();
				return;
			}
			attempts += 1;
			if (attempts < 60) {
				frame = window.requestAnimationFrame(scrollToTarget);
			}
		};
		scrollToTarget();
		return () => window.cancelAnimationFrame(frame);
	}, [hash]);

	return null;
}

function SmoothHashLinks(): null {
	useEffect(() => {
		const root = document.documentElement;
		let timer = 0;

		const onClick = (event: MouseEvent): void => {
			if (!(event.target instanceof Element) || !event.target.closest("a[href*='#']")) {
				return;
			}
			root.classList.add("is-smooth-scroll");
			window.clearTimeout(timer);
			timer = window.setTimeout(() => root.classList.remove("is-smooth-scroll"), 1200);
		};

		document.addEventListener("click", onClick, true);
		return () => {
			document.removeEventListener("click", onClick, true);
			window.clearTimeout(timer);
		};
	}, []);

	return null;
}

function Root(): ReactElement {
	return (
		<>
			<Outlet />
			<RouteFocus />
			<HashScroll />
			<SmoothHashLinks />
			<ScrollRestoration />
		</>
	);
}

const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter([
	{
		path: "/",
		element: <Root />,
		children: [
			{
				element: <Layout />,
				errorElement: <NotFoundPage />,
				children: [
					{ index: true, element: <HomePage /> },
					{ path: constants.ROUTE_MENU, element: <MenuPage /> },
				],
			},
		],
	},
	{ path: "*", element: <NotFoundPage /> },
]);

export default router;
