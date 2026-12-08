const FILLER = /\b(really|just|very|actually)\b/gi;

export function route(text) {
  const tokens = new Set((text || "").toLowerCase().match(/[a-z0-9']+/g) || []);
  if (tokens.has("error") || tokens.has("keyerror") || tokens.has("modulenotfounderror") || (text || "").toLowerCase().includes("no module")) {
    return "debugger";
  }
  if (tokens.has("plan") || tokens.has("steps")) return "planner";
  if (tokens.has("rewrite") || tokens.has("shorter")) return "scribe";
  return "desk";
}

export function reply(text) {
  const specialist = route(text);
  if (specialist === "scribe") {
    return { specialist, reply: (text || "").replace(FILLER, "").replace(/\s{2,}/g, " ").trim() };
  }
  if (specialist === "planner") {
    const steps = (text || "").split(/\band\b/i).map((part) => part.trim()).filter(Boolean);
    const lines = (steps.length > 1 ? steps : ["Write the done state", text]).map((step, index) => `${index + 1}. ${step}`);
    return { specialist, reply: lines.join("\n") };
  }
  if (specialist === "debugger") {
    const checks = ["Paste the full traceback."];
    if ((text || "").toLowerCase().includes("no module")) checks.push("Check the venv, then the import name.");
    return { specialist, reply: checks.map((line) => `- ${line}`).join("\n") };
  }
  return { specialist, reply: "I can rewrite, plan, or look at an error. Say which." };
}
