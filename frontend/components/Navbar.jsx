import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow fixed w-full top-0 left-0 z-50">
<<<<<<< HEAD
      <div className="w-full px-8 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          HireSync
        </Link>

        {/* Right: Navigation Links */}
        <div className="flex items-center space-x-10">
          <Link to="/" className="text-gray-700 hover:text-indigo-600">
            Home
          </Link>
          <Link to="/candidate" className="text-gray-700 hover:text-indigo-600">
            Candidates
          </Link>
          <Link to="/employer" className="text-gray-700 hover:text-indigo-600">
            Employers
          </Link>
          <Link
            to="/institution"
            className="text-gray-700 hover:text-indigo-600"
          >
            Institutions
          </Link>
        </div>
      </div>
=======
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
  
  {/* Left */}
  <div>
    <Link to="/" className="text-2xl font-bold text-indigo-600">HireSync</Link>
  </div>
  
  {/* Center */}
  <div className="flex justify-center flex-1">
    <Link to="/" className="text-gray-700 hover:text-indigo-600 text-lg">Home</Link>
  </div>
  
  {/* Right */}
  <div className="flex items-center space-x-6">
    <Link to="/candidate" className="text-gray-700 hover:text-indigo-600">For Candidates</Link>
    <Link to="/employer" className="text-gray-700 hover:text-indigo-600">For Employers</Link>
    <Link to="/institution" className="text-gray-700 hover:text-indigo-600">For Institutions</Link>
  </div>

</div>

>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
    </nav>
  );
}
