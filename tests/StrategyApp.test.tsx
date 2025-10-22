import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import StrategyApp from "@/components/StrategyApp";

function sectionHeading() {
  return screen.getByRole("heading", { level: 2 });
}

describe("StrategyApp navigation", () => {
  it("opens on Campaign Basics with Back disabled", () => {
    render(<StrategyApp />);
    expect(sectionHeading()).toHaveTextContent("Campaign Basics");
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
  });

  it("walks forward and back through the sections", async () => {
    const user = userEvent.setup();
    render(<StrategyApp />);

    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(sectionHeading()).toHaveTextContent("Market Intelligence");

    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(sectionHeading()).toHaveTextContent("Strategy Selection");

    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(sectionHeading()).toHaveTextContent("Strategic Objectives");
  });

  it("shows Finish on the last section", async () => {
    const user = userEvent.setup();
    render(<StrategyApp />);
    for (let i = 0; i < 11; i += 1) {
      await user.click(screen.getByRole("button", { name: "Next" }));
    }
    expect(sectionHeading()).toHaveTextContent("Timeline Management");
    expect(screen.getByRole("button", { name: "Finish" })).toBeInTheDocument();
  });

  it("jumps to a section picked in the step list", async () => {
    const user = userEvent.setup();
    render(<StrategyApp />);
    const [sidebar] = screen.getAllByRole("navigation", {
      name: "Campaign steps",
    });
    await user.click(
      within(sidebar).getByRole("button", { name: "Strategic Objectives" })
    );
    expect(sectionHeading()).toHaveTextContent("Strategic Objectives");
    expect(
      within(sidebar).getByRole("button", { name: "Strategic Objectives" })
    ).toHaveAttribute("aria-current", "step");
  });
});

describe("StrategyApp personas", () => {
  async function openMarketIntelligence() {
    const user = userEvent.setup();
    render(<StrategyApp />);
    await user.click(screen.getByRole("button", { name: "Next" }));
    return user;
  }

  it("creates a new audience that then appears in the list", async () => {
    const user = await openMarketIntelligence();

    await user.click(screen.getByRole("button", { name: /select target audience/i }));
    await user.click(screen.getByRole("menuitem", { name: /create new audience/i }));

    const dialog = screen.getByRole("dialog");
    const save = within(dialog).getByRole("button", { name: "Save Changes" });
    expect(save).toBeDisabled();

    await user.type(within(dialog).getByLabelText("Persona name"), "Weekend cyclist");
    await user.click(save);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /select target audience/i }));
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Weekend cyclist" })
    ).toBeInTheDocument();
  });

  it("starts a fresh draft each time Create New Audience opens", async () => {
    const user = await openMarketIntelligence();
    const openCreate = async () => {
      await user.click(screen.getByRole("button", { name: /select target audience/i }));
      await user.click(screen.getByRole("menuitem", { name: /create new audience/i }));
    };

    await openCreate();
    await user.type(screen.getByLabelText("Persona name"), "Draft");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await openCreate();
    expect(screen.getByLabelText("Persona name")).toHaveValue("");
  });

  it("removes an audience from the edit dialog", async () => {
    const user = await openMarketIntelligence();

    await user.click(screen.getByRole("button", { name: /select target audience/i }));
    await user.click(screen.getByRole("menuitem", { name: "Edit Designer" }));
    await user.click(
      within(screen.getByRole("dialog")).getByRole("button", { name: "Remove" })
    );

    await user.click(screen.getByRole("button", { name: /select target audience/i }));
    expect(
      screen.queryByRole("menuitemcheckbox", { name: "Designer" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Developer" })
    ).toBeInTheDocument();
  });

  it("keeps selected audiences after leaving the section", async () => {
    const user = await openMarketIntelligence();

    await user.click(screen.getByRole("button", { name: /select target audience/i }));
    const marketer = screen.getByRole("menuitemcheckbox", { name: "Marketer" });
    await user.click(marketer);
    expect(marketer).toHaveAttribute("aria-checked", "true");
    await user.keyboard("{Escape}");
    expect(
      screen.getByRole("button", { name: "Unselect Marketer" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /1 audience selected/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(
      screen.getByRole("button", { name: /1 audience selected/i })
    ).toBeInTheDocument();
  });
});
