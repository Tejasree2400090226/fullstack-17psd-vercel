import { useState, useEffect } from "react";

function TeacherOverview() {

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [milestone, setMilestone] = useState("");
  const [comment, setComment] = useState("");

  const teacher =
    JSON.parse(localStorage.getItem("user"));

  /* ================= LOAD STUDENTS ================= */
  useEffect(() => {

    let stored =
      JSON.parse(localStorage.getItem("students"));

    // ✅ Sample demo data if empty
    if (!stored || stored.length === 0) {

      stored = [
        {
          name: "Emma Williams",
          email: "emma@demo.com",
          score: 91,
          feedback: []
        },
        {
          name: "Arjun Mehta",
          email: "arjun@demo.com",
          score: 72,
          feedback: []
        },
        {
          name: "Priya Nair",
          email: "priya@demo.com",
          score: 85,
          feedback: []
        },
        {
          name: "Rahul Singh",
          email: "rahul@demo.com",
          score: 58,
          feedback: []
        }
      ];

      localStorage.setItem(
        "students",
        JSON.stringify(stored)
      );
    }

    setStudents(stored);

  }, []);

  /* ================= SUBMIT FEEDBACK ================= */
  const handleSubmit = () => {

    if (!milestone || !comment) {
      alert("Please complete all fields.");
      return;
    }

    const updatedStudents = students.map((s) => {

      if (s.email === selectedStudent.email) {

        return {
          ...s,
          score: Math.min((s.score || 0) + 5, 100),
          feedback: [
            ...(s.feedback || []),
            {
              milestone,
              comment,
              teacher: teacher?.name || "Admin",
              date: new Date().toLocaleDateString()
            }
          ]
        };
      }

      return s;
    });

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setStudents(updatedStudents);
    setSelectedStudent(null);
    setMilestone("");
    setComment("");

    alert("Feedback submitted successfully!");
  };

  return (
    <div className="teacher-overview">

      <p className="teacher-welcome-text">Welcome back,</p>
      <h1 className="teacher-title">
        Prof. {teacher?.name || "Admin"}
      </h1>

      {/* ================= TABLE ================= */}
      <div className="teacher-table-card">

        <h3>Student Overview</h3>

        <table className="teacher-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Score</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (

              <tr key={index}>

                <td>
                  <div className="teacher-student-cell">

                    <div className="teacher-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div>
                      <strong>{student.name}</strong>
                      <p>{student.email}</p>
                    </div>

                  </div>
                </td>

                <td className="teacher-score">
                  {student.score}/100
                </td>

                <td>
                  <button
                    className="teacher-feedback-btn"
                    onClick={() => setSelectedStudent(student)}
                  >
                    Give Feedback
                  </button>
                </td>

              </tr>

            ))}
          </tbody>
        </table>

      </div>

      {/* ================= MODAL ================= */}
      {selectedStudent && (
        <div className="modal-overlay">

          <div className="modal-card">

            <h3>Give Feedback</h3>

            <p className="modal-student">
              {selectedStudent.name} ({selectedStudent.email})
            </p>

            {/* Milestone */}
            <div className="modal-group">
              <label>Milestone</label>

              <select
                value={milestone}
                onChange={(e) => setMilestone(e.target.value)}
              >
                <option value="">Select milestone</option>
                <option>Problem Statement</option>
                <option>System Design</option>
                <option>Frontend Prototype</option>
                <option>Backend Development</option>
                <option>Final Submission</option>
              </select>
            </div>

            {/* Feedback */}
            <div className="modal-group">
              <label>Feedback</label>

              <textarea
                rows="4"
                placeholder="Write detailed feedback for the student..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>

            {/* Buttons */}
            <div className="modal-buttons">

              <button
                className="cancel-btn"
                onClick={() => setSelectedStudent(null)}
              >
                Cancel
              </button>

              <button
                className="submit-btn-modal"
                onClick={handleSubmit}
              >
                Submit Feedback
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default TeacherOverview;