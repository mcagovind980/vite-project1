import { useState } from "react";
import "./EmployeeForm.css";

function EmployeeForm({ addEmployee }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    addEmployee({
      id: Date.now(),
      name,
      email,
      company: {
        name: "New Company"
      }
    });

    setName("");
    setEmail("");
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <button type="submit">
        Add Employee
      </button>

    </form>
  );
}

export default EmployeeForm;