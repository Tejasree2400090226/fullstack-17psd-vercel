import { useEffect, useState } from "react";

function TeacherStudentDetail() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const storedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    setProjects(storedProjects);
  }, []);

  const getStatus = (progress) => {
    if (progress >= 90) return "completed";
    if (progress >= 50) return "in-progress";
    return "behind";
  };

  return (
    <div className="teacher-page">

      <div className="teacher-page-header">
        <h1>Submissions</h1>
        <p>Monitor all student progress and activity</p>
      </div>

      <div className="teacher-submission-grid">

        {projects.length === 0 ? (
          <p>No submissions yet.</p>
        ) : (
          projects.map((project, index) => (

            <div key={index} className="teacher-submission-card">

              <div className="card-top">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.student}</p>
                </div>

                <span className={`status ${getStatus(project.progress)}`}>
                  {getStatus(project.progress)}
                </span>
              </div>

              <div className="progress-section">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="card-footer">
                <span>Due {project.deadline}</span>
                <span>{project.files} files</span>
              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default TeacherStudentDetail;