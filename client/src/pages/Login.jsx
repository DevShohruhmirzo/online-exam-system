// client/src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const nav = useNavigate();

  const start = () => {
    localStorage.setItem("user", JSON.stringify({ name, surname }));
    nav("/subjects");
  };

  return (
    <div>
      <h2>Kirish</h2>
      <input placeholder="Ism" onChange={e => setName(e.target.value)} />
      <input placeholder="Familya" onChange={e => setSurname(e.target.value)} />
      <button onClick={start}>Boshlash</button>
    </div>
  );
}
