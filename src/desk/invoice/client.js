import { decide } from "./policy.js";

export const label = "invoice row";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "invoice-bench",
    title: command.title || "invoice row",
    lane: command.lane || "invoice",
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
      externalId: "invoice-bench-" + String(number).padStart(2, "0"),
      title: "invoice row " + number,
      lane: "invoice",
      detail: "Seeded invoice row " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
