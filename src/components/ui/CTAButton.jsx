import React from "react";

export default function CTAButton({ text, onClick, href, className }) {
  // If href is provided, render an <a> tag, otherwise a <button>
  if (href) {
    return (
      <a
        href={href}
        className={`bg-yellow-500 text-black font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 ${className}`}
      >
        {text}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`bg-yellow-500 text-black font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 ${className}`}
    >
      {text}
    </button>
  );
}
