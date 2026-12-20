
import { GraduationCap, Users, BookOpen } from 'lucide-react';

function About() {
  return (
    <div>
      <h1>About StudentHub</h1>

      <p className="subtitle">
        A simple and efficient student management system.
      </p>

      <div className="content-card about-card">
        <GraduationCap size={55} />

        <h2>Welcome to StudentHub</h2>

        <p>
          StudentHub is a React JS based student management
          system developed as an individual frontend
          development project.
        </p>

        <p>
          It helps manage student information, academic
          courses, semesters and enrollment status.
        </p>

        <div className="about-features">
          <div>
            <Users size={25} />
            <h3>Student Records</h3>
            <p>Manage student information.</p>
          </div>

          <div>
            <BookOpen size={25} />
            <h3>Academic Details</h3>
            <p>Organise courses and semesters.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
