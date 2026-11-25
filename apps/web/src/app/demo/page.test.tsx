import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DemoPage from "./page";

describe("DemoPage", () => {
  it("provides a dedicated local proof-of-concept reproduction surface", () => {
    render(<DemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "The Pila demo starts here." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Primary cyan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open original reference" })).toHaveAttribute(
      "href",
      "https://claude.ai/artifact/QzSmBKWsZF24QUdQvNm4VZ",
    );
  });
});
