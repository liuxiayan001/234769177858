import { Routes, Route } from "react-router-dom";
import QRCodeGenerator from "@/pages/Home";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<QRCodeGenerator />} />
    </Routes>
  );
}
