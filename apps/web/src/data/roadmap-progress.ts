export type FeatureStatus = "done" | "in-progress" | "planned";

export const currentSprintNumber = 3;

export const featureProgress: Record<string, FeatureStatus> = {
  "FND-001": "done",
  "FND-002": "done",
  "FND-003": "done",
  "FND-004": "done",
  "FND-005": "done",
  "FND-006": "done",
  "FND-007": "done",
  "FND-008": "done",
  "FND-009": "done",
  "UI-001": "done",
  "UI-002": "done",
  "UI-003": "done",
  "UI-004": "done",
  "UI-005": "done",
  "UI-006": "done",
  "UI-007": "done",
  "UI-008": "done",
  "UI-009": "done",
  "UI-010": "done",
  "UI-011": "done",
  "UI-012": "done",
  "UI-013": "done",
  "UI-014": "done",
};

export const statusLabels: Record<FeatureStatus, string> = {
  done: "Done",
  "in-progress": "In progress",
  planned: "Planned",
};

export function getFeatureStatus(featureId: string): FeatureStatus {
  return featureProgress[featureId] ?? "planned";
}
