import { constants } from "@shared";
import type { ReactElement } from "react";
import { Link } from "react-router";
import Elephant from "../elephant/Elephant";
import "./BrandLogo.css";

type BrandLogoProps = {
	variant?: "header" | "footer";
	onClick?: () => void;
};

function BrandLogo({ variant = "header", onClick }: BrandLogoProps): ReactElement {
	return (
		<Link to={constants.ROUTE_HOME} className={`brand brand--${variant}`} onClick={onClick} aria-label={`${constants.COMPANY.name} - accueil`}>
			<Elephant className="brand__icon" tone="light" />
			<span className="brand__text">
				<span className="brand__name">{constants.COMPANY.name}</span>
				<span className="brand__tag">Spécialités indiennes</span>
			</span>
		</Link>
	);
}

export default BrandLogo;
