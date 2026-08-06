import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import SearchBar from "../components/SearchBar";
import "./Employees.css";

function Employees() {
  return (
    <>
      <div className="container">
        <h1>Employees</h1>

        <SearchBar />

        <EmployeeForm />

        <EmployeeList
          employees={[]}
          deleteEmployee={() => {}}
          editEmployee={() => {}}
        />
      </div>

    
    </>
  );
}

export default Employees;