import { decide } from "./policy.js";

export const label = "reply draft";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "draft-bench",
    title: command.title || "reply draft",
    lane: command.lane || "draft",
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
      externalId: "draft-bench-" + String(number).padStart(2, "0"),
      title: "reply draft " + number,
      lane: "draft",
      detail: "Seeded reply draft " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
