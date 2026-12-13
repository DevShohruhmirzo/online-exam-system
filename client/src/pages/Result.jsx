// client/src/pages/Result.jsx
import { useLocation } from "react-router-dom";
import api from "../api";
import { useEffect } from "react";

export default function Result() {
  const { state } = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const correct = state.a.filter(
    x => x.selected === x.correctAnswer
  ).length;

  useEffect(() => {
    api.post("/save-result", {
      name: user.name,
      surname: user.surname,
      score: correct,
      total: state.a.length,
    });
  }, []);

  return <h1>{correct}/{state.a.length}</h1>;
}
