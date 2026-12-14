const routes = {
	ROUTE_HOME: "/",
	ROUTE_MENU: "/la-carte",
	ROUTE_CONTACT: "/contact",
	ROUTE_SERVICES: "/services",
} as const;

const ADDRESS_QUERY = "Kohinoor, 8 Place des Martyrs de la Résistance, 44600 Saint-Nazaire";

export const constants = {
	...routes,
	COMPANY: {
		name: "Kohinoor",
		slogan: "Restaurant indien halal à Saint-Nazaire",
		legalForm: "SARL",
		shareCapital: "1 000 €",
		registrationCity: "Saint-Nazaire",
		siren: "000000000",
		sirenDisplay: "000 000 000",
		siret: "00000000000000",
		insuranceProvider: "Assureur",
		insuranceContract: "00000000000",
		insuranceCoverage: "France métropolitaine",
		vatNumber: "FR00000000000",
		apeCode: "5610A",
		apeLabel: "Restauration traditionnelle",
		hostingProvider: "Hébergeur",
		hostingAddress: "Adresse et coordonnées de l'hébergeur",
		publicationDirector: "Prénom NOM",
		phoneDisplay: "02 40 91 45 76",
		phoneHref: "tel:+33240914576",
		phoneSchema: "+33240914576",
		// TODO : remplacer par le vrai numéro de mobile
		mobileDisplay: "06 00 00 00 00",
		mobileHref: "tel:+33600000000",
		email: "contact@exemple.fr",
		image: "/images/logo-marque.webp",
		street: "8 Place des Martyrs de la Résistance",
		postalCode: "44600",
		city: "Saint-Nazaire",
		countryCode: "FR",
		countryName: "France",
		latitude: 47.2780407,
		longitude: -2.2106613,
		// TODO : remplacer par les vrais horaires du restaurant
		hours: "Tous les jours, de 12h00 à 14h00 et de 19h00 à 22h00",
		openingHours: [
			{
				days: "Mo-Su",
				dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
				opens: "12:00",
				closes: "14:00",
			},
			{
				days: "Mo-Su",
				dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
				opens: "19:00",
				closes: "22:00",
			},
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
	] as readonly { label: string; to: string }[],
} as const;
