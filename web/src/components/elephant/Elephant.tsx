import type { ReactElement } from "react";
import "./Elephant.css";

type ElephantProps = {
	className?: string;
	tone?: "dark" | "light";
};

function Elephant({ className, tone = "dark" }: ElephantProps): ReactElement {
	const classes = ["elephant", tone === "light" ? "elephant--light" : "", className ?? ""].filter(Boolean).join(" ");

	return (
		<svg className={classes} viewBox="0 0 460 340" aria-hidden="true" focusable="false">
			<path className="elephant__line" d="M62 150 C38 160 34 196 46 214" strokeWidth="7" />
			<circle className="elephant__fill" cx="46" cy="218" r="7" />
			<rect className="elephant__fill" x="88" y="214" width="42" height="96" rx="16" />
			<rect className="elephant__fill" x="140" y="222" width="42" height="88" rx="16" />
			<rect className="elephant__fill" x="226" y="222" width="42" height="88" rx="16" />
			<rect className="elephant__fill" x="276" y="214" width="44" height="96" rx="16" />
			<g fill="#f7c61a">
				<rect x="94" y="296" width="12" height="8" rx="4" />
				<rect x="112" y="296" width="12" height="8" rx="4" />
				<rect x="146" y="296" width="12" height="8" rx="4" />
				<rect x="164" y="296" width="12" height="8" rx="4" />
				<rect x="232" y="296" width="12" height="8" rx="4" />
				<rect x="250" y="296" width="12" height="8" rx="4" />
				<rect x="283" y="296" width="12" height="8" rx="4" />
				<rect x="301" y="296" width="12" height="8" rx="4" />
			</g>
			<path className="elephant__fill" d="M58 168 C58 112 118 84 196 84 C262 84 318 104 326 160 C332 206 306 232 262 238 L120 238 C80 236 58 210 58 168 Z" />
			<circle className="elephant__fill" cx="326" cy="128" r="62" />
			<path className="elephant__ear" d="M296 84 C250 78 238 128 262 168 C276 190 304 186 318 160 C326 138 322 104 296 84 Z" />
			<path d="M292 104 C266 106 262 136 276 156 C284 168 298 164 304 150 C310 134 308 116 292 104 Z" fill="#d62a7e" opacity="0.9" />
			<path className="elephant__line" d="M360 140 C396 146 422 126 424 92 C426 66 410 48 392 52" strokeWidth="26" />
			<path className="elephant__line" d="M392 52 C382 54 380 68 390 72" strokeWidth="16" />
			<path className="elephant__tusk" d="M348 152 C368 176 398 170 410 150 C392 164 368 162 354 144 Z" />
			<circle className="elephant__eye" cx="338" cy="112" r="5" />
			<circle className="elephant__pupil" cx="339" cy="112" r="2.4" />
			<path d="M286 78 C300 56 340 50 366 72 C352 84 304 92 286 78 Z" fill="#f08a1c" stroke="#f7c61a" strokeWidth="3" />
			<circle cx="326" cy="66" r="7" fill="#d62a7e" stroke="#f7c61a" strokeWidth="2" />
			<path d="M104 118 C150 96 232 96 282 120 L282 190 C238 176 148 176 104 190 Z" fill="#7a1a3a" stroke="#f7c61a" strokeWidth="3" />
			<path d="M104 190 C148 176 238 176 282 190" fill="none" stroke="#f08a1c" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
			<g fill="#f7c61a">
				<circle cx="140" cy="146" r="6" />
				<circle cx="193" cy="140" r="9" />
				<circle cx="246" cy="146" r="6" />
			</g>
			<circle cx="193" cy="140" r="4" fill="#d62a7e" />
			<g fill="#f08a1c">
				<circle cx="116" cy="136" r="3" />
				<circle cx="166" cy="126" r="3" />
				<circle cx="220" cy="126" r="3" />
				<circle cx="270" cy="136" r="3" />
				<circle cx="166" cy="160" r="3" />
				<circle cx="220" cy="160" r="3" />
				<circle cx="118" cy="168" r="3" />
				<circle cx="268" cy="168" r="3" />
			</g>
			<g fill="none" stroke="#f08a1c" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round">
				<path d="M88 252 H130" />
				<path d="M140 258 H182" />
				<path d="M226 258 H268" />
				<path d="M276 252 H320" />
			</g>
			<g fill="#f7c61a">
				<circle cx="384" cy="142" r="3" />
				<circle cx="410" cy="128" r="3" />
				<circle cx="423" cy="100" r="3" />
			</g>
		</svg>
	);
}

export default Elephant;
