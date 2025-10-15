import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "./pages/Home";
import CandidatePage from "./pages/CandidatePage";
import EmployerPage from "./pages/EmployerPage";
import InstitutionPage from "./pages/InstitutionPage";
import CandidateAuth from "./pages/CandidateAuth";
import EmployerAuth from "./pages/EmployerAuth";
import InstitutionAuth from "./pages/InstitutionAuth";
import ProtectedRoute from "./auth/ProtectedRoute";
import JobsPortal from "./pages/JobsPortal";
import { AuthProvider } from "./auth/AuthContext";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
          <main className="flex-grow mt-16">
            <Routes>
              {/* Public route */}
              <Route path="/" element={<Home />} />

              {/* Candidate */}
              <Route path="/candidate/auth" element={<CandidateAuth />} />
              <Route
                path="/candidate"
                element={
                  <ProtectedRoute role="candidate">
                    <CandidatePage />
                  </ProtectedRoute>
                }
              />

              {/* Employer */}
              <Route path="/employer/auth" element={<EmployerAuth />} />
              <Route
                path="/employer"
                element={
                  <ProtectedRoute role="employer">
                    <EmployerPage />
                  </ProtectedRoute>
                }
              />

              {/* Institution */}
              <Route path="/institution/auth" element={<InstitutionAuth />} />
              <Route
                path="/institution"
                element={
                  <ProtectedRoute role="institution">
                    <InstitutionPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/jobs-portal" element={<JobsPortal />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
