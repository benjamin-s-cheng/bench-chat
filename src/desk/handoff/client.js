import { decide } from "./policy.js";

export const label = "specialist handoff";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "handoff-bench",
    title: command.title || "specialist handoff",
    lane: command.lane || "handoff",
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
      externalId: "handoff-bench-" + String(number).padStart(2, "0"),
      title: "specialist handoff " + number,
      lane: "handoff",
      detail: "Seeded specialist handoff " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
