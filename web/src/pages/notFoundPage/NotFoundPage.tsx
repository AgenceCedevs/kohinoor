import { constants } from "@shared";
import type { ReactElement } from "react";
import { Link } from "react-router";
import Elephant from "../../components/elephant/Elephant";
import Seo from "../../components/seo/Seo";
import "./NotFoundPage.css";

function NotFoundPage(): ReactElement {
	const { COMPANY } = constants;

	return (
		<>
			<Seo title="Page introuvable" description="La page demandée est introuvable." noIndex />
			<main className="nf" id="main-content" tabIndex={-1}>
				<div className="nf__flower nf__flower--left" aria-hidden="true" />
				<div className="nf__flower nf__flower--right" aria-hidden="true" />

				<section className="nf__arch" aria-labelledby="nf-title">
					<Elephant className="nf__elephant" />
					<p className="nf__code">
						<span className="sr-only">Erreur </span>404
					</p>
					<h1 className="nf__title" id="nf-title">
						Page introuvable
					</h1>
					<p className="nf__script">Notre éléphant s’est égaré</p>
					<p className="nf__sub">L’adresse demandée n’existe pas ou a changé. Revenez à l’accueil ou consultez directement la carte.</p>

					<nav className="nf__actions" aria-label="Navigation de la page introuvable">
						<Link to={constants.ROUTE_HOME} className="nf__btn nf__btn--primary">
							Retour à l’accueil
						</Link>
						<Link to={constants.ROUTE_MENU} className="nf__btn nf__btn--ghost">
							Voir la carte
						</Link>
					</nav>

					<p className="nf__phone">
						Une question&nbsp;? <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
					</p>
				</section>
			</main>
		</>
	);
}

export default NotFoundPage;
