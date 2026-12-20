
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  UserPlus
} from 'lucide-react';

function Dashboard({ students }) {

  const navigate = useNavigate();

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === 'Active'
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === 'Inactive'
  ).length;

  return (
    <div>

      <div className="welcome-banner">

        <div>
          <h1>Welcome to StudentHub!</h1>

          <p>
            Manage your students and academic records easily.
          </p>

          <button
            className="banner-btn"
            onClick={() => navigate('/add-student')}
          >
            + Add New Student
          </button>
        </div>

        <div className="banner-icon">
          <Users size={75} />
        </div>

      </div>

      <h2 className="section-title">Student Overview</h2>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon purple">
            <Users size={25} />
          </div>

          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <UserCheck size={25} />
          </div>

          <h2>{activeStudents}</h2>
          <p>Active Students</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <UserX size={25} />
          </div>

          <h2>{inactiveStudents}</h2>
          <p>Inactive Students</p>
        </div>

      </div>

      <div className="content-card recent-students">

        <div className="table-heading">
          <h3>Recent Students</h3>

          <button
            className="secondary-btn"
            onClick={() => navigate('/students')}
          >
            View All
          </button>
        </div>

        {students.length === 0 ? (

          <p className="empty-message">
            No students added yet. Click Add New Student to begin.
          </p>

        ) : (

          <div className="recent-list">

            {students.slice(-5).reverse().map((student) => (

              <div className="recent-item" key={student.id}>

                <div>
                  <strong>{student.name}</strong>
                  <p>{student.course}</p>
                </div>

                <span
                  className={
                    student.status === 'Active'
                      ? 'status-active'
                      : 'status-inactive'
                  }
                >
                  {student.status}
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;
