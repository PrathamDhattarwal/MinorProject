<<<<<<< HEAD
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-24">
      {" "}
      {/* Offset for fixed navbar */}
      {/* Hero Section */}
      <section className="bg-gray-50 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Smart Recruitment. Simplified.
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          HireSync is an AI-powered recruitment ecosystem that connects
          candidates, employers, and institutions with intelligent resume
          analysis, job matching, and placement insights.
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <Link
            to="/candidate"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            For Candidates
          </Link>
          <Link
            to="/employer"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          >
            For Employers
          </Link>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose HireSync?
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold text-indigo-600">
              Candidates
            </h3>
            <p className="mt-4 text-gray-600">
              Get resume analysis, AI-powered job matching, and interview prep
              tools to land your dream job.
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold text-indigo-600">Employers</h3>
            <p className="mt-4 text-gray-600">
              Streamline hiring with resume parsing, candidate ranking, and
              real-time analytics.
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold text-indigo-600">
              Institutions
            </h3>
            <p className="mt-4 text-gray-600">
              Gain placement insights, detect skill gaps, and align training
              with industry needs.
            </p>
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section className="bg-gray-100 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto px-6 text-center">
          <div>
            <div className="text-indigo-600 text-4xl font-bold">1</div>
            <p className="mt-4 text-gray-600">
              Upload your resume to get instant AI analysis.
            </p>
          </div>
          <div>
            <div className="text-indigo-600 text-4xl font-bold">2</div>
            <p className="mt-4 text-gray-600">
              Get matched with the right job opportunities.
            </p>
          </div>
          <div>
            <div className="text-indigo-600 text-4xl font-bold">3</div>
            <p className="mt-4 text-gray-600">
              Ace interviews with AI-powered preparation tools.
            </p>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Ready to Transform Recruitment?
        </h2>
        <p className="mt-4 text-gray-600">
          Join HireSync today and experience smarter, faster, and fairer hiring.
        </p>
        <div className="mt-8">
          <Link
            to="/candidate"
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </div>
      </section>
=======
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
>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
    </div>
  );
}
