import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Subjects from "./pages/Subjects";
import Test from "./pages/Test";
import Result from "./pages/Result";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/test/:subject" element={<Test />} />
        <Route path="/result" element={<Result />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
