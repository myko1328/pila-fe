import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { Badge, Button, Card, Field, Metric, type TabItem, Tabs } from ".";

describe("shared UI primitives", () => {
  it("renders button, card, badge, and metric variants", () => {
    render(
      <>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button disabled>Disabled</Button>
        <Button type="submit">Submit</Button>

        <Card aria-label="Default card">Default</Card>
        <Card aria-label="Success card" tone="success">
          Success
        </Card>
        <Card aria-label="Error card" tone="error">
          Error
        </Card>

        <Badge>Default badge</Badge>
        <Badge tone="success">Success badge</Badge>
        <Badge tone="warning">Warning badge</Badge>
        <Badge tone="error">Error badge</Badge>

        <Metric label="Default metric" value="1" />
        <Metric label="Success metric" tone="success" value="2" />
        <Metric helper="Expected soon" label="Warning metric" tone="warning" value="3" />
      </>,
    );

    expect(screen.getByRole("button", { name: "Primary" }).className).toContain("primary");
    expect(screen.getByRole("button", { name: "Primary" })).toHaveAttribute("type", "button");
    expect(screen.getByRole("button", { name: "Secondary" }).className).toContain("secondary");
    expect(screen.getByRole("button", { name: "Danger" }).className).toContain("danger");
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute("type", "submit");

    expect(screen.getByRole("region", { name: "Default card" }).className).toContain("card");
    expect(screen.getByRole("region", { name: "Success card" }).className).toContain("cardSuccess");
    expect(screen.getByRole("region", { name: "Error card" }).className).toContain("cardError");

    expect(screen.getByText("Default badge").className).toContain("badge");
    expect(screen.getByText("Success badge").className).toContain("badgeSuccess");
    expect(screen.getByText("Warning badge").className).toContain("badgeWarning");
    expect(screen.getByText("Error badge").className).toContain("badgeError");

    expect(screen.getByText("Default metric").parentElement?.className).toContain("metric");
    expect(screen.getByText("Success metric").parentElement?.className).toContain("metricSuccess");
    expect(screen.getByText("Warning metric").parentElement?.className).toContain("metricWarning");
    expect(screen.getByText("Expected soon").className).toContain("metricHelper");
  });

  it("connects default, error, success, disabled, and bare fields", () => {
    render(
      <>
        <Field hint="Use a first name" label="Name" />
        <Field error="Required" id="error-field" label="Error field" />
        <Field label="Success field" success="Looks good" />
        <Field disabled label="Disabled field" />
        <Field label="Bare field" />
      </>,
    );

    const name = screen.getByLabelText("Name");
    const error = screen.getByLabelText("Error field");
    const success = screen.getByLabelText("Success field");
    const disabled = screen.getByLabelText("Disabled field");
    const bare = screen.getByLabelText("Bare field");

    expect(name).toHaveAccessibleDescription("Use a first name");
    expect(error).toHaveAttribute("id", "error-field");
    expect(error).toHaveAttribute("aria-invalid", "true");
    expect(error).toHaveAccessibleDescription("Required");
    expect(success).not.toHaveAttribute("aria-invalid");
    expect(success).toHaveAccessibleDescription("Looks good");
    expect(disabled).toBeDisabled();
    expect(bare).not.toHaveAttribute("aria-describedby");
  });
});

type ExampleTab = "first" | "second";

const tabItems: Array<TabItem<ExampleTab>> = [
  { label: "First", panelId: "first-panel", tabId: "first-tab", value: "first" },
  { label: "Second", panelId: "second-panel", tabId: "second-tab", value: "second" },
];

function TabsHarness() {
  const [value, setValue] = useState<ExampleTab>("first");

  return (
    <>
      <Tabs items={tabItems} label="Example tabs" onValueChange={setValue} value={value} />
      <div id={`${value}-panel`} role="tabpanel">
        {value}
      </div>
    </>
  );
}

describe("Tabs", () => {
  it("supports click and complete keyboard selection", () => {
    render(<TabsHarness />);

    const first = screen.getByRole("tab", { name: "First" });
    const second = screen.getByRole("tab", { name: "Second" });

    expect(first).toHaveAttribute("aria-selected", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("second");

    fireEvent.keyDown(second, { key: "Tab" });
    expect(second).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(second, { key: "ArrowLeft" });
    expect(first).toHaveFocus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { key: "Home" });
    expect(first).toHaveFocus();
    fireEvent.keyDown(first, { key: "End" });
    expect(second).toHaveFocus();
  });
});
