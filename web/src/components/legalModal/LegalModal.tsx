import { constants } from "@shared";
import type { ReactElement, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useId, useRef } from "react";
import "./LegalModal.css";

export type LegalKind = "mentions" | "cgu";

type LegalModalProps = {
	kind: LegalKind | null;
	onClose: () => void;
};

type LegalContentProps = {
	titleId: string;
};

function Mentions({ titleId }: LegalContentProps): ReactElement {
	return (
		<>
			<h2 id={titleId}>Mentions légales</h2>

			<h3>1. Édition du site</h3>
			<p>En vertu de l'article 1-1 de la loi n°&nbsp;2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé l'identité des intervenants du site.</p>
			<address>
				<strong>Raison sociale&nbsp;:</strong> {constants.COMPANY.name}
				<br />
				<strong>Forme juridique&nbsp;:</strong> {constants.COMPANY.legalForm}
				<br />
				<strong>Capital social&nbsp;:</strong> {constants.COMPANY.shareCapital}
				<br />
				<strong>Adresse&nbsp;:</strong> {constants.COMPANY.street}, {constants.COMPANY.postalCode} {constants.COMPANY.city}, {constants.COMPANY.countryName}
				<br />
				<strong>SIREN / SIRET&nbsp;:</strong> {constants.COMPANY.siren} / {constants.COMPANY.siret}
				<br />
				<strong>Immatriculation&nbsp;:</strong> {constants.COMPANY.sirenDisplay} R.C.S. {constants.COMPANY.registrationCity}
				<br />
				<strong>Code APE / NAF&nbsp;:</strong> {constants.COMPANY.apeCode} – {constants.COMPANY.apeLabel}
				<br />
				<strong>N° de TVA intracommunautaire&nbsp;:</strong> {constants.COMPANY.vatNumber}
				<br />
				<strong>Directeur de la publication&nbsp;:</strong> {constants.COMPANY.publicationDirector}
				<br />
				<strong>Assurance responsabilité civile professionnelle&nbsp;:</strong> {constants.COMPANY.insuranceProvider}, contrat n°&nbsp;{constants.COMPANY.insuranceContract}, couverture&nbsp;: {constants.COMPANY.insuranceCoverage}
				<br />
				<strong>Contact&nbsp;:</strong> <a href={`mailto:${constants.COMPANY.email}`}>{constants.COMPANY.email}</a> | {constants.COMPANY.phoneDisplay}
			</address>

			<h3>2. Conception et développement</h3>
			<p>
				Site conçu et développé par <strong>Cédevs</strong>, entreprise vendéenne (Cédric Gouyon, entrepreneur individuel) –{" "}
				<a href="https://cedevs.fr" target="_blank" rel="noopener noreferrer">
					cedevs.fr
				</a>
				.
			</p>

			<h3>3. Hébergement</h3>
			<p>
				Le site est hébergé par {constants.COMPANY.hostingProvider}, {constants.COMPANY.hostingAddress}.
			</p>

			<h3>4. Propriété intellectuelle</h3>
			<p>Les contenus originaux de ce site sont protégés par le Code de la propriété intellectuelle. Les contenus appartenant à des tiers restent soumis aux droits de leurs titulaires et aux licences applicables. Toute reproduction, distribution ou modification sans autorisation est interdite.</p>

			<h3>5. Limitation de responsabilité</h3>
			<p>
				{constants.COMPANY.name} s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site, sans pouvoir garantir l'absence d'erreur ou d'omission. Les informations présentées sont données à titre indicatif et ne constituent pas une offre contractuelle. Le site peut être rendu
				momentanément indisponible, notamment pour des raisons de maintenance, sans que {constants.COMPANY.name} puisse en être tenu responsable. Les liens vers des sites tiers sont fournis à titre informatif, et {constants.COMPANY.name} n'est pas responsable de leur contenu.
			</p>

			<h3>6. Droit applicable et juridiction</h3>
			<p>Les présentes mentions légales sont régies par le droit français. Après toute tentative de résolution amiable, tout litige est porté devant les tribunaux compétents. Lorsque l'utilisateur est un consommateur, il conserve le bénéfice des règles légales de compétence.</p>

			<h3>7. Données personnelles et RGPD</h3>
			<p>Conformément au règlement (UE) 2016/679 du 27 avril 2016 (RGPD) et à la loi Informatique et Libertés n°&nbsp;78-17 du 6 janvier 1978 modifiée, vous disposez de droits sur vos données personnelles.</p>
			<p>
				<strong>Responsable du traitement&nbsp;:</strong> {constants.COMPANY.name}, {constants.COMPANY.street}, {constants.COMPANY.postalCode} {constants.COMPANY.city}. Contact&nbsp;: <a href={`mailto:${constants.COMPANY.email}`}>{constants.COMPANY.email}</a>
			</p>
			<p>
				<strong>Données collectées et finalités&nbsp;:</strong> lorsque vous nous contactez par e-mail ou par téléphone, nous traitons les informations que vous nous communiquez (nom, coordonnées, contenu de votre message). Ces données sont utilisées exclusivement pour :
			</p>
			<ul>
				<li>répondre à vos demandes d'informations ou de réservation&nbsp;;</li>
				<li>assurer le suivi de la relation commerciale.</li>
			</ul>
			<p>Ces données ne sont ni vendues ni louées. Elles sont communiquées aux sous-traitants techniques uniquement dans la mesure nécessaire au fonctionnement du site et au traitement de votre demande.</p>
			<p>
				<strong>Base légale&nbsp;:</strong> le traitement repose sur l'exécution de mesures précontractuelles prises à votre demande et sur l'intérêt légitime de {constants.COMPANY.name} à assurer le suivi de la relation commerciale (articles 6.1.b et 6.1.f du RGPD).
			</p>
			<p>
				<strong>Durée de conservation&nbsp;:</strong> vos données sont conservées pendant une durée maximale de 3 ans à compter du dernier contact, sauf obligation légale de conservation prolongée.
			</p>
			<p>
				<strong>Destinataires&nbsp;:</strong> les données sont accessibles à {constants.COMPANY.name} et à ses sous-traitants techniques nécessaires&nbsp;: {constants.COMPANY.hostingProvider} pour l'hébergement et Google pour l'affichage de la carte.
			</p>
			<p>
				<strong>Transferts hors Union européenne&nbsp;:</strong> Google indique que ses serveurs sont répartis dans le monde et que des données Maps peuvent être traitées hors du pays de résidence, donc potentiellement hors de l'Union européenne. Consultez les{" "}
				<a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer">
					règles de confidentialité de Google
				</a>
				.
			</p>
			<p>
				<strong>Sécurité&nbsp;:</strong> des mesures techniques (protocole HTTPS, hébergement sécurisé) sont en place pour protéger vos échanges.
			</p>
			<p>
				<strong>Vos droits&nbsp;:</strong> vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données. Vous pouvez également définir des directives relatives au sort de vos données après votre décès. Pour exercer ces droits, écrivez à{" "}
				<a href={`mailto:${constants.COMPANY.email}`}>{constants.COMPANY.email}</a>
			</p>
			<p>
				En cas de réclamation, vous pouvez saisir la Commission nationale de l'informatique et des libertés (CNIL)&nbsp;:{" "}
				<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
					cnil.fr
				</a>
				{" – "}3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
			</p>

			<h3>8. Cookies et traceurs</h3>
			<p>Ce site n'utilise aucun outil de mesure d'audience ni de profilage publicitaire.</p>
			<p>
				<strong>Carte Google Maps&nbsp;:</strong> la carte de la page d'accueil se charge lorsque la section d'accès approche de l'écran. Google reçoit notamment votre adresse IP et peut déposer des cookies, selon sa propre politique de confidentialité (
				<a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer">
					policies.google.com/privacy
				</a>
				).
			</p>
			<p>
				<strong>Polices&nbsp;:</strong> les polices (Barlow, Barlow Condensed et Caveat) sont hébergées sur le site&nbsp;: aucune requête vers un service de polices tiers n'est effectuée.
			</p>
			<p>Vous pouvez à tout moment configurer votre navigateur pour bloquer les cookies tiers ou supprimer ceux déjà déposés. Cette action peut empêcher l'affichage de la carte Google Maps ou limiter certaines fonctionnalités du site.</p>

			<h3>9. Crédits médias</h3>
			<p>
				Les polices Barlow, Barlow Condensed et Caveat sont distribuées sous licence SIL Open Font License 1.1. Les icônes sont intégrées sous forme de symboles SVG locaux. Certaines photographies peuvent provenir de banques d'images telles que Unsplash, Pexels ou Pixabay et restent utilisées conformément aux
				conditions de licence de ces plateformes. Les autres contenus tiers restent soumis aux droits de leurs titulaires. La carte est fournie par Google Maps.
			</p>

			<h3>10. Marques citées</h3>
			<p>Les noms, marques et logos de tiers éventuellement mentionnés sur ce site (fabricants, partenaires, fournisseurs) demeurent la propriété exclusive de leurs détenteurs respectifs. Leur mention n'implique aucun lien de partenariat, d'affiliation ou d'approbation, sauf mention contraire explicite.</p>

			<h3>11. Mise à jour</h3>
			<p>{constants.COMPANY.name} se réserve le droit de modifier les présentes mentions légales à tout moment. Dernière mise à jour&nbsp;: 14 décembre 2026.</p>
		</>
	);
}

function Cgu({ titleId }: LegalContentProps): ReactElement {
	return (
		<>
			<h2 id={titleId}>Conditions générales d'utilisation</h2>
			<p>
				<em>Dernière mise à jour&nbsp;: 14 décembre 2026</em>
			</p>

			<h3>Article 1 – Objet et éditeur</h3>
			<p>
				Les présentes Conditions Générales d'Utilisation («&nbsp;CGU&nbsp;») définissent les modalités d'accès et d'utilisation du site {constants.COMPANY.name} (ci-après le «&nbsp;site&nbsp;»). Est désignée comme «&nbsp;utilisateur&nbsp;» toute personne qui accède au site ou l'utilise. L'accès et l'utilisation du site
				impliquent l'acceptation sans réserve des présentes CGU.
			</p>
			<p>Le site est édité par {constants.COMPANY.name} (ci-après l'«&nbsp;éditeur&nbsp;»), dont les coordonnées figurent dans les mentions légales du site.</p>
			<p>Les présentes CGU régissent uniquement l'accès et l'utilisation du site. Les prestations de restauration de {constants.COMPANY.name} (sur place et à emporter) ne sont pas régies par les présentes CGU, qui ne concernent que l'utilisation du site.</p>

			<h3>Article 2 – Accès au site</h3>
			<p>
				Le site est accessible gratuitement à tout utilisateur disposant d'un accès à internet. Tous les frais nécessaires à cet accès (matériel, connexion) sont à la charge exclusive de l'utilisateur. {constants.COMPANY.name} met tout en œuvre pour assurer un accès continu, sans pouvoir être tenu responsable des
				interruptions liées à la maintenance, à des pannes techniques ou à un cas de force majeure.
			</p>

			<h3>Article 3 – Utilisation du site</h3>
			<p>
				L'utilisateur s'engage à utiliser le site dans le respect des présentes CGU et de la législation en vigueur. Il s'interdit notamment de porter atteinte au bon fonctionnement du site, de l'utiliser à des fins frauduleuses, d'usurper l'identité d'un tiers, de tenter d'y accéder sans autorisation, d'en extraire
				des données de manière automatisée (scraping) et d'y transmettre des contenus malveillants, illicites, injurieux ou publicitaires non sollicités.
			</p>

			<h3>Article 4 – Contact</h3>
			<p>
				L'utilisateur peut contacter l'éditeur par téléphone ou par e-mail aux coordonnées indiquées dans les mentions légales. Les données communiquées à cette occasion sont traitées conformément au RGPD et à la loi Informatique et Libertés. Le détail du traitement des données et des cookies figure dans les mentions
				légales du site.
			</p>

			<h3>Article 5 – Informations et carte</h3>
			<p>Les informations, descriptions et photographies figurant sur le site sont données à titre indicatif et ne constituent pas une offre contractuelle. La carte, les prix et les horaires peuvent évoluer&nbsp;: en cas de différence, les informations communiquées par le restaurant font foi.</p>

			<h3>Article 6 – Propriété intellectuelle</h3>
			<p>
				L'ensemble des éléments composant le site (textes, images, logos, graphisme, code source) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation ou réutilisation, même partielle, est interdite sans autorisation écrite préalable. Les conditions d'utilisation des contenus
				ainsi que les crédits médias figurent dans les mentions légales du site.
			</p>

			<h3>Article 7 – Liens hypertextes</h3>
			<p>
				Le site peut contenir des liens vers des sites tiers. {constants.COMPANY.name} n'exerce aucun contrôle sur leur contenu et décline toute responsabilité à cet égard. Toute création de lien vers le site est soumise à l'accord préalable de {constants.COMPANY.name}, sauf lien simple ne portant pas atteinte à son
				image.
			</p>

			<h3>Article 8 – Responsabilité</h3>
			<p>
				{constants.COMPANY.name} veille à l'exactitude des informations publiées, sans pouvoir garantir l'absence d'erreur ou d'omission. {constants.COMPANY.name} ne saurait être tenu responsable des dommages résultant de l'accès au site ou de son utilisation, y compris l'inaccessibilité ou les pertes de données. Les
				autres limitations de responsabilité sont précisées dans les mentions légales.
			</p>

			<h3>Article 9 – Modification des CGU</h3>
			<p>
				{constants.COMPANY.name} se réserve le droit de modifier à tout moment les présentes CGU. Toute modification est signalée sur le site et la date de mise à jour en tête de page est modifiée. La poursuite de l'utilisation du site après modification vaut acceptation des CGU modifiées. Les CGU applicables sont
				celles en vigueur à la date de consultation du site.
			</p>

			<h3>Article 10 – Médiation de la consommation</h3>
			<p>
				En cas de litige non résolu à l'issue d'une réclamation adressée à {constants.COMPANY.name}, le consommateur peut, conformément aux dispositions du Code de la consommation, rechercher une solution amiable auprès d'un médiateur de la consommation inscrit sur la liste officielle des médiateurs référencés. La
				liste est consultable sur{" "}
				<a href="https://www.economie.gouv.fr/mediation-conso/vous-etes-un-professionnel/choisir-un-mediateur-de-la-consommation/mediateurs-references" target="_blank" rel="noopener noreferrer">
					economie.gouv.fr
				</a>
				.
			</p>

			<h3>Article 11 – Droit applicable et litiges</h3>
			<p>
				Les présentes CGU sont soumises au droit français. En cas de différend, l'utilisateur est invité à contacter {constants.COMPANY.name} à <a href={`mailto:${constants.COMPANY.email}`}>{constants.COMPANY.email}</a> afin de rechercher une solution amiable. À défaut, les règles de compétence des juridictions sont
				précisées dans les mentions légales.
			</p>
		</>
	);
}

function LegalModal({ kind, onClose }: LegalModalProps): ReactElement {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);
	const titleId = useId();
	const previousFocusRef = useRef<HTMLElement | null>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const isOpen = kind !== null;

	useEffect(() => {
		if (!isOpen) {
			return;
		}
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) {
			return;
		}
		if (kind && !dialog.open) {
			previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
			dialog.showModal();
			closeButtonRef.current?.focus();
		}
		if (kind && bodyRef.current) {
			bodyRef.current.scrollTop = 0;
		}
		if (!kind && dialog.open) {
			dialog.close();
		}
	}, [kind]);

	const handleClose = (): void => {
		const previousFocus = previousFocusRef.current;
		previousFocusRef.current = null;
		if (previousFocus?.isConnected) {
			previousFocus.focus();
		}
		onClose();
	};

	const handleBackdropClick = (event: ReactMouseEvent<HTMLDialogElement>): void => {
		const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
		if (event.target === event.currentTarget && (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)) {
			onClose();
		}
	};

	const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>): void => {
		if (event.key === "Escape") {
			event.preventDefault();
			onClose();
		}
	};

	return (
		<>
			{/* biome-ignore lint/a11y/noRedundantRoles: Keep the explicit role required by the modal accessibility contract. */}
			<dialog ref={dialogRef} className="legal-modal" role="dialog" aria-modal={kind ? "true" : undefined} aria-labelledby={kind ? titleId : undefined} onClick={handleBackdropClick} onKeyDown={handleDialogKeyDown} onClose={handleClose}>
				<div key={kind ?? "closed"} ref={bodyRef} className="legal-modal__body">
					{kind === "mentions" ? <Mentions titleId={titleId} /> : null}
					{kind === "cgu" ? <Cgu titleId={titleId} /> : null}
				</div>
				{kind ? (
					<button ref={closeButtonRef} type="button" className="btn btn--primary" aria-label="Fermer les informations légales" onClick={onClose}>
						Fermer
					</button>
				) : null}
			</dialog>
		</>
	);
}

export default LegalModal;
