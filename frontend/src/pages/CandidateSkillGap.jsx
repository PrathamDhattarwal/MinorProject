export default function CandidateSkillGap({ profile }) {
  const last = profile?.last_match;
  if (!last) {
    return <p className="text-gray-500">No match performed yet. Run a job match to see gaps.</p>;
  }

  const missing = last.missing_skills || [];

  return (
    <div>
      <h2 className="text-lg font-semibold text-indigo-600 mb-4">Skill Gap Recommendations</h2>

      <div className="space-y-3">
        <div className="p-4 border rounded-lg bg-gray-50">
          <div><strong>Last Match Score:</strong> {last.score}</div>
          <div className="mt-2"><strong>Missing Skills:</strong></div>
          {missing.length === 0 ? (
            <p className="text-green-600 mt-2">No missing skills — you match the JD well.</p>
          ) : (
            <ul className="list-disc ml-6 mt-2">
              {missing.map((m) => (
                <li key={m} className="flex justify-between items-center">
                  <span>{m}</span>
                  <button className="text-sm px-2 py-1 bg-indigo-600 text-white rounded">Add to Learning Plan</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
