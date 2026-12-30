// // import React from "react";
// // import { Link } from "react-router-dom";
// // import { ArrowRight, ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";

// // import { SITE_CONFIG } from "../data/siteConfig";

// // // Automatically import project screenshots from your existing folder.
// // const imageModules = import.meta.glob("../images/project-bg-images/*.png", {
// // 	eager: true,
// // 	import: "default",
// // });

// // const getProjectImage = (prefix) => {
// // 	const entry = Object.entries(imageModules).find(([path]) =>
// // 		path.split("/").pop().toLowerCase().startsWith(prefix),
// // 	);

// // 	return entry?.[1] || null;
// // };

// // const projects = [
// // 	{
// // 		name: "Triopath",
// // 		category: "Career Guidance & Staffing",
// // 		image: getProjectImage("triopath"),
// // 		keywords: ["triopath"],
// // 	},
// // 	{
// // 		name: "Signature Events",
// // 		category: "Events & Celebrations",
// // 		image: getProjectImage("signature"),
// // 		keywords: ["signature", "event"],
// // 	},
// // 	{
// // 		name: "Business Website",
// // 		category: "Corporate & Business",
// // 		image: getProjectImage("mongo"),
// // 		keywords: ["mongo", "business"],
// // 	},
// // 	{
// // 		name: "Fashion Store",
// // 		category: "Fashion & E-Commerce",
// // 		image: getProjectImage("clothing"),
// // 		keywords: ["clothing", "fashion store"],
// // 	},
// // 	{
// // 		name: "Lumiere",
// // 		category: "Restaurant & Hospitality",
// // 		image: getProjectImage("lumiere"),
// // 		keywords: ["restaurant", "resturant", "lumiere"],
// // 	},
// // 	{
// // 		name: "Elegante Studio",
// // 		category: "Creative & Lifestyle",
// // 		image: getProjectImage("elegante"),
// // 		keywords: ["elegante", "studio"],
// // 	},
// // 	{
// // 		name: "Bhavani Fashion Designing",
// // 		category: "Fashion & Education",
// // 		image: getProjectImage("bhavani"),
// // 		keywords: ["bhavani"],
// // 	},
// // 	{
// // 		name: "JJ Sand Suppliers",
// // 		category: "Construction & Materials",
// // 		image: getProjectImage("jj-"),
// // 		keywords: ["sand", "suppliers"],
// // 	},
// // ];

// // function getDemoUrl(project) {
// // 	const demos = SITE_CONFIG.demos || [];

// // 	const demo = demos.find((item) => {
// // 		const searchableText = [
// // 			item.title,
// // 			item.name,
// // 			item.url,
// // 			item.link,
// // 			item.href,
// // 			item.liveUrl,
// // 			item.demoUrl,
// // 		]
// // 			.filter(Boolean)
// // 			.join(" ")
// // 			.toLowerCase();

// // 		return project.keywords.some((keyword) => searchableText.includes(keyword));
// // 	});

// // 	return (
// // 		demo?.url ||
// // 		demo?.link ||
// // 		demo?.href ||
// // 		demo?.liveUrl ||
// // 		demo?.demoUrl ||
// // 		null
// // 	);
// // }

// // export default function WorkPage() {
// // 	return (
// // 		<div className="min-h-screen overflow-hidden bg-[#080807] text-white">
// // 			{/* ==========================================
// //           HERO SECTION
// //       ========================================== */}

// // 			<section className="relative isolate overflow-hidden border-b border-white/10">
// // 				{/* Background Glow */}
// // 				<div
// // 					aria-hidden="true"
// // 					className="pointer-events-none absolute inset-0 -z-10"
// // 					style={{
// // 						background:
// // 							"radial-gradient(ellipse at 78% 45%, rgba(251,175,1,0.12), transparent 52%)",
// // 					}}
// // 				/>

// // 				{/* Background Grid */}
// // 				<div
// // 					aria-hidden="true"
// // 					className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
// // 					style={{
// // 						backgroundImage: `
// //               linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
// //               linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
// //             `,
// // 						backgroundSize: "65px 65px",
// // 						maskImage: "linear-gradient(to left, black, transparent 95%)",
// // 					}}
// // 				/>

// // 				<div className="mx-auto max-w-[86rem] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pb-24 lg:pt-40">
// // 					<div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
// // 						{/* Hero Content */}
// // 						<div className="relative z-10">
// // 							<div className="mb-6 flex items-center gap-3">
// // 								<span className="h-px w-12 bg-[#FBAF01]" />

// // 								<span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#FBAF01]">
// // 									Our Work
// // 								</span>
// // 							</div>

// // 							<h1 className="text-[42px] font-bold leading-[1.05] tracking-[-0.045em] text-[#FAF8F3] sm:text-6xl lg:text-7xl xl:text-[82px]">
// // 								Website demos
// // 								<span
// // 									className="mt-2 block font-serif font-normal italic tracking-[-0.045em] text-[#FBAF01]"
// // 									style={{
// // 										fontFamily: "Georgia, serif",
// // 									}}
// // 								>
// // 									by Trimarga.
// // 								</span>
// // 							</h1>

// // 							<p className="mt-7 max-w-3xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
// // 								Explore our live website demos across different industries.
// // 								Every website is customised to reflect your brand, your services
// // 								and the customers you want to reach.
// // 							</p>

// // 							{/* Hero Actions */}
// // 							<div className="mt-9 flex flex-wrap items-center gap-6">
// // 								<a
// // 									href="#projects"
// // 									className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#FBAF01] px-6 py-4 text-sm font-bold text-[#0A0907] transition-all duration-300 hover:bg-[#FFC33D] hover:shadow-[0_8px_30px_rgba(251,175,1,0.18)]"
// // 								>
// // 									Explore our work
// // 									<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
// // 								</a>

// // 								<Link
// // 									to="/contact"
// // 									className="group inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-[#FBAF01]"
// // 								>
// // 									Start a project
// // 									<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
// // 								</Link>
// // 							</div>
// // 						</div>

// // 						{/* Decorative Golden Brand Graphic */}
// // 						<div
// // 							aria-hidden="true"
// // 							className="relative hidden h-[340px] items-center justify-center lg:flex"
// // 						>
// // 							<div className="absolute h-64 w-64 rounded-full bg-[#FBAF01]/10 blur-[90px]" />

// // 							<svg
// // 								viewBox="0 0 400 360"
// // 								className="relative h-full w-full max-w-[420px] drop-shadow-[0_0_35px_rgba(251,175,1,0.2)]"
// // 								fill="none"
// // 							>
// // 								<defs>
// // 									<linearGradient
// // 										id="trimargaGold"
// // 										x1="0%"
// // 										y1="0%"
// // 										x2="100%"
// // 										y2="100%"
// // 									>
// // 										<stop offset="0%" stopColor="#6E4200" />
// // 										<stop offset="35%" stopColor="#FBAF01" />
// // 										<stop offset="55%" stopColor="#FFE4A0" />
// // 										<stop offset="75%" stopColor="#D78B00" />
// // 										<stop offset="100%" stopColor="#754500" />
// // 									</linearGradient>
// // 								</defs>

// // 								{Array.from({ length: 42 }).map((_, index) => (
// // 									<path
// // 										key={index}
// // 										d="
// //                       M 200 38
// //                       C 220 38, 237 55, 253 83
// //                       L 330 220
// //                       C 355 265, 330 302, 284 302
// //                       L 116 302
// //                       C 70 302, 45 265, 70 220
// //                       L 147 83
// //                       C 163 55, 180 38, 200 38
// //                       Z
// //                     "
// // 										stroke="url(#trimargaGold)"
// // 										strokeWidth="1.1"
// // 										opacity={0.95 - index * 0.014}
// // 										transform={`
// //                       translate(200 180)
// //                       rotate(${index * 1.35})
// //                       scale(${1 - index * 0.014})
// //                       translate(-200 -180)
// //                     `}
// // 									/>
// // 								))}
// // 							</svg>

// // 							{/* Ground Glow */}
// // 							<div
// // 								className="absolute bottom-4 h-px w-[85%]"
// // 								style={{
// // 									background:
// // 										"linear-gradient(90deg, transparent, #FBAF01, transparent)",
// // 									boxShadow: "0 0 25px 3px rgba(251,175,1,0.2)",
// // 								}}
// // 							/>
// // 						</div>
// // 					</div>
// // 				</div>
// // 			</section>

// // 			{/* ==========================================
// //           PROJECTS SECTION
// //       ========================================== */}

// // 			<section
// // 				id="projects"
// // 				className="relative scroll-mt-24 py-14 sm:py-20 lg:py-24"
// // 			>
// // 				<div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
// // 					{/* Section Heading */}
// // 					<div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end lg:mb-12">
// // 						<div>
// // 							<div className="mb-3 flex items-center gap-3">
// // 								<span className="h-px w-8 bg-[#FBAF01]" />

// // 								<span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FBAF01]">
// // 									Selected Projects
// // 								</span>
// // 							</div>

// // 							<h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#FAF8F3] sm:text-4xl lg:text-5xl">
// // 								Explore our portfolio
// // 								<span className="text-[#FBAF01]">.</span>
// // 							</h2>
// // 						</div>

// // 						<div className="flex items-center gap-3">
// // 							<span className="h-2 w-2 rounded-full bg-[#FBAF01] shadow-[0_0_10px_rgba(251,175,1,0.5)]" />

// // 							<span className="text-xs font-medium uppercase tracking-[0.16em] text-white/60">
// // 								{String(projects.length).padStart(2, "0")} Website Demos
// // 							</span>
// // 						</div>
// // 					</div>

// // 					{/* Portfolio Grid */}
// // 					<div className="grid grid-cols-1 gap-x-2 gap-y-2 md:grid-cols-2 lg:gap-x-3 lg:gap-y-3">
// // 						{projects.map((project, index) => {
// // 							const demoUrl = getDemoUrl(project);

// // 							return (
// // 								<article
// // 									key={project.name}
// // 									className="group relative min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#10100F] transition-all duration-500 hover:-translate-y-1 hover:border-[#FBAF01]/50 hover:shadow-[0_15px_50px_rgba(0,0,0,0.45)]"
// // 								>
// // 									{/* Browser Header */}
// // 									<div className="flex h-10 items-center justify-between border-b border-white/10 bg-[#151514] px-4">
// // 										<div className="flex items-center gap-1.5">
// // 											<span className="h-2 w-2 rounded-full bg-white/20" />
// // 											<span className="h-2 w-2 rounded-full bg-white/20" />
// // 											<span className="h-2 w-2 rounded-full bg-white/20" />
// // 										</div>

// // 										<span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
// // 											Website Preview
// // 										</span>

// // 										<span className="font-mono text-[11px] text-[#FBAF01]/80">
// // 											{String(index + 1).padStart(2, "0")}
// // 										</span>
// // 									</div>

// // 									{/* Website Screenshot */}
// // 									<div className="relative aspect-[2/1] overflow-hidden bg-[#1A1916]">
// // 										{project.image ? (
// // 											<img
// // 												src={project.image}
// // 												alt={`${project.name} website homepage preview`}
// // 												loading={index < 2 ? "eager" : "lazy"}
// // 												decoding="async"
// // 												className="h-full w-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
// // 											/>
// // 										) : (
// // 											<div className="flex h-full w-full items-center justify-center">
// // 												<span className="text-sm text-white/50">
// // 													Preview unavailable
// // 												</span>
// // 											</div>
// // 										)}

// // 										{/* Hover Overlay */}
// // 										{demoUrl && (
// // 											<a
// // 												href={demoUrl}
// // 												target="_blank"
// // 												rel="noopener noreferrer"
// // 												aria-label={`Open ${project.name} live website`}
// // 												className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 hover:bg-black/45 focus-visible:bg-black/45 focus-visible:outline-none"
// // 											>
// // 												<span className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-[#FBAF01] px-5 py-3 text-xs font-bold text-black opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
// // 													View Live Website
// // 													<ExternalLink className="h-4 w-4" />
// // 												</span>
// // 											</a>
// // 										)}
// // 									</div>

// // 									{/* Project Information */}
// // 									<div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-2 sm:px-6 sm:py-3">
// // 										<div className="min-w-0">
// // 											<p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FBAF01] sm:text-[10px]">
// // 												{project.category}
// // 											</p>

// // 											<h3 className="break-words text-base font-semibold tracking-[-0.025em] text-[#FAF8F3] sm:text-xl">
// // 												{project.name}
// // 											</h3>
// // 										</div>

// // 										{demoUrl && (
// // 											<a
// // 												href={demoUrl}
// // 												target="_blank"
// // 												rel="noopener noreferrer"
// // 												aria-label={`View ${project.name} live`}
// // 												className="group/link inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white/80 transition-all duration-300 hover:border-[#FBAF01] hover:bg-[#FBAF01] hover:text-black sm:px-4 sm:py-2.5"
// // 											>
// // 												<span>View live</span>

// // 												<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
// // 											</a>
// // 										)}
// // 									</div>

// // 									{/* Bottom Accent */}
// // 									<div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#FBAF01] via-[#FFD472] to-[#FBAF01] transition-transform duration-500 group-hover:scale-x-100" />
// // 								</article>
// // 							);
// // 						})}
// // 					</div>
// // 				</div>
// // 			</section>

// // 			{/* ==========================================
// //           FINAL CTA SECTION
// //       ========================================== */}

// // 			<section className="border-b border-white/10 pb-4 pt-3 sm:pb-6">
// // 				<div className="mx-auto max-w-[86rem] px-5 sm:px-8 lg:px-12">
// // 					<div className="relative isolate overflow-hidden rounded-2xl border border-[#FBAF01]/20 bg-[#11100D] px-6 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-6">
// // 						{/* Background Glow */}
// // 						<div
// // 							aria-hidden="true"
// // 							className="pointer-events-none absolute inset-0 -z-10"
// // 							style={{
// // 								background:
// // 									"radial-gradient(ellipse at 95% 50%, rgba(251,175,1,0.13), transparent 65%)",
// // 							}}
// // 						/>

// // 						{/* Top Gold Accent */}
// // 						<div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FBAF01]/70 to-transparent" />

// // 						<div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
// // 							<div className="max-w-3xl">
// // 								<div className="mb-3 flex items-center gap-2">
// // 									<Sparkles className="h-4 w-4 text-[#FBAF01]" />

// // 									<span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FBAF01]">
// // 										Work With Trimarga
// // 									</span>
// // 									<span className="text-[#FBAF01]">─────</span>
// // 								</div>

// // 								<h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#FAF8F3] sm:text-4xl lg:text-5xl">
// // 									Let’s build your{" "}
// // 									<span
// // 										className="font-serif font-normal italic text-[#FBAF01]"
// // 										style={{
// // 											fontFamily: "Georgia, serif",
// // 										}}
// // 									>
// // 										website.
// // 									</span>
// // 								</h2>

// // 								<p className="mt-2 max-w-3xl text-[13.5px] leading-7 text-white/60 sm:text-">
// // 									Tell us about your business. We’ll recommend the right
// // 									approach and provide a clear quote.
// // 								</p>
// // 							</div>

// // 							<Link
// // 								to="/contact"
// // 								className="group inline-flex w-fit shrink-0 items-center justify-center gap-3 rounded-md bg-[#FBAF01] px-6 py-4 text-sm font-bold text-[#0A0907] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFC33D] hover:shadow-[0_10px_35px_rgba(251,175,1,0.2)] sm:px-8"
// // 							>
// // 								Get a Free Consultation
// // 								<ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
// // 							</Link>
// // 						</div>
// // 					</div>
// // 				</div>
// // 			</section>
// // 		</div>
// // 	);
// // }

// import React from "react";
// import { Link } from "react-router-dom";
// import { ArrowUpRight, LayoutGrid, List } from "lucide-react";

// import PortfolioCard from "../components/PortfolioCard";
// import { SITE_CONFIG } from "../data/siteConfig";

// // Automatically import project screenshots from your existing folder.
// const imageModules = import.meta.glob("../images/project-bg-images/*.png", {
// 	eager: true,
// 	import: "default",
// });

// const getProjectImage = (prefix) => {
// 	const entry = Object.entries(imageModules).find(([path]) =>
// 		path.split("/").pop().toLowerCase().startsWith(prefix),
// 	);

// 	return entry?.[1] || null;
// };

// const projects = [
// 	{
// 		name: "Triopath",
// 		category: "Career Guidance & Staffing",
// 		image: getProjectImage("triopath"),
// 		keywords: ["triopath"],
// 	},
// 	{
// 		name: "Signature Events",
// 		category: "Events & Celebrations",
// 		image: getProjectImage("signature"),
// 		keywords: ["signature", "event"],
// 	},
// 	{
// 		name: "Mango Store",
// 		category: "Food & Agriculture",
// 		image: getProjectImage("mongo"),
// 		keywords: ["mongo", "business"],
// 	},
// 	{
// 		name: "Fashion Store",
// 		category: "Fashion & E-Commerce",
// 		image: getProjectImage("clothing"),
// 		keywords: ["clothing", "fashion store"],
// 	},
// 	{
// 		name: "Lumiere",
// 		category: "Restaurant & Hospitality",
// 		image: getProjectImage("lumiere"),
// 		keywords: ["restaurant", "resturant", "lumiere"],
// 	},
// 	{
// 		name: "Elegante Studio",
// 		category: "Interior Design",
// 		image: getProjectImage("elegante"),
// 		keywords: ["elegante", "studio"],
// 	},
// 	{
// 		name: "Bhavani Fashion Designing",
// 		category: "Fashion & Education",
// 		image: getProjectImage("bhavani"),
// 		keywords: ["bhavani"],
// 	},
// 	{
// 		name: "JJ Sand Suppliers",
// 		category: "Construction & Materials",
// 		image: getProjectImage("jj-"),
// 		keywords: ["sand", "suppliers"],
// 	},
// ];

// function getDemoUrl(project) {
// 	const demos = SITE_CONFIG.demos || [];

// 	const demo = demos.find((item) => {
// 		const searchableText = [
// 			item.title,
// 			item.name,
// 			item.url,
// 			item.link,
// 			item.href,
// 			item.liveUrl,
// 			item.demoUrl,
// 		]
// 			.filter(Boolean)
// 			.join(" ")
// 			.toLowerCase();

// 		return project.keywords.some((keyword) => searchableText.includes(keyword));
// 	});

// 	return (
// 		demo?.url ||
// 		demo?.link ||
// 		demo?.href ||
// 		demo?.liveUrl ||
// 		demo?.demoUrl ||
// 		null
// 	);
// }

// const tones = [
// 	"#9bb8f9",
// 	"#e1b995",
// 	"#a2bc87",
// 	"#dfb894",
// 	"#b98b70",
// 	"#d2b6a7",
// 	"#edafc3",
// 	"#c6d0db",
// ];

// export default function WorkPage() {
// 	const [list, setList] = React.useState(false);
// 	return (
// 		<div className="tw-work">
// 			<div className="tw-shell">
// 				<header className="tw-intro">
// 					<div>
// 						<div className="tw-label">
// 							<span />
// 							Trimarga / Web design
// 						</div>
// 						<h1>
// 							Selected <em>work.</em>
// 						</h1>
// 						<p>
// 							Explore our live {projects.length} websites demos across different
// 							industries. Every website is customised to reflect your brand,
// 							your services and the customers you want to reach.
// 						</p>
// 					</div>
// 					<div className="tw-switch" role="group" aria-label="Project layout">
// 						<button
// 							type="button"
// 							aria-pressed={!list}
// 							onClick={() => setList(false)}
// 						>
// 							<LayoutGrid size={16} /> Grid
// 						</button>
// 						<button
// 							type="button"
// 							aria-pressed={list}
// 							onClick={() => setList(true)}
// 						>
// 							<List size={17} /> List
// 						</button>
// 					</div>
// 				</header>
// 				<section
// 					id="projects"
// 					aria-label="Website demos"
// 					className={list ? "tw-projects tw-list" : "tw-projects"}
// 				>
// 					{projects.map((project, i) => (
// 						<PortfolioCard
// 							key={project.name}
// 							project={project}
// 							index={i}
// 							tone={tones[i % tones.length]}
// 							url={getDemoUrl(project)}
// 						/>
// 					))}
// 				</section>
// 				<div className="tw-contact">
// 					<h2>
// 						Let’s build <em>yours.</em>
// 					</h2>
// 					<Link to="/contact">
// 						Get a free consultation <ArrowUpRight size={19} />
// 					</Link>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";

import CardSwap from "../components/CardSwap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PortfolioCard from "../components/PortfolioCard";
import { SITE_CONFIG } from "../data/siteConfig";

// Automatically import project screenshots from your existing folder.
const imageModules = import.meta.glob("../images/project-bg-images/*.png", {
	eager: true,
	import: "default",
});

const getProjectImage = (prefix) => {
	const entry = Object.entries(imageModules).find(([path]) =>
		path.split("/").pop().toLowerCase().startsWith(prefix),
	);

	return entry?.[1] || null;
};

const projects = [
	{
		name: "Triopath",
		category: "Career Guidance & Staffing",
		image: getProjectImage("triopath"),
		keywords: ["triopath"],
	},
	{
		name: "Signature Events",
		category: "Events & Celebrations",
		image: getProjectImage("signature"),
		keywords: ["signature", "event"],
	},
	{
		name: "Mango Store",
		category: "Food & Agriculture",
		image: getProjectImage("mongo"),
		keywords: ["mongo", "business"],
	},
	{
		name: "Fashion Store",
		category: "Fashion & E-Commerce",
		image: getProjectImage("clothing"),
		keywords: ["clothing", "fashion store"],
	},
	{
		name: "Lumiere",
		category: "Restaurant & Hospitality",
		image: getProjectImage("lumiere"),
		keywords: ["restaurant", "resturant", "lumiere"],
	},
	{
		name: "Elegante Studio",
		category: "Interior Design",
		image: getProjectImage("elegante"),
		keywords: ["elegante", "studio"],
	},
	{
		name: "Bhavani Fashion Designing",
		category: "Fashion & Education",
		image: getProjectImage("bhavani"),
		keywords: ["bhavani"],
	},
	{
		name: "JJ Sand Suppliers",
		category: "Construction & Materials",
		image: getProjectImage("jj-"),
		keywords: ["sand", "suppliers"],
	},
];

function getDemoUrl(project) {
	const demos = SITE_CONFIG.demos || [];

	const demo = demos.find((item) => {
		const searchableText = [
			item.title,
			item.name,
			item.url,
			item.link,
			item.href,
			item.liveUrl,
			item.demoUrl,
		]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		return project.keywords.some((keyword) => searchableText.includes(keyword));
	});

	return (
		demo?.url ||
		demo?.link ||
		demo?.href ||
		demo?.liveUrl ||
		demo?.demoUrl ||
		null
	);
}

const tones = [
	"#9bb8f9",
	"#e1b995",
	"#a2bc87",
	"#dfb894",
	"#b98b70",
	"#d2b6a7",
	"#edafc3",
	"#c6d0db",
];

export default function WorkPage() {
	const stack = React.useRef(null);
	const [list, setList] = React.useState(false);
	const cards = projects.map((project, i) => (
		<PortfolioCard
			key={project.name}
			project={project}
			index={i}
			tone={tones[i % tones.length]}
			url={getDemoUrl(project)}
		/>
	));
	return (
		<div className="tw-work">
			<div className="tw-shell">
				<header className="tw-intro pt-15">
					<div>
						<div className="tw-label">
							<span />
							Client Work
						</div>
						<h1>
							Selected <em>work.</em>
						</h1>
						<p>
							Explore our live {projects.length} websites demos across different
							industries. Every website is customised to reflect your brand,
							your services and the customers you want to reach.
						</p>
					</div>
					<div className="tw-switch" role="group" aria-label="Project layout">
						<button
							type="button"
							aria-pressed={!list}
							onClick={() => setList(false)}
						>
							<LayoutGrid size={16} />
						</button>
						<button
							type="button"
							aria-pressed={list}
							onClick={() => setList(true)}
						>
							<List size={17} />
						</button>
					</div>
				</header>
				<section
					id="projects"
					aria-label="Website demos"
					className={list ? "tw-deck" : "tw-projects"}
				>
					{list ? (
						<>
							<CardSwap
								ref={stack}
								width={520}
								height={380}
								cardDistance={68}
								verticalDistance={74}
								depth={90}
								visibleCards={projects.length}
								skewAmount={6}
								autoplay={false}
								parallax={0.25}
								hoverSpread={0.08}
							>
								{cards}
							</CardSwap>
							<div className="tw-deck-nav">
								<button
									type="button"
									aria-label="Previous project"
									onClick={() => stack.current?.prev()}
								>
									<ChevronLeft size={20} />
								</button>
								<span>Drag or swipe to swap</span>
								<button
									type="button"
									aria-label="Next project"
									onClick={() => stack.current?.next()}
								>
									<ChevronRight size={20} />
								</button>
							</div>
						</>
					) : (
						cards
					)}
				</section>
				<div className="tw-contact">
					<h2>
						Let’s build <em>yours.</em>
					</h2>
					<Link to="/contact">
						Get a free consultation <ArrowUpRight size={19} />
					</Link>
				</div>
			</div>
		</div>
	);
}
