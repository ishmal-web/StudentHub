
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus } from 'lucide-react';
import StudentTable from '../components/StudentTable';

function AllStudents({ students, onDelete }) {

  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredStudents = students.filter((student) => {

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
      courseFilter === 'All' ||
      student.course === courseFilter;

    const matchesStatus =
      statusFilter === 'All' ||
      student.status === statusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <div>

      <div className="page-heading">

        <div>
          <h1>All Students</h1>
          <p className="subtitle">
            View and manage all student records.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate('/add-student')}
        >
          <UserPlus size={18} />
          Add Student
        </button>

      </div>

      <div className="filter-bar">

        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={courseFilter}
          onChange={(event) => setCourseFilter(event.target.value)}
        >
          <option value="All">All Courses</option>
          <option value="BS Computer Science">BS Computer Science</option>
          <option value="BS Software Engineering">BS Software Engineering</option>
          <option value="BS Information Technology">BS Information Technology</option>
          <option value="BS Artificial Intelligence">BS Artificial Intelligence</option>
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

      </div>

      <div className="content-card">

        <div className="table-heading">
          <h3>Student Records</h3>
          <span>{filteredStudents.length} Students</span>
        </div>

        <StudentTable
          students={filteredStudents}
          onDelete={onDelete}
        />

      </div>

    </div>
  );
}

export default AllStudents;
