// client/src/pages/Subjects.jsx
import { useNavigate } from "react-router-dom";

export default function Subjects() {
  const nav = useNavigate();
  return (
    <div>
      <h2>Bo‘limni tanlang</h2>
      <button onClick={() => nav("/test/english")}>English</button>
      <button onClick={() => nav("/test/it")}>IT</button>
    </div>
  );
}
