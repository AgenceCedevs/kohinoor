import type { ReactElement } from "react";
import { useState } from "react";
import Elephant from "../elephant/Elephant";
import "./Photo.css";

type PhotoProps = {
	src: string;
	alt: string;
	className?: string;
	loading?: "lazy" | "eager";
	width?: number;
	height?: number;
	srcSet?: string;
	sizes?: string;
};

function Photo({ src, alt, className, loading = "lazy", width, height, srcSet, sizes }: PhotoProps): ReactElement {
	const [failed, setFailed] = useState<boolean>(false);
	const classes = ["photo", className ?? ""].filter(Boolean).join(" ");

	if (failed) {
		return (
			<div className={`${classes} photo--fallback`} role="img" aria-label={alt}>
				<Elephant className="photo__elephant" />
			</div>
		);
	}

	return <img className={classes} src={src} srcSet={srcSet} sizes={sizes} alt={alt} width={width} height={height} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}

export default Photo;
