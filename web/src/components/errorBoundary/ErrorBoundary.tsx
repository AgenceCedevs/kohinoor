import type { ErrorInfo, ReactNode } from "react";
import { Component } from "react";
import Seo from "../seo/Seo";

type ErrorBoundaryProps = {
	children: ReactNode;
};

type ErrorBoundaryState = {
	hasError: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	state: ErrorBoundaryState = { hasError: false };

	static getDerivedStateFromError(): ErrorBoundaryState {
		return { hasError: true };
	}

	componentDidCatch(error: Error, info: ErrorInfo): void {
		if (import.meta.env.DEV) {
			console.error(error, info.componentStack);
		}
	}

	render(): ReactNode {
		if (this.state.hasError) {
			return (
				<main className="error-fallback">
					<Seo title="Erreur d'affichage" description="Une erreur empêche l'affichage de cette page." noIndex />
					<h1>Une erreur est survenue</h1>
					<p>La page n'a pas pu s'afficher. Vous pouvez réessayer.</p>
					<button type="button" className="btn btn--primary" onClick={() => this.setState({ hasError: false })}>
						Réessayer
					</button>
				</main>
			);
		}
		return this.props.children;
	}
}

export default ErrorBoundary;
