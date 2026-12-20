
import { NavLink } from 'react-router-dom';

import {
  GraduationCap,
  LayoutDashboard,
  UserPlus,
  Users,
  Info,
  Mail
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2 className="logo">
        <GraduationCap />
        StudentHub
      </h2>

      <nav>
        <NavLink to="/" end>
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/add-student">
          <UserPlus size={19} />
          Add Student
        </NavLink>

        <NavLink to="/students">
          <Users size={19} />
          All Students
        </NavLink>

        <NavLink to="/about">
          <Info size={19} />
          About
        </NavLink>

        <NavLink to="/contact">
          <Mail size={19} />
          Contact
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        © 2026 StudentHub
      </div>

    </aside>
  );
}

export default Sidebar;