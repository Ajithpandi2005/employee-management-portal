import { Check, X } from 'lucide-react';
import { formatDate, getStatusBadgeClass } from '../../utils/helpers';

function LeaveTable({
  leaves,
  loading,
  updatingLeaveId,
  onUpdateStatus,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading leave requests...</p>
      </div>
    );
  }

  if (leaves.length === 0) {
    return (
      <div className="state-box">
        <p className="state-title">No leave requests found</p>
        <p className="state-sub">
          Submit a new leave request using the form above.
        </p>
      </div>
    );
  }

  return (
    <div
      className="table-wrapper"
      tabIndex="0"
      role="region"
      aria-labelledby="leave-table-caption"
    >
      <table className="data-table">
        <caption id="leave-table-caption" className="visually-hidden">
          Employee leave requests
        </caption>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Leave Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Leave Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => {
            const isPending = leave.leaveStatus === 'Pending';
            const isBusy = updatingLeaveId === leave._id;

            return (
              <tr key={leave._id}>
                <th>
                  <div className="cell-primary">
                    {leave.employee ? leave.employee.name : 'Unknown Employee'}
                  </div>
                  {leave.employee?.department && (
                    <div className="cell-sub">{leave.employee.department}</div>
                  )}
                </th>
                <td>{leave.leaveType}</td>
                <td>{formatDate(leave.startDate)}</td>
                <td>{formatDate(leave.endDate)}</td>
                <td className="reason-cell">{leave.reason}</td>
                <td>
                  <span className={getStatusBadgeClass(leave.leaveStatus)}>
                    {leave.leaveStatus}
                  </span>
                </td>
                <td>
                  {isPending ? (
                    <div className="action-btn-group">
                      <button
                        type="button"
                        className="btn btn-sm btn-success"
                        disabled={isBusy}
                        onClick={() => onUpdateStatus(leave._id, 'Approved')}
                      >
                        <Check size={14} aria-hidden="true" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger-outline"
                        disabled={isBusy}
                        onClick={() => onUpdateStatus(leave._id, 'Rejected')}
                      >
                        <X size={14} aria-hidden="true" />
                        <span>Reject</span>
                      </button>
                    </div>
                  ) : (
                    <span className="muted-dash">Reviewed</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveTable;
