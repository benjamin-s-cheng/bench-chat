import { decide } from "./policy.js";

export const label = "payment receipt";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "receipt-bench",
    title: command.title || "payment receipt",
    lane: command.lane || "receipt",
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
      externalId: "receipt-bench-" + String(number).padStart(2, "0"),
      title: "payment receipt " + number,
      lane: "receipt",
      detail: "Seeded payment receipt " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
