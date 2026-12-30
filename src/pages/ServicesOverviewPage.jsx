import React from "react";
import { Link } from "react-router-dom";

import { ArrowRight, ArrowUpRight, Check, UserCog } from "lucide-react";

import { SERVICES_LIST, PACKAGES, GENERAL_FAQS } from "../data/servicesData";

import FaqAccordion from "../components/FaqAccordion";
import ServicePathGroups from "../components/ServicePathGroups";

import hero from "../images/trimarga-services-hero.png";

const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8";

const label = "text-xs font-bold uppercase tracking-[0.18em]";

const title =
	"font-display text-4xl font-bold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-6xl";

/* =========================================
   STAIRCASE ILLUSTRATION
========================================= */

function Staircase({ count }) {
	const steps = Math.min(count, 3);

	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 160 100"
			className="w-24 shrink-0 drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-2 sm:w-36"
		>
			<defs>
				{[
					["top", "#ffe19b", "#df9226"],
					["front", "#b46810", "#ffbf46"],
					["side", "#945007", "#492404"],
				].map(([face, start, end]) => (
					<linearGradient
						key={face}
						id={`tm-${count}-${face}`}
						x2="100%"
						y2="40%"
					>
						<stop stopColor={start} />

						<stop offset="1" stopColor={end} />
					</linearGradient>
				))}
			</defs>

			{Array.from({ length: steps }, (_, i) => {
				const h = 20 * (i + 1);

				return (
					<g
						key={i}
						transform={`translate(${
							12 + (3 - steps) * 16 + 32 * i
						} ${80 + 6 * i})`}
					>
						<path
							fill={`url(#tm-${count}-front)`}
							d={`M0 0l32 6v-${h}l-32 -6Z`}
						/>

						<path
							fill={`url(#tm-${count}-side)`}
							d={`M32 6l34 -14v-${h}l-34 14Z`}
						/>

						<path
							fill={`url(#tm-${count}-top)`}
							d={`M0 -${h}l32 6 34 -14 -32 -6Z`}
						/>
					</g>
				);
			})}
		</svg>
	);
}

/* =========================================
   HERO SMOKE EFFECT
========================================= */

function HeroSmoke() {
	return (
		<div
			aria-hidden="true"
			className="
				pointer-events-none
				absolute inset-x-0 -bottom-px
				z-[3]
				h-[160px]
				overflow-hidden
				md:h-[220px]
				lg:h-[280px]
			"
		>
			{/* Textured smoke */}

			<svg
				className="tm-smoke-texture absolute inset-0 h-full w-full"
				viewBox="0 0 1200 280"
				preserveAspectRatio="none"
			>
				<defs>
					<filter
						id="tm-smoke-filter"
						x="-20%"
						y="-40%"
						width="140%"
						height="180%"
						colorInterpolationFilters="sRGB"
					>
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.008 0.024"
							numOctaves="3"
							seed="12"
							result="noise"
						/>

						<feDisplacementMap
							in="SourceGraphic"
							in2="noise"
							scale="95"
							xChannelSelector="R"
							yChannelSelector="G"
						/>

						<feGaussianBlur stdDeviation="10" />
					</filter>

					<linearGradient
						id="tm-smoke-gradient"
						x1="0%"
						y1="0%"
						x2="0%"
						y2="100%"
					>
						<stop offset="0%" stopColor="#0A0907" stopOpacity="0" />

						<stop offset="40%" stopColor="#0A0907" stopOpacity="0.55" />

						<stop offset="100%" stopColor="#0A0907" stopOpacity="1" />
					</linearGradient>
				</defs>

				<path
					d="
						M -200 130
						Q 40 10 240 100
						T 610 85
						T 940 110
						T 1400 65
						L 1400 400
						L -200 400
						Z
					"
					fill="url(#tm-smoke-gradient)"
					filter="url(#tm-smoke-filter)"
				/>
			</svg>

			{/* Left dark mist */}

			<div
				className="
					tm-mist-left
					absolute
					-bottom-20
					-left-[15%]
					h-[85%]
					w-[80%]
					rounded-full
					bg-[#0A0907]
					blur-[60px]
				"
			/>

			{/* Right dark mist */}

			<div
				className="
					tm-mist-right
					absolute
					-bottom-16
					-right-[15%]
					h-[75%]
					w-[75%]
					rounded-full
					bg-[#0A0907]
					blur-[55px]
				"
			/>

			{/* Seamless background transition */}

			<div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0907]/40 to-[#0A0907]" />

			<div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#0A0907]" />
		</div>
	);
}

/* =========================================
   HERO RIGHT SIDE — SERVICES GLASS CARD
========================================= */

function HeroServicesCard() {
	return (
		<nav
			aria-label="Service directory"
			className="
				tm-hero-reveal
				tm-delay-3

				relative
				w-full
				min-w-0
				overflow-hidden

				rounded-md
				border border-white/20

				bg-black/45
				backdrop-blur-md

				p-5
				sm:p-6
				lg:p-5
				xl:p-7

				shadow-[0_20px_60px_rgba(0,0,0,0.25)]
			"
		>
			<span className="flex gap-2 items-center border-b broder-gray-300 rounded-md">
				{/* <img
					src="data:image/png;base64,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"
					className="w-8 h-8"
				/> */}
				<UserCog className="pl-2 w-8 h-8" />
				<h1 className="font-semibold text-xl ">Our Services</h1>
			</span>
			{/* Service links — no internal borders */}

			<div
				className="
					grid
					grid-cols-1
					items-center
					gap-x-6
					

					sm:grid-flow-col
					sm:grid-cols-2
					sm:grid-rows-6

					lg:gap-x-5
					xl:gap-x-8
				"
			>
				{SERVICES_LIST.map((service) => (
					<Link
						key={service.id}
						to={`/services/${service.slug}`}
						className="
							group
							relative
							flex
							min-h-11
							min-w-0
							items-center
							

							text-[14px]
							font-semibold
							leading-[1.5]
							text-white/90

							transition-colors
							duration-300

							hover:text-[#FBAF01]

							focus-visible:outline
							focus-visible:outline-2
							focus-visible:outline-offset-4
							focus-visible:outline-[#FBAF01]

							lg:text-[13px]
							xl:text-[14px]
						"
					>
						<span
							className="
								inline-block
								transition-transform
								duration-300
								ease-out
								group-hover:translate-x-1
								motion-reduce:transform-none
							"
						>
							{service.title}
						</span>
					</Link>
				))}

				{/* View Services & Packages */}

				<a
					href="#services"
					className="
						group
						flex
						min-h-11
						items-center
						justify-between
						gap-2
						py-2

						text-[14px]
						font-bold
						leading-relaxed
						text-[#FBAF01]

						transition-colors
						duration-300

						hover:text-white

						lg:text-[13px]
						xl:text-[14px]
					"
				>
					<span>View services &amp; packages</span>

					<ArrowUpRight
						size={18}
						aria-hidden="true"
						className="
							shrink-0
							transition-transform
							duration-300
							group-hover:translate-x-1
							group-hover:-translate-y-1
							motion-reduce:transform-none
						"
					/>
				</a>
			</div>
		</nav>
	);
}

/* =========================================
   SERVICES OVERVIEW PAGE
========================================= */

export default function ServicesOverviewPage() {
	return (
		<div className="overflow-x-clip bg-[#0A0907] text-white">
			{/* =========================================
			    HERO SECTION
			========================================= */}

			<section className="relative isolate overflow-hidden border-none bg-[#0A0907]">
				{/* Background image */}

				<div className="absolute inset-x-0 bottom-0 z-0 h-[65%] overflow-hidden md:h-full">
					<img
						src={hero}
						alt=""
						fetchPriority="high"
						className="tm-hero-image h-full w-full object-cover object-right"
					/>
				</div>

				{/* Navbar dark overlay */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-x-0 top-0
						z-[1]
						h-[180px]
						bg-gradient-to-b
						from-[#0A0907]
						via-[#0A0907]/70
						to-transparent
					"
				/>

				{/* Desktop background overlay */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-0
						z-[1]
						hidden
						bg-gradient-to-r
						from-[#0A0907]
						via-[#0A0907]/40
						to-transparent
						md:block
					"
				/>

				{/* Mobile background overlay */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-0
						z-[1]
						bg-gradient-to-b
						from-[#0A0907]
						via-[#0A0907]/60
						to-transparent
						md:hidden
					"
				/>

				{/* Golden ambient lighting */}

				<div
					aria-hidden="true"
					className="
						tm-hero-glow
						pointer-events-none
						absolute
						right-[10%]
						top-[30%]
						z-[2]
						h-[250px]
						w-[350px]
						rounded-full
						bg-[#FBAF01]/5
						blur-[100px]
						md:h-[400px]
						md:w-[550px]
					"
				/>

				{/* Animated bottom smoke */}

				<HeroSmoke />

				{/* =========================================
				    HERO CONTENT GRID
				========================================= */}

				<div
					className={`
						${wrap}
						relative z-10
						grid
						items-center
						gap-10

						pt-[145px]
						pb-24

						md:pt-[160px]
						md:pb-[120px]

						lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]
						lg:gap-8
						lg:pt-[180px]
						lg:pb-[140px]

						xl:gap-10
						xl:pt-[190px]
						xl:pb-[150px]
					`}
				>
					{/* =========================================
					    LEFT SIDE — HEADING AND DESCRIPTION
					========================================= */}

					<div className="min-w-0">
						{/* Eyebrow */}

						<div className="tm-hero-reveal flex items-center gap-3">
							<span className="h-px w-8 bg-[#FBAF01]" />

							<span className={`${label} text-[#FBAF01]`}>Services</span>
						</div>

						{/* Main heading */}

						<h1
							className="
								tm-hero-reveal
								tm-delay-1
								mt-5
								font-display
								text-[clamp(2.4rem,10vw,4rem)]
								font-bold
								leading-[1.04]
								tracking-[-0.055em]

								md:text-6xl
								lg:text-[clamp(2.6rem,4.1vw,3.45rem)]
							"
						>
							Get found.
							<br />
							Build trust.
							<br />
							<span className="text-[#FBAF01]">Win customers.</span>
						</h1>

						{/* Description */}

						<p
							className="tm-hero-reveal
								tm-delay-2
								mt-6
								max-w-[580px]
								text-xs
								leading-relaxed
								text-white/75
								md:max-w-xl
								lg:text-sm
							"
						>
							Help customers find you on Google, see what you offer on your
							website and get in touch. Choose one service or combine several in
							a monthly plan.
						</p>

						{/* Explore services button */}

						<div className="tm-hero-reveal tm-delay-3 mt-8">
							<a
								href="#services"
								className="
									group
									inline-flex
									items-center
									gap-5
									rounded-md
									bg-[#FBAF01]
									px-7 py-4

									text-xs
									font-extrabold
									uppercase
									tracking-widest
									text-black

									transition-all
									duration-300

									hover:-translate-y-1
									hover:bg-white
									hover:shadow-[0_8px_35px_rgba(251,175,1,0.2)]
								"
							>
								Explore services
								<ArrowRight
									size={17}
									aria-hidden="true"
									className="
										transition-transform
										duration-300
										group-hover:translate-x-1
									"
								/>
							</a>
						</div>
					</div>

					{/* =========================================
					    RIGHT SIDE — GLASS SERVICES CARD
					========================================= */}


<div className="tm-services-float min-w-0 w-full">
	<HeroServicesCard />
</div>
				</div>
			</section>

			{/* =========================================
			    SERVICES SECTION
			    ORIGINAL 01, 02, 03 CARDS UNCHANGED
			========================================= */}

			<section
				id="services"
				aria-label="All services"
				className="relative isolate scroll-mt-28 border-none bg-[#0A0907]"
			>
				{/* Subtle ambient background */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute
						right-0
						top-[15%]
						-z-10
						h-[450px]
						w-[450px]
						rounded-full
						bg-[#FBAF01]/[0.025]
						blur-[130px]
					"
				/>

				<div className={`${wrap} pb-16 pt-4 md:pt-6 lg:pb-20 lg:pt-8`}>
					<ServicePathGroups
						headingLevel="h2"
						cardHeadingLevel="h3"
						ctaLabel="View service page"
						showConsultation={false}
					/>
				</div>
			</section>

			{/* =========================================
			    GROWTH PACKAGES
			========================================= */}

			<section className="relative isolate overflow-hidden bg-[#FFF3DF] text-[#15100A]">
				{/* Top transition */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-x-0 -top-px
						z-0
						h-16
						bg-gradient-to-b
						from-[#0A0907]
						via-[#0A0907]/25
						to-transparent
						md:h-20
					"
				/>

				{/* Decorative warm glow */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute
						-left-32
						top-1/2
						h-[400px]
						w-[400px]
						-translate-y-1/2
						rounded-full
						bg-[#FBAF01]/10
						blur-[120px]
					"
				/>

				{/* Package content */}

				<div className={`${wrap} relative z-10 pt-24 pb-10 md:pt-28 lg:pt-32`}>
					{/* Heading */}

					<div className="max-w-2xl">
						<div className="flex items-center gap-3">
							<span className="h-px w-8 bg-[#80500B]" />

							<span className={`${label} text-[#80500B]`}>Bundled options</span>
						</div>

						<h2 className={`${title} mt-4`}>Growth packages</h2>

						<p className="mt-4 max-w-xl text-base leading-relaxed text-black/70">
							Choose the stage that fits your business. We’ll tailor the quote
							to the services you need.
						</p>
					</div>

					{/* Package rows */}

					<div className="mt-4 divide-y divide-black/15 border-y border-black/15">
						{PACKAGES.map((pkg, i) => (
							<article
								key={pkg.name}
								className="
									group
									grid
									items-center
									gap-4
									py-4
									transition-colors
									duration-300
									lg:grid-cols-[1.4fr_1fr_auto]
									lg:gap-6
									lg:py-6
								"
							>
								{/* Illustration and package name */}

								<div className="flex items-center gap-4 sm:gap-7">
									<Staircase count={i + 1} />

									<div className="sm:border-l sm:border-black/20 sm:pl-7">
										<div className="flex flex-wrap items-center gap-3">
											<h3 className="font-display text-3xl font-bold tracking-tight">
												{pkg.name}
											</h3>

											{pkg.featured && (
												<span className="rounded-full bg-[#FBAF01] px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
													Most selected
												</span>
											)}
										</div>

										<p className="mt-2 max-w-xs text-sm leading-relaxed text-black/75">
											Best for {pkg.bestFor}
										</p>
									</div>
								</div>

								{/* Includes */}

								<div>
									<p className={label}>Includes</p>

									<ul className="mt-3 space-y-2.5 text-sm">
										{pkg.includes.map((item) => (
											<li key={item} className="flex items-start gap-2">
												<Check
													size={17}
													strokeWidth={3}
													className="mt-0.5 shrink-0 text-[#996000]"
													aria-hidden="true"
												/>

												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>

								{/* Request quote */}

								<Link
									to="/contact"
									aria-label={`Request a quote for ${pkg.name}`}
									className="
										inline-flex
										min-h-12
										items-center
										justify-center
										gap-3
										rounded-full
										border border-black/40
										px-6
										text-sm
										font-bold
										transition-all
										duration-300
										hover:border-black
										hover:bg-black
										hover:text-white
									"
								>
									Request quote
									<ArrowUpRight size={18} aria-hidden="true" />
								</Link>
							</article>
						))}
					</div>
				</div>

				{/* Bottom transition */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-x-0 -bottom-px
						z-0
						h-16
						bg-gradient-to-t
						from-[#0A0907]
						via-[#0A0907]/25
						to-transparent
						md:h-20
					"
				/>
			</section>

			{/* =========================================
			    FAQ SECTION
			========================================= */}

			<section
				className={`${wrap} grid items-start gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:py-24`}
			>
				<div className="lg:sticky lg:top-28">
					<span className={`${label} text-[#FBAF01]`}>FAQ</span>

					<h2 className={`${title} mt-4`}>
						Still have
						<br />
						questions?
					</h2>

					<p className="mt-5 max-w-xs leading-relaxed text-white/75">
						Find out how to get started, what you’ll own and how we work
						together.
					</p>
				</div>

				<div className="min-w-0 lg:border-l lg:border-white/20 lg:pl-12">
					<FaqAccordion items={GENERAL_FAQS} />
				</div>
			</section>

			{/* =========================================
			    FINAL CTA
			========================================= */}

			<section className="relative isolate overflow-hidden bg-[#FBAF01] text-[#0A0907]">
				<svg
					aria-hidden="true"
					viewBox="0 0 360 300"
					preserveAspectRatio="none"
					className="absolute inset-y-0 right-0 -z-10 hidden h-full w-1/4 lg:block"
				>
					{[0, 92, 184].map((x) => (
						<path
							key={x}
							transform={`translate(${x} 0)`}
							d="M0 340 L115 112 Q158 26 285 -26"
							stroke="currentColor"
							fill="none"
							strokeWidth="52"
						/>
					))}
				</svg>

				<div
					className={`${wrap} grid items-center gap-8 py-14 md:grid-cols-2 lg:grid-cols-[40%_35%] lg:py-16`}
				>
					<h2 className={title}>Let’s talk about your business.</h2>

					<div className="md:border-l md:border-black/40 md:pl-8">
						<p className="max-w-xs font-medium">
							Tell us your goals and budget. We’ll recommend where to start.
						</p>

						<Link
							to="/contact"
							className="
								mt-5
								inline-flex
								items-center
								gap-3
								rounded-full
								bg-black
								px-5 py-4
								text-xs
								font-bold
								uppercase
								tracking-wide
								text-white
								transition-colors
								hover:bg-white
								hover:text-black
							"
						>
							Get a free consultation
							<ArrowRight size={17} aria-hidden="true" />
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}
