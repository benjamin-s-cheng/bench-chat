import { decide } from "./policy.js";

export const label = "thread comment";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "comment-bench",
    title: command.title || "thread comment",
    lane: command.lane || "comment",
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
      externalId: "comment-bench-" + String(number).padStart(2, "0"),
      title: "thread comment " + number,
      lane: "comment",
      detail: "Seeded thread comment " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
