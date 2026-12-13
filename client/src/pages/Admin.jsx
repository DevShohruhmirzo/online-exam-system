// client/src/pages/Admin.jsx
import { useState } from "react";
import api from "../api";

export default function Admin() {
  const [s, setS] = useState("");
  const [q, setQ] = useState("");
  const [o, setO] = useState(["", "", "", ""]);
  const [c, setC] = useState("");

  const add = () => {
    api.post("/admin/add-question", {
      subject: s, question: q, options: o, correctAnswer: c
    });
  };

  return (
    <div>
      <input placeholder="subject" onChange={e => setS(e.target.value)} />
      <input placeholder="question" onChange={e => setQ(e.target.value)} />
      {o.map((_, i) => (
        <input key={i} onChange={e => {
          const x=[...o]; x[i]=e.target.value; setO(x);
        }} />
      ))}
      <input placeholder="correct" onChange={e => setC(e.target.value)} />
      <button onClick={add}>Qo‘shish</button>
    </div>
  );
}
