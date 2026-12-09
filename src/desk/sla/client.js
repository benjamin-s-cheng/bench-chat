import { decide } from "./policy.js";

export const label = "sla clock";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "sla-bench",
    title: command.title || "sla clock",
    lane: command.lane || "sla",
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
      externalId: "sla-bench-" + String(number).padStart(2, "0"),
      title: "sla clock " + number,
      lane: "sla",
      detail: "Seeded sla clock " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
