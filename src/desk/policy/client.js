import { decide } from "./policy.js";

export const label = "policy clause";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "policy-bench",
    title: command.title || "policy clause",
    lane: command.lane || "policy",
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
      externalId: "policy-bench-" + String(number).padStart(2, "0"),
      title: "policy clause " + number,
      lane: "policy",
      detail: "Seeded policy clause " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
