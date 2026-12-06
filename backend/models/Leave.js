const mongoose = require('mongoose');

const LEAVE_TYPES = ['Casual Leave', 'Sick Leave', 'Earned Leave'];
const LEAVE_STATUSES = ['Pending', 'Approved', 'Rejected'];

const leaveSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: [true, 'Employee is required'],
    },
    leaveType: {
      type: String,
      required: [true, 'Leave type is required'],
      enum: {
        values: LEAVE_TYPES,
        message: 'Invalid leave type selected',
      },
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    reason: {
      type: String,
      required: [true, 'Reason is required'],
      trim: true,
    },
    leaveStatus: {
      type: String,
      required: true,
      enum: {
        values: LEAVE_STATUSES,
        message: 'Invalid leave status',
      },
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const Leave = mongoose.model('Leave', leaveSchema);

module.exports = Leave;
module.exports.LEAVE_TYPES = LEAVE_TYPES;
module.exports.LEAVE_STATUSES = LEAVE_STATUSES;
