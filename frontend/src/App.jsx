import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "./pages/Home";
import Candidate from "./pages/CandidatePage";
import Employer from "./pages/EmployerPage";
import Institution from "./pages/InstitutionPage";
import CandidateAuth from "./pages/CandidateAuth";
import EmployerAuth from "./pages/EmployerAuth";
import InstitutionAuth from "./pages/InstitutionAuth";
import { AuthProvider } from "./auth/AuthContext"; 
import ProtectedRoute from "./auth/ProtectedRoute";

export default function App() {
  return (
    <Router>
      {/* ✅ Wrap everything in AuthProvider */}
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
          <main className="flex-grow mt-20">
            <Routes>
              <Route path="/" element={<Home />} />

              {/* Candidate */}
              <Route path="/candidate/auth" element={<CandidateAuth />} />
              <Route
                path="/candidate"
                element={
                  <ProtectedRoute>
                    <Candidate />
                  </ProtectedRoute>
                }
              />

              {/* Employer */}
              <Route path="/employer/auth" element={<EmployerAuth />} />
              <Route
                path="/employer"
                element={
                  <ProtectedRoute>
                    <Employer />
                  </ProtectedRoute>
                }
              />

              {/* Institution */}
              <Route path="/institution/auth" element={<InstitutionAuth />} />
              <Route
                path="/institution"
                element={
                  <ProtectedRoute>
                    <Institution />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}
