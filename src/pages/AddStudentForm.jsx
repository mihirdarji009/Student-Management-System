import { useState } from "react";
import "./../styles/form.css";

export default function AddStudentForm({ addStudent, closeForm }) {
  const [form, setForm] = useState({
    name: "",
    standard: "",
    roll: "",
    age: "",
  });

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    addStudent(form);
    closeForm();
  }

  return (
    <div className="form-container">
      <form className="student-form" onSubmit={submit}>
        <h2>Add New Student</h2>

        <label>Name</label>
        <input name="name" onChange={change} required />

        <label>Standard</label>
        <input name="standard" onChange={change} required />

        <label>Roll No</label>
        <input name="roll" onChange={change} required />

        <label>Age</label>
        <input name="age" onChange={change} required />

        <div className="form-btns">
          <button type="submit">Add Student</button>
          <button type="button" className="cancel" onClick={closeForm}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
