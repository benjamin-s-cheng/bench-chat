import React, { useState } from "react";
import { reply } from "./route.js";

export function App() {
  const [text, setText] = useState("rewrite this: I just need a shorter note");
  const [turns, setTurns] = useState([]);

  function send(event) {
    event.preventDefault();
    const result = reply(text);
    setTurns((current) => [...current, { text, ...result }]);
  }

  return (
    <main style={{ fontFamily: "Georgia, serif", maxWidth: 640, margin: "2rem auto" }}>
      <h1>bench chat</h1>
      <form onSubmit={send}>
        <textarea value={text} onChange={(event) => setText(event.target.value)} rows={4} style={{ width: "100%" }} />
        <button type="submit">Send</button>
      </form>
      {turns.map((turn, index) => (
        <article key={index}>
          <p><strong>{turn.specialist}</strong></p>
          <pre style={{ whiteSpace: "pre-wrap" }}>{turn.reply}</pre>
        </article>
      ))}
    </main>
  );
}
