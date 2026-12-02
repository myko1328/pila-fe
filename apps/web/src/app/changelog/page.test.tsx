import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ChangelogPage from "./page";

describe("ChangelogPage", () => {
  it("separates shipped updates from the next planned implementation", () => {
    render(<ChangelogPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Changelog" })).toBeInTheDocument();
    expect(screen.getByText("December 2, 2026")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Availability states and sample clock completed" }),
    ).toBeInTheDocument();
    expect(screen.getByText("UI-015 · 3 points")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View the full sprint plan" })).toHaveAttribute(
      "href",
      "/roadmap",
    );
  });
});
