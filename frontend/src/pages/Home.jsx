export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <h1 className="text-4xl font-bold text-gray-800">
        Smarter Recruitment with <span className="text-indigo-600">HireSync</span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-2xl">
        AI-powered resume analysis, job matching, and interview prep — all in one place.
      </p>
      <div className="mt-6 space-x-4">
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">
          Get Started
        </button>
        <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300">
          Learn More
        </button>
      </div>
    </div>
  );
}
