import { BookOpen, GraduationCap, PlayCircle } from "lucide-react";
import type { LandingStats as Stats } from "~/modules/landing/index.server";

export function LandingStats({ stats }: { stats: Stats }) {
  const figures = [
    { icon: BookOpen, value: stats.courses, label: "Published courses" },
    {
      icon: PlayCircle,
      value: stats.lessons,
      label: "Lessons to work through",
    },
    {
      icon: GraduationCap,
      value: stats.instructors,
      label: "Instructors teaching",
    },
  ];

  return (
    <section className="border-y border-border bg-muted/50">
      <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {figures.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex items-center gap-4 py-6 sm:px-6 sm:first:pl-0"
          >
            <Icon className="size-6 shrink-0 text-primary" />
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-3xl font-bold tabular-nums">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
