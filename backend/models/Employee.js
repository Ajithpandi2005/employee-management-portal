const mongoose = require('mongoose');

const DEPARTMENTS = [
  'Development',
  'Human Resources',
  'Marketing',
  'Finance',
  'Sales',
];

const EMPLOYMENT_STATUSES = ['Active', 'On Leave', 'Inactive'];

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address'],
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
      match: [/^\d{10}$/, 'Contact number must be exactly 10 digits'],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: {
        values: DEPARTMENTS,
        message: 'Invalid department selected',
      },
    },
    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true,
    },
    joiningDate: {
      type: Date,
      required: [true, 'Joining date is required'],
    },
    employmentStatus: {
      type: String,
      required: [true, 'Employment status is required'],
      enum: {
        values: EMPLOYMENT_STATUSES,
        message: 'Invalid employment status selected',
      },
      default: 'Active',
    },
  },
  { timestamps: true }
);

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;
module.exports.DEPARTMENTS = DEPARTMENTS;
module.exports.EMPLOYMENT_STATUSES = EMPLOYMENT_STATUSES;
