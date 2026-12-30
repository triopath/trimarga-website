import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CircularGallery({
	children,
	bend = 12,
	scrollEase = 0.1,
	gap = 0.22,
}) {
	const containerRef = useRef(null);
	const cardsRef = useRef([]);
	const [activeIndex, setActiveIndex] = useState(0);

	const items = React.Children.toArray(children);
	const count = items.length;

	const position = useRef(0);
	const target = useRef(0);
	const animationRef = useRef(null);

	const dragging = useRef(false);
	const startX = useRef(0);
	const startPosition = useRef(0);
	const hasMoved = useRef(false);
	const cardSpacing = useRef(1);

	const copies = count > 1 ? Math.ceil(6 / count) : 1;

	const cards = Array.from(
		{ length: count * copies },
		(_, index) => items[index % count],
	);

	const total = cards.length;

	useEffect(() => {
		const container = containerRef.current;

		if (!container || count < 2) return;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		let cardWidth = 0;
		let cardHeight = 0;
		let rotation = 0;
		let curve = 0;

		const measure = () => {
			const firstCard = cardsRef.current[0];

			if (!firstCard) return;

			const width = container.clientWidth;
			const mobile = width < 640;

			cardWidth = firstCard.offsetWidth;

			cardHeight = Math.max(
				...cardsRef.current.filter(Boolean).map((card) => card.offsetHeight),
			);

			const spacing = cardWidth * (mobile ? 0.09 : gap);

			cardSpacing.current = cardWidth + spacing;

			rotation = Math.min(
				mobile ? 8 : bend,
				Math.atan((1.45 * spacing) / Math.max(cardHeight, 1)) * (180 / Math.PI),
			);

			curve = (cardSpacing.current * Math.tan((rotation * Math.PI) / 180)) / 2;

			container.style.height = `${
				cardHeight + curve * (mobile ? 1.2 : 2.5) + cardWidth * 0.15 + 24
			}px`;
		};

		const renderCards = () => {
			cardsRef.current.forEach((card, index) => {
				if (!card) return;

				let distance = index - position.current;

				distance =
					((((distance + total / 2) % total) + total) % total) - total / 2;

				const x = distance * cardSpacing.current;

				const y = distance * distance * curve;

				const rotate = distance * rotation;

				const scale = Math.max(0.88, 1 - Math.abs(distance) * 0.035);

				card.style.transform = `
          translate(-50%, -50%)
          translate3d(${x}px, ${y}px, 0)
          rotate(${rotate}deg)
          scale(${scale})
        `;

				card.style.zIndex = `${100 - Math.round(Math.abs(distance) * 10)}`;

				card.style.visibility = Math.abs(distance) > 2.6 ? "hidden" : "visible";

				card.inert = Math.abs(distance) >= 0.5;
			});
		};

		const animate = () => {
			if (!dragging.current) {
				const difference = target.current - position.current;

				if (reducedMotion.matches || Math.abs(difference) < 0.001) {
					position.current = target.current;
				} else {
					position.current += difference * scrollEase;
				}
			}

			renderCards();

			const current = ((Math.round(position.current) % count) + count) % count;

			setActiveIndex((previous) => (previous === current ? previous : current));

			if (
				dragging.current ||
				Math.abs(target.current - position.current) > 0.001
			) {
				animationRef.current = requestAnimationFrame(animate);
			} else {
				animationRef.current = null;
			}
		};

		const startAnimation = () => {
			if (animationRef.current === null) {
				animationRef.current = requestAnimationFrame(animate);
			}
		};

		const handlePointerDown = (event) => {
			if (!event.isPrimary || event.button !== 0) return;

			dragging.current = true;
			hasMoved.current = false;

			startX.current = event.clientX;
			startPosition.current = position.current;

			startAnimation();
		};

		const handlePointerMove = (event) => {
			if (!dragging.current) return;

			const delta = event.clientX - startX.current;

			if (Math.abs(delta) > 7 && !hasMoved.current) {
				hasMoved.current = true;

				container.setPointerCapture(event.pointerId);
			}

			if (!hasMoved.current) return;

			position.current = startPosition.current - delta / cardSpacing.current;
		};

		const handlePointerUp = () => {
			if (!dragging.current) return;

			dragging.current = false;

			const difference = position.current - startPosition.current;

			if (Math.abs(difference) > 0.12) {
				target.current = Math.round(
					position.current + Math.sign(difference) * 0.38,
				);
			} else {
				target.current = Math.round(position.current);
			}

			startAnimation();
		};

		const handleClick = (event) => {
			if (hasMoved.current && event.detail !== 0) {
				event.preventDefault();
				event.stopPropagation();

				hasMoved.current = false;
				return;
			}

			// Clicking a neighbouring card brings it to the centre.
			if (event.target === container) {
				const rect = container.getBoundingClientRect();

				const x = event.clientX - rect.left - rect.width / 2;

				if (Math.abs(x) > cardWidth / 2) {
					target.current += Math.sign(x);
					startAnimation();
				}
			}
		};

		let wheelTimeout = null;

		const handleWheel = (event) => {
			const horizontal = event.shiftKey
				? event.deltaY || event.deltaX
				: event.deltaX;

			if (
				event.ctrlKey ||
				(!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY))
			) {
				return;
			}

			if (Math.abs(horizontal) < 5) return;

			event.preventDefault();

			if (wheelTimeout) return;

			target.current += Math.sign(horizontal);

			startAnimation();

			wheelTimeout = setTimeout(() => {
				wheelTimeout = null;
			}, 350);
		};

		const handleKeyboard = (event) => {
			if (event.key === "ArrowRight") {
				event.preventDefault();

				target.current += 1;
				startAnimation();
			}

			if (event.key === "ArrowLeft") {
				event.preventDefault();

				target.current -= 1;
				startAnimation();
			}
		};

		const preventDrag = (event) => {
			event.preventDefault();
		};

		const handleNavigate = (event) => {
			target.current += event.detail;
			startAnimation();
		};

		const resizeObserver = new ResizeObserver(() => {
			measure();
			renderCards();
		});

		resizeObserver.observe(container);

		cardsRef.current.forEach((card) => {
			if (card) resizeObserver.observe(card);
		});

		measure();
		renderCards();

		container.addEventListener("pointerdown", handlePointerDown);

		container.addEventListener("pointermove", handlePointerMove);

		window.addEventListener("pointerup", handlePointerUp);

		window.addEventListener("pointercancel", handlePointerUp);

		container.addEventListener("click", handleClick, true);

		container.addEventListener("dragstart", preventDrag);

		container.addEventListener("wheel", handleWheel, {
			passive: false,
		});

		container.addEventListener("keydown", handleKeyboard);

		container.addEventListener("galleryNavigate", handleNavigate);

		return () => {
			resizeObserver.disconnect();

			cancelAnimationFrame(animationRef.current);

			animationRef.current = null;

			clearTimeout(wheelTimeout);

			container.removeEventListener("pointerdown", handlePointerDown);

			container.removeEventListener("pointermove", handlePointerMove);

			window.removeEventListener("pointerup", handlePointerUp);

			window.removeEventListener("pointercancel", handlePointerUp);

			container.removeEventListener("click", handleClick, true);

			container.removeEventListener("dragstart", preventDrag);

			container.removeEventListener("wheel", handleWheel);

			container.removeEventListener("keydown", handleKeyboard);

			container.removeEventListener("galleryNavigate", handleNavigate);
		};
	}, [count, total, bend, scrollEase, gap]);

	const navigate = (direction) => {
		containerRef.current?.dispatchEvent(
			new CustomEvent("galleryNavigate", {
				detail: direction,
			}),
		);
	};

	if (!count) return null;

	if (count === 1) {
		return <div className="mx-auto mt-6 max-w-md">{items}</div>;
	}

	return (
		<div
			className="relative mt-5 w-full min-w-0 sm:mt-6"
			role="region"
			aria-label="Website demo gallery"
			aria-roledescription="carousel"
		>
			{/* CIRCULAR GALLERY */}

			<div
				ref={containerRef}
				tabIndex={0}
				className="
          relative w-full
          overflow-hidden
          cursor-grab
          select-none
          active:cursor-grabbing
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-[#FBAF01]
        "
				style={{
					touchAction: "pan-y pinch-zoom",
					maskImage:
						"linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
					WebkitMaskImage:
						"linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
				}}
			>
				{cards.map((item, index) => (
					<div
						key={index}
						ref={(element) => {
							cardsRef.current[index] = element;
						}}
						className="
              absolute left-1/2 top-1/2
              min-w-0
              w-[74%]
              sm:w-[46%]
              lg:w-[28%]
              will-change-transform
              [&>*]:w-full
              [&>*]:min-w-0
            "
						style={{
							transformOrigin: "center center",
						}}
						role="group"
						aria-roledescription="slide"
						aria-label={`${(index % count) + 1} of ${count}`}
					>
						{item}
					</div>
				))}
			</div>

			{/* NAVIGATION CONTROLS */}

			<div className="mt-3 flex items-center justify-center gap-5">
				<button
					type="button"
					onClick={() => navigate(-1)}
					aria-label="Previous demo"
					className="
            group grid h-11 w-11 gap-5
            place-items-center rounded-full
            border border-[#FBAF01]/40
            text-[#FBAF01]
            transition-all duration-300
            hover:border-[#FBAF01]
            hover:bg-[#FBAF01]
            hover:text-[#0A0907]
            active:scale-95
          "
				>
					<ArrowLeft
						className="h-4 w-4 transition-transform duration-300
            group-hover:-translate-x-0.5"
					/>
				</button>

				{/* CURRENT CARD NUMBER */}

				{/* <div
          aria-live="polite"
          className="flex items-center gap-2 text-xs font-semibold"
        >
          <span className="text-[#FBAF01]">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>

          <span className="text-white/30">/</span>

          <span className="text-white/50">
            {String(count).padStart(2, "0")}
          </span>
        </div> */}

				<button
					type="button"
					onClick={() => navigate(1)}
					aria-label="Next demo"
					className="
            group grid h-11 w-11
            place-items-center rounded-full
            border border-[#FBAF01]/40
            text-[#FBAF01]
            transition-all duration-300
            hover:border-[#FBAF01]
            hover:bg-[#FBAF01]
            hover:text-[#0A0907]
            active:scale-95
          "
				>
					<ArrowRight
						className="h-4 w-4 transition-transform duration-300
            group-hover:translate-x-0.5"
					/>
				</button>
			</div>
		</div>
	);
}
