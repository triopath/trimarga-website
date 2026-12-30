import React, { useCallback, useEffect, useRef, useState } from "react";

import { ArrowUp, MessageCircle, X, Send } from "lucide-react";

import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_LIST } from "../data/servicesData";

/* =========================================================
   DROPDOWN OPTIONS
========================================================= */

const BUSINESS_TYPES = [
	"Restaurants, Cafes & Food",
	"Clinics, Healthcare & Wellness",
	"Salons, Spas & Beauty",
	"Boutiques & Retail Stores",
	"Fitness, Gyms & Studios",
	"Real Estate & Construction",
	"Education & Coaching",
	"Professional & Local Services",
	"Manufacturing & Wholesale",
	"Logistics & Transport",
	"Travel & Hospitality",
	"E-commerce & D2C",
	"Insurance & Finance",
	"Other",
];

const TURNOVER_OPTIONS = [
	"Newly Funded",
	"Startup",
	"1L To 99L  ",
	"1CR To 5CR",
	"5CR To 10CR",
	"10 CR to 50 CR and above",
];

const BUDGET_OPTIONS = [
	"Below ₹25,000",
	"₹25,000 – ₹50,000",
	"₹50,000 – ₹1,00,000",
	"Above ₹1,00,000",
	"Not decided yet",
	"Custom",
];

const START_OPTIONS = [
	"Immediately",
	"Within 7 days",
	"Within 15 days",
	"Within a month",
	"Within 3 months",
	"Just exploring",
];

const CONTACT_MODES = ["Call", "WhatsApp", "Virtual (Google Meet)"];

const SERVICE_OPTIONS = [
	...new Set([...SERVICES_LIST.map((service) => service.title), "Other"]),
];

/* =========================================================
   TIME ZONES
========================================================= */

const DEFAULT_ZONE =
	Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";

const TIME_ZONES = [
	...new Set([
		DEFAULT_ZONE,
		"Asia/Kolkata",
		"UTC",

		...(Intl.supportedValuesOf?.("timeZone") || [
			"Asia/Dubai",
			"Asia/Singapore",
			"Europe/London",
			"America/New_York",
			"America/Los_Angeles",
			"Australia/Sydney",
		]),
	]),
];

const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);

const MINUTES = Array.from({ length: 60 }, (_, index) =>
	String(index).padStart(2, "0"),
);

/* =========================================================
   DATE AND TIME HELPERS
========================================================= */

const DAY_MS = 86400000;

const formatters = new Map();

function getLocalTime(timestamp, timeZone) {
	if (!formatters.has(timeZone)) {
		formatters.set(
			timeZone,
			new Intl.DateTimeFormat("en-GB", {
				timeZone,
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23",
			}),
		);
	}

	const parts = Object.fromEntries(
		formatters
			.get(timeZone)
			.formatToParts(timestamp)
			.map((part) => [part.type, part.value]),
	);

	return Date.UTC(
		Number(parts.year),
		Number(parts.month) - 1,
		Number(parts.day),
		Number(parts.hour),
		Number(parts.minute),
	);
}

/* =========================================================
   AVAILABLE FIVE DAYS INCLUDING TODAY
========================================================= */

function getFiveDays(timeZone, now) {
	const currentDate = new Date(getLocalTime(now, timeZone));

	currentDate.setUTCHours(0, 0, 0, 0);

	return Array.from(
		{ length: 5 },
		(_, index) => currentDate.getTime() + index * DAY_MS,
	);
}

/* =========================================================
   VALIDATE MEETING DATE AND TIME
========================================================= */

function getMeetingTime(timeZone, selectedDay, hour, minute, period) {
	const now = Date.now();

	const allowedDays = getFiveDays(timeZone, now);

	if (!allowedDays.includes(selectedDay)) {
		return null;
	}

	const hour24 = (Number(hour) % 12) + (period === "PM" ? 12 : 0);

	const localTime = selectedDay + (hour24 * 60 + Number(minute)) * 60000;

	const offsets = new Set(
		[-1, 0, 1].map((dayOffset) => {
			const candidate = localTime + dayOffset * DAY_MS;

			return getLocalTime(candidate, timeZone) - candidate;
		}),
	);

	const validTimes = [...offsets]
		.map((offset) => localTime - offset)
		.filter(
			(timestamp) =>
				timestamp > now && getLocalTime(timestamp, timeZone) === localTime,
		)
		.sort((a, b) => a - b);

	return validTimes[0] ?? null;
}

/* =========================================================
   REUSABLE FORM FIELD
========================================================= */

const HALF = "col-span-6 sm:col-span-3";
const THIRD = "col-span-6 md:col-span-2";
const FULL = "col-span-6";

function Field({
	name,
	span = HALF,
	options,
	type = "text",
	auto,
	optional = false,
	...props
}) {
	return (
		<label className={`relative min-w-0 ${span}`}>
			<span className="absolute -top-2 left-2 z-10 bg-[#1E1E1E] px-1 text-[10px] font-bold uppercase leading-4 tracking-[0.02em] text-white sm:text-[10px]">
				{name}

				{optional ? " (optional)" : <span className="text-[#FBAF01]"> *</span>}
			</span>

			{options ? (
				<select
					name={name}
					required={!optional}
					defaultValue={props.value === undefined ? "" : undefined}
					{...props}
				>
					<option value="">Please select</option>

					{options.map((option) => (
						<option key={option} value={option}>
							{option}
						</option>
					))}
				</select>
			) : (
				<input
					name={name}
					type={type}
					autoComplete={auto}
					required={!optional}
					maxLength={160}
					{...props}
				/>
			)}
		</label>
	);
}

/* =========================================================
   FLOATING CONTACT COMPONENT
========================================================= */

export function ConsultationForm() {
	return <ContactContent inline />;
}

export default function FloatingContact({ inline = false }) {
	return <ContactContent inline={inline} />;
}

function ContactContent({ inline }) {
	const dialogRef = useRef(null);

	const formRef = useRef(null);

	// Resets automatically whenever the page reloads.
	const autoOpenHandled = useRef(false);

	const [scrolled, setScrolled] = useState(false);

	const [timeZone, setTimeZone] = useState(DEFAULT_ZONE);

	const [selectedDay, setSelectedDay] = useState(null);

	const [budget, setBudget] = useState("");

	const [now, setNow] = useState(Date.now);

	const [error, setError] = useState("");

	const availableDays = getFiveDays(timeZone, now);

	const isCustomBudget = budget === "Custom";

	/* =======================================================
     OPEN CONTACT FORM
  ======================================================= */

	const openForm = useCallback(() => {
		autoOpenHandled.current = true;

		setNow(Date.now());

		setError("");

		if (dialogRef.current && !dialogRef.current.open) {
			dialogRef.current.showModal();

			if (formRef.current) {
				formRef.current.scrollTop = 0;
			}
		}
	}, []);

	useEffect(() => {
		if (inline) return;
		window.addEventListener("openContactForm", openForm);
		return () => window.removeEventListener("openContactForm", openForm);
	}, [openForm, inline]);

	/* =======================================================
     CLOSE CONTACT FORM
  ======================================================= */

	function closeForm() {
		autoOpenHandled.current = true;

		dialogRef.current?.close();
	}

	/* =======================================================
     MOBILE AUTO OPEN ON EVERY PAGE RELOAD

     Mobile: automatically opens.
     Desktop: manual opening only.

     No localStorage or sessionStorage.
  ======================================================= */

	useEffect(() => {
		if (inline) {
			const timer = window.setInterval(() => setNow(Date.now()), 30000);
			return () => window.clearInterval(timer);
		}

		const handleScroll = () => {
			setScrolled(window.scrollY > 600);
		};

		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });

		let autoOpenTimer;

		const started = Date.now();

		const autoOpen = () => {
			if (
				autoOpenHandled.current ||
				document.getElementById("inline-consultation-form")
			) {
				return;
			}

			const isMobile = window.matchMedia("(max-width: 767px)").matches;

			if (!isMobile) {
				return;
			}

			// Allow the existing website intro to finish.

			const introRunning =
				document.documentElement.classList.contains("js-motion") &&
				!document.documentElement.classList.contains("intro-done") &&
				document.querySelector(".intro-gate");

			if (introRunning && Date.now() - started < 6000) {
				autoOpenTimer = window.setTimeout(autoOpen, 350);

				return;
			}

			if (dialogRef.current && !dialogRef.current.open) {
				openForm();
			}
		};

		// Automatically open after 1.2 seconds on mobile.

		autoOpenTimer = window.setTimeout(autoOpen, 1200);

		// Refresh available dates while the form is open.

		const clockTimer = window.setInterval(() => {
			if (dialogRef.current?.open) {
				setNow(Date.now());
			}
		}, 30000);

		return () => {
			window.removeEventListener("scroll", handleScroll);

			window.clearTimeout(autoOpenTimer);

			window.clearInterval(clockTimer);
		};
	}, [openForm, inline]);

	/* =======================================================
     WHATSAPP SUBMISSION
  ======================================================= */

	function handleSubmit(event) {
		event.preventDefault();

		setError("");

		const form = new FormData(event.currentTarget);

		const getValue = (key) => String(form.get(key) || "").trim();

		/* PHONE NUMBER VALIDATION */

		const phone = getValue("Phone number");

		const phoneDigits = phone.replace(/\D/g, "");

		if (
			!/^\+?[\d ()-]+$/.test(phone) ||
			phoneDigits.length < 7 ||
			phoneDigits.length > 15
		) {
			setError("Please enter a valid phone number.");

			return;
		}

		/* CUSTOM BUDGET VALIDATION */

		let finalBudget = budget;

		if (isCustomBudget) {
			const customAmount = Number(getValue("Custom monthly budget (₹)"));

			if (!Number.isSafeInteger(customAmount) || customAmount <= 0) {
				setError("Please enter a valid custom monthly budget.");

				return;
			}

			finalBudget = `₹${customAmount.toLocaleString("en-IN")}`;
		}

		/* DATE AND TIME VALIDATION */

		const hour = getValue("Hour");

		const minute = getValue("Minute");

		const period = getValue("Period");

		if (selectedDay === null) {
			setError("Please select your preferred meeting date.");

			return;
		}

		const meetingTime = getMeetingTime(
			timeZone,
			selectedDay,
			hour,
			minute,
			period,
		);

		if (meetingTime === null) {
			setNow(Date.now());

			setError(
				"Please select a future date and time within the available five days.",
			);

			return;
		}

		/* FORMAT DATE */

		const dateLabel = new Date(selectedDay).toLocaleDateString("en-GB", {
			weekday: "long",
			day: "numeric",
			month: "long",
			year: "numeric",
			timeZone: "UTC",
		});

		/* FORMAT TIME ZONE OFFSET */

		const offset = new Intl.DateTimeFormat("en", {
			timeZone,
			timeZoneName: "shortOffset",
		})
			.formatToParts(meetingTime)
			.find((part) => part.type === "timeZoneName")?.value;

		/* WHATSAPP MESSAGE */

		const message = [
			"Hello Trimarga! 👋",

			"",

			"I would like to enquire about your services.",

			"",

			"*Contact Details*",

			`Name: ${getValue("Your name")}`,

			`Phone: ${phone}`,

			`Email: ${getValue("Email")}`,

			"",

			"*Business Details*",

			`Company: ${getValue("Company name")}`,

			`Website: ${getValue("Website link") || "Not provided"}`,

			`Business type: ${getValue("Business type")}`,

			`Turnover: ${getValue("Company turnover (₹)")}`,

			"",

			"*Project Requirements*",

			`Service: ${getValue("What services are you looking for?")}`,

			`Monthly budget: ${finalBudget}`,

			`Start timeline: ${getValue("How soon would you like to start?")}`,

			"",

			"*Preferred Meeting Details*",

			`Mode: ${getValue("Preferred mode")}`,

			`Date: ${dateLabel}`,

			`Time: ${hour}:${minute} ${period}`,

			`Time zone: ${timeZone} (${offset})`,

			"",

			"*Message*",

			getValue("Message") || "No additional message.",
		].join("\n");

		/* REDIRECT TO WHATSAPP */

		try {
			const whatsappUrl = new URL(SITE_CONFIG.whatsappUrl);

			whatsappUrl.searchParams.set("text", message);

			window.location.assign(whatsappUrl.toString());
		} catch {
			setError(
				`Unable to open WhatsApp. Please contact ${SITE_CONFIG.phoneDisplay}.`,
			);
		}
	}

	const consultationForm = (
		<form
			ref={formRef}
			onSubmit={handleSubmit}
			onChange={() => setError("")}
			className={`
		grid min-w-0 grid-cols-6 
		${
			inline
				? `
					w-full
					gap-x-5 gap-y-7
					px-5 py-8
					sm:gap-x-6 sm:gap-y-8
					sm:px-8 sm:py-10
					lg:gap-x-8 lg:gap-y-9
				`
				: `
					tm-contact-scroll
					min-h-0
					gap-x-3 gap-y-3
					overflow-y-auto overscroll-contain
					px-4 pb-3 pt-5
					sm:gap-x-4 sm:px-7 sm:pb-4
				`
		}
	`}
		>
			{/* PERSONAL DETAILS */}

			<Field name="Your name" auto="name" span={THIRD} pattern=".*\S.*" />

			<Field
				name="Phone number"
				type="tel"
				auto="tel"
				inputMode="tel"
				placeholder="+91 98765 43210"
				span={THIRD}
			/>

			<Field name="Email" type="email" auto="email" span={THIRD} />

			{/* COMPANY INFORMATION */}

			<Field name="Company name" auto="organization" pattern=".*\S.*" />

			<Field
				name="Website link"
				auto="url"
				inputMode="url"
				placeholder="www.example.com"
				optional
			/>

			{/* BUSINESS INFORMATION */}

			<Field name="Business type" options={BUSINESS_TYPES} />

			<Field name="Company turnover (₹)" options={TURNOVER_OPTIONS} />

			{/* DYNAMIC SERVICES */}

			<Field
				name="What services are you looking for?"
				options={SERVICE_OPTIONS}
				span={FULL}
			/>

			{/* =================================================
              MONTHLY BUDGET
          ================================================= */}

			<Field
				name="Monthly budget (₹)"
				options={BUDGET_OPTIONS}
				value={budget}
				onChange={(event) => {
					setBudget(event.target.value);
				}}
			/>

			{/* CUSTOM MONTHLY BUDGET */}

			{isCustomBudget && (
				<Field
					name="Custom monthly budget (₹)"
					type="number"
					inputMode="numeric"
					min="1"
					max="999999999999"
					step="1"
					placeholder="Enter amount in rupees"
				/>
			)}

			{/* PROJECT START TIMELINE */}

			<Field
				name="How soon would you like to start?"
				options={START_OPTIONS}
				span={isCustomBudget ? FULL : HALF}
			/>

			{/* =================================================
              MEETING PREFERENCES
          ================================================= */}

			<Field
				name="Time zone"
				options={TIME_ZONES}
				value={timeZone}
				onChange={(event) => {
					setTimeZone(event.target.value);

					setSelectedDay(null);

					setNow(Date.now());
				}}
			/>

			<Field name="Preferred mode" options={CONTACT_MODES} />

			{/* =================================================
              DATE AND TIME PICKER

              Mobile:
              Five dates in the first row.
              Hour, minute and AM/PM in the next row.

              Laptop:
              Five dates on the left.
              Hour, minute and AM/PM on the right.
          ================================================= */}

			<fieldset className="col-span-6 min-w-0">
				<legend
					className="
              mb-3 text-[11px] font-bold
              uppercase tracking-[0.02em]
              text-white sm:text-xs lg:mb-2
            "
				>
					Preferred date & time for a meeting
					<span className="text-[#FBAF01]"> *</span>
				</legend>

				{/* RESPONSIVE DATE AND TIME CONTAINER */}

				<div
					className="
              grid gap-3
              lg:grid-cols-[1.15fr_1fr]
              lg:items-center
              lg:gap-5
            "
				>
					{/* =============================================
                  LEFT SIDE — FIVE AVAILABLE DAYS
              ============================================= */}

					<div
						className="
                grid min-w-0 grid-cols-5
                gap-1.5 sm:gap-3 lg:gap-2
              "
					>
						{availableDays.map((day, index) => {
							const date = new Date(day);

							const isSelected = selectedDay === day;

							const weekday =
								index === 0
									? "Today"
									: date.toLocaleDateString("en-GB", {
											weekday: "short",
											timeZone: "UTC",
										});

							const dayNumber = date.toLocaleDateString("en-GB", {
								day: "numeric",
								timeZone: "UTC",
							});

							const month = date.toLocaleDateString("en-GB", {
								month: "short",
								timeZone: "UTC",
							});

							return (
								<button
									type="button"
									key={day}
									aria-pressed={isSelected}
									onClick={() => {
										setSelectedDay(day);

										setError("");
									}}
									className={`
                        flex min-w-0 flex-col
                        items-center justify-center
                        rounded-lg border
                        py-2
                        transition-all duration-200

                        sm:py-3

                        lg:gap-0
                        lg:py-1

                        ${
													isSelected
														? "border-[#FBAF01] bg-[#FBAF01] text-[#0A0907]"
														: "border-white/20 bg-white/[0.03] text-white hover:border-[#FBAF01]/70"
												}
                      `}
								>
									{/* WEEKDAY */}

									<span
										className="
                        text-[10px] font-medium
                        sm:text-xs
                        lg:text-[11px]
                        lg:leading-3
                      "
									>
										{weekday}
									</span>

									{/* DATE NUMBER */}

									<span
										className="
                        my-0.5
                        text-lg font-extrabold
                        leading-tight
                        sm:text-2xl

                        lg:my-0
                        lg:text-lg
                        lg:leading-5
                      "
									>
										{dayNumber}
									</span>

									{/* MONTH */}

									<span
										className="
                        text-[10px] font-medium
                        sm:text-xs
                        lg:text-[11px]
                        lg:leading-3
                      "
									>
										{month}
									</span>
								</button>
							);
						})}
					</div>

					{/* =============================================
                  RIGHT SIDE — 12-HOUR TIME SELECTION
              ============================================= */}

					<div
						className="
                grid min-w-0 grid-cols-3
                gap-2 sm:gap-3
              "
					>
						{/* HOUR */}

						<select name="Hour" aria-label="Hour" required defaultValue="">
							<option value="">Hour</option>

							{HOURS.map((hour) => (
								<option key={hour} value={hour}>
									{String(hour).padStart(2, "0")}
								</option>
							))}
						</select>

						{/* MINUTE */}

						<select name="Minute" aria-label="Minute" required defaultValue="">
							<option value="">Minute</option>

							{MINUTES.map((minute) => (
								<option key={minute} value={minute}>
									{minute}
								</option>
							))}
						</select>

						{/* AM / PM */}

						<select
							name="Period"
							aria-label="AM or PM"
							required
							defaultValue=""
						>
							<option value="">AM/PM</option>

							<option value="AM">AM</option>

							<option value="PM">PM</option>
						</select>
					</div>
				</div>

				{/* DATE AND TIME HELPER */}

				<p
					className="
              mt-2 text-[11px] leading-5
              text-white/50 lg:mt-1
            "
				>
					Select a future time in your preferred time zone.
				</p>
			</fieldset>

			{/* =================================================
              MESSAGE TEXTAREA
          ================================================= */}

			<label className="relative col-span-6">
				<span
					className="
              absolute -top-2 left-2 z-10
              bg-[#1E1E1E] px-1
              text-[10px] font-bold uppercase
              text-white sm:text-[11px]
            "
				>
					Message
				</span>

				<textarea
					name="Message"
					rows={3}
					maxLength={800}
					placeholder="Tell us a little about your requirements..."
					className="
                tm-contact-scroll
                h-[96px] resize-none
                overflow-y-auto sm:h-[110px]
              "
				/>
			</label>

			{/* =================================================
              ERROR MESSAGE
          ================================================= */}

			{error && (
				<p
					role="alert"
					className="
                col-span-6 rounded-lg
                border border-[#FBAF01]/30
                bg-[#FBAF01]/5
                px-3 py-2 text-xs leading-5
                text-[#FFDA76] sm:text-sm
              "
				>
					{error}
				</p>
			)}

			{/* =================================================
              SUBMIT BUTTON
          ================================================= */}

			<div className="col-span-6">
				<p
					className="
              mb-4 text-[11px] leading-5
              text-white/60 sm:text-xs
            "
				>
					Your details will open in WhatsApp for review. Send the message to
					contact Trimarga at{" "}
					<span className="font-semibold text-white/85">
						{SITE_CONFIG.phoneDisplay}
					</span>
					.
				</p>

				<button
					type="submit"
					className="
                inline-flex min-h-[46px]
                w-full items-center justify-center
                gap-3 rounded-full
                bg-[#FBAF01] px-8 py-3
                text-sm font-extrabold
                text-[#0A0907]
                transition-all duration-300
                hover:bg-[#FFC73D]
                active:scale-[0.98]
                sm:w-auto sm:min-w-[170px]
              "
				>
					Submit
					<Send className="h-4 w-4" />
				</button>
			</div>
		</form>
	);

	if (inline) {
		return (
			<section
				id="inline-consultation-form"
				aria-label="Get in touch with us"
				className="w-full min-w-0 border border-white/15 bg-[#110F0C] text-white
				[&_input]:w-full [&_select]:w-full [&_textarea]:w-full
				[&_input]:bg-[#1E1E1E] [&_select]:bg-[#1E1E1E] [&_textarea]:bg-[#1E1E1E]
				[&_input]:p-3 [&_select]:p-3 [&_textarea]:p-3
				[&_input]:text-sm [&_select]:text-sm [&_textarea]:text-sm"
			>
				<div className="border-b border-white/10 px-4 py-5 sm:px-7">
					<h2 className="font-serif text-2xl font-bold text-[#FBAF01]">
						Get in touch with us
					</h2>
					<p className="mt-2 text-sm text-white/70">
						Tell us how we can help your business.
					</p>
				</div>
				{consultationForm}
			</section>
		);
	}

	return (
		<>
			{/* ===================================================
          FLOATING BUTTONS
      =================================================== */}

			<div className="pointer-events-none fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
				{/* BACK TO TOP BUTTON */}

				<button
					type="button"
					aria-label="Back to top"
					tabIndex={scrolled ? 0 : -1}
					onClick={() =>
						window.scrollTo({
							top: 0,
							behavior: "smooth",
						})
					}
					className={`
            grid h-10 w-10 place-items-center
            rounded-full border border-white/20
            bg-[#110F0C]/95 text-white/80
            backdrop-blur transition-all duration-300
            hover:border-[#FBAF01]
            hover:text-[#FBAF01]
            sm:h-11 sm:w-11
            ${
							scrolled
								? "pointer-events-auto translate-y-0 opacity-100"
								: "pointer-events-none translate-y-3 opacity-0"
						}
          `}
				>
					<ArrowUp className="h-4 w-4" />
				</button>

				{/* WHATSAPP CONTACT BUTTON */}

				<button
					type="button"
					onClick={openForm}
					aria-label="Get in touch on WhatsApp"
					aria-haspopup="dialog"
					className="
            group pointer-events-auto relative
            inline-flex items-center overflow-hidden
            rounded-full bg-[#FBAF01]
            p-3.5 text-[#0A0907]
            shadow-[0_8px_30px_rgba(251,175,1,0.28)]
            transition-all duration-300
            hover:shadow-[0_12px_38px_rgba(251,175,1,0.4)]
            sm:p-4
          "
				>
					<MessageCircle className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />

					<span
						className="
            max-w-0 overflow-hidden whitespace-nowrap
            text-xs font-extrabold uppercase
            tracking-[0.08em]
            transition-all duration-300
            sm:group-hover:ml-2
            sm:group-hover:max-w-[12rem]
          "
					>
						Get in touch
					</span>
				</button>
			</div>

			{/* ===================================================
          CONTACT MODAL
      =================================================== */}

			<dialog
				ref={dialogRef}
				className="tm-contact"
				aria-labelledby="tm-contact-title"
				onCancel={(event) => {
					event.preventDefault();

					closeForm();
				}}
				onClick={(event) => {
					if (event.target !== dialogRef.current) {
						return;
					}

					const rect = dialogRef.current.getBoundingClientRect();

					const clickedOutside =
						event.clientX < rect.left ||
						event.clientX > rect.right ||
						event.clientY < rect.top ||
						event.clientY > rect.bottom;

					if (clickedOutside) {
						closeForm();
					}
				}}
			>
				{/* =================================================
            FIXED MODAL HEADER
        ================================================= */}

				<div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2 sm:px-7 sm:py-3 rounded-md">
					<div>
						<h2
							id="tm-contact-title"
							className="text-[20px] font-extrabold leading-tight tracking-tight text-[#FBAF01] sm:text-[28px]"
						>
							Get in touch with us
						</h2>

						<p className="mt-1 text-[11px] text-white/55 sm:text-xs">
							Tell us how we can help your business.
						</p>
					</div>

					{/* CLOSE BUTTON */}

					<button
						type="button"
						onClick={closeForm}
						aria-label="Close contact form"
						className="
              grid h-11 w-11 shrink-0
              place-items-center rounded-full
              text-white transition-colors
              hover:bg-white/10 hover:text-[#FBAF01]
            "
					>
						<X className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
					</button>
				</div>

				{/* =================================================
            SCROLLABLE CONTACT FORM
        ================================================= */}

				{consultationForm}
			</dialog>
		</>
	);
}
