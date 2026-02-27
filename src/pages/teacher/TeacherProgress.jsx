import { useEffect, useState } from "react";

function TeacherProgress() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("students")) || [];

    setStudents(stored);
  }, []);

  // ================= CALCULATIONS =================

  const totalStudents = students.length;

  const classAverage =
    totalStudents > 0
      ? (
          students.reduce((sum, s) => sum + (s.score || 0), 0) /
          totalStudents
        ).toFixed(1)
      : 0;

  const highestStudent =
    students.reduce(
      (max, s) => (s.score > (max.score || 0) ? s : max),
      {}
    );

  const completionRate =
    totalStudents > 0
      ? Math.round(
          (students.filter(s => (s.score || 0) >= 60).length /
            totalStudents) *
            100
        )
      : 0;

  // Sort top performers
  const topPerformers = [...students]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 3);

  return (
    <div className="teacher-progress-page">

      {/* ===== TOP STATS ===== */}
      <div className="progress-top-stats">

        <div className="progress-stat-card">
          <div className="stat-icon blue">📈</div>
          <h2 className="blue-text">{classAverage}</h2>
          <p>Class Average</p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon gold">🏆</div>
          <h2 className="gold-text">
            {highestStudent.score || 0}
          </h2>
          <p>Highest Score</p>
          <span className="sub-text">
            {highestStudent.name || "—"}
          </span>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon green">🎖</div>
          <h2 className="green-text">{totalStudents}</h2>
          <p>Students</p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon purple">📊</div>
          <h2 className="purple-text">{completionRate}%</h2>
          <p>Completion Rate</p>
        </div>

      </div>

      {/* ===== TOP PERFORMERS ===== */}
      <div className="top-performers-section">

        <h3>🏆 Top Performers</h3>

        <div className="performers-grid">

          {topPerformers.map((student, index) => (

            <div key={index} className="performer-card">

              <div className="performer-header">
                <div className="avatar-large gold-bg">
                  {student.name?.charAt(0)}
                </div>

                <div>
                  <h4>
                    #{index + 1} {student.name}
                  </h4>
                </div>
              </div>

              <div className="performer-stats">

                <div>
                  <h3 className="gold-text">
                    {student.score || 0}
                  </h3>
                  <p>Score</p>
                </div>

                <div>
                  <h3 className="blue-text">
                    {(student.feedback || []).length}
                  </h3>
                  <p>Feedbacks</p>
                </div>

                <div>
                  <h3 className="green-text">
                    {(student.score || 0) >= 60 ? "✔" : "—"}
                  </h3>
                  <p>Status</p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default TeacherProgress;