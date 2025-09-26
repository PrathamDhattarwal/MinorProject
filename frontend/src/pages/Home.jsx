import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-20 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-dark">
          Smart Recruitment. Simplified.
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          HireSync is an AI-powered recruitment ecosystem that connects
          candidates, employers, and institutions with intelligent resume
          analysis, job matching, and placement insights.
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <Link
            to="/candidate/auth"
            className="px-6 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition duration-200"
          >
            For Candidates
          </Link>
          <Link
            to="/employer/auth"
            className="px-6 py-3 bg-gray-200 text-dark rounded-lg hover:bg-gray-300 transition duration-200"
          >
            For Employers
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">
          Why Choose HireSync?
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-primary">Candidates</h3>
            <p className="mt-4 text-gray-600">
              Get resume analysis, AI-powered job matching, and interview prep
              tools to land your dream job.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-primary">Employers</h3>
            <p className="mt-4 text-gray-600">
              Streamline hiring with resume parsing, candidate ranking, and
              real-time analytics.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-primary">Institutions</h3>
            <p className="mt-4 text-gray-600">
              Gain placement insights, detect skill gaps, and align training
              with industry needs.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-16">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto px-6 text-center">
          <div>
            <div className="text-primary text-4xl font-bold">1</div>
            <p className="mt-4 text-gray-600">
              Upload your resume to get instant AI analysis.
            </p>
          </div>
          <div>
            <div className="text-primary text-4xl font-bold">2</div>
            <p className="mt-4 text-gray-600">
              Get matched with the right job opportunities.
            </p>
          </div>
          <div>
            <div className="text-primary text-4xl font-bold">3</div>
            <p className="mt-4 text-gray-600">
              Ace interviews with AI-powered preparation tools.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-heading font-bold text-dark">
          Ready to Transform Recruitment?
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Join HireSync today and experience smarter, faster, and fairer hiring.
        </p>
        <div className="mt-8">
          <Link
            to="/candidate/auth"
            className="px-8 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition duration-200"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
