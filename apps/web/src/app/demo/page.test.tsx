import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DemoPage from "./page";

describe("DemoPage", () => {
  it("provides a dedicated local proof-of-concept reproduction surface", () => {
    render(<DemoPage />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Unsa imong kinahanglan?" }),
    ).toBeVisible();
    expect(
      screen.queryByText("Lokal nga reproduction sa proof of concept"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Reusable UI primitives" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pag-ahit 1 ang bukas karon" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Gupit 2 ang bukas karon" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("heading", { level: 3, name: /Sample Gupitan Express/ })).toBeVisible();
    expect(screen.getByRole("heading", { level: 3, name: /Sample Barbershop/ })).toBeVisible();
    expect(screen.getByText("Pwede kumuha og numero hangtod 7:40 PM")).toBeVisible();
    expect(screen.getAllByRole("button", { name: "Apil sa pila" })).toHaveLength(2);

    const sampleClock = screen.getByRole("combobox", { name: "Sample nga oras" });
    expect(sampleClock).toHaveValue("14:00");
    expect(screen.getByRole("option", { name: "Tinuod nga oras" })).toBeInTheDocument();
    expect(screen.getByText("Gigamit nga oras: 2:00 PM")).toBeVisible();

    fireEvent.change(sampleClock, { target: { value: "18:45" } });
    expect(screen.getByRole("button", { name: "Hugas sa awto 0 ang bukas karon" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Pa-check-up 0 ang bukas karon" })).toBeVisible();
    expect(screen.getByText("Hapit magsira", { exact: true })).toBeVisible();
    expect(screen.getByRole("button", { name: "Ulahi na sa pag-apil" })).toBeDisabled();

    fireEvent.change(sampleClock, { target: { value: "20:30" } });
    expect(screen.getByText("Sirado ang tanang shop karon.")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Sulayi ang sample sa 2:00 PM" }));
    expect(sampleClock).toHaveValue("14:00");

    fireEvent.click(screen.getByRole("button", { name: "Hilot 1 ang bukas karon" }));
    expect(screen.getByRole("button", { name: "Hilot 1 ang bukas karon" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("heading", { level: 3, name: /Sample Hilot & Spa/ })).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "Tag-iya ko sa shop" }));
    expect(screen.getByRole("heading", { level: 1, name: "Sample Barbershop" })).toBeVisible();
    expect(screen.getByText("Bukas hangtod 7:00 PM · 2 ang naka-duty")).toBeVisible();

    fireEvent.change(sampleClock, { target: { value: "real-time" } });
    expect(sampleClock).toHaveValue("real-time");
  });
});
