import { useState, useEffect } from "react";

function StudentProfile() {

  const [selectedProject, setSelectedProject] = useState(null);
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.name) {
      setUserName(storedUser.name);
    }
  }, []);

  const student = {
    year: "2nd Year - Computer Science",
    highestScore: 91,
    achievements: ["Top Performer", "On-Time Submission", "Fast Learner"],
    projects: [
      {
        title: "E-Commerce Platform",
        score: 91,
        progress: 100,
        status: "Completed",
        milestones: [
          { name: "Problem Statement", done: true },
          { name: "System Design", done: true },
          { name: "Frontend", done: true },
          { name: "Backend", done: true },
          { name: "Final Submission", done: true },
        ],
      },
      {
        title: "Smart Attendance System",
        score: 78,
        progress: 65,
        status: "In Progress",
        milestones: [
          { name: "Problem Statement", done: true },
          { name: "System Design", done: true },
          { name: "Frontend", done: true },
          { name: "Backend", done: false },
          { name: "Final Submission", done: false },
        ],
      },
    ],
  };

  const initials = userName.charAt(0).toUpperCase();

  return (
    <div className="student-profile-container">

      {/* HEADER */}
      <div className="profile-header-card">
        <div className="profile-avatar-large">
          {initials}
        </div>

        <div className="profile-info-section">
          <h2>{userName}</h2>
          <p>{student.year}</p>
          <div className="highest-score">
            Highest Grade: <span>{student.highestScore}/100</span>
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="profile-section">
        <h3>🏆 Achievements</h3>
        <div className="achievement-row">
          {student.achievements.map((item, index) => (
            <div key={index} className="achievement-badge">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* PROJECTS LINE BY LINE */}
      <div className="profile-section">
        <h3>📁 My Projects</h3>

        <div className="project-list-modern">

          {student.projects.map((project, index) => (

            <div
              key={index}
              className="project-line-card"
              onClick={() => setSelectedProject(project)}
            >

              <div className="project-line-top">
                <h4>{project.title}</h4>
                <span className={`status-badge-line ${project.status === "Completed" ? "completed" : "progress"}`}>
                  {project.status}
                </span>
              </div>

              <p className="project-score">
                Score: {project.score}/100
              </p>

              <div className="progress-bar-line">
                <div
                  className="progress-fill-line"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>

              <span className="progress-text-line">
                {project.progress}% Complete
              </span>

            </div>
          ))}

        </div>
      </div>

      {/* MILESTONES */}
      {selectedProject && (
        <div className="milestone-box">
          <h3>{selectedProject.title} - Milestones</h3>

          {selectedProject.milestones.map((m, i) => (
            <div key={i} className="milestone-modern">
              <div className={`milestone-dot ${m.done ? "green-dot" : "gray-dot"}`}></div>

              <div className="milestone-info">
                <h4>{m.name}</h4>
                <p>{m.done ? "Completed" : "Pending"}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default StudentProfile;