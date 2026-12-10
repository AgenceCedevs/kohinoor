export type DishImage = {
	src: string;
	alt: string;
};

export type DishVariant = {
	label: string;
	price: number;
};

export type Dish = {
	name: string;
	price: number;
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

export const menuCategories: readonly MenuCategory[] = [
	{
		id: "menus",
		label: "Menus",
		labelEn: "Set menus",
		tone: "menus",
		dishes: [
			{
				name: "Menu à 27 €",
				price: 27,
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
				note: "Le midi uniquement, sauf week-end et jours fériés",
				details: [
					"Plat au choix : poulet tandoori (cuisse de poulet), poulet tikka (blanc de poulet désossé), sheesh kebab (brochette d'agneau haché) ou saumon tikka (morceaux de saumon grillés)",
					"Accompagnement : raïta, riz, nan au fromage",
					"Légume au choix : bartha (caviar d'aubergines), palak paneer (épinards hachés) ou dal (lentilles indiennes)",
				],
			},
			{ name: "Café gourmand", price: 6, supplement: true, note: "Supplément au menu rapide", description: "Trois desserts indiens avec café ou thé" },
		],
	},
	{
		id: "entrees",
		label: "Entrées",
		labelEn: "Starters",
		tone: "starters",
		dishes: [
			{ name: "Raïta", price: 6, description: "Concombre, tomates, yaourt, carottes avec cumin" },
			{ name: "Pakora", price: 6, description: "Beignets d'aubergines" },
			{
				name: "Samossa",
				price: 7,
				description: "Cornet frit, farci aux légumes",
				featured: true,
			},
			{ name: "Onion Bhajia", price: 6, description: "Beignets d'oignons" },
			{
				name: "Sheesh Kebab",
				price: 8,
				description: "Brochette de gigot haché aux herbes fraîches, cuite au tandoor",
				featured: true,
			},
			{
				name: "Saumon Tikka",
				price: 8,
				description: "Morceaux de poisson longuement marinés dans différentes épices, cuits en brochettes au tandoor",
				featured: true,
			},
			{ name: "Dal Soupe", price: 8, description: "Soupe de lentilles jaunes aux épices façon indienne" },
			{ name: "Bartha Massala", price: 7, description: "Caviar d'aubergines et yaourt, concombre et tomates fraîches au cumin grillé" },
			{ name: "Vegetable Soupe", price: 8, description: "Soupe préparée avec différents légumes frais de saison" },
			{
				name: "Shahi Mixte",
				price: 22,
				note: "Assortiment pour deux personnes",
				description: "Morceaux de poisson, poulet, agneau, sheesh kebab, pakora, onion bhajia",
				featured: true,
			},
		],
	},
	{
		id: "poulet",
		label: "Poulet",
		labelEn: "Chicken",
		tone: "mains",
		dishes: [
			{ name: "Poulet vindaloo", price: 18, description: "Cubes de poulet piquants, pommes de terre massala et coriandre" },
			{ name: "Poulet shahi korma", price: 18, description: "Curry de poulet, amandes, raisins secs, noix de cajou" },
			{ name: "Poulet tikka massala", price: 18, description: "Volaille désossée grillée au tandoor, servie en sauce aux épices fraîches" },
			{ name: "Butter chicken", price: 18, description: "Poulet grillé au tandoor, puis cuisiné au beurre et à la tomate" },
			{ name: "Poulet palak", price: 18, description: "Curry de poulet aux épinards" },
		],
	},
	{
		id: "agneau",
		label: "Agneau",
		labelEn: "Lamb",
		tone: "mains",
		dishes: [
			{ name: "Agneau shahi korma", price: 20, description: "Curry d'agneau aux amandes, noix de cajou, raisins secs, pistaches" },
			{ name: "Agneau palak", price: 20, description: "Curry d'agneau aux épinards" },
			{ name: "Agneau vindaloo", price: 20, description: "Cubes d'agneau piquants mélangés avec des pommes de terre" },
			{ name: "Agneau tikka massala", price: 20, description: "Agneau désossé, tomates, beurre, cuit au tandoor" },
			{ name: "Agneau Madras", price: 20, description: "Curry d'agneau relevé, spécialité de Madras" },
		],
	},
	{
		id: "boeuf",
		label: "Bœuf",
		labelEn: "Beef",
		tone: "mains",
		dishes: [{ name: "Bœuf massala", price: 20, description: "Curry de bœuf aux épices" }],
	},
	{
		id: "biryanis",
		label: "Biryanis",
		labelEn: "Biryanis",
		tone: "mains",
		dishes: [
			{ name: "Biryani poulet", price: 19, description: "Riz préparé avec poulet désossé et épices" },
			{ name: "Biryani bœuf", price: 20, description: "Riz préparé avec bœuf et épices" },
			{ name: "Biryani agneau", price: 20, description: "Riz préparé avec agneau et épices" },
			{ name: "Biryani crevettes", price: 20, description: "Riz préparé avec crevettes décortiquées et épices" },
			{ name: "Shahi biryani mixte", price: 24, description: "Riz au safran mijoté avec dés de poulet et d'agneau, crevettes et fruits secs" },
		],
	},
	{
		id: "fruits-de-mer",
		label: "Fruits de mer",
		labelEn: "Seafood",
		tone: "mains",
		note: "Tous nos plats de fruits de mer sont accompagnés de riz basmati.",
		dishes: [
			{ name: "Crevettes shahi", price: 20, description: "Curry de crevettes, crème fraîche, raisins secs, noix de coco" },
			{ name: "Crevettes madras", price: 20, description: "Curry de crevettes relevé au gingembre, coriandre fraîche" },
			{ name: "Saumon shahi", price: 20, description: "Morceaux de saumon aux amandes, crème fraîche, raisins secs" },
			{ name: "Saumon massala", price: 20, description: "Saumon frit, sauce piquante" },
			{ name: "Gambas shahi", price: 25, description: "Crevettes géantes cuites au tandoor, sauce gingembre, coriandre et menthe fraîche" },
			{ name: "Saint-Jacques shahi", price: 25, description: "Curry de saint-jacques, crème fraîche, raisins secs, noix de coco" },
		],
	},
	{
		id: "vegetarien",
		label: "Végétarien",
		labelEn: "Vegetarian",
		tone: "mains",
		dishes: [
			{
				name: "Thali végétarien",
				price: 20,
				description: "Dans la plus pure tradition hindoue, le thali est un repas complet servi sur un plateau.",
				details: [
					"Dal makhani : lentilles indiennes concassées et légumes verts",
					"Mix raïta : yaourt maison aux fruits et épices grillées",
					"Vegetable korma : légumes aux épices vertes à la manière du nord de l'Inde",
					"Baïngan bhurta : fondue d'aubergines aux aromates et herbes fraîches",
					"Riz basmati safrané cuit à l'étuvée et nan",
				],
			},
		],
	},
	{
		id: "desserts",
		label: "Desserts",
		labelEn: "Desserts",
		tone: "desserts",
		dishes: [
			{ name: "Gâteau souji halwa", price: 5, description: "Semoule, sucre, lait, cardamome, noix de coco" },
			{ name: "Glace maison kulfi", price: 5, description: "Lait, sucre, pistache, noix de coco, amande, eau de kewra, sirop de rose" },
			{ name: "Pâtisserie maison gulab jamun", price: 5, description: "Lait en poudre, sucre, crème fraîche, noix de coco, amandes, eau de kewra" },
			{ name: "Café gourmand", price: 6, description: "Trois desserts indiens avec café ou thé" },
			{ name: "Création gourmande", price: 7, description: "Choix du chef" },
			{ name: "Coupe 2 boules au choix", price: 7, description: "Vanille, noix de coco, mangue, fruit de la passion, citron vert, chocolat, cassis" },
		],
	},
	{
		id: "pains",
		label: "Pains",
		labelEn: "Breads",
		dishes: [
			{ name: "Chapati", price: 3, description: "Pâte non levée, farine complète" },
			{ name: "Nan nature", price: 3, description: "Pâte levée, farine" },
			{ name: "Keema nan", price: 4, description: "Beurre, viande hachée" },
			{ name: "Cheese nan", price: 4, description: "Pâte levée au fromage" },
			{ name: "Nan massala", price: 4, description: "Légumes et épices" },
			{ name: "Nan ail", price: 4, description: "Pâte non levée, farine, ail" },
			{ name: "Parata", price: 4, description: "Pâte non levée, farine, beurre" },
		],
	},
	{
		id: "eaux",
		label: "Eaux",
		labelEn: "Water",
		dishes: [
			{ name: "Perrier", price: 3 },
			{ name: "Perrier avec sirop", price: 3.5 },
			{
				name: "Eau plate",
				price: 2.5,
				variants: [
					{ label: "50 cl", price: 2.5 },
					{ label: "1 L", price: 4 },
				],
			},
			{
				name: "Eau gazeuse",
				price: 2.5,
				variants: [
					{ label: "50 cl", price: 2.5 },
					{ label: "1 L", price: 4 },
				],
			},
		],
	},
	{
		id: "softs",
		label: "Softs",
		labelEn: "Soft drinks",
		dishes: [
			{ name: "Coca", price: 2.5 },
			{ name: "Limonade", price: 2.5 },
			{ name: "Orangina", price: 2.5 },
			{ name: "Schweppes", price: 2.5 },
			{ name: "Jus d'orange", price: 2.5 },
			{ name: "Thé glacé", price: 2.5 },
			{ name: "Lassi", price: 4, note: "Boisson indienne", description: "Mangue, rose, menthe, nature, salé ou sucré" },
		],
	},
	{
		id: "boissons-chaudes",
		label: "Boissons chaudes",
		labelEn: "Hot drinks",
		dishes: [
			{ name: "Café expresso", price: 1.5 },
			{
				name: "Café crème",
				price: 1.6,
				variants: [
					{ label: "petit", price: 1.6 },
					{ label: "grand", price: 2.5 },
				],
			},
			{ name: "Grand chocolat", price: 2.5 },
			{ name: "Thé massala ou menthe", price: 3 },
		],
	},
	{
		id: "alcools",
		label: "Boissons alcoolisées",
		labelEn: "Alcoholic drinks",
		dishes: [
			{ name: "Verre de vin", price: 2.5, description: "Rouge, rosé ou blanc" },
			{ name: "Bière indienne", price: 5 },
			{ name: "Apéritifs", price: 3.5, description: "Kir, Martini, porto ou Ricard" },
			{ name: "Bombay Punch", price: 6.5, description: "Rhum blanc, jus de goyave, jus d'ananas, épices indiennes" },
			{ name: "Coupe de champagne", price: 6.5 },
			{ name: "Americano", price: 6.5, description: "Martini blanc et rouge, Campari, Noilly Prat ou gin" },
			{ name: "Whisky", price: 6.5 },
		],
	},
	{
		id: "vins-blancs",
		label: "Vins blancs",
		labelEn: "White wines",
		note: "Bouteilles de 75 cl",
		dishes: [
			{ name: "Chablis", price: 28 },
			{ name: "Pouilly-Fumé", price: 28 },
			{ name: "Chardonnay", price: 18 },
		],
	},
	{
		id: "vins-roses",
		label: "Vins rosés",
		labelEn: "Rosé wines",
		note: "Bouteilles de 75 cl",
		dishes: [
			{ name: "Château Roubine", price: 28 },
			{ name: "Côtes de Provence", price: 16 },
			{ name: "Pinot noir", price: 22 },
		],
	},
	{
		id: "vins-rouges",
		label: "Vins rouges",
		labelEn: "Red wines",
		note: "Bouteilles de 75 cl",
		dishes: [
			{ name: "Chinon", price: 19 },
			{ name: "Saint-Émilion", price: 35 },
			{ name: "Graves", price: 35 },
			{ name: "Côtes du Rhône", price: 16 },
			{ name: "Saumur-Champigny", price: 18 },
			{ name: "Bordeaux supérieur", price: 19 },
			{ name: "Brouilly", price: 22 },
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

export function getStartingPrice(category: MenuCategory): number {
	const prices: number[] = category.dishes.filter((dish) => dish.supplement !== true).flatMap((dish) => (dish.variants && dish.variants.length > 0 ? dish.variants.map((variant) => variant.price) : [dish.price]));
	return Math.min(...prices);
}

export function formatDishPrice(dish: Dish): string {
	if (dish.variants && dish.variants.length > 0) {
		return dish.variants.map((variant) => `${formatPrice(variant.price)} (${variant.label})`).join(" / ");
	}
	const formatted = formatPrice(dish.price);
	return dish.supplement ? `+${formatted}` : formatted;
}
