/**
 * Client work shipped by SWAIRAX.
 *
 * Each entry carries the live URL, the client's own favicon (used as the
 * logo on /our-work and /partnerships) and the two full-page captures that
 * drive the scrolling device previews — one desktop, one mobile.
 *
 * The capture `width`/`height` are the intrinsic pixel sizes of the images in
 * /public/work. DeviceShowcase uses them to work out how far the "recording"
 * has to travel, so if you re-shoot a site, update the numbers here too.
 */

export interface WorkShot {
	src: string;
	/** intrinsic width of the capture, in px */
	width: number;
	/** intrinsic height of the capture, in px */
	height: number;
}

export interface WorkProject {
	slug: string;
	name: string;
	/** short descriptor shown next to the name */
	category: string;
	/** one-line positioning statement */
	tagline: string;
	/** live site, used for the preview URL bar and the visit button */
	url: string;
	/** hostname only — shown in the browser chrome */
	host: string;
	/** the client's own favicon, saved locally */
	logo: string;
	/** what the site is and who it serves */
	summary: string;
	/** the parts we designed and built */
	highlights: string[];
	/** what it runs on */
	stack: string[];
	shots: {
		desktop: WorkShot;
		mobile: WorkShot;
	};
}

export const workProjects: WorkProject[] = [
	{
		slug: "nishati-eco",
		name: "Nishati Eco",
		category: "Clean energy · Commerce",
		tagline: "Clean cooking fuel, sold online across Dar es Salaam.",
		url: "https://nishatieco.netlify.app/",
		host: "nishatieco.netlify.app",
		logo: "/work/logos/nishati.png",
		summary:
			"A storefront and brand site for a Tanzanian clean-energy company selling biomass briquettes, LPG and solar products. The site has to do three jobs at once: sell to households, recruit agents, and quote institutions — so each audience gets its own route through the page.",
		highlights: [
			"Product catalogue and shop",
			"Interactive savings calculator",
			"Agent recruitment funnel",
			"Institutional quote requests",
			"Swahili / English toggle",
			"Customer accounts",
		],
		stack: ["React", "React Router", "Tailwind CSS", "Vite", "Netlify"],
		shots: {
			desktop: { src: "/work/nishati-desktop.webp", width: 1200, height: 4731 },
			mobile: { src: "/work/nishati-mobile.webp", width: 480, height: 13073 },
		},
	},
	{
		slug: "elite-community",
		name: "Elite Community Organization",
		category: "Non-profit · Bilingual",
		tagline: "Five programme areas, two languages, one clear story.",
		url: "https://elitecommunityorg.netlify.app/",
		host: "elitecommunityorg.netlify.app",
		logo: "/work/logos/elite.png",
		summary:
			"A bilingual site for a Tanzanian community organization working in health, education, livelihoods, social inclusion and community resilience. Built so donors, partners and volunteers can each find what they need without wading through the whole thing.",
		highlights: [
			"Five programme area sections",
			"English / Swahili switching",
			"Animated impact counters",
			"Projects and news library",
			"Volunteer, member and donor paths",
			"SDG alignment section",
		],
		stack: ["React", "React Router", "Tailwind CSS", "Vite", "Netlify"],
		shots: {
			desktop: { src: "/work/elite-desktop.webp", width: 1200, height: 6302 },
			mobile: { src: "/work/elite-mobile.webp", width: 480, height: 15719 },
		},
	},
	{
		slug: "amab-innovation",
		name: "AMA B Innovation",
		category: "Health & climate · Corporate",
		tagline: "Two patents, presented like the serious IP they are.",
		url: "https://amabinnovation.netlify.app/",
		host: "amabinnovation.netlify.app",
		logo: "/work/logos/amab.png",
		summary:
			"A corporate site for a Dar es Salaam health and environmental innovation company built around two patented products — a vector disinfectant and a waste-oil cooking apparatus. The design leads with the patents, because that is what grant programmes and distributors are there to check.",
		highlights: [
			"Patent-led product pages",
			"Company and leadership profiles",
			"Programmes and partnerships",
			"Milestones timeline",
			"News and updates",
			"Direct sales enquiry route",
		],
		stack: ["React", "React Router", "Tailwind CSS", "Vite", "Netlify"],
		shots: {
			desktop: { src: "/work/amab-desktop.webp", width: 1200, height: 3890 },
			mobile: { src: "/work/amab-mobile.webp", width: 480, height: 7771 },
		},
	},
];
