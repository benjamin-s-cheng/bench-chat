import { decide } from "./policy.js";

export const label = "daily report";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "report-bench",
    title: command.title || "daily report",
    lane: command.lane || "report",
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
      externalId: "report-bench-" + String(number).padStart(2, "0"),
      title: "daily report " + number,
      lane: "report",
      detail: "Seeded daily report " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
