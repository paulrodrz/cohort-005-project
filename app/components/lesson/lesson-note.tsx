import { useState } from "react";
import { useFetcher } from "react-router";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import { LessonSection } from "~/components/lesson-section";
import { noteDraftStatus, type NoteDraftStatus } from "~/modules/lesson-notes";
import { Lock, NotebookPen } from "lucide-react";
import { cn, formatRelativeTime } from "~/lib/utils";
import { type LessonLoaderData } from "./types";

type SavedNote = LessonLoaderData["note"];

const privacyNote = (
  <span className="flex items-center gap-1">
    <Lock className="size-3" />
    Only you can see these
  </span>
);

export function LessonNote({ note }: { note: SavedNote }) {
  const fetcher = useFetcher<{ ok: boolean; error?: string }>();
  const [draft, setDraft] = useState(note?.body ?? "");
  const isSaving = fetcher.state !== "idle";
  const status = noteDraftStatus(draft, note?.body ?? null);

  return (
    <LessonSection icon={NotebookPen} title="Your notes" aside={privacyNote}>
      <fetcher.Form method="post" className="space-y-2">
        <input type="hidden" name="intent" value="save-note" />
        <Textarea
          name="body"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Jot down what you want to remember from this lesson..."
          aria-label="Your notes"
          className="min-h-32 resize-y"
        />
        <div className="flex items-center gap-3">
          <Button
            type="submit"
            size="sm"
            disabled={isSaving || !status.canSave}
          >
            {isSaving ? "Saving..." : "Save note"}
          </Button>
          <NoteState note={note} status={status} error={fetcher.data?.error} />
          <span
            className={cn(
              "ml-auto text-xs",
              status.tooLong ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {status.length} / {status.max}
          </span>
        </div>
      </fetcher.Form>
    </LessonSection>
  );
}

function NoteState({
  note,
  status,
  error,
}: {
  note: SavedNote;
  status: NoteDraftStatus;
  error: string | undefined;
}) {
  if (error) return <span className="text-sm text-destructive">{error}</span>;
  if (status.unsaved) {
    return (
      <span className="text-xs text-muted-foreground">Unsaved changes</span>
    );
  }
  if (!note) return null;
  return (
    <span suppressHydrationWarning className="text-xs text-muted-foreground">
      Saved · last edited {formatRelativeTime(note.updatedAt)}
    </span>
  );
}
