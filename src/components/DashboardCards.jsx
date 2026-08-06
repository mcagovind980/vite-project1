import "./DashboardCards.css";

function DashboardCards({ totalEmployees }) {
  return (
    <div className="cards">

      <div className="card">
        <h2>{totalEmployees}</h2>
        <p>Total Employees</p>
      </div>

      <div className="card">
        <h2>IT</h2>
        <p>Department</p>
      </div>

      <div className="card">
        <h2>Online</h2>
        <p>Status</p>
      </div>

    </div>
  );
}

export default DashboardCards;