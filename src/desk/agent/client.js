import { decide } from "./policy.js";

export const label = "desk agent";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "agent-bench",
    title: command.title || "desk agent",
    lane: command.lane || "agent",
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
      externalId: "agent-bench-" + String(number).padStart(2, "0"),
      title: "desk agent " + number,
      lane: "agent",
      detail: "Seeded desk agent " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
