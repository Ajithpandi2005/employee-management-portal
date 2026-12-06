const mongoose = require('mongoose');
const Leave = require('../models/Leave');
const { LEAVE_TYPES } = require('../models/Leave');
const Employee = require('../models/Employee');

function validateLeaveInput(data) {
  const { employee, leaveType, startDate, endDate, reason } = data;

  if (!employee || !mongoose.Types.ObjectId.isValid(employee)) {
    return 'Please select a valid employee';
  }

  if (!leaveType || !LEAVE_TYPES.includes(leaveType)) {
    return 'Please select a valid leave type';
  }

  if (!startDate || Number.isNaN(Date.parse(startDate))) {
    return 'Please provide a valid start date';
  }

  if (!endDate || Number.isNaN(Date.parse(endDate))) {
    return 'Please provide a valid end date';
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (end < start) {
    return 'End date cannot be earlier than start date';
  }

  if (!reason || !String(reason).trim()) {
    return 'Reason for leave is required';
  }

  return null;
}

async function getLeaves(req, res, next) {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== 'All') {
      filter.leaveStatus = status;
    }

    const leaves = await Leave.find(filter)
      .populate('employee', 'name email department designation')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves,
    });
  } catch (err) {
    next(err);
  }
}

async function getLeaveById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid leave request ID',
      });
    }

    const leave = await Leave.findById(id).populate(
      'employee',
      'name email department designation'
    );

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found',
      });
    }

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (err) {
    next(err);
  }
}

async function createLeave(req, res, next) {
  try {
    const validationError = validateLeaveInput(req.body);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const existingEmployee = await Employee.findById(req.body.employee);
    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Selected employee was not found',
      });
    }

    const created = await Leave.create({
      employee: req.body.employee,
      leaveType: req.body.leaveType,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      reason: req.body.reason.trim(),
      leaveStatus: 'Pending',
    });

    const populated = await Leave.findById(created._id).populate(
      'employee',
      'name email department designation'
    );

    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: populated,
    });
  } catch (err) {
    next(err);
  }
}

async function updateLeave(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid leave request ID',
      });
    }

    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found',
      });
    }

    const validationError = validateLeaveInput(req.body);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const existingEmployee = await Employee.findById(req.body.employee);
    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Selected employee was not found',
      });
    }

    leave.employee = req.body.employee;
    leave.leaveType = req.body.leaveType;
    leave.startDate = req.body.startDate;
    leave.endDate = req.body.endDate;
    leave.reason = req.body.reason.trim();

    await leave.save();

    const populated = await Leave.findById(leave._id).populate(
      'employee',
      'name email department designation'
    );

    res.status(200).json({
      success: true,
      message: 'Leave request updated successfully',
      data: populated,
    });
  } catch (err) {
    next(err);
  }
}

async function updateLeaveStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { leaveStatus } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid leave request ID',
      });
    }

    if (!['Approved', 'Rejected'].includes(leaveStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Leave status must be Approved or Rejected',
      });
    }

    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found',
      });
    }

    if (leave.leaveStatus !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: `This leave request has already been ${leave.leaveStatus.toLowerCase()}`,
      });
    }

    leave.leaveStatus = leaveStatus;
    await leave.save();

    const populated = await Leave.findById(leave._id).populate(
      'employee',
      'name email department designation'
    );

    res.status(200).json({
      success: true,
      message: `Leave request ${leaveStatus.toLowerCase()}`,
      data: populated,
    });
  } catch (err) {
    next(err);
  }
}

async function deleteLeave(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid leave request ID',
      });
    }

    const deleted = await Leave.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Leave request deleted',
      data: { _id: id },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getLeaves,
  getLeaveById,
  createLeave,
  updateLeave,
  updateLeaveStatus,
  deleteLeave,
};
