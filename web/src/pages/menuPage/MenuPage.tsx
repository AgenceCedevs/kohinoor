import { constants } from "@shared";
import type { ReactElement } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Elephant from "../../components/elephant/Elephant";
import Photo from "../../components/photo/Photo";
import Seo from "../../components/seo/Seo";
import type { Dish, MenuCategory, ServiceMode } from "../../data/menu";
import { formatDishPrice, isDineIn, isTakeaway, menuCategories } from "../../data/menu";
import "./MenuPage.css";

type ServiceFilter = "all" | "dine-in" | "takeaway";

type PriceGroup = {
	modes: readonly ServiceMode[];
	price: string;
};

const SERVICE_MODES: readonly ServiceMode[] = ["dine-in", "takeaway"];

const SERVICE_LABELS: Record<ServiceMode, string> = {
	"dine-in": "Sur place",
	takeaway: "À emporter",
};

function getPriceGroups(dish: Dish, filter: ServiceFilter): readonly PriceGroup[] {
	const modes: readonly ServiceMode[] = SERVICE_MODES.filter((mode) => (filter === "all" || filter === mode) && (mode === "dine-in" ? isDineIn(dish) : isTakeaway(dish)));
	const groups: readonly PriceGroup[] = modes.map((mode) => ({ modes: [mode], price: formatDishPrice(dish, mode) }));
	const samePrice: boolean = groups.length === 2 && groups[0]?.price === groups[1]?.price;

	return samePrice ? [{ modes, price: formatDishPrice(dish, "dine-in") }] : groups;
}

function MenuPage(): ReactElement {
	const { COMPANY } = constants;
	const pageRef = useRef<HTMLElement>(null);
	const tabsRef = useRef<HTMLDivElement>(null);
	const [serviceFilter, setServiceFilter] = useState<ServiceFilter>("all");

	const matchesFilter = (dish: Dish): boolean => {
		if (serviceFilter === "dine-in") {
			return isDineIn(dish);
		}
		if (serviceFilter === "takeaway") {
			return isTakeaway(dish);
		}
		return true;
	};

	const visibleCategories: readonly MenuCategory[] = menuCategories.flatMap((category) => {
		const dishes: readonly Dish[] = category.dishes.filter(matchesFilter);
		return dishes.length > 0 ? [{ ...category, dishes }] : [];
	});

	const selectFilter = (filter: ServiceFilter): void => {
		setServiceFilter(filter);
	};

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
					<div ref={tabsRef} className="mp-tabs">
						{visibleCategories.length > 1 && (
							<nav aria-label="Catégories de la carte">
								<ul className="mp-tabs__list">
									{visibleCategories.map((category) => (
										<li key={category.id}>
											<Link className={category.tone ? `mp-tabs__link mp-tabs__link--${category.tone}` : "mp-tabs__link"} to={`#${category.id}`}>
												{category.label}
											</Link>
										</li>
									))}
								</ul>
							</nav>
						)}
						<fieldset className="mp-legend" aria-label="Filtrer les plats par service">
							<button type="button" className="mp-dish__service mp-dish__service--dine-in" aria-pressed={serviceFilter === "all"} onClick={() => selectFilter("all")}>
								Tous
							</button>
							<button type="button" className="mp-dish__service mp-dish__service--dine-in" aria-pressed={serviceFilter === "dine-in"} onClick={() => selectFilter("dine-in")}>
								Sur place
							</button>
							<button type="button" className="mp-dish__service mp-dish__service--takeaway" aria-pressed={serviceFilter === "takeaway"} onClick={() => selectFilter("takeaway")}>
								À emporter
							</button>
							<span className="mp-legend__note">À emporter : plats servis sans riz ni accompagnement</span>
						</fieldset>
					</div>

					{visibleCategories.map((category) => (
						<section className="mp-category" id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}>
							<h2 className="mp-category__title" id={`${category.id}-title`}>
								{category.label}{" "}
								<span className="mp-category__en" lang="en">
									/ {category.labelEn}
								</span>
							</h2>
							<ul className="mp-list">
								{category.dishes.map((dish) => (
									<li className={`mp-dish${dish.image ? " mp-dish--photo" : ""}`} key={dish.name}>
										{dish.image && (
											<div className="mp-dish__photo">
												<Photo src={dish.image.src} alt={dish.image.alt} width={96} height={96} />
											</div>
										)}
										<div className="mp-dish__body">
											<div className="mp-dish__head">
												<h3 className="mp-dish__name">{dish.name}</h3>
												<span className="mp-dish__leader" aria-hidden="true" />
												<div className="mp-dish__prices">
													{getPriceGroups(dish, serviceFilter).map((group) => (
														<p className="mp-dish__price-line" key={group.modes.join("-")}>
															{group.modes.map((mode) => (
																<span className={`mp-dish__service mp-dish__service--${mode}`} key={mode}>
																	{SERVICE_LABELS[mode]}
																</span>
															))}
															<span className="mp-dish__price">{group.price}</span>
														</p>
													))}
												</div>
											</div>
											{dish.note && <p className="mp-dish__note">{dish.note}</p>}

											{dish.description && <p className="mp-dish__desc">{dish.description}</p>}
											{dish.details && dish.details.length > 0 && (
												<ul className="mp-dish__details">
													{dish.details.map((detail) => (
														<li key={detail}>{detail}</li>
													))}
												</ul>
											)}
										</div>
									</li>
								))}
							</ul>
						</section>
					))}

					<aside className="mp-contact">
						<p className="mp-contact__text">Une question sur la carte&nbsp;? Appelez-nous.</p>
						<div className="mp-contact__actions">
							<a href={COMPANY.phoneHref} className="mp-btn mp-btn--primary">
								{COMPANY.phoneDisplay}
							</a>
							<Link to={constants.ROUTE_HOME} className="mp-btn mp-btn--ghost">
								Retour à l’accueil
							</Link>
						</div>
					</aside>
				</div>
			</main>
		</>
	);
}

export default MenuPage;
