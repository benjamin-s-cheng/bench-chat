import { decide } from "./policy.js";

export const label = "desk ticket";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "ticket-bench",
    title: command.title || "desk ticket",
    lane: command.lane || "ticket",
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
      externalId: "ticket-bench-" + String(number).padStart(2, "0"),
      title: "desk ticket " + number,
      lane: "ticket",
      detail: "Seeded desk ticket " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
