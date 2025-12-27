"use client";

import { useEffect, useState } from "react";
import io, { Socket } from "socket.io-client";

let socket: Socket;

export default function HomePage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    socket = io("http://localhost:3001"); // Backend adresi

    const handler = (msg: string) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("chatMessage", handler);

    return () => {
      socket.off("chatMessage", handler);
      socket.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() !== "") {
      socket.emit("chatMessage", input);
      setInput("");
    }
  };

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Aries Chat 🚀</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "1rem",
          height: "300px",
          overflowY: "auto",
          marginBottom: "1rem",
        }}
      >
        {messages.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
          placeholder="Mesaj yaz..."
        />
        <button onClick={sendMessage} style={{ padding: "0.5rem 1rem" }}>
          Gönder
        </button>
      </div>
    </main>
  );
}