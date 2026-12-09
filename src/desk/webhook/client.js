import { decide } from "./policy.js";

export const label = "webhook delivery";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "webhook-bench",
    title: command.title || "webhook delivery",
    lane: command.lane || "webhook",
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
      externalId: "webhook-bench-" + String(number).padStart(2, "0"),
      title: "webhook delivery " + number,
      lane: "webhook",
      detail: "Seeded webhook delivery " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
