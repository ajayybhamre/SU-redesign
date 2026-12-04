import { useEffect, useRef } from "react";

const NPF_SCRIPT_SRC = "https://widgets.in4.nopaperforms.com/emwgts.js";

/**
 * NoPaperForms embeddable widget.
 *
 * The NPF script scans the page for `.npf_wgts` divs only when it runs.
 * In a React app the div appears later (after the preloader, when the popup
 * opens, on route change), so we inject the script AFTER this div mounts,
 * and remove it again on unmount so the next mount triggers a fresh scan.
 */
export default function NpfWidget({ widgetId, height = "430px", className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!widgetId) return;

    // Remove any old copy so the script runs again and finds this div
    document
      .querySelectorAll(`script[src^="${NPF_SCRIPT_SRC}"]`)
      .forEach((s) => s.remove());

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = NPF_SCRIPT_SRC;
    document.body.appendChild(script);

    const container = containerRef.current;

    return () => {
      script.remove();
      // Clear the iframe NPF injected, in case the same div is reused
      if (container) container.innerHTML = "";
    };
  }, [widgetId]);

  return (
    <div
      ref={containerRef}
      className={`npf_wgts ${className}`}
      data-height={height}
      data-w={widgetId}
    />
  );
}
