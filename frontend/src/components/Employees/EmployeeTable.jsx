import { Pencil, Trash2 } from 'lucide-react';
import {
  formatDate,
  formatEmployeeId,
  getStatusBadgeClass,
} from '../../utils/helpers';

function EmployeeTable({
  employees,
  totalInDb,
  loading,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading employees...</p>
      </div>
    );
  }

  if (totalInDb === 0) {
    return (
      <div className="state-box">
        <p className="state-title">No employees found in the database</p>
        <p className="state-sub">
          Use the registration form above to add your first employee.
        </p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="state-box">
        <p className="state-title">No matching employees found</p>
        <p className="state-sub">
          Try clearing or changing your search keyword or filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className="table-wrapper"
      tabIndex="0"
      role="region"
      aria-labelledby="emp-table-caption"
    >
      <table className="data-table">
        <caption id="emp-table-caption" className="visually-hidden">
          Registered employees list
        </caption>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Employee Name</th>
            <th>Email Address</th>
            <th>Contact Number</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Joining Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td className="mono-text" title={emp._id}>
                {formatEmployeeId(emp._id)}
              </td>
              <th>{emp.name}</th>
              <td>{emp.email}</td>
              <td>{emp.contactNumber}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{formatDate(emp.joiningDate)}</td>
              <td>
                <span className={getStatusBadgeClass(emp.employmentStatus)}>
                  {emp.employmentStatus}
                </span>
              </td>
              <td>
                <div className="action-btn-group">
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => onEdit(emp)}
                    aria-label={`Edit ${emp.name}`}
                  >
                    <Pencil size={14} aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger-outline"
                    onClick={() => onDelete(emp)}
                    aria-label={`Delete ${emp.name}`}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
