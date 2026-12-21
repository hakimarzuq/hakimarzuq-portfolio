let lockCount = 0;
let savedOverflow = "";

/**
 * Ref-counted document.body scroll lock.
 * Prevents overlapping overlays (e.g. LiquidIntro Act V & ProjectCaseStudyView)
 * from prematurely restoring scroll while another consumer still requires lock.
 */
export function acquireBodyScrollLock(): () => void {
  if (typeof document === "undefined") {
    return () => {};
  }

  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.body.style.overflow = savedOverflow;
    }
  };
}
