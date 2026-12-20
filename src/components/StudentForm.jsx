
import { useState, useEffect } from 'react';

function StudentForm({ initialStudent, onSave }) {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    semester: '',
    status: 'Active'
  });

  useEffect(() => {
    if (initialStudent) {
      setFormData(initialStudent);
    }
  }, [initialStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave(formData);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>

      <div className="form-group">
        <label>Student Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter student name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Email Address</label>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Course</label>

        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          <option value="BS Computer Science">BS Computer Science</option>
          <option value="BS Software Engineering">BS Software Engineering</option>
          <option value="BS Information Technology">BS Information Technology</option>
          <option value="BS Artificial Intelligence">BS Artificial Intelligence</option>
        </select>
      </div>

      <div className="form-group">
        <label>Semester</label>

        <select
          name="semester"
          value={formData.semester}
          onChange={handleChange}
          required
        >
          <option value="">Select Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
            <option key={number} value={number}>
              Semester {number}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Status</label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <button type="submit" className="primary-btn">
        {initialStudent ? 'Update Student' : 'Add Student'}
      </button>

    </form>
  );
}

export default StudentForm;
