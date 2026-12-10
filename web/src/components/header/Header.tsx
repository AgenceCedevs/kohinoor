import { constants } from "@shared";
import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import BrandLogo from "../brand/BrandLogo";
import "./Header.css";

function Header(): ReactElement {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	const closeMenu = (): void => setIsOpen(false);

	useEffect(() => {
		if (!isOpen) {
			return undefined;
		}
		const onKeyDown = (event: KeyboardEvent): void => {
			if (event.key === "Escape") {
				setIsOpen(false);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isOpen]);

	return (
		<header className="header">
			<div className="container header__inner">
				<BrandLogo variant="header" onClick={closeMenu} />

				<button type="button" className="header__burger" aria-expanded={isOpen} aria-controls="menu-principal" aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setIsOpen((previous) => !previous)}>
					<span className="header__burger-bar" aria-hidden="true" />
					<span className="header__burger-bar" aria-hidden="true" />
					<span className="header__burger-bar" aria-hidden="true" />
				</button>

				<nav id="menu-principal" className={`header__nav${isOpen ? " header__nav--open" : ""}`} aria-label="Navigation principale">
					<ul className="header__list">
						{constants.NAV_LINKS.map((link) => (
							<li key={link.to}>
								{link.to.includes("#") ? (
									<Link to={link.to} className="header__link" onClick={closeMenu}>
										{link.label}
									</Link>
								) : (
									<NavLink to={link.to} className={({ isActive }) => (isActive ? "header__link header__link--active" : "header__link")} onClick={closeMenu}>
										{link.label}
									</NavLink>
								)}
							</li>
						))}
					</ul>
					<a href={constants.COMPANY.phoneHref} className="btn header__cta" onClick={closeMenu}>
						{constants.COMPANY.phoneDisplay}
					</a>
				</nav>
			</div>
		</header>
	);
}

export default Header;
