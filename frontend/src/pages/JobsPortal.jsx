import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function JobsPortal() {
  const [jobs, setJobs] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const email = localStorage.getItem("email");

  const fetchJobs = async () => {
    const res = await fetch(`${API_URL}/jobs/all`);
    const data = await res.json();
    setJobs(data);
  };

  const fetchBookmarks = async () => {
    const res = await fetch(`${API_URL}/profile/get?email=${email}`);
    const data = await res.json();
    if (res.ok) setBookmarks(data.bookmarks || []);
  };

    const handleBookmark = async (job) => {
    const already = bookmarks.some((b) => b.job_id === job.job_id);
    const endpoint = already ? "unbookmark" : "bookmark";
    const res = await fetch(`${API_URL}/jobs/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        job_id: job.job_id,
        title: job.title,
        company: job.company,
        description: job.description,
      }),
    });
    if (res.ok) {
      fetchBookmarks();
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchBookmarks();
  }, []);

  return (
    <div className="pt-24 px-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-indigo-600 mb-8">Jobs Portal</h1>
      <div className="grid gap-6">
        {jobs.map((job) => {
          const isBookmarked = bookmarks.some((b) => b.job_id === job.job_id);
          return (
            <div
              key={job.job_id}
              className="p-6 bg-white shadow-md rounded-2xl hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {job.title}
                  </h2>
                  <p className="text-gray-600 mb-2">{job.company}</p>
                  <p className="text-gray-500 text-sm">{job.description}</p>
                </div>
                <button
                  onClick={() => handleBookmark(job)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    isBookmarked
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {isBookmarked ? "Remove" : "Bookmark"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
