import { describe, it, expect } from "vitest";
import { noteDraftStatus } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("noteDraftStatus", () => {
  it("lets a new note be saved", () => {
    expect(noteDraftStatus("Remember Result<T>", null)).toEqual({
      length: 18,
      max: MAX_NOTE_LENGTH,
      tooLong: false,
      unsaved: true,
      canSave: true,
    });
  });

  it("has nothing to save when the draft matches the saved note", () => {
    const status = noteDraftStatus("same", "same");
    expect(status.unsaved).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("has nothing to save for an empty box with no saved note", () => {
    const status = noteDraftStatus("", null);
    expect(status.unsaved).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("does not offer to save a whitespace-only draft", () => {
    const status = noteDraftStatus("   \n", "old note");
    expect(status.unsaved).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("ignores surrounding whitespace the server trims away", () => {
    const status = noteDraftStatus("  same\n", "same");
    expect(status.length).toBe(4);
    expect(status.unsaved).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("measures the limit after trimming", () => {
    const status = noteDraftStatus(` ${"a".repeat(MAX_NOTE_LENGTH)} `, null);
    expect(status.tooLong).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("allows a note exactly at the limit", () => {
    const status = noteDraftStatus("a".repeat(MAX_NOTE_LENGTH), null);
    expect(status.tooLong).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("flags a note one character over the limit and blocks saving", () => {
    const status = noteDraftStatus("a".repeat(MAX_NOTE_LENGTH + 1), null);
    expect(status.length).toBe(MAX_NOTE_LENGTH + 1);
    expect(status.tooLong).toBe(true);
    expect(status.canSave).toBe(false);
  });
});
