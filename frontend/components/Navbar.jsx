import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../src/auth/AuthContext";
import Modal from "./Modal";

export default function Navbar() {
  const { token, user, logout } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);

  const isLoggedIn = !!token;
  const role = user?.role;

  const handleLogoClick = (e) => {
    if (isLoggedIn) {
      e.preventDefault();
      setShowModal(true);
    }
  };

  const confirmLogoutAndGoHome = () => {
    setShowModal(false);
    logout();
    window.location.href = "/";
  };

  return (
    <>
      <nav className="bg-white shadow fixed w-full top-0 left-0 z-50">
        <div className="w-full px-8 py-4 flex items-center justify-between">
          <a href="/" onClick={handleLogoClick} className="text-2xl font-bold text-indigo-600">
            HireSync
          </a>

          <div className="flex items-center space-x-8">
            {!isLoggedIn ? (
              <>
                <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
                <Link to="/candidate/auth" className="text-gray-700 hover:text-indigo-600">Candidates</Link>
                <Link to="/employer/auth" className="text-gray-700 hover:text-indigo-600">Employers</Link>
                <Link to="/institution/auth" className="text-gray-700 hover:text-indigo-600">Institutions</Link>
              </>
            ) : (
              <>
                {/* Only show role label and logout */}
                <span className="text-gray-700 capitalize">Logged in as {role}</span>
                <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {showModal && (
        <Modal
          title="Confirm Logout"
          onConfirm={confirmLogoutAndGoHome}
          onCancel={() => setShowModal(false)}
          confirmText="Log out"
          cancelText="Stay"
        >
          <p className="text-gray-700">
            You're currently logged in. Do you want to log out and go to the home page?
          </p>
        </Modal>
      )}
    </>
  );
}
