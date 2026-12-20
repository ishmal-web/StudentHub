
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import AddStudent from './pages/AddStudent';
import AllStudents from './pages/AllStudents';
import About from './pages/About';
import Contact from './pages/Contact';

import './App.css';

function App() {

  // Load students from localStorage
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students');

    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  // Save students whenever the list changes
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  // Add or update student
  const saveStudent = (student) => {
    if (student.id) {
      setStudents((previous) =>
        previous.map((item) =>
          item.id === student.id ? student : item
        )
      );
    } else {
      const newStudent = {
        ...student,
        id: crypto.randomUUID()
      };

      setStudents((previous) => [...previous, newStudent]);
    }
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="app">

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <div className="page-content">

          <Routes>

            <Route
              path="/"
              element={<Dashboard students={students} />}
            />

            <Route
              path="/add-student"
              element={<AddStudent onSave={saveStudent} />}
            />

            <Route
              path="/edit-student/:id"
              element={
                <AddStudent
                  students={students}
                  onSave={saveStudent}
                />
              }
            />

            <Route
              path="/students"
              element={
                <AllStudents
                  students={students}
                  onDelete={deleteStudent}
                />
              }
            />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

          </Routes>

        </div>

      </main>

    </div>
  );
}

export default App;
