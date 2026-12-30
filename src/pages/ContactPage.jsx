import React from "react";

import {
	ArrowUpRight,
	ArrowRight,
	Instagram,
	Linkedin,
	Phone,
	Mail,
	MapPin,
	Globe,
	MessageCircle,
} from "lucide-react";

import { SITE_CONFIG } from "../data/siteConfig";
import { GENERAL_FAQS } from "../data/servicesData";

import { ConsultationForm } from "../components/FloatingContact";
import FaqAccordion from "../components/FaqAccordion";

/* =========================================================
   SOCIAL MEDIA LINKS
========================================================= */

const socials = [
	["Trimarga", SITE_CONFIG.socials.trimargaInstagramUrl, Instagram],
	["Triopath Careers", SITE_CONFIG.socials.triopathInstagramUrl, Instagram],
	["Triopath LinkedIn", SITE_CONFIG.socials.triopathLinkedInUrl, Linkedin],
	["Surya Muppiri", SITE_CONFIG.socials.founderInstagramUrl, Instagram],
];

/* =========================================================
   WHATSAPP CONFIGURATION
========================================================= */

const whatsappNumber = SITE_CONFIG.phoneDisplay.replace(/\D/g, "");

const whatsappMessage = encodeURIComponent(
	"Hi Trimarga, I would like to discuss my business requirements and your services.",
);

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

/* =========================================================
   CONTACT INFORMATION
========================================================= */

const contacts = [
	{
		title: "Phone",
		subtitle: "Call our team",
		value: SITE_CONFIG.phoneDisplay,
		href: SITE_CONFIG.phoneHref,
		icon: Phone,
		color: "#34D399",
		background: "rgba(52, 211, 153, 0.09)",
		border: "rgba(52, 211, 153, 0.22)",
		external: false,
	},
	{
		title: "Email",
		subtitle: "Direct mail",
		value: SITE_CONFIG.email,
		href: `mailto:${SITE_CONFIG.email}`,
		icon: Mail,
		color: "#60A5FA",
		background: "rgba(96, 165, 250, 0.09)",
		border: "rgba(96, 165, 250, 0.22)",
		external: false,
	},
	{
		title: "Location",
		subtitle: "Headquarters",
		value: "USA & INDIA",
		href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
			SITE_CONFIG.location,
		)}`,
		icon: MapPin,
		color: "#FB7185",
		background: "rgba(251, 113, 133, 0.09)",
		border: "rgba(251, 113, 133, 0.22)",
		external: true,
	},
	{
		title: "Website",
		subtitle: "Visit our website",
		value: "Triopath Careers",
		href: SITE_CONFIG.websiteUrl,
		icon: Globe,
		color: "#FBAF01",
		background: "rgba(251, 175, 1, 0.09)",
		border: "rgba(251, 175, 1, 0.25)",
		external: true,
	},
];

/* =========================================================
   INDIVIDUAL CONTACT CARD
========================================================= */

function ContactCard({ contact }) {
	const {
		title,
		subtitle,
		value,
		href,
		icon: Icon,
		color,
		background,
		border,
		external,
	} = contact;

	return (
		<a
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
			aria-label={`${title}: ${value}`}
			style={{
				"--contact-color": color,
				"--contact-bg": background,
				"--contact-border": border,
			}}
			className="
				group relative isolate
				flex h-full min-w-0
				items-center gap-2
				overflow-hidden
				rounded-2xl
				border border-[color:var(--contact-border)]
				bg-[#110F0C]
				px-1 py-2
				transition-all duration-500
				ease-[cubic-bezier(0.22,1,0.36,1)]
				hover:border-[color:var(--contact-color)]
				motion-safe:hover:-translate-y-1
				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-4
				focus-visible:outline-[color:var(--contact-color)]
				
			"
		>
			{/* Subtle Background Glow */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute -right-12 -top-12
					-z-10 h-32 w-32
					rounded-full
					opacity-0 blur-2xl
					transition-opacity duration-500
					group-hover:opacity-100
				"
				style={{
					backgroundColor: background,
				}}
			/>

			{/* Contact Icon */}

			<span
				style={{
					backgroundColor: background,
					color,
				}}
				className="
					grid h-11 w-11
					shrink-0 place-items-center
					rounded-xl
					transition-transform duration-500
					ease-[cubic-bezier(0.22,1,0.36,1)]
					motion-safe:group-hover:scale-110
					sm:h-12 sm:w-12
					lg:h-10 lg:w-10
					xl:h-12 xl:w-12
				"
			>
				<Icon
					aria-hidden="true"
					strokeWidth={1.8}
					className="h-[18px] w-[18px]"
				/>
			</span>

			{/* Contact Information */}

			<div className="min-w-0 flex-1">
				<h3
					className="
						text-[15px] font-semibold
						leading-tight tracking-tight
						text-white
						transition-colors duration-300
						group-hover:text-[color:var(--contact-color)]
						sm:text-base
					"
				>
					{title}
				</h3>

				<p className="mt-1 text-xs leading-4 text-white/50">{subtitle}</p>

				<div className="mt-1.5 flex min-w-0 items-center gap-1">
					<span
						className="
							min-w-0
							text-[12px] font-medium
							leading-[1.5]
							text-white/85
							[overflow-wrap:anywhere]
							sm:text-[13px]
							lg:text-[12px]
							xl:text-[13px]
						"
					>
						{value}
					</span>

					{title === "Website" && (
						<ArrowUpRight
							aria-hidden="true"
							className="
								h-3.5 w-3.5 shrink-0
								text-[#FBAF01]
								transition-transform duration-300
								group-hover:-translate-y-0.5
								group-hover:translate-x-0.5
							"
						/>
					)}
				</div>
			</div>
		</a>
	);
}

/* =========================================================
   WHATSAPP CONTACT BANNER
========================================================= */

function WhatsAppBanner() {
	return (
		<a
			href={whatsappUrl}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Chat with Trimarga on WhatsApp"
			className="
				group relative isolate
				flex w-full
				items-center justify-between
				gap-3 overflow-hidden
				rounded-2xl
				border border-emerald-300/20
				bg-gradient-to-r
				from-[#059669]
				via-[#078568]
				to-[#0F766E]
				px-4 py-3
				text-white
				shadow-[0_8px_30px_rgba(5,150,105,0.13)]
				transition-all duration-500
				ease-[cubic-bezier(0.22,1,0.36,1)]
				hover:border-emerald-200/40
				hover:shadow-[0_12px_35px_rgba(5,150,105,0.25)]
				motion-safe:hover:-translate-y-1
				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-4
				focus-visible:outline-emerald-400
				sm:px-5 sm:py-6
			"
		>
			{/* Background Glow */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute -left-10 -top-20
					-z-10 h-48 w-48
					rounded-full
					bg-emerald-300/20
					blur-3xl
				"
			/>

			{/* Hover Light Sweep */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute inset-0
					-z-10
					-translate-x-full
					bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.14)_50%,transparent_65%)]
					transition-transform
					duration-700
					ease-[cubic-bezier(0.22,1,0.36,1)]
					motion-safe:group-hover:translate-x-[20%]
				"
			/>

			{/* WhatsApp Icon and Information */}

			<div className="flex min-w-0 items-center gap-3 sm:gap-4">
				<span
					className="
						grid h-11 w-11
						shrink-0 place-items-center
						rounded-xl
						border border-white/15
						bg-white/15
						transition-all duration-300
						group-hover:bg-white/25
						motion-safe:group-hover:scale-105
						sm:h-12 sm:w-12
					"
				>
					<MessageCircle
						aria-hidden="true"
						strokeWidth={1.8}
						className="h-6 w-6"
					/>
				</span>

				<div className="min-w-0">
					<h3
						className="
							text-sm font-bold
							leading-tight tracking-tight
							text-white
							sm:text-base
							xl:text-[17px]
						"
					>
						Chat on WhatsApp
					</h3>

					<p className="mt-1 text-[12px] leading-relaxed text-white/85 sm:text-[13px]">
						Connect directly with our team
					</p>
				</div>
			</div>

			{/* Chat Now Button */}

			<span
				className="
					inline-flex shrink-0
					items-center justify-center
					gap-2 rounded-full
					border border-white/10
					bg-white/15
					px-3 py-2.5
					text-[11px] font-bold
					uppercase tracking-wide
					text-white
					transition-all duration-300
					group-hover:bg-white
					group-hover:text-[#047857]
					sm:px-4 sm:text-xs
				"
			>
				<span className="hidden min-[380px]:inline">Chat Now</span>

				<ArrowRight
					aria-hidden="true"
					className="
						h-4 w-4
						transition-transform duration-300
						group-hover:translate-x-1
						motion-reduce:transform-none
					"
				/>
			</span>
		</a>
	);
}

/* =========================================================
   SOCIAL MEDIA CARD
========================================================= */

function SocialMediaCard() {
	return (
		<section
			aria-labelledby="contact-social-heading"
			className="
        relative isolate
        overflow-hidden
        rounded-2xl
        border border-white/10
        bg-[#110F0C]
        px-4
        pt-5 pb-5
        text-center
        sm:px-6
    "
		>
			{/* Subtle Golden Glow */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute -top-32 left-1/2
					-z-10 h-64 w-64
					-translate-x-1/2
					rounded-full
					bg-[#FBAF01]/[0.05]
					blur-3xl
				"
			/>

			<h2
				id="contact-social-heading"
				className="
					font-serif
					text-2xl font-bold
					tracking-tight text-white
				"
			>
				Connect With Us
			</h2>

			<p className="mt-2 text-sm leading-relaxed text-white/55">
				Follow our official social media profiles
			</p>

			{/* Social Media Profiles */}

			<div
				className="
        mt-3 grid
        grid-cols-2
        gap-x-2 gap-y-4
        min-[420px]:grid-cols-4
    "
			>
				{socials.map(([name, url, Icon]) => (
					<a
						key={name}
						href={url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`Visit ${name}`}
						className="
							group flex min-w-0
							flex-col items-center
							gap-1.5 text-center
							focus-visible:outline
							focus-visible:outline-2
							focus-visible:outline-offset-4
							focus-visible:outline-[#FBAF01]
						"
					>
						<span
							className="
								grid h-10 w-10
								place-items-center
								rounded-full
								border border-[#FBAF01]/35
								bg-[#FBAF01]/[0.07]
								text-[#FBAF01]
								transition-all duration-500
								ease-[cubic-bezier(0.22,1,0.36,1)]
								group-hover:border-[#FBAF01]
								group-hover:bg-[#FBAF01]
								group-hover:text-[#0A0907]
								group-hover:shadow-[0_8px_25px_rgba(251,175,1,0.18)]
								motion-safe:group-hover:-translate-y-1
							"
						>
							<Icon
								className="
									h-[22px] w-[22px]
									transition-transform duration-300
									group-hover:scale-110
								"
								strokeWidth={1.8}
								aria-hidden="true"
							/>
						</span>

						<span
							className="
								max-w-full break-words
								text-xs font-medium
								leading-5 text-white/75
								transition-colors duration-300
								group-hover:text-[#FBAF01]
							"
						>
							{name}
						</span>
					</a>
				))}
			</div>
		</section>
	);
}

/* =========================================================
   CONTACT PAGE
========================================================= */

export default function ContactPage() {
	return (
		<div className="text-white">
			<section className="border-b border-white/15 py-12 sm:py-16 lg:py-20">
				<div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
					{/* =============================================
					    PAGE HEADER
					============================================= */}

					<header className="mb-8 sm:mb-10 lg:mb-12">
						<div className="flex items-center gap-3">
							<span className="h-px w-8 bg-[#FBAF01]" />

							<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
								Contact Trimarga
							</span>
						</div>

						<h1
							className="
								mt-4 font-serif
								text-3xl font-bold
								leading-tight tracking-tight
								text-white
								sm:text-4xl
								lg:text-5xl
							"
						>
							Tell us about your business. We will do the rest.
						</h1>

						<p
							className="
								mt-4 max-w-5xl
								text-base leading-relaxed
								text-white/80
							"
						>
							Share your business requirements, choose a preferred consultation
							time and connect with our team. We will help you understand the
							next steps, the right strategy and the estimated cost.
						</p>
					</header>

					{/* =============================================
					    CONTACT INFORMATION AND FAQ
					============================================= */}

					<div
						className="
							grid grid-cols-1
							items-start
							gap-4
							sm:gap-4
							lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]
							lg:gap-8
							xl:gap-6
						"
					>
						{/* =========================================
						    LEFT SIDE
						========================================= */}

						<div className="min-w-0 space-y-3">
							{/* Four Individual Contact Cards */}

							<div
								className="
									grid grid-cols-1
									gap-2
									min-[540px]:grid-cols-2
									
								"
							>
								{contacts.map((contact) => (
									<ContactCard key={contact.title} contact={contact} />
								))}
							</div>

							{/* WhatsApp Banner */}

							<WhatsAppBanner />

							{/* Social Media */}

							<SocialMediaCard />
						</div>

						{/* =========================================
						    RIGHT SIDE — FAQ
						========================================= */}

						<section className="w-full min-w-0">
							<h2
								className="
									mb-5 font-serif
									text-xl font-bold
									leading-tight tracking-tight
									text-white
									sm:text-2xl
									lg:text-[28px]
								"
							>
								Frequently asked questions
							</h2>

							<div className="w-full min-w-0">
								<FaqAccordion items={GENERAL_FAQS} />
							</div>
						</section>
					</div>

					{/* =============================================
					    FULL WIDTH CONSULTATION FORM
					========================================= */}

					<div
						id="consultation"
						className="
							mt-10 w-full min-w-0
							scroll-mt-28
							sm:mt-12
							lg:mt-14
						"
					>
						<ConsultationForm />
					</div>
				</div>
			</section>
		</div>
	);
}
