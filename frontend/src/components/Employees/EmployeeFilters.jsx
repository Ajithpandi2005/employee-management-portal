import { Search, RotateCcw } from 'lucide-react';
import { DEPARTMENTS, EMPLOYMENT_STATUSES } from '../../utils/helpers';

function EmployeeFilters({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  onResetFilters,
}) {
  const hasFilters =
    searchTerm.trim() !== '' ||
    departmentFilter !== 'All Departments' ||
    statusFilter !== 'All';

  return (
    <search className="filter-bar">
      <div className="filter-controls">
        <div className="filter-group search-group">
          <label htmlFor="employee-search">Search Employee</label>
          <div className="search-input-wrap">
            <Search size={16} className="search-icon" aria-hidden="true" />
            <input
              id="employee-search"
              type="search"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, email, or employee ID..."
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="dept-filter">Department</label>
          <select
            id="dept-filter"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            <option value="All Departments">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status-filter">Employment Status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="All">All</option>
            {EMPLOYMENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <div className="filter-reset-wrap">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResetFilters}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </search>
  );
}

export default EmployeeFilters;
