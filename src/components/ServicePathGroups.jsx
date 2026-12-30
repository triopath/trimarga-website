import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SERVICES_LIST } from "../data/servicesData";
import { groupByPath } from "../data/paths";

import ScrollCard from "./ScrollCard";

/* =========================================
   SCROLL ANIMATION DIRECTIONS
========================================= */

const CARD_DIRECTIONS = ["left", "bottom", "right"];

/* =========================================
   ORIGINAL LIQUID CORNER WAVE
========================================= */

function CornerWave() {
	return (
		<div aria-hidden="true" className="tm-liquid-background">
			{/* Secondary wave */}

			<svg
				className="tm-liquid-wave tm-liquid-wave-back"
				viewBox="0 0 500 500"
				preserveAspectRatio="none"
			>
				<path
					fill="currentColor"
					d="
						M0 0
						C20 65 5 100 8 145
						C12 210 55 260 125 275
						C180 287 225 265 280 292
						C350 325 420 420 500 500
						L500 0 Z
					"
				/>
			</svg>

			{/* Primary wave */}

			<svg
				className="tm-liquid-wave tm-liquid-wave-front"
				viewBox="0 0 500 500"
				preserveAspectRatio="none"
			>
				<path
					fill="currentColor"
					d="
						M0 0
						C25 65 8 105 10 155
						C14 225 62 264 130 274
						C195 284 228 262 286 292
						C355 330 430 425 500 500
						L500 0 Z
					"
				/>
			</svg>
		</div>
	);
}

/* =========================================
   SERVICE PATH GROUPS
========================================= */

export default function ServicePathGroups({
	headingLevel: Heading = "h3",
	cardHeadingLevel: CardHeading = "h4",
	showConsultation = true,
	ctaLabel = "Explore service",
}) {
	const groups = groupByPath(SERVICES_LIST);

	return (
		<div className="space-y-8">
			{/* =========================================
			    SERVICES HEADING
			========================================= */}

			<div className="tm-hero-reveal flex items-center gap-3">
				<span className="h-px w-8 bg-[#FBAF01]" />

				<span className="text-2xl text-[#FBAF01]">Services</span>
			</div>

			{/* =========================================
			    THREE SERVICE CATEGORIES

			    01 — GET FOUND
			    02 — LOOK TRUSTED
			    03 — GET MORE CUSTOMERS
			========================================= */}

			{groups.map(({ path, services }) => (
				<section
					key={path.key}
					aria-labelledby={`path-${path.key}`}
					style={{
						"--card-hue": path.hue,
						"--card-rgb": path.rgb,
					}}
				>
					{/* =========================================
					    CATEGORY HEADING
					========================================= */}

					<div
						className="
							path-band
							flex
							flex-wrap
							items-baseline
							gap-x-6
							gap-y-3
							pb-5
						"
						data-reveal
					>
						{/* Category number */}

						<span
							className="
								font-display
								text-[clamp(2.2rem,5vw,3.2rem)]
								font-semibold
								leading-none
							"
							style={{ color: path.hue }}
						>
							{path.num}
						</span>

						{/* Category title and description */}

						<div className="min-w-[min(14rem,100%)] flex-1">
							<Heading
								id={`path-${path.key}`}
								className="
									font-display
									text-[clamp(1.4rem,2.6vw,1.9rem)]
									font-semibold
									leading-tight
									text-white
								"
							>
								{path.label}
							</Heading>

							<p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">
								{path.promise}
							</p>
						</div>

						{/* Total service count */}

						<span
							className="
								font-mono
								text-xs
								uppercase
								tracking-[0.16em]
								text-white/60
							"
						>
							{String(services.length).padStart(2, "0")}{" "}
							{services.length === 1 ? "service" : "services"}
						</span>
					</div>

					{/* =========================================
					    ANIMATED SERVICE CARDS

					    First card  — LEFT
					    Second card — BOTTOM
					    Third card  — RIGHT

					    Repeats for remaining cards
					========================================= */}

					<div
						className="
							scroll-card-grid
							mt-4
							grid
							grid-cols-1
							gap-4
							sm:grid-cols-2
							lg:grid-cols-3
						"
					>
						{services.map((service, index) => (
							<ScrollCard
								key={service.id}
								direction={CARD_DIRECTIONS[index % 3]}
								duration={1000}
								delay={0}
								className="flex h-full min-w-0 flex-col"
							>
								{/* =========================================
								    ORIGINAL LIQUID CARD
								========================================= */}

								<Link
									to={`/services/${service.slug}`}
									style={{
										"--wave-color": path.hue,
									}}
									className="
										tm-liquid-card
										group
										relative
										isolate
										flex
										h-full
										min-w-0
										flex-1
										flex-col
										overflow-hidden

										rounded-xl
										border border-white/20
										bg-[#110F0C]

										p-5
										sm:p-6

										focus-visible:outline
										focus-visible:outline-2
										focus-visible:outline-offset-4
										focus-visible:outline-[color:var(--card-hue)]
									"
								>
									{/* Original wave background */}

									<CornerWave />

									{/* =========================================
									    CARD CONTENT
									========================================= */}

									<div className="relative z-10 flex flex-1 flex-col">
										{/* Service category */}

										<div className="flex min-h-8 items-start pr-[30%]">
											<span
												className="
													tm-liquid-text
													text-[11px]
													font-semibold
													uppercase
													leading-5
													tracking-wider
													text-white/70
												"
											>
												{service.category}
											</span>
										</div>

										{/* Service title */}

										<CardHeading
											className="
												tm-liquid-title
												mt-4
												text-lg
												font-bold
												leading-snug
												text-white
											"
										>
											{service.title}
										</CardHeading>

										{/* Service description */}

										<p
											className="
												tm-liquid-description
												mb-6
												mt-3
												text-sm
												leading-relaxed
												text-white/75
											"
										>
											{service.shortDesc}
										</p>

										{/* =========================================
										    CARD CTA
										========================================= */}

										<div
											className="
												tm-liquid-list
												mt-auto
												border-t
												border-white/15
												pt-4
											"
										>
											<span
												className="
													tm-liquid-cta
													flex
													items-center
													justify-between
													gap-3
													text-xs
													font-bold
													uppercase
													tracking-wider
												"
											>
												{ctaLabel}

												<ArrowUpRight
													aria-hidden="true"
													className="
														nudge
														h-4
														w-4
														shrink-0
													"
												/>
											</span>
										</div>
									</div>

									{/* =========================================
									    SERVICE NUMBER — TOP RIGHT
									========================================= */}

									<span
										className="
											tm-liquid-number
											absolute
											right-3
											top-3
											z-10

											rounded-full
											border border-black/30
											px-3 py-1

											font-mono
											text-xs
											font-bold
											text-[#0A0907]
										"
										style={{
											backgroundColor: path.hue,
										}}
									>
										{service.num}
									</span>
								</Link>
							</ScrollCard>
						))}
					</div>
				</section>
			))}

			{/* =========================================
			    CONSULTATION CTA
			========================================= */}

			{showConsultation && (
				<Link
					to="/contact"
					className="
						spot
						group
						flex
						flex-col
						justify-between
						gap-6

						border border-[#FBAF01]
						bg-[#FBAF01]
						p-8

						text-[#0A0907]

						transition-colors
						hover:bg-[#FFC73D]

						sm:flex-row
						sm:items-center
					"
					data-reveal
				>
					<div>
						<span
							className="
								font-mono
								text-xs
								font-extrabold
								uppercase
								tracking-widest
							"
						>
							Not sure which path you need?
						</span>

						<p
							className="
								mt-3
								max-w-xl
								font-display
								text-[clamp(1.3rem,2.4vw,1.7rem)]
								font-semibold
								leading-snug
							"
						>
							Tell us about your business and budget.
						</p>

						<p
							className="
								mt-2
								max-w-xl
								text-sm
								font-medium
								leading-relaxed
								text-[#0A0907]/80
							"
						>
							We will recommend the right starting step, with zero obligation.
						</p>
					</div>

					<span
						className="
							inline-flex
							shrink-0
							items-center
							gap-2
							text-xs
							font-extrabold
							uppercase
							tracking-wider
						"
					>
						Get a free consultation
						<ArrowRight className="nudge h-4 w-4" aria-hidden="true" />
					</span>
				</Link>
			)}
		</div>
	);
}
