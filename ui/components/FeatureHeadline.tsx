type Props = {
  size?: "medium" | "large";
  children: string;
  extraStyling?: string;
  color?: string;
};

export default function FeatureHeadline({
  children,
  size = "medium",
  extraStyling,
  color,
}: Props) {
  let styling =
    `relative z-10 ${color ? ` text-${color} ` : "text-secondary"} font-bagel ` +
    (extraStyling ? `${extraStyling} ` : "");

  styling += size === "medium" ? "text-xl md:text-3xl" : "text-5xl";

  return (
    <span className={styling}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -z-10 select-none [-webkit-text-stroke:6px_white]"
      >
        {children}
      </span>
      {children}
    </span>
  );
}
