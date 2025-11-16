import "../styles/dashboard.css";
import { useState } from "react";

export default function Dashboard() {
  const [stats] = useState({
    students: 320,
    present: 284,
    staff: 18,
    fees: "₹45,000",
  });

  const activities = [
    "Attendance updated for Class 5",
    "Results uploaded for Class 4",
    "2 new students added",
    "Fee reminder sent to parents",
    "Homework updated for Class 3",
  ];

  return (
    <div className="dashboard">

      <h2>Dashboard Overview</h2>

      {/* SUMMARY CARDS */}
      <div className="summary-cards">

        <div className="summary-card">
          <h3>Total Students</h3>
          <p>{stats.students}</p>
        </div>

        <div className="summary-card">
          <h3>Present Today</h3>
          <p>{stats.present}</p>
        </div>

        <div className="summary-card">
          <h3>Staff Members</h3>
          <p>{stats.staff}</p>
        </div>

        <div className="summary-card">
          <h3>Pending Fees</h3>
          <p>{stats.fees}</p>
        </div>
      </div>

      {/* ANALYTICS SECTION */}
      <div className="analytics">

        <div className="chart-box">
          <h3>Monthly Attendance</h3>

          <div className="bar-chart">
            <div className="bar" style={{ height: "80%" }}><span>Jan</span></div>
            <div className="bar" style={{ height: "65%" }}><span>Feb</span></div>
            <div className="bar" style={{ height: "90%" }}><span>Mar</span></div>
            <div className="bar" style={{ height: "75%" }}><span>Apr</span></div>
            <div className="bar" style={{ height: "70%" }}><span>May</span></div>
          </div>
        </div>

        <div className="chart-box">
          <h3>Result Performance</h3>

          <div className="pie-chart">
            <div className="slice a"></div>
            <div className="slice b"></div>
            <div className="slice c"></div>
          </div>

          <div className="legend">
            <p><span className="dot a"></span>A Grade - 42%</p>
            <p><span className="dot b"></span>B Grade - 38%</p>
            <p><span className="dot c"></span>C Grade - 20%</p>
          </div>
        </div>

      </div>

      {/* RECENT ACTIVITY */}
      <div className="activity">
        <h3>Recent Activities</h3>

        <ul>
          {activities.map((a, i) => (
            <li key={i}>✔ {a}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
