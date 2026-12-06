import { useState, useRef } from 'react';
import { DEPARTMENTS, EMPLOYMENT_STATUSES } from '../../utils/helpers';

const initialForm = {
  name: '',
  email: '',
  contactNumber: '',
  department: '',
  designation: '',
  joiningDate: '',
  employmentStatus: 'Active',
};

function validateField(name, value) {
  switch (name) {
    case 'name':
      return value.trim() ? '' : 'Employee name is required';
    case 'email':
      if (!value.trim()) return 'Email address is required';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ''
        : 'Enter a valid email address';
    case 'contactNumber':
      if (!value.trim()) return 'Contact number is required';
      return /^\d{10}$/.test(value.trim())
        ? ''
        : 'Contact number must be exactly 10 digits';
    case 'department':
      return value ? '' : 'Please select a department';
    case 'designation':
      return value.trim() ? '' : 'Designation is required';
    case 'joiningDate':
      return value ? '' : 'Joining date is required';
    case 'employmentStatus':
      return value ? '' : 'Please select an employment status';
    default:
      return '';
  }
}

function EmployeeForm({ onCreateEmployee, isSubmitting }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    const msg = validateField(name, value);
    if (msg) {
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    Object.keys(initialForm).forEach((key) => {
      const msg = validateField(key, formData[key]);
      if (msg) newErrors[key] = msg;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorField = Object.keys(newErrors)[0];
      const el = formRef.current?.querySelector(`[name="${firstErrorField}"]`);
      if (el) el.focus();
      return;
    }

    const ok = await onCreateEmployee({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      contactNumber: formData.contactNumber.trim(),
      designation: formData.designation.trim(),
    });

    if (ok) {
      setFormData(initialForm);
      setErrors({});
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 id="reg-form-heading">Register New Employee</h3>
      </div>

      <form
        ref={formRef}
        className="portal-form"
        aria-labelledby="reg-form-heading"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="emp-name">
              Employee Name <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="emp-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Alex Kumar"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'emp-name-err' : undefined}
              required
            />
            {errors.name && (
              <span id="emp-name-err" className="field-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-email">
              Email Address <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="emp-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="alex@company.com"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'emp-email-err' : undefined}
              required
            />
            {errors.email && (
              <span id="emp-email-err" className="field-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-contact">
              Contact Number <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="emp-contact"
              name="contactNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={formData.contactNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.contactNumber)}
              aria-describedby={errors.contactNumber ? 'emp-contact-err' : 'emp-contact-hint'}
              required
            />
            <span id="emp-contact-hint" className="field-hint">
              Enter 10 digits without spaces or country code.
            </span>
            {errors.contactNumber && (
              <span id="emp-contact-err" className="field-error">
                {errors.contactNumber}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-dept">
              Department <span className="required-star" aria-hidden="true">*</span>
            </label>
            <select
              id="emp-dept"
              name="department"
              value={formData.department}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.department)}
              aria-describedby={errors.department ? 'emp-dept-err' : undefined}
              required
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <span id="emp-dept-err" className="field-error">
                {errors.department}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-designation">
              Designation <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="emp-designation"
              name="designation"
              type="text"
              value={formData.designation}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Software Engineer"
              aria-invalid={Boolean(errors.designation)}
              aria-describedby={errors.designation ? 'emp-desig-err' : undefined}
              required
            />
            {errors.designation && (
              <span id="emp-desig-err" className="field-error">
                {errors.designation}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-joining">
              Joining Date <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="emp-joining"
              name="joiningDate"
              type="date"
              value={formData.joiningDate}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.joiningDate)}
              aria-describedby={errors.joiningDate ? 'emp-join-err' : undefined}
              required
            />
            {errors.joiningDate && (
              <span id="emp-join-err" className="field-error">
                {errors.joiningDate}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="emp-status">
              Employment Status <span className="required-star" aria-hidden="true">*</span>
            </label>
            <select
              id="emp-status"
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.employmentStatus)}
              aria-describedby={errors.employmentStatus ? 'emp-status-err' : undefined}
              required
            >
              {EMPLOYMENT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            {errors.employmentStatus && (
              <span id="emp-status-err" className="field-error">
                {errors.employmentStatus}
              </span>
            )}
          </div>
        </div>

        <div className="form-footer">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Register Employee'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
