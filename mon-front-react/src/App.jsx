import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx"; // Ajoutez .jsx ici
import Home from "./Home.jsx";   // Ajoutez .jsx ici

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
