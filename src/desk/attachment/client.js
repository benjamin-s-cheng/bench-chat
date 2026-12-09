import { decide } from "./policy.js";

export const label = "file attachment";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "attachment-bench",
    title: command.title || "file attachment",
    lane: command.lane || "attachment",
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
      externalId: "attachment-bench-" + String(number).padStart(2, "0"),
      title: "file attachment " + number,
      lane: "attachment",
      detail: "Seeded file attachment " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
