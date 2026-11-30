"use client";

import type { KeyboardEvent } from "react";

import styles from "./ui-primitives.module.css";

export type TabItem<TValue extends string> = {
  label: string;
  panelId: string;
  tabId: string;
  value: TValue;
};

type TabsProps<TValue extends string> = {
  items: Array<TabItem<TValue>>;
  label: string;
  onValueChange: (value: TValue) => void;
  value: TValue;
};

export function Tabs<TValue extends string>({
  items,
  label,
  onValueChange,
  value,
}: TabsProps<TValue>) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + items.length) % items.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % items.length;
        break;
      case "End":
        nextIndex = items.length - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextItem = items[nextIndex] as TabItem<TValue>;
    onValueChange(nextItem.value);
    const tabList = event.currentTarget.parentElement as HTMLDivElement;
    (tabList.children.item(nextIndex) as HTMLButtonElement).focus();
  };

  return (
    <div className={styles.tabList} role="tablist" aria-label={label}>
      {items.map((item, index) => {
        const isSelected = item.value === value;

        return (
          <button
            aria-controls={item.panelId}
            aria-selected={isSelected}
            className={styles.tab}
            id={item.tabId}
            key={item.value}
            onClick={() => onValueChange(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            role="tab"
            tabIndex={isSelected ? 0 : -1}
            type="button"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
