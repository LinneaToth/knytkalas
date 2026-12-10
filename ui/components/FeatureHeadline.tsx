//chunky text with an outline

type Props = {
  children: string;
  className?: string;
};

export default function FeatureHeadline({ children, className = "" }: Props) {
  return (
    <span
      className={`text-secondary font-bagel relative z-10 text-5xl ${className}`}
    >
      {/*outline*/}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -z-10 select-none [-webkit-text-stroke:6px_white]"
      >
        {children}
      </span>
      {/*actual text*/}
      {children}
    </span>
  );
}
