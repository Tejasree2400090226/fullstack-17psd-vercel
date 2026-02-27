import { useEffect, useState } from "react";

function Dashboard() {

  const [student, setStudent] = useState(null);
  const [projects, setProjects] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // ================= LOAD DATA =================
  useEffect(() => {

    const students =
      JSON.parse(localStorage.getItem("students")) || [];

    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const currentStudent = students.find(
      s => s.email === user?.email
    );

    const myProjects = allProjects.filter(
      p => p.email === user?.email
    );

    setStudent(currentStudent);
    setProjects(myProjects);

  }, []);

  // ================= CALCULATIONS =================

  const score = student?.score || 0;
  const feedbackCount = student?.feedback?.length || 0;
  const projectCount = projects.length;

  const deadlines = [
    { days: 1, title: "Problem Statement Submission", date: "2026-02-25" },
    { days: 5, title: "System Design Document", date: "2026-03-02" },
    { days: 24, title: "Frontend Prototype", date: "2026-03-30" },
    { days: 32, title: "Mid-term Evaluation", date: "2026-04-08" },
  ];

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>My Dashboard</h1>
        </div>

        <div className="profile-right">
          <h4>{user?.name}</h4>
          🔔
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="dashboard-stats">

        <div className="dashboard-card">
          <p>Overall Score</p>
          <h2>{score}/100</h2>
        </div>

        <div className="dashboard-card">
          <p>Projects</p>
          <h2>{projectCount}</h2>
        </div>

        <div className="dashboard-card">
          <p>Deadlines</p>
          <h2>{deadlines.length} Left</h2>
        </div>

        <div className="dashboard-card">
          <p>Feedbacks</p>
          <h2>{feedbackCount} reviews</h2>
        </div>

      </div>

      {/* ===== DEADLINES ===== */}
      <div className="deadline-section">

        <div className="deadline-header-modern">
          <h3>Next Deadlines</h3>
          <span className="view-all">View all →</span>
        </div>

        <div className="deadline-list">
          {deadlines.map((item, index) => (
            <div className="deadline-item" key={index}>

              <div className="deadline-badge">
                {item.days}
              </div>

              <div className="deadline-info">
                <h4>{item.title}</h4>
                <p>{item.date}</p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;