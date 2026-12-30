import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../data/siteConfig";
import staircase from "../images/trimarga-staircase.png";

import {
	ArrowUpRight,
	MonitorSmartphone,
	ChartNoAxesCombined,
	PenTool,
} from "lucide-react";

/* =========================================
   COMMON STYLES
========================================= */

const wrap = "mx-auto w-full max-w-[1440px] px-[6.5%]";

const label = "text-xs font-bold uppercase tracking-[0.24em] text-[#ffbf28]";

const serif = {
	fontFamily: 'Georgia, "Times New Roman", serif',
};

const heading =
	"text-[clamp(2.5rem,5vw,4.75rem)] font-normal leading-[1.03] tracking-[-0.045em]";

const copy = "text-base leading-[1.55] text-white/85 lg:text-lg";

const split = "grid gap-7 md:grid-cols-2 md:gap-0";

const right =
	"border-t border-white/25 pt-7 md:border-l md:border-t-0 md:pl-[10%] md:pt-0";

/* =========================================
   SOCIAL LINKS
========================================= */

function SocialLink({ href, children }) {
	return href ? (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			style={serif}
			className="
				mt-4 inline-flex items-center gap-1
				text-lg italic text-[#ffbf28]
				underline-offset-4 
				focus-visible:outline-offset-4
				transition duration-300 hover:translate-y-[-3px]
			"
		>
			{children}

			<ArrowUpRight size={16} aria-hidden="true" />
		</a>
	) : null;
}

/* =========================================
   THREE CORE PILLARS
========================================= */

const TRIMARGA_PILLARS = [
	{
		num: "01",
		title: "Technology",
		subtitle: "Websites & Digital Solutions",
		description:
			"We build fast, intuitive digital experiences that make it easier for customers to discover, trust and connect with your business.",
		icon: MonitorSmartphone,
		color: "#F47721",
	},
	{
		num: "02",
		title: "Marketing",
		subtitle: "Digital Growth & Lead Generation",
		description:
			"We improve your local visibility, reach potential customers and create campaigns designed to generate qualified enquiries.",
		icon: ChartNoAxesCombined,
		color: "#FBAF01",
	},
	{
		num: "03",
		title: "Creativity",
		subtitle: "Branding & Content Creation",
		description:
			"We shape a distinctive brand identity through thoughtful design, compelling content and consistent storytelling.",
		icon: PenTool,
		color: "#FFD477",
	},
];

/* =========================================
   PINNED STORY — SCROLL ANIMATION
========================================= */

function PinnedStory({ children }) {
	const track = useRef(null);

	useLayoutEffect(() => {
		const root = track.current;

		if (!root) return;

		const stage = root.firstElementChild;

		const deck = stage.querySelector(".tm-pillar-deck");

		if (!deck) return;

		const cards = Array.from(deck.children);

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

		let frame = 0;
		let start = 0;
		let step = 0;
		let current = 0;
		let lastTime = 0;
		let measuringFrame = 0;

		const limit = cards.length - 1;

		const clamp = (x) => Math.min(1, Math.max(0, x));

		const viewport = document.createElement("div");

		viewport.style.cssText =
			"position:absolute;top:0;visibility:hidden;pointer-events:none;height:100svh;width:0";

		root.appendChild(viewport);

		function target() {
			if (!step || !limit) return 0;

			return (
				limit *
				clamp((start - root.getBoundingClientRect().top) / (step * limit))
			);
		}

		function draw() {
			for (let i = 1; i < cards.length; i++) {
				const t = clamp((current - i + 1 - 0.06) / 0.88);

				const eased = t * t * (3 - 2 * t);

				cards[i].style.transform = `translate3d(0, ${101 * (1 - eased)}%, 0)`;
			}
		}

		function tick(time) {
			frame = 0;

			const goal = target();

			const dt = lastTime ? Math.min(50, time - lastTime) : 16;

			lastTime = time;

			current += (goal - current) * (1 - Math.exp(-dt / 88));

			if (Math.abs(goal - current) < 0.0005) {
				current = goal;
				lastTime = 0;
			} else {
				frame = requestAnimationFrame(tick);
			}

			draw();
		}

		function schedule() {
			if (step && !frame) {
				frame = requestAnimationFrame(tick);
			}
		}

		function measure() {
			measuringFrame = 0;

			const height = viewport.offsetHeight || window.innerHeight;

			if (!reduced.matches && limit > 0) {
				deck.dataset.stack = "true";
			}

			const box = deck.getBoundingClientRect();

			if (reduced.matches || !limit || box.height + 116 > height) {
				cancelAnimationFrame(frame);

				frame = 0;
				lastTime = 0;
				step = 0;

				delete deck.dataset.stack;

				root.style.removeProperty("--travel");

				stage.style.position = "";
				stage.style.top = "";

				for (const card of cards) {
					card.style.transform = "";
				}

				return;
			}

			const offset = box.bottom - stage.getBoundingClientRect().top;

			const nextStart = height - 20 - offset;

			const nextStep = Math.max(260, Math.round(box.height * 1.15));

			if (step === nextStep && Math.abs(start - nextStart) < 0.5) {
				return;
			}

			const initial = !step;

			start = nextStart;
			step = nextStep;

			root.style.setProperty("--travel", `${step * limit}px`);

			stage.style.position = "sticky";
			stage.style.top = `${start}px`;

			if (initial) {
				current = target();
				draw();
			} else {
				schedule();
			}
		}

		function scheduleMeasure() {
			if (!measuringFrame) {
				measuringFrame = requestAnimationFrame(measure);
			}
		}

		measure();

		const observer = new ResizeObserver(scheduleMeasure);

		[stage, deck, viewport].forEach((node) => {
			observer.observe(node);
		});

		window.addEventListener("scroll", schedule, {
			passive: true,
		});

		window.addEventListener("resize", scheduleMeasure);

		reduced.addEventListener("change", scheduleMeasure);

		return () => {
			cancelAnimationFrame(frame);
			cancelAnimationFrame(measuringFrame);

			observer.disconnect();

			viewport.remove();

			window.removeEventListener("scroll", schedule);

			window.removeEventListener("resize", scheduleMeasure);

			reduced.removeEventListener("change", scheduleMeasure);
		};
	}, []);

	return (
		<div ref={track} className="tm-story-track">
			<div>{children}</div>
		</div>
	);
}

/* =========================================
   THREE DISCIPLINES SECTION
========================================= */

function Pillars() {
	return (
		<div className="tm-pillars flex min-w-0 flex-col gap-5">
			<style>{`
				.tm-story-track {
					position: relative;
					display: flow-root;
				}

				.tm-story-track::after {
					content: "";
					display: block;
					height: var(--travel, 0px);
				}

				main .tm-story-track
				section[aria-labelledby="why-trimarga-heading"] {
					padding-block: 1.25rem !important;
				}

				.tm-pillar-deck {
					display: grid;
					grid-template-columns: minmax(0, 1fr);
					gap: 1.25rem;
					isolation: isolate;
				}

				.tm-pillar-deck[data-stack] {
					overflow: hidden;
					border-radius: 14px;
					gap: 0;
				}

				.tm-pillar-deck[data-stack] > article {
					grid-area: 1 / 1;
					will-change: transform;
					transition: none;
					backface-visibility: hidden;
				}

				.tm-pillar-deck > article {
					position: relative;
					min-width: 0;
					overflow: hidden;

					border-radius: 14px;
					border: 1px solid #ffffff24;

					padding: 1.25rem clamp(1.25rem, 3vw, 2.5rem);

					background:
						radial-gradient(
							ellipse at 95% 0%,
							var(--light),
							transparent 68%
						),
						#12100e;

					box-shadow:
						0 -10px 28px -14px #0009;
				}

				/* Move only the reflection so the scroll transform stays independent. */
				@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
					.tm-pillar-deck > .tm-about-panel::before {
						content: "";
						position: absolute;
						inset: 0;
						z-index: -1;
						pointer-events: none;
						background: linear-gradient(
							105deg,
							transparent 36%,
							rgba(255, 228, 178, 0.035) 44%,
							rgba(255, 244, 222, 0.12) 50%,
							rgba(255, 228, 178, 0.035) 56%,
							transparent 64%
						);
						transform: translate3d(-100%, 0, 0);
						transition: transform 650ms cubic-bezier(0.33, 0, 0.2, 1);
					}

					.tm-pillar-deck > .tm-about-panel:hover::before {
						transform: translate3d(20%, 0, 0);
					}
				}

				@media print {
					.tm-story-track::after {
						display: none;
					}

					.tm-story-track > div {
						position: static !important;
					}

					.tm-story-track > div,
					.tm-pillar-deck > article {
						transform: none !important;
					}

					.tm-pillar-deck[data-stack] > article {
						grid-area: auto;
					}
				}
			`}</style>

			{/* Heading and Description */}

			<div className="mt-5 flex flex-col gap-3">
				<h2
					id="why-trimarga-heading"
					style={serif}
					className="
						text-[clamp(2rem,5vw,4.5rem)]
						font-normal
						leading-[1.06]
						tracking-[-0.045em]
					"
				>
					Three disciplines.
					<em className="block text-[#ffbf28]">One shared vision.</em>
				</h2>

				<p className="max-w-[78ch] text-base leading-relaxed text-white/75 lg:text-lg">
					At Trimarga, we bring{" "}
					<strong className="font-semibold text-white">
						technology, marketing and creativity
					</strong>{" "}
					together to help businesses build a stronger brand, reach the right
					audience and turn online attention into meaningful customer
					relationships.
				</p>
			</div>

			{/* Scroll Stacking Cards */}

			<div className="tm-pillar-deck">
				{TRIMARGA_PILLARS.map(
					({ num, title, subtitle, description, icon: Icon, color }, i) => (
						<article
							key={num}
							className="tm-about-panel"
							style={{
								"--light": `${color}19`,
								zIndex: i + 1,
							}}
						>
							{/* Background Number */}

							<span
								aria-hidden="true"
								style={{
									...serif,
									color,
								}}
								className="
									pointer-events-none
									absolute -right-2 -top-3
									select-none
									text-[clamp(6rem,10vw,9rem)]
									leading-none
									tracking-[-0.08em]
									opacity-[0.08]
								"
							>
								{num}
							</span>

							{/* Icon and Pillar Number */}

							<div
								className="relative flex items-center gap-3"
								style={{ color }}
							>
								<span
									className="
										grid h-11 w-11
										place-items-center
										rounded-full
										border border-white/15
										bg-white/[0.03]
									"
								>
									<Icon size={22} strokeWidth={1.6} aria-hidden="true" />
								</span>

								<span className="h-px w-6 bg-current" aria-hidden="true" />

								<span className="font-mono text-xs font-bold uppercase tracking-[0.16em]">
									Pillar {num}
								</span>
							</div>

							{/* Title */}

							<h3
								style={serif}
								className="
									relative mt-4
									text-[clamp(2rem,3.5vw,3rem)]
									leading-[1.08]
									tracking-[-0.04em]
								"
							>
								{title}
							</h3>

							{/* Subtitle */}

							<p
								style={{ color }}
								className="mt-2 text-base font-semibold sm:text-lg"
							>
								{subtitle}
							</p>

							{/* Description */}

							<p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/75 sm:text-base">
								{description}
							</p>
						</article>
					),
				)}
			</div>
		</div>
	);
}

/* =========================================
   MISSION AND VISION
   SCREEN-EDGE ENTRANCE ANIMATION
========================================= */

function MissionVision() {
	const sectionRef = useRef(null);

	useLayoutEffect(() => {
		const section = sectionRef.current;

		if (!section) return;

		const cards = Array.from(section.querySelectorAll("[data-mission-card]"));

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		if (reducedMotion.matches || !("IntersectionObserver" in window)) {
			return;
		}

		const animations = new Map();

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;

					const wrapper = entry.target;

					const card = wrapper.firstElementChild;

					const direction = wrapper.dataset.missionCard;

					const rect = wrapper.getBoundingClientRect();

					// Calculate the actual distance from the screen edge.

					const distance =
						direction === "left"
							? -(rect.right + 24)
							: window.innerWidth - rect.left + 24;

					const isMobile = window.innerWidth < 768;

					const animation = card.animate(
						[
							{
								transform: `translate3d(${distance}px, 0, 0)`,
								opacity: 0,
							},
							{
								opacity: 1,
								offset: 0.35,
							},
							{
								transform: "translate3d(0, 0, 0)",
								opacity: 1,
							},
						],
						{
							duration: isMobile ? 1050 : 1250,

							delay: !isMobile && direction === "right" ? 100 : 0,

							easing: "cubic-bezier(0.16, 1, 0.3, 1)",

							fill: "both",
						},
					);

					animations.set(card, animation);

					animation.onfinish = () => {
						card.style.opacity = "1";
						card.style.transform = "none";

						animation.cancel();

						animations.delete(card);
					};

					observer.unobserve(wrapper);
				});
			},
			{
				threshold: 0.12,
				rootMargin: "0px 0px -5% 0px",
			},
		);

		cards.forEach((wrapper) => {
			const card = wrapper.firstElementChild;

			card.style.opacity = "0";

			observer.observe(wrapper);
		});

		function handleMotionPreference() {
			if (!reducedMotion.matches) return;

			observer.disconnect();

			animations.forEach((animation) => {
				animation.cancel();
			});

			animations.clear();

			cards.forEach((wrapper) => {
				const card = wrapper.firstElementChild;

				card.style.opacity = "1";
				card.style.transform = "none";
			});
		}

		reducedMotion.addEventListener("change", handleMotionPreference);

		return () => {
			observer.disconnect();

			animations.forEach((animation) => {
				animation.cancel();
			});

			reducedMotion.removeEventListener("change", handleMotionPreference);

			cards.forEach((wrapper) => {
				const card = wrapper.firstElementChild;

				card.style.opacity = "";
				card.style.transform = "";
			});
		};
	}, []);

	return (
		<section
			ref={sectionRef}
			aria-label="Our mission and vision"
			className="relative w-full overflow-x-clip"
		>
			<div className={wrap}>
				<div className={split + " border-b border-white/30 py-14 lg:py-20"}>
					{/* =========================================
					    LEFT — OUR MISSION
					========================================= */}

					<div data-mission-card="left" className="min-w-0">
						<div className="h-full md:pr-[10%]">
							<h2 style={serif} className={heading}>
								Our mission
								<span className="text-[#ffbf28]">.</span>
							</h2>

							<p className={copy + " mt-5"}>
								To help businesses grow with clarity, confidence and purpose.
								Every website, profile and campaign we build should move the
								business forward.
							</p>
						</div>
					</div>

					{/* =========================================
					    RIGHT — OUR VISION
					========================================= */}

					<div data-mission-card="right" className="min-w-0">
						<div className={right + " h-full"}>
							<h2 style={serif} className={heading}>
								Our vision
								<span className="text-[#ffbf28]">.</span>
							</h2>

							<p className={copy + " mt-5"}>
								To be the first call business owners make when they need a
								partner to turn an idea into a working system that brings
								customers.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* =========================================
   ABOUT PAGE
========================================= */

export default function AboutPage() {
	const { founderInstagramUrl, triopathLinkedInUrl } = SITE_CONFIG.socials;

	return (
		<div className="bg-[#080808] text-[#fbf8f1]">
			{/* =========================================
			    HERO SECTION
			    FULL BACKGROUND ON MOBILE
			========================================= */}

			<section
				className="
					relative isolate
					overflow-hidden
					bg-[#080808]
				"
			>
				{/* Full Hero Background Image */}

				<img
					src={staircase}
					alt=""
					fetchPriority="high"
					decoding="async"
					className="
						pointer-events-none
						absolute inset-0
						-z-20
						h-full w-full
						select-none
						object-cover
						object-[58%_center]
						md:object-[70%_center]
					"
				/>

				{/* Mobile Background Overlay */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-0
						-z-10
						md:hidden
					"
					style={{
						background: `
							linear-gradient(
								180deg,
								rgba(0,0,0,0.72) 0%,
								rgba(0,0,0,0.49) 24%,
								rgba(0,0,0,0.25) 55%,
								rgba(0,0,0,0.08) 78%,
								#080808 100%
							),
							linear-gradient(
								90deg,
								rgba(0,0,0,0.59) 0%,
								rgba(0,0,0,0.30) 60%,
								rgba(0,0,0,0.08) 100%
							)
						`,
					}}
				/>

				{/* Desktop Original Background Overlay */}

				<div
					aria-hidden="true"
					className="
						pointer-events-none
						absolute inset-0
						-z-10
						hidden md:block
						bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.88)_34%,transparent_64%)]
					"
				/>

				{/* Fade the staircase into the page without dimming the text. */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[24%] md:h-[34%]"
					style={{
						background: `linear-gradient(to bottom,
							rgba(8,8,8,0) 0%,
							rgba(8,8,8,0.09) 20%,
							rgba(8,8,8,0.46) 48%,
							rgba(8,8,8,0.85) 76%,
							#080808 99%)`,
					}}
				/>

				{/* Hero Content */}

				<div
					className={
						wrap +
						" relative flex min-h-[clamp(30rem,68svh,42rem)] flex-col justify-center pb-20 pt-28 md:block md:min-h-0 md:py-[7vw]"
					}
				>
					<p className={label + " flex items-center gap-4"}>
						<span className="h-px w-9 bg-current" />
						Who we are
					</p>

					<h1
						style={serif}
						className="
							mt-5
							text-[clamp(3.5rem,13vw,5.5rem)]
							font-normal
							leading-[0.93]
							tracking-[-0.055em]
							md:mt-6
							md:text-[clamp(3.5rem,8.9vw,8.5rem)]
							md:leading-[0.9]
						"
					>
						About
						<br />
						<span className="text-[#ffbf28]">Trimarga.</span>
					</h1>

					<p
						className="
							mt-5
							max-w-[32ch]
							text-base
							leading-[1.65]
							text-white/90
							sm:text-lg
							md:mt-7
							md:w-[47%]
							md:max-w-[34ch]
							md:leading-snug
							lg:text-2xl
						"
					>
						We’re a business growth team working with companies in India and the
						USA. Trimarga is part of Triopath.
					</p>
				</div>
			</section>

			{/* =========================================
			    OUR STORY AND PILLARS
			========================================= */}

			<PinnedStory>
				<section className={wrap + " " + split + " py-14 lg:py-20"}>
					<div className="md:pr-10">
						<p className={label}>Our story</p>

						<h2 style={serif} className={heading + " mt-4"}>
							How Trimarga <em className="md:block">began?</em>
						</h2>
					</div>

					<div className={right + " " + copy}>
						<p>
							Triopath began in India as a career and talent company. Its work
							with professionals and employers now extends across India and into
							the USA.
						</p>

						<p className="mt-5">
							After experiencing the challenges of hiring and running a business
							firsthand, Lakshman Surya Kumar Muppiri founded Trimarga to help
							business owners find their footing online.
						</p>

						<SocialLink href={triopathLinkedInUrl}>
							Triopath on LinkedIn
						</SocialLink>
					</div>

					{/* Three Disciplines */}

					<section
						aria-labelledby="why-trimarga-heading"
						className="
							min-w-0
							border-t border-white/15
							py-5
							md:col-span-2
						"
					>
						<Pillars />

						{/* =========================================
						    PERSONALISED GROWTH PLAN
						========================================= */}

						<div
							data-reveal
							className="
								relative isolate
								mt-5 overflow-hidden
								rounded-md
								border border-[#ffbf28]/25
								bg-gradient-to-r
								from-[#1A150B]
								via-[#13110C]
								to-[#0D0C09]
								p-6 sm:p-8 lg:p-10
							"
						>
							{/* Decorative Glow */}

							<div
								aria-hidden="true"
								className="
									pointer-events-none
									absolute -right-20 -top-32
									-z-10 h-80 w-80
									rounded-full
									bg-[#ffbf28]/[0.08]
									blur-[100px]
								"
							/>

							<div
								className="
									flex flex-col gap-7
									lg:flex-row
									lg:items-center
									lg:justify-between
									lg:gap-14
								"
							>
								<div className="max-w-3xl">
									<div className="flex items-center gap-3">
										<span className="h-px w-8 bg-[#ffbf28]" />

										<p className={label}>Your Growth Plan</p>
									</div>

									<h3
										style={serif}
										className="
											mt-4
											text-[clamp(1.7rem,3vw,2.7rem)]
											font-normal
											leading-[1.15]
											tracking-[-0.035em]
											text-[#fbf8f1]
										"
									>
										A growth plan built around{" "}
										<em className="text-[#ffbf28]">your business.</em>
									</h3>

									<p
										className="
											mt-4 max-w-2xl
											text-sm leading-[1.8]
											text-white/70
											lg:text-base
										"
									>
										Every business has different ambitions, challenges and
										budgets. We develop a customised marketing strategy and
										monthly growth plan aligned with your priorities and
										long-term goals.
									</p>
								</div>

								{/* Growth Plan CTA */}

								<Link
									to="/contact"
									className="
										group
										inline-flex w-fit shrink-0
										items-center justify-center
										gap-4 rounded-md
										bg-[#ffbf28]
										px-6 py-4
										text-xs font-extrabold
										uppercase tracking-[0.1em]
										text-[#080808]
										transition-all duration-300
										hover:-translate-y-1
										hover:bg-white
										hover:shadow-[0_10px_35px_rgba(255,191,40,0.18)]
										focus-visible:outline
										focus-visible:outline-2
										focus-visible:outline-offset-4
										focus-visible:outline-[#ffbf28]
										motion-reduce:transform-none
									"
								>
									Discuss Your Growth Plan
									<ArrowUpRight
										size={18}
										aria-hidden="true"
										className="
											transition-transform
											duration-300
											group-hover:translate-x-1
											group-hover:-translate-y-1
											motion-reduce:transform-none
										"
									/>
								</Link>
							</div>
						</div>
					</section>
				</section>
			</PinnedStory>

			{/* =========================================
			    FOUNDER SECTION
			========================================= */}

			<section
				className="bg-[#080808]"
				style={{
					backgroundImage: `
            linear-gradient(
                180deg,
          
                #181818 100%
            )
        `,
				}}
			>
				{/* <div className={wrap + " py-14 lg:py-20"}> */}
				<div className={wrap + " pt-5 pb-5"}>
					<div style={serif} className="flex gap-3 sm:gap-8">
						<span
							aria-hidden="true"
							className="
								text-[clamp(4rem,10vw,10rem)]
								leading-[0.9]
								text-[#ffbf28]
							"
						>
							“
						</span>

						<p
							className="
								max-w-[34ch]
								text-[clamp(1.75rem,4.3vw,4.25rem)]
								italic
								leading-[1.1]
								tracking-[-0.025em]
							"
						>
							Every business has a different story. Its growth strategy should
							be just as unique
						</p>
					</div>

					<div className="mt-12 grid gap-7 md:grid-cols-[57%_43%] md:gap-0">
						<div className="md:pr-8">
							<div className="mb-5 h-px w-24 bg-[#ffbf28]" />

							<p className={label}>Meet the founder</p>

							<h2 className="mt-3 text-2xl font-semibold tracking-tight lg:text-3xl">
								Lakshman Surya Kumar Muppiri
							</h2>

							<p style={serif} className="mt-2 text-xl italic text-[#ffbf28]">
								Founder &amp; CEO
							</p>
						</div>

						<div className={right + " " + copy}>
							<p>
								Surya personally oversees client strategy and partnerships in
								India and the USA. When you contact Trimarga, you reach his team
								directly.
							</p>

							<SocialLink href={founderInstagramUrl}>
								Founder Instagram
							</SocialLink>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================
			    ANIMATED MISSION AND VISION
			========================================= */}

			<MissionVision />
		</div>
	);
}
