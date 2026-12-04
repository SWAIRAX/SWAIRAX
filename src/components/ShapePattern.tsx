import React from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   ShapePattern — the geometric fields used behind sections.

   Each pattern is a flat SVG in /public/shapes, generated on
   bookofshapes.com. The SVG is never drawn directly: it is used as a
   CSS mask over a coloured box, so one asset takes whatever brand
   colour the caller gives it and works on light and dark backgrounds
   alike. Pass the tone as a background class, e.g. bg-primary/60.

   The url() is written inline rather than in a stylesheet on purpose.
   Vite rewrites url() inside CSS against the built stylesheet's own
   folder, which breaks a /public path under this project's base: "./".
   Inline styles are left alone.

   - "corner-grid"  squares with three rounded corners and one sharp
                    one, at mixed sizes and rotations. Tiles.
   - "slide-tiles"  bold interlocking quarter-circle tiles, solid
                    against negative space. Tiles.
   - "cell-shift"   a grid of circles clipped by cells that shift
                    further off-centre toward the edges, so the field
                    bulges at the middle. One composition — do not tile.
   ============================================================ */

export type PatternName = "corner-grid" | "slide-tiles" | "cell-shift";

interface ShapePatternProps extends React.HTMLAttributes<HTMLDivElement> {
	pattern: PatternName;
	/** CSS mask-size — a tile ("414px 310px") or a fit ("auto 100%", "contain") */
	size?: string;
	position?: string;
	repeat?: "repeat" | "no-repeat";
}

const ShapePattern = ({
	pattern,
	size = "auto 100%",
	position = "center",
	repeat = "repeat",
	className,
	style,
	...props
}: ShapePatternProps) => {
	const url = `url(/shapes/${pattern}.svg)`;
	return (
		<div
			aria-hidden="true"
			className={cn("bg-primary", className)}
			style={{
				WebkitMaskImage: url,
				maskImage: url,
				WebkitMaskSize: size,
				maskSize: size,
				WebkitMaskPosition: position,
				maskPosition: position,
				WebkitMaskRepeat: repeat,
				maskRepeat: repeat,
				...style,
			}}
			{...props}
		/>
	);
};

export default ShapePattern;
