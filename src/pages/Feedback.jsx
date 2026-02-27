import { useEffect, useState } from "react";

function Feedback() {

  const [student, setStudent] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // ================= LOAD STUDENT DATA =================
  useEffect(() => {

    let students =
      JSON.parse(localStorage.getItem("students")) || [];

    let current = students.find(
      s => s.email === user?.email
    );

    /* ================= SAMPLE DATA (ONLY FIRST TIME) ================= */
    if (!current) {

      current = {
        name: user?.name,
        email: user?.email,
        score: 82,
        projects: [],
        feedback: [
          {
            teacher: "Dr. Sarah Johnson",
            milestone: "Frontend Prototype",
            comment:
              "Excellent UI design. Improve responsiveness for mobile devices.",
            date: "Mar 10, 2026"
          },
          {
            teacher: "Prof. Michael Lee",
            milestone: "System Design",
            comment:
              "Architecture is well structured. Add database normalization explanation.",
            date: "Mar 05, 2026"
          }
        ]
      };

      students.push(current);

      localStorage.setItem(
        "students",
        JSON.stringify(students)
      );
    }

    setStudent(current);

  }, []);

  const feedbacks = student?.feedback || [];

  // ================= STATS =================
  const totalReviews = feedbacks.length;

  const professors =
    [...new Set(feedbacks.map(f => f.teacher))].length;

  const advisors = 0;

  const avgRating =
    totalReviews > 0 ? "4.5" : "—";

  return (
    <>
      {/* TOPBAR */}
      <div className="topbar">
        <h1>Feedback & Reviews</h1>
      </div>

      <div className="content-area">

        {/* ===== STATS ===== */}
        <div className="stats-row">

          <div className="stat-card">
            <h2>{totalReviews}</h2>
            <p>Total Reviews</p>
          </div>

          <div className="stat-card">
            <h2>{professors}</h2>
            <p>Professors</p>
          </div>

          <div className="stat-card">
            <h2>{advisors}</h2>
            <p>Advisors</p>
          </div>

          <div className="stat-card">
            <h2>{avgRating}</h2>
            <p>Avg Rating</p>
          </div>

        </div>

        <div className="projects-layout">

          {/* ===== FEEDBACK LIST ===== */}
          <div>

            {feedbacks.length === 0 ? (
              <p>No feedback received yet.</p>
            ) : (
              feedbacks.map((fb, index) => (

                <div key={index} className="feedback-card">

                  <h3>{fb.milestone}</h3>

                  <p className="prof-name">
                    Prof. {fb.teacher}
                  </p>

                  <div className="prof-feedback-box">
                    <strong>Feedback:</strong>
                    <p>{fb.comment}</p>
                  </div>

                  <p className="due-date">{fb.date}</p>

                </div>

              ))
            )}

          </div>

          {/* ===== SUMMARY ===== */}
          <div>
            <div className="side-card">
              <h3>Feedback Overview</h3>

              <div className="overview-row">
                <span>Total Reviews</span>
                <span>{totalReviews}</span>
              </div>

              <div className="overview-row">
                <span>Professors</span>
                <span>{professors}</span>
              </div>

              <div className="overview-row">
                <span>Advisors</span>
                <span>{advisors}</span>
              </div>

              <div className="overview-row">
                <span>Avg Rating</span>
                <span>{avgRating}</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default Feedback;