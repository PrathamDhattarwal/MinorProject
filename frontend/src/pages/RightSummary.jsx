export default function RightSummary({ profile }) {
  const active = (profile?.resumes || [])[0];
  const last = profile?.last_match;

  return (
    <div className="bg-white shadow-md rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-indigo-600 mb-3">Summary</h3>
      <div className="text-sm text-gray-700 space-y-2">
        <div><strong>Active resume:</strong> {active?.filename || "—"}</div>
        <div><strong>Last ATS score:</strong> {last?.score ?? "—"}</div>
        <div><strong>Jobs:</strong> (use Job Match tab)</div>
      </div>
    </div>
  );
}
