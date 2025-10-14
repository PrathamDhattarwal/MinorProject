import { useState, useEffect } from "react";
import { Camera } from "lucide-react"; // For the edit icon

export default function CandidatePage() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [profile, setProfile] = useState({
    address: "",
    institution: "",
    resume: null,
    skills: "",
    profilePhoto: null,
    profilePhotoPreview: null,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://127.0.0.1:8000/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          setUser({
            name: data.name || "Candidate Name",
            email: data.email || "example@email.com",
          });
        })
        .catch(() => console.log("Error fetching user details"));
    }
  }, []);

  const handleProfileChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setProfile({ ...profile, resume: files[0] });
    } else if (name === "profilePhoto" && files[0]) {
      const photoFile = files[0];
      const previewURL = URL.createObjectURL(photoFile);
      setProfile({ ...profile, profilePhoto: photoFile, profilePhotoPreview: previewURL });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  const handleProfileSave = () => {
    alert("Profile details saved successfully! (Backend integration pending)");
  };

  return (
    <div className="pt-24 px-4 md:px-10 lg:px-20 bg-gray-50 min-h-screen flex gap-6">
      {/* LEFT SIDEBAR */}
      <aside className="w-1/4 bg-white shadow-md rounded-2xl p-6 sticky top-24 self-start h-fit">
        <div className="flex flex-col items-center mb-6">
          {/* Profile Photo Container */}
          <div className="relative w-32 h-32">
            <img
              src={
                profile.profilePhotoPreview ||
                "https://www.w3schools.com/howto/img_avatar.png"
              }
              alt="Profile"
              className="w-full h-full object-cover rounded-full border-4 border-indigo-500 shadow-md"
            />
            <label
              htmlFor="profilePhoto"
              className="absolute bottom-1 right-1 bg-indigo-600 p-2 rounded-full cursor-pointer hover:bg-indigo-700 transition"
            >
              <Camera size={18} className="text-white" />
              <input
                type="file"
                id="profilePhoto"
                name="profilePhoto"
                accept="image/*"
                onChange={handleProfileChange}
                className="hidden"
              />
            </label>
          </div>

          <h2 className="mt-4 text-xl font-semibold text-gray-800">
            {user.name || "Candidate Name"}
          </h2>
          <p className="text-sm text-gray-600">{user.email || "example@email.com"}</p>
        </div>

        {/* Profile Fields */}
        <div className="space-y-3 text-gray-700">
          <label className="block text-sm text-gray-600 mb-1">Address</label>
          <input
            type="text"
            name="address"
            value={profile.address}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
          />

          <label className="block text-sm text-gray-600 mb-1">Institution</label>
          <input
            type="text"
            name="institution"
            value={profile.institution}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
          />

          <label className="block text-sm text-gray-600 mb-1">Skills</label>
          <textarea
            name="skills"
            value={profile.skills}
            onChange={handleProfileChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2"
            placeholder="e.g. Python, React, SQL..."
          ></textarea>

          <label className="block text-sm text-gray-600 mb-1">Resume</label>
          <input
            type="file"
            name="resume"
            onChange={handleProfileChange}
            accept=".pdf,.doc,.docx"
            className="mb-4"
          />

          <button
            onClick={handleProfileSave}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Save Profile
          </button>
        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <main className="flex-1 bg-white shadow-md rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome, {user.name || "Candidate"}!
        </h1>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-indigo-600 mb-4">ATS Feedback</h2>
          <p className="text-gray-600">
            Upload your resume to get AI-powered feedback on formatting, keywords,
            and skill matching.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Job Matches</h2>
          <ul className="space-y-4">
            <li className="p-4 border rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-gray-800">Software Engineer</h3>
                <p className="text-gray-600 text-sm">TechCorp · Remote</p>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Apply Now
              </button>
            </li>
            <li className="p-4 border rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-gray-800">Data Analyst</h3>
                <p className="text-gray-600 text-sm">DataWorks · Onsite</p>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Apply Now
              </button>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Skill Insights</h2>
          <p className="text-gray-600">Insights will appear after resume analysis.</p>
        </section>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="w-1/5 bg-white shadow-md rounded-2xl p-6 h-fit sticky top-24 self-start">
        <h2 className="text-xl font-semibold text-indigo-600 mb-4">Quick Access</h2>
        <div className="space-y-3">
          <button className="w-full py-2 bg-gray-100 hover:bg-indigo-50 rounded-lg text-gray-700 font-medium">
            Applications
          </button>
          <button className="w-full py-2 bg-gray-100 hover:bg-indigo-50 rounded-lg text-gray-700 font-medium">
            Security
          </button>
          <button className="w-full py-2 bg-gray-100 hover:bg-indigo-50 rounded-lg text-gray-700 font-medium">
            Training Modules
          </button>
          <button className="w-full py-2 bg-gray-100 hover:bg-indigo-50 rounded-lg text-gray-700 font-medium">
            Settings
          </button>
        </div>
      </aside>
    </div>
  );
}
