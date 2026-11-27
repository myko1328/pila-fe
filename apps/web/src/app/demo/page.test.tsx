import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DemoPage from "./page";

describe("DemoPage", () => {
  it("provides a dedicated local proof-of-concept reproduction surface", () => {
    render(<DemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Dinhi magsugod ang Pila demo." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Pangunang cyan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ablihi ang orihinal nga reference" })).toHaveAttribute(
      "href",
      "https://claude.ai/artifact/QzSmBKWsZF24QUdQvNm4VZ",
    );
  });
});
