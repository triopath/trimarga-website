// import React, { useEffect, useRef, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
// import TrimargaLogo from "./TrimargaLogo";
// import { SITE_CONFIG } from "../data/siteConfig";
// import { SERVICES_LIST } from "../data/servicesData";

// /* =========================================================
//    NAVIGATION LINKS
// ========================================================= */

// const NAV_LINKS = [
// 	{
// 		to: "/",
// 		label: "Home",
// 		end: true,
// 	},
// 	{
// 		to: "/services",
// 		label: "Services",
// 	},
// 	{
// 		to: "/work",
// 		label: "Client work",
// 	},
// 	{
// 		to: "/about",
// 		label: "Who we are",
// 	},
// 	{
// 		to: "/contact",
// 		label: "Contact Us",
// 	},
// ];

// /* =========================================================
//    LIQUID FILL CONSULTATION BUTTON
// ========================================================= */

// function ConsultationButton({ mobile = false, onClick }) {
// 	return (
// 		<button
// 			type="button"
// 			aria-haspopup="dialog"
// 			onClick={() => {
// 				onClick?.();
// 				window.dispatchEvent(new Event("openContactForm"));
// 			}}
// 			className={`
//     group/consult
//     relative isolate inline-flex
//     items-center justify-center
//     overflow-hidden
//     border border-[#FBAF01]
//     rounded-md
//     bg-transparent
//     text-center text-xs font-extrabold
//     uppercase tracking-[0.12em]
//     text-white
//     outline-none
//     transition-shadow duration-300
//     hover:shadow-[0_8px_28px_rgba(251,175,1,0.18)]
//     focus-visible:ring-2
//     focus-visible:ring-[#FBAF01]
//     focus-visible:ring-offset-4
//     focus-visible:ring-offset-[#0A0907]
//     ${mobile ? "w-full px-6 py-3.5" : "shrink-0 whitespace-nowrap px-6 py-3"}
//   `}
// 		>
// 			{/* LIQUID BACKGROUND */}

// 			<span
// 				aria-hidden="true"
// 				className="
//           pointer-events-none
//           absolute -left-[10%] bottom-0
//           h-[160%] w-[120%]
//           translate-y-full
//           rounded-t-[50%]
//           bg-[#FBAF01]
//           transition-transform
//           duration-[650ms]
//           ease-[cubic-bezier(0.22,1,0.36,1)]
//           group-hover/consult:translate-y-0
//           group-focus-visible/consult:translate-y-0
//           group-active/consult:translate-y-0
//           motion-reduce:transition-none
//         "
// 			/>

// 			{/* BUTTON TEXT */}

// 			<span
// 				className="
//           relative z-10
//           transition-colors
//           duration-[350ms]
//           ease-out
//           group-hover/consult:text-[#0A0907]
//           group-focus-visible/consult:text-[#0A0907]
//           group-active/consult:text-[#0A0907]
//           motion-reduce:transition-none

//         "
// 			>
// 				Get a Free Consultation
// 			</span>
// 		</button>
// 	);
// }

// /* =========================================================
//    NAVBAR
// ========================================================= */

// export default function Navbar() {
// 	const [mobileOpen, setMobileOpen] = useState(false);

// 	const [megaOpen, setMegaOpen] = useState(false);
// 	const servicesRef = useRef(null);
// 	const panelRef = useRef(null);
// 	const split = Math.ceil(SERVICES_LIST.length / 2);

// 	React.useLayoutEffect(() => {
// 		if (!megaOpen) return;
// 		const position = () => {
// 			const panel = panelRef.current;
// 			const trigger = servicesRef.current;
// 			if (!panel || !trigger) return;
// 			const available = document.documentElement.clientWidth - 16;
// 			const offset =
// 				available - trigger.getBoundingClientRect().left - panel.offsetWidth;
// 			panel.style.left = Math.min(0, offset) + "px";
// 		};
// 		position();
// 		window.addEventListener("resize", position);
// 		return () => window.removeEventListener("resize", position);
// 	}, [megaOpen]);

// 	const [scrolled, setScrolled] = useState(false);

// 	const [navbarVisible, setNavbarVisible] = useState(true);

// 	const lastScrollY = useRef(0);

// 	const frameRef = useRef(null);

// 	const headerRef = useRef(null);

// 	const { pathname } = useLocation();

// 	/* =======================================================
//      SCROLL DIRECTION DETECTION

//      Scroll down → Hide navbar
//      Scroll up   → Show navbar
//   ======================================================= */

// 	useEffect(() => {
// 		const SCROLL_THRESHOLD = 8;

// 		const HIDE_AFTER = 100;

// 		const CONDENSE_AFTER = 24;

// 		lastScrollY.current = Math.max(0, window.scrollY);

// 		setScrolled(lastScrollY.current > CONDENSE_AFTER);

// 		const updateNavbar = () => {
// 			frameRef.current = null;

// 			const currentScrollY = Math.max(0, window.scrollY);

// 			const difference = currentScrollY - lastScrollY.current;

// 			// Preserve existing condensed navbar behaviour.

// 			setScrolled(currentScrollY > CONDENSE_AFTER);

// 			// Always show navbar near the top.

// 			if (currentScrollY <= HIDE_AFTER) {
// 				setNavbarVisible(true);

// 				lastScrollY.current = currentScrollY;

// 				return;
// 			}

// 			// Keep navbar visible while mobile menu is open.

// 			if (mobileOpen) {
// 				setNavbarVisible(true);

// 				lastScrollY.current = currentScrollY;

// 				return;
// 			}

// 			// Keep keyboard navigation accessible.

// 			if (
// 				headerRef.current?.contains(document.activeElement) &&
// 				document.activeElement?.matches(":focus-visible")
// 			) {
// 				setNavbarVisible(true);

// 				lastScrollY.current = currentScrollY;

// 				return;
// 			}

// 			// Ignore tiny trackpad movements.

// 			if (Math.abs(difference) < SCROLL_THRESHOLD) {
// 				return;
// 			}

// 			// SCROLL DOWN — HIDE

// 			if (difference > 0) {
// 				setNavbarVisible(false);

// 				setMegaOpen(false);
// 			}

// 			// SCROLL UP — SHOW
// 			else {
// 				setNavbarVisible(true);
// 			}

// 			lastScrollY.current = currentScrollY;
// 		};

// 		const handleScroll = () => {
// 			if (frameRef.current !== null) {
// 				return;
// 			}

// 			frameRef.current = window.requestAnimationFrame(updateNavbar);
// 		};

// 		window.addEventListener("scroll", handleScroll, { passive: true });

// 		return () => {
// 			window.removeEventListener("scroll", handleScroll);

// 			if (frameRef.current !== null) {
// 				window.cancelAnimationFrame(frameRef.current);

// 				frameRef.current = null;
// 			}
// 		};
// 	}, [mobileOpen]);

// 	/* =======================================================
//      RESET NAVIGATION ON ROUTE CHANGE
//   ======================================================= */

// 	useEffect(() => {
// 		setMobileOpen(false);

// 		setMegaOpen(false);

// 		setNavbarVisible(true);

// 		lastScrollY.current = Math.max(0, window.scrollY);
// 	}, [pathname]);

// 	/* =======================================================
//      CLOSE MENUS USING ESCAPE
//   ======================================================= */

// 	useEffect(() => {
// 		const handleEscape = (event) => {
// 			if (event.key === "Escape") {
// 				setMobileOpen(false);

// 				setMegaOpen(false);
// 			}
// 		};

// 		window.addEventListener("keydown", handleEscape);

// 		return () => {
// 			window.removeEventListener("keydown", handleEscape);
// 		};
// 	}, []);

// 	/* =======================================================
//      DESKTOP NAVIGATION LINK STYLE
//   ======================================================= */

// 	const linkStyle = ({ isActive }) =>
// 		`
//       relative inline-block
//       whitespace-nowrap py-1
//       font-[inherit] text-[14px] font-semibold
//       leading-5 tracking-normal
//       transition-[color,transform] duration-300
//       hover:-translate-y-0.5

//       after:absolute
//       after:-bottom-0.5
//       after:left-0
//       after:h-px
//       after:w-full
//       after:origin-left
//       after:bg-[#FBAF01]
//       after:transition-transform
//       after:duration-[450ms]
//       after:[transition-timing-function:cubic-bezier(.16,1,.3,1)]

//       hover:after:scale-x-100

//       ${
// 				isActive
// 					? "text-[#FBAF01] after:scale-x-100"
// 					: "text-white/80 hover:text-white after:scale-x-0"
// 			}
//     `;

// 	return (
// 		<header
// 			ref={headerRef}
// 			onFocusCapture={() => setNavbarVisible(true)}
// 			className={`
//         sticky top-0 z-50
//         w-full
//         bg-transparent
//         transition-transform
//         duration-[450ms]
//         ease-[cubic-bezier(0.22,1,0.36,1)]
//         motion-reduce:transition-none

//         ${navbarVisible || mobileOpen ? "translate-y-0" : "-translate-y-full"}
//       `}
// 		>
// 			{/* ===================================================
//           ANNOUNCEMENT STRIP — TRANSPARENT
//       =================================================== */}

// 			<div
// 				className={`
//           overflow-hidden
//           border-b border-white/10
//           bg-transparent
//           text-center text-xs text-white/85
//           transition-all duration-500
//           ease-[cubic-bezier(.16,1,.3,1)]

//           ${scrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"}
//         `}
// 			>
// 				<p className="px-4 py-2">
// 					<span
// 						className="
//               mr-2 inline-block
//               h-1.5 w-1.5
//               align-middle bg-[#FBAF01]
//             "
// 					/>

// 					{SITE_CONFIG.topStrip}
// 				</p>
// 			</div>

// 			{/* ===================================================
//           MAIN NAVBAR — TRANSPARENT
//       =================================================== */}

// 			<div
// 				className={`

//           transition-all duration-500
//           ease-[cubic-bezier(.16,1,.3,1)]

//           ${
// 						scrolled
// 							? " bg-[#0A0907]/45 shadow-[0_10px_40px_rgba(0,0,0,.35)] backdrop-blur-md"
// 							: " bg-transparent"
// 					}
//         `}
// 			>
// 				<div
// 					className={`
//             mx-auto flex max-w-[90rem]
//             items-center
//             gap-6 px-5 sm:px-8
//             transition-all duration-500
//             ease-[cubic-bezier(.16,1,.3,1)]

//             ${scrolled ? "h-16" : "h-[72px]"}
//           `}
// 				>
// 					{/* =================================================
//               LOGO — ORIGINAL PRESERVED
//           ================================================= */}

// 					<Link
// 						to="/"
// 						onClick={() => {
// 							setMobileOpen(false);

// 							setMegaOpen(false);
// 						}}
// 						aria-label="Trimarga Home"
// 						className={`
//               shrink-0 origin-left
//               transition-transform duration-500
//               ease-[cubic-bezier(.16,1,.3,1)]

//               ${scrolled ? "scale-[0.88]" : "scale-100"}
//             `}
// 					>
// 						<TrimargaLogo />
// 					</Link>

// 					{/* =================================================
//               RIGHT ALIGNED DESKTOP NAVIGATION

//               ml-auto pushes links and CTA to the right.
//               gap-[15px] separates Contact from the CTA.
//           ================================================= */}

// 					<div className="ml-auto hidden h-full items-center gap-[15px] xl:flex">
// 						<nav
// 							aria-label="Main navigation"
// 							className="flex h-full items-center gap-7 2xl:gap-9"
// 						>
// 							{NAV_LINKS.map((item) =>
// 								item.to === "/services" ? (
// 									<div
// 										key={item.to}
// 										ref={servicesRef}
// 										className="relative -mx-3 flex h-full items-center"
// 										onKeyDown={(event) => {
// 											if (event.key === "Escape") {
// 												event.currentTarget.querySelector("a")?.focus();
// 												setMegaOpen(false);
// 											}
// 										}}
// 										onMouseEnter={() => setMegaOpen(true)}
// 										onMouseLeave={() => setMegaOpen(false)}
// 										onFocus={() => setMegaOpen(true)}
// 										onBlur={(event) => {
// 											if (!event.currentTarget.contains(event.relatedTarget)) {
// 												setMegaOpen(false);
// 											}
// 										}}
// 									>
// 										<NavLink
// 											to={item.to}
// 											aria-expanded={megaOpen}
// 											aria-controls="services-mega-menu"
// 											onClick={() => setMegaOpen(false)}
// 											className={({ isActive }) =>
// 												`inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-[inherit] text-[14px] font-semibold leading-5 tracking-normal transition-[color,background-color,transform] duration-300 hover:-translate-y-0.5
// 												${megaOpen ? "bg-[#FBAF01] text-[#110F0C]" : isActive ? "text-[#FBAF01]" : "text-white/80 hover:text-white"}`
// 											}
// 										>
// 											{item.label}
// 											<ChevronDown
// 												aria-hidden
// 												className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : "text-[#FBAF01]"}`}
// 											/>
// 										</NavLink>

// 										{/* The transparent top padding bridges the hover gap. */}
// 										<div
// 											ref={panelRef}
// 											id="services-mega-menu"
// 											hidden={!megaOpen}
// 											className="absolute left-0 top-[calc(50%+18px)] z-50 w-[640px] pt-2"
// 										>
// 											<div className="grid max-h-[calc(100dvh-120px)] grid-cols-2 divide-x divide-white/10 overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#191816]/95 py-1 shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
// 												{[
// 													SERVICES_LIST.slice(0, split),
// 													SERVICES_LIST.slice(split),
// 												].map((column, index) => (
// 													<div
// 														key={index}
// 														className="min-w-0 divide-y divide-white/15 px-4"
// 													>
// 														{column.map((service) => (
// 															<Link
// 																key={service.slug}
// 																to={`/services/${service.slug}`}
// 																onClick={() => setMegaOpen(false)}
// 																className="flex min-h-[50px] items-center px-1 py-3 text-[14px] font-semibold leading-5 text-white/90 transition-colors hover:text-[#FBAF01] focus-visible:outline-[#FBAF01]"
// 															>
// 																{service.title}
// 															</Link>
// 														))}
// 														{index === 1 && (
// 															<Link
// 																to="/services"
// 																onClick={() => setMegaOpen(false)}
// 																className="flex min-h-[50px] items-center justify-between gap-2 px-1 py-3 text-sm font-semibold text-[#FBAF01] hover:text-white focus-visible:outline-[#FBAF01]"
// 															>
// 																View services &amp; packages
// 																<ArrowUpRight className="h-4 w-4" aria-hidden />
// 															</Link>
// 														)}
// 													</div>
// 												))}
// 											</div>
// 										</div>
// 									</div>
// 								) : (
// 									<NavLink
// 										key={item.to}
// 										to={item.to}
// 										end={item.end}
// 										className={linkStyle}
// 									>
// 										{item.label}
// 									</NavLink>
// 								),
// 							)}
// 						</nav>

// 						{/* =================================================
//                 DESKTOP LIQUID FILL CTA
//             ================================================= */}

// 						<ConsultationButton />
// 					</div>

// 					{/* =================================================
//               MOBILE / TABLET TOGGLE
//           ================================================= */}

// 					<button
// 						type="button"
// 						onClick={() => {
// 							setMobileOpen((previous) => !previous);

// 							setNavbarVisible(true);
// 						}}
// 						className="
//               ml-auto shrink-0
//               rounded-md
//               border border-white/20
//               bg-transparent
//               p-2.5 text-white
//               transition-colors duration-300
//               hover:border-[#FBAF01]
//               hover:text-[#FBAF01]
//               xl:hidden
//             "
// 						aria-label={mobileOpen ? "Close menu" : "Open menu"}
// 						aria-expanded={mobileOpen}
// 						aria-controls="mobile-navigation"
// 					>
// 						{mobileOpen ? (
// 							<X className="h-5 w-5" />
// 						) : (
// 							<Menu className="h-5 w-5" />
// 						)}
// 					</button>
// 				</div>
// 			</div>

// 			{/* ===================================================
//           MOBILE NAVIGATION DRAWER
//       =================================================== */}

// 			<div
// 				id="mobile-navigation"
// 				aria-hidden={!mobileOpen}
// 				className={`
//           overflow-hidden
//           border border-white/15
//           bg-[#0A0907]/75
//           backdrop-blur-xl
//           transition-all duration-500
//           ease-[cubic-bezier(.16,1,.3,1)]
//           xl:hidden

//           ${mobileOpen ? "visible max-h-[32rem]" : "invisible max-h-0"}
//         `}
// 			>
// 				<div className="space-y-5 px-6 py-6">
// 					{/* MOBILE LINKS */}

// 					<nav aria-label="Mobile navigation" className="flex flex-col">
// 						{NAV_LINKS.map((item, index) => (
// 							<NavLink
// 								key={item.to}
// 								to={item.to}
// 								end={item.end}
// 								onClick={() => setMobileOpen(false)}
// 								className={({ isActive }) =>
// 									`
//                     py-3.5 font-[inherit] text-[14px]
//                     font-semibold leading-5
//                     tracking-normal
//                     transition-all duration-500

//                     ${isActive ? "text-[#FBAF01]" : "text-white/80"}

//                     ${
// 											mobileOpen
// 												? "translate-x-0 opacity-100"
// 												: "translate-x-3 opacity-0"
// 										}
//                   `
// 								}
// 								style={{
// 									transitionDelay: mobileOpen ? `${index * 45 + 60}ms` : "0ms",

// 									transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
// 								}}
// 							>
// 								{item.label}
// 							</NavLink>
// 						))}
// 					</nav>

// 					{/* MOBILE LIQUID FILL CTA */}

// 					<ConsultationButton mobile onClick={() => setMobileOpen(false)} />
// 				</div>
// 			</div>
// 		</header>
// 	);
// }

import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import TrimargaLogo from "./TrimargaLogo";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_LIST } from "../data/servicesData";

/* =========================================================
   NAVIGATION LINKS
========================================================= */

const NAV_LINKS = [
	{
		to: "/",
		label: "Home",
		end: true,
	},
	{
		to: "/services",
		label: "Services",
	},
	{
		to: "/work",
		label: "Client work",
	},
	{
		to: "/about",
		label: "Who we are",
	},
	{
		to: "/contact",
		label: "Contact Us",
	},
];

/* =========================================================
   LIQUID FILL CONSULTATION BUTTON
========================================================= */

function ConsultationButton({ mobile = false, onClick }) {
	return (
		<button
			type="button"
			aria-haspopup="dialog"
			onClick={() => {
				onClick?.();
				window.dispatchEvent(new Event("openContactForm"));
			}}
			className={`
    group/consult
    relative isolate inline-flex
    items-center justify-center
    overflow-hidden
    border border-[#FBAF01]
    rounded-md
    bg-transparent
    text-center text-xs font-extrabold
    uppercase tracking-[0.12em]
    text-white
    outline-none
    transition-shadow duration-300
    hover:shadow-[0_8px_28px_rgba(251,175,1,0.18)]
    focus-visible:ring-2
    focus-visible:ring-[#FBAF01]
    focus-visible:ring-offset-4
    focus-visible:ring-offset-[#0A0907]
    ${mobile ? "w-full px-6 py-3.5" : "shrink-0 whitespace-nowrap px-6 py-3"}
  `}
		>
			{/* LIQUID BACKGROUND */}

			<span
				aria-hidden="true"
				className="
          pointer-events-none
          absolute -left-[10%] bottom-0
          h-[160%] w-[120%]
          translate-y-full
          rounded-t-[50%]
          bg-[#FBAF01]
          transition-transform
          duration-[650ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover/consult:translate-y-0
          group-focus-visible/consult:translate-y-0
          group-active/consult:translate-y-0
          motion-reduce:transition-none
        "
			/>

			{/* BUTTON TEXT */}

			<span
				className="
          relative z-10
          transition-colors
          duration-[350ms]
          ease-out
          group-hover/consult:text-[#0A0907]
          group-focus-visible/consult:text-[#0A0907]
          group-active/consult:text-[#0A0907]
          motion-reduce:transition-none
          
        "
			>
				Get a Free Consultation
			</span>
		</button>
	);
}

/* =========================================================
   NAVBAR
========================================================= */

export default function Navbar() {
	const [mobileOpen, setMobileOpen] = useState(false);

	const [megaOpen, setMegaOpen] = useState(false);
	const servicesRef = useRef(null);
	const panelRef = useRef(null);
	const split = Math.ceil(SERVICES_LIST.length / 2);

	React.useLayoutEffect(() => {
		if (!megaOpen) return;
		const position = () => {
			const panel = panelRef.current;
			const trigger = servicesRef.current;
			if (!panel || !trigger) return;
			const available = document.documentElement.clientWidth - 16;
			const offset =
				available - trigger.getBoundingClientRect().left - panel.offsetWidth;
			panel.style.left = Math.min(0, offset) + "px";
		};
		position();
		window.addEventListener("resize", position);
		return () => window.removeEventListener("resize", position);
	}, [megaOpen]);

	const [scrolled, setScrolled] = useState(false);

	const [navbarVisible, setNavbarVisible] = useState(true);

	const lastScrollY = useRef(0);

	const frameRef = useRef(null);

	const headerRef = useRef(null);

	const { pathname } = useLocation();

	/* =======================================================
     SCROLL DIRECTION DETECTION

     Scroll down → Hide navbar
     Scroll up   → Show navbar
  ======================================================= */

	useEffect(() => {
		const SCROLL_THRESHOLD = 8;

		const HIDE_AFTER = 100;

		const CONDENSE_AFTER = 24;

		lastScrollY.current = Math.max(0, window.scrollY);

		setScrolled(lastScrollY.current > CONDENSE_AFTER);

		const updateNavbar = () => {
			frameRef.current = null;

			const currentScrollY = Math.max(0, window.scrollY);

			const difference = currentScrollY - lastScrollY.current;

			// Preserve existing condensed navbar behaviour.

			setScrolled(currentScrollY > CONDENSE_AFTER);

			// Always show navbar near the top.

			if (currentScrollY <= HIDE_AFTER) {
				setNavbarVisible(true);

				lastScrollY.current = currentScrollY;

				return;
			}

			// Keep navbar visible while mobile menu is open.

			if (mobileOpen) {
				setNavbarVisible(true);

				lastScrollY.current = currentScrollY;

				return;
			}

			// Keep keyboard navigation accessible.

			if (
				headerRef.current?.contains(document.activeElement) &&
				document.activeElement?.matches(":focus-visible")
			) {
				setNavbarVisible(true);

				lastScrollY.current = currentScrollY;

				return;
			}

			// Ignore tiny trackpad movements.

			if (Math.abs(difference) < SCROLL_THRESHOLD) {
				return;
			}

			// SCROLL DOWN — HIDE

			if (difference > 0) {
				setNavbarVisible(false);

				setMegaOpen(false);
			}

			// SCROLL UP — SHOW
			else {
				setNavbarVisible(true);
			}

			lastScrollY.current = currentScrollY;
		};

		const handleScroll = () => {
			if (frameRef.current !== null) {
				return;
			}

			frameRef.current = window.requestAnimationFrame(updateNavbar);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);

			if (frameRef.current !== null) {
				window.cancelAnimationFrame(frameRef.current);

				frameRef.current = null;
			}
		};
	}, [mobileOpen]);

	/* =======================================================
     RESET NAVIGATION ON ROUTE CHANGE
  ======================================================= */

	useEffect(() => {
		setMobileOpen(false);

		setMegaOpen(false);

		setNavbarVisible(true);

		lastScrollY.current = Math.max(0, window.scrollY);
	}, [pathname]);

	/* =======================================================
     CLOSE MENUS USING ESCAPE
  ======================================================= */

	useEffect(() => {
		const handleEscape = (event) => {
			if (event.key === "Escape") {
				setMobileOpen(false);

				setMegaOpen(false);
			}
		};

		window.addEventListener("keydown", handleEscape);

		return () => {
			window.removeEventListener("keydown", handleEscape);
		};
	}, []);

	/* =======================================================
     DESKTOP NAVIGATION LINK STYLE
  ======================================================= */

	const linkStyle = ({ isActive }) =>
		`
      relative inline-block
      whitespace-nowrap py-1
      font-[inherit] text-[14px] font-semibold
      leading-5 tracking-normal
      transition-[color,transform] duration-300
      hover:-translate-y-0.5

      after:absolute
      after:-bottom-0.5
      after:left-0
      after:h-px
      after:w-full
      after:origin-left
      after:bg-[#FBAF01]
      after:transition-transform
      after:duration-[450ms]
      after:[transition-timing-function:cubic-bezier(.16,1,.3,1)]

      hover:after:scale-x-100

      ${
				isActive
					? "text-[#FBAF01] after:scale-x-100"
					: "text-white/80 hover:text-white after:scale-x-0"
			}
    `;

	return (
		<header
			ref={headerRef}
			onFocusCapture={() => setNavbarVisible(true)}
			className={`
        fixed inset-x-0 top-0 z-50
        w-full
        bg-transparent
        transition-transform
        duration-[450ms]
        ease-[cubic-bezier(0.22,1,0.36,1)]
        motion-reduce:transition-none

        ${navbarVisible || mobileOpen ? "translate-y-0" : "-translate-y-full"}
      `}
		>
			{/* Separate layer keeps dropdowns free to blur the page behind them. */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 bg-transparent backdrop-blur-[10px]"
			/>

			{/* ===================================================
          ANNOUNCEMENT STRIP — TRANSPARENT
      =================================================== */}

			<div
				className={`
          overflow-hidden
          border-b border-white/10
          bg-transparent
          text-center text-xs text-white/85
          transition-all duration-500
          ease-[cubic-bezier(.16,1,.3,1)]

          ${scrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"}
        `}
			>
				<p className="px-4 py-2">
					<span
						className="
              mr-2 inline-block
              h-1.5 w-1.5
              align-middle bg-[#FBAF01]
            "
					/>

					{SITE_CONFIG.topStrip}
				</p>
			</div>

			{/* ===================================================
          MAIN NAVBAR — TRANSPARENT
      =================================================== */}

			<div className="bg-transparent">
				<div
					className={`
            mx-auto flex max-w-[90rem]
            items-center
            gap-6 px-5 sm:px-8
            transition-all duration-500
            ease-[cubic-bezier(.16,1,.3,1)]

            ${scrolled ? "h-16" : "h-[72px]"}
          `}
				>
					{/* =================================================
              LOGO — ORIGINAL PRESERVED
          ================================================= */}

					<Link
						to="/"
						onClick={() => {
							setMobileOpen(false);

							setMegaOpen(false);
						}}
						aria-label="Trimarga Home"
						className={`
              shrink-0 origin-left
              transition-transform duration-500
              ease-[cubic-bezier(.16,1,.3,1)]

              ${scrolled ? "scale-[0.88]" : "scale-100"}
            `}
					>
						<TrimargaLogo />
					</Link>

					{/* =================================================
              RIGHT ALIGNED DESKTOP NAVIGATION

              ml-auto pushes links and CTA to the right.
              gap-[15px] separates Contact from the CTA.
          ================================================= */}

					<div className="ml-auto hidden h-full items-center gap-[15px] xl:flex">
						<nav
							aria-label="Main navigation"
							className="flex h-full items-center gap-7 2xl:gap-9"
						>
							{NAV_LINKS.map((item) =>
								item.to === "/services" ? (
									<div
										key={item.to}
										ref={servicesRef}
										className="relative -mx-3 flex h-full items-center"
										onKeyDown={(event) => {
											if (event.key === "Escape") {
												event.currentTarget.querySelector("a")?.focus();
												setMegaOpen(false);
											}
										}}
										onMouseEnter={() => setMegaOpen(true)}
										onMouseLeave={() => setMegaOpen(false)}
										onFocus={() => setMegaOpen(true)}
										onBlur={(event) => {
											if (!event.currentTarget.contains(event.relatedTarget)) {
												setMegaOpen(false);
											}
										}}
									>
										<NavLink
											to={item.to}
											aria-expanded={megaOpen}
											aria-controls="services-mega-menu"
											onClick={() => setMegaOpen(false)}
											className={({ isActive }) =>
												`inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-[inherit] text-[14px] font-semibold leading-5 tracking-normal transition-[color,background-color,transform] duration-300 hover:-translate-y-0.5
												${megaOpen ? "bg-[#FBAF01] text-[#110F0C]" : isActive ? "text-[#FBAF01]" : "text-white/80 hover:text-white"}`
											}
										>
											{item.label}
											<ChevronDown
												aria-hidden
												className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : "text-[#FBAF01]"}`}
											/>
										</NavLink>

										{/* The transparent top padding bridges the hover gap. */}
										<div
											ref={panelRef}
											id="services-mega-menu"
											hidden={!megaOpen}
											className="absolute left-0 top-[calc(50%+18px)] z-50 w-[640px] pt-2"
										>
											<div className="grid max-h-[calc(100dvh-120px)] grid-cols-2 divide-x divide-white/10 overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-transparent py-1 backdrop-blur-[10px]">
												{[
													SERVICES_LIST.slice(0, split),
													SERVICES_LIST.slice(split),
												].map((column, index) => (
													<div
														key={index}
														className="min-w-0 divide-y divide-white/15 px-4"
													>
														{column.map((service) => (
															<Link
																key={service.slug}
																to={`/services/${service.slug}`}
																onClick={() => setMegaOpen(false)}
																className="flex min-h-[50px] items-center px-1 py-3 text-[14px] font-semibold leading-5 text-white/90 transition-colors hover:text-[#FBAF01] focus-visible:outline-[#FBAF01]"
															>
																{service.title}
															</Link>
														))}
														{index === 1 && (
															<Link
																to="/services"
																onClick={() => setMegaOpen(false)}
																className="flex min-h-[50px] items-center justify-between gap-2 px-1 py-3 text-sm font-semibold text-[#FBAF01] hover:text-white focus-visible:outline-[#FBAF01]"
															>
																View services &amp; packages
																<ArrowUpRight className="h-4 w-4" aria-hidden />
															</Link>
														)}
													</div>
												))}
											</div>
										</div>
									</div>
								) : (
									<NavLink
										key={item.to}
										to={item.to}
										end={item.end}
										className={linkStyle}
									>
										{item.label}
									</NavLink>
								),
							)}
						</nav>

						{/* =================================================
                DESKTOP LIQUID FILL CTA
            ================================================= */}

						<ConsultationButton />
					</div>

					{/* =================================================
              MOBILE / TABLET TOGGLE
          ================================================= */}

					<button
						type="button"
						onClick={() => {
							setMobileOpen((previous) => !previous);

							setNavbarVisible(true);
						}}
						className="
              ml-auto shrink-0
              rounded-md
              border border-white/20
              bg-transparent
              p-2.5 text-white
              transition-colors duration-300
              hover:border-[#FBAF01]
              hover:text-[#FBAF01]
              xl:hidden
            "
						aria-label={mobileOpen ? "Close menu" : "Open menu"}
						aria-expanded={mobileOpen}
						aria-controls="mobile-navigation"
					>
						{mobileOpen ? (
							<X className="h-5 w-5" />
						) : (
							<Menu className="h-5 w-5" />
						)}
					</button>
				</div>
			</div>

			{/* ===================================================
          MOBILE NAVIGATION DRAWER
      =================================================== */}

			<div
				id="mobile-navigation"
				aria-hidden={!mobileOpen}
				className={`
          overflow-x-hidden
          border border-white/15
          bg-transparent
          transition-all duration-500
          ease-[cubic-bezier(.16,1,.3,1)]
          xl:hidden

          ${mobileOpen ? "visible max-h-[min(32rem,calc(100dvh-136px))] overflow-y-auto" : "invisible max-h-0 overflow-y-hidden"}
        `}
			>
				<div className="space-y-5 px-6 py-6">
					{/* MOBILE LINKS */}

					<nav aria-label="Mobile navigation" className="flex flex-col">
						{NAV_LINKS.map((item, index) => (
							<NavLink
								key={item.to}
								to={item.to}
								end={item.end}
								onClick={() => setMobileOpen(false)}
								className={({ isActive }) =>
									`
                    py-3.5 font-[inherit] text-[14px]
                    font-semibold leading-5
                    tracking-normal
                    transition-all duration-500

                    ${isActive ? "text-[#FBAF01]" : "text-white/80"}

                    ${
											mobileOpen
												? "translate-x-0 opacity-100"
												: "translate-x-3 opacity-0"
										}
                  `
								}
								style={{
									transitionDelay: mobileOpen ? `${index * 45 + 60}ms` : "0ms",

									transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
								}}
							>
								{item.label}
							</NavLink>
						))}
					</nav>

					{/* MOBILE LIQUID FILL CTA */}

					<ConsultationButton mobile onClick={() => setMobileOpen(false)} />
				</div>
			</div>
		</header>
	);
}
