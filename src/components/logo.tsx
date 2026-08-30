import Image from "next/image";

export function BrandLogo({
  size = "header",
}: {
  size?: "header" | "footer" | "hero";
}) {
  const className =
    size === "footer"
      ? "brand-logo brand-logo-footer"
      : size === "hero"
        ? "hero-mark"
        : "brand-logo";

  const height = size === "hero" ? 220 : size === "footer" ? 52 : 44;
  const width = Math.round(height * (488 / 331));

  return (
    <span className={className}>
      <Image
        src="/brand/mds-logo.png"
        alt="Modern Day Sports"
        width={width}
        height={height}
        className="brand-logo-img"
        priority={size === "header"}
      />
    </span>
  );
}
