const mongoose = require('mongoose');
const Employee = require('../models/Employee');
const { DEPARTMENTS, EMPLOYMENT_STATUSES } = require('../models/Employee');
const Leave = require('../models/Leave');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;

function validateEmployeeInput(data, isUpdate = false) {
  const {
    name,
    email,
    contactNumber,
    department,
    designation,
    joiningDate,
    employmentStatus,
  } = data;

  if (!name || !String(name).trim()) {
    return 'Employee name is required';
  }

  if (!isUpdate || email !== undefined) {
    if (!email || !emailRegex.test(String(email).trim())) {
      return 'Please provide a valid email address';
    }
  }

  if (!contactNumber || !phoneRegex.test(String(contactNumber).trim())) {
    return 'Contact number must contain exactly 10 digits';
  }

  if (!department || !DEPARTMENTS.includes(department)) {
    return 'Please select a valid department';
  }

  if (!designation || !String(designation).trim()) {
    return 'Designation is required';
  }

  if (!isUpdate || joiningDate !== undefined) {
    if (!joiningDate || Number.isNaN(Date.parse(joiningDate))) {
      return 'Please provide a valid joining date';
    }
  }

  if (!employmentStatus || !EMPLOYMENT_STATUSES.includes(employmentStatus)) {
    return 'Please select a valid employment status';
  }

  return null;
}

async function getEmployees(req, res, next) {
  try {
    const { search, department, status } = req.query;
    const filter = {};

    if (department && department !== 'All Departments' && department !== 'All') {
      filter.department = department;
    }

    if (status && status !== 'All') {
      filter.employmentStatus = status;
    }

    let employees = await Employee.find(filter).sort({ createdAt: -1 });

    if (search && search.trim() !== '') {
      const keyword = search.trim().toLowerCase();
      employees = employees.filter((emp) => {
        const fullId = emp._id.toString().toLowerCase();
        const shortId = `emp-${fullId.slice(-6)}`;
        return (
          emp.name.toLowerCase().includes(keyword) ||
          emp.email.toLowerCase().includes(keyword) ||
          fullId.includes(keyword) ||
          shortId.includes(keyword)
        );
      });
    }

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (err) {
    next(err);
  }
}

async function getEmployeeStats(req, res, next) {
  try {
    const [
      totalEmployees,
      developmentEmployees,
      hrEmployees,
      marketingEmployees,
      financeEmployees,
      salesEmployees,
      activeEmployees,
      employeesOnLeave,
      inactiveEmployees,
    ] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ department: 'Development' }),
      Employee.countDocuments({ department: 'Human Resources' }),
      Employee.countDocuments({ department: 'Marketing' }),
      Employee.countDocuments({ department: 'Finance' }),
      Employee.countDocuments({ department: 'Sales' }),
      Employee.countDocuments({ employmentStatus: 'Active' }),
      Employee.countDocuments({ employmentStatus: 'On Leave' }),
      Employee.countDocuments({ employmentStatus: 'Inactive' }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalEmployees,
        developmentEmployees,
        hrEmployees,
        marketingEmployees,
        financeEmployees,
        salesEmployees,
        activeEmployees,
        employeesOnLeave,
        inactiveEmployees,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getEmployeeById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID',
      });
    }

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (err) {
    next(err);
  }
}

async function createEmployee(req, res, next) {
  try {
    const validationError = validateEmployeeInput(req.body, false);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const cleanEmail = req.body.email.trim().toLowerCase();
    const existing = await Employee.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'An employee with this email already exists',
      });
    }

    const employee = await Employee.create({
      name: req.body.name.trim(),
      email: cleanEmail,
      contactNumber: req.body.contactNumber.trim(),
      department: req.body.department,
      designation: req.body.designation.trim(),
      joiningDate: req.body.joiningDate,
      employmentStatus: req.body.employmentStatus,
    });

    res.status(201).json({
      success: true,
      message: 'Employee registered successfully',
      data: employee,
    });
  } catch (err) {
    next(err);
  }
}

async function updateEmployee(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID',
      });
    }

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    const validationError = validateEmployeeInput(req.body, true);
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    employee.name = req.body.name.trim();
    employee.contactNumber = req.body.contactNumber.trim();
    employee.department = req.body.department;
    employee.designation = req.body.designation.trim();
    employee.employmentStatus = req.body.employmentStatus;

    if (req.body.email !== undefined) {
      const nextEmail = req.body.email.trim().toLowerCase();
      if (nextEmail !== employee.email) {
        const duplicate = await Employee.findOne({ email: nextEmail });
        if (duplicate) {
          return res.status(400).json({
            success: false,
            message: 'Another employee already uses this email address',
          });
        }
        employee.email = nextEmail;
      }
    }

    if (req.body.joiningDate !== undefined) {
      employee.joiningDate = req.body.joiningDate;
    }

    const updated = await employee.save();

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

async function deleteEmployee(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID',
      });
    }

    const employee = await Employee.findByIdAndDelete(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    await Leave.deleteMany({ employee: id });

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
      data: { _id: id },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getEmployees,
  getEmployeeStats,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
