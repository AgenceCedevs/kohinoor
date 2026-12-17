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
const EARLY_DAYS = ["Monday", "Wednesday", "Thursday", "Sunday"] as const;
const LATE_DAYS = ["Friday", "Saturday"] as const;
const LUNCH = { opens: "12:00", closes: "14:00" } as const;
const DINNER = { opens: "19:00", closes: "21:30" } as const;
const LATE_DINNER = { opens: "19:00", closes: "22:00" } as const;

const ADDRESS_QUERY = `${COMPANY_NAME}, ${STREET}, ${POSTAL_CODE} ${CITY}`;

const formatPhone = (phone: string): string => phone.replace("+33", "0").replace(/(\d{2})(?=\d)/g, "$1 ");
const formatTime = (time: string): string => time.replace(":00", "\u00a0h").replace(":", "\u00a0h\u00a0");
const formatRange = (open: string, close: string): string => `${formatTime(open)} – ${formatTime(close)}`;
export const constants = {
	...routes,
	COMPANY: {
		name: COMPANY_NAME,
		legalName: "LE SAINTE BEUVE INDIEN",
		slogan: `Restaurant indien halal à ${CITY}`,
		legalForm: "SARL",
		shareCapital: "8 000€",
		registrationCity: CITY,
		siren: SIREN,
		sirenDisplay: SIREN.replace(/(\d{3})(?=\d)/g, "$1 "),
		siret: `${SIREN}00029`,
		vatNumber: "FR04450240403",
		apeCode: "5611G",
		apeLabel: "Restauration traditionnelle",
		hostingProvider: "Clever Cloud SAS",
		hostingAddress: "4 rue Voltaire, 44000 Nantes, France – 02 85 52 07 69",
		publicationDirector: "Sebastiana DE SOUZA",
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
		hours: [
			{
				days: "Lundi, mercredi, jeudi, dimanche",
				slots: [formatRange(LUNCH.opens, LUNCH.closes), formatRange(DINNER.opens, DINNER.closes)],
			},
			{
				days: "Vendredi, samedi",
				slots: [formatRange(LUNCH.opens, LUNCH.closes), formatRange(LATE_DINNER.opens, LATE_DINNER.closes)],
			},
			{ days: "Mardi", slots: ["Fermé"] },
		],
		openingHours: [
			{ dayOfWeek: [...EARLY_DAYS, ...LATE_DAYS], ...LUNCH },
			{ dayOfWeek: EARLY_DAYS, ...DINNER },
			{ dayOfWeek: LATE_DAYS, ...LATE_DINNER },
		],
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
