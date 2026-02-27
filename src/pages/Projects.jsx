import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Projects() {

  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const storedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(storedProjects);
  }, []);

  const calculateProgress = (milestones) => {
    const completed = milestones.filter(
      (m) => m.status === "Reviewed"
    ).length;

    return Math.round((completed / milestones.length) * 100);
  };

  return (
    <div className="projects-page">

      <div className="projects-header">
        <div>
          <h1>My Projects</h1>
          <p className="subtitle">
            Manage your project milestones & submissions
          </p>
        </div>

        <button
          className="new-project-btn"
          onClick={() => navigate("/projects/new")}
        >
          + New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="portfolio-empty-card">
          <h3>No Projects Created Yet</h3>
        </div>
      ) : (
        <div className="projects-left">

          {projects.map((project, index) => {

            const progress = calculateProgress(project.milestones);

            return (
              <div key={index} className="project-card-modern">

                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="status active">
                    {progress === 100 ? "Completed" : "Active"}
                  </span>
                </div>

                <p className="project-desc">
                  {project.description}
                </p>

                <div className="tags">
                  {project.tech.split(",").map((tech, i) => (
                    <span key={i}>{tech.trim()}</span>
                  ))}
                </div>

                <div className="progress-wrapper">
                  <div className="progress-bar-modern">
                    <div
                      className="progress-fill-modern"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">
                    {progress}% Complete
                  </span>
                </div>

                <div className="project-footer">
                  <span>
                    {project.milestones.length} Milestones
                  </span>
                  <span>
                    Due {project.deadline}
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default Projects;