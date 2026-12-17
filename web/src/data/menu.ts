export type DishImage = {
	src: string;
	alt: string;
};

export type DishVariant = {
	label: string;
	price: number;
};

/** Mode de service : sur place uniquement, à emporter uniquement, ou les deux. */
export type DishService = "dine-in" | "takeaway" | "both";

export type ServiceMode = Exclude<DishService, "both">;

export type Dish = {
	name: string;
	/** Prix sur place (ou prix à emporter pour un plat uniquement à emporter). */
	price: number;
	/** Prix à emporter, à renseigner seulement s'il diffère du prix sur place. */
	takeawayPrice?: number;
	service: DishService;
	description?: string;
	note?: string;
	details?: readonly string[];
	variants?: readonly DishVariant[];
	supplement?: boolean;
	featured?: boolean;
	image?: DishImage;
};

export type CategoryTone = "menus" | "starters" | "mains" | "desserts";

export type MenuCategory = {
	id: string;
	label: string;
	labelEn: string;
	tone?: CategoryTone;
	note?: string;
	dishes: readonly Dish[];
};

const RICE_NOTE = "Tous les plats sont accompagnés de riz basmati.";

export const menuCategories: readonly MenuCategory[] = [
	{
		id: "menus",
		label: "Menus",
		labelEn: "Set menus",
		tone: "menus",
		dishes: [
			{
				name: "Thali végétarien",
				price: 20,
				service: "dine-in",
				description: "Dans la plus pure tradition hindoue, le thali est un repas complet servi sur un plateau.",
				details: [
					"Dal makhani : lentilles indiennes concassées et légumes verts",
					"Mix raïta : yaourt maison aux fruits et épices grillées",
					"Vegetable korma : légumes aux épices vertes à la manière du nord de l'Inde",
					"Baïngan bhurta : fondue d'aubergines aux aromates et herbes fraîches",
					"Riz basmati safrané cuit à l'étuvée et nan",
				],
			},
			{
				name: "Menu à 27 €",
				price: 27,
				service: "dine-in",
				note: "Sauf week-end et jours fériés",
				details: [
					"Entrée au choix : onion bhajia, sheesh kebab ou samossa, avec nan au fromage ou aux légumes",
					"Plat au choix : agneau curry, poulet tikka massala, poulet mughlai (blanc de poulet, sauce au lait de coco et crème fraîche) ou saumon shahi, avec riz basmati au safran",
					"Dessert au choix : pâtisserie maison, glace maison, café ou thé",
				],
			},
			{
				name: "Menu rapide",
				price: 13,
				service: "dine-in",
				note: "Le midi uniquement, sauf week-end et jours fériés. Café gourmand en supplément : 6 €",
				details: [
					"Plat au choix : poulet tandoori (cuisse de poulet), poulet tikka (blanc de poulet désossé), sheesh kebab (brochette d'agneau haché) ou saumon tikka (morceaux de saumon grillés)",
					"Accompagnement : raïta, riz, nan au fromage",
					"Légume au choix : bartha (caviar d'aubergines), palak paneer (épinards hachés) ou dal (lentilles indiennes)",
				],
			},
		],
	},
	{
		id: "entrees",
		label: "Entrées",
		labelEn: "Starters",
		tone: "starters",
		dishes: [
			{ name: "Raïta", price: 6, service: "both", description: "Concombre, tomates, yaourt, carottes avec cumin" },
			{ name: "Pakora", price: 6, service: "both", description: "Beignets d'aubergines" },
			{ name: "Samossa", price: 7, takeawayPrice: 6, service: "both", description: "Cornet frit, farci aux légumes", featured: true },
			{ name: "Onion Bhajia", price: 6, service: "both", description: "Beignets d'oignons" },
			{ name: "Sheesh Kebab", price: 8, takeawayPrice: 6, service: "both", description: "Brochette de gigot haché aux herbes fraîches, cuite au tandoor", featured: true },
			{ name: "Saumon Tikka", price: 8, takeawayPrice: 6, service: "both", description: "Morceaux de poisson longuement marinés dans différentes épices, cuits en brochettes au tandoor", featured: true },
			{ name: "Dal Soupe", price: 8, service: "dine-in", description: "Soupe de lentilles jaunes aux épices façon indienne" },
			{ name: "Bartha Massala", price: 7, takeawayPrice: 6, service: "both", description: "Caviar d'aubergines et yaourt, concombre et tomates fraîches au cumin grillé" },
			{ name: "Vegetable Soupe", price: 8, service: "dine-in", description: "Soupe préparée avec différents légumes frais de saison" },
			{ name: "Shahi Mixte", price: 22, takeawayPrice: 20, service: "both", note: "Assortiment pour deux personnes", description: "Morceaux de poisson, poulet, agneau, sheesh kebab, pakora, onion bhajia", featured: true },
		],
	},
	{
		id: "poulet",
		label: "Poulet",
		labelEn: "Chicken",
		tone: "mains",
		note: RICE_NOTE,
		dishes: [
			{ name: "Poulet Vindaloo", price: 18, takeawayPrice: 14, service: "both", description: "Cubes de poulet piquants, pommes de terre massala et coriandre" },
			{ name: "Poulet Shahi Korma", price: 18, takeawayPrice: 14, service: "both", description: "Curry de poulet, amandes, raisins secs, noix de cajou" },
			{ name: "Poulet Tikka Massala", price: 18, takeawayPrice: 14, service: "both", description: "Volaille désossée grillée au tandoor, servie en sauce aux épices fraîches" },
			{ name: "Butter Chicken", price: 18, takeawayPrice: 14, service: "both", description: "Poulet grillé au tandoor, puis cuisiné au beurre et à la tomate" },
			{ name: "Poulet Palak", price: 18, takeawayPrice: 14, service: "both", description: "Curry de poulet aux épinards" },
			{ name: "Poulet Beurre", price: 18, takeawayPrice: 14, service: "both" },
			{ name: "Poulet Madras", price: 18, takeawayPrice: 14, service: "both", description: "Poulet au curry relevé" },
			{ name: "Poulet Tikka", price: 14, service: "takeaway", description: "Morceaux de poulet désossés et marinés dans différentes épices, cuits en brochettes au tandoor, sans sauce" },
		],
	},
	{
		id: "agneau",
		label: "Agneau",
		labelEn: "Lamb",
		tone: "mains",
		note: RICE_NOTE,
		dishes: [
			{ name: "Agneau Shahi Korma", price: 20, takeawayPrice: 15, service: "both", description: "Curry d'agneau aux amandes, noix de cajou, raisins secs, pistaches" },
			{ name: "Agneau Palak", price: 20, takeawayPrice: 15, service: "both", description: "Curry d'agneau aux épinards" },
			{ name: "Agneau Vindaloo", price: 20, takeawayPrice: 15, service: "both", description: "Cubes d'agneau piquants mélangés avec des pommes de terre" },
			{ name: "Agneau Tikka Massala", price: 20, takeawayPrice: 15, service: "both", description: "Spécialité : agneau désossé, tomates, beurre, cuit au tandoor" },
			{ name: "Agneau Madras", price: 20, takeawayPrice: 15, service: "both", description: "Curry d'agneau relevé, spécialité de Madras" },
			{ name: "Agneau Tikka", price: 15, service: "takeaway", description: "Agneau longuement mariné dans différentes épices, cuit en brochettes au tandoor, sans sauce" },
		],
	},
	{
		id: "boeuf",
		label: "Bœuf",
		labelEn: "Beef",
		tone: "mains",
		note: RICE_NOTE,
		dishes: [{ name: "Bœuf Massala", price: 20, takeawayPrice: 15, service: "both", description: "Spécialité : curry de bœuf aux épices" }],
	},
	{
		id: "biryanis",
		label: "Biryanis",
		labelEn: "Biryanis",
		tone: "mains",
		dishes: [
			{ name: "Biryani Poulet", price: 19, takeawayPrice: 14, service: "both", description: "Riz préparé avec poulet désossé et épices" },
			{ name: "Biryani Bœuf", price: 20, takeawayPrice: 15, service: "both", description: "Riz préparé avec bœuf et épices" },
			{ name: "Biryani Agneau", price: 20, takeawayPrice: 15, service: "both", description: "Riz préparé avec agneau et épices" },
			{ name: "Biryani Crevettes", price: 20, takeawayPrice: 15, service: "both", description: "Riz préparé avec crevettes décortiquées et épices" },
			{ name: "Shahi Biryani Mixte", price: 24, takeawayPrice: 20, service: "both", description: "Riz au safran mijoté avec poulet, agneau, crevettes et fruits secs" },
			{ name: "Biryani Légumes", price: 20, takeawayPrice: 14, service: "both", description: "Riz préparé avec différents légumes et épices" },
		],
	},
	{
		id: "fruits-de-mer",
		label: "Fruits de mer",
		labelEn: "Seafood",
		tone: "mains",
		note: RICE_NOTE,
		dishes: [
			{ name: "Crevettes Shahi", price: 20, takeawayPrice: 15, service: "both", description: "Curry de crevettes, crème fraîche, raisins secs, noix de coco" },
			{ name: "Crevettes Madras", price: 20, takeawayPrice: 15, service: "both", description: "Curry de crevettes relevé au gingembre, coriandre fraîche" },
			{ name: "Saumon Shahi", price: 20, takeawayPrice: 15, service: "both", description: "Morceaux de saumon aux amandes, crème fraîche, raisins secs" },
			{ name: "Saumon Massala", price: 20, takeawayPrice: 15, service: "both", description: "Saumon frit avec sauce piquante" },
			{ name: "Gambas Shahi ou Massala", price: 25, takeawayPrice: 22, service: "both", description: "Crevettes géantes cuites au tandoor, sauce gingembre, coriandre et menthe fraîche" },
			{ name: "Saint-Jacques Shahi", price: 25, service: "dine-in", description: "Curry de saint-jacques, crème fraîche, raisins secs, noix de coco" },
		],
	},
	{
		id: "desserts",
		label: "Desserts",
		labelEn: "Desserts",
		tone: "desserts",
		dishes: [
			{ name: "Gâteau souji halwa", price: 5, service: "both", description: "Semoule, sucre, lait, cardamome, noix de coco" },
			{ name: "Glace maison kulfi", price: 5, service: "both", description: "Lait, sucre, pistache, noix de coco, amandes, eau de kewra, sirop de rose" },
			{ name: "Pâtisserie maison gulab jamun", price: 5, service: "both", description: "Lait en poudre, sucre, crème fraîche, noix de coco, amandes, eau de kewra" },
			{ name: "Café gourmand", price: 6, service: "dine-in", description: "Trois desserts indiens avec café ou thé" },
			{ name: "Coupe 2 boules au choix", price: 7, service: "dine-in", description: "Vanille, noix de coco, mangue, fruits de la passion, citron vert, chocolat, cassis" },
		],
	},
	{
		id: "accompagnements",
		label: "Accompagnements",
		labelEn: "Sides",
		dishes: [
			{ name: "Bartha", price: 7, service: "takeaway", description: "Caviar d'aubergines hachées aux herbes fraîches" },
			{ name: "Palak Panir", price: 7, service: "takeaway", description: "Épinards au fromage" },
			{ name: "Dhal", price: 7, service: "takeaway", description: "Lentilles indiennes" },
			{ name: "Vegetable Mixte", price: 7, service: "takeaway" },
		],
	},
	{
		id: "riz",
		label: "Riz basmati",
		labelEn: "Rice",
		dishes: [
			{ name: "Riz nature", price: 4, service: "takeaway" },
			{ name: "Kashmir Pullao", price: 5, service: "takeaway", description: "Riz aux fruits secs" },
		],
	},
	{
		id: "pains",
		label: "Pains",
		labelEn: "Breads",
		dishes: [
			{ name: "Chapati", price: 3, service: "both", description: "Pâte non levée, farine complète" },
			{ name: "Nan", price: 3, service: "both", description: "Pâte levée, farine" },
			{ name: "Keema Nan", price: 4, service: "both", description: "Beurre, viande hachée" },
			{ name: "Cheese Nan", price: 4, service: "both", description: "Pâte levée au fromage" },
			{ name: "Nan Massala", price: 4, service: "both", description: "Légumes et épices" },
			{ name: "Nan ail", price: 4, service: "both", description: "Pâte non levée, farine, ail" },
			{ name: "Parata", price: 4, service: "both", description: "Pâte non levée, farine, beurre" },
		],
	},
	{
		id: "boissons-fraiches",
		label: "Boissons fraîches",
		labelEn: "Cold drinks",
		dishes: [
			{ name: "Lassi", price: 4, service: "both", note: "Boisson indienne", description: "Salée, sucrée, mangue, rose" },
			{ name: "Lassi rose ou mangue (50 cl)", price: 4, service: "both", note: "Boisson indienne" },
			{ name: "Coca", price: 3.5, service: "dine-in" },
			{ name: "Orangina", price: 3.5, service: "dine-in" },
			{ name: "Limonade", price: 3.5, service: "dine-in" },
			{ name: "Schweppes", price: 3.5, service: "dine-in" },
			{ name: "Thé glacé", price: 3.5, service: "dine-in" },
			{ name: "Jus d'orange", price: 3.5, service: "dine-in" },
			{ name: "Perrier", price: 3.5, service: "dine-in" },
			{ name: "Perrier avec sirop", price: 3.5, service: "dine-in" },
			{
				name: "Eau minérale plate ou gazeuse",
				price: 3,
				service: "dine-in",
				variants: [
					{ label: "50 cl", price: 3 },
					{ label: "1 L", price: 5 },
				],
			},
		],
	},
	{
		id: "boissons-chaudes",
		label: "Boissons chaudes",
		labelEn: "Hot drinks",
		dishes: [
			{ name: "Café expresso", price: 2, service: "dine-in" },
			{ name: "Café crème (grand)", price: 2.5, service: "dine-in" },
			{ name: "Chocolat chaud", price: 3.5, service: "dine-in" },
			{ name: "Thé menthe ou thé massala", price: 3.5, service: "dine-in" },
		],
	},
	{
		id: "cocktails-sans-alcool",
		label: "Cocktails sans alcool",
		labelEn: "Mocktails",
		dishes: [
			{ name: "Cocolada", price: 6, service: "dine-in", description: "Coco, vanille, crème et ananas" },
			{ name: "Passion Tropic", price: 6, service: "dine-in", description: "Fraises, pêches, ananas et crème" },
			{ name: "Magic Amazon", price: 6, service: "dine-in", description: "Kiwis, aloe vera, pommes vertes, bananes et orange" },
			{ name: "Sand Island", price: 6, service: "dine-in", description: "Mangues, fruits de la passion, papayes et orange" },
		],
	},
	{
		id: "cocktails-alcool",
		label: "Cocktails avec alcool",
		labelEn: "Cocktails",
		dishes: [
			{ name: "Swimming Pool", price: 8, service: "dine-in", description: "Rhum, vodka, crème de coco, curaçao bleu et ananas" },
			{ name: "Sex on the Beach", price: 8, service: "dine-in", description: "Vodka, papaye, melon, maracuja et ananas" },
			{ name: "Piña Colada", price: 8, service: "dine-in", description: "Coco, ananas et crème sur un versant de rhum" },
			{ name: "Zombie", price: 8, service: "dine-in", description: "Rhum, abricot, grenadine, ananas et citron vert" },
		],
	},
	{
		id: "aperitifs",
		label: "Apéritifs",
		labelEn: "Aperitifs",
		note: "Servis en 10 cl.",
		dishes: [
			{ name: "Kir", price: 3.5, service: "dine-in", description: "Mûre, framboise, cassis, pêche" },
			{ name: "Kir Royal", price: 7.5, service: "dine-in", description: "Mûre, framboise, cassis, pêche" },
			{ name: "Martini", price: 3.5, service: "dine-in", description: "Rouge ou blanc" },
			{ name: "Porto", price: 3.5, service: "dine-in" },
			{ name: "Ricard", price: 3.5, service: "dine-in" },
			{ name: "Coupe de pétillant", price: 3.5, service: "dine-in" },
		],
	},
	{
		id: "aperitifs-maison",
		label: "Apéritifs maison",
		labelEn: "House aperitifs",
		note: "Servis en 12 cl.",
		dishes: [
			{ name: "Bombay Punch", price: 6.5, service: "dine-in", description: "Rhum blanc, rhum ambré, jus de goyave, jus d'ananas façon indienne" },
			{ name: "Americano Maison", price: 7, service: "dine-in", description: "Martini rouge, Martini blanc, Noilly Prat, Campari" },
			{ name: "Aperol Spritz", price: 6.5, service: "dine-in" },
			{ name: "Whisky (4 cl)", price: 6.5, service: "dine-in" },
		],
	},
	{
		id: "bieres",
		label: "Bières",
		labelEn: "Beers",
		dishes: [
			{ name: "Bière indienne (33 cl)", price: 6, service: "dine-in" },
			{
				name: "Jupiler",
				price: 5,
				service: "dine-in",
				variants: [
					{ label: "25 cl", price: 5 },
					{ label: "50 cl", price: 9 },
				],
			},
		],
	},
	{
		id: "vin-au-verre",
		label: "Vin au verre",
		labelEn: "Wine by the glass",
		dishes: [{ name: "Verre de vin", price: 4, service: "dine-in", description: "Rouge, rosé ou blanc" }],
	},
	{
		id: "vins-blancs",
		label: "Vins blancs",
		labelEn: "White wines",
		note: "Prix à la bouteille",
		dishes: [
			{ name: "Chardonnay", price: 20, service: "dine-in" },
			{ name: "Chablis", price: 30, service: "dine-in" },
		],
	},
	{
		id: "vins-roses",
		label: "Vins rosés",
		labelEn: "Rosé wines",
		note: "Prix à la bouteille",
		dishes: [
			{ name: "Côtes de Provence", price: 18, service: "both" },
			{ name: "Roubine", price: 28, service: "dine-in" },
		],
	},
	{
		id: "vins-rouges",
		label: "Vins rouges",
		labelEn: "Red wines",
		note: "Prix à la bouteille",
		dishes: [
			{ name: "Côtes du Rhône", price: 18, service: "both" },
			{ name: "Saumur Champigny", price: 20, service: "both" },
			{ name: "Chinon", price: 20, service: "dine-in" },
			{ name: "Bordeaux Supérieur", price: 21, service: "dine-in" },
			{ name: "Brouilly", price: 22, service: "dine-in" },
			{ name: "Saint-Émilion", price: 40, service: "dine-in" },
			{ name: "Graves", price: 40, service: "dine-in" },
		],
	},
];

export const featuredDishes: readonly Dish[] = menuCategories.flatMap((category) => category.dishes.filter((dish) => dish.featured === true));

const priceFormatter: Intl.NumberFormat = new Intl.NumberFormat("fr-FR", {
	style: "currency",
	currency: "EUR",
});

export function formatPrice(price: number): string {
	return priceFormatter.format(price);
}

export function isDineIn(dish: Dish): boolean {
	return dish.service === "dine-in" || dish.service === "both";
}

export function isTakeaway(dish: Dish): boolean {
	return dish.service === "takeaway" || dish.service === "both";
}

/** Prix « à partir de » : calculé sur les plats servis sur place (repli sur tous les plats si aucun). */
export function getStartingPrice(category: MenuCategory): number {
	const regularDishes: readonly Dish[] = category.dishes.filter((dish) => dish.supplement !== true);
	const dineInDishes: readonly Dish[] = regularDishes.filter(isDineIn);
	const pool: readonly Dish[] = dineInDishes.length > 0 ? dineInDishes : regularDishes;
	const prices: number[] = pool.flatMap((dish) => (dish.variants && dish.variants.length > 0 ? dish.variants.map((variant) => variant.price) : [dish.price]));
	return Math.min(...prices);
}

/** Sans mode, affiche les deux prix lorsqu'ils diffèrent. */
export function formatDishPrice(dish: Dish, mode?: ServiceMode): string {
	if (dish.variants && dish.variants.length > 0) {
		return dish.variants.map((variant) => `${formatPrice(variant.price)} (${variant.label})`).join(" / ");
	}
	const format = (price: number): string => (dish.supplement ? `+${formatPrice(price)}` : formatPrice(price));
	const takeawayPrice: number = dish.takeawayPrice ?? dish.price;

	if (mode === "takeaway") {
		return format(takeawayPrice);
	}
	if (mode === "dine-in" || takeawayPrice === dish.price) {
		return format(dish.price);
	}
	return `${format(dish.price)} sur place / ${format(takeawayPrice)} à emporter`;
}
