import { decide } from "./policy.js";

export const label = "bench note";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "note-bench",
    title: command.title || "bench note",
    lane: command.lane || "note",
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
      externalId: "note-bench-" + String(number).padStart(2, "0"),
      title: "bench note " + number,
      lane: "note",
      detail: "Seeded bench note " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
