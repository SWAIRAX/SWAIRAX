import React, { useEffect, useMemo, useRef, useState } from "react";
import { Monitor, Pause, Play, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkShot } from "@/data/work";

/* ============================================================
   DeviceShowcase

   Plays a full-page capture of a live site as a slow top-to-bottom
   "recording" — header to footer — inside a browser frame and a phone
   frame, so a visitor can see the whole page on both without leaving
   /our-work.

   How the scroll works
   --------------------
   The capture is a single tall image pinned to the top of a clipped
   frame. The frame's aspect ratio is fixed (a real 1440x900 viewport for
   desktop, 390x844 for the phone), so the share of the image visible at
   any moment is `shotWidth / (frameAspect * shotHeight)` — a ratio that
   holds at every rendered size. Translating the image by the remaining
   share lands its footer exactly on the frame's bottom edge, which makes
   the animation resolution-independent: no JS measurement, no resize
   listener, no layout thrash.

   The animation only runs while the showcase is on screen, pauses on
   hover, can be paused outright from the frame's chrome, and is dropped
   entirely under `prefers-reduced-motion`.
   ============================================================ */

const DESKTOP_ASPECT = 1440 / 900;
const MOBILE_ASPECT = 390 / 844;

/** seconds a single screenful should take to pass */
const SECONDS_PER_SCREEN = 4.6;
const MIN_DURATION = 20;
const MAX_DURATION = 42;

/** Share of the image height the capture has to travel, as a CSS percentage. */
const travelPercent = (shot: WorkShot, frameAspect: number) => {
	const visibleShare = shot.width / (frameAspect * shot.height);
	return -Math.max(0, 1 - visibleShare) * 100;
};

/** Screenfuls of content in a capture — drives how long the scroll takes. */
const screenfuls = (shot: WorkShot, frameAspect: number) =>
	(shot.height * frameAspect) / shot.width;

interface DeviceShowcaseProps {
	desktop: WorkShot;
	mobile: WorkShot;
	/** hostname shown in the browser chrome, e.g. "nishatieco.netlify.app" */
	host: string;
	/** site name — used for the image alt text */
	name: string;
	className?: string;
	/** skip the browser/phone lazy-load hint for the first project on the page */
	priority?: boolean;
}

const DeviceShowcase = ({
	desktop,
	mobile,
	host,
	name,
	className,
	priority = false,
}: DeviceShowcaseProps) => {
	const rootRef = useRef<HTMLDivElement>(null);
	const [onScreen, setOnScreen] = useState(false);
	const [paused, setPaused] = useState(false);
	// <lg shows one device at a time; there isn't room for both side by side.
	const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

	// Only animate what the visitor can actually see.
	useEffect(() => {
		const el = rootRef.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => setOnScreen(entry.isIntersecting),
			{ threshold: 0.15 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	// One duration for both frames, so the pair reads as a single recording.
	const duration = useMemo(() => {
		const screens = Math.max(
			screenfuls(desktop, DESKTOP_ASPECT),
			screenfuls(mobile, MOBILE_ASPECT)
		);
		return Math.min(MAX_DURATION, Math.max(MIN_DURATION, screens * SECONDS_PER_SCREEN));
	}, [desktop, mobile]);

	const running = onScreen && !paused;

	const scrollStyle = (shot: WorkShot, frameAspect: number): React.CSSProperties =>
		({
			"--swx-travel": `${travelPercent(shot, frameAspect).toFixed(3)}%`,
			"--swx-duration": `${duration.toFixed(1)}s`,
			animationPlayState: running ? "running" : "paused",
		}) as React.CSSProperties;

	const loading = priority ? undefined : "lazy";

	const browserFrame = (
		<div className="swx-device overflow-hidden rounded-xl border border-border/70 bg-card shadow-[0_28px_70px_-32px_rgba(15,23,42,0.55)]">
			{/* browser chrome */}
			<div className="flex items-center gap-2 border-b border-border/60 bg-muted/70 px-3 py-2">
				<div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
					<span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
				</div>
				<div className="mx-auto flex min-w-0 max-w-[60%] items-center gap-1.5 rounded-md bg-background/80 px-2.5 py-1">
					<span className="truncate text-[11px] font-medium text-muted-foreground">{host}</span>
				</div>
				<button
					type="button"
					onClick={() => setPaused((p) => !p)}
					aria-label={paused ? `Play the ${name} page preview` : `Pause the ${name} page preview`}
					className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-background/80 hover:text-foreground"
				>
					{paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
				</button>
			</div>

			{/* viewport */}
			<div className="relative w-full overflow-hidden bg-background" style={{ aspectRatio: "1440 / 900" }}>
				<img
					src={desktop.src}
					width={desktop.width}
					height={desktop.height}
					alt={`${name} — full desktop page, header to footer`}
					loading={loading}
					decoding="async"
					draggable={false}
					className="swx-scroll absolute inset-x-0 top-0 w-full"
					style={scrollStyle(desktop, DESKTOP_ASPECT)}
				/>
			</div>
		</div>
	);

	const phoneFrame = (
		<div className="swx-device rounded-[2rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.7)] ring-1 ring-white/10">
			<div
				className="relative overflow-hidden rounded-[1.6rem] bg-background"
				style={{ aspectRatio: "390 / 844" }}
			>
				<img
					src={mobile.src}
					width={mobile.width}
					height={mobile.height}
					alt={`${name} — full mobile page, header to footer`}
					loading={loading}
					decoding="async"
					draggable={false}
					className="swx-scroll absolute inset-x-0 top-0 w-full"
					style={scrollStyle(mobile, MOBILE_ASPECT)}
				/>
				{/* notch */}
				<div
					className="pointer-events-none absolute left-1/2 top-0 h-5 w-[38%] -translate-x-1/2 rounded-b-xl bg-neutral-900"
					aria-hidden="true"
				/>
			</div>
		</div>
	);

	return (
		<div ref={rootRef} className={cn("swx-showcase", className)}>
			{/* ---- lg and up: both devices side by side, bottom-aligned, so
			     neither capture hides the other. ---- */}
			<div className="hidden items-end gap-4 lg:flex xl:gap-5">
				<div className="min-w-0 flex-1">{browserFrame}</div>
				<div className="w-[132px] shrink-0 xl:w-[148px]">{phoneFrame}</div>
			</div>

			{/* ---- below lg: one device at a time ---- */}
			<div className="lg:hidden">
				<div className="mb-4 flex justify-center">
					<div
						className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-card p-1"
						role="group"
						aria-label={`Choose a preview size for ${name}`}
					>
						{(
							[
								{ key: "desktop", label: "Desktop", Icon: Monitor },
								{ key: "mobile", label: "Mobile", Icon: Smartphone },
							] as const
						).map(({ key, label, Icon }) => (
							<button
								key={key}
								type="button"
								onClick={() => setDevice(key)}
								aria-pressed={device === key}
								className={cn(
									"inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
									device === key
										? "bg-primary text-primary-foreground"
										: "text-muted-foreground hover:text-foreground"
								)}
							>
								<Icon className="h-3.5 w-3.5" />
								{label}
							</button>
						))}
					</div>
				</div>

				{device === "desktop" ? (
					browserFrame
				) : (
					<div className="mx-auto w-full max-w-[260px]">{phoneFrame}</div>
				)}
			</div>
		</div>
	);
};

export default DeviceShowcase;
