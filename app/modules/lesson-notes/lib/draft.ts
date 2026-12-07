import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraftStatus = {
  length: number;
  max: number;
  tooLong: boolean;
  unsaved: boolean;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string | null
): NoteDraftStatus {
  // The save action trims before it checks the limit and stores the body, so
  // the editor measures and compares the same text the server will keep.
  const kept = draft.trim();
  const length = kept.length;
  const tooLong = length > MAX_NOTE_LENGTH;
  const unsaved = kept !== (savedBody ?? "");

  return {
    length,
    max: MAX_NOTE_LENGTH,
    tooLong,
    unsaved,
    // The save action rejects an empty note, so the button does not offer it.
    canSave: unsaved && length > 0 && !tooLong,
  };
}
