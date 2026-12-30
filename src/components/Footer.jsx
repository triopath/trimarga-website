import React from "react";
import { Link } from "react-router-dom";

import {
	ArrowUpRight,
	Phone,
	Mail,
	MapPin,
	Globe,
	Instagram,
	Linkedin,
} from "lucide-react";

import TrimargaLogo from "./TrimargaLogo";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_LIST } from "../data/servicesData";

const QUICK_LINKS = [
	{ label: "Home", path: "/" },
	{ label: "Services", path: "/services" },
	{ label: "Our Work", path: "/work" },
	{ label: "About Us", path: "/about" },
	{ label: "Contact", path: "/contact" },
];

const headingStyle =
	"mb-6 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FBAF01]";

const linkStyle =
	"group inline-flex items-start text-[13px] leading-relaxed " +
	"text-white/65 transition-all duration-300 " +
	"hover:translate-x-1 hover:text-[#FBAF01] " +
	"focus-visible:outline focus-visible:outline-2 " +
	"focus-visible:outline-offset-4 focus-visible:outline-[#FBAF01] " +
	"motion-reduce:transform-none";

function FooterAnimatedLink({ to, children }) {
	return (
		<Link
			to={to}
			className="
				group
				relative
				inline-flex
				max-w-full
				items-start
				text-[13px]
				leading-relaxed
				text-white/65
				transition-colors
				duration-300
				hover:text-white
				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-4
				focus-visible:outline-[#FBAF01]
			"
		>
			{/* Animated Arrow */}

			<span
				aria-hidden="true"
				className="
					pointer-events-none
					absolute
					left-0
					top-[3px]
					-translate-x-3
					text-[#FBAF01]
					opacity-0

					transition-all
					duration-300
					ease-[cubic-bezier(0.22,1,0.36,1)]

					group-hover:translate-x-0
					group-hover:opacity-100
					group-hover:delay-75

					group-focus-visible:translate-x-0
					group-focus-visible:opacity-100

					motion-reduce:transition-none
				"
			>
				<ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={2} />
			</span>

			{/* Animated Link Text */}

			<span
				className="
					inline-block
					min-w-0
					break-words
					translate-x-0

					transition-transform
					duration-[350ms]
					ease-[cubic-bezier(0.22,1,0.36,1)]

					group-hover:translate-x-5
					group-focus-visible:translate-x-5

					motion-reduce:transition-none
				"
			>
				{children}
			</span>
		</Link>
	);
}

export default function Footer() {
	const socialLinks = [
		{
			name: "Trimarga",
			href: SITE_CONFIG.socials.trimargaInstagramUrl,
			icon: Instagram,
		},
		{
			name: "Triopath",
			href: SITE_CONFIG.socials.triopathInstagramUrl,
			icon: Instagram,
		},
		{
			name: "LinkedIn",
			href: SITE_CONFIG.socials.triopathLinkedInUrl,
			icon: Linkedin,
		},
		{
			name: "Surya.M - CEO",
			href: SITE_CONFIG.socials.founderInstagramUrl,
			icon: Instagram,
		},
	];

	return (
		<footer className="relative overflow-hidden border-t border-white/10 bg-[#0A0907] text-white">
			{/* =========================================
			    SUBTLE BACKGROUND GLOW
			========================================= */}

			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#FBAF01]/[0.035] blur-3xl"
			/>

			<div className="relative mx-auto max-w-[90rem] px-3 sm:px-5">
				{/* =========================================
				    MAIN FOOTER CONTENT
				========================================= */}

				<div className="grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-12 lg:py-20">
					{/* =========================================
					    COLUMN 1 — ORIGINAL BRAND AND CONTACT
					    UNCHANGED
					========================================= */}

					<div className="min-w-0 space-y-6 lg:col-span-4">
						<TrimargaLogo />

						<p className="max-w-sm text-sm leading-7 text-white/60">
							Trimarga - Business Growth Partners. We help businesses build
							their online presence, attract customers, and grow.
						</p>

						<div className="space-y-3 border-t border-white/10 pt-6">
							{/* Location */}

							<div className="flex items-start gap-3">
								<MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FBAF01]" />

								<p className="text-sm leading-6 text-white/65">
									{SITE_CONFIG.location}
								</p>
							</div>

							{/* Phone */}

							<div className="flex items-center gap-3">
								<Phone className="h-4 w-4 shrink-0 text-[#FBAF01]" />

								<a
									href={SITE_CONFIG.phoneHref}
									className="break-all text-sm text-white/70 transition-colors hover:text-[#FBAF01]"
								>
									{SITE_CONFIG.phoneDisplay}
								</a>
							</div>

							{/* Email */}

							<div className="flex items-start gap-3">
								<Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FBAF01]" />

								<a
									href={`mailto:${SITE_CONFIG.email}`}
									className="min-w-0 break-all text-sm text-white/70 transition-colors hover:text-[#FBAF01]"
								>
									{SITE_CONFIG.email}
								</a>
							</div>

							{/* Website */}

							<div className="flex items-start gap-3">
								<Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#FBAF01]" />

								<a
									href={SITE_CONFIG.websiteUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-w-0 items-center gap-1 break-all text-sm text-white/70 transition-colors hover:text-[#FBAF01]"
								>
									<span className="break-all">{SITE_CONFIG.websiteUrl}</span>

									<ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
								</a>
							</div>
						</div>
					</div>

					{/* =========================================
					    RIGHT SIDE FOOTER CONTENT
					========================================= */}

					<div
						className="
							grid min-w-0
							grid-cols-1
							gap-x-6 gap-y-10
							px-2
							sm:px-0
							lg:col-span-8
							lg:grid-cols-[0.8fr_2.5fr]
							xl:grid-cols-[0.8fr_2.4fr_1.1fr]
							xl:gap-x-8
						"
					>
						{/* =========================================
    COLUMN 2 — QUICK LINKS
========================================= */}

						<nav aria-label="Footer navigation" className="min-w-0">
							<h3 className={headingStyle}>Quick Links</h3>

							<ul className="space-y-3">
								{QUICK_LINKS.map((item) => (
									<li key={item.path} className="min-w-0">
										<FooterAnimatedLink to={item.path}>
											{item.label}
										</FooterAnimatedLink>
									</li>
								))}
							</ul>
						</nav>

						{/* =========================================
    COLUMN 3 — OUR SERVICES
========================================= */}

						<nav aria-label="Footer services" className="min-w-0">
							<h3 className={headingStyle}>Our Services</h3>

							<ul
								className="
			grid grid-cols-1
			items-start
			gap-x-5 gap-y-3
			md:grid-cols-2
			xl:gap-x-6
		"
							>
								{SERVICES_LIST.map((service) => (
									<li key={service.id} className="min-w-0">
										<FooterAnimatedLink to={`/services/${service.slug}`}>
											{service.title}
										</FooterAnimatedLink>
									</li>
								))}
							</ul>
						</nav>

						{/* =========================================
						    COLUMN 4 — CONNECT WITH US
						========================================= */}

						{/* =========================================
    COLUMN 4 — CONNECT WITH US
========================================= */}

						<div className="min-w-0 lg:col-span-2 xl:col-span-1">
							<h3 className={headingStyle}>Connect With Us</h3>

							<div className="grid max-w-[190px] grid-cols-2 gap-x-4 gap-y-6">
								{socialLinks.map((social) => {
									const Icon = social.icon;

									return (
										<a
											key={`${social.name}-${social.href}`}
											href={social.href}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`Visit ${social.name}`}
											className="
						group
						flex
						flex-col
						items-center
						justify-center
						gap-2
						focus-visible:outline
						focus-visible:outline-2
						focus-visible:outline-offset-4
						focus-visible:outline-[#FBAF01]
					"
										>
											{/* Social Icon */}

											<div
												className="
							flex
							h-11 w-11
							items-center
							justify-center
							rounded-full
							border border-[#FBAF01]/40
							bg-[#FBAF01]/[0.04]
							text-[#FBAF01]
							transition-all
							duration-300
							ease-out
							group-hover:-translate-y-1
							group-hover:border-[#FBAF01]
							group-hover:bg-[#FBAF01]
							group-hover:text-[#0A0907]
							group-hover:shadow-[0_6px_20px_rgba(251,175,1,0.2)]
							motion-reduce:transform-none
						"
											>
												<Icon
													aria-hidden="true"
													strokeWidth={1.8}
													className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
												/>
											</div>

											{/* Profile Name */}

											<span
												className="
							text-center
							text-[12px]
							font-medium
							leading-5
							text-white/70
							transition-colors
							duration-300
							group-hover:text-[#FBAF01]
						"
											>
												{social.name}
											</span>
										</a>
									);
								})}
							</div>
						</div>
					</div>
				</div>

				{/* =========================================
				    BOTTOM COPYRIGHT
				========================================= */}

				<div
					className="
						flex flex-col
						gap-4
						border-t border-white/10
						py-6
						sm:flex-row
						sm:items-center
						sm:justify-between
					"
				>
					<p className="text-xs leading-6 text-white/45">
						{SITE_CONFIG.copyright}
					</p>

					<Link
						to="/contact"
						className="
							group
							inline-flex
							w-fit
							items-center
							gap-2
							text-xs
							font-bold
							uppercase
							tracking-[0.14em]
							text-[#FBAF01]
							transition-colors
							duration-300
							hover:text-white
						"
					>
						Let's Talk
						<ArrowUpRight
							aria-hidden="true"
							className="
								h-4 w-4
								transition-transform
								duration-300
								group-hover:-translate-y-1
								group-hover:translate-x-1
								motion-reduce:transform-none
							"
						/>
					</Link>
				</div>
			</div>
		</footer>
	);
}
