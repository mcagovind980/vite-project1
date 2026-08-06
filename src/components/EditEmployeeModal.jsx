import { useEffect, useState } from "react";
import "./EditEmployeeModal.css";

function EditEmployeeModal({
  isOpen,
  employee,
  onSave,
  onCancel,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
    }
  }, [employee]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...employee,
      name,
      email,
    });
  };

  return (
    <div className="edit-overlay">
      <div className="edit-modal">

        <h2>Edit Employee</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <div className="edit-buttons">

            <button
              type="button"
              className="cancel"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save"
            >
              Save
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditEmployeeModal;