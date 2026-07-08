"use client";

/**
 * Quiet, editorial background — no "aurora blobs".
 * A single soft wash at the top plus a faint hairline grid that
 * dissolves toward the center. Purely decorative.
 */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
      {/* faint hairline grid, fading out */}
      <div
        className="absolute inset-x-0 top-0 h-[80vh] hairline-grid opacity-[0.5]"
        style={{
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% -10%, #000 0%, transparent 65%)",
          maskImage:
            "radial-gradient(120% 80% at 50% -10%, #000 0%, transparent 65%)",
        }}
      />

      {/* single soft brand wash near the top */}
      <div
        className="absolute -top-40 left-1/2 h-[38rem] w-[70rem] -translate-x-1/2 rounded-[100%] opacity-[0.10] blur-3xl"
        style={{ background: "rgb(var(--brand))" }}
      />

      {/* barely-there warm/cool corner tint for depth */}
      <div
        className="absolute -right-32 top-1/3 h-[32rem] w-[32rem] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "rgb(var(--brand-3))" }}
      />
    </div>
  );
}
