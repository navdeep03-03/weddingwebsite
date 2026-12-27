import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { image } from "./content.js";

export function Botanical({ className = "" }) {
  return (
    <svg
      className={"botanical " + className}
      viewBox="0 0 270 330"
      fill="none"
      stroke="currentColor"
      strokeWidth=".8"
      aria-hidden="true"
    >
      <path d="M13 321c65-14 117-60 140-110 24-54 20-106 9-143M40 315c48-19 57-55 59-94 1-40-11-81-32-113M88 291c54-13 104-38 140-87M121 259c-10-46 4-97 37-126M145 231c36-10 61-43 71-87M100 231c-29-18-53-25-75-22M151 206c-14-34-33-57-63-74M167 173c32-27 48-62 49-90" />
      <path d="M150 76c-12-3-23-13-20-22 1-5 9-8 16-5-6-12-3-23 4-25 6-1 11 3 14 12 3-11 11-19 17-15 5 4 4 13-1 22 11-5 20-2 20 4 0 10-14 18-28 21-2 3-4 5-8 5-4 3-8 4-14 3Zm13-4c-4-7-7-16-6-24m7 23c3-9 8-17 15-22m-17 22c-7-8-13-11-18-12m22 10c8-4 15-6 21-6M159 66c-3-7-4-17-1-21 3 3 6 7 6 16 2-8 6-13 9-14 1 7-1 12-8 21" />
      <path d="M62 113c-9 4-24 1-29-7-3-5 1-10 9-10-10-7-14-15-10-20 6-4 14 0 20 6-2-10 0-18 7-19 8 0 13 12 13 21 7-6 16-7 19-2 5 10-7 23-21 29l-8 2Zm4-4c-2-8-4-13-9-19m10 18c3-9 6-13 12-18m-15 20c-6-4-12-7-18-8" />
      <path d="M226 205c4-9 0-20 4-26 3-4 9-3 12 2 1-8 6-13 11-10 6 4 4 12-1 18 7-2 12 0 12 5-2 8-18 14-32 14l-6-3Zm4 1c7-8 11-12 17-16M27 210c-4-6-13-10-20-7 3 8 11 12 20 7ZM215 147c-2-9 2-18 8-22 1 10-1 16-8 22ZM215 85c-4-7-4-19 3-24 6 9 3 17-3 24ZM89 135c-6-2-12-9-12-15 7 0 12 6 12 15Z" />
      <path d="M48 306c-3-11-12-28-22-31-1 13 6 25 22 31Zm1-1c8-12 20-20 33-18-7 12-20 17-33 18Zm27-35c-2-15-12-25-25-30 1 12 11 24 25 30Zm20-19c9-13 25-20 38-17-7 12-20 18-38 17ZM96 212c-8-12-24-19-41-17 8 12 24 16 41 17Zm1-15c8-16 8-31-3-45-7 13-4 30 3 45Zm30 30c-2-19-9-34-22-40-1 15 9 32 22 40Zm9-59c-3-17 0-30 11-38 2 14-3 26-11 38Zm17 36c10-15 27-25 42-21-9 16-24 22-42 21Zm10-27c-2-16-10-30-22-34 0 13 10 25 22 34Zm4-28c9-14 11-29 4-40-7 10-8 26-4 40Zm30 70c-1-14 4-25 14-30 2 12-4 23-14 30Zm-16 34c13-13 28-15 40-12-10 11-25 15-40 12Zm18-134c1-14-6-26-17-29 1 14 8 24 17 29Z" />
      <path
        d="M48 305l-13-21m16 19 18-10m7-24-15-21m36 1 24-11m-26-27-28-12m30-4-2-30m31 59-15-28m24-30 9-25m10 61 29-15m-21-12-16-23m20-6 3-27m27 97 9-19m-24 55 29-9m-13-126-11-19"
        opacity=".65"
      />
    </svg>
  );
}

export function Ornament() {
  const reduced = useReducedMotion();
  return (
    <svg
      className="ornament"
      viewBox="0 0 134 20"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M1 10h50m32 0h50M67 2c2 5 5 6 9 8-4 2-7 3-9 8-2-5-5-6-9-8 4-2 7-3 9-8Z"
        stroke="currentColor"
        initial={reduced ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85 }}
      />
      <path
        d="M54 10h1m24 0h1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Photo({ file, alt = "", eager = false, ...props }) {
  return (
    <img
      src={image(file)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...props}
    />
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 19 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Button({
  children,
  href = "#contact",
  variant = "",
  className = "",
}) {
  return (
    <a href={href} className={"button " + variant + " " + className}>
      {children}
    </a>
  );
}

export function TextLink({ children, href, onClick, ...props }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      className="text-link"
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      {...props}
    >
      {children}
      <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
    </Tag>
  );
}

export function Modal({ children, onClose, label, onKeyDown, variant = "" }) {
  const dialog = useRef(null);
  useEffect(() => {
    const active = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (active instanceof HTMLElement) active.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={"modal " + variant}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div className="modal-content">
        <button
          className="icon-button modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={23} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
