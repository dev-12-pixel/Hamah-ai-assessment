import { describe, expect, it } from "vitest";
import { MAX_FILE_BYTES, checkFiles, mergeFiles } from "@/lib/files";

function makeFile(name: string, type: string, size = 10, lastModified = 1) {
  const file = new File(["x"], name, { type, lastModified });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

describe("checkFiles", () => {
  it("accepts PDF, XLSX and Word documents", () => {
    const files = [
      makeFile("brief.pdf", "application/pdf"),
      makeFile(
        "budget.xlsx",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ),
      makeFile(
        "notes.docx",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ),
      makeFile("old.doc", "application/msword"),
    ];
    expect(checkFiles(files)).toEqual({ accepted: files, errors: [] });
  });

  it("keeps the valid files of a mixed batch", () => {
    const pdf = makeFile("brief.pdf", "application/pdf");
    const png = makeFile("logo.png", "image/png");
    const { accepted, errors } = checkFiles([pdf, png]);
    expect(accepted).toEqual([pdf]);
    expect(errors).toEqual([
      "logo.png: only PDF, XLSX and Word files are allowed",
    ]);
  });

  it("rejects files over 5 MB", () => {
    const big = makeFile("deck.pdf", "application/pdf", MAX_FILE_BYTES + 1);
    expect(checkFiles([big]).errors).toEqual([
      "deck.pdf: file must be smaller than 5 MB",
    ]);
  });

  it("allows exactly 5 MB", () => {
    const edge = makeFile("deck.pdf", "application/pdf", MAX_FILE_BYTES);
    expect(checkFiles([edge]).accepted).toEqual([edge]);
  });

  it("falls back to the extension when the browser reports no type", () => {
    const doc = makeFile("Research.DOC", "");
    const txt = makeFile("readme.txt", "");
    const { accepted, errors } = checkFiles([doc, txt]);
    expect(accepted).toEqual([doc]);
    expect(errors).toHaveLength(1);
  });

  it("does not trust a misleading extension when a type is present", () => {
    const fake = makeFile("photo.pdf", "image/jpeg");
    expect(checkFiles([fake]).accepted).toEqual([]);
  });
});

describe("mergeFiles", () => {
  it("appends new files and skips ones already listed", () => {
    const a = makeFile("a.pdf", "application/pdf", 10, 1);
    const aAgain = makeFile("a.pdf", "application/pdf", 10, 1);
    const b = makeFile("b.pdf", "application/pdf", 10, 2);
    expect(mergeFiles([a], [aAgain, b])).toEqual([a, b]);
  });
});
