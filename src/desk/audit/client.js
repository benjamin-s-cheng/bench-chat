import { decide } from "./policy.js";

export const label = "audit event";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "audit-bench",
    title: command.title || "audit event",
    lane: command.lane || "audit",
    detail,
    openItem: !note.startsWith("block:"),
    priority: Number(command.priority || 1),
    note,
  };
}

export function rows() {
  const seeded = [];
  for (let number = 1; number <= 24; number += 1) {
    seeded.push(draft({
      externalId: "audit-bench-" + String(number).padStart(2, "0"),
      title: "audit event " + number,
      lane: "audit",
      detail: "Seeded audit event " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
