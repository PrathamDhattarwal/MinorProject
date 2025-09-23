export default function Candidate() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Candidate Portal</h2>
      <p className="text-gray-600 mb-6">
        Upload your resume, analyze ATS compatibility, and get AI-powered interview prep.
      </p>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-xl font-semibold text-indigo-600">Features</h3>
        <ul className="list-disc list-inside mt-3 text-gray-700">
          <li>Resume analysis & ATS scoring</li>
          <li>Skill gap detection & learning recommendations</li>
          <li>AI-driven interview preparation</li>
        </ul>
      </div>
    </div>
  );
}
