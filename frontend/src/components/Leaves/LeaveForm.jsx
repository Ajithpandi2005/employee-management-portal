import { useState, useRef } from 'react';
import { LEAVE_TYPES } from '../../utils/helpers';

const initialLeaveForm = {
  employee: '',
  leaveType: '',
  startDate: '',
  endDate: '',
  reason: '',
};

function LeaveForm({ employees, onCreateLeave, isSubmitting }) {
  const [formData, setFormData] = useState(initialLeaveForm);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!formData.employee) {
      nextErrors.employee = 'Please select an employee';
    }
    if (!formData.leaveType) {
      nextErrors.leaveType = 'Please select a leave type';
    }
    if (!formData.startDate) {
      nextErrors.startDate = 'Start date is required';
    }
    if (!formData.endDate) {
      nextErrors.endDate = 'End date is required';
    } else if (
      formData.startDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      nextErrors.endDate = 'End date cannot be earlier than start date';
    }
    if (!formData.reason.trim()) {
      nextErrors.reason = 'Please enter a reason for leave';
    }
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      const field = formRef.current?.querySelector(`[name="${firstKey}"]`);
      if (field) field.focus();
      return;
    }

    const ok = await onCreateLeave({
      employee: formData.employee,
      leaveType: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason.trim(),
    });

    if (ok) {
      setFormData(initialLeaveForm);
      setErrors({});
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 id="leave-form-heading">Submit Leave Request</h3>
      </div>

      <form
        ref={formRef}
        className="portal-form"
        aria-labelledby="leave-form-heading"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="leave-employee">
              Employee <span className="required-star" aria-hidden="true">*</span>
            </label>
            <select
              id="leave-employee"
              name="employee"
              value={formData.employee}
              onChange={handleChange}
              aria-invalid={Boolean(errors.employee)}
              aria-describedby={errors.employee ? 'leave-emp-err' : undefined}
              required
            >
              <option value="">
                {employees.length === 0
                  ? 'No employees available (register one first)'
                  : 'Select employee'}
              </option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.name} ({emp.department})
                </option>
              ))}
            </select>
            {errors.employee && (
              <span id="leave-emp-err" className="field-error">
                {errors.employee}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="leave-type">
              Leave Type <span className="required-star" aria-hidden="true">*</span>
            </label>
            <select
              id="leave-type"
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              aria-invalid={Boolean(errors.leaveType)}
              aria-describedby={errors.leaveType ? 'leave-type-err' : undefined}
              required
            >
              <option value="">Select leave type</option>
              {LEAVE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.leaveType && (
              <span id="leave-type-err" className="field-error">
                {errors.leaveType}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="leave-start">
              Start Date <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="leave-start"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.startDate)}
              aria-describedby={errors.startDate ? 'leave-start-err' : undefined}
              required
            />
            {errors.startDate && (
              <span id="leave-start-err" className="field-error">
                {errors.startDate}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="leave-end">
              End Date <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="leave-end"
              name="endDate"
              type="date"
              min={formData.startDate || undefined}
              value={formData.endDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.endDate)}
              aria-describedby={errors.endDate ? 'leave-end-err' : undefined}
              required
            />
            {errors.endDate && (
              <span id="leave-end-err" className="field-error">
                {errors.endDate}
              </span>
            )}
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="leave-reason">
            Reason <span className="required-star" aria-hidden="true">*</span>
          </label>
          <textarea
            id="leave-reason"
            name="reason"
            rows={3}
            value={formData.reason}
            onChange={handleChange}
            placeholder="Briefly describe the reason for leave..."
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? 'leave-reason-err' : undefined}
            required
          />
          {errors.reason && (
            <span id="leave-reason-err" className="field-error">
              {errors.reason}
            </span>
          )}
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || employees.length === 0}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Leave Request'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LeaveForm;
