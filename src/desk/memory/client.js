import { decide } from "./policy.js";

export const label = "memory edge";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "memory-bench",
    title: command.title || "memory edge",
    lane: command.lane || "memory",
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
      externalId: "memory-bench-" + String(number).padStart(2, "0"),
      title: "memory edge " + number,
      lane: "memory",
      detail: "Seeded memory edge " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
