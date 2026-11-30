import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DemoPage from "./page";

describe("DemoPage", () => {
  it("provides a dedicated local proof-of-concept reproduction surface", () => {
    render(<DemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Dinhi magsugod ang Pila demo." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Pangunang cyan")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Reusable UI primitives" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dili mahimo" })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Ablihi ang orihinal nga reference" })).toHaveAttribute(
      "href",
      "https://claude.ai/artifact/QzSmBKWsZF24QUdQvNm4VZ",
    );

    fireEvent.click(screen.getByRole("tab", { name: "Tag-iya ko sa shop" }));
    expect(screen.getByRole("heading", { level: 1, name: "Sample Barbershop" })).toBeVisible();
    expect(screen.getByText("Bukas hangtod 7:00 PM · 2 ang naka-duty")).toBeVisible();
  });
});
