require('dotenv').config();
const mongoose = require('mongoose');
const Employee = require('./models/Employee');

const firstNames = [
  'Aarav', 'Priya', 'Karthik', 'Divya', 'Rahul',
  'Sneha', 'Vikram', 'Ananya', 'Rohan', 'Meera',
  'Arjun', 'Kavya', 'Siddharth', 'Neha', 'Aditya',
  'Pooja', 'Nikhil', 'Ritu', 'Suresh', 'Deepika',
];

const lastNames = [
  'Kumar', 'Sharma', 'Verma', 'Nair', 'Patel',
  'Reddy', 'Iyer', 'Menon', 'Gupta', 'Joshi',
  'Rao', 'Pillai', 'Singh', 'Das', 'Bhat',
];

const departmentRoles = {
  Development: [
    'Software Engineer',
    'Senior Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'QA Engineer',
    'DevOps Engineer',
  ],
  'Human Resources': [
    'HR Executive',
    'HR Specialist',
    'Talent Acquisition Lead',
    'People Operations Associate',
    'HR Manager',
  ],
  Marketing: [
    'Marketing Associate',
    'Digital Marketing Specialist',
    'Content Strategist',
    'SEO Analyst',
    'Growth Lead',
  ],
  Finance: [
    'Financial Analyst',
    'Accountant',
    'Senior Accountant',
    'Payroll Specialist',
    'Finance Manager',
  ],
  Sales: [
    'Sales Executive',
    'Business Development Associate',
    'Account Manager',
    'Regional Sales Lead',
    'Sales Operations Analyst',
  ],
};

const departments = Object.keys(departmentRoles);

function buildEmployees() {
  const list = [];
  const usedEmails = new Set();
  let index = 0;

  for (let f = 0; f < firstNames.length && list.length < 100; f += 1) {
    for (let l = 0; l < lastNames.length && list.length < 100; l += 1) {
      const first = firstNames[f];
      const last = lastNames[l];
      const name = `${first} ${last}`;
      const email = `${first.toLowerCase()}.${last.toLowerCase()}@company.com`;

      if (usedEmails.has(email)) continue;
      usedEmails.add(email);

      const dept = departments[index % departments.length];
      const roles = departmentRoles[dept];
      const designation = roles[index % roles.length];

      let employmentStatus = 'Active';
      if (index % 10 === 3) {
        employmentStatus = 'On Leave';
      } else if (index % 12 === 7) {
        employmentStatus = 'Inactive';
      }

      const startYear = 2021 + (index % 6);
      const month = (index % 12) + 1;
      const day = (index % 28) + 1;
      const joiningDate = new Date(
        `${startYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      );

      const contactNumber = `98${String(10000000 + index * 731).slice(0, 8)}`;

      list.push({
        name,
        email,
        contactNumber,
        department: dept,
        designation,
        joiningDate,
        employmentStatus,
      });

      index += 1;
    }
  }

  return list;
}

async function seedEmployees() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const employees = buildEmployees();
    await Employee.insertMany(employees, { ordered: false });
    const total = await Employee.countDocuments();
    console.log(`Inserted ${employees.length} employees. Total in DB: ${total}`);
    await mongoose.disconnect();
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seedEmployees();
