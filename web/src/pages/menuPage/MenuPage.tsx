import { constants } from "@shared";
import type { ReactElement } from "react";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import Elephant from "../../components/elephant/Elephant";
import Photo from "../../components/photo/Photo";
import Seo from "../../components/seo/Seo";
import { formatDishPrice, menuCategories } from "../../data/menu";
import "./MenuPage.css";

function MenuPage(): ReactElement {
	const { COMPANY } = constants;
	const pageRef = useRef<HTMLElement>(null);
	const tabsRef = useRef<HTMLElement>(null);

	useLayoutEffect(() => {
		const page = pageRef.current;
		const tabs = tabsRef.current;
		if (!page || !tabs) {
			return undefined;
		}
		const syncTabsHeight = (): void => {
			page.style.setProperty("--mp-tabs-h", `${tabs.offsetHeight}px`);
		};
		syncTabsHeight();
		const observer = new ResizeObserver(syncTabsHeight);
		observer.observe(tabs);
		return () => observer.disconnect();
	}, []);

	return (
		<>
			<Seo
				title="La carte"
				description="Découvrez la carte du restaurant indien Kohinoor à Saint-Nazaire : entrées, soupes, brochettes au tandoori et spécialités indiennes 100 % halal."
				path={constants.ROUTE_MENU}
				ogTitle={`${import.meta.env.VITE_APP_NAME} - La carte`}
				ogDescription="Entrées, brochettes au tandoori et spécialités indiennes halal à Saint-Nazaire."
				image="/og-image.webp"
			/>
			<main ref={pageRef} className="mp-page" id="main-content" tabIndex={-1}>
				<header className="mp-hero">
					<Elephant className="mp-hero__elephant mp-hero__elephant--left" tone="light" />
					<Elephant className="mp-hero__elephant mp-hero__elephant--right" tone="light" />
					<div className="mp-hero__inner">
						<span className="mp-hero__badge">100 % Halal certifié</span>
						<h1 className="mp-hero__title">La carte</h1>
						<p className="mp-hero__script">Spécialités indiennes</p>
					</div>
				</header>

				<div className="mp-container">
					{menuCategories.length > 1 && (
						<nav ref={tabsRef} className="mp-tabs" aria-label="Catégories de la carte">
							<ul className="mp-tabs__list">
								{menuCategories.map((category) => (
									<li key={category.id}>
										<a className={category.tone ? `mp-tabs__link mp-tabs__link--${category.tone}` : "mp-tabs__link"} href={`#${category.id}`}>
											{category.label}
										</a>
									</li>
								))}
							</ul>
						</nav>
					)}

					{menuCategories.map((category) => (
						<section className="mp-category" id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}>
							<h2 className="mp-category__title" id={`${category.id}-title`}>
								{category.label} <span className="mp-category__en">/ {category.labelEn}</span>
							</h2>
							<ul className="mp-list">
								{category.dishes.map((dish) => (
									<li className={`mp-dish${dish.image ? " mp-dish--photo" : ""}`} key={dish.name}>
										{dish.image && (
											<div className="mp-dish__photo">
												<Photo src={dish.image.src} alt={dish.image.alt} />
											</div>
										)}
										<div className="mp-dish__body">
											<div className="mp-dish__head">
												<h3 className="mp-dish__name">{dish.name}</h3>
												<span className="mp-dish__leader" aria-hidden="true" />
												<p className="mp-dish__price">{formatDishPrice(dish)}</p>
											</div>
											{dish.note && <p className="mp-dish__note">{dish.note}</p>}
											{dish.description && <p className="mp-dish__desc">{dish.description}</p>}
										</div>
									</li>
								))}
							</ul>
						</section>
					))}

					<aside className="mp-contact">
						<p className="mp-contact__text">Une question sur la carte ? Appelez-nous.</p>
						<div className="mp-contact__actions">
							<a href={COMPANY.phoneHref} className="mp-btn mp-btn--primary">
								{COMPANY.phoneDisplay}
							</a>
							<Link to={constants.ROUTE_HOME} className="mp-btn mp-btn--ghost">
								Retour à l'accueil
							</Link>
						</div>
					</aside>
				</div>
			</main>
		</>
	);
}

export default MenuPage;
