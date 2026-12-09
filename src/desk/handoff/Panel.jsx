import React, { useMemo, useState } from "react";
import { draft, label, rows } from "./client.js";

export function Panel() {
  const seeded = useMemo(() => rows(), []);
  const [title, setTitle] = useState("specialist handoff");
  const [detail, setDetail] = useState("Saturday firing hold");
  const [result, setResult] = useState(null);

  function onSubmit(event) {
    event.preventDefault();
    setResult(draft({ title, detail, priority: 2, externalId: "handoff-live" }));
  }

  return (
    <section>
      <h2>{label}</h2>
      <form onSubmit={onSubmit}>
        <input value={title} onChange={(event) => setTitle(event.target.value)} />
        <textarea value={detail} onChange={(event) => setDetail(event.target.value)} rows={3} />
        <button type="submit">Check</button>
      </form>
      {result ? <p>{result.note}</p> : null}
      <ul>
        {seeded.slice(0, 5).map((row) => (
          <li key={row.externalId}>{row.title}: {row.note}</li>
        ))}
      </ul>
    </section>
  );
}
