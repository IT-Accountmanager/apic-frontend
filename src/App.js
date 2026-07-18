import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/landingPage/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Facilities from "./pages/Facilities";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
         <Route path="/facilities" element={<Facilities />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;