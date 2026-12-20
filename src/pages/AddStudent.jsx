
import { useNavigate, useParams } from 'react-router-dom';
import StudentForm from '../components/StudentForm';

function AddStudent({ students = [], onSave }) {

  const navigate = useNavigate();
  const { id } = useParams();

  const student = students.find(
    (item) => item.id === id
  );

  const handleSave = (formData) => {

    onSave({
      ...formData,
      ...(id ? { id } : {})
    });

    navigate('/students');
  };

  if (id && !student) {
    return <h2>Student not found.</h2>;
  }

  return (
    <div className="content-card">

      <h1>{id ? 'Edit Student' : 'Add New Student'}</h1>

      <p className="subtitle">
        {id
          ? 'Update student information'
          : 'Enter the student information below'}
      </p>

      <StudentForm
        initialStudent={student}
        onSave={handleSave}
      />

    </div>
  );
}

export default AddStudent;
