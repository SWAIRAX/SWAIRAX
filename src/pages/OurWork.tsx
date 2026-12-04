import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import DeviceShowcase from "@/components/DeviceShowcase";
import ShapePattern from "@/components/ShapePattern";
import SectionDivider from "@/components/SectionDivider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowUpRight, Check, Globe } from "lucide-react";
import { useNavigationWithScroll } from "@/utils/navigation";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui/section";
import { workProjects } from "@/data/work";

/**
 * /our-work — live client sites, each played back as a scrolling preview
 * from header to footer on both a desktop browser and a phone, alongside
 * the products SWAIRAX builds for itself.
 */

const stats = [
	{ value: "3", label: "Live client sites" },
	{ value: "2", label: "Languages supported" },
	{ value: "100%", label: "Mobile-first builds" },
	{ value: "TZ", label: "Designed and built in Tanzania" },
];

// The two products SWAIRAX ships under its own name — the same two the
// Products page carries. Both link there rather than to pages of their own.
const products = [
	{
		name: "TanzaBuild",
		tag: "Construction Technology",
		status: "Live",
		live: true,
		seed: 12,
		description:
			"Tanzania's construction services platform — a searchable catalogue of materials priced in TZS, a contractor and supplier marketplace, and one-tap ordering over WhatsApp.",
		image: "/build.webp",
		path: "/products#tanzabuild",
	},
	{
		name: "Florré",
		tag: "Beauty Technology",
		status: "Coming soon",
		live: false,
		seed: 31,
		description:
			"Luxury salon booking and beauty discovery for Tanzania — find trusted stylists nearby, book in seconds, and pay with mobile money.",
		image: "/florre.webp",
		path: "/products#florre",
	},
];

const OurWork = () => {
	const { navigateToTop, navigateToAnchor } = useNavigationWithScroll();

	return (
		<div className="min-h-screen bg-background">
			<Header />

			{/* ---------------- Hero ----------------
			    Two shape fields frame the type: a strip of sliding tiles down
			    the left edge, and the quarter-disc corner grid filling the
			    right. Both take the brand red and the ink tone from CSS, so
			    light and dark mode are one component. */}
			<section className="relative overflow-hidden border-b border-border/60">
				<div className="pointer-events-none absolute inset-0" aria-hidden="true">
					{/* soft wash so the section separates from the page below */}
					<div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(var(--muted)/0.55),transparent_60%)]" />
					{/* corner grid — from sm up it fills the right half beside the
					    type; on a phone there is no room beside the type, so it
					    becomes a band along the bottom of the hero instead of
					    sitting under the words. The wrapper carries the dissolve,
					    the inner element the pattern — two masks, no compositing. */}
					<div className="swx-fade-l swx-drift absolute -inset-y-[14%] right-[-6%] hidden w-[64%] sm:block">
						<ShapePattern
							pattern="corner-grid"
							size="500px 375px"
							position="right top"
							className="h-full w-full bg-primary/85"
						/>
					</div>
					<ShapePattern
						pattern="corner-grid"
						size="340px 255px"
						position="right bottom"
						className="absolute inset-x-0 bottom-0 h-[124px] bg-primary/85 sm:hidden"
					/>

					{/* slide tiles — a narrow band hugging the left edge */}
					<div className="swx-fade-y absolute inset-y-0 left-0 hidden w-[76px] md:block lg:w-[104px]">
						<ShapePattern
							pattern="slide-tiles"
							size="320px 320px"
							position="left top"
							className="h-full w-full bg-primary"
						/>
					</div>

				</div>

				<Container className="relative z-10 pb-[150px] pt-28 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
					<div className="max-w-3xl">
						<Heading as="h1" size="display" className="mb-6 text-balance">
							Sites we designed, built and{" "}
							<span className="relative inline-block italic text-primary">
								shipped.
								<span
									className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-primary via-primary/70 to-transparent"
									aria-hidden="true"
								/>
							</span>
						</Heading>

						<Lead className="max-w-2xl">
							Real businesses and organizations in Tanzania, live on the open web. Every
							preview below plays the actual page from header to footer — on a desktop
							browser and on a phone — so you can see the whole thing before you click
							through.
						</Lead>
					</div>

					{/* stats — hairline-separated, so they read as part of the hero
					    rather than a card stapled underneath it */}
					<dl className="mt-10 grid max-w-3xl grid-cols-2 gap-y-6 border-t border-border/70 pt-7 sm:grid-cols-4 sm:gap-y-0">
						{stats.map((s, i) => (
							<div
								key={s.label}
								className={
									i === 0
										? "sm:pr-6"
										: "sm:border-l sm:border-border/70 sm:pl-6 sm:pr-6 last:sm:pr-0"
								}
							>
								<dt className="sr-only">{s.label}</dt>
								<dd>
									<span className="block text-3xl font-bold leading-none text-foreground sm:text-4xl">
										{s.value}
									</span>
									<span className="mt-2 block text-xs leading-snug text-muted-foreground sm:text-sm">
										{s.label}
									</span>
								</dd>
							</div>
						))}
					</dl>
				</Container>
			</section>

			{/* ---------------- Client work ---------------- */}
			<Section spacing="compact" container={false} className="py-12 sm:py-14 lg:py-16">
				<Container>
					<div className="space-y-14 sm:space-y-16 lg:space-y-20">
						{workProjects.map((project, index) => {
							// Alternate which side the preview sits on so the page has rhythm.
							const previewFirst = index % 2 === 1;
							return (
								<ScrollReveal key={project.slug}>
									<article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
										{/* ---- copy ---- */}
										<div
											className={
												previewFirst
													? "lg:col-span-5 lg:order-2"
													: "lg:col-span-5 lg:order-1"
											}
										>
											<div className="flex items-center gap-3">
												<img
													src={project.logo}
													alt=""
													width={180}
													height={180}
													loading="lazy"
													decoding="async"
													className="h-11 w-11 shrink-0 rounded-xl bg-white object-contain p-1 ring-1 ring-border/70"
												/>
												<div className="min-w-0">
													<h2 className="truncate text-xl font-bold leading-tight text-foreground sm:text-2xl">
														{project.name}
													</h2>
													<p className="truncate text-xs text-muted-foreground sm:text-sm">
														{project.category}
													</p>
												</div>
											</div>

											<p className="mt-4 text-lg font-medium leading-snug text-foreground">
												{project.tagline}
											</p>
											<p className="mt-3 text-base leading-relaxed text-muted-foreground">
												{project.summary}
											</p>

											<ul className="mt-5 grid gap-2 sm:grid-cols-2">
												{project.highlights.map((h) => (
													<li
														key={h}
														className="flex items-start gap-2 text-sm text-muted-foreground"
													>
														<Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
														<span>{h}</span>
													</li>
												))}
											</ul>

											<div className="mt-5 flex flex-wrap gap-1.5">
												{project.stack.map((tech) => (
													<Badge
														key={tech}
														variant="secondary"
														className="rounded-full font-normal"
													>
														{tech}
													</Badge>
												))}
											</div>

											<div className="mt-6">
												<Button asChild>
													<a
														href={project.url}
														target="_blank"
														rel="noopener noreferrer"
													>
														Visit live site
														<ArrowUpRight className="ml-1.5 h-4 w-4" />
													</a>
												</Button>
											</div>
										</div>

										{/* ---- scrolling preview ---- */}
										<div
											className={
												previewFirst
													? "lg:col-span-7 lg:order-1"
													: "lg:col-span-7 lg:order-2"
											}
										>
											<DeviceShowcase
												desktop={project.shots.desktop}
												mobile={project.shots.mobile}
												host={project.host}
												name={project.name}
												priority={index === 0}
											/>
										</div>
									</article>
								</ScrollReveal>
							);
						})}
					</div>
				</Container>
			</Section>

			{/* The site's own block divider, closing the client work and opening
			    the products section. */}
			<SectionDivider
				variant="matrix"
				flip
				className="-mt-px w-full bg-card text-[hsl(var(--background))]"
			/>

			{/* ---------------- Own products ---------------- */}
			<Section bg="card" className="overflow-hidden py-12 sm:py-14 lg:py-16">
				{/* Cell shift — one composition, not a tile, so it is placed whole
				    in the empty band beside the heading. Run full height it
				    collides with the cards and the section reads as noise. */}
				<div className="swx-fade-l pointer-events-none absolute -right-[4%] top-0 hidden h-[236px] w-[52%] md:block lg:h-[268px]">
					{/* three masks, one per element: dissolve left, dissolve down,
					    then the pattern itself */}
					<div className="swx-fade-b h-full w-full">
						<ShapePattern
							pattern="cell-shift"
							size="auto 170%"
							position="right top"
							repeat="no-repeat"
							className="h-full w-full bg-primary/90"
						/>
					</div>
				</div>

				<ScrollReveal className="relative mb-8 max-w-2xl">
					<Eyebrow className="mb-3">Built in house</Eyebrow>
					<Heading as="h2" size="h2" className="mb-4">
						Products built by SWAIRAX
					</Heading>
					<Lead>
						Two products of our own, built for African businesses and the people who
						use them every day.
					</Lead>
				</ScrollReveal>

				<div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
					{products.map((p) => (
						<ScrollReveal key={p.name}>
							<button
								type="button"
								onClick={() => navigateToAnchor(p.path)}
								className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-background/60 text-left transition-all hover:border-primary/40 hover:shadow-xl"
							>
								{/* These are tall phone mockups, so they are shown whole on a
								    tinted panel rather than cropped into a landscape strip. */}
								<div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 via-muted/50 to-background">
									<ShapePattern
										pattern="corner-grid"
										size="230px 172px"
										position={p.seed % 2 ? "left top" : "right bottom"}
										className="absolute inset-0 h-full w-full bg-primary/30"
									/>
									<img
										src={p.image}
										alt={`${p.name} app`}
										loading="lazy"
										decoding="async"
										className="absolute inset-x-0 -bottom-[7%] mx-auto h-[112%] w-auto max-w-none object-contain drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-2"
										draggable={false}
									/>
									<div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
										<Badge className="border-border/60 bg-background/85 text-foreground backdrop-blur-sm">
											{p.tag}
										</Badge>
										<Badge
											variant="secondary"
											className="gap-1.5 bg-background/85 backdrop-blur-sm"
										>
											<span
												className={`h-1.5 w-1.5 rounded-full ${p.live ? "bg-green-500" : "bg-amber-500"}`}
											/>
											{p.status}
										</Badge>
									</div>
								</div>
								<div className="flex flex-1 flex-col gap-3 p-5">
									<h3 className="text-lg font-semibold">{p.name}</h3>
									<p className="flex-1 text-sm text-muted-foreground">{p.description}</p>
									<span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">
										View product
										<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
									</span>
								</div>
							</button>
						</ScrollReveal>
					))}
				</div>
			</Section>

			{/* ---------------- Partners pointer ---------------- */}
			<Section className="py-10 sm:py-12">
				<ScrollReveal>
					<div className="flex flex-col items-start gap-5 rounded-2xl border border-border/60 bg-card px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
						<div className="flex items-start gap-4">
							<span className="rounded-xl bg-primary/10 p-2.5 text-primary">
								<Globe className="h-5 w-5" />
							</span>
							<div>
								<h2 className="text-lg font-semibold text-foreground">
									The organizations we work with
								</h2>
								<p className="mt-1 text-sm text-muted-foreground">
									Clients, hubs, universities and institutions building alongside us.
								</p>
							</div>
						</div>
						<Button variant="outline" onClick={() => navigateToTop("/partnerships")}>
							See our partners
							<ArrowRight className="ml-1.5 h-4 w-4" />
						</Button>
					</div>
				</ScrollReveal>
			</Section>

			<CTASection
				eyebrow="Start a project"
				title="Want a site that works this hard?"
				description="Tell us who you need to reach and what they should do when they land. We will design, build and ship it."
				primary={{ label: "Start a project", href: "/contact" }}
				secondary={{ label: "See our services", href: "/services" }}
			/>

			<Footer />
		</div>
	);
};

export default OurWork;
