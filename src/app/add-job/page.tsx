//@ts-nocheck
"use client";
import React from "react";

export default function Form() {
  const handleSubmit = async (e) => {
  e.preventDefault(); // Prevent page refresh

  const formData = {
    title: e.target.title.value,
    description: e.target.description.value,
    location: e.target.location.value,
    salary: e.target.salary.value,
    employment: e.target.employment.value,
    type: e.target.type.value,
  };

  try {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      alert("Job added successfully!");
      e.target.reset(); // Reset the form
    } else {
      alert("Failed to add job.");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong.");
  }
};


  return (
    <div className="max-w-xl mx-auto p-6 bg-black text-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-center">Add a New Job</h2>

      <form
        className="flex flex-col gap-4 border border-white p-6 rounded-md"
        onSubmit={handleSubmit}
      >
        <div>
          <label htmlFor="title" className="block mb-1">
            Job Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Enter job title"
            className="w-full border p-2 rounded bg-black text-white"
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-1">
            Job Description
          </label>
          <textarea
            id="description"
            placeholder="Enter job description"
            className="w-full border p-2 rounded bg-black text-white"
            rows={4}
          />
        </div>

        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label htmlFor="location" className="block mb-1">
              Job Location
            </label>
            <input
              id="location"
              type="text"
              placeholder="Enter location"
              className="w-full border p-2 rounded bg-black text-white"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label htmlFor="salary" className="block mb-1">
              Job Salary
            </label>
            <input
              id="salary"
              type="text"
              placeholder="Enter salary"
              className="w-full border p-2 rounded bg-black text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="employment" className="block mb-1">
            Employment Type
          </label>
          <select
            name="employment"
            id="employment"
            className="w-full border p-2 rounded bg-black text-white"
          >
            <option value="on-site">On-site</option>
            <option value="hybrid">Hybrid</option>
            <option value="remote">Remote</option>
          </select>
        </div>

        <div>
          <label htmlFor="type" className="block mb-1">
            Job Type
          </label>
          <select
            name="type"
            id="type"
            className="w-full border p-2 rounded bg-black text-white"
          >
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="contractor">Contractor</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
        >
          Add Job
        </button>
      </form>
    </div>
  );
}
