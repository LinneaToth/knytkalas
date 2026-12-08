type Props = {
  alertIssues: string[];
  otherIssues: string[];
  justify: "end" | "start" | "center";
};

export default function IssuePills({
  alertIssues,
  otherIssues,
  justify,
}: Props) {
  const flexJustify = "justify-" + justify;

  return (
    <section className={`flex w-full ${flexJustify} flex-wrap gap-3`}>
      {alertIssues.map((issue) => (
        <div
          key={"issue" + issue}
          className={`bg-card-background text-primary-darkest border-error flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold`}
        >
          {issue}
        </div>
      ))}

      {otherIssues.map((issue) => (
        <div
          key={"issue" + issue}
          className="bg-card-background text-primary-darkest rounded-full px-3 py-1 text-xs"
        >
          {issue}
        </div>
      ))}
    </section>
  );
}
