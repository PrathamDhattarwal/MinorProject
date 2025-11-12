import { useEffect, useState } from "react";
import CandidateSidebar from "./CandidateSidebar";
import CandidateInstitutionLink from "./CandidateInstitutionLink";


const API_URL = "http://127.0.0.1:8000";

export default function CandidatePage() {
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("resumes");
  const [selectedResume, setSelectedResume] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [matchResult, setMatchResult] = useState(null);

  const email = localStorage.getItem("email");

  // Fetch profile
  const fetchProfile = async () => {
    if (!email) return;
    try {
      const res = await fetch(`${API_URL}/profile/get?email=${email}`);
      const data = await res.json();
      if (res.ok) setProfile(data);
      else console.error("Profile fetch error:", data.detail);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const triggerRefresh = () => fetchProfile();

  const handleMatch = async () => {
    if (!selectedResume || !selectedJob) {
      alert("Please select both resume and job.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/jobs/match`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          resume_name: selectedResume,
          job_id: selectedJob,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Match failed");
      }

      const result = data.result || data; // Support both wrapped/unwrapped responses

      setMatchResult({
        score: result.score ?? 0,
        matched: result.matched || result.matched_skills || [],
        missing: result.missing || result.missing_skills || [],
      });

      alert("Resume matched successfully!");
    } catch (err) {
      console.error("Error matching job:", err);
    }
  };

  if (!profile) return <div className="pt-32 text-center">Loading...</div>;

  const resumes = profile.resumes || [];
  const bookmarks = profile.bookmarks || [];
  const summary = profile.last_match || {};

  return (
    <div className="pt-24 px-4 md:px-6 max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* --- Sidebar --- */}
      <div className="col-span-12 md:col-span-3">
        <CandidateSidebar profile={profile} onUpdated={triggerRefresh} />
      </div>

      {/* --- Main Dashboard --- */}
      <div className="col-span-12 md:col-span-7">
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-dark mb-6">
            {profile?.name ? `Welcome, ${profile.name}` : "Welcome"}
          </h1>

          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-6">
            {["resumes", "match", "gaps"].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-lg transition font-medium ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => {
                  setActiveTab(tab);
                  setMatchResult(null);
                }}
              >
                {tab === "resumes"
                  ? "Resumes"
                  : tab === "match"
                  ? "Job Match"
                  : "Skill Gaps"}
              </button>
            ))}
          </div>

          {/* --- Tabs Content --- */}
          {activeTab === "resumes" && (
            <div>
              <h2 className="text-xl font-semibold text-indigo-600 mb-3">
                Upload your resumes
              </h2>
              {resumes.length === 0 ? (
                <p className="text-gray-600 mb-4">
                  No resumes uploaded yet. Add your first one below.
                </p>
              ) : (
                <div className="space-y-3 mb-6">
                  {resumes.map((r) => (
                    <div
                      key={r.filename}
                      className="border rounded-lg p-4 flex justify-between items-start hover:bg-gray-50"
                    >
                      <div className="max-w-[75%]">
                        <div className="font-semibold text-gray-800 break-words">
                          {r.original_name || r.filename}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {r.description || "No description added"}
                        </div>
                        {r.score !== null && (
                          <div className="text-sm text-green-600 mt-1 font-medium">
                            ATS Score: {r.score}%
                          </div>
                        )}
                      </div>
                      <a
                        href={`${API_URL}/uploads/resumes/${r.filename}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 transition"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload form */}
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const file = e.target.resume.files[0];
                  const desc = e.target.description.value;
                  if (!file) return alert("Select a file");
                  const formData = new FormData();
                  formData.append("email", email);
                  formData.append("description", desc);
                  formData.append("resume", file);
                  const res = await fetch(`${API_URL}/resume/upload`, {
                    method: "POST",
                    body: formData,
                  });
                  const data = await res.json();
                  if (res.ok) {
                    alert("Uploaded successfully");
                    e.target.reset();
                    triggerRefresh();
                  } else alert(data.detail || "Upload failed");
                }}
              >
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.docx"
                  className="border rounded p-2 w-full"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description (optional)"
                  className="border rounded p-2 w-full"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Upload Resume
                </button>
              </form>
            </div>
          )}

          {/* --- Job Match Section --- */}
          {activeTab === "match" && (
            <div>
              <h2 className="text-xl font-semibold text-indigo-600 mb-4">
                Job Matching
              </h2>

              <div className="flex flex-col gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Resume
                  </label>
                  <select
                    className="w-full border rounded-lg px-3 py-2"
                    value={selectedResume}
                    onChange={(e) => setSelectedResume(e.target.value)}
                  >
                    <option value="">-- Select Resume --</option>
                    {resumes.map((r) => (
                      <option key={r.filename} value={r.filename}>
                        {r.original_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Job
                  </label>
                  <select
                    className="w-full border rounded-lg px-3 py-2"
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                  >
                    <option value="">-- Select Bookmarked Job --</option>
                    {bookmarks.map((job) => (
                      <option key={job.job_id} value={job.job_id}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleMatch}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Run Match
              </button>

              {matchResult && (
                <div className="mt-6 bg-gray-50 border rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Match Result
                  </h3>

                  <p className="text-gray-600">
                    ATS Score:{" "}
                    <span className="font-semibold text-indigo-600">
                      {matchResult.score ?? "N/A"}%
                    </span>
                  </p>

                  <p className="mt-2 text-gray-700">
                    Matched Skills:{" "}
                    <span className="text-green-600">
                      {(matchResult.matched || []).join(", ") || "None"}
                    </span>
                  </p>

                  <p className="mt-1 text-gray-700">
                    Missing Skills:{" "}
                    <span className="text-red-600">
                      {(matchResult.missing || []).join(", ") || "None"}
                    </span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

          {/* --- Institution Link Request --- */}
          <CandidateInstitutionLink />
          
        {/* --- ATS Summary Tile --- */}
        <div className="bg-white shadow-md rounded-2xl p-6 mt-6">
          <h2 className="text-lg font-semibold text-indigo-600 mb-3">
            ATS Summary
          </h2>
          {resumes.length === 0 ? (
            <p className="text-gray-600">
              Upload resumes to see your ATS analysis summary.
            </p>
          ) : (
            <div className="space-y-3">
              {resumes.map((r) => (
                <div key={r.filename} className="border rounded-lg p-4">
                  <div className="font-medium text-gray-800">
                    {r.original_name}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {r.ats_summary
                      ? `Matched: ${r.ats_summary.matched.length}, Missing: ${r.ats_summary.missing.length}`
                      : "No ATS summary yet."}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* --- Right Quick Access --- */}
      <div className="col-span-12 md:col-span-2">
        <div className="bg-white shadow-md rounded-2xl p-6 sticky top-28 space-y-5 h-fit max-h-[700px] overflow-y-auto">
          <h3 className="text-lg font-semibold text-indigo-600 border-b pb-2">
            Quick Access
          </h3>

          <a
            href="/jobs-portal"
            className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Open Jobs Portal
          </a>

          <div>
            <h4 className="font-semibold text-sm text-gray-700 mb-2">
              My Resumes
            </h4>
            {resumes.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No resumes yet</p>
            ) : (
              <ul className="space-y-2">
                {resumes.map((r) => (
                  <li
                    key={r.filename}
                    className="text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg truncate"
                    title={r.original_name}
                  >
                    {r.original_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-700 mb-2">
              Bookmarked Jobs ({bookmarks.length})
            </h4>
            {bookmarks.length > 0 ? (
              <ul className="space-y-2">
                {bookmarks.map((b) => (
                  <li
                    key={b.job_id}
                    className="text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg truncate"
                    title={b.title}
                  >
                    {b.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 italic">No bookmarks yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
