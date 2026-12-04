import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Parallax from "@/components/Parallax";
import ShapePattern from "@/components/ShapePattern";
import { Heading, Lead } from "@/components/typography";
import { ArrowUpRight, ArrowRight, Loader2 } from "lucide-react";
import { useNavigationWithScroll } from "@/utils/navigation";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { workProjects } from "@/data/work";

/**
 * /partnerships — the institutions SWAIRAX builds alongside and the clients
 * whose platforms it designs and ships, followed by a form for anyone who
 * wants to propose a partnership of their own.
 */

// The institutional partners. The clients are pulled from src/data/work so the
// two pages never drift apart; see `partners` below.
const institutions = [
  {
    id: "buni",
    name: "Buni Innovation Hub",
    kind: "Innovation hub",
    logo: "/uploads/buni.png",
    description:
      "A co-creation space under COSTECH focused on tech entrepreneurship and youth capacity building.",
    link: "https://www.makingallvoicescount.org/project/buni-hub/",
  },
  {
    id: "costech",
    name: "COSTECH",
    kind: "National commission",
    logo: "/uploads/costech.png",
    description:
      "Tanzania's national science and technology commission, advising on innovation policy and research funding.",
    link: "https://costech.or.tz/",
  },
  {
    id: "dtbi",
    name: "DTBI",
    kind: "Startup incubator",
    logo: "/uploads/dtbi.png",
    description:
      "A premier incubator supporting digital startups with shared spaces, mentorship, and commercialization services.",
    link: "https://teknohama.or.tz/",
  },
];

// Institutions first, then the clients whose platforms we built. Client logos
// are each site's own favicon, saved locally in /public/work/logos.
const partners = [
  ...institutions.map((p) => ({ ...p, isClient: false, logoOnWhite: false })),
  ...workProjects.map((c) => ({
    id: c.slug,
    name: c.name,
    kind: c.category,
    logo: c.logo,
    description: c.tagline,
    link: c.url,
    isClient: true,
    logoOnWhite: true,
  })),
];

const partnershipSchema = z.object({
  organization: z.string().min(1, "Organization name is required"),
  contactName: z.string().min(1, "Your name is required"),
  email: z.string().email("Please enter a valid email address"),
  partnershipType: z.string().min(1, "Please choose a partnership type"),
  proposal: z.string().min(20, "Tell us a little more — 20 characters or more"),
});

type PartnershipFormData = z.infer<typeof partnershipSchema>;

const partnershipTypes = [
  "Build a product together",
  "Research or academic collaboration",
  "Reseller or referral partnership",
  "Technology or platform integration",
  "Funding, grants or sponsorship",
  "Something else",
];

const Partnerships = () => {
  const { navigateToTop } = useNavigationWithScroll();
  const { toast } = useToast();

  const form = useForm<PartnershipFormData>({
    resolver: zodResolver(partnershipSchema),
    defaultValues: {
      organization: "",
      contactName: "",
      email: "",
      partnershipType: "",
      proposal: "",
    },
  });

  // Same Formspree endpoint the contact page posts to; the subject line is what
  // tells a partnership request apart from a project enquiry in the inbox.
  const onSubmit = async (data: PartnershipFormData) => {
    try {
      const response = await fetch("https://formspree.io/f/xdkonpry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Partnership request — ${data.organization}`,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit form");

      toast({
        title: "Partnership request sent",
        description: "Thank you — we read every one and will come back to you shortly.",
      });
      form.reset();
    } catch {
      toast({
        title: "Submission failed",
        description:
          "Unable to send your request. Please check your connection and try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* ---------------- Hero ----------------
          Same treatment as the blog hero: the corner-grid pattern tiled across
          a black field and painted in the brand red through a mask, with a
          left-weighted scrim so the white type stays legible. */}
      <section className="relative overflow-hidden text-white pt-36 pb-24 sm:pt-44 sm:pb-32 lg:pt-52 lg:pb-40">
        <Parallax speed={-0.25} clamp={150} className="absolute inset-x-0 -inset-y-[24%] h-[148%]">
          <div className="absolute inset-0 bg-black" />
          <ShapePattern
            pattern="corner-grid"
            size="var(--cg-tile)"
            position="right top"
            className="swx-cg-tile absolute inset-0"
          />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/0" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl lg:ml-[32%]">
            <p className="mb-6 pl-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              Partnerships
            </p>
            <h1 className="pl-6 text-5xl font-light leading-[1.03] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
              Partners in <span className="italic">innovation.</span>
            </h1>
            <div className="relative mt-10 inline-flex">
              {/* passionlabs "button_outlines" — white lines emanate from the button edges */}
              <span className="pointer-events-none absolute top-1/2 right-full h-px w-screen -translate-y-1/2 bg-white/80" />
              <span className="pointer-events-none absolute top-1/2 left-full h-px w-screen -translate-y-1/2 bg-white/80" />
              <span className="pointer-events-none absolute bottom-full left-0 h-screen w-px bg-white/80" />
              <span className="pointer-events-none absolute top-full left-0 h-[200vh] w-px bg-white/80" />
              <button
                onClick={() => {
                  document
                    .getElementById("request-partnership")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="group relative z-10 inline-flex items-center gap-3 py-3 pr-4 text-sm font-semibold uppercase tracking-[0.2em] text-white drop-shadow-sm"
              >
                <span className="h-3 w-3 rounded-full bg-[#eb0000] transition-transform duration-300 group-hover:scale-150" />
                Become a partner
              </button>
            </div>
          </div>
        </div>

        {/* Transparent brand graphic — anchored to the left, blends into the dark hero */}
        <img
          src="/SWAY.png"
          alt="SWAIRAX"
          className="pointer-events-none absolute left-4 top-1/2 z-10 hidden w-40 -translate-y-1/2 object-contain sm:left-10 lg:left-16 lg:block lg:w-52 xl:w-56"
        />
      </section>

      {/* ---------------- Partners ---------------- */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pb-20">
        <div
          className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-secondary-accent/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <Heading as="h2" size="h2" className="mb-4">
              Who We Build With
            </Heading>
            <Lead className="mx-auto max-w-2xl">
              The institutions that back our work, and the organizations whose platforms
              we designed, built and keep running.
            </Lead>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, index) => (
              <div
                key={partner.id}
                className="group relative flex animate-fade-in flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-5 flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ring-1 ring-border ${
                      partner.logoOnWhite ? "bg-white" : "bg-white/5"
                    }`}
                  >
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-tight text-foreground">
                      {partner.name}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">{partner.kind}</p>
                  </div>
                </div>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {partner.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={partner.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    Visit site
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  {partner.isClient && (
                    <button
                      type="button"
                      onClick={() => navigateToTop("/our-work")}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      See the build
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" onClick={() => navigateToTop("/our-work")}>
              See all our work
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- Request a partnership ---------------- */}
      <section
        id="request-partnership"
        className="relative overflow-hidden border-y border-border/60 bg-card py-16 sm:py-20 lg:py-24"
      >
        <div className="swx-fade-l pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] lg:block">
          <div className="swx-fade-b h-full w-full">
            <ShapePattern
              pattern="corner-grid"
              size="320px 240px"
              position="right top"
              className="h-full w-full bg-primary/14"
            />
          </div>
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-primary">Open to proposals</span>
              </div>
              <Heading as="h2" size="h2" className="mb-4">
                Request a Partnership
              </Heading>
              <Lead className="mx-auto max-w-xl">
                Tell us about your organization and what you have in mind. We read every
                request and reply to the ones we can genuinely help.
              </Lead>
            </div>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="rounded-2xl border border-border bg-background/60 p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Organization</FormLabel>
                        <FormControl>
                          <Input placeholder="Your company or institution" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your name</FormLabel>
                        <FormControl>
                          <Input placeholder="Full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Work email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="you@organization.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="partnershipType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type of partnership</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose one" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {partnershipTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="proposal"
                  render={({ field }) => (
                    <FormItem className="mt-5">
                      <FormLabel>What do you have in mind?</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder="What you do, what you are proposing, and what you would want from us."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Prefer email? Write to{" "}
                    <a
                      href="mailto:info@swairax.com"
                      className="font-medium text-primary hover:underline"
                    >
                      info@swairax.com
                    </a>
                  </p>
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full rounded-full px-7 sm:w-auto"
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Send request
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partnerships;
