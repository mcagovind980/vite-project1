import { useState } from "react";
import "./EmployeeList.css";
import Modal from "./Modal";
import EditEmployeeModal from "./EditEmployeeModal";

function EmployeeList({
  employees,
  deleteEmployee,
  editEmployee,
}) {

  // Delete Modal State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  // Edit Modal State
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Delete Button Click
  const handleDeleteClick = (id) => {
    setSelectedEmployeeId(id);
    setIsDeleteOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    deleteEmployee(selectedEmployeeId);

    setSelectedEmployeeId(null);

    setIsDeleteOpen(false);
  };

  // Cancel Delete
  const handleCancelDelete = () => {
    setSelectedEmployeeId(null);

    setIsDeleteOpen(false);
  };

  // Edit Button Click
  const handleEditClick = (employee) => {
    setSelectedEmployee(employee);

    setIsEditOpen(true);
  };

  // Save Updated Employee
  const handleSaveEmployee = (updatedEmployee) => {

    editEmployee(updatedEmployee);

    setIsEditOpen(false);

    setSelectedEmployee(null);

  };

  // Cancel Edit
  const handleCancelEdit = () => {

    setSelectedEmployee(null);

    setIsEditOpen(false);

  };

  return (
    <>

      <table>

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>Company</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {
            employees.length === 0 ?

            <tr>

              <td
                colSpan="5"
                className="no-data"
              >

                No Employee Found

              </td>

            </tr>

            :

            employees.map((employee) => (

              <tr key={employee.id}>

                <td>{employee.id}</td>

                <td>{employee.name}</td>

                <td>{employee.email}</td>

                <td>{employee.company?.name}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      handleEditClick(employee)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDeleteClick(employee.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>
            {/* Delete Modal */}
      <Modal
        isOpen={isDeleteOpen}
        title="Delete Employee"
        message="Are you sure you want to delete this employee?"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      {/* Edit Employee Modal */}
      <EditEmployeeModal
        isOpen={isEditOpen}
        employee={selectedEmployee}
        onSave={handleSaveEmployee}
        onCancel={handleCancelEdit}
      />

    </>
  );
}

export default EmployeeList;