import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewProject() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tech: "",
    deadline: "",
    milestone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    /* ===== LOAD STUDENTS ===== */
    let students =
      JSON.parse(localStorage.getItem("students")) || [];

    /* ===== FIND CURRENT STUDENT ===== */
    let studentIndex = students.findIndex(
      s => s.email === user.email
    );

    const newProject = {
      id: Date.now(),
      ...formData,
      progress: 10,
      status: "Submitted"
    };

    // ✅ If student already exists
    if (studentIndex !== -1) {
      students[studentIndex].projects =
        students[studentIndex].projects || [];

      students[studentIndex].projects.push(newProject);
    }
    else {
      // ✅ create new student entry
      students.push({
        name: user.name,
        email: user.email,
        score: 70,
        projects: [newProject],
        feedback: []
      });
    }

    /* ===== SAVE ===== */
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

    alert("Project submitted successfully!");

    navigate("/projects");
  };

  return (
    <div className="new-project-page">

      <h1>Create New Project</h1>

      <form className="project-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Project Title</label>
          <input
            name="title"
            placeholder="Ex: AI Portfolio Tracker"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your project goal..."
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Technologies</label>
          <input
            name="tech"
            placeholder="React, Node, MongoDB"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Deadline</label>
          <input
            type="date"
            name="deadline"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Milestone</label>
          <select
            name="milestone"
            onChange={handleChange}
          >
            <option value="">Select milestone</option>
            <option>Problem Statement</option>
            <option>System Design</option>
            <option>Frontend Prototype</option>
            <option>Backend Development</option>
            <option>Final Submission</option>
          </select>
        </div>

        <button className="submit-btn">
          Submit Project
        </button>

      </form>
    </div>
  );
}

export default NewProject;