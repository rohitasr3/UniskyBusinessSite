import { BRAND_IDENTITY } from "@/data/company";
import { assetUrl } from "@/lib/assets";

interface UniskyMarkProps {
  className?: string;
  size?: "header" | "footer" | "compact";
}

/**
 * Renders the exact supplied Unisky logo asset without recreating, distorting, or modifying it.
 */
export function UniskyMark({
  className = "",
  size = "header",
}: UniskyMarkProps) {
  const heightClass =
    size === "footer"
      ? "h-20 md:h-24"
      : size === "compact"
        ? "h-11"
        : "h-12 sm:h-14 md:h-16";

  return (
    <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetUrl(BRAND_IDENTITY.logoSrc)}
        alt={`${BRAND_IDENTITY.name} — ${BRAND_IDENTITY.tagline}`}
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
