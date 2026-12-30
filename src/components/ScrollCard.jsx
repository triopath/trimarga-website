import React, { useEffect, useRef, useState } from "react";

export default function ScrollCard({
  children,
  direction = "bottom",
  duration = 1000,
  delay = 0,
  className = "",
  ...props
}) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          setVisible(true);
          observer.unobserve(card);
        }
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return (
    <article
      {...props}
      ref={cardRef}
      className={`
        scroll-card
        scroll-card-${direction}
        ${visible ? "scroll-card-visible" : ""}
        ${className}
      `}
      style={{
        ...props.style,
        "--card-duration": `${duration}ms`,
        "--card-delay": `${delay}ms`,
      }}
    >
      {children}
    </article>
  );
}