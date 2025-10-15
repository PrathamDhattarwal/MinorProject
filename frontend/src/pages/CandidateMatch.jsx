import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

export default function CandidateMatch({ profile, jobs = [], onMatched }) {
  const token = localStorage.getItem("token") || "";
  const email = profile?.email || localStorage.getItem("email") || "";
  const resumes = profile?.resumes || [];

  const [selectedResume, setSelectedResume] = useState(resumes[0]?.filename || "");
  const [selectedJob, setSelectedJob] = useState(jobs[0]?._id || "");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);

  const runMatch = async (e) => {
    e?.preventDefault();
    if (!selectedResume || !selectedJob) return alert("Select resume and job");
    setRunning(true);
    setResult(null);
    try {
      const data = new FormData();
      data.append("email", email);
      data.append("resume_name", selectedResume);
      data.append("job_id", selectedJob);

      const res = await fetch(`${API_BASE}/resume/compare`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: data,
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.detail || j.message || "Match failed");
      setResult(j);
      onMatched?.();
    } catch (err) {
      alert(err.message || "Error");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-indigo-600 mb-4">Job Matching</h2>

      <form onSubmit={runMatch} className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Choose Resume</label>
          <select value={selectedResume} onChange={(e) => setSelectedResume(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="">-- select resume --</option>
            {resumes.map((r) => <option key={r.filename} value={r.filename}>{r.filename}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600">Choose Job</label>
          <select value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option value="">-- select job --</option>
            {jobs.map((j) => <option key={j._id} value={j._id}>{j.title} — {j.company}</option>)}
          </select>
        </div>

        <button disabled={running} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
          {running ? "Scoring..." : "Score Resume vs JD"}
        </button>
      </form>

      {result && (
        <div className="mt-4 p-4 border rounded-lg bg-gray-50">
          <div><strong>ATS Score:</strong> {result.ats_score}</div>
          <div className="mt-2">
            <strong>Missing skills:</strong>
            {result.missing_skills?.length ? (
              <ul className="list-disc ml-6">
                {result.missing_skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            ) : (<span className="ml-2">None — great match!</span>)}
          </div>
        </div>
      )}
    </div>
  );
}
