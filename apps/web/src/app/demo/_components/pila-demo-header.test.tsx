import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import { PilaDemoHeader } from "./pila-demo-header";

describe("PilaDemoHeader", () => {
  it("renders the reference brand statement and tab-local demo status", () => {
    render(
      <DemoLocaleProvider>
        <PilaDemoHeader />
      </DemoLocaleProvider>,
    );

    expect(screen.getByText("Pila")).toHaveClass("pila-type-logo");
    expect(
      screen.getByText("Pangita og serbisyo, tan-awa ang pila, kuha og numero."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Status sa demo: sa kini nga tab ra")).toHaveTextContent(
      "Demo · sa kini nga tab ra",
    );
  });
});
