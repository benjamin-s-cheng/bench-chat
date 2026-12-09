import { decide } from "./policy.js";

export const label = "source citation";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "citation-bench",
    title: command.title || "source citation",
    lane: command.lane || "citation",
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
      externalId: "citation-bench-" + String(number).padStart(2, "0"),
      title: "source citation " + number,
      lane: "citation",
      detail: "Seeded source citation " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
