
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';

function StudentTable({ students, onDelete }) {

  const navigate = useNavigate();

  return (
    <div className="table-wrapper">

      <table className="student-table">

        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.length === 0 ? (

            <tr>
              <td colSpan="7" className="empty-message">
                No students found.
              </td>
            </tr>

          ) : (

            students.map((student, index) => (

              <tr key={student.id}>

                <td>{index + 1}</td>

                <td>{student.name}</td>

                <td>{student.email}</td>

                <td>{student.course}</td>

                <td>{student.semester}</td>

                <td>
                  <span
                    className={
                      student.status === 'Active'
                        ? 'status-active'
                        : 'status-inactive'
                    }
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-student/${student.id}`)
                      }
                      title="Edit student"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (
                          window.confirm(
                            'Are you sure you want to delete this student?'
                          )
                        ) {
                          onDelete(student.id);
                        }
                      }}
                      title="Delete student"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;
