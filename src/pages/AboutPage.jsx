// import React from "react";
// import { Link } from "react-router-dom";
// import { ArrowRight, ArrowUpRight } from "lucide-react";
// import { SITE_CONFIG } from "../data/siteConfig";

// export default function AboutPage() {
// 	return (
// 		<div className="text-white">
// 			{/* Header */}
// 			<section className="editorial-grid border-b border-white/15 py-20">
// 				<div className="mx-auto max-w-5xl px-5 sm:px-8">
// 					<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
// 						About Trimarga
// 					</span>
// 					<h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
// 						The answer for businesses that want to grow online.
// 					</h1>
// 					<div className="mt-8 max-w-3xl space-y-5 text-base sm:text-lg leading-relaxed text-white/85">
// 						<p>
// 							Marketing today is full of noise - random posts, random ads, no
// 							direction. Real growth comes from doing what matters: a website
// 							that converts, a Google profile that gets found, content people
// 							remember, and ads aimed at real customers. That is what Trimarga
// 							builds.
// 						</p>
// 						<p>
// 							Trimarga provides business and digital solutions to help
// 							businesses build their online presence, attract customers, and
// 							grow. We offer customised digital solutions based on each
// 							business's requirements and budget - because a neighbourhood
// 							restaurant and an online clothing store do not need the same plan.
// 						</p>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Mission & Vision */}
// 			<section className="border-b border-white/15 py-20">
// 				<div className="mx-auto max-w-5xl px-5 sm:px-8 grid gap-px bg-white/15 border border-white/15 md:grid-cols-2">
// 					<div className="bg-[#110F0C] p-8 sm:p-10">
// 						<h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
// 							Our Mission
// 						</h2>
// 						<p className="mt-4 text-base sm:text-lg leading-relaxed text-white/90">
// 							To help businesses grow with clarity, confidence and purpose.
// 							Every website we build, every profile we set up and every campaign
// 							we run is designed to move your business forward.
// 						</p>
// 					</div>

// 					<div className="bg-[#110F0C] p-8 sm:p-10">
// 						<h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
// 							Our Vision
// 						</h2>
// 						<p className="mt-4 text-base sm:text-lg leading-relaxed text-white/90">
// 							To become the first call business owners make when they need more
// 							than a service - a partner who turns "we should do something
// 							online" into a working system that brings customers.
// 						</p>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Backed by Triopath & Founder */}
// 			<section className="border-b border-white/15 py-20">
// 				<div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
// 					<div className="border border-white/15 bg-[#110F0C] p-8 sm:p-10">
// 						<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
// 							Backed by Triopath
// 						</span>
// 						<p className="mt-4 text-base sm:text-lg leading-relaxed text-white/85">
// 							Trimarga is the business growth arm of Triopath, which began as a
// 							career and talent company - headquartered in India with pan-India
// 							operations and an expanding footprint in the USA. We have
// 							optimised 500+ resumes, revamped 200+ LinkedIn profiles, delivered
// 							300+ personalised career roadmaps and fulfilled 25+ corporate
// 							staffing mandates across technology, healthcare, finance, retail
// 							and marketing. Our business services bring the same promise to
// 							companies:{" "}
// 							<strong className="font-display font-semibold">
// 								<span style={{ color: "var(--path-1)" }}>Dream.</span>{" "}
// 								<span style={{ color: "var(--path-2)" }}>Discover.</span>{" "}
// 								<span style={{ color: "var(--path-3)" }}>Decide.</span>
// 							</strong>{" "}
// 							- now applied to your growth.
// 						</p>
// 					</div>

// 					<div className="border-l-4 border-[#FBAF01] border border-white/15 bg-[#110F0C] p-8 sm:p-10">
// 						<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
// 							Meet the Founder
// 						</span>
// 						<h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
// 							Lakshman Surya Kumar Muppiri, Founder and CEO
// 						</h2>
// 						<p className="mt-4 text-base sm:text-lg leading-relaxed text-white/85">
// 							Surya founded Trimarga after experiencing business and hiring
// 							challenges firsthand. He personally oversees client strategy and
// 							partnerships with companies in India and the USA - when you
// 							contact Trimarga, you reach the founder's team directly.
// 						</p>
// 						<div className="mt-6 flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider">
// 							<a
// 								href={SITE_CONFIG.socials.founderInstagramUrl}
// 								target="_blank"
// 								rel="noreferrer"
// 								className="inline-flex items-center gap-1 text-[#FBAF01] hover:underline"
// 							>
// 								<span>Founder Instagram (@surya_muppiri)</span>
// 								<ArrowUpRight className="h-3.5 w-3.5" />
// 							</a>
// 							<a
// 								href={SITE_CONFIG.socials.triopathLinkedInUrl}
// 								target="_blank"
// 								rel="noreferrer"
// 								className="inline-flex items-center gap-1 text-white/80 hover:text-[#FBAF01]"
// 							>
// 								<span>Triopath on LinkedIn</span>
// 								<ArrowUpRight className="h-3.5 w-3.5" />
// 							</a>
// 						</div>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Final CTA */}
// 			<section className="py-20">
// 				<div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
// 					<h2 className="font-serif text-3xl font-bold text-white">
// 						Ready to grow your business online?
// 					</h2>
// 					<div className="mt-8">
// 						<Link
// 							to="/contact"
// 							className="inline-flex items-center gap-2 btn-primary bg-[#FBAF01] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0A0907] hover:bg-white"
// 						>
// 							<span>Work With Us</span>
// 							<ArrowRight className="h-4 w-4" />
// 						</Link>
// 					</div>
// 				</div>
// 			</section>
// 		</div>
// 	);
// }

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "../data/siteConfig";
// import staircase from "./trimarga-staircase.png";
import staircase from "../images/trimarga-staircase.png";

const wrap = "mx-auto w-full max-w-[1440px] px-[6.5%]";
const label = "text-xs font-bold uppercase tracking-[0.24em] text-[#ffbf28]";
const serif = { fontFamily: 'Georgia, "Times New Roman", serif' };
const heading =
	"text-[clamp(2.5rem,5vw,4.75rem)] font-normal leading-[1.03] tracking-[-0.045em]";
const copy = "text-base leading-[1.55] text-white/85 lg:text-lg";
const split = "grid gap-7 md:grid-cols-2 md:gap-0";
const right =
	"border-t border-white/25 pt-7 md:border-l md:border-t-0 md:pl-[10%] md:pt-0";

function SocialLink({ href, children }) {
	return href ? (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			style={serif}
			className="mt-4 inline-flex items-center gap-1 text-lg italic text-[#ffbf28] underline-offset-4 hover:underline focus-visible:outline-offset-4"
		>
			{children}
			<ArrowUpRight size={16} aria-hidden="true" />
		</a>
	) : null;
}

export default function AboutPage() {
	const { founderInstagramUrl, triopathLinkedInUrl } = SITE_CONFIG.socials;
	return (
		<div className="bg-[#080808] text-[#fbf8f1]">
			<section className="relative isolate overflow-hidden bg-black">
				<img
					src={staircase}
					alt=""
					fetchPriority="high"
					className="absolute inset-x-0 bottom-0 -z-20 h-[55%] w-full object-cover object-right md:h-full md:object-[70%_center]"
				/>
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#000_46%,transparent_80%)] md:bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.88)_34%,transparent_64%)]"
				/>
				<div className={wrap + " pb-[52vw] pt-24 md:py-[7vw]"}>
					<p className={label + " flex items-center gap-4"}>
						<span className="h-px w-9 bg-current" /> Who we are
					</p>
					<h1
						style={serif}
						className="mt-6 text-[clamp(3.5rem,8.9vw,8.5rem)] font-normal leading-[0.9] tracking-[-0.055em]"
					>
						About
						<br />
						Trimarga<span className="text-[#ffbf28]">.</span>
					</h1>
					<p className="mt-7 max-w-[34ch] text-lg leading-snug md:w-[47%] lg:text-2xl">
						We’re a business growth team working with companies in India and the
						USA. Trimarga is part of Triopath.
					</p>
				</div>
			</section>

			<section className={wrap + " " + split + " py-14 lg:py-20"}>
				<div className="md:pr-10">
					<p className={label}>Our story</p>
					<h2 style={serif} className={heading + " mt-4"}>
						How Trimarga <em className="md:block">began</em>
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
			</section>

			<section className="bg-[linear-gradient(115deg,#121212,#232323_55%,#101010)]">
				<div className={wrap + " py-14 lg:py-20"}>
					<div style={serif} className="flex gap-3 sm:gap-8">
						<span
							aria-hidden="true"
							className="text-[clamp(4rem,10vw,10rem)] leading-[0.9] text-[#ffbf28]"
						>
							“
						</span>
						<p className="max-w-[34ch] text-[clamp(1.75rem,4.3vw,4.25rem)] italic leading-[1.1] tracking-[-0.025em]">
							A neighbourhood restaurant and an online clothing store do not
							need the same plan.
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

			<section className={wrap}>
				<div className={split + " border-b border-white/30 py-14 lg:py-20"}>
					<div className="md:pr-[10%]">
						<h2 style={serif} className={heading}>
							Our mission<span className="text-[#ffbf28]">.</span>
						</h2>
						<p className={copy + " mt-5"}>
							To help businesses grow with clarity, confidence and purpose.
							Every website, profile and campaign we build should move the
							business forward.
						</p>
					</div>
					<div className={right}>
						<h2 style={serif} className={heading}>
							Our vision<span className="text-[#ffbf28]">.</span>
						</h2>
						<p className={copy + " mt-5"}>
							To be the first call business owners make when they need a partner
							to turn an idea into a working system that brings customers.
						</p>
					</div>
				</div>
			</section>
		</div>
	);
}
