import DashboardStats from './DashboardStats';
import {
  formatDate,
  formatEmployeeId,
  getStatusBadgeClass,
} from '../../utils/helpers';

function DashboardSection({
  stats,
  statsLoading,
  employees,
  leaves,
  onNavigate,
  onLeaveStatusChange,
  updatingLeaveId,
}) {
  const recentEmployees = employees.slice(0, 5);
  const pendingLeaves = leaves.filter((item) => item.leaveStatus === 'Pending');

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <h2>Dashboard Overview</h2>
          <p className="section-desc">
            Live employee headcount and leave request summary from MongoDB.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('employees')}
          >
            Manage Employees
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('leaves')}
          >
            Manage Leaves
          </button>
        </div>
      </div>

      <DashboardStats stats={stats} loading={statsLoading} />

      <div className="dashboard-panels">
        <div className="card">
          <div className="card-header">
            <h3>Recent Employees</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onNavigate('employees')}
            >
              View all
            </button>
          </div>
          {recentEmployees.length === 0 ? (
            <p className="empty-text">
              No employees added yet. Go to the Employees section to register one.
            </p>
          ) : (
            <div className="table-wrapper" tabIndex="0" role="region" aria-label="Recent employees">
              <table className="data-table compact-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEmployees.map((emp) => (
                    <tr key={emp._id}>
                      <td className="mono-text">{formatEmployeeId(emp._id)}</td>
                      <td>
                        <div className="cell-primary">{emp.name}</div>
                        <div className="cell-sub">{emp.designation}</div>
                      </td>
                      <td>{emp.department}</td>
                      <td>
                        <span className={getStatusBadgeClass(emp.employmentStatus)}>
                          {emp.employmentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Pending Leave Requests ({pendingLeaves.length})</h3>
            <button
              type="button"
              className="link-btn"
              onClick={() => onNavigate('leaves')}
            >
              View all
            </button>
          </div>
          {pendingLeaves.length === 0 ? (
            <p className="empty-text">No pending leave requests right now.</p>
          ) : (
            <div className="pending-list">
              {pendingLeaves.slice(0, 5).map((leave) => (
                <div key={leave._id} className="pending-item">
                  <div>
                    <p className="cell-primary">
                      {leave.employee ? leave.employee.name : 'Unknown Employee'}
                    </p>
                    <p className="cell-sub">
                      {leave.leaveType} &middot; {formatDate(leave.startDate)} to{' '}
                      {formatDate(leave.endDate)}
                    </p>
                  </div>
                  <div className="action-btn-group">
                    <button
                      type="button"
                      className="btn btn-sm btn-success"
                      disabled={updatingLeaveId === leave._id}
                      onClick={() => onLeaveStatusChange(leave._id, 'Approved')}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger-outline"
                      disabled={updatingLeaveId === leave._id}
                      onClick={() => onLeaveStatusChange(leave._id, 'Rejected')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardSection;
