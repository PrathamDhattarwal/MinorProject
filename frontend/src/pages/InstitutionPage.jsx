// frontend/src/pages/InstitutionPage.jsx
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function InstitutionPage() {
  const { user, token, } = useContext(AuthContext);
  //console.log("user from context:", user);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({});
  const [error, setError] = useState("");

  const email = user?.email || localStorage.getItem("email");

  
// Central fetch function — receives both tab and email explicitly
  const fetchData = async (tab, instEmail) => {
  // Use whatever email is available
  const targetEmail = instEmail || user?.email || localStorage.getItem("email");

  setActiveTab(tab);
  setLoading(true);
  setError("");

  try {
    let endpoint = "";

    switch (tab) {
      case "dashboard":
        endpoint = `/institution/dashboard?email=${targetEmail}`;
        break;
      case "requests":
        endpoint = `/institution/requests?email=${targetEmail}`;
        break;
      case "students":
        endpoint = `/institution/students?email=${targetEmail}`;
        break;
      case "jobs":
        endpoint = `/institution/jobs`;
        break;
      case "analytics":
        endpoint = `/institution/analytics?email=${targetEmail}`;
        break;
      case "profile":
        endpoint = `/institution/profile?email=${targetEmail}`;
        break;
      default:
        break;
    }

    if (!endpoint) return;

    const res = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) throw new Error(await res.text());
    const json = await res.json();
    console.log(`Fetched ${tab} data:`, json);
    setData(json);
  } catch (err) {
    console.error(err);
    setError("Failed to fetch data");
  } finally {
    setLoading(false);
  }
};


 useEffect(() => {
  // don't do anything while AuthContext still validating
  if (user === undefined) return;
  // no token → go to auth once
  if (!token) {
    navigate("/institution/auth", { replace: true });
    return;
  }
  // user validated and has email → load dashboard once
  if (user?.email) {
    fetchData("dashboard", user.email);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [token, user?.email]);

  const handleVerify = async (studentEmail, action) => {
    try {
      const res = await fetch(`${API_URL}/institution/verify-student`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    student_email: studentEmail,
    institution_email: email,
    action,
  }),
});
      if (!res.ok) throw new Error(await res.text());
      await fetchData("requests", email);
      alert(`Student ${action} successfully`);
    } catch (err) {
      alert("Error verifying student");
    }
  };

  const handleForward = async (studentEmail) => {
    const recruiterEmail = prompt("Enter recruiter email to forward resume:");
    if (!recruiterEmail) return;
    try {
      const res = await fetch(`${API_URL}/institution/forward-resume`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    student_email: studentEmail,
    recruiter_email: recruiterEmail,
  }),
});
      if (!res.ok) throw new Error(await res.text());
      alert("Resume forwarded successfully!");
    } catch (err) {
      alert("Error forwarding resume");
    }
  };

  const renderContent = () => {
    if (loading) return <div className="text-center py-12">Loading...</div>;
    if (error) return <div className="text-center text-red-600 py-12">{error}</div>;

    switch (activeTab) {
      case "dashboard":
        return <Dashboard data={data} />;
      case "requests":
        return <LinkRequests data={data} onVerify={handleVerify} />;
      case "students":
        return <VerifiedStudents data={data} onForward={handleForward} />;
      case "jobs":
        return <RecruiterJobs data={data} />;
      case "analytics":
        return <Analytics data={data} />;
      case "profile":
        return <InstitutionProfile data={data} onSave={() => fetchData("profile", user.email)} />;
      default:
        return null;
    }
  };

 return (
  <div className="pt-20 max-w-7xl mx-auto px-6">
    <h1 className="text-3xl font-bold text-indigo-700 mb-6">
       Welcome, {data.user_name || user?.name || "Institution"}
    </h1>

    <nav className="flex gap-3 mb-8 border-b pb-3">
      {["dashboard", "requests", "students", "jobs", "analytics", "profile"].map((tab) => (
        <button
          key={tab}
          //ref={(el) => console.log("button mount", tab, el)}
          onClick={() => {
            //console.log("tab clicked", tab, user?.email);
            fetchData(tab, user.email);
          }}
          className={`px-4 py-2 rounded-md text-sm font-medium ${
            activeTab === tab
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 hover:bg-gray-200"
          } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </nav>

    {loading && (
      <div className="text-center py-6 text-gray-500">Loading {activeTab}...</div>
    )}
    {!loading && renderContent()}
  </div>
);
}

/* ---------- COMPONENTS ---------- */
//console.log("InstitutionPage render");

function Dashboard({ data }) {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <Card title="Total Students" value={data.total_students} />
      <Card title="Linked Students" value={data.linked_students} />
      <Card title="Pending Requests" value={data.pending_requests} />
      <Card title="Forwarded Resumes" value={data.forwarded_resumes} />

      <div className="md:col-span-4 mt-8 bg-white p-6 shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Recent Activity</h2>
        {(!data.recent_activity || data.recent_activity.length === 0) ? (
          <p className="text-gray-500">No recent activity.</p>
        ) : (
          <ul className="divide-y">
            {data.recent_activity.map((a, i) => (
              <li key={i} className="py-2 text-gray-700 flex justify-between">
                <span>{a.student_email} → {a.recruiter_email}</span>
                <span className="text-sm text-gray-500">
                  {new Date(a.created_at).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function LinkRequests({ data, onVerify }) {
  const requests = data.requests || [];
  if (requests.length === 0)
    return <p className="text-gray-500">No pending link requests.</p>;

  return (
    <div className="space-y-4">
      {requests.map((r) => (
        <div key={r.email} className="p-4 border rounded-xl bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800">{r.name}</h3>
          <p className="text-gray-600">{r.email}</p>
          <p className="text-sm text-gray-500">
            Skills: {r.skills?.join(", ") || "None"}
          </p>
          <div className="flex gap-3 mt-3">
            <button
              onClick={() => onVerify(r.email, "approve")}
              className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm"
            >
              Approve
            </button>
            <button
              onClick={() => onVerify(r.email, "reject")}
              className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function VerifiedStudents({ data, onForward }) {
  const students = data.students || [];
  if (students.length === 0)
    return <p className="text-gray-500">No verified students yet.</p>;

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {students.map((s) => (
        <div key={s.email} className="p-4 border rounded-xl bg-white shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">{s.name}</h3>
            <p className="text-gray-600">{s.email}</p>
            <p className="text-sm text-gray-500">
              Skills: {s.skills?.join(", ") || "None"}
            </p>
          </div>
          <button
            onClick={() => onForward(s.email)}
            className="mt-4 px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm self-start"
          >
            Forward Resume
          </button>
        </div>
      ))}
    </div>
  );
}

function RecruiterJobs({ data }) {
  const jobs = data.jobs || [];
  if (jobs.length === 0) return <p className="text-gray-500">No recruiter jobs available.</p>;

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {jobs.map((j, idx) => (
        <div key={idx} className="p-4 border rounded-xl bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800">{j.title}</h3>
          <p className="text-gray-600">{j.company}</p>
          <p className="text-sm text-gray-500">{j.location}</p>
          <p className="text-sm text-gray-400 mt-2">
            Posted by: {j.recruiter_email}
          </p>
        </div>
      ))}
    </div>
  );
}

function Analytics({ data }) {
  const skillData = Object.entries(data.skills || {}).map(([skill, count]) => ({
    skill,
    count,
  }));
  const COLORS = ["#6366F1", "#22C55E", "#F59E0B", "#EF4444", "#0EA5E9"];

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Skill Distribution
        </h2>
        {skillData.length === 0 ? (
          <p className="text-gray-500">No skill data available.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillData}>
              <XAxis dataKey="skill" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#6366F1" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Placement Rate
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={[
                { name: "Placed", value: data.placement_rate || 0 },
                { name: "Not Placed", value: 100 - (data.placement_rate || 0) },
              ]}
              dataKey="value"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {COLORS.map((color, i) => (
                <Cell key={i} fill={color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function InstitutionProfile({ data, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState(false);

  // Always sync form with incoming data
  useEffect(() => {
    if (data) {
      setForm({
        name: data.name || "",
        user_name: data.user_name || "",
        description: data.description || "",
        address: data.address || "",
        contact: data.contact || "",
        logo_url: data.logo_url || "",
        email: data.email || "",
      });
    }
  }, [data]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const email = form.email || localStorage.getItem("email");
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`http://127.0.0.1:8000/institution/profile/upload-logo?email=${email}`, {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Upload failed");
      setForm((prev) => ({ ...prev, logo_url: json.logo_url }));
      alert("Logo uploaded successfully!");
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
  console.log("Saving profile...", form);
  try {
    // Always fetch email from localStorage, not from form or props
    const email = localStorage.getItem("email");
    if (!email || email === "undefined" || email === "null") {
      alert("Session error: no email found. Please log in again.");
      return;
    }

    // Explicitly define the request body instead of spreading form
    const payload = {
      email,                            // always include
      name: form.name || "",
      user_name: form.user_name || "",
      description: form.description || "",
      address: form.address || "",
      contact: form.contact || "",
      logo_url: form.logo_url || "",
    };

    console.log("Sending payload:", payload);

    const res = await fetch("http://127.0.0.1:8000/institution/profile/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    console.log("Response status:", res.status);
    const json = await res.json();
    console.log("Response body:", json);

    if (!res.ok) throw new Error(json.detail || "Update failed");

    alert("Profile updated successfully!");
    await onSave?.(); // Refetch new data before closing edit mode
    setIsEditing(false);
  } catch (err) {
    console.error("Save failed:", err);
    alert(err.message);
  }
};

  // View Mode
  if (!isEditing) {
    return (
      <div className="bg-white shadow rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-indigo-600">Institution Profile</h2>
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Edit
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <img
              src={form.logo_url || "/default-logo.png"}
              alt="Institution Logo"
              className="w-32 h-32 rounded-lg object-cover border"
            />
          </div>

          <div className="flex-1 space-y-3">
            <p><strong>Institution Name:</strong> {form.name || "—"}</p>
            <p><strong>User Name:</strong> {form.user_name || "—"}</p>
            <p><strong>Email:</strong> {form.email}</p>
            <p><strong>Address:</strong> {form.address || "—"}</p>
            <p><strong>Contact:</strong> {form.contact || "—"}</p>
            <p><strong>Description:</strong> {form.description || "—"}</p>
          </div>
        </div>
      </div>
    );
  }

  // Edit Mode
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h2 className="text-xl font-semibold text-indigo-600 mb-4">Edit Institution Profile</h2>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0">
          <img
            src={form.logo_url || "/default-logo.png"}
            alt="Institution Logo"
            className="w-32 h-32 rounded-lg object-cover border mb-2"
          />
          <input type="file" accept="image/*" onChange={handleLogoUpload} />
          {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
        </div>

        <div className="flex-1 space-y-4">
          <input
            name="name"
            placeholder="Institution Name"
            value={form.name}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 w-full"
          />

          <input
            name="user_name"
            placeholder="User Name"
            value={form.user_name}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 w-full"
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 w-full"
          />

          <input
            name="contact"
            placeholder="Contact"
            value={form.contact}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 w-full"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="border rounded-lg px-4 py-2 w-full"
          />

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-5 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 shadow rounded-xl text-center">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold text-indigo-600">{value ?? 0}</p>
    </div>
  );
}