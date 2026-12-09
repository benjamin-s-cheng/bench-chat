import { decide } from "./policy.js";

export const label = "intake queue";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "queue-bench",
    title: command.title || "intake queue",
    lane: command.lane || "queue",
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
      externalId: "queue-bench-" + String(number).padStart(2, "0"),
      title: "intake queue " + number,
      lane: "queue",
      detail: "Seeded intake queue " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
