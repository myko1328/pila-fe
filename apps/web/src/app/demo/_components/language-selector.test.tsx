import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import { PilaDemoHeader } from "./pila-demo-header";

describe("LanguageSelector", () => {
  it("defaults to Bisaya and changes the mock locale without navigation", async () => {
    render(
      <DemoLocaleProvider>
        <PilaDemoHeader />
      </DemoLocaleProvider>,
    );

    const english = screen.getByRole("button", { name: "English" });
    const bisaya = screen.getByRole("button", { name: "Bisaya" });

    expect(bisaya).toHaveAttribute("aria-pressed", "true");
    expect(english).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText("Pangita og serbisyo, tan-awa ang pila, kuha og numero."),
    ).toBeVisible();

    fireEvent.click(english);

    await waitFor(() => {
      expect(english).toHaveAttribute("aria-pressed", "true");
    });
    expect(bisaya).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Find a service, check the line, take a number.")).toBeVisible();
  });
});
