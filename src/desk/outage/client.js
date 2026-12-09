import { decide } from "./policy.js";

export const label = "outage note";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "outage-bench",
    title: command.title || "outage note",
    lane: command.lane || "outage",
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
      externalId: "outage-bench-" + String(number).padStart(2, "0"),
      title: "outage note " + number,
      lane: "outage",
      detail: "Seeded outage note " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
