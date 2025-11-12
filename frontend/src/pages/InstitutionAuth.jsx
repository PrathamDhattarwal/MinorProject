import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import { motion } from "framer-motion";

const API_URL = "http://127.0.0.1:8000/auth";

export default function InstitutionAuth() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

 useEffect(() => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  if (token && role === "institution") {
    navigate("/institution", { replace: true });
  }
}, []);

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({ name: "", email: "", password: "" });
    setError("");
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const endpoint = isLogin ? "/login" : "/register";
      const body = isLogin
        ? { email: formData.email, password: formData.password,role: "institution" }
        : { ...formData, role: "institution" };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.status === 403) {
        const data = await res.json();
        alert(data.detail); // Shows: "This account is registered as a 'candidate', not an 'institution'."
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || (isLogin ? "Login failed" : "Registration failed"));
      }

      const data = await res.json();

      if (isLogin) {
        localStorage.setItem("email", formData.email);
        login(data.access_token, "institution", formData.name || "");
        navigate("/institution");
      } else {
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-indigo-950/60 backdrop-blur-sm">
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative z-50 w-full max-w-2xl bg-white/80 hover:bg-white/90 
      backdrop-blur-lg shadow-[0_0_18px_rgba(99,102,241,0.2)] 
      rounded-2xl p-10 border border-white/30 transition-all duration-300"
    >
      <h2 className="text-3xl font-heading font-bold mb-8 text-center text-indigo-600">
        {isLogin ? "Institution Login" : "Institution Registration"}
      </h2>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!isLogin && (
        <input
          type="text"
          name="name"
          placeholder="Institution Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-5 py-3 mb-5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/70"
          required
        />
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-5 py-3 mb-5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/70"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-5 py-3 mb-8 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/70"
        required
      />

      <button
        type="submit"
        className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 shadow-lg hover:shadow-indigo-400/30 transition-all duration-300"
      >
        {isLogin ? "Login" : "Register"}
      </button>

      <p className="mt-6 text-center text-gray-600 text-sm">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <span
          onClick={toggleForm}
          className="text-indigo-600 font-medium cursor-pointer hover:underline"
        >
          {isLogin ? "Register" : "Login"}
        </span>
      </p>
    </motion.form>
  </div>
);
}
