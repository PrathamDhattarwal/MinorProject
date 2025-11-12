import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function CandidateInstitutionLink() {
  const [institutionEmail, setInstitutionEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const email = localStorage.getItem("email");

  const sendRequest = async (e) => {
    e.preventDefault();
    if (!institutionEmail) return alert("Enter an institution email");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/candidate/link-institution`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidate_email: email,
          institution_email: institutionEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed to send link request");
      alert("Request sent successfully!");
      setInstitutionEmail("");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 mt-6">
      <h2 className="text-lg font-semibold text-indigo-600 mb-4">
        Link with Institution
      </h2>
      <p className="text-gray-600 mb-3">
        Enter your institution’s official email to send a link request.
      </p>
      <form onSubmit={sendRequest} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Institution Email"
          value={institutionEmail}
          onChange={(e) => setInstitutionEmail(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "Sending..." : "Send Request"}
        </button>
      </form>
    </div>
  );
}
