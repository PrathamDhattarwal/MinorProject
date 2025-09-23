export default function Institution() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Institution Portal</h2>
      <p className="text-gray-600 mb-6">
        Track student placements, identify skill gaps, and align training with industry needs.
      </p>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h3 className="text-xl font-semibold text-indigo-600">Features</h3>
        <ul className="list-disc list-inside mt-3 text-gray-700">
          <li>Placement statistics and reports</li>
          <li>Skill gap analysis across batches</li>
          <li>Training program recommendations</li>
        </ul>
      </div>
    </div>
  );
}
