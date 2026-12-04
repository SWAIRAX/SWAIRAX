import { useNavigationWithScroll } from "@/utils/navigation";
import { openMeeting } from "@/utils/meeting";
import { SEOSchema } from "@/components/SEOSchema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroBackdrop from "@/components/HeroBackdrop";
import SectionDivider from "@/components/SectionDivider";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/section";
import { TextRevealCard } from "@/components/ui/text-reveal-card";
import { services } from "@/data/services";
import { Check, Code2, Cpu, Lightbulb, Rocket } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Hero decoration (passionlabs style): six red animated dot-motifs placed
// around the headline and joined by faint connecting lines. The motifs sit
// directly on the page background (no card) so they blend in; the dots are
// red (text-primary) and visible in both light and dark themes.
const HERO_NODES = [
  { x: 11, y: 23, motif: "eq", show: "md" },
  { x: 89, y: 23, motif: "ring", show: "md" },
  { x: 5, y: 52, motif: "concentric", show: "lg" },
  { x: 95, y: 52, motif: "cross", show: "lg" },
  { x: 17, y: 80, motif: "rows", show: "md" },
  { x: 83, y: 80, motif: "scatter", show: "md" },
] as const;

// Perimeter only — no diagonals through the centre, so lines never cross the
// headline/subtext in the middle of the hero.
const HERO_EDGES: [number, number][] = [
  [0, 1], [0, 2], [2, 4], [1, 3], [3, 5], [4, 5],
];

const renderMotif = (type: string) => {
  switch (type) {
    case "eq":
      return (
        <div className="flex h-12 items-end gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="animate-eq-bar h-full w-1.5 rounded-full bg-primary"
              style={{ animationDelay: `${i * 0.13}s` }}
            />
          ))}
        </div>
      );
    case "ring":
      return (
        <svg className="animate-spin-slow h-14 w-14" viewBox="0 0 100 100" fill="currentColor">
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={50 + 38 * Math.cos(a)} cy={50 + 38 * Math.sin(a)} r="5" opacity={0.2 + (i / 11) * 0.8} />;
          })}
        </svg>
      );
    case "concentric":
      return (
        <svg className="h-16 w-16 animate-pulse" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <circle cx="50" cy="50" r="14" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
          <circle cx="50" cy="50" r="30" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
          <circle cx="50" cy="50" r="46" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
        </svg>
      );
    case "cross":
      return (
        <svg className="h-14 w-14 animate-pulse" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="6" />
          <circle cx="50" cy="33" r="4" /><circle cx="50" cy="16" r="5.5" />
          <circle cx="50" cy="67" r="4" /><circle cx="50" cy="84" r="5.5" />
          <circle cx="33" cy="50" r="4" /><circle cx="16" cy="50" r="5.5" />
          <circle cx="67" cy="50" r="4" /><circle cx="84" cy="50" r="5.5" />
        </svg>
      );
    case "rows":
      return (
        <svg className="h-14 w-14 animate-pulse" viewBox="0 0 100 100" fill="currentColor">
          {[20, 40, 60, 80].map((x) =>
            [16, 34, 52, 70, 86].map((y, r) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="4" opacity={1 - r * 0.17} />
            )),
          )}
        </svg>
      );
    case "scatter":
      return (
        <svg className="h-14 w-14 animate-pulse" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="18" cy="22" r="3" opacity="0.5" />
          <circle cx="40" cy="14" r="5" opacity="0.9" />
          <circle cx="70" cy="24" r="2.5" opacity="0.4" />
          <circle cx="84" cy="40" r="4" opacity="0.7" />
          <circle cx="26" cy="46" r="6" opacity="1" />
          <circle cx="56" cy="50" r="3" opacity="0.5" />
          <circle cx="80" cy="68" r="5" opacity="0.85" />
          <circle cx="34" cy="74" r="3.5" opacity="0.6" />
          <circle cx="60" cy="82" r="4.5" opacity="0.8" />
        </svg>
      );
    default:
      return null;
  }
};

const Services = () => {
  const { navigateToTop } = useNavigationWithScroll();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const ctaImageSrc = mounted
    ? resolvedTheme === "dark"
      ? "/services/hero-network-dark.gif"
      : "/services/hero-network-light.gif"
    : "/services/hero-network-light.gif";

  const process = [
    {
      title: "Discover",
      description: "We learn your business, goals, and challenges.",
      icon: <Lightbulb className="h-5 w-5" />,
    },
    {
      title: "Design",
      description: "We design the solution architecture and roadmap.",
      icon: <Cpu className="h-5 w-5" />,
    },
    {
      title: "Build",
      description: "We develop, test, and iterate rapidly.",
      icon: <Code2 className="h-5 w-5" />,
    },
    {
      title: "Deploy & Support",
      description: "We launch and provide ongoing support.",
      icon: <Rocket className="h-5 w-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOSchema
        breadcrumbs={[
          { name: "Home", url: "https://swairax.com" },
          { name: "Services", url: "https://swairax.com/services" }
        ]}
      />
      <Header />

      {/* Hero — passionlabs/sectors style: centred bold headline on a
          theme-aware canvas (white in light, dark in dark). No image. */}
      <section className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden bg-background text-foreground pt-28 pb-20 sm:min-h-[76vh] lg:min-h-[600px]">
        {/* very faint dot-grid texture (theme-agnostic, subtle) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Decorative network: six red animated dot-motifs joined by faint
            connecting lines (passionlabs style). The motifs sit directly on the
            page background so they blend in. The 4 corner motifs show on every
            screen (incl. mobile); the 2 mid-side ones stay lg-only so they
            never crowd the centred headline. */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden text-primary" aria-hidden="true">
          {/* connecting lines between the motif nodes — black in light theme,
              white in dark (text-foreground), at a clearly visible weight */}
          <svg className="absolute inset-0 h-full w-full text-foreground/45" viewBox="0 0 100 100" preserveAspectRatio="none">
            {HERO_EDGES.map(([a, b], i) => (
              <line
                key={i}
                x1={HERO_NODES[a].x}
                y1={HERO_NODES[a].y}
                x2={HERO_NODES[b].x}
                y2={HERO_NODES[b].y}
                stroke="currentColor"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* the six animated motifs, centred on their nodes */}
          {HERO_NODES.map((n, i) => (
            <div
              key={i}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${
                n.show === "lg" ? "hidden lg:flex" : ""
              }`}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              {/* background-coloured halo masks the connecting lines around the
                  motif, so the lines stop short and never touch the animation */}
              <span className="pointer-events-none absolute left-1/2 top-1/2 h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-background" />
              <span className="relative">{renderMotif(n.motif)}</span>
            </div>
          ))}
        </div>

        <div className="container relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            End-to-end technology that moves your business forward.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            AI, Data Science, Cybersecurity, Big Data, Software Engineering, and Cloud &amp; DevOps —
            for businesses of all sizes.
          </p>
        </div>
      </section>

      <SectionDivider className="-mt-px w-full text-[#ff0000]" />

      {/* ---------------- Services — sticky stacking panels ----------------
          Each panel pins just below the fixed header and the next one scrolls
          up to cover it, so the list reads as a deck being dealt rather than
          a grid. Panels alternate card surface / brand red.

          position: sticky dies the moment ANY ancestor sets an overflow other
          than visible, so neither this section nor its container may clip. */}
      <section className="relative bg-[#ff0000] pb-28 pt-14 sm:pb-36 sm:pt-16 lg:pb-44">
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 max-w-3xl sm:mb-12">
            <TextRevealCard
              text="Built to feel vivid and perform."
              revealText="Design meets functionality"
              className="mt-3 w-full border-none bg-transparent p-0 [&_p]:!text-white"
            />
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Select the lane you need. We pair bold visuals with resilient engineering so every
              interaction feels alive and every release feels safe.
            </p>
          </div>

          {services.map((service, index) => {
            const red = index % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className={[
                  "sticky top-[86px] mb-7 grid scroll-mt-24 items-center gap-5 rounded-3xl p-5",
                  "shadow-[0_-14px_40px_rgba(16,18,35,0.16)] dark:shadow-[0_-14px_40px_rgba(0,0,0,0.6)] sm:gap-7 sm:p-7",
                  "lg:mb-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:p-12",
                  // Safety net on short screens: a panel taller than the
                  // viewport scrolls inside itself instead of being cut off.
                  "max-h-[calc(100dvh-100px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                  "lg:max-h-none lg:overflow-visible",
                  red
                    ? "bg-gradient-to-br from-primary to-[hsl(13_88%_30%)] text-white"
                    : "border border-border/60 bg-card",
                  // Odd panels put the image on the right, so the eye zig-zags
                  // down the stack.
                  red ? "lg:[&>*:first-child]:order-2" : "",
                ].join(" ")}
              >
                {/* The illustrations are line art on flat white. Multiply melts
                    that white into whatever is behind it — the card surface and
                    the red gradient alike — so no box outlines the artwork.
                    Multiply needs a light backdrop, so a dark-mode card panel
                    gets a white tile instead; red panels stay light enough to
                    blend in either theme. The blend sits on the WRAPPER, not
                    the img: on the img it would be isolated by the hover
                    transform and flash its white box mid-animation. */}
                <div
                  className={[
                    "h-[180px] shrink-0 sm:h-[220px] lg:h-[clamp(260px,30vw,380px)]",
                    service.imageBlend === false ? "" : "mix-blend-multiply",
                    // A dark card panel is too dark for either treatment —
                    // multiply has nothing light to eat, and cut-out art with
                    // black type disappears. Both get a white tile there.
                    // Red panels stay light enough to work in either theme.
                    red ? "" : "dark:rounded-2xl dark:bg-white dark:p-3 dark:mix-blend-normal",
                  ].join(" ")}
                >
                  <img
                    src={service.image}
                    alt={service.cardTitle}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>

                <div>
                  <span
                    className={`inline-flex h-[52px] w-[52px] items-center justify-center rounded-[14px] sm:h-[60px] sm:w-[60px] ${
                      red ? "bg-white/[0.16] text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    <service.icon className="h-7 w-7 sm:h-[30px] sm:w-[30px]" />
                  </span>

                  <h2
                    className={`mb-3 mt-2 text-2xl font-bold leading-[1.15] sm:text-3xl lg:text-4xl ${
                      red ? "text-white" : "text-primary"
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`mb-4 text-sm leading-relaxed sm:text-base ${
                      red ? "text-white/85" : "text-muted-foreground"
                    }`}
                  >
                    {service.description}
                  </p>

                  <h4
                    className={`mb-3 text-xs font-bold uppercase tracking-[0.1em] ${
                      red ? "text-white/80" : "text-primary/80"
                    }`}
                  >
                    Key areas
                  </h4>

                  <ul className="mb-5 space-y-2">
                    {service.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className={`relative pl-[30px] text-sm leading-[1.55] ${
                          red ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        <span
                          className={`absolute left-0 top-[3px] flex h-[18px] w-[18px] items-center justify-center rounded-full ${
                            red ? "bg-white/[0.18]" : "bg-primary/[0.12]"
                          }`}
                          aria-hidden="true"
                        >
                          <Check
                            className={`h-[11px] w-[11px] ${red ? "text-white" : "text-primary"}`}
                            strokeWidth={3.4}
                          />
                        </span>
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => navigateToTop(`/services/${service.slug}`)}
                    className={
                      red
                        ? "rounded-full bg-white px-7 text-primary hover:bg-white/90"
                        : "rounded-full px-7"
                    }
                  >
                    {service.cta}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Red data-matrix block at the end of the red Services section. Lives
          OUTSIDE the section so it paints on the next section's off-white
          surface — the red teeth then read as the Services red bleeding down
          into the section below instead of a hard horizontal cut. */}
      <SectionDivider className="-mt-px w-full text-[#ff0000]" />

      {/* Process — reduced top padding so the red divider above sits
          closer to the heading, and the section doesn't start with a tall
          empty band. */}
      <section className="relative pt-4 sm:pt-6 lg:pt-8 pb-16 sm:pb-20 lg:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.04),transparent_30%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.05),transparent_25%)]" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-10">
          <ScrollReveal className="text-center mb-10">
            <TextRevealCard
              text="How we keep motion & reliability aligned"
              revealText="Performance meets dependability"
              className="bg-transparent border-none w-full p-0 mt-3"
            />
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
              Every engagement is co-built with you. Clear checkpoints, minimal noise, and a visual-first approach that still honors governance.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {process.map((item, index) => (
              <div
                key={item.title}
                className="solution-card group relative overflow-hidden rounded-lg border border-border bg-secondary text-card-foreground p-6"
              >
                <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 ${index % 2 === 1 ? "text-secondary-accent" : "text-primary"}`}>
                      {item.icon}
                    </div>
                    <span className="text-xs text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (Live experience moved here) */}
      <section className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-24 pb-40 sm:pb-44 lg:pb-48 bg-background">
        <HeroBackdrop />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-10">
          {/* Text + visual combined into one panel; the image fades into the
              card via a gradient so the two halves read as a single block. */}
          <ScrollReveal className="group mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_50px_-28px_rgba(15,23,42,0.4)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
              <div className="flex flex-col justify-center space-y-4 p-8 md:p-10">
                <Heading as="h2" size="h2" className="font-bold leading-tight text-foreground">
                  Not Sure Which Service You Need?
                </Heading>
                <p className="max-w-xl text-sm leading-relaxed text-foreground/85 md:text-base">
                  Tell us your challenge and we'll recommend the right solution.
                </p>
                <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row">
                  <Button
                    className="h-10 w-auto bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 sm:h-12 sm:px-6 sm:py-3 sm:text-base"
                    onClick={() => openMeeting()}
                  >
                    Talk to Us →
                  </Button>
                </div>
              </div>

              <div className="relative min-h-[240px] lg:min-h-full">
                <img
                  src={ctaImageSrc}
                  alt="SWAIRAX in motion"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* fade the image into the card so there's no hard seam */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-card via-card/20 to-transparent lg:bg-gradient-to-r" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
