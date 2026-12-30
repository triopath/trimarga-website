import React, { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Maximize2, X } from "lucide-react";

export default function PortfolioCard({ project, index, tone, url }) {
	const { name, image, category } = project;

	const cursorRef = useRef(null);

	const handleMouseMove = (event) => {
		const cursor = cursorRef.current;

		if (!cursor) return;

		const rect = event.currentTarget.getBoundingClientRect();

		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;

		cursor.style.left = `${x}px`;
		cursor.style.top = `${y}px`;
	};

	const live = url && (
		<a
			className="tw-live"
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`Visit ${name} in a new tab`}
		>
			View live
			<ArrowUpRight size={17} aria-hidden="true" />
		</a>
	);

	return (
		<article className="tw-card" style={{ "--tone": tone }}>
			<Dialog.Root>
				<Dialog.Trigger asChild>
					<button
						type="button"
						className="tw-art"
						disabled={!image}
						aria-label={`Preview ${name}`}
						onMouseEnter={handleMouseMove}
						onMouseMove={handleMouseMove}
					>
						{/* Website Screenshot */}
						<span className="tw-frame">
							<span className="tw-chrome" aria-hidden="true">
								<i />
								<i />
								<i />
							</span>

							{image ? (
								<img
									src={image}
									loading={index < 2 ? "eager" : "lazy"}
									alt=""
									draggable={false}
								/>
							) : (
								"Preview unavailable"
							)}
						</span>

						{/* Custom OPEN Cursor */}
						{image && (
							<span
								ref={cursorRef}
								className="tw-open-cursor"
								aria-hidden="true"
							>
								OPEN
							</span>
						)}

						{/* Expand Icon */}
						{image && (
							<span className="tw-expand">
								<Maximize2 size={15} />
							</span>
						)}
					</button>
				</Dialog.Trigger>

				{/* Project Details */}
				<div className="tw-details">
					<div>
						<p>{category}</p>
						<h2>{name}</h2>
					</div>

					{live}
				</div>

				{/* Preview Modal */}
				<Dialog.Portal>
					<Dialog.Overlay className="tw-shade" />

					<Dialog.Content className="tw-dialog" aria-describedby={undefined}>
						<div className="tw-top">
							<Dialog.Title>{name}</Dialog.Title>

							<Dialog.Close aria-label="Close preview">
								<X size={20} />
							</Dialog.Close>
						</div>

						{image && <img src={image} alt={`${name} homepage`} />}

						<div className="tw-top">
							<span>{category}</span>
							{live}
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</article>
	);
}
