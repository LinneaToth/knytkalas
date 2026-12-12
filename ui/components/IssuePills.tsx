type Props = {
  alertIssues: string[];
  otherIssues: string[];
};

export default function IssuePills({ alertIssues, otherIssues }: Props) {
  return (
    <section className="flex w-full flex-wrap gap-3">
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
