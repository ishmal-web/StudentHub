
import { Bell, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">

      <div>
        <h3>Student Management System</h3>
        <p>Manage your students easily</p>
      </div>

      <div className="navbar-right">
        <Bell />
        <UserCircle size={30} />
      </div>

    </header>
  );
}

export default Navbar;
