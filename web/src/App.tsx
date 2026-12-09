import type { ReactElement } from "react";
import { HelmetProvider } from "react-helmet-async";
import { RouterProvider } from "react-router";
import ErrorBoundary from "./components/errorBoundary/ErrorBoundary";
import router from "./router";

function App(): ReactElement {
	return (
		<HelmetProvider>
			<ErrorBoundary>
				<RouterProvider router={router} />
			</ErrorBoundary>
		</HelmetProvider>
	);
}

export default App;
