import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DEPARTMENTS, EMPLOYMENT_STATUSES } from '../../utils/helpers';

function EditEmployeeModal({ employee, isSaving, onSave, onClose }) {
  const dialogRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    contactNumber: '',
    department: '',
    designation: '',
    employmentStatus: 'Active',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        contactNumber: employee.contactNumber || '',
        department: employee.department || '',
        designation: employee.designation || '',
        employmentStatus: employee.employmentStatus || 'Active',
      });
      setErrors({});
    }
  }, [employee]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (employee && !dialog.open) {
      dialog.showModal();
    } else if (!employee && dialog.open) {
      dialog.close();
    }
  }, [employee]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Employee name is required';
    if (!/^\d{10}$/.test(formData.contactNumber.trim())) {
      nextErrors.contactNumber = 'Contact number must be exactly 10 digits';
    }
    if (!formData.department) nextErrors.department = 'Department is required';
    if (!formData.designation.trim()) {
      nextErrors.designation = 'Designation is required';
    }
    if (!formData.employmentStatus) {
      nextErrors.employmentStatus = 'Employment status is required';
    }
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    await onSave(employee._id, {
      name: formData.name.trim(),
      contactNumber: formData.contactNumber.trim(),
      department: formData.department,
      designation: formData.designation.trim(),
      employmentStatus: formData.employmentStatus,
    });
  }

  function handleCancel(e) {
    e.preventDefault();
    if (!isSaving) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="edit-employee-title"
      onCancel={handleCancel}
    >
      <div className="modal-header">
        <h2 id="edit-employee-title">Edit Employee Details</h2>
        <button
          type="button"
          className="icon-close-btn"
          onClick={onClose}
          disabled={isSaving}
          aria-label="Close modal"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {employee && (
        <form className="portal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="edit-email">Email Address</label>
            <input
              id="edit-email"
              type="email"
              value={employee.email}
              disabled
              className="readonly-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-name">
              Employee Name <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="edit-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              autoFocus
              aria-invalid={Boolean(errors.name)}
              required
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="edit-contact">
              Contact Number <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="edit-contact"
              name="contactNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={formData.contactNumber}
              onChange={handleChange}
              aria-invalid={Boolean(errors.contactNumber)}
              required
            />
            {errors.contactNumber && (
              <span className="field-error">{errors.contactNumber}</span>
            )}
          </div>

          <div className="form-grid two-col">
            <div className="form-group">
              <label htmlFor="edit-dept">
                Department <span className="required-star" aria-hidden="true">*</span>
              </label>
              <select
                id="edit-dept"
                name="department"
                value={formData.department}
                onChange={handleChange}
                aria-invalid={Boolean(errors.department)}
                required
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span className="field-error">{errors.department}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="edit-status">
                Employment Status <span className="required-star" aria-hidden="true">*</span>
              </label>
              <select
                id="edit-status"
                name="employmentStatus"
                value={formData.employmentStatus}
                onChange={handleChange}
                aria-invalid={Boolean(errors.employmentStatus)}
                required
              >
                {EMPLOYMENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.employmentStatus && (
                <span className="field-error">{errors.employmentStatus}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="edit-designation">
              Designation <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="edit-designation"
              name="designation"
              type="text"
              value={formData.designation}
              onChange={handleChange}
              aria-invalid={Boolean(errors.designation)}
              required
            />
            {errors.designation && (
              <span className="field-error">{errors.designation}</span>
            )}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={isSaving}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSaving}
            >
              {isSaving ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}

export default EditEmployeeModal;
