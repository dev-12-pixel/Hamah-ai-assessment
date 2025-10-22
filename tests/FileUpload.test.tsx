import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import FileUpload from "@/components/FileUpload";

function Harness() {
  const [files, setFiles] = useState<File[]>([]);
  return <FileUpload uploadedFiles={files} onFilesChange={setFiles} />;
}

function fileInput(container: HTMLElement) {
  return container.querySelector('input[type="file"]') as HTMLInputElement;
}

describe("FileUpload", () => {
  it("lists valid files and reports rejected ones from the same batch", async () => {
    const user = userEvent.setup({ applyAccept: false });
    const { container } = render(<Harness />);

    await user.upload(fileInput(container), [
      new File(["%PDF"], "brief.pdf", { type: "application/pdf" }),
      new File(["png"], "logo.png", { type: "image/png" }),
    ]);

    expect(screen.getByText("brief.pdf")).toBeInTheDocument();
    expect(screen.queryByText("logo.png")).not.toBeInTheDocument();
    expect(
      screen.getByText(/logo\.png: only PDF, XLSX and Word files/)
    ).toBeInTheDocument();
  });

  it("removes a file from the list", async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness />);

    await user.upload(
      fileInput(container),
      new File(["%PDF"], "brief.pdf", { type: "application/pdf" })
    );
    await user.click(screen.getByRole("button", { name: "Remove brief.pdf" }));

    expect(screen.queryByText("brief.pdf")).not.toBeInTheDocument();
  });

  it("accepts the same file again after it was removed", async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness />);
    const file = new File(["%PDF"], "brief.pdf", { type: "application/pdf" });

    await user.upload(fileInput(container), file);
    await user.click(screen.getByRole("button", { name: "Remove brief.pdf" }));
    await user.upload(fileInput(container), file);

    expect(screen.getByText("brief.pdf")).toBeInTheDocument();
  });
});
