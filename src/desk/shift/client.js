import { decide } from "./policy.js";

export const label = "on-call shift";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "shift-bench",
    title: command.title || "on-call shift",
    lane: command.lane || "shift",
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
      externalId: "shift-bench-" + String(number).padStart(2, "0"),
      title: "on-call shift " + number,
      lane: "shift",
      detail: "Seeded on-call shift " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
