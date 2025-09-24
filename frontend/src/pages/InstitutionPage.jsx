export default function InstitutionPage() {
  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark">
          Institution Dashboard
        </h1>
        <p className="mt-4 text-gray-600">
          Gain placement insights, track student outcomes, and detect skill
          gaps.
        </p>
      </section>

      {/* Placement Insights */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Placement Insights
        </h2>
        <p className="text-gray-600">
          Analytics and reports on placement statistics will appear here.
        </p>
      </section>

      {/* Student Performance */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Student Performance
        </h2>
        <ul className="space-y-4">
          <li className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">Alice Johnson</h3>
              <p className="text-gray-600 text-sm">
                Skills: Python, Data Analysis
              </p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Details
            </button>
          </li>
          <li className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">Mark Williams</h3>
              <p className="text-gray-600 text-sm">
                Skills: Java, Web Development
              </p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Details
            </button>
          </li>
        </ul>
      </section>

      {/* Skill Gap Analysis */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Skill Gap Analysis
        </h2>
        <p className="text-gray-600">
          Comparative reports highlighting industry demand vs current student
          skills will appear here.
        </p>
      </section>
    </div>
  );
}
