let lockCount = 0;
let savedOverflow = "";
let savedPaddingRight = "";

/**
 * Ref-counted document.body scroll lock with scrollbar-width compensation.
 * Prevents the 15-17px Windows scrollbar jump (which otherwise resizes the WebGL
 * <Canvas> and triggers a 1-frame clear/blink when opening a project overlay).
 */
export function acquireBodyScrollLock(): () => void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return () => {};
  }

  if (lockCount === 0) {
    const scrollbarWidth = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth
    );
    savedOverflow = document.body.style.overflow;
    savedPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      document.documentElement.style.setProperty(
        "--scrollbar-comp",
        `${scrollbarWidth}px`
      );
    }
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.body.style.overflow = savedOverflow;
      document.body.style.paddingRight = savedPaddingRight;
      document.documentElement.style.removeProperty("--scrollbar-comp");
    }
  };
}
