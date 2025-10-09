import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../src/auth/AuthContext";

export default function Navbar() {
  const { token, user, logout } = useContext(AuthContext);
  const isLoggedIn = !!token;
  const role = user?.role;
  const name = user?.name;

  const handleHomeClick = (e) => {
    if (isLoggedIn) {
      e.preventDefault();
      const ok = window.confirm("You're logged in — log out and go Home?");
      if (ok) logout();
    }
  };

  return (
    <nav className="bg-white shadow fixed w-full top-0 left-0 z-50">
      <div className="w-full px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" onClick={handleHomeClick} className="text-2xl font-bold text-indigo-600">
          HireSync
        </a>

        <div className="flex items-center space-x-10">
          {!isLoggedIn ? (
            <>
              <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
              <Link to="/candidate/auth" className="text-gray-700 hover:text-indigo-600">Candidates</Link>
              <Link to="/employer/auth" className="text-gray-700 hover:text-indigo-600">Employers</Link>
              <Link to="/institution/auth" className="text-gray-700 hover:text-indigo-600">Institutions</Link>
            </>
          ) : (
            <>
              <span className="text-gray-700 capitalize">Logged in as {role}{name ? ` — ${name}` : ""}</span>
              <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
