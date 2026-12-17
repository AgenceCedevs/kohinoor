import { constants } from "@shared";
import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import BrandLogo from "../brand/BrandLogo";
import type { LegalKind } from "../legalModal/LegalModal";
import LegalModal from "../legalModal/LegalModal";
import "./Footer.css";

function Footer(): ReactElement {
	const [legal, setLegal] = useState<LegalKind | null>(null);

	useEffect(() => {
		const syncLegalFromHash = (): void => {
			if (window.location.hash === "#mentions-legales") {
				setLegal("mentions");
			} else if (window.location.hash === "#cgu") {
				setLegal("cgu");
			} else {
				setLegal(null);
			}
		};

		syncLegalFromHash();
		window.addEventListener("hashchange", syncLegalFromHash);
		return () => window.removeEventListener("hashchange", syncLegalFromHash);
	}, []);

	const openLegal = (kind: LegalKind): void => {
		const hash = kind === "mentions" ? "#mentions-legales" : "#cgu";
		window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${hash}`);
		setLegal(kind);
	};

	const closeLegal = (): void => {
		if (window.location.hash === "#mentions-legales" || window.location.hash === "#cgu") {
			window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
		}
		setLegal(null);
	};

	return (
		<footer className="footer" id="footer">
			<div className="container footer__grid">
				<div className="footer__brand">
					<BrandLogo variant="footer" />
					<p>{constants.COMPANY.slogan}</p>
				</div>

				<nav className="footer__col" aria-label="Plan du site">
					<h2 className="footer__title">Navigation</h2>
					<ul className="footer__list">
						<li>
							<Link to={constants.ROUTE_HOME} className="footer__link">
								Accueil
							</Link>
						</li>
						{constants.NAV_LINKS.map((link) => (
							<li key={link.to}>
								<Link to={link.to} className="footer__link">
									{link.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className="footer__col">
					<h2 className="footer__title">Nous trouver</h2>
					<address className="footer__address">
						<p>
							<a className="footer__link" href={constants.COMPANY.phoneHref}>
								{constants.COMPANY.phoneDisplay}
							</a>
						</p>
						<p>
							<a className="footer__link" href={constants.COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer">
								{constants.COMPANY.street}
								<br />
								{constants.COMPANY.postalCode} {constants.COMPANY.city}
							</a>
						</p>
						<ul className="footer__hours">
							{constants.COMPANY.hours.map((line) => (
								<li key={line.days} className="footer__hours-row">
									<span className="footer__hours-days">{line.days}</span>
									{line.slots.map((slot) => (
										<span key={slot} className="footer__hours-time">
											{slot}
										</span>
									))}
								</li>
							))}
						</ul>
						<p>
							<a className="footer__link" href={`mailto:${constants.COMPANY.email}`}>
								{constants.COMPANY.email}
							</a>
						</p>
					</address>
				</div>

				<div className="footer__col">
					<h2 className="footer__title">Informations</h2>
					<ul className="footer__list">
						<li>
							<button type="button" className="footer__link footer__legal-button" aria-haspopup="dialog" onClick={() => openLegal("mentions")}>
								Mentions légales
							</button>
						</li>
						<li>
							<button type="button" className="footer__link footer__legal-button" aria-haspopup="dialog" onClick={() => openLegal("cgu")}>
								CGU
							</button>
						</li>
						<li>
							<a className="footer__link" href={constants.COMPANY.googleReviewUrl} target="_blank" rel="noopener noreferrer">
								Laisser un avis Google
							</a>
						</li>
						{constants.COMPANY.socials.map((social) => (
							<li key={social.label}>
								<a className="footer__link" href={social.href} target="_blank" rel="noopener noreferrer">
									{social.label}
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className="footer__bottom">
				<div className="container">
					<p className="footer__credits">
						© {new Date().getFullYear()} {constants.COMPANY.name} | Tous droits réservés | site internet développé par{" "}
						<a className="footer__link" href="https://cedevs.fr" target="_blank" rel="noopener noreferrer">
							cedevs.fr
						</a>{" "}
						– Hébergé en France
					</p>
				</div>
			</div>
			<LegalModal kind={legal} onClose={closeLegal} />
		</footer>
	);
}

export default Footer;
