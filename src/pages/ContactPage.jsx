import React from "react";

import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";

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
   CONTACT DETAILS
========================================================= */

const contacts = [
	["Phone / WhatsApp", SITE_CONFIG.phoneDisplay, SITE_CONFIG.phoneHref],
	["Email", SITE_CONFIG.email, `mailto:${SITE_CONFIG.email}`],
	["Website", SITE_CONFIG.websiteUrl, SITE_CONFIG.websiteUrl, true],
];

/* =========================================================
   CONTACT PAGE
========================================================= */

export default function ContactPage() {
	return (
		<div className="text-white">
			<section className="border-b border-white/15 py-12 sm:py-16 lg:py-20">
				<div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
					{/* =================================================
					    1. FULL WIDTH HEADING
					================================================= */}

					<header className="mb-8 sm:mb-10 lg:mb-12">
						<span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBAF01]">
							Contact Trimarga
						</span>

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
								sm:text-md
							"
						>
							Share your business requirements, choose a preferred consultation
							time and connect with our team. We will help you understand the
							next steps, the right strategy and the estimated cost.
						</p>
					</header>

					{/* =================================================
					    2. CONTACT DETAILS AND FAQ SECTION
					================================================= */}

					<div
						className="
							flex flex-col
							items-start
							gap-8
							sm:gap-10
							lg:flex-row
							lg:gap-12
						"
					>
						{/* =============================================
						    LEFT SIDE — CONTACT AND SOCIAL CARDS
						============================================= */}

						<div className="w-full min-w-0 space-y-6 lg:w-[42%] lg:shrink-0">
							{/* Contact Information Card */}

							<dl
								className="
									divide-y divide-white/10
									border border-white/15
									bg-[#110F0C] rounded-md
								"
							>
								{contacts.map(([label, value, href, external]) => (
									<div key={label} className="px-5 py-2 sm:px-6  ">
										<dt
											className="
													text-[11px] font-bold
													uppercase tracking-[0.16em]
													text-[#FBAF01]
												"
										>
											{label}
										</dt>

										<dd className="mt-1.5">
											<a
												href={href}
												target={external ? "_blank" : undefined}
												rel={external ? "noopener noreferrer" : undefined}
												className="
														inline-flex max-w-full
														items-center gap-1
														text-base font-bold
														text-white
														transition-colors
														duration-300
														hover:text-[#FBAF01]
													"
											>
												<span className="min-w-0 break-all">{value}</span>

												{external && (
													<ArrowUpRight
														className="h-4 w-4 shrink-0"
														aria-hidden="true"
													/>
												)}
											</a>
										</dd>
									</div>
								))}
							</dl>

							{/* =========================================
							    SOCIAL MEDIA CARD
							========================================= */}

							<section
								className="
									border border-white/15
									bg-[#110F0C]
									p-4 text-center
									sm:px-8 rounded-md
								"
							>
								<h2 className="font-serif text-2xl font-bold text-white">
									Connect With Us
								</h2>

								<p className="mt-2 text-sm text-white/55">
									Follow our official social media profiles
								</p>

								{/* Social Media Icons */}

								<div
									className="
										mt-8 grid
										grid-cols-2
										gap-x-4 gap-y-8
										sm:grid-cols-4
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
												gap-3 text-center
												focus-visible:outline
												focus-visible:outline-2
												focus-visible:outline-offset-4
												focus-visible:outline-[#FBAF01]
											"
										>
											{/* Icon */}

											<span
												className="
													grid h-14 w-14
													place-items-center
													rounded-full
													border border-[#FBAF01]/40
													bg-[#FBAF01]/10
													text-[#FBAF01]
													transition-all duration-300
													group-hover:border-[#FBAF01]
													group-hover:bg-[#FBAF01]
													group-hover:text-[#0A0907]
													motion-safe:group-hover:-translate-y-1
												"
											>
												<Icon className="h-7 w-7" aria-hidden="true" />
											</span>

											{/* Social Media Name */}

											<span
												className="
													max-w-full break-words
													text-xs font-semibold
													leading-5 text-white/80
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
						</div>

						{/* =============================================
						    RIGHT SIDE — FREQUENTLY ASKED QUESTIONS
						============================================= */}

						<section className="w-full min-w-0 lg:flex-1">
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

					{/* =================================================
					    3. FULL WIDTH CONSULTATION FORM
					================================================= */}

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
