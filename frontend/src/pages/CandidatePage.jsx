import { useState } from "react";

export default function CandidatePage() {
  const [resume, setResume] = useState(null);

  const handleResumeUpload = (e) => {
    setResume(e.target.files[0]);
  };

  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-dark">
          Welcome Candidate Dashboard
        </h1>
        <p className="mt-4 text-gray-600">
          Upload your resume, track your skills, and discover job matches.
        </p>
      </section>

      {/* Resume Upload */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Resume Upload
        </h2>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleResumeUpload}
          className="mb-4"
        />
        {resume && (
          <p className="text-gray-700">
            Selected: <span className="font-medium">{resume.name}</span>
          </p>
        )}
        <button className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
          Upload & Analyze
        </button>
      </section>

      {/* ATS Feedback */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          ATS Feedback
        </h2>
        <div className="text-gray-600">
          <p>No resume analyzed yet. Upload to see feedback.</p>
        </div>
      </section>

      {/* Job Matches */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Job Matches
        </h2>
        <ul className="space-y-4">
          <li className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">Software Engineer</h3>
              <p className="text-gray-600 text-sm">TechCorp · Remote</p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Details
            </button>
          </li>
          <li className="p-4 border rounded-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-dark">Data Analyst</h3>
              <p className="text-gray-600 text-sm">DataWorks · Onsite</p>
            </div>
            <button className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              View Details
            </button>
          </li>
        </ul>
      </section>

      {/* Skill Insights */}
      <section className="bg-white shadow-md rounded-2xl p-6 mb-12">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Skill Insights
        </h2>
        <p className="text-gray-600">
          Insights will appear here after resume analysis.
        </p>
      </section>
    </div>
  );
}
