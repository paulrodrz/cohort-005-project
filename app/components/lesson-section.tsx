import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "~/components/ui/card";

/**
 * The shell shared by the panels under a lesson (notes, discussion), so they
 * read as one set rather than each inventing its own header and spacing.
 */
export function LessonSection({
  icon: Icon,
  title,
  aside,
  children,
}: {
  icon: LucideIcon;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card className="mb-8 gap-4 p-6">
      <div className="flex items-center gap-2">
        <Icon className="size-5 text-primary" />
        <h2 className="text-xl font-semibold">{title}</h2>
        {aside && (
          <div className="ml-auto text-xs text-muted-foreground">{aside}</div>
        )}
      </div>
      {children}
    </Card>
  );
}
