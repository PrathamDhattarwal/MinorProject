import { useState, useEffect } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function CandidateSidebar({ profile, onUpdated }) {
  const [formData, setFormData] = useState({
    address: "",
    institution: "",
    skills: "",
    contact: "",
  });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        address: profile?.profile?.address || "",
        institution: profile?.profile?.institution || "",
        skills: (profile?.profile?.skills || []).join(", "),
        contact: profile?.profile?.contact || "",
      });
      setPreview(profile?.profile?.photo_url ? `${API_URL}${profile.profile.photo_url}` : "");
    }
  }, [profile]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("email", profile.email);
    fd.append("address", formData.address);
    fd.append("institution", formData.institution);
    fd.append("skills", formData.skills);
    fd.append("contact", formData.contact);
    if (photo) fd.append("photo", photo);

    const res = await fetch(`${API_URL}/profile/update`, {
      method: "POST",
      body: fd,
    });
    const data = await res.json();
    if (res.ok) {
      alert("Profile updated successfully");
      setEditMode(false);
      onUpdated && onUpdated();
    } else {
      alert(data.detail || "Update failed");
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 shadow-lg rounded-2xl p-6 sticky top-28">
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <img
            src={
              preview ||
              "https://cdn-icons-png.flaticon.com/512/847/847969.png"
            }
            alt="Profile"
            className="w-28 h-28 object-cover rounded-full border-4 border-indigo-500 shadow-md"
          />
          {editMode && (
            <label className="absolute bottom-0 right-0 bg-indigo-600 text-white text-xs px-2 py-1 rounded cursor-pointer hover:bg-indigo-700 transition">
              Edit
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        <div className="text-center mt-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {profile.name}
          </h3>
          <p className="text-sm text-gray-600 break-all">{profile.email}</p>
        </div>
      </div>

      {!editMode ? (
        // DISPLAY MODE
        <div className="space-y-4 text-gray-700">
          <div>
            <p className="text-sm font-medium text-gray-500">Address</p>
            <p className="text-base">{formData.address || "Not provided"}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Institution</p>
            <p className="text-base">
              {formData.institution || "Not provided"}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Contact</p>
            <p className="text-base">{formData.contact || "Not provided"}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Skills</p>
            {formData.skills ? (
              <div className="flex flex-wrap gap-2 mt-1">
                {formData.skills.split(",").map((s, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full"
                  >
                    {s.trim()}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-base">Not provided</p>
            )}
          </div>

          <button
            onClick={() => setEditMode(true)}
            className="w-full mt-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Edit Profile
          </button>
        </div>
      ) : (
        // EDIT MODE
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Your address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Institution / College
            </label>
            <input
              type="text"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Institution name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Your contact number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Skills
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g. React, Node.js, SQL"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate skills with commas
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
