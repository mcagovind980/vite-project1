import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DashboardCards from "../components/DashboardCards";
import EmployeeList from "../components/EmployeeList";
import EmployeeForm from "../components/EmployeeForm";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";
import { API } from "../services/api";
import "./Home.css";

function Home() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 5;

  // Fetch Employees
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await API.get("/users");
      setEmployees(response.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add Employee
  const addEmployee = (employee) => {
    setEmployees([employee, ...employees]);
    setCurrentPage(1);
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  // Edit Employee
  const editEmployee = (id) => {
    const newName = prompt("Enter New Employee Name");

    if (!newName) return;

    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              name: newName,
            }
          : emp
      )
    );
  };

  // Search
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee =
    indexOfLastEmployee - employeesPerPage;

  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  const totalPages = Math.ceil(
    filteredEmployees.length / employeesPerPage
  );

  return (
    <>
    

      <div className="container">
        <h1>Employee Dashboard</h1>

        <DashboardCards
          totalEmployees={employees.length}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <EmployeeForm
          addEmployee={addEmployee}
        />

        {loading ? (
          <Loader />
        ) : (
          <>
            <EmployeeList
              employees={currentEmployees}
              deleteEmployee={deleteEmployee}
              editEmployee={editEmployee}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          </>
        )}
      </div>

    
    </>
  );
}

export default Home;