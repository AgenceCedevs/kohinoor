import type { ReactElement } from "react";
import { lazy, useEffect, useRef } from "react";
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from "react-router";
import Layout from "./components/layout/Layout";
import NotFoundPage from "./pages/notFoundPage/NotFoundPage";

const HomePage = lazy(() => import("./pages/homePage/HomePage"));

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

function Root(): ReactElement {
	return (
		<>
			<Outlet />
			<RouteFocus />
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
				children: [{ index: true, element: <HomePage /> }],
			},
		],
	},
	{ path: "*", element: <NotFoundPage /> },
]);

export default router;
