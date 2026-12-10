import { asset } from "@/lib/asset";

export function BrandMark({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    // The mark is a small transparent PNG. The image optimizer expects photo sizes.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(tone === "light" ? "/images/logo-light.png" : "/images/logo-dark.png")}
      alt=""
      className={className}
    />
  );
}
