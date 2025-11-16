import { useState } from "react";
import "../styles/students.css";

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rohan Patel", standard: "5", roll: 12 },
    { id: 2, name: "Kavya Shah", standard: "5", roll: 7 },
    { id: 3, name: "Mitesh Solanki", standard: "4", roll: 4 },
  ]);

  const [form, setForm] = useState({ name: "", standard: "", roll: "" });
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!form.name || !form.standard || !form.roll) return;

    setStudents([
      ...students,
      {
        id: Date.now(),
        name: form.name,
        standard: form.standard,
        roll: Number(form.roll),
      },
    ]);

    setForm({ name: "", standard: "", roll: "" });
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const startEdit = (s) => {
    setEditId(s.id);
    setForm({ name: s.name, standard: s.standard, roll: s.roll });
  };

  const saveEdit = () => {
    const updated = students.map((s) =>
      s.id === editId ? { ...s, ...form, roll: Number(form.roll) } : s
    );
    setStudents(updated);
    setEditId(null);
    setForm({ name: "", standard: "", roll: "" });
  };

  return (
    <div className="students-page">
      <h2>Students Management</h2>

      <div className="student-form">
        <input
          type="text"
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Standard"
          value={form.standard}
          onChange={(e) => setForm({ ...form, standard: e.target.value })}
        />

        <input
          type="number"
          placeholder="Roll No"
          value={form.roll}
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
        />

        {editId ? (
          <button className="save-btn" onClick={saveEdit}>Save</button>
        ) : (
          <button className="add-btn" onClick={handleAdd}>Add Student</button>
        )}
      </div>

      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Standard</th>
              <th>Roll No</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.standard}</td>
                <td>{s.roll}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => startEdit(s)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
