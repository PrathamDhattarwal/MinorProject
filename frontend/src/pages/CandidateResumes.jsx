// src/pages/CandidateResumes.jsx
import { useState, useEffect } from "react";
const API_BASE = "http://127.0.0.1:8000";

export default function CandidateResumes({ profile, onUploaded }) {
  const token = localStorage.getItem("token") || "";
  const email = profile?.email || localStorage.getItem("email") || "";
  const resumes = profile?.resumes || [];

  const [descMap, setDescMap] = useState({});
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState(null);
  const [desc, setDesc] = useState("");

  useEffect(() => {
    const initial = {};
    (resumes || []).forEach((r) => (initial[r.filename] = r.description || ""));
    setDescMap(initial);
  }, [resumes]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Choose a file");
    setUploading(true);
    try {
      const data = new FormData();
      data.append("email", email);
      data.append("description", desc);
      data.append("resume", file);
      const res = await fetch(`${API_BASE}/resume/upload`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: data,
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.detail || j.message || "Upload failed");
      setFile(null);
      setDesc("");
      onUploaded?.();
    } catch (err) {
      alert(err.message || "Error");
    } finally {
      setUploading(false);
    }
  };

  const saveDescription = async (filename) => {
    try {
      const payload = { email, filename, description: descMap[filename] || "" };
      const res = await fetch(`${API_BASE}/resume/update_description`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.detail || j.message || "Save failed");
      onUploaded?.();
    } catch (err) {
      alert(err.message || "Error saving description");
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-indigo-600 mb-3">Upload your resumes</h2>

      <form onSubmit={handleUpload} className="flex flex-col md:flex-row gap-3 mb-6">
        <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files[0])} className="flex-1" />
        <input type="text" placeholder="Short description (e.g. Backend resume)" value={desc} onChange={(e) => setDesc(e.target.value)} className="flex-1 px-3 py-2 border rounded-lg" />
        <button disabled={uploading} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{uploading ? "Uploading..." : "Upload"}</button>
      </form>

      <div className="space-y-4">
        {resumes.length === 0 && <p className="text-gray-500">You have no resumes yet. Upload one above.</p>}

        {resumes.map((r) => (
          <div key={r.filename} className="p-4 border rounded-lg">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold">{r.filename} <span className="text-sm text-gray-500 ml-2">({new Date(r.upload_date).toLocaleDateString()})</span></h3>
                <p className="text-sm text-gray-600 mt-1">{r.description || "No description yet."}</p>

                {/* ATS summary for this resume */}
                <div className="mt-3 p-3 bg-gray-50 border rounded">
                  <strong>ATS Score:</strong> <span className="text-indigo-600">{r.score ?? "N/A"}</span>
                  {/* We can display matched skills / missing skills if available on the resume object */}
                  {r.ats_summary && (
                    <div className="mt-2 text-sm text-gray-700">
                      <div><strong>Matched skills:</strong> {(r.ats_summary.matched || []).join(", ")}</div>
                      <div className="mt-1"><strong>Missing skills:</strong> {(r.ats_summary.missing || []).join(", ") || "—"}</div>
                    </div>
                  )}
                </div>

                <textarea placeholder="Editable description..." value={descMap[r.filename] || ""} onChange={(e) => setDescMap((s) => ({ ...s, [r.filename]: e.target.value }))} className="w-full mt-3 border rounded-lg px-3 py-2 text-sm" />
              </div>

              <div className="flex flex-col gap-2">
                <a href={`${API_BASE}/uploads/resumes/${r.filename}`} target="_blank" rel="noreferrer" className="px-3 py-1 border rounded text-sm">View</a>
                <button onClick={() => saveDescription(r.filename)} className="px-3 py-1 bg-gray-100 rounded text-sm">Save Desc</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
