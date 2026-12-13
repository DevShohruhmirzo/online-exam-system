// client/src/pages/Test.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

export default function Test() {
  const { subject } = useParams();
  const nav = useNavigate();
  const [q, setQ] = useState([]);
  const [i, setI] = useState(0);
  const [a, setA] = useState([]);

  useEffect(() => {
    api.get(`/questions/${subject}`).then(r => setQ(r.data));
  }, []);

  const choose = (opt) => {
    const copy = [...a];
    copy[i] = { ...q[i], selected: opt };
    setA(copy);
  };

  const next = () => {
    if (i + 1 < q.length) setI(i + 1);
    else nav("/result", { state: { a } });
  };

  if (!q.length) return null;

  return (
    <div>
      <h3>{q[i].question}</h3>
      {q[i].options.map(o => (
        <button key={o} onClick={() => choose(o)}>{o}</button>
      ))}
      <button onClick={next}>Keyingi</button>
    </div>
  );
}
