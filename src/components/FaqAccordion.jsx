import React, { useState } from "react";

export default function FaqAccordion({ items }) {
	const [openIndex, setOpenIndex] = useState(0);

	return (
		<div className="mb-2 rounded-xl border-t border-white/15">
			{items.map((item, idx) => {
				const isOpen = openIndex === idx;

				return (
					<div
						key={idx}
						className={`
							rounded-xl border-b border-white/15
							transition-colors duration-300
							${isOpen ? "bg-white/[0.02]" : "hover:bg-white/[0.015]"}
						`}
					>
						{/* FAQ Question */}

						<button
							type="button"
							onClick={() => setOpenIndex(isOpen ? -1 : idx)}
							className="
								group flex w-full
								items-center justify-between
								gap-4 px-2 py-4
								text-left
								cursor-pointer
							"
							aria-expanded={isOpen}
						>
							<span className="flex items-baseline gap-3">
								{/* Question Number */}

								<span
									className={`
										shrink-0 font-mono
										text-[10px]
										transition-colors duration-300
										${isOpen ? "text-[#FBAF01]" : "text-white/30"}
									`}
								>
									{String(idx + 1).padStart(2, "0")}
								</span>

								{/* Question Text */}

								<span
									className={`
										text-[13px] font-semibold
										leading-5 sm:text-[15px]
										transition-colors duration-300
										${isOpen ? "text-[#FBAF01]" : "text-white group-hover:text-[#FBAF01]"}
									`}
								>
									{item.q}
								</span>
							</span>

							{/* Plus and Close Icon */}

							<span
								className={`
									relative grid h-6 w-6
									shrink-0 place-items-center
									rounded-lg border
									transition-colors duration-300
									${
										isOpen
											? "border-[#FBAF01] bg-[#FBAF01]/10"
											: "border-white/20 group-hover:border-[#FBAF01]"
									}
								`}
								aria-hidden="true"
							>
								<span className={`faq-sign ${isOpen ? "is-open" : ""}`}>
									<span className="absolute left-1/2 top-1/2 block h-[1.5px] w-2.5 -translate-x-1/2 -translate-y-1/2 bg-[#FBAF01]" />

									<span className="absolute left-1/2 top-1/2 block h-2.5 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-[#FBAF01]" />
								</span>
							</span>
						</button>

						{/* FAQ Answer */}

						<div className={`faq-panel ${isOpen ? "is-open" : ""}`}>
							<div>
								<p
									className="
										pb-4 pl-2 pr-8
										text-[12px]
										leading-relaxed
										text-white/75
										sm:text-[14px]
									"
								>
									{item.a}
								</p>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
