export default function EmployerPage() {
  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark">
          Welcome Employer Dashboard
        </h1>
        <p className="mt-4 text-gray-600">
          Post jobs, review candidates, and streamline your hiring process.
        </p>
      </section>

      {/* Job Posting Section */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">Post a Job</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Job Title"
            className="w-full border rounded-lg px-4 py-2"
          />
          <textarea
            placeholder="Job Description"
            className="w-full border rounded-lg px-4 py-2"
            rows="4"
          ></textarea>
          <input
            type="text"
            placeholder="Location"
            className="w-full border rounded-lg px-4 py-2"
          />
          <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
            Submit Job
          </button>
        </form>
      </section>

      {/* Candidate Ranking Section */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Candidate Ranking
        </h2>
        <div className="space-y-4">
          <div className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">John Doe</h3>
              <p className="text-gray-600 text-sm">Score: 87%</p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Resume
            </button>
          </div>
          <div className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">Jane Smith</h3>
              <p className="text-gray-600 text-sm">Score: 82%</p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Resume
            </button>
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Hiring Analytics
        </h2>
        <p className="text-gray-600">
          Analytics charts and insights will appear here.
        </p>
      </section>
    </div>
  );
}
