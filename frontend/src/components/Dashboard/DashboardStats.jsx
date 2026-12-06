import {
  Users,
  Code2,
  UserCheck,
  Megaphone,
  Landmark,
  Briefcase,
  CheckCircle,
  Clock,
} from 'lucide-react';

function DashboardStats({ stats, loading }) {
  const cards = [
    {
      label: 'Total Employees',
      value: stats?.totalEmployees ?? 0,
      icon: Users,
      tone: 'blue',
    },
    {
      label: 'Development Employees',
      value: stats?.developmentEmployees ?? 0,
      icon: Code2,
      tone: 'indigo',
    },
    {
      label: 'HR Employees',
      value: stats?.hrEmployees ?? 0,
      icon: UserCheck,
      tone: 'purple',
    },
    {
      label: 'Marketing Employees',
      value: stats?.marketingEmployees ?? 0,
      icon: Megaphone,
      tone: 'pink',
    },
    {
      label: 'Finance Employees',
      value: stats?.financeEmployees ?? 0,
      icon: Landmark,
      tone: 'teal',
    },
    {
      label: 'Sales Employees',
      value: stats?.salesEmployees ?? 0,
      icon: Briefcase,
      tone: 'slate',
    },
    {
      label: 'Active Employees',
      value: stats?.activeEmployees ?? 0,
      icon: CheckCircle,
      tone: 'green',
    },
    {
      label: 'Employees on Leave',
      value: stats?.employeesOnLeave ?? 0,
      icon: Clock,
      tone: 'amber',
    },
  ];

  return (
    <section aria-label="Dashboard statistics" className="stats-section">
      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`stat-card stat-${card.tone}`}>
              <div className="stat-info">
                <p className="stat-label">{card.label}</p>
                <p className="stat-value">{loading ? '...' : card.value}</p>
              </div>
              <div className="stat-icon-box" aria-hidden="true">
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DashboardStats;
