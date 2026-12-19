import { constants } from "@shared";
import type { ReactElement } from "react";
import { Link } from "react-router";
import Photo from "../../components/photo/Photo";
import Seo from "../../components/seo/Seo";
import type { MenuCategory } from "../../data/menu";
import { formatPrice, getStartingPrice, menuCategories } from "../../data/menu";
import "./HomePage.css";

const facts: readonly string[] = ["100 % halal", "Cuisson au tandoor", "Menu midi à partir de 13 € en semaine", "Thali végétarien", "Réceptions et repas d'affaires"];

const highlightedCategories: readonly MenuCategory[] = menuCategories.filter((category) => category.tone !== undefined);

function HomePage(): ReactElement {
	const { COMPANY } = constants;

	return (
		<>
			<Seo
				title="Restaurant indien halal à Saint-Nazaire"
				description="Kohinoor, restaurant indien 100 % halal à Saint-Nazaire : samossa, sheesh kebab, saumon tikka et spécialités indiennes, sur place, à emporter ou pour vos réceptions."
				path={constants.ROUTE_HOME}
				ogTitle={`${import.meta.env.VITE_APP_NAME} - Spécialités indiennes à Saint-Nazaire`}
				ogDescription="Cuisine indienne halal, épices et cuisson au tandoori au cœur de Saint-Nazaire."
				image="/og-image.webp"
			/>
			<main className="hp-home" id="main-content" tabIndex={-1}>
				{/* HERO */}
				<section className="hp-hero" aria-labelledby="hp-hero-title">
					<div className="hp-hero__flower hp-hero__flower--left" aria-hidden="true" />
					<div className="hp-hero__flower hp-hero__flower--right" aria-hidden="true" />
					<div className="hp-hero__arch">
						<span className="hp-badge">100 % Halal certifié · Saint-Nazaire</span>
						<h1 className="hp-hero__title" id="hp-hero-title">
							<span className="hp-hero__name">{COMPANY.name}</span>
							<span className="hp-hero__script">Spécialités indiennes</span>
						</h1>
						<p className="hp-hero__sub">Épices, tandoori et recettes venues d'Inde, à déguster sur place au centre de Saint-Nazaire ou à emporter.</p>
						<div className="hp-hero__cta">
							<Link to={constants.ROUTE_MENU} className="hp-btn hp-btn--primary">
								Découvrir la carte
							</Link>
							<a href={COMPANY.phoneHref} className="hp-btn hp-btn--ghost">
								Appeler le {COMPANY.phoneDisplay}
							</a>
						</div>
					</div>
				</section>

				{/* ABOUT */}
				<section className="hp-about" id="restaurant">
					<div className="hp-section-inner">
						<header className="hp-section-head">
							<p className="hp-eyebrow">Notre histoire</p>
							<h2>Currys, biryanis et grillades au tandoor</h2>
						</header>
						<div className="hp-about__layout">
							<div className="hp-about__text">
								<p>Au Kohinoor, la carte suit les recettes indiennes : currys de poulet, d'agneau ou de crevettes, biryanis au riz basmati et brochettes grillées au tandoor, le four traditionnel qui donne au poulet tikka et au sheesh kebab leur goût grillé.</p>
								<p>Toute la viande est halal. Le midi en semaine, le menu rapide à 13 € comprend un plat tandoori, un raïta, du riz, un nan au fromage et un légume au choix.</p>
								<p>Le Kohinoor vous reçoit pour célébrer une occasion particulière, réunir vos proches autour d'un même repas ou accueillir vos collaborateurs le temps d'un déjeuner d'affaires. Contactez-nous pour préparer votre venue.</p>
								<p>Le nom du restaurant vient du Koh-i-Noor, l'un des diamants les plus célèbres au monde.</p>
								<ul className="hp-about__facts">
									{facts.map((fact) => (
										<li key={fact}>{fact}</li>
									))}
								</ul>
							</div>
							<div className="hp-about__photos">
								<div className="hp-about__photo">
									<Photo src="/images/restaurant/vegetarien.webp" width={800} height={600} alt="Assortiment de plats végétariens avec dal, chapati et gulab jamun" />
								</div>
								<div className="hp-about__photo">
									<Photo src="/images/restaurant/biryani.webp" width={800} height={600} alt="Biryani à la viande, riz basmati et fruits secs" />
								</div>
								<div className="hp-about__photo">
									<Photo src="/images/restaurant/grillades.webp" width={800} height={600} alt="Morceaux de viande grillés servis sur un nan" />
								</div>
								<div className="hp-about__photo">
									<Photo src="/images/restaurant/curry.webp" width={800} height={600} alt="Curry de poulet aux noix de cajou" />
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* FEATURED DISHES */}
				<section className="hp-dishes" id="specialites">
					<div className="hp-section-inner">
						<header className="hp-section-head hp-section-head--center">
							<p className="hp-eyebrow">À la carte</p>
							<h2>Un avant-goût de notre carte</h2>
							<ul className="hp-tags" aria-label="Nos services">
								<li className="hp-tag">100 % halal</li>
								<li className="hp-tag">Sur place</li>
								<li className="hp-tag">À emporter</li>
							</ul>
							<p className="hp-dishes__intro">Choisissez une catégorie pour la découvrir, ou parcourez la carte complète avec les accompagnements, les pains, les boissons et les vins.</p>
						</header>
						<ul className="hp-cats">
							{highlightedCategories.map((category) => (
								<li key={category.id}>
									<Link to={`${constants.ROUTE_MENU}#${category.id}`} className={`hp-cat hp-cat--${category.tone}`}>
										<h3 className="hp-cat__name">
											{category.label}{" "}
											<span className="hp-cat__en" lang="en">
												{category.labelEn}
											</span>
										</h3>
										<p className="hp-cat__dishes">
											{category.dishes
												.filter((dish) => dish.supplement !== true)
												.slice(0, 3)
												.map((dish) => dish.name)
												.join(", ")}
										</p>
										<div className="hp-cat__foot">
											<p className="hp-cat__price">À partir de {formatPrice(getStartingPrice(category))}</p>
											<span className="hp-cat__more">Voir sur la carte</span>
										</div>
									</Link>
								</li>
							))}
						</ul>
						<div className="hp-dishes__more">
							<Link to={constants.ROUTE_MENU} className="hp-btn hp-btn--primary">
								Voir toute la carte
							</Link>
						</div>
					</div>
				</section>

				{/* PRACTICAL INFO */}
				<section className="hp-info" id="infos">
					<div className="hp-section-inner">
						<header className="hp-section-head">
							<p className="hp-eyebrow">Nous trouver</p>
							<h2>Rendez-nous visite</h2>
						</header>
						<div className="hp-info__layout">
							<div className="hp-info__card">
								<h3>Adresse</h3>
								<p>
									<a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer">
										{COMPANY.street}
										<br />
										{COMPANY.postalCode} {COMPANY.city}
									</a>
								</p>
								<h3>Téléphone</h3>
								<p>
									Fixe : <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
									<br />
									Mobile : <a href={COMPANY.mobileHref}>{COMPANY.mobileDisplay}</a>
								</p>
								<h3>Horaires</h3>
								<ul className="hp-info__hours">
									{COMPANY.hours.map((entry) => (
										<li key={entry.days}>
											<span className="hp-info__days">{entry.days}</span> : {entry.slots.join(" et ")}
										</li>
									))}
								</ul>
							</div>
							<div className="hp-info__map">
								<iframe title={`Plan d'accès - ${COMPANY.name}`} src={COMPANY.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
							</div>
						</div>
					</div>
				</section>

				{/* CTA */}
				<section className="hp-cta">
					<div className="hp-section-inner hp-section-inner--narrow hp-cta__inner">
						<header>
							<h2>Envie d'un voyage gustatif en Inde ?</h2>
							<p>Appelez-nous pour réserver une table, célébrer une occasion ou organiser un repas d'affaires, ou parcourez la carte pour préparer votre venue.</p>
						</header>
						<div className="hp-cta__actions">
							<Link to={constants.ROUTE_MENU} className="hp-btn hp-btn--gold hp-btn--lg">
								Voir la carte
							</Link>
							<a href={COMPANY.phoneHref} className="hp-btn hp-btn--outline-light hp-btn--lg">
								{COMPANY.phoneDisplay}
							</a>
						</div>
					</div>
				</section>
			</main>
		</>
	);
}

export default HomePage;
