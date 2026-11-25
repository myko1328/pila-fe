import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("introduces Pila and links to the public roadmap", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Find a service. Check the line. Take a number.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Follow the build" })).toHaveAttribute(
      "href",
      "/roadmap",
    );
    expect(screen.getByRole("link", { name: "Open local demo" })).toHaveAttribute("href", "/demo");
  });
});
