import { Users, LayoutDashboard, CalendarClock, Menu, X } from 'lucide-react';
import { useState } from 'react';

function Navbar({ activeSection, onChangeSection, pendingCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'leaves', label: 'Leave Management', icon: CalendarClock },
  ];

  function handleSelect(id) {
    onChangeSection(id);
    setMenuOpen(false);
  }

  return (
    <header className="top-navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <Users size={20} />
          </div>
          <div>
            <h1 className="brand-title">Employee &amp; Leave Portal</h1>
            <p className="brand-subtitle">Admin Dashboard</p>
          </div>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="main-nav-list"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
          <span>Menu</span>
        </button>

        <nav className="primary-nav" aria-label="Primary">
          <ul
            id="main-nav-list"
            className={`nav-list ${menuOpen ? 'nav-open' : ''}`}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelect(item.id)}
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.id === 'leaves' && pendingCount > 0 && (
                      <span className="nav-pill" aria-label={`${pendingCount} pending`}>
                        {pendingCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
