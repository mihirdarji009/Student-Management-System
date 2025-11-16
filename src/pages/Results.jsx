import { useState } from "react";
import "../styles/results.css";

export default function Results() {
  // Temp Data
  const [results, setResults] = useState([
    { id: 1, name: "Rohan Patel", standard: "5", subject: "Maths", marks: 82, total: 100 },
    { id: 2, name: "Kavya Shah", standard: "5", subject: "Science", marks: 76, total: 100 },
    { id: 3, name: "Mitesh Solanki", standard: "4", subject: "English", marks: 91, total: 100 },
  ]);

  const [editId, setEditId] = useState(null);
  const [editMarks, setEditMarks] = useState("");

  // Calculate Grade
  const getGrade = (percent) => {
    if (percent >= 90) return "A";
    if (percent >= 75) return "B";
    if (percent >= 60) return "C";
    return "F";
  };

  // Delete Result
  const handleDelete = (id) => {
    const updated = results.filter((r) => r.id !== id);
    setResults(updated);
  };

  // Update Mode Activate
  const startEdit = (id, marks) => {
    setEditId(id);
    setEditMarks(marks);
  };

  // Save Updated Marks
  const saveUpdate = (id) => {
    const updated = results.map((r) =>
      r.id === id ? { ...r, marks: Number(editMarks) } : r
    );
    setResults(updated);
    setEditId(null);
  };

  return (
    <div className="result-page">
      <h2>Student Result Management</h2>

      <div className="result-card">
        <div className="result-header">
          <h3>All Results</h3>
          <button className="download-btn">Download PDF</button>
        </div>

        <div className="result-table">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Standard</th>
                <th>Subject</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {results.map((r) => {
                const percentage = (r.marks / r.total) * 100;
                const grade = getGrade(percentage);

                return (
                  <tr key={r.id}>
                    <td>{r.name}</td>
                    <td>{r.standard}</td>
                    <td>{r.subject}</td>

                    {/* Edit Marks Field */}
                    <td>
                      {editId === r.id ? (
                        <input
                          type="number"
                          className="edit-input"
                          value={editMarks}
                          onChange={(e) => setEditMarks(e.target.value)}
                        />
                      ) : (
                        r.marks
                      )}
                    </td>

                    {/* Grade */}
                    <td>
                      <span
                        className={`grade-badge ${
                          grade === "A"
                            ? "grade-a"
                            : grade === "B"
                            ? "grade-b"
                            : grade === "C"
                            ? "grade-c"
                            : "grade-f"
                        }`}
                      >
                        {grade}
                      </span>
                    </td>

                    {/* Update / Delete */}
                    <td>
                      {editId === r.id ? (
                        <button
                          className="save-btn"
                          onClick={() => saveUpdate(r.id)}
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          className="edit-btn"
                          onClick={() => startEdit(r.id, r.marks)}
                        >
                          Edit
                        </button>
                      )}

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(r.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
