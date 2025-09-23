import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "./pages/Home";
import Candidate from "./pages/CandidatePage";
import Employer from "./pages/EmployerPage";
import Institution from "./pages/InstitutionPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow mt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/candidate" element={<Candidate />} />
            <Route path="/employer" element={<Employer />} />
            <Route path="/institution" element={<Institution />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
