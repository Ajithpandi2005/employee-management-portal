import { useState, useMemo } from 'react';
import EmployeeForm from './EmployeeForm';
import EmployeeFilters from './EmployeeFilters';
import EmployeeTable from './EmployeeTable';
import EditEmployeeModal from './EditEmployeeModal';
import ConfirmDialog from '../common/ConfirmDialog';
import { formatEmployeeId } from '../../utils/helpers';

function EmployeesSection({
  employees,
  stats,
  loading,
  isSubmitting,
  onCreateEmployee,
  onUpdateEmployee,
  onDeleteEmployee,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All');

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredEmployees = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return employees.filter((emp) => {
      if (
        departmentFilter !== 'All Departments' &&
        emp.department !== departmentFilter
      ) {
        return false;
      }

      if (statusFilter !== 'All' && emp.employmentStatus !== statusFilter) {
        return false;
      }

      if (query) {
        const fullId = (emp._id || '').toLowerCase();
        const shortId = formatEmployeeId(emp._id).toLowerCase();
        const matchesName = emp.name.toLowerCase().includes(query);
        const matchesEmail = emp.email.toLowerCase().includes(query);
        const matchesId = fullId.includes(query) || shortId.includes(query);

        if (!matchesName && !matchesEmail && !matchesId) {
          return false;
        }
      }

      return true;
    });
  }, [employees, searchTerm, departmentFilter, statusFilter]);

  function handleResetFilters() {
    setSearchTerm('');
    setDepartmentFilter('All Departments');
    setStatusFilter('All');
  }

  async function handleSaveEdit(id, updatedData) {
    setIsUpdating(true);
    const ok = await onUpdateEmployee(id, updatedData);
    setIsUpdating(false);
    if (ok) {
      setEditingEmployee(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingEmployee) return;
    setIsDeleting(true);
    const ok = await onDeleteEmployee(deletingEmployee._id);
    setIsDeleting(false);
    if (ok) {
      setDeletingEmployee(null);
    }
  }

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <h2>Employee Management</h2>
          <p className="section-desc">
            Register employees, search records, filter by department or status, and update details.
          </p>
        </div>
        <div className="mini-stats-strip">
          <span className="mini-stat">
            Total: <strong>{stats?.totalEmployees ?? 0}</strong>
          </span>
          <span className="mini-stat">
            Active: <strong>{stats?.activeEmployees ?? 0}</strong>
          </span>
          <span className="mini-stat">
            On Leave: <strong>{stats?.employeesOnLeave ?? 0}</strong>
          </span>
        </div>
      </div>

      <EmployeeForm
        onCreateEmployee={onCreateEmployee}
        isSubmitting={isSubmitting}
      />

      <div className="card">
        <div className="card-header">
          <h3>
            Employee Directory ({filteredEmployees.length}
            {filteredEmployees.length !== employees.length
              ? ` of ${employees.length}`
              : ''}
            )
          </h3>
        </div>

        <EmployeeFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          departmentFilter={departmentFilter}
          onDepartmentChange={setDepartmentFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onResetFilters={handleResetFilters}
        />

        <EmployeeTable
          employees={filteredEmployees}
          totalInDb={employees.length}
          loading={loading}
          onEdit={(emp) => setEditingEmployee(emp)}
          onDelete={(emp) => setDeletingEmployee(emp)}
        />
      </div>

      <EditEmployeeModal
        employee={editingEmployee}
        isSaving={isUpdating}
        onSave={handleSaveEdit}
        onClose={() => setEditingEmployee(null)}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingEmployee)}
        title="Delete Employee"
        message={
          deletingEmployee
            ? `Are you sure you want to delete ${deletingEmployee.name}? This will also remove their leave requests and cannot be undone.`
            : ''
        }
        confirmLabel="Delete Employee"
        isProcessing={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingEmployee(null)}
      />
    </div>
  );
}

export default EmployeesSection;
