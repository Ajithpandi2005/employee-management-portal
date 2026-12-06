import { useState, useMemo } from 'react';
import LeaveForm from './LeaveForm';
import LeaveTable from './LeaveTable';

function LeavesSection({
  employees,
  leaves,
  loading,
  isSubmitting,
  updatingLeaveId,
  onCreateLeave,
  onLeaveStatusChange,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredLeaves = useMemo(() => {
    if (statusFilter === 'All') return leaves;
    return leaves.filter((item) => item.leaveStatus === statusFilter);
  }, [leaves, statusFilter]);

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <h2>Leave Management</h2>
          <p className="section-desc">
            Create leave requests for registered employees and approve or reject pending requests.
          </p>
        </div>
      </div>

      <LeaveForm
        employees={employees}
        onCreateLeave={onCreateLeave}
        isSubmitting={isSubmitting}
      />

      <div className="card">
        <div className="card-header">
          <h3>Leave Requests ({filteredLeaves.length})</h3>
          <div className="inline-filter">
            <label htmlFor="leave-status-filter">Status:</label>
            <select
              id="leave-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <LeaveTable
          leaves={filteredLeaves}
          loading={loading}
          updatingLeaveId={updatingLeaveId}
          onUpdateStatus={onLeaveStatusChange}
        />
      </div>
    </div>
  );
}

export default LeavesSection;
