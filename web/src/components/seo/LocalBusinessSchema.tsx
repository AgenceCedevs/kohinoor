import { constants } from "@shared";
import type { ReactElement } from "react";
import { Helmet } from "react-helmet-async";

function LocalBusinessSchema(): ReactElement {
	const siteUrl = new URL(import.meta.env.VITE_APP_URL);
	const { COMPANY } = constants;
	const schema = {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		name: COMPANY.name,
		url: siteUrl.toString(),
		image: new URL(COMPANY.image, siteUrl).toString(),
		hasMap: COMPANY.mapsUrl,
		geo: {
			"@type": "GeoCoordinates",
			latitude: COMPANY.latitude,
			longitude: COMPANY.longitude,
		},
		telephone: COMPANY.phoneSchema,
		email: COMPANY.email,
		address: {
			"@type": "PostalAddress",
			streetAddress: COMPANY.street,
			postalCode: COMPANY.postalCode,
			addressLocality: COMPANY.city,
			addressCountry: COMPANY.countryCode,
		},
		openingHours: COMPANY.openingHours.map(({ days, opens, closes }) => `${days} ${opens}-${closes}`),
		openingHoursSpecification: COMPANY.openingHours.map(({ dayOfWeek, opens, closes }) => ({
			"@type": "OpeningHoursSpecification",
			dayOfWeek,
			opens,
			closes,
		})),
		sameAs: COMPANY.socials.map(({ href }) => href),
	};

	return (
		<Helmet>
			<script type="application/ld+json">{JSON.stringify(schema)}</script>
		</Helmet>
	);
}

export default LocalBusinessSchema;
