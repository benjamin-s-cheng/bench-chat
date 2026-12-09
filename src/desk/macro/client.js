import { decide } from "./policy.js";

export const label = "reply macro";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "macro-bench",
    title: command.title || "reply macro",
    lane: command.lane || "macro",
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
      externalId: "macro-bench-" + String(number).padStart(2, "0"),
      title: "reply macro " + number,
      lane: "macro",
      detail: "Seeded reply macro " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
