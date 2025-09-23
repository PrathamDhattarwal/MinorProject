export default function Employer() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Employer Portal</h2>
      <p className="text-gray-600 mb-6">
        Manage job postings, view candidate matches, and access recruitment analytics.
      </p>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-xl font-semibold text-indigo-600">Features</h3>
        <ul className="list-disc list-inside mt-3 text-gray-700">
          <li>Post and manage job listings</li>
          <li>AI-powered candidate ranking</li>
          <li>Analytics dashboard (time-to-hire, diversity, efficiency)</li>
        </ul>
      </div>
    </div>
  );
}
