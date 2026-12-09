import { decide } from "./policy.js";

export const label = "playbook step";

export function draft(command) {
  const detail = String(command.detail || "");
  const note = decide("save", detail, Number(command.priority || 1));
  return {
    externalId: command.externalId || "playbook-bench",
    title: command.title || "playbook step",
    lane: command.lane || "playbook",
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
      externalId: "playbook-bench-" + String(number).padStart(2, "0"),
      title: "playbook step " + number,
      lane: "playbook",
      detail: "Seeded playbook step " + number + " for bench.",
      priority: 1 + (number % 5),
    }));
  }
  return seeded;
}
