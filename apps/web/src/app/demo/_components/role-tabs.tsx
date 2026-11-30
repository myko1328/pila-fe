"use client";

import { useTranslation } from "react-i18next";

import { type TabItem, Tabs } from "@/components/ui";
import type { DemoRole } from "@/features/demo-state";

type RoleTabsProps = {
  onRoleChange: (role: DemoRole) => void;
  selectedRole: DemoRole;
};

export function RoleTabs({ onRoleChange, selectedRole }: RoleTabsProps) {
  const { t } = useTranslation();
  const items: Array<TabItem<DemoRole>> = [
    {
      label: t("roles.customer"),
      panelId: "customer-role-panel",
      tabId: "customer-role-tab",
      value: "customer",
    },
    {
      label: t("roles.merchant"),
      panelId: "merchant-role-panel",
      tabId: "merchant-role-tab",
      value: "merchant",
    },
  ];

  return (
    <Tabs
      items={items}
      label={t("roles.ariaLabel")}
      onValueChange={onRoleChange}
      value={selectedRole}
    />
  );
}
