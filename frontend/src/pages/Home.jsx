import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className=" bg-gray-50">
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-indigo-50 to-white py-24 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-gray-900">
          Smarter Hiring, Powered by AI — <br />
          <span className="text-indigo-600">Welcome to HireSync</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          HireSync redefines recruitment by combining AI-driven resume parsing,
          semantic job matching, and institutional analytics. We help candidates
          find better opportunities, employers hire faster, and institutions
          unlock meaningful placement insights — all under one ecosystem.
        </p>
        <div className="mt-10 flex justify-center gap-6 flex-wrap">
          <Link
            to="/candidate/auth"
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition duration-200"
          >
            For Candidates
          </Link>
          <Link
            to="/employer/auth"
            className="px-8 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition duration-200"
          >
            For Employers
          </Link>
          <Link
            to="/institution/auth"
            className="px-8 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition duration-200"
          >
            For Institutions
          </Link>
        </div>
      </section>

      {/* ===== FEATURE OVERVIEW ===== */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-heading font-bold text-center mb-12 text-gray-900">
          Why Choose HireSync?
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Candidates
            </h3>
            <p className="text-gray-600">
              Get AI-powered resume analysis, instant job recommendations, and
              personalized skill-gap feedback designed to boost your career.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Employers
            </h3>
            <p className="text-gray-600">
              Access a refined talent pool with intelligent ranking,
              semantic-matching, and performance analytics to hire faster.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Institutions
            </h3>
            <p className="text-gray-600">
              Monitor placement metrics, identify skill trends, and empower
              students with data-backed career development insights.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FUNCTIONALITY SECTION ===== */}
      <section className="bg-indigo-50 py-20">
        <h2 className="text-3xl font-heading font-bold text-center mb-12 text-gray-900">
          What Can You Do With HireSync?
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">
          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-700 mb-3">
              AI Resume Parsing
            </h3>
            <p className="text-gray-600">
              Automatically extract skills, experience, and achievements from
              uploaded resumes using Natural Language Processing (NLP) and
              semantic modeling.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-700 mb-3">
              Candidate-Job Matching
            </h3>
            <p className="text-gray-600">
              Match candidates with jobs beyond keywords — using context,
              skill similarity, and role embeddings powered by SBERT.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-700 mb-3">
              ATS Score Feedback
            </h3>
            <p className="text-gray-600">
              Evaluate your resume against employer job descriptions and get an
              ATS score along with actionable suggestions to improve visibility.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-700 mb-3">
              Institutional Insights
            </h3>
            <p className="text-gray-600">
              Institutions can analyze placement trends, benchmark departments,
              and align curriculum with real-world skill demand.
            </p>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-heading font-bold mb-12 text-gray-900">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="text-indigo-600 text-5xl font-bold">1</div>
            <p className="mt-4 text-gray-600">
              Upload your resume to get instant AI analysis.
            </p>
          </div>
          <div>
            <div className="text-indigo-600 text-5xl font-bold">2</div>
            <p className="mt-4 text-gray-600">
              Explore personalized job matches based on your skills and goals.
            </p>
          </div>
          <div>
            <div className="text-indigo-600 text-5xl font-bold">3</div>
            <p className="mt-4 text-gray-600">
              Employers and institutions gain data-driven insights for smarter
              recruitment and training decisions.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DEVELOPER SECTION ===== */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">
          Meet the Developers
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          {/* Developer 1 */}
          <div className="bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Pratham Dhattarwal</h3>
            <p className="text-gray-400 text-sm mb-3">Lead Developer</p>
            <p className="text-gray-300">
              {/* Add your description here */}
              Specialized in AI-driven systems and full-stack architecture.
            </p>
          </div>

          {/* Developer 2 */}
          <div className="bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Sakshi Srivastava</h3>
            <p className="text-gray-400 text-sm mb-3">Frontend Engineer</p>
            <p className="text-gray-300">
              {/* Add description here */}
              Passionate about design systems, user experience, and scalable
              UI components.
            </p>
          </div>

          {/* Developer 3 */}
          <div className="bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Bhoomika Choudhary</h3>
            <p className="text-gray-400 text-sm mb-3">Backend & AI Engineer</p>
            <p className="text-gray-300">
              {/* Add description here */}
              Focused on machine learning integration, FastAPI optimization, and
              data pipelines.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
