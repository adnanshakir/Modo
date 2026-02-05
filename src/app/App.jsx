import { Button } from "@/components/ui/button";
import Landing from "@/pages/Landing";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Landing from "./pages/Landing";
import Tracker from "@/pages/Tracker";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Tracker />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
