import React from "react";
import { Link } from "react-router-dom";

import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { SERVICES_LIST, HOME_FAQS } from "../data/servicesData";

import { SITE_CONFIG } from "../data/siteConfig";

import DemoCard from "../components/DemoCard";
import FaqAccordion from "../components/FaqAccordion";
import SplitHeading from "../components/SplitHeading";
import CountUp from "../components/CountUp";
import Marquee from "../components/Marquee";
import ThreePathMark from "../components/ThreePathMark";
import TrimargaMark from "../components/TrimargaMark";
import ServicePathGroups from "../components/ServicePathGroups";
import { PATHS, PATH_ORDER } from "../data/paths";
import ScrollCard from "../components/ScrollCard";
import CircularGallery from "../components/CircularGallery";

/* =========================================================
   PATH COLOURS
========================================================= */

const PATH_HUES = PATH_ORDER.map((key) => PATHS[key]);

/* =========================================================
   THREE PATHS
========================================================= */

const THREE_PATHS = [
	{
		num: "01",
		title: "Get Found",
		desc: "Google Business Profile, Local SEO & AI Search (GEO)",
		hue: "var(--path-1)",
	},
	{
		num: "02",
		title: "Look Trusted",
		desc: "Custom Websites, E-commerce, Branding & Social Media",
		hue: "var(--path-2)",
	},
	{
		num: "03",
		title: "Get More Customers",
		desc: "Meta Ads, Google Ads & One-Tap Enquiry Flows",
		hue: "var(--path-3)",
	},
];

/* =========================================================
   TRACK RECORD
========================================================= */

const TRACK_RECORD = [
	{
		value: 25,
		suffix: "+",
		label: "Corporate staffing mandates",
	},
	{
		value: 100,
		suffix: "+",
		label: "Active candidates supported",
	},
	{
		value: 500,
		suffix: "+",
		label: "Resumes optimised",
	},
	{
		value: 300,
		suffix: "+",
		label: "Career roadmap sessions",
	},
];

/* =========================================================
   BUSINESS BENEFITS
========================================================= */

const BENEFITS = [
	{
		title: "More Visibility",
		desc: "Get found by people already looking for what you offer.",
	},
	{
		title: "More Trust",
		desc: "Build a professional presence that gives customers confidence.",
	},
	{
		title: "More Growth",
		desc: "Turn online searches into real enquiries, bookings and sales.",
	},
];

/* =========================================================
   SERVICE GROUPS
========================================================= */

const SERVICE_GROUPS = [
	{
		description:
			"Be visible to the right customers online and turn searches into real opportunities.",

		services: [
			"Google Business Profile Setup and Optimization",
			"SEO – Search Engine Optimization",
			"GEO – AI Search Optimization",
		],
	},

	{
		description:
			"Build a professional, credible online presence that earns customer confidence.",

		services: [
			"Website Design and Development",
			"E-commerce Website Development",
			"Business Portfolio Websites",
			"Social Media Management",
			"Branding and Graphic Design",
		],
	},

	{
		description:
			"Turn your online presence into enquiries, bookings and sales.",

		services: [
			"Digital Marketing and Meta Ads",
			"Google Ads",
			"Business Digital Presence Setup",
		],
	},
];

/* =========================================================
   WHY CHOOSE TRIMARGA
========================================================= */

const WHY_CHOOSE_ITEMS = [
	{
		num: "01",
		title: "Everything under one roof",
		desc: "Website, Google profile, social media, ads, SEO and branding from one team, so nothing falls between vendors.",
	},
	{
		num: "02",
		title: "Customised to your budget",
		desc: "We recommend what your business actually needs at this stage - no forced packages, no extras you will not use.",
	},
	{
		num: "03",
		title: "Built to bring enquiries",
		desc: "Every page is designed around one job: calls, WhatsApp messages, bookings and orders.",
	},
	{
		num: "04",
		title: "Clear reporting",
		desc: "You see what was done, what it spent, and what it brought. In simple language.",
	},
	{
		num: "05",
		title: "Founder-led and reachable",
		desc: "You talk to the team building your presence, not a call centre.",
	},
	{
		num: "06",
		title: "Backed by Triopath",
		desc: "Triopath has supported 25+ corporate staffing mandates and 100+ active candidates, optimised 500+ resumes and delivered 300+ career roadmap sessions across India and the USA. The same team discipline runs our business services.",
	},
];

/* =========================================================
   WORKING PROCESS
========================================================= */

const STEPS = [
	{
		num: "Step 01",
		title: "Free consultation",
		desc: "Tell us about your business, your goals and what is not working today. We listen first.",
	},
	{
		num: "Step 02",
		title: "A plan made for your business",
		desc: "We share a clear plan and quote - what we will build, what it includes, and what it will cost. No surprises later.",
	},
	{
		num: "Step 03",
		title: "We build, launch and grow",
		desc: "We design, set up and launch. Then we keep improving with content, ads and monthly reporting while you run your business.",
	},
];

/* =========================================================
   HOMEPAGE
========================================================= */

function useWhyCards() {
	const gridRef = React.useRef(null);

	React.useLayoutEffect(() => {
		const grid = gridRef.current;
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (
			!grid ||
			motion.matches ||
			!window.IntersectionObserver ||
			!Element.prototype.animate
		)
			return;

		const cards = Array.from(grid.children);
		const running = new Set();
		const desktop = window.matchMedia("(min-width: 1024px)");
		const tablet = window.matchMedia("(min-width: 640px)");

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const card = entry.target;
					observer.unobserve(card);
					const i = cards.indexOf(card);
					const direction = desktop.matches
						? ["left", "bottom", "right"][i % 3]
						: i % 2 === 0
							? "left"
							: "right";

					const rect = card.getBoundingClientRect();
					const x =
						direction === "left"
							? -rect.right - 12
							: direction === "right"
								? document.documentElement.clientWidth - rect.left + 12
								: 0;
					const y = direction === "bottom" ? 84 : 0;

					card.style.removeProperty("opacity");
					const animation = card.animate(
						[
							{
								transform: `translate3d(${x}px, ${y}px, 0)`,
								opacity: y ? 0 : 1,
							},
							{ transform: "translate3d(0, 0, 0)", opacity: 1 },
						],
						{
							duration: 1000,
							easing: "cubic-bezier(0.22, 1, 0.36, 1)",
						},
					);
					running.add(animation);
					animation.onfinish = () => running.delete(animation);
				}
			},
			{ threshold: 0.1 },
		);

		// Observe the final layout positions, never off-screen transforms.
		cards.forEach((card) => {
			card.style.opacity = "0";
			observer.observe(card);
		});

		function finish() {
			running.forEach((animation) => animation.cancel());
			running.clear();
		}
		function reset() {
			observer.disconnect();
			cards.forEach((card) => card.style.removeProperty("opacity"));
			finish();
		}
		desktop.addEventListener("change", finish);
		tablet.addEventListener("change", finish);
		motion.addEventListener("change", reset);
		return () => {
			reset();
			desktop.removeEventListener("change", finish);
			tablet.removeEventListener("change", finish);
			motion.removeEventListener("change", reset);
		};
	}, []);

	return gridRef;
}

export default function HomePage() {
	const whyGrid = useWhyCards();
	return (
		<div className="overflow-x-clip text-white">
			{/* ===================================================
          HERO SECTION — ORIGINAL PRESERVED
      =================================================== */}

			<section className="editorial-grid overflow-hidden border-b border-white/15">
				<div className="mx-auto max-w-[1350px] px-5 sm:px-8 pt-8 pb-6 lg:pt-10 lg:pb-8">
					{/* ORIGINAL AMBIENT BACKGROUND */}

					<div
						aria-hidden="true"
						className="hero-mark pointer-events-none absolute right-[-4%] top-1/2 hidden -translate-y-1/2 lg:block"
					>
						<div className="hero-mark__drift">
							<TrimargaMark size={640} variant="ambient" />
						</div>
					</div>

					<div className="grid gap-12 lg:grid-cols-12 lg:items-end">
						{/* HERO LEFT CONTENT */}

						<div className="md:col-span-8 lg:col-span-[17] pt-28">
							<div className="intro-gate intro-rise mb-5 sm:mb-8 inline-flex items-center gap-3 border border-white/20 bg-[#110F0C]/80 px-4 py-0.5 sm:py-1.5 sbackdrop-blur">
								<span className="relative flex h-2 w-2">
									<span className="absolute inline-flex h-full w-full animate-ping bg-[#FBAF01] opacity-60" />

									<span className="relative inline-flex h-2 w-2 bg-[#FBAF01]" />
								</span>

								<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
									Websites. Marketing. Growth.
								</span>
							</div>

							{/* ORIGINAL HERO HEADING */}

							<SplitHeading
								// text="We help local businesses *get found*, *look trusted*, and get more customers."
								text="We turn your digital presence into *visibility*, *credibility*, & *growth.*"
								variant="blur"
								gate
								start={160}
								step={55}
								className="font-display font-semibold text-white leading-[1.06] text-[clamp(2rem,5vw,3rem)]"
							/>

							{/* ORIGINAL HERO DESCRIPTION */}

							<p
								className="intro-gate intro-rise mt-2.5 sm:mt-5 max-w-2xl  leading-relaxed text-white/80 sm:text-[15px] text-[12px]"
								style={{ "--d": 820 }}
							>
								Trimarga builds your complete online presence - website, Google
								profile, social media and ads - so customers can find you, trust
								you, and reach you in one tap.
							</p>

							{/* ORIGINAL HERO BUTTONS */}

							<div
								className="intro-gate intro-rise mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
								style={{ "--d": 960 }}
							>
								<Link
									to="/contact"
									className="group relative isolate inline-flex items-center justify-center 
    gap-2.5 overflow-hidden border border-[#FBAF01] bg-transparent 
    px-8 py-4 text-xs font-extrabold uppercase tracking-[0.14em] 
    text-white/70 transition-colors duration-200
    hover:text-white focus-visible:text-[#0A0907] rounded-md"
								>
									{/* Background fill animation */}
									<span
										aria-hidden="true"
										className="absolute inset-y-0 left-0 -z-10 w-0 
      rounded-r-full bg-[#FBAF01] 
      transition-[width] duration-[2500ms] ease-in-out
      group-hover:w-[120%] group-focus-visible:w-[120%]
      motion-reduce:transition-none"
									/>

									<span>Visit Our Services</span>

									<ArrowRight
										className="h-4 w-4 transition-transform duration-500 
      group-hover:translate-x-1.5"
									/>
								</Link>

								<Link
									to="/work"
									className="btn-ghost inline-flex items-center justify-center border border-white/30 px-8 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-black/75 backdrop-blur bg-[#FBAF01]  hover:bg-transparent rounded-md hover:-translate-y-[5px]"
								>
									See Our Work
								</Link>
							</div>
						</div>

						{/* ORIGINAL THREE PATHS TO GROWTH */}

						<div
							className="intro-gate intro-slide lg:col-span-[8] md:col-span-4 lg:gap-x-8 px-4 sm:px-0"
							style={{ "--d": 700 }}
						>
							<div
								className="
      hero-floating-card
      relative overflow-hidden
      rounded-md border border-white/15
      bg-[#110F0C]/80 px-2 py-5 
      backdrop-blur-sm w-full
    "
							>
								<div
									aria-hidden="true"
									className="pointer-events-none absolute -bottom-16 -right-14 opacity-[0.11]"
								>
									<ThreePathMark size={210} idle strokeWidth={5} />
								</div>

								<div className="relative space-y-6">
									<div className="flex items-center justify-between border-b border-white/10 pb-4">
										<span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FBAF01]">
											Three Paths to Growth
										</span>

										<span className="font-mono text-[10.8px] text-white/50 w-[30%]">
											USA &amp; INDIA
										</span>
									</div>

									<div className="space-y-4">
										{THREE_PATHS.map((path) => (
											<div
												key={path.num}
												className="group/path flex items-baseline gap-3"
											>
												<span
													className="font-mono text-xs transition-transform duration-500 group-hover/path:translate-x-0.5"
													style={{ color: path.hue }}
												>
													{path.num}
												</span>

												<div>
													<p className="text-sm font-bold text-white">
														{path.title}
													</p>

													<p className="text-xs text-white/65">{path.desc}</p>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* ORIGINAL TRUST LINE */}

					<div
						className="intro-gate intro-rise mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs font-semibold uppercase tracking-[0.12em] text-white/75"
						style={{ "--d": 1080 }}
					>
						<span>100% customised solutions</span>
						<span className="text-[#FBAF01]">|</span>
						<span>Built around your budget</span>
						<span className="text-[#FBAF01]">|</span>
						<span>One team for website, content and ads</span>
						<span className="text-[#FBAF01]">|</span>
						<span>Clear communication at every step</span>
					</div>
				</div>
			</section>

			{/* ===================================================
          HOMEPAGE CONTENT AFTER HERO
      =================================================== */}

			<div className="tm-home mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
				{/* =================================================
            TRACK RECORD
        ================================================= */}

				<section className="tm-home-section">
					<p className="tm-kicker">Backed by Triopath</p>

					<div className="grid grid-cols-2 gap-x-3 gap-y-5 lg:grid-cols-4">
						{TRACK_RECORD.map((stat) => (
							<div
								key={stat.label}
								className="border-l border-white/15 pl-3 sm:pl-5"
							>
								<CountUp
									value={stat.value}
									suffix={stat.suffix}
									className="block text-[28px] font-extrabold leading-none tracking-tight text-white sm:text-4xl lg:text-[44px]"
								/>

								<p className="mt-2 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-white/65 sm:text-xs">
									{stat.label}
								</p>
							</div>
						))}
					</div>

					<p className="mt-4 text-[11px] leading-relaxed text-white/50 sm:text-xs">
						Across India and the USA. The same team discipline runs our business
						services.
					</p>
				</section>

				{/* =================================================
            SERVICES MARQUEE
        ================================================= */}

				{/* <div className="overflow-hidden border-b border-white/10 py-3">
					<Marquee
						items={SERVICES_LIST}
						speed={58}
						renderItem={(service) => (
							<span className="flex shrink-0 items-center gap-4 whitespace-nowrap px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50 sm:text-xs">
								{service.title}

								<span className="h-1 w-1 rotate-45 bg-[#FBAF01]" />
							</span>
						)}
					/>
				</div> */}

				{/* =================================================
    FULL WIDTH SERVICES MARQUEE
================================================= */}
			</div>

			<div className="tm-full-marquee w-full overflow-hidden border-y border-white/15 py-3">
				<Marquee
					items={SERVICES_LIST}
					speed={58}
					renderItem={(service) => (
						<span
							className="
          flex shrink-0 items-center
          gap-4 whitespace-nowrap
          px-4
          text-[10px] sm:text-xs
          font-semibold uppercase
          tracking-[0.12em]
          text-white/60
        "
						>
							{service.title}

							<span className="h-1 w-1 shrink-0 rotate-45 bg-[#FBAF01]" />
						</span>
					)}
				/>
			</div>

			<div className="tm-home !overflow-visible mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
				{/* =================================================
            BUSINESS INTRODUCTION
        ================================================= */}

				<section className="tm-home-section grid items-center gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 ">
					<div className=" p-8">
						<div className="tm-hero-reveal flex items-center gap-3 mb-3">
							<span className="h-px w-8 bg-[#FBAF01]" />

							<span className="text-[#FBAF01] font-semibold">
								Why choose Trimarga
							</span>
						</div>

						<h2 className="tm-home-title">
							Your customers search online first. We make sure they find you.
						</h2>

						<p className="mt-3 max-w-xl text-[13px] leading-6 text-white/70 sm:text-[15px] sm:leading-7">
							Most people today go online before making a decision — to find a
							business, compare options or check whether it is trustworthy. If
							your business is difficult to find or lacks clear information,
							customers may choose a competitor instead.
						</p>

						<Link
							to="/about"
							className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#FBAF01] transition-colors hover:text-white"
						>
							More about Trimarga
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>

					{/* BENEFITS */}

					<div className="grid gap-4 border-l border-white/15 pl-4 sm:pl-6">
						{BENEFITS.map((item) => (
							<div key={item.title} className="flex items-start gap-3">
								<Check
									className="mt-0.5 h-4 w-4 shrink-0 text-[#FBAF01] sm:h-5 sm:w-5"
									strokeWidth={2.5}
								/>

								<div>
									<h3 className="text-sm font-bold text-white sm:text-base">
										{item.title}
									</h3>

									<p className="mt-1 text-xs leading-5 text-white/65 sm:text-sm">
										{item.desc}
									</p>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* =================================================
            OUR SERVICES
        ================================================= */}

				<section className="tm-home-section">
					<div className="mb-5 flex flex-col justify-between gap-3 sm:mb-6 md:flex-row md:items-end">
						<div>
							<p className="tm-kicker">Our Services</p>

							<h2 className="tm-home-title max-w-2xl">
								Everything your business needs online. One team, three paths.
							</h2>
						</div>

						<Link
							to="/services"
							className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-[#FBAF01] transition-colors hover:text-white"
						>
							View all services
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>

					{/* THREE SERVICE CARDS */}
					<div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
						{THREE_PATHS.map((path, index) => {
							const group = SERVICE_GROUPS[index];

							const cardColor = PATH_HUES[index]?.hue || "#FBAF01";

							return (
								<article
									key={path.num}
									className="
        						  tm-liquid-card
       	                       group relative isolate
                            flex min-w-0 flex-col
                          overflow-hidden
                          rounded-xl
                          border border-white/20
                       bg-[#110F0C]
                    p-4 sm:p-5
                                      "
									style={{
										"--wave-color": cardColor,
									}}
								>
									{/* ============================================
              LIQUID WAVE BACKGROUND
              ============================================ */}

									<div aria-hidden="true" className="tm-liquid-background">
										{/* SECONDARY LIGHT WAVE */}

										<svg
											className="tm-liquid-wave tm-liquid-wave-back"
											viewBox="0 0 500 500"
											preserveAspectRatio="none"
											fill="none"
										>
											<path
												d="
                M 0 0
                C 20 65, 5 100, 8 145
                C 12 210, 55 260, 125 275
                C 180 287, 225 265, 280 292
                C 350 325, 420 420, 500 500
                L 500 0
                Z
              "
												fill="currentColor"
											/>
										</svg>

										{/* PRIMARY GOLDEN WAVE */}

										<svg
											className="tm-liquid-wave tm-liquid-wave-front"
											viewBox="0 0 500 500"
											preserveAspectRatio="none"
											fill="none"
										>
											<path
												d="
                M 0 0
                C 25 65, 8 105, 10 155
                C 14 225, 62 264, 130 274
                C 195 284, 228 262, 286 292
                C 355 330, 430 425, 500 500
                L 500 0
                Z
              "
												fill="currentColor"
											/>
										</svg>
									</div>

									{/* ============================================
               SERVICE NUMBER — TOP RIGHT
             ============================================ */}

									<span
										className="
            tm-liquid-number
            absolute right-3 top-3 z-10
            inline-flex h-7 min-w-[42px]
            items-center justify-center
            rounded-full
            border border-black/30
            px-2
            text-xs font-extrabold
            tracking-tight text-[#110F0C]
            sm:right-4 sm:top-4
            sm:h-8 sm:min-w-[46px]
            sm:text-sm
          "
									>
										{path.num}
									</span>

									{/* ============================================
            SERVICE TITLE
        ============================================ */}

									<div className="relative z-10 flex min-h-[40px] items-center pr-[78px]">
										<h3
											className="
              tm-liquid-title
              text-[18px] font-bold
              leading-tight tracking-tight
              text-white sm:text-[21px]
            "
										>
											{path.title}
										</h3>
									</div>

									{/* ============================================
            SERVICE DESCRIPTION
        ============================================ */}

									<p
										className="
            tm-liquid-description
            relative z-10
            mt-3 pr-5
            text-[13px] leading-5
            text-white/70
            sm:text-sm sm:leading-6
          "
									>
										{group.description}
									</p>

									{/* ============================================
            SERVICE LIST
        ============================================ */}

									<div
										className="
            tm-liquid-list
            relative z-10
            mt-4 flex-1
            divide-y divide-white/10
            border-t border-white/15
          "
									>
										{group.services.map((service) => (
											<div
												key={service}
												className="
                tm-liquid-service
                flex min-h-[46px]
                items-center gap-3 py-3
              "
											>
												<ArrowUpRight
													className="
                  tm-liquid-icon
                  h-[17px] w-[17px]
                  shrink-0
                "
												/>

												<span
													className="
                  tm-liquid-text
                  text-[13px] font-medium
                  leading-5 text-white/90
                  sm:text-sm
                "
												>
													{service}
												</span>
											</div>
										))}
									</div>

									{/* ============================================
            SERVICE CTA
        ============================================ */}

									<Link
										to="/services"
										className="
            tm-liquid-cta
            relative z-10
            mt-3 inline-flex
            w-fit items-center gap-2
            text-xs font-bold
          "
									>
										Explore services
										<ArrowRight
											className="
              h-4 w-4
              transition-transform duration-300
              group-hover:translate-x-1
            "
										/>
									</Link>
								</article>
							);
						})}
					</div>

					{/* ORIGINAL DETAILED SERVICES */}

					<details className="mt-5">
						<summary className="cursor-pointer text-xs font-semibold text-white/70 transition-colors hover:text-[#FBAF01] sm:text-sm">
							Explore individual service details
						</summary>

						<div className="mt-5">
							<ServicePathGroups />
						</div>
					</details>
				</section>

				{/* =================================================
            WHY BUSINESSES CHOOSE TRIMARGA
        ================================================= */}

				{/* <section className="tm-home-section">
					<p className="tm-kicker">Why businesses choose Trimarga</p>

					<div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
						{WHY_CHOOSE_ITEMS.map((item) => (
							<article
								key={item.num}
								className="
                  flex items-start gap-3
                  bg-[#0A0907] p-4
                  transition-colors duration-300
                  hover:bg-[#15120D]
                  sm:gap-4 sm:p-5
                "
							>
								<span className="shrink-0 text-lg font-extrabold leading-tight text-[#FBAF01] sm:text-xl">
									{item.num}
								</span>

								<div>
									<h3 className="text-sm font-bold leading-snug text-white sm:text-base">
										{item.title}
									</h3>

									<p className="mt-1.5 text-xs leading-5 text-white/65 sm:text-[13px] sm:leading-6">
										{item.desc}
									</p>
								</div>
							</article>
						))}
					</div>
				</section> */}
				{/* WHY BUSINESSES CHOOSE TRIMARGA */}

				<section className="tm-home-section !overflow-visible bg-[#110F0C] rounded-md">
					<div className="w-full">
						<div className="max-w-2xl" data-reveal>
							<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
								The Trimarga Standard
							</span>

							<h2 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-tight text-white">
								Why businesses choose Trimarga
							</h2>
						</div>

						<div
							ref={whyGrid}
							className="why-choose-grid !overflow-visible mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
						>
							{WHY_CHOOSE_ITEMS.map((item, index) => {
								const hue = PATH_HUES[index % PATH_HUES.length];

								return (
									<div
										key={item.num}
										className="why-choose-card spot card-edge group relative overflow-hidden bg-[#110F0C] p-5 sm:p-6 lg:p-8 rounded-md"
										style={{
											"--card-hue": hue.hue,
											"--card-rgb": hue.rgb,
										}}
									>
										{/* GHOSTED BACKGROUND NUMBER */}

										<span
											aria-hidden="true"
											className="
                pointer-events-none absolute
                -right-2 -top-4 select-none
                font-display text-[6rem] sm:text-[7.5rem]
                font-semibold leading-none
                opacity-[0.07]
                transition-all duration-700
                group-hover:-translate-y-1
                group-hover:opacity-[0.14]
              "
											style={{ color: hue.hue }}
										>
											{item.num}
										</span>

										{/* SMALL NUMBER */}

										<span
											className="relative font-mono text-xs font-bold"
											style={{ color: hue.hue }}
										>
											{item.num}
										</span>

										{/* TITLE */}

										<h3 className="relative mt-4 font-display text-base font-semibold text-white sm:text-lg">
											{item.title}
										</h3>

										{/* DESCRIPTION */}

										<p className="relative mt-3 text-[13px] leading-relaxed text-white/70 sm:text-sm">
											{item.desc}
										</p>
									</div>
								);
							})}
						</div>
					</div>
				</section>
				{/* =================================================
            HOW WE WORK
        ================================================= */}

				{/* <section className="tm-home-section">
					<p className="tm-kicker">Our process</p>

					<h2 className="tm-home-title">How we work</h2>

					<div className="mt-5 grid gap-3 md:grid-cols-3">
						{STEPS.map((step, index) => (
							<article
								key={step.num}
								className="
                  rounded-xl border border-white/10
                  bg-[#110F0C]/60
                  p-4 sm:p-5
                  transition-colors duration-300
                  hover:border-[#FBAF01]/40
                "
							>
								<div className="flex items-center gap-3">
									<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#FBAF01]/30 bg-[#FBAF01]/5 text-xs font-bold text-[#FBAF01]">
										{String(index + 1).padStart(2, "0")}
									</span>

									<h3 className="text-sm font-bold text-white sm:text-base">
										{step.title}
									</h3>
								</div>

								<p className="mt-3 text-xs leading-5 text-white/65 sm:text-sm sm:leading-6">
									{step.desc}
								</p>
							</article>
						))}
					</div>
				</section> */}

				<section className="tm-home-section">
					<p className="tm-kicker">Our process</p>

					<h2 className="tm-home-title">How we work</h2>

					<div className="scroll-card-grid mt-5 grid gap-3 md:grid-cols-3">
						{STEPS.map((step, index) => (
							<ScrollCard
								key={step.num}
								direction={["left", "bottom", "right"][index % 3]}
								duration={1000}
								delay={0}
								className="
          rounded-xl border border-white/10
          bg-[#110F0C]/60
          p-4 sm:p-5
          transition-colors duration-300
          hover:border-[#FBAF01]/40
        "
							>
								<div className="flex items-center gap-3">
									<span
										className="
              grid h-8 w-8 shrink-0 place-items-center
              rounded-full border border-[#FBAF01]/30
              bg-[#FBAF01]/5 text-xs font-bold
              text-[#FBAF01]
            "
									>
										{String(index + 1).padStart(2, "0")}
									</span>

									<h3 className="text-sm font-bold text-white sm:text-base">
										{step.title}
									</h3>
								</div>

								<p className="mt-3 text-xs leading-5 text-white/65 sm:text-sm sm:leading-6">
									{step.desc}
								</p>
							</ScrollCard>
						))}
					</div>
				</section>

				{/* =================================================
    LIVE DEMOS / CIRCULAR GALLERY
================================================= */}

				<section className="tm-home-section">
					<div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
						<div>
							<p className="tm-kicker">Our Work</p>

							<h2 className="tm-home-title">
								See what your website could look like
							</h2>

							<p className="mt-2 max-w-2xl text-[13px] leading-6 text-white/70 sm:text-sm">
								Explore live website demos designed for different businesses.
								Your website will be customised with your brand, photos,
								services and contact details.
							</p>
						</div>

						<Link
							to="/work"
							className="
        inline-flex w-fit shrink-0
        items-center justify-center gap-2
        rounded-md bg-[#FBAF01]
        px-5 py-3
        text-xs font-bold text-[#0A0907]
        transition-colors duration-300
        hover:bg-white
      "
						>
							See our work
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>

					{/* CIRCULAR GALLERY */}

					<CircularGallery bend={12} scrollEase={0.1} gap={0.22}>
						{SITE_CONFIG.demos.map((demo) => (
							<DemoCard key={demo.index} demo={demo} />
						))}
					</CircularGallery>
				</section>

				{/* =================================================
            FREQUENTLY ASKED QUESTIONS
        ================================================= */}
				<div className="flex gap-4 items-center flex-col lg:flex-row  lg:gap-12">
					{/* =================================================
            FINAL CALL TO ACTION
        ================================================= */}

					<section className="tm-home-section mt-6">
						<div className="flex flex-col items-start justify-between gap-5 md:col-span-4">
							<div>
								<h2 className="tm-home-title">
									Ready to grow your{" "}
									<span className="text-[#FBAF01]">business?</span>
								</h2>

								<p className="mt-2 max-w-xl text-[13px] leading-6 text-white/70 sm:text-sm">
									Let’s build a stronger, more visible and more trusted online
									presence for your business.
								</p>
							</div>

							<button
								type="button"
								aria-haspopup="dialog"
								onClick={() => {
									window.dispatchEvent(new Event("openContactForm"));
								}}
								className="
    inline-flex w-full shrink-0
    items-center justify-center gap-2
    rounded-md bg-[#FBAF01]
    px-6 py-3.5
    text-sm font-bold text-[#0A0907]
    transition-colors duration-300
    hover:bg-white sm:w-auto
  "
							>
								Get a free consultation
								<ArrowRight className="h-4 w-4" />
							</button>
						</div>
					</section>

					<section className="tm-home-section col-span-8" id="faq">
						<p className="tm-kicker">Questions & Answers</p>

						<h2 className="tm-home-title">Frequently asked questions</h2>

						<div
							className="
      mt-5
      [&_button]:text-[12px]
      sm:[&_button]:text-[13px]
      lg:[&_button]:text-[15px]

      [&_.faq-panel_p]:text-[11.5px]
      sm:[&_.faq-panel_p]:text-[12.5px]
      lg:[&_.faq-panel_p]:text-[14.5px]
    "
						>
							<FaqAccordion items={HOME_FAQS} />
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}
