"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      className="pill pill--outline cv-print"
      aria-label="Print this CV page"
      onClick={() => window.print()}
    >
      Print page
    </button>
  );
}
