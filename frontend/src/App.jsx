import { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import Notification from './components/common/Notification';
import DashboardSection from './components/Dashboard/DashboardSection';
import EmployeesSection from './components/Employees/EmployeesSection';
import LeavesSection from './components/Leaves/LeavesSection';
import {
  fetchEmployees,
  fetchEmployeeStats,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  fetchLeaves,
  createLeave,
  updateLeaveStatus,
  getErrorMessage,
} from './services/api';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [leaves, setLeaves] = useState([]);

  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [leavesLoading, setLeavesLoading] = useState(true);

  const [isCreatingEmployee, setIsCreatingEmployee] = useState(false);
  const [isCreatingLeave, setIsCreatingLeave] = useState(false);
  const [updatingLeaveId, setUpdatingLeaveId] = useState(null);

  const [notification, setNotification] = useState(null);

  function showNotification(type, message) {
    setNotification({ type, message });
  }

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      setNotification(null);
    }, 4500);
    return () => clearTimeout(timer);
  }, [notification]);

  async function loadEmployees() {
    setEmployeesLoading(true);
    try {
      const res = await fetchEmployees();
      setEmployees(res.data || []);
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to load employees'));
    } finally {
      setEmployeesLoading(false);
    }
  }

  async function loadStats() {
    setStatsLoading(true);
    try {
      const res = await fetchEmployeeStats();
      setStats(res.data || null);
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to load dashboard stats'));
    } finally {
      setStatsLoading(false);
    }
  }

  async function loadLeaves() {
    setLeavesLoading(true);
    try {
      const res = await fetchLeaves();
      setLeaves(res.data || []);
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to load leave requests'));
    } finally {
      setLeavesLoading(false);
    }
  }

  useEffect(() => {
    loadEmployees();
    loadStats();
    loadLeaves();
  }, []);

  async function handleCreateEmployee(formData) {
    setIsCreatingEmployee(true);
    try {
      const res = await createEmployee(formData);
      showNotification('success', res.message || 'Employee registered successfully');
      await Promise.all([loadEmployees(), loadStats()]);
      return true;
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to register employee'));
      return false;
    } finally {
      setIsCreatingEmployee(false);
    }
  }

  async function handleUpdateEmployee(id, updatedData) {
    try {
      const res = await updateEmployee(id, updatedData);
      showNotification('success', res.message || 'Employee updated successfully');
      await Promise.all([loadEmployees(), loadStats(), loadLeaves()]);
      return true;
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to update employee'));
      return false;
    }
  }

  async function handleDeleteEmployee(id) {
    try {
      const res = await deleteEmployee(id);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
      showNotification('success', res.message || 'Employee deleted successfully');
      await Promise.all([loadStats(), loadLeaves()]);
      return true;
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to delete employee'));
      return false;
    }
  }

  async function handleCreateLeave(leaveData) {
    setIsCreatingLeave(true);
    try {
      const res = await createLeave(leaveData);
      if (res.data) {
        setLeaves((prev) => [res.data, ...prev]);
      } else {
        await loadLeaves();
      }
      showNotification('success', res.message || 'Leave request submitted');
      return true;
    } catch (err) {
      showNotification('error', getErrorMessage(err, 'Failed to submit leave request'));
      return false;
    } finally {
      setIsCreatingLeave(false);
    }
  }

  async function handleLeaveStatusChange(id, newStatus) {
    setUpdatingLeaveId(id);
    try {
      const res = await updateLeaveStatus(id, newStatus);
      setLeaves((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
      showNotification(
        'success',
        res.message || `Leave request ${newStatus.toLowerCase()}`
      );
    } catch (err) {
      showNotification(
        'error',
        getErrorMessage(err, 'Failed to update leave status')
      );
    } finally {
      setUpdatingLeaveId(null);
    }
  }

  const pendingLeaveCount = leaves.filter(
    (item) => item.leaveStatus === 'Pending'
  ).length;

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        onChangeSection={setActiveSection}
        pendingCount={pendingLeaveCount}
      />

      <main className="main-container">
        <Notification
          notification={notification}
          onClose={() => setNotification(null)}
        />

        {activeSection === 'dashboard' && (
          <DashboardSection
            stats={stats}
            statsLoading={statsLoading}
            employees={employees}
            leaves={leaves}
            onNavigate={setActiveSection}
            onLeaveStatusChange={handleLeaveStatusChange}
            updatingLeaveId={updatingLeaveId}
          />
        )}

        {activeSection === 'employees' && (
          <EmployeesSection
            employees={employees}
            stats={stats}
            loading={employeesLoading}
            isSubmitting={isCreatingEmployee}
            onCreateEmployee={handleCreateEmployee}
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
          />
        )}

        {activeSection === 'leaves' && (
          <LeavesSection
            employees={employees}
            leaves={leaves}
            loading={leavesLoading}
            isSubmitting={isCreatingLeave}
            updatingLeaveId={updatingLeaveId}
            onCreateLeave={handleCreateLeave}
            onLeaveStatusChange={handleLeaveStatusChange}
          />
        )}
      </main>
    </div>
  );
}

export default App;
