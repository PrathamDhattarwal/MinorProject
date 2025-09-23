export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        {/* Left side */}
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} HireSync. All rights reserved.
        </p>

        {/* Right side */}
        <div className="flex flex-col md:flex-row md:space-x-6 mt-4 md:mt-0">
          <a href="#" className="text-gray-500 hover:text-indigo-600 text-sm py-1 md:py-0">About</a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 text-sm py-1 md:py-0">Privacy</a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 text-sm py-1 md:py-0">Contact</a>
        </div>
      </div>
    </footer>
  );
}
