const routes = {
	ROUTE_HOME: "/",
	ROUTE_MENU: "/la-carte",
} as const;

const COMPANY_NAME = "Kohinoor";
const STREET = "8 Place des Martyrs de la Résistance";
const POSTAL_CODE = "44600";
const CITY = "Saint-Nazaire";
const PHONE = "+33240914576";
const MOBILE = "+33763091965";
const SIREN = "450240403";
const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const LUNCH = { opens: "12:00", closes: "14:00" } as const;
const DINNER = { opens: "19:00", closes: "22:00" } as const;

const ADDRESS_QUERY = `${COMPANY_NAME}, ${STREET}, ${POSTAL_CODE} ${CITY}`;

const formatPhone = (phone: string): string => phone.replace("+33", "0").replace(/(\d{2})(?=\d)/g, "$1 ");
const formatTime = (time: string): string => time.replace(":00", "\u00a0h").replace(":", "\u00a0h\u00a0");

export const constants = {
	...routes,
	COMPANY: {
		name: COMPANY_NAME,
		slogan: `Restaurant indien halal à ${CITY}`,
		legalForm: "SARL",
		shareCapital: "1\u00a0000\u00a0€",
		registrationCity: CITY,
		siren: SIREN,
		sirenDisplay: SIREN.replace(/(\d{3})(?=\d)/g, "$1 "),
		siret: `${SIREN}00000`,
		insuranceProvider: "Assureur",
		insuranceContract: "00000000000",
		insuranceCoverage: "France métropolitaine",
		vatNumber: "FR04450240403",
		apeCode: "5610A",
		apeLabel: "Restauration traditionnelle",
		hostingProvider: "Hébergeur",
		hostingAddress: "Adresse et coordonnées de l’hébergeur",
		publicationDirector: "Prénom NOM",
		phoneDisplay: formatPhone(PHONE),
		phoneHref: `tel:${PHONE}`,
		phoneSchema: PHONE,
		mobileDisplay: formatPhone(MOBILE),
		mobileHref: `tel:${MOBILE}`,
		email: "sebastianadesouza@yahoo.com",
		priceRange: "€€",
		areaServed: `${CITY} et alentours`,
		image: "/images/logo-marque.webp",
		street: STREET,
		postalCode: POSTAL_CODE,
		city: CITY,
		countryCode: "FR",
		countryName: "France",
		latitude: 47.2780407,
		longitude: -2.2106613,
		hours: `Tous les jours, de ${formatTime(LUNCH.opens)} à ${formatTime(LUNCH.closes)} et de ${formatTime(DINNER.opens)} à ${formatTime(DINNER.closes)}`,
		openingHours: [LUNCH, DINNER].map(({ opens, closes }) => ({ dayOfWeek: WEEK_DAYS, opens, closes })),
		mapsUrl: "https://www.google.com/maps?cid=17999606437619822120",
		mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`,
		googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJM6lmj9FlBUgRKO4pY7Byy_k",
		socials: [{ label: "Facebook", href: "https://www.facebook.com/p/Restaurant-Kohi-Noor-100071994897143/" }],
	},
	NAV_LINKS: [
		{ label: "Notre histoire", to: `${routes.ROUTE_HOME}#restaurant` },
		{ label: "Nous découvrir", to: `${routes.ROUTE_HOME}#specialites` },
		{ label: "Nous contacter", to: `${routes.ROUTE_HOME}#infos` },
		{ label: "La carte", to: routes.ROUTE_MENU },
	],
} as const;
