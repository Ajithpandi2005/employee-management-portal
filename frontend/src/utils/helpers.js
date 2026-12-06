export const DEPARTMENTS = [
  'Development',
  'Human Resources',
  'Marketing',
  'Finance',
  'Sales',
];

export const EMPLOYMENT_STATUSES = ['Active', 'On Leave', 'Inactive'];

export const LEAVE_TYPES = ['Casual Leave', 'Sick Leave', 'Earned Leave'];

export function formatEmployeeId(id) {
  if (!id) return '-';
  return `EMP-${id.slice(-6).toUpperCase()}`;
}

export function formatDate(dateString) {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '-';

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getStatusBadgeClass(status) {
  switch (status) {
    case 'Active':
    case 'Approved':
      return 'badge badge-green';
    case 'On Leave':
    case 'Pending':
      return 'badge badge-amber';
    case 'Inactive':
    case 'Rejected':
      return 'badge badge-red';
    default:
      return 'badge';
  }
}
