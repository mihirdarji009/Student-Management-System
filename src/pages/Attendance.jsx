import { useState } from "react";
import "../styles/attendance.css";

export default function Attendance() {
  const [records, setRecords] = useState([
    { id: 1, name: "Rohan Patel", date: "2025-01-05", status: "Present" },
    { id: 2, name: "Kavya Shah", date: "2025-01-05", status: "Absent" },
  ]);

  const [form, setForm] = useState({
    name: "",
    date: "",
    status: "Present",
  });

  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!form.name || !form.date) return;

    setRecords([
      ...records,
      { id: Date.now(), ...form },
    ]);

    setForm({ name: "", date: "", status: "Present" });
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const startEdit = (r) => {
    setEditId(r.id);
    setForm({ name: r.name, date: r.date, status: r.status });
  };

  const saveEdit = () => {
    const updated = records.map((r) =>
      r.id === editId ? { ...r, ...form } : r
    );

    setRecords(updated);
    setEditId(null);
    setForm({ name: "", date: "", status: "Present" });
  };

  return (
    <div className="attendance-page">
      <h2>Attendance Management</h2>

      <div className="attendance-form">
        <input
          type="text"
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        {editId ? (
          <button className="save-btn" onClick={saveEdit}>Save</button>
        ) : (
          <button className="add-btn" onClick={handleAdd}>Add</button>
        )}
      </div>

      <div className="attendance-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {records.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.date}</td>
                <td>
                  <span
                    className={`status-badge ${
                      r.status === "Present" ? "present" : "absent"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>

                <td>
                  <button className="edit-btn" onClick={() => startEdit(r)}>
                    Edit
                  </button>

                  <button className="delete-btn" onClick={() => handleDelete(r.id)}>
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
